# Mechatronics Design Toolkit

**Live page:** https://tools.ehcrea.com/mechatronics-design-toolkit/

Free, browser-based design calculators and visual explainers for **high-precision motion systems**. Each module pairs a live calculator (inputs, readouts, Bode, Nyquist and time plots) with the physics behind it: a schematic, the key equations and the design rules. Everything runs in the browser, with no server and no build step. Inputs and results stay on your device; **Save design / Open design** store the inputs of all modules in one JSON file. **Share link** copies a link that opens a module with your inputs, and **Print report** gives a one-module report (or PDF) with the inputs, results, plots and a link back. **Compare** keeps up to three reference designs, from the current inputs or from a design file, and shows them as dotted curves and "Reference" lines next to your changes. Every plot has a **CSV** button for its data, and the **combined report** prints any set of modules in one document. The whole site, explanations and plots included, is available in English, German, Dutch, Turkish and Spanish. It also works **offline** and can be installed as an app (Chrome/Edge: Install; Safari on a Mac: File › Add to Dock; iPhone/iPad: Share › Add to Home Screen).

The models follow *The Design of High Performance Mechatronics*, 3rd revised edition (R. Munnig Schmidt, G. Schitter, A. Rankers, J. van Eijk; IOS Press / Delft University Press, 2020). Section numbers in the tool refer to that book. Figures are redrawn and the text is paraphrased; the book itself is not part of this repository. This project is not affiliated with or endorsed by the authors or the publisher.

The overview page starts with a **live stage simulation**: move the control bandwidth and see the stage settle sooner, ring, or go unstable. A **worked example** designs one 10 kg stage in seven steps, from the move to the error budget. Every module opens with its main idea in one sentence and **"predict, then check" experiments**: a question, then the example values with the result before and after. Your own inputs are kept and can be put back.

First time here? A one-minute guided tour is offered on the first visit and can be started again from About or the overview page.

## Modules

| Module | Book | What it gives you |
|---|---|---|
| Mass–spring–damper | 3.2 | f<sub>n</sub>, ζ, Q, compliance and transmissibility Bode, step response; animated shake table (at one frequency or sweeping through the resonance) |
| Two-body system & eigenmodes | 3.2.5–3.4 | eigenfrequencies, anti-resonance, collocated vs non-collocated FRF; animated mode shapes and a force sweep that shows m₁ standing still at the anti-resonance |
| Vibration isolation & balance mass | 9.2 | passive vs skyhook transmissibility, VC criteria check, payload mode, balance-mass travel; animation of a passive and a skyhook machine on the same shaking floor |
| PID loop-shaping designer | 3.3, 4.3–4.5 | k<sub>p</sub>, f<sub>i</sub>/f<sub>d</sub>/f<sub>t</sub> by the α-rule, margins (multiple crossings), S/T, Nyquist, step; plant from a model, a **multi-mode modal sum** (rigid body + modes with effective modal mass) or a measured FRF; Tustin discretisation; C export as **second-order sections** in double or **16/32-bit fixed point** with a quantisation check; animated step and force disturbance |
| Tolerance analysis (Monte Carlo) | 4.3–4.4 | the PID designer's controller on many plants drawn within your tolerances (mass, stiffness, damping, mode frequencies, delay, loop gain): share that is stable and meets the margins, percentiles of phase margin, gain margin and \|S\| peak, crossover spread, worst sample, and which tolerance matters most; animation of the samples filling the histogram; notch detuning and coefficient word length (fixed point); a payload that moves the masses and the mode frequencies together |
| Trajectory & feedforward | 4.2.4 | jerk-limited 3rd-order profile, move time, peak/RMS force, motor heat; the move in slow motion with cursors and the seven phases |
| Lorentz actuator | 5.2, 5.4 | Bl, steepness F²/P, power, τ<sub>e</sub>, motion damping vs source impedance; animated coil with its voltage budget (R·I, L·dI/dt, Bℓ·v) |
| Reluctance & hybrid actuator | 5.3 | force, flux density and saturation, negative stiffness, PM-biased force constant; animated pull-in at ⅔ of the gap and late release |
| Piezoelectric actuator | 5.5 | stroke, blocked force, load line, capacitance, current-limited bandwidth; animated stack against its load spring on the load line |
| Op-amp stages & active filters | 6.2 | GBW, slew rate, noise, Sallen-Key values and phase cost, photodiode TIA; animated phase lag at the loop crossover and slew-rate limit |
| Switched-mode power amplifier | 6.3 | LC output filter with R–L load, Zobel damping, ripple, losses, efficiency; slow-motion bridge switching with the ripple current |
| Dynamic error budget | 8.1 | PSD and cumulative power spectrum, RSS budget, sources shaped live by the PID loop; animation of the cumulative variance stacking up per source; slow drift taken live from the thermal modules; **measured spectra** (displacement or acceleration, ASD or PSD) from pasted text or a file, shaped by the PID loop |
| Thermal drift | 8.1.7, 8.5.2, 9.5.1.1 | drift from a heat load (1-D heat equation) and from air-temperature swings, conduction and convection time constants, material comparison (α/λ), thermal-centre compensation, heat loss along the sides (fin model), bending from a temperature difference across the thickness (κ = αΔT/t); animation of the bar warming up, and of a bar following the swinging room temperature |
| Heat on a plate | 8.1.7, 9.5.1.1 | 2-D temperature field around a local heat source (heat map), drift between two chosen points, heat lost to the air, plate time constant, transient bending when one face is heated (other face insulated or cooled); a copper or aluminium heat spreader, 3 or 4 mounting points and free edges (solved on a grid); animation of the plate warming up; a second source, and up to nine round or rectangular cut-outs; sources that switch on and off, with the drift ripple and an animation of one cycle |
| Sampling, delay & ADC | 4.5, 8.4 | delay phase loss, max bandwidth, quantisation noise, aliasing; slow-motion animation of sampling, hold and aliasing |
| Precision quick-calcs | 3.1, 7, 8 | Abbe and cosine error, capacitive sensor, interferometer, thermal expansion, Johnson noise, Rayleigh/DOF; animated Abbe error and interferometer fringes |

## Validation

`tests/calc.test.js` runs the real module code headless in Node (`tests/harness.js` stands in for the browser) and checks it against the book's worked examples and against closed-form or independent solutions. It runs on every push (GitHub Actions). Run it locally with:

```
node tests/calc.test.js
```

Examples of what is checked:

- PID, Section 4.4.2 (mass with 100 Hz crossover): f<sub>i</sub> / f<sub>d</sub> / f<sub>t</sub> = 10 / 31.6 / 316 Hz, k<sub>p</sub> ≈ mω<sub>c</sub>²/α, phase margin 49°, delay phase 360·f<sub>c</sub>·T<sub>d</sub>. Tustin with prewarp matches the continuous controller exactly at f<sub>c</sub>.
- Modal sum, Section 3.3 eq. 3.97: a two-body system equals rigid body + one mode with M<sub>eff</sub> = m₁(m₁+m₂)/m₂.
- Second-order sections reproduce the direct-form filter to 10⁻⁸; 32-bit fixed point stays within 10⁻³ dB and keeps the integrator pole exactly at z = 1. The exported C code (double, direct form, 16- and 32-bit fixed point) is **compiled and run**, and its output compared with the designed filter.
- Power amplifier, Section 6.3 (1 mH / 0.33 µF, 5 Ω + 8 mH coil): f₀ = 8.76 kHz (book ≈ 8.6 kHz); resonance peak 41.5 dB without and 0.65 dB with the Zobel network.
- Isolation, Section 9.2: 248 mm static sag for a 1 Hz suspension (book: "a quarter of a metre"); 48 mm balance-mass travel; skyhook −39 dB vs passive −24 dB at 10 Hz.
- Thermal, Section 9.5.1.1: 1 K over a 300 mm silicon wafer moves its edge ≈ 390 nm (book: approximately 400 nm). The heat-equation series agrees with an independent finite-difference solution.
- Thermal side losses: the fin-model series agrees with a finite-difference solution; bending matches κL²/2 (cantilever) and κL²/8 (bow at mid-span).
- Animations: the shake table shows the same |T| as the readout and lags 90° − atan 2ζ at f₀; the sampling animation shows the alias frequency of the readout; the plate warm-up ends at the steady drift; the two-mass sweep finds m₁ still at √(k₁₂/m₂); the PID push is rejected with the integrator and leaves an offset without it; the trajectory cruises at the velocity limit; the bridge ripple at 50 % duty is the readout ripple; the coil reaches the input force and velocity; the Monte Carlo count ends at the readout yield. Skyhook beats the passive damper above 3·f₀ and matches the 10 Hz readout; the armature pulls in at 1.5 × the current after closing to ⅔ of the gap and releases far lower; the piezo reaches the readout stroke under load; the error budget stack ends at the total σ.
- Heat on a plate: the 2-D double-sine series agrees with a finite-difference solution; transient bending agrees with a 1-D finite-difference solution through the thickness and settles at κ = αq/λ (cooled face) or αq/(2λ) (insulated face).
- Learning layer: every experiment is run and its readout changes by the factor the answer states; the steps of the worked example fit together (motor force = RMS force of the move, crossover below the safe limit, same delay in the sampling and PID steps); the hero's delay costs phase in proportion to the bandwidth.
- Share links reproduce a module's inputs; every interface string, explanation and plot label is translated in each language with the same HTML tags and placeholders.
- Plate grid model (spreader, mounts, free edges): without them it matches the exact series to 0.5 % (temperature, drift, time constant, heat to the air, transient); with free edges all heat leaves through the air and the mounts; a copper spreader lowers the peak on a stainless plate. Two sources add up (series) and the grid model agrees within 4 %; a hole between source and frame raises the peak.
- Tolerance analysis: with only a gain spread the crossover moves with √gain; a mass change equals the inverse gain change; zero tolerance gives the nominal loop. A detuned notch raises the |S| peak and a sample with the notch in place matches the nominal loop; 24-bit coefficients change the margin by a fraction of a degree, 12 bits at 100 kHz by more than 5°.
- Switching heat sources: the periodic drift matches the exact solution, mode by mode, within 0.5 % of the ripple; the grid model gives the same ripple within 3 %; the average follows the average heat. A slot between source and measuring line shields it.
- Measured spectra: a flat ASD, the same data as PSD, in nm, or as acceleration give the closed-form σ; data shaped by |S| match the built-in source; condensing 4096 points keeps the variance within 0.5 %.
- Linked payload: f ∝ 1/√(1 + payload); on a plain mass it equals the mass tolerance.
- CSV export writes one column per series (or series,x,y when the x values differ); a reference design shows up as dotted curves and "Reference" lines (four times k doubles f₀, nine times k triples it); at most three references, and a reference from a design file is checked like an opened design.
- Error budget: white force noise on a mass gives σ ∝ f<sub>c</sub><sup>−3/2</sup> and sensor noise σ ∝ √f<sub>c</sub> through the PID loop. Slow drift: a ramp in a short window gives σ = rate·T/√12, a periodic swing σ = amplitude/√2, and the value follows the thermal inputs.
- Every module runs with its defaults and every preset without non-finite results; design files round-trip and invalid values are rejected.

## Files

```
index.html            shell, hash router (#pid, #deb, …), About dialog
css/style.css         shared ehcrea tools palette, light/dark theme
js/lib.js             complex maths, polynomials and roots, LTI simulation, Tustin, SVG plots, input UI
js/m-*.js             one file per module (TK.register → inputs, update, explainer)
js/i18n/*.js          interface strings per language (keys are TK.key(English); list them with node tools/i18n-strings.js de)
tests/                calculation tests (node tests/calc.test.js) and the headless harness
js/pwa.js             service-worker registration and the "Install app" button / About section
js/analytics.js       Google Analytics (page address and module only, tools.ehcrea.com only, off with Do Not Track / GPC or the About-page switch)
sw.js                 offline cache, GENERATED by tools/build-sw.js from tools/sw.template.js
icons/, manifest.webmanifest, sitemap.xml
PLAN.md               feasibility study and roadmap
```

After changing, adding or removing any site file, run `node tools/build-sw.js` and commit the new `sw.js` (CI checks this with `--check`). Its cache name is a hash of all files, so browsers pick up the update automatically.

To change an interface text, edit the English in the module or `index.html`, then run `node tools/i18n-strings.js de` (and nl, tr, es): it lists the strings each language file is missing. Until a translation is added the English text is shown. The tests fail while a string is untranslated.

Run locally by opening `index.html` through any static server, for example `python3 -m http.server`.

## Caveats

Simplified, linear, lumped-parameter models intended for concept design and sanity checks. Verify final designs with detailed models and measurements.

## License

MIT © 2026 E. Tozlu. More engineering tools at [tools.ehcrea.com](https://tools.ehcrea.com).
