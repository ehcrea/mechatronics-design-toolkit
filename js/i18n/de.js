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
  "kzs3eg": "Link teilen", // Share link
  "uwo24i": "Bericht drucken", // Print report
  "69s8gq": "Erläuterungen, Diagramme und Tabellen sind auf Englisch.", // Explanations, plots and tables are in English.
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
  "1n6ad8a": "f_s / f_c", // f_s / f_c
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
  "iyjhj3": "PID-Entwurf", // PID designer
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
  "eswwq1": "d₃₃", // d₃₃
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
  "1x1i4xn": "t_a · t_v", // t_a · t_v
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
  "11tt3an": "Version 1.2 · von E. Tozlu", // Version 1.2 · by E. Tozlu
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
};
