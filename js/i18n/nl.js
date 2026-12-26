/* Nederlands interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js nl */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.nl = {
  "1jsxhz2": "Voorinstelling", // Preset
  "ndei90": "Kies een voorinstelling…", // Choose a preset…
  "kqoxa5": "Standaardwaarden herstellen", // Reset to defaults
  "51i0on": "De invoer van alle modules als één JSON-bestand downloaden", // Download the inputs of every module as one JSON file
  "1k42zny": "Ontwerp opslaan", // Save design
  "101b115": "Een eerder opgeslagen ontwerpbestand laden", // Load a design file saved earlier
  "2xofo9": "Ontwerp openen", // Open design
  "thnxru": "Overzicht", // Overview
  "cms19o": "Paragraaf", // Section
  "9zccf0": "Link kopiëren", // Copy link
  "uwo24i": "Rapport afdrukken", // Print report
  "p4774m": "Kopieer deze link:", // Copy this link:
  "foo2qb": "Link gekopieerd", // Link copied
  "jka5fv": "Rapport", // Report
  "17s6ks8": "Invoer", // Inputs
  "1s3nrrb": "Deze invoer opnieuw openen:", // Open these inputs again:
  "1l0xxoj": "Sluiten", // Close
  "16us7mj": "Taal", // Language
  "tarftp": "Dynamisch foutenbudget", // Dynamic error budget
  "1w5kaxa": "Foutenbudget", // Error budget
  "15le1fq": "Ruis- en verstoringsspectra combineren tot een cumulatief vermogensspectrum en de totale RMS-fout.", // Combine noise and disturbance spectra into a cumulative power spectrum and total RMS error
  "oma5x5": "Ongecorreleerde foutbronnen tellen op in vermogen, niet in amplitude. Beschrijf elke bron met haar spectrum. Het cumulatieve vermogensspectrum laat dan zien welke bron domineert en in welke frequentieband je haar moet aanpakken.", // Uncorrelated error sources add in power, not in amplitude. Describe each source by its spe
  "12vj743": "Meting", // Measurement
  "342vz9": "Eis (3σ)", // Requirement (3σ)
  "auevmw": "Budget", // Budget
  "17vyfhp": "Laagste frequentie", // Lowest frequency
  "jgtoo9": "Hoogste frequentie", // Highest frequency
  "5w7cvt": "Totale σ (RMS)", // Total σ (RMS)
  "1ilrmvv": "Marge", // Margin
  "17g8bhy": "Grootste bijdrage", // Largest contributor
  "1wfrwgq": "Bemonstering, vertraging en ADC-resolutie", // Sampling, delay and ADC resolution
  "1r1ofyo": "Bemonstering & ADC", // Sampling & ADC
  "uhf113": "Fase verloren aan bemonstering en latentie, maximale bandbreedte, kwantisatieruis en aliasing.", // Phase lost to sampling and latency, maximum bandwidth, quantisation noise and aliasing.
  "18dtu9a": "Elke digitale regellus betaalt voor zijn bemonstering met tijdvertraging, en vertraging kost fase evenredig met de frequentie. Controleer hoeveel fasemarge naar de computer gaat, of de ADC je positie oplost en waar signalen buiten de band naartoe vouwen.", // Every digital loop pays for its sampling with time delay, and delay costs phase in proport
  "bfq956": "Digitale regeling", // Digital control
  "1sb97ix": "Bemonsteringsfrequentie f_s", // Sample frequency f_s
  "3xwjfb": "Timing", // Timing
  "cinzxx": "Kruisfrequentie f_c", // Loop crossover f_c
  "1hxc1dr": "Rekenvertraging", // Computation delay
  "e04u95": "uitgang 1 sample later", // output 1 sample later
  "1mwvaz2": "ADC-/sensorlatentie", // ADC/sensor latency
  "hiksel": "Fasebudget voor vertraging", // Phase budget for delay
  "btrqux": "ADC-resolutie", // ADC resolution
  "1oeppf3": "Omzetter", // Converter
  "15zxvia": "ADC-ingangsbereik (volle schaal)", // ADC input range (full scale)
  "1ox4vuw": "Sensorgevoeligheid", // Sensor sensitivity
  "sv2kxl": "bv. 10 V/mm", // e.g. 10 V/mm
  "10wihyp": "Frequentie van het testsignaal", // Test signal frequency
  "uj71dt": "Aliasing", // Aliasing
  "wzkq3i": "Industriële servo, 4 kHz", // Industrial servo, 4 kHz
  "1x3f1j6": "High-end stage, 20 kHz", // High-end stage, 20 kHz
  "qygugk": "Capacitieve sensor 10 V / 100 µm, 18 bit", // Capacitive sensor 10 V / 100 µm, 18-bit
  "1hmqfa3": "Faseverlies bij f_c", // Phase lost at f_c
  "a6gevn": "Max. f_c voor het budget", // Max f_c for budget
  "gxpjho": "Nyquistfrequentie", // Nyquist frequency
  "cllq8o": "LSB (positie)", // LSB (position)
  "nangqy": "Kwantisatieruis σ", // Quantisation noise σ
  "1dk5lrn": "Ideale SNR", // Ideal SNR
  "29i1ba": "Meetbereik", // Measurement range
  "11ebcjg": "Dimensionering van Lorentz-actuatoren", // Lorentz actuator sizing
  "17lswdz": "Lorentz", // Lorentz
  "1f3r0ov": "Krachtconstante Bℓ, steilheid F²/P, warmte, elektrische tijdconstante, bewegingsdemping en schokbegrenzing.", // Force constant Bℓ, steepness F²/P, heat, electrical time constant, motion damping and jerk
  "1hv1pbx": "Een Lorentz-actuator (voice coil) levert een kracht evenredig met de stroom en bijna geen stijfheid. Daarom is hij de standaardkeuze voor precisiestages. Dimensioneer hem op zijn steilheid: hoeveel kracht je krijgt per watt warmte.", // A Lorentz (voice-coil) actuator gives a force proportional to current and almost no stiffn
  "152av8f": "Actuatoren", // Actuators
  "1chivwn": "Fluxdichtheid in de luchtspleet B", // Air-gap flux density B
  "13pk6tl": "Magneet en spoel", // Magnet and coil
  "1kfmpns": "Windingen in het veld N", // Turns in field N
  "1ig8ni9": "Actieve lengte per winding", // Active length per turn
  "jn6s5": "Spoelweerstand R", // Coil resistance R
  "18s3km": "Spoelinductie L", // Coil inductance L
  "swbta5": "Benodigde kracht F", // Required force F
  "1b4reem": "Werkpunt", // Operating point
  "1g406qb": "Snelheid bij die kracht", // Velocity at that force
  "161wnqp": "Bewegende massa", // Moving mass
  "j5v6wd": "Voedingsspanning van de versterker", // Amplifier supply voltage
  "8bx1yc": "Versterker", // Amplifier
  "z1bjkt": "Uitgangsimpedantie van de versterker", // Amplifier output impedance
  "18nawqh": "laag = spanningsbron", // low = voltage source
  "1hzcrha": "Toegestane warmte P_max", // Allowed heat P_max
  "1nq8ug4": "Kleine voice coil (10 N-klasse)", // Small voice-coil (10 N class)
  "177ats4": "Lineaire-motorspoel (500 N-klasse)", // Linear motor coil (500 N class)
  "fkr9xi": "Stroombronsturing (hoge Rs)", // Current-source drive (high Rs)
  "rwq560": "Steilheid S = (Bℓ)²/R", // Steepness S = (Bℓ)²/R
  "1gsrs9n": "Stroom voor F", // Current for F
  "1awxyou": "Warmte bij F", // Heat at F
  "1oy0edr": "Continue kracht bij P_max", // Continuous force at P_max
  "1pic7z6": "Benodigde spanning", // Voltage needed
  "crujdt": "Elektrische τ_e = L/R", // Electrical τ_e = L/R
  "txyjis": "EM-demping c", // EM damping c
  "1d8625b": "Max. dF/dt (schok)", // Max dF/dt (jerk)
  "1r8bsal": "Statische kracht bij V_s", // Static force at V_s
  "1c6bwy5": "Massa–veer–demper", // Mass–spring–damper
  "1oz7183": "Massa–veer", // Mass–spring
  "xf9qix": "Eigenfrequentie, demping, Q, compliantie, transmissibiliteit en stapresponsie van één vrijheidsgraad.", // Natural frequency, damping, Q, compliance, transmissibility and step response of a single 
  "1qslmzu": "De bouwsteen van elk bewegingssysteem. Stel massa, stijfheid en demping in en zie de compliantie, de doorgifte van vloertrillingen, de polen en de tijdresponsie.", // The building block of every motion system. Set mass, stiffness and damping to see the comp
  "16i0wlj": "Dynamica", // Dynamics
  "db96wa": "Massa m", // Mass m
  "195l95g": "Mechanica", // Mechanics
  "1qlyfkj": "Stijfheid k", // Stiffness k
  "16kqnaw": "Dempingsverhouding ζ", // Damping ratio ζ
  "hq78ci": "Stapkracht F₀", // Step force F₀
  "1smgd4x": "Excitatie", // Excitation
  "231ci5": "Verstoringsfrequentie", // Disturbance frequency
  "qpl8uv": "Licht gedempte stage met elastische scharnieren (ζ = 0,01)", // Lightly damped flexure stage (ζ = 0.01)
  "585wej": "Kritisch gedempt (ζ = 1)", // Critically damped (ζ = 1)
  "1cjz6zz": "Trillingsisolator, 1 Hz bij 500 kg", // Vibration isolator, 1 Hz on 500 kg
  "de143m": "Boek 4.4.2 veergelagerde massa, f₀ ≈ 3,3 Hz", // Book 4.4.2 spring-supported mass, f₀ ≈ 3.3 Hz
  "1s6kuzu": "Eigenfrequentie f₀", // Natural frequency f₀
  "18n8cvu": "Kwaliteitsfactor Q", // Quality factor Q
  "74rwam": "Statische compliantie", // Static compliance
  "1p2wg7d": "Piekcompliantie", // Peak compliance
  "1vpzwh4": "Gedempte frequentie", // Damped frequency
  "102gxd6": "Opamp-trappen en actieve filters", // Op-amp stages and active filters
  "ash7cn": "Opamps & filters", // Op-amps & filters
  "1vmqyio": "Versterking-bandbreedteproduct, slew rate en ruis van een versterkertrap; ontwerp van Sallen-Key-filters en hun fasekosten; transimpedantieversterker voor fotodiodes.", // Gain–bandwidth, slew rate, noise of an amplifier stage; Sallen-Key filter design and its p
  "nfdrsq": "Sensorelektronica zit binnen de regellus. Elke trap voegt ruis toe, en elk filter voegt fasenaijling toe bij de kruisfrequentie. Dimensioneer de versterker, het anti-aliasingfilter en de fotodiode-ingangstrap, en zie wat ze de lus kosten.", // Sensor electronics sit inside the control loop. Every stage adds noise, and every filter a
  "82whm4": "Elektronica", // Electronics
  "1qhh3sj": "Versterking-bandbreedteproduct", // Gain–bandwidth product
  "9yehkp": "Opamp", // Op-amp
  "17effhk": "Slew rate", // Slew rate
  "1l95iid": "Spanningsruis e_n", // Voltage noise e_n
  "glu81a": "Stroomruis i_n", // Current noise i_n
  "1tc03pk": "Niet-inverterende versterking", // Non-inverting gain
  "gf1qi2": "Versterkertrap", // Amplifier stage
  "1k0fxg6": "Terugkoppelweerstand R_f", // Feedback resistor R_f
  "zycqa5": "Bronweerstand", // Source resistance
  "1n48cjx": "Uitgangsamplitude (piek)", // Output amplitude (peak)
  "1kfkcuv": "Kantelfrequentie van het filter", // Filter cut-off
  "15bh1mm": "Laagdoorlaat 2e orde (Sallen-Key, versterking 1)", // 2nd-order low-pass (Sallen-Key, unity gain)
  "nrnldq": "Karakteristiek", // Response
  "rglgq8": "Butterworth (Q = 0,707)", // Butterworth (Q = 0.707)
  "196esfh": "Bessel (Q = 0,577)", // Bessel (Q = 0.577)
  "1x20qfn": "Chebyshev 1 dB (Q = 0,957)", // Chebyshev 1 dB (Q = 0.957)
  "3qdwrf": "Gekozen C₂ (naar massa)", // Chosen C₂ (to ground)
  "fbbkwd": "Kruisfrequentie van de bewegingslus", // Motion loop crossover
  "1msg4i8": "Transimpedantie R_f", // Transimpedance R_f
  "2i1iwz": "Transimpedantieversterker voor fotodiodes", // Photodiode transimpedance amplifier
  "103y9f9": "Fotodiode + ingangscapaciteit", // Photodiode + input capacitance
  "1k7ldp4": "Precisie, ruisarm (OPA-klasse 1,1 nV)", // Precision low-noise (OPA-class 1.1 nV)
  "1rhmsgq": "Snelle trap, anti-aliasing voor 10 kHz bemonstering", // Fast stage for 10 kHz sampling anti-alias
  "1u75xed": "Ingangstrap voor PSD / kwadrantfotodiode", // PSD / quadrant photodiode front-end
  "ma4oig": "Fasekosten bij f_c van de lus", // Phase cost at loop f_c
  "ho7ggk": "Bandbreedte van de trap", // Stage bandwidth
  "eaw9a5": "Vol-vermogensbandbreedte", // Full-power bandwidth
  "12ujlhl": "Ingangsgerelateerde ruis", // Input-referred noise
  "5ltq17": "Uitgangsruis (RMS)", // Output noise (RMS)
  "1yc56r": "Groepslooptijd van het filter", // Filter group delay
  "p2nmd4": "TIA-terugkoppel-C_f", // TIA feedback C_f
  "vzplpo": "PID-ontwerp met loop-shaping", // PID loop-shaping designer
  "iyjhj3": "PID-ontwerper", // PID designer
  "w35n8g": "Stem een getemde PID af met de α-regel op een model of een gemeten FRF. Bekijk marges, S, T, Nyquist, stapresponsie en digitale C-code.", // Tune a tamed PID with the α-rule on a model or a measured FRF. See margins, S, T, Nyquist,
  "q3mc0m": "Kies de gewenste kruisfrequentie. Het gereedschap plaatst de D-actie, de tamming en de integrator met de α-regel uit het boek en schaalt de versterking tot één bij de kruisfrequentie. Daarna toont het wat de lus echt haalt, inclusief vertraging en resonanties, en zet het resultaat om in een digitaal filter.", // Pick the crossover frequency you want. The tool places the D-action, taming and integrator
  "s6awzi": "Bewegingsregeling", // Motion control
  "5sldpf": "Procesmodel", // Plant model
  "13c41f6": "Proces", // Plant
  "em73v2": "Massa (+ optionele veer)", // Mass (+ optional spring)
  "1hzrlhm": "Tweelichamensysteem, gecoloceerde sensor", // Two-body, collocated sensor
  "7826ks": "Tweelichamensysteem, niet-gecoloceerde sensor", // Two-body, non-collocated sensor
  "1trbp3g": "Star lichaam + modes (modale som)", // Rigid body + modes (modal sum)
  "tcp54p": "Gemeten FRF (gegevens plakken)", // Measured FRF (paste data)
  "1dn990q": "Bewegende massa m", // Moving mass m
  "mhidx4": "Ophangstijfheid k", // Suspension stiffness k
  "1nlr7ds": "Ophangdemping ζ", // Suspension damping ζ
  "150ortu": "Tweede massa m₂", // Second mass m₂
  "1eiwdrx": "Koppelstijfheid k₁₂", // Coupling stiffness k₁₂
  "14vobct": "Koppeldemping ζ₁₂", // Coupling damping ζ₁₂
  "depfs4": "Vertraging in de lus", // Loop delay
  "1h631xf": "bemonstering + rekenen + ADC", // sampling + compute + ADC
  "18gwsn6": "Gewenste kruisfrequentie f_c", // Target crossover f_c
  "18rvg69": "Regelaar", // Controller
  "dmo2rt": "Frequentieverhouding α", // Frequency ratio α
  "go9nph": "Tamming-laagdoorlaat", // Taming low-pass
  "9h0s7p": "1e orde bij f_t", // 1st order at f_t
  "1w3vsl0": "2e orde bij f_t (ζ = 0,7)", // 2nd order at f_t (ζ = 0.7)
  "8wo6uc": "Integrator", // Integrator
  "1t8rbfw": "Aan, f_i = f_d/α", // On, f_i = f_d/α
  "3vkx59": "Uit (PD)", // Off (PD)
  "2qgi2t": "Notchfilter", // Notch filter
  "1ve1mpl": "Notch", // Notch
  "3tlu3u": "Uit", // Off
  "qvtz3k": "Aan", // On
  "1oihuyb": "Notchfrequentie", // Notch frequency
  "j2n3hv": "Demping van het notch-nulpunt", // Notch zero damping
  "djhmj": "Demping van de notch-pool", // Notch pole damping
  "1bfg7ld": "Bemonsteringsfrequentie van de regelaar", // Controller sample rate
  "1y39xtv": "Digitale implementatie", // Digital implementation
  "1lhpc4z": "Tustin-prewarping", // Tustin prewarping
  "z3ghht": "Prewarping bij f_c", // Prewarp at f_c
  "q3tvf2": "Geen (gewone bilineaire transformatie)", // None (plain bilinear)
  "p7i7w9": "Filterstructuur voor export", // Filter structure for export
  "1nyt2h1": "Tweede-ordesecties, double", // Second-order sections, double
  "1dsq8fr": "Tweede-ordesecties, vaste komma 32 bit", // Second-order sections, fixed point 32-bit
  "z5z4ah": "Tweede-ordesecties, vaste komma 16 bit", // Second-order sections, fixed point 16-bit
  "1619p2o": "Directe vorm, één filter (double)", // Direct form, one filter (double)
  "17zbctd": "Boek 4.4.2: veergelagerde massa, 100 Hz", // Book 4.4.2: spring-supported mass, 100 Hz
  "1xvut0u": "Vrije stage van 5 kg, 200 Hz, 100 µs vertraging", // Free 5 kg stage, 200 Hz, 100 µs delay
  "15qged9": "Niet-gecoloceerde resonantie nabij de kruisfrequentie", // Non-collocated resonance near crossover
  "he5jku": "Gecoloceerd met notch op de resonantie", // Collocated with notch on resonance
  "1mfhl1m": "Multimodale stage: 2 kg + 3 modes (modale som), 120 Hz", // Multi-mode stage: 2 kg + 3 modes (modal sum), 120 Hz
  "y9kvtm": "Voorbeeld gemeten FRF (stage van 2 kg)", // Measured FRF example (2 kg stage)
  "1empg2d": "Gesloten lus", // Closed loop
  "1wq9w9b": "Proportionele versterking k_p", // Proportional gain k_p
  "d8rgia": "Bereikte kruisfrequentie", // Achieved crossover
  "bu9rhi": "Fasemarge", // Phase margin
  "1bzxvss": "Versterkingsmarge", // Gain margin
  "1lysdwt": "Piekgevoeligheid", // Peak sensitivity
  "1be3wlx": "Onderste versterkingsmarge", // Lower gain margin
  "1o81py9": "f_i · f_d · f_t [Hz]", // f_i · f_d · f_t [Hz]
  "mv4pgv": "Faseverlies door vertraging bij f_c", // Delay phase loss at f_c
  "1r3uwq0": "Gemeten proces", // Measured plant
  "1ujk0ak": "Piëzo-elektrische stapelactuator", // Piezoelectric stack actuator
  "1mngyqe": "Piëzo", // Piezo
  "1op52nq": "Vrije slag, stijfheid, blokkeerkracht, slag onder belasting, capaciteit, stroombegrensde bandbreedte en resonantie.", // Free stroke, stiffness, blocked force, loaded stroke, capacitance, current-limited bandwid
  "mnqjyh": "Een piëzostapel is een zeer stijve, zeer sterke veer waarvan je de rustlengte met een spanning instelt. Hij is uitstekend voor nanometerslagen bij hoge bandbreedte. Elektrisch is het een grote condensator die de versterker moet opladen.", // A piezo stack is a very stiff, very strong spring whose rest length you set with a voltage
  "1rkb7hp": "Stapellengte", // Stack length
  "28es2n": "Stapel", // Stack
  "wqg6ai": "Doorsnede-oppervlak", // Cross-section area
  "uidfjw": "Laagdikte", // Layer thickness
  "y5fal6": "Elasticiteitsmodulus (E)", // Young's modulus (E)
  "xvtikr": "Relatieve permittiviteit εᵣ", // Relative permittivity εᵣ
  "1q5zigr": "Dichtheid", // Density
  "qt5llg": "Max. spanning (unipolair)", // Max voltage (unipolar)
  "14b5ioq": "Aansturing en belasting", // Drive and load
  "14chcei": "Piekstroom van de versterker", // Amplifier peak current
  "1bo8htf": "Externe belastingsstijfheid", // External load stiffness
  "1tt0v6o": "Bewogen massa", // Moved mass
  "15caa7z": "Kleine stapel 5×5×9 mm", // Small stack 5×5×9 mm
  "1k8rpep": "Grote stapel 10×10×36 mm", // Large stack 10×10×36 mm
  "1vurztu": "Hoogspannings-bulkstapel", // High-voltage bulk stack
  "qsso3h": "Slag onder belasting", // Stroke under load
  "138m9ba": "Stapelstijfheid", // Stack stiffness
  "15ihomg": "Blokkeerkracht", // Blocked force
  "11up7q1": "Lagen n", // Layers n
  "1qp16l": "Capaciteit", // Capacitance
  "19dzhp8": "f bij volle slag (stroomgrens)", // Full-stroke f (current limit)
  "y2lq03": "Resonantie met belasting", // Resonance with load
  "gkyf7q": "Opgeslagen energie ½CV²", // Stored energy ½CV²
  "dsj7xy": "Geschakelde vermogensversterker", // Switched-mode power amplifier
  "1i1ien9": "Vermogensversterker", // Power amplifier
  "q7jcun": "LC-uitgangsfilter met een echte actuatorbelasting, dempingsnetwerk (Zobel), rimpel, MOSFET-verliezen en rendement.", // LC output filter with a real actuator load, damping (Zobel) network, ripple, MOSFET losses
  "dbnci": "Een geschakelde versterker stuurt de actuator met efficiënte aan/uit-pulsen en een LC-filter dat de schakelfrequentie verwijdert. Een inductieve actuator dempt dat filter nauwelijks. Zonder dempingsnetwerk wordt ruis rond de LC-kantelfrequentie versterkt.", // A switched-mode amplifier drives the actuator with efficient on/off pulses and an LC filte
  "btp17u": "Eindtrap", // Output stage
  "1nybcq8": "Brug", // Bridge
  "1qzc1pl": "Halve brug", // Half bridge
  "xhjr1f": "Volle (H-)brug, bipolair", // Full (H) bridge, bipolar
  "2i796b": "Busspanning", // Bus voltage
  "1cb3r49": "Schakelfrequentie", // Switching frequency
  "mzallq": "MOSFET R_ds,on", // MOSFET R_ds,on
  "16hdhuf": "Schakeltijd", // Switching transition time
  "1qu2s47": "Filterspoel L", // Filter inductor L
  "iuixwu": "Uitgangsfilter", // Output filter
  "1esf58y": "Filtercondensator C", // Filter capacitor C
  "1w762my": "Dempingsnetwerk (Zobel)", // Damping network (Zobel)
  "4jza2c": "Zobel-weerstand", // Zobel resistor
  "1hbj6b1": "Zobel-condensator", // Zobel capacitor
  "1wkoz77": "Actuatorweerstand", // Actuator resistance
  "1gv2gmy": "Actuatorbelasting", // Actuator load
  "1sepzw6": "Actuatorinductie", // Actuator inductance
  "1se1xdd": "Belastingsstroom (RMS)", // Load current (RMS)
  "1xy2cdc": "Voorbeeld boek 6.3: 1 mH / 0,33 µF, 5 Ω + spoel van 8 mH", // Book 6.3 example: 1 mH / 0.33 µF, 5 Ω + 8 mH coil
  "5avbx": "Hetzelfde, zonder dempingsnetwerk", // Same, without damping network
  "1r0ssuf": "Aandrijving voor lineaire motor met hoge stroom", // High-current linear motor drive
  "1l6l8wq": "Resonantiepiek van het filter", // Filter resonance peak
  "mnlr81": "LC-kantelfrequentie f₀", // LC corner f₀
  "164d3kp": "Demping bij f_sw", // Attenuation at f_sw
  "1uku1nr": "Spoelrimpel (top-top)", // Inductor ripple (p-p)
  "11k3i5w": "Rimpel op de uitgangsspanning", // Output voltage ripple
  "48ep2w": "Rendement", // Efficiency
  "fp7whs": "Max. uitgangsspanning", // Max output voltage
  "g1ed93": "Belasting-τ_e = L_a/R_a", // Load τ_e = L_a/R_a
  "174wzfv": "Snelle precisieberekeningen", // Precision quick-calcs
  "etdpym": "Snelle berekeningen", // Quick calcs
  "e2k2bn": "Abbe- en cosinusfouten, thermische uitzetting, capacitieve sensoren, interferometerresolutie en brekingsindex van lucht, Johnsonruis, optische resolutie.", // Abbe and cosine errors, thermal expansion, capacitive sensors, interferometer resolution a
  "1mag9fp": "Kleine sommen die je elke dag maakt bij het opzetten van een meetlus. Elke kaart beantwoordt één vraag. Ze worden allemaal bijgewerkt terwijl je typt.", // Small sums you do every day when you lay out a metrology loop. Each card answers one quest
  "1uehf8b": "Metrologie", // Metrology
  "18t13fu": "Abbe-offset", // Abbe offset
  "1z6k6j": "Abbe- en cosinusfout", // Abbe and cosine error
  "18ecf0t": "Rotatiefout van de geleiding", // Guide rotation error
  "5df717": "Gemeten lengte", // Measured length
  "1whl0c6": "Uitlijnfouthoek", // Misalignment angle
  "1kk17cw": "Materiaal", // Material
  "ipjpyt": "Thermische uitzetting", // Thermal expansion
  "1urn57f": "Aluminium · 23 ppm/K", // Aluminium · 23 ppm/K
  "1paff85": "Staal · 11,5 ppm/K", // Steel · 11.5 ppm/K
  "1yc3hv1": "Roestvast staal · 16 ppm/K", // Stainless steel · 16 ppm/K
  "1kcxfyz": "Invar 36 · 1,2 ppm/K", // Invar 36 · 1.2 ppm/K
  "kqbvcs": "SiSiC · 2,6 ppm/K", // SiSiC · 2.6 ppm/K
  "y7dxw4": "Graniet · 7 ppm/K", // Granite · 7 ppm/K
  "1v622id": "Zerodur · 0,05 ppm/K", // Zerodur · 0.05 ppm/K
  "1r4jlom": "Kwartsglas · 0,5 ppm/K", // Fused silica · 0.5 ppm/K
  "1kpdcfp": "Lengte", // Length
  "oa92x7": "Temperatuurverandering", // Temperature change
  "tfsg4l": "Elektrode-oppervlak", // Electrode area
  "17z6vvq": "Capacitieve sensor", // Capacitive sensor
  "1bce54f": "Spleet", // Gap
  "1wxe01p": "Lasergolflengte", // Laser wavelength
  "1qofjch": "Laserinterferometer", // Laser interferometer
  "x6dp8t": "Optische vouwfactor", // Optical fold factor
  "1c46ozk": "2 · lineair (kubushoek)", // 2 · linear (cube corner)
  "3bk8gz": "4 · vlakke spiegel", // 4 · plane mirror
  "106f73o": "8 · dubbele vlakke spiegel", // 8 · double plane mirror
  "ol5iod": "Elektronische interpolatie", // Electronic interpolation
  "sdqrd1": "Meetweg door lucht", // Measurement path in air
  "1dokrf": "Verandering van luchttemperatuur", // Air temperature change
  "17n592q": "Drukverandering", // Pressure change
  "1ucqhbs": "Vochtigheidsverandering", // Humidity change
  "2410g": "Weerstand", // Resistance
  "1l4gx1m": "Johnsonruis", // Johnson noise
  "1ujnkyd": "Temperatuur", // Temperature
  "5lc0i": "Bandbreedte", // Bandwidth
  "183pqu0": "Golflengte", // Wavelength
  "oa5k9n": "Optische resolutie", // Optical resolution
  "1qjfr1g": "Numerieke apertuur NA", // Numerical aperture NA
  "13ppx2p": "Abbe-fout", // Abbe error
  "1nopvtc": "Thermische ΔL", // Thermal ΔL
  "8t6uk8": "Interferometerres.", // Interferometer res.
  "1hti9i8": "Fout door brekingsindex van lucht", // Air-index error
  "jywx4g": "Reluctantie- en hybride actuatoren", // Reluctance and hybrid actuators
  "p2kx07": "Reluctantie", // Reluctance
  "tuwgn7": "Aantrekkingskracht, fluxdichtheid, verzadiging, inductie, negatieve stijfheid en linearisatie met PM-voorspanning.", // Attraction force, flux density, saturation, inductance, negative stiffness, and PM-biased 
  "vmylne": "Reluctantie-actuatoren trekken ijzer over een luchtspleet. Per volume en per warmte zijn ze veel sterker dan Lorentz-actuatoren. De prijs is een kracht die groeit met het kwadraat van de stroom en het omgekeerde kwadraat van de spleet, wat een negatieve stijfheid geeft waartegen de regelaar moet vechten.", // Reluctance actuators pull iron across an air gap. Per unit of volume and heat they are far
  "10tsp0t": "Windingen N", // Turns N
  "9wgb0b": "Elektromagneet (reluctantie van het ijzer verwaarloosd)", // Electromagnet (iron reluctance neglected)
  "ot9hgl": "Stroom I", // Current I
  "1jiwr3a": "Luchtspleet g (elk)", // Air gap g (each)
  "1de29s6": "Pooloppervlak A (elk)", // Pole face area A (each)
  "1hjj9ia": "Aantal spleten in het circuit", // Number of gaps in circuit
  "1nx5by1": "U-kern = 2", // U-core = 2
  "66if70": "Verzadigingsfluxdichtheid", // Saturation flux density
  "qhmdus": "PM-voorspanningsfluxdichtheid B₀", // PM bias flux density B₀
  "zhjp2l": "Hybride (PM-voorgespannen, dubbelzijdig)", // Hybrid (PM-biased, double-sided)
  "iab8qi": "Actuator voor snelle stuurspiegel (klein)", // Fast steering mirror actuator (small)
  "12v6vlw": "Segment van een magnetisch lager", // Magnetic bearing segment
  "csqvjy": "Solenoïde / relaisachtig", // Solenoid / relay-like
  "kx12tv": "Aantrekkingskracht", // Attraction force
  "q7wxpm": "Fluxdichtheid in de spleet", // Gap flux density
  "psd0vc": "Stroom tot verzadiging", // Current to saturate
  "1kxw7n8": "Krachtconstante ∂F/∂I", // Force constant ∂F/∂I
  "k8x407": "Negatieve stijfheid", // Negative stiffness
  "1o5xdcp": "Inductie", // Inductance
  "1v78i56": "Hybride kracht bij I", // Hybrid force at I
  "1v4bo3s": "Hybride neg. stijfheid", // Hybrid neg. stiffness
  "1qfvdih": "Thermische drift in de meetlus", // Thermal drift in the metrology loop
  "1cif00b": "Thermische drift", // Thermal drift
  "1uxwr7e": "Uitzetting door een warmtelast en door de omgeving: stationaire drift, tijdconstanten voor geleiding en convectie, materiaalkeuze en compensatie met het thermisch centrum.", // Expansion from a heat load and from the room: steady drift, conduction and convection time
  "12q492r": "Thermische effecten zijn traag, maar op nanometerniveau bepalen ze vaak de uiteindelijke grens (paragraaf 9.5.1.1, „Thermal, the final frontier”). Een warmtebron in het frame buigt en rekt het, en schommelingen van de kamertemperatuur bewegen alles een beetje. Kies hier het materiaal en de geometrie en zie hoe ver en hoe snel de meetlus verloopt.", // Thermal effects are slow, but at nanometre level they often set the final limit (Section 9
  "yrpvtk": "Deel van de meetlus", // Part of the metrology loop
  "y6maub": "Aluminium 6061 · α 23,6 ppm/K", // Aluminium 6061 · α 23.6 ppm/K
  "1xzrgqj": "Staal (C45) · α 11,5 ppm/K", // Steel (C45) · α 11.5 ppm/K
  "1bonob1": "Roestvast staal 304 · α 16,0 ppm/K", // Stainless steel 304 · α 16.0 ppm/K
  "qzv4gr": "Invar 36 · α 1,30 ppm/K", // Invar 36 · α 1.30 ppm/K
  "1ftoxbj": "Titanium Ti-6Al-4V · α 8,60 ppm/K", // Titanium Ti-6Al-4V · α 8.60 ppm/K
  "h9lsul": "Koper · α 16,5 ppm/K", // Copper · α 16.5 ppm/K
  "vtk6kh": "Graniet · α 7,00 ppm/K", // Granite · α 7.00 ppm/K
  "gajc0g": "Aluminiumoxide Al₂O₃ 99,5 % · α 7,50 ppm/K", // Alumina Al₂O₃ 99.5 % · α 7.50 ppm/K
  "mtsx2f": "SiSiC-keramiek · α 2,60 ppm/K", // SiSiC ceramic · α 2.60 ppm/K
  "18hm9n": "Silicium · α 2,60 ppm/K", // Silicon · α 2.60 ppm/K
  "1fr78dw": "Kwartsglas · α 0,550 ppm/K", // Fused silica · α 0.550 ppm/K
  "19z2zrk": "Zerodur (klasse 0) · α 0,0200 ppm/K", // Zerodur (class 0) · α 0.0200 ppm/K
  "1l2wlwk": "Lengte (referentiepunt tot sensor)", // Length (reference point to sensor)
  "vx3uzh": "Doorsnede", // Cross-section
  "14e9mok": "Warmte in het verre uiteinde", // Heat into the far end
  "38m6lm": "motor, sensor of elektronica", // motor, sensor or electronics
  "15dp951": "Warmtelast", // Heat load
  "oxkstr": "Uniforme temperatuurverandering", // Uniform temperature change
  "1zc80q": "Omgeving", // Environment
  "1gvhsxn": "Schommeling van de luchttemperatuur (amplitude)", // Air temperature swing (amplitude)
  "809ats": "Periode van de schommeling", // Period of the swing
  "h4yrd3": "cyclus van de airconditioning", // air-conditioning cycle
  "1ei2our": "Warmteoverdracht naar lucht h", // Heat transfer to air h
  "1ha1ss5": "≈ 5 stilstaande lucht, 20–50 geforceerd", // ≈ 5 still air, 20–50 forced
  "1jysp1o": "Warmteverlies langs de zijkanten", // Heat loss along the sides
  "ileoik": "Geen (geïsoleerd, slechtste geval)", // None (insulated, worst case)
  "swxlji": "Naar de lucht, met h hierboven", // To the air, with h above
  "1cm4iu4": "Temperatuurverschil over de dikte", // Temperature difference across the thickness
  "12c2u0m": "één kant warmer dan de andere", // one side warmer than the other
  "zxrikn": "Buiging door een gradiënt", // Bending from a gradient
  "1kfg834": "Dikte in de richting van de gradiënt", // Thickness in the gradient direction
  "txsyvc": "Ondersteuning", // Support
  "12mpcgu": "Ingeklemd bij de referentie (uitkragend)", // Clamped at the reference (cantilever)
  "9rh41c": "Aan beide uiteinden ondersteund (doorbuiging in het midden)", // Supported at both ends (bow at mid-span)
  "13i9uum": "Compenserend materiaal", // Compensating material
  "15p8kdq": "Compensatie met het thermisch centrum", // Thermal-centre compensation
  "k5rgvp": "Aluminium 6061", // Aluminium 6061
  "1gzrxrd": "Staal (C45)", // Steel (C45)
  "1trmepp": "Roestvast staal 304", // Stainless steel 304
  "1u1pehc": "Invar 36", // Invar 36
  "l3b93g": "Titanium Ti-6Al-4V", // Titanium Ti-6Al-4V
  "1r76bg4": "Koper", // Copper
  "18t7615": "Graniet", // Granite
  "126ebsx": "Aluminiumoxide Al₂O₃ 99,5 %", // Alumina Al₂O₃ 99.5 %
  "uiar6a": "SiSiC-keramiek", // SiSiC ceramic
  "j8nava": "Silicium", // Silicon
  "wbtv7": "Kwartsglas", // Fused silica
  "1kpg7l1": "Zerodur (klasse 0)", // Zerodur (class 0)
  "r0zc49": "Boek 9.5.1.1: siliciumwafer van 300 mm, 1 K warmer", // Book 9.5.1.1: 300 mm silicon wafer, 1 K warmer
  "16sd35j": "Stalen meetstaaf, 0,5 W sensorwarmte", // Steel metrology bar, 0.5 W sensor heat
  "198wqut": "Dezelfde staaf in Invar", // Same bar in Invar
  "zpl17f": "Aluminium frame, motor van 5 W, geforceerde lucht", // Aluminium frame, 5 W motor, forced air
  "1gk1mye": "Zerodur-referentie in een lab met ±50 mK", // Zerodur reference in a ±50 mK lab
  "jsmhi5": "Drift door de warmtelast", // Drift from the heat load
  "13cayws": "Uitzetting door uniforme ΔT", // Uniform ΔT expansion
  "11jub6k": "Tijdconstante van geleiding", // Conduction time constant
  "y5mgmi": "Initiële driftsnelheid", // Initial drift rate
  "g26esy": "Tijdconstante van convectie", // Convective time constant
  "1xyooq6": "Drift door luchtschommeling", // Drift from air swing
  "1hmqx94": "Buigingsuitwijking aan het uiteinde", // Bending deflection at the end
  "564i8c": "Traject en feedforward", // Trajectory and feedforward
  "lct7nc": "Traject", // Trajectory
  "1jlpx22": "Derde-orde (schokbegrensde) setpoints: verplaatsingstijd, piek- en RMS-kracht, motorwarmte.", // Third-order (jerk-limited) setpoints: move time, peak and RMS force, motor heat.
  "11vadje": "Feedforward doet in een precisiestage het meeste werk. Terugkoppeling ruimt alleen op wat overblijft. Een schokbegrensd derde-orde setpoint houdt resonanties rustig. Het versnellingsprofiel maal de massa is de feedforwardkracht.", // Feedforward does most of the work in a precision stage. Feedback only cleans up what is le
  "1yy7dcl": "Slag", // Stroke
  "zaagxg": "Verplaatsing", // Move
  "1d6xppo": "Max. snelheid", // Max velocity
  "11d2713": "Max. versnelling", // Max acceleration
  "10ou0tt": "Max. schok", // Max jerk
  "9w7x2e": "Wachttijd na de verplaatsing", // Dwell after move
  "7d9879": "Belasting en motor", // Load and motor
  "1hx233x": "Motorsteilheid F²/P", // Motor steepness F²/P
  "leemqk": "zie de Lorentz-module", // see Lorentz module
  "1xalqss": "Scanachtige beweging van een waferstage", // Wafer stage scan-like move
  "3ew0qi": "Lange pick-and-place-slag", // Long pick-and-place stroke
  "h5n6il": "Korte stap, door schok bepaald", // Short step, jerk-dominated
  "ovwybh": "Verplaatsingstijd", // Move time
  "6eptx": "Pieksnelheid", // Peak velocity
  "1sfa1t2": "Piekversnelling", // Peak acceleration
  "1mnd4im": "Piekkracht m·a", // Peak force m·a
  "rzqk5f": "RMS-kracht (cyclus)", // RMS force (cycle)
  "7s2jw9": "Gemiddelde motorwarmte", // Average motor heat
  "gh2dit": "Schoktijd t_j", // Jerk time t_j
  "xj1q6s": "Tweelichamensysteem en eigenmodes", // Two-body system and eigenmodes
  "1sdojrd": "Eigenmodes", // Eigenmodes
  "tcpj8a": "Eigenfrequenties, modevormen, antiresonanties en de vier karakteristieke FRF-typen.", // Eigenfrequencies, mode shapes, anti-resonances and the four characteristic FRF types.
  "6e593m": "Twee massa's verbonden door een flexibele verbinding gedragen zich als een vierde-ordesysteem. Waar je duwt en waar je meet (gecoloceerd of niet) bepaalt of de extra mode helpt of je regellus ruïneert.", // Two masses joined by a compliant connection behave like a fourth-order system. Where you p
  "9iid7s": "Aangedreven massa m₁", // Actuated mass m₁
  "1hkko4c": "Fysisch tweelichamenmodel", // Physical two-body model
  "3ozbzv": "Ophangstijfheid k₁", // Suspension stiffness k₁
  "1kq8ubj": "0 = vrij zwevend", // 0 = free-floating
  "1ktnlo3": "Ophangdemping ζ₁", // Suspension damping ζ₁
  "1uys9ch": "Modale weging α", // Modal weighting α
  "qcjmdi": "sensorpositie", // sensor position
  "1lq97ll": "Verkenner van karakteristieke FRF-typen", // Characteristic FRF type explorer
  "rtk5jy": "Modefrequentie f₀", // Mode frequency f₀
  "3pazch": "Modale Q", // Modal Q
  "1n6s8f5": "Vrije stage met slap spiegelblok", // Free stage with soft mirror block
  "1et36vm": "Opgehangen massa met resonante belasting", // Suspended mass with resonant load
  "3d5ytf": "Gelijke massa's, stijve verbinding", // Equal masses, stiff link
  "ivd0no": "Demo type III uit het boek (α = −1)", // Book Type III demo (α = −1)
  "27huiv": "Interne mode f₀", // Internal mode f₀
  "1kckxby": "Starre-lichaamsmode", // Rigid-body mode
  "5sugvy": "Antiresonantie (x₁)", // Anti-resonance (x₁)
  "9x70h7": "Gereduceerde massa μ", // Reduced mass μ
  "1inp3e7": "Gecoloceerd type", // Collocated type
  "pli3xn": "Niet-gecoloceerd", // Non-collocated
  "hatk0n": "Veilige kruisfrequentie (niet-gecol.)", // Safe crossover (non-coll.)
  "1sra32f": "Ophangmode", // Suspension mode
  "1lxgat0": "Trillingsisolatie en balansmassa's", // Vibration isolation and balance masses
  "120t6vr": "Isolatie", // Isolation
  "1lxwmx1": "Zachte isolatie met skyhook-demping, een interne mode van het geïsoleerde frame, criteria voor vloertrillingen, en slag van de balansmassa en framekrachten.", // Soft isolation with skyhook damping, an internal mode of the isolated frame, floor vibrati
  "6z60y1": "Een precisiemachine heeft twee verdedigingslinies. Een zacht isolatiesysteem houdt vloertrillingen buiten, en balansmassa's vangen de reactiekrachten van de eigen snelle stages op. De isolator passief dempen maakt een deel van de isolatie ongedaan. Skyhook-demping doet dat niet.", // A precision machine has two lines of defence. A soft isolation system keeps floor vibratio
  "l5lazi": "Geïsoleerde massa", // Isolated mass
  "1t9j5mr": "Isolatie (vloer → frame → lading)", // Isolation (floor → frame → payload)
  "1s6ffhk": "Isolatorfrequentie", // Isolator frequency
  "1xv61gm": "Passieve demping ζ", // Passive damping ζ
  "1qngv7t": "Skyhook-demping ζ", // Skyhook damping ζ
  "167cyic": "Aandeel van de lading (bv. lens)", // Payload fraction (e.g. lens)
  "3k88iq": "Interne mode van de lading", // Internal mode of payload
  "1sqtd54": "Q van de interne mode", // Internal mode Q
  "1irsvad": "Niveau van vloertrillingen (vlak)", // Floor vibration level (flat)
  "12n5eda": "VC-A · 50 µm/s", // VC-A · 50 µm/s
  "1k34eur": "VC-B · 25 µm/s", // VC-B · 25 µm/s
  "1770ntx": "VC-C · 12,5 µm/s", // VC-C · 12.5 µm/s
  "nqef39": "VC-D · 6,25 µm/s", // VC-D · 6.25 µm/s
  "ath013": "VC-E · 3,12 µm/s", // VC-E · 3.12 µm/s
  "1gzk4g1": "ISO kantoor · 400 µm/s", // ISO office · 400 µm/s
  "ktb9fj": "Werkplaats · 800 µm/s", // Workshop · 800 µm/s
  "1uiskuy": "Eis aan de lading", // Payload requirement
  "71ny63": "Stagemassa", // Stage mass
  "1jrqg85": "Balansmassa", // Balance mass
  "1pikvh3": "Slag van de stage", // Stage stroke
  "131kl6r": "Versnelling van de stage", // Stage acceleration
  "vg6lg": "Centreerfrequentie van de balansmassa", // Balance-mass centring frequency
  "7qu5ll": "Herhalingsfrequentie van de beweging", // Move repetition frequency
  "vm9eh8": "Boek: meetframe van 2500 kg op luchtveren van 1 Hz", // Book: 2500 kg metrology frame on 1 Hz air mounts
  "fmia3z": "Alleen passieve demping (rubberachtig)", // Passive damping only (rubber-like)
  "144inrf": "Tafelmodel: 50 kg op elastomeren van 4 Hz", // Benchtop: 50 kg on 4 Hz elastomers
  "ckbss0": "Lading tegenover eis (slechtste band)", // Payload vs requirement (worst band)
  "1a7620k": "Verplaatsing van de lading", // Payload displacement
  "12irmcm": "Statische inzakking (veer)", // Static sag (spring)
  "c6wim2": "Verplaatsing van de balansmassa", // Balance-mass travel
  "1x8hk6d": "Reactiekracht", // Reaction force
  "1108uqj": "Kracht in het frame", // Force into frame
  "onrqou": "Over", // About
  "1gf4xsb": "Gebaseerd op <b>The Design of High Performance Mechatronics</b>, 3e druk", // Built on <b>The Design of High Performance Mechatronics</b>, 3rd ed.
  "ik91cb": "Ontwerpcalculators en visuele uitleg voor precisiebewegingssystemen", // Design calculators and visual explainers for precision motion systems
  "179z2k4": "Elke module zet een live calculator naast de fysica waar hij vandaan komt: schema, sleutelvergelijkingen en de ontwerpregels uit het boek. Invoer wordt in deze browser onthouden. Beweeg over een grafiek om waarden af te lezen.", // Each module puts a live calculator next to the physics it comes from: schematic, key equat
  "bqgxho": "Je invoer blijft in deze browser. Sla hem op als één ontwerpbestand om een ontwerp te archiveren, met een collega te delen of naar een andere computer mee te nemen.", // Your inputs are kept in this browser. Save them as one design file to archive a design, sh
  "r0wnai": "Belangrijkste ontwerpregels voor precisie", // Main design rules for precision
  "22zhcw": "Vrij naar de slotregels van hoofdstuk 9 en de PID-ontwerpstappen van paragraaf 4.4.8.", // Paraphrased from the closing rules of Chapter 9 and the PID design steps of Section 4.4.8.
  "bfbeqq": "<b>Ken je probleem</b>Leg eisen en specificaties vroeg vast en betrek de klant bij ontwerpbeslissingen.", // <b>Know your problem</b>Pin down requirements and specifications early, and keep the custo
  "cgl4b6": "<b>Maak je eigen probleem niet</b>Los verstoringsbronnen bij de bron op in plaats van ze verderop te compenseren.", // <b>Don't create your own problem</b>Solve disturbance sources at the source instead of com
  "1mm3mnz": "<b>Ken je hardware</b>Streef naar een gebalanceerd hardwareconcept met de meest deterministische dynamica. Mechatronica is integraal ontwerpen.", // <b>Know your hardware</b>Aim for a balanced hardware concept with the most deterministic d
  "1blrgk7": "<b>Software redt zwakke hardware niet</b>Regelsoftware verbergt hardwaretekortkomingen meestal ten koste van tijd en prestaties.", // <b>Software won't save weak hardware</b>Control software mostly hides hardware flaws at th
  "pkip5e": "<b>Terugkoppeling alleen voor robuustheid</b>Gebruik zoveel mogelijk feedforward. Terugkoppeling handelt de onbepaalde verstoringen af.", // <b>Feedback only for robustness</b>Use feedforward as much as possible. Feedback handles t
  "1kgw9ob": "<b>Meten is weten</b>Alleen wat gemeten kan worden kan precies zijn. Ontwerp de hele meetlus.", // <b>Measuring is knowing</b>Only what can be measured can be precise. Design the whole metr
  "1812a3u": "<b>Timing is essentieel</b>Latentie in bemonstering, berekening en communicatie kost fasemarge. Budgetteer haar.", // <b>Timing is essential</b>Latency in sampling, computation and communication eats phase ma
  "1ecp1ip": "<b>Startpunt voor PID</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>, f<sub>i</sub> = f<sub>c</sub>/10 (α ≈ 3) geeft ongeveer 45–55° fasemarge. Verfijn met loop-shaping.", // <b>PID starting point</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>,
  "vbjc34": "Vereenvoudigde, lineaire modellen met geconcentreerde parameters, bedoeld voor conceptontwerp en plausibiliteitscontroles. Verifieer definitieve ontwerpen met gedetailleerde modellen en metingen. Paragraafnummers verwijzen naar de 3e herziene druk (2020).", // Simplified, linear, lumped-parameter models intended for concept design and sanity checks.
  "2ap0kw": "Meer engineeringtools", // More engineering tools
  "dpmjo6": "MIT-licentie", // MIT License
  "1b6d3z8": "Een gratis set calculators en visuele uitleg in de browser voor ingenieurs, ontwerpers en studenten die werken aan zeer nauwkeurige bewegingssystemen: massa-veerdynamica en eigenmodes, trillingsisolatie, PID-loop-shaping met export naar digitale C-code, trajecten en feedforward, Lorentz-, reluctantie- en piëzoactuatoren, opamp-filters, geschakelde versterkers, dynamische foutenbudgetten, thermische drift, bemonstering en snelle precisieberekeningen. Alle berekeningen draaien in je browser en elke module toont haar vergelijkingen. Ontwerpen kunnen in een bestand worden opgeslagen en daaruit worden geopend. Elke module heeft een deellink en een afdrukbaar rapport, en de interface is beschikbaar in het Engels, Duits, Nederlands, Turks en Spaans.", // A free, browser-based set of calculators and visual explainers for engineers, designers an
  "1fbknbf": "De modellen volgen de openbare literatuur over mechatronisch ontwerp, vooral <i>The Design of High Performance Mechatronics</i>, 3e herziene druk, door R. Munnig Schmidt, G. Schitter, A. Rankers en J. van Eijk (IOS Press / Delft University Press, 2020). Paragraafnummers verwijzen naar dat boek. Figuren zijn opnieuw getekend en de tekst is in eigen woorden weergegeven. Niet verbonden aan of goedgekeurd door de auteurs of de uitgever.", // The models follow the public literature on mechatronic design, mainly <i>The Design of Hig
  "vtlv41": "Gemaakt door E. Tozlu. Meer engineeringtools op <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> en <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_bl
  "141lz5y": "Open source onder de <a href=\"https://github.com/ehcrea/mechatronics-design-toolkit/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">MIT-licentie</a>; de broncode staat op <a href=\"https://github.com/ehcrea/mechatronics-design-toolkit\" target=\"_blank\" rel=\"noopener\">GitHub</a>.", // Open source under the <a href="https://github.com/ehcrea/mechatronics-design-toolkit/blob/
  "hpuf1r": "<strong>Vind je het nuttig?</strong> Het gereedschap is gratis voor iedereen en ik bouw het in mijn vrije tijd. Je kunt de ontwikkeling steunen op Patreon.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spa
  "59qaop": "<span aria-hidden=\"true\">♥</span> Steun me op Patreon", // <span aria-hidden="true">♥</span> Support me on Patreon
  "lb7m66": "De resultaten zijn ontwerprichtlijnen uit vereenvoudigde lineaire modellen. Bevestig kritische ontwerpen met gedetailleerde modellen en metingen.", // Results are design guidance from simplified linear models. Confirm critical designs with d
  "857epw": "Terugwerkende lengte in {}", // Re-entrant length in {}
  "1816zp9": "Totaal #σ", // Total #σ
  "1uknwst": "# verschijnt bij", // # appears at
  "1dvu333": "# %-insteltijd ≈", // # % settling ≈
  "mkg1lk": "Transmissibiliteit @ #", // Transmissibility @ #
  "epochj": "Compliantie @ #", // Compliance @ #
  "1c7vrcq": "Referentie", // Reference
  "6cub1w": "Deze invoer als referentie bewaren: grafieken en resultaten tonen die dan naast je wijzigingen", // Keep these inputs as a reference: plots and results then show it next to your changes
  "14f44q1": "Gestippelde curves en de regels „Referentie” tonen het referentieontwerp.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "De getoonde gegevens als CSV downloaden", // Download the plotted data as CSV
  "16derum": "Vermogens tellen op, amplitudes niet", // Power adds, amplitudes don't
  "1wy92cg": "Bij onafhankelijke toevalsbronnen tellen de varianties op. De totale standaardafwijking is de wortel van de opgetelde vermogens (RSS). De spectrale vermogensdichtheid (PSD) geeft het vermogen per hertz. Integreren van lage naar hoge frequentie geeft het cumulatieve vermogensspectrum (CPS), waarvan de eindwaarde σ² is. Stappen in het CPS laten precies zien waar de fout vandaan komt.", // For independent random sources the variances add. The total standard deviation is the root
  "gvvurp": "Het boek waarschuwt om geen „cumulatief amplitudespectrum” (de integraal van de ASD) te tekenen. Dat geeft breed, zwak ruis te veel gewicht en de eindwaarde is niet de RMS.", // The book warns not to plot a "cumulative amplitude spectrum" (the integral of the ASD). It
  "1h188e4": "Zo gebruik je dit budget", // How to use this budget
  "q2f1d6": "Voer elke bron in zoals die <em>op het punt van interesse</em> verschijnt. De typen „(PID)” doen de vormgeving voor je met de lus uit de PID-ontwerper: sensorruis gaat door T, vloer- of setpointverstoringen door S, en krachtruis (versterker, kabels, luchtstroming) door de procesgevoeligheid G·S.", // Enter each source as it appears <em>at the point of interest</em>. The "(PID)" types do th
  "1i7sxbm": "Sorteer op bijdrage en pak de grootste aan. Een bijdrage van 10 % halveren verandert het totaal nauwelijks.", // Sort by contribution and attack the largest. Halving a 10 % contributor barely changes the
  "1yq99m5": "Tonen geven een verticale stap in het CPS. Eén toon kan het hele budget opgebruiken.", // Tones add a vertical step to the CPS. One tone can use up the whole budget.
  "1t16g6e": "Boek: 8.1.1–8.1.7 (foutstatistiek, normale verdeling, combineren van bronnen, PSD en cumulatief vermogen, ruisbronnen).", // Book: 8.1.1–8.1.7 (error statistics, normal distribution, combining sources, PSD and cumul
  "1krddy7": "Foutbronnen", // Error sources
  "1as0bqd": "Bijdrage aan de totale variantie", // Contribution to total variance
  "r5qyuw": "Bron", // Source
  "vwifbe": "Spectrum", // Spectrum
  "i4lhtp": "Niveau", // Level
  "iq9t52": "Vorm", // Shape
  "lbatlv": "Wit, laagdoorlaat #e orde", // White, #st-order LP
  "1q4pi26": "Wit × T (gesloten lus)", // White × T (closed loop)
  "2rfs9h": "#/f-ruis", // #/f noise
  "1bem14e": "Toon (sinus)", // Tone (sinusoid)
  "1tahfj8": "Bandbegrensd vlak", // Band-limited flat
  "xd63b4": "Sensorruis × |T| (PID)", // Sensor noise × |T| (PID)
  "fco5v6": "Verplaatsingsverstoring × |S| (PID)", // Displacement dist. × |S| (PID)
  "olnj0q": "Krachtruis × |G·S| (PID)", // Force noise × |G·S| (PID)
  "wtge7t": "ASD [m/√Hz]", // ASD [m/√Hz]
  "yqjhuv": "niet gebruikt", // not used
  "7yq7w6": "RMS [m]", // RMS [m]
  "i25y42": "f_laag–f_hoog bv. ##", // f_low–f_high e.g. ##
  "1mhf9am": "ASD [N/√Hz]", // ASD [N/√Hz]
  "joww7e": "ASD @# [m/√Hz]", // ASD @# [m/√Hz]
  "4qjpby": "overgang naar wit [Hz]", // corner to white [Hz]
  "ex7mih": "frequentie [Hz]", // frequency [Hz]
  "6s185z": "PID-gevormde bronnen gebruiken de huidige lus uit de <a href=\"#pid\">PID-ontwerper</a>: massaproces, m = # g, f<sub>c</sub> = #, α = #. Wijzig daar de lus en dit budget volgt.", // PID-shaped sources use the current <a href="#pid">PID designer</a> loop: mass plant, m = #
  "osxrft": "eis # · overschreden", // requirement # · exceeds
  "gtjajh": "eis ÷ #σ", // requirement ÷ #σ
  "83a6q5": "# % van de variantie", // # % of variance
  "1qh6aer": "Krachtruis versterker/actuator", // Amplifier/actuator force noise
  "10d4e1q": "Spectrale vermogensdichtheid per bron", // Power spectral density per source
  "iscrvd": "Frequentie [Hz]", // Frequency [Hz]
  "6i86aw": "PSD [m²/Hz]", // PSD [m²/Hz]
  "jcafuz": "Sensorruis (interferometer)", // Sensor noise (interferometer)
  "1kxyii": "Rest van vloertrillingen", // Floor vibration residual
  "1gq0zb7": "Elektronica-#/f-drift", // Electronics #/f drift
  "gyaj7c": "Toon van de koelwaterpomp", // Cooling-water pump tone
  "aqnopu": "Cumulatief vermogensspectrum", // Cumulative power spectrum
  "1qhtj2e": "Cumulatieve variantie [m²]", // Cumulative variance [m²]
  "1c3cot": "totaal", // total
  "myfn8w": "(eis/#)²", // (req/#)²
  "7ajrw7": "Vertraging is fase", // Delay is phase
  "1ci66f4": "Een nulde-orde-houdschakeling gedraagt zich gemiddeld als een halve sample vertraging. Tel daar een sample rekentijd en de latentie van de omzetter bij, en de totale vertraging T<sub>d</sub> kost bij frequentie f 360·f·T<sub>d</sub> graden fase. Die fase gaat direct van de marge bij de kruisfrequentie af. Een bemonsteringsfrequentie van 20–40× de kruisfrequentie is een gangbare regel.", // A zero-order hold behaves on average like half a sample of delay. Add a sample of computat
  "qidsmh": "Ontwerptips", // Design hints
  "1aa51n2": "Filter vóór het bemonsteren. Een anti-aliasingfilter moet alles boven f<sub>s</sub>/2 onderdrukken en voegt zelf fasenaijling toe bij de kruisfrequentie.", // Filter before sampling. An anti-alias filter must suppress everything above f<sub>s</sub>/
  "gdc1m9": "Sigma-delta-ADC's geven veel bits maar hebben een lange latentie (digitale filtering). Voor terugkoppeling zijn successieve-approximatie-omzetters (SAR) met korte latentie meestal beter.", // Sigma-delta ADCs give many bits but have long latency (digital filtering). For feedback, s
  "33jkmy": "Kwantisatieruis is wit tot f<sub>s</sub>/2. Overbemonsteren en middelen kopen resolutie ten koste van vertraging.", // Quantisation noise is white up to f<sub>s</sub>/2. Oversampling and averaging buy resoluti
  "els6hx": "Boek: 4.5.1–4.5.7 (Z-domein, bemonstering, filters), 8.4.2 (Nyquist–Shannon, anti-aliasing), 8.4.3 (ADC's en latentie), 9.7 regel 7 „timing is essentieel”.", // Book: 4.5.1–4.5.7 (Z-domain, sampling, filters), 8.4.2 (Nyquist–Shannon, anti-aliasing), 8
  "1rc9szu": "totale vertraging # = # samples", // total delay # = # samples
  "r2fckz": "budget #°", // #° budget
  "v5r4rx": "# per stap", // # per step
  "1gwsbj5": "ASD #/√Hz", // ASD #/√Hz
  "43xn9x": "gevouwen!", // aliased!
  "1aqxl2n": "Fasenaijling door vertraging", // Phase lag from delay
  "e5q8lu": "Fase [°]", // Phase [°]
  "j2ma1i": "totale vertraging", // total delay
  "17evpmw": "alleen houdschakeling", // ZOH only
  "g0n05k": "budget", // budget
  "lvzyix": "Aliasing: schijnbare en ware frequentie", // Aliasing: apparent vs true frequency
  "j9ih45": "Ingangsfrequentie [Hz]", // Input frequency [Hz]
  "1bhrlxy": "Schijnbaar [Hz]", // Apparent [Hz]
  "1f8i3r1": "f_in", // f_in
  "ld4ukc": "schijnbaar", // apparent
  "1xpk8mv": "testsignaal", // test signal
  "1xhbk7r": "onder Nyquist", // below Nyquist
  "1dolh3f": "Van flux via kracht naar warmte", // From flux to force to heat
  "p67wt1": "De kracht op een stroom in een magneetveld is F = Bℓ·I. Dezelfde Bℓ is de tegen-EMK-constante, want een bewegende spoel werkt als generator. De warmte in de spoel is I²R. Samen geven ze de <b>steilheid</b> S, een kengetal dat niet afhangt van hoe de spoel gewikkeld is. Opnieuw wikkelen met dunnere draad en meer windingen verandert spanning en stroom, maar niet S.", // The force on a current in a magnetic field is F = Bℓ·I. The same Bℓ is the back-EMF consta
  "1dsow7a": "Een laagohmige versterker (spanningsbron) laat stromen door de tegen-EMK lopen. Dat geeft demping, goed in een luidspreker en slecht in een precisiestage, omdat het vloertrillingen via de actuator doorgeeft. Precisiesystemen gebruiken daarom stroombronversterkers (hoge R<sub>s</sub>) en houden τ<sub>e</sub> = L/R klein.", // A low-impedance (voltage) amplifier lets back-EMF currents flow. That adds damping, which 
  "8w8cmn": "spoelstroom uit het vlak · veld omlaag · kracht zijwaarts", // coil current out of page · field down · force sideways
  "nlh6d5": "Kies S op basis van de RMS-kracht uit de trajectmodule en de warmte die de stage aankan: S ≥ F²<sub>rms</sub>/P<sub>max</sub>.", // Choose S from the trajectory module's RMS force and the heat the stage can take: S ≥ F²<su
  "1sa39u4": "Korte spoelen (spoel korter dan de spleet) houden Bℓ constant over de slag. Lange spoelen geven meer kracht per magneet, maar hebben ruimte nodig voor het overstekende deel.", // Under-hung coils (coil shorter than the gap) keep Bℓ constant over the stroke. Over-hung c
  "jevjak": "Controleer de spanningsmarge: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt in het slechtste punt.", // Check the voltage headroom: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt at the worst point.
  "17p8x4p": "Boek: 5.2.1 (Lorentzkracht), 5.2.2 (generator), 5.2.6 (kengetallen), 5.4.1 (zelfinductie, schokgrens, elektromagnetische demping).", // Book: 5.2.1 (Lorentz force), 5.2.2 (generator), 5.2.6 (figures of merit), 5.4.1 (self-indu
  "4a1f7k": "IR + Bℓv, marge #", // IR + Bℓv, headroom #
  "gphbm1": "kantelpunt #", // corner #
  "1g6kbac": "tijdconst. m/c = #", // time const. m/c = #
  "omgj85": "schok #/s³", // jerk #/s³
  "vbiksb": "V_s/R·Bℓ (kortstondig)", // V_s/R·Bℓ (short term)
  "11u7iu5": "Kracht per volt F/V (geblokkeerde spoel)", // Force per volt F/V (blocked coil)
  "1ozyk2d": "Warmte tegenover kracht", // Heat vs force
  "1qntxv8": "Kracht [N]", // Force [N]
  "x8xmcr": "Vermogen [W]", // Power [W]
  "y8zoce": "P_max", // P_max
  "1uyk0pa": "werkpunt", // operating point
  "crb36n": "Wat het model zegt", // What the model says
  "9ukrji": "Een massa aan een veer met een demper is een tweede-ordesysteem. Onder de eigenfrequentie bepaalt de veer de responsie (de compliantie is 1/k). Erboven bepaalt de massa de responsie (de compliantie daalt met 1/(mω²), de −2-helling of „massalijn”). Bij de eigenfrequentie piekt de responsie met de kwaliteitsfactor Q. Alleen demping begrenst die piek.", // A mass on a spring with a damper is a second-order system. Below the natural frequency the
  "1e7zr1d": "Transmissibiliteit", // Transmissibility
  "vi5gm5": "Als de „muur” (een vloer of machineframe) beweegt, geven veer en demper die beweging door aan de massa. Isolatie begint pas boven √2·f₀. Boven dat punt <em>schaadt</em> de demper, omdat die een afval van −1 geeft in plaats van −2. Daarom gebruiken precisie-isolatoren een lage stijfheid en weinig demping, en dempen ze actief (skyhook) waar nodig.", // When the "wall" (a floor or machine frame) moves, the spring and damper pass that motion o
  "mrx4m9": "Stijfheid, niet massa, bepaalt de statische precisie: een verstoring van 1 N op een ondersteuning van 10⁶ N/m geeft 1 µm.", // Stiffness, not mass, sets static precision: a 1 N disturbance on a 10⁶ N/m support gives 1
  "1yytd8w": "Materiaaldemping in metalen is ζ ≈ 0,001–0,01, dus elastische scharnieren resoneren met een Q van 50–500.", // Material damping in metals is ζ ≈ 0.001–0.01, so flexures resonate with Q of 50–500.
  "ynsc2m": "Inslingeren tot 2 % duurt ongeveer 4/(ζω₀). Licht gedempte modes slingeren langzaam in.", // Settling to 2 % takes about 4/(ζω₀). Lightly damped modes settle slowly.
  "koels1": "Kritische demping (ζ = 1) is de snelste responsie zonder doorschot. ζ ≈ 0,7 geeft de vlakste amplitude.", // Critical damping (ζ = 1) is the fastest response without overshoot. ζ ≈ 0.7 gives the flat
  "10qja12": "Boek: 3.2.1–3.2.4 (dynamische compliantie, demping, Q-factor, transmissibiliteit).", // Book: 3.2.1–3.2.4 (dynamic compliance, damping, Q-factor, transmissibility).
  "187p1k": "demping c = #·s/m", // damping c = #·s/m
  "16xhvg": "× # ten opzichte van statisch", // × # vs static
  "j4iqi7": "veer #/k", // spring #/k
  "1jd3l61": "massalijn", // mass line
  "1kqqpv7": "Compliantie X/F", // Compliance X/F
  "ty7bzb": "Transmissibiliteit X/X_vloer", // Transmissibility X/X_floor
  "1uj9u8t": "Stapresponsie op F₀ = #", // Step response to F₀ = #
  "1o46ljx": "Tijd [s]", // Time [s]
  "9mmmnh": "Verplaatsing [m]", // Displacement [m]
  "14juluq": "Polen in het s-vlak", // Poles in the s-plane
  "taaeu1": "Re(s) [rad/s]", // Re(s) [rad/s]
  "ypmdi4": "Im(s) [rad/s]", // Im(s) [rad/s]
  "ix62v0": "overgedempt", // overdamped
  "15w888f": "Een opamp is niet ideaal boven GBW/G", // An op-amp is not ideal above GBW/G
  "wgk365": "Met terugkoppeling bepalen weerstanden de versterking in gesloten lus, maar alleen tot de frequentie waar de openlusversterking opraakt: f<sub>-3dB</sub> ≈ GBW/G<sub>noise</sub>. Daaronder voegt de trap toch fasenaijling toe. Een filter „ver boven” de kruisfrequentie kost daar toch fase. Die naijling werkt als extra vertraging in de lus.", // With feedback the closed-loop gain is set by resistors, but only up to the frequency where
  "kxfppw": "Ontwerpregels uit het boek voor opamps: met negatieve terugkoppeling staan de ingangen op gelijke spanning en loopt er geen stroom in.", // Book design rules for op-amps: with negative feedback the inputs are at equal voltage, and
  "srh7w4": "Kies voor een anti-aliasingfilter in een bewegingslus bij voorkeur Bessel. Die heeft de meest lineaire fase en gedraagt zich dus als een zuivere vertraging van ongeveer 1/(Qω₀).", // For an anti-alias filter in a motion loop, prefer Bessel. It has the most linear phase, so
  "1qdrviw": "Lage weerstandswaarden houden thermische ruis en stroomruis laag. Zeer lage waarden belasten de opamp-uitgang en verhogen de vervorming.", // Low resistor values keep thermal and current noise down. Very low values load the op-amp o
  "g17kee": "In een fotodiodeversterker vormen de diodecapaciteit en R<sub>f</sub> een pool binnen de terugkoppellus. Zonder C<sub>f</sub> gaat de trap rinkelen of oscilleren.", // In a photodiode amplifier, the diode capacitance and R<sub>f</sub> form a pole inside the 
  "oxprfo": "Boek: 6.2.3–6.2.4 (opamp met terugkoppeling, ontwerpregels, niet-inverterende en transimpedantieversterkers), 6.2.7 (filters van hogere orde), 6.2.8 (beperkingen van echte opamps), 8.1.7.2 (elektronische ruis).", // Book: 6.2.3–6.2.4 (op-amp with feedback, design rules, non-inverting and transimpedance am
  "zxi983": "Componentwaarden Sallen-Key", // Sallen-Key component values
  "1hsxdr0": "Transimpedantieversterker", // Transimpedance amplifier
  "xz5j5p": "filter #° + versterker #° bij #", // filter #° + amplifier #° at #
  "f6pl9d": "GBW / G", // GBW / G
  "68vh4x": "begrensd door slew rate", // slew-rate limited
  "1plt578": "#/√Hz over #", // #/√Hz over #
  "sqdpea": "≈ #° bij f_c als vertraging", // ≈ #° at f_c as delay
  "5eupgh": "signaalbandbreedte #", // signal bandwidth #
  "5yizvo": "Versterking tegenover frequentie", // Amplifier gain vs frequency
  "1gt1o1p": "Versterking [V/V]", // Gain [V/V]
  "zockrk": "open lus (één pool)", // open loop (single pole)
  "1gc667u": "gesloten lus G = #", // closed loop G = #
  "1rpzqpj": "GBW/G", // GBW/G
  "11y44iv": "lus-f_c", // loop f_c
  "1bumcs1": "Butterworth", // Butterworth
  "h0yf5z": "Bessel", // Bessel
  "1w29n2x": "Chebyshev # dB", // Chebyshev # dB
  "1d3vovd": "Responsies van laagdoorlaatfilters", // Low-pass filter responses
  "i3gxwe": "in", // in
  "1bh3dy7": "uit", // out
  "5rr0mp": "R (beide)", // R (both)
  "izf7v1": "C₁ (terugkoppeling)", // C₁ (feedback)
  "13lndkf": "C₂ (naar massa)", // C₂ (to ground)
  "12bxua6": "Benodigde GBW van de opamp (≳ #·Q·f₀)", // Op-amp GBW needed (≳ #·Q·f₀)
  "hhm4vw": "Kies de dichtstbijzijnde E#/E#-waarden. Gebruik C#G/NP#-condensatoren, want de capaciteit van keramisch X#R verloopt met de spanning.", // Pick the nearest E#/E# values. Use C#G/NP# capacitors, because ceramic X#R capacitance dri
  "13mxzwf": "Transimpedantie", // Transimpedance
  "1c1monk": "Terugkoppelcondensator C<sub>f</sub>", // Feedback capacitor C<sub>f</sub>
  "106npz7": "Signaalbandbreedte #/(#πR<sub>f</sub>C<sub>f</sub>)", // Signal bandwidth #/(#πR<sub>f</sub>C<sub>f</sub>)
  "1j1ddny": "Ongecompenseerd rinkelen bij", // Uncompensated ringing at
  "1vq2ual": "Thermische ruis van R<sub>f</sub> (uitgang)", // R<sub>f</sub> thermal noise (output)
  "smcxkq": "Equivalente ingangsstroomruis", // Equivalent input current noise
  "1p7ao5b": "Een hogere R<sub>f</sub> geeft meer versterking en minder stroomruis (∝ #/√R<sub>f</sub>), maar minder bandbreedte (∝ #/√R<sub>f</sub>). Bij hoge frequentie domineert de term e<sub>n</sub>·C<sub>d</sub> de ruis.", // Higher R<sub>f</sub> gives more gain and less current noise (∝ #/√R<sub>f</sub>), but less
  "mm2o92": "De α-regel voor een getemde PID", // The α-rule for a tamed PID
  "1n9224z": "Boven zijn ophangfrequentie ziet een positioneerstage eruit als een zuivere massa met −180° fase. Een PID-regelaar voegt rond de kruisfrequentie fasevoorijling toe met een differentiator die door een laagdoorlaat „getemd” wordt, plus een integrator die alleen bij lage frequenties werkt. Het boek legt deze kantelfrequenties een factor α ≈ 3 uit elkaar:", // Above its suspension frequency a positioning stage looks like a pure mass with −180° phase
  "93mezq": "Met α = 3 is de fasevoorijling bij de kruisfrequentie ongeveer 53° vóór verliezen door integrator en vertraging. Een grotere α koopt marge ten koste van versterking bij lage frequentie. Een kleinere α doet het omgekeerde. Een vertraging T<sub>d</sub> kost 360·f<sub>c</sub>·T<sub>d</sub> graden.", // With α = 3 the phase lead at crossover is about 53° before integrator and delay losses. Ra
  "16uhcgz": "Ontwerpstappen uit het boek (4.4.8), beknopt", // Book design steps (4.4.8), condensed
  "1mn5dt0": "<b>P:</b> leid de minimale lusversterking af uit de toegestane gevoeligheid bij de verstoringsfrequenties. Dat geeft de eerste kruisfrequentie f<sub>c,1</sub>.", // <b>P:</b> derive the minimum loop gain from the allowed sensitivity at the disturbance fre
  "1alblmp": "<b>D:</b> begin te differentiëren bij f<sub>d</sub> ≈ 0,6·f<sub>c,1</sub> en stop bij f<sub>t</sub> = 10·f<sub>d</sub>. De kruisfrequentie schuift dan naar f<sub>c,2</sub> ≈ 3·f<sub>d</sub>.", // <b>D:</b> start differentiating at f<sub>d</sub> ≈ 0.6·f<sub>c,1</sub> and stop at f<sub>t
  "y6chnm": "<b>I:</b> integreer onder f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0,1·f<sub>c,2</sub>.", // <b>I:</b> integrate below f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0.1·f<sub>c,2</sub>.
  "ap7sw2": "<b>Optimaliseren:</b> schuif de hele lus naar links of rechts ten opzichte van de eisen. Vorm daarna met α, notches en laagdoorlaatfilters.", // <b>Optimise:</b> shift the whole loop left or right against the requirements. Then loop-sh
  "gs23em": "De resultaten lezen", // Reading the results
  "1jmvoi0": "Streef naar een fasemarge van 35–50°, een versterkingsmarge boven 6 dB en een piekgevoeligheid |S|<sub>max</sub> onder 6 dB (modulusmarge boven 0,5).", // Aim for a phase margin of 35–50°, a gain margin above 6 dB, and a peak sensitivity |S|<sub
  "10tjx44": "Het waterbedeffect: S bij lage frequentie onderdrukken verhoogt het rond de kruisfrequentie.", // The waterbed effect: suppressing S at low frequency raises it near crossover.
  "1h7xs9q": "Voorwaardelijke stabiliteit: met integrator en massa zijn er drie integratoren. Een versterkingsdaling van ongeveer 10× maakt de lus ook instabiel.", // Conditional stability: with integrator and a mass there are three integrators. A gain drop
  "kkij6x": "Veel modes: de modale som", // Many modes: the modal sum
  "1flidi1": "Een echte stage heeft meer dan één resonantie. Paragraaf 3.3 schrijft de responsie bij de actuator als het starre lichaam plus één massa-veerterm per eigenmode, elk met zijn effectieve modale massa M<sub>eff</sub>. De modale procesbouwer gebruikt precies deze som, zodat je modes uit een FE-model of een modale test kunt invoeren.", // A real stage has more than one resonance. Section 3.3 writes its response at the actuator 
  "1if6kln": "Een mode in fase met het starre lichaam (positieve M<sub>eff</sub>) geeft een resonantie na een antiresonantie: makkelijk te regelen. Een mode in tegenfase (negatieve M<sub>eff</sub>) geeft een resonantie zonder voorafgaande antiresonantie en een fasedaling van 360°: houd de kruisfrequentie daar ruim onder.", // A mode in phase with the rigid body (positive M<sub>eff</sub>) gives a resonance after an 
  "1qw48fj": "Van s naar z", // From s to z
  "1td7f2k": "De Tustin-transformatie (bilineair) beeldt s af op K(z−1)/(z+1). Met prewarping bij f<sub>c</sub> komt de discrete regelaar bij de kruisfrequentie exact overeen met de continue. Houd f<sub>s</sub> minstens 10× f<sub>c</sub> (beter 20–40×) en tel een halve sample (houdschakeling) plus rekentijd op bij de lusvertraging.", // The Tustin (bilinear) transform maps s → K(z−1)/(z+1). With prewarping at f<sub>c</sub> th
  "da5ltq": "Voor de implementatie wordt het filter opgesplitst in tweede-ordesecties. Eén polynoom van hoge orde met polen dicht bij z = 1 verliest snel nauwkeurigheid als de coëfficiënten worden afgerond; een cascade van biquads niet. De vaste-kommaoptie rondt elke coëfficiënt af op de gekozen woordlengte, toont wat dat met de responsie doet en houdt een integratorpool exact op z = 1.", // For the implementation, the filter is split into second-order sections. One high-order pol
  "78jstw": "Boek: 4.5 (Z-domein, Tustin), 4.3.1 (gevoeligheidsfuncties), 4.3.2 (stabiliteitsmarges), 4.4.2 (veergelagerde massa), 4.4.7 (loop-shaping, α, notches), 4.4.8 (ontwerpstappen).", // Book: 4.5 (Z-domain, Tustin), 4.3.1 (sensitivity functions), 4.3.2 (stability margins), 4.
  "1wa9fvs": "Modale procesbouwer", // Modal plant builder
  "1ywyr0b": "Het proces is het starre lichaam (bewegende massa m, ophanging k, ζ hierboven) plus één regel per eigenmode: <code>f [Hz], ζ, M_eff [kg]</code>. M<sub>eff</sub> is de effectieve modale massa bij actuator en sensor (paragraaf 3.3, vgl. 3.97). Een kleine M<sub>eff</sub> betekent een sterke mode. Een negatieve M<sub>eff</sub> zet de mode in tegenfase met het starre lichaam, zoals bij een niet-gecoloceerde sensor. Maximaal 8 modes.", // The plant is the rigid body (moving mass m, suspension k, ζ above) plus one row per eigenm
  "12r543u": "Gemeten frequentieresponsie", // Measured frequency response
  "gubrbw": "Plak één regel per frequentie: <code>f [Hz], amplitude, fase [graden]</code>, gescheiden door komma's, tabs of spaties. Gebruik het proces van actuatoringang tot sensoruitgang, in m/N (of je eigen consistente eenheden). Regels die met # beginnen worden genegeerd. De gegevens blijven in deze browser.", // Paste one row per frequency: <code>f [Hz], magnitude, phase [deg]</code>, separated by com
  "1jx5bvi": "Amplitude in dB", // Magnitude in dB
  "1haenuq": "Amplitude lineair", // Magnitude linear
  "6jkp31": "Regelaarcoëfficiënten", // Controller coefficients
  "1uom25b": "Digitale implementatie (Tustin)", // Digital implementation (Tustin)
  "64ciqk": "fasemarge #° · |S|max # dB", // phase margin #° · |S|max # dB
  "quoqe": "Stabiel", // Stable
  "qa2rw6": "serievorm", // series form
  "ezgnkb": "voorwaardelijk stabiel · #", // conditionally stable · #
  "jky36t": "Open lus L = C·G, regelaar C en proces G", // Open loop L = C·G, controller C and plant G
  "1ez9ov1": "Gevoeligheid S en complementaire gevoeligheid T", // Sensitivity S and complementary sensitivity T
  "1xbvid5": "Amplitude [dB]", // Magnitude [dB]
  "fp8k6i": "Nyquist van L rond #", // Nyquist of L near #
  "7eg2dg": "cirkel |S| = # dB", // |S| = # dB circle
  "mfmazt": "eenheidscirkel", // unit circle
  "5etmp1": "Stapresponsie op het setpoint (doorschot # %)", // Reference step response (overshoot # %)
  "og2xid": "positie y", // position y
  "9fp8lh": "Krachtverstoring naar positie: open lus tegenover gesloten lus", // Force disturbance to position: open loop vs. closed loop
  "dhmuty": "Compliantie [m/N]", // Compliance [m/N]
  "qeeik3": "G (zonder regeling)", // G (no control)
  "ea748": "G·S (servo)", // G·S (servo)
  "c75rso": "Grootheid", // Quantity
  "1m2g8kq": "Waarde", // Value
  "1az3v8k": "Betekenis", // Meaning
  "1azdhu1": "k<sub>p</sub> (serie)", // k<sub>p</sub> (series)
  "10a8wy4": "Versterking van de serievorm hierboven", // Gain of the series form above
  "159nv33": "k<sub>p</sub> (parallel)", // k<sub>p</sub> (parallel)
  "dhow9y": "k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)", // k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)
  "o1rczz": "k<sub>d</sub>", // k<sub>d</sub>
  "1ja290n": "k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>", // k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>
  "f2adv8": "k<sub>i</sub>", // k<sub>i</sub>
  "1u6pxwh": "k<sub>p</sub>·ω<sub>i</sub>", // k<sub>p</sub>·ω<sub>i</sub>
  "xlp8hq": "Tijdconstanten van differentiator en tamming", // Differentiator and taming time constants
  "1gbztah": "Polen van de gesloten lus", // Closed-loop poles
  "1eqh9t0": "Grootste genormaliseerde reële deel # (negatief = stabiel). De vertraging is gemodelleerd als Padé van de #e orde.", // Max normalised real part # (negative = stable). The delay is modelled as a #nd-order Padé.
  "h8dk0j": "Piekkracht, eenheidsstap", // Peak force, unit step
  "3vijaj": "Regelaaruitgang per meter stap. Gebruik feedforward voor grote verplaatsingen.", // Controller output per metre of step. Use feedforward for large moves.
  "17io2do": "Regelaarorde #. Bij f<sub>c</sub> wijkt het discrete filter #e# dB en #e#° af van het continue. In de echte lus voegt een nulde-orde-houdschakeling bij f<sub>c</sub> ongeveer #° extra naijling toe (een halve sample); neem dat op in de lusvertraging hierboven.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "10lp5xd": "continu C(s)", // continuous C(s)
  "1dlb790": "discreet C(z)", // discrete C(z)
  "2c1xdu": "Regelaar: continu tegenover Tustin bij #", // Controller: continuous vs. Tustin at #
  "1bd79t9": "b<sub>i</sub> (teller)", // b<sub>i</sub> (numerator)
  "1d5k9td": "a<sub>i</sub> (noemer)", // a<sub>i</sub> (denominator)
  "1on40b8": "Directe vorm: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. Polen dicht bij z = # maken deze coëfficiënten gevoelig voor afronding, daarom gebruikt de export tweede-ordesecties, tenzij je de directe vorm kiest.", // Direct form: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. Poles n
  "1hd2qof": "Tweede-ordesecties (in deze volgorde uitvoeren)", // Second-order sections (run in this order)
  "y4psuv": "Poolstraal", // Pole radius
  "e7m88k": "Piekversterking tot hier", // Peak gain so far
  "18m3j5e": "# (integrator)", // # (integrator)
  "1kocah5": "# totale versterking, toegepast na de laatste sectie", // # overall gain, applied after the last section
  "1my4vqv": "Polen worden gekoppeld aan hun dichtstbijzijnde nulpunten en de secties met polen het dichtst bij z = # komen als laatste, zoals gebruikelijk voor weinig afrondingsruis. „Piekversterking tot hier” is de grootste versterking van de ingang tot de uitgang van die sectie tussen f<sub>c</sub>/# en f<sub>s</sub>/#: het toont de marge die elke trap nodig heeft.", // Poles are paired with their nearest zeros and the sections with poles closest to z = # run
  "114l631": "INSTABIEL", // UNSTABLE
  "49jnvl": "# doorgangen door # dB", // # crossings of # dB
  "c0cnn1": "slechtste geval, @ #", // worst case, @ #
  "13pudlw": "Stapresponsie op het setpoint (doorschot #e+# %)", // Reference step response (overshoot #e+# %)
  "1wuj8pg": "plak hieronder een FRF", // paste an FRF below
  "y1y3f2": "Geen gegevens", // No data
  "e2q44o": "niet voorwaardelijk stabiel", // not conditionally stable
  "1c6lasb": "geen", // none
  "17xi1wo": "Regelaarorde #. Bij f<sub>c</sub> wijkt het discrete filter # dB en #° af van het continue. In de echte lus voegt een nulde-orde-houdschakeling bij f<sub>c</sub> ongeveer #° extra naijling toe (een halve sample); neem dat op in de lusvertraging hierboven.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "tqotr2": "#-bit-coëfficiënten", // #-bit coefficients
  "1wjuh3": "Q-formaat", // Q format
  "on9hgv": "Q# (integrator)", // Q# (integrator)
  "j6sbv4": "# (Q#) totale versterking, toegepast na de laatste sectie", // # (Q#) overall gain, applied after the last section
  "hofvbx": "<b>#-bit-coëfficiënten:</b> bij f<sub>c</sub> verandert de responsie #e# dB en #e#°. Grootste afwijking #e# dB bij # (van f<sub>c</sub>/# tot f<sub>s</sub>/#). Alle gekwantiseerde polen blijven binnen de eenheidscirkel; een integratorpool blijft exact op z = #.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by #e# dB and #e#°. Large
  "196megi": "# (# × #^#) totale versterking, toegepast na de laatste sectie", // # (# × #^#) overall gain, applied after the last section
  "cm61mt": "<b>#-bit-coëfficiënten:</b> bij f<sub>c</sub> verandert de responsie # dB en #°. Grootste afwijking # dB bij # (van f<sub>c</sub>/# tot f<sub>s</sub>/#). Alle gekwantiseerde polen blijven binnen de eenheidscirkel; een integratorpool blijft exact op z = #.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by # dB and #°. Largest d
  "vnmzgk": "Een spanningsgestuurde veer", // A voltage-controlled spring
  "1qafjqx": "Elke keramische laag zet d₃₃·V uit. Door n lagen te stapelen wordt de slag vermenigvuldigd, terwijl de stijfheid die van een massieve staaf blijft. Tegen een externe veer verliest de stapel slag in verhouding tot de stijfheden. De belastingslijn loopt van de vrije slag (geen kracht) naar de blokkeerkracht (geen beweging).", // Each ceramic layer expands by d₃₃·V. Stacking n layers multiplies the stroke, while the st
  "tohe2m": "Hysterese (10–15 %) en kruip maken spanningssturing in open lus onnauwkeurig. Ladingssturing verkleint de hysterese ongeveer 5×. Regeling met een positiesensor neemt die weg.", // Hysteresis (10–15 %) and creep make open-loop voltage control inaccurate. Charge control c
  "1lpfq0v": "Keramiek is zwak op trek. Span de stapel voor en houd afschuiving en buiging weg met elastische geleidingen.", // Ceramic is weak in tension. Preload the stack and keep shear and bending off it with flexu
  "1o0prp6": "Mechanische versterking (hefbomen, elastische scharnieren) ruilt stijfheid tegen slag met het kwadraat van de hefboomverhouding.", // Mechanical amplification (levers, flexure hinges) trades stiffness for stroke by the lever
  "rnxd0v": "De bruikbare bandbreedte in gesloten lus is een fractie van f₀. De stroomgrens beperkt de frequentie bij volle slag vaak veel lager.", // Usable bandwidth in closed loop is a fraction of f₀. The current limit often caps full-str
  "1im02ra": "Boek: 5.5.1–5.5.5 (piëzo-elektriciteit, transducentmodellen, niet-lineariteit, mechanische en elektrische aspecten), 4.4.5 (PID-regeling van een piëzo).", // Book: 5.5.1–5.5.5 (piezoelectricity, transducer models, non-linearity, mechanical and elec
  "wcrwyb": "vrije slag # · # %", // free stroke # · # %
  "1cz3la9": "rek # ‰", // strain # ‰
  "1g1ol5t": "lading # µC", // charge # µC
  "gwoq7q": "stapelmassa # g", // stack mass # g
  "17gpa6n": "Belastingslijn: kracht tegenover slag", // Load line: force vs stroke
  "1032bh6": "Slag [m]", // Stroke [m]
  "1kng244": "piëzo bij V_max", // piezo at V_max
  "an6x98": "belastingsveer k_L", // load spring k_L
  "1i19oqu": "piëzo bij V_max/#", // piezo at V_max/#
  "pvci8t": "Max. sinusvormige slag (top-top) tegenover frequentie", // Max sinusoidal stroke (peak-to-peak) vs frequency
  "p6867f": "Slag top-top [m]", // Stroke p-p [m]
  "19hc2gf": "stroombegrensde slag", // current-limited stroke
  "1g00k3h": "stroomgrens", // current limit
  "u1jp9l": "lading # mC", // charge # mC
  "i86qqb": "Lokale warmtebron op een plaat", // Local heat source on a plate
  "9ra9pf": "Warmte op een plaat", // Heat on a plate
  "18tsyp8": "2D-temperatuurveld rond een lokale warmtebron, drift tussen twee punten, warmteverlies naar de lucht en tijdsafhankelijke buiging als één zijde wordt verwarmd.", // 2-D temperature field around a local heat source, drift between two points, heat lost to t
  "1v7htwu": "Een motor, een sensorkop of een versterker op een basisplaat maakt een warme plek. De plaat zet daar het meest uit, zodat de afstand tussen twee punten op de plaat verloopt met een bedrag dat van hun plaats afhangt. Verwarming van één zijde buigt de plaat bovendien, eerst sterk en daarna minder als de warmte doordringt. Plaats de bron en de meetpunten en zie wat beweegt en hoe snel.", // A motor, a sensor head or an amplifier on a base plate makes a warm spot. The plate grows 
  "1702v8j": "Plaat", // Plate
  "re1651": "Lengte x", // Length x
  "ub5wik": "Breedte y", // Width y
  "1l8hu45": "Dikte", // Thickness
  "1q4a202": "Warmteoverdracht naar lucht h (elke zijde)", // Heat transfer to air h (each face)
  "xgdpyw": "Warmte van de bron", // Heat of the source
  "ereddv": "Lokale warmtebron", // Local heat source
  "15awhob": "Positie van de bron x", // Source position x
  "150wvzc": "Positie van de bron y", // Source position y
  "1ph1sp5": "Grootte van de bron (vierkant)", // Source size (square)
  "sy1ofx": "Referentiepunt A, x", // Reference point A, x
  "1n6em0i": "Meetpunten", // Measurement points
  "so22qy": "Referentiepunt A, y", // Reference point A, y
  "1uqcvt5": "Sensorpunt B, x", // Sensor point B, x
  "1ugda46": "Sensorpunt B, y", // Sensor point B, y
  "qoilfl": "Warmtestroom in één zijde", // Heat flux into one face
  "1ga9uum": "straling, een lamp of een verwarmingsmat", // radiation, a lamp or a heater mat
  "rxe4wy": "Eén zijde verwarmen (buiging)", // Heating one face (bending)
  "vki4me": "Andere zijde", // Other face
  "mggxkn": "Geïsoleerd (de plaat warmt op)", // Insulated (the plate warms up)
  "1sg2s0m": "Op omgevingstemperatuur gehouden (gekoelde plaat)", // Held at ambient (cooled plate)
  "1pc8t51": "Ondersteuning langs x", // Support along x
  "ioz0xv": "Aan één uiteinde ingeklemd (uitkragend)", // Clamped at one end (cantilever)
  "1wlrj7g": "Aluminium basisplaat, motor van 5 W nabij een hoek", // Aluminium base plate, 5 W motor near a corner
  "19ip9bt": "Dezelfde plaat in roestvast staal", // Same plate in stainless steel
  "mb2un5": "Granieten tafel, sensorkop van 2 W in het midden", // Granite table, 2 W sensor head in the middle
  "1nfnthg": "SiSiC-chuck, hotspot van 0,5 W, 20 W/m² van boven", // SiSiC chuck, 0.5 W hot spot, 20 W/m² on top
  "1aqgmyj": "Waar de warmte heen gaat", // Where the heat goes
  "13v2t3r": "De warmte van een lokale bron verspreidt zich door de plaat naar de randen, die het frame op omgevingstemperatuur houdt, en verlaat de plaat via beide zijden naar de lucht. De temperatuur piekt bij de bron en daalt over een afstand die bepaald wordt door de verhouding tussen geleiding in de plaat en verlies naar de lucht. Een dikke plaat van een goede geleider verspreidt de warmte ver en houdt de piek laag. Een dunne plaat van een slechte geleider krijgt een hete, lokale plek.", // The heat of a local source spreads through the plate to the edges, which the frame keeps a
  "255jxh": "Drift tussen twee punten", // Drift between two points
  "1u45cc8": "Een onderdeel dat vrij kan uitzetten groeit met α maal de temperatuur, geïntegreerd langs de lijn tussen twee punten. Twee punten dicht bij de bron verlopen veel meer ten opzichte van elkaar dan twee punten op dezelfde afstand aan de koude kant. Plaats referentie en sensor zo dat de lijn ertussen uit de buurt van de warmte blijft, of zet ze symmetrisch aan weerszijden als alleen hun som telt.", // A part that is free to expand grows by α times the temperature integrated along the line b
  "1l2mfeo": "Buiging als één zijde wordt verwarmd", // Bending when one face is heated
  "yhw0gv": "Warmte die één zijde binnenkomt maakt die zijde warmer dan de andere; die zet meer uit en de plaat buigt. Wordt de andere zijde gekoeld, dan blijft er een stationair temperatuurverschil en blijft de plaat gebogen. Is de andere zijde geïsoleerd, dan warmt de plaat als geheel verder op, maar komt de kromming uit op de helft van de gekoelde waarde. In beide gevallen hangt de kromming niet af van de dikte, alleen van de warmtestroom en van α/λ.", // Heat entering one face makes that face warmer than the other, so it expands more and the p
  "1rmyhri": "Verspreid de warmte voordat die het meetframe bereikt: een warmtespreider van koper of aluminium onder een motor verlaagt de piektemperatuur en de lokale drift.", // Spread the heat before it reaches the metrology frame: a copper or aluminium heat spreader
  "fjqf6": "Thermische drift in een plaat is een lokaal effect. Houd warmtebronnen uit de buurt van de lijn tussen referentie en sensor.", // Thermal drift in a plate is a local effect. Keep heat sources away from the line between t
  "1w9smj2": "Buiging door verwarming van één zijde schaalt met α/λ, net als de drift door een warmtelast. SiSiC en aluminium buigen minder dan roestvast staal of graniet bij dezelfde warmtestroom.", // Bending from heating one face scales with α/λ, as the drift from a heat load does. SiSiC a
  "lumi60": "De tijdconstante groeit met het kwadraat van de plaatgrootte: grote granieten tafels hebben uren nodig om te stabiliseren na een verandering in warmtelast.", // The time constant grows with the square of the plate size: large granite tables take hours
  "d62492": "Boek: 8.1.7 (thermische verstoringen), 9.5.1.1 (thermische effecten in waferscanners). Oplossingen: standaard warmtegeleidingstheorie (dubbele fourierreeks; tijdsafhankelijke 1D-geleiding).", // Book: 8.1.7 (thermal disturbances), 9.5.1.1 (thermal effects in wafer scanners). Solutions
  "1y74yso": "Temperatuurstijging in de plaat (stationair)", // Temperature rise in the plate (steady state)
  "1yacoy8": "Drift tussen A en B", // Drift between A and B
  "1ueirou": "stationair · # uit elkaar · gemiddelde stijging #", // steady state · # apart · mean rise #
  "czqvfd": "Maximale temperatuurstijging", // Peak temperature rise
  "1md11bo": "bij de bron", // at the source
  "d6at2": "Temperatuur bij A en B", // Temperature at A and B
  "qqokis": "Tijdconstante van de plaat", // Plate time constant
  "10a14uj": "traagste mode van de plaat", // slowest mode of the plate
  "1wpxr1r": "Warmteverlies naar de lucht", // Heat lost to the air
  "bkaxd5": "de rest stroomt naar de randen", // the rest flows to the edges
  "18h616d": "Doorbuiging in het midden", // Bow at mid-span
  "pvxdee": "één zijde verwarmd · kromming # #/m", // heating one face · curvature # #/m
  "hqavi9": "Tijdconstante van de buiging", // Bending time constant
  "1mvg0y5": "over de dikte · de plaat warmt # per uur op", // through the thickness · the plate warms # per hour
  "xktxnc": "Drift A–B na inschakelen van #", // Drift A–B after switching on #
  "184ehim": "Tijd [min]", // Time [min]
  "3ffj9m": "stationair", // steady state
  "1jhvg3w": "Buiging nadat #/m² op één zijde begint", // Bending after #/m² starts on one face
  "35l6pm": "Doorbuiging in het midden [m]", // Bow at mid-span [m]
  "1rrppfr": "andere zijde geïsoleerd", // other face insulated
  "1df2o7a": "andere zijde gekoeld", // other face cooled
  "1o6fyge": "Tijd [h]", // Time [h]
  "1tdihz": "over de dikte", // through the thickness
  "1t5gi7i": "Uitwijking aan het uiteinde [m]", // Deflection at the end [m]
  "1aycqdi": "Filter het schakelen, niet het signaal", // Filter the switching, not the signal
  "1bzsbj": "De brug maakt een blokgolf waarvan het gemiddelde het commando volgt. Het LC-filter laat het laagfrequente gemiddelde door en verzwakt de schakelfrequentie ongeveer met (f₀/f<sub>sw</sub>)². De demping van het filter komt van zijn belasting. Een voice coil gedraagt zich bij lage frequentie resistief, maar rond f₀ bijna zuiver inductief. Daardoor blijft het filter bijna ongedempt. Een serie-RC (Zobel) over de uitgang geeft het boven ongeveer 1 kHz een resistieve belasting zonder bij DC vermogen te verbruiken.", // The bridge produces a square wave whose average follows the command. The LC filter passes 
  "6ptp6t": "Precisieaandrijvingen gebruiken bij voorkeur stroomregeling (een hoge uitgangsimpedantie). Dan kan demping door de tegen-EMK geen vloertrillingen in de stage doorgeven, zoals in de Lorentz-module besproken.", // Precision drives prefer current control (a high output impedance). Then back-EMF damping c
  "j6iv93": "Houd f₀ ongeveer 10× boven de bandbreedte van de stroomlus en f<sub>sw</sub> minstens 10× boven f₀.", // Keep f₀ about 10× above the current-loop bandwidth and f<sub>sw</sub> at least 10× above f
  "2s4o1j": "De Zobel-weerstand ziet de rimpelspanning. Controleer zijn vermogen bij f<sub>sw</sub>.", // The Zobel resistor sees the ripple voltage. Check its power at f<sub>sw</sub>.
  "13w1s99": "Bij een piëzo is de belasting capacitief en telt op bij C. Er is toch een dempingsnetwerk nodig, en soms een seriespoel.", // For a piezo the load is capacitive and adds to C. It still needs a damping network, and so
  "3qe4nt": "Resonante trappen (paragraaf 6.3.3) schakelen bij nul volt. Dat neemt het grootste deel van de schakelverliezen en EMI weg.", // Resonant-mode stages (Section 6.3.3) switch at zero voltage. That removes most switching l
  "lwd5s1": "Boek: 6.3.1 (eisen aan actuatoraansturing), 6.3.2 (geschakelde versterkers, energiestroom, H-brug, uitgangsfilter), 6.3.3 (resonante versterkers).", // Book: 6.3.1 (actuator drive requirements), 6.3.2 (switched-mode amplifiers, energy flow, H
  "1pxsbrp": "Verdeling van de verliezen", // Loss breakdown
  "19xvero": "bij # · met dempingsnetwerk", // at # · with damping network
  "1c7qfzq": "# % van de piekbelastingsstroom", // # % of peak load current
  "1vwk9x0": "top-top, ca.", // p-p, approx.
  "hv00ns": "belasting #", // load #
  "12dby2k": "nodig ≥ # + L·dI/dt + EMK", // need ≥ # + L·dI/dt + EMF
  "1tof6qj": "met Zobel", // with Zobel
  "hqqig3": "zonder", // without
  "12ouycg": "Uitgangsfilter V_uit / V_brug", // Output filter V_out / V_bridge
  "1e6ifpw": "Belastingsimpedantie die het filter ziet", // Load impedance seen by the filter
  "nzrrc4": "alleen actuator", // actuator only
  "1uzxt47": "√(L/C): kritische belasting", // √(L/C): critical load
  "7rwfgs": "De verliezen zijn schattingen voor hard schakelen. Gate-aansturing, sperhersteltijd van diodes en kernverliezen van de spoel zijn niet meegenomen.", // Losses are estimates for hard switching. Gate-drive, diode reverse-recovery and inductor c
  "1nwh46o": "bij # · zonder dempingsnetwerk", // at # · without damping network
  "t1yohj": "Waar deze waarden vandaan komen", // Where these come from
  "1fxq4wb": "De gevoeligheden van de brekingsindex van lucht zijn de gebruikelijke Edlén-benaderingen rond 20 °C, 101,3 kPa en 50 % RV.", // Air-index sensitivities are the usual Edlén approximations near 20 °C, 101.3 kPa and 50 %R
  "vlfh8u": "schaalas", // scale axis
  "1tow7e0": "punt van interesse", // point of interest
  "1pusmo1": "Het Abbe-principe: plaats de schaal in lijn met het punt van interesse. Anders kost elke µrad slingering van de geleiding d·µrad.", // The Abbe principle: put the scale in line with the point of interest. Otherwise every µrad
  "11epbvv": "Veel high-end stages meten met interferometers in het vlak van het werkstuk en voegen rotatiemeting toe om de rest te corrigeren.", // Many high-end stages measure in the plane of the work with interferometers, and add rotati
  "jeji4w": "De brekingsindex van lucht is een grote foutbron bij lange interferometerpaden. Verkort de dode weg, conditioneer de lucht of gebruik vacuüm.", // Air refractive index is a major error source for long interferometer paths. Shorten dead p
  "pvz38n": "Boek: 8.7.3.1 (Abbe-fout), 8.5.2 (capacitieve sensoren), 8.7.2 (laserinterferometers en onzekerheid), 8.1.7.2 (elektronische ruis), 7.4.4 (NA en scherptediepte).", // Book: 8.7.3.1 (Abbe error), 8.5.2 (capacitive sensors), 8.7.2 (laser interferometers and u
  "1daoyau": "Fout = d·tan θ", // Error = d·tan θ
  "gimbuy": "Per µrad kanteling", // Per µrad of tilt
  "agb2by": "Verklein de offset d of meet de rotatie en corrigeer ervoor.", // Reduce the offset d or measure the rotation and correct for it.
  "1de6zrk": "Cosinusfout", // Cosine error
  "1gf13zf": "Fout = L(# − cos φ)", // Error = L(# − cos φ)
  "17qd4ql": "Relatief", // Relative
  "hu95ay": "Tweede orde in de hoek, dus uitlijnen op # is vaak genoeg.", // Second order in angle, so alignment to # is often enough.
  "19vks6v": "ΔT voor #", // ΔT for #
  "4pjtu": "Gevoeligheid dC/dd", // Sensitivity dC/dd
  "1sn6mfl": "Per nm", // Per nm
  "1vpbnrk": "Veranderingen op femtofaradniveau: gebruik guardringen en korte afgeschermde kabels.", // Femtofarad-level changes: use guard rings and short shielded cables.
  "1cj3d7z": "Resolutie", // Resolution
  "1kjfows": "Δn van lucht", // Δn of air
  "9cgv90": "Fout in de luchtweg", // Air path error
  "1o339zv": "Streepperiode", // Fringe period
  "cgjakb": "RMS-spanning", // RMS voltage
  "1khe3mw": "Stroomruis", // Current noise
  "nn2rwr": "Rayleigh-limiet", // Rayleigh limit
  "oxb58w": "Scherptediepte ±", // Depth of focus ±
  "mxrniw": "f-getal ≈ #/(#NA)", // f-number ≈ #/(#NA)
  "1l01i5d": "Energie in de spleet trekt het ijzer aan", // Energy in the gap pulls the iron in
  "8ndrtk": "Bijna alle magnetische energie zit in de luchtspleet, omdat ijzer een veel lagere reluctantie heeft. De kracht is de verandering van die energie met de spleetlengte. Als de spleet sluit, daalt de reluctantie en stijgt de flux bij dezelfde stroom. De kracht stijgt dus als de spleet sluit: een negatieve stijfheid.", // Almost all magnetic energy sits in the air gap, because iron has a much lower reluctance. 
  "15xeyzh": "Lineariseren met een permanente magneet", // Linearising with a permanent magnet
  "qpk07f": "In een dubbelzijdige actuator levert een permanente magneet een voorspanningsflux B₀ aan beide spleten, en de spoel voegt +B<sub>c</sub> toe aan de ene kant en −B<sub>c</sub> aan de andere. De kwadratische termen vallen tegen elkaar weg en de kracht wordt lineair in de stroom. De voorspanning geeft nog steeds een negatieve stijfheid die gestabiliseerd moet worden.", // In a double-sided actuator a permanent magnet supplies a bias flux B₀ to both gaps, and th
  "11jthn9": "Houd B in de spleet onder ongeveer 1,2–1,5 T om ver van ijzerverzadiging en hysterese te blijven.", // Keep the gap B below about 1.2–1.5 T to stay clear of iron saturation and hysteresis.
  "1wanbkz": "De regelaar moet een positieve stijfheid boven k<sub>neg</sub> leveren. Daarom heeft P-regeling van een magnetisch lager een minimale versterking nodig (paragraaf 4.4.6).", // The controller must provide positive stiffness above k<sub>neg</sub>. That is why P-contro
  "yhepgj": "Lamelleer of gebruik ferriet- of SMC-kernen om wervelstromen bij hoge frequentie te beperken.", // Laminate or use ferrite or SMC cores to cut eddy currents at high frequency.
  "1dn49sy": "Regel voor betere herhaalbaarheid de flux (met een hallsensor of meetspoel) in plaats van de stroom. Dit is actieve linearisatie, paragraaf 5.3.5.", // For better repeatability, control flux (with a Hall sensor or sense coil) instead of curre
  "1pqrr81": "Boek: 5.1.1 (wet van Hopkinson), 5.3.2–5.3.5 (reluctantiekracht, hybride actuator, magnetische lagers, linearisatie).", // Book: 5.1.1 (Hopkinson's law), 5.3.2–5.3.5 (reluctance force, hybrid actuator, magnetic be
  "1siiuk8": "B = # mT in de spleet", // B = # mT in gap
  "1p4fpa9": "bij deze stroom", // at this current
  "1ti1xkn": "lineair: #/A", // linear: #/A
  "191kkqi": "Kracht tegenover stroom", // Force vs current
  "8bofyt": "Stroom [A]", // Current [A]
  "haqwv1": "reluctantie F ∝ I²", // reluctance F ∝ I²
  "4lkhyi": "hybride, lineair", // hybrid, linear
  "1w5lbih": "verzadiging", // saturation
  "1u43pwn": "Kracht tegenover spleet bij vaste stroom", // Force vs gap at fixed current
  "1ft16ls": "Spleet [m]", // Gap [m]
  "1kaylab": "nominaal", // nominal
  "1954f8": "stel B₀ > # in", // set B₀ > #
  "6vgnen": "Twee manieren waarop warmte een frame beweegt", // Two ways heat moves a frame
  "61hnpo": "Een <b>warmtelast</b>, zoals een motorspoel, een sensorkop of elektronica, stroomt door het onderdeel naar waar het gekoeld wordt. In stationaire toestand stijgt de temperatuur lineair langs de weg, en het onderdeel groeit met α maal het oppervlak onder dat temperatuurprofiel. Die groei hangt af van α/λ, dus een goede geleider met een matige α kan een slechte geleider met een kleine α verslaan. Een <b>verandering van de omgeving</b> warmt het hele onderdeel op. Het groeit met α·L·ΔT, afgevlakt door zijn convectieve tijdconstante: dikke, zware onderdelen in stilstaande lucht volgen de ruimte maar langzaam.", // A <b>heat load</b>, such as a motor coil, a sensor head or electronics, flows through the 
  "9a52jn": "T(x): lineair in stationaire toestand", // T(x): linear in steady state
  "1scwzbv": "referentie, T = T₀", // reference, T = T₀
  "gapne5": "sensor / warmtebron", // sensor / heat source
  "abxdti": "Houd warmtebronnen uit de meetlus, of voer de warmte af waar die binnenkomt (waterkoeling, Peltier), zodat P in de formule hierboven alleen de rest is.", // Keep heat sources out of the metrology loop, or remove the heat where it enters (water coo
  "1f9d53t": "Stationaire drift door een warmtelast schaalt met α/λ. Vergelijk de kolom in de tabel: aluminium en SiSiC zijn ondanks α vaak beter dan roestvast staal.", // Steady drift from a heat load scales with α/λ. Compare the column in the table: aluminium 
  "184bkxo": "Voor trage veranderingen in de ruimte is een zwaar, goed geïsoleerd frame een laagdoorlaatfilter. Bij snelle veranderingen helpt alleen een kleine α.", // For slow room changes a heavy, well-insulated frame is a low-pass filter. For fast changes
  "1x8y2l9": "Een temperatuurverschil over de dikte buigt een onderdeel: de ene kant groeit meer dan de andere. Enkele tientallen millikelvin over een stalen balk van 20 mm kantelen een uitkraging van 300 mm al met microradialen, die een Abbe-offset omzet in positiefout. Symmetrische warmtepaden voorkomen dit.", // A temperature difference across the thickness bends a part: one side grows more than the o
  "1wvqtw4": "Plaats de sensor in het thermisch centrum (paragraaf 8.5.2), het punt dat niet beweegt als de temperatuur verandert. Een terugwerkend deel van een tweede materiaal met α₁L₁ = α₂L₂ verplaatst het daarheen.", // Place the sensor at the thermal centre (Section 8.5.2), the point that does not move when 
  "ex5q08": "Eén graad over een siliciumwafer van 300 mm verplaatst de rand ongeveer 400 nm (paragraaf 9.5.1.1). Daarom worden wafers op veel kleine noppen ingeklemd.", // One degree over a 300 mm silicon wafer moves its edge by about 400 nm (Section 9.5.1.1). T
  "kcm2n": "Model: een homogene staaf, één uiteinde op vaste temperatuur, warmte komt het andere uiteinde binnen; langs de zijkanten óf geen warmteverlies (slechtste geval) óf convectie naar de lucht (vinmodel). Buiging veronderstelt een lineair temperatuurprofiel over de dikte en een vrije, onbelaste balk. De responsie op de luchttemperatuur gebruikt een geconcentreerde convectieve tijdconstante (geldig als λ groot is ten opzichte van h maal de dikte). Materiaalgegevens zijn typische waarden bij kamertemperatuur: controleer het gegevensblad van je leverancier.", // Model: a uniform bar, one end at a fixed temperature, heat entering the other end; along t
  "husxe7": "Boek: 8.1.7 (thermische oorzaken van verstoringen), 8.5.2 (thermisch centrum van capacitieve sensoren), 9.5.1.1 (thermische effecten in waferscanners). Oplossing van de warmtevergelijking: standaard warmtegeleidingstheorie.", // Book: 8.1.7 (thermal root cause of disturbances), 8.5.2 (thermal centre of capacitive sens
  "afizp5": "Materiaalvergelijking voor deze geometrie en belasting", // Material comparison for this geometry and load
  "1lqqwh5": "stationair · # over het onderdeel", // steady state · # across the part
  "iwlvzc": "α·L·ΔT, # ppm/K", // α·L·ΔT, # ppm/K
  "1hqre0h": "traagste mode van de warmtestroom", // slowest mode of the heat flow
  "12p5yb7": "# per minuut na inschakelen", // # per minute after switch-on
  "ks6bi9": "amplitude, # elke # min", // amplitude, # every # min
  "vcj8u3": "kromming # #/m · kanteling #", // curvature # #/m · tilt #
  "1e9tfmg": "legt het thermisch centrum bij de sensor (α₁L₁ = α₂L₂)", // puts the thermal centre at the sensor (α₁L₁ = α₂L₂)
  "1vs7gk6": "Drift na inschakelen van #", // Drift after switching on #
  "1n6s6n": "Drift door ±# luchtschommelingen", // Drift from ±# air swings
  "1eketzi": "Periode [min]", // Period [min]
  "b4p03v": "Amplitude δL [m]", // δL amplitude [m]
  "16o4lqc": "periode", // period
  "13ypk7k": "jouw cyclus", // your cycle
  "eq57d1": "α [ppm/K]", // α [ppm/K]
  "1snbhdr": "α/λ [nm·m/W]", // α/λ [nm·m/W]
  "72f6pq": "Drift, warmtelast", // Drift, heat load
  "4fc5on": "τ geleiding", // τ conduction
  "ht3n0e": "Drift per K uniform", // Drift per K uniform
  "1sl2m1s": "Zelfde lengte, doorsnede en warmtelast voor elk materiaal. ★ = minste drift door de warmtelast.", // Same length, cross-section and heat load for every material. ★ = least drift from the heat
  "82o9kk": "stationair · #e+# over het onderdeel", // steady state · #e+# across the part
  "704w16": "stationair · # over het onderdeel · met verliezen langs de zijkanten", // steady state · # across the part · with side losses
  "1euuw0r": "onpraktisch lang: kies een materiaal met een grotere α", // impractically long: choose a material with a larger α
  "1auvs2k": "Waarom de schok begrenzen", // Why limit jerk
  "17s6ndi": "Een stap in de versnelling betekent een stap in de kracht. Die stap exciteert elke mode van machine en frame. Schokbegrenzing maakt van de kracht hellingen, zodat minder energie de resonantiefrequenties bereikt. De verplaatsing wordt iets langer en het inslingeren veel korter.", // A step in acceleration means a step in force. That step excites every mode of the machine 
  "3ordqa": "Bij een korte slag bereikt het profiel de snelheidsgrens nooit (of zelfs de versnellingsgrens niet). Het gereedschap verlaagt dan de piekssnelheid met bisectie tot de afstand past.", // When the stroke is short, the profile never reaches the velocity limit (or even the accele
  "136xorq": "Feedforward verkleint de servofout met de nauwkeurigheid van de massaschatting: een massafout van 1 % laat 1 % van de kracht aan de terugkoppeling over.", // Feedforward cuts the servo error by the accuracy of the mass estimate: a 1 % mass error le
  "1tgiej2": "Kies de schok zo dat de schoktijd t<sub>j</sub> langer is dan ongeveer 1/f₀ van de dominante mode. Dan komt er weinig energie op f₀.", // Choose the jerk so the jerk time t<sub>j</sub> is longer than about 1/f₀ of the dominant m
  "1y92d9b": "Warmte gaat met F²<sub>rms</sub>. Kortere wachttijden of hogere versnellingen verhogen de motoropwarming snel.", // Heat goes with F²<sub>rms</sub>. Shorter dwell times or higher accelerations raise motor h
  "1fuh4nl": "Input shaping en adaptieve (lerende) feedforward verfijnen dit verder (paragraaf 4.2.2–4.2.3).", // Input shaping and adaptive (learning) feedforward refine this further (Section 4.2.2–4.2.3
  "1caqjc6": "Boek: 4.1.2 (overzicht feedforward), 4.2.1 (modelgebaseerde FF), 4.2.4 (generatie van trajectprofielen), 5.2.6 (steilheid).", // Book: 4.1.2 (feedforward overview), 4.2.1 (model-based FF), 4.2.4 (trajectory profile gene
  "xy7916": "cyclus incl. wachttijd #", // cycle incl. dwell #
  "hj80cm": "grens bereikt", // limit reached
  "1c36irz": "piek #", // peak #
  "1quewx6": "Positie", // Position
  "tkd2ga": "einde", // end
  "1fof39u": "Snelheid", // Velocity
  "14tec5i": "Feedforwardkracht m·a", // Feedforward force m·a
  "1heugnz": "Schok", // Jerk
  "1yi1ahz": "grens niet bereikt", // limit not reached
  "1s693mm": "Modale decompositie in één beeld", // Modal decomposition in one picture
  "df16gj": "Elke licht gedempte constructie kan worden geschreven als een som van eigenmodes. Elke mode is een massa-veersysteem in zijn eigen coördinaat. Voor een vrij lichaam plus één interne mode is de responsie van kracht naar sensor", // Every lightly damped structure can be written as a sum of eigenmodes. Each mode is a mass–
  "1o8hyug": "α vergelijkt hoe sterk de mode bij de sensor zichtbaar is ten opzichte van de beweging van het starre lichaam. Positieve α betekent dat actuator- en sensorpunt in die mode in fase bewegen (gecoloceerd). Negatieve α betekent dat ze tegen elkaar in bewegen. Teken en grootte van α geven de vier karakteristieke responsietypen van paragraaf 3.4.2.", // α compares how strongly the mode shows up at the sensor with the rigid-body motion. Positi
  "1m2zofh": "Type", // Type
  "ryxthk": "Volgorde", // Sequence
  "15tuga": "α &gt; 0", // α &gt; 0
  "1mb9168": "nulpuntenpaar, dan polenpaar", // zero pair, then pole pair
  "1guslbz": "−1 &lt; α &lt; 0", // −1 &lt; α &lt; 0
  "fnz93s": "polenpaar, dan nulpuntenpaar", // pole pair, then zero pair
  "1wduxwv": "polenpaar, dan helling −4", // pole pair, then −4 slope
  "1c0gbyc": "α &lt; −1", // α &lt; −1
  "kfp5f1": "polenpaar, dan niet-minimumfase-nulpunten", // pole pair, then non-minimum-phase zeros
  "1scx49j": "Vergelijkingen van het tweelichamensysteem", // Two-body equations
  "8xchig": "Meet waar je duwt (coloceren). De antiresonantie komt dan altijd vóór de resonantie, dus de fase blijft boven −180°.", // Measure where you push (collocate). The anti-resonance always comes before the resonance, 
  "bosowi": "Is het punt van interesse de verre massa (een niet-gecoloceerde sensor), houd de kruisfrequentie dan onder ongeveer f₀/3 tot f₀/5, of voeg demping toe aan de interne mode.", // If the point of interest is the far mass (a non-collocated sensor), keep crossover below a
  "19t6tub": "Verstijf de verbinding of maak de lading lichter om f₀ te verhogen. f₀ schaalt met √(k/μ), waarbij μ de gereduceerde massa is.", // Stiffen the link or lighten the payload to raise f₀. f₀ scales with √(k/μ), where μ is the
  "5j2uqg": "Boek: 3.2.5 (vierde-ordesysteem), 3.3 (modale decompositie), 3.4.2 (FRF-typen I–IV).", // Book: 3.2.5 (fourth-order system), 3.3 (modal decomposition), 3.4.2 (FRF Types I–IV).
  "70gk9s": "Modevormen", // Mode shapes
  "d1tpga": "Verkenner van FRF-typen", // FRF type explorer
  "1wdvkbs": "vrij zwevend", // free-floating
  "avkw1g": "kracht en sensor op m₁", // force and sensor on m₁
  "6efc62": "Type I", // Type I
  "1e2miqz": "sensor op m₂", // sensor on m₂
  "znfrhc": "Type III", // Type III
  "1wpisrt": "x₁/F gecoloceerd", // x₁/F collocated
  "1wh09a4": "x₂/F niet-gecoloceerd", // x₂/F non-collocated
  "1gmzqm8": "star lichaam", // rigid body
  "1ol6xh8": "Kracht naar positie", // Force to position
  "15kocs5": "Mode # (star lichaam) · #", // Mode # (rigid body) · #
  "9vezwb": "Mode # · #", // Mode # · #
  "rnewvd": "Type II", // Type II
  "1oi2gr8": "x_s/F_a (m = # kg)", // x_s/F_a (m = # kg)
  "1tgd7jf": "Nyquist (geschaald)", // Nyquist (scaled)
  "11uz1wk": "type III-achtig", // Type III-like
  "11eq4dg": "Skyhook: demping zonder verbinding met de vloer", // Skyhook: damping without a connection to the floor
  "1p6jvdi": "Een passieve demper tussen vloer en frame dempt de resonantie van 1 Hz. Daarboven geeft dezelfde demper de vloersnelheid door aan het frame en wordt de afval −1 in plaats van −2. Skyhook-demping meet de absolute snelheid van het frame (met een geofoon of een geïntegreerde versnellingsopnemer) en zet daar met een Lorentz-actuator een kracht tegenover. Het frame is gedempt alsof het aan een vast punt in de lucht hangt, en de afval bij hoge frequentie blijft −2.", // A passive damper between floor and frame damps the 1 Hz resonance. Above it, the same damp
  "hwif7d": "Een interne mode van de lading (de lens op zijn frame) voegt een resonantie toe die de isolator niet onderdrukt. Houd die hoog en goed gedempt.", // An internal mode of the payload (the lens on its frame) adds a resonance that the isolator
  "10wcoj4": "De statische inzakking is g/ω₀² (25 cm bij 1 Hz). Luchtveren met niveauregeling geven een lage stijfheid zonder de inzakking.", // Static sag is g/ω₀² (25 cm at 1 Hz). Air mounts with level control give low stiffness with
  "1egke5x": "Een zwaardere balansmassa betekent minder verplaatsing, maar vraagt meer ruimte en luchtlageroppervlak. In het voorbeeld uit het boek heeft een stage van 80 kg ongeveer 500 kg balansmassa nodig.", // A heavier balance mass means less travel, but needs more space and air-bearing area. In th
  "12on57w": "De motorslag groeit met (1 + m<sub>s</sub>/m<sub>b</sub>), en de tegen-EMK-spanning ook.", // The motor stroke grows by (1 + m<sub>s</sub>/m<sub>b</sub>), and so does the back-EMF volt
  "1qyybqq": "Breng krachten aan door het zwaartepunt. Elke offset maakt van reactiekrachten momenten die het frame doen schommelen.", // Apply forces through the centre of mass. Any offset turns reaction forces into torques tha
  "12iils0": "Trillingscriteria (VC) zijn RMS-snelheden per tertsband. De curves zijn vlak van 8 tot 80 Hz en hebben onder 8 Hz een constante versnelling. Het gereedschap past die vorm toe op de eis. De vloer is gemodelleerd als een vlak snelheidsniveau, wat realistisch is voor een fabvloer (VC-C of VC-D).", // Vibration criteria (VC) are RMS velocities per one-third-octave band. The curves are flat 
  "hmj69r": "Boek: 9.2.1 (balansmassa's), 9.2.2 (trillingsisolatie, skyhook-demping), 9.2.2.1 (eigendynamica van gevoelige delen), 3.2.4 (transmissibiliteit).", // Book: 9.2.1 (balance masses), 9.2.2 (vibration isolation, skyhook damping), 9.2.2.1 (eigen
  "aeslyq": "Balansmassa in één beeld", // Balance mass in one picture
  "5dq3uz": "# bij #, toegestaan #", // # at #, allowed #
  "1kax3i8": "RMS, #–#", // RMS, #–#
  "1ogcnmv": "motorslag #", // motor stroke #
  "1vst58z": "naar het frame zonder balansmassa", // to the frame without a balance mass
  "lp60vl": "met balansmassa bij #", // with balance mass at #
  "1w7lcw7": "Transmissibiliteit vloer → lading", // Transmissibility floor → payload
  "fvw9sn": "|x / x_vloer|", // |x / x_floor|
  "nvg46d": "lading, skyhook", // payload, skyhook
  "1qdrv38": "frame, skyhook", // frame, skyhook
  "10n0380": "lading, zelfde demping passief", // payload, same damping passive
  "16v016o": "intern", // internal
  "9sqkxw": "Tertsbandsnelheid: vloer tegenover lading", // One-third-octave velocity: floor vs payload
  "oa3coh": "Bandmidden [Hz]", // Band centre [Hz]
  "1quqg19": "RMS-snelheid [m/s]", // RMS velocity [m/s]
  "1faxtzx": "vloer", // floor
  "e610o5": "lading", // payload
  "1lr09bc": "eis", // requirement
  "unwua4": "Reactiekracht die het frame bereikt", // Reaction force reaching the frame
  "44w4ry": "F_frame / F_actuator", // F_frame / F_actuator
  "ipf7ze": "stator op het frame", // stator on frame
  "1skekyf": "met balansmassa", // with balance mass
  "19strtx": "beweegt", // moves
  "1lghunq": "balansmassa # kg", // balance mass # kg
  "1evkzlq": "stage # kg", // stage # kg
  "1n8cxuc": "Vergelijken", // Compare
  "clqlz2": "Huidig ontwerp als referentie toevoegen", // Add the current design as a reference
  "mh796d": "Referentie uit een ontwerpbestand toevoegen…", // Add a reference from a design file…
  "w4nn9": "Referenties wissen", // Clear the references
  "1ndknwo": "Maximaal drie referenties. Een vierde vervangt de oudste.", // Up to three references. Adding a fourth replaces the oldest.
  "eumzzr": "Referentie #", // Reference #
  "twej0x": "Dit is geen bestand van de Mechatronics Design Toolkit.", // This is not a Mechatronics Design Toolkit file.
  "10yndjw": "Dit bestand bevat geen invoer voor deze module.", // This file has no inputs for this module.
  "1524bs3": "Het bestand kon niet worden geopend.", // Could not open this file.
  "iswzke": "Kies minstens één module.", // Choose at least one module.
  "23kvel": "Randen", // Edges
  "mw5eey": "Door het frame op omgevingstemperatuur gehouden", // Held at ambient by the frame
  "50ndxy": "Vrij (warmte verdwijnt via de lucht en de steunpunten)", // Free (heat leaves through the air and the mounts)
  "5khwqt": "Warmtespreider onder de bron", // Heat spreader under the source
  "2te1de": "Warmtespreider en steunpunten", // Heat spreader and mounts
  "deku7v": "Geen", // None
  "1pimbfq": "Aluminium", // Aluminium
  "1xle4k8": "Grootte van de spreider (vierkant)", // Spreader size (square)
  "1xk8der": "Dikte van de spreider", // Spreader thickness
  "bgbvv9": "Steunpunten", // Mounting points
  "1oehes8": "4, nabij de hoeken", // 4, near the corners
  "n5fdf5": "3, kinematisch (twee hoeken en het midden van de overkant)", // 3, kinematic (two corners and the middle of the far side)
  "15ni1j0": "Afstand van de steunpunten tot de rand", // Mount inset from the edges
  "uxhvcf": "Warmtegeleiding per steunpunt", // Conductance of each mount
  "bo9cgz": "bout en contact naar een frame op omgevingstemperatuur", // bolt and contact to a frame at ambient
  "ims8in": "RVS-plaat, motor van 5 W op een koperen spreider", // Stainless plate, 5 W motor on a copper spreader
  "rmaft3": "Aluminium plaat op 3 kinematische steunpunten, vrije randen", // Aluminium plate on 3 kinematic mounts, free edges
  "wmxs47": "Spreiders, steunpunten en vrije randen", // Spreaders, mounts and free edges
  "1ybxa1a": "Een warmtespreider is een dunne koperen of aluminium plaat die onder de bron is gelijmd. Hij voegt geleiding toe waar de warmtestroom het grootst is, zodat de hete plek breder en lager wordt. Een plaat op enkele steunpunten met vrije randen verliest haar warmte alleen via de steunpunten en de lucht. Haar temperatuur stijgt veel meer en de warmte stroomt naar de steunpunten, zodat de drift afhangt van waar die zitten. Deze gevallen worden numeriek op een rooster opgelost; zonder ze gebruikt het gereedschap de exacte reeks.", // A heat spreader is a thin plate of copper or aluminium bonded under the source. It adds co
  "1slrmyg": "Model: een homogene plaat, randen op omgevingstemperatuur of vrij, dezelfde warmteoverdrachtscoëfficiënt aan beide zijden, een spreider met perfect contact, steunpunten als puntvormige afvoer naar omgevingstemperatuur, temperatuur uniform over de dikte voor het veld in het vlak. De drift tussen twee punten veronderstelt vrije uitzetting langs de lijn (geen dwangspanningen). Buiging gebruikt een 1D-model over de dikte met een uniforme warmtestroom en behandelt de plaat als een balk langs x. Gebruik een eindige-elementenmodel voor complexe vormen en bevestigingen.", // Model: a uniform plate, edges at ambient temperature or free, the same heat transfer coeff
  "3q814e": "de rest stroomt naar de steunpunten", // the rest flows into the mounts
  "17pjhf1": "# % naar de steunpunten, de rest naar de randen", // # % into the mounts, the rest to the edges
  "18mrogp": "Tolerantieanalyse van de PID-lus", // Tolerance analysis of the PID loop
  "155o7dt": "Toleranties", // Tolerances
  "1cf6wee": "Monte Carlo op de lus uit de PID-ontwerper: varieer massa, stijfheid, demping, resonanties, vertraging en versterking en zie hoe vaak de marges standhouden.", // Monte Carlo on the loop from the PID designer: vary mass, stiffness, damping, resonances, 
  "1y5qctg": "De regelaar wordt afgesteld op nominale waarden, maar de echte machine wijkt af: de lading verandert, veren en resonanties verschillen per exemplaar en de versterking van actuator en sensor verloopt. Deze pagina houdt de regelaar uit de PID-ontwerper vast en trekt veel processen binnen je toleranties. Ze laat zien hoe vaak de lus stabiel blijft en de marges haalt, welke parameter het meest telt en hoe het slechtste geval eruitziet.", // The controller is tuned on nominal values, but the real machine differs: the payload chang
  "147dt66": "Aantal steekproeven", // Number of samples
  "18rwzao": "Steekproeven", // Sampling
  "am9g7f": "Verdeling", // Distribution
  "fhrlws": "Normaal, tolerantie = 3σ", // Normal, tolerance = 3σ
  "1ck7pcy": "Uniform binnen ± tolerantie", // Uniform within ± tolerance
  "1idsm7z": "Startwaarde toevalsgenerator", // Random seed
  "1istq11": "wijzig om een andere set steekproeven te trekken", // change it to draw a different set of samples
  "1530d66": "Massa's (m, m₂)", // Masses (m, m₂)
  "10fzh8e": "Stijfheden (k, k₁₂)", // Stiffnesses (k, k₁₂)
  "uwdenv": "Dempingsverhoudingen", // Damping ratios
  "1mk37rd": "Modefrequenties (modale som)", // Mode frequencies (modal sum)
  "11ibuul": "Lusversterking (actuator, versterker, sensor)", // Loop gain (actuator, amplifier, sensor)
  "1y1n25y": "Minimale fasemarge", // Minimum phase margin
  "lon3a9": "Eisen", // Requirements
  "1xjef9": "Maximale |S|-piek", // Maximum |S| peak
  "192s8pn": "Typische productiespreiding (normaal, 3σ)", // Typical production spread (normal, 3σ)
  "tsd611": "Lading van leeg tot vol (massa ± 40 %)", // Payload from empty to full (mass ± 40 %)
  "19s2ein": "Slechtste hoeken (uniform, breed)", // Worst-case corners (uniform, wide)
  "u4px4u": "Robuustheid is de marge die je houdt als het proces verandert", // Robustness is margin you keep when the plant changes
  "1hnn4ax": "Een lus die op nominale waarden is ontworpen, haalt haar marges alleen voor dat ene proces. Een zwaardere lading verlaagt de kruisfrequentie, een lagere actuatorversterking ook, en een stijvere of slappere veer schuift een resonantie het kruisgebied in of uit. De fasemarge en de piek van de gevoeligheid |S| zeggen hoeveel verandering de lus aankan, maar niet hoe waarschijnlijk een bepaalde verandering is. Een Monte-Carloberekening beantwoordt dat: ze trekt veel processen binnen de toleranties, houdt de regelaar vast en telt hoeveel aan de eisen voldoen.", // A loop designed on nominal values meets its margins only for that one plant. A heavier pay
  "mq1iub": "De percentielwaarden zeggen wat de meeste machines zullen zien: het 5e percentiel van de fasemarge is de waarde die 95 % van de steekproeven overschrijdt. De tabel schat het effect van elke tolerantie met een rechte lijn door alle steekproeven: de verandering van fasemarge en |S|-piek van de onderkant naar de bovenkant van die tolerantie. Besteed moeite aan de grootste posten, bijvoorbeeld door de ladingsmassa te meten of de actuatorversterking te kalibreren.", // The percentile values say what most machines will see: the 5th percentile of the phase mar
  "14gzg0s": "Op een massalijn verschuift een versterkingsverandering van x % de kruisfrequentie ongeveer x/2 %. Met de α-regel is de fasevoorijling breed, dus de marges veranderen langzaam: een goed getemde PID verdraagt grote spreiding in massa en versterking.", // On a mass line, a gain change of x % moves the crossover by about x/2 %. With the α-rule t
  "1o1liob": "Een resonantie bij de kruisfrequentie is de gebruikelijke oorzaak van falen. Houd de kruisfrequentie minstens een factor 3–5 onder een niet-gecoloceerde mode, of onderdruk die met een bredere notch als haar frequentie varieert.", // A resonance near the crossover is the usual cause of failures. Keep the crossover at least
  "3v7gks": "Vertraging kost fase in verhouding tot de kruisfrequentie: bij bandbreedtes in het kilohertzgebied tellen een paar microseconden.", // Delay costs phase in proportion to the crossover frequency: a few microseconds matter at k
  "5twsth": "Bij een gemeten FRF kunnen alleen de versterking en de vertraging variëren: de meting zelf legt de rest vast.", // With a measured FRF, only the gain and the delay can be varied: the measurement itself fix
  "1d37lme": "Boek: 4.3.1–4.3.2 (gevoeligheid, stabiliteitsmarges en robuustheid), 4.4 (PID-ontwerp voor massa- en veergelagerde processen), 3.3 (modale som).", // Book: 4.3.1–4.3.2 (sensitivity, stability margins and robustness), 4.4 (PID design on mass
  "djm6rn": "Welke tolerantie telt", // Which tolerance matters
  "7e50jn": "# onzekere parameters", // # uncertain parameters
  "ovccwz": "Regelaar en proces komen uit de <a href=\"#pid\">PID-ontwerper</a>: wijzig daar de lus en deze analyse volgt.", // Controller and plant come from the <a href="#pid">PID designer</a>: change the loop there 
  "106iq7v": "Demping ζ", // Damping ζ
  "1h1fnei": "Lusversterking", // Loop gain
  "1o1mkd3": "Voldoet aan de eisen", // Meet the requirements
  "1r84e31": "fasemarge ≥ #° en |S|-piek ≤ # dB · # steekproeven", // phase margin ≥ #° and |S| peak ≤ # dB · # samples
  "1a6bofq": "Fasemarge, #e percentiel", // Phase margin, #th percentile
  "4gl7la": "nominaal #° · laagste #°", // nominal #° · lowest #°
  "1iz2qjb": "|S|-piek, #e percentiel", // |S| peak, #th percentile
  "cnkriu": "nominaal # dB · hoogste # dB", // nominal # dB · highest # dB
  "1oqyntg": "Versterkingsmarge, #e percentiel", // Gain margin, #th percentile
  "k4po3p": "nominaal ∞", // nominal ∞
  "4ixbmv": "Kruisfrequentie, #–# %", // Crossover, #–# %
  "y827wu": "nominaal #", // nominal #
  "eg44va": "Slechtste steekproef", // Worst sample
  "1dk6ibg": "Open lus |L| voor # steekproeven", // Open loop |L| for # samples
  "18rfd0c": "Gevoeligheid |S| voor dezelfde steekproeven", // Sensitivity |S| for the same samples
  "lo81k8": "Fasemarge over de steekproeven", // Phase margin over the samples
  "k1j9kk": "Fasemarge [°]", // Phase margin [°]
  "1cgsln9": "Aandeel steekproeven [%]", // Share of samples [%]
  "pkhcxo": "steekproeven", // samples
  "14xdpfb": "minimum", // minimum
  "6qkf5c": "Parameter", // Parameter
  "1llx3uw": "Tolerantie", // Tolerance
  "s1vm8q": "Fasemarge, laag → hoog", // Phase margin, low → high
  "sd86qf": "|S|-piek, laag → hoog", // |S| peak, low → high
  "khy4tv": "Lineaire fit over de stabiele steekproeven, gesorteerd op het effect op de fasemarge.", // Linear fit over the stable samples, sorted by the effect on the phase margin.
  "8iz9i0": "nominaal # dB", // nominal # dB
  "1ne253r": "Nominale lus", // Nominal loop
  "1n4e8kb": "herstel eerst de lus in de PID-ontwerper", // fix the loop in the PID designer first
  "4kqc4b": "nominaal #° · laagste —", // nominal #° · lowest —
  "19ulty1": "nominaal # dB · hoogste —", // nominal # dB · highest —
  "8alz55": "Frequentie van mode #", // Mode # frequency
  "1wtcbdo": "<span>De <a href=\"#pid\">PID-ontwerper</a> heeft nog geen gemeten FRF: plak er daar een of laad het voorbeeld.</span>", // <span>The <a href="#pid">PID designer</a> has no measured FRF yet: paste one there or load
  "o8v3bj": "plak een FRF in de PID-ontwerper", // paste an FRF in the PID designer
  "novj9f": "Gesloten lus (uit de FRF-marges)", // Closed loop (from FRF margins)
  "uzlunv": "Gesloten lus |T| (geen tijdmodel voor meetgegevens)", // Closed-loop |T| (no time model for measured data)
  "1tlmzje": "Compliantie [eenheden van het proces]", // Compliance [plant units]
  "wnbc3s": "Stabiliteit", // Stability
  "yzqw8a": "marges in orde", // margins OK
  "1po2as3": "Uit de gemeten FRF via de marges. Veronderstelt dat de open lus zelf stabiel is.", // From the measured FRF via margins. Assumes the open loop itself is stable.
  "1cizito": "Gecombineerd rapport", // Combined report
  "13n0icz": "Kies de modules die je wilt opnemen. Elke module draait met haar huidige invoer en wordt met invoer, resultaten en grafieken na elkaar afgedrukt. Modules met eigen invoer zijn bij het begin geselecteerd.", // Choose the modules to include. Each one runs with its current inputs and is printed with i
  "1m7skbo": "Uitleg opnemen", // Include the explanations
  "to8z8y": "Alles selecteren", // Select all
  "mobjyh": "Niets selecteren", // Select none
  "auazde": "Rapport opbouwen", // Build the report
  "bk85tv": "Afspelen", // Play
  "j4z771": "Pauzeren", // Pause
  "6k4ohi": "Animatietijd", // Animation time
  "gbxw42": "Animatiesnelheid", // Animation speed
  "17305b4": "Wat de animatie laat zien", // What the animation shows
  "1einr10": "ingangssignaal te snel om te tekenen", // input too fast to draw
  "jg2mmk": "Beweging van de massa afgekapt: niet op schaal", // Mass motion clipped: not to scale
  "vf07aq": "Bemonstering in slow motion", // Sampling in slow motion
  "1at17ig": "De stippen zijn de samples. De vastgehouden uitgang houdt elk sample vast tot het volgende en verschijnt pas na de rekenvertraging, zodat hij gemiddeld een half sample plus die vertraging achterloopt op de ingang. Boven de Nyquistfrequentie kunnen de samples de ingang niet onderscheiden van een langzamer signaal: de fasor draait bijna een hele slag per sample en lijkt langzaam te draaien, zoals een wagenwiel in een film.", // The dots are the samples. The held output keeps each sample until the next one and only ap
  "1xbmwzf": "ingang", // input
  "3og4kr": "vastgehouden uitgang", // held output
  "7il644": "wat de samples laten zien", // what the samples show
  "1f3ie84": "Fasor bij elk sample", // Phasor at each sample
  "1mwodsv": "dun: ingang · vervagend: laatste samples", // thin: input · fading: last samples
  "ya0l88": "Animatie van een sinus die bemonsterd en vastgehouden wordt, met zijn fasor", // Animation of a sine being sampled and held, with its phasor
  "o5flu7": "De ingang maakt # slagen per sample; de samples zien # slagen, dus verschijnt hij bij #", // The input makes # turns per sample; the samples see # turns, so it appears at #
  "zlm8vf": "Onder de Nyquistfrequentie: # samples per periode", // Below the Nyquist frequency: # samples per cycle
  "m8tzos": "Trilplaat: de vloer trilt en de massa volgt", // Shake table: the floor vibrates and the mass follows
  "yv61b9": "Vertraagd tot één periode per seconde. Onder f₀ volgt de massa de vloer. Rond f₀ beweegt ze meer dan de vloer en loopt ze ongeveer 90° achter. Boven √2·f₀ beweegt ze minder dan de vloer, in tegenfase.", // Slowed down to one cycle per second. Below f₀ the mass follows the floor. Near f₀ it moves
  "1q04x5d": "massa", // mass
  "12dhq1h": "Transmissibiliteit |T|", // Transmissibility |T|
  "t0xrx8": "frequentie (log)", // frequency (log)
  "ev1sy2": "Animatie van een massa op een veer en demper op een trillende vloer", // Animation of a mass on a spring and damper on a vibrating floor
  "1v8kodg": "# · |T| = # · de massa loopt #° achter op de vloer", // # · |T| = # · mass lags the floor by #°
  "1jwi4ah": "Bij de storingsfrequentie", // At the disturbance frequency
  "ap4v9d": "Sweep door de resonantie", // Sweep through the resonance
  "9m63vt": "Opwarmen na het inschakelen van de bron", // Warming up after the source is switched on
  "1sbdwv2": "Drift tussen A en B als deel van de eindwaarde", // Drift between A and B as a share of its final value
  "1ilocwv": "# τ · drift A–B #", // # τ · drift A–B #
  "1jnzvht": "De spoel aan het werk", // The coil at work
  "qo3jyz": "De spoel duwt de bewegende massa heen en weer met uw kracht F, bij de frequentie waarbij de pieksnelheid gelijk is aan uw snelheid. De versterker moet de resistieve spanningsval R·I, de inductieve spanning L·dI/dt en de tegen-EMK Bℓ·v leveren. Kracht en snelheid liggen hier 90° uit elkaar, dus de piekspanning is lager dan het slechtste geval IR + Bℓv in de resultaten, dat beide pieken op hetzelfde moment aanneemt.", // The coil pushes the moving mass back and forth with your force F, at the frequency where i
  "18dcr0": "boven de voeding: de versterker raakt in verzadiging", // above the supply: the amplifier saturates
  "17ummqw": "kracht F = Bℓ·I", // force F = Bℓ·I
  "1e9cqjk": "snelheid v", // velocity v
  "1mbijq7": "Veld omlaag, stroom uit (•) of in (×) het vlak", // Field down, current out of (•) or into (×) the page
  "1oepawt": "Spanning die de versterker moet leveren", // Voltage the amplifier must supply
  "1fuacnc": "Animatie van een bewegende spoel in een magneetspleet en het spanningsbudget", // Animation of a moving coil in a magnet gap and its voltage budget
  "1w5hz17": "De regelkring aan het werk: een stap, dan een duw", // The loop at work: a step, then a push
  "cthr29": "De geregelde massa volgt eerst een stap van het setpoint. Halverwege duwt een constante kracht ertegen, half zo groot als k<sub>p</sub> maal de stap. De tijd loopt het langzaamst vlak na elke gebeurtenis. De regelaarkracht (groen) groeit tot ze de duw (rood) in evenwicht houdt. Met de integrator keert de positie terug naar het setpoint; zonder blijft er een afwijking.", // The controlled mass first follows a step of the setpoint. Halfway, a constant force pushes
  "17tryq3": "setpoint", // setpoint
  "lhxgfy": "regelaarkracht", // controller force
  "11kui8t": "duw", // push
  "1wi0z3k": "Positie ÷ stapgrootte", // Position ÷ step size
  "umui5": "Animatie van de geregelde massa na een stap en een storingskracht", // Animation of the controlled mass after a step and a force disturbance
  "1ic6472": "t = # · positie # × de stap", // t = # · position # × the step
  "d45frw": "setpointstap", // reference step
  "16ck5ds": "storingskracht", // disturbance force
  "jk2u9i": "een constante kracht duwt de massa", // a constant force pushes the mass
  "1rxpn3n": "Schakelen in slow motion", // Switching in slow motion
  "trlxqp": "De schakelaars wisselen één keer per periode. Het deel van de tijd aan de hoge kant (de duty cycle) bepaalt de gemiddelde spanning, en die laat het filter door. De spoelstroom stijgt en daalt rond de laststroom: de rimpel is het grootst bij 50 % duty cycle en wordt kleiner naar de uitersten.", // The switches change over once per period. The share of time on the high side (the duty cyc
  "1rtoxrd": "last", // load
  "1045dxm": "Brugspanning en haar gemiddelde", // Bridge voltage and its average
  "f8iu40": "Rimpelstroom van de spoel (rond de laststroom)", // Inductor ripple current (around the load current)
  "to9k0h": "één schakelperiode per seconde", // one switching period per second
  "vh092s": "Animatie van de schakelende brug en de rimpelstroom", // Animation of the switching bridge and its ripple current
  "1y0sexl": "duty cycle # % · gemiddeld # · rimpel # p-p", // duty # % · average # · ripple # p-p
  "1lsdewt": "De steekproeven trekken", // Drawing the samples
  "1fzmimf": "Elke steekproef is één proces, getrokken binnen uw toleranties, met dezelfde regelaar. Links staat de gevoeligheid |S| en de fasemarge valt rechts in het histogram. Het deel dat aan de eisen voldoet, stabiliseert naarmate er meer steekproeven bijkomen: bij weinig steekproeven springt het nog.", // Each sample is one plant drawn within your tolerances, with the same controller. Its sensi
  "1nw4wl3": "Gevoeligheid |S| van de nieuwste steekproef", // Sensitivity |S| of the newest sample
  "1xy128a": "Fasemarge van de steekproeven tot nu toe", // Phase margin of the samples so far
  "1yyixmk": "voldoet aan de eisen", // meets the requirements
  "1owfnei": "faalt", // fails
  "16yl6iy": "Animatie van de Monte-Carlo-steekproeven die het histogram vullen", // Animation of the Monte Carlo samples filling the histogram
  "8vul6m": "# van # steekproeven · # % voldoet aan de eisen", // # of # samples · # % meet the requirements
  "1dv7jlx": "De beweging in slow motion", // The move in slow motion
  "ibc1k6": "De hele beweging plus de wachttijd speelt zich af in 8 seconden. De krachtpijl is m·a, de feedforwardkracht. Let erop dat ze oploopt in plaats van springt: de jerk (onderste rij) is de helling van de kracht, en die begrenzen houdt resonanties rustig.", // The whole move plus the dwell plays in 8 seconds. The force arrow is m·a, the feedforward 
  "aubhb4": "Jerkfase: de kracht loopt op", // Jerk phase: the force ramps up
  "rzb7xn": "Constante versnelling", // Constant acceleration
  "1drpe1h": "Jerkfase: de kracht loopt af", // Jerk phase: the force ramps down
  "faataw": "Constante snelheid", // Constant velocity
  "3m86pv": "Remmen: de kracht loopt op", // Braking: the force ramps up
  "1rsjrtc": "Constante vertraging", // Constant deceleration
  "1f3ndli": "Remmen: de kracht loopt af", // Braking: the force ramps down
  "1j4t37j": "Wachten: stilstand", // Dwell: standing still
  "3wop5y": "feedforwardkracht m·a", // feedforward force m·a
  "1t2py59": "Animatie van de slede die het setpoint volgt", // Animation of the carriage following the setpoint
  "rtmdff": "Eigenvormen en de antiresonantie", // Mode shapes and the anti-resonance
  "qtwc6p": "Kies \"m₁ aandrijven met een verlopende kracht\" om m₁ aan te drijven van onder de antiresonantie fₐ tot boven de interne eigenmode f₀. Bij fₐ zwaait m₂ tegen m₁ in, zodat haar veer de kracht opheft: m₁ (de gecoloceerde sensor) staat bijna stil. Bij f₀ bewegen beide massa's sterk, in tegengestelde richting.", // Pick “Push m₁ with a sweeping force” to drive m₁ from below the anti-resonance fₐ to above
  "1jvyfqp": "Mode 1 (star lichaam): de massa's bewegen samen", // Mode 1 (rigid body): the masses move together
  "43vdk6": "Mode 2: de massa's bewegen tegen elkaar in", // Mode 2: the masses move against each other
  "gtf0bm": "Animatie van twee massa's verbonden door een veer", // Animation of two masses joined by a spring
  "zpdech": "Mode #: # · mode #: # (vertraagd)", // Mode #: # · mode #: # (slowed down)
  "kt57u7": "m₁ aandrijven met een verlopende kracht", // Push m₁ with a sweeping force
  "ka8a35": "kracht gestreept", // force dashed
  "hnov3u": "Beweging ÷ beweging als star lichaam", // Motion ÷ rigid-body motion
  "18w33zg": "# · m₁ beweegt # × en m₂ # × de beweging als star lichaam", // # · m₁ moves # × and m₂ # × the rigid-body motion
  "nznspf": "Beweging bij de resonantie afgekapt: niet op schaal", // Motion clipped near the resonance: not to scale
  "lause8": "Mode 1: de massa's bewegen samen op de ophanging", // Mode 1: the masses move together on the suspension
  "ov9zbh": "instabiel", // unstable
  "1q0akij": "Het budget loopt vol", // The budget filling up
  "1qmf7bc": "Een cursor loopt van de laagste naar de hoogste frequentie en de variantie van elke bron stapelt zich erachter op. Breedbandige ruis groeit als een helling, een toon als een plotselinge stap. Aan de rechterrand is de stapel de totale σ², en de balken tonen het aandeel van elke bron.", // A cursor sweeps from the lowest to the highest frequency and the variance of each source p
  "bif0u4": "Cumulatieve variantie, gestapeld per bron", // Cumulative variance, stacked by source
  "zmy5xx": "Animatie van het cumulatieve vermogensspectrum dat zich opbouwt", // Animation of the cumulative power spectrum building up
  "fxt06u": "tot #: σ = #, # % van de totale variantie", // up to #: σ = #, # % of the total variance
  "p39o03": "De stapel tegen zijn last", // The stack against its load
  "76qb4p": "De spanning stijgt en daalt langzaam. Elke laag groeit met d₃₃·V, dus de stapel zou op zichzelf de gestreepte vrije slag halen. De lastveer duwt terug, en de stapel, zelf een veer, geeft mee: het werkpunt ligt waar de piëzolijn bij deze spanning de lastlijn snijdt. Hoe stijver de last, hoe meer slag verloren gaat.", // The voltage rises and falls slowly. Every layer grows by d₃₃·V, so the stack would reach t
  "1n6u6l5": "vrije slag", // free stroke
  "olv4yl": "slag vergroot getekend", // stroke drawn enlarged
  "1etf391": "slag", // stroke
  "1nayogb": "piëzo bij deze spanning", // piezo at this voltage
  "1by3j36": "lastveer", // load spring
  "156j0ll": "Animatie van een piëzostapel die tegen een lastveer duwt", // Animation of a piezo stack pushing against a load spring
  "mzdfa8": "V = # · slag # van # vrij · kracht op de last #", // V = # · stroke # of # free · force on the load #
  "1gsetj2": "Negatieve stijfheid: aantrekken en loslaten", // Negative stiffness: pull-in and release
  "4totj9": "Het anker hangt aan een veer, hier zo gekozen dat het aantrekt bij 1,5 × uw stroom, of lager als het ijzer eerst zou verzadigen. Als de stroom stijgt, sluit de spleet en groeit de magneetkracht sneller dan de veerkracht. Bij twee derde van de oorspronkelijke spleet snijden de krommen elkaar niet meer en klapt het anker op de aanslag. Het laat pas los als de stroom veel verder is gedaald: dezelfde negatieve stijfheid die een regelaar moet overwinnen.", // The armature hangs on a spring, chosen here so that it pulls in at 1.5 × your current, or 
  "agsipm": "Stabiel: de veer is stijver dan de magneettrek", // Stable: the spring is stiffer than the magnet pull
  "p8abw3": "Aangetrokken: de negatieve stijfheid van de magneet heeft gewonnen", // Pulled in: the negative stiffness of the magnet won
  "9rr7np": "Vastgehouden: de stroom moet ver onder de aantrekstroom zakken om los te laten", // Held closed: the current must drop far below the pull-in current to release
  "19gocz2": "anker", // armature
  "1mwm4oi": "spoel", // coil
  "khsgg8": "Kracht op het anker tegen de spleet", // Force on the armature vs gap
  "k039an": "spleet", // gap
  "1keyeat": "aanslag", // stop
  "13b9m06": "magneettrek", // magnet pull
  "rqalws": "veer", // spring
  "cbryuk": "Animatie van een anker dat door een elektromagneet tegen een veer in wordt aangetrokken", // Animation of an armature pulled in by an electromagnet against a spring
  "102ihxa": "I = # · spleet # · magneet #", // I = # · gap # · magnet #
  "m0c8tk": "Passieve demper of skyhook op dezelfde vloer", // Passive damper or skyhook on the same floor
  "1ny2gnl": "De vloer (onder) schudt beide machines met dezelfde frequentie, die langzaam oploopt. Bij de isolatorfrequentie f₀ zijn beide even gedempt. Daarboven duwt de passieve demper de vloerbeweging in het frame, terwijl de skyhookdemper aan de \"hemel\" vastzit en dat niet doet: zijn nuttige last wordt steeds stiller. Het kleine blok bovenop is de nuttige last op zijn interne eigenmode.", // The floor (bottom) shakes both machines at the same frequency, which sweeps slowly upwards
  "mpqu2z": "passieve demper", // passive damper
  "1n3ynxu": "skyhookdemper", // skyhook damper
  "1kxdy5y": "hemel", // sky
  "3e20a8": "Beweging nuttige last ÷ vloerbeweging", // Payload motion ÷ floor motion
  "1afqyji": "passief", // passive
  "1ggu93l": "skyhook", // skyhook
  "ms7zld": "Animatie van een passief gedempte en een skyhook-gedempte machine op dezelfde trillende vloer", // Animation of a passively damped and a skyhook-damped machine on the same vibrating floor
  "1uyd27": "# · nuttige last beweegt # × de vloer met een passieve demper, # × met skyhook", // # · payload moves # × the floor with a passive damper, # × with skyhook
  "8y8r6": "Thermische drift is traag: het meeste ervan ligt onder de laagste frequentie. Het type \"Trage drift\" haalt die uit de module Thermische drift of Warmte op een plaat en houdt alleen wat binnen één periode van de laagste frequentie verandert, de vuistregel van het boek voor de waarnemingstijd. Het gemiddelde in dat venster is een offset voor de kalibratie. Een lagere f₀ maakt het venster langer en laat meer drift toe; de schaalfactor rekent de drift om naar het punt van belang, bijvoorbeeld via een Abbe-arm.", // Thermal drift is slow: most of it lies below the lowest frequency. The "Slow drift" type t
  "e20r2g": "Trage drift (module Thermisch of Plaat)", // Slow drift (Thermal or Plate module)
  "lv75or": "schaal naar het punt van belang [×]", // scale to the point of interest [×]
  "16b8siv": "Thermische drift: warmtelast ingeschakeld", // Thermal drift: heat load switched on
  "yryigj": "Thermische drift: schommeling van de luchttemperatuur", // Thermal drift: air temperature swing
  "olh8fi": "Warmte op een plaat: bron ingeschakeld", // Heat on a plate: source switched on
  "lz85n8": "drift uit", // drift from
  "69f8qw": "Trage drift komt uit de modules <a href=\"#thermal\">Thermische drift</a> en <a href=\"#plate\">Warmte op een plaat</a>, met hun huidige invoer. Over een venster van één periode van de laagste frequentie (#) is het gemiddelde een offset die de kalibratie wegneemt; het budget houdt de variatie eromheen.", // Slow drift is taken from the <a href="#thermal">Thermal drift</a> and <a href="#plate">Hea
  "ybxg3c": "einddrift #, tijdconstante #; verandert # in het venster na inschakelen, σ = #", // final drift #, time constant #; changes by # in the window after switch-on, σ = #
  "13yd2xi": "amplitude #, periode #; verandert # in het venster, σ = #", // amplitude #, period #; changes by # in the window, σ = #
  "1y2q24o": "eis # · voldoet", // requirement # · meets
  "1oag5c4": "een filtersectie heeft na afronden een pool buiten de eenheidscirkel", // a filter section has a pole outside the unit circle after rounding
  "6j8qui": "Warmte van een tweede bron", // Heat of a second source
  "1ugrgm2": "0 = geen tweede bron", // 0 = no second source
  "7m3l7i": "Tweede bron en een gat", // Second source and a hole
  "1n7cnje": "Tweede bron x", // Second source x
  "1nhc98d": "Tweede bron y", // Second source y
  "92c7q3": "Grootte tweede bron (vierkant)", // Second source size (square)
  "1r7a84e": "Gatdiameter", // Hole diameter
  "1a1jn5y": "0 = geen gat; een gat is een geïsoleerde uitsparing, bijvoorbeeld voor kabels of een lens", // 0 = no hole; a hole is an insulated cut-out, for example for cables or a lens
  "17y0q2y": "Middelpunt gat x", // Hole centre x
  "1880brx": "Middelpunt gat y", // Hole centre y
  "1ll99po": "Twee bronnen en een kabelgat ertussen", // Two sources and a cable hole between them
  "1sp2l14": "Meerdere bronnen tellen gewoon op: de warmtevergelijking is lineair. Een tweede bron aan de andere kant van A–B kan de drift van de eerste zelfs deels opheffen, maar alleen in de stationaire toestand, omdat de twee niet even snel opwarmen.", // Several sources simply add up: the temperature equation is linear. A second source on the 
  "1tbjq7v": "Een gat is een geïsoleerde uitsparing. Tussen een bron en het frame blokkeert het de warmteweg, zodat de bron heter wordt; tussen de bron en de meetlijn schermt het de lijn af. Over het gat heen gebruikt de drift de temperatuur van de rand.", // A hole is an insulated cut-out. Placed between a source and the frame it blocks the heat p
  "1w1kdh1": "twee bronnen, in totaal #", // two sources, # in total
  "1865mxu": "Notchfrequentie (regelaar)", // Notch frequency (controller)
  "1iwcgac": "alleen als de notch aan staat in de PID-ontwerper: analoge onderdelen, of een notch die op een andere machine is afgesteld", // only when the notch is on in the PID designer: analog parts, or a notch tuned on another m
  "5sc4v9": "Digitale regelaar", // Digital controller
  "1wmqs60": "Zoals geëxporteerd door de PID-ontwerper", // As exported by the PID designer
  "v8f0cj": "Exact (drijvende komma)", // Exact (floating point)
  "5o7au5": "24-bit vaste komma", // 24-bit fixed point
  "1a3r0tg": "16-bit vaste komma", // 16-bit fixed point
  "1kr0v9s": "12-bit vaste komma", // 12-bit fixed point
  "1ecynm9": "Notch ± 5 % verstemd en 16-bit coëfficiënten", // Notch detuned ± 5 % and 16-bit coefficients
  "1nu554f": "Een notch werkt alleen zolang hij op de resonantie zit. Zijn eigen frequentie kan ook afwijken (analoge onderdelen, een notch die op een andere machine is afgesteld), en de toleranties van stijfheid en massa verschuiven de resonantie: samen bepalen ze hoe breed de notch moet zijn. Probeer de voorinstelling met de notch aan in de PID-ontwerper.", // A notch only works while it sits on the resonance. Its own frequency can be off as well (a
  "sydnzl": "Coëfficiënten in vaste komma verschuiven de polen en nulpunten van het digitale filter. De schade is het grootst voor polen dicht bij z = 1: een lage integrator- of notchfrequentie bij een hoge bemonsteringsfrequentie. De woordlengte geldt voor elke steekproef; de tabel toont hoeveel ze de regelaar bij de cross-over verschuift.", // Fixed-point coefficients move the poles and zeros of the digital filter. The damage is lar
  "y57s1s": "verandering bij f_c · hoogstens # dB bij #", // change at f_c · largest # dB at #
  "1ivsvfa": "Bron in het gat", // Source in the hole
  "1bxilul": "een bron ligt volledig in het gat en wordt weggelaten", // a source lies entirely inside the hole and is left out
  "1esoh6h": "Rondleiding volgen", // Take the tour
  "1rrxv6z": "<b>Nieuw hier?</b> Een rondleiding van een minuut laat zien waar alles staat.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "Nee, bedankt", // No thanks
  "1nccmit": "Rondleiding overslaan", // Skip the tour
  "1hzmxtu": "Terug", // Back
  "1padbm0": "Volgende", // Next
  "13cn9g1": "Klaar", // Done
  "134v75m": "Stap # van #", // Step # of #
  "168ocb5": "Kies een rekenmodule", // Pick a calculator
  "xb1tq": "Elk tabblad is een module, gebaseerd op een sectie van het boek. De overzichtspagina toont ze allemaal met een korte beschrijving. De rondleiding gaat verder in de module massa–veer–demper.", // Each tab is one module, built on a section of the book. The overview page lists them all w
  "1x5tdqd": "Invoer en voorinstellingen", // Inputs and presets
  "65ww37": "Wijzig elke waarde in het veld of met de schuifregelaar. Voorinstellingen laden uitgewerkte voorbeelden uit het boek. Uw invoer wordt in deze browser onthouden, ook na herladen.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Resultaten", // Results
  "x9hkye": "De belangrijkste resultaten worden bijgewerkt terwijl u typt. Een rode waarde schendt een eis of een ontwerpregel; de kleine tekst onder elke waarde zegt hoe die is bepaald.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "1cs0rdv": "Grafieken", // Plots
  "x1iw4z": "Beweeg over een grafiek of tik erop om waarden af te lezen. De knop in de hoek downloadt de getoonde gegevens als CSV.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animaties", // Animations
  "b1zmjl": "Veel modules tonen de fysica in beweging, berekend uit uw invoer. Afspelen, pauzeren, de tijdschuif slepen of de snelheid wijzigen. Ze lopen alleen zolang ze in beeld zijn.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Vergelijken, delen en afdrukken", // Compare, share and print
  "1lsenh5": "Bewaar een ontwerp als referentie om het naast uw wijzigingen te zien. Een gedeelde link bevat alle invoer van de module, en afdrukken geeft een net rapport met de invoer.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "De fysica erachter", // The physics behind it
  "4td0ca": "Onder de rekenmodule legt elke module zijn model, de vergelijkingen en de ontwerpregels van het boek uit, met de sectienummers om ze op te zoeken.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Taal, hulp en thema", // Language, help and theme
  "15gjhiy": "Wissel hier de taal of tussen licht en donker. Over geeft achtergrond en start deze rondleiding opnieuw. Het ontwerpbestand op de overzichtspagina bewaart alle modules tegelijk.", // Switch the language or between light and dark here. About has background and starts this t
  "620e9h": "Alle modules", // All modules
  "yxhccj": "In één zin", // In one sentence
  "pcl1hg": "Ga verder met", // Continue with
  "1yc7mn1": "Eerst voorspellen, dan controleren", // Predict, then check
  "1c7r8bb": "Probeer het", // Try it
  "ootbe7": "Opnieuw", // Again
  "1fydf1y": "Voorbeeldwaarden zijn geladen.", // Example values are loaded.
  "qb37dg": "Mijn invoer terugzetten", // Put my inputs back
  "18fqem7": "Deze houden", // Keep these
  "1e30p3g": "Uitgewerkt voorbeeld, stap # van #", // Worked example, step # of #
  "1bhqoze": "Volgende stap", // Next step
  "1bnyhn9": "Voorbeeld verlaten", // Leave the example
  "185ucaa": "Klaar", // Finish
  "10wpdt7": "Open het budget", // Open the budget
  "f5796e": "Wat de elektronica met een signaal doet", // What the electronics do to a signal
  "md6o01": "Ook een filter ver boven de kruisfrequentie vertraagt het signaal een beetje, en de regellus betaalt die vertraging met fasemarge. De tweede weergave vraagt een groot signaal aan de uitgang bij een stijgende frequentie. Boven de full-power-bandbreedte kan de uitgang niet meer volgen en wordt de sinus een driehoek.", // A filter far above the crossover still delays the signal a little, and the motion loop pays for that delay in phase margin. The second view asks the output for a large signal at a rising frequency. Above the full-power bandwidth the output can no longer follow and turns into a triangle.
  "nn2tpw": "Een sinusgolf en de vertraagde kopie na het filter en de versterker", // A sine wave and its delayed copy after the filter and the amplifier
  "1jgjtkn": "filter", // filter
  "1x7x75w": "versterker", // amplifier
  "1q69bas": "verloren fase", // lost phase
  "3g87pn": "f = # · de uitgang loopt #° achter, als een vertraging van #", // f = # · the output lags #°, like a delay of #
  "15dhk52": "Faseachterstand bij de kruisfrequentie van de lus", // Phase lag at the loop crossover
  "1y48d5r": "Slew rate: te snel, te groot", // Slew rate: too fast, too large
  "q0vufd": "Een sinusgolf die wordt begrensd door de slew rate van de versterker", // A sine wave that is limited by the slew rate of the amplifier
  "1ipt42h": "opamp", // op-amp
  "1lojuni": "gewenst", // wanted
  "15neddg": "bereikte amplitude", // amplitude reached
  "g62d3f": "f = # · full-power-bandbreedte #", // f = # · full-power bandwidth #
  "lla0dm": "Twee manieren om een nanometer te meten", // Two ways to measure a nanometre
  "qber5g": "Een geleiding die microradialen kantelt, beweegt alles wat niet op de as van de liniaal ligt, en de liniaal merkt er niets van. De tweede weergave laat zien hoe een interferometer licht en donker telt, en waarom de golflengte van het licht zijn liniaal is.", // A guide that tilts by microradians moves everything that is not on the scale axis, and the scale does not notice. The second view shows how an interferometer counts light and dark, and why its ruler is the wavelength of the light.
  "aax46x": "Een kantelende slede: het punt van interesse beweegt opzij terwijl de aflezing van de liniaal gelijk blijft", // A carriage that tilts: the point of interest moves sideways while the scale reading stays the same
  "ihkqe3": "fout in de aflezing", // scale reading error
  "1f31z23": "fout op het punt", // error at the point
  "53rwr0": "kanteling vergroot getekend", // tilt drawn enlarged
  "jn8v8o": "kanteling = # · fout = d · kanteling", // tilt = # · error = d · tilt
  "15q6lbf": "Abbe-fout: een kantelende geleiding", // Abbe error: a tilting guide
  "166gn9z": "Interferometer: franjes tellen", // Interferometer: counting fringes
  "7tyhyk": "Interferometer met een bewegende spiegel en het lichtsignaal op de detector", // Interferometer with a moving mirror and the light signal on the detector
  "17qyh70": "laser", // laser
  "197pp6g": "vaste spiegel", // fixed mirror
  "v9hffz": "detector", // detector
  "15wgh6q": "bewegende spiegel", // moving mirror
  "1w0xyyb": "licht op de detector", // light on the detector
  "1j790tk": "# franjes = #", // # fringes = #
  "5ncu40": "één franje = λ/k = # · één telling = #", // one fringe = λ/k = # · one count = #
  "1y0co2l": "Zie de staaf groeien", // Watch the bar grow
  "mibo9a": "Een warmtebron verwarmt eerst zijn eigen uiteinde. De warmte heeft tijd nodig om zich te verspreiden, dus de drift gaat nog lang door nadat het deel bij de bron al warm aanvoelt. In de tweede weergave schommelt de hele ruimte: een zware staaf volgt laat en minder sterk. Daarom beschermt thermische massa alleen tegen snelle veranderingen.", // A heat source warms its own end first. The heat needs time to spread, so the drift goes on long after the part near the source feels warm. In the second view the whole room swings: a heavy bar follows late and by less, and that is why thermal mass protects against fast changes only.
  "iw0fi2": "Een staaf die aan het rechteruiteinde wordt verwarmd en groeit", // A bar that is heated at its right end and grows
  "1dtiv82": "temperatuur langs de staaf", // temperature along the bar
  "9jpymr": "warmte", // heat
  "1jhinko": "uitzetting vergroot getekend", // expansion drawn enlarged
  "xr7z8z": "drift van het uiteinde", // drift of the end
  "1mpwxma": "# na het inschakelen", // # after switch-on
  "1pef40y": "# min na het inschakelen", // # min after switch-on
  "yiawbu": "# h na het inschakelen", // # h after switch-on
  "1hlb7ie": "Warmtebron ingeschakeld", // Heat source switched on
  "1immn0j": "Kamertemperatuur schommelt", // Room temperature swings
  "45b2nz": "Een staaf in een ruimte waarvan de temperatuur langzaam schommelt", // A bar in a room whose temperature swings slowly
  "fj9bp6": "ruimte", // room
  "wxttsq": "staaf", // bar
  "1g97xr0": "schommeling # min · de staaf volgt # min later met # % van de schommeling", // swing # min · the bar follows # min later with # % of the swing
  "14bkvli": "# d na het inschakelen", // # d after switch-on
  "16odeom": "Hoe massa's, veren en vloeren bewegen", // How masses, springs and floors move
  "yilmwx": "Hoe je de stage laat gaan waar jij wilt", // How to make the stage go where you want
  "8h08kh": "Actuatoren en elektronica", // Actuators and electronics
  "1yy2lem": "Wat duwt, en wat het aandrijft", // What pushes, and what drives it
  "q9csk9": "Meten en fouten", // Measurement and errors
  "1j6aexc": "Wat de laatste nanometers begrenst", // What limits the last nanometres
  "1qb5h8z": "Onder de resonantie houdt de veer de massa vast. Boven de resonantie doet alleen haar traagheid dat.", // Below resonance the spring holds the mass. Above resonance only its inertia does.
  "620iu3": "Je maakt de ophanging vier keer zo stijf. Hoeveel stijgt de eigenfrequentie?", // You make the support four times stiffer. How much does the natural frequency rise?
  "oc5kve": "Die verdubbelt alleen maar. De eigenfrequentie groeit met de wortel van k/m, dus elke factor twee kost een factor vier in stijfheid.", // It only doubles. The natural frequency grows with the square root of k/m, so every factor of two costs a factor of four in stiffness.
  "7p54cl": "Je voegt tien keer meer demping toe om de resonantie te kalmeren. Komt er nu minder van de vloertrilling van 50 Hz door?", // You add ten times more damping to calm the resonance. Does less of the 50 Hz floor vibration get through?
  "1a4l1un": "Nee, ongeveer drie keer meer. Boven de resonantie is de demper een tweede weg van de vloer naar de massa. Hij kalmeert de piek en bederft de isolatie.", // No, about three times more. Above resonance the damper is a second path from the floor to the mass. It calms the peak and spoils the isolation.
  "x8rc0i": "Een stage is nooit één starre massa. De eerste interne trilvorm bepaalt hoe snel de regeling mag zijn.", // A stage is never one rigid mass. The first internal mode sets how fast the control can be.
  "huaqvs": "Het totaal blijft 3 kg, maar je verdeelt het gelijk over de twee lichamen. Wat gebeurt er met de interne eigenfrequentie?", // The total stays 3 kg, but you split it equally over the two bodies. What happens to the internal mode?
  "7kh1z3": "Die daalt naar de laagste waarde voor deze verbinding. Een gelijke verdeling geeft de grootste gereduceerde massa. Een licht deel op een zwaar deel resoneert op een hogere frequentie.", // It drops to its lowest value for this link. An equal split gives the largest reduced mass. A light part on a heavy one resonates at a higher frequency.
  "1nq2zw9": "Je halveert de massa van het tweede lichaam. Hoeveel wint de veilige kruisfrequentie?", // You halve the mass of the second body. How much does the safe crossover gain?
  "3b3njm": "Ongeveer 30 %. De gereduceerde massa daalt van 0,67 naar 0,4 kg, en de frequentie volgt de wortel daarvan.", // About 30 %. The reduced mass falls from 0.67 to 0.4 kg, and the frequency follows its square root.
  "bqkkv5": "Een slappe ophanging isoleert goed. Demping moet werken tegen een rustige referentie, niet tegen de trillende vloer.", // A soft mount isolates well. Damping should act against a quiet reference, not against the shaking floor.
  "xwwjvo": "De ophanging gaat van 1 Hz naar 0,5 Hz. Hoeveel minder vloertrilling komt er bij 10 Hz door?", // The mounts go from 1 Hz to 0.5 Hz. How much less floor vibration comes through at 10 Hz?
  "1xgr5un": "Meer dan drie keer minder. De prijs is de doorzakking door het gewicht: vier keer meer, ongeveer een meter voor een gewone veer. Daarom zijn zulke slappe ophangingen luchtveren.", // More than three times less. The price is the sag under gravity: four times more, about a metre for a plain spring. That is why such soft mounts are air springs.
  "g6cte2": "Je vervangt de skyhook-demping door evenveel gewone demping naar de vloer. Wat gebeurt er bij 10 Hz?", // You replace the skyhook damping by the same amount of ordinary damping to the floor. What happens at 10 Hz?
  "1digtb5": "Er komt meer dan vijf keer zoveel trilling door. De resonantie is even kalm, maar de demper brengt nu vloerbeweging over op het frame.", // More than five times as much vibration comes through. The resonance is just as calm, but the damper now carries floor motion to the frame.
  "1a05o3o": "Een vloeiend setpoint exciteert minder. De feedforward doet het werk, en de feedback ruimt de rest op.", // A smooth setpoint excites less. Feedforward does the work, and feedback cleans up what is left.
  "b7vqs7": "Je staat twee keer de versnelling toe. Hoeveel korter wordt de beweging van 300 mm?", // You allow twice the acceleration. How much shorter does the 300 mm move get?
  "zynvqb": "Slechts ongeveer 2 %. Door de jerklimiet haalt de stage de nieuwe versnelling nooit, en de meeste tijd rijdt hij met constante snelheid.", // Only about 2 %. The jerk limit keeps the stage from ever reaching the new acceleration, and most of the time is spent at constant velocity.
  "n0ong6": "Je staat in plaats daarvan twee keer de snelheid toe. Wat doet dat met de motorwarmte?", // You allow twice the velocity instead. What does that do to the motor heat?
  "e44aqs": "De beweging duurt 100 ms korter, maar de motor maakt bijna drie keer zoveel warmte, omdat hij tijdens een veel groter deel van de cyclus versnelt.", // The move takes 100 ms less, but the motor gets almost three times as hot, because it accelerates for a much larger part of the cycle.
  "di6gmi": "Bandbreedte koop je met fase. Elke vertraging en elke resonantie neemt er iets van weg.", // Bandwidth is bought with phase. Every delay and every resonance takes some of it away.
  "125hu1z": "Er komt één milliseconde vertraging in de lus. Wat blijft er over van de fasemarge?", // One millisecond of delay enters the loop. What is left of the phase margin?
  "1adh6sn": "Slechts ongeveer 13°. Een vertraging kost 360° × kruisfrequentie × vertraging: hier 36° bij 100 Hz.", // Only about 13°. A delay costs 360° × crossover frequency × delay: here 36° at 100 Hz.
  "1ollpkv": "Je wilt twee keer de kruisfrequentie. Hoeveel meer versterking heeft de regelaar nodig?", // You want twice the crossover frequency. How much more gain does the controller need?
  "rp1vnx": "Vier keer meer. Boven zijn eigen resonantie is het systeem een zuivere massa, en de responsie van een massa daalt met het kwadraat van de frequentie.", // Four times more. Above its own resonance the plant is a pure mass, and the response of a mass falls with the square of the frequency.
  "waqdgc": "Een lus die op papier werkt, moet ook werken op de slechtste machine die je levert.", // A loop that works on paper must also work on the worst machine you ship.
  "my0805": "De bewegende massa kan ±40 % variëren, bijvoorbeeld met en zonder lading. Hoe ver spreidt de kruisfrequentie?", // The moving mass can vary by ±40 %, for example with and without a payload. How far does the crossover spread?
  "2qzu81": "Veel verder. Een lichtere stage heeft een hogere kruisfrequentie en een zwaardere een lagere. De regelaar moet dus over het hele bereik fasemarge houden.", // Much further. A lighter stage crosses over at a higher frequency and a heavier one lower, so the controller has to keep its phase margin over the whole range.
  "1vf8myd": "De vertraging varieert tot 200 µs in plaats van 10 µs. Wat gebeurt er met de slechtste fasemarges?", // The delay varies by up to 200 µs instead of 10 µs. What happens to the worst phase margins?
  "4dndn7": "Ze verliezen een paar graden. Jitter in de timing kost fase, net als een vaste vertraging.", // They lose a few degrees. Jitter in the timing costs phase, just like a fixed delay does.
  "19ew89s": "Kracht is evenredig met stroom, en warmte met het kwadraat van de stroom. De magneet en het kopervolume bepalen hoe goed de motor is.", // Force is proportional to current, and heat to current squared. The magnet and the copper volume decide how good the motor is.
  "w1cj3g": "Je vraagt twee keer zoveel kracht. Hoeveel meer warmte maakt de spoel?", // You ask for twice the force. How much more heat does the coil make?
  "1bgve7g": "Vier keer meer. Daarom zijn piekkrachten even geen probleem, en bepaalt de RMS-kracht over de cyclus de grootte van de motor.", // Four times more. That is why peak forces are fine for a moment, and the RMS force over the cycle sizes the motor.
  "5mejp8": "Dezelfde spoelruimte, maar twee keer zoveel windingen van dunnere draad (R en L vier keer hoger). Blijft de motor koeler?", // Same coil space, but twice the turns of thinner wire (R and L four times higher). Does the motor run cooler?
  "3gzi21": "Nee, de warmte is precies gelijk. Het aantal windingen ruilt alleen stroom tegen spanning. Koeler vraagt meer koper of een sterkere magneet.", // No, the heat is exactly the same. The number of turns only trades current against voltage. Cooler needs more copper or a stronger magnet.
  "1djajd6": "IJzer trekt hard over kleine luchtspleten, maar het trekt alleen, en harder naarmate het dichterbij komt.", // Iron pulls hard over small gaps, but only pulls, and it pulls harder the closer it gets.
  "w9iux5": "De luchtspleet verdubbelt van 0,5 naar 1 mm bij dezelfde stroom. Wat blijft er over van de kracht?", // The gap doubles from 0.5 to 1 mm at the same current. What is left of the force?
  "15za3rh": "Een kwart. De flux halveert, en de kracht volgt het kwadraat van de flux. Reluctantie-actuatoren horen bij kleine spleten.", // A quarter. The flux halves, and the force follows the square of the flux. Reluctance actuators belong at small gaps.
  "2hfa0p": "Je halveert de stroom. Een gewone magneet verliest driekwart van zijn kracht. En de hybride?", // You halve the current. A plain magnet loses three quarters of its force. And the hybrid one?
  "1wpt2qc": "Precies de helft. De voormagnetisatie met de permanente magneet maakt van de kwadratische wet een rechte lijn, en de regellus krijgt een constante versterking.", // Exactly half. The permanent-magnet bias turns the square law into a straight line, and the control loop gets a constant gain.
  "1ccb5az": "Een piëzo is een zeer stijve veer die je met spanning kunt uitrekken. De laststijfheid neemt een deel van de slag weg.", // A piezo is a very stiff spring that you can stretch with voltage. The load stiffness takes part of the stroke.
  "15rfpjq": "De last is even stijf als de stapel zelf (278 N/µm). Hoeveel slag blijft er over?", // The load is as stiff as the stack itself (278 N/µm). How much stroke is left?
  "1uipbke": "De helft van de vrije slag. De stapel rekt de lastveer uit en wordt zelf evenveel ingedrukt.", // Half of the free stroke. The stack stretches the load spring and compresses itself by the same amount.
  "lfvgsl": "Lagen van 50 µm in plaats van 100 µm, bij dezelfde spanning. De slag verdubbelt. Wat gebeurt er met de snelheid?", // Layers of 50 µm instead of 100 µm, at the same voltage. The stroke doubles. What happens to the speed?
  "1f3wupw": "Die daalt naar een kwart. Twee keer zoveel lagen, elk met twee keer de capaciteit, vragen vier keer de lading van dezelfde versterker.", // It falls to a quarter. Twice as many layers, each with twice the capacitance, need four times the charge from the same amplifier.
  "91ttn3": "Schakelen is efficiënt maar onrustig. Het uitgangsfilter verwijdert de rimpel en mag zelf niet opslingeren.", // Switching is efficient but noisy. The output filter removes the ripple and must not ring itself.
  "1wme1ng": "Je schakelt op 200 kHz in plaats van 100 kHz. Wat gebeurt er met de rimpelstroom?", // You switch at 200 kHz instead of 100 kHz. What happens to the ripple current?
  "1o1ett5": "Die halveert, omdat de spoel maar half zoveel tijd heeft om op te laden. De schakelverliezen verdubbelen wel: kijk naar de verliesverdeling.", // It halves, because the inductor has only half the time to charge. The switching losses double, though: look at the loss breakdown.
  "1ii0z6a": "Je laat het dempingsnetwerk weg om twee onderdelen te besparen. Wat doet het filter bij zijn hoekfrequentie?", // You leave out the damping network to save two parts. What does the filter do at its corner frequency?
  "1d3gcqu": "Het slingert op met een hoge piek. De versterker zou elk regelsignaal en elke ruis bij die frequentie sterk versterken.", // It rings with a tall peak. The amplifier would strongly amplify any control signal or noise near that frequency.
  "cjyo92": "Elk filter in het sensorpad kost fase bij de kruisfrequentie van de bewegingslus.", // Every filter in the sensor path costs phase at the crossover of the motion loop.
  "1lf20wq": "Je verschuift de afsnijfrequentie van het filter van 2 kHz naar 10 kHz. Hoeveel fase krijgt de lus terug?", // You move the filter cut-off from 2 kHz to 10 kHz. How much phase does the loop get back?
  "19sdi0h": "Meer dan 6°. Ver onder de afsnijfrequentie gedraagt een filter zich als een kleine vertraging, en die wordt omgekeerd evenredig met de afsnijfrequentie kleiner.", // More than 6°. Well below its cut-off a filter behaves like a small delay, and that delay shrinks in proportion to the cut-off frequency.
  "1di4u4u": "Je vraagt een versterking van 100 in plaats van 10 van dezelfde opamp. Wat gebeurt er met de bandbreedte?", // You ask for a gain of 100 instead of 10 from the same op-amp. What happens to the bandwidth?
  "1ikk7p3": "Die daalt naar een tiende. Versterking maal bandbreedte is een vast budget. Twee trappen van tien zijn veel sneller dan één trap van honderd.", // It falls to a tenth. Gain times bandwidth is a fixed budget. Two stages of ten are much faster than one stage of a hundred.
  "1dxkwc4": "Tel varianties op, geen fouten. De grootste bron beslist, dus begin daarmee.", // Add variances, not errors. The largest source decides, so work on that one first.
  "5entw": "Je telt de fout pas vanaf 10 Hz in plaats van vanaf 0,1 Hz. Wordt het totaal kleiner?", // You count the error only from 10 Hz instead of 0.1 Hz upwards. Does the total get smaller?
  "wk1oep": "Vergelijk de twee waarden. Als ze nauwelijks verschillen, zitten je fouten bij hoge frequenties en helpt vaak kalibreren niet. Als het totaal daalt, speelt langzame drift een rol en loont kalibreren.", // Compare the two values. If they hardly differ, your errors live at high frequencies and re-calibrating often will not help. If the total drops, slow drift matters and calibration pays off.
  "6hls8h": "Bij een lokale warmtebron telt goed warmte afvoeren even zwaar als een lage uitzetting.", // With a local heat source, conducting the heat away counts as much as low expansion.
  "tsfe7": "Aluminium zet twee keer zoveel uit als staal. Drift de verwarmde staaf in aluminium ook meer?", // Aluminium expands twice as much as steel. Does the heated bar also drift more in aluminium?
  "oatziv": "Nee, minder. Aluminium voert de warmte veel beter af, dus de staaf blijft koeler. Bij een warmtelast telt α/λ, en niet α alleen.", // No, less. Aluminium conducts the heat away much better, so the bar stays cooler. For a heat load α/λ counts, and α alone does not.
  "6gkp7": "De staaf wordt twee keer zo lang, met dezelfde warmte aan het uiteinde. Hoeveel meer drift hij?", // The bar gets twice as long, with the same heat at its end. How much more does it drift?
  "1bl4krr": "Vier keer meer: het uiteinde wordt twee keer zo warm, en er is twee keer zoveel materiaal om uit te zetten. Korte meetlussen winnen dubbel.", // Four times more: the end gets twice as warm, and there is twice as much material to expand. Short metrology loops win twice.
  "1m3bzgc": "Warmte maakt een lokale temperatuurbult. Houd de meetpunten ervan weg, of zet ze er in een gelijke positie bij.", // Heat makes a local bump of temperature. Keep the measuring points away from it, or on equal terms with it.
  "c146nm": "Je maakt de aluminium plaat twee keer zo dik. Wat gebeurt er met de drift tussen A en B?", // You make the aluminium plate twice as thick. What happens to the drift between A and B?
  "1uh2g7s": "Die halveert ongeveer. Dezelfde warmte verdeelt zich over twee keer de doorsnede, dus elk temperatuurverschil is half zo groot.", // It roughly halves. The same heat spreads through twice the cross-section, so every temperature difference is half as large.
  "1rdxqsc": "Je verplaatst de motor helemaal naar linksboven, weg van de lijn A–B. Is dat de moeite waard?", // You move the motor to the far upper left corner, away from the line A–B. Is that worth it?
  "vmkucb": "Ja. Dicht bij het koude frame verdwijnt de meeste warmte voordat ze de meetlijn bereikt. Een bron verplaatsen is vaak goedkoper dan koelen.", // Yes. Near the cold frame most of the heat leaves before it reaches the measuring line. Moving a source is often cheaper than cooling it.
  "utx4b7": "Een bemonsterde lus kijkt altijd naar het verleden. Bemonsteren en rekenen kosten fase.", // A sampled loop always looks at the past. Sampling and computing cost phase.
  "foyo61": "Een trilling van 9,9 kHz wordt bemonsterd met 10 kHz. Wat ziet de regelaar?", // A vibration at 9.9 kHz is sampled at 10 kHz. What does the controller see?
  "2514r5": "Een langzame beweging van 100 Hz, midden in de regelbandbreedte. Na het bemonsteren kan niemand haar van een echte onderscheiden, dus filter vóór de ADC.", // A slow motion at 100 Hz, right inside the control bandwidth. After sampling nobody can tell it from a real one, so filter before the ADC.
  "1k3cssr": "Je bemonstert twee keer zo snel. Hoeveel van de verloren fase komt terug?", // You sample twice as fast. How much of the lost phase comes back?
  "10hujx7": "Bijna de helft. De conversietijd van de ADC blijft gelijk, dus je krijgt niet alles terug.", // Almost half. The ADC conversion time stays the same, so you do not get all of it.
  "m4fxbp": "Micrometers drift zitten verstopt in kleine hoeken, millikelvins en lucht. Een snelle schatting laat zien wat je eerst moet aanpakken.", // Micrometres of drift hide in small angles, millikelvins and air. A quick estimate shows which one to attack.
  "1icjrij": "De luchtdruk verandert 100 Pa in plaats van 20 Pa, zoals op een winderige dag. Wat maakt de laserinterferometer daarvan?", // The air pressure changes by 100 Pa instead of 20 Pa, as on a windy day. What does the laser interferometer make of it?
  "1tbpxjf": "Meer dan 100 nm over een halve meter lucht. Een resolutie van 154 pm helpt niet als de golflengte zelf verandert.", // More than 100 nm over half a metre of air. A resolution of 154 pm does not help when the wavelength itself changes.
  "eloya7": "De ruimte wordt tien keer stabieler: 10 mK. Welke fout is nu de grootste?", // The room gets ten times more stable: 10 mK. Which error is now the largest?
  "1wtv14w": "De Abbe-fout van 100 nm. De uitzetting is nog maar 46 nm, dus de volgende stap is de offset van de liniaal en niet een nog betere ruimte.", // The Abbe error of 100 nm. Expansion is down to 46 nm, so the next step is the offset of the scale and not an even better room.
  "1e2fd5t": "Hoe hard moet de stage worden geduwd?", // How hard must the stage be pushed?
  "16ny5qb": "Een stage van 10 kg beweegt 300 mm. Het traject geeft de piekkracht en de RMS-kracht over de cyclus.", // A 10 kg stage moves 300 mm. The trajectory gives the peak force and the RMS force over the cycle.
  "fqhmu8": "Kan een motor dat leveren zonder te oververhitten?", // Can a motor deliver that without cooking?
  "1pwb419": "Dimensioneer een Lorentzmotor voor de RMS-kracht, en controleer de warmte en de spanning bij volle snelheid.", // Size a Lorentz motor for the RMS force, and check its heat and the voltage at full speed.
  "17w1ei": "Welke resonantie zit in de weg?", // Which resonance is in the way?
  "1ea5c4n": "De motor drijft 8 kg aan, en daarop staat een tafel van 2 kg. Hun verbinding bepaalt de eerste interne eigenfrequentie.", // The motor drives 8 kg, and a 2 kg table sits on top. Their connection sets the first internal mode.
  "c0r5h6": "Wat kost de computer?", // What does the computer cost?
  "1twyrjh": "De regelaar draait op 20 kHz. Bemonsteren en rekenen kosten al wat fase bij een kruisfrequentie van 150 Hz.", // The controller runs at 20 kHz. Sampling and computing already take some phase at a crossover of 150 Hz.
  "57ahmg": "Is de lus stabiel, met genoeg marge?", // Is the loop stable, with margin to spare?
  "1m4g6wb": "Stem de PID af op 150 Hz voor de stage van 10 kg met die vertraging.", // Tune the PID at 150 Hz for the 10 kg stage with that delay.
  "epp8m8": "Verstoort de vloer het?", // Does the floor disturb it?
  "1epq974": "De stage staat op een frame van 2500 kg met een slappe ophanging en skyhook-demping.", // The stage stands on a 2500 kg frame with soft mounts and skyhook damping.
  "1rjsrpi": "Is het nauwkeurig genoeg?", // Is it precise enough?
  "wogbg2": "Tel alle resterende fouten op in het dynamische foutenbudget, en zie welke je als volgende aanpakt.", // Add up all remaining errors in the dynamic error budget, and see which one to attack next.
  "1fno5na": "insteltijd", // settling time
  "19b05hi": "fasemarge", // phase margin
  "zfuth": "Te langzaam: de stage staat nog niet stil vóór de volgende stap.", // Too slow: the stage is not still before the next step.
  "jlgh8w": "Een stage op een geïsoleerde granieten tafel maakt een stap, en de grafiek eronder toont de positiefout", // A stage on an isolated granite table makes a step, and the plot below shows its position error
  "1l0r8yk": "granieten tafel op slappe ophanging", // granite table on soft mounts
  "v3mdt6": "meetkop", // measuring head
  "vgec4o": "Positiefout", // Position error
  "6qnlsk": "beweging", // move
  "1wl47hj": "staat nooit stil", // never still
  "dra7tz": "beweegt", // moving
  "i3w0pp": "komt tot rust", // settling
  "1amilw4": "Kalm maar langzaam: de machine wacht op de stage.", // Calm but slow: the machine waits for the stage.
  "13hjuzy": "# wachten, dan meten", // waiting #, then measure
  "9x5wdc": "stil genoeg om te meten", // still enough to measure
  "19cf6qk": "Een goed compromis: snel tot rust, met marge over.", // A good compromise: quick to settle, with margin to spare.
  "2ocwbd": "Snel op papier, maar nerveus: een iets zwaardere last of een langere vertraging maakt de lus instabiel.", // Quick on paper, but nervous: a slightly heavier load or a longer delay makes it unstable.
  "1uy8j89": "Instabiel: de vertraging eet alle fase op, en de stage schudt zichzelf kapot.", // Unstable: the delay eats all the phase, and the stage shakes itself apart.
  "nphrwh": "Verander een getal en zie hoe de machine reageert. Elke module zet een live rekenmodel naast de natuurkunde erachter, met animaties, kleine experimenten en de ontwerpregels.", // Change a number and watch the machine react. Each module puts a live calculator next to the physics it comes from, with animations, small experiments and the design rules.
  "hmx367": "Ontwerp een stage in 7 stappen", // Design a stage in 7 steps
  "lajncs": "Probeer het: hoe snel moet deze stage worden geregeld?", // Try it: how fast should this stage be controlled?
  "amolpn": "Regelbandbreedte", // Control bandwidth
  "2pb69u": "Een echte simulatie van de lus: PID-regeling, 0,2 ms vertraging en een feedforward die er 5 % naast zit. De groene band is de ±30 nm die de meting toestaat. <a href=\"#pid\">Stem je eigen lus af</a>", // A real loop simulation: PID control, 0.2 ms delay, and a feedforward that is 5 % off. The green band is the ±30 nm that the measurement allows. <a href="#pid">Tune your own loop</a>
  "1s6s7nv": "Uitgewerkt voorbeeld: ontwerp een stage in 7 stappen", // Worked example: design a stage in 7 steps
  "1kf7th6": "Eén stage van 10 kg, van de eerste beweging tot het foutenbudget. Elke stap opent een module met de voorbeeldwaarden, en je eigen invoer blijft bewaard.", // One 10 kg stage, from the first move to the error budget. Each step opens a module with the example values, and your own inputs are kept.
  "1nvvgy7": "Dit menu toont alle modules per onderwerp, en de tabbladen ernaast tonen de modules van het huidige onderwerp. De rondleiding gaat verder bij de module massa–veer–demper.", // This menu lists every module by topic, and the tabs next to it show the modules of the current topic. The tour continues on the mass–spring–damper module.
  "mp0vu5": "Kleine experimenten: raad eerst het antwoord en druk dan op de knop. De voorbeeldwaarden worden geladen, en je kunt je eigen invoer altijd terugzetten.", // Small experiments: guess the answer first, then press the button. The example values are loaded, and you can take your own inputs back at any time.
  "1vx0wyj": "Rond", // Round
  "6dmxwu": "Rechthoek", // Rectangle
  "15hlqfz": "breedte", // width
  "1nb00ua": "hoogte", // height
  "1g9t650": "Uitsparing verwijderen", // Remove cut-out
  "18pwwy4": "Gemeten spectrum", // Measured spectrum
  "x2w9eu": "Nog geen gegevens: er zijn minstens 2 regels met een frequentie en een waarde nodig.", // No data yet: at least 2 rows with a frequency and a value are needed.
  "1lnog7x": "Buiten de gemeten band telt deze bron als nul.", // Outside the measured band this source counts as zero.
  "eeb19h": "Een gemeten spectrum is beter dan een schatting. Vloertrillingen komen meestal als versnellingsspectrum: de tool deelt de PSD door (2πf)⁴ om de verplaatsing te krijgen, en de lus vormt die met |S|. Controleer of je analyser een ASD (per √Hz) of een PSD (per Hz) geeft, en of de waarden enkelzijdig zijn.", // A measured spectrum beats a guess. Floor vibration usually comes as an acceleration spectrum: the tool divides the PSD by (2πf)⁴ to get displacement, and the loop shapes it with |S|. Check whether your analyser gives an ASD (per √Hz) or a PSD (per Hz), and one-sided values.
  "3qnvnp": "Gemeten spectra", // Measured spectra
  "wmjbcz": "Plak twee kolommen, de frequentie in Hz en het spectrum, of open een tekstbestand. Kopregels worden overgeslagen. De gegevens blijven in deze browser. Een lange meting wordt teruggebracht tot 300 punten; elk punt houdt het gemiddelde vermogen van zijn band.", // Paste two columns, frequency in Hz and the spectrum, or open a text file. Header lines are skipped. The data stay in this browser. A long measurement is condensed to 300 points; each point keeps the average power of its band.
  "nnhuzi": "Meer uitsparingen", // More cut-outs
  "uzgkz7": "rond of rechthoekig, middelpunt x, y en afmetingen in mm", // round or rectangular, centre x, y and size in mm
  "13phf3x": "Aan-tijd van de bron", // On-time of the source
  "179iy7f": "100 % = altijd aan; de warmte hierboven geldt zolang de bron aan is", // 100 % = always on; the heat above is the heat while it is on
  "1q5j75f": "Bronnen die in- en uitschakelen", // Sources that switch on and off
  "1c1ms7v": "Periode van de bron", // Period of the source
  "1bjcjp5": "Aan-tijd van de tweede bron", // On-time of the second source
  "1y6vnor": "Periode van de tweede bron", // Period of the second source
  "1bnd4nt": "Frameplaat met vier uitsparingen", // Frame plate with four pockets
  "g1phls": "Verwarming met thermostaat: 10 W, de helft van de tijd, elke 2 minuten", // Heater with a thermostat: 10 W, half of the time, every 2 minutes
  "16kamyu": "Een thermostaat, een motor die één keer per cyclus beweegt of een knipperende lamp verwarmt de plaat in pulsen. De gemiddelde drift volgt de gemiddelde warmte. Daarbovenop rimpelt de drift mee met het schakelen. De plaat is een laagdoorlaatfilter: een schakelperiode die veel korter is dan de tijdconstante is nauwelijks te zien, en een punt ver van de bron voelt de rimpel zwakker en later dan een punt dichtbij.", // A thermostat, a motor that moves once per cycle or a lamp that blinks heats the plate in pulses. The mean drift follows the average heat. On top of it the drift ripples with the switching. The plate is a low-pass filter: a switching period much shorter than the time constant hardly shows, and a point far from the source sees less ripple, and later, than a point close to it.
  "yvdsyp": "Hier is s(t) de drift nadat de bron één keer is ingeschakeld, T de periode en D het deel van de tijd dat de bron aan is.", // Here s(t) is the drift after switching the source on once, T the period and D the share of the time it is on.
  "h43jf2": "Uitsparingen en sleuven laten smalle ribben over, en de warmte moet zich daar doorheen wringen. Een sleuf tussen de bron en de meetlijn werkt als thermische barrière, maar maakt de plaat ook minder stijf.", // Pockets and slots leave narrow ribs, and the heat has to squeeze through them. A slot between the source and the measurement line works as a thermal barrier, but it also makes the plate less stiff.
  "nwd9cj": "Kalibratie verwijdert de gemiddelde drift, niet de rimpel. Verkort de schakelperiode, of houd de warmte constant met een dummybelasting die aan is als de bron uit is.", // Calibration removes the mean drift, not the ripple. Shorten the switching period, or keep the heat constant with a dummy load that is on when the source is off.
  "1ery5jj": "De kleuren gebruiken de schaal van de stationaire kaart hierboven. De balk toont de drift tussen A en B als deel van de eindwaarde: na één tijdconstante τ is ongeveer twee derde bereikt. Bij een schakelende bron gebruikt deze weergave de gemiddelde warmte; kies \"Eén cyclus, opgewarmd\" om het schakelen te zien.", // The colours use the scale of the steady-state map above. The bar shows the drift between A and B as a share of its final value: after one time constant τ it has reached about two thirds. With a source that switches, this view uses its average heat; choose “One cycle, warmed up” to see the switching.
  "ckmop4": "gemiddelde over de cycli · # uit elkaar · gemiddelde stijging #", // average over the cycles · # apart · mean rise #
  "1s821mp": "Driftrimpel, piek-piek", // Drift ripple, peak to peak
  "1lb1a9h": "in elke cyclus van #", // in every cycle of #
  "12k9qj3": "Heetste moment bij een bron", // Hottest moment at a source
  "207t2f": "aan het eind van een aan-periode", // at the end of an on-time
  "1qhduuj": "bij de bron, gemiddelde over de cycli", // at the source, average over the cycles
  "1xhcpo4": "Drift A–B nadat het schakelen begint", // Drift A–B after the switching starts
  "6hfodk": "gemiddelde", // average
  "1t7qset": "Drift A–B als de plaat is opgewarmd", // Drift A–B once the plate has warmed up
  "16k4brb": "drift met het schakelen", // drift with the switching
  "1bicsne": "uit", // off
  "1d4yy65": "Opwarmen", // Warming up
  "1fcg5ie": "Eén cyclus, opgewarmd", // One cycle, warmed up
  "ky5fjg": "Drift tussen A en B over één cyclus", // Drift between A and B over one cycle
  "1psbqza": "piek-piek", // peak to peak
  "1x06rqo": "# in de cyclus · drift A–B #", // # into the cycle · drift A–B #
  "poptfu": "Lading, gekoppeld aan de modes", // Payload, linked to the modes
  "1ro1lcs": "deel van de bewegende massa; één lading verandert de massa en de modefrequenties samen", // share of the moving mass; one payload changes the mass and the mode frequencies together
  "ejluoy": "Deel van de lading dat de modes voelen", // Share of the payload that the modes feel
  "fkewkp": "0 = de lading zit in een knoop, 100 = ze beweegt volledig mee met de mode", // 0 = it sits at a node, 100 = it moves fully with the mode
  "1dz7rok": "Wisselende lading ± 40 %, massa en modes gekoppeld", // Changing payload ± 40 %, mass and modes linked
  "1aaq8zb": "Toleranties zijn niet altijd onafhankelijk. Een zwaardere lading verlaagt de kruisfrequentie <em>en</em> de modefrequenties, een lichtere verhoogt beide. Los van elkaar getrokken kunnen ze combinaties geven die geen echte machine heeft, of de echte combinaties missen. Gebruik de gekoppelde lading voor de last en houd de massatolerantie voor de onderdelen zelf.", // Tolerances are not always independent. A heavier payload lowers the crossover <em>and</em> the mode frequencies, a lighter one raises both. Drawn separately, the two can meet in combinations that no real machine has, or miss the ones it does have. Use the linked payload for the load, and keep the mass tolerance for the parts themselves.
  "5x14ie": "De regelaar is die uit de PID-ontwerper, geschaald op zijn nominale kruisfrequentie. Elke parameter varieert onafhankelijk, behalve de gekoppelde lading, die de massa's en de modefrequenties samen verschuift: f ∝ 1/√(1 + deel × lading). Stabiliteit volgt voor modelprocessen uit de polen van de gesloten lus (vertraging als Padé van de 2e orde) en voor een gemeten FRF uit de marges. De effectschattingen zijn lineair en negeren interacties.", // The controller is the one from the PID designer, scaled to its nominal crossover. Each parameter varies independently, except the linked payload, which moves the masses and the mode frequencies together: f ∝ 1/√(1 + share × payload). Stability comes from the closed-loop poles (delay as a 2nd-order Padé) for model plants, and from the margins for a measured FRF. The effect estimates are linear and ignore interactions.
  "12r3yl7": "Lading (gekoppeld)", // Payload (linked)
  "1if5zjd": "Fasemarge over de lading, al het andere nominaal", // Phase margin over the payload, everything else nominal
  "1yjlxi6": "Verandering van de lading [% van de bewegende massa]", // Change of the payload [% of the moving mass]
  "104lmwn": "De bron geeft twee keer zoveel warmte, maar slechts de helft van de tijd, in cycli van 2 minuten. Wat gebeurt er met de gemiddelde drift?", // The source gives twice the heat, but only half of the time, in cycles of 2 minutes. What happens to the average drift?
  "1kgy89q": "Niets: de gemiddelde warmte is gelijk. Maar de drift schommelt nu in elke cyclus rond dat gemiddelde, met ongeveer een vijfde ervan. Die rimpel kan kalibratie niet verwijderen.", // Nothing: the average heat is the same. But the drift now swings around that average in every cycle, by about a fifth of it. Calibration cannot remove that ripple.
  "xjpk98": "verschillende perioden: beide rimpels opgeteld, het ongunstigste geval", // different periods: both ripples added, the worst case
  "xxsis": "Weggelaten uitsparingen", // Cut-outs left out
  "1xrjtev": "kleiner dan een roostercel van #", // smaller than a grid cell of #
  "1cif7c0": "Verplaatsings-ASD [m/√Hz]", // Displacement ASD [m/√Hz]
  "joznq1": "Verplaatsings-PSD [m²/Hz]", // Displacement PSD [m²/Hz]
  "1vwk0yy": "Versnellings-ASD [(m/s²)/√Hz]", // Acceleration ASD [(m/s²)/√Hz]
  "1pewy79": "Versnellings-PSD [(m/s²)²/Hz]", // Acceleration PSD [(m/s²)²/Hz]
  "v53y7": "waarden in de gegevens", // values in the data
  "ppls6q": "ongewijzigd", // as it is
  "qz792p": "× |S| (PID): vloer- of referentieverstoring", // × |S| (PID): floor or reference disturbance
  "1lws3dk": "× |T| (PID): sensorruis", // × |T| (PID): sensor noise
  "17npdtr": "× |G·S| (PID): kracht, gegevens in N in plaats van m", // × |G·S| (PID): force, data in N instead of m
  "1ntdzra": "# punten, # tot #", // # points, # to #
  "1gyj6we": "teruggebracht vanuit # punten", // condensed from # points
  "pw8zzo": "Versie 1.10 · door E. Tozlu", // Version 1.10 · by E. Tozlu
  "8ppsg9": "Bron toevoegen", // Add source
  "79btcf": "Gemeten spectrum toevoegen", // Add measured spectrum
  "yhrqyc": "Voorbeeldbudget herstellen", // Restore example budget
  "rue11": "Door de lus", // Through the loop
  "n8kdq4": "Bestand openen", // Open a file
  "11v3eu9": "Voorbeeldgegevens laden", // Load example data
};
