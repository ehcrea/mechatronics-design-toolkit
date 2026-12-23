/* Module: PID loop-shaping designer (Ch. 4.3–4.5) — incl. measured FRF plant and Tustin discretisation */
{
  const { TAU, C, P } = TK;
  const frfState = () => TK.store.get('pid-frf') || { text: '', dB: '1' };
  /* modal plant builder (3.3, eq. 3.97): rigid body + Σ 1/(M_eff,i (s² + 2ζ_i ω_i s + ω_i²)) */
  const EX_MODES = `# f [Hz], ζ, effective modal mass M_eff [kg]  (negative M_eff = mode in anti-phase at the sensor)
600, 0.02, 8
1500, 0.01, -25
2800, 0.02, 5`;
  const modeState = () => TK.store.get('pid-modes') || { text: EX_MODES };
  /* animation: a unit reference step at t = 0, then at t_s a step force d = k_p/2 on the plant input; position, controller
     force and disturbance from one closed-loop simulation (its first half is the step response plot). Each half plays in 8 s. */
  const HALF = 8;
  const loopAnim = (host, sim, tS, dF) => {
    const n = sim.t.length, tLast = sim.t[n - 1];
    const at = (arr, tt) => { if (tt >= tLast) return arr[n - 1]; const x = (tt / tLast) * (n - 1), i = Math.floor(x); return arr[i] + (arr[Math.min(n - 1, i + 1)] - arr[i]) * (x - i); };
    // each half in slow motion just after its event: real time grows exponentially with the animation time
    const WA = 4, tOf = (t) => { const h = t >= HALF ? 1 : 0, q = Math.min(1, (t - h * HALF) / HALF); return tS * (h + Math.expm1(WA * q) / Math.expm1(WA)); };
    const half = (k) => sim.u.filter((_, i) => (sim.t[i] >= tS) === (k === 1)).map(Math.abs);
    const u1 = Math.max(1e-30, ...half(0)), u2 = Math.max(dF, ...half(1));
    const yv = sim.y.filter(isFinite), ylo = Math.max(-1, Math.min(-0.1, ...yv)), yhi = Math.min(3, Math.max(1.3, ...yv));
    const px = (y) => 100 + Math.max(-0.3, Math.min(1.6, y)) * 260;
    const GX0 = 40, GX1 = 620, GY0 = 128, GY1 = 232;
    const gx = (tt) => GX0 + (tt / (2 * tS)) * (GX1 - GX0), gy = (y) => GY1 - ((Math.max(ylo, Math.min(yhi, y)) - ylo) / (yhi - ylo)) * (GY1 - GY0);
    const arrow = (x, y, len, col) => { if (Math.abs(len) < 1) return ''; x += len > 0 ? 34 : -34; const e = x + len; return `<line x1="${x.toFixed(1)}" x2="${e.toFixed(1)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2.5"/><path d="M${e.toFixed(1)} ${y} l${len > 0 ? -9 : 9} -5 v10z" fill="${col}"/>`; };
    TK.anim(host, {
      id: 'pid',
      dur: 2 * HALF, hold: 1.5,
      label: (t) => { const tt = tOf(t); return TK.td(`t = ${TK.si(tt, 's')} · position ${TK.num(at(sim.y, tt), 3)} × the step`) + ' · ' + TK.t(tt < tS ? 'reference step' : 'a constant force pushes the mass'); },
      draw(t, stage) {
        const tt = tOf(t), y = at(sim.y, tt), u = at(sim.u, tt), x = px(y), dist = tt >= tS;
        const sc = (dist ? 70 / u2 : 70 / u1);
        let o = `<line x1="30" x2="630" y1="84" y2="84" class="s-ink"/>${Array.from({ length: 20 }, (_, i) => `<line x1="${36 + i * 30}" y1="84" x2="${28 + i * 30}" y2="94" class="hatch"/>`).join('')}
          <line x1="${px(0)}" x2="${px(0)}" y1="26" y2="84" stroke="var(--line2)" stroke-dasharray="3 3"/><text x="${px(0)}" y="20" text-anchor="middle" class="mt">0</text>
          <line x1="${px(1)}" x2="${px(1)}" y1="26" y2="84" stroke="var(--s3)" stroke-dasharray="5 4"/><text x="${px(1)}" y="20" text-anchor="middle" class="mt">${TK.t('setpoint')}</text>
          <rect x="${(x - 32).toFixed(1)}" y="44" width="64" height="40" rx="6" class="f-body"/><text x="${x.toFixed(1)}" y="69" text-anchor="middle">m</text>
          ${arrow(x, 56, sc * u, 'var(--s3)')}${dist ? arrow(x, 74, sc * dF, 'var(--warn)') : ''}
          <text x="630" y="20" text-anchor="end" style="fill:var(--s3)" data-fit="220">${TK.t('controller force')}</text>${dist ? `<text x="630" y="38" data-fit="220" text-anchor="end" style="fill:var(--warn)">${TK.t('disturbance force')}</text>` : ''}`;
        // position over time, drawn up to now
        const pts = []; for (let i = 0; i < n && sim.t[i] <= tt; i += Math.max(1, Math.floor(n / 600))) pts.push(`${pts.length ? 'L' : 'M'}${gx(sim.t[i]).toFixed(1)} ${gy(sim.y[i]).toFixed(1)}`);
        o += `<rect x="${GX0}" y="${GY0}" width="${GX1 - GX0}" height="${GY1 - GY0}" fill="none" stroke="var(--line)"/>
          <line x1="${GX0}" x2="${GX1}" y1="${gy(1)}" y2="${gy(1)}" stroke="var(--s3)" stroke-dasharray="5 4" stroke-opacity=".7"/><line x1="${GX0}" x2="${GX1}" y1="${gy(0)}" y2="${gy(0)}" stroke="var(--line2)"/>
          <line x1="${gx(tS)}" x2="${gx(tS)}" y1="${GY0}" y2="${GY1}" stroke="var(--warn)" stroke-dasharray="4 4"/><text x="${gx(tS) + 4}" y="${GY1 - 6}" class="mt">${TK.t('push')}</text>
          <text x="${GX0 - 6}" y="${gy(1) + 4}" text-anchor="end" class="mt">1</text><text x="${GX0 - 6}" y="${gy(0) + 4}" text-anchor="end" class="mt">0</text>
          <text x="${GX0}" y="${GY0 - 8}" data-fit="400">${TK.t('Position ÷ step size')}</text><text x="${GX1}" y="${GY1 + 16}" text-anchor="end" class="mt">${TK.esc(TK.si(2 * tS, 's'))}</text>
          <path d="${pts.join('')}" fill="none" stroke="var(--s1)" stroke-width="2"/><circle cx="${gx(tt).toFixed(1)}" cy="${gy(y).toFixed(1)}" r="4.5" fill="var(--s1)"/>`;
        stage.innerHTML = `<svg viewBox="0 0 660 250" role="img" aria-label="${TK.esc(TK.t('Animation of the controlled mass after a step and a force disturbance'))}">${o}</svg>`;
      },
    });
    return sim;
  };
  TK.parseModes = (text) => String(text || '').split(/\r?\n/).map((l) => l.replace(/#.*/, '').trim()).filter(Boolean)
    .map((l) => l.split(/[\s,;\t]+/).map(Number)).filter((r) => r.length >= 3 && r[0] > 0 && r[1] > 0 && r[2] !== 0 && r.every(isFinite)).slice(0, 8);
  /* sum of rational terms n_i/d_i as one transfer function */
  const sumTF = (terms) => {
    let num = [0], den = [1];
    for (const [n, d] of terms) { num = P.add(P.mul(num, d), P.mul(n, den)); den = P.mul(den, d); }
    return TK.tf(num, den);
  };
  /* design → { Gfun(w), Gtf (null for measured), Cs, kp, wc, wd, wt, wi, rows } */
  TK.pidDesign = (v) => {
    const { plant, m, k, z, m2, k12, z12, td, fc, alpha, tame, integ, notch, fn, zz, zp } = v;
    let Gtf = null, Gfun, rows = null;
    if (plant === 'measured') {
      const st = frfState();
      rows = v._frf || TK.parseFRF(st.text, st.dB === '1');
      const g = TK.frfInterp(rows);
      Gfun = (w) => C.mul(g(w), C.expj(-w * td));
    } else {
      const c = k > 0 ? 2 * z * Math.sqrt(k * (plant === 'mass' || plant === 'modes' ? m : m + m2)) : 0;
      if (plant === 'mass') Gtf = TK.tf([1], [m, c, k]);
      else if (plant === 'modes') {
        rows = v._modes || TK.parseModes(modeState().text);
        Gtf = sumTF([[[1], [m, c, k]], ...rows.map(([fm, zm, Me]) => { const w = TAU * fm; return [[1], [Me, 2 * zm * w * Me, w * w * Me]]; })]);
      }
      else {
        const mu = (m * m2) / (m + m2), c12 = 2 * z12 * Math.sqrt(k12 * mu);
        const A = [m, c + c12, k + k12], B = [m2, c12, k12], Cc = [c12, k12];
        const D = P.add(P.mul(A, B), P.mul(Cc, Cc).map((x) => -x));
        Gtf = TK.tf(plant === 'coll' ? B : Cc, D);
      }
      Gtf.delay = td;
      Gfun = (w) => TK.evalTF(Gtf, w);
    }
    const wc = TAU * fc, wd = wc / alpha, wt = wc * alpha, wi = wd / alpha;
    let num = [1 / wd, 1], den = [1];
    if (integ === 'on') { num = P.mul(num, [1, wi]); den = P.mul(den, [1, 0]); }
    den = P.mul(den, tame === '2' ? [1 / (wt * wt), (2 * 0.7) / wt, 1] : [1 / wt, 1]);
    if (notch === 'on') { const wn = TAU * fn; num = P.mul(num, [1, 2 * zz * wn, wn * wn]); den = P.mul(den, [1, 2 * zp * wn, wn * wn]); }
    const C0 = TK.tf(num, den);
    const kp = 1 / C.abs(C.mul(TK.evalTF(C0, wc), Gfun(wc)));
    const Cs = TK.tf(num.map((x) => x * kp), den);
    return { Gtf, Gfun, Cs, kp, wc, wd, wt, wi, rows };
  };
  /* current PID settings (stored or default) → loop functions; used by the error budget */
  TK.pidValues = () => {
    const def = Object.fromEntries(TK.byId.pid.inputs.map((d) => [d.id, d.value]));
    return { ...def, ...(TK.store.get('pid') || {}) };
  };
  TK.pidLoop = () => {
    const v = TK.pidValues(), d = TK.pidDesign(v);
    return { v, d, at(f) { const w = TAU * f, g = d.Gfun(w), L = C.mul(TK.evalTF(d.Cs, w), g), S = C.div([1, 0], C.add([1, 0], L)); return { L, S, T: C.mul(L, S), GS: C.mul(g, S) }; } };
  };
  const exampleFRF = () => {
    // synthetic measurement: 2 kg stage (1.6 + 0.4 kg), collocated mode at 450 Hz, 60 µs delay, small ripple
    const m1 = 1.6, m2 = 0.4, mu = (m1 * m2) / (m1 + m2), k12 = (TAU * 450) ** 2 * mu, c12 = 2 * 0.015 * Math.sqrt(k12 * mu);
    const G = TK.tf([m2, c12, k12], P.mul([1, 0, 0], [m1 * m2, (m1 + m2) * c12, (m1 + m2) * k12]));
    const lines = ['# f [Hz], magnitude [dB], phase [deg]  (example data)'];
    TK.logspace(2, 4000, 260).forEach((f) => {
      const h = C.mul(TK.evalTF(G, TAU * f), C.expj(-TAU * f * 60e-6));
      const n = 1 + 0.03 * Math.sin(f * 1.7) * (f > 1500 ? 2 : 1);
      lines.push(`${f.toPrecision(5)}, ${(20 * Math.log10(C.abs(h) * n)).toFixed(3)}, ${((C.arg(h) * 180) / Math.PI).toFixed(2)}`);
    });
    return lines.join('\n');
  };
  TK.pidExampleFRF = exampleFRF;
  const cCode = (dz, v) => {
    const N = dz.a.length - 1, f = (x) => x.toPrecision(17);
    return `/* PID controller, Tustin${v.prew === 'fc' ? ` (prewarped at ${v.fc} Hz)` : ''}, fs = ${v.fsd} Hz
 * order ${N}, transposed direct form II. Input: position error [m], output: force [N]. */
#define PID_N ${N}
static const double pid_b[PID_N + 1] = { ${dz.b.map(f).join(', ')} };
static const double pid_a[PID_N + 1] = { ${dz.a.map(f).join(', ')} }; /* a[0] = 1 */
static double pid_w[PID_N];

double pid_step(double e)
{
    double u = pid_b[0] * e + pid_w[0];
    for (int i = 0; i < PID_N - 1; i++)
        pid_w[i] = pid_b[i + 1] * e - pid_a[i + 1] * u + pid_w[i + 1];
    pid_w[PID_N - 1] = pid_b[PID_N] * e - pid_a[PID_N] * u;
    return u;
}`;
  };
  const head = (v, what) => `/* PID controller, Tustin${v.prew === 'fc' ? ` (prewarped at ${v.fc} Hz)` : ''}, fs = ${v.fsd} Hz
 * ${what}
 * Input: position error, output: force (same units as the designer). */`;
  const cSOS = (sos, v) => {
    const f = (x) => x.toPrecision(17), n = sos.sections.length;
    return `${head(v, `${n} second-order section${n > 1 ? 's' : ''}, transposed direct form II, double precision.`)}
#define PID_NSEC ${n}
static const double pid_sos[PID_NSEC][5] = { /* b0, b1, b2, a1, a2 (a0 = 1) */
${sos.sections.map((s) => `    { ${[...s.b, s.a[1], s.a[2]].map(f).join(', ')} },`).join('\n')}
};
static const double pid_gain = ${f(sos.g)};
static double pid_w[PID_NSEC][2];

double pid_step(double e)
{
    double x = e;
    for (int k = 0; k < PID_NSEC; k++) {
        const double *c = pid_sos[k];
        double y = c[0] * x + pid_w[k][0];
        pid_w[k][0] = c[1] * x - c[3] * y + pid_w[k][1];
        pid_w[k][1] = c[2] * x - c[4] * y;
        x = y;
    }
    return pid_gain * x;
}`;
  };
  /* fixed point: int32 signals carrying GUARD extra fractional bits (input counts × 2^GUARD), so that
     rounding between sections stays far below one input count even through the integrator; int64
     products. GUARD is sized for a 16-bit input range plus the headroom the sections need. */
  TK.pidGuard = (headroomDb) => Math.max(0, 30 - 16 - Math.max(0, Math.ceil(headroomDb / 6.0206)));
  const cFixed = (q, v, guard) => {
    const n = q.sections.length, B = q.bits, T = B === 16 ? 'int16_t' : 'int32_t', S = q.Fg + guard;
    return `${head(v, `${n} second-order section${n > 1 ? 's' : ''}, transposed direct form II, fixed point: ${B}-bit coefficients, 32-bit signals.`)}
/* e: controller input in integer counts (up to PID_IN_BITS bits). Inside, signals carry PID_GUARD
 * extra fractional bits so rounding stays far below one count; products and states use int64_t.
 * Coefficients of section k are scaled by 2^shift[k]. The overall gain still carries the
 * designer's units (e.g. N/m): fold your ADC and DAC scaling into pid_g. Outputs saturate. */
#include <stdint.h>
#define PID_NSEC ${n}
#define PID_IN_BITS 16
#define PID_GUARD ${guard}
static const ${T} pid_c[PID_NSEC][5] = { /* b0, b1, b2, a1, a2 */
${q.sections.map((s) => `    { ${s.q.join(', ')} },`).join('\n')}
};
static const int pid_shift[PID_NSEC] = { ${q.sections.map((s) => s.F).join(', ')} };
static const ${T} pid_g = ${q.gq};   /* overall gain ${q.g.toPrecision(8)} = pid_g × 2^${-q.Fg} */
static int64_t pid_w[PID_NSEC][2];

static int32_t sat32(int64_t v) { return v > INT32_MAX ? INT32_MAX : v < INT32_MIN ? INT32_MIN : (int32_t)v; }

int32_t pid_step(int32_t e)
{
    int64_t x = (int64_t)e * ((int64_t)1 << PID_GUARD);
    for (int k = 0; k < PID_NSEC; k++) {
        const ${T} *c = pid_c[k];
        const int sh = pid_shift[k];
        int64_t y = sat32((c[0] * x + pid_w[k][0] + ((int64_t)1 << (sh - 1))) >> sh);
        pid_w[k][0] = c[1] * x - c[3] * y + pid_w[k][1];
        pid_w[k][1] = c[2] * x - c[4] * y;
        x = y;
    }
    ${S > 0 ? `return sat32((pid_g * x + ((int64_t)1 << ${S - 1})) >> ${S});` : `return sat32((pid_g * x) * ((int64_t)1 << ${-S}));`}
}`;
  };
  TK.register({
    id: 'pid', short: 'PID designer', title: 'PID loop-shaping designer', area: 'Motion control', chapter: '4.3–4.5',
    blurb: 'Tune a tamed PID with the α-rule on a model or a measured FRF. See margins, S, T, Nyquist, step response and digital C code.',
    lede: 'Pick the crossover frequency you want. The tool places the D-action, taming and integrator with the book\'s α-rule and scales the gain for unity at crossover. Then it shows what the loop really achieves, including delay and resonances, and turns the result into a digital filter.',
    inputs: [
      { id: 'plant', label: 'Plant model', type: 'select', group: 'Plant', value: 'mass', options: [['mass', 'Mass (+ optional spring)'], ['coll', 'Two-body, collocated sensor'], ['noncoll', 'Two-body, non-collocated sensor'], ['modes', 'Rigid body + modes (modal sum)'], ['measured', 'Measured FRF (paste data)']] },
      { id: 'm', label: 'Moving mass m', unit: 'kg', value: 0.25, min: 1e-3, max: 1e3, log: true },
      { id: 'k', label: 'Suspension stiffness k', unit: 'N/m', value: 107, min: 0, max: 1e7 },
      { id: 'z', label: 'Suspension damping ζ', unit: '', value: 0.01, min: 1e-3, max: 1, log: true },
      { id: 'm2', label: 'Second mass m₂', unit: 'kg', value: 0.05, min: 1e-3, max: 1e3, log: true },
      { id: 'k12', label: 'Coupling stiffness k₁₂', unit: 'N/m', value: 3e5, min: 10, max: 1e10, log: true },
      { id: 'z12', label: 'Coupling damping ζ₁₂', unit: '', value: 0.02, min: 1e-3, max: 0.7, log: true },
      { id: 'td', label: 'Loop delay', unit: 's', value: 0, min: 0, max: 2e-3, help: 'sampling + compute + ADC' },
      { id: 'fc', label: 'Target crossover f_c', unit: 'Hz', value: 100, min: 0.5, max: 2e4, log: true, group: 'Controller' },
      { id: 'alpha', label: 'Frequency ratio α', unit: '', value: 3.16, min: 1.5, max: 6 },
      { id: 'tame', label: 'Taming low-pass', type: 'select', value: '1', options: [['1', '1st order at f_t'], ['2', '2nd order at f_t (ζ = 0.7)']] },
      { id: 'integ', label: 'Integrator', type: 'select', value: 'on', options: [['on', 'On, f_i = f_d/α'], ['off', 'Off (PD)']] },
      { id: 'notch', label: 'Notch filter', type: 'select', value: 'off', options: [['off', 'Off'], ['on', 'On']], group: 'Notch' },
      { id: 'fn', label: 'Notch frequency', unit: 'Hz', value: 600, min: 1, max: 5e4, log: true },
      { id: 'zz', label: 'Notch zero damping', unit: '', value: 0.02, min: 1e-3, max: 1, log: true },
      { id: 'zp', label: 'Notch pole damping', unit: '', value: 0.5, min: 1e-2, max: 1, log: true },
      { id: 'fsd', label: 'Controller sample rate', unit: 'Hz', value: 10000, min: 500, max: 1e6, log: true, group: 'Digital implementation' },
      { id: 'prew', label: 'Tustin prewarping', type: 'select', value: 'fc', options: [['fc', 'Prewarp at f_c'], ['none', 'None (plain bilinear)']] },
      { id: 'impl', label: 'Filter structure for export', type: 'select', value: 'sos', options: [['sos', 'Second-order sections, double'], ['q32', 'Second-order sections, fixed point 32-bit'], ['q16', 'Second-order sections, fixed point 16-bit'], ['df', 'Direct form, one filter (double)']] },
    ],
    presets: [
      { name: 'Book 4.4.2: spring-supported mass, 100 Hz', values: { plant: 'mass', m: 0.25, k: 107, z: 0.01, fc: 100, alpha: 3.16, td: 0, tame: '1', integ: 'on', notch: 'off' } },
      { name: 'Free 5 kg stage, 200 Hz, 100 µs delay', values: { plant: 'mass', m: 5, k: 0, fc: 200, alpha: 3, td: 1e-4, tame: '1', integ: 'on', notch: 'off' } },
      { name: 'Non-collocated resonance near crossover', values: { plant: 'noncoll', m: 1, k: 0, m2: 0.2, k12: 2e6, z12: 0.01, fc: 150, alpha: 3, td: 0, notch: 'off' } },
      { name: 'Collocated with notch on resonance', values: { plant: 'coll', m: 1, k: 0, m2: 0.3, k12: 1e7, z12: 0.005, fc: 120, alpha: 3, notch: 'on', fn: 1000, zz: 0.01, zp: 0.5 } },
      { name: 'Multi-mode stage: 2 kg + 3 modes (modal sum), 120 Hz', values: { plant: 'modes', m: 2, k: 0, fc: 120, alpha: 3, td: 5e-5, tame: '1', integ: 'on', notch: 'off', fsd: 10000, impl: 'sos' } },
      { name: 'Measured FRF example (2 kg stage)', values: { plant: 'measured', td: 0, fc: 150, alpha: 3, notch: 'off', integ: 'on', fsd: 10000 } },
    ],
    layout: `
      <div class="card" id="pid-modecard"><h3>Modal plant builder</h3>
        <p class="note" style="margin:0 0 8px">The plant is the rigid body (moving mass m, suspension k, ζ above) plus one row per eigenmode: <code>f [Hz], ζ, M_eff [kg]</code>. M<sub>eff</sub> is the effective modal mass seen at the actuator and sensor (Section 3.3, eq. 3.97). A small M<sub>eff</sub> means a strong mode. A negative M<sub>eff</sub> puts the mode in anti-phase with the rigid body, as with a non-collocated sensor. Up to 8 modes.</p>
        <textarea id="pid-modetext" rows="5" spellcheck="false" aria-label="Mode table" style="width:100%;font:13px var(--mono);border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:8px"></textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px"><button class="btn" id="pid-modeex">Load example modes</button><span class="note" id="pid-modeinfo"></span></div>
      </div>
      <div class="card" id="pid-frfcard"><h3>Measured frequency response</h3>
        <p class="note" style="margin:0 0 8px">Paste one row per frequency: <code>f [Hz], magnitude, phase [deg]</code>, separated by commas, tabs or spaces. Use the plant from actuator input to sensor output, in m/N (or your own consistent units). Lines starting with # are ignored. The data stays in this browser.</p>
        <textarea id="pid-frftext" rows="7" spellcheck="false" aria-label="Measured FRF data" style="width:100%;font:13px var(--mono);border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:8px"></textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px">
          <select id="pid-frfdb" aria-label="Magnitude unit" style="width:auto"><option value="1">Magnitude in dB</option><option value="0">Magnitude linear</option></select>
          <button class="btn" id="pid-frfex">${TK.t('Load example data')}</button>
          <span class="note" id="pid-frfinfo"></span>
        </div>
      </div>
      <div class="card"><div class="bode" id="pid-L"></div></div>
      <div class="grid2">
        <div class="card"><div class="fig" id="pid-S"></div></div>
        <div class="card"><div class="fig" id="pid-nyq"></div></div>
      </div>
      <div class="card" id="pid-animcard"><h3>The loop at work: a step, then a push</h3><div id="pid-anim"></div>
        <p class="an-cap">The controlled mass first follows a step of the setpoint. Halfway, a constant force pushes it, half the size of k<sub>p</sub> times the step. Time runs slowest just after each event. The controller force (green) grows until it balances the push (red). With the integrator on, the position returns to the setpoint; without it, an offset stays.</p></div>
      <div class="grid2">
        <div class="card"><div class="fig" id="pid-step"></div></div>
        <div class="card"><div class="fig" id="pid-ps"></div></div>
      </div>
      <div class="card"><h3>Controller coefficients</h3><div id="pid-coef" class="scroll"></div></div>
      <div class="card"><h3>Digital implementation (Tustin)</h3><p class="note" id="pid-dnote" style="margin:0 0 8px"></p>
        <div class="grid2"><div class="bode" id="pid-dz"></div><div><div id="pid-dtab" class="scroll"></div><div id="pid-sostab" class="scroll" style="margin-top:10px"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><b style="font-size:14px">C code</b><button class="btn" id="pid-copy">Copy</button></div>
        <pre id="pid-code" style="font:12px/1.5 var(--mono);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px;max-height:300px;overflow:auto"></pre></div></div></div>`,
    explain: `
      <div>
        <h2>The α-rule for a tamed PID</h2>
        <p>Above its suspension frequency a positioning stage looks like a pure mass with −180° phase. A PID controller adds phase lead around crossover with a differentiator that is "tamed" by a low-pass, plus an integrator that only acts at low frequencies. The book places these corner frequencies a factor α ≈ 3 apart:</p>
        <div class="eq">
          <div data-tex="C(s)=k_p\\Big(1+\\frac{\\omega_i}{s}\\Big)\\frac{1+s/\\omega_d}{1+s/\\omega_t}"></div>
          <div data-tex="\\omega_d=\\frac{\\omega_c}{\\alpha},\\quad \\omega_t=\\alpha\\,\\omega_c,\\quad \\omega_i=\\frac{\\omega_d}{\\alpha}"></div>
          <div data-tex="k_p:\\;\\big|C(j\\omega_c)\\,G(j\\omega_c)\\big|=1\\;\\Rightarrow\\;k_p\\approx\\frac{m\\,\\omega_c^2}{\\alpha}"></div>
          <div data-tex="S=\\frac{1}{1+L},\\qquad T=\\frac{L}{1+L},\\qquad \\frac{x}{F_{dist}}=\\frac{G}{1+L}"></div>
        </div>
        <p>With α = 3 the phase lead at crossover is about 53° before integrator and delay losses. Raising α buys margin but costs low-frequency gain. Lowering α does the opposite. A delay T<sub>d</sub> costs 360·f<sub>c</sub>·T<sub>d</sub> degrees.</p>
      </div>
      <div>
        <h3>Book design steps (4.4.8), condensed</h3>
        <ol>
          <li><b>P:</b> derive the minimum loop gain from the allowed sensitivity at the disturbance frequencies. That gives the first crossover f<sub>c,1</sub>.</li>
          <li><b>D:</b> start differentiating at f<sub>d</sub> ≈ 0.6·f<sub>c,1</sub> and stop at f<sub>t</sub> = 10·f<sub>d</sub>. Crossover then moves to f<sub>c,2</sub> ≈ 3·f<sub>d</sub>.</li>
          <li><b>I:</b> integrate below f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0.1·f<sub>c,2</sub>.</li>
          <li><b>Optimise:</b> shift the whole loop left or right against the requirements. Then loop-shape with α, notches and low-pass filters.</li>
        </ol>
        <h3>Reading the results</h3>
        <ul>
          <li>Aim for a phase margin of 35–50°, a gain margin above 6 dB, and a peak sensitivity |S|<sub>max</sub> below 6 dB (modulus margin above 0.5).</li>
          <li>The waterbed effect: suppressing S at low frequency raises it near crossover.</li>
          <li>Conditional stability: with integrator and a mass there are three integrators. A gain drop of about 10× makes the loop unstable too.</li>
        </ul>
        <h3>Many modes: the modal sum</h3>
        <p>A real stage has more than one resonance. Section 3.3 writes its response at the actuator as the rigid body plus one mass–spring term per eigenmode, each with its effective modal mass M<sub>eff</sub>. The modal plant builder uses exactly this sum, so you can enter modes from an FE model or a modal test.</p>
        <div class="eq"><div data-tex="\\frac{x}{F}(s)=\\frac{1}{m s^2+c s+k}+\\sum_i \\frac{1}{M_{eff,i}\\,\\big(s^2+2\\zeta_i\\omega_i s+\\omega_i^2\\big)}"></div></div>
        <p>A mode in phase with the rigid body (positive M<sub>eff</sub>) gives a resonance after an anti-resonance: easy to control. A mode in anti-phase (negative M<sub>eff</sub>) gives a resonance without an anti-resonance first and a 360° phase drop: keep the crossover well below it.</p>
        <h3>From s to z</h3>
        <p>The Tustin (bilinear) transform maps s → K(z−1)/(z+1). With prewarping at f<sub>c</sub> the discrete controller matches the continuous one exactly at crossover. Keep f<sub>s</sub> at least 10× f<sub>c</sub> (better 20–40×), and add half a sample (ZOH) plus computation time to the loop delay.</p>
        <p>For the implementation, the filter is split into second-order sections. One high-order polynomial with poles near z = 1 loses accuracy quickly when its coefficients are rounded; a cascade of biquads does not. The fixed-point option rounds every coefficient to the chosen word length, shows what that does to the response, and keeps an integrator pole exactly at z = 1.</p>
        <p class="ref-tag">Book: 4.5 (Z-domain, Tustin), 4.3.1 (sensitivity functions), 4.3.2 (stability margins), 4.4.2 (spring-supported mass), 4.4.7 (loop-shaping, α, notches), 4.4.8 (design steps).</p>
      </div>`,
    init(el) {
      const ta = el.querySelector('#pid-frftext'), db = el.querySelector('#pid-frfdb'), st = frfState();
      ta.value = st.text || ''; db.value = st.dB;
      const save = () => { TK.store.set('pid-frf', { text: ta.value, dB: db.value }); el._rerun && el._rerun(); };
      let tmr; ta.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(save, 300); });
      db.addEventListener('change', save);
      el.querySelector('#pid-frfex').addEventListener('click', () => { ta.value = exampleFRF(); db.value = '1'; save(); });
      TK.copyBtn(el.querySelector('#pid-copy'), () => el.querySelector('#pid-code').textContent);
      const mt = el.querySelector('#pid-modetext');
      mt.value = modeState().text;
      const saveM = () => { TK.store.set('pid-modes', { text: mt.value }); el._rerun && el._rerun(); };
      let tm; mt.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(saveM, 300); });
      el.querySelector('#pid-modeex').addEventListener('click', () => { mt.value = EX_MODES; saveM(); });
    },
    update(v, el) {
      el._rerun = () => this.update(TK.pidValues(), el);
      const meas = v.plant === 'measured';
      el.querySelector('#pid-frfcard').hidden = !meas;
      el.querySelector('#pid-modecard').hidden = v.plant !== 'modes';
      el.querySelector('#pid-animcard').hidden = meas;
      const d = TK.pidDesign(v);
      const { Gtf, Gfun, Cs, kp, wc, wd, wt, wi, rows } = d;
      if (meas && (!rows || rows.length < 5)) {
        el.querySelector('#pid-frfinfo').textContent = 'Need at least 5 valid rows. Paste data or load the example.';
        TK.readouts(el.querySelector('.readouts'), [{ label: 'Measured plant', value: 'No data', big: true, sub: 'paste an FRF below', warn: true }]);
        return;
      }
      if (v.plant === 'modes') el.querySelector('#pid-modeinfo').textContent = rows.length ? rows.map(([fm, , Me]) => `${TK.si(fm, 'Hz')} (${Me < 0 ? 'anti-phase' : 'in phase'})`).join(' · ') : 'No valid rows: rigid body only.';
      if (meas) el.querySelector('#pid-frfinfo').textContent = `${rows.length} points, ${TK.si(rows[0][0], 'Hz')} to ${TK.si(rows[rows.length - 1][0], 'Hz')}`;
      const fLo = meas ? Math.max(rows[0][0], v.fc / 1000) : Math.max(0.01, v.fc / 1000), fHi = meas ? Math.min(rows[rows.length - 1][0], v.fc * 200) : v.fc * 200;
      const f = TK.logspace(fLo, fHi, 1500);
      const Lfun = (w) => C.mul(TK.evalTF(Cs, w), Gfun(w));
      const rL = TK.freqResp(Lfun, f), rC = TK.freqResp(Cs, f), rG = TK.freqResp(Gfun, f);
      const norm = (r, ref) => { const off = Math.round((ref - r.ph[0]) / 360) * 360; r.ph = r.ph.map((p) => p + off); };
      if (meas) { const p = rL.ph[0]; norm(rL, p - 360 * Math.ceil(p / 360)); const q = rG.ph[0]; norm(rG, q - 360 * Math.ceil(q / 360)); }
      else {
        const sprung = (v.plant === 'mass' || v.plant === 'modes') && v.k > 0;
        norm(rL, v.integ === 'on' ? (sprung ? -90 : -270) : (sprung ? 0 : -180));
        norm(rG, v.k > 0 ? 0 : -180);
      }
      const mg = TK.margins(rL, v.fc);
      const S = f.map((_, i) => C.div([1, 0], C.add([1, 0], rL.H[i])));
      const T = f.map((_, i) => C.div(rL.H[i], C.add([1, 0], rL.H[i])));
      const PS = f.map((_, i) => C.mul(S[i], rG.H[i]));
      let stable = null, roots = [], maxRe = NaN;
      if (Gtf) {
        let Ln = P.mul(Cs.num, Gtf.num), Ld = P.mul(Cs.den, Gtf.den);
        if (v.td > 0) { const pd = TK.pade2(v.td); Ln = P.mul(Ln, pd.num); Ld = P.mul(Ld, pd.den); }
        roots = P.roots(P.add(Ld, Ln), wc);
        maxRe = Math.max(...roots.map((r) => r[0] / Math.max(1, C.abs(r))));
        stable = roots.every((r) => r[0] < -1e-9 * C.abs(r));
      } else stable = mg.pm !== null && mg.pm > 0 && (!mg.gm || mg.gm > 1);
      const kpPar = v.integ === 'on' ? kp * (1 + wi / wd) : kp, kd = kp / wd, ki = v.integ === 'on' ? kp * wi : 0;
      const pmOk = mg.pm !== null && mg.pm > 30, msDb = 20 * Math.log10(mg.ms);
      TK.readouts(el.querySelector('.readouts'), [
        { label: meas ? 'Closed loop (from FRF margins)' : 'Closed loop', value: stable ? 'Stable' : 'UNSTABLE', big: true, sub: `phase margin ${mg.pm !== null ? TK.num(mg.pm, 3) + '°' : '—'} · |S|max ${TK.num(msDb, 3)} dB`, warn: !stable },
        { label: 'Proportional gain k_p', value: TK.si(kp, meas ? '' : 'N/m'), sub: 'series form' },
        { label: 'Achieved crossover', value: TK.si(mg.fc, 'Hz'), sub: mg.crossings.length > 1 ? `${mg.crossings.length} crossings of 0 dB` : '', warn: mg.crossings.length > 1 },
        { label: 'Phase margin', value: mg.pm !== null ? TK.num(mg.pm, 3) + '°' : '—', sub: mg.crossings.length > 1 ? `worst case, @ ${TK.si(mg.fpm, 'Hz')}` : '', warn: !pmOk, ok: mg.pm > 40 },
        { label: 'Gain margin', value: mg.gm ? TK.num(20 * Math.log10(mg.gm), 3) + ' dB' : '∞', sub: mg.fg ? '@ ' + TK.si(mg.fg, 'Hz') : '', warn: mg.gm && mg.gm < 2 },
        { label: 'Peak sensitivity', value: TK.num(msDb, 3) + ' dB', sub: `@ ${TK.si(mg.fms, 'Hz')}`, warn: msDb > 8, ok: msDb < 6 },
        { label: 'Lower gain margin', value: mg.gmLow ? '−' + TK.num(20 * Math.log10(mg.gmLow), 3) + ' dB' : 'none', sub: mg.gmLow ? `conditionally stable · ${TK.si(mg.fgLow, 'Hz')}` : 'not conditionally stable' },
        { label: 'f_i · f_d · f_t [Hz]', value: `${TK.num(wi / TAU, 3)} · ${TK.num(wd / TAU, 3)} · ${TK.num(wt / TAU, 3)}`, wide: true },
        { label: 'Delay phase loss at f_c', value: TK.num(360 * v.fc * v.td, 3) + '°', warn: 360 * v.fc * v.td > 20 },
      ]);
      const fcv = [{ x: v.fc, label: 'f_c' }];
      TK.bode(el.querySelector('#pid-L'), {
        title: 'Open loop L = C·G, controller C and plant G', legend: true,
        series: [{ r: rL, name: 'L' }, { r: { ...rC, db: rC.db.map((x) => x - 20 * Math.log10(kp)) }, name: 'C / k_p', color: 'var(--s3)', width: 1.5 }, { r: { ...rG, db: rG.db.map((x) => x + 20 * Math.log10(kp)) }, name: 'k_p·G', color: 'var(--s4)', width: 1.5 }],
        hlines: [{ y: 0, label: '0 dB' }], phlines: [{ y: -180 }, { y: -540 }], vlines: fcv,
        yr: [Math.max(-80, Math.min(...rL.db) - 5), Math.min(140, Math.max(...rL.db) + 5)], phr: [Math.max(-720, Math.min(...rL.ph) - 10), Math.max(...rL.ph, ...rC.ph) + 10],
        points: mg.crossings.map((c) => ({ x: c.f, y: 0, label: `PM ${TK.num(c.pm, 3)}°` })),
      });
      TK.plot(el.querySelector('#pid-S'), {
        title: 'Sensitivity S and complementary sensitivity T', xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Magnitude [dB]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.num(y, 3) + ' dB',
        series: [{ x: f, y: S.map((h) => 20 * Math.log10(C.abs(h))), name: 'S', color: 'var(--s2)' }, { x: f, y: T.map((h) => 20 * Math.log10(C.abs(h))), name: 'T', color: 'var(--s3)' }],
        yr: [-80, Math.max(12, msDb + 3)], hlines: [{ y: 6, label: '6 dB' }, { y: -3 }], vlines: fcv,
      });
      const th = Array.from({ length: 121 }, (_, i) => (i * TAU) / 120);
      TK.plot(el.querySelector('#pid-nyq'), {
        title: 'Nyquist of L near −1', xlabel: 'Re', ylabel: 'Im', xname: 'Re', xr: [-3, 1.5], yr: [-2.5, 1.5],
        series: [{ x: rL.H.map((h) => h[0]), y: rL.H.map((h) => h[1]), name: 'L(jω)' },
          { x: th.map((t) => -1 + 0.5 * Math.cos(t)), y: th.map((t) => 0.5 * Math.sin(t)), name: '|S| = 6 dB circle', color: 'var(--s2)', dash: '4 4', width: 1.2, noTip: true },
          { x: th.map((t) => Math.cos(t)), y: th.map((t) => Math.sin(t)), name: 'unit circle', color: 'var(--s4)', dash: '2 4', width: 1, noTip: true }],
        points: [{ x: -1, y: 0, label: '−1' }],
      });
      let sim = null;
      if (Gtf) {
        const polesMax = Math.max(...P.roots(Gtf.den, wc).map(C.abs), ...P.roots(Cs.den, wc).map(C.abs), wt, wc);
        const dt = Math.min(TAU / polesMax / 40, v.td > 0 ? v.td / 4 : Infinity);
        const tEnd = stable ? (v.integ === 'on' ? 3 / (wi / TAU) : 12 / v.fc) : 8 / v.fc;
        const both = TK.simLoop(Cs, TK.tf(Gtf.num, Gtf.den), v.td, (t) => (t >= 0 ? 1 : 0), 2 * tEnd, dt, (t) => (t >= tEnd ? kp / 2 : 0));
        const nS = both.t.findIndex((t) => t > tEnd);
        sim = nS < 0 ? both : { t: both.t.slice(0, nS), y: both.y.slice(0, nS), u: both.u.slice(0, nS) };
        loopAnim(el.querySelector('#pid-anim'), both, tEnd, kp / 2);
        const ovs = Math.max(...sim.y) - 1;
        TK.plot(el.querySelector('#pid-step'), {
          title: `Reference step response (overshoot ${TK.num(Math.max(0, ovs) * 100, 3)} %)`, xlabel: 'Time [s]', ylabel: 'y / r', xname: 't', xfmt: (x) => TK.si(x, 's'),
          series: [{ x: sim.t, y: sim.y, name: 'position y' }], hlines: [{ y: 1 }], yr: stable ? undefined : [-2, 3],
        });
      } else {
        TK.plot(el.querySelector('#pid-step'), { title: 'Closed-loop |T| (no time model for measured data)', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: '|T|', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), series: [{ x: f, y: T.map(C.abs), name: 'T', color: 'var(--s3)' }], hlines: [{ y: 1 }] });
      }
      TK.plot(el.querySelector('#pid-ps'), {
        title: 'Force disturbance to position: open loop vs. closed loop', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: meas ? 'Compliance [plant units]' : 'Compliance [m/N]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.si(y, meas ? '' : 'm/N'),
        series: [{ x: f, y: rG.mag, name: 'G (no control)', color: 'var(--s4)' }, { x: f, y: PS.map(C.abs), name: 'G·S (servo)', color: 'var(--s2)' }], vlines: fcv,
      });
      const row = (a, b, c) => `<tr><td>${a}</td><td class="n">${b}</td><td>${c}</td></tr>`;
      el.querySelector('#pid-coef').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Quantity</th><th>Value</th><th>Meaning</th></tr></thead><tbody>
        ${row('k<sub>p</sub> (series)', TK.si(kp, 'N/m'), 'Gain of the series form above')}
        ${row('k<sub>p</sub> (parallel)', TK.si(kpPar, 'N/m'), 'k<sub>p</sub>(1 + ω<sub>i</sub>/ω<sub>d</sub>)')}
        ${row('k<sub>d</sub>', TK.si(kd, 'N·s/m'), 'k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>')}
        ${row('k<sub>i</sub>', TK.si(ki, 'N/(m·s)'), 'k<sub>p</sub>·ω<sub>i</sub>')}
        ${row('τ<sub>d</sub>, τ<sub>t</sub>', `${TK.si(1 / wd, 's')}, ${TK.si(1 / wt, 's')}`, 'Differentiator and taming time constants')}
        ${Gtf ? row('Closed-loop poles', roots.length, `Max normalised real part ${TK.num(maxRe, 3)} (negative = stable). The delay is modelled as a 2nd-order Padé.`) : row('Stability', stable ? 'margins OK' : 'check', 'From the measured FRF via margins. Assumes the open loop itself is stable.')}
        ${sim ? row('Peak force, unit step', TK.si(Math.max(...sim.u.map(Math.abs)), 'N/m'), 'Controller output per metre of step. Use feedforward for large moves.') : ''}
      </tbody></table>`, true);
      // ---- digital implementation ----
      const fs = v.fsd, fny = fs / 2;
      const fw = v.prew === 'fc' && v.fc < fny * 0.95 ? v.fc : 0;
      const dz = TK.c2d(Cs, fs, fw);
      const sos = TK.sos(Cs, fs, fw), qbits = v.impl === 'q32' ? 32 : v.impl === 'q16' ? 16 : 0, qs = qbits ? TK.quantSOS(sos, qbits) : null;
      const fdz = TK.logspace(Math.max(fLo, fs / 1e5), fny * 0.999, 600);
      const rCc = TK.freqResp(Cs, fdz), rCd = TK.freqResp((w) => TK.evalZ(dz, w, fs), fdz);
      norm(rCd, rCc.ph[0]);
      const at = (w) => C.div(TK.evalZ(dz, w, fs), TK.evalTF(Cs, w));
      const dc = at(wc), dPh = (C.arg(dc) * 180) / Math.PI, dMag = 20 * Math.log10(C.abs(dc));
      const zoh = 180 * v.fc / fs;
      const warn = wt / TAU > 0.25 * fs;
      el.querySelector('#pid-dnote').innerHTML = TK.tHTML(`Controller order ${dz.a.length - 1}. At f<sub>c</sub> the discrete filter differs from the continuous one by ${TK.num(dMag, 3)} dB and ${TK.num(dPh, 3)}°. In the real loop, a zero-order hold adds about ${TK.num(zoh, 3)}° more lag at f<sub>c</sub> (half a sample); include it in the loop delay above. ${warn ? '<b style="color:var(--warn)">f<sub>t</sub> is above f<sub>s</sub>/4: the taming filter is distorted by the transform. Raise the sample rate.</b>' : ''}`, true);
      TK.bode(el.querySelector('#pid-dz'), {
        title: `Controller: continuous vs. Tustin at ${TK.si(fs, 'Hz')}`, legend: true,
        series: [{ r: rCc, name: 'continuous C(s)', color: 'var(--s3)' }, { r: rCd, name: 'discrete C(z)', color: 'var(--s2)', dash: '6 3' },
          ...(qs ? [(() => { const r = TK.freqResp((w) => TK.evalSOS(qs, w, fs), fdz); norm(r, rCc.ph[0]); return { r, name: `${qbits}-bit coefficients`, color: 'var(--s5)', dash: '2 3', width: 1.6 }; })()] : [])],
        vlines: [...fcv, { x: fny, label: 'f_s/2' }],
      });
      el.querySelector('#pid-dtab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>i</th><th>b<sub>i</sub> (numerator)</th><th>a<sub>i</sub> (denominator)</th></tr></thead><tbody>${dz.b.map((b, i) => `<tr><td>${i}</td><td class="n">${b.toPrecision(10)}</td><td class="n">${dz.a[i].toPrecision(10)}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:6px 0 0">Direct form: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥1</sub> a<sub>i</sub>·u[n−i]. Poles near z = 1 make these coefficients sensitive to rounding, so the export uses second-order sections unless you choose the direct form.</p>`, true);
      // second-order sections: table, fixed-point check and code
      const secs = qs ? qs.sections : sos.sections;
      const peak = sos.sections.map((sec, i) => { let mx = 0; const part = { sections: sos.sections.slice(0, i + 1), g: 1 }; for (const ff of TK.logspace(Math.max(fLo, v.fc / 100), fny * 0.99, 200)) mx = Math.max(mx, C.abs(TK.evalSOS(part, TAU * ff, fs))); return mx; });
      let qNote = '';
      if (qs) {
        const dev = C.div(TK.evalSOS(qs, wc, fs), TK.evalZ(dz, wc, fs));
        let worst = 0, fWorst = 0;
        for (const ff of TK.logspace(Math.max(fLo, v.fc / 100), fny * 0.95, 300)) { const e = Math.abs(20 * Math.log10(C.abs(C.div(TK.evalSOS(qs, TAU * ff, fs), TK.evalZ(dz, TAU * ff, fs))))); if (e > worst) { worst = e; fWorst = ff; } }
        const unstable = qs.sections.some((q) => q.rmax > 1 + 1e-12 || (!q.integ && q.rmax >= 1));
        qNote = `<p class="note" style="margin:6px 0 0"><b>${qbits}-bit coefficients:</b> at f<sub>c</sub> the response changes by ${TK.num(20 * Math.log10(C.abs(dev)), 3)} dB and ${TK.num((C.arg(dev) * 180) / Math.PI, 3)}°. Largest deviation ${TK.num(worst, 3)} dB at ${TK.si(fWorst, 'Hz')} (from f<sub>c</sub>/100 to f<sub>s</sub>/2). ${unstable ? '<b style="color:var(--warn)">A quantised pole lies on or outside the unit circle: use more bits.</b>' : 'All quantised poles stay inside the unit circle; an integrator pole is kept exactly at z = 1.'} ${worst > 1 ? '<b style="color:var(--warn)">The deviation is large: use 32-bit coefficients or a higher-precision format.</b>' : ''}</p>`;
      }
      el.querySelector('#pid-sostab').innerHTML = TK.tHTML(`<h4 style="margin:0 0 4px;font-size:14px">Second-order sections (run in this order)</h4><table class="t"><thead><tr><th>#</th><th>b₀, b₁, b₂</th><th>a₁, a₂</th><th>${qs ? 'Q format' : 'Pole radius'}</th><th>Peak gain so far</th></tr></thead><tbody>${secs.map((q, i) => `<tr><td>${i + 1}</td><td class="n">${q.b.map((x) => x.toPrecision(qs ? 8 : 10)).join(', ')}</td><td class="n">${q.a.slice(1).map((x) => x.toPrecision(qs ? 8 : 10)).join(', ')}</td><td class="n">${qs ? `Q${qbits - 1 - q.F}.${q.F}` : TK.num(sos.sections[i].rmax, 6)}${sos.sections[i].rmax > 0.999999 ? ' (integrator)' : ''}</td><td class="n">${TK.num(20 * Math.log10(peak[i]), 3)} dB</td></tr>`).join('')}<tr><td>g</td><td class="n" colspan="4">${(qs ? qs.g : sos.g).toPrecision(10)} ${qs ? (qs.Fg > 0 ? `(Q${qbits - 1 - qs.Fg}.${qs.Fg})` : `(${qs.gq} × 2^${-qs.Fg})`) : ''} overall gain, applied after the last section</td></tr></tbody></table>
        <p class="note" style="margin:6px 0 0">Poles are paired with their nearest zeros and the sections with poles closest to z = 1 run last, as is usual for low round-off noise. "Peak gain so far" is the largest gain from the input to that section's output between f<sub>c</sub>/100 and f<sub>s</sub>/2: it shows the headroom each stage needs.</p>${qNote}`, true);
      el.querySelector('#pid-code').textContent = v.impl === 'df' ? cCode(dz, v) : qs ? cFixed(qs, v, TK.pidGuard(20 * Math.log10(Math.max(...peak)))) : cSOS(sos, v);
      window.dispatchEvent(new CustomEvent('pid-changed'));
    },
  });
}
