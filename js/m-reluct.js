/* Module: variable-reluctance & hybrid actuator (Ch. 5.3) */
{
  const { mu0 } = TK;
  /* animation: the armature hangs on a suspension spring, chosen so that it pulls in at 1.5 × the entered current (lower if the
     iron would saturate first: a saturated magnet cannot pull in). The current ramps from 0 to 1.2 × that and back. Quasi-static: the armature sits at the largest gap where spring and magnet balance stably;
     when that equilibrium disappears it snaps onto the stop (a shim at 0.15·g), and stays there until the spring wins again. */
  const UP = 9, DUR = 18;
  const relAnim = (host, p) => {
    const { Fr, I, g, a, Isat } = p, gs = 0.15 * g; // a: F = a·I²/g² below saturation; Isat(x): current that saturates gap x
    const Ipi = Math.min(1.5 * I, 0.6 * Isat((2 * g) / 3)), Itop = 1.2 * Ipi; // the saturated pull must beat the spring at the stop
    const k = (27 * a * Ipi * Ipi) / (4 * g ** 3);
    const Iat = (t) => Itop * (t <= UP ? t / UP : Math.max(0, (DUR - t) / UP));
    // net upward force at gap x: > 0 the spring wins, < 0 the magnet wins. Going down from the rest gap the magnet wins first;
    // the stable equilibrium is where the spring takes over. null: no equilibrium above the stop (pulled in)
    const net = (i, x) => k * (g - x) - Fr(i, x);
    const eq = (i) => {
      if (i <= 0) return g;
      const n = 400, dx = (g - gs) / n;
      for (let j = 1; j <= n; j++) {
        const x = g - dx * j;
        if (net(i, x) >= 0) { let lo = x, hi = x + dx; for (let r = 0; r < 40; r++) { const m = (lo + hi) / 2; if (net(i, m) >= 0) lo = m; else hi = m; } return lo; }
      }
      return null;
    };
    const state = (t) => {
      const i = Iat(t), x = eq(i);
      if (t <= UP) return x === null ? { i, x: gs, s: 'in' } : { i, x, s: 'open' };
      if (net(i, gs) <= 0 || x === null) return { i, x: gs, s: 'held' }; // on the stop until the spring beats the magnet there
      return { i, x, s: 'open' };
    };
    const FX0 = 360, FX1 = 640, FY0 = 30, FY1 = 210, Fmax = 1.4 * k * g;
    const fx = (x) => FX0 + ((x - gs) / (g * 1.05 - gs)) * (FX1 - FX0), fy = (F) => FY1 - (Math.min(F, Fmax) / Fmax) * (FY1 - FY0);
    const S = { open: 'Stable: the spring is stiffer than the magnet pull', in: 'Pulled in: the negative stiffness of the magnet won', held: 'Held closed: the current must drop far below the pull-in current to release' };
    const names = Object.fromEntries(Object.entries(S).map(([kk, x]) => [kk, TK.t(x)]));
    TK.anim(host, {
      id: 'reluct',
      dur: DUR, hold: 1,
      label: (t) => { const q = state(t); return TK.td(`I = ${TK.si(q.i, 'A')} · gap ${TK.si(q.x, 'm')} · magnet ${TK.si(Fr(q.i, q.x), 'N')}`) + ' · ' + names[q.s]; },
      draw(t, stage) {
        const q = state(t), gp = 6 + 74 * ((q.x - gs) / (g - gs)), yA = 150 - gp; // armature bottom
        let o = `<line x1="20" x2="300" y1="20" y2="20" class="s-ink"/>${Array.from({ length: 10 }, (_, j) => `<line x1="${26 + j * 28}" y1="20" x2="${34 + j * 28}" y2="12" class="hatch"/>`).join('')}
          ${[90, 230].map((x) => { const n = 9, h = (yA - 26 - 20) / (n + 2); let d = `M${x} 20L${x} ${20 + h}`; for (let j = 0; j < n; j++) d += `L${x + (j % 2 ? -9 : 9)} ${(20 + h * (j + 1.5)).toFixed(1)}`; return `<path d="${d}L${x} ${(yA - 26 - h).toFixed(1)}L${x} ${yA - 26}" class="s-ink" stroke-linejoin="round"/>`; }).join('')}
          <rect x="60" y="${(yA - 26).toFixed(1)}" width="200" height="26" rx="3" class="f-body" style="fill:light-dark(#aab1bc,#4a5462)"/><text x="160" y="${(yA - 9).toFixed(1)}" text-anchor="middle">${TK.t('armature')}</text>
          <path d="M60 150h44v80h112v-80h44v96h-200z" class="f-body" style="fill:var(--line2)"/>
          <rect x="108" y="${150}" width="104" height="76" rx="3" fill="var(--acc)" fill-opacity="${(0.12 + 0.5 * q.i / Itop).toFixed(2)}" stroke="var(--acc)"/>
          <text x="160" y="194" text-anchor="middle">${TK.t('coil')} ${TK.esc(TK.si(q.i, 'A'))}</text>
          <rect x="60" y="${150 - 6}" width="44" height="6" fill="var(--mute)"/><rect x="216" y="${150 - 6}" width="44" height="6" fill="var(--mute)"/>
          <text x="268" y="${(150 - gp / 2 + 4).toFixed(1)}" class="mt">${TK.esc(TK.si(q.x, 'm'))}</text>`;
        // force vs gap: spring line, magnet curve at this current, operating point
        const xs = Array.from({ length: 121 }, (_, j) => gs + ((g - gs) * j) / 120);
        const mp = xs.map((x, j) => `${j ? 'L' : 'M'}${fx(x).toFixed(1)} ${fy(Fr(q.i, x)).toFixed(1)}`).join('');
        o += `<rect x="${FX0}" y="${FY0}" width="${FX1 - FX0}" height="${FY1 - FY0}" fill="none" stroke="var(--line)"/>
          <path d="M${fx(gs)} ${fy(k * (g - gs))}L${fx(g)} ${fy(0)}" stroke="var(--s3)" stroke-width="2"/>
          <path d="${mp}" fill="none" stroke="var(--s2)" stroke-width="2.2"/>
          <line x1="${fx(2 * g / 3)}" x2="${fx(2 * g / 3)}" y1="${FY0}" y2="${FY1}" stroke="var(--line2)" stroke-dasharray="4 4"/><text x="${fx(2 * g / 3) + 3}" y="${FY0 + 14}" class="mt">⅔ g</text>
          <circle cx="${fx(q.x).toFixed(1)}" cy="${fy(q.s === 'open' ? k * (g - q.x) : Fr(q.i, q.x)).toFixed(1)}" r="5.5" fill="var(--ink)" stroke="var(--panel)" stroke-width="2"/>
          <text x="${FX0}" y="${FY0 - 10}" data-fit="280">${TK.t('Force on the armature vs gap')}</text>
          <text x="${FX1}" y="${FY1 + 16}" text-anchor="end" class="mt">${TK.t('gap')} → ${TK.esc(TK.si(g, 'm'))}</text><text x="${FX0}" y="${FY1 + 16}" class="mt">${TK.t('stop')}</text>
          <text x="${FX0}" y="246" class="mt" data-fit="290"><tspan style="fill:var(--s2)">■</tspan> ${TK.t('magnet pull')} <tspan style="fill:var(--s3)">■</tspan> ${TK.t('spring')}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of an armature pulled in by an electromagnet against a spring'))}">${o}</svg>`;
      },
    });
    return { k, Ipi };
  };
  TK.register({
    id: 'reluct', short: 'Reluctance', title: 'Reluctance and hybrid actuators', area: 'Actuators', chapter: '5.3',
    blurb: 'Attraction force, flux density, saturation, inductance, negative stiffness, and PM-biased linearisation.',
    lede: 'Reluctance actuators pull iron across an air gap. Per unit of volume and heat they are far stronger than Lorentz actuators. The price is a force that grows with the square of the current and with the inverse square of the gap, which gives a negative stiffness the controller has to fight.',
    inputs: [
      { id: 'N', label: 'Turns N', unit: '', value: 300, min: 1, max: 5000, log: true, group: 'Electromagnet (iron reluctance neglected)' },
      { id: 'I', label: 'Current I', unit: 'A', value: 2, min: 0.01, max: 50, log: true },
      { id: 'g', label: 'Air gap g (each)', unit: 'm', value: 0.5e-3, min: 1e-5, max: 1e-2, log: true },
      { id: 'A', label: 'Pole face area A (each)', unit: 'm²', value: 4e-4, min: 1e-6, max: 1e-2, log: true },
      { id: 'np', label: 'Number of gaps in circuit', unit: '', value: 2, min: 1, max: 4, help: 'U-core = 2' },
      { id: 'Bs', label: 'Saturation flux density', unit: 'T', value: 1.6, min: 0.5, max: 2.4 },
      { id: 'B0', label: 'PM bias flux density B₀', unit: 'T', value: 0.5, min: 0, max: 1.2, group: 'Hybrid (PM-biased, double-sided)' },
    ],
    presets: [
      { name: 'Fast steering mirror actuator (small)', values: { N: 100, I: 0.5, g: 2e-4, A: 2.5e-5, np: 2, B0: 0.4 } },
      { name: 'Magnetic bearing segment', values: { N: 200, I: 3, g: 5e-4, A: 6e-4, np: 2, B0: 0.6 } },
      { name: 'Solenoid / relay-like', values: { N: 1000, I: 0.3, g: 1e-3, A: 1e-4, np: 2, B0: 0 } },
    ],
    layout: `<div class="card"><h3>Negative stiffness: pull-in and release</h3><div id="rl-anim"></div>
      <p class="an-cap">The armature hangs on a spring, chosen here so that it pulls in at 1.5 × your current, or lower if the iron would saturate first. As the current rises the gap closes and the magnet pull grows faster than the spring force. At two thirds of the original gap the curves no longer cross and the armature snaps onto the stop. It only lets go when the current has dropped far lower: the same negative stiffness that a controller has to overcome.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="rl-fi"></div></div><div class="card"><div class="fig" id="rl-fg"></div></div></div>`,
    explain: `<div><h2>Energy in the gap pulls the iron in</h2><p>Almost all magnetic energy sits in the air gap, because iron has a much lower reluctance. The force is the change of that energy with gap length. Closing the gap lowers the reluctance and raises the flux at the same current. The force therefore rises as the gap closes: a negative stiffness.</p>
      <div class="eq"><div data-tex="B=\\frac{\\mu_0 N I}{n_g\\,g},\\qquad F=n_g\\frac{B^2A}{2\\mu_0}=\\frac{\\mu_0N^2I^2A}{2\\,n_g\\,g^2}"></div><div data-tex="\\frac{\\partial F}{\\partial I}=\\frac{2F}{I},\\qquad k_{neg}=-\\frac{\\partial F}{\\partial g}=\\frac{2F}{g},\\qquad L=\\frac{\\mu_0N^2A}{n_g\\,g}"></div></div>
      <h3>Linearising with a permanent magnet</h3><p>In a double-sided actuator a permanent magnet supplies a bias flux B₀ to both gaps, and the coil adds +B<sub>c</sub> on one side and −B<sub>c</sub> on the other. The square terms cancel and the force becomes linear in the current. The bias still produces a negative stiffness that must be stabilised.</p>
      <div class="eq"><div data-tex="F=\\frac{n_gA}{2\\mu_0}\\big[(B_0+B_c)^2-(B_0-B_c)^2\\big]=\\frac{2n_gAB_0B_c}{\\mu_0}=\\frac{2AB_0N}{g}I,\\qquad k_{neg}\\approx\\frac{2n_gAB_0^2}{\\mu_0 g}"></div></div></div>
      <div><h3>Design hints</h3><ul><li>Keep the gap B below about 1.2–1.5 T to stay clear of iron saturation and hysteresis.</li><li>The controller must provide positive stiffness above k<sub>neg</sub>. That is why P-control of a magnetic bearing needs a minimum gain (Section 4.4.6).</li><li>Laminate or use ferrite or SMC cores to cut eddy currents at high frequency.</li><li>For better repeatability, control flux (with a Hall sensor or sense coil) instead of current. This is active linearisation, Section 5.3.5.</li></ul><p class="ref-tag">Book: 5.1.1 (Hopkinson's law), 5.3.2–5.3.5 (reluctance force, hybrid actuator, magnetic bearings, linearisation).</p></div>`,
    update(v, el) {
      const { N, I, g, A, np, Bs, B0 } = v;
      const Bf = (i, gg) => (mu0 * N * i) / (np * gg);
      const Fr = (i, gg) => { const b = Math.min(Bf(i, gg), Bs); return (np * b * b * A) / (2 * mu0); };
      const B = Bf(I, g), F = Fr(I, g), sat = B > Bs;
      const kF = (2 * F) / I, kneg = (2 * F) / g, L = (mu0 * N * N * A) / (np * g);
      // double-sided armature, each side = the circuit above; coil adds ±Bc on the two sides
      const kh = (2 * A * B0 * N) / g, Fh = (2 * np * A * B0 * Math.min(B, Bs)) / mu0;
      const knegH = (2 * np * A * B0 * B0) / (mu0 * g);
      const Imax = (Bs * np * g) / (mu0 * N);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Attraction force', value: TK.si(F, 'N'), big: true, sub: sat ? 'saturated, capped at B_sat' : `B = ${TK.si(B, 'T')} in gap` },
        { label: 'Gap flux density', value: TK.si(B, 'T'), warn: sat, ok: B < 0.8 * Bs },
        { label: 'Current to saturate', value: TK.si(Imax, 'A') },
        { label: 'Force constant ∂F/∂I', value: TK.si(kF, 'N/A'), sub: 'at this current' },
        { label: 'Negative stiffness', value: TK.si(kneg, 'N/m') },
        { label: 'Inductance', value: TK.si(L, 'H') },
        { label: 'Hybrid force at I', value: B0 > 0 ? TK.si(Fh, 'N') : '—', sub: B0 > 0 ? `linear: ${TK.si(kh, 'N/A')}` : 'set B₀ > 0' },
        { label: 'Hybrid neg. stiffness', value: B0 > 0 ? TK.si(knegH, 'N/m') : '—' },
      ]);
      relAnim(el.querySelector('#rl-anim'), { Fr, I, g, a: (mu0 * N * N * A) / (2 * np), Isat: (x) => (Bs * np * x) / (mu0 * N) });
      const Ii = TK.logspace(I / 50, I * 4, 200).map((x) => x);
      const Ilin = Array.from({ length: 201 }, (_, i) => (i / 200) * I * 3);
      TK.plot(el.querySelector('#rl-fi'), {
        title: 'Force vs current', xlabel: 'Current [A]', ylabel: 'Force [N]', xname: 'I', xfmt: (x) => TK.si(x, 'A'), yfmt: (y) => TK.si(y, 'N'),
        series: [{ x: Ilin, y: Ilin.map((i) => Fr(i, g)), name: 'reluctance F ∝ I²', color: 'var(--s2)' },
          ...(B0 > 0 ? [{ x: Ilin, y: Ilin.map((i) => kh * Math.min(i, Imax)), name: 'hybrid, linear', color: 'var(--s3)' }] : [])],
        vlines: [{ x: I, label: 'I' }, ...(Imax < I * 3 ? [{ x: Imax, label: 'saturation' }] : [])],
      });
      const gg = TK.logspace(g / 5, g * 5, 200);
      TK.plot(el.querySelector('#rl-fg'), {
        title: 'Force vs gap at fixed current', xlog: true, ylog: true, xlabel: 'Gap [m]', ylabel: 'Force [N]', xname: 'g', xfmt: (x) => TK.si(x, 'm'), yfmt: (y) => TK.si(y, 'N'),
        series: [{ x: gg, y: gg.map((x) => Fr(I, x)), name: 'F ∝ 1/g²', color: 'var(--s2)' }], points: [{ x: g, y: F, label: 'nominal' }],
      });
    },
  });
}
