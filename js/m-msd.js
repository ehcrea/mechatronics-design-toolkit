/* Module: mass–spring–damper (Ch. 3.2) */
{
  const { TAU, C } = TK;
  /* shake table: floor x_f = sin θ, mass x_m = |T| sin(θ + ∠T), shown at one cycle per second of animation.
     Mode 'fx' stays at the disturbance frequency; 'sweep' runs f from f₀/5 to 5·f₀ (steady-state amplitude at each f). */
  const Tn = (r, z) => { const h = C.div([1, 2 * z * r], [1 - r * r, 2 * z * r]); return { a: C.abs(h), ph: C.arg(h) }; };
  const SW = 5, DUR = { fx: 8, sweep: 30 };
  const shake = (host, p) => {
    const { f0, z, fx } = p;
    const fAt = (t, mode) => (mode === 'sweep' ? f0 * SW ** ((2 * t) / DUR.sweep - 1) : fx);
    const fL = Math.min(f0 / SW, fx / 2), fH = Math.max(f0 * SW, fx * 2);
    const curve = Array.from({ length: 241 }, (_, i) => { const f = fL * (fH / fL) ** (i / 240); return { f, a: Tn(f / f0, z).a }; });
    const peak = Math.max(...curve.filter((c) => c.f >= f0 / SW && c.f <= f0 * SW).map((c) => c.a));
    let Tlo = Math.min(...curve.map((c) => c.a)), Thi = Math.max(2, ...curve.map((c) => c.a));
    Tlo = Math.max(Tlo / 1.5, Thi / 1e5); Thi *= 1.5;
    const X0 = 478, X1 = 648, Y0 = 34, Y1 = 214;
    const cx = (f) => X0 + ((Math.log(f) - Math.log(fL)) / Math.log(fH / fL)) * (X1 - X0);
    const cy = (a) => Y1 - ((Math.log(Math.max(a, Tlo)) - Math.log(Tlo)) / Math.log(Thi / Tlo)) * (Y1 - Y0);
    const path = (pts) => pts.map((c, i) => `${i ? 'L' : 'M'}${cx(c.f).toFixed(1)} ${cy(c.a).toFixed(1)}`).join('');
    const zig = (x, ya, yb) => { let d = `M${x} ${ya}`; const n = 10, h = (yb - ya) / (n + 2); d += `L${x} ${ya + h}`; for (let i = 0; i < n; i++) d += `L${x + (i % 2 ? -11 : 11)} ${ya + h * (i + 1.5)}`; return d + `L${x} ${yb - h}L${x} ${yb}`; };
    TK.anim(host, {
      id: 'msd',
      dur: (mode) => DUR[mode], hold: 0,
      modes: [['fx', 'At the disturbance frequency'], ['sweep', 'Sweep through the resonance']],
      label: (t, mode) => { const f = fAt(t, mode), r = Tn(f / f0, z); return TK.td(`${TK.si(f, 'Hz')} · |T| = ${TK.num(r.a, 3)} · mass lags the floor by ${TK.num((-r.ph * 180) / Math.PI, 3)}°`); },
      draw(t, stage, mode) {
        const Tmax = mode === 'sweep' ? peak : Tn(fx / f0, z).a;
        const Af = Math.max(2, Math.min(12, 40 / Tmax)), clip = Tmax * Af > 40.5;
        const th = TAU * t, f = fAt(t, mode), r = Tn(f / f0, z);
        const ym = (a, ph, th) => Math.max(-40, Math.min(40, a * Af * Math.sin(th + ph)));
        const yF = 200 - Af * Math.sin(th), yM = 110 - ym(r.a, r.ph, th);
        // traces: the last three cycles, now at the right edge
        const tr = (fn) => Array.from({ length: 181 }, (_, i) => { const tt = t - 3 * (1 - i / 180); return `${i ? 'L' : 'M'}${(232 + i * (210 / 180)).toFixed(1)} ${fn(tt).toFixed(1)}`; }).join('');
        const past = (tt) => { const q = Tn(fAt(Math.max(0, tt), mode) / f0, z); return { q }; };
        const trF = tr((tt) => 211 - Af * Math.sin(TAU * tt));
        const trM = tr((tt) => { const { q } = past(tt); return 85 - ym(q.a, q.ph, TAU * tt); });
        let o = `<line x1="232" x2="442" y1="85" y2="85" stroke="var(--grid)"/><line x1="232" x2="442" y1="211" y2="211" stroke="var(--grid)"/>
          <path d="${trF}" fill="none" stroke="var(--s4)" stroke-width="2"/><path d="${trM}" fill="none" stroke="var(--s1)" stroke-width="2"/>
          <line x1="160" x2="442" y1="${yM - 25}" y2="${yM - 25}" stroke="var(--s1)" stroke-dasharray="2 4" stroke-opacity=".6"/>
          <line x1="190" x2="442" y1="${yF + 11}" y2="${yF + 11}" stroke="var(--s4)" stroke-dasharray="2 4" stroke-opacity=".6"/>
          <circle cx="442" cy="${yM - 25}" r="4.5" fill="var(--s1)"/><circle cx="442" cy="${yF + 11}" r="4.5" fill="var(--s4)"/>
          <text x="236" y="${Y0 + 2}" class="mt">${TK.t('mass')}</text><text x="236" y="245" class="mt">${TK.t('floor')}</text>`;
        // mechanism
        o += `<path d="${zig(85, yM, yF)}" class="s-ink" stroke-linejoin="round"/>
          <path d="M123 ${yF - 48}V${yF}H147V${yF - 48}" class="s-ink"/><path d="M135 ${yM}V${yM + 45}M126 ${yM + 45}H144" class="s-ink"/>
          <rect x="60" y="${yM - 50}" width="100" height="50" rx="6" class="f-body"/><text x="110" y="${yM - 20}" text-anchor="middle" style="font-size:18px">m</text>
          <rect x="30" y="${yF}" width="160" height="22" fill="var(--panel2)" stroke="var(--s4)" stroke-width="2"/>
          ${Array.from({ length: 9 }, (_, i) => `<line x1="${38 + i * 18}" y1="${yF + 22}" x2="${30 + i * 18}" y2="${yF + 32}" class="hatch"/>`).join('')}
          <text x="72" y="${(yM + yF) / 2 + 4}" text-anchor="end" class="mt">k</text><text x="152" y="${(yM + yF) / 2 + 4}" class="mt">c</text>`;
        if (clip) o += `<text x="20" y="22" class="mt" style="font-size:12px" data-fit="440">${TK.t('Mass motion clipped: not to scale')}</text>`;
        // transmissibility with the current frequency
        const done = mode === 'sweep' ? curve.filter((c) => c.f <= f) : [];
        o += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" stroke="var(--line)"/>
          <line x1="${X0}" x2="${X1}" y1="${cy(1)}" y2="${cy(1)}" stroke="var(--line2)" stroke-dasharray="4 4"/>
          <line x1="${cx(f0)}" x2="${cx(f0)}" y1="${Y0}" y2="${Y1}" stroke="var(--line2)" stroke-dasharray="4 4"/><text x="${cx(f0) + 4}" y="${Y0 + 14}" class="mt">f₀</text>
          <text x="${X1 - 4}" y="${cy(1) - 5}" text-anchor="end" class="mt">1</text>
          <path d="${path(curve)}" fill="none" stroke="var(--s2)" stroke-width="1.5" stroke-opacity="${mode === 'sweep' ? 0.3 : 1}"/>
          ${done.length > 1 ? `<path d="${path(done)}" fill="none" stroke="var(--s2)" stroke-width="2.5"/>` : ''}
          <circle cx="${cx(f)}" cy="${cy(r.a)}" r="5.5" fill="var(--s2)" stroke="var(--panel)" stroke-width="2"/>
          <text x="${X0}" y="${Y0 - 8}" data-fit="180">${TK.t('Transmissibility |T|')}</text><text x="${(X0 + X1) / 2}" y="${Y1 + 18}" text-anchor="middle" class="mt">${TK.t('frequency (log)')}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of a mass on a spring and damper on a vibrating floor'))}">${o}</svg>`;
      },
    });
  };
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
      <div class="card"><h3>Shake table: the floor vibrates and the mass follows</h3><div id="msd-anim"></div>
        <p class="an-cap">Slowed down to one cycle per second. Below f₀ the mass follows the floor. Near f₀ it moves more than the floor and lags it by about 90°. Above √2·f₀ it moves less than the floor, in opposite phase.</p></div>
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
      shake(el.querySelector('#msd-anim'), { f0, z, fx });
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
