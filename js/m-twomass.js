/* Module: two-body system, eigenmodes and FRF types (Ch. 3.2.5, 3.3, 3.4) */
{
  const { TAU, C, P } = TK;
  let anim = null;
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
      <div class="grid2">
        <div class="card"><div class="bode" id="tm-bode"></div></div>
        <div class="card"><h3>Mode shapes</h3><div class="schem" style="border:0;padding:0"><svg id="tm-anim" viewBox="0 0 440 230" role="img" aria-label="Animated mode shapes of the two-body system"></svg></div><div id="tm-modes" class="note"></div></div>
      </div>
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
    init(el) {
      if (anim) cancelAnimationFrame(anim);
    },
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
      // animation of mode shapes
      const svg = el.querySelector('#tm-anim');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const n1 = Math.max(1, Math.abs(shapes[0])), n2 = Math.max(1, Math.abs(shapes[1]));
      const sh = [[1 / n1, shapes[0] / n1], [1 / n2, shapes[1] / n2]];
      const spring = (x0, x1, y) => { const n = 8, L = x1 - x0; let p = `${x0},${y}`; for (let i = 1; i < n; i++) p += ` ${x0 + (L * i) / n},${y + (i % 2 ? -9 : 9)}`; return p + ` ${x1},${y}`; };
      const frame = (t) => {
        let o = '';
        [0, 1].forEach((mi) => {
          const y = 60 + mi * 105, ph = Math.sin(t * (mi ? 5.2 : 2.6));
          const d1 = 24 * sh[mi][0] * ph, d2 = 24 * sh[mi][1] * ph;
          const x1 = 110 + d1, x2 = 280 + d2;
          o += `<text x="8" y="${y - 30}" class="mt">${mi ? 'Mode 2' : k1 > 0 ? 'Mode 1' : 'Mode 1 (rigid body)'} · ${TK.esc(TK.si(fr[mi], 'Hz'))}</text>`;
          if (k1 > 0) { o += `<line x1="20" y1="${y - 24}" x2="20" y2="${y + 24}" class="s-ink"/><polyline class="s-ink" points="${spring(20, x1, y)}"/>`; }
          o += `<polyline class="s-ink" points="${spring(x1 + 70, x2, y)}"/>`;
          o += `<rect x="${x1}" y="${y - 24}" width="70" height="48" rx="6" class="f-body"/><text x="${x1 + 35}" y="${y + 5}" text-anchor="middle">m₁</text>`;
          o += `<rect x="${x2}" y="${y - 20}" width="56" height="40" rx="6" class="f-body" style="fill:var(--acc);fill-opacity:.18"/><text x="${x2 + 28}" y="${y + 5}" text-anchor="middle">m₂</text>`;
          o += `<line x1="${145}" y1="${y + 32}" x2="${145 + d1 * 1.6}" y2="${y + 32}" class="s-acc"/><line x1="${308}" y1="${y + 30}" x2="${308 + d2 * 1.6}" y2="${y + 30}" class="s-acc"/>`;
        });
        svg.innerHTML = TK.tHTML(o, true);
      };
      if (anim) cancelAnimationFrame(anim);
      if (reduce) frame(Math.PI / 2 / 2.6);
      else { const t0 = performance.now(); const loop = (now) => { if (!svg.isConnected || el.hidden) { anim = requestAnimationFrame(loop); return; } frame((now - t0) / 1000); anim = requestAnimationFrame(loop); }; anim = requestAnimationFrame(loop); }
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
