/* Module: vibration isolation & balance mass (Ch. 9.2, 3.2.4) */
{
  const { TAU, C } = TK;
  const VC = [['vca', 'VC-A · 50 µm/s', 50], ['vcb', 'VC-B · 25 µm/s', 25], ['vcc', 'VC-C · 12.5 µm/s', 12.5], ['vcd', 'VC-D · 6.25 µm/s', 6.25], ['vce', 'VC-E · 3.12 µm/s', 3.12], ['off', 'ISO office · 400 µm/s', 400], ['wk', 'Workshop · 800 µm/s', 800]];
  const bands = Array.from({ length: 21 }, (_, i) => Math.pow(10, i / 10)); // 1 … 100 Hz third octaves
  TK.register({
    id: 'vib', short: 'Isolation', title: 'Vibration isolation and balance masses', area: 'Dynamics', chapter: '9.2',
    blurb: 'Soft isolation with skyhook damping, an internal mode of the isolated frame, floor vibration criteria, and balance-mass stroke and frame forces.',
    lede: 'A precision machine has two lines of defence. A soft isolation system keeps floor vibration out, and balance masses absorb the reaction forces of its own fast stages. Damping the isolator with a passive damper undoes part of the isolation. Skyhook damping does not.',
    inputs: [
      { id: 'M', label: 'Isolated mass', unit: 'kg', value: 2500, min: 1, max: 1e5, log: true, group: 'Isolation (floor → frame → payload)' },
      { id: 'f0', label: 'Isolator frequency', unit: 'Hz', value: 1, min: 0.2, max: 30, log: true },
      { id: 'zp', label: 'Passive damping ζ', unit: '', value: 0.02, min: 0, max: 1 },
      { id: 'zs', label: 'Skyhook damping ζ', unit: '', value: 0.3, min: 0, max: 2 },
      { id: 'mu', label: 'Payload fraction (e.g. lens)', unit: '', value: 0.3, min: 0.01, max: 0.9 },
      { id: 'fi', label: 'Internal mode of payload', unit: 'Hz', value: 60, min: 2, max: 1000, log: true },
      { id: 'Qi', label: 'Internal mode Q', unit: '', value: 20, min: 1, max: 500, log: true },
      { id: 'vc', label: 'Floor vibration level (flat)', type: 'select', value: 'vcc', options: VC.map((c) => [c[0], c[1]]) },
      { id: 'req', label: 'Payload requirement', type: 'select', value: 'vce', options: VC.map((c) => [c[0], c[1]]) },
      { id: 'ms', label: 'Stage mass', unit: 'kg', value: 80, min: 0.1, max: 1000, log: true, group: 'Balance mass' },
      { id: 'mb', label: 'Balance mass', unit: 'kg', value: 500, min: 1, max: 1e4, log: true },
      { id: 'st', label: 'Stage stroke', unit: 'm', value: 0.3, min: 1e-3, max: 2, log: true },
      { id: 'acc', label: 'Stage acceleration', unit: 'm/s²', value: 30, min: 0.1, max: 300, log: true },
      { id: 'fb', label: 'Balance-mass centring frequency', unit: 'Hz', value: 0.3, min: 0.01, max: 10, log: true },
      { id: 'fm', label: 'Move repetition frequency', unit: 'Hz', value: 5, min: 0.1, max: 100, log: true },
    ],
    presets: [
      { name: 'Book: 2500 kg metrology frame on 1 Hz air mounts', values: { M: 2500, f0: 1, zp: 0.02, zs: 0.3, mu: 0.3, fi: 60, vc: 'vcc', req: 'vce', ms: 80, mb: 500 } },
      { name: 'Passive damping only (rubber-like)', values: { zp: 0.3, zs: 0 } },
      { name: 'Benchtop: 50 kg on 4 Hz elastomers', values: { M: 50, f0: 4, zp: 0.1, zs: 0, mu: 0.2, fi: 150, vc: 'vca', req: 'vcc' } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="fig" id="vb-t"></div></div><div class="card"><div class="fig" id="vb-v"></div></div></div>
      <div class="grid2"><div class="card"><div class="fig" id="vb-f"></div></div><div class="card"><h3>Balance mass in one picture</h3><div class="schem" style="border:0;padding:0"><svg viewBox="0 0 420 170" role="img" aria-label="Stage and balance mass pushed apart by the same actuator force" id="vb-bm"></svg></div><p class="note" id="vb-bmn"></p></div></div>`,
    explain: `<div><h2>Skyhook: damping without a connection to the floor</h2><p>A passive damper between floor and frame damps the 1 Hz resonance. Above it, the same damper passes floor velocity into the frame and the roll-off falls from −2 to −1. Skyhook damping measures the frame's absolute velocity (with a geophone or an integrated accelerometer) and applies a force against it with a Lorentz actuator. The frame is damped as if it hung from a fixed point in the sky, and the high-frequency roll-off stays −2.</p>
      <div class="eq"><div data-tex="T_{passive}=\\frac{c_ps+k}{Ms^2+c_ps+k},\\qquad T_{skyhook}=\\frac{k}{Ms^2+c_ss+k}"></div>
      <div data-tex="x_{bm}=\\frac{m_s}{m_{b}}x_s,\\qquad \\frac{F_{frame}}{F_{act}}=\\frac{k_b}{m_bs^2+k_b}\\approx\\Big(\\frac{f_b}{f}\\Big)^2"></div></div>
      <p>An internal mode of the payload (the lens on its frame) adds a resonance that the isolator does not suppress. Keep it high and well damped.</p></div>
      <div><h3>Design hints</h3><ul><li>Static sag is g/ω₀² (25 cm at 1 Hz). Air mounts with level control give low stiffness without the sag.</li><li>A heavier balance mass means less travel, but needs more space and air-bearing area. In the book's example, 80 kg of stage needs about 500 kg of balance mass.</li><li>The motor stroke grows by (1 + m<sub>s</sub>/m<sub>b</sub>), and so does the back-EMF voltage.</li><li>Apply forces through the centre of mass. Any offset turns reaction forces into torques that rock the frame.</li><li>Vibration criteria (VC) are RMS velocities per one-third-octave band. The curves are flat from 8 to 80 Hz and constant-acceleration below 8 Hz. This tool applies that shape to the requirement. The floor is modelled as a flat velocity level, which is realistic for a fab floor (VC-C or VC-D).</li></ul><p class="ref-tag">Book: 9.2.1 (balance masses), 9.2.2 (vibration isolation, skyhook damping), 9.2.2.1 (eigendynamics of sensitive parts), 3.2.4 (transmissibility).</p></div>`,
    update(v, el) {
      const w0 = TAU * v.f0, k = v.M * w0 * w0, cp = 2 * v.zp * Math.sqrt(k * v.M), cs = 2 * v.zs * Math.sqrt(k * v.M);
      const M2 = v.M * v.mu, M1 = v.M - M2, wi = TAU * v.fi, ki = M2 * wi * wi, ci = (M2 * wi) / v.Qi;
      const Tf = (w, csky, cpas) => {
        const s = [0, w], s2 = [-w * w, 0];
        const zi = [ki, ci * w], R = C.div(zi, C.add(C.scale(s2, M2), zi));
        const lhs = C.add(C.add(C.scale(s2, M1), [k, (cpas + csky) * w]), C.mul(zi, C.sub([1, 0], R)));
        const T1 = C.div([k, cpas * w], lhs);
        return { T1, T2: C.mul(T1, R) };
      };
      const f = TK.logspace(0.1, 300, 700);
      const T2a = f.map((x) => C.abs(Tf(TAU * x, cs, cp).T2)), T2p = f.map((x) => C.abs(Tf(TAU * x, 0, cs + cp).T2)), T1a = f.map((x) => C.abs(Tf(TAU * x, cs, cp).T1));
      const vf = (VC.find((c) => c[0] === v.vc) || VC[0])[2] * 1e-6, vr = (VC.find((c) => c[0] === v.req) || VC[0])[2] * 1e-6;
      const shape = (fb) => Math.max(1, 8 / fb); // VC curves: constant acceleration below 8 Hz
      const vfl = bands.map(() => vf), vrq = bands.map((fb) => vr * shape(fb));
      const vp = bands.map((fb, i) => vfl[i] * C.abs(Tf(TAU * fb, cs, cp).T2));
      const rat = vp.map((x, i) => x / vrq[i]), jw = rat.indexOf(Math.max(...rat)), worst = vp[jw], worstF = bands[jw];
      const xrms = Math.sqrt(vp.reduce((s, x, i) => s + (x / (TAU * bands[i])) ** 2, 0));
      const T10 = C.abs(Tf(TAU * 10, cs, cp).T2), sag = 9.81 / (w0 * w0);
      const xbm = (v.ms / v.mb) * v.st, Fr = v.ms * v.acc, wb = TAU * v.fb, kb = v.mb * wb * wb;
      const ratio = (fx) => kb / Math.abs(kb - v.mb * (TAU * fx) ** 2);
      const Ff = Fr * ratio(v.fm);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Payload vs requirement (worst band)', value: TK.num(rat[jw], 3) + '×', big: true, sub: `${TK.si(worst, 'm/s')} at ${TK.si(worstF, 'Hz')}, allowed ${TK.si(vrq[jw], 'm/s')}`, warn: rat[jw] > 1, ok: rat[jw] <= 1 },
        { label: 'Transmissibility @ 10 Hz', value: TK.num(T10, 3), sub: `${TK.num(20 * Math.log10(T10), 3)} dB` },
        { label: 'Payload displacement', value: TK.si(xrms, 'm'), sub: 'RMS, 1–100 Hz' },
        { label: 'Static sag (spring)', value: TK.si(sag, 'm'), sub: `k = ${TK.si(k, 'N/m')}` },
        { label: 'Balance-mass travel', value: TK.si(xbm, 'm'), sub: `motor stroke ${TK.si(v.st + xbm, 'm')}` },
        { label: 'Reaction force', value: TK.si(Fr, 'N'), sub: 'to the frame without a balance mass' },
        { label: 'Force into frame', value: TK.si(Ff, 'N'), sub: `with balance mass at ${TK.si(v.fm, 'Hz')}`, ok: Ff < Fr / 100 },
      ]);
      TK.plot(el.querySelector('#vb-t'), {
        title: 'Transmissibility floor → payload', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: '|x / x_floor|', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yr: [1e-6, 30],
        series: [{ x: f, y: T2a, name: 'payload, skyhook', color: 'var(--s3)' }, { x: f, y: T1a, name: 'frame, skyhook', color: 'var(--s4)', width: 1.3 }, { x: f, y: T2p, name: 'payload, same damping passive', color: 'var(--s2)', dash: '6 3' }],
        hlines: [{ y: 1 }], vlines: [{ x: v.f0, label: 'f₀' }, { x: v.fi, label: 'internal' }],
      });
      TK.plot(el.querySelector('#vb-v'), {
        title: 'One-third-octave velocity: floor vs payload', xlog: true, ylog: true, xlabel: 'Band centre [Hz]', ylabel: 'RMS velocity [m/s]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.si(y, 'm/s'),
        series: [{ x: bands, y: vfl, name: 'floor', color: 'var(--s4)' }, { x: bands, y: vp, name: 'payload', color: 'var(--s3)' }, { x: bands, y: vrq, name: 'requirement', color: 'var(--s2)', dash: '5 4' }],
        points: [{ x: worstF, y: worst }],
      });
      const fF = TK.logspace(v.fb / 10, 200, 300);
      TK.plot(el.querySelector('#vb-f'), {
        title: 'Reaction force reaching the frame', xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'F_frame / F_actuator', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'),
        series: [{ x: fF, y: fF.map(() => 1), name: 'stator on frame', color: 'var(--s2)', dash: '5 4' }, { x: fF, y: fF.map(ratio), name: 'with balance mass', color: 'var(--s3)' }],
        vlines: [{ x: v.fb, label: 'f_b' }, { x: v.fm, label: 'moves' }],
      });
      const ls = Math.max(18, Math.min(120, 130 * Math.sqrt(v.ms / v.mb))), lb = 130;
      el.querySelector('#vb-bm').innerHTML = TK.tHTML(`<line x1="10" y1="150" x2="410" y2="150" class="s-ink"/>
        <rect x="40" y="95" width="340" height="50" rx="6" class="f-body"/><text x="210" y="126" text-anchor="middle">balance mass ${TK.esc(TK.si(v.mb, 'kg'))}</text>
        <rect x="${210 - ls / 2}" y="${90 - ls * 0.45}" width="${ls}" height="${ls * 0.45}" rx="5" class="f-body" style="fill:var(--acc);fill-opacity:.25"/><text x="210" y="${84 - ls * 0.45}" text-anchor="middle">stage ${TK.esc(TK.si(v.ms, 'kg'))}</text>
        <line x1="${210 + ls / 2 + 6}" y1="${90 - ls * 0.22}" x2="${300}" y2="${90 - ls * 0.22}" class="s-acc"/><path d="M300 ${90 - ls * 0.22} l-10 -6 v12z" class="f-acc"/><text x="306" y="${94 - ls * 0.22}">F</text>
        <line x1="150" y1="120" x2="${150 - Math.max(12, 90 * v.ms / v.mb)}" y2="120" class="s-acc"/><path d="M${150 - Math.max(12, 90 * v.ms / v.mb)} 120 l10 -6 v12z" class="f-acc"/><text x="${140 - Math.max(12, 90 * v.ms / v.mb)}" y="112" text-anchor="end">F</text>`, true);
      el.querySelector('#vb-bmn').textContent = `The actuator pushes the stage and the balance mass apart with equal and opposite forces. Momentum stays inside the machine. The balance mass moves ${TK.num(v.mb / v.ms, 3)}× less than the stage: ${TK.si(xbm, 'm')} for a ${TK.si(v.st, 'm')} stroke.`;
    },
  });
}
