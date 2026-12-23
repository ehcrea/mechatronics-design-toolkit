/* Module: dynamic error budget (Ch. 8.1) */
{
  const { TAU } = TK;
  const TYPES = {
    white: { name: 'White, 1st-order LP', p1: 'ASD [m/√Hz]', p2: 'corner [Hz]' },
    wT: { name: 'White × T (closed loop)', p1: 'ASD [m/√Hz]', p2: 'f_c [Hz]' },
    pink: { name: '1/f noise', p1: 'ASD @1 Hz [m/√Hz]', p2: 'corner to white [Hz]' },
    tone: { name: 'Tone (sinusoid)', p1: 'RMS [m]', p2: 'frequency [Hz]' },
    band: { name: 'Band-limited flat', p1: 'RMS [m]', p2: 'f_low–f_high e.g. 10-200' },
    pidT: { name: 'Sensor noise × |T| (PID)', p1: 'ASD [m/√Hz]', p2: 'not used' },
    pidS: { name: 'Displacement dist. × |S| (PID)', p1: 'ASD [m/√Hz]', p2: 'corner [Hz], blank = white' },
    pidGS: { name: 'Force noise × |G·S| (PID)', p1: 'ASD [N/√Hz]', p2: 'not used' },
    qs: { name: 'Slow drift (Thermal or Plate module)', p1: 'scale to the point of interest [×]', p2: 'drift from' },
    psd: { name: 'Measured spectrum', p1: 'scale to the point of interest [×]', p2: 'values in the data' },
  };
  /* measured spectra: the row keeps the pasted text (data), the quantity (p2) and the loop shaping (shape) */
  const QTY = { asd: 'Displacement ASD [m/√Hz]', psd: 'Displacement PSD [m²/Hz]', aasd: 'Acceleration ASD [(m/s²)/√Hz]', apsd: 'Acceleration PSD [(m/s²)²/Hz]' };
  const SHAPE = { none: 'as it is', S: '× |S| (PID): floor or reference disturbance', T: '× |T| (PID): sensor noise', GS: '× |G·S| (PID): force, data in N instead of m' };
  const usesLoop = (r) => r.type.startsWith('pid') || (r.type === 'psd' && r.shape && r.shape !== 'none');
  /* displacement PSD of the data, interpolated on log axes, zero outside the measured band */
  const spectrum = (r) => {
    const pow = /psd$/.test(r.p2), acc = /^a[ap]/.test(r.p2) && r.p2 !== 'asd', k = (+r.p1) ** 2;
    const rows = TK.parseSpectrum(r.data).map(([f, v]) => [f, (k * (pow ? v : v * v)) / (acc ? (TAU * f) ** 4 : 1)]);
    let i = 1;
    const at = (f) => {
      const n = rows.length;
      if (n < 2 || f < rows[0][0] || f > rows[n - 1][0]) return 0;
      if (rows[i - 1][0] > f) i = 1;
      while (i < n - 1 && rows[i][0] < f) i++;
      const [f0, a] = rows[i - 1], [f1, b] = rows[i];
      return a > 0 && b > 0 ? a * (b / a) ** (Math.log(f / f0) / Math.log(f1 / f0)) : a + ((b - a) * (f - f0)) / (f1 - f0);
    };
    return { rows, at };
  };
  const shapeAt = (r, loop, f) => {
    if (!r.shape || r.shape === 'none') return 1;
    if (!loop) return 0;
    const g = TK.C.abs(loop.at(f)[r.shape]) ** 2;
    return isFinite(g) ? g : 0;
  };
  /* PSD on the plot grid f; the variance is integrated on that grid plus the data points, so that no measured peak is missed */
  const measured = (r, f, loop) => {
    const m = spectrum(r), lo = f[0], hi = f[f.length - 1], own = m.rows.map((x) => x[0]).filter((x) => x > lo && x < hi);
    const x = [...new Set([...f, ...own])].sort((a, b) => a - b), y = x.map((q) => m.at(q) * shapeAt(r, loop, q)), psd = [], cps = [];
    let acc = 0, j = 0;
    x.forEach((q, k) => { if (k) acc += ((y[k] + y[k - 1]) / 2) * (q - x[k - 1]); if (q === f[j]) { psd.push(y[k]); cps.push(acc); j++; } });
    return { psd, cps, rows: m.rows };
  };
  /* made-up floor spectrum in the style of a quiet laboratory: a slope, building resonances and two machine tones */
  const EXAMPLE = () => '# f [Hz]; acceleration ASD [(m/s²)/√Hz] (made-up example)\n' + TK.logspace(0.5, 400, 220).map((f) => {
    const pk = (f0, z, a) => a / Math.sqrt((1 - (f / f0) ** 2) ** 2 + (2 * z * (f / f0)) ** 2) / 50;
    return `${+f.toPrecision(4)}; ${(1.5e-5 * Math.sqrt(1 + (f / 6) ** 2) / (1 + (f / 45) ** 2) + pk(11, 0.08, 4e-5) + pk(24.5, 0.01, 6e-5) + pk(49, 0.01, 3e-5)).toPrecision(3)}`;
  }).join('\n');
  TK.debExample = EXAMPLE;
  /* quasi-static drift, taken live from the thermal modules. Over the observation window T = 1/f₀ (the book's rule of
     thumb: one period of the lowest relevant frequency) the mean is a calibrated offset, and what remains is the variance of
     the drift about its mean inside the window, taken at the worst moment: right after switch-on for a heat load, around
     the zero crossing for a periodic air swing. All of it lies at or below f₀, so it enters the cumulative spectrum as a
     step at f₀ (at the swing frequency if that lies inside the band). */
  const QS = { thermal: 'Thermal drift: heat load switched on', air: 'Thermal drift: air temperature swing', plate: 'Heat on a plate: source switched on' };
  const winVar = (fn, t0, T) => { const n = 241; let s = 0, s2 = 0, lo = Infinity, hi = -Infinity; for (let i = 0; i < n; i++) { const d = fn(t0 + (T * i) / (n - 1)); s += d; s2 += d * d; lo = Math.min(lo, d); hi = Math.max(hi, d); } const m = s / n; return { var: Math.max(0, s2 / n - m * m), span: hi - lo }; };
  const qsDrift = (src, f0) => {
    const T = 1 / f0;
    if (src === 'plate') {
      if (!TK.plateModel) return null;
      const P = TK.plateModel(TK.moduleValues('plate')), tt = Array.from({ length: 241 }, (_, i) => (T * i) / 240), d = P.driftCurve(tt);
      let s = 0, s2 = 0; d.forEach((x) => { s += x; s2 += x * x; }); const m = s / d.length;
      return { var: Math.max(0, s2 / d.length - m * m), span: Math.max(...d) - Math.min(...d), ss: P.dSS, tau: P.tau1, fs: f0, mod: 'plate' };
    }
    if (!TK.thermalCalc) return null;
    const v = TK.moduleValues('thermal'), { M, r } = TK.thermalCalc(v);
    if (src === 'air') {
      const Pd = v.per * 60, amp = r.amb(Pd), w = winVar((t) => amp * Math.sin((TK.TAU * t) / Pd), -T / 2, T);
      return { ...w, ss: amp, tau: Pd, fs: Math.max(f0, 1 / Pd), mod: 'thermal', periodic: true };
    }
    const w = winVar((t) => (t > 0 ? TK.thermalDrift(M, v.P, r.A, r.L, t, r.mf) : 0), 0, T);
    return { ...w, ss: r.ss, tau: r.tauK, fs: f0, mod: 'thermal' };
  };
  const DEF = [
    { on: true, name: 'Sensor noise (interferometer)', type: 'pidT', p1: 1e-11, p2: '' },
    { on: true, name: 'Floor vibration residual', type: 'band', p1: 0.3e-9, p2: '5-60' },
    { on: true, name: 'Amplifier/actuator force noise', type: 'pidGS', p1: 5e-6, p2: '' },
    { on: true, name: 'Electronics 1/f drift', type: 'pink', p1: 3e-12, p2: '2' },
    { on: true, name: 'Cooling-water pump tone', type: 'tone', p1: 0.15e-9, p2: '97' },
    { on: false, name: 'Frame drift after the heat load switches on', type: 'qs', p1: 1, p2: 'thermal' },
  ];
  let rows = (TK.store.get('deb-rows') || DEF).map((r) => ({ ...r }));
  let last = null, elRef = null;
  const psdOf = (r, f, loop) => {
    const a = +r.p1;
    if (r.type.startsWith('pid')) {
      if (!loop) return 0;
      const q = loop.at(f), C = TK.C, fc = parseFloat(r.p2);
      const val = r.type === 'pidT' ? a * a * C.abs(q.T) ** 2 : r.type === 'pidGS' ? a * a * C.abs(q.GS) ** 2 : (a * a * C.abs(q.S) ** 2) / (fc > 0 ? 1 + (f / fc) ** 2 : 1);
      return isFinite(val) ? val : 0; // outside a measured FRF's range
    }
    if (r.type === 'white') { const fc = +r.p2 || 1e9; return (a * a) / (1 + (f / fc) ** 2); }
    if (r.type === 'wT') { const fc = +r.p2 || 100, x = f / fc; const T2 = 1 / ((1 - x * x) ** 2 + (2 * 0.45 * x) ** 2); return a * a * T2; }
    if (r.type === 'pink') { const fw = +r.p2 || 1; return (a * a) / f + (a * a) / fw; }
    if (r.type === 'band') { const [lo, hi] = String(r.p2).split('-').map(Number); return f >= lo && f <= hi ? (a * a) / (hi - lo) : 0; }
    return 0;
  };
  const renderTable = () => {
    const host = elRef.querySelector('#deb-table');
    host.innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>On</th><th>Source</th><th>Spectrum</th><th>Level</th><th>Shape</th><th></th></tr></thead><tbody>${rows.map((r, i) => `<tr data-i="${i}">
      <td><input type="checkbox" data-f="on" ${r.on ? 'checked' : ''} aria-label="Include source"></td>
      <td><input type="text" data-f="name" value="${TK.esc(r.name)}" aria-label="Source name" style="width:100%;min-width:140px"></td>
      <td><select data-f="type" aria-label="Spectrum type">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}" ${k === r.type ? 'selected' : ''}>${t.name}</option>`).join('')}</select></td>
      <td><input type="number" step="any" data-f="p1" value="${TK.esc(r.p1)}" aria-label="${TYPES[r.type].p1}" title="${TYPES[r.type].p1}" style="min-width:110px"><small class="note">${TYPES[r.type].p1}</small></td>
      <td>${r.type === 'psd' ? `<select data-f="p2" aria-label="${TYPES.psd.p2}">${Object.entries(QTY).map(([k, n]) => `<option value="${k}" ${k === r.p2 ? 'selected' : ''}>${n}</option>`).join('')}</select>` : r.type === 'qs' ? `<select data-f="p2" aria-label="${TYPES.qs.p2}">${Object.entries(QS).map(([k, n]) => `<option value="${k}" ${k === r.p2 ? 'selected' : ''}>${n}</option>`).join('')}</select>` : `<input type="text" data-f="p2" value="${TK.esc(r.p2)}" aria-label="${TYPES[r.type].p2}" title="${TYPES[r.type].p2}" style="min-width:90px">`}<small class="note">${TYPES[r.type].p2}</small></td>
      <td><button class="btn" data-del aria-label="Remove source">✕</button></td></tr>`).join('')}</tbody></table>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-add>${TK.t('Add source')}</button><button class="btn" data-addm>${TK.t('Add measured spectrum')}</button><button class="btn" data-def>${TK.t('Restore example budget')}</button></div>`, true);
    renderMeas();
  };
  /* one box per measured spectrum: the data, the shaping by the loop, and what was read */
  const renderMeas = () => {
    const host = elRef.querySelector('#deb-meas'), list = rows.map((r, i) => [r, i]).filter(([r]) => r.type === 'psd');
    elRef.querySelector('#deb-meascard').hidden = !list.length;
    host.innerHTML = TK.tHTML(list.map(([r, i]) => `<div class="meas" data-i="${i}"><b>${TK.esc(r.name)}</b>
      <textarea rows="6" spellcheck="false" data-m="data" aria-label="Measured spectrum data">${TK.esc(r.data || '')}</textarea>
      <div class="meas-bar"><label>${TK.t('Through the loop')} <select data-m="shape">${Object.entries(SHAPE).map(([k, n]) => `<option value="${k}" ${k === (r.shape || 'none') ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="btn">${TK.t('Open a file')}<input type="file" data-m="file" accept=".csv,.txt,.dat,.tsv,text/plain,text/csv" hidden></label><button class="btn" data-mex>${TK.t('Load example data')}</button></div>
      <p class="note" data-info></p></div>`).join(''), true);
  };
  /* animation: a cursor sweeps from the lowest to the highest frequency (log, 12 s); the cumulative variance of each source
     stacks up to the cursor, and the bars show each source's share of the final total so far */
  const DUR = 12;
  const debAnim = (host, f, res, vt) => {
    const N = f.length, idx = []; for (let k = 0; k < N; k += Math.max(1, Math.floor(N / 220))) idx.push(k); if (idx[idx.length - 1] !== N - 1) idx.push(N - 1);
    const ord = [...res].sort((a, b) => b.var - a.var);
    const X0 = 40, X1 = 400, Y0 = 30, Y1 = 210, lf0 = Math.log(f[0]), lf1 = Math.log(f[N - 1]);
    const x = (fi) => X0 + ((Math.log(fi) - lf0) / (lf1 - lf0)) * (X1 - X0), y = (vv) => Y1 - (vt > 0 ? vv / vt : 0) * (Y1 - Y0);
    const kAt = (t) => Math.min(N - 1, Math.round((t / DUR) * (N - 1)));
    const stack = (k) => { let acc = 0; return ord.map((q) => (acc += q.cps[k])); };
    TK.anim(host, {
      id: 'deb',
      dur: DUR, hold: 2,
      label: (t) => { const k = kAt(t), c = stack(k), tot = c[c.length - 1] || 0; return TK.td(`up to ${TK.si(f[k], 'Hz')}: σ = ${TK.si(Math.sqrt(tot), 'm')}, ${TK.num(vt > 0 ? (100 * tot) / vt : 0, 3)} % of the total variance`); },
      draw(t, stage) {
        const k = kAt(t), ks = idx.filter((j) => j <= k).concat(k), pts = ks.map((j) => ({ j, c: stack(j) }));
        let o = `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" stroke="var(--line)"/>`;
        // stacked areas, largest source at the bottom
        for (let m = ord.length - 1; m >= 0; m--) {
          const top = pts.map((p, i) => `${i ? 'L' : 'M'}${x(f[p.j]).toFixed(1)} ${y(p.c[m]).toFixed(1)}`).join('');
          o += `<path d="${top}L${x(f[k]).toFixed(1)} ${Y1}L${X0} ${Y1}Z" fill="${ord[m].color}" fill-opacity=".55" stroke="${ord[m].color}" stroke-width="1"/>`;
        }
        o += `<line x1="${x(f[k]).toFixed(1)}" x2="${x(f[k]).toFixed(1)}" y1="${Y0}" y2="${Y1}" stroke="var(--ink)" stroke-width="1.2"/>
          <text x="${X0}" y="${Y0 - 10}" data-fit="360">${TK.t('Cumulative variance, stacked by source')}</text>
          <text x="${X0 - 6}" y="${Y0 + 4}" text-anchor="end" class="mt">σ²</text><text x="${X0 - 6}" y="${Y1}" text-anchor="end" class="mt">0</text>
          <text x="${X0}" y="${Y1 + 16}" class="mt">${TK.esc(TK.si(f[0], 'Hz'))}</text><text x="${X1}" y="${Y1 + 16}" text-anchor="end" class="mt">${TK.esc(TK.si(f[N - 1], 'Hz'))}</text>`;
        // bars: each source's variance so far as a share of the final total
        const BX0 = 440, BX1 = 640, bh = Math.min(28, 180 / Math.max(1, ord.length));
        ord.forEach((q, m) => {
          const yy = Y0 + m * (bh + 4), sh = vt > 0 ? q.cps[k] / vt : 0;
          o += `<rect x="${BX0}" y="${yy + bh * 0.45}" width="${BX1 - BX0}" height="${bh * 0.5}" fill="var(--panel2)"/><rect x="${BX0}" y="${yy + bh * 0.45}" width="${((BX1 - BX0) * sh).toFixed(1)}" height="${bh * 0.5}" fill="${q.color}"/>
            <text x="${BX0}" y="${yy + bh * 0.38}" class="mt" style="font-size:${Math.min(13, bh * 0.45).toFixed(1)}px" data-fit="140">${TK.esc(q.r.name)}</text><text x="${BX1}" y="${yy + bh * 0.38}" text-anchor="end" class="mt" style="font-size:${Math.min(13, bh * 0.45).toFixed(1)}px">${TK.esc(TK.num(Math.round(1e4 * sh) / 100, 3))} %</text>`;
        });
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of the cumulative power spectrum building up'))}">${o}</svg>`;
      },
    });
  };
  const save = () => { TK.store.set('deb-rows', rows); if (last) upd(last, elRef); };
  let upd;
  TK.register({
    id: 'deb', short: 'Error budget', title: 'Dynamic error budget', area: 'Measurement', chapter: '8.1',
    blurb: 'Combine noise and disturbance spectra into a cumulative power spectrum and total RMS error.',
    lede: 'Uncorrelated error sources add in power, not in amplitude. Describe each source by its spectrum. The cumulative power spectrum then shows which source dominates and in which frequency band to attack it.',
    inputs: [
      { id: 'req', label: 'Requirement (3σ)', unit: 'm', value: 3e-9, min: 1e-12, max: 1e-5, log: true, group: 'Budget' },
      { id: 'f0', label: 'Lowest frequency', unit: 'Hz', value: 0.1, min: 1e-3, max: 10, log: true },
      { id: 'f1', label: 'Highest frequency', unit: 'Hz', value: 5000, min: 10, max: 1e6, log: true },
    ],
    layout: `<p class="note card" id="deb-pid" hidden style="margin:0"></p><div class="note card" id="deb-qs" hidden style="margin:0"></div><div class="card"><h3>Error sources</h3><div class="scroll" id="deb-table"></div></div>
      <div class="card" id="deb-meascard" hidden><h3>Measured spectra</h3><p class="note">Paste two columns, frequency in Hz and the spectrum, or open a text file. Header lines are skipped. The data stay in this browser. A long measurement is condensed to 300 points; each point keeps the average power of its band.</p><div id="deb-meas"></div></div>
      <div class="card" id="deb-animcard"><h3>The budget filling up</h3><div id="deb-anim"></div>
        <p class="an-cap">A cursor sweeps from the lowest to the highest frequency and the variance of each source piles up behind it. Broad noise grows as a slope, a tone as a sudden step. At the right edge the stack is the total σ², and the bars show each source's share.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="deb-psd"></div></div><div class="card"><div class="fig" id="deb-cps"></div></div></div>
      <div class="card"><h3>Contribution to total variance</h3><div id="deb-bars"></div></div>`,
    explain: `<div><h2>Power adds, amplitudes don't</h2><p>For independent random sources the variances add. The total standard deviation is the root of the summed powers (RSS). The power spectral density (PSD) gives the power per hertz. Integrating it from low to high frequency gives the cumulative power spectrum (CPS), whose end value is σ². Steps in the CPS show exactly where the error comes from.</p>
      <div class="eq"><div data-tex="\\sigma^2=\\int_{f_0}^{f_1}S_{xx}(f)\\,df,\\qquad \\sigma_{tot}=\\sqrt{\\textstyle\\sum_i\\sigma_i^2},\\qquad \\text{tone: }\\sigma=\\frac{\\hat{x}}{\\sqrt2}"></div><div data-tex="S_{x,\\,closed}(f)=|T|^2S_{noise}+|S|^2S_{dist}+|GS|^2S_{F}"></div></div>
      <p>The book warns not to plot a "cumulative amplitude spectrum" (the integral of the ASD). It overweights broad, low-level noise and its end value is not the RMS.</p></div>
      <div><h3>How to use this budget</h3><ul><li>Enter each source as it appears <em>at the point of interest</em>. The "(PID)" types do the shaping for you with the loop from the PID designer: sensor noise passes through T, floor or reference disturbances through S, and force noise (amplifier, cables, air flow) through the process sensitivity G·S.</li><li>Sort by contribution and attack the largest. Halving a 10 % contributor barely changes the total.</li><li>Tones add a vertical step to the CPS. One tone can use up the whole budget.</li><li>Thermal drift is slow: most of it lies below the lowest frequency. The "Slow drift" type takes it from the Thermal drift or Heat on a plate module and keeps only what changes within one period of the lowest frequency, the book's rule of thumb for the observation time. The mean in that window is an offset for calibration. Lowering f₀ lengthens the window and lets more of the drift in; the scale factor converts the drift to the point of interest, for example through an Abbe arm.</li><li>A measured spectrum beats a guess. Floor vibration usually comes as an acceleration spectrum: the tool divides the PSD by (2πf)⁴ to get displacement, and the loop shapes it with |S|. Check whether your analyser gives an ASD (per √Hz) or a PSD (per Hz), and one-sided values.</li></ul><p class="ref-tag">Book: 8.1.1–8.1.7 (error statistics, normal distribution, combining sources, PSD and cumulative power, noise sources).</p></div>`,
    init(el) {
      elRef = el; renderTable();
      window.addEventListener('pid-changed', () => { if (last && rows.some((r) => r.on && usesLoop(r))) upd(last, el); });
      const qsUse = (mod) => () => { if (last && rows.some((r) => r.on && r.type === 'qs' && (mod === 'plate' ? r.p2 === 'plate' : r.p2 !== 'plate'))) upd(last, el); };
      window.addEventListener('thermal-changed', qsUse('thermal'));
      window.addEventListener('plate-changed', qsUse('plate'));
      const host = el.querySelector('#deb-table');
      host.addEventListener('input', (e) => { const tr = e.target.closest('tr'); if (!tr) return; const r = rows[+tr.dataset.i], k = e.target.dataset.f; r[k] = k === 'on' ? e.target.checked : e.target.value; if (k === 'type') { if (r.type === 'qs' && !QS[r.p2]) { r.p2 = 'thermal'; r.p1 = 1; } if (r.type === 'psd' && !QTY[r.p2]) { r.p2 = 'aasd'; r.p1 = 1; r.shape = r.shape || 'S'; } renderTable(); } save(); });
      host.addEventListener('change', (e) => { if (e.target.dataset.f === 'type') renderTable(); });
      host.addEventListener('click', (e) => {
        if (e.target.dataset.add !== undefined) { rows.push({ on: true, name: 'New source', type: 'white', p1: 1e-12, p2: '100' }); renderTable(); save(); }
        if (e.target.dataset.addm !== undefined) { rows.push({ on: true, name: TK.t('Measured spectrum'), type: 'psd', p1: 1, p2: 'aasd', shape: 'S', data: '' }); renderTable(); save(); }
        if (e.target.dataset.def !== undefined) { rows = DEF.map((r) => ({ ...r })); renderTable(); save(); }
        if (e.target.dataset.del !== undefined) { rows.splice(+e.target.closest('tr').dataset.i, 1); renderTable(); save(); }
      });
      const meas = el.querySelector('#deb-meas'), rowOf = (e) => rows[+e.target.closest('.meas').dataset.i];
      const condense = (r) => { const all = TK.parseSpectrum(r.data); if (all.length > 300) r.data = `# ${TK.td(`condensed from ${all.length} points`)}\n` + TK.condenseSpectrum(all, /psd$/.test(r.p2)).map(([f, v]) => `${+f.toPrecision(6)}; ${+v.toPrecision(5)}`).join('\n'); };
      const take = (r, text) => { r.data = text; condense(r); renderMeas(); save(); };
      meas.addEventListener('input', (e) => { const r = rowOf(e), k = e.target.dataset.m; if (k === 'shape') { r.shape = e.target.value; save(); } else if (k === 'data' && e.target.value.length < 2e4) { r.data = e.target.value; save(); } });
      meas.addEventListener('change', (e) => {
        const r = rowOf(e), k = e.target.dataset.m;
        if (k === 'data' && TK.parseSpectrum(e.target.value).length > 300) take(r, e.target.value);
        if (k === 'file' && e.target.files[0]) e.target.files[0].text().then((x) => take(r, x));
      });
      meas.addEventListener('click', (e) => { if (e.target.dataset.mex !== undefined) { const r = rowOf(e); r.p1 = 1; r.p2 = 'aasd'; r.shape = 'S'; r.data = EXAMPLE(); renderTable(); save(); } });
    },
    update: (upd = (v, el) => {
      last = v; elRef = el;
      const f = TK.logspace(v.f0, v.f1, 2500);
      const act = rows.filter((r) => r.on && isFinite(+r.p1));
      const usesPid = act.some(usesLoop);
      let loop = null;
      if (usesPid) { try { loop = TK.pidLoop(); } catch (e) { loop = null; } }
      const pidNote = el.querySelector('#deb-pid');
      if (usesPid && loop) {
        const pv = loop.v, pl = { mass: 'mass', coll: 'two-body collocated', noncoll: 'two-body non-collocated', measured: 'measured FRF' }[pv.plant];
        pidNote.innerHTML = TK.tHTML(`PID-shaped sources use the current <a href="#pid">PID designer</a> loop: ${TK.esc(pl)} plant${pv.plant === 'measured' ? '' : `, m = ${TK.esc(TK.si(pv.m, 'kg'))}`}, f<sub>c</sub> = ${TK.esc(TK.si(pv.fc, 'Hz'))}, α = ${TK.esc(TK.num(pv.alpha, 3))}${pv.td ? `, delay ${TK.esc(TK.si(pv.td, 's'))}` : ''}. Change the loop there and this budget follows.`, true);
        pidNote.hidden = false;
      } else pidNote.hidden = true;
      const res = act.map((r, i) => {
        if (r.type === 'psd') { const m = measured(r, f, loop); return { r, psd: m.psd, cps: m.cps, meas: m.rows, qs: null, var: m.cps[m.cps.length - 1], color: TK.palette[(i + 1) % 6] }; }
        let psd = f.map((x) => psdOf(r, x, loop)), cps = [0];
        for (let k = 1; k < f.length; k++) cps.push(cps[k - 1] + ((psd[k] + psd[k - 1]) / 2) * (f[k] - f[k - 1]));
        if (r.type === 'tone') { const ft = +r.p2, a = +r.p1; cps = f.map((x) => (x >= ft ? a * a : 0)); psd = f.map(() => NaN); }
        let qs = null;
        if (r.type === 'qs') { qs = qsDrift(r.p2, v.f0); const vq = qs ? qs.var * r.p1 * r.p1 : 0; cps = f.map((x) => (qs && x >= qs.fs * (1 - 1e-9) ? vq : 0)); psd = f.map(() => NaN); }
        return { r, psd, cps, qs, var: cps[cps.length - 1], color: TK.palette[(i + 1) % 6] };
      });
      el.querySelectorAll('.meas').forEach((box) => {
        const r = rows[+box.dataset.i], q = res.find((x) => x.r === r), d = q ? q.meas : TK.parseSpectrum(r.data), n = d.length, info = box.querySelector('[data-info]');
        info.textContent = n < 2 ? TK.t('No data yet: at least 2 rows with a frequency and a value are needed.')
          : TK.td(`${n} points, ${TK.si(d[0][0], 'Hz')} to ${TK.si(d[n - 1][0], 'Hz')}`) + (q ? ' · ' + TK.td(`σ = ${TK.si(Math.sqrt(q.var), 'm')}`) : '') + (d[0][0] > v.f0 * 1.001 || d[n - 1][0] < v.f1 * 0.999 ? ' · ' + TK.t('Outside the measured band this source counts as zero.') : '');
      });
      const qsNote = el.querySelector('#deb-qs'), qsRows = res.filter((q) => q.qs);
      qsNote.hidden = !qsRows.length;
      if (qsRows.length) {
        const W = TK.si(1 / v.f0, 's');
        qsNote.innerHTML = TK.tHTML(`Slow drift is taken from the <a href="#thermal">Thermal drift</a> and <a href="#plate">Heat on a plate</a> modules, with their current inputs. Over a window of one period of the lowest frequency (${TK.esc(W)}) the mean is an offset that calibration removes; the budget keeps the variation about it.`, true) +
          `<ul style="margin:6px 0 0">${qsRows.map((q) => `<li><b>${TK.esc(q.r.name)}</b>: ${TK.td(q.qs.periodic ? `amplitude ${TK.si(q.qs.ss * q.r.p1, 'm')}, period ${TK.si(q.qs.tau, 's')}; changes by ${TK.si(q.qs.span * q.r.p1, 'm')} in the window, σ = ${TK.si(Math.sqrt(q.var), 'm')}` : `final drift ${TK.si(q.qs.ss * q.r.p1, 'm')}, time constant ${TK.si(q.qs.tau, 's')}; changes by ${TK.si(q.qs.span * q.r.p1, 'm')} in the window after switch-on, σ = ${TK.si(Math.sqrt(q.var), 'm')}`)}</li>`).join('')}</ul>`;
      }
      const total = f.map((_, k) => res.reduce((s, q) => s + q.cps[k], 0));
      const vt = total[total.length - 1], sig = Math.sqrt(vt);
      el.querySelector('#deb-animcard').hidden = !res.length;
      if (res.length) debAnim(el.querySelector('#deb-anim'), f, res, vt);
      const top = [...res].sort((a, b) => b.var - a.var)[0];
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Total 3σ', value: TK.si(3 * sig, 'm'), big: true, sub: `requirement ${TK.si(v.req, 'm')} · ${3 * sig <= v.req ? 'meets' : 'exceeds'}`, warn: 3 * sig > v.req },
        { label: 'Total σ (RMS)', value: TK.si(sig, 'm') },
        { label: 'Margin', value: TK.num((v.req / (3 * sig)) * 100, 3) + ' %', sub: 'requirement ÷ 3σ', ok: 3 * sig <= v.req, warn: 3 * sig > v.req },
        { label: 'Largest contributor', wide: true, value: top ? TK.esc(top.r.name) : '—', sub: top ? `${TK.num((100 * top.var) / vt, 3)} % of variance` : '' },
      ]);
      TK.plot(el.querySelector('#deb-psd'), {
        title: 'Power spectral density per source', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'PSD [m²/Hz]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.num(y, 3),
        series: res.filter((q) => q.r.type !== 'tone' && q.r.type !== 'qs').map((q) => ({ x: f, y: q.psd, name: q.r.name, color: q.color })),
        vlines: res.filter((q) => q.r.type === 'tone' || q.qs).map((q) => ({ x: q.qs ? q.qs.fs : +q.r.p2, label: q.r.name })), legend: true,
      });
      TK.plot(el.querySelector('#deb-cps'), {
        title: 'Cumulative power spectrum', xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Cumulative variance [m²]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => `${TK.num(y, 3)} (σ ${TK.si(Math.sqrt(Math.max(0, y)), 'm')})`,
        series: [{ x: f, y: total, name: 'total', width: 2.6 }, ...res.map((q) => ({ x: f, y: q.cps, name: q.r.name, color: q.color, width: 1.4 }))],
        hlines: [{ y: (v.req / 3) ** 2, label: '(req/3)²' }], legend: true,
      });
      el.querySelector('#deb-bars').innerHTML = TK.tHTML([...res].sort((a, b) => b.var - a.var).map((q) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) 90px;gap:10px;align-items:center;margin:6px 0"><div><div style="font-size:14px">${TK.esc(q.r.name)} <span class="note">σ = ${TK.si(Math.sqrt(q.var), 'm')}</span></div><div style="height:10px;border-radius:5px;background:var(--panel2)"><div style="height:100%;border-radius:5px;width:${((100 * q.var) / vt).toFixed(1)}%;background:${q.color}"></div></div></div><b style="font:500 15px var(--mono);text-align:right">${TK.num((100 * q.var) / vt, 3)} %</b></div>`).join('') || '<p class="note">No active sources. Add one above.</p>', true);
    }),
  });
}
