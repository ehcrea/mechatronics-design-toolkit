/* Learning layer around the modules: groups, card pictures, the main idea and "predict, then check" experiments of
   each module, the worked example, and the live hero of the overview page. Loaded after lib.js and the modules. */
{
  const { TAU, P, C } = TK;

  /* ---------- groups for the overview cards and the module menu ---------- */
  TK.groups = [
    { id: 'dyn', name: 'Dynamics', lead: 'How masses, springs and floors move', ids: ['msd', 'modes', 'vib'] },
    { id: 'ctl', name: 'Motion control', lead: 'How to make the stage go where you want', ids: ['traj', 'pid', 'digital', 'robust'] },
    { id: 'act', name: 'Actuators and electronics', lead: 'What pushes, and what drives it', ids: ['lorentz', 'reluct', 'piezo', 'pwm', 'opamp'] },
    { id: 'err', name: 'Measurement and errors', lead: 'What limits the last nanometres', ids: ['thermal', 'plate', 'quick', 'deb'] },
  ];
  TK.groupOf = (id) => TK.groups.find((g) => g.ids.includes(id));

  /* ---------- the main idea, the experiments and what to read next ----------
     tries: q = question, set = inputs changed from the defaults, ro = readout to compare (or [before, after] labels),
     a = answer. The tests run every experiment and check the ratio in x (after ÷ before). */
  TK.learn = {
    msd: { idea: 'Below resonance the spring holds the mass. Above resonance only its inertia does.', next: ['modes', 'vib', 'pid'], tries: [
      { q: 'You make the support four times stiffer. How much does the natural frequency rise?', set: { k: 40000 }, ro: 'Natural frequency f₀', x: 2, a: 'It only doubles. The natural frequency grows with the square root of k/m, so every factor of two costs a factor of four in stiffness.' },
      { q: 'You add ten times more damping to calm the resonance. Does less of the 50 Hz floor vibration get through?', set: { z: 0.5 }, ro: 'Transmissibility @ 50.0 Hz', x: 2.97, a: 'No, about three times more. Above resonance the damper is a second path from the floor to the mass. It calms the peak and spoils the isolation.' }] },
    modes: { idea: 'A stage is never one rigid mass. The first internal mode sets how fast the control can be.', next: ['pid', 'vib', 'robust'], tries: [
      { q: 'The total stays 3 kg, but you split it equally over the two bodies. What happens to the internal mode?', set: { m1: 1.5, m2: 1.5 }, ro: 'Internal mode f₀', x: 0.943, a: 'It drops to its lowest value for this link. An equal split gives the largest reduced mass. A light part on a heavy one resonates at a higher frequency.' },
      { q: 'You halve the mass of the second body. How much does the safe crossover gain?', set: { m2: 0.5 }, ro: 'Safe crossover (non-coll.)', x: 1.29, a: 'About 30 %. The reduced mass falls from 0.67 to 0.4 kg, and the frequency follows its square root.' }] },
    vib: { idea: 'A soft mount isolates well. Damping should act against a quiet reference, not against the shaking floor.', next: ['msd', 'deb', 'traj'], tries: [
      { q: 'The mounts go from 1 Hz to 0.5 Hz. How much less floor vibration comes through at 10 Hz?', set: { f0: 0.5 }, ro: 'Transmissibility @ 10 Hz', x: 0.29, a: 'More than three times less. The price is the sag under gravity: four times more, about a metre for a plain spring. That is why such soft mounts are air springs.' },
      { q: 'You replace the skyhook damping by the same amount of ordinary damping to the floor. What happens at 10 Hz?', set: { zp: 0.3, zs: 0 }, ro: 'Transmissibility @ 10 Hz', x: 5.6, a: 'More than five times as much vibration comes through. The resonance is just as calm, but the damper now carries floor motion to the frame.' }] },
    traj: { idea: 'A smooth setpoint excites less. Feedforward does the work, and feedback cleans up what is left.', next: ['lorentz', 'pid', 'vib'], tries: [
      { q: 'You allow twice the acceleration. How much shorter does the 300 mm move get?', set: { a: 40 }, ro: 'Move time', x: 0.982, a: 'Only about 2 %. The jerk limit keeps the stage from ever reaching the new acceleration, and most of the time is spent at constant velocity.' },
      { q: 'You allow twice the velocity instead. What does that do to the motor heat?', set: { v: 2 }, ro: 'Average motor heat', x: 2.73, a: 'The move takes 100 ms less, but the motor gets almost three times as hot, because it accelerates for a much larger part of the cycle.' }] },
    pid: { idea: 'Bandwidth is bought with phase. Every delay and every resonance takes some of it away.', next: ['digital', 'robust', 'deb'], tries: [
      { q: 'One millisecond of delay enters the loop. What is left of the phase margin?', set: { td: 1e-3 }, ro: 'Phase margin', x: 0.27, a: 'Only about 13°. A delay costs 360° × crossover frequency × delay: here 36° at 100 Hz.' },
      { q: 'You want twice the crossover frequency. How much more gain does the controller need?', set: { fc: 200 }, ro: 'Proportional gain k_p', x: 4, a: 'Four times more. Above its own resonance the plant is a pure mass, and the response of a mass falls with the square of the frequency.' }] },
    robust: { idea: 'A loop that works on paper must also work on the worst machine you ship.', next: ['pid', 'digital', 'modes'], tries: [
      { q: 'The moving mass can vary by ±40 %, for example with and without a payload. How far does the crossover spread?', set: { tm: 40 }, ro: 'Crossover, 5–95 %', a: 'Much further. A lighter stage crosses over at a higher frequency and a heavier one lower, so the controller has to keep its phase margin over the whole range.' },
      { q: 'The delay varies by up to 200 µs instead of 10 µs. What happens to the worst phase margins?', set: { tdl: 200 }, ro: 'Phase margin, 5th percentile', a: 'They lose a few degrees. Jitter in the timing costs phase, just like a fixed delay does.' }] },
    lorentz: { idea: 'Force is proportional to current, and heat to current squared. The magnet and the copper volume decide how good the motor is.', next: ['pwm', 'reluct', 'thermal'], tries: [
      { q: 'You ask for twice the force. How much more heat does the coil make?', set: { F: 100 }, ro: 'Heat at F', x: 4, a: 'Four times more. That is why peak forces are fine for a moment, and the RMS force over the cycle sizes the motor.' },
      { q: 'Same coil space, but twice the turns of thinner wire (R and L four times higher). Does the motor run cooler?', set: { N: 400, R: 16, L: 0.008 }, ro: 'Heat at F', x: 1, a: 'No, the heat is exactly the same. The number of turns only trades current against voltage. Cooler needs more copper or a stronger magnet.' }] },
    reluct: { idea: 'Iron pulls hard over small gaps, but only pulls, and it pulls harder the closer it gets.', next: ['lorentz', 'piezo', 'pwm'], tries: [
      { q: 'The gap doubles from 0.5 to 1 mm at the same current. What is left of the force?', set: { g: 1e-3 }, ro: 'Attraction force', x: 0.25, a: 'A quarter. The flux halves, and the force follows the square of the flux. Reluctance actuators belong at small gaps.' },
      { q: 'You halve the current. A plain magnet loses three quarters of its force. And the hybrid one?', set: { I: 1 }, ro: 'Hybrid force at I', x: 0.5, a: 'Exactly half. The permanent-magnet bias turns the square law into a straight line, and the control loop gets a constant gain.' }] },
    piezo: { idea: 'A piezo is a very stiff spring that you can stretch with voltage. The load stiffness takes part of the stroke.', next: ['reluct', 'opamp', 'modes'], tries: [
      { q: 'The load is as stiff as the stack itself (278 N/µm). How much stroke is left?', set: { kL: 278 }, ro: 'Stroke under load', x: 0.518, a: 'Half of the free stroke. The stack stretches the load spring and compresses itself by the same amount.' },
      { q: 'Layers of 50 µm instead of 100 µm, at the same voltage. The stroke doubles. What happens to the speed?', set: { t: 50 }, ro: 'Full-stroke f (current limit)', x: 0.25, a: 'It falls to a quarter. Twice as many layers, each with twice the capacitance, need four times the charge from the same amplifier.' }] },
    pwm: { idea: 'Switching is efficient but noisy. The output filter removes the ripple and must not ring itself.', next: ['lorentz', 'opamp', 'deb'], tries: [
      { q: 'You switch at 200 kHz instead of 100 kHz. What happens to the ripple current?', set: { fsw: 2e5 }, ro: 'Inductor ripple (p-p)', x: 0.5, a: 'It halves, because the inductor has only half the time to charge. The switching losses double, though: look at the loss breakdown.' },
      { q: 'You leave out the damping network to save two parts. What does the filter do at its corner frequency?', set: { zob: 'off' }, ro: 'Filter resonance peak', a: 'It rings with a tall peak. The amplifier would strongly amplify any control signal or noise near that frequency.' }] },
    opamp: { idea: 'Every filter in the sensor path costs phase at the crossover of the motion loop.', next: ['digital', 'pid', 'quick'], tries: [
      { q: 'You move the filter cut-off from 2 kHz to 10 kHz. How much phase does the loop get back?', set: { flp: 10000 }, ro: 'Phase cost at loop f_c', x: 0.2, a: 'More than 6°. Well below its cut-off a filter behaves like a small delay, and that delay shrinks in proportion to the cut-off frequency.' },
      { q: 'You ask for a gain of 100 instead of 10 from the same op-amp. What happens to the bandwidth?', set: { G: 100 }, ro: 'Stage bandwidth', x: 0.1, a: 'It falls to a tenth. Gain times bandwidth is a fixed budget. Two stages of ten are much faster than one stage of a hundred.' }] },
    deb: { idea: 'Add variances, not errors. The largest source decides, so work on that one first.', next: ['vib', 'thermal', 'pid'], tries: [
      { q: 'You count the error only from 10 Hz instead of 0.1 Hz upwards. Does the total get smaller?', set: { f0: 10 }, ro: 'Total 3σ', a: 'Compare the two values. If they hardly differ, your errors live at high frequencies and re-calibrating often will not help. If the total drops, slow drift matters and calibration pays off.' }] },
    thermal: { idea: 'With a local heat source, conducting the heat away counts as much as low expansion.', next: ['plate', 'deb', 'quick'], tries: [
      { q: 'Aluminium expands twice as much as steel. Does the heated bar also drift more in aluminium?', set: { mat: 'al' }, ro: 'Drift from the heat load', a: 'No, less. Aluminium conducts the heat away much better, so the bar stays cooler. For a heat load α/λ counts, and α alone does not.' },
      { q: 'The bar gets twice as long, with the same heat at its end. How much more does it drift?', set: { L: 600 }, ro: 'Drift from the heat load', x: 4, a: 'Four times more: the end gets twice as warm, and there is twice as much material to expand. Short metrology loops win twice.' }] },
    plate: { idea: 'Heat makes a local bump of temperature. Keep the measuring points away from it, or on equal terms with it.', next: ['thermal', 'deb', 'quick'], tries: [
      { q: 'The source gives twice the heat, but only half of the time, in cycles of 2 minutes. What happens to the average drift?', set: { P: 10, du1: 50, per1: 120 }, ro: 'Drift between A and B', x: 1, a: 'Nothing: the average heat is the same. But the drift now swings around that average in every cycle, by about a fifth of it. Calibration cannot remove that ripple.' },
      { q: 'You make the aluminium plate twice as thick. What happens to the drift between A and B?', set: { t: 40 }, ro: 'Drift between A and B', x: 0.5, a: 'It roughly halves. The same heat spreads through twice the cross-section, so every temperature difference is half as large.' },
      { q: 'You move the motor to the far upper left corner, away from the line A–B. Is that worth it?', set: { x0: 40, y0: 260 }, ro: 'Drift between A and B', x: 0.158, a: 'Yes. Near the cold frame most of the heat leaves before it reaches the measuring line. Moving a source is often cheaper than cooling it.' }] },
    digital: { idea: 'A sampled loop always looks at the past. Sampling and computing cost phase.', next: ['pid', 'opamp', 'robust'], tries: [
      { q: 'A vibration at 9.9 kHz is sampled at 10 kHz. What does the controller see?', set: { fin: 9900 }, ro: ['9.30 kHz appears at', '9.90 kHz appears at'], x: 1 / 7, a: 'A slow motion at 100 Hz, right inside the control bandwidth. After sampling nobody can tell it from a real one, so filter before the ADC.' },
      { q: 'You sample twice as fast. How much of the lost phase comes back?', set: { fs: 20000 }, ro: 'Phase lost at f_c', x: 0.53, a: 'Almost half. The ADC conversion time stays the same, so you do not get all of it.' }] },
    quick: { idea: 'Micrometres of drift hide in small angles, millikelvins and air. A quick estimate shows which one to attack.', next: ['thermal', 'deb', 'digital'], tries: [
      { q: 'The air pressure changes by 100 Pa instead of 20 Pa, as on a windy day. What does the laser interferometer make of it?', set: { if_p: 100 }, ro: 'Air-index error', x: 21.7, a: 'More than 100 nm over half a metre of air. A resolution of 154 pm does not help when the wavelength itself changes.' },
      { q: 'The room gets ten times more stable: 10 mK. Which error is now the largest?', set: { th_dT: 10 }, ro: 'Thermal ΔL', x: 0.1, a: 'The Abbe error of 100 nm. Expansion is down to 46 nm, so the next step is the offset of the scale and not an even better room.' }] },
  };

  /* ---------- worked example: one stage from the move to the error budget ---------- */
  TK.path = [
    { id: 'traj', q: 'How hard must the stage be pushed?', d: 'A 10 kg stage moves 300 mm. The trajectory gives the peak force and the RMS force over the cycle.', set: {}, ro: ['Peak force m·a', 'RMS force (cycle)'] },
    { id: 'lorentz', q: 'Can a motor deliver that without cooking?', d: 'Size a Lorentz motor for the RMS force, and check its heat and the voltage at full speed.', set: { lw: 0.15, F: 86, vel: 1, m: 10, Vs: 80, Pmax: 60 }, ro: ['Heat at F', 'Voltage needed'] },
    { id: 'modes', q: 'Which resonance is in the way?', d: 'The motor drives 8 kg, and a 2 kg table sits on top. Their connection sets the first internal mode.', set: { m1: 8, m2: 2, k12: 4e7 }, ro: ['Internal mode f₀', 'Safe crossover (non-coll.)'] },
    { id: 'digital', q: 'What does the computer cost?', d: 'The controller runs at 20 kHz. Sampling and computing already take some phase at a crossover of 150 Hz.', set: { fs: 20000, fc: 150 }, ro: ['Phase lost at f_c', 'f_s / f_c'] },
    { id: 'pid', q: 'Is the loop stable, with margin to spare?', d: 'Tune the PID at 150 Hz for the 10 kg stage with that delay.', set: { m: 10, td: 85e-6, fc: 150 }, ro: ['Phase margin', 'Peak sensitivity'] },
    { id: 'vib', q: 'Does the floor disturb it?', d: 'The stage stands on a 2500 kg frame with soft mounts and skyhook damping.', set: {}, ro: ['Transmissibility @ 10 Hz', 'Force into frame'] },
    { id: 'deb', q: 'Is it precise enough?', d: 'Add up all remaining errors in the dynamic error budget, and see which one to attack next.', set: {}, ro: ['Total 3σ', 'Largest contributor'] },
  ];

  /* readouts of a module for given inputs, on a detached copy: { label: text } */
  const ghosts = {};
  TK.roOf = (id, vals) => {
    const m = TK.byId[id];
    if (!ghosts[id]) {
      const g = (ghosts[id] = document.createElement('div'));
      g.innerHTML = '<div class="readouts"></div>' + (m.layout || '');
      if (m.init) try { m.init(g); } catch (e) { console.error(e); }
    }
    const cap = { plots: {}, ro: {} }, was = TK._cap;
    TK._cap = cap;
    try { m.update({ ...TK.moduleDefaults(id), ...vals }, ghosts[id]); } catch (e) { console.error(e); } finally { TK._cap = was; }
    return Object.fromEntries(Object.entries(cap.ro).map(([k, x]) => [k.replace(/\s/g, ' '), x])); // plain spaces in the labels
  };
  /* example inputs replace the user's own: keep those until the user takes them back or keeps the example */
  TK.mine = {
    has: (id) => !!TK.store.get('mine:' + id),
    keep: (id) => { if (!TK.mine.has(id)) TK.store.set('mine:' + id, TK.moduleValues(id)); },
    drop: (id) => { try { localStorage.removeItem('mtk:mine:' + id); } catch (e) { /* private mode */ } },
    back: (id) => { const v = TK.store.get('mine:' + id); TK.mine.drop(id); return v; },
  };

  /* ---------- pictures for the cards (160 × 72); .m-* parts move while the card is hovered or focused ---------- */
  const spr = (x0, y0, x1, y1, n = 5, a = 4) => { // zigzag from one point to another
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let d = `M${x0} ${y0}`;
    for (let i = 0; i < n * 2; i++) { const s = (L * (i + 0.5)) / (n * 2), k = i % 2 ? -a : a; d += `L${(x0 + ux * s - uy * k).toFixed(1)} ${(y0 + uy * s + ux * k).toFixed(1)}`; }
    return `<path class="ai" d="${d}L${x1} ${y1}"/>`;
  };
  const box = (x, y, w, h, c = 'af', r = 3) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const ln = (d, c = 'ai') => `<path class="${c}" d="${d}"/>`;
  const wave = (f, x0, x1, n = 48) => { let d = ''; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; } return d; };
  const art = {
    msd: ln('M14 14V58') + spr(14, 26, 52, 26) + ln('M14 46H28M28 40V52H40M34 46H52') + `<g class="m-x">${box(52, 18, 34, 36)}</g>` + ln(wave((x) => 36 - 18 * Math.exp(-(x - 98) / 22) * Math.cos((x - 98) / 3.6), 98, 152), 'aa'),
    modes: `<g class="m-x">${box(18, 22, 34, 30)}</g>` + spr(56, 37, 100, 37, 6) + `<g class="m-xr">${box(104, 25, 30, 24, 'ab')}</g>` + ln('M10 60H150', 'ad'),
    vib: ln('M20 64q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0', 'ao m-x') + spr(50, 58, 50, 40, 3) + spr(110, 58, 110, 40, 3) + box(34, 26, 92, 14) + box(62, 12, 36, 14, 'ab'),
    traj: ln('M12 62H150', 'ad') + ln('M14 58C46 58 52 54 74 36S112 14 148 14', 'aa') + ln('M14 58L36 34H84L108 58H148', 'ag') + `<circle class="ap m-go" r="4.5" cx="0" cy="0"/>`,
    pid: ln('M12 36H150', 'ad') + ln('M14 60C26 60 28 16 44 16S58 44 72 42S90 34 104 36S130 36 148 36', 'aa m-draw') + ln('M14 60H22V36', 'ad'),
    digital: ln(wave((x) => 36 - 20 * Math.sin((x - 12) / 16), 12, 150), 'ad') + (() => { let d = '', dots = ''; for (let x = 12; x <= 140; x += 12) { const y = 36 - 20 * Math.sin((x - 12) / 16); d += `${d ? 'V' : `M${x} `}${y.toFixed(1)}H${x + 12}`; dots += `<circle class="ap" r="2.6" cx="${x}" cy="${y.toFixed(1)}"/>`; } return ln(d, 'aa') + dots; })(),
    robust: ln('M12 62H150', 'ad') + [8, 16, 30, 44, 50, 42, 28, 14, 6].map((h, i) => `<rect class="${i < 2 ? 'afo' : 'afg'} m-up" style="animation-delay:${i * 0.05}s" x="${22 + i * 13}" y="${62 - h}" width="10" height="${h}" rx="1.5"/>`).join('') + ln('M46 8V62', 'ao'),
    lorentz: box(30, 8, 100, 12, 'ab') + box(30, 52, 100, 12, 'ab') + `<g class="m-x">${box(56, 28, 48, 16)}${[64, 74, 84, 94].map((x) => `<circle class="ai" cx="${x}" cy="36" r="3.4"/><circle class="ap" cx="${x}" cy="36" r="1"/>`).join('')}</g>` + ln('M112 36h26m-6 -5l6 5l-6 5', 'ao'),
    reluct: ln('M44 60V34H62V48H98V34H116V60Z', 'af') + box(66, 28, 28, 18, 'ab', 2) + `<g class="m-y">${box(40, 12, 80, 13)}</g>`,
    piezo: [0, 1, 2, 3, 4, 5].map((i) => box(60, 54 - i * 6.5, 40, 5, i % 2 ? 'ab' : 'af', 1)).join('') + box(44, 60, 72, 5) + `<g class="m-y">${box(66, 8, 28, 12)}</g>` + ln('M128 48V16m-5 7l5 -7l5 7', 'ao'),
    pwm: ln('M12 40V14H26V40H48V14H66V40H80V14H104V40H112V14H140V40H150', 'aa') + ln(wave((x) => 56 - 7 * Math.sin((x - 12) / 20), 12, 150), 'ao'),
    opamp: ln('M58 12V60L104 36Z', 'af') + ln('M20 26H58M40 48H58M104 36H146M40 48V66H118V36') + ln('M22 14q4 -8 8 0t8 0', 'aa m-x') + ln('M118 20q5 -14 10 0t10 0', 'ao m-x'),
    thermal: `<rect class="ah" x="20" y="30" width="104" height="16" rx="2"/>` + ln('M20 18V58') + ln('M20 26L122 10', 'ao') + ln('M130 38h16m-5 -5l5 5l-5 5', 'ao m-x'),
    plate: box(22, 8, 116, 56) + [26, 19, 12, 5].map((r, i) => `<circle class="ac" style="opacity:${0.16 + i * 0.17}" cx="62" cy="38" r="${r}"/>`).join('') + ln('M96 30H126', 'ad') + '<circle class="ap" cx="96" cy="30" r="3"/><circle class="ap" cx="126" cy="30" r="3"/>',
    quick: ln('M12 58H148') + `<g class="m-tilt">${box(54, 34, 52, 18)}<path class="ai" d="M80 34V14"/><circle class="apo" cx="80" cy="12" r="4"/></g>` + ln('M14 43H146', 'aad') + ln('M14 12H146', 'ad'),
    deb: ln('M14 62H150', 'ad') + ln('M14 62C50 60 60 54 78 52S112 44 148 42V62Z', 'afa') + ln('M14 62C50 60 60 54 78 52S112 44 148 42C116 34 96 32 78 44S50 60 14 62Z', 'afo') + ln('M14 10H148', 'ao'),
  };
  TK.art = (id) => `<svg class="art" viewBox="0 0 160 72" aria-hidden="true" focusable="false">${art[id] || ''}</svg>`;

  /* ---------- live hero: a stage makes a step, and the control bandwidth decides how soon it is still ----------
     Plant 1/s² (mass normalised), PID with the α-rule, a fixed loop delay. The feedforward is 5 % off, so 5 % of the
     acceleration acts as a disturbance. e(t) comes from the same loop simulation as the PID designer. */
  const H = TK.heroCfg = { s: 0.06, v: 0.5, a: 15, j: 3000, ff: 0.05, td: 0.2e-3, band: 30e-9, T: 0.26, al: 4 };
  TK.heroSim = (fc) => {
    const al = H.al, wc = TAU * fc, tr = TK.trajectory(H.s, H.v, H.a, H.j), n = 1040;
    const p = TK.sampleTraj(tr, n, H.T - tr.T);
    const Cn = TK.tf(P.mul([1, wc / al / al], [al / wc, 1]), P.mul([1, 0], [1 / (wc * al), 1])), G = TK.tf([1], [1, 0, 0]);
    const k = 1 / C.abs(TK.evalTF(TK.series(Cn, G), wc)), Cc = TK.series(Cn, TK.tf([k], [1]));
    const pm = TK.margins(TK.freqResp(TK.series(Cc, G, TK.tf([1], [1], H.td)), TK.logspace(1, 1e4, 1200))).pm;
    const dt = H.T / (n * 10);
    const r = TK.simLoop(Cc, G, H.td, () => 0, H.T, dt, (t) => H.ff * p.a[Math.min(n, Math.round((t / H.T) * n))]);
    const stable = pm > 0;
    let last = 0;
    r.y.forEach((y, i) => { if (!(Math.abs(y) <= H.band)) last = r.t[i]; });
    const end = r.t[r.t.length - 1], settled = stable && last < end * 0.985;
    const peak = Math.max(...r.y.map((y) => (isFinite(y) ? Math.abs(y) : 0)));
    return { fc, tr, p, n, t: r.t, e: r.y, pm, stable, settled, tSettle: settled ? Math.max(0, last - tr.T) : null, peak };
  };
  const verdict = (s) => (!s.stable ? 'Unstable: the delay eats all the phase, and the stage shakes itself apart.'
    : s.pm < 30 ? 'Quick on paper, but nervous: a slightly heavier load or a longer delay makes it unstable.'
      : !s.settled ? 'Too slow: the stage is not still before the next step.'
        : s.tSettle > 0.065 ? 'Calm but slow: the machine waits for the stage.' : 'A good compromise: quick to settle, with margin to spare.');
  TK.heroVerdict = verdict;
  TK.hero = (host, ctl) => {
    const DUR = 9, X0 = 172, X1 = 360, ax = [40, 580], ay = 286, ah = 44;
    let s = TK.heroSim(240);
    const out = ctl.querySelector('.hero-out'), slider = ctl.querySelector('input'), val = ctl.querySelector('.hero-val');
    const t = TK.t, td = TK.td;
    const draw = () => {
      const lim = s.stable ? Math.max(s.peak, 3 * H.band) : Math.max(...s.e.map((y, i) => (s.t[i] < s.tr.T ? Math.abs(y) || 0 : 0)), 3 * H.band) * 1.5;
      const sx = (x) => ax[0] + (x / H.T) * (ax[1] - ax[0]), sy = (y) => ay - (Math.max(-lim, Math.min(lim, y)) / lim) * ah;
      let d = ''; const st = Math.max(1, Math.floor(s.t.length / 500));
      for (let i = 0; i < s.t.length; i += st) if (isFinite(s.e[i])) d += `${d ? 'L' : 'M'}${sx(s.t[i]).toFixed(1)} ${sy(s.e[i]).toFixed(1)}`;
      const bh = Math.max(3, (2 * H.band * ah) / lim), xT = sx(s.tr.T), xS = s.settled ? sx(s.tr.T + s.tSettle) : ax[1];
      const hatch = Array.from({ length: 24 }, (_, i) => `<path class="hatch" d="M${40 + i * 23} 198l-8 8"/>`).join('');
      const mount = (x) => `<rect x="${x}" y="176" width="46" height="20" rx="7" class="h-soft"/><path class="s-ink" d="M${x + 6} 183h34M${x + 6} 189h34" style="stroke-width:1"/>`;
      TK.anim(host, {
        id: 'hero', dur: DUR, hold: 0.8,
        setup(stage) {
          stage.innerHTML = `<svg viewBox="0 0 600 350" role="img" aria-label="${TK.esc(t('A stage on an isolated granite table makes a step, and the plot below shows its position error'))}">
            <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--panel)"/><stop offset="1" stop-color="var(--panel2)"/></linearGradient>
              <linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".75"/><stop offset="1" stop-color="var(--acc)" stop-opacity=".05"/></linearGradient>
              <clipPath id="hc"><rect data-clip x="${ax[0]}" y="${ay - ah - 6}" width="0" height="${2 * ah + 12}"/></clipPath></defs>
            <path class="s-ink" d="M20 198H580" style="stroke-width:1.4"/>${hatch}${mount(110)}${mount(444)}
            <rect x="60" y="136" width="480" height="40" rx="6" fill="url(#hg)" class="h-line"/><path d="M60 146H540" class="h-thin"/>
            <text x="300" y="164" text-anchor="middle" class="mt" data-fit="300">${t('granite table on soft mounts')}</text>
            <rect x="66" y="92" width="46" height="26" rx="4" class="f-body"/><rect x="74" y="118" width="30" height="18" class="f-body"/><text x="89" y="84" text-anchor="middle" class="mt" data-fit="110">${t('laser')}</text>
            <path d="M322 8H398L386 52H334Z" fill="url(#hg)" class="h-line"/><rect x="342" y="52" width="36" height="8" rx="2" class="f-body"/><text x="410" y="28" class="mt" data-fit="170">${t('measuring head')}</text>
            <path data-beam d="M344 60H376L364 100H356Z" fill="url(#hb)" opacity="0"/>
            <path data-laser class="h-laser" d="M112 105H160"/>
            <g data-stage><rect x="-46" y="112" width="92" height="24" rx="4" class="f-body"/><rect x="-46" y="96" width="7" height="16" class="f-acc"/><rect x="-34" y="102" width="74" height="10" rx="2" class="h-soft"/><ellipse cx="3" cy="101" rx="30" ry="3" class="f-acc" opacity=".55"/><path class="h-air" d="M-38 138H38"/></g>
            <text x="${ax[0]}" y="${ay - ah - 12}" data-fit="330">${t('Position error')}</text><text x="${ax[1]}" y="${ay - ah - 12}" text-anchor="end" class="mt">± ${TK.si(lim, 'm')}</text>
            <rect x="${ax[0]}" y="${ay - ah}" width="${ax[1] - ax[0]}" height="${2 * ah}" class="h-box"/>
            <rect x="${ax[0]}" y="${ay - bh / 2}" width="${ax[1] - ax[0]}" height="${bh}" class="h-band"/>
            <rect x="${xT}" y="${ay - ah}" width="${Math.max(0, xS - xT)}" height="${2 * ah}" class="h-wait"/>
            <path d="M${xT} ${ay - ah}V${ay + ah}" class="h-mark"/>
            <text x="${(ax[0] + xT) / 2}" y="${ay + ah + 17}" text-anchor="middle" class="mt" data-fit="${(xT - ax[0] - 8).toFixed(0)}">${t('move')}</text>
            <text x="${xT + 6}" y="${ay + ah + 17}" class="mt" data-fit="${(ax[1] - xT - 10).toFixed(0)}">${s.settled ? td(`waiting ${TK.si(s.tSettle, 's')}, then measure`) : t('never still')}</text>
            <path d="${d}" class="h-err0"/><path d="${d}" class="h-err" clip-path="url(#hc)"/><circle data-dot r="4.5" class="f-acc"/></svg>`;
        },
        draw(tt, stage) {
          const T = (tt / DUR) * H.T, i = Math.min(s.n, Math.round((T / H.T) * s.n)), ei = Math.min(s.e.length - 1, Math.round((T / H.T) * (s.e.length - 1)));
          const e = isFinite(s.e[ei]) ? s.e[ei] : 0, shake = Math.max(-9, Math.min(9, (e / lim) * (s.stable ? 5 : 9)));
          const x = X0 + (s.p.x[i] / H.s) * (X1 - X0) + shake, q = (a) => stage.querySelector(a);
          q('[data-stage]').setAttribute('transform', `translate(${x.toFixed(2)} 0)`);
          q('[data-laser]').setAttribute('d', `M112 104H${(x - 46).toFixed(1)}`);
          q('[data-clip]').setAttribute('width', Math.max(0, sx(T) - ax[0]).toFixed(1));
          q('[data-dot]').setAttribute('cx', sx(T).toFixed(1)); q('[data-dot]').setAttribute('cy', sy(e).toFixed(1));
          q('[data-beam]').setAttribute('opacity', s.settled && T > s.tr.T + s.tSettle ? 1 : 0);
        },
        label: (tt) => { const T = (tt / DUR) * H.T; return td(`t = ${TK.si(T, 's')}`) + ' · ' + t(T < s.tr.T ? 'moving' : s.settled && T > s.tr.T + s.tSettle ? 'still enough to measure' : 'settling'); },
      });
    };
    const upd = () => {
      s = TK.heroSim(+slider.value);
      val.textContent = TK.si(s.fc, 'Hz');
      out.className = 'hero-out ' + (!s.stable || s.pm < 30 ? 'bad' : s.settled && s.tSettle <= 0.065 ? 'good' : '');
      out.innerHTML = `<b>${s.settled ? TK.si(s.tSettle, 's') : '—'}</b><span>${t('settling time')}</span><b>${s.stable ? TK.num(s.pm, 2) + '°' : '—'}</b><span>${t('phase margin')}</span><p>${t(verdict(s))}</p>`;
      draw();
    };
    slider.addEventListener('input', upd);
    upd();
  };
}
