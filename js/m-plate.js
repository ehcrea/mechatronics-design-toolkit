/* Module: local heat source on a plate, 2-D temperature field and drift; transient bending from heating one face */
{
  const MAT = TK.thermalMaterials, mat = TK.thermalMat;
  const NM = 60; // modes in x and in y
  const fmtT = (s) => (s < 120 ? TK.si(s, 's') : s < 7200 ? TK.num(s / 60, 3) + ' min' : s < 172800 ? TK.num(s / 3600, 3) + ' h' : TK.num(s / 86400, 3) + ' d');

  /* Plate 0…a × 0…b, thickness t, edges held at ambient, both faces lose heat to the air (h).
     Heat P on a square patch s × s at (x0, y0). In-plane conduction with face losses:
       λ t ∇²T − 2h T + q″ = 0  →  T = Σ A_mn sin(mπx/a) sin(nπy/b),  A_mn = Q_mn / (λ t (α_m² + β_n²) + 2h)
     Each mode settles with τ_mn = ρ c t / (λ t (α_m² + β_n²) + 2h). */
  const field = (M, g) => {
    const { a, b, t, h, P, x0, y0, s } = g;
    const x1 = Math.max(0, x0 - s / 2), x2 = Math.min(a, x0 + s / 2), y1 = Math.max(0, y0 - s / 2), y2 = Math.min(b, y0 + s / 2);
    const area = Math.max(1e-12, (x2 - x1) * (y2 - y1)), qpp = P / area;
    const A = [], tau = [];
    for (let m = 1; m <= NM; m++) {
      const am = (m * Math.PI) / a, Ix = (Math.cos(am * x1) - Math.cos(am * x2)) / am;
      const rA = [], rT = [];
      for (let n = 1; n <= NM; n++) {
        const bn = (n * Math.PI) / b, Iy = (Math.cos(bn * y1) - Math.cos(bn * y2)) / bn;
        const D = M.lam * t * (am * am + bn * bn) + 2 * h;
        rA.push(((4 / (a * b)) * qpp * Ix * Iy) / D);
        rT.push((M.rho * M.c * t) / D);
      }
      A.push(rA); tau.push(rT);
    }
    const T = (x, y) => {
      let sum = 0;
      for (let m = 0; m < NM; m++) { const sx = Math.sin(((m + 1) * Math.PI * x) / a); if (!sx) continue; for (let n = 0; n < NM; n++) sum += A[m][n] * sx * Math.sin(((n + 1) * Math.PI * y) / b); }
      return sum;
    };
    // ∫ T ds along the straight line p → q, per mode (Simpson), for the drift α ∫ T ds
    const lineInt = (p, q, K = 400) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), I = A.map((r) => r.map(() => 0));
      if (L === 0) return { L, I };
      const Sx = [], Sy = [], w = [];
      for (let k = 0; k <= K; k++) w.push(((k === 0 || k === K ? 1 : k % 2 ? 4 : 2) * L) / (3 * K));
      for (let m = 0; m < NM; m++) { Sx.push([]); Sy.push([]); for (let k = 0; k <= K; k++) { const u = k / K; Sx[m].push(Math.sin(((m + 1) * Math.PI * (p[0] + u * (q[0] - p[0]))) / a)); Sy[m].push(Math.sin(((m + 1) * Math.PI * (p[1] + u * (q[1] - p[1]))) / b)); } }
      for (let m = 0; m < NM; m++) for (let n = 0; n < NM; n++) { let sum = 0; for (let k = 0; k <= K; k++) sum += w[k] * Sx[m][k] * Sy[n][k]; I[m][n] = sum; }
      return { L, I };
    };
    // ∫∫ T dA: only odd m and n contribute
    let mean = 0;
    for (let m = 0; m < NM; m += 2) for (let n = 0; n < NM; n += 2) mean += A[m][n] * ((2 * a) / ((m + 1) * Math.PI)) * ((2 * b) / ((n + 1) * Math.PI));
    return { A, tau, T, lineInt, intT: mean, tau1: tau[0][0] };
  };
  TK.plateField = field;

  /* Plate heated with flux q on one face (z = t); the other face (z = 0) insulated ('ins') or held at ambient ('sink').
     Curvature κ = 12/t³ ∫ α T (z − t/2) dz, from the series solution of the 1-D heat equation through the thickness. */
  const bend = (M, q, t, back, time) => {
    let k = 0;
    if (back === 'sink') {
      k = (M.alpha * q) / M.lam;
      for (let n = 1; n <= 200; n++) {
        const be = ((2 * n - 1) * Math.PI) / (2 * t), sg = n % 2 ? 1 : -1, c = (2 * q * sg) / (M.lam * t * be * be);
        k -= ((12 * M.alpha) / t ** 3) * c * (sg / (be * be) - t / (2 * be)) * Math.exp(-M.a * be * be * time);
      }
    } else {
      k = (M.alpha * q) / (2 * M.lam);
      for (let n = 1; n <= 399; n += 2) {
        const kk = (n * Math.PI) / t, d = (2 * q) / (M.lam * t * kk * kk);
        k += ((12 * M.alpha) / t ** 3) * d * (-2 / (kk * kk)) * Math.exp(-M.a * kk * kk * time);
      }
    }
    return k;
  };
  TK.plateBend = bend;

  const VIR = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
  const col = (u) => { u = Math.max(0, Math.min(1, u)) * 4; const i = Math.min(3, Math.floor(u)), f = u - i, A = VIR[i], B = VIR[i + 1]; return `rgb(${A.map((c, j) => Math.round(c + f * (B[j] - c))).join(',')})`; };

  TK.register({
    id: 'plate', short: 'Heat on a plate', title: 'Local heat source on a plate', area: 'Measurement', chapter: '8.1.7, 9.5.1.1',
    blurb: '2-D temperature field around a local heat source, drift between two points, heat lost to the air, and transient bending when one face is heated.',
    lede: 'A motor, a sensor head or an amplifier on a base plate makes a warm spot. The plate grows most around it, so the distance between two points on the plate drifts by an amount that depends on where they are. Heating one face also bends the plate, first strongly and then less as the heat soaks through. Place the source and the measurement points and see what moves and how fast.',
    inputs: [
      { id: 'mat', label: 'Material', type: 'select', value: 'al', group: 'Plate', options: MAT.map((m) => [m[0], `${m[1]} · α ${TK.num(m[2] * 1e6, 3)} ppm/K`]) },
      { id: 'a', label: 'Length x', unit: 'mm', value: 400, min: 10, max: 5000, log: true },
      { id: 'b', label: 'Width y', unit: 'mm', value: 300, min: 10, max: 5000, log: true },
      { id: 't', label: 'Thickness', unit: 'mm', value: 20, min: 0.5, max: 500, log: true },
      { id: 'h', label: 'Heat transfer to air h (each face)', unit: 'W/(m²·K)', value: 5, min: 0, max: 200, help: 'edges are held at ambient by the frame' },
      { id: 'P', label: 'Heat of the source', unit: 'W', value: 5, min: 0, max: 500, group: 'Local heat source' },
      { id: 'x0', label: 'Source position x', unit: 'mm', value: 100, min: 0, max: 5000 },
      { id: 'y0', label: 'Source position y', unit: 'mm', value: 100, min: 0, max: 5000 },
      { id: 's', label: 'Source size (square)', unit: 'mm', value: 40, min: 1, max: 1000, log: true },
      { id: 'xa', label: 'Reference point A, x', unit: 'mm', value: 200, min: 0, max: 5000, group: 'Measurement points' },
      { id: 'ya', label: 'Reference point A, y', unit: 'mm', value: 150, min: 0, max: 5000 },
      { id: 'xb', label: 'Sensor point B, x', unit: 'mm', value: 350, min: 0, max: 5000 },
      { id: 'yb', label: 'Sensor point B, y', unit: 'mm', value: 150, min: 0, max: 5000 },
      { id: 'q', label: 'Heat flux into one face', unit: 'W/m²', value: 20, min: 0, max: 1e4, log: false, group: 'Heating one face (bending)', help: 'radiation, a lamp or a heater mat' },
      { id: 'back', label: 'Other face', type: 'select', value: 'ins', options: [['ins', 'Insulated (the plate warms up)'], ['sink', 'Held at ambient (cooled plate)']] },
      { id: 'sup', label: 'Support along x', type: 'select', value: 'ss', options: [['ss', 'Supported at both ends (bow at mid-span)'], ['cant', 'Clamped at one end (cantilever)']] },
    ],
    presets: [
      { name: 'Aluminium base plate, 5 W motor near a corner', values: { mat: 'al', a: 400, b: 300, t: 20, h: 5, P: 5, x0: 100, y0: 100, s: 40, xa: 200, ya: 150, xb: 350, yb: 150 } },
      { name: 'Same plate in stainless steel', values: { mat: 'ss', a: 400, b: 300, t: 20, h: 5, P: 5, x0: 100, y0: 100, s: 40, xa: 200, ya: 150, xb: 350, yb: 150 } },
      { name: 'Granite table, 2 W sensor head in the middle', values: { mat: 'granite', a: 1000, b: 800, t: 150, h: 5, P: 2, x0: 500, y0: 400, s: 60, xa: 100, ya: 400, xb: 500, yb: 400, q: 5 } },
      { name: 'SiSiC chuck, 0.5 W hot spot, 20 W/m² on top', values: { mat: 'sic', a: 320, b: 320, t: 15, h: 10, P: 0.5, x0: 160, y0: 160, s: 20, xa: 40, ya: 160, xb: 280, yb: 160, q: 20, back: 'sink' } },
    ],
    layout: `<div class="card"><h3>Temperature rise in the plate (steady state)</h3><div id="pl-map" class="plate-map"></div></div>
      <div class="grid2"><div class="card"><div class="fig" id="pl-drift"></div></div><div class="card"><div class="fig" id="pl-bend"></div></div></div>`,
    explain: `<div><h2>Where the heat goes</h2>
      <p>The heat of a local source spreads through the plate to the edges, which the frame keeps at ambient temperature, and leaves through both faces to the air. The temperature peaks at the source and falls off over a distance set by the ratio of conduction in the plate to the loss to the air. A thick plate of a good conductor spreads the heat widely and keeps the peak low. A thin plate of a poor conductor gets a hot, local spot.</p>
      <div class="eq"><div data-tex="\\lambda t\\,\\nabla^2 T-2h\\,T+q''=0,\\qquad T=\\sum_{m,n}A_{mn}\\sin\\frac{m\\pi x}{a}\\sin\\frac{n\\pi y}{b}"></div>
      <div data-tex="A_{mn}=\\frac{Q_{mn}}{\\lambda t\\,(\\alpha_m^2+\\beta_n^2)+2h},\\qquad \\tau_{mn}=\\frac{\\rho c\\,t}{\\lambda t\\,(\\alpha_m^2+\\beta_n^2)+2h}"></div>
      <div data-tex="\\delta_{AB}\\approx\\alpha\\int_A^B T\\,ds"></div></div>
      <h3>Drift between two points</h3>
      <p>A part that is free to expand grows by α times the temperature integrated along the line between two points. Two points close to the source drift apart much more than two points at the same distance on the cold side. Put the reference and the sensor so that the line between them stays away from the heat, or put them on either side of it symmetrically when only their sum matters.</p>
      <h3>Bending when one face is heated</h3>
      <p>Heat entering one face makes that face warmer than the other, so it expands more and the plate bends. If the other face is cooled, a steady temperature difference remains and the plate stays bent. If the other face is insulated, the plate keeps warming up as a whole, but the curvature settles at half of the cooled value. In both cases the curvature does not depend on the thickness, only on the heat flux and on α/λ.</p>
      <div class="eq"><div data-tex="\\kappa=\\frac{12}{t^3}\\int_0^t \\alpha\\,T(z)\\Big(z-\\frac{t}{2}\\Big)dz,\\qquad \\kappa_{cooled}=\\frac{\\alpha q}{\\lambda},\\qquad \\kappa_{insulated}=\\frac{\\alpha q}{2\\lambda}"></div></div></div>
      <div><h3>Design hints</h3><ul>
        <li>Spread the heat before it reaches the metrology frame: a copper or aluminium heat spreader under a motor lowers the peak temperature and the local drift.</li>
        <li>Thermal drift in a plate is a local effect. Keep heat sources away from the line between the reference and the sensor.</li>
        <li>Bending from heating one face scales with α/λ, as the drift from a heat load does. SiSiC and aluminium bend less than stainless steel or granite for the same heat flux.</li>
        <li>The time constant grows with the square of the plate size: large granite tables take hours to settle after a change in heat load.</li></ul>
        <p class="note">Model: a uniform plate, edges at ambient temperature, the same heat transfer coefficient on both faces, temperature uniform through the thickness for the in-plane field. The drift between two points assumes free expansion along the line (no constraint stresses). Bending uses a 1-D model through the thickness with a uniform heat flux and treats the plate as a beam along x. Use a finite-element model for complex shapes and mounts.</p>
        <p class="ref-tag">Book: 8.1.7 (thermal disturbances), 9.5.1.1 (thermal effects in wafer scanners). Solutions: standard conduction theory (double Fourier series; 1-D transient conduction).</p></div>`,
    update(v, el) {
      const M = mat(v.mat), mm = 1e-3;
      const a = v.a * mm, b = v.b * mm, t = v.t * mm;
      const cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
      const g = { a, b, t, h: v.h, P: v.P, x0: cl(v.x0 * mm, 0, a), y0: cl(v.y0 * mm, 0, b), s: v.s * mm };
      const F = field(M, g);
      const pA = [cl(v.xa * mm, 0, a), cl(v.ya * mm, 0, b)], pB = [cl(v.xb * mm, 0, a), cl(v.yb * mm, 0, b)];
      const LI = F.lineInt(pA, pB);
      const driftAt = (time) => { let d = 0; for (let m = 0; m < NM; m++) for (let n = 0; n < NM; n++) d += F.A[m][n] * LI.I[m][n] * (time === Infinity ? 1 : 1 - Math.exp(-time / F.tau[m][n])); return M.alpha * d; };
      const dSS = driftAt(Infinity), Tpk = F.T(g.x0, g.y0);
      const toAir = v.P > 0 ? (2 * v.h * F.intT) / v.P : 0;
      const kapSS = bend(M, v.q, t, v.back, Infinity), span = v.sup === 'cant' ? 0.5 : 0.125;
      const tauB = v.back === 'sink' ? (4 * t * t) / (Math.PI ** 2 * M.a) : (t * t) / (Math.PI ** 2 * M.a);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Drift between A and B', value: TK.si(dSS, 'm'), big: true, sub: `steady state · ${TK.si(LI.L, 'm')} apart · mean rise ${TK.num((LI.L ? dSS / (M.alpha * LI.L) : 0) * 1e3, 3)} mK` },
        { label: 'Peak temperature rise', value: TK.num(Tpk * 1e3, 3) + ' mK', sub: 'at the source' },
        { label: 'Temperature at A and B', value: `${TK.num(F.T(...pA) * 1e3, 3)} · ${TK.num(F.T(...pB) * 1e3, 3)} mK` },
        { label: 'Plate time constant', value: fmtT(F.tau1), sub: 'slowest mode of the plate' },
        { label: 'Heat lost to the air', value: TK.num(toAir * 100, 3) + ' %', sub: 'the rest flows to the edges' },
        { label: v.sup === 'cant' ? 'Bending deflection at the end' : 'Bow at mid-span', value: TK.si(kapSS * span * a * a, 'm'), sub: `heating one face · curvature ${TK.num(kapSS, 3)} 1/m` },
        { label: 'Bending time constant', value: fmtT(tauB), sub: v.back === 'sink' ? 'through the thickness' : `through the thickness · the plate warms ${TK.si((v.q / (M.rho * M.c * t)) * 3600, 'K')} per hour` },
      ]);
      // temperature map
      const nx = 64, ny = Math.max(8, Math.min(64, Math.round((64 * b) / a))), W = 600, H = Math.round((W * b) / a);
      const Sx = [], Sy = [];
      for (let m = 0; m < NM; m++) { Sx.push(Array.from({ length: nx }, (_, i) => Math.sin(((m + 1) * Math.PI * (i + 0.5)) / nx))); Sy.push(Array.from({ length: ny }, (_, j) => Math.sin(((m + 1) * Math.PI * (j + 0.5)) / ny))); }
      const Bm = F.A.map((row) => Array.from({ length: ny }, (_, j) => row.reduce((s, A, n) => s + A * Sy[n][j], 0)));
      let Tmax = 1e-15;
      const grid = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => { let s = 0; for (let m = 0; m < NM; m++) s += Sx[m][i] * Bm[m][j]; if (s > Tmax) Tmax = s; return s; }));
      const cw = W / nx, ch = H / ny, X = (x) => (x / a) * W, Y = (y) => H - (y / b) * H;
      let o = '';
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) o += `<rect x="${(i * cw).toFixed(1)}" y="${(H - (j + 1) * ch).toFixed(1)}" width="${(cw + 0.6).toFixed(1)}" height="${(ch + 0.6).toFixed(1)}" fill="${col(grid[j][i] / Tmax)}"/>`;
      const sx0 = X(Math.max(0, g.x0 - g.s / 2)), sx1 = X(Math.min(a, g.x0 + g.s / 2)), sy0 = Y(Math.min(b, g.y0 + g.s / 2)), sy1 = Y(Math.max(0, g.y0 - g.s / 2));
      o += `<rect x="${sx0}" y="${sy0}" width="${sx1 - sx0}" height="${sy1 - sy0}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 3"/>`;
      o += `<line x1="${X(pA[0])}" y1="${Y(pA[1])}" x2="${X(pB[0])}" y2="${Y(pB[1])}" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/>`;
      [[pA, 'A'], [pB, 'B']].forEach(([p, l]) => (o += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="#fff" stroke="#000" stroke-width="1.5"/><text x="${X(p[0]) + 9}" y="${Y(p[1]) - 8}" style="fill:#fff;font:600 15px system-ui;paint-order:stroke;stroke:#000;stroke-width:3px">${l}</text>`));
      const bar = Array.from({ length: 5 }, (_, i) => `<stop offset="${i / 4}" stop-color="${col(i / 4)}"/>`).join('');
      el.querySelector('#pl-map').innerHTML = `<svg viewBox="0 0 ${W} ${H + 34}" shape-rendering="crispEdges" role="img" aria-label="Temperature map of the plate" style="width:100%;max-width:${W}px;display:block">
        <defs><linearGradient id="pl-cb">${bar}</linearGradient></defs>${o}<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="var(--line2)"/>
        <rect x="0" y="${H + 10}" width="${W * 0.5}" height="10" fill="url(#pl-cb)"/><text x="0" y="${H + 33}" class="mt" style="font-size:12px;fill:var(--mute)">0</text>
        <text x="${W * 0.5}" y="${H + 33}" text-anchor="end" style="font-size:12px;fill:var(--mute)">${TK.num(Tmax * 1e3, 3)} mK</text>
        <text x="${W}" y="${H + 20}" text-anchor="end" style="font-size:12px;fill:var(--mute)">${TK.num(v.a, 4)} × ${TK.num(v.b, 4)} mm</text></svg>`;
      // drift after switching on the source
      const tEnd = 5 * F.tau1, tt = Array.from({ length: 161 }, (_, i) => (tEnd * i) / 160);
      const sc = tEnd > 7200 ? [3600, 'h'] : tEnd > 120 ? [60, 'min'] : [1, 's'];
      TK.plot(el.querySelector('#pl-drift'), {
        title: `Drift A–B after switching on ${TK.si(v.P, 'W')}`, xlabel: `Time [${sc[1]}]`, ylabel: 'δ [m]', xname: 't', xfmt: (x) => TK.num(x, 3) + ' ' + sc[1], yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: tt.map((x) => x / sc[0]), y: tt.map(driftAt), name: M.name }, { x: [0, tEnd / sc[0]], y: [dSS, dSS], name: 'steady state', color: 'var(--s4)', dash: '5 4', width: 1.2, noTip: true }],
        vlines: [{ x: F.tau1 / sc[0], label: 'τ' }],
      });
      // bending after the face heating starts
      const tE = 5 * tauB, tb = Array.from({ length: 161 }, (_, i) => (tE * i) / 160);
      const sb = tE > 7200 ? [3600, 'h'] : tE > 120 ? [60, 'min'] : [1, 's'];
      TK.plot(el.querySelector('#pl-bend'), {
        title: `Bending after ${TK.num(v.q, 3)} W/m² starts on one face`, xlabel: `Time [${sb[1]}]`, ylabel: v.sup === 'cant' ? 'Deflection at the end [m]' : 'Bow at mid-span [m]', xname: 't', xfmt: (x) => TK.num(x, 3) + ' ' + sb[1], yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: tb.map((x) => x / sb[0]), y: tb.map((x) => bend(M, v.q, t, v.back, x) * span * a * a), name: v.back === 'sink' ? 'other face cooled' : 'other face insulated' },
          { x: tb.map((x) => x / sb[0]), y: tb.map((x) => bend(M, v.q, t, v.back === 'sink' ? 'ins' : 'sink', x) * span * a * a), name: v.back === 'sink' ? 'other face insulated' : 'other face cooled', color: 'var(--s6)', dash: '5 3', width: 1.2 }],
        vlines: [{ x: tauB / sb[0], label: 'τ' }],
      });
    },
  });
}
