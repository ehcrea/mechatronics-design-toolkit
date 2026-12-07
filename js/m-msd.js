/* Module: mass–spring–damper (Ch. 3.2) */
{
  const { TAU, C } = TK;
  TK.register({
    id: 'msd', short: 'Mass–spring', title: 'Mass–spring–damper', area: 'Dynamics', chapter: '3.2',
    blurb: 'Natural frequency, damping, Q, compliance, transmissibility and step response of a single DOF.',
    lede: 'The building block of every motion system. Set mass, stiffness and damping to see the compliance, the transmissibility of floor vibrations, the pole locations and the time response.',
    inputs: [
      { id: 'm', label: 'Mass m', unit: 'kg', value: 1, min: 1e-3, max: 1e3, log: true, group: 'Mechanics' },
      { id: 'k', label: 'Stiffness k', unit: 'N/m', value: 1e4, min: 1, max: 1e9, log: true },
      { id: 'z', label: 'Damping ratio ζ', unit: '', value: 0.05, min: 1e-3, max: 2, log: true },
      { id: 'F', label: 'Step force F₀', unit: 'N', value: 1, min: 0.01, max: 1e3, log: true, group: 'Excitation' },
      { id: 'fx', label: 'Disturbance frequency', unit: 'Hz', value: 50, min: 0.1, max: 1e4, log: true },
    ],
    presets: [
      { name: 'Lightly damped flexure stage (ζ = 0.01)', values: { m: 0.5, k: 2e4, z: 0.01 } },
      { name: 'Critically damped (ζ = 1)', values: { z: 1 } },
      { name: 'Vibration isolator, 1 Hz on 500 kg', values: { m: 500, k: 500 * (TAU * 1) ** 2, z: 0.1, fx: 20 } },
      { name: 'Book 4.4.2 spring-supported mass, f₀ ≈ 3.3 Hz', values: { m: 0.25, k: 0.25 * (TAU * 3.3) ** 2, z: 0.01 } },
    ],
    layout: `
      <div class="grid2">
        <div class="card"><div class="bode" id="msd-bode"></div></div>
        <div class="card"><div class="bode" id="msd-tr"></div></div>
      </div>
      <div class="grid2">
        <div class="card"><div class="fig" id="msd-step"></div></div>
        <div class="card"><div class="fig" id="msd-pz"></div></div>
      </div>`,
    explain: `
      <div>
        <h2>What the model says</h2>
        <p>A mass on a spring with a damper is a second-order system. Below the natural frequency the spring sets the response (the compliance equals 1/k). Above it the mass sets the response (compliance falls as 1/(mω²), the −2 slope or "mass line"). At the natural frequency the response peaks by the quality factor Q. Damping is the only thing that limits this peak.</p>
        <div class="eq">
          <div data-tex="\\frac{X(s)}{F(s)} = \\frac{1}{ms^2 + cs + k},\\qquad \\omega_0=\\sqrt{\\tfrac{k}{m}},\\quad \\zeta=\\frac{c}{2\\sqrt{km}}"></div>
          <div data-tex="Q=\\frac{1}{2\\zeta},\\qquad \\Big|\\tfrac{X}{F}\\Big|_{\\max}\\approx \\frac{Q}{k},\\qquad s_{1,2}=-\\zeta\\omega_0 \\pm j\\omega_0\\sqrt{1-\\zeta^2}"></div>
        </div>
        <h3>Transmissibility</h3>
        <p>When the "wall" (a floor or machine frame) moves, the spring and damper pass that motion on to the mass. Isolation only starts above √2·f₀. Above that point the damper <em>hurts</em>, because it adds a −1 instead of a −2 roll-off. This is why precision isolators use low stiffness and little damping, and add damping actively (skyhook) where needed.</p>
        <div class="eq"><div data-tex="T(s)=\\frac{X_m}{X_{\\text{floor}}}=\\frac{cs+k}{ms^2+cs+k}"></div></div>
      </div>
      <div>
        <div class="schem"><svg viewBox="0 0 420 200" role="img" aria-label="Schematic of a mass connected to a wall by a spring and a damper, with a force acting on the mass">
          <line x1="40" y1="20" x2="40" y2="180" class="s-ink"/>
          ${[30, 50, 70, 90, 110, 130, 150, 170].map((y) => `<line x1="40" y1="${y}" x2="26" y2="${y + 12}" class="hatch"/>`).join('')}
          <polyline class="s-ink" points="40,65 80,65 90,50 105,80 120,50 135,80 150,50 165,80 175,65 230,65"/>
          <text x="128" y="40" text-anchor="middle">k</text>
          <line x1="40" y1="135" x2="110" y2="135" class="s-ink"/>
          <path d="M100 118 H140 M100 152 H140 M140 118 V152" class="s-ink"/>
          <line x1="122" y1="125" x2="122" y2="145" class="s-ink"/>
          <line x1="122" y1="135" x2="230" y2="135" class="s-ink"/>
          <text x="128" y="178" text-anchor="middle">c</text>
          <rect x="230" y="40" width="110" height="120" rx="8" class="f-body"/>
          <text x="285" y="106" text-anchor="middle" style="font-size:20px">m</text>
          <line x1="340" y1="100" x2="398" y2="100" class="s-acc"/><path d="M398 100 l-10 -6 v12z" class="f-acc"/>
          <text x="372" y="90" text-anchor="middle">F</text>
          <line x1="250" y1="25" x2="320" y2="25" class="s-ink"/><path d="M320 25 l-9 -5 v10z" class="f-ink"/>
          <text x="335" y="29">x</text>
        </svg></div>
        <h3>Design hints</h3>
        <ul>
          <li>Stiffness, not mass, sets static precision: a 1 N disturbance on a 10⁶ N/m support gives 1 µm.</li>
          <li>Material damping in metals is ζ ≈ 0.001–0.01, so flexures resonate with Q of 50–500.</li>
          <li>Settling to 2 % takes about 4/(ζω₀). Lightly damped modes settle slowly.</li>
          <li>Critical damping (ζ = 1) is the fastest response without overshoot. ζ ≈ 0.7 gives the flattest magnitude.</li>
        </ul>
        <p class="ref-tag">Book: 3.2.1–3.2.4 (dynamic compliance, damping, Q-factor, transmissibility).</p>
      </div>`,
    update(v, el) {
      const { m, k, z, F, fx } = v;
      const w0 = Math.sqrt(k / m), f0 = w0 / TAU, c = 2 * z * Math.sqrt(k * m), Q = 1 / (2 * z);
      const G = TK.tf([1], [m, c, k]), T = TK.tf([c, k], [m, c, k]);
      const f = TK.logspace(f0 / 100, f0 * 100, 600);
      const rG = TK.freqResp(G, f), rT = TK.freqResp(T, f);
      const peak = Math.max(...rG.mag);
      const Tx = C.abs(TK.evalTF(T, TAU * fx)), Gx = C.abs(TK.evalTF(G, TAU * fx));
      const fd = z < 1 ? f0 * Math.sqrt(1 - z * z) : 0;
      const ts = z < 1 ? 4 / (z * w0) : 4 / (w0 * (z - Math.sqrt(z * z - 1)));
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Natural frequency f₀', value: TK.si(f0, 'Hz'), sub: `ω₀ = ${TK.si(w0, 'rad/s')}`, big: true },
        { label: 'Quality factor Q', value: TK.num(Q, 3), sub: `damping c = ${TK.si(c, 'N·s/m')}` },
        { label: 'Static compliance', value: TK.si(1 / k, 'm/N') },
        { label: 'Peak compliance', value: TK.si(peak, 'm/N'), sub: `× ${TK.num(peak * k, 3)} vs static` },
        { label: 'Damped frequency', value: z < 1 ? TK.si(fd, 'Hz') : 'overdamped' },
        { label: '2 % settling ≈', value: TK.si(ts, 's') },
        { label: `Transmissibility @ ${TK.si(fx, 'Hz')}`, value: TK.num(Tx, 3), sub: `${TK.num(20 * Math.log10(Tx), 3)} dB`, warn: Tx > 1, ok: Tx < 0.1 },
        { label: `Compliance @ ${TK.si(fx, 'Hz')}`, value: TK.si(Gx, 'm/N') },
      ]);
      const mline = f.map((fi) => 1 / (m * (TAU * fi) ** 2)), sline = f.map(() => 1 / k);
      TK.bode(el.querySelector('#msd-bode'), {
        title: 'Compliance X/F', abs: true, legend: true,
        series: [
          { r: rG, name: 'X/F' },
          { r: { f, mag: sline, ph: f.map(() => 0) }, name: 'spring 1/k', color: 'var(--s4)', dash: '5 4', width: 1.4, noTip: true },
          { r: { f, mag: mline, ph: f.map(() => -180) }, name: 'mass line', color: 'var(--s3)', dash: '5 4', width: 1.4, noTip: true },
        ],
        yr: [peak / 1e6, peak * 3], vlines: [{ x: f0, label: 'f₀' }, { x: fx }], phr: [-190, 10],
      });
      TK.bode(el.querySelector('#msd-tr'), {
        title: 'Transmissibility X/X_floor', abs: true,
        series: [{ r: rT, name: 'T', color: 'var(--s2)' }],
        hlines: [{ y: 1, label: '1' }], vlines: [{ x: f0 * Math.SQRT2, label: '√2·f₀' }, { x: fx }],
        points: [{ x: fx, y: Tx }], phr: [-190, 10],
      });
      // step response (analytic via simulation)
      const tEnd = Math.min(ts * 1.5, 400 / f0) || 10 / f0, dt = 1 / (f0 * 200);
      const s = TK.simulate(TK.tf([F], [m, c, k]), (t) => (t >= 0 ? 1 : 0), tEnd, Math.min(dt, tEnd / 2000));
      TK.plot(el.querySelector('#msd-step'), {
        title: `Step response to F₀ = ${TK.si(F, 'N')}`, xlabel: 'Time [s]', ylabel: 'Displacement [m]', xname: 't', xfmt: (x) => TK.si(x, 's'), yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: s.t, y: s.y, name: 'x(t)' }], hlines: [{ y: F / k, label: 'F₀/k' }],
      });
      // pole map
      const re = -z * w0, im = z < 1 ? w0 * Math.sqrt(1 - z * z) : 0;
      const pts = z < 1 ? [{ x: re, y: im }, { x: re, y: -im }] : [{ x: -w0 * (z - Math.sqrt(z * z - 1)), y: 0 }, { x: -w0 * (z + Math.sqrt(z * z - 1)), y: 0 }];
      const R = w0 * 1.25 * Math.max(1, z < 1 ? 1 : z + Math.sqrt(z * z - 1));
      const circ = Array.from({ length: 181 }, (_, i) => (Math.PI / 2) + (i * Math.PI) / 180);
      TK.plot(el.querySelector('#msd-pz'), {
        title: 'Poles in the s-plane', xlabel: 'Re(s) [rad/s]', ylabel: 'Im(s) [rad/s]', xname: 'Re', xr: [-R, R * 0.25], yr: [-R, R],
        series: [{ x: circ.map((a) => w0 * Math.cos(a)), y: circ.map((a) => w0 * Math.sin(a)), name: '|s| = ω₀', color: 'var(--s4)', dash: '4 4', width: 1.2, noTip: true },
          { x: [-R, R], y: [0, 0], color: 'var(--line)', width: 1, noTip: true }, { x: [0, 0], y: [-R, R], color: 'var(--line)', width: 1, noTip: true }],
        points: pts.map((p, i) => ({ ...p, label: i ? '' : `ζ = ${TK.num(z, 2)}` })),
      });
    },
  });
}
