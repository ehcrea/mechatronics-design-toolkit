/* Module: precision quick-calcs (Ch. 3.1, 7.4, 8.2, 8.5, 8.7) */
{
  const { TAU, eps0, kB } = TK;
  const MAT = [['al', 'Aluminium · 23 ppm/K', 23e-6], ['steel', 'Steel · 11.5 ppm/K', 11.5e-6], ['ss', 'Stainless steel · 16 ppm/K', 16e-6], ['invar', 'Invar 36 · 1.2 ppm/K', 1.2e-6], ['sic', 'SiSiC · 2.6 ppm/K', 2.6e-6], ['granite', 'Granite · 7 ppm/K', 7e-6], ['zerodur', 'Zerodur · 0.05 ppm/K', 0.05e-6], ['fused', 'Fused silica · 0.5 ppm/K', 0.5e-6]];
  TK.register({
    id: 'quick', short: 'Quick calcs', title: 'Precision quick-calcs', area: 'Metrology', chapter: '7–8',
    blurb: 'Abbe and cosine errors, thermal expansion, capacitive sensors, interferometer resolution and air index, Johnson noise, optical resolution.',
    lede: 'Small sums you do every day when you lay out a metrology loop. Each card answers one question. All of them update as you type.',
    inputs: [
      { id: 'ab_d', label: 'Abbe offset', unit: 'mm', value: 20, min: 0.1, max: 500, log: true, group: 'Abbe and cosine error' },
      { id: 'ab_t', label: 'Guide rotation error', unit: 'µrad', value: 5, min: 0.01, max: 1000, log: true },
      { id: 'co_L', label: 'Measured length', unit: 'mm', value: 300, min: 1, max: 5000, log: true },
      { id: 'co_a', label: 'Misalignment angle', unit: 'mrad', value: 1, min: 0.001, max: 50, log: true },
      { id: 'th_m', label: 'Material', type: 'select', value: 'al', options: MAT.map((m) => [m[0], m[1]]), group: 'Thermal expansion' },
      { id: 'th_L', label: 'Length', unit: 'mm', value: 200, min: 1, max: 5000, log: true },
      { id: 'th_dT', label: 'Temperature change', unit: 'mK', value: 100, min: 1, max: 1e4, log: true },
      { id: 'cs_A', label: 'Electrode area', unit: 'mm²', value: 20, min: 0.1, max: 2000, log: true, group: 'Capacitive sensor' },
      { id: 'cs_d', label: 'Gap', unit: 'µm', value: 100, min: 1, max: 5000, log: true },
      { id: 'if_l', label: 'Laser wavelength', unit: 'nm', value: 632.8, min: 300, max: 1600, group: 'Laser interferometer' },
      { id: 'if_k', label: 'Optical fold factor', type: 'select', value: '4', options: [['2', '2 · linear (cube corner)'], ['4', '4 · plane mirror'], ['8', '8 · double plane mirror']] },
      { id: 'if_i', label: 'Electronic interpolation', unit: '×', value: 1024, min: 1, max: 16384, log: true },
      { id: 'if_L', label: 'Measurement path in air', unit: 'mm', value: 500, min: 1, max: 5000, log: true },
      { id: 'if_T', label: 'Air temperature change', unit: 'mK', value: 50, min: 0, max: 5000 },
      { id: 'if_p', label: 'Pressure change', unit: 'Pa', value: 20, min: 0, max: 2000 },
      { id: 'if_h', label: 'Humidity change', unit: '%RH', value: 2, min: 0, max: 50 },
      { id: 'jn_R', label: 'Resistance', unit: 'Ω', value: 10000, min: 1, max: 1e9, log: true, group: 'Johnson noise' },
      { id: 'jn_T', label: 'Temperature', unit: 'K', value: 293, min: 4, max: 500 },
      { id: 'jn_B', label: 'Bandwidth', unit: 'Hz', value: 10000, min: 1, max: 1e8, log: true },
      { id: 'op_l', label: 'Wavelength', unit: 'nm', value: 550, min: 13, max: 2000, log: true, group: 'Optical resolution' },
      { id: 'op_na', label: 'Numerical aperture NA', unit: '', value: 0.5, min: 0.01, max: 1.4 },
    ],
    layout: `<div class="grid2" id="qk-out"></div>`,
    explain: `<div><h2>Where these come from</h2>
      <div class="eq"><div data-tex="\\varepsilon_{Abbe}=d\\,\\tan\\theta,\\qquad \\varepsilon_{cos}=L(1-\\cos\\varphi)\\approx \\tfrac12L\\varphi^2,\\qquad \\Delta L=\\alpha L\\,\\Delta T"></div>
      <div data-tex="C=\\frac{\\varepsilon_0 A}{d},\\quad \\frac{\\partial C}{\\partial d}=-\\frac{C}{d},\\qquad \\text{res}=\\frac{\\lambda}{k\\cdot N_{interp}},\\qquad \\varepsilon_{air}=L\\,\\Delta n"></div>
      <div data-tex="\\Delta n\\approx -9.3\\!\\cdot\\!10^{-7}\\Delta T + 2.7\\!\\cdot\\!10^{-9}\\Delta p - 8.5\\!\\cdot\\!10^{-9}\\Delta RH"></div>
      <div data-tex="v_n=\\sqrt{4k_BTRB},\\qquad r_{Rayleigh}=0.61\\frac{\\lambda}{NA},\\qquad DOF\\approx\\pm\\frac{\\lambda}{2NA^2}"></div></div>
      <p class="note">Air-index sensitivities are the usual Edlén approximations near 20 °C, 101.3 kPa and 50 %RH.</p></div>
      <div><div class="schem"><svg viewBox="0 0 420 170" role="img" aria-label="Abbe error: a measurement axis offset from the point of interest by distance d, with a tilt theta"><line x1="30" y1="140" x2="390" y2="140" class="s-ink"/><rect x="150" y="70" width="130" height="60" rx="6" class="f-body" transform="rotate(-6 215 100)"/><line x1="40" y1="122" x2="380" y2="122" class="s-acc" stroke-dasharray="6 4"/><text x="300" y="116" class="mt">scale axis</text><circle cx="215" cy="56" r="5" class="f-acc"/><line x1="40" y1="56" x2="380" y2="56" class="s-ink" stroke-dasharray="2 4"/><text x="300" y="48" class="mt">point of interest</text><line x1="120" y1="56" x2="120" y2="122" class="s-ink"/><path d="M120 56 l-4 8 h8z M120 122 l-4 -8 h8z" class="f-ink"/><text x="104" y="94">d</text><text x="290" y="96">θ</text></svg></div>
      <h3>Design hints</h3><ul><li>The Abbe principle: put the scale in line with the point of interest. Otherwise every µrad of guide wobble costs d·µrad.</li><li>Many high-end stages measure in the plane of the work with interferometers, and add rotation sensing to correct the rest.</li><li>Air refractive index is a major error source for long interferometer paths. Shorten dead path, condition the air or use vacuum.</li></ul><p class="ref-tag">Book: 8.7.3.1 (Abbe error), 8.5.2 (capacitive sensors), 8.7.2 (laser interferometers and uncertainty), 8.1.7.2 (electronic noise), 7.4.4 (NA and depth of focus).</p></div>`,
    update(v, el) {
      const card = (title, rows, note) => `<div class="card"><h3>${title}</h3><table class="t"><tbody>${rows.map(([a, b, w]) => `<tr><td>${a}</td><td class="n" ${w ? 'style="color:var(--warn)"' : ''}>${b}</td></tr>`).join('')}</tbody></table>${note ? `<p class="note" style="margin:8px 0 0">${note}</p>` : ''}</div>`;
      const abbe = v.ab_d * 1e-3 * Math.tan(v.ab_t * 1e-6), cosE = v.co_L * 1e-3 * (1 - Math.cos(v.co_a * 1e-3));
      const mat = MAT.find((m) => m[0] === v.th_m) || MAT[0], dL = mat[2] * v.th_L * 1e-3 * v.th_dT * 1e-3;
      const Cc = (eps0 * v.cs_A * 1e-6) / (v.cs_d * 1e-6), sens = Cc / (v.cs_d * 1e-6);
      const res = (v.if_l * 1e-9) / (+v.if_k * v.if_i);
      const dn = -9.3e-7 * v.if_T * 1e-3 + 2.7e-9 * v.if_p - 8.5e-9 * v.if_h, eAir = Math.abs(v.if_L * 1e-3 * dn);
      const vn = Math.sqrt(4 * kB * v.jn_T * v.jn_R * v.jn_B);
      const ray = (0.61 * v.op_l * 1e-9) / v.op_na, dof = (v.op_l * 1e-9) / (2 * v.op_na ** 2);
      el.querySelector('#qk-out').innerHTML = TK.tHTML([
        card('Abbe error', [['Error = d·tan θ', TK.si(abbe, 'm')], ['Per µrad of tilt', TK.si(v.ab_d * 1e-9, 'm')]], 'Reduce the offset d or measure the rotation and correct for it.'),
        card('Cosine error', [['Error = L(1 − cos φ)', TK.si(cosE, 'm')], ['Relative', TK.num((cosE / (v.co_L * 1e-3)) * 1e6, 3) + ' ppm']], 'Second order in angle, so alignment to 1 mrad is often enough.'),
        card('Thermal expansion', [['ΔL = α·L·ΔT', TK.si(dL, 'm')], ['α', TK.num(mat[2] * 1e6, 3) + ' ppm/K'], ['ΔT for 1 nm', TK.si(1e-9 / (mat[2] * v.th_L * 1e-3), 'K')]]),
        card('Capacitive sensor', [['Capacitance', TK.si(Cc, 'F')], ['Sensitivity dC/dd', TK.si(sens, 'F/m')], ['Per nm', TK.si(sens * 1e-9, 'F')]], 'Femtofarad-level changes: use guard rings and short shielded cables.'),
        card('Laser interferometer', [['Resolution', TK.si(res, 'm')], ['Δn of air', TK.num(dn * 1e9, 3) + ' ppb'], ['Air path error', TK.si(eAir, 'm'), eAir > 10 * res], ['Fringe period', TK.si((v.if_l * 1e-9) / +v.if_k, 'm')]]),
        card('Johnson noise', [['RMS voltage', TK.si(vn, 'V')], ['Density', TK.si(vn / Math.sqrt(v.jn_B), 'V/√Hz')], ['Current noise', TK.si(vn / v.jn_R, 'A')]]),
        card('Optical resolution', [['Rayleigh limit', TK.si(ray, 'm')], ['Depth of focus ±', TK.si(dof, 'm')], ['f-number ≈ 1/(2NA)', TK.num(1 / (2 * v.op_na), 3)]]),
      ].join(''), true);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Abbe error', value: TK.si(abbe, 'm'), big: true, sub: `${TK.num(v.ab_d, 3)} mm × ${TK.num(v.ab_t, 3)} µrad` },
        { label: 'Thermal ΔL', value: TK.si(dL, 'm') },
        { label: 'Interferometer res.', value: TK.si(res, 'm') },
        { label: 'Air-index error', value: TK.si(eAir, 'm'), warn: eAir > 10 * res },
      ]);
    },
  });
}
