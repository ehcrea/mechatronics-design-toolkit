/* Module: Lorentz actuator (Ch. 5.2, 5.4) */
{
  const { TAU, C } = TK;
  /* animation: the coil drives the free moving mass with a sine force of amplitude F, at the frequency where the peak
     velocity is the one entered (ω = F/(m·v)); with v = 0 at ω = 1/τ_e. Shown at one cycle per two seconds.
     The amplifier must supply V = R·I + L·dI/dt + Bℓ·v. */
  const CYC = 2, DUR = 8;
  const coilAnim = (host, p) => {
    const { Bl, R, L, F, m, vel, Vs } = p;
    const I0 = F / Bl, w = vel > 0 ? F / (m * vel) : R / L, v0 = F / (m * w), X = v0 / w;
    const terms = (th) => { const vR = R * I0 * Math.sin(th), vL = L * I0 * w * Math.cos(th), vE = -Bl * v0 * Math.cos(th); return [vR, vL, vE, vR + vL + vE]; };
    const snap = (x) => (Math.abs(x) < 1e-9 ? 0 : x), sat = TK.t('above the supply: the amplifier saturates');
    const Vpk = I0 * Math.hypot(R, w * L - Bl * v0 / I0), Vsc = 150 / Math.max(Vs, Vpk, R * I0 + w * L * I0 + Bl * v0);
    TK.anim(host, {
      id: 'lorentz',
      dur: DUR, hold: 0,
      label: (t) => {
        const th = (TAU * t) / CYC, V = terms(th)[3], sn = snap(Math.sin(th)), cs = snap(Math.cos(th));
        return TK.td(`${TK.si(w / TAU, 'Hz')} · I = ${TK.si(I0 * sn, 'A')} · F = ${TK.si(F * sn, 'N')} · v = ${TK.si(-v0 * cs, 'm/s')} · V = ${TK.si(V, 'V')}`) + (Math.abs(V) > Vs ? ' · ' + sat : '');
      },
      draw(t, stage) {
        const th = (TAU * t) / CYC, s = Math.sin(th), x = 160 - 50 * s, [vR, vL, vE, V] = terms(th);
        let o = `<rect x="20" y="20" width="280" height="24" class="f-body"/><rect x="20" y="166" width="280" height="24" class="f-body"/>
          <rect x="34" y="44" width="252" height="18" style="fill:var(--acc);fill-opacity:.25;stroke:var(--acc)"/><rect x="34" y="148" width="252" height="18" style="fill:var(--acc);fill-opacity:.25;stroke:var(--acc)"/>
          <text x="160" y="58" text-anchor="middle">N</text><text x="160" y="162" text-anchor="middle">S</text>
          ${[60, 110, 210, 260].map((xx) => `<line x1="${xx}" y1="66" x2="${xx}" y2="144" class="s-ink" stroke-dasharray="3 3" stroke-opacity=".5"/>`).join('')}
          <rect x="${(x - 60).toFixed(1)}" y="92" width="120" height="26" rx="4" class="f-body" style="fill:var(--panel)"/>`;
        const op = (0.25 + 0.75 * Math.abs(s)).toFixed(2);
        for (let i = 0; i < 5; i++) { const cx = x - 48 + i * 24; o += s >= 0 ? `<circle cx="${cx.toFixed(1)}" cy="105" r="7" class="s-ink" stroke-opacity="${op}"/><circle cx="${cx.toFixed(1)}" cy="105" r="2" class="f-ink" fill-opacity="${op}"/>` : `<g stroke-opacity="${op}"><circle cx="${cx.toFixed(1)}" cy="105" r="7" class="s-ink"/><path d="M${cx - 4} 101l8 8M${cx + 4} 101l-8 8" class="s-ink"/></g>`; }
        const Fl = 70 * s; if (Math.abs(Fl) > 1) o += `<line x1="${x.toFixed(1)}" x2="${(x + Fl).toFixed(1)}" y1="80" y2="80" stroke="var(--s2)" stroke-width="3"/><path d="M${(x + Fl).toFixed(1)} 80 l${Fl > 0 ? -9 : 9} -5 v10z" fill="var(--s2)"/>`;
        const vl = -50 * Math.cos(th); if (Math.abs(vl) > 1) o += `<line x1="${x.toFixed(1)}" x2="${(x + vl).toFixed(1)}" y1="132" y2="132" stroke="var(--s1)" stroke-width="2" stroke-dasharray="4 3"/><path d="M${(x + vl).toFixed(1)} 132 l${vl > 0 ? -8 : 8} -4 v8z" fill="var(--s1)"/>`;
        o += `<text x="20" y="212" style="fill:var(--s2)" data-fit="160">${TK.t('force F = Bℓ·I')}</text><text x="300" y="212" text-anchor="end" style="fill:var(--s1)">${TK.t('velocity v')}</text>
          <text x="20" y="234" class="mt" data-fit="300">${TK.t('Field down, current out of (•) or into (×) the page')}</text>`;
        // voltage budget: bars from the centre line, supply limits dashed
        const B0 = 490, bar = (y, val, col, nm) => { const wd = val * Vsc; return `<rect x="${Math.min(B0, B0 + wd).toFixed(1)}" y="${y}" width="${Math.abs(wd).toFixed(1)}" height="20" fill="${col}" fill-opacity=".8"/><text x="345" y="${y + 15}" class="mt">${nm}</text>`; };
        o += `<text x="345" y="28" data-fit="310">${TK.t('Voltage the amplifier must supply')}</text>
          <line x1="${B0}" x2="${B0}" y1="40" y2="190" stroke="var(--line2)"/>
          <line x1="${B0 + Vs * Vsc}" x2="${B0 + Vs * Vsc}" y1="40" y2="190" stroke="var(--warn)" stroke-dasharray="4 4"/><line x1="${B0 - Vs * Vsc}" x2="${B0 - Vs * Vsc}" y1="40" y2="190" stroke="var(--warn)" stroke-dasharray="4 4"/>
          <text x="${B0 + Vs * Vsc}" y="204" text-anchor="middle" class="mt">±V_s</text>
          ${bar(50, vR, 'var(--s4)', 'R·I')}${bar(80, vL, 'var(--s5)', 'L·dI/dt')}${bar(110, vE, 'var(--s1)', 'Bℓ·v')}${bar(150, V, Math.abs(V) > Vs ? 'var(--warn)' : 'var(--s3)', TK.t('total'))}`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of a moving coil in a magnet gap and its voltage budget'))}">${o}</svg>`;
      },
    });
    return { w, v0, X, Vpk };
  };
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
    layout: `<div class="card"><h3>The coil at work</h3><div id="lz-anim"></div>
      <p class="an-cap">The coil pushes the moving mass back and forth with your force F, at the frequency where its peak speed is your velocity. The amplifier must supply the resistive drop R·I, the inductive voltage L·dI/dt and the back-EMF Bℓ·v. Here force and velocity are 90° apart, so the peak voltage is lower than the worst case IR + Bℓv in the results, which assumes both peaks at the same moment.</p></div>
      <div class="grid2"><div class="card"><div class="bode" id="lz-fv"></div></div><div class="card"><div class="fig" id="lz-p"></div><p class="note" id="lz-note"></p></div></div>`,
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
      coilAnim(el.querySelector('#lz-anim'), { Bl, R: v.R, L: v.L, F: v.F, m: v.m, vel: v.vel, Vs: v.Vs });
      el.querySelector('#lz-note').textContent = `With S = ${TK.si(S, 'N²/W')}, doubling the force costs four times the heat. To reach ${TK.si(v.F, 'N')} at ${TK.si(v.Pmax, 'W')} you need S ≥ ${TK.si((v.F * v.F) / v.Pmax, 'N²/W')}.`;
    },
  });
}
