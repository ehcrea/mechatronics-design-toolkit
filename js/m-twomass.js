/* Module: two-body system, eigenmodes and FRF types (Ch. 3.2.5, 3.3, 3.4) */
{
  const { TAU, C, P } = TK;
  /* animation: 'shapes' shows both eigenmodes (slowed down, mode 2 at twice the rate of mode 1);
     'sweep' pushes m₁ with a sine force from below the anti-resonance to above the internal mode, one cycle per second,
     with each mass's steady-state motion relative to the rigid-body motion F/((m₁+m₂)ω²) */
  const DUR = { shapes: 8, sweep: 30 };
  const twoAnim = (host, p) => {
    const { m1, m2, G1, G2, fr, fa, sh, k1 } = p;
    const fL = Math.min(fa, fr[1]) / 3, fH = fr[1] * 3;
    const fAt = (t) => fL * (fH / fL) ** (t / DUR.sweep);
    const rel = (f) => { const w = TAU * f, ref = 1 / ((m1 + m2) * w * w), h1 = TK.evalTF(G1, w), h2 = TK.evalTF(G2, w); return [{ a: C.abs(h1) / ref, ph: C.arg(h1) }, { a: C.abs(h2) / ref, ph: C.arg(h2) }]; };
    const curve = Array.from({ length: 241 }, (_, i) => { const f = fL * (fH / fL) ** (i / 240), r = rel(f); return { f, a: r[0].a, b: r[1].a }; });
    let Rlo = Math.min(...curve.map((c) => Math.min(c.a, c.b))), Rhi = Math.max(...curve.map((c) => Math.max(c.a, c.b)));
    Rhi *= 1.5; Rlo = Math.max(Rlo / 1.5, Rhi / 1e5);
    const X0 = 478, X1 = 648, Y0 = 34, Y1 = 214;
    const cx = (f) => X0 + (Math.log(f / fL) / Math.log(fH / fL)) * (X1 - X0);
    const cy = (a) => Y1 - (Math.log(Math.max(a, Rlo) / Rlo) / Math.log(Rhi / Rlo)) * (Y1 - Y0);
    const path = (key, upTo) => curve.filter((c) => c.f <= upTo).map((c, i) => `${i ? 'L' : 'M'}${cx(c.f).toFixed(1)} ${cy(c[key]).toFixed(1)}`).join('');
    const spring = (x0, x1, y) => { const n = 8, L = x1 - x0; let q = `${x0},${y}`; for (let i = 1; i < n; i++) q += ` ${(x0 + (L * i) / n).toFixed(1)},${y + (i % 2 ? -8 : 8)}`; return q + ` ${x1},${y}`; };
    const bodies = (y, d1, d2, base1, base2) => {
      const x1 = base1 + d1, x2 = base2 + d2;
      let o = k1 > 0 ? `<line x1="14" y1="${y - 26}" x2="14" y2="${y + 26}" class="s-ink"/><polyline class="s-ink" points="${spring(14, x1, y)}"/>` : '';
      o += `<polyline class="s-ink" points="${spring(x1 + 64, x2, y)}"/>
        <rect x="${x1.toFixed(1)}" y="${y - 24}" width="64" height="48" rx="6" class="f-body"/><text x="${(x1 + 32).toFixed(1)}" y="${y + 5}" text-anchor="middle">m₁</text>
        <rect x="${x2.toFixed(1)}" y="${y - 20}" width="54" height="40" rx="6" class="f-body" style="fill:var(--acc);fill-opacity:.18"/><text x="${(x2 + 27).toFixed(1)}" y="${y + 5}" text-anchor="middle">m₂</text>
        <line x1="${base1 + 32}" x2="${base1 + 32}" y1="${y - 34}" y2="${y + 34}" stroke="var(--line2)" stroke-dasharray="3 3"/><line x1="${base2 + 27}" x2="${base2 + 27}" y1="${y - 30}" y2="${y + 30}" stroke="var(--line2)" stroke-dasharray="3 3"/>`;
      return o;
    };
    TK.anim(host, {
      id: 'modes',
      dur: (mode) => DUR[mode], hold: 0,
      modes: [['shapes', 'Mode shapes'], ['sweep', 'Push m₁ with a sweeping force']],
      label: (t, mode) => {
        if (mode === 'shapes') return TK.td(`Mode 1: ${TK.si(fr[0], 'Hz')} · mode 2: ${TK.si(fr[1], 'Hz')} (slowed down)`);
        const f = fAt(t), r = rel(f);
        return TK.td(`${TK.si(f, 'Hz')} · m₁ moves ${TK.num(r[0].a, 3)} × and m₂ ${TK.num(r[1].a, 3)} × the rigid-body motion`);
      },
      draw(t, stage, mode) {
        let o = '';
        if (mode === 'shapes') {
          [0, 1].forEach((mi) => {
            const y = 70 + mi * 120, s = Math.sin(TAU * t * (mi ? 1 : 0.5)), A = 30;
            o += `<text x="14" y="${y - 38}" class="mt" data-fit="630">${TK.t(mi ? 'Mode 2: the masses move against each other' : k1 > 0 ? 'Mode 1: the masses move together on the suspension' : 'Mode 1 (rigid body): the masses move together')} · ${TK.esc(TK.si(fr[mi], 'Hz'))}</text>`;
            o += bodies(y, A * sh[mi][0] * s, A * sh[mi][1] * s, 140, 330);
          });
          o += `<text x="646" y="245" text-anchor="end" class="mt">${TK.t('x₂/x₁')}: ${TK.num(sh[0][1] / sh[0][0], 3)} · ${TK.num(sh[1][1] / sh[1][0], 3)}</text>`;
        } else {
          const f = fAt(t), r = rel(f), th = TAU * t, PX = 12;
          const big = Math.max(r[0].a, r[1].a), sc = Math.min(PX, 34 / Math.max(big, 1e-9)), clip = big * PX > 34.5;
          const dx = (q, tt) => sc * q.a * Math.sin(TAU * tt + q.ph);
          o += bodies(78, dx(r[0], t), dx(r[1], t), 110, 290);
          const Fs = Math.sin(th), ax = 142 + dx(r[0], t);
          o += `<line x1="${ax.toFixed(1)}" x2="${(ax + 30 * Fs).toFixed(1)}" y1="36" y2="36" class="s-acc"/><path d="M${(ax + 30 * Fs).toFixed(1)} 36 l${Fs >= 0 ? -8 : 8} -5 v10z" class="f-acc"/><text x="${ax.toFixed(1)}" y="26" text-anchor="middle" class="mt">F</text>`;
          // traces of the last three cycles: force, x₁, x₂ (x positive to the right, drawn upwards)
          const tr = (fn, yc) => Array.from({ length: 181 }, (_, i) => { const tt = t - 3 * (1 - i / 180); return `${i ? 'L' : 'M'}${(14 + i * (426 / 180)).toFixed(1)} ${(yc - fn(Math.max(0, tt), tt)).toFixed(1)}`; }).join('');
          const qAt = (tt) => rel(fAt(tt));
          o += `<line x1="14" x2="440" y1="176" y2="176" stroke="var(--grid)"/><line x1="14" x2="440" y1="226" y2="226" stroke="var(--grid)"/>
            <path d="${tr((a, tt) => 0.5 * sc * Math.sin(TAU * tt), 176)}" fill="none" stroke="var(--acc)" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="${tr((a, tt) => Math.max(-22, Math.min(22, dx(qAt(a)[0], tt))), 176)}" fill="none" stroke="var(--s1)" stroke-width="2"/>
            <path d="${tr((a, tt) => Math.max(-22, Math.min(22, dx(qAt(a)[1], tt))), 226)}" fill="none" stroke="var(--s2)" stroke-width="2"/>
            <text x="18" y="150" class="mt" data-fit="300">x₁ (${TK.t('force dashed')})</text><text x="18" y="203" class="mt">x₂</text>`;
          if (clip) o += `<text x="14" y="246" class="mt" style="font-size:12px" data-fit="430">${TK.t('Motion clipped near the resonance: not to scale')}</text>`;
          o += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" stroke="var(--line)"/>
            <line x1="${X0}" x2="${X1}" y1="${cy(1)}" y2="${cy(1)}" stroke="var(--line2)" stroke-dasharray="4 4"/><text x="${X1 - 4}" y="${cy(1) - 5}" text-anchor="end" class="mt">1</text>
            ${[[fa, 'fₐ', -1], [fr[1], 'f₀', 1]].map(([x, n, sd]) => `<line x1="${cx(x)}" x2="${cx(x)}" y1="${Y0}" y2="${Y1}" stroke="var(--line2)" stroke-dasharray="4 4"/><text x="${cx(x) + 3 * sd}" y="${Y1 - 6}" text-anchor="${sd < 0 ? 'end' : 'start'}" class="mt">${n}</text>`).join('')}
            <path d="${path('a', fH)}" fill="none" stroke="var(--s1)" stroke-opacity=".3" stroke-width="1.5"/><path d="${path('b', fH)}" fill="none" stroke="var(--s2)" stroke-opacity=".3" stroke-width="1.5"/>
            <path d="${path('a', f)}" fill="none" stroke="var(--s1)" stroke-width="2.2"/><path d="${path('b', f)}" fill="none" stroke="var(--s2)" stroke-width="2.2"/>
            <circle cx="${cx(f)}" cy="${cy(r[0].a)}" r="5" fill="var(--s1)" stroke="var(--panel)" stroke-width="2"/><circle cx="${cx(f)}" cy="${cy(r[1].a)}" r="5" fill="var(--s2)" stroke="var(--panel)" stroke-width="2"/>
            <text x="${X1 + 8}" y="${Y0 - 8}" text-anchor="end" data-fit="320">${TK.t('Motion ÷ rigid-body motion')}</text><text x="${(X0 + X1) / 2}" y="${Y1 + 18}" text-anchor="middle" class="mt">${TK.t('frequency (log)')}</text>`;
        }
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of two masses joined by a spring'))}">${o}</svg>`;
      },
    });
  };
  const typeOf = (a) => (a > 0 ? 'I' : a > -1 ? 'II' : Math.abs(a + 1) < 1e-9 ? 'III' : 'IV');
  const typeTxt = {
    I: 'Type I: −2 slope, zero pair, pole pair, −2 slope. Phase lead between them. Collocated actuator and sensor; easy to control.',
    II: 'Type II: −2 slope, pole pair, zero pair, −2 slope. Phase dips below −180° between them. Needs care at crossover.',
    III: 'Type III: −2 slope, pole pair, then a −4 slope. Phase drops by 180° for good. Non-collocated on a free two-body system. Keep crossover well below f₀.',
    IV: 'Type IV: −2 slope, pole pair, −2 slope with a 360° phase drop (non-minimum-phase zeros). The mode flips the sign of the sensor reading. Hardest case.',
  };
  TK.register({
    id: 'modes', short: 'Eigenmodes', title: 'Two-body system and eigenmodes', area: 'Dynamics', chapter: '3.3–3.4',
    blurb: 'Eigenfrequencies, mode shapes, anti-resonances and the four characteristic FRF types.',
    lede: 'Two masses joined by a compliant connection behave like a fourth-order system. Where you push and where you measure (collocated or not) decides whether the extra mode helps or ruins your control loop.',
    inputs: [
      { id: 'm1', label: 'Actuated mass m₁', unit: 'kg', value: 2, min: 0.01, max: 1000, log: true, group: 'Physical two-body model' },
      { id: 'm2', label: 'Second mass m₂', unit: 'kg', value: 1, min: 0.01, max: 1000, log: true },
      { id: 'k12', label: 'Coupling stiffness k₁₂', unit: 'N/m', value: 2e6, min: 10, max: 1e10, log: true },
      { id: 'z12', label: 'Coupling damping ζ₁₂', unit: '', value: 0.02, min: 1e-3, max: 0.7, log: true },
      { id: 'k1', label: 'Suspension stiffness k₁', unit: 'N/m', value: 0, min: 0, max: 1e7, help: '0 = free-floating' },
      { id: 'z1', label: 'Suspension damping ζ₁', unit: '', value: 0.05, min: 1e-3, max: 1, log: true },
      { id: 'alpha', label: 'Modal weighting α', unit: '', value: -0.5, min: -3, max: 3, group: 'Characteristic FRF type explorer', help: 'sensor position' },
      { id: 'f02', label: 'Mode frequency f₀', unit: 'Hz', value: 200, min: 1, max: 1e4, log: true },
      { id: 'Q2', label: 'Modal Q', unit: '', value: 25, min: 2, max: 1000, log: true },
    ],
    presets: [
      { name: 'Free stage with soft mirror block', values: { m1: 5, m2: 0.5, k12: 5e6, z12: 0.01, k1: 0 } },
      { name: 'Suspended mass with resonant load', values: { m1: 1, m2: 1, k12: 4e5, k1: 4e3, z12: 0.02, z1: 0.05 } },
      { name: 'Equal masses, stiff link', values: { m1: 1, m2: 1, k12: 1e7, k1: 0, z12: 0.005 } },
      { name: 'Book Type III demo (α = −1)', values: { alpha: -1, f02: 200, Q2: 25 } },
    ],
    layout: `
      <div class="card"><h3>Mode shapes and the anti-resonance</h3><div id="tm-anim"></div>
        <p class="an-cap">Pick “Push m₁ with a sweeping force” to drive m₁ from below the anti-resonance fₐ to above the internal mode f₀. At fₐ, m₂ swings against m₁ so that its spring cancels the force: m₁ (the collocated sensor) almost stands still. At f₀ both masses move a lot, in opposite directions.</p>
        <p id="tm-modes" class="note" style="margin:6px 0 0"></p></div>
      <div class="card"><div class="bode" id="tm-bode"></div></div>
      <div class="card"><h3 id="tm-type-h">FRF type explorer</h3><p class="note" id="tm-type" style="margin:0 0 6px"></p><div class="grid2"><div class="bode" id="tm-alpha"></div><div class="fig tall" id="tm-nyq"></div></div></div>`,
    explain: `
      <div>
        <h2>Modal decomposition in one picture</h2>
        <p>Every lightly damped structure can be written as a sum of eigenmodes. Each mode is a mass–spring system in its own coordinate. For a free body plus one internal mode, the response from force to sensor is</p>
        <div class="eq"><div data-tex="\\frac{x_s}{F_a}(s)=\\frac{1}{ms^2}+\\frac{\\alpha}{m\\,(s^2+\\tfrac{\\omega_0}{Q}s+\\omega_0^2)}"></div></div>
        <p>α compares how strongly the mode shows up at the sensor with the rigid-body motion. Positive α means the actuator and sensor points move in phase in that mode (collocated). Negative α means they move against each other. The sign and size of α give the four characteristic response types of Section 3.4.2.</p>
        <table class="t"><thead><tr><th>α</th><th>Type</th><th>Sequence</th></tr></thead><tbody>
          <tr><td>α &gt; 0</td><td>I</td><td>zero pair, then pole pair</td></tr>
          <tr><td>−1 &lt; α &lt; 0</td><td>II</td><td>pole pair, then zero pair</td></tr>
          <tr><td>α = −1</td><td>III</td><td>pole pair, then −4 slope</td></tr>
          <tr><td>α &lt; −1</td><td>IV</td><td>pole pair, then non-minimum-phase zeros</td></tr>
        </tbody></table>
      </div>
      <div>
        <h3>Two-body equations</h3>
        <div class="eq">
          <div data-tex="A=m_1s^2+(c_1+c_{12})s+k_1+k_{12},\\quad B=m_2s^2+c_{12}s+k_{12}"></div>
          <div data-tex="\\frac{x_1}{F}=\\frac{B}{AB-(c_{12}s+k_{12})^2},\\qquad \\frac{x_2}{F}=\\frac{c_{12}s+k_{12}}{AB-(c_{12}s+k_{12})^2}"></div>
          <div data-tex="\\text{free–free: }\\;\\omega_{0}=\\sqrt{k_{12}\\frac{m_1+m_2}{m_1m_2}},\\qquad \\omega_{a,x_1}=\\sqrt{\\frac{k_{12}}{m_2}}"></div>
        </div>
        <h3>Design hints</h3>
        <ul>
          <li>Measure where you push (collocate). The anti-resonance always comes before the resonance, so the phase stays above −180°.</li>
          <li>If the point of interest is the far mass (a non-collocated sensor), keep crossover below about f₀/3 to f₀/5, or add damping to the internal mode.</li>
          <li>Stiffen the link or lighten the payload to raise f₀. f₀ scales with √(k/μ), where μ is the reduced mass.</li>
        </ul>
        <p class="ref-tag">Book: 3.2.5 (fourth-order system), 3.3 (modal decomposition), 3.4.2 (FRF Types I–IV).</p>
      </div>`,
    update(v, el) {
      const { m1, m2, k12, z12, k1, z1, alpha, f02, Q2 } = v;
      const mu = (m1 * m2) / (m1 + m2), c12 = 2 * z12 * Math.sqrt(k12 * mu), c1 = k1 > 0 ? 2 * z1 * Math.sqrt(k1 * (m1 + m2)) : 0;
      const A = [m1, c1 + c12, k1 + k12], B = [m2, c12, k12], Cc = [c12, k12];
      const D = P.add(P.mul(A, B), P.mul(Cc, Cc).map((x) => -x));
      const G1 = TK.tf(B, D), G2 = TK.tf(Cc, D);
      // undamped eigen-frequencies: m1 m2 w^4 - (m1 k12 + m2 (k1+k12)) w^2 + k1 k12 = 0
      const a = m1 * m2, b = -(m1 * k12 + m2 * (k1 + k12)), c = k1 * k12;
      const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));
      const w2 = [(-b - disc) / (2 * a), (-b + disc) / (2 * a)].map((x) => Math.max(0, x));
      const fr = w2.map((x) => Math.sqrt(x) / TAU);
      const shapes = w2.map((x) => k12 / (k12 - m2 * x)); // x2/x1
      const fa = Math.sqrt(k12 / m2) / TAU;
      const flo = Math.max(0.1, Math.min(fr[0] || fr[1], fa) / 30 || fr[1] / 30), fhi = fr[1] * 20;
      const f = TK.logspace(fr[0] > 0 ? Math.min(fr[0] / 10, fa / 10) : fr[1] / 100, fhi, 800);
      const r1 = TK.freqResp(G1, f), r2 = TK.freqResp(G2, f);
      const rigid = f.map((fi) => 1 / ((m1 + m2) * (TAU * fi) ** 2));
      const start = k1 > 0 ? 0 : -180;
      [r1, r2].forEach((r) => { const off = Math.round((start - r.ph[0]) / 360) * 360; r.ph = r.ph.map((p) => p + off); });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Internal mode f₀', value: TK.si(fr[1], 'Hz'), sub: `x₂/x₁ = ${TK.num(shapes[1], 3)}`, big: true },
        { label: k1 > 0 ? 'Suspension mode' : 'Rigid-body mode', value: k1 > 0 ? TK.si(fr[0], 'Hz') : '0 Hz', sub: k1 > 0 ? `x₂/x₁ = ${TK.num(shapes[0], 3)}` : 'free-floating' },
        { label: 'Anti-resonance (x₁)', value: TK.si(fa, 'Hz'), sub: '√(k₁₂/m₂)' },
        { label: 'Reduced mass μ', value: TK.si(mu, 'kg') },
        { label: 'Collocated type', value: 'Type I', ok: true, sub: 'force and sensor on m₁' },
        { label: 'Non-collocated', value: k1 > 0 ? 'Type III-like' : 'Type III', warn: true, sub: 'sensor on m₂' },
        { label: 'Safe crossover (non-coll.)', value: '≲ ' + TK.si(fr[1] / 4, 'Hz'), sub: '≈ f₀ / 4' },
      ]);
      TK.bode(el.querySelector('#tm-bode'), {
        title: 'Force to position', abs: true, legend: true,
        series: [{ r: r1, name: 'x₁/F collocated' }, { r: r2, name: 'x₂/F non-collocated', color: 'var(--s2)' },
          { r: { f, mag: rigid, ph: f.map(() => -180) }, name: 'rigid body', color: 'var(--s4)', dash: '5 4', width: 1.3, noTip: true }],
        vlines: [{ x: fr[1], label: 'f₀' }, { x: fa, label: 'fₐ' }], phr: [-380, 10], yr: [Math.min(...r2.mag.filter((x) => x > 0)) / 3, Math.max(...r1.mag, ...r2.mag) * 3],
      });
      el.querySelector('#tm-modes').textContent = `Mode ${k1 > 0 ? 1 : '1 (rigid)'}: ${TK.si(fr[0], 'Hz')}, masses move together (x₂/x₁ = ${TK.num(shapes[0], 3)}). Mode 2: ${TK.si(fr[1], 'Hz')}, masses move against each other (x₂/x₁ = ${TK.num(shapes[1], 3)}). The centre of mass stays still in mode 2 when the body is free.`;
      const n1 = Math.max(1, Math.abs(shapes[0])), n2 = Math.max(1, Math.abs(shapes[1]));
      twoAnim(el.querySelector('#tm-anim'), { m1, m2, G1, G2, fr, fa, k1, sh: [[1 / n1, shapes[0] / n1], [1 / n2, shapes[1] / n2]] });
      // α explorer (normalised to m = 1)
      const w0 = TAU * f02, ty = typeOf(alpha);
      const g = (w) => { const s = [0, w], s2 = C.mul(s, s); const rb = C.div([1, 0], s2); const md = C.div([alpha, 0], C.add(C.add(s2, C.scale(s, w0 / Q2)), [w0 * w0, 0])); return C.add(rb, md); };
      const fa2 = TK.logspace(f02 / 30, f02 * 30, 800);
      const ra = TK.freqResp(g, fa2);
      // keep phase starting at -180
      const off = Math.round((-180 - ra.ph[0]) / 360) * 360; ra.ph = ra.ph.map((p) => p + off);
      el.querySelector('#tm-type-h').textContent = `FRF type explorer: α = ${TK.num(alpha, 3)} gives Type ${ty}`;
      el.querySelector('#tm-type').textContent = typeTxt[ty];
      TK.bode(el.querySelector('#tm-alpha'), {
        abs: true, title: 'x_s/F_a (m = 1 kg)', series: [{ r: ra, name: `Type ${ty}`, color: 'var(--s3)' },
          { r: { f: fa2, mag: fa2.map((x) => 1 / (TAU * x) ** 2), ph: fa2.map(() => -180) }, name: 'rigid body', color: 'var(--s4)', dash: '5 4', width: 1.2, noTip: true }],
        vlines: [{ x: f02, label: 'f₀' }], phr: [-560, 20],
      });
      const H = ra.H.map((h) => C.scale(h, (w0 * w0) / 4));
      TK.plot(el.querySelector('#tm-nyq'), {
        title: 'Nyquist (scaled)', xlabel: 'Re', ylabel: 'Im', xname: 'Re', yr: [-3, 3], xr: [-4, 3],
        series: [{ x: H.map((h) => h[0]), y: H.map((h) => h[1]), name: 'x_s/F_a', color: 'var(--s3)' }],
        points: [{ x: 0, y: 0 }],
      });
    },
  });
}
