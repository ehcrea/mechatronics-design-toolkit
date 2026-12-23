/* Module: tolerance analysis of the PID loop (Monte Carlo): the controller stays as designed, the plant varies */
{
  const { TAU, C, P } = TK;
  /* small seeded generator, so that a share link gives the same samples */
  const rng = (seed) => { let a = seed >>> 0 || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const pct = (arr, p) => { if (!arr.length) return NaN; const s = [...arr].sort((x, y) => x - y), i = (s.length - 1) * p, lo = Math.floor(i), hi = Math.ceil(i); return lo === hi || !isFinite(s[hi]) ? s[lo] : s[lo] + (s[hi] - s[lo]) * (i - lo); };
  const fmtP = (x) => (x > 0 ? '+' : '') + TK.num(x, 2) + ' %';

  /* one loop evaluation: margins, |S| peak and stability for a plant design d and controller Cs times gain g */
  const evalLoop = (v, d, Cs, g, f, q) => {
    const Lfun = q ? (w) => C.mul(q.Q(w), C.mul([g, 0], C.mul(TK.evalTF(Cs, w), d.Gfun(w)))) : (w) => C.mul([g, 0], C.mul(TK.evalTF(Cs, w), d.Gfun(w)));
    const r = TK.freqResp(Lfun, f), mg = TK.margins(r, v.fc);
    let stable;
    if (d.Gtf) {
      let Ln = P.mul(Cs.num.map((x) => x * g), d.Gtf.num), Ld = P.mul(Cs.den, d.Gtf.den);
      if (v.td > 0) { const pd = TK.pade2(v.td); Ln = P.mul(Ln, pd.num); Ld = P.mul(Ld, pd.den); }
      stable = P.roots(P.add(Ld, Ln), TAU * v.fc).every((x) => x[0] < -1e-9 * C.abs(x));
    } else stable = mg.pm !== null && mg.pm > 0 && (!mg.gm || mg.gm > 1);
    // rounded coefficients: a section pole on or outside the unit circle (other than an exact integrator) is unstable,
    // and the poles of the continuous model no longer tell the whole story, so the margins must hold as well
    if (q) stable = stable && q.ok && mg.pm !== null && mg.pm > 0;
    return { r, stable, pm: mg.pm, gm: mg.gm ? 20 * Math.log10(mg.gm) : Infinity, ms: 20 * Math.log10(mg.ms), fc: mg.fc };
  };

  /* one payload changes several parameters at once: a payload of x (share of the moving mass) raises the mass by x; the share
     of it that a mode feels (lk) raises that mode's moving mass, and its frequency falls with the square root. For the
     two-body plant this is the second mass, whose frequency then follows from k₁₂. */
  const payload = (v, x, lk) => {
    const q = 1 + lk * x;
    v.m *= 1 + x; v.m2 *= q;
    if (v._modes) v._modes = v._modes.map((r) => [r[0] / Math.sqrt(q), r[1], r[2] * q]);
  };
  TK.payload = payload;
  const lkOf = (u) => (u.lk === undefined ? 100 : u.lk) / 100;
  /* the uncertain parameters that matter for the plant model in use */
  const params = (v0, u) => {
    const list = [];
    const add = (id, name, tol, apply) => { if (tol > 0) list.push({ id, name, tol, apply }); };
    const meas = v0.plant === 'measured';
    if (!meas) {
      add('m', 'Mass m', u.tm / 100, (v, e) => (v.m *= 1 + e));
      if (v0.k > 0) add('k', 'Stiffness k', u.tk / 100, (v, e) => (v.k *= 1 + e));
      if (v0.k > 0) add('z', 'Damping ζ', u.tz / 100, (v, e) => (v.z *= 1 + e));
      if (v0.plant === 'coll' || v0.plant === 'noncoll') {
        add('m2', 'Second mass m₂', u.tm / 100, (v, e) => (v.m2 *= 1 + e));
        add('k12', 'Coupling stiffness k₁₂', u.tk / 100, (v, e) => (v.k12 *= 1 + e));
        add('z12', 'Coupling damping ζ₁₂', u.tz / 100, (v, e) => (v.z12 *= 1 + e));
      }
      if (v0.plant === 'modes') (v0._modes || []).forEach((row, i) => add('f' + i, `Mode ${i + 1} frequency`, u.tf / 100, (v, e) => { v._modes = v._modes.map((r, j) => (j === i ? [r[0] * (1 + e), r[1], r[2]] : r)); }));
    }
    if (v0.notch === 'on') add('fn', 'Notch frequency (controller)', (u.tn || 0) / 100, (v, e, s) => (s.fn = v0.fn * (1 + e)));
    add('td', 'Loop delay', u.tdl * 1e-6, (v, e) => (v.td = Math.max(0, v.td + e)));
    add('g', 'Loop gain', u.tg / 100, (v, e, s) => (s.g *= 1 + e));
    if (!meas) add('pl', 'Payload (linked)', Math.min(0.9, (u.tp || 0) / 100), (v, e) => payload(v, e, lkOf(u)));
    return list;
  };

  /* coefficient word length: this page's choice, or the one the PID designer exports */
  const wordLength = (u, v0) => { const w = u.wl === undefined ? 'pid' : u.wl; return w === 'pid' ? (v0.impl === 'q32' ? 32 : v0.impl === 'q16' ? 16 : 0) : +w || 0; };
  TK.robustRun = (u, pid) => {
    const v0 = { ...(pid || TK.pidValues()) };
    const d0 = TK.pidDesign(v0);
    if (v0.plant === 'modes') v0._modes = d0.rows;
    if (v0.plant === 'measured') v0._frf = d0.rows;
    const meas = v0.plant === 'measured';
    const fLo = meas ? Math.max(d0.rows[0][0], v0.fc / 1000) : Math.max(0.01, v0.fc / 1000), fHi = meas ? Math.min(d0.rows[d0.rows.length - 1][0], v0.fc * 200) : v0.fc * 200;
    const f = TK.logspace(fLo, fHi, 500);
    /* digital controller with rounded coefficients: Q(ω) = C_rounded(z)/C_exact(z), the error that the word length adds on
       top of the Tustin design; the plant model stays continuous */
    const bits = wordLength(u, v0), fs = v0.fsd, fw = v0.prew === 'fc' && v0.fc < 0.475 * fs ? v0.fc : 0;
    const quant = (Cs) => {
      if (!bits) return null;
      const dz = TK.c2d(Cs, fs, fw), qs = TK.quantSOS(TK.sos(Cs, fs, fw), bits), ny = TAU * fs * 0.4999;
      const ok = qs.sections.every((x) => (x.integ ? x.rmax <= 1 + 1e-12 : x.rmax < 1));
      return { bits, qs, ok, Q: (w) => (w < ny ? C.div(TK.evalSOS(qs, w, fs), TK.evalZ(dz, w, fs)) : [1, 0]) };
    };
    /* a detuned notch: the controller rebuilt with the notch moved, its gain kept at the nominal kp */
    const withNotch = (fn) => { const d = TK.pidDesign({ ...v0, fn }), k = d0.kp / d.kp; return { num: d.Cs.num.map((x) => x * k), den: d.Cs.den }; };
    const q0 = quant(d0.Cs);
    const nom = evalLoop(v0, d0, d0.Cs, 1, f, q0);
    const ps = params(v0, u), rnd = rng(u.seed);
    const draw = () => { if (u.dist === 'u') return 2 * rnd() - 1; let x = 0; while (!x) x = rnd(); return (Math.sqrt(-2 * Math.log(x)) * Math.cos(TAU * rnd())) / 3; };
    const samples = [];
    for (let n = 0; n < u.n; n++) {
      const v = { ...v0, _modes: v0._modes && v0._modes.map((r) => [...r]) }, st = { g: 1 }, e = ps.map(() => draw());
      ps.forEach((p, i) => p.apply(v, e[i] * p.tol, st));
      let res;
      try { const Cs = st.fn ? withNotch(st.fn) : d0.Cs; res = evalLoop(v, TK.pidDesign(v), Cs, st.g, f, st.fn ? quant(Cs) : q0); } catch (err) { res = { stable: false, pm: null, gm: 0, ms: Infinity, fc: null }; }
      samples.push({ e, ...res });
    }
    // linear effect of each parameter over ± its tolerance (least squares on all parameters at once is overkill: one-at-a-time regression)
    const eff = (key) => ps.map((p, i) => {
      const pts = samples.filter((s) => s.stable && isFinite(s[key]) && s[key] !== null);
      if (pts.length < 3) return NaN;
      const mx = pts.reduce((a, s) => a + s.e[i], 0) / pts.length, my = pts.reduce((a, s) => a + s[key], 0) / pts.length;
      let sxy = 0, sxx = 0; pts.forEach((s) => { sxy += (s.e[i] - mx) * (s[key] - my); sxx += (s.e[i] - mx) ** 2; });
      return sxx ? (2 * sxy) / sxx : 0; // change from −tol to +tol
    });
    let qInfo = null;
    if (q0) { // what the rounding does to the nominal controller at the crossover, and its largest deviation below f_s/2
      const at = q0.Q(TAU * v0.fc); let worst = 0, fW = 0;
      for (const ff of TK.logspace(Math.max(f[0], v0.fc / 100), fs * 0.475, 300)) { const e = Math.abs(20 * Math.log10(C.abs(q0.Q(TAU * ff)))); if (e > worst) { worst = e; fW = ff; } }
      qInfo = { bits, ok: q0.ok, dB: 20 * Math.log10(C.abs(at)), deg: (C.arg(at) * 180) / Math.PI, worst, fW };
    }
    // the payload alone, from its lightest to its heaviest value
    let sweep = null;
    const pl = ps.find((p) => p.id === 'pl');
    if (pl) sweep = Array.from({ length: 41 }, (_, i) => { const x = pl.tol * (i / 20 - 1), v = { ...v0 }; payload(v, x, lkOf(u)); const r = evalLoop(v, TK.pidDesign(v), d0.Cs, 1, f, q0); return { x, pm: r.stable && r.pm !== null ? r.pm : NaN, ms: r.ms, stable: r.stable }; });
    return { v0, d0, f, nom, ps, samples, sweep, effPm: eff('pm'), effMs: eff('ms'), qInfo };
  };

  /* animation: the samples arrive one by one; each sample's |S| flashes on the left, the phase-margin histogram fills on
     the right (passing samples green, failing ones red, unstable ones in their own column) */
  const mcAnim = (host, R, u) => {
    const { samples, f, nom } = R, N = samples.length, dur = Math.max(6, Math.min(20, N / 30));
    const pass = samples.map((s) => s.stable && s.pm !== null && s.pm >= u.pmMin && s.ms <= u.msMax);
    const pms = samples.map((s) => (s.stable && s.pm !== null ? s.pm : null)), ok = pms.filter((x) => x !== null);
    let lo = ok.length ? Math.min(...ok) : 0, hi = ok.length ? Math.max(...ok) : 90; const pad = Math.max(0.5, (hi - lo) * 0.05); lo -= pad; hi += pad;
    const nb = Math.min(30, Math.max(8, Math.round(Math.sqrt(ok.length || 1) * 1.5))), bw = (hi - lo) / nb;
    const bin = pms.map((p) => (p === null ? -1 : Math.min(nb - 1, Math.max(0, Math.floor((p - lo) / bw)))));
    const nUn = samples.filter((s) => !s.stable).length;
    const counts = (k) => { const c = Array.from({ length: nb }, () => [0, 0]); let un = 0; for (let i = 0; i < k; i++) { if (bin[i] < 0) un++; else c[bin[i]][pass[i] ? 0 : 1]++; } return { c, un }; };
    const full = counts(N), cmax = Math.max(1, ...full.c.map((x) => x[0] + x[1]), full.un);
    const step = Math.max(1, Math.floor(f.length / 120)), idx = []; for (let i = 0; i < f.length; i += step) idx.push(i);
    const SX0 = 40, SX1 = 300, SY0 = 34, SY1 = 214, dBlo = -40, dBhi = Math.max(20, u.msMax + 6);
    const sx = (fi) => SX0 + (Math.log(f[fi] / f[0]) / Math.log(f[f.length - 1] / f[0])) * (SX1 - SX0);
    const sy = (h) => { const d = -20 * Math.log10(C.abs(C.add([1, 0], h))); return SY1 - ((Math.max(dBlo, Math.min(dBhi, d)) - dBlo) / (dBhi - dBlo)) * (SY1 - SY0); };
    const sPath = (s) => (s.r ? idx.map((i, j) => `${j ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(s.r.H[i]).toFixed(1)}`).join('') : '');
    const HX0 = 360, HX1 = nUn ? 600 : 640, HY0 = 34, HY1 = 214, hx = (p) => HX0 + ((p - lo) / (hi - lo)) * (HX1 - HX0), hh = (c) => (c / cmax) * (HY1 - HY0);
    const kAt = (t) => Math.min(N, Math.floor((t / dur) * N + 1e-9));
    TK.anim(host, {
      id: 'robust',
      dur, hold: 2,
      label: (t) => { const k = Math.max(1, kAt(t)), m = pass.slice(0, k).filter(Boolean).length; return TK.td(`${k} of ${N} samples · ${TK.num((100 * m) / k, 3)} % meet the requirements`); },
      draw(t, stage) {
        const k = kAt(t), cur = samples[Math.max(0, k - 1)], { c, un } = counts(k);
        let o = `<rect x="${SX0}" y="${SY0}" width="${SX1 - SX0}" height="${SY1 - SY0}" fill="none" stroke="var(--line)"/>
          <line x1="${SX0}" x2="${SX1}" y1="${sy([10 ** (-u.msMax / 20) - 1, 0])}" y2="${sy([10 ** (-u.msMax / 20) - 1, 0])}" stroke="var(--warn)" stroke-dasharray="4 4"/>
          <text x="${SX1 - 4}" y="${sy([10 ** (-u.msMax / 20) - 1, 0]) - 5}" text-anchor="end" class="mt">${TK.esc(TK.num(u.msMax, 3))} dB</text>
          <line x1="${SX0}" x2="${SX1}" y1="${sy([0, 0])}" y2="${sy([0, 0])}" stroke="var(--line2)"/><text x="${SX0 - 4}" y="${sy([0, 0]) + 4}" text-anchor="end" class="mt">0</text>
          <path d="${sPath(nom)}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-opacity=".6"/>`;
        for (let i = Math.max(0, k - 13); i < k - 1; i++) o += `<path d="${sPath(samples[i])}" fill="none" stroke="${pass[i] ? 'var(--s1)' : 'var(--warn)'}" stroke-width="1" stroke-opacity="${(0.12 + (0.3 * (i - k + 13)) / 12).toFixed(2)}"/>`;
        if (k) o += `<path d="${sPath(cur)}" fill="none" stroke="${pass[k - 1] ? 'var(--s1)' : 'var(--warn)'}" stroke-width="2.4"/>`;
        o += `<text x="${SX0}" y="${SY0 - 8}" data-fit="300">${TK.t('Sensitivity |S| of the newest sample')}</text><text x="${(SX0 + SX1) / 2}" y="${SY1 + 18}" text-anchor="middle" class="mt">${TK.t('frequency (log)')}</text>`;
        // histogram
        o += `<line x1="${HX0}" x2="${HX1}" y1="${HY1}" y2="${HY1}" class="s-ink"/>
          ${u.pmMin >= lo && u.pmMin <= hi ? `<line x1="${hx(u.pmMin)}" x2="${hx(u.pmMin)}" y1="${HY0}" y2="${HY1}" stroke="var(--warn)" stroke-dasharray="4 4"/><text x="${hx(u.pmMin) + 3}" y="${HY0 + 10}" class="mt">${TK.t('minimum')}</text>`
            : `<text x="${u.pmMin < lo ? HX0 : HX1}" y="${HY0 + 10}" text-anchor="${u.pmMin < lo ? 'start' : 'end'}" style="fill:var(--warn)" data-fit="270">${u.pmMin < lo ? '← ' : ''}${TK.t('minimum')} ${TK.esc(TK.num(u.pmMin, 3))}°${u.pmMin > hi ? ' →' : ''}</text>`}
          ${c.map(([a, b], i) => { const x = hx(lo + i * bw) + 1, w = Math.max(1, (HX1 - HX0) / nb - 2); return `<rect x="${x.toFixed(1)}" y="${(HY1 - hh(a)).toFixed(1)}" width="${w.toFixed(1)}" height="${hh(a).toFixed(1)}" fill="var(--s3)" fill-opacity=".8"/><rect x="${x.toFixed(1)}" y="${(HY1 - hh(a) - hh(b)).toFixed(1)}" width="${w.toFixed(1)}" height="${hh(b).toFixed(1)}" fill="var(--warn)" fill-opacity=".8"/>`; }).join('')}
          <text x="${HX0}" y="${HY0 - 8}" data-fit="290">${TK.t('Phase margin of the samples so far')}</text>
          <text x="${HX0}" y="${HY1 + 16}" class="mt">${TK.esc(TK.num(lo, 3))}°</text><text x="${HX1}" y="${HY1 + 16}" text-anchor="end" class="mt">${TK.esc(TK.num(hi, 3))}°</text>`;
        if (nUn) o += `<rect x="612" y="${(HY1 - hh(un)).toFixed(1)}" width="26" height="${hh(un).toFixed(1)}" fill="var(--warn)"/><text x="625" y="${HY1 + 16}" text-anchor="middle" class="mt">${TK.t('unstable')}</text>`;
        if (k && bin[k - 1] >= 0) o += `<path d="M${hx(pms[k - 1]).toFixed(1)} ${HY1 + 2}l-5 9h10z" fill="var(--ink)"/>`;
        o += `<text x="${HX0}" y="248" class="mt" data-fit="290"><tspan style="fill:var(--s3)">■</tspan> ${TK.t('meets the requirements')}  <tspan style="fill:var(--warn)">■</tspan> ${TK.t('fails')}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of the Monte Carlo samples filling the histogram'))}">${o}</svg>`;
      },
    });
  };
  TK.register({
    id: 'robust', short: 'Tolerances', title: 'Tolerance analysis of the PID loop', area: 'Motion control', chapter: '4.3–4.4',
    blurb: 'Monte Carlo on the loop from the PID designer: vary mass, stiffness, damping, resonances, delay and gain, and see how often the margins hold.',
    lede: 'The controller is tuned on nominal values, but the real machine differs: the payload changes, springs and resonances vary from part to part, and the actuator and sensor gains drift. This page keeps the controller from the PID designer and draws many plants within your tolerances. It shows how often the loop stays stable and meets the margins, which parameter matters most, and what the worst case looks like.',
    inputs: [
      { id: 'n', label: 'Number of samples', unit: '', value: 300, min: 20, max: 2000, log: true, group: 'Sampling' },
      { id: 'dist', label: 'Distribution', type: 'select', value: 'n', options: [['n', 'Normal, tolerance = 3σ'], ['u', 'Uniform within ± tolerance']] },
      { id: 'seed', label: 'Random seed', unit: '', value: 1, min: 1, max: 9999, help: 'change it to draw a different set of samples' },
      { id: 'tm', label: 'Masses (m, m₂)', unit: '± %', value: 10, min: 0, max: 80, group: 'Tolerances' },
      { id: 'tp', label: 'Payload, linked to the modes', unit: '± %', value: 0, min: 0, max: 80, help: 'share of the moving mass; one payload changes the mass and the mode frequencies together' },
      { id: 'lk', label: 'Share of the payload that the modes feel', unit: '%', value: 100, min: 0, max: 100, help: '0 = it sits at a node, 100 = it moves fully with the mode' },
      { id: 'tk', label: 'Stiffnesses (k, k₁₂)', unit: '± %', value: 20, min: 0, max: 80 },
      { id: 'tz', label: 'Damping ratios', unit: '± %', value: 30, min: 0, max: 90 },
      { id: 'tf', label: 'Mode frequencies (modal sum)', unit: '± %', value: 5, min: 0, max: 50 },
      { id: 'tdl', label: 'Loop delay', unit: '± µs', value: 10, min: 0, max: 1000 },
      { id: 'tg', label: 'Loop gain (actuator, amplifier, sensor)', unit: '± %', value: 10, min: 0, max: 80 },
      { id: 'tn', label: 'Notch frequency (controller)', unit: '± %', value: 0, min: 0, max: 30, help: 'only when the notch is on in the PID designer: analog parts, or a notch tuned on another machine' },
      { id: 'wl', label: 'Controller coefficients', type: 'select', value: 'pid', group: 'Digital controller', options: [['pid', 'As exported by the PID designer'], ['0', 'Exact (floating point)'], ['24', '24-bit fixed point'], ['16', '16-bit fixed point'], ['12', '12-bit fixed point']] },
      { id: 'pmMin', label: 'Minimum phase margin', unit: '°', value: 30, min: 0, max: 80, group: 'Requirements' },
      { id: 'msMax', label: 'Maximum |S| peak', unit: 'dB', value: 8, min: 1, max: 20 },
    ],
    presets: [
      { name: 'Typical production spread (normal, 3σ)', values: { n: 300, dist: 'n', tm: 10, tk: 20, tz: 30, tf: 5, tdl: 10, tg: 10, tp: 0 } },
      { name: 'Payload from empty to full (mass ± 40 %)', values: { n: 300, dist: 'u', tm: 40, tk: 5, tz: 10, tf: 3, tdl: 0, tg: 5, tp: 0 } },
      { name: 'Worst-case corners (uniform, wide)', values: { n: 600, dist: 'u', tm: 20, tk: 30, tz: 50, tf: 10, tdl: 30, tg: 20, tp: 0 } },
      { name: 'Notch detuned ± 5 % and 16-bit coefficients', values: { n: 300, dist: 'n', tm: 5, tk: 10, tz: 30, tf: 5, tdl: 5, tg: 5, tn: 5, wl: '16', tp: 0 } },
      { name: 'Changing payload ± 40 %, mass and modes linked', values: { n: 300, dist: 'u', tm: 0, tp: 40, lk: 100, tk: 5, tz: 10, tf: 1, tdl: 0, tg: 5, tn: 0 } },
    ],
    layout: `<p class="note" id="rb-src"></p>
      <div class="card"><h3>Drawing the samples</h3><div id="rb-anim"></div>
        <p class="an-cap">Each sample is one plant drawn within your tolerances, with the same controller. Its sensitivity |S| is shown on the left and its phase margin drops into the histogram on the right. The share that meets the requirements settles as the samples add up: with few samples it still jumps around.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="rb-L"></div></div><div class="card"><div class="fig" id="rb-S"></div></div></div>
      <div class="grid2"><div class="card"><div class="fig" id="rb-hist"></div></div><div class="card"><h3>Which tolerance matters</h3><div id="rb-sens"></div></div></div>
      <div class="card" id="rb-paycard" hidden><div class="fig" id="rb-pay"></div></div>`,
    explain: `<div><h2>Robustness is margin you keep when the plant changes</h2>
      <p>A loop designed on nominal values meets its margins only for that one plant. A heavier payload lowers the crossover frequency, a lower actuator gain does the same, and a stiffer or softer spring moves a resonance into or out of the crossover region. The phase margin and the peak of the sensitivity |S| tell how much change the loop can take, but not how likely a given change is. A Monte Carlo run answers that: it draws many plants within the tolerances, keeps the controller fixed, and counts how many meet the requirements.</p>
      <div class="eq"><div data-tex="p_i = p_{i,0}\\,(1+\\varepsilon_i),\\qquad L_k(j\\omega)=g_k\\,C(j\\omega)\\,G_k(j\\omega),\\qquad \\text{yield}=\\frac{\\#\\{\\text{stable},\\ \\varphi_m\\ge\\varphi_{min},\\ |S|_{max}\\le S_{max}\\}}{N}"></div></div>
      <h3>Reading the results</h3>
      <p>The percentile values say what most machines will see: the 5th percentile of the phase margin is the value that 95 % of the samples exceed. The table estimates each tolerance's effect by a straight-line fit through all samples: the change in phase margin and in |S| peak from the low end to the high end of that tolerance. Spend effort on the largest entries, for example by measuring the payload mass or by calibrating the actuator gain.</p></div>
      <div><h3>Design hints</h3><ul>
        <li>On a mass line, a gain change of x % moves the crossover by about x/2 %. With the α-rule the phase lead is wide, so the margins change slowly: a well-tamed PID tolerates large mass and gain spreads.</li>
        <li>A resonance near the crossover is the usual cause of failures. Keep the crossover at least a factor 3–5 below a non-collocated mode, or notch it with a wider notch when its frequency varies.</li>
        <li>Tolerances are not always independent. A heavier payload lowers the crossover <em>and</em> the mode frequencies, a lighter one raises both. Drawn separately, the two can meet in combinations that no real machine has, or miss the ones it does have. Use the linked payload for the load, and keep the mass tolerance for the parts themselves.</li>
        <li>Delay costs phase in proportion to the crossover frequency: a few microseconds matter at kilohertz bandwidths.</li>
        <li>With a measured FRF, only the gain and the delay can be varied: the measurement itself fixes the rest.</li>
        <li>A notch only works while it sits on the resonance. Its own frequency can be off as well (analog parts, a notch tuned on another machine), and the stiffness and mass tolerances move the resonance: together they decide how wide the notch must be. Try the preset with the notch on in the PID designer.</li>
        <li>Fixed-point coefficients move the poles and zeros of the digital filter. The damage is largest for poles close to z = 1: a low integrator or notch frequency at a high sample rate. The word length is applied to every sample; the table shows how much it shifts the controller at the crossover.</li></ul>
        <p class="note">The controller is the one from the PID designer, scaled to its nominal crossover. Each parameter varies independently, except the linked payload, which moves the masses and the mode frequencies together: f ∝ 1/√(1 + share × payload). Stability comes from the closed-loop poles (delay as a 2nd-order Padé) for model plants, and from the margins for a measured FRF. The effect estimates are linear and ignore interactions.</p>
        <p class="ref-tag">Book: 4.3.1–4.3.2 (sensitivity, stability margins and robustness), 4.4 (PID design on mass and spring-supported plants), 3.3 (modal sum).</p></div>`,
    update(u, el) {
      const pv = TK.pidValues();
      if (pv.plant === 'measured') { const rows = TK.pidDesign(pv).rows; if (!rows || rows.length < 5) {
        el.querySelector('#rb-src').innerHTML = TK.tHTML('<span>The <a href="#pid">PID designer</a> has no measured FRF yet: paste one there or load the example.</span>', true);
        TK.readouts(el.querySelector('.readouts'), [{ label: 'Measured plant', value: 'No data', big: true, sub: 'paste an FRF in the PID designer', warn: true }]);
        return;
      } }
      const R = TK.robustRun(u, pv);
      const { v0, nom, samples, ps } = R, N = samples.length;
      const stable = samples.filter((s) => s.stable), ok = stable.filter((s) => s.pm !== null && s.pm >= u.pmMin && s.ms <= u.msMax);
      const pms = stable.map((s) => s.pm).filter((x) => x !== null), mss = stable.map((s) => s.ms), gms = stable.map((s) => s.gm).filter((x) => !isNaN(x)), fcs = stable.map((s) => s.fc).filter((x) => x);
      const worst = stable.length ? stable.reduce((a, s) => ((s.pm ?? -1e9) < (a.pm ?? -1e9) ? s : a)) : null;
      const plantName = TK.t((TK.byId.pid.inputs[0].options.find((o) => o[0] === v0.plant) || [, v0.plant])[1]);
      el.querySelector('#rb-src').innerHTML = `<b>${TK.esc(plantName)}</b> · f<sub>c</sub> = ${TK.si(v0.fc, 'Hz')} · ${TK.td(`${ps.length} uncertain parameters`)}. ${TK.t('Controller and plant come from the <a href="#pid">PID designer</a>: change the loop there and this analysis follows.')}`;
      const deg = (x) => (isFinite(x) ? TK.num(x, 3) + '°' : '—'), dB = (x) => (x === Infinity ? '∞' : isFinite(x) ? TK.num(x, 3) + ' dB' : '—');
      TK.readouts(el.querySelector('.readouts'), [
        ...(nom.stable ? [] : [{ label: 'Nominal loop', value: 'UNSTABLE', big: true, sub: 'fix the loop in the PID designer first', warn: true }]),
        { label: 'Meet the requirements', value: TK.num((100 * ok.length) / N, 3) + ' %', big: true, sub: `phase margin ≥ ${TK.num(u.pmMin, 3)}° and |S| peak ≤ ${TK.num(u.msMax, 3)} dB · ${N} samples`, warn: ok.length < N, ok: ok.length === N },
        { label: 'Stable', value: TK.num((100 * stable.length) / N, 3) + ' %', warn: stable.length < N },
        { label: 'Phase margin, 5th percentile', value: deg(pct(pms, 0.05)), sub: `nominal ${deg(nom.pm ?? NaN)} · lowest ${deg(pms.length ? Math.min(...pms) : NaN)}` },
        { label: '|S| peak, 95th percentile', value: dB(pct(mss, 0.95)), sub: `nominal ${dB(nom.ms)} · highest ${dB(mss.length ? Math.max(...mss) : NaN)}` },
        { label: 'Gain margin, 5th percentile', value: dB(pct(gms, 0.05)), sub: `nominal ${dB(nom.gm)}` },
        ...(R.qInfo ? [{ label: TK.td(`${R.qInfo.bits}-bit coefficients`), noT: true, value: R.qInfo.ok ? `${TK.num(R.qInfo.dB, 3)} dB · ${TK.num(R.qInfo.deg, 3)}°` : 'UNSTABLE', warn: !R.qInfo.ok || R.qInfo.worst > 1,
          sub: R.qInfo.ok ? `change at f_c · largest ${TK.num(R.qInfo.worst, 3)} dB at ${TK.si(R.qInfo.fW, 'Hz')}` : 'a filter section has a pole outside the unit circle after rounding' }] : []),
        { label: 'Crossover, 5–95 %', wide: true, value: fcs.length ? `${TK.si(pct(fcs, 0.05), 'Hz')} – ${TK.si(pct(fcs, 0.95), 'Hz')}` : '—', sub: `nominal ${nom.fc ? TK.si(nom.fc, 'Hz') : '—'}` },
        { label: 'Worst sample', value: worst ? deg(worst.pm ?? NaN) : '—', wide: true, rawSub: true, sub: worst ? ps.map((p, i) => `${TK.td(p.name)} ${p.id === 'td' ? (worst.e[i] * p.tol >= 0 ? '+' : '−') + TK.si(Math.abs(worst.e[i] * p.tol), 's') : fmtP(100 * worst.e[i] * p.tol)}`).join(' · ') : '' },
      ]);
      mcAnim(el.querySelector('#rb-anim'), R, u);
      // curves: up to 60 samples, unstable ones in the warning colour
      const show = samples.slice(0, 60), f = R.f;
      const cv = (s, key) => (key === 'L' ? s.r.mag : s.r.H.map((h) => 1 / C.abs(C.add([1, 0], h))));
      const curves = (key) => [
        ...show.filter((s) => s.r).map((s) => ({ x: f, y: cv(s, key), color: s.stable ? 'var(--s1)' : 'var(--warn)', width: 0.8, opacity: 0.35, noTip: true })),
        { x: f, y: cv(nom, key), name: 'nominal', color: 'var(--ink)', width: 2 },
      ];
      TK.plot(el.querySelector('#rb-L'), { title: `Open loop |L| for ${show.length} samples`, xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: '|L|', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), series: curves('L'), hlines: [{ y: 1, label: '0 dB' }], legend: true });
      TK.plot(el.querySelector('#rb-S'), { title: 'Sensitivity |S| for the same samples', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: '|S|', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), series: curves('S'), hlines: [{ y: 10 ** (u.msMax / 20), label: `${TK.num(u.msMax, 3)} dB` }], legend: true });
      // histogram of the phase margin
      if (pms.length) {
        let lo = Math.min(...pms), hi = Math.max(...pms); const pad = Math.max(0.25, (hi - lo) * 0.05); lo -= pad; hi += pad; const nb = Math.min(30, Math.max(8, Math.round(Math.sqrt(pms.length) * 1.5))), w = (hi - lo) / nb;
        const cnt = Array(nb).fill(0); pms.forEach((p) => cnt[Math.min(nb - 1, Math.floor((p - lo) / w))]++);
        const hx = [], hy = []; cnt.forEach((c, i) => { hx.push(lo + i * w, lo + i * w, lo + (i + 1) * w, lo + (i + 1) * w); hy.push(0, (100 * c) / N, (100 * c) / N, 0); });
        TK.plot(el.querySelector('#rb-hist'), { title: 'Phase margin over the samples', xlabel: 'Phase margin [°]', ylabel: 'Share of samples [%]', xname: 'φm', xfmt: (x) => TK.num(x, 3) + '°', yfmt: (y) => TK.num(y, 3) + ' %',
          series: [{ x: hx, y: hy, name: 'samples', fill: 'color-mix(in srgb, var(--s1) 25%, transparent)' }], vlines: [{ x: u.pmMin, label: 'minimum' }, ...(nom.pm !== null ? [{ x: nom.pm, label: 'nominal' }] : [])] });
      }
      // the payload on its own
      el.querySelector('#rb-paycard').hidden = !R.sweep;
      if (R.sweep) TK.plot(el.querySelector('#rb-pay'), { title: 'Phase margin over the payload, everything else nominal', xlabel: 'Change of the payload [% of the moving mass]', ylabel: 'Phase margin [°]', xname: 'Δm', xfmt: (x) => TK.num(x, 3) + ' %', yfmt: (y) => TK.num(y, 3) + '°',
        series: [{ x: R.sweep.map((q) => 100 * q.x), y: R.sweep.map((q) => q.pm), name: 'phase margin' }], hlines: [{ y: u.pmMin, label: 'minimum' }] });
      // effect table
      const rows = ps.map((p, i) => ({ p, a: R.effPm[i], b: R.effMs[i] })).sort((x, y) => Math.abs(y.a || 0) - Math.abs(x.a || 0));
      const tolTxt = (p) => (p.id === 'td' ? '± ' + TK.si(p.tol, 's') : '± ' + TK.num(p.tol * 100, 3) + ' %');
      el.querySelector('#rb-sens').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Parameter</th><th>Tolerance</th><th>Phase margin, low → high</th><th>|S| peak, low → high</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${TK.esc(TK.td(r.p.name))}</td><td class="n">${tolTxt(r.p)}</td><td class="n">${isFinite(r.a) ? (r.a >= 0 ? '+' : '−') + TK.num(Math.abs(r.a), 2) + '°' : '—'}</td><td class="n">${isFinite(r.b) ? (r.b >= 0 ? '+' : '−') + TK.num(Math.abs(r.b), 2) + ' dB' : '—'}</td></tr>`).join('')}</tbody></table><p class="note">Linear fit over the stable samples, sorted by the effect on the phase margin.</p>`, true);
    },
  });
}
