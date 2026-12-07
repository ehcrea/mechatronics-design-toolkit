/* Module: jerk-limited trajectory & feedforward (Ch. 4.2) */
{
  const times = (v, a, j) => {
    let tj, ta;
    if (v * j < a * a) { tj = Math.sqrt(v / j); ta = 0; } else { tj = a / j; ta = v / a - tj; }
    return { tj, ta, dist: v * (2 * tj + ta) };
  };
  TK.trajectory = (s, vmax, amax, jmax) => {
    let v = vmax, t = times(v, amax, jmax);
    if (t.dist > s) {
      let lo = 0, hi = vmax;
      for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (times(mid, amax, jmax).dist > s) hi = mid; else lo = mid; }
      v = lo; t = times(v, amax, jmax);
    }
    const tv = Math.max(0, (s - t.dist) / v);
    const seg = [[jmax, t.tj], [0, t.ta], [-jmax, t.tj], [0, tv], [-jmax, t.tj], [0, t.ta], [jmax, t.tj]];
    return { v, tj: t.tj, ta: t.ta, tv, seg, T: 4 * t.tj + 2 * t.ta + tv };
  };
  TK.sampleTraj = (tr, n = 800, extra = 0) => {
    const out = { t: [], j: [], a: [], v: [], x: [] };
    const T = tr.T + extra, dt = T / n;
    let st = { a: 0, v: 0, x: 0 }, k = 0, tk0 = 0;
    const segs = tr.seg.concat([[0, extra]]);
    for (let i = 0; i <= n; i++) {
      const t = i * dt;
      while (k < segs.length - 1 && t > tk0 + segs[k][1]) {
        const [j, d] = segs[k];
        st = { x: st.x + st.v * d + (st.a * d * d) / 2 + (j * d ** 3) / 6, v: st.v + st.a * d + (j * d * d) / 2, a: st.a + j * d };
        tk0 += d; k++;
      }
      const [j] = segs[k], tau = t - tk0;
      out.t.push(t); out.j.push(j);
      out.a.push(st.a + j * tau); out.v.push(st.v + st.a * tau + (j * tau * tau) / 2);
      out.x.push(st.x + st.v * tau + (st.a * tau * tau) / 2 + (j * tau ** 3) / 6);
    }
    return out;
  };
  TK.register({
    id: 'traj', short: 'Trajectory', title: 'Trajectory and feedforward', area: 'Motion control', chapter: '4.2',
    blurb: 'Third-order (jerk-limited) setpoints: move time, peak and RMS force, motor heat.',
    lede: 'Feedforward does most of the work in a precision stage. Feedback only cleans up what is left. A jerk-limited third-order setpoint keeps resonances quiet. Its acceleration profile, times the mass, is the feedforward force.',
    inputs: [
      { id: 's', label: 'Stroke', unit: 'm', value: 0.3, min: 1e-6, max: 2, log: true, group: 'Move' },
      { id: 'v', label: 'Max velocity', unit: 'm/s', value: 1, min: 1e-4, max: 10, log: true },
      { id: 'a', label: 'Max acceleration', unit: 'm/s²', value: 20, min: 0.01, max: 1000, log: true },
      { id: 'j', label: 'Max jerk', unit: 'm/s³', value: 1000, min: 1, max: 1e6, log: true },
      { id: 'dw', label: 'Dwell after move', unit: 's', value: 0.1, min: 0, max: 5 },
      { id: 'm', label: 'Moving mass', unit: 'kg', value: 10, min: 0.01, max: 1000, log: true, group: 'Load and motor' },
      { id: 'S', label: 'Motor steepness F²/P', unit: 'N²/W', value: 500, min: 1, max: 1e5, log: true, help: 'see Lorentz module' },
    ],
    presets: [
      { name: 'Wafer stage scan-like move', values: { s: 0.03, v: 0.5, a: 50, j: 5000, m: 20, dw: 0.02, S: 2000 } },
      { name: 'Long pick-and-place stroke', values: { s: 0.5, v: 2, a: 30, j: 600, m: 5, dw: 0.2, S: 400 } },
      { name: 'Short step, jerk-dominated', values: { s: 1e-3, v: 0.5, a: 20, j: 1000, m: 2, dw: 0.01 } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="fig short" id="tr-x"></div></div><div class="card"><div class="fig short" id="tr-v"></div></div></div>
      <div class="grid2"><div class="card"><div class="fig short" id="tr-a"></div></div><div class="card"><div class="fig short" id="tr-j"></div></div></div>`,
    explain: `<div><h2>Why limit jerk</h2><p>A step in acceleration means a step in force. That step excites every mode of the machine and frame. Limiting jerk turns the force into ramps, so less energy reaches the frequencies of the resonances. The move gets slightly longer and the settling gets much shorter.</p>
      <div class="eq"><div data-tex="F_{ff}(t)=m\\,a(t)\\;(+\\;c\\,v(t)+k\\,x(t)),\\qquad P_{avg}=\\frac{F_{rms}^2}{S},\\;\\; S=\\frac{(B\\ell)^2}{R}"></div>
      <div data-tex="t_j=\\frac{a}{j},\\quad t_a=\\frac{v}{a}-t_j,\\quad t_v=\\frac{s-v(2t_j+t_a)}{v}"></div></div>
      <p>When the stroke is short, the profile never reaches the velocity limit (or even the acceleration limit). The tool then lowers the peak velocity by bisection until the distance fits.</p></div>
      <div><h3>Design hints</h3><ul><li>Feedforward cuts the servo error by the accuracy of the mass estimate: a 1 % mass error leaves 1 % of the force to feedback.</li><li>Choose the jerk so the jerk time t<sub>j</sub> is longer than about 1/f₀ of the dominant mode. That puts little energy at f₀.</li><li>Heat goes with F²<sub>rms</sub>. Shorter dwell times or higher accelerations raise motor heating quickly.</li><li>Input shaping and adaptive (learning) feedforward refine this further (Section 4.2.2–4.2.3).</li></ul>
      <p class="ref-tag">Book: 4.1.2 (feedforward overview), 4.2.1 (model-based FF), 4.2.4 (trajectory profile generation), 5.2.6 (steepness).</p></div>`,
    update(v, el) {
      const tr = TK.trajectory(v.s, v.v, v.a, v.j);
      const p = TK.sampleTraj(tr, 1200, v.dw);
      const ap = Math.max(...p.a.map(Math.abs)), Fp = v.m * ap;
      let int = 0; for (let i = 1; i < p.t.length; i++) int += ((p.a[i] ** 2 + p.a[i - 1] ** 2) / 2) * (p.t[i] - p.t[i - 1]);
      const Frms = v.m * Math.sqrt(int / (tr.T + v.dw));
      const P = (Frms * Frms) / v.S, Ppk = (Fp * Fp) / v.S;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Move time', value: TK.si(tr.T, 's'), sub: `cycle incl. dwell ${TK.si(tr.T + v.dw, 's')}`, big: true },
        { label: 'Peak velocity', value: TK.si(tr.v, 'm/s'), warn: tr.v < v.v * 0.999, sub: tr.v < v.v * 0.999 ? 'limit not reached' : 'limit reached' },
        { label: 'Peak acceleration', value: TK.si(ap, 'm/s²'), sub: TK.num(ap / 9.81, 3) + ' g' },
        { label: 'Peak force m·a', value: TK.si(Fp, 'N') },
        { label: 'RMS force (cycle)', value: TK.si(Frms, 'N') },
        { label: 'Average motor heat', value: TK.si(P, 'W'), sub: `peak ${TK.si(Ppk, 'W')}` },
        { label: 'Jerk time t_j', value: TK.si(tr.tj, 's'), sub: `1/t_j = ${TK.si(1 / tr.tj, 'Hz')}` },
        { label: 't_a · t_v', value: `${TK.si(tr.ta, 's')} · ${TK.si(tr.tv, 's')}` },
      ]);
      const mk = (id, y, title, unit, col) => TK.plot(el.querySelector(id), { title, xlabel: 'Time [s]', xname: 't', xfmt: (x) => TK.si(x, 's'), yfmt: (q) => TK.si(q, unit), series: [{ x: p.t, y, color: col }], vlines: [{ x: tr.T, label: 'end' }] });
      mk('#tr-x', p.x, 'Position', 'm', 'var(--s1)');
      mk('#tr-v', p.v, 'Velocity', 'm/s', 'var(--s3)');
      mk('#tr-a', p.a.map((x) => x * v.m), 'Feedforward force m·a', 'N', 'var(--s2)');
      mk('#tr-j', p.j, 'Jerk', 'm/s³', 'var(--s4)');
    },
  });
}
