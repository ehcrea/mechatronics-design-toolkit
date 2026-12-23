/* Module: precision quick-calcs (Ch. 3.1, 7.4, 8.2, 8.5, 8.7) */
{
  const { TAU, eps0, kB } = TK;
  const MAT = [['al', 'Aluminium · 23 ppm/K', 23e-6], ['steel', 'Steel · 11.5 ppm/K', 11.5e-6], ['ss', 'Stainless steel · 16 ppm/K', 16e-6], ['invar', 'Invar 36 · 1.2 ppm/K', 1.2e-6], ['sic', 'SiSiC · 2.6 ppm/K', 2.6e-6], ['granite', 'Granite · 7 ppm/K', 7e-6], ['zerodur', 'Zerodur · 0.05 ppm/K', 0.05e-6], ['fused', 'Fused silica · 0.5 ppm/K', 0.5e-6]];
  /* animation 1: a carriage tilts on its guide; the scale reads the same, but the point of interest above it moves.
     animation 2: the mirror of an interferometer moves, and every fringe is λ/k of travel. */
  const qAnim = (host, o) => {
    const DUR = 8, tilt = (t) => Math.sin((t / DUR) * 2 * TAU), Y = 196 - Math.min(140, Math.max(24, 66 * Math.log10(1 + o.d * 1e3)));
    TK.anim(host, {
      id: 'quick', dur: DUR, hold: 0.3, modes: [['abbe', 'Abbe error: a tilting guide'], ['fringe', 'Interferometer: counting fringes']],
      setup(stage, mode) {
        const L = (x, y, tx, c = '', a = 'start', w = 160) => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" data-fit="${w}">${TK.t(tx)}</text>`;
        stage.innerHTML = mode === 'fringe' ? `<svg viewBox="0 0 640 250" role="img" aria-label="${TK.esc(TK.t('Interferometer with a moving mirror and the light signal on the detector'))}">
            <rect class="f-body" x="20" y="66" width="70" height="36" rx="4"/>${L(55, 58, 'laser', '', 'middle', 70)}
            <path d="M90 84H200" stroke="var(--warn)" stroke-width="2.4"/><path data-l stroke="var(--warn)" stroke-width="2.4"/><path d="M200 84V150" data-r stroke="var(--warn)" stroke-width="2.4"/><path d="M200 84V34" stroke="var(--warn)" stroke-width="2.4"/>
            <rect x="180" y="64" width="40" height="40" fill="var(--acc-soft)" stroke="var(--ink)" stroke-width="2"/><path class="s-ink" d="M180 104L220 64"/>
            <rect x="180" y="26" width="40" height="8" class="f-acc"/>${L(230, 34, 'fixed mirror', 'mt', 'start', 120)}<rect x="184" y="150" width="32" height="16" rx="3" class="f-ink"/>${L(174, 163, 'detector', 'mt', 'end', 140)}
            <g data-m><rect x="0" y="62" width="8" height="44" class="f-acc"/><rect x="8" y="58" width="60" height="52" rx="4" class="f-body"/></g>${L(410, 46, 'moving mirror', '', 'middle', 170)}
            <circle data-s cx="560" cy="84" r="34" fill="var(--warn)"/><circle cx="560" cy="84" r="34" fill="none" stroke="var(--ink)" stroke-width="1.6"/>${L(560, 38, 'light on the detector', 'mt', 'middle', 150)}
            <rect x="250" y="176" width="360" height="54" fill="none" stroke="var(--line)"/><path data-f fill="none" stroke="var(--warn)" stroke-width="1.8"/><text x="20" y="216"><tspan data-n></tspan></text></svg>`
          : `<svg viewBox="0 0 640 250" role="img" aria-label="${TK.esc(TK.t('A carriage that tilts: the point of interest moves sideways while the scale reading stays the same'))}">
            <path class="s-ink" d="M30 226H440"/>${Array.from({ length: 17 }, (_, i) => `<path class="hatch" d="M${40 + i * 24} 226l-8 9"/>`).join('')}
            <path d="M40 196H430" stroke="var(--s1)" stroke-width="2" stroke-dasharray="7 4"/>${L(40, 188, 'scale axis', '', 'start', 110)}
            <path d="M40 ${Y}H430" stroke="var(--mute)" stroke-dasharray="3 4"/>${L(40, Y - 8, 'point of interest', '', 'start', 130)}
            <g data-c><rect x="170" y="176" width="140" height="40" rx="5" class="f-body"/><path class="s-ink" d="M240 176V${Y}"/><circle cx="210" cy="222" r="5" class="f-ink"/><circle cx="270" cy="222" r="5" class="f-ink"/><circle cx="240" cy="196" r="4" class="f-acc"/><circle cx="240" cy="${Y}" r="6" fill="var(--s2)"/></g>
            <path data-e stroke="var(--s2)" stroke-width="3"/><path class="s-ink" d="M400 ${Y}V196" style="stroke-width:1.2"/><text x="408" y="${(Y + 196) / 2 + 5}">d = ${TK.si(o.d, 'm')}</text>
            ${L(506, 60, 'scale reading error', '', 'start', 128)}<text x="506" y="82" style="fill:var(--s1)">0 nm</text>${L(506, 124, 'error at the point', '', 'start', 128)}<text data-v x="506" y="146" style="fill:var(--s2)"></text>${L(620, 24, 'tilt drawn enlarged', 'mt', 'end', 260)}</svg>`;
      },
      draw(t, stage, mode) {
        const q = (a) => stage.querySelector(a);
        if (mode === 'fringe') {
          const n = 6 * (0.5 - 0.5 * Math.cos((t / DUR) * TAU)), x = 380 + n * 9; // fringes passed; there and back
          const I = (k) => 0.5 + 0.5 * Math.cos(k * TAU);
          q('[data-m]').setAttribute('transform', `translate(${x.toFixed(1)} 0)`); q('[data-l]').setAttribute('d', `M200 84H${x.toFixed(1)}`);
          q('[data-r]').setAttribute('opacity', I(n).toFixed(2)); q('[data-s]').setAttribute('opacity', I(n).toFixed(2));
          let d = ''; for (let i = 0; i <= 180; i++) { const u = (i / 180) * t; d += `${i ? 'L' : 'M'}${(250 + (360 * u) / DUR).toFixed(1)} ${(224 - 42 * I(6 * (0.5 - 0.5 * Math.cos((u / DUR) * TAU)))).toFixed(1)}`; }
          q('[data-f]').setAttribute('d', d); q('[data-n]').textContent = TK.td(`${n.toFixed(1)} fringes = ${TK.si(n * o.fringe, 'm')}`);
          return;
        }
        const a = tilt(t), th = (5 * a * Math.PI) / 180;
        q('[data-c]').setAttribute('transform', `rotate(${(5 * a).toFixed(2)} 240 196)`);
        q('[data-e]').setAttribute('d', `M240 ${Y - 14}h${((196 - Y) * Math.sin(th)).toFixed(1)}`);
        q('[data-v]').textContent = TK.si(o.d * Math.tan(a * o.th), 'm');
      },
      label: (t, mode) => (mode === 'fringe' ? TK.td(`one fringe = λ/k = ${TK.si(o.fringe, 'm')} · one count = ${TK.si(o.res, 'm')}`) : TK.td(`tilt = ${TK.si(tilt(t) * o.th, 'rad')} · error = d · tilt`)),
    });
  };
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
    layout: `<div class="card"><h3>Two ways to measure a nanometre</h3><div id="qk-anim"></div><p class="an-cap">A guide that tilts by microradians moves everything that is not on the scale axis, and the scale does not notice. The second view shows how an interferometer counts light and dark, and why its ruler is the wavelength of the light.</p></div><div class="grid2" id="qk-out"></div>`,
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
      qAnim(el.querySelector('#qk-anim'), { d: v.ab_d * 1e-3, th: v.ab_t * 1e-6, fringe: (v.if_l * 1e-9) / +v.if_k, res });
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
