# Mechatronics Design Toolkit — Feasibility & Plan

Source: *The Design of High Performance Mechatronics*, 3rd revised ed. (Munnig Schmidt, Schitter, Rankers, van Eijk; IOS Press / Delft University Press, 2020). 949 PDF pages, 9 chapters.

## 1. Feasibility

**Extraction.** The PDF has a real text layer (1.82 M characters) and a 532-entry bookmark tree down to sub-sub-section level, so every chapter, equation and design rule can be located and read programmatically. Figures are vector or embedded raster. They are not reused: copyright applies, and redrawn interactive versions are more useful anyway. Equations come through as text. Some symbols arrive garbled (Greek letters, sub/superscripts), so each formula was checked against the surrounding text and standard theory before it was implemented.

**What the book offers per chapter, and whether it can become a tool:**

| Ch | Topic | Calculable content | Visual content | Verdict |
|---|---|---|---|---|
| 1 | Dutch high-tech history, systems engineering | none (qualitative) | V-model | Reference only |
| 2 | Applied physics: mechanics, E&M, signals, Laplace, Bode/Nyquist | impedances, step/impulse, pole locations | Bode/Nyquist | **Yes** (supports every module) |
| 3 | Dynamics: stiffness, mass-spring-damper, Q, transmissibility, 4th-order, modal decomposition, FRF Types I–IV | f_n, ζ, Q, compliance, transmissibility, eigenfrequencies, mode shapes, (anti)resonances | Bode, mode shapes | **Yes, core** |
| 4 | Motion control: feedforward, trajectory, sensitivity S/T, PID design steps (α≈3), loop-shaping, notches, Z-domain, state-space | k_p, k_d, k_i, f_i/f_d/f_t, margins, S/T, delay phase loss, jerk-limited profiles | Bode, Nyquist, step | **Yes, flagship** |
| 5 | Actuators: magnetics, Lorentz, reluctance, hybrid PM-biased, piezo | Bl, steepness, power, τ_e, damping, jerk limit, reluctance force/negative stiffness, piezo stroke/blocked force/capacitance | force–current, force–gap, load line | **Yes, core** |
| 6 | Analogue electronics: filters, op-amps, power amplifiers | RC/LC filters, op-amp gains, amplifier current/voltage needs | Bode | Partly (Phase 2) |
| 7 | Optics: geometric, diffraction, NA, depth of focus, Zernike | Rayleigh limit, DOF, f-number | ray diagrams | Small calculators |
| 8 | Measurement: dynamic error budgeting (PSD/CPS), noise, ADCs, sampling, capacitive/inductive sensors, encoders, interferometers, Abbe | CPS & RMS budgets, quantisation noise, aliasing, sensor sensitivity, Abbe error, air-index errors | PSD/CPS plots, aliasing | **Yes, core** |
| 9 | Wafer-scanner case study, 7 main design rules | balance mass, isolation | | Design-rule reference |

**Conclusion:** highly feasible. About 70% of the engineering content reduces to closed-form or small-numeric models that run in a browser without a backend. The rest (case studies, history, optics theory) works better as short visual explainers than as calculators.

**Delivery format.** A static web toolkit (HTML + vanilla JS + SVG plots, no build step and no server) that works offline from this folder and is also published as a private claude.ai artifact. Each module pairs a **visual explanation** (a schematic plus the key equations and the book section it comes from) with a **live calculator** (inputs that persist, large readouts and interactive plots).

## 2. Plan

### Phase 1 (this session)
| # | Module | Book | Calculator outputs | Visuals |
|---|---|---|---|---|
| 1 | Mass–spring–damper | 3.2 | f_n, ζ, Q, peak compliance, transmissibility, settling | compliance + transmissibility Bode, step response, schematic |
| 2 | Two-body system & eigenmodes | 3.2.5, 3.3, 3.4 | eigenfrequencies, anti-resonance, mode shapes, FRF Type (collocated / non-collocated) | FRF Bode, animated mode shapes |
| 3 | PID loop-shaping designer | 4.3, 4.4 (design steps 4.4.8) | k_p, k_d, k_i, f_i/f_d/f_t, PM, GM, modulus margin, closed-loop stability (pole check), optional 2nd-order taming + notch + delay | C, L, S, T Bode, Nyquist, closed-loop step |
| 4 | Trajectory & feedforward | 4.2.4 | jerk-limited 3rd-order profile, move time, peak/RMS force, motor heat | s/v/a/j profiles |
| 5 | Lorentz actuator | 5.2, 5.4 | Bl, steepness F²/P, current, power, τ_e, motion damping vs source impedance, jerk limit | force-per-volt response |
| 6 | Reluctance & hybrid actuator | 5.3 | force, flux density & saturation, inductance, negative stiffness, PM-biased linear force constant | force vs current / gap |
| 7 | Piezoelectric actuator | 5.5 | free stroke, stiffness, blocked force, loaded stroke, capacitance, current-limited bandwidth, resonance | load line, amplitude vs frequency limit |
| 8 | Dynamic error budget | 8.1 | per-source RMS, total RMS (RSS), 3σ, contribution % | PSD + cumulative power spectrum |
| 9 | Sampling, delay & ADC | 4.5, 8.4 | delay phase loss at f_c, max bandwidth for a phase budget, quantisation noise, SNR, aliasing | phase-lag plot, aliasing fold diagram |
| 10 | Precision quick-calcs | 7, 8.5, 8.7, 3.1 | Abbe & cosine error, capacitive sensor, interferometer resolution & air-index error, thermal expansion, Johnson noise, Rayleigh/DOF | cards |
| — | Design-rule reference | 4.4.8, 9.7 | | checklist |

### Phase 2 (done, 2026-12-07)
| Item | Where | Notes |
|---|---|---|
| Tustin discretisation + C code export | PID designer | prewarp at f_c, coefficient table, transposed DF-II C function, continuous vs discrete Bode (4.5) |
| Measured FRF import | PID designer | paste f / magnitude (dB or linear) / phase; margins and S, T from data; example data button |
| Multiple 0 dB crossings | PID designer | crossover nearest target, phase margin = worst over all crossings |
| PID → error budget coupling | Error budget | new sources: sensor noise × T, disturbance × S, force noise × G·S, live with the PID loop |
| Op-amp stages & active filters | new module (6.2) | GBW, slew rate, noise; Sallen-Key values and phase cost at loop f_c; photodiode TIA C_f |
| Switched-mode power amplifier | new module (6.3) | LC filter with R–L actuator load, Zobel damping, ripple, losses; book example 1 mH / 0.33 µF preset |
| Vibration isolation & balance mass | new module (9.2) | skyhook vs passive, payload internal mode, VC criteria, balance-mass travel and frame force |

Verified against the book: f_0 = 8.76 kHz for the 6.3 output filter (book ≈ 8.6 kHz), peak 41.5 dB without and 0.65 dB with Zobel; 248 mm static sag for 2500 kg at 1 Hz (book "a quarter of a metre"); 48 mm balance-mass travel for 80 kg / 500 kg / 0.3 m; error-budget RMS from white force noise scales ∝ f_c^−3/2 and from sensor noise ∝ √f_c.

### Phase 3 (done, 2026-12-08)
| Item | Where | Notes |
|---|---|---|
| Automated tests | tests/ | module code run headless in Node and checked against the book's examples and closed-form solutions; runs in CI |
| Multi-mode plant builder | PID designer | rigid body + up to 8 modes, f / ζ / effective modal mass (eq. 3.97), feeds margins, step and the error budget |
| Second-order sections and fixed point | PID designer | bilinear map of the s-domain poles and zeros, nearest-zero pairing, integrator last; 16/32-bit coefficients with per-section Q format, exact integrator pole, deviation and stability check; C export compiled and run in the tests |
| Thermal module | new module (8.1.7, 8.5.2, 9.5.1.1) | heat-load drift from the 1-D heat equation, conduction and convection time constants, air-swing drift vs period, material table, thermal-centre compensation |
| Design file | all modules | save / open the inputs of every module as one JSON file, validated on load |

Verified: 390 nm for 1 K over a 300 mm silicon wafer (book ≈ 400 nm); modal sum equals the two-body model with M_eff = m₁(m₁+m₂)/m₂; heat-equation series within 2 % of a finite-difference solution; exported fixed-point C within 2·10⁻⁴ RMS of the designed filter.

### Phase 4 (done, 2026-12-08)
| Item | Where | Notes |
|---|---|---|
| Share links | every module | `#module?s=…` carries all inputs (and the measured FRF, modal table or budget rows); opening it loads them and cleans the address |
| Print / PDF report | every module | print stylesheet: inputs table, results, plots and explanation, date and a link back to the same inputs |
| Per-module analytics | analytics.js | a page view per module (`/#pid`, …) with the module title |
| Thermal bending and side losses | thermal module | fin model for heat loss to the air (drift, time constant), bending from ΔT across the thickness, cantilever or simply supported |
| Translations | js/i18n/ | interface in DE/NL/TR/ES (shell, About, module names, inputs, presets, readouts); explanations, plots and tables stay in English with a note |

### Phase 5 (done, 2026-12-08)
| Item | Where | Notes |
|---|---|---|
| Full translations | js/i18n/ | explanations, plot titles, axes, legends and tables in DE/NL/TR/ES (1049 strings per language); dynamic text is matched as a template with numbers as placeholders |
| Compare designs | every module | "Set as reference" stores the current inputs; plots show the reference as dotted curves and readouts get a "Reference" line |
| CSV export | every plot | a CSV button under each plot (Bode, error budget, steps, …) |
| Heat on a plate | new module (8.1.7, 9.5.1.1) | 2-D double-sine series for a local heat source with edges at ambient and convection on both faces, drift between two points, transient bending through the thickness |

Verified: plate field against finite differences; transient bending against a 1-D finite-difference solution.

### Phase 6 (done, 2026-12-08)
| Item | Where | Notes |
|---|---|---|
| Heat spreader, mounts, free edges | Heat on a plate | finite-volume grid (harmonic-mean conductances, Jacobi-preconditioned CG), slowest mode by inverse iteration, transient by BDF2; the exact series stays the default |
| Several references | every module | "Compare" menu: up to three references (dash patterns differ), from the current inputs or from a design file |
| Tolerance analysis | new module (4.3–4.4) | Monte Carlo on the PID designer's loop with a seeded generator; closed-loop poles for model plants, margins for a measured FRF; linear effect per tolerance |
| Combined report | #report | choose modules, optional explanations, one printable document |

Verified: grid model against the series (0.5 %) and the heat balance; crossover ∝ √gain; mass and inverse gain give the same loop.

### Phase 7: animations (pilot, v1.5)
| Done | What |
|---|---|
| ✓ | Shared animation player `TK.anim` in lib.js: play/pause, scrubber, speed, optional mode; plays only while on screen, not by itself under reduced motion or in the combined report; bar hidden in print |
| ✓ | Mass–spring–damper: shake table at the disturbance frequency or sweeping through the resonance, with traces and the transmissibility marker |
| ✓ | Sampling & ADC: sine, samples, held output after the computation delay, alias and a phasor (wagon-wheel effect) |
| ✓ | Heat on a plate: the field warming up over 5 τ on the steady-state colour scale, with the drift A–B as a share of its final value |

### Phase 8: animations for the other modules (v1.6)
| Done | What |
|---|---|
| ✓ | Two-body system: mode shapes, and a force sweep on m₁ (motion relative to the rigid body, with the FRF marker): m₁ stands almost still at the anti-resonance |
| ✓ | PID designer: closed-loop simulation of a reference step, then a step force k<sub>p</sub>/2 at the plant input; controller and disturbance forces as arrows (model plants only) |
| ✓ | Trajectory: carriage, feedforward force arrow, cursors on x, v, F and j, names of the seven phases |
| ✓ | Power amplifier: H or half bridge switching with the duty cycle sweeping 10–90 %, bridge voltage with its average, inductor ripple current |
| ✓ | Lorentz actuator: coil driving the free mass at the input force and velocity, voltage budget R·I + L·dI/dt + Bℓ·v against the supply |
| ✓ | Tolerance analysis: samples one by one, \|S\| of the newest, phase-margin histogram split into pass and fail, running yield |
| ✓ | `TK.simLoop` takes an optional force disturbance; the number pattern for translated templates also covers exponents and the femto prefix |

### Phase 9: last animations (v1.7), drift, tolerances, plate and tour (v1.8)
| Done | What |
|---|---|
| ✓ | Isolation: a passive and a skyhook machine (frame + payload on its internal mode) on the same floor, frequency sweeping, with both transmissibilities |
| ✓ | Reluctance actuator: armature on a spring, current ramping up and down; pull-in at ⅔ of the gap, release far lower (hysteresis); force-vs-gap chart |
| ✓ | Piezo: stack pushing the mass against the load spring, operating point sliding on the load line as the voltage changes |
| ✓ | Error budget: a frequency cursor sweeps and the cumulative variance of each source stacks up behind it, with per-source bars |
| ✓ | Error budget: "Slow drift" source type, live from Thermal drift (heat load, air swing) or Heat on a plate; keeps the variance about the mean within one period of f₀ (book 8.1.2 rule of thumb); share links carry the linked inputs |
| ✓ | Tolerances: notch frequency of the controller as an uncertain parameter (gain held at nominal kp); coefficient word length (exact, 24, 16, 12 bit or as exported) applied to every sample through C_rounded(z)/C_exact(z), with section stability |
| ✓ | Plate: a second heat source (series by superposition, grid model by summed patches) and a round insulated hole (grid model; the A–B line takes the rim temperature across the hole) |
| ✓ | Guided tour: offered once on the first visit, eight steps on the mass–spring module, restartable from About and the overview page |

### Phase 10: review for engagement and learning (v1.9)
| Finding | Improvement | Status |
|---|---|---|
| Static plot on the overview page | live hero: a stage on a granite table, bandwidth slider, settling time and phase margin from a real loop simulation | done |
| Text-only cards in one flat grid | cards by topic with a picture of each module that moves on hover | done |
| 17 tabs in one row, most off screen | "All modules" menu by topic; tabs show the current topic only | done |
| No path between modules | worked example in 7 steps, "Continue with" links | done |
| Explanations at the bottom, nothing to try | main idea in one sentence, 31 "predict, then check" experiments; own inputs are kept | done |
| Three modules without animation | op-amp (phase lag, slew rate), thermal (warming bar, swinging room), quick-calcs (Abbe error, fringes) | done |
| Wide tables stretched four pages on phones | tables scroll inside their card | done |
| No preview picture for shared links | og-image.png | done |

Content lives in `js/learn.js`; the tests run every experiment and check the factor in its answer.

### Phase 11: cut-outs, switching sources, measured spectra, linked payload (v1.10)
- Plate: list of round and rectangular cut-outs (input type `cuts`, one string, so presets, share links and design files carry it).
- Plate: on-time and period per source. One step response per source on a geometric time grid; every switched result is a weighted sum of its samples (`TK.plateWeights`). New view "One cycle, warmed up".
- Grid solver: incomplete Cholesky preconditioner and variable time steps, about three times faster.
- Error budget: source type "Measured spectrum" (`TK.parseSpectrum`, `TK.condenseSpectrum`), with |S|, |T| or |G·S| shaping.
- Tolerances: linked payload (`TK.payload`) and a plot of the phase margin over the payload.
- Plots: legends sit above the plot when it is narrow or has five or more entries; tick labels, long titles and line labels no longer collide.

### Phase 12 (ideas)
- Error budget: export the total as a spectrum, and compare a measured result with the prediction.
- Plate: sources that follow a measured power profile; a map of the ripple.
- Tolerances: links that the user defines (for example temperature that changes stiffness and motor constant together).

### Architecture
```
toolkit/
  index.html        shell + hash router (#msd, #pid, …)
  css/style.css
  js/lib.js         complex maths, polynomials, root finder, LTI simulation, SVG plots, input UI
  js/m-*.js         one file per module (register → inputs, compute, render)
                    msd, twomass, vib, pid, traj, lorentz, reluct, piezo, opamp, pwm, deb, thermal, digital, quick
  js/learn.js       topics, main ideas, experiments, worked example, card pictures, live hero
  tests/            calc.test.js (node tests/calc.test.js), harness.js (headless loader)
```
Verification: each module is checked against the book's worked examples. Example: Section 4.4.2, a mass–spring system with 100 Hz crossover, gives k_p ≈ 3.3·10⁴ N/m, f_i = 10 Hz, f_d = 33 Hz, f_t = 330 Hz and about 55° phase lead.
