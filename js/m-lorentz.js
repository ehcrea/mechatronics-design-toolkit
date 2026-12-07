/* Module: Lorentz actuator (Ch. 5.2, 5.4) */
{
  const { TAU, C } = TK;
  TK.register({
    id: 'lorentz', short: 'Lorentz', title: 'Lorentz actuator sizing', area: 'Actuators', chapter: '5.2, 5.4',
    blurb: 'Force constant Bℓ, steepness F²/P, heat, electrical time constant, motion damping and jerk limit.',
    lede: 'A Lorentz (voice-coil) actuator gives a force proportional to current and almost no stiffness. That makes it the default for precision stages. Size it by its steepness: how much force you get per watt of heat.',
    inputs: [
      { id: 'B', label: 'Air-gap flux density B', unit: 'T', value: 0.8, min: 0.05, max: 1.6, group: 'Magnet and coil' },
      { id: 'N', label: 'Turns in field N', unit: '', value: 200, min: 1, max: 5000, log: true },
      { id: 'lw', label: 'Active length per turn', unit: 'm', value: 0.08, min: 1e-3, max: 2, log: true },
      { id: 'R', label: 'Coil resistance R', unit: 'Ω', value: 4, min: 0.01, max: 1000, log: true },
      { id: 'L', label: 'Coil inductance L', unit: 'H', value: 2e-3, min: 1e-6, max: 1, log: true },
      { id: 'F', label: 'Required force F', unit: 'N', value: 50, min: 0.01, max: 1e4, log: true, group: 'Operating point' },
      { id: 'vel', label: 'Velocity at that force', unit: 'm/s', value: 0.5, min: 0, max: 10 },
      { id: 'm', label: 'Moving mass', unit: 'kg', value: 2, min: 0.01, max: 1000, log: true },
      { id: 'Vs', label: 'Amplifier supply voltage', unit: 'V', value: 48, min: 1, max: 600, log: true, group: 'Amplifier' },
      { id: 'Rs', label: 'Amplifier output impedance', unit: 'Ω', value: 0.1, min: 1e-3, max: 1e5, log: true, help: 'low = voltage source' },
      { id: 'Pmax', label: 'Allowed heat P_max', unit: 'W', value: 40, min: 0.1, max: 5000, log: true },
    ],
    presets: [
      { name: 'Small voice-coil (10 N class)', values: { B: 0.6, N: 120, lw: 0.04, R: 6, L: 1e-3, F: 10, m: 0.3, vel: 0.2, Vs: 24, Pmax: 10 } },
      { name: 'Linear motor coil (500 N class)', values: { B: 0.9, N: 400, lw: 0.15, R: 3, L: 15e-3, F: 500, m: 25, vel: 1, Vs: 300, Pmax: 300 } },
      { name: 'Current-source drive (high Rs)', values: { Rs: 1e4 } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="bode" id="lz-fv"></div></div><div class="card"><div class="fig" id="lz-p"></div><p class="note" id="lz-note"></p></div></div>`,
    explain: `<div><h2>From flux to force to heat</h2><p>The force on a current in a magnetic field is F = Bℓ·I. The same Bℓ is the back-EMF constant, because a moving coil acts as a generator. Heat in the coil is I²R. Combining the two gives the <b>steepness</b> S, a figure of merit that does not depend on how the coil is wound. Rewinding with thinner wire and more turns changes the voltage and current, but not S.</p>
      <div class="eq"><div data-tex="F=B\\ell\\, I,\\qquad V=IR+L\\frac{dI}{dt}+B\\ell\\,v"></div><div data-tex="S=\\frac{F^2}{P}=\\frac{(B\\ell)^2}{R},\\qquad c_{em}=\\frac{(B\\ell)^2}{R+R_s},\\qquad \\Big(\\frac{dF}{dt}\\Big)_{\\max}\\approx\\frac{B\\ell\\,V_s}{L}"></div></div>
      <p>A low-impedance (voltage) amplifier lets back-EMF currents flow. That adds damping, which is good in a loudspeaker and bad in a precision stage, because it passes floor vibration through the actuator. Precision systems therefore use current-source amplifiers (high R<sub>s</sub>) and keep τ<sub>e</sub> = L/R small.</p></div>
      <div><div class="schem"><svg viewBox="0 0 420 190" role="img" aria-label="Cross-section of a moving coil in a magnet air gap"><rect x="40" y="20" width="340" height="30" class="f-body"/><rect x="40" y="140" width="340" height="30" class="f-body"/><rect x="60" y="50" width="300" height="22" style="fill:var(--acc);fill-opacity:.25;stroke:var(--acc)"/><rect x="60" y="118" width="300" height="22" style="fill:var(--acc);fill-opacity:.25;stroke:var(--acc)"/><text x="210" y="66" text-anchor="middle">N</text><text x="210" y="134" text-anchor="middle">S</text>${[100, 160, 220, 280, 340].map((x) => `<line x1="${x}" y1="74" x2="${x}" y2="116" class="s-ink" stroke-dasharray="3 3"/><path d="M${x} 116 l-4 -8 h8z" class="f-ink"/>`).join('')}<rect x="120" y="84" width="180" height="22" rx="4" class="f-body" style="fill:var(--panel)"/>${[140, 170, 200, 230, 260, 290].map((x) => `<circle cx="${x - 6}" cy="95" r="6" class="s-ink"/><circle cx="${x - 6}" cy="95" r="1.6" class="f-ink"/>`).join('')}<line x1="310" y1="95" x2="380" y2="95" class="s-acc"/><path d="M380 95 l-10 -6 v12z" class="f-acc"/><text x="350" y="88">F</text><text x="20" y="98" class="mt">B ↓</text><text x="210" y="186" text-anchor="middle" class="mt">coil current out of page · field down · force sideways</text></svg></div>
      <h3>Design hints</h3><ul><li>Choose S from the trajectory module's RMS force and the heat the stage can take: S ≥ F²<sub>rms</sub>/P<sub>max</sub>.</li><li>Under-hung coils (coil shorter than the gap) keep Bℓ constant over the stroke. Over-hung coils give more force per magnet but need room for the coil overhang.</li><li>Check the voltage headroom: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt at the worst point.</li></ul><p class="ref-tag">Book: 5.2.1 (Lorentz force), 5.2.2 (generator), 5.2.6 (figures of merit), 5.4.1 (self-inductance, jerk limit, electromagnetic damping).</p></div>`,
    update(v, el) {
      const Bl = v.B * v.N * v.lw, S = (Bl * Bl) / v.R, I = v.F / Bl, P = (v.F * v.F) / S;
      const te = v.L / v.R, ce = (Bl * Bl) / (v.R + v.Rs), Vneed = I * v.R + Bl * v.vel;
      const dFdt = (Bl * v.Vs) / v.L, jerk = dFdt / v.m, Fmax = (Bl * v.Vs) / v.R, Fth = Math.sqrt(S * v.Pmax);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Steepness S = (Bℓ)²/R', value: TK.si(S, 'N²/W'), big: true, sub: `Bℓ = ${TK.si(Bl, 'N/A')} = ${TK.si(Bl, 'V·s/m')}` },
        { label: 'Current for F', value: TK.si(I, 'A') },
        { label: 'Heat at F', value: TK.si(P, 'W'), warn: P > v.Pmax, ok: P <= v.Pmax },
        { label: 'Continuous force at P_max', value: TK.si(Fth, 'N') },
        { label: 'Voltage needed', value: TK.si(Vneed, 'V'), sub: `IR + Bℓv, headroom ${TK.si(v.Vs - Vneed, 'V')}`, warn: Vneed > v.Vs * 0.9 },
        { label: 'Electrical τ_e = L/R', value: TK.si(te, 's'), sub: `corner ${TK.si(1 / (TAU * te), 'Hz')}` },
        { label: 'EM damping c', value: TK.si(ce, 'N·s/m'), sub: `time const. m/c = ${TK.si(v.m / ce, 's')}` },
        { label: 'Max dF/dt (jerk)', value: TK.si(dFdt, 'N/s'), sub: `jerk ${TK.si(jerk, 'm/s³')}` },
        { label: 'Static force at V_s', value: TK.si(Fmax, 'N'), sub: 'V_s/R·Bℓ (short term)' },
      ]);
      const fe = 1 / (TAU * te), f = TK.logspace(fe / 100, fe * 100, 500);
      const g = (w) => C.div([Bl, 0], [v.R + v.Rs, w * v.L]);
      const r = TK.freqResp(g, f);
      TK.bode(el.querySelector('#lz-fv'), { title: 'Force per volt F/V (blocked coil)', abs: true, series: [{ r, name: 'F/V' }], vlines: [{ x: fe * (v.R / (v.R + v.Rs) > 0 ? (v.R + v.Rs) / v.R : 1), label: 'electrical pole' }], phr: [-95, 5] });
      const Fx = TK.logspace(v.F / 100, Math.max(v.F, Fth) * 3, 200);
      TK.plot(el.querySelector('#lz-p'), { title: 'Heat vs force', xlog: true, ylog: true, xlabel: 'Force [N]', ylabel: 'Power [W]', xname: 'F', xfmt: (x) => TK.si(x, 'N'), yfmt: (y) => TK.si(y, 'W'),
        series: [{ x: Fx, y: Fx.map((x) => (x * x) / S), name: 'P = F²/S', color: 'var(--s2)' }], hlines: [{ y: v.Pmax, label: 'P_max' }], points: [{ x: v.F, y: P, label: 'operating point' }] });
      el.querySelector('#lz-note').textContent = `With S = ${TK.si(S, 'N²/W')}, doubling the force costs four times the heat. To reach ${TK.si(v.F, 'N')} at ${TK.si(v.Pmax, 'W')} you need S ≥ ${TK.si((v.F * v.F) / v.Pmax, 'N²/W')}.`;
    },
  });
}
