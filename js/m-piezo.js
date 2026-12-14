/* Module: piezoelectric stack actuator (Ch. 5.5) */
{
  const { TAU, eps0 } = TK;
  /* animation: the voltage rises and falls (raised cosine, 4 s per cycle, quasi-static). The stack pushes the moved mass up
     against the load spring; the operating point slides along the load-spring line while the piezo line shifts with V. */
  const CYC = 4, DUR = 8;
  const pzAnim = (host, p) => {
    const { V, D0, Fb, kp, kL, n } = p;
    const u = (t) => (1 - Math.cos((TAU * t) / CYC)) / 2;
    const at = (t) => { const x = u(t), D = (D0 * x * kp) / (kp + kL); return { x, Vn: V * x, D, F: kL * D, free: D0 * x }; };
    const GX0 = 380, GX1 = 640, GY0 = 30, GY1 = 210, gx = (d) => GX0 + (d / (D0 * 1.05)) * (GX1 - GX0), gy = (F) => GY1 - (F / (Fb * 1.05)) * (GY1 - GY0);
    const PX = 30, H0 = 72; // drawn extension at the full free stroke, stack height at 0 V
    TK.anim(host, {
      id: 'piezo',
      dur: DUR, hold: 0,
      label: (t) => { const q = at(t); return TK.td(`V = ${TK.si(q.Vn, 'V')} · stroke ${TK.si(q.D, 'm')} of ${TK.si(q.free, 'm')} free · force on the load ${TK.si(q.F, 'N')}`); },
      draw(t, stage) {
        const q = at(t), layers = Math.min(12, n), hS = H0 + (PX * q.D) / D0;
        let o = `<rect x="40" y="200" width="200" height="14" class="f-body"/>${Array.from({ length: 12 }, (_, j) => `<line x1="${46 + j * 16}" y1="214" x2="${38 + j * 16}" y2="224" class="hatch"/>`).join('')}`;
        // stack: layers alternating, height grows with the stroke (stroke drawn exaggerated)
        for (let j = 0; j < layers; j++) { const h = hS / layers, y = 200 - (j + 1) * h; o += `<rect x="100" y="${y.toFixed(1)}" width="80" height="${h.toFixed(1)}" fill="var(--acc)" fill-opacity="${j % 2 ? 0.18 : 0.32}" stroke="var(--acc)" stroke-width=".6"/>`; }
        const ytop = 200 - hS;
        o += `<line x1="184" x2="236" y1="${(200 - H0 - PX * q.x).toFixed(1)}" y2="${(200 - H0 - PX * q.x).toFixed(1)}" stroke="var(--s2)" stroke-dasharray="4 3"/><text x="240" y="${(204 - H0 - PX * q.x).toFixed(1)}" class="mt" data-fit="110">${TK.t('free stroke')}</text>
          <rect x="80" y="${(ytop - 22).toFixed(1)}" width="120" height="22" rx="4" class="f-body"/><text x="140" y="${(ytop - 6).toFixed(1)}" text-anchor="middle">m</text>`;
        if (kL > 0) { const yb = ytop - 22, ya = 22, nz = 8, h = (yb - ya) / (nz + 2); let d = `M140 ${ya}L140 ${ya + h}`; for (let j = 0; j < nz; j++) d += `L${140 + (j % 2 ? -10 : 10)} ${(ya + h * (j + 1.5)).toFixed(1)}`; o += `<path d="${d}L140 ${(yb - h).toFixed(1)}L140 ${yb.toFixed(1)}" class="s-ink" stroke-linejoin="round"/><line x1="80" x2="200" y1="22" y2="22" class="s-ink"/>${Array.from({ length: 8 }, (_, j) => `<line x1="${84 + j * 15}" y1="22" x2="${92 + j * 15}" y2="14" class="hatch"/>`).join('')}<text x="156" y="${((22 + yb) / 2 + 4).toFixed(1)}" class="mt">k_L</text>`; }
        o += `<text x="40" y="244" class="mt" data-fit="300">${TK.t('stroke drawn enlarged')} · ${TK.esc(TK.si(q.Vn, 'V'))}</text>`;
        // load line chart
        o += `<rect x="${GX0}" y="${GY0}" width="${GX1 - GX0}" height="${GY1 - GY0}" fill="none" stroke="var(--line)"/>
          <path d="M${gx(0)} ${gy(Fb)}L${gx(D0)} ${gy(0)}" stroke="var(--s2)" stroke-opacity=".3" stroke-width="1.5"/>
          <path d="M${gx(0)} ${gy(Fb * q.x)}L${gx(D0 * q.x)} ${gy(0)}" stroke="var(--s2)" stroke-width="2.2"/>
          <path d="M${gx(0)} ${gy(0)}L${gx(Math.min(D0 * 1.05, (Fb * 1.05) / Math.max(kL, 1e-30)))} ${gy(Math.min(Fb * 1.05, kL * D0 * 1.05))}" stroke="var(--s3)" stroke-width="2"/>
          <circle cx="${gx(q.D).toFixed(1)}" cy="${gy(q.F).toFixed(1)}" r="5.5" fill="var(--ink)" stroke="var(--panel)" stroke-width="2"/>
          <text x="${GX0}" y="${GY0 - 10}" data-fit="260">${TK.t('Load line: force vs stroke')}</text>
          <text x="${GX1}" y="${GY1 + 16}" text-anchor="end" class="mt">${TK.t('stroke')} → ${TK.esc(TK.si(D0, 'm'))}</text><text x="${GX0 + 4}" y="${GY0 + 14}" class="mt">${TK.esc(TK.si(Fb, 'N'))}</text>
          <text x="${GX0}" y="246" class="mt" data-fit="260"><tspan style="fill:var(--s2)">■</tspan> ${TK.t('piezo at this voltage')} <tspan style="fill:var(--s3)">■</tspan> ${TK.t('load spring')}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of a piezo stack pushing against a load spring'))}">${o}</svg>`;
      },
    });
  };
  TK.register({
    id: 'piezo', short: 'Piezo', title: 'Piezoelectric stack actuator', area: 'Actuators', chapter: '5.5',
    blurb: 'Free stroke, stiffness, blocked force, loaded stroke, capacitance, current-limited bandwidth and resonance.',
    lede: 'A piezo stack is a very stiff, very strong spring whose rest length you set with a voltage. It is excellent for nanometre strokes at high bandwidth. Its electrical side is a large capacitor that the amplifier has to charge.',
    inputs: [
      { id: 'Ls', label: 'Stack length', unit: 'mm', value: 18, min: 1, max: 200, log: true, group: 'Stack' },
      { id: 'A', label: 'Cross-section area', unit: 'mm²', value: 100, min: 1, max: 2000, log: true },
      { id: 't', label: 'Layer thickness', unit: 'µm', value: 100, min: 20, max: 2000, log: true },
      { id: 'd33', label: 'd₃₃', unit: 'pm/V', value: 550, min: 100, max: 800 },
      { id: 'E', label: 'Young\'s modulus (E)', unit: 'GPa', value: 50, min: 20, max: 120 },
      { id: 'er', label: 'Relative permittivity εᵣ', unit: '', value: 4000, min: 500, max: 6000 },
      { id: 'rho', label: 'Density', unit: 'kg/m³', value: 7800, min: 5000, max: 9000 },
      { id: 'V', label: 'Max voltage (unipolar)', unit: 'V', value: 120, min: 10, max: 1000, log: true, group: 'Drive and load' },
      { id: 'Imax', label: 'Amplifier peak current', unit: 'A', value: 0.2, min: 1e-3, max: 20, log: true },
      { id: 'kL', label: 'External load stiffness', unit: 'N/µm', value: 10, min: 0, max: 1000 },
      { id: 'm', label: 'Moved mass', unit: 'g', value: 20, min: 0, max: 5000 },
    ],
    presets: [
      { name: 'Small stack 5×5×9 mm', values: { Ls: 9, A: 25, t: 60, V: 120, kL: 1, m: 5 } },
      { name: 'Large stack 10×10×36 mm', values: { Ls: 36, A: 100, t: 100, V: 150, kL: 20, m: 200 } },
      { name: 'High-voltage bulk stack', values: { Ls: 30, A: 200, t: 500, V: 1000, er: 1800, d33: 400, Imax: 0.1 } },
    ],
    layout: `<div class="card"><h3>The stack against its load</h3><div id="pz-anim"></div>
      <p class="an-cap">The voltage rises and falls slowly. Every layer grows by d₃₃·V, so the stack would reach the dashed free stroke on its own. The load spring pushes back, and the stack, itself a spring, gives way: the operating point sits where the piezo line at this voltage crosses the load line. The stiffer the load, the more stroke is lost.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="pz-ll"></div></div><div class="card"><div class="fig" id="pz-bw"></div></div></div>`,
    explain: `<div><h2>A voltage-controlled spring</h2><p>Each ceramic layer expands by d₃₃·V. Stacking n layers multiplies the stroke, while the stiffness stays that of a solid bar. Against an external spring the stack loses stroke in proportion to the stiffness ratio. The load line runs from the free stroke (no force) to the blocked force (no motion).</p>
      <div class="eq"><div data-tex="\\Delta_0=n\\,d_{33}V,\\quad k_p=\\frac{EA}{L},\\quad F_b=k_p\\Delta_0,\\quad \\Delta=\\Delta_0\\frac{k_p}{k_p+k_L}"></div><div data-tex="C=n\\,\\frac{\\varepsilon_r\\varepsilon_0A}{t},\\qquad i_{pk}=\\pi f C V_{pp}\\;\\Rightarrow\\;f_{\\max}=\\frac{I_{\\max}}{\\pi C V_{pp}},\\qquad f_0=\\frac{1}{2\\pi}\\sqrt{\\frac{k_p}{m+m_p/3}}"></div></div></div>
      <div><h3>Design hints</h3><ul><li>Hysteresis (10–15 %) and creep make open-loop voltage control inaccurate. Charge control cuts hysteresis roughly 5×. Closed-loop control with a position sensor removes it.</li><li>Ceramic is weak in tension. Preload the stack and keep shear and bending off it with flexure guides.</li><li>Mechanical amplification (levers, flexure hinges) trades stiffness for stroke by the lever ratio squared.</li><li>Usable bandwidth in closed loop is a fraction of f₀. The current limit often caps full-stroke frequency much lower.</li></ul><p class="ref-tag">Book: 5.5.1–5.5.5 (piezoelectricity, transducer models, non-linearity, mechanical and electrical considerations), 4.4.5 (PID control of a piezo).</p></div>`,
    update(v, el) {
      const L = v.Ls * 1e-3, A = v.A * 1e-6, t = v.t * 1e-6, n = Math.max(1, Math.round(L / t));
      const d = v.d33 * 1e-12, kp = (v.E * 1e9 * A) / L, kL = v.kL * 1e6;
      const D0 = n * d * v.V, Fb = kp * D0, D = (D0 * kp) / (kp + kL);
      const Cap = (n * v.er * eps0 * A) / t, mp = v.rho * A * L, mm = v.m * 1e-3;
      const f0 = Math.sqrt((kp + kL) / (mm + mp / 3)) / TAU, fI = v.Imax / (Math.PI * Cap * v.V);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Stroke under load', value: TK.si(D, 'm'), big: true, sub: `free stroke ${TK.si(D0, 'm')} · ${TK.num((100 * D) / D0, 3)} %` },
        { label: 'Stack stiffness', value: TK.si(kp / 1e6, 'N/µm') },
        { label: 'Blocked force', value: TK.si(Fb, 'N') },
        { label: 'Layers n', value: String(n), sub: `strain ${TK.num((D0 / L) * 1e3, 3)} ‰` },
        { label: 'Capacitance', value: TK.si(Cap, 'F'), sub: `charge ${TK.si(Cap * v.V, 'C')}` },
        { label: 'Full-stroke f (current limit)', value: TK.si(fI, 'Hz'), warn: fI < f0 / 10 },
        { label: 'Resonance with load', value: TK.si(f0, 'Hz'), sub: `stack mass ${TK.si(mp, 'kg')}` },
        { label: 'Stored energy ½CV²', value: TK.si(0.5 * Cap * v.V * v.V, 'J') },
      ]);
      pzAnim(el.querySelector('#pz-anim'), { V: v.V, D0, Fb, kp, kL, n });
      const xs = [0, D0];
      TK.plot(el.querySelector('#pz-ll'), {
        title: 'Load line: force vs stroke', xlabel: 'Stroke [m]', ylabel: 'Force [N]', xname: 'x', xfmt: (x) => TK.si(x, 'm'), yfmt: (y) => TK.si(y, 'N'), xr: [0, D0 * 1.05], yr: [0, Fb * 1.05],
        series: [{ x: xs, y: [Fb, 0], name: 'piezo at V_max', color: 'var(--s2)' }, { x: [0, D0], y: [0, kL * D0], name: 'load spring k_L', color: 'var(--s3)' },
          { x: [0, D0 / 2], y: [Fb / 2, 0], name: 'piezo at V_max/2', color: 'var(--s2)', dash: '5 4', width: 1.3 }],
        points: [{ x: D, y: kL * D, label: 'operating point' }],
      });
      const f = TK.logspace(Math.max(0.1, fI / 100), f0 * 3, 400);
      const amp = f.map((fi) => { const vpp = Math.min(v.V, v.Imax / (Math.PI * Cap * fi)); return n * d * vpp * kp / (kp + kL); });
      TK.plot(el.querySelector('#pz-bw'), {
        title: 'Max sinusoidal stroke (peak-to-peak) vs frequency', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'Stroke p-p [m]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: f, y: amp, name: 'current-limited stroke', color: 'var(--s2)' }], vlines: [{ x: f0, label: 'f₀' }, { x: fI, label: 'current limit' }],
      });
    },
  });
}
