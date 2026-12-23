/*
 * Calculation tests: the toolkit's module code is run headless (tests/harness.js) and checked
 * against the worked examples of "The Design of High Performance Mechatronics", 3rd ed., and
 * against closed-form results.   Run:  node tests/calc.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, parse } = require('./harness.js');

const h = load();
const { TK } = h;
const { TAU, C, P } = TK;

/* |actual − expected| ≤ rel·|expected| */
function near(actual, expected, rel, what) {
  const ok = Math.abs(actual - expected) <= rel * Math.abs(expected);
  assert.ok(ok, `${what || 'value'}: got ${actual}, expected ${expected} ± ${rel * 100} %`);
}
function within(actual, lo, hi, what) {
  assert.ok(actual >= lo && actual <= hi, `${what || 'value'}: got ${actual}, expected ${lo} … ${hi}`);
}

/* ---------------- lib.js ---------------- */
test('polynomial roots: (s+1)(s+2)(s+3) and s² + 2s + 5', () => {
  const r = P.roots(P.mul(P.mul([1, 1], [1, 2]), [1, 3]), 1).map((z) => z[0]).sort((a, b) => a - b);
  [-3, -2, -1].forEach((e, i) => near(r[i], e, 1e-9, 'real root'));
  const c = P.roots([1, 2, 5], 1);
  c.forEach((z) => { near(z[0], -1, 1e-9, 'Re'); near(Math.abs(z[1]), 2, 1e-9, '|Im|'); });
});

test('Tustin with prewarping matches the continuous controller exactly at f_c', () => {
  const d = TK.pidDesign(h.values('pid', 0));
  for (const fs of [2000, 10000, 50000]) {
    const dz = TK.c2d(d.Cs, fs, 100);
    const ratio = C.div(TK.evalZ(dz, d.wc, fs), TK.evalTF(d.Cs, d.wc));
    near(C.abs(ratio), 1, 1e-9, `|Cz/Cs| at f_c, fs = ${fs}`);
    assert.ok(Math.abs(C.arg(ratio)) < 1e-9, 'phase difference at f_c');
  }
  // without prewarp the bilinear map warps the frequency axis: a visible error at f_s/20
  const dz = TK.c2d(d.Cs, 2000, 0);
  const err = C.abs(C.div(TK.evalZ(dz, d.wc, 2000), TK.evalTF(d.Cs, d.wc)));
  assert.ok(Math.abs(err - 1) > 1e-4, 'plain bilinear differs at f_c');
});

/* ---------------- PID designer (4.3–4.5) ---------------- */
test('PID, book 4.4.2 example: spring-supported mass with 100 Hz crossover', () => {
  const { ro } = h.run('pid', 'Book 4.4.2');
  const [fi, fd, ft] = parse(ro['f_i · f_d · f_t [Hz]']);
  near(fi, 10, 0.01, 'f_i'); near(fd, 31.6, 0.01, 'f_d'); near(ft, 316, 0.01, 'f_t');
  // book: k_p ≈ 3.3·10⁴ N/m with α = 3; α = √10 gives m·ωc²/α = 3.1·10⁴ N/m
  near(parse(ro['Proportional gain k_p']), 0.25 * (TAU * 100) ** 2 / 3.16, 0.02, 'k_p ≈ m ωc²/α');
  near(parse(ro['Achieved crossover']), 100, 0.01, 'crossover');
  within(parse(ro['Phase margin']), 45, 55, 'phase margin (book: about 55° lead, minus integrator)');
  assert.equal(ro['Closed loop'], 'Stable');
  assert.ok(parse(ro['Lower gain margin']) < 0, 'conditionally stable: a lower gain margin exists');
});

test('PID: the α-rule places f_d = f_c/α, f_t = α·f_c, f_i = f_d/α for any input', () => {
  for (const [fc, alpha] of [[50, 2], [300, 3], [1200, 4.5]]) {
    const d = TK.pidDesign(h.values('pid', 0, { fc, alpha, k: 0 }));
    near(d.wd / TAU, fc / alpha, 1e-12, 'f_d'); near(d.wt / TAU, fc * alpha, 1e-12, 'f_t'); near(d.wi / TAU, fc / alpha / alpha, 1e-12, 'f_i');
    near(C.abs(C.mul(TK.evalTF(d.Cs, d.wc), d.Gfun(d.wc))), 1, 1e-9, '|L(f_c)| = 1');
  }
});

test('PID: a loop delay costs 360·f_c·T_d degrees of phase', () => {
  const { ro } = h.run('pid', 'Free 5 kg stage');
  near(parse(ro['Delay phase loss at f_c']), 360 * 200 * 1e-4, 1e-3, 'delay phase');
  assert.equal(ro['Closed loop'], 'Stable');
  const noDelay = h.run('pid', 'Free 5 kg stage', { td: 0 }).ro;
  near(parse(noDelay['Phase margin']) - parse(ro['Phase margin']), 7.2, 0.15, 'phase margin lost to the delay');
});

test('PID: non-collocated resonance near crossover is flagged (several crossings, unstable)', () => {
  const { ro, sub } = h.run('pid', 'Non-collocated');
  assert.equal(ro['Closed loop'], 'UNSTABLE');
  assert.match(sub['Achieved crossover'], /crossings/);
});

test('PID: a notch on the collocated resonance gives a stable loop', () => {
  const { ro } = h.run('pid', 'Collocated with notch');
  assert.equal(ro['Closed loop'], 'Stable');
  within(parse(ro['Phase margin']), 35, 50, 'phase margin');
});

test('PID: measured FRF example (2 kg stage) gives the same gain as the model', () => {
  h.localStorage.setItem('mtk:pid-frf', JSON.stringify({ text: TK.pidExampleFRF(), dB: '1' }));
  const { ro } = h.run('pid', 'Measured FRF example');
  // 2 kg free mass at 150 Hz, α = 3: k_p ≈ m ωc²/α ≈ 592 kN/m, plus the mode and delay
  within(parse(ro['Proportional gain k_p']), 560e3, 650e3, 'k_p from measured data');
  near(parse(ro['Achieved crossover']), 150, 0.02, 'crossover');
  assert.equal(ro['Closed loop (from FRF margins)'], 'Stable');
  h.localStorage.removeItem('mtk:pid-frf');
});

/* ---------------- Dynamics (3.2–3.4) ---------------- */
test('Mass–spring–damper: f₀ = √(k/m)/2π, Q = 1/2ζ, static compliance 1/k', () => {
  const { ro, v } = h.run('msd');
  near(parse(ro['Natural frequency f₀']), Math.sqrt(v.k / v.m) / TAU, 0.005, 'f₀');
  near(parse(ro['Quality factor Q']), 1 / (2 * v.z), 0.005, 'Q');
  near(parse(ro['Static compliance']), 1 / v.k, 0.005, 'static compliance');
  near(parse(ro['Peak compliance']), 1 / (v.k * 2 * v.z * Math.sqrt(1 - v.z * v.z)), 0.01, 'peak compliance');
});

test('Two-body system: internal mode and anti-resonance', () => {
  const { ro, v } = h.run('modes');
  const mu = (v.m1 * v.m2) / (v.m1 + v.m2);
  near(parse(ro['Internal mode f₀']), Math.sqrt(v.k12 / mu) / TAU, 0.005, 'internal mode');
  near(parse(ro['Anti-resonance (x₁)']), Math.sqrt(v.k12 / v.m2) / TAU, 0.005, 'anti-resonance');
  near(parse(ro['Reduced mass μ']), mu, 0.005, 'reduced mass');
});

test('Isolation, book 9.2: 2500 kg frame on 1 Hz mounts', () => {
  const { ro, sub } = h.run('vib', 'Book');
  near(parse(ro['Static sag (spring)']), 9.81 / (TAU * 1) ** 2, 0.01, 'static sag (book: a quarter of a metre)');
  near(parse(ro['Balance-mass travel']), 0.048, 0.01, 'balance-mass travel for 80 kg / 500 kg / 0.3 m');
  near(parse(sub['Transmissibility @ 10 Hz']), -39.1, 0.02, 'skyhook isolation at 10 Hz [dB]');
  const passive = h.run('vib', 'Passive damping only').sub['Transmissibility @ 10 Hz'];
  near(parse(passive), -24.1, 0.02, 'passive damping at 10 Hz [dB]');
});

/* ---------------- Electronics (6.2, 6.3) ---------------- */
test('Power amplifier, book 6.3: 1 mH / 0.33 µF output filter with a 5 Ω + 8 mH coil', () => {
  const on = h.run('pwm', 'Book 6.3').ro;
  near(parse(on['LC corner f₀']), 1 / (TAU * Math.sqrt(1e-3 * 0.33e-6)), 0.005, 'f₀ (book ≈ 8.6 kHz)');
  near(parse(on['Filter resonance peak']), 0.65, 0.05, 'peak with the Zobel network [dB]');
  const off = h.run('pwm', 'Same, without damping').ro;
  near(parse(off['Filter resonance peak']), 41.5, 0.02, 'peak without damping [dB]');
});

test('Op-amp stage: Butterworth anti-alias filter phase cost at the loop crossover', () => {
  const { ro } = h.run('opamp');
  near(parse(ro['Phase cost at loop f_c']), 8.1, 0.03, 'phase cost [°]');
});

/* ---------------- Measurement (8.1) and sampling (4.5) ---------------- */
test('Error budget: white force noise on a mass gives σ ∝ f_c^−3/2, sensor noise σ ∝ √f_c', () => {
  // |G·S| ≈ 1/(m ω_c²) over a band ∝ ω_c → σ² ∝ ω_c/ω_c⁴;  |T| ≈ 1 up to ω_c → σ² ∝ ω_c
  const sigma = (type, fc) => {
    // the budget reads its sources when the page loads, and the loop from the stored PID settings
    const fresh = load({
      'mtk:deb-rows': JSON.stringify([{ on: true, name: 'src', type, p1: type === 'pidGS' ? 1e-6 : 1e-11, p2: '' }]),
      'mtk:pid': JSON.stringify(h.values('pid', 0, { fc, k: 0 })),
    });
    return parse(fresh.run('deb', null, { f1: 1e5 }).ro['Total σ (RMS)']);
  };
  near(sigma('pidGS', 100) / sigma('pidGS', 200), 2 ** 1.5, 0.05, 'force noise ratio for 2× bandwidth');
  near(sigma('pidT', 200) / sigma('pidT', 100), Math.SQRT2, 0.1, 'sensor noise ratio for 2× bandwidth');
});

test('Sampling: delay of compute + ADC + half-sample hold', () => {
  const { ro, v } = h.run('digital');
  const td = v.tcomp / v.fs + v.tadc + 0.5 / v.fs;
  near(parse(ro['Phase lost at f_c']), 360 * v.fc * td, 0.01, 'phase lost at f_c');
  near(parse(ro['Ideal SNR']), 6.02 * v.bits + 1.76, 0.002, 'ideal ADC SNR');
});

test('Quick calcs: Abbe error = offset × rotation; thermal ΔL = α·L·ΔT', () => {
  const { ro, v } = h.run('quick');
  near(parse(ro['Abbe error']), v.ab_d * 1e-3 * v.ab_t * 1e-6, 0.005, 'Abbe error');
  near(parse(ro['Thermal ΔL']), 23e-6 * v.th_L * 1e-3 * v.th_dT * 1e-3, 0.01, 'aluminium expansion');
});

/* ---------------- every module, every preset ---------------- */
test('every module runs with its defaults and every preset, with finite readouts', () => {
  h.localStorage.setItem('mtk:pid-frf', JSON.stringify({ text: TK.pidExampleFRF(), dB: '1' }));
  for (const m of TK.modules) {
    for (const p of [null, ...(m.presets || []).map((_, i) => i)]) {
      const { list } = h.run(m.id, p);
      assert.ok(list.length > 0, `${m.id} preset ${p}: no readouts`);
      for (const r of list) assert.ok(!/NaN|undefined|Infinity/.test(String(r.value) + (r.sub || '')), `${m.id} preset ${p}: "${r.label}" = ${r.value} ${r.sub || ''}`);
    }
  }
  h.localStorage.removeItem('mtk:pid-frf');
});

/* ---------------- Phase 3: modal plant builder (3.3) ---------------- */
test('Modal sum: a two-body system equals rigid body (m₁+m₂) + one mode with M_eff = m₁(m₁+m₂)/m₂ (eq. 3.97)', () => {
  const m1 = 1, m2 = 0.3, k12 = 1e7, z12 = 0.005;
  const coll = TK.pidDesign(h.values('pid', 0, { plant: 'coll', m: m1, m2, k12, z12, k: 0, td: 0 }));
  const f0 = Math.sqrt((k12 * (m1 + m2)) / (m1 * m2)) / TAU, Meff = (m1 * (m1 + m2)) / m2;
  h.localStorage.setItem('mtk:pid-modes', JSON.stringify({ text: `# book eq. 3.97\n${f0}, ${z12}, ${Meff}` }));
  const modal = TK.pidDesign(h.values('pid', 0, { plant: 'modes', m: m1 + m2, k: 0, td: 0 }));
  for (const f of [10, 100, 500, 900, 2000, 5000]) {
    const a = coll.Gfun(TAU * f), b = modal.Gfun(TAU * f);
    near(C.abs(b), C.abs(a), 1e-3, `|G| at ${f} Hz`);
    assert.ok(Math.abs(C.arg(C.div(b, a))) < 1e-3, `phase at ${f} Hz`);
  }
  near(modal.kp, coll.kp, 1e-6, 'same controller gain');
  h.localStorage.removeItem('mtk:pid-modes');
});

test('Modal sum: a very heavy mode leaves the rigid-body design unchanged', () => {
  h.localStorage.setItem('mtk:pid-modes', JSON.stringify({ text: '700, 0.02, 1e12' }));
  const modal = TK.pidDesign(h.values('pid', 0, { plant: 'modes' }));
  const mass = TK.pidDesign(h.values('pid', 0, { plant: 'mass' }));
  near(modal.kp, mass.kp, 1e-6, 'k_p');
  h.localStorage.removeItem('mtk:pid-modes');
});

test('Multi-mode preset: stable with the example modes, and the anti-phase mode limits the bandwidth', () => {
  h.localStorage.removeItem('mtk:pid-modes');
  const ok = h.run('pid', 'Multi-mode').ro;
  assert.equal(ok['Closed loop'], 'Stable');
  within(parse(ok['Phase margin']), 40, 50, 'phase margin');
  const pushed = h.run('pid', 'Multi-mode', { fc: 150, tame: '2' }).ro;
  assert.ok(parse(pushed['Gain margin']) < parse(ok['Gain margin']) - 10, 'less gain margin at a higher bandwidth');
});

/* ---------------- Phase 3: second-order sections and fixed point (4.5) ---------------- */
const sosCases = [
  ['PID, 1st-order taming', 0, {}],
  ['PID, 2nd-order taming + notch', 0, { tame: '2', notch: 'on', fn: 800 }],
  ['collocated with notch', 'Collocated with notch', {}],
  ['PD only', 0, { integ: 'off' }],
];
test('Second-order sections reproduce the direct-form Tustin filter', () => {
  for (const [name, p, o] of sosCases) {
    const v = h.values('pid', p, o), d = TK.pidDesign(v), fs = v.fsd;
    const dz = TK.c2d(d.Cs, fs, v.fc), sos = TK.sos(d.Cs, fs, v.fc);
    assert.equal(sos.sections.length, Math.ceil((dz.a.length - 1) / 2), `${name}: number of sections`);
    for (const f of TK.logspace(0.5, fs * 0.49, 200)) {
      const e = C.div(TK.evalSOS(sos, TAU * f, fs), TK.evalZ(dz, TAU * f, fs));
      assert.ok(Math.abs(C.abs(e) - 1) < 1e-8 && Math.abs(C.arg(e)) < 1e-8, `${name}: mismatch at ${f} Hz`);
    }
    // the integrator (pole at z = 1) runs last
    if (v.integ === 'on') near(sos.sections.at(-1).rmax, 1, 1e-12, `${name}: integrator section last`);
  }
});

test('Fixed point: 32-bit coefficients are accurate, 16-bit are flagged, the integrator stays at z = 1', () => {
  for (const [name, p, o] of sosCases) {
    const v = h.values('pid', p, o), d = TK.pidDesign(v), fs = v.fsd;
    const dz = TK.c2d(d.Cs, fs, v.fc), sos = TK.sos(d.Cs, fs, v.fc);
    const q32 = TK.quantSOS(sos, 32), q16 = TK.quantSOS(sos, 16);
    for (const q of [q32, q16]) for (const s of q.sections) {
      for (const c of s.q) assert.ok(Math.abs(c) <= 2 ** (q.bits - 1), `${name}: coefficient fits ${q.bits} bits`);
      if (s.integ) assert.equal(s.q[0 + 3] + s.q[4] + 2 ** s.F, 0, `${name}: 1 + a1 + a2 = 0 exactly`);
      else assert.ok(s.rmax < 1, `${name}: quantised poles inside the unit circle`);
    }
    let worst = 0;
    for (const f of TK.logspace(v.fc / 100, fs * 0.45, 200)) worst = Math.max(worst, Math.abs(20 * Math.log10(C.abs(C.div(TK.evalSOS(q32, TAU * f, fs), TK.evalZ(dz, TAU * f, fs))))));
    assert.ok(worst < 1e-3, `${name}: 32-bit deviation ${worst} dB`);
  }
  const { el } = h.run('pid', 0, { impl: 'q16', fsd: 50000 });
  assert.match(el.querySelector('#pid-sostab').innerHTML, /16-bit coefficients/);
});

/* The exported C code is compiled and run, and its output compared with the filter in JavaScript. */
test('Exported C code (double and fixed point) runs and matches the designed filter', (t) => {
  const { execFileSync } = require('node:child_process');
  const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
  let cc = null;
  for (const c of ['cc', 'gcc', 'clang']) { try { execFileSync(c, ['--version'], { stdio: 'ignore' }); cc = c; break; } catch (e) { /* try next */ } }
  if (!cc) { t.skip('no C compiler'); return; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mtk-c-'));
  const N = 3000, amp = 1000;
  const input = Array.from({ length: N }, (_, n) => Math.round(amp * (0.6 * Math.sin(n * 0.013) + 0.3 * Math.sin(n * 0.21) + 0.1 * Math.sin(n * 1.3))));
  for (const [impl, preset, over, tol] of [['sos', 0, {}, 1e-9], ['df', 0, {}, 1e-9], ['q32', 0, {}, 2e-4], ['sos', 0, { tame: '2', notch: 'on', fn: 800 }, 1e-9], ['q32', 'Multi-mode', {}, 2e-4], ['q16', 0, {}, 0.05]]) {
    const { el, v } = h.run('pid', preset, { ...over, impl });
    const code = el.querySelector('#pid-code').textContent;
    const fixed = impl.startsWith('q');
    const main = `${code}
#include <stdio.h>
int main(void) { long x; while (scanf("%ld", &x) == 1) printf("%.17g\\n", (double)pid_step(${fixed ? '(int32_t)x' : '(double)x'})); return 0; }`;
    const src = path.join(dir, `${impl}.c`), exe = path.join(dir, impl);
    fs.writeFileSync(src, main);
    execFileSync(cc, ['-O1', '-std=c99', '-Wall', '-Werror', '-o', exe, src, '-lm']);
    const out = execFileSync(exe, { input: input.join('\n') }).toString().trim().split('\n').map(Number);
    // reference: the direct-form difference equation in double precision
    const d = TK.pidDesign(v), dz = TK.c2d(d.Cs, v.fsd, v.fc), M = dz.a.length - 1, ref = [];
    for (let n = 0; n < N; n++) {
      let y = 0;
      for (let i = 0; i <= M; i++) if (n - i >= 0) y += dz.b[i] * input[n - i];
      for (let i = 1; i <= M; i++) if (n - i >= 0) y -= dz.a[i] * ref[n - i];
      ref.push(y);
    }
    const rms = (a) => Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length);
    const err = rms(out.map((y, n) => y - ref[n])) / rms(ref);
    assert.equal(out.length, N, `${impl}: output length`);
    assert.ok(err < tol, `${impl} ${JSON.stringify(over)}: relative RMS error ${err}`);
  }
  fs.rmSync(dir, { recursive: true, force: true });
});

/* ---------------- Phase 3: thermal drift (8.1.7, 8.5.2, 9.5.1.1) ---------------- */
test('Thermal, book 9.5.1.1: 1 K over a 300 mm silicon wafer moves its edge ≈ 400 nm', () => {
  const { ro } = h.run('thermal', 'Book 9.5.1.1');
  near(parse(ro['Uniform ΔT expansion']), 2.6e-6 * 0.15 * 1, 0.01, 'edge displacement (book: approximately 400 nm)');
});

test('Thermal: steady drift α·P·L²/(2λA), and the heat-equation series against a finite-difference solution', () => {
  const v = h.values('thermal', 'Steel metrology bar');
  const { ro } = h.run('thermal', 'Steel metrology bar');
  const M = { alpha: 11.5e-6, lam: 50, rho: 7850, c: 460 }; M.a = M.lam / (M.rho * M.c);
  const L = v.L * 1e-3, A = v.A * 1e-6, ss = (M.alpha * v.P * L * L) / (2 * M.lam * A);
  near(parse(ro['Drift from the heat load']), ss, 0.005, 'steady drift');
  const tau = (4 * L * L) / (Math.PI ** 2 * M.a);
  near(TK.thermalDrift(M, v.P, A, L, 50 * tau), ss, 1e-6, 'series → steady state');
  near(TK.thermalDrift(M, v.P, A, L, tau), ss * (1 - (32 / Math.PI ** 3) * Math.exp(-1)), 0.01, 'first-mode share at t = τ');
  // explicit finite differences: T(0) = 0, −λ ∂T/∂x(L) = −P/A
  const n = 60, dx = L / n, dt = (0.4 * dx * dx) / M.a, tEnd = 0.3 * tau;
  let T = new Array(n + 1).fill(0);
  for (let t = 0; t < tEnd; t += dt) {
    const N = T.slice();
    for (let i = 1; i < n; i++) N[i] = T[i] + (M.a * dt * (T[i + 1] - 2 * T[i] + T[i - 1])) / (dx * dx);
    N[n] = T[n] + (M.a * dt * (2 * (T[n - 1] - T[n]) / (dx * dx) + (2 * v.P) / (A * M.lam * dx)));
    T = N;
  }
  const fd = M.alpha * dx * (T.slice(1, n).reduce((s, x) => s + x, 0) + T[n] / 2);
  near(TK.thermalDrift(M, v.P, A, L, Math.ceil(tEnd / dt) * dt), fd, 0.02, 'series vs finite differences at 0.3 τ');
  // early on all heat stays in the bar: δL rate = α P / (ρ c A)
  const dt0 = tau / 2000;
  near(TK.thermalDrift(M, v.P, A, L, dt0) / dt0, parse(ro['Initial drift rate']), 0.03, 'initial drift rate');
});

test('Thermal: Invar drifts less than steel from room swings; re-entrant length α₁L₁ = α₂L₂', () => {
  const steel = h.run('thermal', 'Steel metrology bar').ro, invar = h.run('thermal', 'Same bar in Invar').ro;
  assert.ok(parse(invar['Drift from air swing']) < parse(steel['Drift from air swing']) / 5, 'Invar ≪ steel for air swings');
  // α/λ: Invar's poor conductivity makes its heat-load drift similar to steel's, not 9× smaller
  near(parse(invar['Drift from the heat load']) / parse(steel['Drift from the heat load']), (1.3e-6 / 10.4) / (11.5e-6 / 50), 0.01, 'heat-load drift ratio = ratio of α/λ');
  const { ro, v } = h.run('thermal', 'Steel metrology bar', { mat2: 'al' });
  near(parse(ro['Re-entrant length in Aluminium 6061']), (v.L * 1e-3 * 11.5e-6) / 23.6e-6, 0.005, 're-entrant aluminium length');
});

/* ---------------- Phase 3: whole design as a JSON file ---------------- */
test('Design file: save, open in a fresh browser, and reject invalid values', () => {
  const a = load();
  a.TK.store.set('pid', a.values('pid', 'Multi-mode', { fc: 95 }));
  a.TK.store.set('pid-modes', { text: '700, 0.02, 9' });
  a.TK.store.set('thermal', a.values('thermal', 'Same bar in Invar'));
  a.TK.store.set('deb-rows', [{ on: true, name: 'x', type: 'white', p1: 1e-12, p2: '50' }]);
  const file = JSON.parse(JSON.stringify(a.TK.designData()));
  assert.equal(file.format, 'mechatronics-design-toolkit');
  const b = load();
  const r = b.TK.designApply(file);
  const plain = (x) => JSON.parse(JSON.stringify(x)); // objects from another VM realm
  assert.deepEqual(plain(r.skipped), []);
  for (const k of ['pid', 'pid-modes', 'thermal', 'deb-rows']) assert.deepEqual(plain(b.TK.store.get(k)), plain(a.TK.store.get(k)), `${k} restored`);
  assert.equal(b.TK.pidValues().fc, 95);
  // tampered file: wrong types and unknown keys are skipped, valid values still load
  const bad = { format: 'mechatronics-design-toolkit', version: 1, data: { pid: { fc: '<script>', plant: 'nonsense', alpha: 2.5 }, evil: { x: 1 }, 'deb-rows': 'not an array' } };
  const c = load();
  const rc = c.TK.designApply(bad);
  assert.deepEqual(plain(rc.skipped).sort(), ['deb-rows', 'evil', 'pid.fc', 'pid.plant'].sort());
  assert.equal(c.TK.pidValues().alpha, 2.5);
  assert.equal(c.TK.pidValues().fc, 100, 'invalid fc ignored, default kept');
  assert.throws(() => c.TK.designApply({ format: 'other', data: {} }), /not a Mechatronics Design Toolkit file/);
});

/* ---------------- Phase 4: share links ---------------- */
test('Share link: carries every input of a module (and its mode table) to a fresh browser', () => {
  const a = load();
  a.TK.store.set('pid', a.values('pid', 'Multi-mode', { fc: 88, impl: 'q32' }));
  a.TK.store.set('pid-modes', { text: '650, 0.02, 9\n1700, 0.01, -30' });
  const hash = a.TK.shareHash('pid');
  assert.match(hash, /^#pid\?s=[A-Za-z0-9_-]+$/, 'URL-safe hash');
  const b = load({ 'mtk:pid': JSON.stringify({ fc: 300, alpha: 5 }) }); // the recipient had other inputs
  assert.equal(b.TK.shareApply(hash), 'pid');
  const plain = (x) => JSON.parse(JSON.stringify(x));
  assert.deepEqual(plain(b.TK.moduleValues('pid')), plain(a.TK.moduleValues('pid')));
  assert.deepEqual(plain(b.TK.store.get('pid-modes')), plain(a.TK.store.get('pid-modes')));
  // Unicode in stored state survives the base64 encoding
  a.TK.store.set('deb-rows', [{ on: true, name: 'Ström · ζ ≈ 0.5 · Ölçüm', type: 'white', p1: 1e-12, p2: '50' }]);
  const c = load();
  c.TK.shareApply(a.TK.shareHash('deb'));
  assert.equal(c.TK.store.get('deb-rows')[0].name, 'Ström · ζ ≈ 0.5 · Ölçüm');
  // anything that is not a share link is ignored
  assert.equal(c.TK.shareApply('#pid'), null);
  assert.equal(c.TK.shareApply('#nosuchmodule?s=e30'), null);
});

/* ---------------- Phase 4: thermal side losses and bending ---------------- */
test('Thermal: heat loss along the sides (fin model) against finite differences; no loss gives the insulated result', () => {
  const M = { alpha: 23.6e-6, lam: 167, rho: 2700, c: 896 }; M.a = M.lam / (M.rho * M.c);
  const L = 0.5, A = 25e-4, P = 5, h0 = 30, per = 4 * Math.sqrt(A), mf = Math.sqrt((h0 * per) / (M.lam * A));
  near(TK.thermalDrift(M, P, A, L, 1e9, 1e-9), TK.thermalDrift(M, P, A, L, 1e9, 0), 1e-6, 'mf → 0 limit');
  const ssFin = TK.thermalDrift(M, P, A, L, 1e9, mf), ssIns = TK.thermalDrift(M, P, A, L, 1e9, 0);
  assert.ok(ssFin < ssIns, 'side losses reduce the drift');
  const tau = 1 / (M.a * ((Math.PI / (2 * L)) ** 2 + mf * mf));
  const n = 60, dx = L / n, dt = (0.4 * dx * dx) / M.a, tEnd = 0.5 * tau, k2 = mf * mf;
  let T = new Array(n + 1).fill(0);
  for (let t = 0; t < tEnd; t += dt) {
    const N = T.slice();
    for (let i = 1; i < n; i++) N[i] = T[i] + M.a * dt * ((T[i + 1] - 2 * T[i] + T[i - 1]) / (dx * dx) - k2 * T[i]);
    N[n] = T[n] + M.a * dt * (2 * (T[n - 1] - T[n]) / (dx * dx) + (2 * P) / (A * M.lam * dx) - k2 * T[n]);
    T = N;
  }
  const fd = M.alpha * dx * (T.slice(1, n).reduce((s, x) => s + x, 0) + T[n] / 2);
  near(TK.thermalDrift(M, P, A, L, Math.ceil(tEnd / dt) * dt, mf), fd, 0.02, 'series vs finite differences with side losses');
  const { ro } = h.run('thermal', 'Aluminium frame', { side: 'conv' });
  near(parse(ro['Drift from the heat load']), ssFin, 0.005, 'module readout with side losses');
});

test('Thermal: bending from a temperature difference across the thickness, κ = α·ΔT/t', () => {
  const cant = h.run('thermal', 'Steel metrology bar', { dTx: 50, th: 20, sup: 'cant' });
  const kap = (11.5e-6 * 0.05) / 0.02, L = cant.v.L * 1e-3;
  near(parse(cant.ro['Bending deflection at the end']), (kap * L * L) / 2, 0.005, 'cantilever end deflection');
  const ss = h.run('thermal', 'Steel metrology bar', { dTx: 50, th: 20, sup: 'ss' });
  near(parse(ss.ro['Bow at mid-span']), (kap * L * L) / 8, 0.005, 'bow at mid-span');
});

/* ---------------- Phase 4: interface translations ---------------- */
test('Translations: every interface string is translated in DE/NL/TR/ES, with the same HTML tags', () => {
  const { strings } = require('../tools/i18n-strings.js');
  const fs = require('fs'), path = require('path'), vm = require('vm');
  const list = strings();
  const tags = (x) => (x.match(/<[^>]+>/g) || []).sort().join('');
  for (const lang of TK.langs.filter((l) => l !== 'en')) {
    const ctx = {}; ctx.window = ctx;
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'js/i18n', lang + '.js'), 'utf8'), ctx);
    const d = ctx.TK_I18N[lang];
    const missing = list.filter((x) => !d[TK.key(x)]);
    assert.deepEqual(missing, [], `${lang}: untranslated strings`);
    for (const x of list) {
      assert.equal(tags(d[TK.key(x)]), tags(x), `${lang}: HTML tags differ in "${x.slice(0, 50)}"`);
      for (const ph of ['#', '{}']) assert.equal(d[TK.key(x)].split(ph).length, x.split(ph).length, `${lang}: placeholder ${ph} in "${x}"`);
    }
  }
});

test('Translations: modules render with translated labels when a language is chosen', () => {
  const tr = load({ 'ehcrea.lang': 'tr' });
  assert.equal(tr.TK.lang, 'tr');
  const { list } = tr.run('msd'); // the harness captures readouts before TK.readouts translates them
  assert.ok(list.length > 3 && list.every((r) => tr.TK.t(r.label) !== r.label), 'every readout label has a Turkish text');
  assert.equal(tr.TK.t('Transmissibility @ 1.25 kHz'), 'İletkenlik @ 1.25 kHz', 'label with a value, as a template');
  assert.ok(tr.run('thermal', 'Steel metrology bar').list.some((r) => r.label === 'Alüminyum 6061 içinde geri giren uzunluk'), 're-entrant label with a material');
  assert.equal(tr.TK.t('Natural frequency f₀'), 'Doğal frekans f₀');
  assert.equal(tr.TK.t('Share link'), 'Bağlantıyı paylaş');
  assert.equal(tr.TK.t('not a known string'), 'not a known string', 'unknown text falls back to English');
  assert.equal(load({ 'ehcrea.lang': 'en' }).TK.t('Share link'), 'Share link');
});

/* ---------------- Phase 5: plate with a local heat source, bending, CSV, reference ---------------- */
test('Plate: 2-D series against finite differences (steady temperature and drift A–B)', () => {
  const M = TK.thermalMat('al'), a = 0.4, b = 0.3, t = 0.02, hc = 5, P = 5, x0 = 0.1, y0 = 0.1, s = 0.04;
  const F = TK.plateField(M, { a, b, t, h: hc, P, x0, y0, s });
  const nx = 80, ny = 60, dx = a / nx, dy = b / ny; // cell-centred grid, edges at 0
  const q = (x, y) => (Math.abs(x - x0) < s / 2 && Math.abs(y - y0) < s / 2 ? P / (s * s) : 0);
  let T = Array.from({ length: ny }, () => new Float64Array(nx));
  const k = M.lam * t, cx = k / (dx * dx), cy = k / (dy * dy);
  for (let it = 0; it < 4000; it++) {
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const W = i ? T[j][i - 1] : -T[j][i], E = i < nx - 1 ? T[j][i + 1] : -T[j][i], S = j ? T[j - 1][i] : -T[j][i], N = j < ny - 1 ? T[j + 1][i] : -T[j][i];
      const g = (cx * (W + E) + cy * (S + N) + q((i + 0.5) * dx, (j + 0.5) * dy)) / (2 * cx + 2 * cy + 2 * hc);
      T[j][i] += 1.8 * (g - T[j][i]);
    }
  }
  // drift A–B: points on the row y = 0.15 (between cells 29 and 30), from x = 0.2 to 0.35
  const row = (x) => (T[29][Math.floor(x / dx)] + T[30][Math.floor(x / dx)]) / 2;
  let fd = 0; for (let i = Math.round(0.2 / dx); i < Math.round(0.35 / dx); i++) fd += row((i + 0.5) * dx) * dx;
  const LI = F.lineInt([0.2, 0.15], [0.35, 0.15]);
  let ser = 0; for (let m = 0; m < 60; m++) for (let n = 0; n < 60; n++) ser += F.A[m][n] * LI.I[m][n];
  near(ser, fd, 0.02, '∫T ds along A–B');
  near(F.T(x0, y0), T[Math.floor(y0 / dy)][Math.floor(x0 / dx)] * 0.5 + T[Math.floor(y0 / dy) - 1][Math.floor(x0 / dx) - 1] * 0.5, 0.03, 'peak temperature');
  // heat balance: the face losses equal 2h ∫∫T dA
  let sumT = 0; T.forEach((r) => r.forEach((x) => (sumT += x * dx * dy)));
  near(F.intT, sumT, 0.02, '∫∫T dA');
  const { ro } = h.run('plate', 'Aluminium base plate');
  near(parse(ro['Drift between A and B']), M.alpha * ser, 0.01, 'module readout');
});

test('Plate: bending from heating one face, series against 1-D finite differences, κ → αq/λ (cooled) or αq/(2λ) (insulated)', () => {
  const M = TK.thermalMat('ss'), q = 200, t = 0.01;
  near(TK.plateBend(M, q, t, 'sink', 1e9), (M.alpha * q) / M.lam, 1e-6, 'cooled: steady curvature');
  near(TK.plateBend(M, q, t, 'ins', 1e9), (M.alpha * q) / (2 * M.lam), 1e-6, 'insulated: quasi-steady curvature');
  for (const back of ['sink', 'ins']) {
    within(Math.abs(TK.plateBend(M, q, t, back, 0)), 0, 1e-3 * Math.abs(TK.plateBend(M, q, t, back, 1e9)), `${back}: zero curvature at the start`);
    const n = 100, dz = t / n, dt = (0.4 * dz * dz) / M.a, tEnd = (0.3 * t * t) / M.a;
    let T = new Float64Array(n + 1), time = 0;
    while (time < tEnd) {
      const N = T.slice();
      for (let i = 1; i < n; i++) N[i] = T[i] + (M.a * dt * (T[i + 1] - 2 * T[i] + T[i - 1])) / (dz * dz);
      N[n] = T[n] + M.a * dt * ((2 * (T[n - 1] - T[n])) / (dz * dz) + (2 * q) / (M.lam * dz));
      N[0] = back === 'sink' ? 0 : T[0] + (M.a * dt * 2 * (T[1] - T[0])) / (dz * dz);
      T = N; time += dt;
    }
    let I = 0; for (let i = 0; i <= n; i++) I += (i === 0 || i === n ? 0.5 : 1) * T[i] * (i * dz - t / 2) * dz;
    near(TK.plateBend(M, q, t, back, time), ((12 * M.alpha) / t ** 3) * I, 0.01, `${back}: curvature during the transient`);
  }
});

test('Plot ticks: small values on a linear axis get labels that differ', () => {
  assert.deepEqual([...TK.tickLabels([1.8e-7, 1.9e-7, 2e-7, 2.1e-7])], ['1.8e-7', '1.9e-7', '2.0e-7', '2.1e-7']);
  assert.deepEqual([...TK.tickLabels([0, 1e-8, 2e-8])], ['0', '1e-8', '2e-8']);
  assert.deepEqual([...TK.tickLabels([1, 1000, 1e5], true)], ['1', '1000', '10⁵']);
});

test('CSV export of plotted data: one x column for shared x, long format otherwise', () => {
  const x = [1, 2, 3];
  assert.equal(TK.plotCSV({ xlabel: 'Frequency [Hz]', series: [{ x, y: [1, 2, 3], name: 'L' }, { x, y: [4, 5, NaN], name: 'S, closed' }] }),
    'Frequency [Hz],L,"S, closed"\n1,1,4\n2,2,5\n3,3,\n');
  assert.equal(TK.plotCSV({ xname: 't', ylabel: 'y', series: [{ x: [0, 1], y: [0.1, 0.2] }, { x: [5], y: [1 / 3], name: 'b' }] }),
    'series,t,y\ny,0,0.1\ny,1,0.2\nb,5,0.33333333\n');
});

test('Reference designs: up to three extra runs with pinned inputs feed plots and readouts', () => {
  const m = TK.byId.msd, cur = h.run('msd').ro['Natural frequency f₀']; // stores the default inputs
  const v = TK.moduleValues('msd');
  TK.refSet('msd', [{ ...v, k: 4 * v.k }]);
  TK.refAdd('msd', { ...v, k: 9 * v.k });
  const caps = TK.refRun(m, h.ctx.document.createElement('div'));
  const f = (s) => parse(s);
  assert.equal(caps.length, 2);
  near(f(caps[0].ro['Natural frequency f₀']), 2 * f(cur), 1e-3, 'four times the stiffness doubles f₀');
  near(f(caps[1].ro['Natural frequency f₀']), 3 * f(cur), 1e-3, 'nine times the stiffness triples f₀');
  for (let i = 0; i < 3; i++) TK.refAdd('msd', { ...v, k: (i + 2) * v.k });
  assert.equal(TK.refGet('msd').length, 3, 'at most three references; the oldest goes');
  assert.equal(TK.refGet('msd')[2].k, 4 * v.k);
  // a reference from a design file: only this module's inputs, checked
  TK.refSet('msd', null);
  const file = { format: 'mechatronics-design-toolkit', version: 1, data: { msd: { m: 2, k: 'bad' }, pid: { fc: 50 } } };
  const r = TK.refFromDesign('msd', file);
  assert.equal(JSON.stringify(r.skipped), '["msd.k"]');
  assert.equal(TK.refGet('msd')[0].m, 2);
  assert.equal(TK.refGet('msd')[0].k, TK.byId.msd.inputs.find((d) => d.id === 'k').value, 'invalid values fall back to the defaults');
  assert.throws(() => TK.refFromDesign('traj', file), /no inputs/);
  TK.refSet('msd', null);
  assert.equal(TK.refGet('msd').length, 0);
});

test('Plate grid model: matches the series without extras; spreader, mounts and free edges keep the heat balance', () => {
  const M = TK.thermalMat('al'), g = { a: 0.4, b: 0.3, t: 0.02, h: 5, P: 5, x0: 0.1, y0: 0.1, s: 0.04 };
  const F = TK.plateField(M, g), D = TK.plateFD(M, g, { nx: 80 });
  const A = [0.2, 0.15], B = [0.35, 0.15], LI = F.lineInt(A, B);
  let ds = 0; for (let m = 0; m < 60; m++) for (let n = 0; n < 60; n++) ds += F.A[m][n] * LI.I[m][n];
  near(D.lineInt(A, B), ds, 5e-3, 'drift integral');
  near(D.at(...A), F.T(...A), 5e-3, 'temperature at A');
  near(D.tau1, F.tau1, 5e-3, 'slowest time constant');
  near(D.air, 2 * g.h * F.intT, 5e-3, 'heat to the air');
  // transient: BDF2 against the modal sum at one time constant
  const t1 = F.tau1, tt = Array.from({ length: 81 }, (_, i) => (t1 * i) / 80);
  const tr = D.transient(tt, (T) => D.lineIntOf(T, A, B));
  let d1 = 0; for (let m = 0; m < 60; m++) for (let n = 0; n < 60; n++) d1 += F.A[m][n] * LI.I[m][n] * (1 - Math.exp(-t1 / F.tau[m][n]));
  near(tr[80], d1, 1e-2, 'drift after one time constant');
  // free edges and three mounts: all heat leaves through the air and the mounts
  const Df = TK.plateFD(M, g, { nx: 64, edges: 'free', mounts: [[0.03, 0.03], [0.03, 0.27], [0.37, 0.15]], G: 0.2 });
  near(Df.air + Df.mounts, g.P, 1e-6, 'heat balance, free plate');
  // a copper spreader lowers the peak on a stainless plate
  const Ms = TK.thermalMat('ss'), plain = TK.plateFD(Ms, g, { nx: 64 }), spread = TK.plateFD(Ms, g, { nx: 64, spreader: { M: TK.thermalMat('cu'), size: 0.12, t: 0.003 } });
  assert.ok(spread.Tmax < 0.6 * plain.Tmax, `spreader lowers the peak (${spread.Tmax} vs ${plain.Tmax})`);
});

test('Tolerance analysis: gain spread moves the crossover by √gain; mass and gain act alike; zero tolerance gives the nominal loop', () => {
  h.run('pid', 1); // free 5 kg stage, 200 Hz, 100 µs delay
  const base = { n: 200, dist: 'u', seed: 3, tm: 0, tk: 0, tz: 0, tf: 0, tdl: 0, tg: 0, pmMin: 30, msMax: 8 };
  const z = TK.robustRun({ ...base, tg: 0 });
  assert.equal(z.ps.length, 0);
  z.samples.forEach((s) => near(s.pm, z.nom.pm, 1e-9, 'no tolerance, nominal margin'));
  const g = TK.robustRun({ ...base, tg: 20 });
  const gi = g.ps.findIndex((p) => p.id === 'g');
  g.samples.forEach((s) => { const k = 1 + s.e[gi] * 0.2; assert.ok(s.fc / g.nom.fc > Math.sqrt(k) * 0.9 && s.fc / g.nom.fc < Math.sqrt(k) * 1.1, 'crossover ∝ √gain on a mass line'); });
  // on a free mass, mass × (1 + e) is the same plant as gain / (1 + e)
  const m = TK.robustRun({ ...base, tm: 20 });
  const mi = m.ps.findIndex((p) => p.id === 'm');
  const s0 = m.samples[0], e = s0.e[mi] * 0.2;
  const v = { ...TK.pidValues() }, d0 = TK.pidDesign(v);
  const vm = { ...v, m: v.m * (1 + e) };
  const f = TK.logspace(v.fc / 1000, v.fc * 200, 500);
  const L1 = TK.freqResp((w) => TK.C.mul(TK.evalTF(d0.Cs, w), TK.pidDesign(vm).Gfun(w)), f), L2 = TK.freqResp((w) => TK.C.mul([1 / (1 + e), 0], TK.C.mul(TK.evalTF(d0.Cs, w), d0.Gfun(w))), f);
  near(TK.margins(L1, v.fc).pm, TK.margins(L2, v.fc).pm, 1e-6, 'mass change equals inverse gain change');
  near(TK.margins(L1, v.fc).pm, s0.pm, 1e-9, 'sample margin');
  // effects: more gain raises the |S| peak, more mass lowers it by about as much (the α-rule puts the phase
  // margin at its maximum at the nominal crossover, so its linear effect is small either way)
  assert.ok(m.effMs[mi] < 0 && g.effMs[gi] > 0, 'signs of the effects on |S|');
  near(-m.effMs[mi], g.effMs[gi], 0.25, 'mass and gain effects are mirror images');
  assert.ok(Math.abs(g.effPm[gi]) < 1, 'phase margin is flat around the nominal crossover');
  // the module runs on every PID preset (an unstable nominal loop is reported, not hidden)
  TK.byId.pid.presets.forEach((p, i) => { h.run('pid', i); const r = h.run('robust'); assert.ok(Object.keys(r.ro).length >= 1); });
});

test('Animations: shake table at the readout transmissibility, sampling at the alias frequency, plate warms to the steady drift', () => {
  // shake table: the label at the disturbance frequency shows the same |T| as the readout; the sweep passes f₀ halfway
  const r = h.run('msd', null, { m: 1, k: 1e4, z: 0.05, fx: 50 }), A = TK._anims.msd;
  const lab = A.label(0, 'fx'), Tro = parse(Object.entries(r.ro).find(([k]) => k.startsWith('Transmissibility @'))[1]);
  near(parse(lab.split('|T| = ')[1].split(' · ')[0]), Tro, 1e-3, '|T| in the animation');
  const f0 = Math.sqrt(1e4) / TAU, mid = A.label(A.dur('sweep') / 2, 'sweep');
  near(parse(mid.split(' · ')[0]), f0, 1e-3, 'sweep at f₀ halfway');
  near(parse(mid.split('by ')[1]), 90 - (Math.atan(2 * 0.05) * 180) / Math.PI, 1e-3, 'the mass lags 90° − atan 2ζ at f₀');
  // sampling: 9.3 kHz at 10 kHz is seen at 700 Hz; below Nyquist the samples per cycle are f_s/f_in
  h.run('digital', null, { fs: 10000, fin: 9300 });
  assert.match(TK._anims.digital.label(0), /appears at 700\sHz/);
  h.run('digital', null, { fs: 10000, fin: 1000 });
  assert.match(TK._anims.digital.label(0), /10\.0 samples per cycle/);
  // plate: the drift shown at the end of the warm-up (5 τ) is close to the steady drift readout (modes of both signs
  // contribute along A–B, so the net drift can lag the 99.3 % of the slowest mode a little)
  for (const p of [0, 5]) {
    const q = h.run('plate', p), P = TK._anims.plate, end = P.label(P.dur);
    near(parse(end.split('drift A–B ')[1]), parse(q.ro['Drift between A and B']), 0.03, 'warm-up ends at the steady drift');
  }
});

test('Animations: two-mass anti-resonance, PID step and push, trajectory phases, bridge ripple, coil voltage, Monte Carlo yield', () => {
  const after = (lab, key) => parse(lab.split(key)[1].split(' · ')[0]);
  // two-mass: along the sweep, m₁ moves least at the anti-resonance √(k₁₂/m₂), while m₂ swings
  h.run('modes', null, { m1: 2, m2: 1, k12: 2e6, z12: 0.02, k1: 0 });
  const M = TK._anims.modes, D = M.dur('sweep');
  const pts = Array.from({ length: 601 }, (_, i) => { const lab = M.label((i / 600) * D, 'sweep'); return { f: parse(lab.split(' · ')[0]), a: parse(lab.split('moves ')[1]), b: parse(lab.split('and m₂ ')[1]) }; });
  const lo = pts.reduce((x, y) => (y.a < x.a ? y : x));
  near(lo.f, Math.sqrt(2e6 / 1) / TAU, 0.02, 'm₁ stands still at fₐ');
  assert.ok(lo.a < 0.15 && lo.b > 1, 'm₁ almost still (damping leaves a little), m₂ swings');
  // PID: with the integrator the push is rejected (back at the setpoint at the end); without it an offset stays
  h.run('pid', 'Book 4.4.2'); const P = TK._anims.pid;
  near(after(P.label(P.dur / 2 - 1e-6), 'position '), 1, 0.02, 'step settled before the push');
  near(after(P.label(P.dur), 'position '), 1, 0.02, 'integrator removes the offset');
  h.run('pid', 'Book 4.4.2', { integ: 'off' });
  assert.ok(Math.abs(after(TK._anims.pid.label(TK._anims.pid.dur), 'position ') - 1) > 0.05, 'offset without the integrator');
  // trajectory: cruise at the velocity limit halfway through the move, standing still in the dwell
  const tq = h.run('traj', null, { s: 0.3, v: 1, a: 20, j: 1000, dw: 0.1 }), T = TK._anims.traj, Tc = parse(tq.sub['Move time'].split('dwell ')[1]);
  const mid = T.label((parse(tq.ro['Move time']) / 2 / Tc) * T.dur);
  assert.match(mid, /Constant velocity/); near(after(mid, 'v = '), 1, 1e-3, 'cruise velocity');
  const end = T.label(T.dur); assert.match(end, /Dwell/); near(after(end, 'v = ') + 1, 1, 1e-6, 'stopped');
  // bridge: the ripple at 50 % duty is the readout ripple
  for (const topo of ['full', 'half']) {
    const q = h.run('pwm', 0, { topo }), lab = TK._anims.pwm.label(6.2);
    assert.match(lab, /duty 50\.0 %/);
    near(after(lab, 'ripple '), parse(q.ro['Inductor ripple (p-p)']), 1e-3, 'ripple p-p at 50 % duty');
  }
  // coil: full force at a quarter cycle with zero velocity; full velocity (the input) half a quarter before
  h.run('lorentz', null, { F: 50, vel: 0.5 }); const Lz = TK._anims.lorentz;
  near(after(Lz.label(0.5), 'F = '), 50, 1e-3, 'peak force'); near(after(Lz.label(0.5), 'v = ') + 1, 1, 1e-6, 'v = 0 at peak force');
  near(-after(Lz.label(0), 'v = '), 0.5, 1e-3, 'peak velocity is the input');
  // Monte Carlo: after the last sample, the running yield is the readout
  const rq = h.run('robust', 'Worst-case'), R = TK._anims.robust, rl = R.label(R.dur);
  assert.match(rl, /^600 of 600 samples/);
  near(after(rl, 'samples · ') + 1, parse(rq.ro['Meet the requirements']) + 1, 1e-6, 'yield');
});

test('Animations: skyhook vs passive isolation, reluctance pull-in at ⅔ of the gap, piezo load line, error budget build-up', () => {
  const after = (lab, key) => parse(lab.split(key)[1].split(/ · |, /)[0]);
  // isolation: near 10 Hz the skyhook payload moves as the readout says, and above 3·f₀ skyhook always beats the passive damper
  const iq = h.run('vib', 0), V = TK._anims.vib;
  const ip = Array.from({ length: 1201 }, (_, i) => { const l = V.label((i / 1200) * V.dur); return { f: parse(l.split(' · ')[0]), pa: after(l, 'payload moves '), sk: after(l, 'damper, ') }; });
  const at10 = ip.reduce((a, b) => (Math.abs(Math.log(b.f / 10)) < Math.abs(Math.log(a.f / 10)) ? b : a));
  near(at10.sk, parse(iq.ro['Transmissibility @ 10 Hz']), 0.03, 'skyhook payload at 10 Hz');
  assert.ok(ip.filter((p) => p.f > 3).every((p) => p.sk < p.pa), 'skyhook isolates better above 3·f₀');
  // reluctance: on the way up the armature pulls in at 1.5 × the current, after closing to about two thirds of the gap;
  // it lets go only at a much lower current on the way down
  h.run('reluct', 0, {}); const R = TK._anims.reluct, g = 2e-4, I = 0.5;
  const rp = Array.from({ length: 1801 }, (_, i) => { const t = (i / 1800) * R.dur, l = R.label(t); return { t, i: after(l, 'I = '), x: after(l, 'gap '), s: /Pulled in/.test(l) ? 'in' : /Held/.test(l) ? 'held' : 'open' }; });
  const k1 = rp.findIndex((p) => p.s === 'in');
  near(rp[k1].i, 1.5 * I, 0.02, 'pull-in current');
  near(rp[k1 - 1].x, (2 * g) / 3, 0.04, 'last stable gap ≈ ⅔ g');
  const rel = rp.findIndex((p, j) => j > k1 && p.s === 'open');
  assert.ok(rel > 0 && rp[rel].i < 0.6 * rp[k1].i, 'release far below the pull-in current');
  // piezo: at full voltage the stroke and the load force are those of the readouts
  const pq = h.run('piezo', null, { kL: 10 }), Pz = TK._anims.piezo, top = Pz.label(2);
  near(after(top, 'stroke '), parse(pq.ro['Stroke under load']), 1e-3, 'stroke under load');
  near(after(top, 'force on the load '), 10e6 * parse(pq.ro['Stroke under load']), 2e-3, 'force = k_L · stroke');
  // error budget: at the top frequency the stack holds the total variance
  const dq = h.run('deb'), D = TK._anims.deb, end = D.label(D.dur);
  near(after(end, 'σ = '), parse(dq.ro['Total σ (RMS)']), 2e-3, 'σ at the end');
  assert.match(end, /100 % of the total variance/);
});

test('Error budget: slow drift from the Thermal and Plate modules, over the window 1/f₀', () => {
  const rowsOf = (p2, p1 = 1) => ({ 'mtk:deb-rows': JSON.stringify([{ on: true, name: 'drift', type: 'qs', p1, p2 }]) });
  const sig = (hh, over) => parse(hh.run('deb', null, over).ro['Total σ (RMS)']);
  // heat load: in a 1 s window right after switch-on the rod drifts as a ramp at the initial rate, σ = rate·T/√12
  const a = load(rowsOf('thermal')), rate = parse(a.run('thermal').ro['Initial drift rate']);
  near(sig(a, { f0: 1 }), (rate * 1) / Math.sqrt(12), 0.02, 'ramp in a short window');
  // longer windows see more of the drift, never more than the final value
  const s1 = sig(a, { f0: 0.01 }), s2 = sig(a, { f0: 0.001 }), ss = parse(a.run('thermal').ro['Drift from the heat load']);
  assert.ok(s2 > s1 && s2 < ss / 2, 'grows with the window, bounded by the final drift');
  // the scale factor multiplies the drift
  near(sig(load(rowsOf('thermal', 0.25)), { f0: 1 }), (0.25 * rate) / Math.sqrt(12), 0.02, 'scale to the point of interest');
  // air swing with many periods in the window: σ = amplitude/√2
  const b = load(rowsOf('air')), amp = parse(b.run('thermal', null, { per: 1 }).ro['Drift from air swing']);
  near(sig(b, { f0: 1e-3 }), amp / Math.SQRT2, 0.02, 'periodic swing');
  // plate: the drift between A and B grows with the window, below its steady value
  const c = load(rowsOf('plate')), dP = parse(c.run('plate').ro['Drift between A and B']), p1 = sig(c, { f0: 0.01 }), p2 = sig(c, { f0: 0.001 });
  assert.ok(p2 > p1 && p2 < dP, 'plate drift in the window');
  // the module follows the thermal inputs, and a share link carries them along
  const d = load(rowsOf('thermal')); d.run('thermal', null, { P: 2 }); const sA = sig(d, { f0: 1 });
  d.run('thermal', null, { P: 4 }); near(sig(d, { f0: 1 }), 2 * sA, 0.01, 'twice the heat, twice the drift');
  const link = d.TK.shareHash('deb'), e = load({}); e.TK.shareApply(link);
  assert.equal(e.TK.store.get('thermal').P, 4, 'share link carries the thermal inputs');
});

test('Tolerance analysis: notch detuning and coefficient word length', () => {
  const base = { n: 120, dist: 'u', seed: 5, tm: 0, tk: 0, tz: 0, tf: 0, tdl: 0, tg: 0, pmMin: 30, msMax: 8 };
  // notch on (collocated preset): a detuned notch is a parameter of its own, and only then
  h.run('pid', 3);
  assert.ok(!TK.robustRun({ ...base, tn: 0 }).ps.some((p) => p.id === 'fn'));
  const N = TK.robustRun({ ...base, tn: 20 }), ni = N.ps.findIndex((p) => p.id === 'fn');
  assert.ok(ni >= 0, 'notch parameter');
  const s0 = N.samples.reduce((a, s) => (Math.abs(s.e[ni]) < Math.abs(a.e[ni]) ? s : a));
  near(s0.ms, N.nom.ms, 0.01, 'a sample with the notch nearly in place matches the nominal loop');
  assert.ok(Math.max(...N.samples.map((s) => s.ms)) > N.nom.ms + 0.1, 'a detuned notch raises the |S| peak');
  h.run('pid', 0, { notch: 'off' });
  assert.ok(!TK.robustRun({ ...base, tn: 20 }).ps.some((p) => p.id === 'fn'), 'no notch, no notch tolerance');
  // word length: exact coefficients change nothing, 24 bits next to nothing, 12 bits at a high sample rate cost phase
  h.run('pid', 0, { fsd: 1e5 });
  const ex = TK.robustRun({ ...base, wl: '0' }), w24 = TK.robustRun({ ...base, wl: '24' }), w12 = TK.robustRun({ ...base, wl: '12' });
  assert.equal(ex.qInfo, null);
  assert.ok(Math.abs(w24.nom.pm - ex.nom.pm) < 0.5, '24 bits: a fraction of a degree');
  assert.ok(w12.nom.pm < ex.nom.pm - 5, `12-bit at 100 kHz loses phase (${w12.nom.pm} vs ${ex.nom.pm})`);
  assert.ok(Math.abs(w12.qInfo.deg) > 5, 'and the readout says so');
  // 'as exported' follows the PID designer's filter structure
  h.run('pid', 0, { impl: 'q16' });
  assert.equal(TK.robustRun({ ...base, wl: 'pid' }).qInfo.bits, 16);
  const r = h.run('robust', 3);
  assert.ok(r.ro['16-bit coefficients'], 'readout on the page');
});

test('Plate: two sources add up, the grid model agrees with the series, and a hole insulates', () => {
  const base = h.values('plate', 0);
  const M = (o) => TK.plateModel({ ...base, ...o });
  // superposition: the drift of two sources is the sum of their drifts (series)
  const one = M({ P: 5, P2: 0 }).dSS, two = M({ P: 0.0, P2: 3, x2: 320, y2: 230 }).dSS, both = M({ P: 5, P2: 3, x2: 320, y2: 230 });
  near(both.dSS, one + two, 1e-6, 'superposition');
  near(both.Ptot, 8, 1e-12, 'total heat');
  // the grid model (free edges off, but a 1 mm hole in a corner forces it) gives the same drift within a few per cent
  const fd = M({ P: 5, P2: 3, x2: 320, y2: 230, hd: 1, hx: 5, hy: 5 });
  assert.ok(fd.useFD);
  near(fd.dSS, both.dSS, 0.04, 'grid vs series, two sources');
  // a hole between the source and the line A–B blocks the heat path: the source gets hotter
  const solid = M({ hd: 1, hx: 5, hy: 5 }), wall = M({ hd: 90, hx: 100, hy: 160 });
  assert.ok(wall.Tpk > solid.Tpk * 1.05, `blocked path raises the peak (${wall.Tpk} vs ${solid.Tpk})`);
  // inside the hole the line integral uses the rim temperature, and the field there is not drawn
  assert.ok(wall.holeMask.some((x) => x) && isFinite(wall.dSS));
  // a source that falls entirely inside the hole is left out and reported
  const r = h.run('plate', 0, { hd: 100, hx: 100, hy: 100, s: 20 });
  assert.ok(r.ro['Source in the hole'], 'warning readout');
  const pr = h.run('plate', 'Two sources');
  assert.match(pr.sub['Peak temperature rise'], /two sources, 8\.00\sW in total/);
});

test('Plate cut-outs: a list of round and rectangular ones, checked, shared and solved on the grid', () => {
  const base = h.values('plate', 0), M = (o) => TK.plateModel({ ...base, ...o });
  // the same round hole gives the same result as the hole inputs or as an entry in the list
  near(M({ cuts: 'o,190,225,70' }).dSS, M({ hd: 70, hx: 190, hy: 225 }).dSS, 1e-9, 'one hole, two ways to enter it');
  // a rectangle removes its own area of cells (within a cell row), and two cut-outs both count
  const R = M({ cuts: 'r,200,150,100,75;o,60,240,50' }), n = R.holeMask.reduce((x, y) => x + y, 0) / R.holeMask.length;
  near(n, (100 * 75 + Math.PI * 625) / (400 * 300), 0.06, 'area of the cut-outs');
  // a slot between the source and the line A–B shields it; the source gets hotter
  const open = M({ cuts: 'o,5,5,1' }), slot = M({ cuts: 'r,160,150,10,240' });
  assert.ok(Math.abs(slot.dSS) < 0.6 * open.dSS && slot.Tpk > open.Tpk, `thermal barrier (${slot.dSS} vs ${open.dSS})`);
  assert.equal(open.tiny, 1, 'a cut-out smaller than a cell is reported');
  // a part cut off from the frame without heat transfer to the air still gives finite numbers
  assert.ok(isFinite(M({ h: 0, cuts: 'r,200,150,20,300' }).dSS) && isFinite(M({ cuts: 'r,200,150,5000,5000' }).dSS));
  // the string is checked like any other input and survives a share link
  assert.deepEqual([...TK.parseCuts('o,1,2,3;x,1;r,1,2,3;r,1,2,3,-4')].length, 1);
  assert.equal(TK.cleanInputs(TK.byId.plate, { cuts: 'o,1,2,3"><script>' }).clean.cuts, undefined);
  const a = load(); a.run('plate', null, { cuts: 'r,200,150,100,75;o,60,240,50' });
  const b = load(); b.TK.shareApply(a.TK.shareHash('plate'));
  assert.equal(b.TK.store.get('plate').cuts, 'r,200,150,100,75;o,60,240,50');
  assert.match(b.TK.inputsSummary('plate'), /▭ 100 × 75 @ 200, 150 mm; ⌀ 50 @ 60, 240 mm/);
});

test('Plate: switching sources match the exact periodic solution mode by mode', () => {
  const base = h.values('plate', 0), M = (o) => TK.plateModel({ ...base, ...o }), per = 120, D = 0.4;
  const S = M({ P: 10, du1: 100 * D, per1: per }), F = TK.plateField(TK.thermalMat('al'), { a: 0.4, b: 0.3, t: 0.02, h: 5, src: [{ P: 10, x0: 0.1, y0: 0.1, s: 0.04 }] }), LI = F.lineInt([0.2, 0.15], [0.35, 0.15]);
  const exact = (x) => { let d = 0; F.A.forEach((row, m) => row.forEach((A, n) => { const tau = F.tau[m][n], on = Math.exp((-D * per) / tau), off = Math.exp((-(1 - D) * per) / tau), x0 = (off * (1 - on)) / (1 - on * off), x1 = 1 - (1 - x0) * on; d += A * LI.I[m][n] * (x < D * per ? 1 - (1 - x0) * Math.exp(-x / tau) : x1 * Math.exp(-(x - D * per) / tau)); })); return d * TK.thermalMat('al').alpha; };
  for (const x of [0, 12, 48, 60, 90]) assert.ok(Math.abs(S.sw.drift[S.sw.tc.indexOf(x)] - exact(x)) < 0.005 * S.sw.ripple, `periodic drift at ${x} s`);
  near(S.dSS, D * M({ P: 10 }).dSS, 1e-9, 'the average follows the average heat');
  // from a cold start: the first on-time is the plain step response, and many cycles later the average is reached
  near(S.driftCurve([20])[0], M({ P: 10 }).driftCurve([20])[0], 1e-3, 'first on-time');
  const late = S.driftCurve(Array.from({ length: 240 }, (_, i) => 1e5 + i * 0.5)); near(late.reduce((x, y) => x + y, 0) / 240, S.dSS, 0.005, 'mean after many cycles');
  // the grid model gives the same ripple, a fast period hardly any, two periods add up
  near(M({ P: 10, du1: 40, per1: per, cuts: 'o,3,3,1' }).sw.ripple, S.sw.ripple, 0.03, 'grid vs series');
  assert.ok(M({ P: 10, du1: 40, per1: 5 }).sw.ripple < 0.02 * S.sw.ripple, 'fast switching is filtered');
  const two = M({ P: 10, du1: 40, per1: per, P2: 3, du2: 30, per2: 77 }), alone = M({ P: 0, P2: 3, du2: 30, per2: 77 });
  near(two.sw.ripple, S.sw.ripple + alone.sw.ripple, 1e-3, 'ripples of two periods add');
  // animation: the cycle view starts at the drift of the plot
  h.run('plate', 'Heater with a thermostat'); const A = TK._anims.plate;
  assert.ok(A.modes.some((m) => m[0] === 'cyc')); assert.match(A.label(0, 'cyc'), /into the cycle/);
  h.run('plate', 0); assert.equal(TK._anims.plate.modes.length, 0, 'no cycle view without switching');
});

test('Error budget: measured spectra', () => {
  const sig = (r, over) => { const g = load({ 'mtk:deb-rows': JSON.stringify([{ on: true, name: 'x', p1: 1, p2: '', ...r }]) }); g.run('pid'); return parse(g.run('deb', null, over).ro['Total σ (RMS)']); };
  const psd = (o) => ({ type: 'psd', p2: 'asd', shape: 'none', ...o });
  near(sig(psd({ data: '1 1e-9\n101 1e-9' })), 1e-8, 5e-3, 'flat ASD over 100 Hz');
  near(sig(psd({ p2: 'psd', data: '1 1e-18\n101 1e-18' })), 1e-8, 5e-3, 'the same as a PSD');
  near(sig(psd({ p1: 1e-9, data: '1 1\n101 1' })), 1e-8, 5e-3, 'scale from nm');
  near(sig(psd({ p2: 'aasd', data: 'f;a\n1,0;1e-6\n10;1e-6' })), Math.sqrt((1e-12 / (2 * Math.PI) ** 4) * (1 - 1e-3) / 3), 1e-2, 'acceleration to displacement, decimal comma, header');
  near(sig(psd({ shape: 'S', data: '0.5 1e-10\n500 1e-10' }), { f0: 1, f1: 400 }), sig({ type: 'pidS', p1: 1e-10 }, { f0: 1, f1: 400 }), 5e-3, 'the loop shapes data like the built-in source');
  assert.equal(sig(psd({ data: '' })), 0);
  // condensing keeps the variance, also with narrow peaks
  const rows = Array.from({ length: 4096 }, (_, i) => [(i + 1) * 0.25, (1 + (i % 97 === 0) * 300) / (i + 20)]), c = TK.condenseSpectrum(rows, false);
  const vr = (r) => r.reduce((s, x, i) => (i ? s + ((x[1] ** 2 + r[i - 1][1] ** 2) / 2) * (x[0] - r[i - 1][0]) : 0), 0);
  assert.ok(c.length <= 300); near(vr(c), vr(rows), 5e-3, 'variance of the condensed spectrum');
  // the share link carries the data, and the loop when it shapes them
  const g = load({ 'mtk:deb-rows': JSON.stringify([{ on: true, name: 'x', p1: 1, ...psd({ shape: 'S', data: '1 1e-9\n9 1e-9' }) }]) }); g.run('pid', null, { fc: 77 });
  const e = load(); e.TK.shareApply(g.TK.shareHash('deb')); assert.equal(e.TK.store.get('pid').fc, 77); assert.match(e.TK.store.get('deb-rows')[0].data, /9 1e-9/);
});

test('Tolerance analysis: one payload moves the mass and the mode frequencies together', () => {
  const base = { n: 60, dist: 'u', seed: 3, tm: 0, tk: 0, tz: 0, tf: 0, tdl: 0, tg: 0, pmMin: 30, msMax: 8 };
  // two-body plant with both masses scaled = modal sum with mass, modal mass and frequency scaled
  const v = { m: 2, m2: 0.5, k12: 1e6, _modes: [[600, 0.02, 8]] }; TK.payload(v, 0.44, 1);
  near(v._modes[0][0], 500, 1e-9, 'f ∝ 1/√1.44'); near(v._modes[0][2], 8 * 1.44, 1e-9, 'modal mass'); near(v.m2, 0.72, 1e-9, 'second mass');
  const w = { m: 2, m2: 0.5, _modes: [[600, 0.02, 8]] }; TK.payload(w, 0.44, 0); assert.equal(w._modes[0][0], 600, 'payload at a node'); near(w.m, 2.88, 1e-9, 'mass');
  // on a plain mass it is the same as the mass tolerance
  h.run('pid', 1);
  const a = TK.robustRun({ ...base, tp: 30 }), b = TK.robustRun({ ...base, tm: 30 });
  near(a.samples[7].pm, b.samples[7].pm, 1e-9, 'mass only');
  assert.equal(b.sweep, null); assert.equal(a.sweep.length, 41); near(a.sweep[20].pm, a.nom.pm, 1e-9, 'sweep passes through the nominal loop');
  h.run('pid', 'Multi-mode'); const c = TK.robustRun({ ...base, tp: 40 });
  assert.equal(c.ps.length, 1, 'one linked parameter'); assert.ok(h.run('robust', 'Changing payload').ro['Meet the requirements']);
});

test('Experiments: every one changes its readout as the answer says', () => {
  const g = load(), T = g.TK;
  assert.deepEqual(T.groups.flatMap((x) => [...x.ids]).sort(), T.modules.map((m) => m.id).sort(), 'every module is in one group');
  for (const m of T.modules) {
    const L = T.learn[m.id], ids = m.inputs.map((d) => d.id);
    assert.ok(L && L.idea && L.tries.length && L.next.every((i) => T.byId[i] && i !== m.id), m.id);
    assert.ok(T.art(m.id).length > 200, `picture for ${m.id}`);
    for (const x of L.tries) {
      assert.ok(Object.keys(x.set).every((k) => ids.includes(k)), `${m.id}: ${x.q}`);
      const [ka, kb] = Array.isArray(x.ro) ? x.ro : [x.ro, x.ro], a = T.roOf(m.id, {})[ka], b = T.roOf(m.id, x.set)[kb];
      assert.ok(a && b, `${m.id}: readout ${ka}`);
      if (x.x) near(parse(b.replace('≲', '')) / parse(a.replace('≲', '')), x.x, 0.02, `${m.id}: ${x.q}`);
      else assert.notEqual(a, b, `${m.id}: ${x.q}`);
    }
  }
  assert.ok(parse(T.roOf('thermal', { mat: 'al' })['Drift from the heat load']) < parse(T.roOf('thermal', {})['Drift from the heat load']), 'aluminium drifts less');
});

test('Worked example: the seven steps fit together', () => {
  const T = load().TK, r = Object.fromEntries(T.path.map((s) => [s.id, T.roOf(s.id, s.set)])), set = Object.fromEntries(T.path.map((s) => [s.id, s.set]));
  for (const s of T.path) for (const k of s.ro) assert.ok(r[s.id][k], `${s.id}: ${k}`);
  near(set.lorentz.F, parse(r.traj['RMS force (cycle)']), 0.01, 'the motor is sized for the RMS force');
  const peak = T.roOf('lorentz', { ...set.lorentz, F: parse(r.traj['Peak force m·a']) });
  assert.ok(parse(peak['Voltage needed']) < set.lorentz.Vs, 'the supply also covers the peak force');
  assert.ok(parse(r.lorentz['Heat at F']) < set.lorentz.Pmax);
  assert.ok(set.pid.fc < parse(r.modes['Safe crossover (non-coll.)'].replace('≲', '')), 'crossover below the safe limit');
  near(360 * set.pid.fc * set.pid.td, parse(r.digital['Phase lost at f_c']), 0.01, 'the PID step uses the delay of the sampling step');
  assert.ok(parse(r.pid['Phase margin']) > 40);
});

test('Hero: settling time and phase margin against bandwidth', () => {
  const T = load().TK, s = (f) => T.heroSim(f);
  assert.equal(s(80).settled, false, 'too slow at 80 Hz');
  assert.ok(s(240).settled && s(400).tSettle < s(240).tSettle, 'faster control settles sooner');
  assert.ok(s(240).pm > 38, 'the recommended range keeps a sound margin');
  near(s(120).pm - s(400).pm, 360 * 280 * T.heroCfg.td, 0.03, 'the delay costs phase in proportion to the bandwidth');
  assert.equal(s(860).stable, false, 'unstable at 860 Hz');
  assert.match(T.heroVerdict(s(240)), /good compromise/); assert.match(T.heroVerdict(s(500)), /nervous/);
});

test('New animations: slew limit, warming bar, Abbe error', () => {
  const g = load(), T = g.TK;
  near(Math.max(...T.slewed(0.8)), 1, 0.01, 'below the full-power bandwidth nothing is lost');
  near(Math.max(...T.slewed(3)), Math.PI / 2 / 3, 0.02, 'far above it a triangle of amplitude SR/4f');
  // the area under the temperature profile times alpha is the drift, at any time and with side losses
  const { M, r } = T.thermalCalc(g.values('thermal'));
  for (const mf of [0, 4]) for (const t of [600, 5000]) {
    let a = 0; const n = 2000; for (let i = 0; i < n; i++) a += T.thermalProfile(M, 0.5, r.A, r.L, ((i + 0.5) / n) * r.L, t, mf) * (r.L / n);
    near(M.alpha * a, T.thermalDrift(M, 0.5, r.A, r.L, t, mf), 0.01, 'profile and drift agree');
  }
  for (const id of ['opamp', 'thermal', 'quick']) { g.run(id); assert.equal(T._anims[id].modes.length, 2, id); }
});
