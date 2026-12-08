/* Module: op-amp stages, active filters, transimpedance (Ch. 6.2) */
{
  const { TAU, C, kB } = TK;
  const QS = { butter: 0.7071, bessel: 0.5773, cheb: 0.9565 };
  const QN = { butter: 'Butterworth', bessel: 'Bessel', cheb: 'Chebyshev 1 dB' };
  TK.register({
    id: 'opamp', short: 'Op-amps & filters', title: 'Op-amp stages and active filters', area: 'Electronics', chapter: '6.2',
    blurb: 'Gain–bandwidth, slew rate, noise of an amplifier stage; Sallen-Key filter design and its phase cost; photodiode transimpedance amplifier.',
    lede: 'Sensor electronics sit inside the control loop. Every stage adds noise, and every filter adds phase lag at crossover. Size the amplifier, the anti-alias filter and the photodiode front-end, and see what they cost the loop.',
    inputs: [
      { id: 'gbw', label: 'Gain–bandwidth product', unit: 'Hz', value: 10e6, min: 1e5, max: 1e9, log: true, group: 'Op-amp' },
      { id: 'sr', label: 'Slew rate', unit: 'V/µs', value: 20, min: 0.1, max: 5000, log: true },
      { id: 'en', label: 'Voltage noise e_n', unit: 'nV/√Hz', value: 5, min: 0.5, max: 100, log: true },
      { id: 'in', label: 'Current noise i_n', unit: 'pA/√Hz', value: 1, min: 0.001, max: 100, log: true },
      { id: 'G', label: 'Non-inverting gain', unit: 'V/V', value: 10, min: 1, max: 1000, log: true, group: 'Amplifier stage' },
      { id: 'Rf', label: 'Feedback resistor R_f', unit: 'Ω', value: 9000, min: 10, max: 1e7, log: true },
      { id: 'Rs', label: 'Source resistance', unit: 'Ω', value: 1000, min: 0, max: 1e6 },
      { id: 'Vp', label: 'Output amplitude (peak)', unit: 'V', value: 10, min: 0.1, max: 50, log: true },
      { id: 'flp', label: 'Filter cut-off', unit: 'Hz', value: 2000, min: 1, max: 1e6, log: true, group: '2nd-order low-pass (Sallen-Key, unity gain)' },
      { id: 'type', label: 'Response', type: 'select', value: 'butter', options: [['butter', 'Butterworth (Q = 0.707)'], ['bessel', 'Bessel (Q = 0.577)'], ['cheb', 'Chebyshev 1 dB (Q = 0.957)']] },
      { id: 'C2', label: 'Chosen C₂ (to ground)', unit: 'nF', value: 10, min: 0.01, max: 1000, log: true },
      { id: 'fcl', label: 'Motion loop crossover', unit: 'Hz', value: 200, min: 1, max: 1e5, log: true },
      { id: 'Rt', label: 'Transimpedance R_f', unit: 'Ω', value: 100e3, min: 100, max: 1e9, log: true, group: 'Photodiode transimpedance amplifier' },
      { id: 'Cd', label: 'Photodiode + input capacitance', unit: 'pF', value: 50, min: 0.5, max: 5000, log: true },
    ],
    presets: [
      { name: 'Precision low-noise (OPA-class 1.1 nV)', values: { gbw: 8e6, sr: 2.8, en: 1.1, in: 1.7, G: 100, Rf: 99e3, Rs: 50 } },
      { name: 'Fast stage for 10 kHz sampling anti-alias', values: { gbw: 50e6, sr: 100, flp: 3000, type: 'bessel', fcl: 300 } },
      { name: 'PSD / quadrant photodiode front-end', values: { Rt: 1e6, Cd: 30, gbw: 20e6, en: 7, in: 0.005 } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="fig" id="oa-g"></div></div><div class="card"><div class="bode" id="oa-f"></div></div></div>
      <div class="grid2"><div class="card"><h3>Sallen-Key component values</h3><div class="schem" style="border:0;padding:0"><svg viewBox="0 0 420 170" role="img" aria-label="Unity-gain Sallen-Key low-pass filter schematic" id="oa-sk"></svg></div><div id="oa-skt"></div></div>
      <div class="card"><h3>Transimpedance amplifier</h3><div id="oa-tia"></div></div></div>`,
    explain: `<div><h2>An op-amp is not ideal above GBW/G</h2><p>With feedback the closed-loop gain is set by resistors, but only up to the frequency where the open-loop gain runs out: f<sub>-3dB</sub> ≈ GBW/G<sub>noise</sub>. Below that, the stage still adds phase lag. A filter that is "far above" crossover still costs phase at crossover. That lag acts as extra delay in the loop.</p>
      <div class="eq"><div data-tex="f_{-3dB}\\approx\\frac{GBW}{G},\\qquad f_{FP}=\\frac{SR}{2\\pi V_p},\\qquad e_{n,out}=G\\sqrt{e_n^2+i_n^2R_{eq}^2+4k_BTR_{eq}}"></div>
      <div data-tex="H(s)=\\frac{\\omega_0^2}{s^2+\\frac{\\omega_0}{Q}s+\\omega_0^2},\\quad R=\\frac{1}{2Q\\omega_0C_2},\\; C_1=4Q^2C_2,\\quad \\tau_{group}(0)=\\frac{1}{Q\\,\\omega_0}"></div>
      <div data-tex="\\text{TIA: } C_f=\\frac{1+\\sqrt{1+8\\pi R_fC_d\\,GBW}}{4\\pi R_f\\,GBW},\\qquad f_{sig}=\\frac{1}{2\\pi R_fC_f}"></div></div></div>
      <div><h3>Design hints</h3><ul><li>Book design rules for op-amps: with negative feedback the inputs are at equal voltage, and no current flows into them.</li><li>For an anti-alias filter in a motion loop, prefer Bessel. It has the most linear phase, so it behaves like a pure delay of about 1/(Qω₀).</li><li>Low resistor values keep thermal and current noise down. Very low values load the op-amp output and raise distortion.</li><li>In a photodiode amplifier, the diode capacitance and R<sub>f</sub> form a pole inside the feedback loop. Without C<sub>f</sub> the stage rings or oscillates.</li></ul><p class="ref-tag">Book: 6.2.3–6.2.4 (op-amp with feedback, design rules, non-inverting and transimpedance amplifiers), 6.2.7 (higher-order filters), 6.2.8 (real op-amp limitations), 8.1.7.2 (electronic noise).</p></div>`,
    update(v, el) {
      const T = 300, G = Math.max(1, v.G), Rg = G > 1 ? v.Rf / (G - 1) : Infinity, Rpar = G > 1 ? (v.Rf * Rg) / (v.Rf + Rg) : 0;
      const en = v.en * 1e-9, inn = v.in * 1e-12;
      const ein = Math.sqrt(en * en + (inn * v.Rs) ** 2 + 4 * kB * T * v.Rs + (inn * Rpar) ** 2 + 4 * kB * T * Rpar);
      const fbw = v.gbw / G, eout = ein * G, vrms = eout * Math.sqrt((Math.PI / 2) * fbw);
      const ffp = (v.sr * 1e6) / (TAU * v.Vp), lagAmp = (Math.atan((v.fcl * G) / v.gbw) * 180) / Math.PI;
      const Q = QS[v.type], w0 = TAU * v.flp, C2 = v.C2 * 1e-9, C1 = 4 * Q * Q * C2, R = 1 / (2 * Q * w0 * C2);
      const Hlp = (w, q) => C.div([w0 * w0, 0], [w0 * w0 - w * w, (w0 * w) / q]);
      const hfc = Hlp(TAU * v.fcl, Q), lagF = (-C.arg(hfc) * 180) / Math.PI, tau = 1 / (Q * w0);
      const gbw = v.gbw, Rt = v.Rt, Cd = v.Cd * 1e-12;
      const Cf = (1 + Math.sqrt(1 + 8 * Math.PI * Rt * Cd * gbw)) / (4 * Math.PI * Rt * gbw), fsig = 1 / (TAU * Rt * Cf);
      const fnat = Math.sqrt(gbw / (TAU * Rt * Cd));
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Phase cost at loop f_c', value: TK.num(lagF + lagAmp, 3) + '°', big: true, sub: `filter ${TK.num(lagF, 3)}° + amplifier ${TK.num(lagAmp, 3)}° at ${TK.si(v.fcl, 'Hz')}`, warn: lagF + lagAmp > 15 },
        { label: 'Stage bandwidth', value: TK.si(fbw, 'Hz'), sub: 'GBW / G' },
        { label: 'Full-power bandwidth', value: TK.si(ffp, 'Hz'), warn: ffp < fbw, sub: ffp < fbw ? 'slew-rate limited' : 'SR / 2πV_p' },
        { label: 'Input-referred noise', value: TK.si(ein, 'V/√Hz') },
        { label: 'Output noise (RMS)', value: TK.si(vrms, 'V'), sub: `${TK.si(eout, 'V/√Hz')} over ${TK.si((Math.PI / 2) * fbw, 'Hz')}` },
        { label: 'Filter group delay', value: TK.si(tau, 's'), sub: `≈ ${TK.num(360 * v.fcl * tau, 3)}° at f_c as delay` },
        { label: 'TIA feedback C_f', value: TK.si(Cf, 'F'), sub: `signal bandwidth ${TK.si(fsig, 'Hz')}` },
      ]);
      const f = TK.logspace(1, v.gbw * 3, 400);
      const Aol = f.map((x) => v.gbw / x), Acl = f.map((x) => C.abs(C.div([G, 0], [1, (x * G) / v.gbw])));
      TK.plot(el.querySelector('#oa-g'), {
        title: 'Amplifier gain vs frequency', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'Gain [V/V]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yr: [0.1, Math.max(1e5, G * 100)],
        series: [{ x: f, y: Aol, name: 'open loop (single pole)', color: 'var(--s4)', dash: '5 4' }, { x: f, y: Acl, name: `closed loop G = ${TK.num(G, 3)}`, color: 'var(--s2)' }],
        vlines: [{ x: fbw, label: 'GBW/G' }, { x: v.fcl, label: 'loop f_c' }], hlines: [{ y: 1 }],
      });
      const ff = TK.logspace(v.flp / 100, v.flp * 20, 400);
      TK.bode(el.querySelector('#oa-f'), {
        title: 'Low-pass filter responses', legend: true,
        series: Object.keys(QS).map((k, i) => ({ r: TK.freqResp((w) => Hlp(w, QS[k]), ff), name: QN[k], color: k === v.type ? 'var(--s2)' : TK.palette[[0, 2, 3][i]], width: k === v.type ? 2.4 : 1.3 })),
        vlines: [{ x: v.flp, label: 'f_0' }, { x: v.fcl, label: 'loop f_c' }], yr: [-60, 6], phr: [-185, 5],
      });
      el.querySelector('#oa-sk').innerHTML = TK.tHTML(`<line x1="20" y1="100" x2="60" y2="100" class="s-ink"/><text x="14" y="92">in</text>
        <rect x="60" y="92" width="50" height="16" class="f-body"/><text x="85" y="84" text-anchor="middle">R</text>
        <line x1="110" y1="100" x2="150" y2="100" class="s-ink"/><rect x="150" y="92" width="50" height="16" class="f-body"/><text x="175" y="84" text-anchor="middle">R</text>
        <line x1="200" y1="100" x2="250" y2="100" class="s-ink"/>
        <line x1="130" y1="100" x2="130" y2="40" class="s-ink"/><line x1="130" y1="40" x2="170" y2="40" class="s-ink"/><line x1="170" y1="30" x2="170" y2="50" class="s-ink"/><line x1="178" y1="30" x2="178" y2="50" class="s-ink"/><line x1="178" y1="40" x2="350" y2="40" class="s-ink"/><text x="174" y="22" text-anchor="middle">C₁</text>
        <line x1="225" y1="100" x2="225" y2="128" class="s-ink"/><line x1="213" y1="128" x2="237" y2="128" class="s-ink"/><line x1="213" y1="136" x2="237" y2="136" class="s-ink"/><line x1="225" y1="136" x2="225" y2="156" class="s-ink"/><line x1="215" y1="156" x2="235" y2="156" class="s-ink"/><text x="225" y="170" text-anchor="middle" class="mt" style="font-size:10px">⏚</text><text x="246" y="136">C₂</text>
        <path d="M250 80 L250 140 L310 110 Z" class="f-body"/><text x="255" y="104" style="font-size:12px">+</text><text x="255" y="126" style="font-size:12px">−</text>
        <line x1="310" y1="110" x2="400" y2="110" class="s-acc"/><text x="380" y="102">out</text><line x1="350" y1="40" x2="350" y2="110" class="s-ink"/>
        <path d="M250 122 H242 V162 H350 V110" class="s-ink" fill="none"/>`, true);
      el.querySelector('#oa-skt').innerHTML = TK.tHTML(`<table class="t"><tbody>
        <tr><td>R (both)</td><td class="n">${TK.si(R, 'Ω')}</td></tr><tr><td>C₁ (feedback)</td><td class="n">${TK.si(C1, 'F')}</td></tr><tr><td>C₂ (to ground)</td><td class="n">${TK.si(C2, 'F')}</td></tr>
        <tr><td>Q, f₀</td><td class="n">${TK.num(Q, 3)}, ${TK.si(v.flp, 'Hz')}</td></tr><tr><td>Op-amp GBW needed (≳ 100·Q·f₀)</td><td class="n" ${100 * Q * v.flp > v.gbw ? 'style="color:var(--warn)"' : ''}>${TK.si(100 * Q * v.flp, 'Hz')}</td></tr></tbody></table>
        <p class="note">Pick the nearest E24/E96 values. Use C0G/NP0 capacitors, because ceramic X7R capacitance drifts with voltage.</p>`, true);
      el.querySelector('#oa-tia').innerHTML = TK.tHTML(`<table class="t"><tbody>
        <tr><td>Transimpedance</td><td class="n">${TK.si(Rt, 'V/A')}</td></tr>
        <tr><td>Feedback capacitor C<sub>f</sub></td><td class="n">${TK.si(Cf, 'F')}</td></tr>
        <tr><td>Signal bandwidth 1/(2πR<sub>f</sub>C<sub>f</sub>)</td><td class="n">${TK.si(fsig, 'Hz')}</td></tr>
        <tr><td>Uncompensated ringing at</td><td class="n">${TK.si(fnat, 'Hz')}</td></tr>
        <tr><td>R<sub>f</sub> thermal noise (output)</td><td class="n">${TK.si(Math.sqrt(4 * kB * T * Rt), 'V/√Hz')}</td></tr>
        <tr><td>Equivalent input current noise</td><td class="n">${TK.si(Math.sqrt(4 * kB * T / Rt + inn * inn), 'A/√Hz')}</td></tr></tbody></table>
        <p class="note">Higher R<sub>f</sub> gives more gain and less current noise (∝ 1/√R<sub>f</sub>), but less bandwidth (∝ 1/√R<sub>f</sub>). At high frequency the e<sub>n</sub>·C<sub>d</sub> term dominates the noise.</p>`, true);
    },
  });
}
