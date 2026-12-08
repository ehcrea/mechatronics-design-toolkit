/* Module: switched-mode power amplifier & output filter (Ch. 6.3) */
{
  const { TAU, C } = TK;
  const par = (a, b) => C.div(C.mul(a, b), C.add(a, b));
  TK.register({
    id: 'pwm', short: 'Power amplifier', title: 'Switched-mode power amplifier', area: 'Electronics', chapter: '6.3',
    blurb: 'LC output filter with a real actuator load, damping (Zobel) network, ripple, MOSFET losses and efficiency.',
    lede: 'A switched-mode amplifier drives the actuator with efficient on/off pulses and an LC filter to remove the switching frequency. An inductive actuator barely damps that filter. Without a damping network, noise near the LC corner gets amplified.',
    inputs: [
      { id: 'topo', label: 'Output stage', type: 'select', value: 'full', group: 'Bridge', options: [['half', 'Half bridge'], ['full', 'Full (H) bridge, bipolar']] },
      { id: 'Vb', label: 'Bus voltage', unit: 'V', value: 100, min: 5, max: 800, log: true },
      { id: 'fsw', label: 'Switching frequency', unit: 'Hz', value: 100e3, min: 5e3, max: 2e6, log: true },
      { id: 'Rds', label: 'MOSFET R_ds,on', unit: 'mΩ', value: 20, min: 1, max: 1000, log: true },
      { id: 'tsw', label: 'Switching transition time', unit: 'ns', value: 30, min: 1, max: 1000, log: true },
      { id: 'Lf', label: 'Filter inductor L', unit: 'µH', value: 1000, min: 1, max: 1e4, log: true, group: 'Output filter' },
      { id: 'Cf', label: 'Filter capacitor C', unit: 'µF', value: 0.33, min: 0.01, max: 100, log: true },
      { id: 'zob', label: 'Damping network (Zobel)', type: 'select', value: 'on', options: [['on', 'On'], ['off', 'Off']] },
      { id: 'Rz', label: 'Zobel resistor', unit: 'Ω', value: 47, min: 1, max: 1000, log: true },
      { id: 'Cz', label: 'Zobel capacitor', unit: 'µF', value: 3.3, min: 0.01, max: 100, log: true },
      { id: 'Ra', label: 'Actuator resistance', unit: 'Ω', value: 5, min: 0.1, max: 100, log: true, group: 'Actuator load' },
      { id: 'La', label: 'Actuator inductance', unit: 'mH', value: 8, min: 0.01, max: 100, log: true },
      { id: 'Irms', label: 'Load current (RMS)', unit: 'A', value: 3, min: 0.01, max: 100, log: true },
    ],
    presets: [
      { name: 'Book 6.3 example: 1 mH / 0.33 µF, 5 Ω + 8 mH coil', values: { Lf: 1000, Cf: 0.33, Ra: 5, La: 8, zob: 'on', Rz: 47, Cz: 3.3, fsw: 100e3 } },
      { name: 'Same, without damping network', values: { Lf: 1000, Cf: 0.33, Ra: 5, La: 8, zob: 'off' } },
      { name: 'High-current linear motor drive', values: { Vb: 300, fsw: 40e3, Lf: 200, Cf: 4.7, Ra: 2, La: 5, Rz: 10, Cz: 22, Irms: 15, Rds: 10, tsw: 50 } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="bode" id="pw-h"></div></div><div class="card"><div class="fig" id="pw-z"></div></div></div>
      <div class="card"><h3>Loss breakdown</h3><div id="pw-loss"></div></div>`,
    explain: `<div><h2>Filter the switching, not the signal</h2><p>The bridge produces a square wave whose average follows the command. The LC filter passes the low-frequency average and attenuates the switching frequency by roughly (f₀/f<sub>sw</sub>)². The filter's damping comes from its load. A voice coil looks resistive at low frequency but almost purely inductive near f₀. That leaves the filter nearly undamped. A series R–C (Zobel) across the output gives it a resistive load above about 1 kHz without dissipating power at DC.</p>
      <div class="eq"><div data-tex="f_0=\\frac{1}{2\\pi\\sqrt{LC}},\\qquad \\frac{V_{out}}{V_{bridge}}=\\frac{Z_C\\parallel Z_{load}}{j\\omega L+Z_C\\parallel Z_{load}},\\qquad Z_{load}=(R_a+j\\omega L_a)\\parallel\\Big(R_z+\\frac{1}{j\\omega C_z}\\Big)"></div>
      <div data-tex="\\Delta I_{pp}=\\frac{V_{bus}}{4Lf_{sw}}\\;(\\text{half}),\\;\\frac{V_{bus}}{2Lf_{sw}}\\;(\\text{full, bipolar}),\\qquad \\Delta V_{pp}\\approx\\frac{\\Delta I_{pp}}{8f_{sw}C}"></div>
      <div data-tex="P_{cond}=n\\,I_{rms}^2R_{ds},\\qquad P_{sw}\\approx n_{legs}\\,V_{bus}I\\,t_{sw}f_{sw}"></div></div></div>
      <div><h3>Design hints</h3><ul><li>Precision drives prefer current control (a high output impedance). Then back-EMF damping can't pass floor vibration into the stage, as covered in the Lorentz module.</li><li>Keep f₀ about 10× above the current-loop bandwidth and f<sub>sw</sub> at least 10× above f₀.</li><li>The Zobel resistor sees the ripple voltage. Check its power at f<sub>sw</sub>.</li><li>For a piezo the load is capacitive and adds to C. It still needs a damping network, and sometimes a series inductor.</li><li>Resonant-mode stages (Section 6.3.3) switch at zero voltage. That removes most switching loss and EMI.</li></ul><p class="ref-tag">Book: 6.3.1 (actuator drive requirements), 6.3.2 (switched-mode amplifiers, energy flow, H-bridge, output filter), 6.3.3 (resonant-mode amplifiers).</p></div>`,
    update(v, el) {
      const L = v.Lf * 1e-6, Cf = v.Cf * 1e-6, La = v.La * 1e-3, Cz = v.Cz * 1e-6, zob = v.zob === 'on';
      const f0 = 1 / (TAU * Math.sqrt(L * Cf));
      const Zl = (w, z) => { const za = [v.Ra, w * La]; return z ? par(za, [v.Rz, -1 / (w * Cz)]) : za; };
      const H = (w, z) => { const zc = [0, -1 / (w * Cf)], zp = par(zc, Zl(w, z)); return C.div(zp, C.add([0, w * L], zp)); };
      const f = TK.logspace(f0 / 100, Math.max(v.fsw * 3, f0 * 30), 600);
      const rOn = TK.freqResp((w) => H(w, true), f), rOff = TK.freqResp((w) => H(w, false), f);
      const r = zob ? rOn : rOff, peak = Math.max(...r.db), fpk = f[r.db.indexOf(peak)];
      const att = 20 * Math.log10(C.abs(H(TAU * v.fsw, zob)));
      const full = v.topo === 'full', dI = full ? v.Vb / (2 * L * v.fsw) : v.Vb / (4 * L * v.fsw), dV = dI / (8 * v.fsw * Cf);
      const nCond = full ? 2 : 1, nLegs = full ? 2 : 1, Ipk = v.Irms * Math.SQRT2;
      const Pc = nCond * (v.Irms ** 2 + dI ** 2 / 12) * v.Rds * 1e-3, Ps = nLegs * v.Vb * (2 * v.Irms * Math.SQRT2 / Math.PI) * v.tsw * 1e-9 * v.fsw;
      const Po = v.Irms ** 2 * v.Ra, Pz = zob ? (dV / (2 * Math.SQRT2)) ** 2 / Math.hypot(v.Rz, 1 / (TAU * v.fsw * Cz)) ** 2 * v.Rz : 0;
      const eff = Po / (Po + Pc + Ps + Pz);
      const Vneed = Ipk * C.abs([v.Ra, 0]), vmax = full ? v.Vb : v.Vb / 2;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Filter resonance peak', value: TK.num(peak, 3) + ' dB', big: true, sub: `at ${TK.si(fpk, 'Hz')} · ${zob ? 'with' : 'without'} damping network`, warn: peak > 6, ok: peak < 3 },
        { label: 'LC corner f₀', value: TK.si(f0, 'Hz') },
        { label: 'Attenuation at f_sw', value: TK.num(att, 3) + ' dB', ok: att < -30 },
        { label: 'Inductor ripple (p-p)', value: TK.si(dI, 'A'), sub: `${TK.num((100 * dI) / Ipk, 3)} % of peak load current` },
        { label: 'Output voltage ripple', value: TK.si(dV, 'V'), sub: 'p-p, approx.' },
        { label: 'Efficiency', value: TK.num(eff * 100, 3) + ' %', sub: `load ${TK.si(Po, 'W')}` },
        { label: 'Max output voltage', value: TK.si(vmax, 'V'), sub: `need ≥ ${TK.si(Vneed, 'V')} + L·dI/dt + EMF`, warn: Vneed > vmax },
        { label: 'Load τ_e = L_a/R_a', value: TK.si(La / v.Ra, 's') },
      ]);
      TK.bode(el.querySelector('#pw-h'), {
        title: 'Output filter V_out / V_bridge', legend: true,
        series: [{ r: rOn, name: 'with Zobel', color: 'var(--s3)', width: zob ? 2.4 : 1.4 }, { r: rOff, name: 'without', color: 'var(--s2)', width: zob ? 1.4 : 2.4 }],
        vlines: [{ x: f0, label: 'f₀' }, { x: v.fsw, label: 'f_sw' }], hlines: [{ y: 0 }], yr: [Math.max(-100, Math.min(...rOn.db, ...rOff.db)), Math.max(...rOff.db, ...rOn.db) + 5], phr: [-190, 10],
      });
      TK.plot(el.querySelector('#pw-z'), {
        title: 'Load impedance seen by the filter', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: '|Z| [Ω]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.si(y, 'Ω'),
        series: [{ x: f, y: f.map((x) => C.abs(Zl(TAU * x, false))), name: 'actuator only', color: 'var(--s2)' }, { x: f, y: f.map((x) => C.abs(Zl(TAU * x, true))), name: 'with Zobel', color: 'var(--s3)' },
          { x: f, y: f.map(() => Math.sqrt(L / Cf)), name: '√(L/C): critical load', color: 'var(--s4)', dash: '5 4', noTip: false }],
        vlines: [{ x: f0, label: 'f₀' }],
      });
      const tot = Pc + Ps + Pz;
      el.querySelector('#pw-loss').innerHTML = TK.tHTML([['Conduction (R_ds,on)', Pc], ['Switching transitions', Ps], ['Zobel resistor (ripple)', Pz]].map(([n, p]) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) 100px;gap:10px;align-items:center;margin:6px 0"><div><div style="font-size:14px">${n}</div><div style="height:10px;border-radius:5px;background:var(--panel2)"><div style="height:100%;border-radius:5px;width:${tot ? ((100 * p) / tot).toFixed(1) : 0}%;background:var(--acc)"></div></div></div><b style="font:500 15px var(--mono);text-align:right">${TK.si(p, 'W')}</b></div>`).join('') + `<p class="note" style="margin:6px 0 0">Losses are estimates for hard switching. Gate-drive, diode reverse-recovery and inductor core losses are not included.</p>`, true);
    },
  });
}
