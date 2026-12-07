# Mechatronics Design Toolkit

**Live page:** https://ehcrea.github.io/mechatronics-design-toolkit/

Free, browser-based design calculators and visual explainers for **high-precision motion systems**. Each module pairs a live calculator (inputs, readouts, Bode, Nyquist and time plots) with the physics behind it: a schematic, the key equations and the design rules. Everything runs in the browser, with no server, no build step and no tracking. Inputs are remembered locally.

The models follow *The Design of High Performance Mechatronics*, 3rd revised edition (R. Munnig Schmidt, G. Schitter, A. Rankers, J. van Eijk; IOS Press / Delft University Press, 2020). Section numbers in the tool refer to that book. Figures are redrawn and the text is paraphrased; the book itself is not part of this repository. This project is not affiliated with or endorsed by the authors or the publisher.

## Modules

| Module | Book | What it gives you |
|---|---|---|
| Mass–spring–damper | 3.2 | f<sub>n</sub>, ζ, Q, compliance and transmissibility Bode, step response |
| Two-body system & eigenmodes | 3.2.5–3.4 | eigenfrequencies, anti-resonance, animated mode shapes, collocated vs non-collocated FRF |
| Vibration isolation & balance mass | 9.2 | passive vs skyhook transmissibility, VC criteria check, payload mode, balance-mass travel |
| PID loop-shaping designer | 4.3–4.5 | k<sub>p</sub>, f<sub>i</sub>/f<sub>d</sub>/f<sub>t</sub> by the α-rule, margins (multiple crossings), S/T, Nyquist, step, measured-FRF import, Tustin discretisation and C code export |
| Trajectory & feedforward | 4.2.4 | jerk-limited 3rd-order profile, move time, peak/RMS force, motor heat |
| Lorentz actuator | 5.2, 5.4 | Bl, steepness F²/P, power, τ<sub>e</sub>, motion damping vs source impedance |
| Reluctance & hybrid actuator | 5.3 | force, flux density and saturation, negative stiffness, PM-biased force constant |
| Piezoelectric actuator | 5.5 | stroke, blocked force, load line, capacitance, current-limited bandwidth |
| Op-amp stages & active filters | 6.2 | GBW, slew rate, noise, Sallen-Key values and phase cost, photodiode TIA |
| Switched-mode power amplifier | 6.3 | LC output filter with R–L load, Zobel damping, ripple, losses, efficiency |
| Dynamic error budget | 8.1 | PSD and cumulative power spectrum, RSS budget, sources shaped live by the PID loop |
| Sampling, delay & ADC | 4.5, 8.4 | delay phase loss, max bandwidth, quantisation noise, aliasing |
| Precision quick-calcs | 3.1, 7, 8 | Abbe and cosine error, capacitive sensor, interferometer, thermal expansion, Johnson noise, Rayleigh/DOF |

## Validation

Modules were checked against the book's worked examples, for example:

- PID, Section 4.4.2 (mass with 100 Hz crossover): f<sub>i</sub> / f<sub>d</sub> / f<sub>t</sub> = 10 / 31.6 / 316 Hz, k<sub>p</sub> = 3.1·10⁴ N/m, phase margin 49°. Tustin with prewarp matches the continuous controller at f<sub>c</sub>.
- Power amplifier, Section 6.3 (1 mH / 0.33 µF, 5 Ω + 8 mH coil): f₀ = 8.76 kHz (book ≈ 8.6 kHz); resonance peak 41.5 dB without and 0.65 dB with the Zobel network.
- Isolation, Section 9.2: 248 mm static sag for a 1 Hz suspension (book: "a quarter of a metre"); 48 mm balance-mass travel for 80 kg / 500 kg / 0.3 m.
- Error budget: force-noise contribution scales with 1/f<sub>c</sub>², sensor noise with √f<sub>c</sub>, as the book derives.

## Files

```
index.html            shell, hash router (#pid, #deb, …), About dialog
css/style.css         shared ehcrea tools palette, light/dark theme
js/lib.js             complex maths, polynomials and roots, LTI simulation, Tustin, SVG plots, input UI
js/m-*.js             one file per module (TK.register → inputs, update, explainer)
icons/, manifest.webmanifest
PLAN.md               feasibility study and roadmap
```

Run locally by opening `index.html` through any static server, for example `python3 -m http.server`.

## Caveats

Simplified, linear, lumped-parameter models intended for concept design and sanity checks. Verify final designs with detailed models and measurements.

## License

MIT © 2026 E. Tozlu. More engineering tools at [tools.ehcrea.com](https://tools.ehcrea.com).
