/* Module: switched-mode power amplifier & output filter (Ch. 6.3) */
{
  const { TAU, C } = TK;
  const par = (a, b) => C.div(C.mul(a, b), C.add(a, b));
  /* animation: one switching period per second; the duty cycle sweeps 10 % → 90 % → 10 % over 24 periods (constant
     within a period). Bridge voltage and inductor ripple current (ideal: Vout = the period average). */
  const NP = 24;
  const bridgeAnim = (host, p) => {
    const { full, Vb, L, fsw } = p;
    const D = (k) => 0.5 - 0.4 * Math.cos((TAU * k) / NP);
    const dI = (d) => (full ? 2 : 1) * Vb * d * (1 - d) / (L * fsw);
    const Vhi = Vb, Vlo = full ? -Vb : 0, dMax = dI(0.5);
    const st = (tt) => { const k = Math.floor(tt), ph = tt - k, d = D(k), on = ph < d, a = dI(d); return { d, on, i: on ? -a / 2 + (a * ph) / d : a / 2 - (a * (ph - d)) / (1 - d), v: on ? Vhi : Vlo }; };
    const W0 = 290, W1 = 640, vy = (v) => 95 - ((v - Vlo) / (Vhi - Vlo)) * 60, iy = (i) => 190 - (i / (dMax / 2)) * 36;
    const sw = (x1, y1, x2, y2, on, nm) => `<line x1="${x1}" y1="${y1}" x2="${on ? x2 : x2 + 12}" y2="${on ? y2 : y2 + 4}" stroke="${on ? 'var(--acc)' : 'var(--mute)'}" stroke-width="${on ? 3 : 2}"/><circle cx="${x1}" cy="${y1}" r="2.5" class="f-ink"/><circle cx="${x2}" cy="${y2}" r="2.5" class="f-ink"/><text x="${x1 - 10}" y="${(y1 + y2) / 2 + 4}" text-anchor="end" class="mt">${nm}</text>`;
    const coil = (x0, x1, y) => { let d = `M${x0} ${y}`; const n = 4, w = (x1 - x0) / n; for (let i = 0; i < n; i++) d += `a${w / 2} ${w / 2} 0 0 1 ${w} 0`; return `<path d="${d}" fill="none" class="s-ink"/>`; };
    TK.anim(host, {
      id: 'pwm',
      dur: NP, hold: 0,
      label: (t) => { const q = st(t); return TK.td(`duty ${TK.num(q.d * 100, 3)} % · average ${TK.si(Vlo + (Vhi - Vlo) * q.d, 'V')} · ripple ${TK.si(dI(q.d), 'A')} p-p`); },
      draw(t, stage) {
        const q = st(t), on = q.on, A = 'var(--acc)';
        // bridge: bus at y 30, ground at y 220, legs at x 70 (and 210 for the H bridge); load between the leg midpoints
        let o = `<line x1="40" x2="${full ? 240 : 100}" y1="30" y2="30" class="s-ink"/><line x1="40" x2="${full ? 240 : 100}" y1="222" y2="222" class="s-ink"/>
          <text x="40" y="20" class="mt">+${TK.esc(TK.si(Vb, 'V'))}</text><text x="40" y="240" class="mt">0 V</text>
          ${sw(70, 30, 70, 78, on, 'S1')}<line x1="70" x2="70" y1="78" y2="174" class="s-ink"/>${sw(70, 174, 70, 222, !on, 'S2')}`;
        if (full) o += `${sw(210, 30, 210, 78, !on, 'S3')}<line x1="210" x2="210" y1="78" y2="174" class="s-ink"/>${sw(210, 174, 210, 222, on, 'S4')}
          <line x1="70" x2="96" y1="126" y2="126" class="s-ink"/>${coil(96, 136, 126)}<rect x="146" y="114" width="44" height="24" rx="4" class="f-body"/><line x1="136" x2="146" y1="126" y2="126" class="s-ink"/><line x1="190" x2="210" y1="126" y2="126" class="s-ink"/>
          <text x="116" y="112" text-anchor="middle" class="mt">L</text><text x="168" y="154" text-anchor="middle" class="mt">${TK.t('load')}</text>
          <path d="M${on ? '58 30V126' : '222 30V126'}" stroke="${A}" stroke-width="5" stroke-opacity=".25" fill="none"/><path d="M${on ? '222 126V222' : '58 126V222'}" stroke="${A}" stroke-width="5" stroke-opacity=".25" fill="none"/>`;
        else o += `<line x1="70" x2="120" y1="126" y2="126" class="s-ink"/>${coil(120, 160, 126)}<rect x="170" y="114" width="44" height="24" rx="4" class="f-body"/><line x1="160" x2="170" y1="126" y2="126" class="s-ink"/><path d="M214 126H232V222H100" class="s-ink" fill="none"/>
          <text x="140" y="112" text-anchor="middle" class="mt">L</text><text x="192" y="154" text-anchor="middle" class="mt">${TK.t('load')}</text>
          <path d="M${on ? '58 30V126' : '58 126V222'}" stroke="${A}" stroke-width="5" stroke-opacity=".25" fill="none"/>`;
        // traces: the last three periods, now at the right edge
        const tr = (fn) => Array.from({ length: 241 }, (_, i) => { const tt = Math.max(0, t - 3 + (3 * i) / 240); return `${i ? 'L' : 'M'}${(W0 + ((W1 - W0) * i) / 240).toFixed(1)} ${fn(st(tt)).toFixed(1)}`; }).join('');
        const avg = (tt) => { const k = Math.floor(Math.max(0, tt)); return Vlo + (Vhi - Vlo) * D(k); };
        o += `<text x="${W0}" y="22" data-fit="360">${TK.t('Bridge voltage and its average')}</text>
          <line x1="${W0}" x2="${W1}" y1="${vy(0)}" y2="${vy(0)}" stroke="var(--grid)"/>
          <path d="${tr((x) => vy(x.v))}" fill="none" stroke="var(--s1)" stroke-width="1.8"/>
          <path d="${Array.from({ length: 241 }, (_, i) => { const tt = t - 3 + (3 * i) / 240; return `${i ? 'L' : 'M'}${(W0 + ((W1 - W0) * i) / 240).toFixed(1)} ${vy(avg(tt)).toFixed(1)}`; }).join('')}" fill="none" stroke="var(--s2)" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="${W0}" y="138" data-fit="360">${TK.t('Inductor ripple current (around the load current)')}</text>
          <line x1="${W0}" x2="${W1}" y1="${iy(0)}" y2="${iy(0)}" stroke="var(--grid)"/>
          <path d="${tr((x) => iy(x.i))}" fill="none" stroke="var(--s3)" stroke-width="2"/><circle cx="${W1}" cy="${iy(q.i).toFixed(1)}" r="4.5" fill="var(--s3)"/>
          <text x="${W1}" y="245" text-anchor="end" class="mt" data-fit="360">${TK.t('one switching period per second')}</text>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of the switching bridge and its ripple current'))}">${o}</svg>`;
      },
    });
  };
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
    layout: `<div class="card"><h3>Switching in slow motion</h3><div id="pw-anim"></div>
      <p class="an-cap">The switches change over once per period. The share of time on the high side (the duty cycle) sets the average voltage, which is what the filter passes on. The inductor current rises and falls around the load current: the ripple is largest at 50 % duty and shrinks towards the ends.</p></div>
      <div class="grid2"><div class="card"><div class="bode" id="pw-h"></div></div><div class="card"><div class="fig" id="pw-z"></div></div></div>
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
      bridgeAnim(el.querySelector('#pw-anim'), { full, Vb: v.Vb, L, fsw: v.fsw });
      const tot = Pc + Ps + Pz;
      el.querySelector('#pw-loss').innerHTML = TK.tHTML([['Conduction (R_ds,on)', Pc], ['Switching transitions', Ps], ['Zobel resistor (ripple)', Pz]].map(([n, p]) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) 100px;gap:10px;align-items:center;margin:6px 0"><div><div style="font-size:14px">${n}</div><div style="height:10px;border-radius:5px;background:var(--panel2)"><div style="height:100%;border-radius:5px;width:${tot ? ((100 * p) / tot).toFixed(1) : 0}%;background:var(--acc)"></div></div></div><b style="font:500 15px var(--mono);text-align:right">${TK.si(p, 'W')}</b></div>`).join('') + `<p class="note" style="margin:6px 0 0">Losses are estimates for hard switching. Gate-drive, diode reverse-recovery and inductor core losses are not included.</p>`, true);
    },
  });
}
