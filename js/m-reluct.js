/* Module: variable-reluctance & hybrid actuator (Ch. 5.3) */
{
  const { mu0 } = TK;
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
    layout: `<div class="grid2"><div class="card"><div class="fig" id="rl-fi"></div></div><div class="card"><div class="fig" id="rl-fg"></div></div></div>`,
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
