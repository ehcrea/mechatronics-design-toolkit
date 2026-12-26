/* Deutsch interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js de */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.de = {
  "1jsxhz2": "Vorgabe", // Preset
  "ndei90": "Vorgabe wählen…", // Choose a preset…
  "kqoxa5": "Auf Standardwerte zurücksetzen", // Reset to defaults
  "51i0on": "Die Eingaben aller Module als eine JSON-Datei herunterladen", // Download the inputs of every module as one JSON file
  "1k42zny": "Entwurf speichern", // Save design
  "101b115": "Eine früher gespeicherte Entwurfsdatei laden", // Load a design file saved earlier
  "2xofo9": "Entwurf öffnen", // Open design
  "thnxru": "Übersicht", // Overview
  "cms19o": "Abschnitt", // Section
  "9zccf0": "Link kopieren", // Copy link
  "uwo24i": "Bericht drucken", // Print report
  "p4774m": "Diesen Link kopieren:", // Copy this link:
  "foo2qb": "Link kopiert", // Link copied
  "jka5fv": "Bericht", // Report
  "17s6ks8": "Eingaben", // Inputs
  "1s3nrrb": "Diese Eingaben erneut öffnen:", // Open these inputs again:
  "1l0xxoj": "Schließen", // Close
  "16us7mj": "Sprache", // Language
  "tarftp": "Dynamisches Fehlerbudget", // Dynamic error budget
  "1w5kaxa": "Fehlerbudget", // Error budget
  "15le1fq": "Rausch- und Störspektren zu einem kumulativen Leistungsspektrum und dem gesamten RMS-Fehler kombinieren.", // Combine noise and disturbance spectra into a cumulative power spectrum and total RMS error
  "oma5x5": "Unkorrelierte Fehlerquellen addieren sich in der Leistung, nicht in der Amplitude. Beschreiben Sie jede Quelle durch ihr Spektrum. Das kumulative Leistungsspektrum zeigt dann, welche Quelle dominiert und in welchem Frequenzband man sie angehen sollte.", // Uncorrelated error sources add in power, not in amplitude. Describe each source by its spe
  "12vj743": "Messung", // Measurement
  "342vz9": "Anforderung (3σ)", // Requirement (3σ)
  "auevmw": "Budget", // Budget
  "17vyfhp": "Niedrigste Frequenz", // Lowest frequency
  "jgtoo9": "Höchste Frequenz", // Highest frequency
  "5w7cvt": "Gesamt-σ (RMS)", // Total σ (RMS)
  "1ilrmvv": "Reserve", // Margin
  "17g8bhy": "Größter Beitrag", // Largest contributor
  "1wfrwgq": "Abtastung, Verzögerung und ADC-Auflösung", // Sampling, delay and ADC resolution
  "1r1ofyo": "Abtastung & ADC", // Sampling & ADC
  "uhf113": "Phasenverlust durch Abtastung und Latenz, maximale Bandbreite, Quantisierungsrauschen und Aliasing.", // Phase lost to sampling and latency, maximum bandwidth, quantisation noise and aliasing.
  "18dtu9a": "Jeder digitale Regelkreis bezahlt seine Abtastung mit Zeitverzögerung, und Verzögerung kostet Phase proportional zur Frequenz. Prüfen Sie, wie viel Phasenreserve der Rechner verbraucht, ob der ADC Ihre Position auflöst und wohin Signale außerhalb des Bandes gefaltet werden.", // Every digital loop pays for its sampling with time delay, and delay costs phase in proport
  "bfq956": "Digitale Regelung", // Digital control
  "1sb97ix": "Abtastfrequenz f_s", // Sample frequency f_s
  "3xwjfb": "Timing", // Timing
  "cinzxx": "Durchtrittsfrequenz f_c", // Loop crossover f_c
  "1hxc1dr": "Rechenverzögerung", // Computation delay
  "e04u95": "Ausgabe 1 Takt später", // output 1 sample later
  "1mwvaz2": "ADC-/Sensorlatenz", // ADC/sensor latency
  "hiksel": "Phasenbudget für Verzögerung", // Phase budget for delay
  "btrqux": "ADC-Auflösung", // ADC resolution
  "1oeppf3": "Wandler", // Converter
  "15zxvia": "ADC-Eingangsbereich (Vollausschlag)", // ADC input range (full scale)
  "1ox4vuw": "Sensorempfindlichkeit", // Sensor sensitivity
  "sv2kxl": "z. B. 10 V/mm", // e.g. 10 V/mm
  "10wihyp": "Frequenz des Testsignals", // Test signal frequency
  "uj71dt": "Aliasing", // Aliasing
  "wzkq3i": "Industrieservo, 4 kHz", // Industrial servo, 4 kHz
  "1x3f1j6": "High-End-Tisch, 20 kHz", // High-end stage, 20 kHz
  "qygugk": "Kapazitiver Sensor 10 V / 100 µm, 18 Bit", // Capacitive sensor 10 V / 100 µm, 18-bit
  "1hmqfa3": "Phasenverlust bei f_c", // Phase lost at f_c
  "a6gevn": "Max. f_c für das Budget", // Max f_c for budget
  "gxpjho": "Nyquist-Frequenz", // Nyquist frequency
  "cllq8o": "LSB (Position)", // LSB (position)
  "nangqy": "Quantisierungsrauschen σ", // Quantisation noise σ
  "1dk5lrn": "Ideales SNR", // Ideal SNR
  "29i1ba": "Messbereich", // Measurement range
  "11ebcjg": "Auslegung von Lorentz-Aktoren", // Lorentz actuator sizing
  "17lswdz": "Lorentz", // Lorentz
  "1f3r0ov": "Kraftkonstante Bℓ, Steilheit F²/P, Wärme, elektrische Zeitkonstante, Bewegungsdämpfung und Ruckgrenze.", // Force constant Bℓ, steepness F²/P, heat, electrical time constant, motion damping and jerk
  "1hv1pbx": "Ein Lorentz-Aktor (Tauchspule) liefert eine stromproportionale Kraft und fast keine Steifigkeit. Damit ist er die Standardwahl für Präzisionstische. Legen Sie ihn nach seiner Steilheit aus: wie viel Kraft man pro Watt Wärme erhält.", // A Lorentz (voice-coil) actuator gives a force proportional to current and almost no stiffn
  "152av8f": "Aktoren", // Actuators
  "1chivwn": "Flussdichte im Luftspalt B", // Air-gap flux density B
  "13pk6tl": "Magnet und Spule", // Magnet and coil
  "1kfmpns": "Windungen im Feld N", // Turns in field N
  "1ig8ni9": "Aktive Länge pro Windung", // Active length per turn
  "jn6s5": "Spulenwiderstand R", // Coil resistance R
  "18s3km": "Spuleninduktivität L", // Coil inductance L
  "swbta5": "Benötigte Kraft F", // Required force F
  "1b4reem": "Arbeitspunkt", // Operating point
  "1g406qb": "Geschwindigkeit bei dieser Kraft", // Velocity at that force
  "161wnqp": "Bewegte Masse", // Moving mass
  "j5v6wd": "Versorgungsspannung des Verstärkers", // Amplifier supply voltage
  "8bx1yc": "Verstärker", // Amplifier
  "z1bjkt": "Ausgangsimpedanz des Verstärkers", // Amplifier output impedance
  "18nawqh": "niedrig = Spannungsquelle", // low = voltage source
  "1hzcrha": "Zulässige Wärme P_max", // Allowed heat P_max
  "1nq8ug4": "Kleine Tauchspule (10-N-Klasse)", // Small voice-coil (10 N class)
  "177ats4": "Linearmotorspule (500-N-Klasse)", // Linear motor coil (500 N class)
  "fkr9xi": "Stromquellenansteuerung (hohes Rs)", // Current-source drive (high Rs)
  "rwq560": "Steilheit S = (Bℓ)²/R", // Steepness S = (Bℓ)²/R
  "1gsrs9n": "Strom für F", // Current for F
  "1awxyou": "Wärme bei F", // Heat at F
  "1oy0edr": "Dauerkraft bei P_max", // Continuous force at P_max
  "1pic7z6": "Benötigte Spannung", // Voltage needed
  "crujdt": "Elektrische τ_e = L/R", // Electrical τ_e = L/R
  "txyjis": "EM-Dämpfung c", // EM damping c
  "1d8625b": "Max. dF/dt (Ruck)", // Max dF/dt (jerk)
  "1r8bsal": "Statische Kraft bei V_s", // Static force at V_s
  "1c6bwy5": "Masse–Feder–Dämpfer", // Mass–spring–damper
  "1oz7183": "Masse–Feder", // Mass–spring
  "xf9qix": "Eigenfrequenz, Dämpfung, Q, Nachgiebigkeit, Transmissibilität und Sprungantwort eines Einmassenschwingers.", // Natural frequency, damping, Q, compliance, transmissibility and step response of a single 
  "1qslmzu": "Der Grundbaustein jedes Bewegungssystems. Stellen Sie Masse, Steifigkeit und Dämpfung ein und sehen Sie die Nachgiebigkeit, die Übertragung von Bodenschwingungen, die Pollagen und die Zeitantwort.", // The building block of every motion system. Set mass, stiffness and damping to see the comp
  "16i0wlj": "Dynamik", // Dynamics
  "db96wa": "Masse m", // Mass m
  "195l95g": "Mechanik", // Mechanics
  "1qlyfkj": "Steifigkeit k", // Stiffness k
  "16kqnaw": "Dämpfungsgrad ζ", // Damping ratio ζ
  "hq78ci": "Kraftsprung F₀", // Step force F₀
  "1smgd4x": "Anregung", // Excitation
  "231ci5": "Störfrequenz", // Disturbance frequency
  "qpl8uv": "Schwach gedämpfter Festkörpergelenk-Tisch (ζ = 0,01)", // Lightly damped flexure stage (ζ = 0.01)
  "585wej": "Kritisch gedämpft (ζ = 1)", // Critically damped (ζ = 1)
  "1cjz6zz": "Schwingungsisolator, 1 Hz bei 500 kg", // Vibration isolator, 1 Hz on 500 kg
  "de143m": "Buch 4.4.2 federgelagerte Masse, f₀ ≈ 3,3 Hz", // Book 4.4.2 spring-supported mass, f₀ ≈ 3.3 Hz
  "1s6kuzu": "Eigenfrequenz f₀", // Natural frequency f₀
  "18n8cvu": "Gütefaktor Q", // Quality factor Q
  "74rwam": "Statische Nachgiebigkeit", // Static compliance
  "1p2wg7d": "Spitzen-Nachgiebigkeit", // Peak compliance
  "1vpzwh4": "Gedämpfte Frequenz", // Damped frequency
  "102gxd6": "Operationsverstärkerstufen und aktive Filter", // Op-amp stages and active filters
  "ash7cn": "OPVs & Filter", // Op-amps & filters
  "1vmqyio": "Verstärkungs-Bandbreite-Produkt, Anstiegsrate und Rauschen einer Verstärkerstufe; Sallen-Key-Filterentwurf und seine Phasenkosten; Transimpedanzverstärker für Fotodioden.", // Gain–bandwidth, slew rate, noise of an amplifier stage; Sallen-Key filter design and its p
  "nfdrsq": "Die Sensorelektronik liegt innerhalb des Regelkreises. Jede Stufe fügt Rauschen hinzu, und jedes Filter fügt Phasennacheilung bei der Durchtrittsfrequenz hinzu. Legen Sie Verstärker, Anti-Aliasing-Filter und Fotodioden-Eingangsstufe aus und sehen Sie, was sie den Regelkreis kosten.", // Sensor electronics sit inside the control loop. Every stage adds noise, and every filter a
  "82whm4": "Elektronik", // Electronics
  "1qhh3sj": "Verstärkungs-Bandbreite-Produkt", // Gain–bandwidth product
  "9yehkp": "OPV", // Op-amp
  "17effhk": "Anstiegsrate", // Slew rate
  "1l95iid": "Spannungsrauschen e_n", // Voltage noise e_n
  "glu81a": "Stromrauschen i_n", // Current noise i_n
  "1tc03pk": "Nichtinvertierende Verstärkung", // Non-inverting gain
  "gf1qi2": "Verstärkerstufe", // Amplifier stage
  "1k0fxg6": "Rückkopplungswiderstand R_f", // Feedback resistor R_f
  "zycqa5": "Quellwiderstand", // Source resistance
  "1n48cjx": "Ausgangsamplitude (Spitze)", // Output amplitude (peak)
  "1kfkcuv": "Filtergrenzfrequenz", // Filter cut-off
  "15bh1mm": "Tiefpass 2. Ordnung (Sallen-Key, Verstärkung 1)", // 2nd-order low-pass (Sallen-Key, unity gain)
  "nrnldq": "Verhalten", // Response
  "rglgq8": "Butterworth (Q = 0,707)", // Butterworth (Q = 0.707)
  "196esfh": "Bessel (Q = 0,577)", // Bessel (Q = 0.577)
  "1x20qfn": "Tschebyscheff 1 dB (Q = 0,957)", // Chebyshev 1 dB (Q = 0.957)
  "3qdwrf": "Gewählter C₂ (gegen Masse)", // Chosen C₂ (to ground)
  "fbbkwd": "Durchtrittsfrequenz des Bewegungsregelkreises", // Motion loop crossover
  "1msg4i8": "Transimpedanz R_f", // Transimpedance R_f
  "2i1iwz": "Transimpedanzverstärker für Fotodioden", // Photodiode transimpedance amplifier
  "103y9f9": "Fotodiode + Eingangskapazität", // Photodiode + input capacitance
  "1k7ldp4": "Präzision, rauscharm (OPA-Klasse 1,1 nV)", // Precision low-noise (OPA-class 1.1 nV)
  "1rhmsgq": "Schnelle Stufe, Anti-Aliasing für 10 kHz Abtastung", // Fast stage for 10 kHz sampling anti-alias
  "1u75xed": "PSD- / Quadrantenfotodioden-Eingangsstufe", // PSD / quadrant photodiode front-end
  "ma4oig": "Phasenkosten bei f_c des Regelkreises", // Phase cost at loop f_c
  "ho7ggk": "Bandbreite der Stufe", // Stage bandwidth
  "eaw9a5": "Volllast-Bandbreite", // Full-power bandwidth
  "12ujlhl": "Eingangsbezogenes Rauschen", // Input-referred noise
  "5ltq17": "Ausgangsrauschen (RMS)", // Output noise (RMS)
  "1yc56r": "Gruppenlaufzeit des Filters", // Filter group delay
  "p2nmd4": "TIA-Rückkopplungs-C_f", // TIA feedback C_f
  "vzplpo": "PID-Entwurf durch Loop-Shaping", // PID loop-shaping designer
  "iyjhj3": "PID-Designer", // PID designer
  "w35n8g": "Einen gezähmten PID mit der α-Regel an einem Modell oder einem gemessenen Frequenzgang einstellen. Reserven, S, T, Nyquist, Sprungantwort und digitalen C-Code ansehen.", // Tune a tamed PID with the α-rule on a model or a measured FRF. See margins, S, T, Nyquist,
  "q3mc0m": "Wählen Sie die gewünschte Durchtrittsfrequenz. Das Werkzeug platziert D-Anteil, Zähmung und Integrator mit der α-Regel des Buches und skaliert die Verstärkung auf eins bei der Durchtrittsfrequenz. Dann zeigt es, was der Regelkreis tatsächlich erreicht, einschließlich Verzögerung und Resonanzen, und macht daraus ein digitales Filter.", // Pick the crossover frequency you want. The tool places the D-action, taming and integrator
  "s6awzi": "Bewegungsregelung", // Motion control
  "5sldpf": "Streckenmodell", // Plant model
  "13c41f6": "Strecke", // Plant
  "em73v2": "Masse (+ optionale Feder)", // Mass (+ optional spring)
  "1hzrlhm": "Zweikörper, kollokierter Sensor", // Two-body, collocated sensor
  "7826ks": "Zweikörper, nicht kollokierter Sensor", // Two-body, non-collocated sensor
  "1trbp3g": "Starrkörper + Moden (Modalsumme)", // Rigid body + modes (modal sum)
  "tcp54p": "Gemessener Frequenzgang (Daten einfügen)", // Measured FRF (paste data)
  "1dn990q": "Bewegte Masse m", // Moving mass m
  "mhidx4": "Aufhängungssteifigkeit k", // Suspension stiffness k
  "1nlr7ds": "Aufhängungsdämpfung ζ", // Suspension damping ζ
  "150ortu": "Zweite Masse m₂", // Second mass m₂
  "1eiwdrx": "Koppelsteifigkeit k₁₂", // Coupling stiffness k₁₂
  "14vobct": "Koppeldämpfung ζ₁₂", // Coupling damping ζ₁₂
  "depfs4": "Verzögerung im Regelkreis", // Loop delay
  "1h631xf": "Abtastung + Rechnen + ADC", // sampling + compute + ADC
  "18gwsn6": "Ziel-Durchtrittsfrequenz f_c", // Target crossover f_c
  "18rvg69": "Regler", // Controller
  "dmo2rt": "Frequenzverhältnis α", // Frequency ratio α
  "go9nph": "Zähmungs-Tiefpass", // Taming low-pass
  "9h0s7p": "1. Ordnung bei f_t", // 1st order at f_t
  "1w3vsl0": "2. Ordnung bei f_t (ζ = 0,7)", // 2nd order at f_t (ζ = 0.7)
  "8wo6uc": "Integrator", // Integrator
  "1t8rbfw": "Ein, f_i = f_d/α", // On, f_i = f_d/α
  "3vkx59": "Aus (PD)", // Off (PD)
  "2qgi2t": "Kerbfilter", // Notch filter
  "1ve1mpl": "Kerbfilter", // Notch
  "3tlu3u": "Aus", // Off
  "qvtz3k": "Ein", // On
  "1oihuyb": "Kerbfrequenz", // Notch frequency
  "j2n3hv": "Dämpfung der Kerbfilter-Nullstelle", // Notch zero damping
  "djhmj": "Dämpfung des Kerbfilter-Pols", // Notch pole damping
  "1bfg7ld": "Abtastrate des Reglers", // Controller sample rate
  "1y39xtv": "Digitale Umsetzung", // Digital implementation
  "1lhpc4z": "Tustin-Vorverzerrung", // Tustin prewarping
  "z3ghht": "Vorverzerrung bei f_c", // Prewarp at f_c
  "q3tvf2": "Keine (reine bilineare Transformation)", // None (plain bilinear)
  "p7i7w9": "Filterstruktur für den Export", // Filter structure for export
  "1nyt2h1": "Abschnitte 2. Ordnung, double", // Second-order sections, double
  "1dsq8fr": "Abschnitte 2. Ordnung, Festkomma 32 Bit", // Second-order sections, fixed point 32-bit
  "z5z4ah": "Abschnitte 2. Ordnung, Festkomma 16 Bit", // Second-order sections, fixed point 16-bit
  "1619p2o": "Direktform, ein Filter (double)", // Direct form, one filter (double)
  "17zbctd": "Buch 4.4.2: federgelagerte Masse, 100 Hz", // Book 4.4.2: spring-supported mass, 100 Hz
  "1xvut0u": "Freier 5-kg-Tisch, 200 Hz, 100 µs Verzögerung", // Free 5 kg stage, 200 Hz, 100 µs delay
  "15qged9": "Nicht kollokierte Resonanz nahe der Durchtrittsfrequenz", // Non-collocated resonance near crossover
  "he5jku": "Kollokiert mit Kerbfilter auf der Resonanz", // Collocated with notch on resonance
  "1mfhl1m": "Mehrmoden-Tisch: 2 kg + 3 Moden (Modalsumme), 120 Hz", // Multi-mode stage: 2 kg + 3 modes (modal sum), 120 Hz
  "y9kvtm": "Beispiel gemessener Frequenzgang (2-kg-Tisch)", // Measured FRF example (2 kg stage)
  "1empg2d": "Geschlossener Regelkreis", // Closed loop
  "1wq9w9b": "Proportionalverstärkung k_p", // Proportional gain k_p
  "d8rgia": "Erreichte Durchtrittsfrequenz", // Achieved crossover
  "bu9rhi": "Phasenreserve", // Phase margin
  "1bzxvss": "Amplitudenreserve", // Gain margin
  "1lysdwt": "Maximale Empfindlichkeit", // Peak sensitivity
  "1be3wlx": "Untere Amplitudenreserve", // Lower gain margin
  "1o81py9": "f_i · f_d · f_t [Hz]", // f_i · f_d · f_t [Hz]
  "mv4pgv": "Phasenverlust durch Verzögerung bei f_c", // Delay phase loss at f_c
  "1r3uwq0": "Gemessene Strecke", // Measured plant
  "1ujk0ak": "Piezoelektrischer Stapelaktor", // Piezoelectric stack actuator
  "1mngyqe": "Piezo", // Piezo
  "1op52nq": "Freier Hub, Steifigkeit, Blockierkraft, Hub unter Last, Kapazität, strombegrenzte Bandbreite und Resonanz.", // Free stroke, stiffness, blocked force, loaded stroke, capacitance, current-limited bandwid
  "mnqjyh": "Ein Piezostapel ist eine sehr steife, sehr starke Feder, deren Ruhelänge man mit einer Spannung einstellt. Er eignet sich hervorragend für Nanometerhübe bei hoher Bandbreite. Elektrisch ist er ein großer Kondensator, den der Verstärker laden muss.", // A piezo stack is a very stiff, very strong spring whose rest length you set with a voltage
  "1rkb7hp": "Stapellänge", // Stack length
  "28es2n": "Stapel", // Stack
  "wqg6ai": "Querschnittsfläche", // Cross-section area
  "uidfjw": "Schichtdicke", // Layer thickness
  "y5fal6": "Elastizitätsmodul (E)", // Young's modulus (E)
  "xvtikr": "Relative Permittivität εᵣ", // Relative permittivity εᵣ
  "1q5zigr": "Dichte", // Density
  "qt5llg": "Max. Spannung (unipolar)", // Max voltage (unipolar)
  "14b5ioq": "Ansteuerung und Last", // Drive and load
  "14chcei": "Spitzenstrom des Verstärkers", // Amplifier peak current
  "1bo8htf": "Externe Laststeifigkeit", // External load stiffness
  "1tt0v6o": "Bewegte Masse", // Moved mass
  "15caa7z": "Kleiner Stapel 5×5×9 mm", // Small stack 5×5×9 mm
  "1k8rpep": "Großer Stapel 10×10×36 mm", // Large stack 10×10×36 mm
  "1vurztu": "Hochvolt-Bulk-Stapel", // High-voltage bulk stack
  "qsso3h": "Hub unter Last", // Stroke under load
  "138m9ba": "Stapelsteifigkeit", // Stack stiffness
  "15ihomg": "Blockierkraft", // Blocked force
  "11up7q1": "Schichten n", // Layers n
  "1qp16l": "Kapazität", // Capacitance
  "19dzhp8": "f bei vollem Hub (Stromgrenze)", // Full-stroke f (current limit)
  "y2lq03": "Resonanz mit Last", // Resonance with load
  "gkyf7q": "Gespeicherte Energie ½CV²", // Stored energy ½CV²
  "dsj7xy": "Schaltender Leistungsverstärker", // Switched-mode power amplifier
  "1i1ien9": "Leistungsverstärker", // Power amplifier
  "q7jcun": "LC-Ausgangsfilter mit realer Aktorlast, Dämpfungsnetzwerk (Zobel), Welligkeit, MOSFET-Verluste und Wirkungsgrad.", // LC output filter with a real actuator load, damping (Zobel) network, ripple, MOSFET losses
  "dbnci": "Ein Schaltverstärker treibt den Aktor mit effizienten Ein/Aus-Pulsen und einem LC-Filter, das die Schaltfrequenz entfernt. Ein induktiver Aktor dämpft dieses Filter kaum. Ohne Dämpfungsnetzwerk wird Rauschen nahe der LC-Eckfrequenz verstärkt.", // A switched-mode amplifier drives the actuator with efficient on/off pulses and an LC filte
  "btp17u": "Endstufe", // Output stage
  "1nybcq8": "Brücke", // Bridge
  "1qzc1pl": "Halbbrücke", // Half bridge
  "xhjr1f": "Vollbrücke (H-Brücke), bipolar", // Full (H) bridge, bipolar
  "2i796b": "Zwischenkreisspannung", // Bus voltage
  "1cb3r49": "Schaltfrequenz", // Switching frequency
  "mzallq": "MOSFET R_ds,on", // MOSFET R_ds,on
  "16hdhuf": "Schaltflankenzeit", // Switching transition time
  "1qu2s47": "Filterinduktivität L", // Filter inductor L
  "iuixwu": "Ausgangsfilter", // Output filter
  "1esf58y": "Filterkondensator C", // Filter capacitor C
  "1w762my": "Dämpfungsnetzwerk (Zobel)", // Damping network (Zobel)
  "4jza2c": "Zobel-Widerstand", // Zobel resistor
  "1hbj6b1": "Zobel-Kondensator", // Zobel capacitor
  "1wkoz77": "Aktorwiderstand", // Actuator resistance
  "1gv2gmy": "Aktorlast", // Actuator load
  "1sepzw6": "Aktorinduktivität", // Actuator inductance
  "1se1xdd": "Laststrom (RMS)", // Load current (RMS)
  "1xy2cdc": "Beispiel Buch 6.3: 1 mH / 0,33 µF, 5 Ω + 8-mH-Spule", // Book 6.3 example: 1 mH / 0.33 µF, 5 Ω + 8 mH coil
  "5avbx": "Dasselbe, ohne Dämpfungsnetzwerk", // Same, without damping network
  "1r0ssuf": "Hochstrom-Linearmotorantrieb", // High-current linear motor drive
  "1l6l8wq": "Resonanzspitze des Filters", // Filter resonance peak
  "mnlr81": "LC-Eckfrequenz f₀", // LC corner f₀
  "164d3kp": "Dämpfung bei f_sw", // Attenuation at f_sw
  "1uku1nr": "Stromwelligkeit der Drossel (Spitze–Spitze)", // Inductor ripple (p-p)
  "11k3i5w": "Welligkeit der Ausgangsspannung", // Output voltage ripple
  "48ep2w": "Wirkungsgrad", // Efficiency
  "fp7whs": "Max. Ausgangsspannung", // Max output voltage
  "g1ed93": "Last-τ_e = L_a/R_a", // Load τ_e = L_a/R_a
  "174wzfv": "Schnellrechner für Präzision", // Precision quick-calcs
  "etdpym": "Schnellrechner", // Quick calcs
  "e2k2bn": "Abbe- und Kosinusfehler, Wärmeausdehnung, kapazitive Sensoren, Interferometerauflösung und Brechzahl der Luft, Johnson-Rauschen, optische Auflösung.", // Abbe and cosine errors, thermal expansion, capacitive sensors, interferometer resolution a
  "1mag9fp": "Kleine Rechnungen, die man täglich beim Auslegen eines Messkreises macht. Jede Karte beantwortet eine Frage. Alle aktualisieren sich während der Eingabe.", // Small sums you do every day when you lay out a metrology loop. Each card answers one quest
  "1uehf8b": "Messtechnik", // Metrology
  "18t13fu": "Abbe-Versatz", // Abbe offset
  "1z6k6j": "Abbe- und Kosinusfehler", // Abbe and cosine error
  "18ecf0t": "Rotationsfehler der Führung", // Guide rotation error
  "5df717": "Gemessene Länge", // Measured length
  "1whl0c6": "Fehlausrichtungswinkel", // Misalignment angle
  "1kk17cw": "Werkstoff", // Material
  "ipjpyt": "Wärmeausdehnung", // Thermal expansion
  "1urn57f": "Aluminium · 23 ppm/K", // Aluminium · 23 ppm/K
  "1paff85": "Stahl · 11,5 ppm/K", // Steel · 11.5 ppm/K
  "1yc3hv1": "Edelstahl · 16 ppm/K", // Stainless steel · 16 ppm/K
  "1kcxfyz": "Invar 36 · 1,2 ppm/K", // Invar 36 · 1.2 ppm/K
  "kqbvcs": "SiSiC · 2,6 ppm/K", // SiSiC · 2.6 ppm/K
  "y7dxw4": "Granit · 7 ppm/K", // Granite · 7 ppm/K
  "1v622id": "Zerodur · 0,05 ppm/K", // Zerodur · 0.05 ppm/K
  "1r4jlom": "Quarzglas · 0,5 ppm/K", // Fused silica · 0.5 ppm/K
  "1kpdcfp": "Länge", // Length
  "oa92x7": "Temperaturänderung", // Temperature change
  "tfsg4l": "Elektrodenfläche", // Electrode area
  "17z6vvq": "Kapazitiver Sensor", // Capacitive sensor
  "1bce54f": "Spalt", // Gap
  "1wxe01p": "Laserwellenlänge", // Laser wavelength
  "1qofjch": "Laserinterferometer", // Laser interferometer
  "x6dp8t": "Optischer Faltungsfaktor", // Optical fold factor
  "1c46ozk": "2 · linear (Tripelprisma)", // 2 · linear (cube corner)
  "3bk8gz": "4 · Planspiegel", // 4 · plane mirror
  "106f73o": "8 · doppelter Planspiegel", // 8 · double plane mirror
  "ol5iod": "Elektronische Interpolation", // Electronic interpolation
  "sdqrd1": "Messweg in Luft", // Measurement path in air
  "1dokrf": "Änderung der Lufttemperatur", // Air temperature change
  "17n592q": "Druckänderung", // Pressure change
  "1ucqhbs": "Feuchteänderung", // Humidity change
  "2410g": "Widerstand", // Resistance
  "1l4gx1m": "Johnson-Rauschen", // Johnson noise
  "1ujnkyd": "Temperatur", // Temperature
  "5lc0i": "Bandbreite", // Bandwidth
  "183pqu0": "Wellenlänge", // Wavelength
  "oa5k9n": "Optische Auflösung", // Optical resolution
  "1qjfr1g": "Numerische Apertur NA", // Numerical aperture NA
  "13ppx2p": "Abbe-Fehler", // Abbe error
  "1nopvtc": "Thermisches ΔL", // Thermal ΔL
  "8t6uk8": "Interferometer-Aufl.", // Interferometer res.
  "1hti9i8": "Fehler durch Luftbrechzahl", // Air-index error
  "jywx4g": "Reluktanz- und Hybridaktoren", // Reluctance and hybrid actuators
  "p2kx07": "Reluktanz", // Reluctance
  "tuwgn7": "Anziehungskraft, Flussdichte, Sättigung, Induktivität, negative Steifigkeit und Linearisierung durch Permanentmagnet-Vorspannung.", // Attraction force, flux density, saturation, inductance, negative stiffness, and PM-biased 
  "vmylne": "Reluktanzaktoren ziehen Eisen über einen Luftspalt. Pro Volumen und Wärme sind sie weit stärker als Lorentz-Aktoren. Der Preis ist eine Kraft, die mit dem Quadrat des Stroms und dem Kehrwert des Spaltquadrats wächst. Das ergibt eine negative Steifigkeit, gegen die der Regler arbeiten muss.", // Reluctance actuators pull iron across an air gap. Per unit of volume and heat they are far
  "10tsp0t": "Windungen N", // Turns N
  "9wgb0b": "Elektromagnet (Eisenreluktanz vernachlässigt)", // Electromagnet (iron reluctance neglected)
  "ot9hgl": "Strom I", // Current I
  "1jiwr3a": "Luftspalt g (je)", // Air gap g (each)
  "1de29s6": "Polfläche A (je)", // Pole face area A (each)
  "1hjj9ia": "Anzahl der Spalte im Kreis", // Number of gaps in circuit
  "1nx5by1": "U-Kern = 2", // U-core = 2
  "66if70": "Sättigungsflussdichte", // Saturation flux density
  "qhmdus": "PM-Vorspannungsflussdichte B₀", // PM bias flux density B₀
  "zhjp2l": "Hybrid (PM-vorgespannt, doppelseitig)", // Hybrid (PM-biased, double-sided)
  "iab8qi": "Aktor für schnellen Kippspiegel (klein)", // Fast steering mirror actuator (small)
  "12v6vlw": "Segment eines Magnetlagers", // Magnetic bearing segment
  "csqvjy": "Hubmagnet / relaisartig", // Solenoid / relay-like
  "kx12tv": "Anziehungskraft", // Attraction force
  "q7wxpm": "Flussdichte im Spalt", // Gap flux density
  "psd0vc": "Strom bis zur Sättigung", // Current to saturate
  "1kxw7n8": "Kraftkonstante ∂F/∂I", // Force constant ∂F/∂I
  "k8x407": "Negative Steifigkeit", // Negative stiffness
  "1o5xdcp": "Induktivität", // Inductance
  "1v78i56": "Hybridkraft bei I", // Hybrid force at I
  "1v4bo3s": "Negative Steifigkeit (hybrid)", // Hybrid neg. stiffness
  "1qfvdih": "Thermische Drift im Messkreis", // Thermal drift in the metrology loop
  "1cif00b": "Thermische Drift", // Thermal drift
  "1uxwr7e": "Ausdehnung durch eine Wärmelast und durch den Raum: stationäre Drift, Zeitkonstanten für Wärmeleitung und Konvektion, Werkstoffwahl und Kompensation über das thermische Zentrum.", // Expansion from a heat load and from the room: steady drift, conduction and convection time
  "12q492r": "Thermische Effekte sind langsam, setzen aber auf Nanometerniveau oft die letzte Grenze (Abschnitt 9.5.1.1, „Thermal, the final frontier“). Eine Wärmequelle im Rahmen biegt und dehnt ihn, und Schwankungen der Raumtemperatur bewegen alles ein wenig. Wählen Sie hier Werkstoff und Geometrie und sehen Sie, wie weit und wie schnell der Messkreis driftet.", // Thermal effects are slow, but at nanometre level they often set the final limit (Section 9
  "yrpvtk": "Teil des Messkreises", // Part of the metrology loop
  "y6maub": "Aluminium 6061 · α 23,6 ppm/K", // Aluminium 6061 · α 23.6 ppm/K
  "1xzrgqj": "Stahl (C45) · α 11,5 ppm/K", // Steel (C45) · α 11.5 ppm/K
  "1bonob1": "Edelstahl 304 · α 16,0 ppm/K", // Stainless steel 304 · α 16.0 ppm/K
  "qzv4gr": "Invar 36 · α 1,30 ppm/K", // Invar 36 · α 1.30 ppm/K
  "1ftoxbj": "Titan Ti-6Al-4V · α 8,60 ppm/K", // Titanium Ti-6Al-4V · α 8.60 ppm/K
  "h9lsul": "Kupfer · α 16,5 ppm/K", // Copper · α 16.5 ppm/K
  "vtk6kh": "Granit · α 7,00 ppm/K", // Granite · α 7.00 ppm/K
  "gajc0g": "Aluminiumoxid Al₂O₃ 99,5 % · α 7,50 ppm/K", // Alumina Al₂O₃ 99.5 % · α 7.50 ppm/K
  "mtsx2f": "SiSiC-Keramik · α 2,60 ppm/K", // SiSiC ceramic · α 2.60 ppm/K
  "18hm9n": "Silizium · α 2,60 ppm/K", // Silicon · α 2.60 ppm/K
  "1fr78dw": "Quarzglas · α 0,550 ppm/K", // Fused silica · α 0.550 ppm/K
  "19z2zrk": "Zerodur (Klasse 0) · α 0,0200 ppm/K", // Zerodur (class 0) · α 0.0200 ppm/K
  "1l2wlwk": "Länge (Bezugspunkt bis Sensor)", // Length (reference point to sensor)
  "vx3uzh": "Querschnitt", // Cross-section
  "14e9mok": "Wärme in das ferne Ende", // Heat into the far end
  "38m6lm": "Motor, Sensor oder Elektronik", // motor, sensor or electronics
  "15dp951": "Wärmelast", // Heat load
  "oxkstr": "Gleichmäßige Temperaturänderung", // Uniform temperature change
  "1zc80q": "Umgebung", // Environment
  "1gvhsxn": "Schwankung der Lufttemperatur (Amplitude)", // Air temperature swing (amplitude)
  "809ats": "Periode der Schwankung", // Period of the swing
  "h4yrd3": "Zyklus der Klimaanlage", // air-conditioning cycle
  "1ei2our": "Wärmeübergang an Luft h", // Heat transfer to air h
  "1ha1ss5": "≈ 5 ruhende Luft, 20–50 erzwungen", // ≈ 5 still air, 20–50 forced
  "1jysp1o": "Wärmeverlust über die Seiten", // Heat loss along the sides
  "ileoik": "Keiner (isoliert, ungünstigster Fall)", // None (insulated, worst case)
  "swxlji": "An die Luft, mit h von oben", // To the air, with h above
  "1cm4iu4": "Temperaturdifferenz über die Dicke", // Temperature difference across the thickness
  "12c2u0m": "eine Seite wärmer als die andere", // one side warmer than the other
  "zxrikn": "Biegung durch einen Gradienten", // Bending from a gradient
  "1kfg834": "Dicke in Gradientenrichtung", // Thickness in the gradient direction
  "txsyvc": "Lagerung", // Support
  "12mpcgu": "Am Bezugspunkt eingespannt (Kragarm)", // Clamped at the reference (cantilever)
  "9rh41c": "An beiden Enden gelagert (Durchbiegung in der Mitte)", // Supported at both ends (bow at mid-span)
  "13i9uum": "Kompensationswerkstoff", // Compensating material
  "15p8kdq": "Kompensation über das thermische Zentrum", // Thermal-centre compensation
  "k5rgvp": "Aluminium 6061", // Aluminium 6061
  "1gzrxrd": "Stahl (C45)", // Steel (C45)
  "1trmepp": "Edelstahl 304", // Stainless steel 304
  "1u1pehc": "Invar 36", // Invar 36
  "l3b93g": "Titan Ti-6Al-4V", // Titanium Ti-6Al-4V
  "1r76bg4": "Kupfer", // Copper
  "18t7615": "Granit", // Granite
  "126ebsx": "Aluminiumoxid Al₂O₃ 99,5 %", // Alumina Al₂O₃ 99.5 %
  "uiar6a": "SiSiC-Keramik", // SiSiC ceramic
  "j8nava": "Silizium", // Silicon
  "wbtv7": "Quarzglas", // Fused silica
  "1kpg7l1": "Zerodur (Klasse 0)", // Zerodur (class 0)
  "r0zc49": "Buch 9.5.1.1: 300-mm-Siliziumwafer, 1 K wärmer", // Book 9.5.1.1: 300 mm silicon wafer, 1 K warmer
  "16sd35j": "Stahl-Messstab, 0,5 W Sensorwärme", // Steel metrology bar, 0.5 W sensor heat
  "198wqut": "Derselbe Stab aus Invar", // Same bar in Invar
  "zpl17f": "Aluminiumrahmen, 5-W-Motor, erzwungene Luft", // Aluminium frame, 5 W motor, forced air
  "1gk1mye": "Zerodur-Referenz in einem ±50-mK-Labor", // Zerodur reference in a ±50 mK lab
  "jsmhi5": "Drift durch die Wärmelast", // Drift from the heat load
  "13cayws": "Ausdehnung durch gleichmäßiges ΔT", // Uniform ΔT expansion
  "11jub6k": "Zeitkonstante der Wärmeleitung", // Conduction time constant
  "y5mgmi": "Anfängliche Driftrate", // Initial drift rate
  "g26esy": "Zeitkonstante der Konvektion", // Convective time constant
  "1xyooq6": "Drift durch Luftschwankung", // Drift from air swing
  "1hmqx94": "Biegeauslenkung am Ende", // Bending deflection at the end
  "564i8c": "Trajektorie und Vorsteuerung", // Trajectory and feedforward
  "lct7nc": "Trajektorie", // Trajectory
  "1jlpx22": "Sollwerte dritter Ordnung (ruckbegrenzt): Bewegungszeit, Spitzen- und RMS-Kraft, Motorwärme.", // Third-order (jerk-limited) setpoints: move time, peak and RMS force, motor heat.
  "11vadje": "Die Vorsteuerung leistet in einem Präzisionstisch die meiste Arbeit. Die Rückführung beseitigt nur den Rest. Ein ruckbegrenzter Sollwert dritter Ordnung hält Resonanzen ruhig. Sein Beschleunigungsprofil mal der Masse ist die Vorsteuerkraft.", // Feedforward does most of the work in a precision stage. Feedback only cleans up what is le
  "1yy7dcl": "Hub", // Stroke
  "zaagxg": "Bewegung", // Move
  "1d6xppo": "Max. Geschwindigkeit", // Max velocity
  "11d2713": "Max. Beschleunigung", // Max acceleration
  "10ou0tt": "Max. Ruck", // Max jerk
  "9w7x2e": "Verweilzeit nach der Bewegung", // Dwell after move
  "7d9879": "Last und Motor", // Load and motor
  "1hx233x": "Motorsteilheit F²/P", // Motor steepness F²/P
  "leemqk": "siehe Lorentz-Modul", // see Lorentz module
  "1xalqss": "Scanartige Bewegung eines Wafertisches", // Wafer stage scan-like move
  "3ew0qi": "Langer Pick-and-Place-Hub", // Long pick-and-place stroke
  "h5n6il": "Kurzer Schritt, ruckdominiert", // Short step, jerk-dominated
  "ovwybh": "Bewegungszeit", // Move time
  "6eptx": "Spitzengeschwindigkeit", // Peak velocity
  "1sfa1t2": "Spitzenbeschleunigung", // Peak acceleration
  "1mnd4im": "Spitzenkraft m·a", // Peak force m·a
  "rzqk5f": "RMS-Kraft (Zyklus)", // RMS force (cycle)
  "7s2jw9": "Mittlere Motorwärme", // Average motor heat
  "gh2dit": "Ruckzeit t_j", // Jerk time t_j
  "xj1q6s": "Zweikörpersystem und Eigenmoden", // Two-body system and eigenmodes
  "1sdojrd": "Eigenmoden", // Eigenmodes
  "tcpj8a": "Eigenfrequenzen, Eigenformen, Antiresonanzen und die vier charakteristischen Frequenzgangtypen.", // Eigenfrequencies, mode shapes, anti-resonances and the four characteristic FRF types.
  "6e593m": "Zwei über eine nachgiebige Verbindung gekoppelte Massen verhalten sich wie ein System vierter Ordnung. Wo man antreibt und wo man misst (kollokiert oder nicht), entscheidet, ob die zusätzliche Mode hilft oder den Regelkreis ruiniert.", // Two masses joined by a compliant connection behave like a fourth-order system. Where you p
  "9iid7s": "Angetriebene Masse m₁", // Actuated mass m₁
  "1hkko4c": "Physikalisches Zweikörpermodell", // Physical two-body model
  "3ozbzv": "Aufhängungssteifigkeit k₁", // Suspension stiffness k₁
  "1kq8ubj": "0 = frei schwebend", // 0 = free-floating
  "1ktnlo3": "Aufhängungsdämpfung ζ₁", // Suspension damping ζ₁
  "1uys9ch": "Modale Gewichtung α", // Modal weighting α
  "qcjmdi": "Sensorposition", // sensor position
  "1lq97ll": "Explorer der charakteristischen Frequenzgangtypen", // Characteristic FRF type explorer
  "rtk5jy": "Modenfrequenz f₀", // Mode frequency f₀
  "3pazch": "Modale Güte Q", // Modal Q
  "1n6s8f5": "Freier Tisch mit weichem Spiegelblock", // Free stage with soft mirror block
  "1et36vm": "Aufgehängte Masse mit resonanter Last", // Suspended mass with resonant load
  "3d5ytf": "Gleiche Massen, steife Verbindung", // Equal masses, stiff link
  "ivd0no": "Demo Typ III aus dem Buch (α = −1)", // Book Type III demo (α = −1)
  "27huiv": "Interne Mode f₀", // Internal mode f₀
  "1kckxby": "Starrkörpermode", // Rigid-body mode
  "5sugvy": "Antiresonanz (x₁)", // Anti-resonance (x₁)
  "9x70h7": "Reduzierte Masse μ", // Reduced mass μ
  "1inp3e7": "Kollokierter Typ", // Collocated type
  "pli3xn": "Nicht kollokiert", // Non-collocated
  "hatk0n": "Sichere Durchtrittsfrequenz (nicht koll.)", // Safe crossover (non-coll.)
  "1sra32f": "Aufhängungsmode", // Suspension mode
  "1lxgat0": "Schwingungsisolation und Ausgleichsmassen", // Vibration isolation and balance masses
  "120t6vr": "Isolation", // Isolation
  "1lxwmx1": "Weiche Isolation mit Skyhook-Dämpfung, eine interne Mode des isolierten Rahmens, Kriterien für Bodenschwingungen sowie Hub der Ausgleichsmasse und Rahmenkräfte.", // Soft isolation with skyhook damping, an internal mode of the isolated frame, floor vibrati
  "6z60y1": "Eine Präzisionsmaschine hat zwei Verteidigungslinien. Ein weiches Isolationssystem hält Bodenschwingungen fern, und Ausgleichsmassen nehmen die Reaktionskräfte ihrer eigenen schnellen Tische auf. Dämpft man den Isolator passiv, macht man einen Teil der Isolation zunichte. Skyhook-Dämpfung tut das nicht.", // A precision machine has two lines of defence. A soft isolation system keeps floor vibratio
  "l5lazi": "Isolierte Masse", // Isolated mass
  "1t9j5mr": "Isolation (Boden → Rahmen → Nutzlast)", // Isolation (floor → frame → payload)
  "1s6ffhk": "Isolatorfrequenz", // Isolator frequency
  "1xv61gm": "Passive Dämpfung ζ", // Passive damping ζ
  "1qngv7t": "Skyhook-Dämpfung ζ", // Skyhook damping ζ
  "167cyic": "Anteil der Nutzlast (z. B. Linse)", // Payload fraction (e.g. lens)
  "3k88iq": "Interne Mode der Nutzlast", // Internal mode of payload
  "1sqtd54": "Güte Q der internen Mode", // Internal mode Q
  "1irsvad": "Bodenschwingungspegel (flach)", // Floor vibration level (flat)
  "12n5eda": "VC-A · 50 µm/s", // VC-A · 50 µm/s
  "1k34eur": "VC-B · 25 µm/s", // VC-B · 25 µm/s
  "1770ntx": "VC-C · 12,5 µm/s", // VC-C · 12.5 µm/s
  "nqef39": "VC-D · 6,25 µm/s", // VC-D · 6.25 µm/s
  "ath013": "VC-E · 3,12 µm/s", // VC-E · 3.12 µm/s
  "1gzk4g1": "ISO Büro · 400 µm/s", // ISO office · 400 µm/s
  "ktb9fj": "Werkstatt · 800 µm/s", // Workshop · 800 µm/s
  "1uiskuy": "Anforderung an die Nutzlast", // Payload requirement
  "71ny63": "Tischmasse", // Stage mass
  "1jrqg85": "Ausgleichsmasse", // Balance mass
  "1pikvh3": "Hub des Tisches", // Stage stroke
  "131kl6r": "Beschleunigung des Tisches", // Stage acceleration
  "vg6lg": "Zentrierfrequenz der Ausgleichsmasse", // Balance-mass centring frequency
  "7qu5ll": "Wiederholfrequenz der Bewegung", // Move repetition frequency
  "vm9eh8": "Buch: 2500-kg-Messrahmen auf 1-Hz-Luftfedern", // Book: 2500 kg metrology frame on 1 Hz air mounts
  "fmia3z": "Nur passive Dämpfung (gummiartig)", // Passive damping only (rubber-like)
  "144inrf": "Tischgerät: 50 kg auf 4-Hz-Elastomeren", // Benchtop: 50 kg on 4 Hz elastomers
  "ckbss0": "Nutzlast gegenüber Anforderung (ungünstigstes Band)", // Payload vs requirement (worst band)
  "1a7620k": "Verschiebung der Nutzlast", // Payload displacement
  "12irmcm": "Statische Einfederung", // Static sag (spring)
  "c6wim2": "Weg der Ausgleichsmasse", // Balance-mass travel
  "1x8hk6d": "Reaktionskraft", // Reaction force
  "1108uqj": "Kraft in den Rahmen", // Force into frame
  "onrqou": "Über", // About
  "1gf4xsb": "Basierend auf <b>The Design of High Performance Mechatronics</b>, 3. Aufl.", // Built on <b>The Design of High Performance Mechatronics</b>, 3rd ed.
  "ik91cb": "Auslegungsrechner und visuelle Erklärungen für Präzisions-Bewegungssysteme", // Design calculators and visual explainers for precision motion systems
  "179z2k4": "Jedes Modul stellt einen Live-Rechner neben die Physik, aus der er stammt: Schema, Schlüsselgleichungen und die Auslegungsregeln des Buches. Eingaben werden in diesem Browser gespeichert. Fahren Sie über ein Diagramm, um Werte abzulesen.", // Each module puts a live calculator next to the physics it comes from: schematic, key equat
  "bqgxho": "Ihre Eingaben bleiben in diesem Browser. Speichern Sie sie als eine Entwurfsdatei, um einen Entwurf zu archivieren, ihn mit Kollegen zu teilen oder auf einen anderen Rechner mitzunehmen.", // Your inputs are kept in this browser. Save them as one design file to archive a design, sh
  "r0wnai": "Wichtigste Auslegungsregeln für Präzision", // Main design rules for precision
  "22zhcw": "Sinngemäß nach den abschließenden Regeln aus Kapitel 9 und den PID-Entwurfsschritten aus Abschnitt 4.4.8.", // Paraphrased from the closing rules of Chapter 9 and the PID design steps of Section 4.4.8.
  "bfbeqq": "<b>Kennen Sie Ihr Problem</b>Legen Sie Anforderungen und Spezifikationen früh fest und beziehen Sie den Kunden in Entwurfsentscheidungen ein.", // <b>Know your problem</b>Pin down requirements and specifications early, and keep the custo
  "cgl4b6": "<b>Schaffen Sie sich keine eigenen Probleme</b>Beseitigen Sie Störquellen an der Quelle, statt sie nachgelagert zu kompensieren.", // <b>Don't create your own problem</b>Solve disturbance sources at the source instead of com
  "1mm3mnz": "<b>Kennen Sie Ihre Hardware</b>Streben Sie ein ausgewogenes Hardwarekonzept mit möglichst deterministischer Dynamik an. Mechatronik ist integraler Entwurf.", // <b>Know your hardware</b>Aim for a balanced hardware concept with the most deterministic d
  "1blrgk7": "<b>Software rettet keine schwache Hardware</b>Regelungssoftware verdeckt Hardwaremängel meist auf Kosten von Zeit und Leistung.", // <b>Software won't save weak hardware</b>Control software mostly hides hardware flaws at th
  "pkip5e": "<b>Rückführung nur für Robustheit</b>Nutzen Sie so viel Vorsteuerung wie möglich. Die Rückführung behandelt die unbestimmten Störungen.", // <b>Feedback only for robustness</b>Use feedforward as much as possible. Feedback handles t
  "1kgw9ob": "<b>Messen ist Wissen</b>Nur was gemessen werden kann, kann präzise sein. Entwerfen Sie den gesamten Messkreis.", // <b>Measuring is knowing</b>Only what can be measured can be precise. Design the whole metr
  "1812a3u": "<b>Timing ist entscheidend</b>Latenz bei Abtastung, Berechnung und Kommunikation kostet Phasenreserve. Budgetieren Sie sie.", // <b>Timing is essential</b>Latency in sampling, computation and communication eats phase ma
  "1ecp1ip": "<b>PID-Ausgangspunkt</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>, f<sub>i</sub> = f<sub>c</sub>/10 (α ≈ 3) ergibt etwa 45–55° Phasenreserve. Mit Loop-Shaping verfeinern.", // <b>PID starting point</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>,
  "vbjc34": "Vereinfachte, lineare Modelle mit konzentrierten Parametern für den Konzeptentwurf und Plausibilitätsprüfungen. Prüfen Sie endgültige Entwürfe mit detaillierten Modellen und Messungen. Abschnittsnummern beziehen sich auf die 3. überarbeitete Auflage (2020).", // Simplified, linear, lumped-parameter models intended for concept design and sanity checks.
  "2ap0kw": "Weitere Ingenieurwerkzeuge", // More engineering tools
  "dpmjo6": "MIT-Lizenz", // MIT License
  "1b6d3z8": "Eine kostenlose, browserbasierte Sammlung von Rechnern und visuellen Erklärungen für Ingenieure, Konstrukteure und Studierende, die an hochpräzisen Bewegungssystemen arbeiten: Masse-Feder-Dynamik und Eigenmoden, Schwingungsisolation, PID-Loop-Shaping mit Export als digitaler C-Code, Trajektorien und Vorsteuerung, Lorentz-, Reluktanz- und Piezoaktoren, OPV-Filter, Schaltverstärker, dynamische Fehlerbudgets, thermische Drift, Abtastung und Präzisions-Schnellrechner. Alle Berechnungen laufen in Ihrem Browser, und jedes Modul zeigt seine Gleichungen. Entwürfe lassen sich in einer Datei speichern und daraus öffnen. Jedes Modul hat einen Link zum Teilen und einen druckbaren Bericht, und die Oberfläche gibt es auf Englisch, Deutsch, Niederländisch, Türkisch und Spanisch.", // A free, browser-based set of calculators and visual explainers for engineers, designers an
  "1fbknbf": "Die Modelle folgen der öffentlichen Literatur zum mechatronischen Entwurf, vor allem <i>The Design of High Performance Mechatronics</i>, 3. überarbeitete Auflage, von R. Munnig Schmidt, G. Schitter, A. Rankers und J. van Eijk (IOS Press / Delft University Press, 2020). Abschnittsnummern beziehen sich auf dieses Buch. Abbildungen sind neu gezeichnet und der Text ist sinngemäß wiedergegeben. Keine Verbindung zu den Autoren oder dem Verlag und nicht von ihnen unterstützt.", // The models follow the public literature on mechatronic design, mainly <i>The Design of Hig
  "vtlv41": "Erstellt von E. Tozlu. Weitere Ingenieurwerkzeuge auf <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> und <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_bl
  "141lz5y": "Open Source unter der <a href=\"https://github.com/ehcrea/mechatronics-design-toolkit/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">MIT-Lizenz</a>; der Quellcode liegt auf <a href=\"https://github.com/ehcrea/mechatronics-design-toolkit\" target=\"_blank\" rel=\"noopener\">GitHub</a>.", // Open source under the <a href="https://github.com/ehcrea/mechatronics-design-toolkit/blob/
  "hpuf1r": "<strong>Hilfreich?</strong> Das Werkzeug ist für alle kostenlos, und ich entwickle es in meiner Freizeit. Sie können die Entwicklung auf Patreon unterstützen.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spa
  "59qaop": "<span aria-hidden=\"true\">♥</span> Auf Patreon unterstützen", // <span aria-hidden="true">♥</span> Support me on Patreon
  "lb7m66": "Die Ergebnisse sind Auslegungshinweise aus vereinfachten linearen Modellen. Prüfen Sie kritische Entwürfe mit detaillierten Modellen und Messungen.", // Results are design guidance from simplified linear models. Confirm critical designs with d
  "857epw": "Wiedereintrittslänge in {}", // Re-entrant length in {}
  "1816zp9": "Gesamt #σ", // Total #σ
  "1uknwst": "# erscheint bei", // # appears at
  "1dvu333": "# %-Einschwingzeit ≈", // # % settling ≈
  "mkg1lk": "Transmissibilität @ #", // Transmissibility @ #
  "epochj": "Nachgiebigkeit @ #", // Compliance @ #
  "1c7vrcq": "Referenz", // Reference
  "6cub1w": "Diese Eingaben als Referenz behalten: Diagramme und Ergebnisse zeigen sie dann neben Ihren Änderungen", // Keep these inputs as a reference: plots and results then show it next to your changes
  "14f44q1": "Gepunktete Kurven und die Zeilen „Referenz“ zeigen den Referenzentwurf.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "Die dargestellten Daten als CSV herunterladen", // Download the plotted data as CSV
  "16derum": "Leistungen addieren sich, Amplituden nicht", // Power adds, amplitudes don't
  "1wy92cg": "Bei unabhängigen Zufallsquellen addieren sich die Varianzen. Die gesamte Standardabweichung ist die Wurzel der summierten Leistungen (RSS). Die spektrale Leistungsdichte (PSD) gibt die Leistung pro Hertz an. Integriert man sie von niedrigen zu hohen Frequenzen, erhält man das kumulative Leistungsspektrum (CPS), dessen Endwert σ² ist. Stufen im CPS zeigen genau, woher der Fehler kommt.", // For independent random sources the variances add. The total standard deviation is the root
  "gvvurp": "Das Buch warnt davor, ein „kumulatives Amplitudenspektrum“ (das Integral der ASD) darzustellen. Es gewichtet breites, schwaches Rauschen zu stark, und sein Endwert ist nicht der RMS-Wert.", // The book warns not to plot a "cumulative amplitude spectrum" (the integral of the ASD). It
  "1h188e4": "So nutzen Sie dieses Budget", // How to use this budget
  "q2f1d6": "Geben Sie jede Quelle so ein, wie sie <em>am interessierenden Punkt</em> auftritt. Die Typen „(PID)“ übernehmen die Formung mit dem Regelkreis aus dem PID-Entwurf: Sensorrauschen geht durch T, Boden- oder Sollwertstörungen durch S und Kraftrauschen (Verstärker, Kabel, Luftströmung) durch die Prozessempfindlichkeit G·S.", // Enter each source as it appears <em>at the point of interest</em>. The "(PID)" types do th
  "1i7sxbm": "Nach Beitrag sortieren und den größten angehen. Einen 10-%-Beitrag zu halbieren ändert die Summe kaum.", // Sort by contribution and attack the largest. Halving a 10 % contributor barely changes the
  "1yq99m5": "Töne erzeugen eine senkrechte Stufe im CPS. Ein einziger Ton kann das ganze Budget aufbrauchen.", // Tones add a vertical step to the CPS. One tone can use up the whole budget.
  "1t16g6e": "Buch: 8.1.1–8.1.7 (Fehlerstatistik, Normalverteilung, Kombination von Quellen, PSD und kumulative Leistung, Rauschquellen).", // Book: 8.1.1–8.1.7 (error statistics, normal distribution, combining sources, PSD and cumul
  "1krddy7": "Fehlerquellen", // Error sources
  "1as0bqd": "Beitrag zur Gesamtvarianz", // Contribution to total variance
  "r5qyuw": "Quelle", // Source
  "vwifbe": "Spektrum", // Spectrum
  "i4lhtp": "Pegel", // Level
  "iq9t52": "Form", // Shape
  "lbatlv": "Weiß, Tiefpass #. Ordnung", // White, #st-order LP
  "1q4pi26": "Weiß × T (geschlossener Kreis)", // White × T (closed loop)
  "2rfs9h": "#/f-Rauschen", // #/f noise
  "1bem14e": "Ton (Sinus)", // Tone (sinusoid)
  "1tahfj8": "Bandbegrenzt flach", // Band-limited flat
  "xd63b4": "Sensorrauschen × |T| (PID)", // Sensor noise × |T| (PID)
  "fco5v6": "Wegstörung × |S| (PID)", // Displacement dist. × |S| (PID)
  "olnj0q": "Kraftrauschen × |G·S| (PID)", // Force noise × |G·S| (PID)
  "wtge7t": "ASD [m/√Hz]", // ASD [m/√Hz]
  "yqjhuv": "nicht verwendet", // not used
  "7yq7w6": "RMS [m]", // RMS [m]
  "i25y42": "f_unten–f_oben z. B. ##", // f_low–f_high e.g. ##
  "1mhf9am": "ASD [N/√Hz]", // ASD [N/√Hz]
  "joww7e": "ASD @# [m/√Hz]", // ASD @# [m/√Hz]
  "4qjpby": "Übergang zu weiß [Hz]", // corner to white [Hz]
  "ex7mih": "Frequenz [Hz]", // frequency [Hz]
  "6s185z": "PID-geformte Quellen nutzen den aktuellen Regelkreis aus dem <a href=\"#pid\">PID-Entwurf</a>: Massestrecke, m = # g, f<sub>c</sub> = #, α = #. Ändern Sie dort den Regelkreis, und dieses Budget folgt.", // PID-shaped sources use the current <a href="#pid">PID designer</a> loop: mass plant, m = #
  "osxrft": "Anforderung # · überschritten", // requirement # · exceeds
  "gtjajh": "Anforderung ÷ #σ", // requirement ÷ #σ
  "83a6q5": "# % der Varianz", // # % of variance
  "1qh6aer": "Kraftrauschen Verstärker/Aktor", // Amplifier/actuator force noise
  "10d4e1q": "Spektrale Leistungsdichte je Quelle", // Power spectral density per source
  "iscrvd": "Frequenz [Hz]", // Frequency [Hz]
  "6i86aw": "PSD [m²/Hz]", // PSD [m²/Hz]
  "jcafuz": "Sensorrauschen (Interferometer)", // Sensor noise (interferometer)
  "1kxyii": "Rest der Bodenschwingung", // Floor vibration residual
  "1gq0zb7": "Elektronik-#/f-Drift", // Electronics #/f drift
  "gyaj7c": "Ton der Kühlwasserpumpe", // Cooling-water pump tone
  "aqnopu": "Kumulatives Leistungsspektrum", // Cumulative power spectrum
  "1qhtj2e": "Kumulative Varianz [m²]", // Cumulative variance [m²]
  "1c3cot": "gesamt", // total
  "myfn8w": "(Anf./#)²", // (req/#)²
  "7ajrw7": "Verzögerung ist Phase", // Delay is phase
  "1ci66f4": "Ein Halteglied nullter Ordnung wirkt im Mittel wie eine halbe Abtastperiode Verzögerung. Dazu kommen eine Abtastperiode Rechenzeit und die Wandlerlatenz; die gesamte Verzögerung T<sub>d</sub> kostet bei der Frequenz f 360·f·T<sub>d</sub> Grad Phase. Diese Phase geht direkt von der Reserve bei der Durchtrittsfrequenz ab. Eine Abtastrate vom 20- bis 40-Fachen der Durchtrittsfrequenz ist eine übliche Regel.", // A zero-order hold behaves on average like half a sample of delay. Add a sample of computat
  "qidsmh": "Auslegungshinweise", // Design hints
  "1aa51n2": "Vor dem Abtasten filtern. Ein Anti-Aliasing-Filter muss alles oberhalb von f<sub>s</sub>/2 unterdrücken und fügt bei der Durchtrittsfrequenz eigene Phasennacheilung hinzu.", // Filter before sampling. An anti-alias filter must suppress everything above f<sub>s</sub>/
  "gdc1m9": "Sigma-Delta-ADCs liefern viele Bits, haben aber eine lange Latenz (digitale Filterung). Für die Rückführung sind Wandler mit sukzessiver Approximation (SAR) und kurzer Latenz meist besser.", // Sigma-delta ADCs give many bits but have long latency (digital filtering). For feedback, s
  "33jkmy": "Quantisierungsrauschen ist bis f<sub>s</sub>/2 weiß. Überabtastung und Mittelung erkaufen Auflösung mit Verzögerung.", // Quantisation noise is white up to f<sub>s</sub>/2. Oversampling and averaging buy resoluti
  "els6hx": "Buch: 4.5.1–4.5.7 (Z-Bereich, Abtastung, Filter), 8.4.2 (Nyquist–Shannon, Anti-Aliasing), 8.4.3 (ADCs und Latenz), 9.7 Regel 7 „Timing ist entscheidend“.", // Book: 4.5.1–4.5.7 (Z-domain, sampling, filters), 8.4.2 (Nyquist–Shannon, anti-aliasing), 8
  "1rc9szu": "gesamte Verzögerung # = # Abtastwerte", // total delay # = # samples
  "r2fckz": "#°-Budget", // #° budget
  "v5r4rx": "# pro Schritt", // # per step
  "1gwsbj5": "ASD #/√Hz", // ASD #/√Hz
  "43xn9x": "gefaltet!", // aliased!
  "1aqxl2n": "Phasennacheilung durch Verzögerung", // Phase lag from delay
  "e5q8lu": "Phase [°]", // Phase [°]
  "j2ma1i": "gesamte Verzögerung", // total delay
  "17evpmw": "nur Halteglied", // ZOH only
  "g0n05k": "Budget", // budget
  "lvzyix": "Aliasing: scheinbare und wahre Frequenz", // Aliasing: apparent vs true frequency
  "j9ih45": "Eingangsfrequenz [Hz]", // Input frequency [Hz]
  "1bhrlxy": "Scheinbar [Hz]", // Apparent [Hz]
  "1f8i3r1": "f_ein", // f_in
  "ld4ukc": "scheinbar", // apparent
  "1xpk8mv": "Testsignal", // test signal
  "1xhbk7r": "unter Nyquist", // below Nyquist
  "1dolh3f": "Vom Fluss über die Kraft zur Wärme", // From flux to force to heat
  "p67wt1": "Die Kraft auf einen Strom im Magnetfeld ist F = Bℓ·I. Dasselbe Bℓ ist die Gegen-EMK-Konstante, denn eine bewegte Spule wirkt als Generator. Die Wärme in der Spule ist I²R. Aus beidem ergibt sich die <b>Steilheit</b> S, eine Kennzahl, die nicht von der Wicklung der Spule abhängt. Mit dünnerem Draht und mehr Windungen neu zu wickeln ändert Spannung und Strom, aber nicht S.", // The force on a current in a magnetic field is F = Bℓ·I. The same Bℓ is the back-EMF consta
  "1dsow7a": "Ein niederohmiger Verstärker (Spannungsquelle) lässt Ströme aus der Gegen-EMK fließen. Das erzeugt Dämpfung, gut im Lautsprecher und schlecht in einem Präzisionstisch, weil sie Bodenschwingungen über den Aktor weitergibt. Präzisionssysteme nutzen daher Stromquellenverstärker (hohes R<sub>s</sub>) und halten τ<sub>e</sub> = L/R klein.", // A low-impedance (voltage) amplifier lets back-EMF currents flow. That adds damping, which 
  "8w8cmn": "Spulenstrom aus der Seite · Feld nach unten · Kraft seitwärts", // coil current out of page · field down · force sideways
  "nlh6d5": "Wählen Sie S aus der RMS-Kraft des Trajektorienmoduls und der Wärme, die der Tisch verträgt: S ≥ F²<sub>rms</sub>/P<sub>max</sub>.", // Choose S from the trajectory module's RMS force and the heat the stage can take: S ≥ F²<su
  "1sa39u4": "Kurze Spulen (Spule kürzer als der Spalt) halten Bℓ über den Hub konstant. Lange Spulen geben mehr Kraft pro Magnet, brauchen aber Platz für den Spulenüberstand.", // Under-hung coils (coil shorter than the gap) keep Bℓ constant over the stroke. Over-hung c
  "jevjak": "Prüfen Sie die Spannungsreserve: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt im ungünstigsten Punkt.", // Check the voltage headroom: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt at the worst point.
  "17p8x4p": "Buch: 5.2.1 (Lorentzkraft), 5.2.2 (Generator), 5.2.6 (Kennzahlen), 5.4.1 (Selbstinduktivität, Ruckgrenze, elektromagnetische Dämpfung).", // Book: 5.2.1 (Lorentz force), 5.2.2 (generator), 5.2.6 (figures of merit), 5.4.1 (self-indu
  "4a1f7k": "IR + Bℓv, Reserve #", // IR + Bℓv, headroom #
  "gphbm1": "Eckfrequenz #", // corner #
  "1g6kbac": "Zeitkonst. m/c = #", // time const. m/c = #
  "omgj85": "Ruck #/s³", // jerk #/s³
  "vbiksb": "V_s/R·Bℓ (kurzzeitig)", // V_s/R·Bℓ (short term)
  "11u7iu5": "Kraft pro Volt F/V (blockierte Spule)", // Force per volt F/V (blocked coil)
  "1ozyk2d": "Wärme über Kraft", // Heat vs force
  "1qntxv8": "Kraft [N]", // Force [N]
  "x8xmcr": "Leistung [W]", // Power [W]
  "y8zoce": "P_max", // P_max
  "1uyk0pa": "Arbeitspunkt", // operating point
  "crb36n": "Was das Modell sagt", // What the model says
  "9ukrji": "Eine Masse an einer Feder mit Dämpfer ist ein System zweiter Ordnung. Unterhalb der Eigenfrequenz bestimmt die Feder das Verhalten (die Nachgiebigkeit ist 1/k). Oberhalb bestimmt die Masse das Verhalten (die Nachgiebigkeit fällt mit 1/(mω²), die −2-Steigung oder „Massenlinie“). Bei der Eigenfrequenz überhöht sich die Antwort um den Gütefaktor Q. Nur die Dämpfung begrenzt diese Spitze.", // A mass on a spring with a damper is a second-order system. Below the natural frequency the
  "1e7zr1d": "Transmissibilität", // Transmissibility
  "vi5gm5": "Wenn sich die „Wand“ (Boden oder Maschinenrahmen) bewegt, geben Feder und Dämpfer diese Bewegung an die Masse weiter. Die Isolation beginnt erst oberhalb von √2·f₀. Oberhalb dieses Punktes <em>schadet</em> der Dämpfer, weil er einen Abfall von −1 statt −2 bewirkt. Deshalb nutzen Präzisionsisolatoren geringe Steifigkeit und wenig Dämpfung und dämpfen bei Bedarf aktiv (Skyhook).", // When the "wall" (a floor or machine frame) moves, the spring and damper pass that motion o
  "mrx4m9": "Die Steifigkeit, nicht die Masse, bestimmt die statische Präzision: 1 N Störung auf einer Lagerung mit 10⁶ N/m ergibt 1 µm.", // Stiffness, not mass, sets static precision: a 1 N disturbance on a 10⁶ N/m support gives 1
  "1yytd8w": "Die Werkstoffdämpfung von Metallen ist ζ ≈ 0,001–0,01, daher schwingen Festkörpergelenke mit Q von 50–500.", // Material damping in metals is ζ ≈ 0.001–0.01, so flexures resonate with Q of 50–500.
  "ynsc2m": "Einschwingen auf 2 % dauert etwa 4/(ζω₀). Schwach gedämpfte Moden schwingen langsam ein.", // Settling to 2 % takes about 4/(ζω₀). Lightly damped modes settle slowly.
  "koels1": "Kritische Dämpfung (ζ = 1) ist die schnellste Antwort ohne Überschwingen. ζ ≈ 0,7 ergibt den flachsten Amplitudengang.", // Critical damping (ζ = 1) is the fastest response without overshoot. ζ ≈ 0.7 gives the flat
  "10qja12": "Buch: 3.2.1–3.2.4 (dynamische Nachgiebigkeit, Dämpfung, Gütefaktor, Transmissibilität).", // Book: 3.2.1–3.2.4 (dynamic compliance, damping, Q-factor, transmissibility).
  "187p1k": "Dämpfung c = #·s/m", // damping c = #·s/m
  "16xhvg": "× # gegenüber statisch", // × # vs static
  "j4iqi7": "Feder #/k", // spring #/k
  "1jd3l61": "Massenlinie", // mass line
  "1kqqpv7": "Nachgiebigkeit X/F", // Compliance X/F
  "ty7bzb": "Transmissibilität X/X_Boden", // Transmissibility X/X_floor
  "1uj9u8t": "Sprungantwort auf F₀ = #", // Step response to F₀ = #
  "1o46ljx": "Zeit [s]", // Time [s]
  "9mmmnh": "Verschiebung [m]", // Displacement [m]
  "14juluq": "Pole in der s-Ebene", // Poles in the s-plane
  "taaeu1": "Re(s) [rad/s]", // Re(s) [rad/s]
  "ypmdi4": "Im(s) [rad/s]", // Im(s) [rad/s]
  "ix62v0": "überdämpft", // overdamped
  "15w888f": "Ein OPV ist oberhalb von GBW/G nicht ideal", // An op-amp is not ideal above GBW/G
  "wgk365": "Mit Rückkopplung legen Widerstände die Verstärkung des geschlossenen Kreises fest, aber nur bis zu der Frequenz, an der die Leerlaufverstärkung ausgeht: f<sub>-3dB</sub> ≈ GBW/G<sub>noise</sub>. Darunter fügt die Stufe trotzdem Phasennacheilung hinzu. Ein Filter „weit oberhalb“ der Durchtrittsfrequenz kostet dort trotzdem Phase. Diese Nacheilung wirkt wie zusätzliche Verzögerung im Regelkreis.", // With feedback the closed-loop gain is set by resistors, but only up to the frequency where
  "kxfppw": "Entwurfsregeln des Buches für OPVs: Mit Gegenkopplung liegen die Eingänge auf gleicher Spannung, und in sie fließt kein Strom.", // Book design rules for op-amps: with negative feedback the inputs are at equal voltage, and
  "srh7w4": "Für ein Anti-Aliasing-Filter in einem Bewegungsregelkreis Bessel bevorzugen. Es hat die linearste Phase und verhält sich daher wie eine reine Verzögerung von etwa 1/(Qω₀).", // For an anti-alias filter in a motion loop, prefer Bessel. It has the most linear phase, so
  "1qdrviw": "Kleine Widerstandswerte halten thermisches Rauschen und Stromrauschen niedrig. Sehr kleine Werte belasten den OPV-Ausgang und erhöhen die Verzerrung.", // Low resistor values keep thermal and current noise down. Very low values load the op-amp o
  "g17kee": "In einem Fotodiodenverstärker bilden Diodenkapazität und R<sub>f</sub> einen Pol im Rückkopplungskreis. Ohne C<sub>f</sub> klingelt oder schwingt die Stufe.", // In a photodiode amplifier, the diode capacitance and R<sub>f</sub> form a pole inside the 
  "oxprfo": "Buch: 6.2.3–6.2.4 (OPV mit Rückkopplung, Entwurfsregeln, nichtinvertierende und Transimpedanzverstärker), 6.2.7 (Filter höherer Ordnung), 6.2.8 (Grenzen realer OPVs), 8.1.7.2 (elektronisches Rauschen).", // Book: 6.2.3–6.2.4 (op-amp with feedback, design rules, non-inverting and transimpedance am
  "zxi983": "Bauteilwerte Sallen-Key", // Sallen-Key component values
  "1hsxdr0": "Transimpedanzverstärker", // Transimpedance amplifier
  "xz5j5p": "Filter #° + Verstärker #° bei #", // filter #° + amplifier #° at #
  "f6pl9d": "GBW / G", // GBW / G
  "68vh4x": "durch Anstiegsrate begrenzt", // slew-rate limited
  "1plt578": "#/√Hz über #", // #/√Hz over #
  "sqdpea": "≈ #° bei f_c als Verzögerung", // ≈ #° at f_c as delay
  "5eupgh": "Signalbandbreite #", // signal bandwidth #
  "5yizvo": "Verstärkung über der Frequenz", // Amplifier gain vs frequency
  "1gt1o1p": "Verstärkung [V/V]", // Gain [V/V]
  "zockrk": "offener Kreis (ein Pol)", // open loop (single pole)
  "1gc667u": "geschlossener Kreis G = #", // closed loop G = #
  "1rpzqpj": "GBW/G", // GBW/G
  "11y44iv": "Regelkreis-f_c", // loop f_c
  "1bumcs1": "Butterworth", // Butterworth
  "h0yf5z": "Bessel", // Bessel
  "1w29n2x": "Tschebyscheff # dB", // Chebyshev # dB
  "1d3vovd": "Antworten der Tiefpassfilter", // Low-pass filter responses
  "i3gxwe": "ein", // in
  "1bh3dy7": "aus", // out
  "5rr0mp": "R (beide)", // R (both)
  "izf7v1": "C₁ (Rückkopplung)", // C₁ (feedback)
  "13lndkf": "C₂ (gegen Masse)", // C₂ (to ground)
  "12bxua6": "Benötigtes GBW des OPV (≳ #·Q·f₀)", // Op-amp GBW needed (≳ #·Q·f₀)
  "hhm4vw": "Nächstliegende Werte aus E#/E# wählen. C#G/NP#-Kondensatoren verwenden, denn die Kapazität von X#R-Keramik driftet mit der Spannung.", // Pick the nearest E#/E# values. Use C#G/NP# capacitors, because ceramic X#R capacitance dri
  "13mxzwf": "Transimpedanz", // Transimpedance
  "1c1monk": "Rückkopplungskondensator C<sub>f</sub>", // Feedback capacitor C<sub>f</sub>
  "106npz7": "Signalbandbreite #/(#πR<sub>f</sub>C<sub>f</sub>)", // Signal bandwidth #/(#πR<sub>f</sub>C<sub>f</sub>)
  "1j1ddny": "Klingeln ohne Kompensation bei", // Uncompensated ringing at
  "1vq2ual": "Thermisches Rauschen von R<sub>f</sub> (Ausgang)", // R<sub>f</sub> thermal noise (output)
  "smcxkq": "Äquivalentes Eingangsstromrauschen", // Equivalent input current noise
  "1p7ao5b": "Größeres R<sub>f</sub> bringt mehr Verstärkung und weniger Stromrauschen (∝ #/√R<sub>f</sub>), aber weniger Bandbreite (∝ #/√R<sub>f</sub>). Bei hohen Frequenzen dominiert der Term e<sub>n</sub>·C<sub>d</sub> das Rauschen.", // Higher R<sub>f</sub> gives more gain and less current noise (∝ #/√R<sub>f</sub>), but less
  "mm2o92": "Die α-Regel für einen gezähmten PID", // The α-rule for a tamed PID
  "1n9224z": "Oberhalb seiner Aufhängungsfrequenz sieht ein Positioniertisch wie eine reine Masse mit −180° Phase aus. Ein PID-Regler bringt um die Durchtrittsfrequenz Phasenvorhalt mit einem Differenzierer, der durch einen Tiefpass „gezähmt“ wird, plus einem Integrator, der nur bei tiefen Frequenzen wirkt. Das Buch legt diese Eckfrequenzen um den Faktor α ≈ 3 auseinander:", // Above its suspension frequency a positioning stage looks like a pure mass with −180° phase
  "93mezq": "Mit α = 3 beträgt der Phasenvorhalt bei der Durchtrittsfrequenz etwa 53° vor den Verlusten durch Integrator und Verzögerung. Ein größeres α erkauft Reserve mit weniger Verstärkung bei tiefen Frequenzen. Ein kleineres α bewirkt das Gegenteil. Eine Verzögerung T<sub>d</sub> kostet 360·f<sub>c</sub>·T<sub>d</sub> Grad.", // With α = 3 the phase lead at crossover is about 53° before integrator and delay losses. Ra
  "16uhcgz": "Entwurfsschritte des Buches (4.4.8), gekürzt", // Book design steps (4.4.8), condensed
  "1mn5dt0": "<b>P:</b> Leiten Sie die minimale Kreisverstärkung aus der zulässigen Empfindlichkeit bei den Störfrequenzen ab. Das ergibt die erste Durchtrittsfrequenz f<sub>c,1</sub>.", // <b>P:</b> derive the minimum loop gain from the allowed sensitivity at the disturbance fre
  "1alblmp": "<b>D:</b> Beginnen Sie das Differenzieren bei f<sub>d</sub> ≈ 0,6·f<sub>c,1</sub> und beenden Sie es bei f<sub>t</sub> = 10·f<sub>d</sub>. Die Durchtrittsfrequenz wandert dann nach f<sub>c,2</sub> ≈ 3·f<sub>d</sub>.", // <b>D:</b> start differentiating at f<sub>d</sub> ≈ 0.6·f<sub>c,1</sub> and stop at f<sub>t
  "y6chnm": "<b>I:</b> Integrieren Sie unterhalb von f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0,1·f<sub>c,2</sub>.", // <b>I:</b> integrate below f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0.1·f<sub>c,2</sub>.
  "ap7sw2": "<b>Optimieren:</b> Verschieben Sie den ganzen Regelkreis gegenüber den Anforderungen nach links oder rechts. Dann mit α, Kerbfiltern und Tiefpässen formen.", // <b>Optimise:</b> shift the whole loop left or right against the requirements. Then loop-sh
  "gs23em": "Die Ergebnisse lesen", // Reading the results
  "1jmvoi0": "Ziel: Phasenreserve 35–50°, Amplitudenreserve über 6 dB und maximale Empfindlichkeit |S|<sub>max</sub> unter 6 dB (Betragsreserve über 0,5).", // Aim for a phase margin of 35–50°, a gain margin above 6 dB, and a peak sensitivity |S|<sub
  "10tjx44": "Der Wasserbetteffekt: S bei tiefen Frequenzen zu senken, hebt es nahe der Durchtrittsfrequenz an.", // The waterbed effect: suppressing S at low frequency raises it near crossover.
  "1h7xs9q": "Bedingte Stabilität: Mit Integrator und Masse gibt es drei Integratoren. Ein Verstärkungsabfall um etwa das 10-Fache macht den Kreis ebenfalls instabil.", // Conditional stability: with integrator and a mass there are three integrators. A gain drop
  "kkij6x": "Viele Moden: die Modalsumme", // Many modes: the modal sum
  "1flidi1": "Ein realer Tisch hat mehr als eine Resonanz. Abschnitt 3.3 schreibt seine Antwort am Aktor als Starrkörper plus einen Masse-Feder-Term pro Eigenmode, jeweils mit seiner effektiven modalen Masse M<sub>eff</sub>. Der modale Streckenbaukasten nutzt genau diese Summe, so dass Sie Moden aus einem FE-Modell oder einem Modaltest eingeben können.", // A real stage has more than one resonance. Section 3.3 writes its response at the actuator 
  "1if6kln": "Eine Mode in Phase mit dem Starrkörper (positives M<sub>eff</sub>) ergibt eine Resonanz nach einer Antiresonanz: leicht zu regeln. Eine Mode in Gegenphase (negatives M<sub>eff</sub>) ergibt eine Resonanz ohne vorherige Antiresonanz und einen Phasenabfall um 360°: Halten Sie die Durchtrittsfrequenz deutlich darunter.", // A mode in phase with the rigid body (positive M<sub>eff</sub>) gives a resonance after an 
  "1qw48fj": "Von s nach z", // From s to z
  "1td7f2k": "Die Tustin-Transformation (bilinear) bildet s → K(z−1)/(z+1) ab. Mit Vorverzerrung bei f<sub>c</sub> stimmt der diskrete Regler bei der Durchtrittsfrequenz exakt mit dem kontinuierlichen überein. Halten Sie f<sub>s</sub> mindestens beim 10-Fachen von f<sub>c</sub> (besser 20–40-fach) und addieren Sie eine halbe Abtastperiode (Halteglied) plus Rechenzeit zur Verzögerung im Regelkreis.", // The Tustin (bilinear) transform maps s → K(z−1)/(z+1). With prewarping at f<sub>c</sub> th
  "da5ltq": "Für die Umsetzung wird das Filter in Abschnitte zweiter Ordnung aufgeteilt. Ein Polynom hoher Ordnung mit Polen nahe z = 1 verliert schnell an Genauigkeit, wenn seine Koeffizienten gerundet werden; eine Kaskade von Biquads nicht. Die Festkomma-Option rundet jeden Koeffizienten auf die gewählte Wortlänge, zeigt die Auswirkung auf die Antwort und hält einen Integratorpol exakt bei z = 1.", // For the implementation, the filter is split into second-order sections. One high-order pol
  "78jstw": "Buch: 4.5 (Z-Bereich, Tustin), 4.3.1 (Empfindlichkeitsfunktionen), 4.3.2 (Stabilitätsreserven), 4.4.2 (federgelagerte Masse), 4.4.7 (Loop-Shaping, α, Kerbfilter), 4.4.8 (Entwurfsschritte).", // Book: 4.5 (Z-domain, Tustin), 4.3.1 (sensitivity functions), 4.3.2 (stability margins), 4.
  "1wa9fvs": "Modaler Streckenbaukasten", // Modal plant builder
  "1ywyr0b": "Die Strecke ist der Starrkörper (bewegte Masse m, Aufhängung k, ζ oben) plus eine Zeile pro Eigenmode: <code>f [Hz], ζ, M_eff [kg]</code>. M<sub>eff</sub> ist die effektive modale Masse an Aktor und Sensor (Abschnitt 3.3, Gl. 3.97). Ein kleines M<sub>eff</sub> bedeutet eine starke Mode. Ein negatives M<sub>eff</sub> setzt die Mode in Gegenphase zum Starrkörper, wie bei einem nicht kollokierten Sensor. Bis zu 8 Moden.", // The plant is the rigid body (moving mass m, suspension k, ζ above) plus one row per eigenm
  "12r543u": "Gemessener Frequenzgang", // Measured frequency response
  "gubrbw": "Fügen Sie eine Zeile pro Frequenz ein: <code>f [Hz], Betrag, Phase [Grad]</code>, getrennt durch Kommas, Tabs oder Leerzeichen. Verwenden Sie die Strecke vom Aktoreingang zum Sensorausgang, in m/N (oder eigenen konsistenten Einheiten). Zeilen, die mit # beginnen, werden ignoriert. Die Daten bleiben in diesem Browser.", // Paste one row per frequency: <code>f [Hz], magnitude, phase [deg]</code>, separated by com
  "1jx5bvi": "Betrag in dB", // Magnitude in dB
  "1haenuq": "Betrag linear", // Magnitude linear
  "6jkp31": "Reglerkoeffizienten", // Controller coefficients
  "1uom25b": "Digitale Umsetzung (Tustin)", // Digital implementation (Tustin)
  "64ciqk": "Phasenreserve #° · |S|max # dB", // phase margin #° · |S|max # dB
  "quoqe": "Stabil", // Stable
  "qa2rw6": "Reihenform", // series form
  "ezgnkb": "bedingt stabil · #", // conditionally stable · #
  "jky36t": "Offener Kreis L = C·G, Regler C und Strecke G", // Open loop L = C·G, controller C and plant G
  "1ez9ov1": "Empfindlichkeit S und komplementäre Empfindlichkeit T", // Sensitivity S and complementary sensitivity T
  "1xbvid5": "Betrag [dB]", // Magnitude [dB]
  "fp8k6i": "Nyquist von L nahe #", // Nyquist of L near #
  "7eg2dg": "Kreis |S| = # dB", // |S| = # dB circle
  "mfmazt": "Einheitskreis", // unit circle
  "5etmp1": "Sollwertsprungantwort (Überschwingen # %)", // Reference step response (overshoot # %)
  "og2xid": "Position y", // position y
  "9fp8lh": "Kraftstörung auf Position: offener gegenüber geschlossenem Kreis", // Force disturbance to position: open loop vs. closed loop
  "dhmuty": "Nachgiebigkeit [m/N]", // Compliance [m/N]
  "qeeik3": "G (ohne Regelung)", // G (no control)
  "ea748": "G·S (Servo)", // G·S (servo)
  "c75rso": "Größe", // Quantity
  "1m2g8kq": "Wert", // Value
  "1az3v8k": "Bedeutung", // Meaning
  "1azdhu1": "k<sub>p</sub> (Reihe)", // k<sub>p</sub> (series)
  "10a8wy4": "Verstärkung der obigen Reihenform", // Gain of the series form above
  "159nv33": "k<sub>p</sub> (parallel)", // k<sub>p</sub> (parallel)
  "dhow9y": "k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)", // k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)
  "o1rczz": "k<sub>d</sub>", // k<sub>d</sub>
  "1ja290n": "k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>", // k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>
  "f2adv8": "k<sub>i</sub>", // k<sub>i</sub>
  "1u6pxwh": "k<sub>p</sub>·ω<sub>i</sub>", // k<sub>p</sub>·ω<sub>i</sub>
  "xlp8hq": "Zeitkonstanten von Differenzierer und Zähmung", // Differentiator and taming time constants
  "1gbztah": "Pole des geschlossenen Kreises", // Closed-loop poles
  "1eqh9t0": "Größter normierter Realteil # (negativ = stabil). Die Verzögerung wird als Padé #. Ordnung modelliert.", // Max normalised real part # (negative = stable). The delay is modelled as a #nd-order Padé.
  "h8dk0j": "Spitzenkraft, Einheitssprung", // Peak force, unit step
  "3vijaj": "Reglerausgang pro Meter Sprung. Für große Bewegungen Vorsteuerung verwenden.", // Controller output per metre of step. Use feedforward for large moves.
  "17io2do": "Reglerordnung #. Bei f<sub>c</sub> weicht das diskrete Filter um #e# dB und #e#° vom kontinuierlichen ab. Im realen Kreis fügt ein Halteglied nullter Ordnung bei f<sub>c</sub> etwa #° mehr Nacheilung hinzu (eine halbe Abtastperiode); nehmen Sie das in die Verzögerung oben auf.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "10lp5xd": "kontinuierlich C(s)", // continuous C(s)
  "1dlb790": "diskret C(z)", // discrete C(z)
  "2c1xdu": "Regler: kontinuierlich gegenüber Tustin bei #", // Controller: continuous vs. Tustin at #
  "1bd79t9": "b<sub>i</sub> (Zähler)", // b<sub>i</sub> (numerator)
  "1d5k9td": "a<sub>i</sub> (Nenner)", // a<sub>i</sub> (denominator)
  "1on40b8": "Direktform: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. Pole nahe z = # machen diese Koeffizienten rundungsempfindlich, daher nutzt der Export Abschnitte zweiter Ordnung, sofern Sie nicht die Direktform wählen.", // Direct form: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. Poles n
  "1hd2qof": "Abschnitte zweiter Ordnung (in dieser Reihenfolge ausführen)", // Second-order sections (run in this order)
  "y4psuv": "Polradius", // Pole radius
  "e7m88k": "Bisherige Spitzenverstärkung", // Peak gain so far
  "18m3j5e": "# (Integrator)", // # (integrator)
  "1kocah5": "# Gesamtverstärkung, nach dem letzten Abschnitt angewendet", // # overall gain, applied after the last section
  "1my4vqv": "Pole werden mit ihren nächstgelegenen Nullstellen gepaart, und die Abschnitte mit Polen am nächsten bei z = # laufen zuletzt, wie für geringes Rundungsrauschen üblich. „Bisherige Spitzenverstärkung“ ist die größte Verstärkung vom Eingang bis zum Ausgang dieses Abschnitts zwischen f<sub>c</sub>/# und f<sub>s</sub>/#: Sie zeigt die Aussteuerreserve, die jede Stufe braucht.", // Poles are paired with their nearest zeros and the sections with poles closest to z = # run
  "114l631": "INSTABIL", // UNSTABLE
  "49jnvl": "# Durchgänge durch # dB", // # crossings of # dB
  "c0cnn1": "ungünstigster Fall, @ #", // worst case, @ #
  "13pudlw": "Sollwertsprungantwort (Überschwingen #e+# %)", // Reference step response (overshoot #e+# %)
  "1wuj8pg": "unten einen Frequenzgang einfügen", // paste an FRF below
  "y1y3f2": "Keine Daten", // No data
  "e2q44o": "nicht bedingt stabil", // not conditionally stable
  "1c6lasb": "keine", // none
  "17xi1wo": "Reglerordnung #. Bei f<sub>c</sub> weicht das diskrete Filter um # dB und #° vom kontinuierlichen ab. Im realen Kreis fügt ein Halteglied nullter Ordnung bei f<sub>c</sub> etwa #° mehr Nacheilung hinzu (eine halbe Abtastperiode); nehmen Sie das in die Verzögerung oben auf.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "tqotr2": "#-Bit-Koeffizienten", // #-bit coefficients
  "1wjuh3": "Q-Format", // Q format
  "on9hgv": "Q# (Integrator)", // Q# (integrator)
  "j6sbv4": "# (Q#) Gesamtverstärkung, nach dem letzten Abschnitt angewendet", // # (Q#) overall gain, applied after the last section
  "hofvbx": "<b>#-Bit-Koeffizienten:</b> Bei f<sub>c</sub> ändert sich die Antwort um #e# dB und #e#°. Größte Abweichung #e# dB bei # (von f<sub>c</sub>/# bis f<sub>s</sub>/#). Alle quantisierten Pole bleiben im Einheitskreis; ein Integratorpol bleibt exakt bei z = #.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by #e# dB and #e#°. Large
  "196megi": "# (# × #^#) Gesamtverstärkung, nach dem letzten Abschnitt angewendet", // # (# × #^#) overall gain, applied after the last section
  "cm61mt": "<b>#-Bit-Koeffizienten:</b> Bei f<sub>c</sub> ändert sich die Antwort um # dB und #°. Größte Abweichung # dB bei # (von f<sub>c</sub>/# bis f<sub>s</sub>/#). Alle quantisierten Pole bleiben im Einheitskreis; ein Integratorpol bleibt exakt bei z = #.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by # dB and #°. Largest d
  "vnmzgk": "Eine spannungsgesteuerte Feder", // A voltage-controlled spring
  "1qafjqx": "Jede Keramikschicht dehnt sich um d₃₃·V. Das Stapeln von n Schichten vervielfacht den Hub, während die Steifigkeit die eines massiven Stabes bleibt. Gegen eine externe Feder verliert der Stapel Hub im Verhältnis der Steifigkeiten. Die Lastgerade verläuft vom freien Hub (keine Kraft) zur Blockierkraft (keine Bewegung).", // Each ceramic layer expands by d₃₃·V. Stacking n layers multiplies the stroke, while the st
  "tohe2m": "Hysterese (10–15 %) und Kriechen machen die Spannungssteuerung im offenen Kreis ungenau. Ladungssteuerung verringert die Hysterese etwa um das 5-Fache. Regelung mit Positionssensor beseitigt sie.", // Hysteresis (10–15 %) and creep make open-loop voltage control inaccurate. Charge control c
  "1lpfq0v": "Keramik ist zugschwach. Den Stapel vorspannen und Scher- und Biegebelastung mit Festkörperführungen fernhalten.", // Ceramic is weak in tension. Preload the stack and keep shear and bending off it with flexu
  "1o0prp6": "Mechanische Übersetzung (Hebel, Festkörpergelenke) tauscht Steifigkeit gegen Hub mit dem Quadrat des Hebelverhältnisses.", // Mechanical amplification (levers, flexure hinges) trades stiffness for stroke by the lever
  "rnxd0v": "Die nutzbare Bandbreite im geschlossenen Kreis ist ein Bruchteil von f₀. Die Stromgrenze begrenzt die Frequenz bei vollem Hub oft viel tiefer.", // Usable bandwidth in closed loop is a fraction of f₀. The current limit often caps full-str
  "1im02ra": "Buch: 5.5.1–5.5.5 (Piezoelektrizität, Wandlermodelle, Nichtlinearität, mechanische und elektrische Aspekte), 4.4.5 (PID-Regelung eines Piezos).", // Book: 5.5.1–5.5.5 (piezoelectricity, transducer models, non-linearity, mechanical and elec
  "wcrwyb": "freier Hub # · # %", // free stroke # · # %
  "1cz3la9": "Dehnung # ‰", // strain # ‰
  "1g1ol5t": "Ladung # µC", // charge # µC
  "gwoq7q": "Stapelmasse # g", // stack mass # g
  "17gpa6n": "Lastgerade: Kraft über Hub", // Load line: force vs stroke
  "1032bh6": "Hub [m]", // Stroke [m]
  "1kng244": "Piezo bei V_max", // piezo at V_max
  "an6x98": "Lastfeder k_L", // load spring k_L
  "1i19oqu": "Piezo bei V_max/#", // piezo at V_max/#
  "pvci8t": "Max. sinusförmiger Hub (Spitze–Spitze) über der Frequenz", // Max sinusoidal stroke (peak-to-peak) vs frequency
  "p6867f": "Hub Spitze–Spitze [m]", // Stroke p-p [m]
  "19hc2gf": "strombegrenzter Hub", // current-limited stroke
  "1g00k3h": "Stromgrenze", // current limit
  "u1jp9l": "Ladung # mC", // charge # mC
  "i86qqb": "Lokale Wärmequelle auf einer Platte", // Local heat source on a plate
  "9ra9pf": "Wärme auf einer Platte", // Heat on a plate
  "18tsyp8": "2-D-Temperaturfeld um eine lokale Wärmequelle, Drift zwischen zwei Punkten, Wärmeabgabe an die Luft und instationäre Biegung, wenn eine Seite erwärmt wird.", // 2-D temperature field around a local heat source, drift between two points, heat lost to t
  "1v7htwu": "Ein Motor, ein Sensorkopf oder ein Verstärker auf einer Grundplatte erzeugt eine warme Stelle. Die Platte dehnt sich dort am meisten, sodass der Abstand zweier Punkte auf der Platte um einen Betrag driftet, der von ihrer Lage abhängt. Wird eine Seite erwärmt, biegt sich die Platte außerdem, zuerst stark und dann weniger, wenn die Wärme durchdringt. Platzieren Sie Quelle und Messpunkte und sehen Sie, was sich wie schnell bewegt.", // A motor, a sensor head or an amplifier on a base plate makes a warm spot. The plate grows 
  "1702v8j": "Platte", // Plate
  "re1651": "Länge x", // Length x
  "ub5wik": "Breite y", // Width y
  "1l8hu45": "Dicke", // Thickness
  "1q4a202": "Wärmeübergang an Luft h (je Seite)", // Heat transfer to air h (each face)
  "xgdpyw": "Wärme der Quelle", // Heat of the source
  "ereddv": "Lokale Wärmequelle", // Local heat source
  "15awhob": "Lage der Quelle x", // Source position x
  "150wvzc": "Lage der Quelle y", // Source position y
  "1ph1sp5": "Größe der Quelle (quadratisch)", // Source size (square)
  "sy1ofx": "Bezugspunkt A, x", // Reference point A, x
  "1n6em0i": "Messpunkte", // Measurement points
  "so22qy": "Bezugspunkt A, y", // Reference point A, y
  "1uqcvt5": "Sensorpunkt B, x", // Sensor point B, x
  "1ugda46": "Sensorpunkt B, y", // Sensor point B, y
  "qoilfl": "Wärmestrom in eine Seite", // Heat flux into one face
  "1ga9uum": "Strahlung, eine Lampe oder eine Heizmatte", // radiation, a lamp or a heater mat
  "rxe4wy": "Erwärmung einer Seite (Biegung)", // Heating one face (bending)
  "vki4me": "Andere Seite", // Other face
  "mggxkn": "Isoliert (die Platte erwärmt sich)", // Insulated (the plate warms up)
  "1sg2s0m": "Auf Umgebungstemperatur gehalten (gekühlte Platte)", // Held at ambient (cooled plate)
  "1pc8t51": "Lagerung entlang x", // Support along x
  "ioz0xv": "An einem Ende eingespannt (Kragarm)", // Clamped at one end (cantilever)
  "1wlrj7g": "Aluminium-Grundplatte, 5-W-Motor nahe einer Ecke", // Aluminium base plate, 5 W motor near a corner
  "19ip9bt": "Dieselbe Platte aus Edelstahl", // Same plate in stainless steel
  "mb2un5": "Granittisch, 2-W-Sensorkopf in der Mitte", // Granite table, 2 W sensor head in the middle
  "1nfnthg": "SiSiC-Aufnahme, 0,5-W-Hotspot, 20 W/m² von oben", // SiSiC chuck, 0.5 W hot spot, 20 W/m² on top
  "1aqgmyj": "Wohin die Wärme geht", // Where the heat goes
  "13v2t3r": "Die Wärme einer lokalen Quelle breitet sich durch die Platte zu den Rändern aus, die der Rahmen auf Umgebungstemperatur hält, und verlässt die Platte über beide Seiten an die Luft. Die Temperatur ist an der Quelle am höchsten und fällt über eine Strecke ab, die vom Verhältnis der Wärmeleitung in der Platte zum Verlust an die Luft abhängt. Eine dicke Platte aus einem guten Leiter verteilt die Wärme weit und hält die Spitze niedrig. Eine dünne Platte aus einem schlechten Leiter bekommt eine heiße, lokale Stelle.", // The heat of a local source spreads through the plate to the edges, which the frame keeps a
  "255jxh": "Drift zwischen zwei Punkten", // Drift between two points
  "1u45cc8": "Ein Teil, das sich frei ausdehnen kann, wächst um α mal der entlang der Linie zwischen zwei Punkten integrierten Temperatur. Zwei Punkte nahe der Quelle driften viel stärker auseinander als zwei Punkte im gleichen Abstand auf der kalten Seite. Legen Sie Bezugspunkt und Sensor so, dass die Linie zwischen ihnen von der Wärme fernbleibt, oder symmetrisch auf beide Seiten, wenn nur ihre Summe zählt.", // A part that is free to expand grows by α times the temperature integrated along the line b
  "1l2mfeo": "Biegung, wenn eine Seite erwärmt wird", // Bending when one face is heated
  "yhw0gv": "Wärme, die in eine Seite eintritt, macht diese Seite wärmer als die andere; sie dehnt sich stärker, und die Platte biegt sich. Wird die andere Seite gekühlt, bleibt eine stationäre Temperaturdifferenz und die Platte bleibt gebogen. Ist die andere Seite isoliert, erwärmt sich die Platte als Ganzes weiter, aber die Krümmung pendelt sich auf die Hälfte des gekühlten Wertes ein. In beiden Fällen hängt die Krümmung nicht von der Dicke ab, nur vom Wärmestrom und von α/λ.", // Heat entering one face makes that face warmer than the other, so it expands more and the p
  "1rmyhri": "Verteilen Sie die Wärme, bevor sie den Messrahmen erreicht: Ein Wärmespreizer aus Kupfer oder Aluminium unter einem Motor senkt die Spitzentemperatur und die lokale Drift.", // Spread the heat before it reaches the metrology frame: a copper or aluminium heat spreader
  "fjqf6": "Thermische Drift in einer Platte ist ein lokaler Effekt. Halten Sie Wärmequellen von der Linie zwischen Bezugspunkt und Sensor fern.", // Thermal drift in a plate is a local effect. Keep heat sources away from the line between t
  "1w9smj2": "Die Biegung durch Erwärmung einer Seite skaliert mit α/λ, wie die Drift durch eine Wärmelast. SiSiC und Aluminium biegen sich beim gleichen Wärmestrom weniger als Edelstahl oder Granit.", // Bending from heating one face scales with α/λ, as the drift from a heat load does. SiSiC a
  "lumi60": "Die Zeitkonstante wächst mit dem Quadrat der Plattengröße: Große Granittische brauchen nach einer Änderung der Wärmelast Stunden, um sich einzupendeln.", // The time constant grows with the square of the plate size: large granite tables take hours
  "d62492": "Buch: 8.1.7 (thermische Störungen), 9.5.1.1 (thermische Effekte in Wafer-Scannern). Lösungen: klassische Wärmeleitungstheorie (doppelte Fourierreihe; instationäre 1-D-Wärmeleitung).", // Book: 8.1.7 (thermal disturbances), 9.5.1.1 (thermal effects in wafer scanners). Solutions
  "1y74yso": "Temperaturanstieg in der Platte (stationär)", // Temperature rise in the plate (steady state)
  "1yacoy8": "Drift zwischen A und B", // Drift between A and B
  "1ueirou": "stationär · # Abstand · mittlerer Anstieg #", // steady state · # apart · mean rise #
  "czqvfd": "Maximaler Temperaturanstieg", // Peak temperature rise
  "1md11bo": "an der Quelle", // at the source
  "d6at2": "Temperatur bei A und B", // Temperature at A and B
  "qqokis": "Zeitkonstante der Platte", // Plate time constant
  "10a14uj": "langsamste Mode der Platte", // slowest mode of the plate
  "1wpxr1r": "Wärmeabgabe an die Luft", // Heat lost to the air
  "bkaxd5": "der Rest fließt zu den Rändern", // the rest flows to the edges
  "18h616d": "Durchbiegung in der Mitte", // Bow at mid-span
  "pvxdee": "Erwärmung einer Seite · Krümmung # #/m", // heating one face · curvature # #/m
  "hqavi9": "Zeitkonstante der Biegung", // Bending time constant
  "1mvg0y5": "über die Dicke · die Platte erwärmt sich um # pro Stunde", // through the thickness · the plate warms # per hour
  "xktxnc": "Drift A–B nach Einschalten von #", // Drift A–B after switching on #
  "184ehim": "Zeit [min]", // Time [min]
  "3ffj9m": "stationär", // steady state
  "1jhvg3w": "Biegung, nachdem #/m² auf eine Seite einwirken", // Bending after #/m² starts on one face
  "35l6pm": "Durchbiegung in der Mitte [m]", // Bow at mid-span [m]
  "1rrppfr": "andere Seite isoliert", // other face insulated
  "1df2o7a": "andere Seite gekühlt", // other face cooled
  "1o6fyge": "Zeit [h]", // Time [h]
  "1tdihz": "über die Dicke", // through the thickness
  "1t5gi7i": "Auslenkung am Ende [m]", // Deflection at the end [m]
  "1aycqdi": "Das Schalten filtern, nicht das Signal", // Filter the switching, not the signal
  "1bzsbj": "Die Brücke erzeugt eine Rechteckspannung, deren Mittelwert dem Sollwert folgt. Das LC-Filter lässt den niederfrequenten Mittelwert durch und dämpft die Schaltfrequenz etwa um (f₀/f<sub>sw</sub>)². Die Dämpfung des Filters kommt von seiner Last. Eine Tauchspule wirkt bei tiefen Frequenzen ohmsch, nahe f₀ aber fast rein induktiv. Dadurch bleibt das Filter nahezu ungedämpft. Ein Serien-RC-Glied (Zobel) am Ausgang gibt ihm oberhalb von etwa 1 kHz eine ohmsche Last, ohne bei Gleichstrom Leistung zu verbrauchen.", // The bridge produces a square wave whose average follows the command. The LC filter passes 
  "6ptp6t": "Präzisionsantriebe bevorzugen Stromregelung (hohe Ausgangsimpedanz). Dann kann die Dämpfung durch die Gegen-EMK keine Bodenschwingungen in den Tisch leiten, wie im Lorentz-Modul beschrieben.", // Precision drives prefer current control (a high output impedance). Then back-EMF damping c
  "j6iv93": "f₀ etwa 10-fach über der Bandbreite des Stromregelkreises halten und f<sub>sw</sub> mindestens 10-fach über f₀.", // Keep f₀ about 10× above the current-loop bandwidth and f<sub>sw</sub> at least 10× above f
  "2s4o1j": "Der Zobel-Widerstand sieht die Welligkeitsspannung. Prüfen Sie seine Leistung bei f<sub>sw</sub>.", // The Zobel resistor sees the ripple voltage. Check its power at f<sub>sw</sub>.
  "13w1s99": "Bei einem Piezo ist die Last kapazitiv und addiert sich zu C. Er braucht trotzdem ein Dämpfungsnetzwerk und manchmal eine Serieninduktivität.", // For a piezo the load is capacitive and adds to C. It still needs a damping network, and so
  "3qe4nt": "Resonante Stufen (Abschnitt 6.3.3) schalten bei Nullspannung. Das beseitigt den Großteil der Schaltverluste und der EMV-Störungen.", // Resonant-mode stages (Section 6.3.3) switch at zero voltage. That removes most switching l
  "lwd5s1": "Buch: 6.3.1 (Anforderungen an Aktorantriebe), 6.3.2 (Schaltverstärker, Energiefluss, H-Brücke, Ausgangsfilter), 6.3.3 (resonante Verstärker).", // Book: 6.3.1 (actuator drive requirements), 6.3.2 (switched-mode amplifiers, energy flow, H
  "1pxsbrp": "Aufteilung der Verluste", // Loss breakdown
  "19xvero": "bei # · mit Dämpfungsnetzwerk", // at # · with damping network
  "1c7qfzq": "# % des Spitzenlaststroms", // # % of peak load current
  "1vwk9x0": "Spitze–Spitze, ca.", // p-p, approx.
  "hv00ns": "Last #", // load #
  "12dby2k": "nötig ≥ # + L·dI/dt + EMK", // need ≥ # + L·dI/dt + EMF
  "1tof6qj": "mit Zobel", // with Zobel
  "hqqig3": "ohne", // without
  "12ouycg": "Ausgangsfilter V_aus / V_Brücke", // Output filter V_out / V_bridge
  "1e6ifpw": "Lastimpedanz, die das Filter sieht", // Load impedance seen by the filter
  "nzrrc4": "nur Aktor", // actuator only
  "1uzxt47": "√(L/C): kritische Last", // √(L/C): critical load
  "7rwfgs": "Die Verluste sind Schätzwerte für hartes Schalten. Gate-Treiber-, Dioden-Sperrverzögerungs- und Kernverluste der Drossel sind nicht enthalten.", // Losses are estimates for hard switching. Gate-drive, diode reverse-recovery and inductor c
  "1nwh46o": "bei # · ohne Dämpfungsnetzwerk", // at # · without damping network
  "t1yohj": "Woher diese Werte kommen", // Where these come from
  "1fxq4wb": "Die Empfindlichkeiten der Luftbrechzahl sind die üblichen Edlén-Näherungen bei 20 °C, 101,3 kPa und 50 % rF.", // Air-index sensitivities are the usual Edlén approximations near 20 °C, 101.3 kPa and 50 %R
  "vlfh8u": "Maßstabsachse", // scale axis
  "1tow7e0": "interessierender Punkt", // point of interest
  "1pusmo1": "Das Abbe-Prinzip: Legen Sie den Maßstab in eine Linie mit dem interessierenden Punkt. Sonst kostet jedes µrad Führungstaumeln d·µrad.", // The Abbe principle: put the scale in line with the point of interest. Otherwise every µrad
  "11epbvv": "Viele High-End-Tische messen mit Interferometern in der Ebene des Werkstücks und erfassen zusätzlich die Drehung, um den Rest zu korrigieren.", // Many high-end stages measure in the plane of the work with interferometers, and add rotati
  "jeji4w": "Die Brechzahl der Luft ist eine Hauptfehlerquelle bei langen Interferometerwegen. Den Totweg verkürzen, die Luft konditionieren oder Vakuum verwenden.", // Air refractive index is a major error source for long interferometer paths. Shorten dead p
  "pvz38n": "Buch: 8.7.3.1 (Abbe-Fehler), 8.5.2 (kapazitive Sensoren), 8.7.2 (Laserinterferometer und Unsicherheit), 8.1.7.2 (elektronisches Rauschen), 7.4.4 (NA und Schärfentiefe).", // Book: 8.7.3.1 (Abbe error), 8.5.2 (capacitive sensors), 8.7.2 (laser interferometers and u
  "1daoyau": "Fehler = d·tan θ", // Error = d·tan θ
  "gimbuy": "Pro µrad Kippung", // Per µrad of tilt
  "agb2by": "Den Versatz d verringern oder die Drehung messen und korrigieren.", // Reduce the offset d or measure the rotation and correct for it.
  "1de6zrk": "Kosinusfehler", // Cosine error
  "1gf13zf": "Fehler = L(# − cos φ)", // Error = L(# − cos φ)
  "17qd4ql": "Relativ", // Relative
  "hu95ay": "Zweiter Ordnung im Winkel, daher reicht eine Ausrichtung auf # oft aus.", // Second order in angle, so alignment to # is often enough.
  "19vks6v": "ΔT für #", // ΔT for #
  "4pjtu": "Empfindlichkeit dC/dd", // Sensitivity dC/dd
  "1sn6mfl": "Pro nm", // Per nm
  "1vpbnrk": "Änderungen im Femtofaradbereich: Schutzringe und kurze geschirmte Kabel verwenden.", // Femtofarad-level changes: use guard rings and short shielded cables.
  "1cj3d7z": "Auflösung", // Resolution
  "1kjfows": "Δn der Luft", // Δn of air
  "9cgv90": "Fehler im Luftweg", // Air path error
  "1o339zv": "Streifenperiode", // Fringe period
  "cgjakb": "RMS-Spannung", // RMS voltage
  "1khe3mw": "Stromrauschen", // Current noise
  "nn2rwr": "Rayleigh-Grenze", // Rayleigh limit
  "oxb58w": "Schärfentiefe ±", // Depth of focus ±
  "mxrniw": "Blendenzahl ≈ #/(#NA)", // f-number ≈ #/(#NA)
  "1l01i5d": "Die Energie im Spalt zieht das Eisen an", // Energy in the gap pulls the iron in
  "8ndrtk": "Fast die gesamte magnetische Energie sitzt im Luftspalt, weil Eisen eine viel kleinere Reluktanz hat. Die Kraft ist die Änderung dieser Energie mit der Spaltlänge. Schließt sich der Spalt, sinkt die Reluktanz und der Fluss steigt beim gleichen Strom. Die Kraft steigt daher, wenn sich der Spalt schließt: eine negative Steifigkeit.", // Almost all magnetic energy sits in the air gap, because iron has a much lower reluctance. 
  "15xeyzh": "Linearisierung mit einem Permanentmagneten", // Linearising with a permanent magnet
  "qpk07f": "In einem doppelseitigen Aktor liefert ein Permanentmagnet einen Vormagnetisierungsfluss B₀ in beide Spalte, und die Spule addiert +B<sub>c</sub> auf einer Seite und −B<sub>c</sub> auf der anderen. Die quadratischen Terme heben sich auf, und die Kraft wird linear im Strom. Die Vormagnetisierung erzeugt trotzdem eine negative Steifigkeit, die stabilisiert werden muss.", // In a double-sided actuator a permanent magnet supplies a bias flux B₀ to both gaps, and th
  "11jthn9": "Die Flussdichte im Spalt unter etwa 1,2–1,5 T halten, um Eisensättigung und Hysterese zu vermeiden.", // Keep the gap B below about 1.2–1.5 T to stay clear of iron saturation and hysteresis.
  "1wanbkz": "Der Regler muss eine positive Steifigkeit über k<sub>neg</sub> liefern. Deshalb braucht die P-Regelung eines Magnetlagers eine Mindestverstärkung (Abschnitt 4.4.6).", // The controller must provide positive stiffness above k<sub>neg</sub>. That is why P-contro
  "yhepgj": "Blechen oder Ferrit- bzw. SMC-Kerne verwenden, um Wirbelströme bei hohen Frequenzen zu verringern.", // Laminate or use ferrite or SMC cores to cut eddy currents at high frequency.
  "1dn49sy": "Für bessere Wiederholbarkeit den Fluss regeln (mit Hall-Sensor oder Messspule) statt des Stroms. Das ist aktive Linearisierung, Abschnitt 5.3.5.", // For better repeatability, control flux (with a Hall sensor or sense coil) instead of curre
  "1pqrr81": "Buch: 5.1.1 (Hopkinsonsches Gesetz), 5.3.2–5.3.5 (Reluktanzkraft, Hybridaktor, Magnetlager, Linearisierung).", // Book: 5.1.1 (Hopkinson's law), 5.3.2–5.3.5 (reluctance force, hybrid actuator, magnetic be
  "1siiuk8": "B = # mT im Spalt", // B = # mT in gap
  "1p4fpa9": "bei diesem Strom", // at this current
  "1ti1xkn": "linear: #/A", // linear: #/A
  "191kkqi": "Kraft über Strom", // Force vs current
  "8bofyt": "Strom [A]", // Current [A]
  "haqwv1": "Reluktanz F ∝ I²", // reluctance F ∝ I²
  "4lkhyi": "hybrid, linear", // hybrid, linear
  "1w5lbih": "Sättigung", // saturation
  "1u43pwn": "Kraft über Spalt bei festem Strom", // Force vs gap at fixed current
  "1ft16ls": "Spalt [m]", // Gap [m]
  "1kaylab": "nominal", // nominal
  "1954f8": "B₀ > # wählen", // set B₀ > #
  "6vgnen": "Zwei Wege, wie Wärme einen Rahmen bewegt", // Two ways heat moves a frame
  "61hnpo": "Eine <b>Wärmelast</b>, etwa eine Motorspule, ein Sensorkopf oder Elektronik, fließt durch das Teil dorthin, wo es gekühlt wird. Im stationären Zustand steigt die Temperatur linear entlang des Weges, und das Teil wächst um α mal der Fläche unter diesem Temperaturprofil. Dieses Wachstum hängt von α/λ ab, daher kann ein guter Leiter mit mäßigem α einen schlechten Leiter mit kleinem α schlagen. Eine <b>Änderung der Umgebung</b> erwärmt das ganze Teil. Es wächst um α·L·ΔT, geglättet durch seine konvektive Zeitkonstante: Dicke, schwere Teile in ruhender Luft folgen dem Raum nur langsam.", // A <b>heat load</b>, such as a motor coil, a sensor head or electronics, flows through the 
  "9a52jn": "T(x): linear im stationären Zustand", // T(x): linear in steady state
  "1scwzbv": "Bezug, T = T₀", // reference, T = T₀
  "gapne5": "Sensor / Wärmequelle", // sensor / heat source
  "abxdti": "Halten Sie Wärmequellen aus dem Messkreis heraus oder führen Sie die Wärme dort ab, wo sie eintritt (Wasserkühlung, Peltier), sodass P in der Formel oben nur der Rest ist.", // Keep heat sources out of the metrology loop, or remove the heat where it enters (water coo
  "1f9d53t": "Stationäre Drift durch eine Wärmelast skaliert mit α/λ. Vergleichen Sie die Spalte in der Tabelle: Aluminium und SiSiC sind trotz α oft besser als Edelstahl.", // Steady drift from a heat load scales with α/λ. Compare the column in the table: aluminium 
  "184bkxo": "Für langsame Raumänderungen ist ein schwerer, gut isolierter Rahmen ein Tiefpass. Bei schnellen Änderungen hilft nur ein kleines α.", // For slow room changes a heavy, well-insulated frame is a low-pass filter. For fast changes
  "1x8y2l9": "Eine Temperaturdifferenz über die Dicke biegt ein Teil: Eine Seite wächst mehr als die andere. Einige zehn Millikelvin über einen 20-mm-Stahlbalken kippen einen 300-mm-Kragarm bereits um Mikroradiant, die ein Abbe-Versatz in Positionsfehler umsetzt. Symmetrische Wärmewege vermeiden das.", // A temperature difference across the thickness bends a part: one side grows more than the o
  "1wvqtw4": "Platzieren Sie den Sensor im thermischen Zentrum (Abschnitt 8.5.2), dem Punkt, der sich bei Temperaturänderung nicht bewegt. Ein rückläufiges Teil aus einem zweiten Werkstoff mit α₁L₁ = α₂L₂ verschiebt es dorthin.", // Place the sensor at the thermal centre (Section 8.5.2), the point that does not move when 
  "ex5q08": "Ein Grad über einen 300-mm-Siliziumwafer verschiebt seinen Rand um etwa 400 nm (Abschnitt 9.5.1.1). Deshalb werden Wafer auf vielen kleinen Noppen gespannt.", // One degree over a 300 mm silicon wafer moves its edge by about 400 nm (Section 9.5.1.1). T
  "kcm2n": "Modell: ein homogener Stab, ein Ende auf fester Temperatur, Wärme tritt am anderen Ende ein; entlang der Seiten entweder kein Wärmeverlust (ungünstigster Fall) oder Konvektion an die Luft (Rippenmodell). Die Biegung setzt ein lineares Temperaturprofil über die Dicke und einen freien, unbelasteten Balken voraus. Die Antwort auf die Lufttemperatur nutzt eine konzentrierte konvektive Zeitkonstante (gültig, wenn λ groß gegenüber h mal der Dicke ist). Werkstoffdaten sind typische Werte bei Raumtemperatur: Prüfen Sie das Datenblatt Ihres Lieferanten.", // Model: a uniform bar, one end at a fixed temperature, heat entering the other end; along t
  "husxe7": "Buch: 8.1.7 (thermische Störungsursachen), 8.5.2 (thermisches Zentrum kapazitiver Sensoren), 9.5.1.1 (thermische Effekte in Wafer-Scannern). Lösung der Wärmeleitungsgleichung: klassische Wärmeleitungstheorie.", // Book: 8.1.7 (thermal root cause of disturbances), 8.5.2 (thermal centre of capacitive sens
  "afizp5": "Werkstoffvergleich für diese Geometrie und Last", // Material comparison for this geometry and load
  "1lqqwh5": "stationär · # über das Teil", // steady state · # across the part
  "iwlvzc": "α·L·ΔT, # ppm/K", // α·L·ΔT, # ppm/K
  "1hqre0h": "langsamste Mode des Wärmeflusses", // slowest mode of the heat flow
  "12p5yb7": "# pro Minute nach dem Einschalten", // # per minute after switch-on
  "ks6bi9": "Amplitude, # alle # min", // amplitude, # every # min
  "vcj8u3": "Krümmung # #/m · Kippung #", // curvature # #/m · tilt #
  "1e9tfmg": "legt das thermische Zentrum auf den Sensor (α₁L₁ = α₂L₂)", // puts the thermal centre at the sensor (α₁L₁ = α₂L₂)
  "1vs7gk6": "Drift nach Einschalten von #", // Drift after switching on #
  "1n6s6n": "Drift durch ±# Luftschwankungen", // Drift from ±# air swings
  "1eketzi": "Periode [min]", // Period [min]
  "b4p03v": "Amplitude δL [m]", // δL amplitude [m]
  "16o4lqc": "Periode", // period
  "13ypk7k": "Ihr Zyklus", // your cycle
  "eq57d1": "α [ppm/K]", // α [ppm/K]
  "1snbhdr": "α/λ [nm·m/W]", // α/λ [nm·m/W]
  "72f6pq": "Drift, Wärmelast", // Drift, heat load
  "4fc5on": "τ Wärmeleitung", // τ conduction
  "ht3n0e": "Drift pro K gleichmäßig", // Drift per K uniform
  "1sl2m1s": "Gleiche Länge, gleicher Querschnitt und gleiche Wärmelast für jeden Werkstoff. ★ = geringste Drift durch die Wärmelast.", // Same length, cross-section and heat load for every material. ★ = least drift from the heat
  "82o9kk": "stationär · #e+# über das Teil", // steady state · #e+# across the part
  "704w16": "stationär · # über das Teil · mit Seitenverlusten", // steady state · # across the part · with side losses
  "1euuw0r": "unpraktisch lang: einen Werkstoff mit größerem α wählen", // impractically long: choose a material with a larger α
  "1auvs2k": "Warum den Ruck begrenzen", // Why limit jerk
  "17s6ndi": "Ein Sprung in der Beschleunigung bedeutet einen Sprung in der Kraft. Dieser Sprung regt jede Mode von Maschine und Rahmen an. Die Ruckbegrenzung macht aus der Kraft Rampen, sodass weniger Energie die Resonanzfrequenzen erreicht. Die Bewegung wird etwas länger, das Einschwingen viel kürzer.", // A step in acceleration means a step in force. That step excites every mode of the machine 
  "3ordqa": "Bei kurzem Hub erreicht das Profil die Geschwindigkeitsgrenze nie (oder nicht einmal die Beschleunigungsgrenze). Das Werkzeug senkt dann die Spitzengeschwindigkeit per Bisektion, bis die Strecke passt.", // When the stroke is short, the profile never reaches the velocity limit (or even the accele
  "136xorq": "Die Vorsteuerung verringert den Servofehler um die Genauigkeit der Massenschätzung: Ein Massenfehler von 1 % überlässt 1 % der Kraft der Rückführung.", // Feedforward cuts the servo error by the accuracy of the mass estimate: a 1 % mass error le
  "1tgiej2": "Wählen Sie den Ruck so, dass die Ruckzeit t<sub>j</sub> länger als etwa 1/f₀ der dominanten Mode ist. Dann gelangt wenig Energie nach f₀.", // Choose the jerk so the jerk time t<sub>j</sub> is longer than about 1/f₀ of the dominant m
  "1y92d9b": "Die Wärme geht mit F²<sub>rms</sub>. Kürzere Verweilzeiten oder höhere Beschleunigungen erhöhen die Motorerwärmung schnell.", // Heat goes with F²<sub>rms</sub>. Shorter dwell times or higher accelerations raise motor h
  "1fuh4nl": "Input Shaping und adaptive (lernende) Vorsteuerung verfeinern das weiter (Abschnitt 4.2.2–4.2.3).", // Input shaping and adaptive (learning) feedforward refine this further (Section 4.2.2–4.2.3
  "1caqjc6": "Buch: 4.1.2 (Überblick Vorsteuerung), 4.2.1 (modellbasierte Vorsteuerung), 4.2.4 (Erzeugung von Trajektorienprofilen), 5.2.6 (Steilheit).", // Book: 4.1.2 (feedforward overview), 4.2.1 (model-based FF), 4.2.4 (trajectory profile gene
  "xy7916": "Zyklus inkl. Verweilzeit #", // cycle incl. dwell #
  "hj80cm": "Grenze erreicht", // limit reached
  "1c36irz": "Spitze #", // peak #
  "1quewx6": "Position", // Position
  "tkd2ga": "Ende", // end
  "1fof39u": "Geschwindigkeit", // Velocity
  "14tec5i": "Vorsteuerkraft m·a", // Feedforward force m·a
  "1heugnz": "Ruck", // Jerk
  "1yi1ahz": "Grenze nicht erreicht", // limit not reached
  "1s693mm": "Modalzerlegung in einem Bild", // Modal decomposition in one picture
  "df16gj": "Jede schwach gedämpfte Struktur lässt sich als Summe von Eigenmoden schreiben. Jede Mode ist ein Masse-Feder-System in ihrer eigenen Koordinate. Für einen freien Körper plus eine interne Mode lautet die Antwort von der Kraft zum Sensor", // Every lightly damped structure can be written as a sum of eigenmodes. Each mode is a mass–
  "1o8hyug": "α vergleicht, wie stark die Mode am Sensor gegenüber der Starrkörperbewegung auftritt. Positives α bedeutet, dass sich Aktor- und Sensorpunkt in dieser Mode in Phase bewegen (kollokiert). Negatives α bedeutet, dass sie sich gegeneinander bewegen. Vorzeichen und Größe von α ergeben die vier charakteristischen Antworttypen aus Abschnitt 3.4.2.", // α compares how strongly the mode shows up at the sensor with the rigid-body motion. Positi
  "1m2zofh": "Typ", // Type
  "ryxthk": "Folge", // Sequence
  "15tuga": "α &gt; 0", // α &gt; 0
  "1mb9168": "Nullstellenpaar, dann Polpaar", // zero pair, then pole pair
  "1guslbz": "−1 &lt; α &lt; 0", // −1 &lt; α &lt; 0
  "fnz93s": "Polpaar, dann Nullstellenpaar", // pole pair, then zero pair
  "1wduxwv": "Polpaar, dann Steigung −4", // pole pair, then −4 slope
  "1c0gbyc": "α &lt; −1", // α &lt; −1
  "kfp5f1": "Polpaar, dann nichtminimalphasige Nullstellen", // pole pair, then non-minimum-phase zeros
  "1scx49j": "Zweikörpergleichungen", // Two-body equations
  "8xchig": "Messen Sie dort, wo Sie antreiben (kollokieren). Die Antiresonanz liegt dann immer vor der Resonanz, und die Phase bleibt über −180°.", // Measure where you push (collocate). The anti-resonance always comes before the resonance, 
  "bosowi": "Ist der interessierende Punkt die ferne Masse (nicht kollokierter Sensor), halten Sie die Durchtrittsfrequenz unter etwa f₀/3 bis f₀/5 oder dämpfen Sie die interne Mode.", // If the point of interest is the far mass (a non-collocated sensor), keep crossover below a
  "19t6tub": "Die Verbindung versteifen oder die Nutzlast erleichtern, um f₀ anzuheben. f₀ skaliert mit √(k/μ), wobei μ die reduzierte Masse ist.", // Stiffen the link or lighten the payload to raise f₀. f₀ scales with √(k/μ), where μ is the
  "5j2uqg": "Buch: 3.2.5 (System vierter Ordnung), 3.3 (Modalzerlegung), 3.4.2 (Frequenzgangtypen I–IV).", // Book: 3.2.5 (fourth-order system), 3.3 (modal decomposition), 3.4.2 (FRF Types I–IV).
  "70gk9s": "Eigenformen", // Mode shapes
  "d1tpga": "Explorer der Frequenzgangtypen", // FRF type explorer
  "1wdvkbs": "frei schwebend", // free-floating
  "avkw1g": "Kraft und Sensor an m₁", // force and sensor on m₁
  "6efc62": "Typ I", // Type I
  "1e2miqz": "Sensor an m₂", // sensor on m₂
  "znfrhc": "Typ III", // Type III
  "1wpisrt": "x₁/F kollokiert", // x₁/F collocated
  "1wh09a4": "x₂/F nicht kollokiert", // x₂/F non-collocated
  "1gmzqm8": "Starrkörper", // rigid body
  "1ol6xh8": "Kraft auf Position", // Force to position
  "15kocs5": "Mode # (Starrkörper) · #", // Mode # (rigid body) · #
  "9vezwb": "Mode # · #", // Mode # · #
  "rnewvd": "Typ II", // Type II
  "1oi2gr8": "x_s/F_a (m = # kg)", // x_s/F_a (m = # kg)
  "1tgd7jf": "Nyquist (skaliert)", // Nyquist (scaled)
  "11uz1wk": "ähnlich Typ III", // Type III-like
  "11eq4dg": "Skyhook: Dämpfung ohne Verbindung zum Boden", // Skyhook: damping without a connection to the floor
  "1p6jvdi": "Ein passiver Dämpfer zwischen Boden und Rahmen dämpft die 1-Hz-Resonanz. Darüber leitet derselbe Dämpfer die Bodengeschwindigkeit in den Rahmen, und der Abfall wird von −2 auf −1 flacher. Skyhook-Dämpfung misst die absolute Geschwindigkeit des Rahmens (mit einem Geophon oder einem integrierten Beschleunigungsmesser) und bringt mit einem Lorentz-Aktor eine Gegenkraft auf. Der Rahmen ist gedämpft, als hinge er an einem festen Punkt am Himmel, und der Abfall bei hohen Frequenzen bleibt −2.", // A passive damper between floor and frame damps the 1 Hz resonance. Above it, the same damp
  "hwif7d": "Eine interne Mode der Nutzlast (die Linse auf ihrem Rahmen) fügt eine Resonanz hinzu, die der Isolator nicht unterdrückt. Halten Sie sie hoch und gut gedämpft.", // An internal mode of the payload (the lens on its frame) adds a resonance that the isolator
  "10wcoj4": "Die statische Einfederung ist g/ω₀² (25 cm bei 1 Hz). Luftfedern mit Niveauregelung bieten geringe Steifigkeit ohne Einfederung.", // Static sag is g/ω₀² (25 cm at 1 Hz). Air mounts with level control give low stiffness with
  "1egke5x": "Eine schwerere Ausgleichsmasse bedeutet weniger Weg, braucht aber mehr Platz und Luftlagerfläche. Im Beispiel des Buches braucht ein 80-kg-Tisch etwa 500 kg Ausgleichsmasse.", // A heavier balance mass means less travel, but needs more space and air-bearing area. In th
  "12on57w": "Der Motorhub wächst um (1 + m<sub>s</sub>/m<sub>b</sub>), und ebenso die Gegen-EMK-Spannung.", // The motor stroke grows by (1 + m<sub>s</sub>/m<sub>b</sub>), and so does the back-EMF volt
  "1qyybqq": "Kräfte durch den Schwerpunkt einleiten. Jeder Versatz macht aus Reaktionskräften Momente, die den Rahmen schaukeln.", // Apply forces through the centre of mass. Any offset turns reaction forces into torques tha
  "12iils0": "Schwingungskriterien (VC) sind RMS-Geschwindigkeiten pro Terzband. Die Kurven sind von 8 bis 80 Hz flach und unter 8 Hz von konstanter Beschleunigung. Das Werkzeug wendet diese Form auf die Anforderung an. Der Boden wird als flacher Geschwindigkeitspegel modelliert, was für einen Fab-Boden (VC-C oder VC-D) realistisch ist.", // Vibration criteria (VC) are RMS velocities per one-third-octave band. The curves are flat 
  "hmj69r": "Buch: 9.2.1 (Ausgleichsmassen), 9.2.2 (Schwingungsisolation, Skyhook-Dämpfung), 9.2.2.1 (Eigendynamik empfindlicher Teile), 3.2.4 (Transmissibilität).", // Book: 9.2.1 (balance masses), 9.2.2 (vibration isolation, skyhook damping), 9.2.2.1 (eigen
  "aeslyq": "Ausgleichsmasse in einem Bild", // Balance mass in one picture
  "5dq3uz": "# bei #, zulässig #", // # at #, allowed #
  "1kax3i8": "RMS, #–#", // RMS, #–#
  "1ogcnmv": "Motorhub #", // motor stroke #
  "1vst58z": "in den Rahmen ohne Ausgleichsmasse", // to the frame without a balance mass
  "lp60vl": "mit Ausgleichsmasse bei #", // with balance mass at #
  "1w7lcw7": "Transmissibilität Boden → Nutzlast", // Transmissibility floor → payload
  "fvw9sn": "|x / x_Boden|", // |x / x_floor|
  "nvg46d": "Nutzlast, Skyhook", // payload, skyhook
  "1qdrv38": "Rahmen, Skyhook", // frame, skyhook
  "10n0380": "Nutzlast, gleiche Dämpfung passiv", // payload, same damping passive
  "16v016o": "intern", // internal
  "9sqkxw": "Terzband-Geschwindigkeit: Boden gegenüber Nutzlast", // One-third-octave velocity: floor vs payload
  "oa3coh": "Bandmitte [Hz]", // Band centre [Hz]
  "1quqg19": "RMS-Geschwindigkeit [m/s]", // RMS velocity [m/s]
  "1faxtzx": "Boden", // floor
  "e610o5": "Nutzlast", // payload
  "1lr09bc": "Anforderung", // requirement
  "unwua4": "Reaktionskraft, die den Rahmen erreicht", // Reaction force reaching the frame
  "44w4ry": "F_Rahmen / F_Aktor", // F_frame / F_actuator
  "ipf7ze": "Stator am Rahmen", // stator on frame
  "1skekyf": "mit Ausgleichsmasse", // with balance mass
  "19strtx": "bewegt sich", // moves
  "1lghunq": "Ausgleichsmasse # kg", // balance mass # kg
  "1evkzlq": "Tisch # kg", // stage # kg
  "1n8cxuc": "Vergleichen", // Compare
  "clqlz2": "Aktuellen Entwurf als Referenz hinzufügen", // Add the current design as a reference
  "mh796d": "Referenz aus einer Entwurfsdatei hinzufügen…", // Add a reference from a design file…
  "w4nn9": "Referenzen löschen", // Clear the references
  "1ndknwo": "Bis zu drei Referenzen. Eine vierte ersetzt die älteste.", // Up to three references. Adding a fourth replaces the oldest.
  "eumzzr": "Referenz #", // Reference #
  "twej0x": "Dies ist keine Datei des Mechatronics Design Toolkit.", // This is not a Mechatronics Design Toolkit file.
  "10yndjw": "Diese Datei enthält keine Eingaben für dieses Modul.", // This file has no inputs for this module.
  "1524bs3": "Die Datei konnte nicht geöffnet werden.", // Could not open this file.
  "iswzke": "Wählen Sie mindestens ein Modul.", // Choose at least one module.
  "23kvel": "Ränder", // Edges
  "mw5eey": "Vom Rahmen auf Umgebungstemperatur gehalten", // Held at ambient by the frame
  "50ndxy": "Frei (Wärme geht über Luft und Auflagen ab)", // Free (heat leaves through the air and the mounts)
  "5khwqt": "Wärmespreizer unter der Quelle", // Heat spreader under the source
  "2te1de": "Wärmespreizer und Auflagen", // Heat spreader and mounts
  "deku7v": "Keiner", // None
  "1pimbfq": "Aluminium", // Aluminium
  "1xle4k8": "Größe des Spreizers (quadratisch)", // Spreader size (square)
  "1xk8der": "Dicke des Spreizers", // Spreader thickness
  "bgbvv9": "Auflagepunkte", // Mounting points
  "1oehes8": "4, nahe den Ecken", // 4, near the corners
  "n5fdf5": "3, kinematisch (zwei Ecken und die Mitte der gegenüberliegenden Seite)", // 3, kinematic (two corners and the middle of the far side)
  "15ni1j0": "Abstand der Auflagen vom Rand", // Mount inset from the edges
  "uxhvcf": "Wärmeleitwert je Auflage", // Conductance of each mount
  "bo9cgz": "Schraube und Kontakt zu einem Rahmen auf Umgebungstemperatur", // bolt and contact to a frame at ambient
  "ims8in": "Edelstahlplatte, 5-W-Motor auf einem Kupferspreizer", // Stainless plate, 5 W motor on a copper spreader
  "rmaft3": "Aluminiumplatte auf 3 kinematischen Auflagen, freie Ränder", // Aluminium plate on 3 kinematic mounts, free edges
  "wmxs47": "Spreizer, Auflagen und freie Ränder", // Spreaders, mounts and free edges
  "1ybxa1a": "Ein Wärmespreizer ist eine dünne Kupfer- oder Aluminiumplatte, die unter die Quelle geklebt wird. Er erhöht die Leitfähigkeit dort, wo der Wärmestrom am größten ist, sodass der heiße Fleck breiter und flacher wird. Eine Platte auf wenigen Auflagepunkten mit freien Rändern verliert ihre Wärme nur über die Auflagen und die Luft. Ihre Temperatur steigt viel stärker, und die Wärme fließt zu den Auflagen, sodass die Drift von deren Lage abhängt. Diese Fälle werden numerisch auf einem Gitter gelöst; ohne sie verwendet das Werkzeug die exakte Reihe.", // A heat spreader is a thin plate of copper or aluminium bonded under the source. It adds co
  "1slrmyg": "Modell: eine homogene Platte, Ränder auf Umgebungstemperatur oder frei, auf beiden Seiten derselbe Wärmeübergangskoeffizient, ein Spreizer mit idealem Kontakt, Auflagen als punktförmige Senken auf Umgebungstemperatur, Temperatur über die Dicke gleichmäßig für das Feld in der Ebene. Die Drift zwischen zwei Punkten setzt freie Ausdehnung entlang der Linie voraus (keine Zwangsspannungen). Die Biegung nutzt ein 1-D-Modell über die Dicke mit gleichmäßigem Wärmestrom und behandelt die Platte als Balken entlang x. Für komplexe Formen und Befestigungen ein Finite-Elemente-Modell verwenden.", // Model: a uniform plate, edges at ambient temperature or free, the same heat transfer coeff
  "3q814e": "der Rest fließt in die Auflagen", // the rest flows into the mounts
  "17pjhf1": "# % in die Auflagen, der Rest zu den Rändern", // # % into the mounts, the rest to the edges
  "18mrogp": "Toleranzanalyse des PID-Regelkreises", // Tolerance analysis of the PID loop
  "155o7dt": "Toleranzen", // Tolerances
  "1cf6wee": "Monte Carlo auf dem Regelkreis aus dem PID-Designer: Masse, Steifigkeit, Dämpfung, Resonanzen, Totzeit und Verstärkung variieren und sehen, wie oft die Reserven halten.", // Monte Carlo on the loop from the PID designer: vary mass, stiffness, damping, resonances, 
  "1y5qctg": "Der Regler wird auf Nennwerte abgestimmt, aber die echte Maschine weicht ab: Die Nutzlast ändert sich, Federn und Resonanzen streuen von Teil zu Teil, und die Verstärkungen von Aktor und Sensor driften. Diese Seite behält den Regler aus dem PID-Designer bei und zieht viele Strecken innerhalb Ihrer Toleranzen. Sie zeigt, wie oft der Kreis stabil bleibt und die Reserven einhält, welcher Parameter am meisten zählt und wie der schlechteste Fall aussieht.", // The controller is tuned on nominal values, but the real machine differs: the payload chang
  "147dt66": "Anzahl der Stichproben", // Number of samples
  "18rwzao": "Stichproben", // Sampling
  "am9g7f": "Verteilung", // Distribution
  "fhrlws": "Normal, Toleranz = 3σ", // Normal, tolerance = 3σ
  "1ck7pcy": "Gleichverteilt innerhalb ± Toleranz", // Uniform within ± tolerance
  "1idsm7z": "Zufallsstartwert", // Random seed
  "1istq11": "ändern, um andere Stichproben zu ziehen", // change it to draw a different set of samples
  "1530d66": "Massen (m, m₂)", // Masses (m, m₂)
  "10fzh8e": "Steifigkeiten (k, k₁₂)", // Stiffnesses (k, k₁₂)
  "uwdenv": "Dämpfungsgrade", // Damping ratios
  "1mk37rd": "Modenfrequenzen (modale Summe)", // Mode frequencies (modal sum)
  "11ibuul": "Kreisverstärkung (Aktor, Verstärker, Sensor)", // Loop gain (actuator, amplifier, sensor)
  "1y1n25y": "Minimale Phasenreserve", // Minimum phase margin
  "lon3a9": "Anforderungen", // Requirements
  "1xjef9": "Maximale |S|-Spitze", // Maximum |S| peak
  "192s8pn": "Typische Fertigungsstreuung (normal, 3σ)", // Typical production spread (normal, 3σ)
  "tsd611": "Nutzlast von leer bis voll (Masse ± 40 %)", // Payload from empty to full (mass ± 40 %)
  "19s2ein": "Ungünstigste Ecken (gleichverteilt, breit)", // Worst-case corners (uniform, wide)
  "u4px4u": "Robustheit ist die Reserve, die bleibt, wenn sich die Strecke ändert", // Robustness is margin you keep when the plant changes
  "1hnn4ax": "Ein auf Nennwerte ausgelegter Kreis erfüllt seine Reserven nur für genau diese eine Strecke. Eine schwerere Nutzlast senkt die Durchtrittsfrequenz, eine geringere Aktorverstärkung ebenso, und eine steifere oder weichere Feder schiebt eine Resonanz in den Durchtrittsbereich hinein oder heraus. Phasenreserve und die Spitze der Empfindlichkeit |S| sagen, wie viel Änderung der Kreis verträgt, aber nicht, wie wahrscheinlich eine bestimmte Änderung ist. Eine Monte-Carlo-Rechnung beantwortet das: Sie zieht viele Strecken innerhalb der Toleranzen, hält den Regler fest und zählt, wie viele die Anforderungen erfüllen.", // A loop designed on nominal values meets its margins only for that one plant. A heavier pay
  "mq1iub": "Die Perzentilwerte sagen, was die meisten Maschinen sehen werden: Das 5. Perzentil der Phasenreserve ist der Wert, den 95 % der Stichproben übertreffen. Die Tabelle schätzt die Wirkung jeder Toleranz mit einer Ausgleichsgeraden durch alle Stichproben: die Änderung der Phasenreserve und der |S|-Spitze vom unteren zum oberen Ende dieser Toleranz. Setzen Sie bei den größten Einträgen an, zum Beispiel indem Sie die Nutzlastmasse messen oder die Aktorverstärkung kalibrieren.", // The percentile values say what most machines will see: the 5th percentile of the phase mar
  "14gzg0s": "Auf einer Massenlinie verschiebt eine Verstärkungsänderung von x % die Durchtrittsfrequenz um etwa x/2 %. Mit der α-Regel ist die Phasenanhebung breit, daher ändern sich die Reserven langsam: Ein gut gezähmter PID verträgt große Streuungen von Masse und Verstärkung.", // On a mass line, a gain change of x % moves the crossover by about x/2 %. With the α-rule t
  "1o1liob": "Eine Resonanz nahe der Durchtrittsfrequenz ist die übliche Ursache für Ausfälle. Halten Sie die Durchtrittsfrequenz mindestens einen Faktor 3–5 unter einer nicht kollokierten Mode, oder unterdrücken Sie sie mit einem breiteren Notch, wenn ihre Frequenz streut.", // A resonance near the crossover is the usual cause of failures. Keep the crossover at least
  "3v7gks": "Totzeit kostet Phase im Verhältnis zur Durchtrittsfrequenz: Bei Bandbreiten im Kilohertzbereich zählen wenige Mikrosekunden.", // Delay costs phase in proportion to the crossover frequency: a few microseconds matter at k
  "5twsth": "Bei einem gemessenen Frequenzgang können nur Verstärkung und Totzeit variiert werden: Den Rest legt die Messung selbst fest.", // With a measured FRF, only the gain and the delay can be varied: the measurement itself fix
  "1d37lme": "Buch: 4.3.1–4.3.2 (Empfindlichkeit, Stabilitätsreserven und Robustheit), 4.4 (PID-Auslegung für Masse und federnd gelagerte Strecken), 3.3 (modale Summe).", // Book: 4.3.1–4.3.2 (sensitivity, stability margins and robustness), 4.4 (PID design on mass
  "djm6rn": "Welche Toleranz zählt", // Which tolerance matters
  "7e50jn": "# unsichere Parameter", // # uncertain parameters
  "ovccwz": "Regler und Strecke stammen aus dem <a href=\"#pid\">PID-Designer</a>: Ändern Sie dort den Kreis, und diese Analyse folgt.", // Controller and plant come from the <a href="#pid">PID designer</a>: change the loop there 
  "106iq7v": "Dämpfung ζ", // Damping ζ
  "1h1fnei": "Kreisverstärkung", // Loop gain
  "1o1mkd3": "Anforderungen erfüllt", // Meet the requirements
  "1r84e31": "Phasenreserve ≥ #° und |S|-Spitze ≤ # dB · # Stichproben", // phase margin ≥ #° and |S| peak ≤ # dB · # samples
  "1a6bofq": "Phasenreserve, #. Perzentil", // Phase margin, #th percentile
  "4gl7la": "nominal #° · niedrigste #°", // nominal #° · lowest #°
  "1iz2qjb": "|S|-Spitze, #. Perzentil", // |S| peak, #th percentile
  "cnkriu": "nominal # dB · höchste # dB", // nominal # dB · highest # dB
  "1oqyntg": "Amplitudenreserve, #. Perzentil", // Gain margin, #th percentile
  "k4po3p": "nominal ∞", // nominal ∞
  "4ixbmv": "Durchtrittsfrequenz, #–# %", // Crossover, #–# %
  "y827wu": "nominal #", // nominal #
  "eg44va": "Schlechteste Stichprobe", // Worst sample
  "1dk6ibg": "Offener Kreis |L| für # Stichproben", // Open loop |L| for # samples
  "18rfd0c": "Empfindlichkeit |S| für dieselben Stichproben", // Sensitivity |S| for the same samples
  "lo81k8": "Phasenreserve über die Stichproben", // Phase margin over the samples
  "k1j9kk": "Phasenreserve [°]", // Phase margin [°]
  "1cgsln9": "Anteil der Stichproben [%]", // Share of samples [%]
  "pkhcxo": "Stichproben", // samples
  "14xdpfb": "Minimum", // minimum
  "6qkf5c": "Parameter", // Parameter
  "1llx3uw": "Toleranz", // Tolerance
  "s1vm8q": "Phasenreserve, unten → oben", // Phase margin, low → high
  "sd86qf": "|S|-Spitze, unten → oben", // |S| peak, low → high
  "khy4tv": "Lineare Anpassung über die stabilen Stichproben, sortiert nach der Wirkung auf die Phasenreserve.", // Linear fit over the stable samples, sorted by the effect on the phase margin.
  "8iz9i0": "nominal # dB", // nominal # dB
  "1ne253r": "Nominaler Kreis", // Nominal loop
  "1n4e8kb": "zuerst den Kreis im PID-Designer korrigieren", // fix the loop in the PID designer first
  "4kqc4b": "nominal #° · niedrigste —", // nominal #° · lowest —
  "19ulty1": "nominal # dB · höchste —", // nominal # dB · highest —
  "8alz55": "Frequenz von Mode #", // Mode # frequency
  "1wtcbdo": "<span>Der <a href=\"#pid\">PID-Designer</a> hat noch keinen gemessenen Frequenzgang: Fügen Sie dort einen ein oder laden Sie das Beispiel.</span>", // <span>The <a href="#pid">PID designer</a> has no measured FRF yet: paste one there or load
  "o8v3bj": "einen Frequenzgang im PID-Designer einfügen", // paste an FRF in the PID designer
  "novj9f": "Geschlossener Kreis (aus den Reserven des Frequenzgangs)", // Closed loop (from FRF margins)
  "uzlunv": "Geschlossener Kreis |T| (kein Zeitmodell für Messdaten)", // Closed-loop |T| (no time model for measured data)
  "1tlmzje": "Nachgiebigkeit [Einheiten der Strecke]", // Compliance [plant units]
  "wnbc3s": "Stabilität", // Stability
  "yzqw8a": "Reserven in Ordnung", // margins OK
  "1po2as3": "Aus dem gemessenen Frequenzgang über die Reserven. Setzt voraus, dass der offene Kreis selbst stabil ist.", // From the measured FRF via margins. Assumes the open loop itself is stable.
  "1cizito": "Gesamtbericht", // Combined report
  "13n0icz": "Wählen Sie die Module für den Bericht. Jedes läuft mit seinen aktuellen Eingaben und wird mit Eingaben, Ergebnissen und Diagrammen nacheinander gedruckt. Module mit eigenen Eingaben sind zu Beginn ausgewählt.", // Choose the modules to include. Each one runs with its current inputs and is printed with i
  "1m7skbo": "Erläuterungen einschließen", // Include the explanations
  "to8z8y": "Alle auswählen", // Select all
  "mobjyh": "Keine auswählen", // Select none
  "auazde": "Bericht erstellen", // Build the report
  "bk85tv": "Abspielen", // Play
  "j4z771": "Pause", // Pause
  "6k4ohi": "Animationszeit", // Animation time
  "gbxw42": "Animationsgeschwindigkeit", // Animation speed
  "17305b4": "Was die Animation zeigt", // What the animation shows
  "1einr10": "Eingangssignal zu schnell zum Zeichnen", // input too fast to draw
  "jg2mmk": "Bewegung der Masse abgeschnitten: nicht maßstäblich", // Mass motion clipped: not to scale
  "vf07aq": "Abtastung in Zeitlupe", // Sampling in slow motion
  "1at17ig": "Die Punkte sind die Abtastwerte. Der gehaltene Ausgang behält jeden Abtastwert bis zum nächsten und erscheint erst nach der Rechenverzögerung, sodass er dem Eingang im Mittel um einen halben Abtastschritt plus diese Verzögerung nacheilt. Oberhalb der Nyquist-Frequenz können die Abtastwerte den Eingang nicht von einem langsameren Signal unterscheiden: Der Zeiger dreht sich pro Abtastung fast eine ganze Umdrehung und scheint sich langsam zu drehen, wie ein Wagenrad im Film.", // The dots are the samples. The held output keeps each sample until the next one and only ap
  "1xbmwzf": "Eingang", // input
  "3og4kr": "gehaltener Ausgang", // held output
  "7il644": "was die Abtastwerte zeigen", // what the samples show
  "1f3ie84": "Zeiger bei jeder Abtastung", // Phasor at each sample
  "1mwodsv": "dünn: Eingang · verblassend: letzte Abtastungen", // thin: input · fading: last samples
  "ya0l88": "Animation eines Sinus, der abgetastet und gehalten wird, mit seinem Zeiger", // Animation of a sine being sampled and held, with its phasor
  "o5flu7": "Der Eingang macht # Umdrehungen pro Abtastung; die Abtastwerte sehen # Umdrehungen, daher erscheint er bei #", // The input makes # turns per sample; the samples see # turns, so it appears at #
  "zlm8vf": "Unterhalb der Nyquist-Frequenz: # Abtastungen pro Periode", // Below the Nyquist frequency: # samples per cycle
  "m8tzos": "Schütteltisch: Der Boden vibriert und die Masse folgt", // Shake table: the floor vibrates and the mass follows
  "yv61b9": "Verlangsamt auf eine Schwingung pro Sekunde. Unterhalb von f₀ folgt die Masse dem Boden. Nahe f₀ bewegt sie sich stärker als der Boden und eilt ihm um etwa 90° nach. Oberhalb von √2·f₀ bewegt sie sich weniger als der Boden, in Gegenphase.", // Slowed down to one cycle per second. Below f₀ the mass follows the floor. Near f₀ it moves
  "1q04x5d": "Masse", // mass
  "12dhq1h": "Übertragbarkeit |T|", // Transmissibility |T|
  "t0xrx8": "Frequenz (log)", // frequency (log)
  "ev1sy2": "Animation einer Masse auf Feder und Dämpfer auf einem vibrierenden Boden", // Animation of a mass on a spring and damper on a vibrating floor
  "1v8kodg": "# · |T| = # · die Masse eilt dem Boden um #° nach", // # · |T| = # · mass lags the floor by #°
  "1jwi4ah": "Bei der Störfrequenz", // At the disturbance frequency
  "ap4v9d": "Durchlauf durch die Resonanz", // Sweep through the resonance
  "9m63vt": "Aufwärmen nach dem Einschalten der Quelle", // Warming up after the source is switched on
  "1sbdwv2": "Drift zwischen A und B als Anteil ihres Endwerts", // Drift between A and B as a share of its final value
  "1ilocwv": "# τ · Drift A–B #", // # τ · drift A–B #
  "1jnzvht": "Die Spule bei der Arbeit", // The coil at work
  "qo3jyz": "Die Spule schiebt die bewegte Masse mit Ihrer Kraft F hin und her, bei der Frequenz, bei der ihre Spitzengeschwindigkeit Ihre Geschwindigkeit ist. Der Verstärker muss den ohmschen Spannungsabfall R·I, die induktive Spannung L·dI/dt und die Gegen-EMK Bℓ·v liefern. Kraft und Geschwindigkeit liegen hier 90° auseinander, daher ist die Spitzenspannung kleiner als der ungünstigste Fall IR + Bℓv in den Ergebnissen, der beide Spitzen im selben Moment annimmt.", // The coil pushes the moving mass back and forth with your force F, at the frequency where i
  "18dcr0": "über der Versorgung: der Verstärker geht in die Sättigung", // above the supply: the amplifier saturates
  "17ummqw": "Kraft F = Bℓ·I", // force F = Bℓ·I
  "1e9cqjk": "Geschwindigkeit v", // velocity v
  "1mbijq7": "Feld nach unten, Strom aus der Seite heraus (•) oder hinein (×)", // Field down, current out of (•) or into (×) the page
  "1oepawt": "Spannung, die der Verstärker liefern muss", // Voltage the amplifier must supply
  "1fuacnc": "Animation einer bewegten Spule in einem Magnetspalt und ihres Spannungsbudgets", // Animation of a moving coil in a magnet gap and its voltage budget
  "1w5hz17": "Der Regelkreis bei der Arbeit: ein Sprung, dann ein Stoß", // The loop at work: a step, then a push
  "cthr29": "Die geregelte Masse folgt zuerst einem Sprung des Sollwerts. Zur Hälfte drückt eine konstante Kraft auf sie, halb so groß wie k<sub>p</sub> mal der Sprung. Die Zeit läuft direkt nach jedem Ereignis am langsamsten. Die Reglerkraft (grün) wächst, bis sie dem Stoß (rot) das Gleichgewicht hält. Mit Integrator kehrt die Position zum Sollwert zurück; ohne ihn bleibt eine Abweichung.", // The controlled mass first follows a step of the setpoint. Halfway, a constant force pushes
  "17tryq3": "Sollwert", // setpoint
  "lhxgfy": "Reglerkraft", // controller force
  "11kui8t": "Stoß", // push
  "1wi0z3k": "Position ÷ Sprunghöhe", // Position ÷ step size
  "umui5": "Animation der geregelten Masse nach einem Sprung und einer Störkraft", // Animation of the controlled mass after a step and a force disturbance
  "1ic6472": "t = # · Position # × der Sprung", // t = # · position # × the step
  "d45frw": "Sollwertsprung", // reference step
  "16ck5ds": "Störkraft", // disturbance force
  "jk2u9i": "eine konstante Kraft drückt auf die Masse", // a constant force pushes the mass
  "1rxpn3n": "Schalten in Zeitlupe", // Switching in slow motion
  "trlxqp": "Die Schalter wechseln einmal pro Periode. Der Anteil der Zeit auf der hohen Seite (das Tastverhältnis) bestimmt die mittlere Spannung, und die gibt das Filter weiter. Der Drosselstrom steigt und fällt um den Laststrom: Die Welligkeit ist bei 50 % Tastverhältnis am größten und wird zu den Enden hin kleiner.", // The switches change over once per period. The share of time on the high side (the duty cyc
  "1rtoxrd": "Last", // load
  "1045dxm": "Brückenspannung und ihr Mittelwert", // Bridge voltage and its average
  "f8iu40": "Welligkeit des Drosselstroms (um den Laststrom)", // Inductor ripple current (around the load current)
  "to9k0h": "eine Schaltperiode pro Sekunde", // one switching period per second
  "vh092s": "Animation der schaltenden Brücke und ihres Welligkeitsstroms", // Animation of the switching bridge and its ripple current
  "1y0sexl": "Tastverhältnis # % · Mittelwert # · Welligkeit # p-p", // duty # % · average # · ripple # p-p
  "1lsdewt": "Ziehen der Stichproben", // Drawing the samples
  "1fzmimf": "Jede Stichprobe ist eine Strecke, gezogen innerhalb Ihrer Toleranzen, mit demselben Regler. Links steht ihre Empfindlichkeit |S|, und ihre Phasenreserve fällt rechts in das Histogramm. Der Anteil, der die Anforderungen erfüllt, stabilisiert sich mit wachsender Zahl der Stichproben: Bei wenigen springt er noch.", // Each sample is one plant drawn within your tolerances, with the same controller. Its sensi
  "1nw4wl3": "Empfindlichkeit |S| der neuesten Stichprobe", // Sensitivity |S| of the newest sample
  "1xy128a": "Phasenreserve der bisherigen Stichproben", // Phase margin of the samples so far
  "1yyixmk": "erfüllt die Anforderungen", // meets the requirements
  "1owfnei": "verfehlt", // fails
  "16yl6iy": "Animation der Monte-Carlo-Stichproben, die das Histogramm füllen", // Animation of the Monte Carlo samples filling the histogram
  "8vul6m": "# von # Stichproben · # % erfüllen die Anforderungen", // # of # samples · # % meet the requirements
  "1dv7jlx": "Die Bewegung in Zeitlupe", // The move in slow motion
  "ibc1k6": "Die ganze Bewegung samt Verweilzeit läuft in 8 Sekunden ab. Der Kraftpfeil ist m·a, die Vorsteuerkraft. Achten Sie darauf, dass sie ansteigt statt springt: Der Ruck (unterste Zeile) ist die Steigung der Kraft, und seine Begrenzung hält die Resonanzen ruhig.", // The whole move plus the dwell plays in 8 seconds. The force arrow is m·a, the feedforward 
  "aubhb4": "Ruckphase: die Kraft steigt an", // Jerk phase: the force ramps up
  "rzb7xn": "Konstante Beschleunigung", // Constant acceleration
  "1drpe1h": "Ruckphase: die Kraft fällt ab", // Jerk phase: the force ramps down
  "faataw": "Konstante Geschwindigkeit", // Constant velocity
  "3m86pv": "Bremsen: die Kraft steigt an", // Braking: the force ramps up
  "1rsjrtc": "Konstante Verzögerung", // Constant deceleration
  "1f3ndli": "Bremsen: die Kraft fällt ab", // Braking: the force ramps down
  "1j4t37j": "Verweilen: Stillstand", // Dwell: standing still
  "3wop5y": "Vorsteuerkraft m·a", // feedforward force m·a
  "1t2py59": "Animation des Schlittens, der dem Sollwert folgt", // Animation of the carriage following the setpoint
  "rtmdff": "Eigenformen und die Antiresonanz", // Mode shapes and the anti-resonance
  "qtwc6p": "Wählen Sie „m₁ mit einer durchlaufenden Kraft anregen“, um m₁ von unterhalb der Antiresonanz fₐ bis oberhalb der inneren Eigenform f₀ anzutreiben. Bei fₐ schwingt m₂ gegen m₁, sodass ihre Feder die Kraft aufhebt: m₁ (der kollokierte Sensor) steht fast still. Bei f₀ bewegen sich beide Massen stark, in entgegengesetzte Richtungen.", // Pick “Push m₁ with a sweeping force” to drive m₁ from below the anti-resonance fₐ to above
  "1jvyfqp": "Eigenform 1 (Starrkörper): die Massen bewegen sich gemeinsam", // Mode 1 (rigid body): the masses move together
  "43vdk6": "Eigenform 2: die Massen bewegen sich gegeneinander", // Mode 2: the masses move against each other
  "gtf0bm": "Animation zweier durch eine Feder verbundener Massen", // Animation of two masses joined by a spring
  "zpdech": "Eigenform #: # · Eigenform #: # (verlangsamt)", // Mode #: # · mode #: # (slowed down)
  "kt57u7": "m₁ mit einer durchlaufenden Kraft anregen", // Push m₁ with a sweeping force
  "ka8a35": "Kraft gestrichelt", // force dashed
  "hnov3u": "Bewegung ÷ Starrkörperbewegung", // Motion ÷ rigid-body motion
  "18w33zg": "# · m₁ bewegt sich # × und m₂ # × so weit wie der Starrkörper", // # · m₁ moves # × and m₂ # × the rigid-body motion
  "nznspf": "Bewegung nahe der Resonanz abgeschnitten: nicht maßstäblich", // Motion clipped near the resonance: not to scale
  "lause8": "Eigenform 1: die Massen bewegen sich gemeinsam auf der Aufhängung", // Mode 1: the masses move together on the suspension
  "ov9zbh": "instabil", // unstable
  "1q0akij": "Das Budget füllt sich", // The budget filling up
  "1qmf7bc": "Ein Cursor läuft von der niedrigsten zur höchsten Frequenz, und die Varianz jeder Quelle stapelt sich dahinter. Breitbandiges Rauschen wächst als Rampe, ein Ton als plötzliche Stufe. Am rechten Rand ist der Stapel die gesamte σ², und die Balken zeigen den Anteil jeder Quelle.", // A cursor sweeps from the lowest to the highest frequency and the variance of each source p
  "bif0u4": "Kumulative Varianz, nach Quelle gestapelt", // Cumulative variance, stacked by source
  "zmy5xx": "Animation des sich aufbauenden kumulativen Leistungsspektrums", // Animation of the cumulative power spectrum building up
  "fxt06u": "bis #: σ = #, # % der Gesamtvarianz", // up to #: σ = #, # % of the total variance
  "p39o03": "Der Stapel gegen seine Last", // The stack against its load
  "76qb4p": "Die Spannung steigt und fällt langsam. Jede Schicht wächst um d₃₃·V, sodass der Stapel allein den gestrichelten freien Hub erreichen würde. Die Lastfeder drückt zurück, und der Stapel, selbst eine Feder, gibt nach: Der Arbeitspunkt liegt dort, wo die Piezo-Linie bei dieser Spannung die Lastlinie schneidet. Je steifer die Last, desto mehr Hub geht verloren.", // The voltage rises and falls slowly. Every layer grows by d₃₃·V, so the stack would reach t
  "1n6u6l5": "freier Hub", // free stroke
  "olv4yl": "Hub vergrößert gezeichnet", // stroke drawn enlarged
  "1etf391": "Hub", // stroke
  "1nayogb": "Piezo bei dieser Spannung", // piezo at this voltage
  "1by3j36": "Lastfeder", // load spring
  "156j0ll": "Animation eines Piezostapels, der gegen eine Lastfeder drückt", // Animation of a piezo stack pushing against a load spring
  "mzdfa8": "V = # · Hub # von # frei · Kraft auf die Last #", // V = # · stroke # of # free · force on the load #
  "1gsetj2": "Negative Steifigkeit: Anzug und Abfall", // Negative stiffness: pull-in and release
  "4totj9": "Der Anker hängt an einer Feder, hier so gewählt, dass er bei 1,5 × Ihrem Strom anzieht, oder früher, wenn das Eisen vorher sättigen würde. Mit steigendem Strom schließt sich der Spalt, und die Magnetkraft wächst schneller als die Federkraft. Bei zwei Dritteln des ursprünglichen Spalts schneiden sich die Kurven nicht mehr, und der Anker schnappt auf den Anschlag. Er lässt erst los, wenn der Strom viel weiter gesunken ist: dieselbe negative Steifigkeit, die ein Regler überwinden muss.", // The armature hangs on a spring, chosen here so that it pulls in at 1.5 × your current, or 
  "agsipm": "Stabil: die Feder ist steifer als der Magnetzug", // Stable: the spring is stiffer than the magnet pull
  "p8abw3": "Angezogen: die negative Steifigkeit des Magneten hat gewonnen", // Pulled in: the negative stiffness of the magnet won
  "9rr7np": "Gehalten: der Strom muss weit unter den Anzugsstrom fallen, damit er loslässt", // Held closed: the current must drop far below the pull-in current to release
  "19gocz2": "Anker", // armature
  "1mwm4oi": "Spule", // coil
  "khsgg8": "Kraft auf den Anker über dem Spalt", // Force on the armature vs gap
  "k039an": "Spalt", // gap
  "1keyeat": "Anschlag", // stop
  "13b9m06": "Magnetzug", // magnet pull
  "rqalws": "Feder", // spring
  "cbryuk": "Animation eines Ankers, den ein Elektromagnet gegen eine Feder anzieht", // Animation of an armature pulled in by an electromagnet against a spring
  "102ihxa": "I = # · Spalt # · Magnet #", // I = # · gap # · magnet #
  "m0c8tk": "Passiver Dämpfer oder Skyhook auf demselben Boden", // Passive damper or skyhook on the same floor
  "1ny2gnl": "Der Boden (unten) schüttelt beide Maschinen mit derselben Frequenz, die langsam nach oben läuft. Bei der Isolatorfrequenz f₀ sind beide gleich gedämpft. Darüber drückt der passive Dämpfer die Bodenbewegung in den Rahmen, der Skyhook-Dämpfer ist am „Himmel“ befestigt und tut das nicht: Seine Nutzlast wird immer ruhiger. Der kleine Block oben ist die Nutzlast auf ihrer inneren Eigenform.", // The floor (bottom) shakes both machines at the same frequency, which sweeps slowly upwards
  "mpqu2z": "passiver Dämpfer", // passive damper
  "1n3ynxu": "Skyhook-Dämpfer", // skyhook damper
  "1kxdy5y": "Himmel", // sky
  "3e20a8": "Nutzlastbewegung ÷ Bodenbewegung", // Payload motion ÷ floor motion
  "1afqyji": "passiv", // passive
  "1ggu93l": "Skyhook", // skyhook
  "ms7zld": "Animation einer passiv gedämpften und einer Skyhook-gedämpften Maschine auf demselben schwingenden Boden", // Animation of a passively damped and a skyhook-damped machine on the same vibrating floor
  "1uyd27": "# · die Nutzlast bewegt sich # × so weit wie der Boden mit passivem Dämpfer, # × mit Skyhook", // # · payload moves # × the floor with a passive damper, # × with skyhook
  "8y8r6": "Thermische Drift ist langsam: Das meiste davon liegt unterhalb der niedrigsten Frequenz. Der Typ „Langsame Drift“ übernimmt sie aus dem Modul Thermische Drift oder Wärme auf einer Platte und behält nur, was sich innerhalb einer Periode der niedrigsten Frequenz ändert, der Faustregel des Buchs für die Beobachtungszeit. Der Mittelwert in diesem Fenster ist ein Offset für die Kalibrierung. Ein kleineres f₀ verlängert das Fenster und lässt mehr Drift herein; der Skalierungsfaktor rechnet die Drift auf den interessierenden Punkt um, zum Beispiel über einen Abbe-Arm.", // Thermal drift is slow: most of it lies below the lowest frequency. The "Slow drift" type t
  "e20r2g": "Langsame Drift (Modul Thermisch oder Platte)", // Slow drift (Thermal or Plate module)
  "lv75or": "Skalierung auf den interessierenden Punkt [×]", // scale to the point of interest [×]
  "16b8siv": "Thermische Drift: Wärmelast eingeschaltet", // Thermal drift: heat load switched on
  "yryigj": "Thermische Drift: Schwankung der Lufttemperatur", // Thermal drift: air temperature swing
  "olh8fi": "Wärme auf einer Platte: Quelle eingeschaltet", // Heat on a plate: source switched on
  "lz85n8": "Drift aus", // drift from
  "69f8qw": "Langsame Drift kommt aus den Modulen <a href=\"#thermal\">Thermische Drift</a> und <a href=\"#plate\">Wärme auf einer Platte</a>, mit deren aktuellen Eingaben. Über ein Fenster von einer Periode der niedrigsten Frequenz (#) ist der Mittelwert ein Offset, den die Kalibrierung entfernt; das Budget behält die Schwankung darum herum.", // Slow drift is taken from the <a href="#thermal">Thermal drift</a> and <a href="#plate">Hea
  "ybxg3c": "Enddrift #, Zeitkonstante #; ändert sich im Fenster nach dem Einschalten um #, σ = #", // final drift #, time constant #; changes by # in the window after switch-on, σ = #
  "13yd2xi": "Amplitude #, Periode #; ändert sich im Fenster um #, σ = #", // amplitude #, period #; changes by # in the window, σ = #
  "1y2q24o": "Anforderung # · erfüllt", // requirement # · meets
  "1oag5c4": "ein Filterabschnitt hat nach dem Runden einen Pol außerhalb des Einheitskreises", // a filter section has a pole outside the unit circle after rounding
  "6j8qui": "Wärme einer zweiten Quelle", // Heat of a second source
  "1ugrgm2": "0 = keine zweite Quelle", // 0 = no second source
  "7m3l7i": "Zweite Quelle und ein Loch", // Second source and a hole
  "1n7cnje": "Zweite Quelle x", // Second source x
  "1nhc98d": "Zweite Quelle y", // Second source y
  "92c7q3": "Größe der zweiten Quelle (quadratisch)", // Second source size (square)
  "1r7a84e": "Lochdurchmesser", // Hole diameter
  "1a1jn5y": "0 = kein Loch; ein Loch ist ein isolierter Ausschnitt, zum Beispiel für Kabel oder eine Linse", // 0 = no hole; a hole is an insulated cut-out, for example for cables or a lens
  "17y0q2y": "Lochmitte x", // Hole centre x
  "1880brx": "Lochmitte y", // Hole centre y
  "1ll99po": "Zwei Quellen und ein Kabelloch dazwischen", // Two sources and a cable hole between them
  "1sp2l14": "Mehrere Quellen addieren sich einfach: Die Wärmeleitungsgleichung ist linear. Eine zweite Quelle auf der anderen Seite von A–B kann die Drift der ersten sogar teilweise aufheben, aber nur im stationären Zustand, da die beiden unterschiedlich schnell warm werden.", // Several sources simply add up: the temperature equation is linear. A second source on the 
  "1tbjq7v": "Ein Loch ist ein isolierter Ausschnitt. Zwischen einer Quelle und dem Rahmen blockiert es den Wärmepfad, sodass die Quelle heißer wird; zwischen der Quelle und der Messlinie schirmt es die Linie ab. Über das Loch hinweg verwendet die Drift die Temperatur des Rands.", // A hole is an insulated cut-out. Placed between a source and the frame it blocks the heat p
  "1w1kdh1": "zwei Quellen, insgesamt #", // two sources, # in total
  "1865mxu": "Kerbfrequenz (Regler)", // Notch frequency (controller)
  "1iwcgac": "nur wenn das Kerbfilter im PID-Designer eingeschaltet ist: analoge Bauteile oder ein an einer anderen Maschine abgestimmtes Kerbfilter", // only when the notch is on in the PID designer: analog parts, or a notch tuned on another m
  "5sc4v9": "Digitaler Regler", // Digital controller
  "1wmqs60": "Wie vom PID-Designer exportiert", // As exported by the PID designer
  "v8f0cj": "Exakt (Gleitkomma)", // Exact (floating point)
  "5o7au5": "24-Bit-Festkomma", // 24-bit fixed point
  "1a3r0tg": "16-Bit-Festkomma", // 16-bit fixed point
  "1kr0v9s": "12-Bit-Festkomma", // 12-bit fixed point
  "1ecynm9": "Kerbfilter ± 5 % verstimmt und 16-Bit-Koeffizienten", // Notch detuned ± 5 % and 16-bit coefficients
  "1nu554f": "Ein Kerbfilter wirkt nur, solange es auf der Resonanz sitzt. Seine eigene Frequenz kann ebenfalls abweichen (analoge Bauteile, ein an einer anderen Maschine abgestimmtes Kerbfilter), und die Toleranzen von Steifigkeit und Masse verschieben die Resonanz: Zusammen bestimmen sie, wie breit das Kerbfilter sein muss. Probieren Sie die Voreinstellung mit eingeschaltetem Kerbfilter im PID-Designer.", // A notch only works while it sits on the resonance. Its own frequency can be off as well (a
  "sydnzl": "Festkomma-Koeffizienten verschieben die Pole und Nullstellen des digitalen Filters. Der Schaden ist am größten für Pole nahe z = 1: eine niedrige Integrator- oder Kerbfrequenz bei hoher Abtastrate. Die Wortlänge gilt für jede Stichprobe; die Tabelle zeigt, wie stark sie den Regler bei der Durchtrittsfrequenz verschiebt.", // Fixed-point coefficients move the poles and zeros of the digital filter. The damage is lar
  "y57s1s": "Änderung bei f_c · höchstens # dB bei #", // change at f_c · largest # dB at #
  "1ivsvfa": "Quelle im Loch", // Source in the hole
  "1bxilul": "eine Quelle liegt vollständig im Loch und wird weggelassen", // a source lies entirely inside the hole and is left out
  "1esoh6h": "Tour starten", // Take the tour
  "1rrxv6z": "<b>Neu hier?</b> Eine einminütige Tour zeigt, wo alles ist.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "Nein danke", // No thanks
  "1nccmit": "Tour überspringen", // Skip the tour
  "1hzmxtu": "Zurück", // Back
  "1padbm0": "Weiter", // Next
  "13cn9g1": "Fertig", // Done
  "134v75m": "Schritt # von #", // Step # of #
  "168ocb5": "Einen Rechner wählen", // Pick a calculator
  "xb1tq": "Jeder Reiter ist ein Modul, das auf einem Abschnitt des Buchs beruht. Die Übersichtsseite listet alle mit einer kurzen Beschreibung. Die Tour geht im Modul Masse–Feder–Dämpfer weiter.", // Each tab is one module, built on a section of the book. The overview page lists them all w
  "1x5tdqd": "Eingaben und Voreinstellungen", // Inputs and presets
  "65ww37": "Ändern Sie jeden Wert im Feld oder mit dem Schieberegler. Voreinstellungen laden durchgerechnete Beispiele aus dem Buch. Ihre Eingaben werden in diesem Browser gespeichert, auch nach dem Neuladen.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Ergebnisse", // Results
  "x9hkye": "Die wichtigsten Ergebnisse aktualisieren sich während der Eingabe. Ein roter Wert verletzt eine Anforderung oder eine Entwurfsregel; der kleine Text unter jedem Wert sagt, wie er ermittelt wurde.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "1cs0rdv": "Diagramme", // Plots
  "x1iw4z": "Fahren Sie über ein Diagramm oder tippen Sie darauf, um Werte abzulesen. Die Schaltfläche in der Ecke lädt die dargestellten Daten als CSV herunter.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animationen", // Animations
  "b1zmjl": "Viele Module zeigen die Physik in Bewegung, berechnet aus Ihren Eingaben. Abspielen, pausieren, den Zeitregler ziehen oder die Geschwindigkeit ändern. Sie laufen nur, solange sie zu sehen sind.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Vergleichen, teilen und drucken", // Compare, share and print
  "1lsenh5": "Behalten Sie einen Entwurf als Referenz, um ihn neben Ihren Änderungen zu sehen. Ein geteilter Link enthält alle Eingaben des Moduls, und Drucken liefert einen sauberen Bericht mit den Eingaben.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "Die Physik dahinter", // The physics behind it
  "4td0ca": "Unter dem Rechner erklärt jedes Modul sein Modell, die Gleichungen und die Entwurfsregeln des Buchs, mit den Abschnittsnummern zum Nachschlagen.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Sprache, Hilfe und Design", // Language, help and theme
  "15gjhiy": "Wechseln Sie hier die Sprache oder zwischen hell und dunkel. Über enthält Hintergründe und startet diese Tour erneut. Die Entwurfsdatei auf der Übersichtsseite speichert alle Module auf einmal.", // Switch the language or between light and dark here. About has background and starts this t
  "620e9h": "Alle Module", // All modules
  "yxhccj": "In einem Satz", // In one sentence
  "pcl1hg": "Weiter mit", // Continue with
  "1yc7mn1": "Erst schätzen, dann prüfen", // Predict, then check
  "1c7r8bb": "Ausprobieren", // Try it
  "ootbe7": "Nochmal", // Again
  "1fydf1y": "Beispielwerte sind geladen.", // Example values are loaded.
  "qb37dg": "Meine Eingaben zurückholen", // Put my inputs back
  "18fqem7": "Diese behalten", // Keep these
  "1e30p3g": "Durchgerechnetes Beispiel, Schritt # von #", // Worked example, step # of #
  "1bhqoze": "Nächster Schritt", // Next step
  "1bnyhn9": "Beispiel verlassen", // Leave the example
  "185ucaa": "Fertig", // Finish
  "10wpdt7": "Budget öffnen", // Open the budget
  "f5796e": "Was die Elektronik mit einem Signal macht", // What the electronics do to a signal
  "md6o01": "Auch ein Filter weit oberhalb der Durchtrittsfrequenz verzögert das Signal ein wenig, und der Regelkreis bezahlt diese Verzögerung mit Phasenreserve. Die zweite Ansicht verlangt am Ausgang ein großes Signal mit steigender Frequenz. Oberhalb der Großsignalbandbreite kann der Ausgang nicht mehr folgen, und aus dem Sinus wird ein Dreieck.", // A filter far above the crossover still delays the signal a little, and the motion loop pays for that delay in phase margin. The second view asks the output for a large signal at a rising frequency. Above the full-power bandwidth the output can no longer follow and turns into a triangle.
  "nn2tpw": "Eine Sinuswelle und ihre verzögerte Kopie nach Filter und Verstärker", // A sine wave and its delayed copy after the filter and the amplifier
  "1jgjtkn": "Filter", // filter
  "1x7x75w": "Verstärker", // amplifier
  "1q69bas": "verlorene Phase", // lost phase
  "3g87pn": "f = # · der Ausgang eilt #° nach, wie bei einer Verzögerung von #", // f = # · the output lags #°, like a delay of #
  "15dhk52": "Phasennacheilung an der Durchtrittsfrequenz", // Phase lag at the loop crossover
  "1y48d5r": "Anstiegsrate: zu schnell, zu groß", // Slew rate: too fast, too large
  "q0vufd": "Eine Sinuswelle, die durch die Anstiegsrate des Verstärkers begrenzt wird", // A sine wave that is limited by the slew rate of the amplifier
  "1ipt42h": "Operationsverstärker", // op-amp
  "1lojuni": "gewünscht", // wanted
  "15neddg": "erreichte Amplitude", // amplitude reached
  "g62d3f": "f = # · Großsignalbandbreite #", // f = # · full-power bandwidth #
  "lla0dm": "Zwei Wege, einen Nanometer zu messen", // Two ways to measure a nanometre
  "qber5g": "Eine Führung, die um Mikroradiant kippt, bewegt alles, was nicht auf der Maßstabsachse liegt, und der Maßstab merkt es nicht. Die zweite Ansicht zeigt, wie ein Interferometer Hell und Dunkel zählt und warum die Wellenlänge des Lichts sein Lineal ist.", // A guide that tilts by microradians moves everything that is not on the scale axis, and the scale does not notice. The second view shows how an interferometer counts light and dark, and why its ruler is the wavelength of the light.
  "aax46x": "Ein kippender Schlitten: Der interessierende Punkt bewegt sich seitlich, während die Maßstabsanzeige gleich bleibt", // A carriage that tilts: the point of interest moves sideways while the scale reading stays the same
  "ihkqe3": "Fehler der Anzeige", // scale reading error
  "1f31z23": "Fehler am Punkt", // error at the point
  "53rwr0": "Kippung vergrößert gezeichnet", // tilt drawn enlarged
  "jn8v8o": "Kippung = # · Fehler = d · Kippung", // tilt = # · error = d · tilt
  "15q6lbf": "Abbe-Fehler: eine kippende Führung", // Abbe error: a tilting guide
  "166gn9z": "Interferometer: Streifen zählen", // Interferometer: counting fringes
  "7tyhyk": "Interferometer mit bewegtem Spiegel und dem Lichtsignal am Detektor", // Interferometer with a moving mirror and the light signal on the detector
  "17qyh70": "Laser", // laser
  "197pp6g": "fester Spiegel", // fixed mirror
  "v9hffz": "Detektor", // detector
  "15wgh6q": "bewegter Spiegel", // moving mirror
  "1w0xyyb": "Licht am Detektor", // light on the detector
  "1j790tk": "# Streifen = #", // # fringes = #
  "5ncu40": "ein Streifen = λ/k = # · ein Zählschritt = #", // one fringe = λ/k = # · one count = #
  "1y0co2l": "Dem Stab beim Wachsen zusehen", // Watch the bar grow
  "mibo9a": "Eine Wärmequelle erwärmt zuerst ihr eigenes Ende. Die Wärme braucht Zeit, um sich auszubreiten. Deshalb geht die Drift noch lange weiter, wenn sich das Teil an der Quelle schon warm anfühlt. In der zweiten Ansicht schwankt der ganze Raum: Ein schwerer Stab folgt spät und schwächer. Darum schützt thermische Masse nur vor schnellen Änderungen.", // A heat source warms its own end first. The heat needs time to spread, so the drift goes on long after the part near the source feels warm. In the second view the whole room swings: a heavy bar follows late and by less, and that is why thermal mass protects against fast changes only.
  "iw0fi2": "Ein Stab, der am rechten Ende geheizt wird und wächst", // A bar that is heated at its right end and grows
  "1dtiv82": "Temperatur entlang des Stabs", // temperature along the bar
  "9jpymr": "Wärme", // heat
  "1jhinko": "Ausdehnung vergrößert gezeichnet", // expansion drawn enlarged
  "xr7z8z": "Drift des Endes", // drift of the end
  "1mpwxma": "# nach dem Einschalten", // # after switch-on
  "1pef40y": "# min nach dem Einschalten", // # min after switch-on
  "yiawbu": "# h nach dem Einschalten", // # h after switch-on
  "1hlb7ie": "Wärmequelle eingeschaltet", // Heat source switched on
  "1immn0j": "Raumtemperatur schwankt", // Room temperature swings
  "45b2nz": "Ein Stab in einem Raum, dessen Temperatur langsam schwankt", // A bar in a room whose temperature swings slowly
  "fj9bp6": "Raum", // room
  "wxttsq": "Stab", // bar
  "1g97xr0": "Schwankung # min · der Stab folgt # min später mit # % der Schwankung", // swing # min · the bar follows # min later with # % of the swing
  "14bkvli": "# d nach dem Einschalten", // # d after switch-on
  "16odeom": "Wie sich Massen, Federn und Böden bewegen", // How masses, springs and floors move
  "yilmwx": "Wie der Tisch dorthin fährt, wo er hin soll", // How to make the stage go where you want
  "8h08kh": "Aktoren und Elektronik", // Actuators and electronics
  "1yy2lem": "Was drückt und was es antreibt", // What pushes, and what drives it
  "q9csk9": "Messung und Fehler", // Measurement and errors
  "1j6aexc": "Was die letzten Nanometer begrenzt", // What limits the last nanometres
  "1qb5h8z": "Unterhalb der Resonanz hält die Feder die Masse. Oberhalb hält sie nur noch ihre Trägheit.", // Below resonance the spring holds the mass. Above resonance only its inertia does.
  "620iu3": "Sie machen die Lagerung viermal so steif. Wie stark steigt die Eigenfrequenz?", // You make the support four times stiffer. How much does the natural frequency rise?
  "oc5kve": "Sie verdoppelt sich nur. Die Eigenfrequenz wächst mit der Wurzel aus k/m, also kostet jeder Faktor zwei einen Faktor vier an Steifigkeit.", // It only doubles. The natural frequency grows with the square root of k/m, so every factor of two costs a factor of four in stiffness.
  "7p54cl": "Sie dämpfen zehnmal stärker, um die Resonanz zu beruhigen. Kommt jetzt weniger von der Bodenschwingung mit 50 Hz durch?", // You add ten times more damping to calm the resonance. Does less of the 50 Hz floor vibration get through?
  "1a4l1un": "Nein, etwa dreimal mehr. Oberhalb der Resonanz ist der Dämpfer ein zweiter Weg vom Boden zur Masse. Er beruhigt die Spitze und verdirbt die Isolation.", // No, about three times more. Above resonance the damper is a second path from the floor to the mass. It calms the peak and spoils the isolation.
  "x8rc0i": "Ein Tisch ist nie eine einzige starre Masse. Die erste innere Eigenform bestimmt, wie schnell die Regelung sein darf.", // A stage is never one rigid mass. The first internal mode sets how fast the control can be.
  "huaqvs": "Insgesamt bleiben es 3 kg, aber Sie teilen sie gleichmäßig auf beide Körper auf. Was passiert mit der inneren Eigenfrequenz?", // The total stays 3 kg, but you split it equally over the two bodies. What happens to the internal mode?
  "7kh1z3": "Sie fällt auf den kleinsten Wert für diese Verbindung. Eine gleiche Aufteilung ergibt die größte reduzierte Masse. Ein leichtes Teil auf einem schweren schwingt mit höherer Frequenz.", // It drops to its lowest value for this link. An equal split gives the largest reduced mass. A light part on a heavy one resonates at a higher frequency.
  "1nq2zw9": "Sie halbieren die Masse des zweiten Körpers. Wie viel gewinnt die sichere Durchtrittsfrequenz?", // You halve the mass of the second body. How much does the safe crossover gain?
  "3b3njm": "Etwa 30 %. Die reduzierte Masse sinkt von 0,67 auf 0,4 kg, und die Frequenz folgt ihrer Wurzel.", // About 30 %. The reduced mass falls from 0.67 to 0.4 kg, and the frequency follows its square root.
  "bqkkv5": "Eine weiche Lagerung isoliert gut. Dämpfung sollte gegen eine ruhige Referenz wirken und nicht gegen den schwankenden Boden.", // A soft mount isolates well. Damping should act against a quiet reference, not against the shaking floor.
  "xwwjvo": "Die Lagerung geht von 1 Hz auf 0,5 Hz. Wie viel weniger Bodenschwingung kommt bei 10 Hz durch?", // The mounts go from 1 Hz to 0.5 Hz. How much less floor vibration comes through at 10 Hz?
  "1xgr5un": "Mehr als dreimal weniger. Der Preis ist die Einsenkung durch das Gewicht: viermal so viel, bei einer einfachen Feder etwa ein Meter. Deshalb sind so weiche Lager Luftfedern.", // More than three times less. The price is the sag under gravity: four times more, about a metre for a plain spring. That is why such soft mounts are air springs.
  "g6cte2": "Sie ersetzen die Skyhook-Dämpfung durch gleich viel gewöhnliche Dämpfung zum Boden. Was passiert bei 10 Hz?", // You replace the skyhook damping by the same amount of ordinary damping to the floor. What happens at 10 Hz?
  "1digtb5": "Es kommt mehr als fünfmal so viel Schwingung durch. Die Resonanz ist genauso ruhig, aber der Dämpfer überträgt jetzt die Bodenbewegung auf den Rahmen.", // More than five times as much vibration comes through. The resonance is just as calm, but the damper now carries floor motion to the frame.
  "1a05o3o": "Ein glatter Sollwert regt weniger an. Die Vorsteuerung erledigt die Arbeit, und die Regelung räumt den Rest auf.", // A smooth setpoint excites less. Feedforward does the work, and feedback cleans up what is left.
  "b7vqs7": "Sie erlauben die doppelte Beschleunigung. Wie viel kürzer wird die Bewegung über 300 mm?", // You allow twice the acceleration. How much shorter does the 300 mm move get?
  "zynvqb": "Nur etwa 2 %. Wegen der Ruckgrenze erreicht der Tisch die neue Beschleunigung nie, und die meiste Zeit fährt er mit konstanter Geschwindigkeit.", // Only about 2 %. The jerk limit keeps the stage from ever reaching the new acceleration, and most of the time is spent at constant velocity.
  "n0ong6": "Sie erlauben stattdessen die doppelte Geschwindigkeit. Was macht das mit der Motorwärme?", // You allow twice the velocity instead. What does that do to the motor heat?
  "e44aqs": "Die Bewegung dauert 100 ms weniger, aber der Motor erzeugt fast dreimal so viel Wärme, weil er über einen viel größeren Teil des Zyklus beschleunigt.", // The move takes 100 ms less, but the motor gets almost three times as hot, because it accelerates for a much larger part of the cycle.
  "di6gmi": "Bandbreite kauft man mit Phase. Jede Verzögerung und jede Resonanz nimmt etwas davon weg.", // Bandwidth is bought with phase. Every delay and every resonance takes some of it away.
  "125hu1z": "Eine Millisekunde Verzögerung kommt in den Regelkreis. Was bleibt von der Phasenreserve?", // One millisecond of delay enters the loop. What is left of the phase margin?
  "1adh6sn": "Nur etwa 13°. Eine Verzögerung kostet 360° × Durchtrittsfrequenz × Verzögerung: hier 36° bei 100 Hz.", // Only about 13°. A delay costs 360° × crossover frequency × delay: here 36° at 100 Hz.
  "1ollpkv": "Sie wollen die doppelte Durchtrittsfrequenz. Wie viel mehr Verstärkung braucht der Regler?", // You want twice the crossover frequency. How much more gain does the controller need?
  "rp1vnx": "Viermal mehr. Oberhalb ihrer eigenen Resonanz ist die Strecke eine reine Masse, und die Antwort einer Masse fällt mit dem Quadrat der Frequenz.", // Four times more. Above its own resonance the plant is a pure mass, and the response of a mass falls with the square of the frequency.
  "waqdgc": "Ein Regelkreis, der auf dem Papier funktioniert, muss auch an der schlechtesten ausgelieferten Maschine funktionieren.", // A loop that works on paper must also work on the worst machine you ship.
  "my0805": "Die bewegte Masse kann um ±40 % schwanken, zum Beispiel mit und ohne Nutzlast. Wie weit streut die Durchtrittsfrequenz?", // The moving mass can vary by ±40 %, for example with and without a payload. How far does the crossover spread?
  "2qzu81": "Viel weiter. Ein leichterer Tisch hat eine höhere Durchtrittsfrequenz und ein schwererer eine niedrigere. Der Regler muss seine Phasenreserve also über den ganzen Bereich behalten.", // Much further. A lighter stage crosses over at a higher frequency and a heavier one lower, so the controller has to keep its phase margin over the whole range.
  "1vf8myd": "Die Verzögerung schwankt um bis zu 200 µs statt um 10 µs. Was passiert mit den schlechtesten Phasenreserven?", // The delay varies by up to 200 µs instead of 10 µs. What happens to the worst phase margins?
  "4dndn7": "Sie verlieren ein paar Grad. Zeitliches Zittern kostet Phase, genau wie eine feste Verzögerung.", // They lose a few degrees. Jitter in the timing costs phase, just like a fixed delay does.
  "19ew89s": "Die Kraft ist proportional zum Strom, die Wärme zum Quadrat des Stroms. Magnet und Kupfervolumen entscheiden, wie gut der Motor ist.", // Force is proportional to current, and heat to current squared. The magnet and the copper volume decide how good the motor is.
  "w1cj3g": "Sie verlangen die doppelte Kraft. Wie viel mehr Wärme erzeugt die Spule?", // You ask for twice the force. How much more heat does the coil make?
  "1bgve7g": "Viermal mehr. Deshalb sind Spitzenkräfte für einen Moment in Ordnung, und die Effektivkraft über den Zyklus bestimmt die Größe des Motors.", // Four times more. That is why peak forces are fine for a moment, and the RMS force over the cycle sizes the motor.
  "5mejp8": "Gleicher Spulenraum, aber doppelt so viele Windungen aus dünnerem Draht (R und L viermal so groß). Bleibt der Motor kühler?", // Same coil space, but twice the turns of thinner wire (R and L four times higher). Does the motor run cooler?
  "3gzi21": "Nein, die Wärme ist genau gleich. Die Windungszahl tauscht nur Strom gegen Spannung. Kühler wird es nur mit mehr Kupfer oder einem stärkeren Magneten.", // No, the heat is exactly the same. The number of turns only trades current against voltage. Cooler needs more copper or a stronger magnet.
  "1djajd6": "Eisen zieht über kleine Spalte sehr stark, aber es zieht nur, und je näher es kommt, desto stärker.", // Iron pulls hard over small gaps, but only pulls, and it pulls harder the closer it gets.
  "w9iux5": "Der Luftspalt verdoppelt sich bei gleichem Strom von 0,5 auf 1 mm. Was bleibt von der Kraft?", // The gap doubles from 0.5 to 1 mm at the same current. What is left of the force?
  "15za3rh": "Ein Viertel. Der Fluss halbiert sich, und die Kraft folgt dem Quadrat des Flusses. Reluktanzaktoren gehören an kleine Spalte.", // A quarter. The flux halves, and the force follows the square of the flux. Reluctance actuators belong at small gaps.
  "2hfa0p": "Sie halbieren den Strom. Ein einfacher Magnet verliert drei Viertel seiner Kraft. Und der hybride?", // You halve the current. A plain magnet loses three quarters of its force. And the hybrid one?
  "1wpt2qc": "Genau die Hälfte. Die Vormagnetisierung durch den Permanentmagneten macht aus dem quadratischen Gesetz eine Gerade, und der Regelkreis bekommt eine konstante Verstärkung.", // Exactly half. The permanent-magnet bias turns the square law into a straight line, and the control loop gets a constant gain.
  "1ccb5az": "Ein Piezo ist eine sehr steife Feder, die man mit Spannung dehnen kann. Die Laststeifigkeit nimmt einen Teil des Hubs weg.", // A piezo is a very stiff spring that you can stretch with voltage. The load stiffness takes part of the stroke.
  "15rfpjq": "Die Last ist so steif wie der Stapel selbst (278 N/µm). Wie viel Hub bleibt übrig?", // The load is as stiff as the stack itself (278 N/µm). How much stroke is left?
  "1uipbke": "Die Hälfte des freien Hubs. Der Stapel dehnt die Lastfeder und wird selbst um denselben Betrag gestaucht.", // Half of the free stroke. The stack stretches the load spring and compresses itself by the same amount.
  "lfvgsl": "Schichten von 50 µm statt 100 µm bei gleicher Spannung. Der Hub verdoppelt sich. Was passiert mit der Geschwindigkeit?", // Layers of 50 µm instead of 100 µm, at the same voltage. The stroke doubles. What happens to the speed?
  "1f3wupw": "Sie fällt auf ein Viertel. Doppelt so viele Schichten mit jeweils doppelter Kapazität brauchen die vierfache Ladung aus demselben Verstärker.", // It falls to a quarter. Twice as many layers, each with twice the capacitance, need four times the charge from the same amplifier.
  "91ttn3": "Schalten ist effizient, aber es stört. Das Ausgangsfilter entfernt die Welligkeit und darf selbst nicht schwingen.", // Switching is efficient but noisy. The output filter removes the ripple and must not ring itself.
  "1wme1ng": "Sie schalten mit 200 kHz statt mit 100 kHz. Was passiert mit der Stromwelligkeit?", // You switch at 200 kHz instead of 100 kHz. What happens to the ripple current?
  "1o1ett5": "Sie halbiert sich, weil die Drossel nur halb so viel Zeit zum Aufladen hat. Die Schaltverluste verdoppeln sich aber: Sehen Sie sich die Verlustaufteilung an.", // It halves, because the inductor has only half the time to charge. The switching losses double, though: look at the loss breakdown.
  "1ii0z6a": "Sie lassen das Dämpfungsnetzwerk weg, um zwei Bauteile zu sparen. Was macht das Filter an seiner Eckfrequenz?", // You leave out the damping network to save two parts. What does the filter do at its corner frequency?
  "1d3gcqu": "Es schwingt mit einer hohen Spitze. Der Verstärker würde jedes Stellsignal und jedes Rauschen nahe dieser Frequenz stark verstärken.", // It rings with a tall peak. The amplifier would strongly amplify any control signal or noise near that frequency.
  "cjyo92": "Jedes Filter im Sensorpfad kostet Phase an der Durchtrittsfrequenz des Regelkreises.", // Every filter in the sensor path costs phase at the crossover of the motion loop.
  "1lf20wq": "Sie schieben die Grenzfrequenz des Filters von 2 kHz auf 10 kHz. Wie viel Phase bekommt der Regelkreis zurück?", // You move the filter cut-off from 2 kHz to 10 kHz. How much phase does the loop get back?
  "19sdi0h": "Mehr als 6°. Weit unterhalb seiner Grenzfrequenz wirkt ein Filter wie eine kleine Verzögerung, und diese wird umgekehrt proportional zur Grenzfrequenz kleiner.", // More than 6°. Well below its cut-off a filter behaves like a small delay, and that delay shrinks in proportion to the cut-off frequency.
  "1di4u4u": "Sie verlangen vom selben Operationsverstärker eine Verstärkung von 100 statt 10. Was passiert mit der Bandbreite?", // You ask for a gain of 100 instead of 10 from the same op-amp. What happens to the bandwidth?
  "1ikk7p3": "Sie fällt auf ein Zehntel. Verstärkung mal Bandbreite ist ein festes Budget. Zwei Stufen mit zehn sind viel schneller als eine Stufe mit hundert.", // It falls to a tenth. Gain times bandwidth is a fixed budget. Two stages of ten are much faster than one stage of a hundred.
  "1dxkwc4": "Addieren Sie Varianzen, nicht Fehler. Die größte Quelle entscheidet, also fangen Sie bei ihr an.", // Add variances, not errors. The largest source decides, so work on that one first.
  "5entw": "Sie zählen den Fehler erst ab 10 Hz statt ab 0,1 Hz. Wird die Summe kleiner?", // You count the error only from 10 Hz instead of 0.1 Hz upwards. Does the total get smaller?
  "wk1oep": "Vergleichen Sie die beiden Werte. Wenn sie sich kaum unterscheiden, liegen Ihre Fehler bei hohen Frequenzen, und häufiges Kalibrieren hilft nicht. Wenn die Summe sinkt, spielt langsame Drift eine Rolle, und Kalibrieren lohnt sich.", // Compare the two values. If they hardly differ, your errors live at high frequencies and re-calibrating often will not help. If the total drops, slow drift matters and calibration pays off.
  "6hls8h": "Bei einer örtlichen Wärmequelle zählt gute Wärmeleitung genauso viel wie geringe Ausdehnung.", // With a local heat source, conducting the heat away counts as much as low expansion.
  "tsfe7": "Aluminium dehnt sich doppelt so stark aus wie Stahl. Driftet der geheizte Stab in Aluminium auch stärker?", // Aluminium expands twice as much as steel. Does the heated bar also drift more in aluminium?
  "oatziv": "Nein, weniger. Aluminium leitet die Wärme viel besser ab, also bleibt der Stab kühler. Bei einer Wärmelast zählt α/λ und nicht α allein.", // No, less. Aluminium conducts the heat away much better, so the bar stays cooler. For a heat load α/λ counts, and α alone does not.
  "6gkp7": "Der Stab wird doppelt so lang, mit derselben Wärme am Ende. Wie viel mehr driftet er?", // The bar gets twice as long, with the same heat at its end. How much more does it drift?
  "1bl4krr": "Viermal mehr: Das Ende wird doppelt so warm, und es gibt doppelt so viel Material, das sich ausdehnt. Kurze Messkreise gewinnen doppelt.", // Four times more: the end gets twice as warm, and there is twice as much material to expand. Short metrology loops win twice.
  "1m3bzgc": "Wärme erzeugt einen örtlichen Temperaturhügel. Halten Sie die Messpunkte davon fern oder setzen Sie beide in gleicher Lage dazu.", // Heat makes a local bump of temperature. Keep the measuring points away from it, or on equal terms with it.
  "c146nm": "Sie machen die Aluminiumplatte doppelt so dick. Was passiert mit der Drift zwischen A und B?", // You make the aluminium plate twice as thick. What happens to the drift between A and B?
  "1uh2g7s": "Sie halbiert sich ungefähr. Dieselbe Wärme verteilt sich auf den doppelten Querschnitt, also ist jeder Temperaturunterschied halb so groß.", // It roughly halves. The same heat spreads through twice the cross-section, so every temperature difference is half as large.
  "1rdxqsc": "Sie setzen den Motor ganz nach oben links, weg von der Linie A–B. Lohnt sich das?", // You move the motor to the far upper left corner, away from the line A–B. Is that worth it?
  "vmkucb": "Ja. Nahe am kalten Rahmen fließt die meiste Wärme ab, bevor sie die Messlinie erreicht. Eine Quelle zu versetzen ist oft billiger, als sie zu kühlen.", // Yes. Near the cold frame most of the heat leaves before it reaches the measuring line. Moving a source is often cheaper than cooling it.
  "utx4b7": "Ein abgetasteter Regelkreis blickt immer in die Vergangenheit. Abtasten und Rechnen kosten Phase.", // A sampled loop always looks at the past. Sampling and computing cost phase.
  "foyo61": "Eine Schwingung mit 9,9 kHz wird mit 10 kHz abgetastet. Was sieht der Regler?", // A vibration at 9.9 kHz is sampled at 10 kHz. What does the controller see?
  "2514r5": "Eine langsame Bewegung mit 100 Hz, mitten in der Regelbandbreite. Nach dem Abtasten kann sie niemand von einer echten unterscheiden, also filtern Sie vor dem ADC.", // A slow motion at 100 Hz, right inside the control bandwidth. After sampling nobody can tell it from a real one, so filter before the ADC.
  "1k3cssr": "Sie tasten doppelt so schnell ab. Wie viel von der verlorenen Phase kommt zurück?", // You sample twice as fast. How much of the lost phase comes back?
  "10hujx7": "Fast die Hälfte. Die Wandlungszeit des ADC bleibt gleich, deshalb bekommen Sie nicht alles.", // Almost half. The ADC conversion time stays the same, so you do not get all of it.
  "m4fxbp": "Mikrometer an Drift verstecken sich in kleinen Winkeln, Millikelvin und Luft. Eine schnelle Abschätzung zeigt, was Sie zuerst angehen sollten.", // Micrometres of drift hide in small angles, millikelvins and air. A quick estimate shows which one to attack.
  "1icjrij": "Der Luftdruck ändert sich um 100 Pa statt um 20 Pa, wie an einem windigen Tag. Was macht das Laserinterferometer daraus?", // The air pressure changes by 100 Pa instead of 20 Pa, as on a windy day. What does the laser interferometer make of it?
  "1tbpxjf": "Mehr als 100 nm auf einem halben Meter Luft. Eine Auflösung von 154 pm hilft nicht, wenn sich die Wellenlänge selbst ändert.", // More than 100 nm over half a metre of air. A resolution of 154 pm does not help when the wavelength itself changes.
  "eloya7": "Der Raum wird zehnmal stabiler: 10 mK. Welcher Fehler ist jetzt der größte?", // The room gets ten times more stable: 10 mK. Which error is now the largest?
  "1wtv14w": "Der Abbe-Fehler mit 100 nm. Die Ausdehnung beträgt nur noch 46 nm, also ist der nächste Schritt der Versatz des Maßstabs und nicht ein noch besserer Raum.", // The Abbe error of 100 nm. Expansion is down to 46 nm, so the next step is the offset of the scale and not an even better room.
  "1e2fd5t": "Wie stark muss der Tisch geschoben werden?", // How hard must the stage be pushed?
  "16ny5qb": "Ein 10-kg-Tisch fährt 300 mm. Die Trajektorie liefert die Spitzenkraft und die Effektivkraft über den Zyklus.", // A 10 kg stage moves 300 mm. The trajectory gives the peak force and the RMS force over the cycle.
  "fqhmu8": "Schafft das ein Motor, ohne zu überhitzen?", // Can a motor deliver that without cooking?
  "1pwb419": "Legen Sie einen Lorentz-Motor für die Effektivkraft aus, und prüfen Sie seine Wärme und die Spannung bei voller Geschwindigkeit.", // Size a Lorentz motor for the RMS force, and check its heat and the voltage at full speed.
  "17w1ei": "Welche Resonanz steht im Weg?", // Which resonance is in the way?
  "1ea5c4n": "Der Motor treibt 8 kg an, und darauf sitzt eine 2-kg-Plattform. Ihre Verbindung bestimmt die erste innere Eigenfrequenz.", // The motor drives 8 kg, and a 2 kg table sits on top. Their connection sets the first internal mode.
  "c0r5h6": "Was kostet der Rechner?", // What does the computer cost?
  "1twyrjh": "Der Regler läuft mit 20 kHz. Abtasten und Rechnen kosten bei einer Durchtrittsfrequenz von 150 Hz bereits etwas Phase.", // The controller runs at 20 kHz. Sampling and computing already take some phase at a crossover of 150 Hz.
  "57ahmg": "Ist der Regelkreis stabil, mit genug Reserve?", // Is the loop stable, with margin to spare?
  "1m4g6wb": "Stimmen Sie den PID bei 150 Hz für den 10-kg-Tisch mit dieser Verzögerung ab.", // Tune the PID at 150 Hz for the 10 kg stage with that delay.
  "epp8m8": "Stört der Boden?", // Does the floor disturb it?
  "1epq974": "Der Tisch steht auf einem 2500-kg-Rahmen mit weichen Lagern und Skyhook-Dämpfung.", // The stage stands on a 2500 kg frame with soft mounts and skyhook damping.
  "1rjsrpi": "Ist er genau genug?", // Is it precise enough?
  "wogbg2": "Addieren Sie alle verbleibenden Fehler im dynamischen Fehlerbudget, und sehen Sie, welchen Sie als Nächstes angehen.", // Add up all remaining errors in the dynamic error budget, and see which one to attack next.
  "1fno5na": "Einschwingzeit", // settling time
  "19b05hi": "Phasenreserve", // phase margin
  "zfuth": "Zu langsam: Der Tisch steht vor dem nächsten Schritt noch nicht still.", // Too slow: the stage is not still before the next step.
  "jlgh8w": "Ein Tisch auf einer isolierten Granitplatte macht einen Schritt, und die Kurve darunter zeigt seinen Positionsfehler", // A stage on an isolated granite table makes a step, and the plot below shows its position error
  "1l0r8yk": "Granitplatte auf weichen Lagern", // granite table on soft mounts
  "v3mdt6": "Messkopf", // measuring head
  "vgec4o": "Positionsfehler", // Position error
  "6qnlsk": "Bewegung", // move
  "1wl47hj": "kommt nie zur Ruhe", // never still
  "dra7tz": "fährt", // moving
  "i3w0pp": "schwingt ein", // settling
  "1amilw4": "Ruhig, aber langsam: Die Maschine wartet auf den Tisch.", // Calm but slow: the machine waits for the stage.
  "13hjuzy": "# warten, dann messen", // waiting #, then measure
  "9x5wdc": "ruhig genug zum Messen", // still enough to measure
  "19cf6qk": "Ein guter Kompromiss: schnell eingeschwungen und mit genug Reserve.", // A good compromise: quick to settle, with margin to spare.
  "2ocwbd": "Auf dem Papier schnell, aber nervös: Eine etwas schwerere Last oder eine längere Verzögerung macht den Kreis instabil.", // Quick on paper, but nervous: a slightly heavier load or a longer delay makes it unstable.
  "1uy8j89": "Instabil: Die Verzögerung frisst die ganze Phase, und der Tisch schaukelt sich auf.", // Unstable: the delay eats all the phase, and the stage shakes itself apart.
  "nphrwh": "Ändern Sie eine Zahl und sehen Sie, wie die Maschine reagiert. Jedes Modul stellt einen Live-Rechner neben die Physik dahinter, mit Animationen, kleinen Experimenten und den Konstruktionsregeln.", // Change a number and watch the machine react. Each module puts a live calculator next to the physics it comes from, with animations, small experiments and the design rules.
  "hmx367": "Einen Tisch in 7 Schritten auslegen", // Design a stage in 7 steps
  "lajncs": "Probieren Sie es aus: Wie schnell sollte dieser Tisch geregelt werden?", // Try it: how fast should this stage be controlled?
  "amolpn": "Regelbandbreite", // Control bandwidth
  "2pb69u": "Eine echte Simulation des Regelkreises: PID-Regelung, 0,2 ms Verzögerung und eine Vorsteuerung, die um 5 % daneben liegt. Das grüne Band sind die ±30 nm, die die Messung erlaubt. <a href=\"#pid\">Eigenen Regelkreis abstimmen</a>", // A real loop simulation: PID control, 0.2 ms delay, and a feedforward that is 5 % off. The green band is the ±30 nm that the measurement allows. <a href="#pid">Tune your own loop</a>
  "1s6s7nv": "Durchgerechnetes Beispiel: einen Tisch in 7 Schritten auslegen", // Worked example: design a stage in 7 steps
  "1kf7th6": "Ein 10-kg-Tisch, von der ersten Bewegung bis zum Fehlerbudget. Jeder Schritt öffnet ein Modul mit den Beispielwerten, und Ihre eigenen Eingaben bleiben erhalten.", // One 10 kg stage, from the first move to the error budget. Each step opens a module with the example values, and your own inputs are kept.
  "1nvvgy7": "Dieses Menü listet alle Module nach Themen, und die Reiter daneben zeigen die Module des aktuellen Themas. Die Tour geht beim Modul Masse–Feder–Dämpfer weiter.", // This menu lists every module by topic, and the tabs next to it show the modules of the current topic. The tour continues on the mass–spring–damper module.
  "mp0vu5": "Kleine Experimente: Schätzen Sie zuerst die Antwort und drücken Sie dann den Knopf. Die Beispielwerte werden geladen, und Sie können Ihre eigenen Eingaben jederzeit zurückholen.", // Small experiments: guess the answer first, then press the button. The example values are loaded, and you can take your own inputs back at any time.
  "1vx0wyj": "Rund", // Round
  "6dmxwu": "Rechteck", // Rectangle
  "15hlqfz": "Breite", // width
  "1nb00ua": "Höhe", // height
  "1g9t650": "Ausschnitt entfernen", // Remove cut-out
  "18pwwy4": "Gemessenes Spektrum", // Measured spectrum
  "x2w9eu": "Noch keine Daten: Es sind mindestens 2 Zeilen mit Frequenz und Wert nötig.", // No data yet: at least 2 rows with a frequency and a value are needed.
  "1lnog7x": "Außerhalb des gemessenen Bands zählt diese Quelle als null.", // Outside the measured band this source counts as zero.
  "eeb19h": "Ein gemessenes Spektrum ist besser als eine Schätzung. Bodenschwingungen liegen meist als Beschleunigungsspektrum vor: Das Werkzeug teilt die PSD durch (2πf)⁴, um die Verschiebung zu erhalten, und der Regelkreis formt sie mit |S|. Prüfen Sie, ob Ihr Analysator eine ASD (pro √Hz) oder eine PSD (pro Hz) liefert und ob die Werte einseitig sind.", // A measured spectrum beats a guess. Floor vibration usually comes as an acceleration spectrum: the tool divides the PSD by (2πf)⁴ to get displacement, and the loop shapes it with |S|. Check whether your analyser gives an ASD (per √Hz) or a PSD (per Hz), and one-sided values.
  "3qnvnp": "Gemessene Spektren", // Measured spectra
  "wmjbcz": "Fügen Sie zwei Spalten ein, die Frequenz in Hz und das Spektrum, oder öffnen Sie eine Textdatei. Kopfzeilen werden übersprungen. Die Daten bleiben in diesem Browser. Eine lange Messung wird auf 300 Punkte verdichtet; jeder Punkt behält die mittlere Leistung seines Bands.", // Paste two columns, frequency in Hz and the spectrum, or open a text file. Header lines are skipped. The data stay in this browser. A long measurement is condensed to 300 points; each point keeps the average power of its band.
  "nnhuzi": "Weitere Ausschnitte", // More cut-outs
  "uzgkz7": "rund oder rechteckig, Mittelpunkt x, y und Größe in mm", // round or rectangular, centre x, y and size in mm
  "13phf3x": "Einschaltdauer der Quelle", // On-time of the source
  "179iy7f": "100 % = immer an; die Wärme oben gilt, solange die Quelle an ist", // 100 % = always on; the heat above is the heat while it is on
  "1q5j75f": "Quellen, die ein- und ausschalten", // Sources that switch on and off
  "1c1ms7v": "Periode der Quelle", // Period of the source
  "1bjcjp5": "Einschaltdauer der zweiten Quelle", // On-time of the second source
  "1y6vnor": "Periode der zweiten Quelle", // Period of the second source
  "1bnd4nt": "Rahmenplatte mit vier Taschen", // Frame plate with four pockets
  "g1phls": "Heizung mit Thermostat: 10 W, die Hälfte der Zeit, alle 2 Minuten", // Heater with a thermostat: 10 W, half of the time, every 2 minutes
  "16kamyu": "Ein Thermostat, ein Motor, der sich einmal pro Zyklus bewegt, oder eine blinkende Lampe heizt die Platte in Pulsen. Die mittlere Drift folgt der mittleren Wärme. Darüber liegt eine Driftwelligkeit im Takt des Schaltens. Die Platte ist ein Tiefpass: Eine Schaltperiode, die viel kürzer als die Zeitkonstante ist, ist kaum zu sehen, und ein Punkt weit von der Quelle spürt die Welligkeit schwächer und später als ein Punkt in ihrer Nähe.", // A thermostat, a motor that moves once per cycle or a lamp that blinks heats the plate in pulses. The mean drift follows the average heat. On top of it the drift ripples with the switching. The plate is a low-pass filter: a switching period much shorter than the time constant hardly shows, and a point far from the source sees less ripple, and later, than a point close to it.
  "yvdsyp": "Hier ist s(t) die Drift nach einmaligem Einschalten der Quelle, T die Periode und D der Anteil der Zeit, in der sie an ist.", // Here s(t) is the drift after switching the source on once, T the period and D the share of the time it is on.
  "h43jf2": "Taschen und Schlitze lassen schmale Stege übrig, durch die sich die Wärme zwängen muss. Ein Schlitz zwischen der Quelle und der Messlinie wirkt als thermische Barriere, macht die Platte aber auch weniger steif.", // Pockets and slots leave narrow ribs, and the heat has to squeeze through them. A slot between the source and the measurement line works as a thermal barrier, but it also makes the plate less stiff.
  "nwd9cj": "Eine Kalibrierung entfernt die mittlere Drift, nicht die Welligkeit. Verkürzen Sie die Schaltperiode, oder halten Sie die Wärme mit einer Ersatzlast konstant, die an ist, wenn die Quelle aus ist.", // Calibration removes the mean drift, not the ripple. Shorten the switching period, or keep the heat constant with a dummy load that is on when the source is off.
  "1ery5jj": "Die Farben verwenden die Skala der stationären Karte oben. Der Balken zeigt die Drift zwischen A und B als Anteil ihres Endwerts: Nach einer Zeitkonstante τ hat sie etwa zwei Drittel erreicht. Bei einer schaltenden Quelle verwendet diese Ansicht die mittlere Wärme; wählen Sie „Ein Zyklus, aufgewärmt“, um das Schalten zu sehen.", // The colours use the scale of the steady-state map above. The bar shows the drift between A and B as a share of its final value: after one time constant τ it has reached about two thirds. With a source that switches, this view uses its average heat; choose “One cycle, warmed up” to see the switching.
  "ckmop4": "Mittel über die Zyklen · # Abstand · mittlerer Anstieg #", // average over the cycles · # apart · mean rise #
  "1s821mp": "Driftwelligkeit, Spitze-Spitze", // Drift ripple, peak to peak
  "1lb1a9h": "in jedem Zyklus von #", // in every cycle of #
  "12k9qj3": "Heißester Moment an einer Quelle", // Hottest moment at a source
  "207t2f": "am Ende einer Einschaltphase", // at the end of an on-time
  "1qhduuj": "an der Quelle, Mittel über die Zyklen", // at the source, average over the cycles
  "1xhcpo4": "Drift A–B nach Beginn des Schaltens", // Drift A–B after the switching starts
  "6hfodk": "Mittelwert", // average
  "1t7qset": "Drift A–B, wenn die Platte aufgewärmt ist", // Drift A–B once the plate has warmed up
  "16k4brb": "Drift mit dem Schalten", // drift with the switching
  "1bicsne": "aus", // off
  "1d4yy65": "Aufwärmen", // Warming up
  "1fcg5ie": "Ein Zyklus, aufgewärmt", // One cycle, warmed up
  "ky5fjg": "Drift zwischen A und B über einen Zyklus", // Drift between A and B over one cycle
  "1psbqza": "Spitze-Spitze", // peak to peak
  "1x06rqo": "# im Zyklus · Drift A–B #", // # into the cycle · drift A–B #
  "poptfu": "Nutzlast, mit den Moden gekoppelt", // Payload, linked to the modes
  "1ro1lcs": "Anteil der bewegten Masse; eine Nutzlast ändert die Masse und die Modenfrequenzen gemeinsam", // share of the moving mass; one payload changes the mass and the mode frequencies together
  "ejluoy": "Anteil der Nutzlast, den die Moden spüren", // Share of the payload that the modes feel
  "fkewkp": "0 = sie sitzt in einem Knoten, 100 = sie bewegt sich voll mit der Mode", // 0 = it sits at a node, 100 = it moves fully with the mode
  "1dz7rok": "Wechselnde Nutzlast ± 40 %, Masse und Moden gekoppelt", // Changing payload ± 40 %, mass and modes linked
  "1aaq8zb": "Toleranzen sind nicht immer unabhängig. Eine schwerere Nutzlast senkt die Durchtrittsfrequenz <em>und</em> die Modenfrequenzen, eine leichtere erhöht beide. Getrennt gezogen können Kombinationen entstehen, die keine echte Maschine hat, oder die echten fehlen. Verwenden Sie die gekoppelte Nutzlast für die Last und die Massentoleranz für die Teile selbst.", // Tolerances are not always independent. A heavier payload lowers the crossover <em>and</em> the mode frequencies, a lighter one raises both. Drawn separately, the two can meet in combinations that no real machine has, or miss the ones it does have. Use the linked payload for the load, and keep the mass tolerance for the parts themselves.
  "5x14ie": "Der Regler ist der aus dem PID-Designer, skaliert auf seine nominale Durchtrittsfrequenz. Jeder Parameter variiert unabhängig, außer der gekoppelten Nutzlast, die die Massen und die Modenfrequenzen gemeinsam verschiebt: f ∝ 1/√(1 + Anteil × Nutzlast). Die Stabilität folgt bei Modellstrecken aus den Polen des geschlossenen Kreises (Totzeit als Padé 2. Ordnung) und bei einem gemessenen Frequenzgang aus den Reserven. Die Wirkungsschätzungen sind linear und vernachlässigen Wechselwirkungen.", // The controller is the one from the PID designer, scaled to its nominal crossover. Each parameter varies independently, except the linked payload, which moves the masses and the mode frequencies together: f ∝ 1/√(1 + share × payload). Stability comes from the closed-loop poles (delay as a 2nd-order Padé) for model plants, and from the margins for a measured FRF. The effect estimates are linear and ignore interactions.
  "12r3yl7": "Nutzlast (gekoppelt)", // Payload (linked)
  "1if5zjd": "Phasenreserve über der Nutzlast, alles andere nominal", // Phase margin over the payload, everything else nominal
  "1yjlxi6": "Änderung der Nutzlast [% der bewegten Masse]", // Change of the payload [% of the moving mass]
  "104lmwn": "Die Quelle gibt doppelt so viel Wärme ab, aber nur die Hälfte der Zeit, in Zyklen von 2 Minuten. Was passiert mit der mittleren Drift?", // The source gives twice the heat, but only half of the time, in cycles of 2 minutes. What happens to the average drift?
  "1kgy89q": "Nichts: Die mittlere Wärme ist dieselbe. Aber die Drift schwankt nun in jedem Zyklus um diesen Mittelwert, um etwa ein Fünftel davon. Diese Welligkeit kann eine Kalibrierung nicht entfernen.", // Nothing: the average heat is the same. But the drift now swings around that average in every cycle, by about a fifth of it. Calibration cannot remove that ripple.
  "xjpk98": "verschiedene Perioden: beide Welligkeiten addiert, der ungünstigste Fall", // different periods: both ripples added, the worst case
  "xxsis": "Weggelassene Ausschnitte", // Cut-outs left out
  "1xrjtev": "kleiner als eine Gitterzelle von #", // smaller than a grid cell of #
  "1cif7c0": "Verschiebungs-ASD [m/√Hz]", // Displacement ASD [m/√Hz]
  "joznq1": "Verschiebungs-PSD [m²/Hz]", // Displacement PSD [m²/Hz]
  "1vwk0yy": "Beschleunigungs-ASD [(m/s²)/√Hz]", // Acceleration ASD [(m/s²)/√Hz]
  "1pewy79": "Beschleunigungs-PSD [(m/s²)²/Hz]", // Acceleration PSD [(m/s²)²/Hz]
  "v53y7": "Werte in den Daten", // values in the data
  "ppls6q": "unverändert", // as it is
  "qz792p": "× |S| (PID): Boden- oder Sollwertstörung", // × |S| (PID): floor or reference disturbance
  "1lws3dk": "× |T| (PID): Sensorrauschen", // × |T| (PID): sensor noise
  "17npdtr": "× |G·S| (PID): Kraft, Daten in N statt m", // × |G·S| (PID): force, data in N instead of m
  "1ntdzra": "# Punkte, # bis #", // # points, # to #
  "1gyj6we": "verdichtet aus # Punkten", // condensed from # points
  "pw8zzo": "Version 1.10 · von E. Tozlu", // Version 1.10 · by E. Tozlu
  "8ppsg9": "Quelle hinzufügen", // Add source
  "79btcf": "Gemessenes Spektrum hinzufügen", // Add measured spectrum
  "yhrqyc": "Beispielbudget wiederherstellen", // Restore example budget
  "rue11": "Durch den Regelkreis", // Through the loop
  "n8kdq4": "Datei öffnen", // Open a file
  "11v3eu9": "Beispieldaten laden", // Load example data
};
