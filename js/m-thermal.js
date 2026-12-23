/* Module: thermal drift in the metrology loop (8.1.7, 8.5.2, 9.5.1.1) */
{
  const { TAU } = TK;
  const MAT = TK.thermalMaterials, mat = TK.thermalMat;

  /* rod 0…L: x = 0 held at the reference temperature, heat P enters at x = L, optional loss to the air
     along the sides (fin parameter mf = √(h·p/(λA)), 0 = insulated). Length change δL(t) = α ∫T dx.
     Series solution of the 1-D heat equation: modes sin(β_n x), decay a(β_n² + mf²). */
  const steadyInt = (q, lam, L, mf) => (mf * L < 1e-4 ? (q * L * L) / (2 * lam) : (q / (lam * mf * mf)) * (1 - 1 / Math.cosh(mf * L)));
  const drift = (M, P, A, L, t, mf = 0) => {
    const q = P / A, ss = steadyInt(q, M.lam, L, mf);
    let s = 0;
    for (let n = 1; n <= 80; n++) {
      const b = ((2 * n - 1) * Math.PI) / (2 * L);
      s += (((n % 2 ? 1 : -1) * 2 * q) / (M.lam * L * b * (b * b + mf * mf))) * Math.exp(-M.a * (b * b + mf * mf) * t);
    }
    return M.alpha * (ss - s);
  };
  TK.thermalDrift = drift;
  /* temperature rise along the rod at time t (same series as drift) */
  const profile = (M, P, A, L, x, t, mf = 0) => {
    const q = P / A;
    let T = mf * L < 1e-4 ? (q * x) / M.lam : ((q / (M.lam * mf)) * Math.sinh(mf * x)) / Math.cosh(mf * L);
    for (let n = 1; n <= 80; n++) {
      const b = ((2 * n - 1) * Math.PI) / (2 * L);
      T -= (((n % 2 ? 1 : -1) * 2 * q) / (M.lam * L * (b * b + mf * mf))) * Math.sin(b * x) * Math.exp(-M.a * (b * b + mf * mf) * t);
    }
    return T;
  };
  TK.thermalProfile = profile;
  const calc = (M, v) => {
    const L = v.L * 1e-3, A = v.A * 1e-6, per = 4 * Math.sqrt(A);
    const mf = v.side === 'conv' ? Math.sqrt((v.h * per) / (M.lam * A)) : 0;
    const dTgrad = mf * L < 1e-4 ? (v.P * L) / (M.lam * A) : (v.P / (M.lam * A * mf)) * Math.tanh(mf * L);
    const kap = (M.alpha * v.dTx * 1e-3) / (v.th * 1e-3), cant = v.sup !== 'ss';
    return {
      L, A, mf,
      dTgrad,
      ss: M.alpha * steadyInt(v.P / A, M.lam, L, mf),
      uni: M.alpha * L * v.dTu * 1e-3,
      tauK: 1 / (M.a * ((Math.PI / (2 * L)) ** 2 + mf * mf)),
      kap, bend: cant ? (kap * L * L) / 2 : (kap * L * L) / 8, tilt: cant ? kap * L : (kap * L) / 2,
      rate0: (M.alpha * v.P) / (M.rho * M.c * A),
      tauC: (M.rho * M.c * A) / (v.h * per),
      amb: (P) => (M.alpha * L * v.dTa * 1e-3) / Math.sqrt(1 + ((TAU * ((M.rho * M.c * A) / (v.h * per))) / P) ** 2),
    };
  };
  TK.thermalCalc = (v) => { const M = mat(v.mat); return { M, r: calc(M, v) }; }; // used by the error budget
  const fmtT = (s) => (s < 120 ? TK.si(s, 's') : s < 7200 ? TK.num(s / 60, 3) + ' min' : s < 172800 ? TK.num(s / 3600, 3) + ' h' : TK.num(s / 86400, 3) + ' d');

  /* animation 1: the bar warms up from its heated end after switch-on, with the temperature along it and the drift of the end.
     animation 2: the room temperature swings, and the bar follows late and with a smaller swing. */
  const thAnim = (host, M, v, r) => {
    const DUR = 10, NX = 40, BX = 50, BW = 300, GX0 = 440, GX1 = 620, tEnd = 5 * r.tauK, Tm = Math.max(r.dTgrad, 1e-12), dm = Math.max(Math.abs(r.ss), 1e-18);
    const w = TAU / (v.per * 60), amp = 1 / Math.hypot(1, w * r.tauC), lag = Math.atan(w * r.tauC), aAmp = r.amb(v.per * 60);
    const cells = Array.from({ length: NX }, (_, i) => `<rect data-c x="0" y="112" width="8" height="34"/>`).join('');
    const line = (f, n = 120) => { let d = ''; for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${(GX0 + ((GX1 - GX0) * i) / n).toFixed(1)} ${f(i / n).toFixed(1)}`; return d; };
    const dcurve = line((u) => 186 - 116 * (drift(M, v.P, r.A, r.L, u * tEnd, r.mf) / (M.alpha ? dm : 1)));
    TK.anim(host, {
      id: 'thermal', dur: DUR, hold: 1, modes: [['load', 'Heat source switched on'], ['air', 'Room temperature swings']],
      setup(stage, mode) {
        const L = (x, y, tx, c = '', a = 'start', wd = 160, col = '') => `<text ${col ? `style="fill:var(${col})"` : ''} x="${x}" y="${y}" text-anchor="${a}" class="${c}" data-fit="${wd}">${TK.t(tx)}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 640 240" role="img" aria-label="${TK.esc(TK.t(mode === 'air' ? 'A bar in a room whose temperature swings slowly' : 'A bar that is heated at its right end and grows'))}">
          <rect data-room x="8" y="8" width="410" height="222" rx="10" fill="var(--s1)" opacity="0"/>
          <path class="s-ink" d="M${BX} 92V166"/>${[0, 1, 2, 3, 4].map((i) => `<path class="hatch" d="M${BX} ${98 + i * 15}l-11 9"/>`).join('')}
          ${cells}<rect data-o x="${BX}" y="112" height="34" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <path d="M${BX + BW} 100V172" stroke="var(--mute)" stroke-dasharray="3 4"/><path data-g stroke="var(--s2)" stroke-width="2.4" fill="none"/><text data-d x="${BX + BW}" y="190" text-anchor="middle"></text>
          ${mode === 'air' ? '' : `<path data-p fill="none" stroke="var(--s2)" stroke-width="2"/>${L(BX + 8, 36, 'temperature along the bar', '', 'start', 300)}`}
          ${mode === 'air' ? L(20, 30, 'room') : L(BX + BW + 58, 134, 'heat', '', 'middle', 50)}${L(BX, 212, 'expansion drawn enlarged', 'mt', 'start', 250)}
          <rect x="${GX0}" y="60" width="${GX1 - GX0}" height="136" fill="none" stroke="var(--line)"/>
          ${mode === 'air' ? `${L(GX0, 48, 'room', '', 'start', 80, '--s1')}${L(GX1, 48, 'bar', '', 'end', 80, '--s2')}<path d="M${GX0} 128H${GX1}" class="hatch"/><path d="${line((u) => 128 - 58 * Math.sin(u * 2 * TAU))}" fill="none" stroke="var(--s1)" stroke-width="1.8"/><path d="${line((u) => 128 - 58 * amp * Math.sin(u * 2 * TAU - lag))}" fill="none" stroke="var(--s2)" stroke-width="2.4"/><circle data-a r="4.5" fill="var(--s1)"/>`
            : `${L(GX0, 48, 'drift of the end', '', 'start', 110)}<text x="${GX1}" y="48" text-anchor="end" class="mt">${TK.si(r.ss, 'm')}</text><path d="M${GX0} 70H${GX1}" class="hatch" stroke-dasharray="4 4"/><path d="${dcurve}" fill="none" stroke="var(--s2)" opacity=".35" stroke-width="1.6"/>`}
          <path data-v stroke="var(--mute)" stroke-width="1"/><circle data-b r="4.5" fill="var(--s2)"/></svg>`;
      },
      draw(t, stage, mode) {
        const q = (a) => stage.querySelector(a), u = t / DUR, x = GX0 + u * (GX1 - GX0), cs = [...stage.querySelectorAll('[data-c]')];
        const heat = (k, c) => `color-mix(in srgb,var(${c}) ${Math.round(100 * Math.min(1, Math.abs(k)))}%,var(--panel2))`;
        let grow, d;
        if (mode === 'air') {
          const air = Math.sin(u * 2 * TAU), bar = amp * Math.sin(u * 2 * TAU - lag);
          grow = 9 * bar; d = aAmp * Math.sin(u * 2 * TAU - lag);
          q('[data-room]').setAttribute('fill', air > 0 ? 'var(--s2)' : 'var(--s1)'); q('[data-room]').setAttribute('opacity', (0.22 * Math.abs(air)).toFixed(3));
          cs.forEach((c) => (c.style.fill = heat(bar, bar > 0 ? '--s2' : '--s1')));
          q('[data-a]').setAttribute('cx', x); q('[data-a]').setAttribute('cy', 128 - 58 * air); q('[data-b]').setAttribute('cy', 128 - 58 * bar);
        } else {
          const tt = u * tEnd; let p = '';
          d = drift(M, v.P, r.A, r.L, tt, r.mf); grow = (24 * d) / dm;
          for (let i = 0; i <= NX; i++) {
            const T = Math.max(0, profile(M, v.P, r.A, r.L, ((i === NX ? NX : i + 0.5) / NX) * r.L, tt, r.mf)) / Tm;
            if (cs[i]) cs[i].style.fill = heat(T, '--s2');
            p += `${i ? 'L' : 'M'}${(BX + ((BW + grow) * i) / NX).toFixed(1)} ${(100 - 52 * T).toFixed(1)}`;
          }
          q('[data-p]').setAttribute('d', p); q('[data-b]').setAttribute('cy', 186 - (116 * d) / dm);
        }
        const wd = (BW + grow) / NX;
        cs.forEach((c, i) => { c.setAttribute('x', (BX + i * wd).toFixed(2)); c.setAttribute('width', (wd + 0.4).toFixed(2)); });
        q('[data-o]').setAttribute('width', (BW + grow).toFixed(2));
        q('[data-g]').setAttribute('d', `M${BX + BW} 160h${grow.toFixed(1)}`); q('[data-d]').textContent = TK.si(d, 'm');
        q('[data-v]').setAttribute('d', `M${x.toFixed(1)} 60V196`); q('[data-b]').setAttribute('cx', x);
      },
      label: (t, mode) => (mode === 'air' ? TK.td(`swing ${TK.num(v.per, 3)} min · the bar follows ${TK.num(lag / w / 60, 3)} min later with ${TK.num(100 * amp, 3)} % of the swing`)
        : TK.td(`${fmtT((t / DUR) * tEnd)} after switch-on`)),
    });
  };
  TK.register({
    id: 'thermal', short: 'Thermal drift', title: 'Thermal drift in the metrology loop', area: 'Measurement', chapter: '8.1.7, 8.5.2, 9.5.1.1',
    blurb: 'Expansion from a heat load and from the room: steady drift, conduction and convection time constants, material choice and thermal-centre compensation.',
    lede: 'Thermal effects are slow, but at nanometre level they often set the final limit (Section 9.5.1.1, "Thermal, the final frontier"). A heat source in the frame bends and stretches it, and room-temperature swings move everything a little. Choose the material and geometry here and see how far the metrology loop drifts and how fast.',
    inputs: [
      { id: 'mat', label: 'Material', type: 'select', value: 'steel', group: 'Part of the metrology loop', options: MAT.map((m) => [m[0], `${m[1]} · α ${TK.num(m[2] * 1e6, 3)} ppm/K`]) },
      { id: 'L', label: 'Length (reference point to sensor)', unit: 'mm', value: 300, min: 1, max: 5000, log: true },
      { id: 'A', label: 'Cross-section', unit: 'mm²', value: 400, min: 1, max: 1e5, log: true },
      { id: 'P', label: 'Heat into the far end', unit: 'W', value: 0.5, min: 0, max: 100, group: 'Heat load', help: 'motor, sensor or electronics' },
      { id: 'dTu', label: 'Uniform temperature change', unit: 'mK', value: 100, min: 0, max: 1e4, group: 'Environment' },
      { id: 'dTa', label: 'Air temperature swing (amplitude)', unit: 'mK', value: 50, min: 0, max: 5000 },
      { id: 'per', label: 'Period of the swing', unit: 'min', value: 30, min: 0.5, max: 1440, log: true, help: 'air-conditioning cycle' },
      { id: 'h', label: 'Heat transfer to air h', unit: 'W/(m²·K)', value: 5, min: 0.5, max: 200, log: true, help: '≈ 5 still air, 20–50 forced' },
      { id: 'side', label: 'Heat loss along the sides', type: 'select', value: 'none', options: [['none', 'None (insulated, worst case)'], ['conv', 'To the air, with h above']] },
      { id: 'dTx', label: 'Temperature difference across the thickness', unit: 'mK', value: 20, min: 0, max: 1e4, group: 'Bending from a gradient', help: 'one side warmer than the other' },
      { id: 'th', label: 'Thickness in the gradient direction', unit: 'mm', value: 20, min: 0.1, max: 1000, log: true },
      { id: 'sup', label: 'Support', type: 'select', value: 'cant', options: [['cant', 'Clamped at the reference (cantilever)'], ['ss', 'Supported at both ends (bow at mid-span)']] },
      { id: 'mat2', label: 'Compensating material', type: 'select', value: 'al', group: 'Thermal-centre compensation', options: MAT.map((m) => [m[0], m[1]]) },
    ],
    presets: [
      { name: 'Book 9.5.1.1: 300 mm silicon wafer, 1 K warmer', values: { mat: 'si', L: 150, A: 300 * 0.775, P: 0, dTu: 1000 } },
      { name: 'Steel metrology bar, 0.5 W sensor heat', values: { mat: 'steel', L: 300, A: 400, P: 0.5, dTu: 100, dTa: 50, per: 30, h: 5 } },
      { name: 'Same bar in Invar', values: { mat: 'invar', L: 300, A: 400, P: 0.5, dTu: 100, dTa: 50, per: 30, h: 5 } },
      { name: 'Aluminium frame, 5 W motor, forced air', values: { mat: 'al', L: 500, A: 2500, P: 5, dTu: 200, dTa: 100, per: 20, h: 30 } },
      { name: 'Zerodur reference in a ±50 mK lab', values: { mat: 'zerodur', L: 200, A: 1000, P: 0.05, dTu: 50, dTa: 50, per: 30, h: 5 } },
    ],
    layout: `<div class="card"><h3>Watch the bar grow</h3><div id="th-anim"></div><p class="an-cap">A heat source warms its own end first. The heat needs time to spread, so the drift goes on long after the part near the source feels warm. In the second view the whole room swings: a heavy bar follows late and by less, and that is why thermal mass protects against fast changes only.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="th-step"></div></div><div class="card"><div class="fig" id="th-amb"></div></div></div>
      <div class="card"><h3>Material comparison for this geometry and load</h3><div class="scroll" id="th-tab"></div></div>`,
    explain: `<div><h2>Two ways heat moves a frame</h2>
      <p>A <b>heat load</b>, such as a motor coil, a sensor head or electronics, flows through the part to wherever it is cooled. In steady state the temperature rises linearly along the path, and the part grows by α times the area under that temperature profile. That growth depends on α/λ, so a good conductor with a modest α can beat a poor conductor with a small α. A <b>change of the surroundings</b> warms the whole part. It grows by α·L·ΔT, smoothed by its convective time constant: thick, heavy parts in still air follow the room only slowly.</p>
      <div class="eq"><div data-tex="\\delta L_{ss}=\\frac{\\alpha}{\\lambda}\\,\\frac{P\\,L^2}{2A},\\qquad \\Delta T_{part}=\\frac{P\\,L}{\\lambda A}"></div>
      <div data-tex="\\tau_{cond}=\\frac{4L^2}{\\pi^2 a},\\qquad a=\\frac{\\lambda}{\\rho c},\\qquad \\left.\\frac{d\\,\\delta L}{dt}\\right|_{t=0}=\\frac{\\alpha\\,P}{\\rho c A}"></div>
      <div data-tex="\\delta L_{amb}=\\frac{\\alpha L\\,\\delta T_{air}}{\\sqrt{1+(\\omega\\tau_{conv})^2}},\\quad \\tau_{conv}=\\frac{\\rho c A}{h\\,p}"></div>
      <div data-tex="\\text{side losses: }\\int_0^L T\\,dx=\\frac{q}{\\lambda m^2}\\Big(1-\\frac{1}{\\cosh mL}\\Big),\\quad m=\\sqrt{\\frac{h\\,p}{\\lambda A}}"></div>
      <div data-tex="\\text{bending: }\\kappa=\\frac{\\alpha\\,\\Delta T_{thick}}{t},\\quad \\delta_{cant}=\\frac{\\kappa L^2}{2},\\quad \\delta_{mid}=\\frac{\\kappa L^2}{8}"></div>
      <div data-tex="\\text{thermal centre:}\\quad \\alpha_1L_1=\\alpha_2L_2\\;\\Rightarrow\\;\\delta L_{net}=0"></div></div>
      <div class="schem"><svg viewBox="0 0 460 150" role="img" aria-label="A bar held at the reference temperature at one end and heated at the other, with the linear temperature profile above it">
        <defs><linearGradient id="th-g" x1="0" x2="1"><stop offset="0" stop-color="var(--s1)" stop-opacity=".15"/><stop offset="1" stop-color="var(--s2)" stop-opacity=".6"/></linearGradient></defs>
        <line x1="40" y1="70" x2="40" y2="130" class="s-ink"/>${[0, 1, 2, 3, 4].map((i) => `<line x1="40" y1="${76 + i * 12}" x2="28" y2="${86 + i * 12}" class="hatch"/>`).join('')}
        <rect x="40" y="86" width="330" height="30" rx="3" style="fill:url(#th-g);stroke:var(--ink);stroke-width:2"/>
        <path d="M40 60 L370 22" class="s-acc"/><text x="190" y="72" class="mt">T(x): linear in steady state</text>
        <path d="M420 101 h-40" class="s-ink"/><path d="M380 101 l10 -6 v12z" class="f-ink"/><text x="395" y="90">P</text>
        <text x="52" y="140" class="mt">reference, T = T₀</text><text x="300" y="140" class="mt">sensor / heat source</text>
        <path d="M370 74 h30" class="s-ink" style="stroke-dasharray:3 3"/><text x="404" y="78">δL</text></svg></div></div>
      <div><h3>Design hints</h3><ul>
        <li>Keep heat sources out of the metrology loop, or remove the heat where it enters (water cooling, Peltier) so that P in the formula above is what remains.</li>
        <li>Steady drift from a heat load scales with α/λ. Compare the column in the table: aluminium and SiSiC are often better than stainless steel, despite α.</li>
        <li>For slow room changes a heavy, well-insulated frame is a low-pass filter. For fast changes only a small α helps.</li>
        <li>A temperature difference across the thickness bends a part: one side grows more than the other. A few tens of millikelvin across a 20 mm steel beam already tilt a 300 mm cantilever by microradians, which an Abbe offset turns into position error. Symmetric heat paths avoid it.</li>
        <li>Place the sensor at the thermal centre (Section 8.5.2), the point that does not move when the temperature changes. A re-entrant part of a second material with α₁L₁ = α₂L₂ moves it there.</li>
        <li>One degree over a 300 mm silicon wafer moves its edge by about 400 nm (Section 9.5.1.1). This is why wafers are clamped on many small pimples.</li></ul>
        <p class="note">Model: a uniform bar, one end at a fixed temperature, heat entering the other end; along the sides either no heat loss (worst case) or convection to the air (fin model). Bending assumes a linear temperature profile through the thickness and a free, unloaded beam. The air-temperature response uses a lumped convective time constant (valid when λ is large compared with h times the thickness). Material data are typical room-temperature values: check your supplier's data sheet.</p>
        <p class="ref-tag">Book: 8.1.7 (thermal root cause of disturbances), 8.5.2 (thermal centre of capacitive sensors), 9.5.1.1 (thermal effects in wafer scanners). Heat-equation solution: standard conduction theory.</p></div>`,
    update(v, el) {
      const M = mat(v.mat), M2 = mat(v.mat2), r = calc(M, v);
      const L2 = (M.alpha * r.L) / M2.alpha;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Drift from the heat load', value: TK.si(r.ss, 'm'), big: true, sub: `steady state · ${TK.num(r.dTgrad * 1e3, 3)} mK across the part${r.mf ? ' · with side losses' : ''}` },
        { label: 'Uniform ΔT expansion', value: TK.si(r.uni, 'm'), sub: `α·L·ΔT, ${TK.num(M.alpha * 1e6, 3)} ppm/K` },
        { label: 'Conduction time constant', value: fmtT(r.tauK), sub: 'slowest mode of the heat flow' },
        { label: 'Initial drift rate', value: TK.si(r.rate0, 'm/s'), sub: `${TK.si(r.rate0 * 60, 'm')} per minute after switch-on` },
        { label: 'Convective time constant', value: fmtT(r.tauC), sub: `h = ${TK.num(v.h, 3)} W/(m²·K)` },
        { label: 'Drift from air swing', value: TK.si(r.amb(v.per * 60), 'm'), sub: `amplitude, ${TK.num(v.dTa, 3)} mK every ${TK.num(v.per, 3)} min` },
        { label: v.sup === 'ss' ? 'Bow at mid-span' : 'Bending deflection at the end', value: TK.si(r.bend, 'm'), sub: `curvature ${TK.num(r.kap, 3)} 1/m · tilt ${TK.si(r.tilt, 'rad')}` },
        { label: TK.t('Re-entrant length in {}').replace('{}', TK.t(M2.name)), noT: true, wide: true, value: isFinite(L2) && L2 < 1e3 ? TK.si(L2, 'm') : '—', sub: L2 > 10 * r.L ? 'impractically long: choose a material with a larger α' : 'puts the thermal centre at the sensor (α₁L₁ = α₂L₂)', warn: L2 > 10 * r.L },
      ]);
      thAnim(el.querySelector('#th-anim'), M, v, r);
      // step response after switching on P
      const tEnd = 5 * r.tauK, t = Array.from({ length: 241 }, (_, i) => (tEnd * i) / 240);
      const sc = tEnd > 7200 ? [3600, 'h'] : tEnd > 120 ? [60, 'min'] : [1, 's'];
      TK.plot(el.querySelector('#th-step'), {
        title: `Drift after switching on ${TK.si(v.P, 'W')}`, xlabel: `Time [${sc[1]}]`, ylabel: 'δL [m]', xname: 't', xfmt: (x) => TK.num(x, 3) + ' ' + sc[1], yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: t.map((x) => x / sc[0]), y: t.map((x) => drift(M, v.P, r.A, r.L, x, r.mf)), name: M.name },
          { x: [0, tEnd / sc[0]], y: [r.ss, r.ss], name: 'steady state', color: 'var(--s4)', dash: '5 4', width: 1.2, noTip: true }],
        vlines: [{ x: r.tauK / sc[0], label: 'τ' }],
      });
      // air-temperature swings: drift amplitude vs period, for this material and references
      const pers = TK.logspace(60, 86400 * 2, 160);
      const refs = [M, ...['al', 'invar', 'zerodur'].filter((id) => id !== M.id).map(mat)];
      TK.plot(el.querySelector('#th-amb'), {
        title: `Drift from ±${TK.num(v.dTa, 3)} mK air swings`, xlog: true, ylog: true, xlabel: 'Period [min]', ylabel: 'δL amplitude [m]', xname: 'period', xfmt: (x) => TK.num(x, 3) + ' min', yfmt: (y) => TK.si(y, 'm'), legend: true,
        series: refs.map((m, i) => { const rr = calc(m, v); return { x: pers.map((p) => p / 60), y: pers.map(rr.amb), name: m.name, color: TK.palette[i], width: i ? 1.4 : 2.4, dash: i ? '5 3' : undefined }; }),
        vlines: [{ x: v.per, label: 'your cycle' }],
      });
      const rows = MAT.map((m) => mat(m[0])).map((m) => ({ m, r: calc(m, v) }));
      const best = Math.min(...rows.map((x) => x.r.ss || x.m.alpha));
      el.querySelector('#th-tab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Material</th><th>α [ppm/K]</th><th>λ [W/(m·K)]</th><th>α/λ [nm·m/W]</th><th>Drift, heat load</th><th>τ conduction</th><th>Drift per K uniform</th></tr></thead><tbody>${rows.map(({ m, r: q }) => `<tr${m.id === M.id ? ' style="font-weight:600"' : ''}><td>${TK.esc(m.name)}</td><td class="n">${TK.num(m.alpha * 1e6, 3)}</td><td class="n">${TK.num(m.lam, 3)}</td><td class="n">${TK.num((m.alpha / m.lam) * 1e9, 3)}</td><td class="n">${TK.si(q.ss, 'm')}${v.P > 0 && q.ss <= best * 1.0001 ? ' ★' : ''}</td><td class="n">${fmtT(q.tauK)}</td><td class="n">${TK.si(m.alpha * q.L, 'm')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:6px 0 0">Same length, cross-section and heat load for every material. ★ = least drift from the heat load.</p>`, true);
      window.dispatchEvent(new CustomEvent('thermal-changed'));
    },
  });
}
