/* Module: thermal drift in the metrology loop (8.1.7, 8.5.2, 9.5.1.1) */
{
  const { TAU } = TK;
  /* [id, name, α 1/K, λ W/(m·K), ρ kg/m³, c J/(kg·K)]: typical room-temperature values */
  const MAT = [
    ['al', 'Aluminium 6061', 23.6e-6, 167, 2700, 896],
    ['steel', 'Steel (C45)', 11.5e-6, 50, 7850, 460],
    ['ss', 'Stainless steel 304', 16e-6, 16.2, 8000, 500],
    ['invar', 'Invar 36', 1.3e-6, 10.4, 8050, 515],
    ['ti', 'Titanium Ti-6Al-4V', 8.6e-6, 6.7, 4430, 526],
    ['cu', 'Copper', 16.5e-6, 390, 8960, 385],
    ['granite', 'Granite', 7e-6, 2.8, 2650, 790],
    ['alox', 'Alumina Al₂O₃ 99.5 %', 7.5e-6, 30, 3900, 880],
    ['sic', 'SiSiC ceramic', 2.6e-6, 150, 3100, 680],
    ['si', 'Silicon', 2.6e-6, 148, 2330, 705],
    ['fs', 'Fused silica', 0.55e-6, 1.38, 2200, 740],
    ['zerodur', 'Zerodur (class 0)', 0.02e-6, 1.46, 2530, 800],
  ];
  const mat = (id) => { const m = MAT.find((x) => x[0] === id) || MAT[0]; return { id: m[0], name: m[1], alpha: m[2], lam: m[3], rho: m[4], c: m[5], a: m[3] / (m[4] * m[5]) }; };
  TK.thermalMaterials = MAT;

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
  const fmtT = (s) => (s < 120 ? TK.si(s, 's') : s < 7200 ? TK.num(s / 60, 3) + ' min' : s < 172800 ? TK.num(s / 3600, 3) + ' h' : TK.num(s / 86400, 3) + ' d');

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
    layout: `<div class="grid2"><div class="card"><div class="fig" id="th-step"></div></div><div class="card"><div class="fig" id="th-amb"></div></div></div>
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
        { label: TK.t('Re-entrant length in {}').replace('{}', TK.t(M2.name)), wide: true, value: isFinite(L2) && L2 < 1e3 ? TK.si(L2, 'm') : '—', sub: L2 > 10 * r.L ? 'impractically long: choose a material with a larger α' : 'puts the thermal centre at the sensor (α₁L₁ = α₂L₂)', warn: L2 > 10 * r.L },
      ]);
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
      el.querySelector('#th-tab').innerHTML = `<table class="t"><thead><tr><th>Material</th><th>α [ppm/K]</th><th>λ [W/(m·K)]</th><th>α/λ [nm·m/W]</th><th>Drift, heat load</th><th>τ conduction</th><th>Drift per K uniform</th></tr></thead><tbody>${rows.map(({ m, r: q }) => `<tr${m.id === M.id ? ' style="font-weight:600"' : ''}><td>${TK.esc(m.name)}</td><td class="n">${TK.num(m.alpha * 1e6, 3)}</td><td class="n">${TK.num(m.lam, 3)}</td><td class="n">${TK.num((m.alpha / m.lam) * 1e9, 3)}</td><td class="n">${TK.si(q.ss, 'm')}${v.P > 0 && q.ss <= best * 1.0001 ? ' ★' : ''}</td><td class="n">${fmtT(q.tauK)}</td><td class="n">${TK.si(m.alpha * q.L, 'm')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:6px 0 0">Same length, cross-section and heat load for every material. ★ = least drift from the heat load.</p>`;
    },
  });
}
