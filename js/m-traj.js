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
  /* animation: the carriage runs the move, the feedforward force m·a as an arrow, cursors on x, v, a and j.
     The move plus dwell plays in 8 s whatever its real length. */
  const PH = ['Jerk phase: the force ramps up', 'Constant acceleration', 'Jerk phase: the force ramps down', 'Constant velocity',
    'Braking: the force ramps up', 'Constant deceleration', 'Braking: the force ramps down', 'Dwell: standing still'];
  const DUR = 8;
  const trajAnim = (host, tr, p, m, dw) => {
    const Tc = tr.T + dw, n = p.t.length - 1;
    const tOf = (t) => (t / DUR) * Tc;
    const at = (arr, tt) => { const x = Math.min(n, (tt / Tc) * n), i = Math.floor(x); return arr[i] + (arr[Math.min(n, i + 1)] - arr[i]) * (x - i); };
    const phase = (tt) => { let t0 = 0; for (let i = 0; i < 7; i++) { if (tr.seg[i][1] > 0 && tt < t0 + tr.seg[i][1]) return i; t0 += tr.seg[i][1]; } return 7; };
    const s = p.x[n], RX0 = 40, RX1 = 560, rx = (x) => RX0 + (x / s) * (RX1 - RX0);
    const rows = [['x', p.x, 'var(--s1)'], ['v', p.v, 'var(--s3)'], ['F', p.a, 'var(--s2)'], ['j', p.j, 'var(--s4)']];
    const span = rows.map(([, a]) => { const lo = Math.min(0, ...a), hi = Math.max(0, ...a); return [lo, hi > lo ? hi : lo + 1]; });
    const SX0 = 60, SX1 = 640, sx = (tt) => SX0 + (tt / Tc) * (SX1 - SX0), RH = 30;
    const sy = (k, y) => 122 + k * (RH + 4) + RH - ((y - span[k][0]) / (span[k][1] - span[k][0])) * RH;
    const step = Math.max(1, Math.floor(n / 300));
    const lines = rows.map(([, a, col], k) => { let d = ''; for (let i = 0; i <= n; i += step) d += `${i ? 'L' : 'M'}${sx(p.t[i]).toFixed(1)} ${sy(k, a[i]).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="1.6"/>`; }).join('');
    const Fmax = m * Math.max(...p.a.map(Math.abs)) || 1, names = PH.map((x) => TK.t(x));
    TK.anim(host, {
      id: 'traj',
      dur: DUR, hold: 1,
      label: (t) => { const tt = tOf(t); return TK.td(`t = ${TK.si(tt, 's')} · v = ${TK.si(at(p.v, tt), 'm/s')} · F = ${TK.si(m * at(p.a, tt), 'N')}`) + ' · ' + names[phase(tt)]; },
      draw(t, stage) {
        const tt = tOf(t), x = rx(at(p.x, tt)), F = m * at(p.a, tt), L = (70 * F) / Fmax;
        let o = `<line x1="${RX0 - 20}" x2="${RX1 + 50}" y1="84" y2="84" class="s-ink"/>${Array.from({ length: 21 }, (_, i) => `<line x1="${26 + i * 29}" y1="84" x2="${18 + i * 29}" y2="94" class="hatch"/>`).join('')}
          <line x1="${RX0}" x2="${RX0}" y1="30" y2="84" stroke="var(--line2)" stroke-dasharray="3 3"/><line x1="${RX1}" x2="${RX1}" y1="30" y2="84" stroke="var(--line2)" stroke-dasharray="3 3"/>
          <text x="${RX0}" y="24" text-anchor="middle" class="mt">0</text><text x="${RX1}" y="24" text-anchor="middle" class="mt">${TK.esc(TK.si(s, 'm'))}</text>
          <rect x="${(x - 30).toFixed(1)}" y="46" width="60" height="38" rx="6" class="f-body"/><text x="${x.toFixed(1)}" y="70" text-anchor="middle">m</text>`;
        if (Math.abs(L) > 1) { const x0 = x + (L > 0 ? 32 : -32), e = x0 + L; o += `<line x1="${x0.toFixed(1)}" x2="${e.toFixed(1)}" y1="58" y2="58" stroke="var(--s2)" stroke-width="3"/><path d="M${e.toFixed(1)} 58 l${L > 0 ? -9 : 9} -5 v10z" fill="var(--s2)"/>`; }
        o += `<text x="640" y="40" text-anchor="end" style="fill:var(--s2)" data-fit="230">${TK.t('feedforward force m·a')}</text>`;
        o += rows.map(([nm], k) => `<line x1="${SX0}" x2="${SX1}" y1="${sy(k, 0)}" y2="${sy(k, 0)}" stroke="var(--grid)"/><text x="${SX0 - 8}" y="${122 + k * (RH + 4) + RH / 2 + 4}" text-anchor="end" class="mt">${nm}</text>`).join('') + lines;
        o += `<line x1="${sx(tt).toFixed(1)}" x2="${sx(tt).toFixed(1)}" y1="118" y2="${122 + 4 * (RH + 4)}" stroke="var(--ink)" stroke-width="1.2"/>`
          + rows.map(([, a, col], k) => `<circle cx="${sx(tt).toFixed(1)}" cy="${sy(k, at(a, tt)).toFixed(1)}" r="4" fill="${col}"/>`).join('');
        stage.innerHTML = `<svg viewBox="0 0 660 260" role="img" aria-label="${TK.esc(TK.t('Animation of the carriage following the setpoint'))}">${o}</svg>`;
      },
    });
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
    layout: `<div class="card"><h3>The move in slow motion</h3><div id="tr-anim"></div>
      <p class="an-cap">The whole move plus the dwell plays in 8 seconds. The force arrow is m·a, the feedforward force. Watch it ramp instead of jump: the jerk (bottom row) is the slope of the force, and limiting it is what keeps resonances quiet.</p></div>
      <div class="grid2"><div class="card"><div class="fig short" id="tr-x"></div></div><div class="card"><div class="fig short" id="tr-v"></div></div></div>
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
      trajAnim(el.querySelector('#tr-anim'), tr, p, v.m, v.dw);
    },
  });
}
