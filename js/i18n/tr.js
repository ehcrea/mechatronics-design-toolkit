/* Türkçe interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js tr */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.tr = {
  "1jsxhz2": "Hazır ayar", // Preset
  "ndei90": "Hazır ayar seçin…", // Choose a preset…
  "kqoxa5": "Varsayılanlara dön", // Reset to defaults
  "51i0on": "Tüm modüllerin girdilerini tek bir JSON dosyası olarak indir", // Download the inputs of every module as one JSON file
  "1k42zny": "Tasarımı kaydet", // Save design
  "101b115": "Daha önce kaydedilmiş bir tasarım dosyasını yükle", // Load a design file saved earlier
  "2xofo9": "Tasarım aç", // Open design
  "thnxru": "Genel bakış", // Overview
  "cms19o": "Bölüm", // Section
  "kzs3eg": "Bağlantıyı paylaş", // Share link
  "uwo24i": "Raporu yazdır", // Print report
  "p4774m": "Bu bağlantıyı kopyalayın:", // Copy this link:
  "foo2qb": "Bağlantı kopyalandı", // Link copied
  "jka5fv": "Rapor", // Report
  "17s6ks8": "Girdiler", // Inputs
  "1s3nrrb": "Bu girdileri yeniden açın:", // Open these inputs again:
  "1l0xxoj": "Kapat", // Close
  "16us7mj": "Dil", // Language
  "tarftp": "Dinamik hata bütçesi", // Dynamic error budget
  "1w5kaxa": "Hata bütçesi", // Error budget
  "15le1fq": "Gürültü ve bozucu spektrumlarını birikimli bir güç spektrumu ve toplam RMS hata olarak birleştirin.", // Combine noise and disturbance spectra into a cumulative power spectrum and total RMS error
  "oma5x5": "İlişkisiz hata kaynakları genlikte değil, güçte toplanır. Her kaynağı spektrumuyla tanımlayın. Birikimli güç spektrumu hangi kaynağın baskın olduğunu ve onunla hangi frekans bandında uğraşmanız gerektiğini gösterir.", // Uncorrelated error sources add in power, not in amplitude. Describe each source by its spe
  "12vj743": "Ölçüm", // Measurement
  "342vz9": "Gereksinim (3σ)", // Requirement (3σ)
  "auevmw": "Bütçe", // Budget
  "17vyfhp": "En düşük frekans", // Lowest frequency
  "jgtoo9": "En yüksek frekans", // Highest frequency
  "5w7cvt": "Toplam σ (RMS)", // Total σ (RMS)
  "1ilrmvv": "Pay", // Margin
  "17g8bhy": "En büyük katkı", // Largest contributor
  "1wfrwgq": "Örnekleme, gecikme ve ADC çözünürlüğü", // Sampling, delay and ADC resolution
  "1r1ofyo": "Örnekleme & ADC", // Sampling & ADC
  "uhf113": "Örnekleme ve gecikmeden kaybedilen faz, azami bant genişliği, nicemleme gürültüsü ve örtüşme.", // Phase lost to sampling and latency, maximum bandwidth, quantisation noise and aliasing.
  "18dtu9a": "Her sayısal döngü örneklemesinin bedelini zaman gecikmesiyle öder ve gecikme frekansla orantılı faz kaybettirir. Faz payının ne kadarının bilgisayara gittiğini, ADC'nin konumunuzu çözüp çözmediğini ve bant dışı sinyallerin nereye katlandığını kontrol edin.", // Every digital loop pays for its sampling with time delay, and delay costs phase in proport
  "bfq956": "Sayısal kontrol", // Digital control
  "1sb97ix": "Örnekleme frekansı f_s", // Sample frequency f_s
  "3xwjfb": "Zamanlama", // Timing
  "cinzxx": "Döngü kesim frekansı f_c", // Loop crossover f_c
  "1hxc1dr": "Hesaplama gecikmesi", // Computation delay
  "e04u95": "çıkış 1 örnek sonra", // output 1 sample later
  "1mwvaz2": "ADC/sensör gecikmesi", // ADC/sensor latency
  "hiksel": "Gecikme için faz bütçesi", // Phase budget for delay
  "btrqux": "ADC çözünürlüğü", // ADC resolution
  "1oeppf3": "Dönüştürücü", // Converter
  "15zxvia": "ADC giriş aralığı (tam ölçek)", // ADC input range (full scale)
  "1ox4vuw": "Sensör hassasiyeti", // Sensor sensitivity
  "sv2kxl": "ör. 10 V/mm", // e.g. 10 V/mm
  "10wihyp": "Test sinyali frekansı", // Test signal frequency
  "uj71dt": "Örtüşme", // Aliasing
  "wzkq3i": "Endüstriyel servo, 4 kHz", // Industrial servo, 4 kHz
  "1x3f1j6": "Üst düzey tabla, 20 kHz", // High-end stage, 20 kHz
  "qygugk": "Kapasitif sensör 10 V / 100 µm, 18 bit", // Capacitive sensor 10 V / 100 µm, 18-bit
  "1hmqfa3": "f_c'de faz kaybı", // Phase lost at f_c
  "a6gevn": "Bütçe için azami f_c", // Max f_c for budget
  "gxpjho": "Nyquist frekansı", // Nyquist frequency
  "cllq8o": "LSB (konum)", // LSB (position)
  "nangqy": "Nicemleme gürültüsü σ", // Quantisation noise σ
  "1dk5lrn": "İdeal SNR", // Ideal SNR
  "29i1ba": "Ölçüm aralığı", // Measurement range
  "11ebcjg": "Lorentz eyleyici boyutlandırma", // Lorentz actuator sizing
  "17lswdz": "Lorentz", // Lorentz
  "1f3r0ov": "Kuvvet sabiti Bℓ, diklik F²/P, ısı, elektriksel zaman sabiti, hareket sönümü ve sarsıntı sınırı.", // Force constant Bℓ, steepness F²/P, heat, electrical time constant, motion damping and jerk
  "1hv1pbx": "Bir Lorentz (ses bobini) eyleyicisi akımla orantılı kuvvet verir ve neredeyse hiç direngenliği yoktur. Bu yüzden hassas tablalar için varsayılan seçimdir. Onu dikliğine göre boyutlandırın: watt başına ısı karşılığında ne kadar kuvvet elde ettiğiniz.", // A Lorentz (voice-coil) actuator gives a force proportional to current and almost no stiffn
  "152av8f": "Eyleyiciler", // Actuators
  "1chivwn": "Hava aralığı akı yoğunluğu B", // Air-gap flux density B
  "13pk6tl": "Mıknatıs ve bobin", // Magnet and coil
  "1kfmpns": "Alandaki sarım sayısı N", // Turns in field N
  "1ig8ni9": "Sarım başına etkin uzunluk", // Active length per turn
  "jn6s5": "Bobin direnci R", // Coil resistance R
  "18s3km": "Bobin endüktansı L", // Coil inductance L
  "swbta5": "Gereken kuvvet F", // Required force F
  "1b4reem": "Çalışma noktası", // Operating point
  "1g406qb": "Bu kuvvetteki hız", // Velocity at that force
  "161wnqp": "Hareketli kütle", // Moving mass
  "j5v6wd": "Yükselteç besleme gerilimi", // Amplifier supply voltage
  "8bx1yc": "Yükselteç", // Amplifier
  "z1bjkt": "Yükselteç çıkış empedansı", // Amplifier output impedance
  "18nawqh": "düşük = gerilim kaynağı", // low = voltage source
  "1hzcrha": "İzin verilen ısı P_max", // Allowed heat P_max
  "1nq8ug4": "Küçük ses bobini (10 N sınıfı)", // Small voice-coil (10 N class)
  "177ats4": "Lineer motor bobini (500 N sınıfı)", // Linear motor coil (500 N class)
  "fkr9xi": "Akım kaynağı sürüşü (yüksek Rs)", // Current-source drive (high Rs)
  "rwq560": "Diklik S = (Bℓ)²/R", // Steepness S = (Bℓ)²/R
  "1gsrs9n": "F için akım", // Current for F
  "1awxyou": "F'deki ısı", // Heat at F
  "1oy0edr": "P_max'ta sürekli kuvvet", // Continuous force at P_max
  "1pic7z6": "Gereken gerilim", // Voltage needed
  "crujdt": "Elektriksel τ_e = L/R", // Electrical τ_e = L/R
  "txyjis": "EM sönüm c", // EM damping c
  "1d8625b": "Azami dF/dt (sarsıntı)", // Max dF/dt (jerk)
  "1r8bsal": "V_s'de statik kuvvet", // Static force at V_s
  "1c6bwy5": "Kütle–yay–sönümleyici", // Mass–spring–damper
  "1oz7183": "Kütle–yay", // Mass–spring
  "xf9qix": "Tek serbestlik dereceli sistemin doğal frekansı, sönümü, Q'su, esnekliği, iletkenliği ve basamak yanıtı.", // Natural frequency, damping, Q, compliance, transmissibility and step response of a single 
  "1qslmzu": "Her hareket sisteminin yapı taşı. Kütle, direngenlik ve sönümü ayarlayın; esnekliği, zemin titreşimlerinin iletimini, kutup konumlarını ve zaman yanıtını görün.", // The building block of every motion system. Set mass, stiffness and damping to see the comp
  "16i0wlj": "Dinamik", // Dynamics
  "db96wa": "Kütle m", // Mass m
  "195l95g": "Mekanik", // Mechanics
  "1qlyfkj": "Direngenlik k", // Stiffness k
  "16kqnaw": "Sönüm oranı ζ", // Damping ratio ζ
  "hq78ci": "Basamak kuvveti F₀", // Step force F₀
  "1smgd4x": "Uyarım", // Excitation
  "231ci5": "Bozucu frekansı", // Disturbance frequency
  "qpl8uv": "Az sönümlü esnek mafsallı tabla (ζ = 0,01)", // Lightly damped flexure stage (ζ = 0.01)
  "585wej": "Kritik sönümlü (ζ = 1)", // Critically damped (ζ = 1)
  "1cjz6zz": "Titreşim yalıtıcı, 500 kg'da 1 Hz", // Vibration isolator, 1 Hz on 500 kg
  "de143m": "Kitap 4.4.2 yayla taşınan kütle, f₀ ≈ 3,3 Hz", // Book 4.4.2 spring-supported mass, f₀ ≈ 3.3 Hz
  "1s6kuzu": "Doğal frekans f₀", // Natural frequency f₀
  "18n8cvu": "Kalite faktörü Q", // Quality factor Q
  "74rwam": "Statik esneklik", // Static compliance
  "1p2wg7d": "Tepe esneklik", // Peak compliance
  "1vpzwh4": "Sönümlü frekans", // Damped frequency
  "102gxd6": "İşlemsel yükselteç katları ve aktif filtreler", // Op-amp stages and active filters
  "ash7cn": "Op-amp'ler & filtreler", // Op-amps & filters
  "1vmqyio": "Bir yükselteç katının kazanç–bant genişliği, dönüş hızı ve gürültüsü; Sallen-Key filtre tasarımı ve faz bedeli; fotodiyot transempedans yükselteci.", // Gain–bandwidth, slew rate, noise of an amplifier stage; Sallen-Key filter design and its p
  "nfdrsq": "Sensör elektroniği kontrol döngüsünün içindedir. Her kat gürültü ekler, her filtre kesim frekansında faz gecikmesi ekler. Yükselteci, örtüşme önleyici filtreyi ve fotodiyot ön katını boyutlandırın ve döngüye neye mal olduklarını görün.", // Sensor electronics sit inside the control loop. Every stage adds noise, and every filter a
  "82whm4": "Elektronik", // Electronics
  "1qhh3sj": "Kazanç–bant genişliği çarpımı", // Gain–bandwidth product
  "9yehkp": "Op-amp", // Op-amp
  "17effhk": "Dönüş hızı", // Slew rate
  "1l95iid": "Gerilim gürültüsü e_n", // Voltage noise e_n
  "glu81a": "Akım gürültüsü i_n", // Current noise i_n
  "1tc03pk": "Evirmeyen kazanç", // Non-inverting gain
  "gf1qi2": "Yükselteç katı", // Amplifier stage
  "1k0fxg6": "Geri besleme direnci R_f", // Feedback resistor R_f
  "zycqa5": "Kaynak direnci", // Source resistance
  "1n48cjx": "Çıkış genliği (tepe)", // Output amplitude (peak)
  "1kfkcuv": "Filtre kesim frekansı", // Filter cut-off
  "15bh1mm": "2. dereceden alçak geçiren (Sallen-Key, birim kazanç)", // 2nd-order low-pass (Sallen-Key, unity gain)
  "nrnldq": "Yanıt tipi", // Response
  "rglgq8": "Butterworth (Q = 0,707)", // Butterworth (Q = 0.707)
  "196esfh": "Bessel (Q = 0,577)", // Bessel (Q = 0.577)
  "1x20qfn": "Chebyshev 1 dB (Q = 0,957)", // Chebyshev 1 dB (Q = 0.957)
  "3qdwrf": "Seçilen C₂ (toprağa)", // Chosen C₂ (to ground)
  "fbbkwd": "Hareket döngüsü kesim frekansı", // Motion loop crossover
  "1msg4i8": "Transempedans R_f", // Transimpedance R_f
  "2i1iwz": "Fotodiyot transempedans yükselteci", // Photodiode transimpedance amplifier
  "103y9f9": "Fotodiyot + giriş kapasitansı", // Photodiode + input capacitance
  "1k7ldp4": "Hassas, düşük gürültülü (OPA sınıfı 1,1 nV)", // Precision low-noise (OPA-class 1.1 nV)
  "1rhmsgq": "Hızlı kat, 10 kHz örnekleme için örtüşme önleyici", // Fast stage for 10 kHz sampling anti-alias
  "1u75xed": "PSD / dört bölgeli fotodiyot ön katı", // PSD / quadrant photodiode front-end
  "ma4oig": "Döngü f_c'sinde faz bedeli", // Phase cost at loop f_c
  "ho7ggk": "Kat bant genişliği", // Stage bandwidth
  "eaw9a5": "Tam güç bant genişliği", // Full-power bandwidth
  "12ujlhl": "Girişe indirgenmiş gürültü", // Input-referred noise
  "5ltq17": "Çıkış gürültüsü (RMS)", // Output noise (RMS)
  "1yc56r": "Filtre grup gecikmesi", // Filter group delay
  "p2nmd4": "TIA geri besleme C_f", // TIA feedback C_f
  "vzplpo": "PID döngü şekillendirme tasarımcısı", // PID loop-shaping designer
  "iyjhj3": "PID tasarımcısı", // PID designer
  "w35n8g": "Evcilleştirilmiş bir PID'yi bir model ya da ölçülmüş bir FRF üzerinde α kuralıyla ayarlayın. Payları, S, T, Nyquist, basamak yanıtını ve sayısal C kodunu görün.", // Tune a tamed PID with the α-rule on a model or a measured FRF. See margins, S, T, Nyquist,
  "q3mc0m": "İstediğiniz kesim frekansını seçin. Araç D etkisini, evcilleştirmeyi ve integratörü kitabın α kuralıyla yerleştirir ve kazancı kesim frekansında bire ölçekler. Ardından gecikme ve rezonanslar dahil döngünün gerçekte ne başardığını gösterir ve sonucu sayısal bir filtreye dönüştürür.", // Pick the crossover frequency you want. The tool places the D-action, taming and integrator
  "s6awzi": "Hareket kontrolü", // Motion control
  "5sldpf": "Sistem modeli", // Plant model
  "13c41f6": "Sistem", // Plant
  "em73v2": "Kütle (+ isteğe bağlı yay)", // Mass (+ optional spring)
  "1hzrlhm": "İki cisimli, eş konumlu sensör", // Two-body, collocated sensor
  "7826ks": "İki cisimli, eş konumlu olmayan sensör", // Two-body, non-collocated sensor
  "1trbp3g": "Rijit cisim + modlar (modal toplam)", // Rigid body + modes (modal sum)
  "tcp54p": "Ölçülmüş FRF (veri yapıştırın)", // Measured FRF (paste data)
  "1dn990q": "Hareketli kütle m", // Moving mass m
  "mhidx4": "Askı direngenliği k", // Suspension stiffness k
  "1nlr7ds": "Askı sönümü ζ", // Suspension damping ζ
  "150ortu": "İkinci kütle m₂", // Second mass m₂
  "1eiwdrx": "Bağlantı direngenliği k₁₂", // Coupling stiffness k₁₂
  "14vobct": "Bağlantı sönümü ζ₁₂", // Coupling damping ζ₁₂
  "depfs4": "Döngü gecikmesi", // Loop delay
  "1h631xf": "örnekleme + hesaplama + ADC", // sampling + compute + ADC
  "18gwsn6": "Hedef kesim frekansı f_c", // Target crossover f_c
  "18rvg69": "Denetleyici", // Controller
  "dmo2rt": "Frekans oranı α", // Frequency ratio α
  "go9nph": "Evcilleştirme alçak geçireni", // Taming low-pass
  "9h0s7p": "f_t'de 1. derece", // 1st order at f_t
  "1w3vsl0": "f_t'de 2. derece (ζ = 0,7)", // 2nd order at f_t (ζ = 0.7)
  "8wo6uc": "İntegratör", // Integrator
  "1t8rbfw": "Açık, f_i = f_d/α", // On, f_i = f_d/α
  "3vkx59": "Kapalı (PD)", // Off (PD)
  "2qgi2t": "Çentik filtresi", // Notch filter
  "1ve1mpl": "Çentik", // Notch
  "3tlu3u": "Kapalı", // Off
  "qvtz3k": "Açık", // On
  "1oihuyb": "Çentik frekansı", // Notch frequency
  "j2n3hv": "Çentik sıfır sönümü", // Notch zero damping
  "djhmj": "Çentik kutup sönümü", // Notch pole damping
  "1bfg7ld": "Denetleyici örnekleme hızı", // Controller sample rate
  "1y39xtv": "Sayısal uygulama", // Digital implementation
  "1lhpc4z": "Tustin ön bükme", // Tustin prewarping
  "z3ghht": "f_c'de ön bükme", // Prewarp at f_c
  "q3tvf2": "Yok (düz bilineer)", // None (plain bilinear)
  "p7i7w9": "Dışa aktarma için filtre yapısı", // Filter structure for export
  "1nyt2h1": "İkinci derece bölümler, double", // Second-order sections, double
  "1dsq8fr": "İkinci derece bölümler, 32 bit sabit nokta", // Second-order sections, fixed point 32-bit
  "z5z4ah": "İkinci derece bölümler, 16 bit sabit nokta", // Second-order sections, fixed point 16-bit
  "1619p2o": "Doğrudan biçim, tek filtre (double)", // Direct form, one filter (double)
  "17zbctd": "Kitap 4.4.2: yayla taşınan kütle, 100 Hz", // Book 4.4.2: spring-supported mass, 100 Hz
  "1xvut0u": "Serbest 5 kg tabla, 200 Hz, 100 µs gecikme", // Free 5 kg stage, 200 Hz, 100 µs delay
  "15qged9": "Kesim frekansı yakınında eş konumlu olmayan rezonans", // Non-collocated resonance near crossover
  "he5jku": "Rezonansta çentikli eş konumlu", // Collocated with notch on resonance
  "1mfhl1m": "Çok modlu tabla: 2 kg + 3 mod (modal toplam), 120 Hz", // Multi-mode stage: 2 kg + 3 modes (modal sum), 120 Hz
  "y9kvtm": "Ölçülmüş FRF örneği (2 kg tabla)", // Measured FRF example (2 kg stage)
  "1empg2d": "Kapalı döngü", // Closed loop
  "1wq9w9b": "Oransal kazanç k_p", // Proportional gain k_p
  "d8rgia": "Elde edilen kesim frekansı", // Achieved crossover
  "bu9rhi": "Faz payı", // Phase margin
  "1bzxvss": "Kazanç payı", // Gain margin
  "1lysdwt": "Tepe duyarlılık", // Peak sensitivity
  "1be3wlx": "Alt kazanç payı", // Lower gain margin
  "1o81py9": "f_i · f_d · f_t [Hz]", // f_i · f_d · f_t [Hz]
  "mv4pgv": "f_c'de gecikme faz kaybı", // Delay phase loss at f_c
  "1r3uwq0": "Ölçülmüş sistem", // Measured plant
  "1ujk0ak": "Piezoelektrik yığın eyleyici", // Piezoelectric stack actuator
  "1mngyqe": "Piezo", // Piezo
  "1op52nq": "Serbest strok, direngenlik, bloke kuvvet, yük altında strok, kapasitans, akımla sınırlı bant genişliği ve rezonans.", // Free stroke, stiffness, blocked force, loaded stroke, capacitance, current-limited bandwid
  "mnqjyh": "Bir piezo yığını, durgun uzunluğunu bir gerilimle ayarladığınız çok rijit ve çok güçlü bir yaydır. Yüksek bant genişliğinde nanometre stroklar için mükemmeldir. Elektriksel tarafı, yükseltecin şarj etmesi gereken büyük bir kondansatördür.", // A piezo stack is a very stiff, very strong spring whose rest length you set with a voltage
  "1rkb7hp": "Yığın uzunluğu", // Stack length
  "28es2n": "Yığın", // Stack
  "wqg6ai": "Kesit alanı", // Cross-section area
  "uidfjw": "Katman kalınlığı", // Layer thickness
  "y5fal6": "Young modülü (E)", // Young's modulus (E)
  "xvtikr": "Bağıl geçirgenlik εᵣ", // Relative permittivity εᵣ
  "1q5zigr": "Yoğunluk", // Density
  "qt5llg": "Azami gerilim (tek kutuplu)", // Max voltage (unipolar)
  "14b5ioq": "Sürüş ve yük", // Drive and load
  "14chcei": "Yükselteç tepe akımı", // Amplifier peak current
  "1bo8htf": "Dış yük direngenliği", // External load stiffness
  "1tt0v6o": "Taşınan kütle", // Moved mass
  "15caa7z": "Küçük yığın 5×5×9 mm", // Small stack 5×5×9 mm
  "1k8rpep": "Büyük yığın 10×10×36 mm", // Large stack 10×10×36 mm
  "1vurztu": "Yüksek gerilimli bulk yığın", // High-voltage bulk stack
  "qsso3h": "Yük altında strok", // Stroke under load
  "138m9ba": "Yığın direngenliği", // Stack stiffness
  "15ihomg": "Bloke kuvvet", // Blocked force
  "11up7q1": "Katman sayısı n", // Layers n
  "1qp16l": "Kapasitans", // Capacitance
  "19dzhp8": "Tam strok f (akım sınırı)", // Full-stroke f (current limit)
  "y2lq03": "Yük ile rezonans", // Resonance with load
  "gkyf7q": "Depolanan enerji ½CV²", // Stored energy ½CV²
  "dsj7xy": "Anahtarlamalı güç yükselteci", // Switched-mode power amplifier
  "1i1ien9": "Güç yükselteci", // Power amplifier
  "q7jcun": "Gerçek eyleyici yükü ile LC çıkış filtresi, sönüm (Zobel) devresi, dalgalanma, MOSFET kayıpları ve verim.", // LC output filter with a real actuator load, damping (Zobel) network, ripple, MOSFET losses
  "dbnci": "Anahtarlamalı bir yükselteç eyleyiciyi verimli aç/kapa darbeleriyle ve anahtarlama frekansını süzen bir LC filtreyle sürer. Endüktif bir eyleyici bu filtreyi pek sönümlemez. Sönüm devresi olmadan LC köşe frekansı civarındaki gürültü yükseltilir.", // A switched-mode amplifier drives the actuator with efficient on/off pulses and an LC filte
  "btp17u": "Çıkış katı", // Output stage
  "1nybcq8": "Köprü", // Bridge
  "1qzc1pl": "Yarım köprü", // Half bridge
  "xhjr1f": "Tam (H) köprü, çift kutuplu", // Full (H) bridge, bipolar
  "2i796b": "Bara gerilimi", // Bus voltage
  "1cb3r49": "Anahtarlama frekansı", // Switching frequency
  "mzallq": "MOSFET R_ds,on", // MOSFET R_ds,on
  "16hdhuf": "Anahtarlama geçiş süresi", // Switching transition time
  "1qu2s47": "Filtre endüktörü L", // Filter inductor L
  "iuixwu": "Çıkış filtresi", // Output filter
  "1esf58y": "Filtre kondansatörü C", // Filter capacitor C
  "1w762my": "Sönüm devresi (Zobel)", // Damping network (Zobel)
  "4jza2c": "Zobel direnci", // Zobel resistor
  "1hbj6b1": "Zobel kondansatörü", // Zobel capacitor
  "1wkoz77": "Eyleyici direnci", // Actuator resistance
  "1gv2gmy": "Eyleyici yükü", // Actuator load
  "1sepzw6": "Eyleyici endüktansı", // Actuator inductance
  "1se1xdd": "Yük akımı (RMS)", // Load current (RMS)
  "1xy2cdc": "Kitap 6.3 örneği: 1 mH / 0,33 µF, 5 Ω + 8 mH bobin", // Book 6.3 example: 1 mH / 0.33 µF, 5 Ω + 8 mH coil
  "5avbx": "Aynısı, sönüm devresi olmadan", // Same, without damping network
  "1r0ssuf": "Yüksek akımlı lineer motor sürücüsü", // High-current linear motor drive
  "1l6l8wq": "Filtre rezonans tepesi", // Filter resonance peak
  "mnlr81": "LC köşe frekansı f₀", // LC corner f₀
  "164d3kp": "f_sw'de zayıflatma", // Attenuation at f_sw
  "1uku1nr": "Endüktör dalgalanması (tepeden tepeye)", // Inductor ripple (p-p)
  "11k3i5w": "Çıkış gerilimi dalgalanması", // Output voltage ripple
  "48ep2w": "Verim", // Efficiency
  "fp7whs": "Azami çıkış gerilimi", // Max output voltage
  "g1ed93": "Yük τ_e = L_a/R_a", // Load τ_e = L_a/R_a
  "174wzfv": "Hassasiyet için hızlı hesaplar", // Precision quick-calcs
  "etdpym": "Hızlı hesaplar", // Quick calcs
  "e2k2bn": "Abbe ve kosinüs hataları, ısıl genleşme, kapasitif sensörler, interferometre çözünürlüğü ve hava kırılma indisi, Johnson gürültüsü, optik çözünürlük.", // Abbe and cosine errors, thermal expansion, capacitive sensors, interferometer resolution a
  "1mag9fp": "Bir metroloji döngüsü tasarlarken her gün yaptığınız küçük hesaplar. Her kart tek bir soruyu yanıtlar. Hepsi siz yazarken güncellenir.", // Small sums you do every day when you lay out a metrology loop. Each card answers one quest
  "1uehf8b": "Metroloji", // Metrology
  "18t13fu": "Abbe kaçıklığı", // Abbe offset
  "1z6k6j": "Abbe ve kosinüs hatası", // Abbe and cosine error
  "18ecf0t": "Kılavuz dönme hatası", // Guide rotation error
  "5df717": "Ölçülen uzunluk", // Measured length
  "1whl0c6": "Hizasızlık açısı", // Misalignment angle
  "1kk17cw": "Malzeme", // Material
  "ipjpyt": "Isıl genleşme", // Thermal expansion
  "1urn57f": "Alüminyum · 23 ppm/K", // Aluminium · 23 ppm/K
  "1paff85": "Çelik · 11,5 ppm/K", // Steel · 11.5 ppm/K
  "1yc3hv1": "Paslanmaz çelik · 16 ppm/K", // Stainless steel · 16 ppm/K
  "1kcxfyz": "Invar 36 · 1,2 ppm/K", // Invar 36 · 1.2 ppm/K
  "kqbvcs": "SiSiC · 2,6 ppm/K", // SiSiC · 2.6 ppm/K
  "y7dxw4": "Granit · 7 ppm/K", // Granite · 7 ppm/K
  "1v622id": "Zerodur · 0,05 ppm/K", // Zerodur · 0.05 ppm/K
  "1r4jlom": "Erimiş silika · 0,5 ppm/K", // Fused silica · 0.5 ppm/K
  "1kpdcfp": "Uzunluk", // Length
  "oa92x7": "Sıcaklık değişimi", // Temperature change
  "tfsg4l": "Elektrot alanı", // Electrode area
  "17z6vvq": "Kapasitif sensör", // Capacitive sensor
  "1bce54f": "Aralık", // Gap
  "1wxe01p": "Lazer dalga boyu", // Laser wavelength
  "1qofjch": "Lazer interferometre", // Laser interferometer
  "x6dp8t": "Optik katlama faktörü", // Optical fold factor
  "1c46ozk": "2 · doğrusal (köşe küp)", // 2 · linear (cube corner)
  "3bk8gz": "4 · düzlem ayna", // 4 · plane mirror
  "106f73o": "8 · çift düzlem ayna", // 8 · double plane mirror
  "ol5iod": "Elektronik interpolasyon", // Electronic interpolation
  "sdqrd1": "Havadaki ölçüm yolu", // Measurement path in air
  "1dokrf": "Hava sıcaklığı değişimi", // Air temperature change
  "17n592q": "Basınç değişimi", // Pressure change
  "1ucqhbs": "Nem değişimi", // Humidity change
  "2410g": "Direnç", // Resistance
  "1l4gx1m": "Johnson gürültüsü", // Johnson noise
  "1ujnkyd": "Sıcaklık", // Temperature
  "5lc0i": "Bant genişliği", // Bandwidth
  "183pqu0": "Dalga boyu", // Wavelength
  "oa5k9n": "Optik çözünürlük", // Optical resolution
  "1qjfr1g": "Sayısal açıklık NA", // Numerical aperture NA
  "13ppx2p": "Abbe hatası", // Abbe error
  "1nopvtc": "Isıl ΔL", // Thermal ΔL
  "8t6uk8": "İnterferometre çöz.", // Interferometer res.
  "1hti9i8": "Hava kırılma indisi hatası", // Air-index error
  "jywx4g": "Relüktans ve hibrit eyleyiciler", // Reluctance and hybrid actuators
  "p2kx07": "Relüktans", // Reluctance
  "tuwgn7": "Çekme kuvveti, akı yoğunluğu, doyma, endüktans, negatif direngenlik ve kalıcı mıknatıs ön gerilimiyle doğrusallaştırma.", // Attraction force, flux density, saturation, inductance, negative stiffness, and PM-biased 
  "vmylne": "Relüktans eyleyiciler demiri bir hava aralığı boyunca çeker. Hacim ve ısı başına Lorentz eyleyicilerinden çok daha güçlüdürler. Bedeli, akımın karesiyle ve aralığın karesinin tersiyle büyüyen bir kuvvettir; bu da denetleyicinin yenmesi gereken negatif bir direngenlik doğurur.", // Reluctance actuators pull iron across an air gap. Per unit of volume and heat they are far
  "10tsp0t": "Sarım sayısı N", // Turns N
  "9wgb0b": "Elektromıknatıs (demir relüktansı ihmal edilmiş)", // Electromagnet (iron reluctance neglected)
  "ot9hgl": "Akım I", // Current I
  "1jiwr3a": "Hava aralığı g (her biri)", // Air gap g (each)
  "1de29s6": "Kutup yüzey alanı A (her biri)", // Pole face area A (each)
  "1hjj9ia": "Devredeki aralık sayısı", // Number of gaps in circuit
  "1nx5by1": "U çekirdek = 2", // U-core = 2
  "66if70": "Doyma akı yoğunluğu", // Saturation flux density
  "qhmdus": "KM ön gerilim akı yoğunluğu B₀", // PM bias flux density B₀
  "zhjp2l": "Hibrit (KM ön gerilimli, çift taraflı)", // Hybrid (PM-biased, double-sided)
  "iab8qi": "Hızlı yönlendirme aynası eyleyicisi (küçük)", // Fast steering mirror actuator (small)
  "12v6vlw": "Manyetik yatak segmenti", // Magnetic bearing segment
  "csqvjy": "Solenoid / röle benzeri", // Solenoid / relay-like
  "kx12tv": "Çekme kuvveti", // Attraction force
  "q7wxpm": "Aralıktaki akı yoğunluğu", // Gap flux density
  "psd0vc": "Doyma için akım", // Current to saturate
  "1kxw7n8": "Kuvvet sabiti ∂F/∂I", // Force constant ∂F/∂I
  "k8x407": "Negatif direngenlik", // Negative stiffness
  "1o5xdcp": "Endüktans", // Inductance
  "1v78i56": "I'da hibrit kuvvet", // Hybrid force at I
  "1v4bo3s": "Hibrit negatif direngenlik", // Hybrid neg. stiffness
  "1qfvdih": "Metroloji döngüsünde ısıl kayma", // Thermal drift in the metrology loop
  "1cif00b": "Isıl kayma", // Thermal drift
  "1uxwr7e": "Bir ısı yükünden ve ortamdan kaynaklanan genleşme: kalıcı kayma, iletim ve taşınım zaman sabitleri, malzeme seçimi ve ısıl merkez dengelemesi.", // Expansion from a heat load and from the room: steady drift, conduction and convection time
  "12q492r": "Isıl etkiler yavaştır, ama nanometre düzeyinde genellikle son sınırı belirler (Bölüm 9.5.1.1, \"Thermal, the final frontier\"). Çerçevedeki bir ısı kaynağı onu büker ve uzatır, oda sıcaklığındaki salınımlar da her şeyi biraz oynatır. Burada malzemeyi ve geometriyi seçin, metroloji döngüsünün ne kadar ve ne hızla kaydığını görün.", // Thermal effects are slow, but at nanometre level they often set the final limit (Section 9
  "yrpvtk": "Metroloji döngüsünün parçası", // Part of the metrology loop
  "y6maub": "Alüminyum 6061 · α 23,6 ppm/K", // Aluminium 6061 · α 23.6 ppm/K
  "1xzrgqj": "Çelik (C45) · α 11,5 ppm/K", // Steel (C45) · α 11.5 ppm/K
  "1bonob1": "Paslanmaz çelik 304 · α 16,0 ppm/K", // Stainless steel 304 · α 16.0 ppm/K
  "qzv4gr": "Invar 36 · α 1,30 ppm/K", // Invar 36 · α 1.30 ppm/K
  "1ftoxbj": "Titanyum Ti-6Al-4V · α 8,60 ppm/K", // Titanium Ti-6Al-4V · α 8.60 ppm/K
  "h9lsul": "Bakır · α 16,5 ppm/K", // Copper · α 16.5 ppm/K
  "vtk6kh": "Granit · α 7,00 ppm/K", // Granite · α 7.00 ppm/K
  "gajc0g": "Alümina Al₂O₃ %99,5 · α 7,50 ppm/K", // Alumina Al₂O₃ 99.5 % · α 7.50 ppm/K
  "mtsx2f": "SiSiC seramik · α 2,60 ppm/K", // SiSiC ceramic · α 2.60 ppm/K
  "18hm9n": "Silisyum · α 2,60 ppm/K", // Silicon · α 2.60 ppm/K
  "1fr78dw": "Erimiş silika · α 0,550 ppm/K", // Fused silica · α 0.550 ppm/K
  "19z2zrk": "Zerodur (sınıf 0) · α 0,0200 ppm/K", // Zerodur (class 0) · α 0.0200 ppm/K
  "1l2wlwk": "Uzunluk (referans noktasından sensöre)", // Length (reference point to sensor)
  "vx3uzh": "Kesit", // Cross-section
  "14e9mok": "Uzak uca giren ısı", // Heat into the far end
  "38m6lm": "motor, sensör ya da elektronik", // motor, sensor or electronics
  "15dp951": "Isı yükü", // Heat load
  "oxkstr": "Düzgün sıcaklık değişimi", // Uniform temperature change
  "1zc80q": "Ortam", // Environment
  "1gvhsxn": "Hava sıcaklığı salınımı (genlik)", // Air temperature swing (amplitude)
  "809ats": "Salınımın periyodu", // Period of the swing
  "h4yrd3": "klima çevrimi", // air-conditioning cycle
  "1ei2our": "Havaya ısı transferi h", // Heat transfer to air h
  "1ha1ss5": "≈ 5 durgun hava, 20–50 zorlanmış", // ≈ 5 still air, 20–50 forced
  "1jysp1o": "Yanlardan ısı kaybı", // Heat loss along the sides
  "ileoik": "Yok (yalıtılmış, en kötü durum)", // None (insulated, worst case)
  "swxlji": "Havaya, yukarıdaki h ile", // To the air, with h above
  "1cm4iu4": "Kalınlık boyunca sıcaklık farkı", // Temperature difference across the thickness
  "12c2u0m": "bir taraf diğerinden sıcak", // one side warmer than the other
  "zxrikn": "Gradyandan kaynaklanan eğilme", // Bending from a gradient
  "1kfg834": "Gradyan yönündeki kalınlık", // Thickness in the gradient direction
  "txsyvc": "Mesnet", // Support
  "12mpcgu": "Referansta ankastre (konsol)", // Clamped at the reference (cantilever)
  "9rh41c": "İki uçtan mesnetli (ortada sehim)", // Supported at both ends (bow at mid-span)
  "13i9uum": "Dengeleme malzemesi", // Compensating material
  "15p8kdq": "Isıl merkez dengelemesi", // Thermal-centre compensation
  "k5rgvp": "Alüminyum 6061", // Aluminium 6061
  "1gzrxrd": "Çelik (C45)", // Steel (C45)
  "1trmepp": "Paslanmaz çelik 304", // Stainless steel 304
  "1u1pehc": "Invar 36", // Invar 36
  "l3b93g": "Titanyum Ti-6Al-4V", // Titanium Ti-6Al-4V
  "1r76bg4": "Bakır", // Copper
  "18t7615": "Granit", // Granite
  "126ebsx": "Alümina Al₂O₃ %99,5", // Alumina Al₂O₃ 99.5 %
  "uiar6a": "SiSiC seramik", // SiSiC ceramic
  "j8nava": "Silisyum", // Silicon
  "wbtv7": "Erimiş silika", // Fused silica
  "1kpg7l1": "Zerodur (sınıf 0)", // Zerodur (class 0)
  "r0zc49": "Kitap 9.5.1.1: 300 mm silisyum pul, 1 K daha sıcak", // Book 9.5.1.1: 300 mm silicon wafer, 1 K warmer
  "16sd35j": "Çelik metroloji çubuğu, 0,5 W sensör ısısı", // Steel metrology bar, 0.5 W sensor heat
  "198wqut": "Aynı çubuk Invar'dan", // Same bar in Invar
  "zpl17f": "Alüminyum çerçeve, 5 W motor, zorlanmış hava", // Aluminium frame, 5 W motor, forced air
  "1gk1mye": "±50 mK'lik bir laboratuvarda Zerodur referans", // Zerodur reference in a ±50 mK lab
  "jsmhi5": "Isı yükünden kayma", // Drift from the heat load
  "13cayws": "Düzgün ΔT genleşmesi", // Uniform ΔT expansion
  "11jub6k": "İletim zaman sabiti", // Conduction time constant
  "y5mgmi": "Başlangıç kayma hızı", // Initial drift rate
  "g26esy": "Taşınım zaman sabiti", // Convective time constant
  "1xyooq6": "Hava salınımından kayma", // Drift from air swing
  "1hmqx94": "Uçtaki eğilme sehimi", // Bending deflection at the end
  "564i8c": "Yörünge ve ileri besleme", // Trajectory and feedforward
  "lct7nc": "Yörünge", // Trajectory
  "1jlpx22": "Üçüncü dereceden (sarsıntı sınırlı) referanslar: hareket süresi, tepe ve RMS kuvvet, motor ısısı.", // Third-order (jerk-limited) setpoints: move time, peak and RMS force, motor heat.
  "11vadje": "Hassas bir tablada işin çoğunu ileri besleme yapar. Geri besleme yalnızca kalanı temizler. Sarsıntı sınırlı üçüncü dereceden bir referans rezonansları sakin tutar. İvme profili çarpı kütle, ileri besleme kuvvetidir.", // Feedforward does most of the work in a precision stage. Feedback only cleans up what is le
  "1yy7dcl": "Strok", // Stroke
  "zaagxg": "Hareket", // Move
  "1d6xppo": "Azami hız", // Max velocity
  "11d2713": "Azami ivme", // Max acceleration
  "10ou0tt": "Azami sarsıntı", // Max jerk
  "9w7x2e": "Hareketten sonra bekleme", // Dwell after move
  "7d9879": "Yük ve motor", // Load and motor
  "1hx233x": "Motor dikliği F²/P", // Motor steepness F²/P
  "leemqk": "Lorentz modülüne bakın", // see Lorentz module
  "1xalqss": "Pul tablası tarama benzeri hareket", // Wafer stage scan-like move
  "3ew0qi": "Uzun al-yerleştir stroku", // Long pick-and-place stroke
  "h5n6il": "Kısa adım, sarsıntı baskın", // Short step, jerk-dominated
  "ovwybh": "Hareket süresi", // Move time
  "6eptx": "Tepe hız", // Peak velocity
  "1sfa1t2": "Tepe ivme", // Peak acceleration
  "1mnd4im": "Tepe kuvvet m·a", // Peak force m·a
  "rzqk5f": "RMS kuvvet (çevrim)", // RMS force (cycle)
  "7s2jw9": "Ortalama motor ısısı", // Average motor heat
  "gh2dit": "Sarsıntı süresi t_j", // Jerk time t_j
  "xj1q6s": "İki cisimli sistem ve özmodlar", // Two-body system and eigenmodes
  "1sdojrd": "Özmodlar", // Eigenmodes
  "tcpj8a": "Özfrekanslar, mod şekilleri, anti-rezonanslar ve dört karakteristik FRF tipi.", // Eigenfrequencies, mode shapes, anti-resonances and the four characteristic FRF types.
  "6e593m": "Esnek bir bağlantıyla birleşmiş iki kütle dördüncü dereceden bir sistem gibi davranır. Nereden ittiğiniz ve nereden ölçtüğünüz (eş konumlu ya da değil), ek modun yardım edip etmeyeceğini ya da kontrol döngünüzü bozup bozmayacağını belirler.", // Two masses joined by a compliant connection behave like a fourth-order system. Where you p
  "9iid7s": "Sürülen kütle m₁", // Actuated mass m₁
  "1hkko4c": "Fiziksel iki cisim modeli", // Physical two-body model
  "3ozbzv": "Askı direngenliği k₁", // Suspension stiffness k₁
  "1kq8ubj": "0 = serbest yüzen", // 0 = free-floating
  "1ktnlo3": "Askı sönümü ζ₁", // Suspension damping ζ₁
  "1uys9ch": "Modal ağırlık α", // Modal weighting α
  "qcjmdi": "sensör konumu", // sensor position
  "1lq97ll": "Karakteristik FRF tipi gezgini", // Characteristic FRF type explorer
  "rtk5jy": "Mod frekansı f₀", // Mode frequency f₀
  "3pazch": "Modal Q", // Modal Q
  "1n6s8f5": "Yumuşak ayna bloklu serbest tabla", // Free stage with soft mirror block
  "1et36vm": "Rezonanslı yükü olan asılı kütle", // Suspended mass with resonant load
  "3d5ytf": "Eşit kütleler, rijit bağlantı", // Equal masses, stiff link
  "ivd0no": "Kitaptaki Tip III gösterimi (α = −1)", // Book Type III demo (α = −1)
  "27huiv": "İç mod f₀", // Internal mode f₀
  "1kckxby": "Rijit cisim modu", // Rigid-body mode
  "5sugvy": "Anti-rezonans (x₁)", // Anti-resonance (x₁)
  "9x70h7": "İndirgenmiş kütle μ", // Reduced mass μ
  "1inp3e7": "Eş konumlu tip", // Collocated type
  "pli3xn": "Eş konumlu olmayan", // Non-collocated
  "hatk0n": "Güvenli kesim frekansı (eş konumsuz)", // Safe crossover (non-coll.)
  "1sra32f": "Askı modu", // Suspension mode
  "1lxgat0": "Titreşim yalıtımı ve denge kütleleri", // Vibration isolation and balance masses
  "120t6vr": "Yalıtım", // Isolation
  "1lxwmx1": "Skyhook sönümlü yumuşak yalıtım, yalıtılmış çerçevenin bir iç modu, zemin titreşim kriterleri, denge kütlesi stroku ve çerçeve kuvvetleri.", // Soft isolation with skyhook damping, an internal mode of the isolated frame, floor vibrati
  "6z60y1": "Hassas bir makinenin iki savunma hattı vardır. Yumuşak bir yalıtım sistemi zemin titreşimini dışarıda tutar, denge kütleleri de makinenin kendi hızlı tablalarının tepki kuvvetlerini emer. Yalıtıcıyı pasif bir sönümleyiciyle sönümlemek yalıtımın bir kısmını boşa çıkarır. Skyhook sönümü bunu yapmaz.", // A precision machine has two lines of defence. A soft isolation system keeps floor vibratio
  "l5lazi": "Yalıtılmış kütle", // Isolated mass
  "1t9j5mr": "Yalıtım (zemin → çerçeve → yük)", // Isolation (floor → frame → payload)
  "1s6ffhk": "Yalıtıcı frekansı", // Isolator frequency
  "1xv61gm": "Pasif sönüm ζ", // Passive damping ζ
  "1qngv7t": "Skyhook sönümü ζ", // Skyhook damping ζ
  "167cyic": "Yük oranı (ör. mercek)", // Payload fraction (e.g. lens)
  "3k88iq": "Yükün iç modu", // Internal mode of payload
  "1sqtd54": "İç mod Q'su", // Internal mode Q
  "1irsvad": "Zemin titreşim seviyesi (düz)", // Floor vibration level (flat)
  "12n5eda": "VC-A · 50 µm/s", // VC-A · 50 µm/s
  "1k34eur": "VC-B · 25 µm/s", // VC-B · 25 µm/s
  "1770ntx": "VC-C · 12,5 µm/s", // VC-C · 12.5 µm/s
  "nqef39": "VC-D · 6,25 µm/s", // VC-D · 6.25 µm/s
  "ath013": "VC-E · 3,12 µm/s", // VC-E · 3.12 µm/s
  "1gzk4g1": "ISO ofis · 400 µm/s", // ISO office · 400 µm/s
  "ktb9fj": "Atölye · 800 µm/s", // Workshop · 800 µm/s
  "1uiskuy": "Yük gereksinimi", // Payload requirement
  "71ny63": "Tabla kütlesi", // Stage mass
  "1jrqg85": "Denge kütlesi", // Balance mass
  "1pikvh3": "Tabla stroku", // Stage stroke
  "131kl6r": "Tabla ivmesi", // Stage acceleration
  "vg6lg": "Denge kütlesi merkezleme frekansı", // Balance-mass centring frequency
  "7qu5ll": "Hareket tekrar frekansı", // Move repetition frequency
  "vm9eh8": "Kitap: 1 Hz hava yastıkları üzerinde 2500 kg metroloji çerçevesi", // Book: 2500 kg metrology frame on 1 Hz air mounts
  "fmia3z": "Yalnızca pasif sönüm (kauçuk benzeri)", // Passive damping only (rubber-like)
  "144inrf": "Masaüstü: 4 Hz elastomerler üzerinde 50 kg", // Benchtop: 50 kg on 4 Hz elastomers
  "ckbss0": "Yük ve gereksinim (en kötü bant)", // Payload vs requirement (worst band)
  "1a7620k": "Yük yer değiştirmesi", // Payload displacement
  "12irmcm": "Statik çökme (yay)", // Static sag (spring)
  "c6wim2": "Denge kütlesi yolu", // Balance-mass travel
  "1x8hk6d": "Tepki kuvveti", // Reaction force
  "1108uqj": "Çerçeveye giden kuvvet", // Force into frame
  "onrqou": "Hakkında", // About
  "1gf4xsb": "<b>The Design of High Performance Mechatronics</b>, 3. baskı temel alınmıştır", // Built on <b>The Design of High Performance Mechatronics</b>, 3rd ed.
  "ik91cb": "Hassas hareket sistemleri için tasarım hesaplayıcıları ve görsel açıklamalar", // Design calculators and visual explainers for precision motion systems
  "179z2k4": "Her modül canlı bir hesaplayıcıyı geldiği fiziğin yanına koyar: şema, temel denklemler ve kitabın tasarım kuralları. Girdiler bu tarayıcıda hatırlanır. Değerleri okumak için herhangi bir grafiğin üzerine gelin.", // Each module puts a live calculator next to the physics it comes from: schematic, key equat
  "bqgxho": "Girdileriniz bu tarayıcıda saklanır. Bir tasarımı arşivlemek, bir meslektaşınızla paylaşmak ya da başka bir bilgisayara taşımak için onları tek bir tasarım dosyası olarak kaydedin.", // Your inputs are kept in this browser. Save them as one design file to archive a design, sh
  "r0wnai": "Hassasiyet için temel tasarım kuralları", // Main design rules for precision
  "22zhcw": "Bölüm 9'un kapanış kuralları ve Bölüm 4.4.8'in PID tasarım adımlarından özetlenmiştir.", // Paraphrased from the closing rules of Chapter 9 and the PID design steps of Section 4.4.8.
  "bfbeqq": "<b>Probleminizi tanıyın</b>Gereksinimleri ve şartnameleri erken belirleyin ve müşteriyi tasarım kararlarına dahil edin.", // <b>Know your problem</b>Pin down requirements and specifications early, and keep the custo
  "cgl4b6": "<b>Kendi probleminizi yaratmayın</b>Bozucu kaynakları sonradan dengelemek yerine kaynağında çözün.", // <b>Don't create your own problem</b>Solve disturbance sources at the source instead of com
  "1mm3mnz": "<b>Donanımınızı tanıyın</b>En belirlenimci dinamiğe sahip dengeli bir donanım konsepti hedefleyin. Mekatronik bütünleşik tasarımdır.", // <b>Know your hardware</b>Aim for a balanced hardware concept with the most deterministic d
  "1blrgk7": "<b>Yazılım zayıf donanımı kurtarmaz</b>Kontrol yazılımı donanım kusurlarını çoğunlukla zaman ve performans pahasına gizler.", // <b>Software won't save weak hardware</b>Control software mostly hides hardware flaws at th
  "pkip5e": "<b>Geri besleme yalnızca gürbüzlük için</b>Mümkün olduğunca ileri besleme kullanın. Geri besleme belirsiz bozucularla ilgilenir.", // <b>Feedback only for robustness</b>Use feedforward as much as possible. Feedback handles t
  "1kgw9ob": "<b>Ölçmek bilmektir</b>Yalnızca ölçülebilen şey hassas olabilir. Tüm metroloji döngüsünü tasarlayın.", // <b>Measuring is knowing</b>Only what can be measured can be precise. Design the whole metr
  "1812a3u": "<b>Zamanlama esastır</b>Örnekleme, hesaplama ve iletişimdeki gecikme faz payını yer. Bütçesini çıkarın.", // <b>Timing is essential</b>Latency in sampling, computation and communication eats phase ma
  "1ecp1ip": "<b>PID başlangıç noktası</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>, f<sub>i</sub> = f<sub>c</sub>/10 (α ≈ 3) yaklaşık 45–55° faz payı verir. Döngü şekillendirmeyle iyileştirin.", // <b>PID starting point</b>f<sub>d</sub> = f<sub>c</sub>/3, f<sub>t</sub> = 3·f<sub>c</sub>,
  "vbjc34": "Kavramsal tasarım ve makullük kontrolleri için basitleştirilmiş, doğrusal, toplu parametreli modeller. Nihai tasarımları ayrıntılı modeller ve ölçümlerle doğrulayın. Bölüm numaraları gözden geçirilmiş 3. baskıya (2020) aittir.", // Simplified, linear, lumped-parameter models intended for concept design and sanity checks.
  "2ap0kw": "Daha fazla mühendislik aracı", // More engineering tools
  "dpmjo6": "MIT Lisansı", // MIT License
  "1b6d3z8": "Yüksek hassasiyetli hareket sistemleri üzerinde çalışan mühendisler, tasarımcılar ve öğrenciler için ücretsiz, tarayıcı tabanlı hesaplayıcılar ve görsel açıklamalar: kütle-yay dinamiği ve özmodlar, titreşim yalıtımı, sayısal C kodu dışa aktarımlı PID döngü şekillendirme, yörüngeler ve ileri besleme, Lorentz, relüktans ve piezo eyleyiciler, op-amp filtreleri, anahtarlamalı yükselteçler, dinamik hata bütçeleri, ısıl kayma, örnekleme ve hassasiyet için hızlı hesaplar. Tüm hesaplamalar tarayıcınızda çalışır ve her modül denklemlerini gösterir. Tasarımlar bir dosyaya kaydedilip oradan açılabilir. Her modülün bir paylaşım bağlantısı ve yazdırılabilir bir raporu vardır; arayüz İngilizce, Almanca, Felemenkçe, Türkçe ve İspanyolca olarak kullanılabilir.", // A free, browser-based set of calculators and visual explainers for engineers, designers an
  "1fbknbf": "Modeller mekatronik tasarım üzerine açık literatürü, özellikle R. Munnig Schmidt, G. Schitter, A. Rankers ve J. van Eijk'in <i>The Design of High Performance Mechatronics</i> kitabının gözden geçirilmiş 3. baskısını (IOS Press / Delft University Press, 2020) izler. Bölüm numaraları bu kitaba aittir. Şekiller yeniden çizilmiş, metin kendi sözlerimizle aktarılmıştır. Yazarlar ya da yayıncı ile bağlantılı değildir ve onlar tarafından onaylanmamıştır.", // The models follow the public literature on mechatronic design, mainly <i>The Design of Hig
  "vtlv41": "E. Tozlu tarafından yapılmıştır. Daha fazla mühendislik aracı: <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> ve <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_bl
  "141lz5y": "<a href=\"https://github.com/ehcrea/mechatronics-design-toolkit/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">MIT Lisansı</a> altında açık kaynaklıdır; kaynak kodu <a href=\"https://github.com/ehcrea/mechatronics-design-toolkit\" target=\"_blank\" rel=\"noopener\">GitHub</a>'dadır.", // Open source under the <a href="https://github.com/ehcrea/mechatronics-design-toolkit/blob/
  "hpuf1r": "<strong>İşinize yaradı mı?</strong> Bu araç herkes için ücretsizdir ve onu boş zamanlarımda geliştiriyorum. Gelişimini Patreon'da destekleyebilirsiniz.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spa
  "59qaop": "<span aria-hidden=\"true\">♥</span> Patreon'da destekleyin", // <span aria-hidden="true">♥</span> Support me on Patreon
  "lb7m66": "Sonuçlar basitleştirilmiş doğrusal modellerden elde edilen tasarım rehberliğidir. Kritik tasarımları ayrıntılı modeller ve ölçümlerle doğrulayın.", // Results are design guidance from simplified linear models. Confirm critical designs with d
  "857epw": "{} içinde geri giren uzunluk", // Re-entrant length in {}
  "1816zp9": "Toplam #σ", // Total #σ
  "1uknwst": "# şurada görünür", // # appears at
  "1dvu333": "%# oturma süresi ≈", // # % settling ≈
  "mkg1lk": "İletkenlik @ #", // Transmissibility @ #
  "epochj": "Esneklik @ #", // Compliance @ #
  "1c7vrcq": "Referans", // Reference
  "6cub1w": "Bu girdileri referans olarak sakla: grafikler ve sonuçlar değişikliklerinizin yanında onları gösterir", // Keep these inputs as a reference: plots and results then show it next to your changes
  "14f44q1": "Noktalı eğriler ve „Referans” satırları referans tasarımı gösterir.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "Çizilen verileri CSV olarak indir", // Download the plotted data as CSV
  "16derum": "Güçler toplanır, genlikler toplanmaz", // Power adds, amplitudes don't
  "1wy92cg": "Bağımsız rastgele kaynaklarda varyanslar toplanır. Toplam standart sapma, toplanan güçlerin kareköküdür (RSS). Güç spektral yoğunluğu (PSD) hertz başına gücü verir. Düşük frekanstan yükseğe integral almak kümülatif güç spektrumunu (CPS) verir ve son değeri σ²'dir. CPS'teki basamaklar hatanın tam olarak nereden geldiğini gösterir.", // For independent random sources the variances add. The total standard deviation is the root
  "gvvurp": "Kitap „kümülatif genlik spektrumu” (ASD'nin integrali) çizilmemesi konusunda uyarır. Bu geniş ve zayıf gürültüye fazla ağırlık verir ve son değeri RMS değildir.", // The book warns not to plot a "cumulative amplitude spectrum" (the integral of the ASD). It
  "1h188e4": "Bu bütçe nasıl kullanılır", // How to use this budget
  "q2f1d6": "Her kaynağı <em>ilgi noktasında</em> göründüğü gibi girin. „(PID)” türleri şekillendirmeyi PID tasarımcısındaki döngüyle sizin yerinize yapar: sensör gürültüsü T'den, zemin veya ayar noktası bozucuları S'den, kuvvet gürültüsü (yükselteç, kablolar, hava akışı) ise süreç duyarlılığı G·S'den geçer.", // Enter each source as it appears <em>at the point of interest</em>. The "(PID)" types do th
  "1i7sxbm": "Katkıya göre sıralayın ve en büyüğünü ele alın. %10'luk bir katkıyı yarıya indirmek toplamı neredeyse değiştirmez.", // Sort by contribution and attack the largest. Halving a 10 % contributor barely changes the
  "1yq99m5": "Tonlar CPS'te dikey bir basamak oluşturur. Tek bir ton tüm bütçeyi tüketebilir.", // Tones add a vertical step to the CPS. One tone can use up the whole budget.
  "1t16g6e": "Kitap: 8.1.1–8.1.7 (hata istatistiği, normal dağılım, kaynakların birleştirilmesi, PSD ve kümülatif güç, gürültü kaynakları).", // Book: 8.1.1–8.1.7 (error statistics, normal distribution, combining sources, PSD and cumul
  "1krddy7": "Hata kaynakları", // Error sources
  "1as0bqd": "Toplam varyansa katkı", // Contribution to total variance
  "r5qyuw": "Kaynak", // Source
  "vwifbe": "Spektrum", // Spectrum
  "i4lhtp": "Seviye", // Level
  "iq9t52": "Biçim", // Shape
  "lbatlv": "Beyaz, #. dereceden alçak geçiren", // White, #st-order LP
  "1q4pi26": "Beyaz × T (kapalı döngü)", // White × T (closed loop)
  "2rfs9h": "#/f gürültüsü", // #/f noise
  "1bem14e": "Ton (sinüs)", // Tone (sinusoid)
  "1tahfj8": "Bant sınırlı düz", // Band-limited flat
  "xd63b4": "Sensör gürültüsü × |T| (PID)", // Sensor noise × |T| (PID)
  "fco5v6": "Konum bozucusu × |S| (PID)", // Displacement dist. × |S| (PID)
  "olnj0q": "Kuvvet gürültüsü × |G·S| (PID)", // Force noise × |G·S| (PID)
  "wtge7t": "ASD [m/√Hz]", // ASD [m/√Hz]
  "yqjhuv": "kullanılmıyor", // not used
  "7yq7w6": "RMS [m]", // RMS [m]
  "i25y42": "f_alt–f_üst ör. ##", // f_low–f_high e.g. ##
  "1mhf9am": "ASD [N/√Hz]", // ASD [N/√Hz]
  "joww7e": "ASD @# [m/√Hz]", // ASD @# [m/√Hz]
  "4qjpby": "beyaza geçiş [Hz]", // corner to white [Hz]
  "ex7mih": "frekans [Hz]", // frequency [Hz]
  "6s185z": "PID ile şekillenen kaynaklar <a href=\"#pid\">PID tasarımcısındaki</a> mevcut döngüyü kullanır: kütle süreci, m = # g, f<sub>c</sub> = #, α = #. Döngüyü orada değiştirin, bu bütçe onu izler.", // PID-shaped sources use the current <a href="#pid">PID designer</a> loop: mass plant, m = #
  "osxrft": "gereksinim # · aşıldı", // requirement # · exceeds
  "gtjajh": "gereksinim ÷ #σ", // requirement ÷ #σ
  "83a6q5": "varyansın %#'i", // # % of variance
  "1qh6aer": "Yükselteç/eyleyici kuvvet gürültüsü", // Amplifier/actuator force noise
  "10d4e1q": "Kaynak başına güç spektral yoğunluğu", // Power spectral density per source
  "iscrvd": "Frekans [Hz]", // Frequency [Hz]
  "6i86aw": "PSD [m²/Hz]", // PSD [m²/Hz]
  "jcafuz": "Sensör gürültüsü (interferometre)", // Sensor noise (interferometer)
  "1kxyii": "Zemin titreşiminden kalan", // Floor vibration residual
  "1gq0zb7": "Elektronik #/f kayması", // Electronics #/f drift
  "gyaj7c": "Soğutma suyu pompası tonu", // Cooling-water pump tone
  "aqnopu": "Kümülatif güç spektrumu", // Cumulative power spectrum
  "1qhtj2e": "Kümülatif varyans [m²]", // Cumulative variance [m²]
  "1c3cot": "toplam", // total
  "myfn8w": "(gereksinim/#)²", // (req/#)²
  "7ajrw7": "Gecikme fazdır", // Delay is phase
  "1ci66f4": "Sıfırıncı dereceden tutucu ortalamada yarım örnek gecikme gibi davranır. Buna bir örneklik hesaplama süresini ve dönüştürücü gecikmesini ekleyin; toplam gecikme T<sub>d</sub>, f frekansında 360·f·T<sub>d</sub> derece faz kaybettirir. Bu faz doğrudan geçiş frekansındaki paydan düşer. Geçiş frekansının 20–40 katı örnekleme frekansı yaygın bir kuraldır.", // A zero-order hold behaves on average like half a sample of delay. Add a sample of computat
  "qidsmh": "Tasarım ipuçları", // Design hints
  "1aa51n2": "Örneklemeden önce filtreleyin. Örtüşme önleyici filtre f<sub>s</sub>/2 üstündeki her şeyi bastırmalıdır ve kendisi de geçiş frekansında faz gecikmesi ekler.", // Filter before sampling. An anti-alias filter must suppress everything above f<sub>s</sub>/
  "gdc1m9": "Sigma-delta ADC'ler çok bit verir ama gecikmeleri uzundur (sayısal filtreleme). Geri besleme için kısa gecikmeli ardışık yaklaşımlı (SAR) dönüştürücüler genellikle daha iyidir.", // Sigma-delta ADCs give many bits but have long latency (digital filtering). For feedback, s
  "33jkmy": "Nicemleme gürültüsü f<sub>s</sub>/2'ye kadar beyazdır. Aşırı örnekleme ve ortalama alma, gecikme pahasına çözünürlük kazandırır.", // Quantisation noise is white up to f<sub>s</sub>/2. Oversampling and averaging buy resoluti
  "els6hx": "Kitap: 4.5.1–4.5.7 (Z düzlemi, örnekleme, filtreler), 8.4.2 (Nyquist–Shannon, örtüşme önleme), 8.4.3 (ADC'ler ve gecikme), 9.7 kural 7 „zamanlama esastır”.", // Book: 4.5.1–4.5.7 (Z-domain, sampling, filters), 8.4.2 (Nyquist–Shannon, anti-aliasing), 8
  "1rc9szu": "toplam gecikme # = # örnek", // total delay # = # samples
  "r2fckz": "bütçe #°", // #° budget
  "v5r4rx": "adım başına #", // # per step
  "1gwsbj5": "ASD #/√Hz", // ASD #/√Hz
  "43xn9x": "katlandı!", // aliased!
  "1aqxl2n": "Gecikmeden kaynaklanan faz gecikmesi", // Phase lag from delay
  "e5q8lu": "Faz [°]", // Phase [°]
  "j2ma1i": "toplam gecikme", // total delay
  "17evpmw": "yalnızca tutucu", // ZOH only
  "g0n05k": "bütçe", // budget
  "lvzyix": "Örtüşme: görünen ve gerçek frekans", // Aliasing: apparent vs true frequency
  "j9ih45": "Giriş frekansı [Hz]", // Input frequency [Hz]
  "1bhrlxy": "Görünen [Hz]", // Apparent [Hz]
  "1f8i3r1": "f_giriş", // f_in
  "ld4ukc": "görünen", // apparent
  "1xpk8mv": "test sinyali", // test signal
  "1xhbk7r": "Nyquist altında", // below Nyquist
  "1dolh3f": "Akıdan kuvvete, kuvvetten ısıya", // From flux to force to heat
  "p67wt1": "Manyetik alandaki bir akıma etkiyen kuvvet F = Bℓ·I'dır. Aynı Bℓ zıt EMK sabitidir, çünkü hareket eden bir bobin jeneratör gibi çalışır. Bobindeki ısı I²R'dir. İkisi birlikte, bobinin nasıl sarıldığına bağlı olmayan bir başarım sayısı olan <b>dikliği</b> (S) verir. Daha ince telle ve daha çok sarımla yeniden sarmak gerilimi ve akımı değiştirir ama S'yi değiştirmez.", // The force on a current in a magnetic field is F = Bℓ·I. The same Bℓ is the back-EMF consta
  "1dsow7a": "Düşük empedanslı bir yükselteç (gerilim kaynağı) zıt EMK'nın akım akıtmasına izin verir. Bu, hoparlörde iyi ama hassas bir tablada kötü olan bir sönüm verir, çünkü zemin titreşimini eyleyici üzerinden iletir. Bu yüzden hassas sistemler akım kaynağı yükselteçleri (yüksek R<sub>s</sub>) kullanır ve τ<sub>e</sub> = L/R'yi küçük tutar.", // A low-impedance (voltage) amplifier lets back-EMF currents flow. That adds damping, which 
  "8w8cmn": "bobin akımı düzlem dışına · alan aşağı · kuvvet yana", // coil current out of page · field down · force sideways
  "nlh6d5": "S'yi yörünge modülündeki RMS kuvvete ve tablanın kaldırabileceği ısıya göre seçin: S ≥ F²<sub>rms</sub>/P<sub>maks</sub>.", // Choose S from the trajectory module's RMS force and the heat the stage can take: S ≥ F²<su
  "1sa39u4": "Kısa bobinler (bobin boşluktan kısa) strok boyunca Bℓ'yi sabit tutar. Uzun bobinler mıknatıs başına daha çok kuvvet verir ama taşan kısım için yer gerektirir.", // Under-hung coils (coil shorter than the gap) keep Bℓ constant over the stroke. Over-hung c
  "jevjak": "Gerilim payını kontrol edin: en kötü noktada V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt.", // Check the voltage headroom: V<sub>s</sub> &gt; IR + Bℓ·v + L·dI/dt at the worst point.
  "17p8x4p": "Kitap: 5.2.1 (Lorentz kuvveti), 5.2.2 (jeneratör), 5.2.6 (başarım sayıları), 5.4.1 (öz endüktans, sarsıntı sınırı, elektromanyetik sönüm).", // Book: 5.2.1 (Lorentz force), 5.2.2 (generator), 5.2.6 (figures of merit), 5.4.1 (self-indu
  "4a1f7k": "IR + Bℓv, pay #", // IR + Bℓv, headroom #
  "gphbm1": "köşe #", // corner #
  "1g6kbac": "zaman sab. m/c = #", // time const. m/c = #
  "omgj85": "sarsıntı #/s³", // jerk #/s³
  "vbiksb": "V_s/R·Bℓ (kısa süreli)", // V_s/R·Bℓ (short term)
  "11u7iu5": "Volt başına kuvvet F/V (kilitli bobin)", // Force per volt F/V (blocked coil)
  "1ozyk2d": "Isı ve kuvvet", // Heat vs force
  "1qntxv8": "Kuvvet [N]", // Force [N]
  "x8xmcr": "Güç [W]", // Power [W]
  "y8zoce": "P_maks", // P_max
  "1uyk0pa": "çalışma noktası", // operating point
  "crb36n": "Model ne söylüyor", // What the model says
  "9ukrji": "Bir yaya ve sönümleyiciye bağlı kütle ikinci dereceden bir sistemdir. Doğal frekansın altında yanıtı yay belirler (uyum 1/k'dır). Üstünde yanıtı kütle belirler (uyum 1/(mω²) ile düşer, −2 eğimi veya „kütle çizgisi”). Doğal frekansta yanıt kalite faktörü Q ile tepe yapar. Bu tepeyi yalnızca sönüm sınırlar.", // A mass on a spring with a damper is a second-order system. Below the natural frequency the
  "1e7zr1d": "Geçirgenlik", // Transmissibility
  "vi5gm5": "„Duvar” (bir zemin veya makine gövdesi) hareket ettiğinde yay ve sönümleyici bu hareketi kütleye iletir. Yalıtım ancak √2·f₀ üstünde başlar. Bu noktanın üstünde sönümleyici <em>zarar verir</em>, çünkü −2 yerine −1 eğimli bir düşüş verir. Bu yüzden hassas yalıtıcılar düşük direngenlik ve az sönüm kullanır, gerektiğinde de aktif sönüm (skyhook) uygular.", // When the "wall" (a floor or machine frame) moves, the spring and damper pass that motion o
  "mrx4m9": "Statik hassasiyeti kütle değil direngenlik belirler: 10⁶ N/m'lik bir destek üzerindeki 1 N'luk bir bozucu 1 µm verir.", // Stiffness, not mass, sets static precision: a 1 N disturbance on a 10⁶ N/m support gives 1
  "1yytd8w": "Metallerde malzeme sönümü ζ ≈ 0,001–0,01'dir, bu yüzden esnek mafsallar 50–500 Q ile rezonansa girer.", // Material damping in metals is ζ ≈ 0.001–0.01, so flexures resonate with Q of 50–500.
  "ynsc2m": "%2'ye oturma yaklaşık 4/(ζω₀) sürer. Hafif sönümlü modlar yavaş oturur.", // Settling to 2 % takes about 4/(ζω₀). Lightly damped modes settle slowly.
  "koels1": "Kritik sönüm (ζ = 1) aşımsız en hızlı yanıttır. ζ ≈ 0,7 en düz genliği verir.", // Critical damping (ζ = 1) is the fastest response without overshoot. ζ ≈ 0.7 gives the flat
  "10qja12": "Kitap: 3.2.1–3.2.4 (dinamik uyum, sönüm, Q faktörü, geçirgenlik).", // Book: 3.2.1–3.2.4 (dynamic compliance, damping, Q-factor, transmissibility).
  "187p1k": "sönüm c = #·s/m", // damping c = #·s/m
  "16xhvg": "statiğe göre × #", // × # vs static
  "j4iqi7": "yay #/k", // spring #/k
  "1jd3l61": "kütle çizgisi", // mass line
  "1kqqpv7": "Uyum X/F", // Compliance X/F
  "ty7bzb": "Geçirgenlik X/X_zemin", // Transmissibility X/X_floor
  "1uj9u8t": "F₀ = # için basamak yanıtı", // Step response to F₀ = #
  "1o46ljx": "Zaman [s]", // Time [s]
  "9mmmnh": "Yer değiştirme [m]", // Displacement [m]
  "14juluq": "s düzleminde kutuplar", // Poles in the s-plane
  "taaeu1": "Re(s) [rad/s]", // Re(s) [rad/s]
  "ypmdi4": "Im(s) [rad/s]", // Im(s) [rad/s]
  "ix62v0": "aşırı sönümlü", // overdamped
  "15w888f": "Bir opamp GBW/G üstünde ideal değildir", // An op-amp is not ideal above GBW/G
  "wgk365": "Geri beslemeyle kapalı döngü kazancını dirençler belirler, ama yalnızca açık döngü kazancının tükendiği frekansa kadar: f<sub>-3dB</sub> ≈ GBW/G<sub>gürültü</sub>. Bunun altında da katman faz gecikmesi ekler. Geçiş frekansının „çok üstündeki” bir filtre orada yine de faz kaybettirir. Bu gecikme döngüde ek bir gecikme gibi davranır.", // With feedback the closed-loop gain is set by resistors, but only up to the frequency where
  "kxfppw": "Kitaptan opamp tasarım kuralları: negatif geri beslemeyle girişler eşit gerilimdedir ve içlerine akım akmaz.", // Book design rules for op-amps: with negative feedback the inputs are at equal voltage, and
  "srh7w4": "Bir hareket döngüsündeki örtüşme önleyici filtre için Bessel tercih edin. En doğrusal faza sahiptir, dolayısıyla yaklaşık 1/(Qω₀)'lık saf bir gecikme gibi davranır.", // For an anti-alias filter in a motion loop, prefer Bessel. It has the most linear phase, so
  "1qdrviw": "Düşük direnç değerleri ısıl gürültüyü ve akım gürültüsünü düşük tutar. Çok düşük değerler opamp çıkışını yükler ve bozulmayı artırır.", // Low resistor values keep thermal and current noise down. Very low values load the op-amp o
  "g17kee": "Bir fotodiyot yükseltecinde diyot kapasitansı ve R<sub>f</sub> geri besleme döngüsünde bir kutup oluşturur. C<sub>f</sub> olmadan katman çınlar veya salınır.", // In a photodiode amplifier, the diode capacitance and R<sub>f</sub> form a pole inside the 
  "oxprfo": "Kitap: 6.2.3–6.2.4 (geri beslemeli opamp, tasarım kuralları, evirmeyen ve transempedans yükselteçleri), 6.2.7 (yüksek dereceli filtreler), 6.2.8 (gerçek opampların sınırları), 8.1.7.2 (elektronik gürültü).", // Book: 6.2.3–6.2.4 (op-amp with feedback, design rules, non-inverting and transimpedance am
  "zxi983": "Sallen-Key eleman değerleri", // Sallen-Key component values
  "1hsxdr0": "Transempedans yükselteci", // Transimpedance amplifier
  "xz5j5p": "filtre #° + yükselteç #° @ #", // filter #° + amplifier #° at #
  "f6pl9d": "GBW / G", // GBW / G
  "68vh4x": "dönüş hızıyla sınırlı", // slew-rate limited
  "1plt578": "# üzerinde #/√Hz", // #/√Hz over #
  "sqdpea": "gecikme olarak f_c'de ≈ #°", // ≈ #° at f_c as delay
  "5eupgh": "sinyal bant genişliği #", // signal bandwidth #
  "5yizvo": "Kazanç ve frekans", // Amplifier gain vs frequency
  "1gt1o1p": "Kazanç [V/V]", // Gain [V/V]
  "zockrk": "açık döngü (tek kutup)", // open loop (single pole)
  "1gc667u": "kapalı döngü G = #", // closed loop G = #
  "1rpzqpj": "GBW/G", // GBW/G
  "11y44iv": "döngü f_c", // loop f_c
  "1bumcs1": "Butterworth", // Butterworth
  "h0yf5z": "Bessel", // Bessel
  "1w29n2x": "Chebyshev # dB", // Chebyshev # dB
  "1d3vovd": "Alçak geçiren filtre yanıtları", // Low-pass filter responses
  "i3gxwe": "giriş", // in
  "1bh3dy7": "çıkış", // out
  "5rr0mp": "R (ikisi)", // R (both)
  "izf7v1": "C₁ (geri besleme)", // C₁ (feedback)
  "13lndkf": "C₂ (toprağa)", // C₂ (to ground)
  "12bxua6": "Gereken opamp GBW'si (≳ #·Q·f₀)", // Op-amp GBW needed (≳ #·Q·f₀)
  "hhm4vw": "En yakın E#/E# değerlerini seçin. C#G/NP# kondansatörler kullanın, çünkü seramik X#R'nin kapasitansı gerilimle kayar.", // Pick the nearest E#/E# values. Use C#G/NP# capacitors, because ceramic X#R capacitance dri
  "13mxzwf": "Transempedans", // Transimpedance
  "1c1monk": "Geri besleme kondansatörü C<sub>f</sub>", // Feedback capacitor C<sub>f</sub>
  "106npz7": "Sinyal bant genişliği #/(#πR<sub>f</sub>C<sub>f</sub>)", // Signal bandwidth #/(#πR<sub>f</sub>C<sub>f</sub>)
  "1j1ddny": "Dengelenmemiş çınlama", // Uncompensated ringing at
  "1vq2ual": "R<sub>f</sub> ısıl gürültüsü (çıkış)", // R<sub>f</sub> thermal noise (output)
  "smcxkq": "Eşdeğer giriş akımı gürültüsü", // Equivalent input current noise
  "1p7ao5b": "Daha yüksek R<sub>f</sub> daha çok kazanç ve daha az akım gürültüsü (∝ #/√R<sub>f</sub>) verir, ama bant genişliği azalır (∝ #/√R<sub>f</sub>). Yüksek frekansta gürültüye e<sub>n</sub>·C<sub>d</sub> terimi hâkim olur.", // Higher R<sub>f</sub> gives more gain and less current noise (∝ #/√R<sub>f</sub>), but less
  "mm2o92": "Evcilleştirilmiş PID için α kuralı", // The α-rule for a tamed PID
  "1n9224z": "Asılma frekansının üstünde bir konumlama tablası −180° fazlı saf bir kütle gibi görünür. Bir PID denetleyici, alçak geçirenle „evcilleştirilmiş” bir türev alıcıyla geçiş frekansı civarında faz ilerlemesi ekler, yalnızca düşük frekanslarda çalışan bir integratörle birlikte. Kitap bu köşe frekanslarını birbirinden α ≈ 3 katsayısıyla ayırır:", // Above its suspension frequency a positioning stage looks like a pure mass with −180° phase
  "93mezq": "α = 3 ile geçiş frekansındaki faz ilerlemesi, integratör ve gecikme kayıplarından önce yaklaşık 53°'dir. Daha büyük α, düşük frekans kazancı pahasına pay kazandırır. Daha küçük α tersini yapar. T<sub>d</sub> gecikmesi 360·f<sub>c</sub>·T<sub>d</sub> derece kaybettirir.", // With α = 3 the phase lead at crossover is about 53° before integrator and delay losses. Ra
  "16uhcgz": "Kitaptaki tasarım adımları (4.4.8), özetle", // Book design steps (4.4.8), condensed
  "1mn5dt0": "<b>P:</b> bozucu frekanslarındaki izin verilen duyarlılıktan en düşük döngü kazancını çıkarın. Bu ilk geçiş frekansını f<sub>c,1</sub> verir.", // <b>P:</b> derive the minimum loop gain from the allowed sensitivity at the disturbance fre
  "1alblmp": "<b>D:</b> f<sub>d</sub> ≈ 0,6·f<sub>c,1</sub>'de türev almaya başlayın ve f<sub>t</sub> = 10·f<sub>d</sub>'de durun. Geçiş frekansı f<sub>c,2</sub> ≈ 3·f<sub>d</sub>'ye kayar.", // <b>D:</b> start differentiating at f<sub>d</sub> ≈ 0.6·f<sub>c,1</sub> and stop at f<sub>t
  "y6chnm": "<b>I:</b> f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0,1·f<sub>c,2</sub> altında integral alın.", // <b>I:</b> integrate below f<sub>i</sub> ≈ f<sub>d</sub>/3 ≈ 0.1·f<sub>c,2</sub>.
  "ap7sw2": "<b>Optimize edin:</b> tüm döngüyü gereksinimlere göre sola veya sağa kaydırın. Ardından α, çentik ve alçak geçirenlerle şekillendirin.", // <b>Optimise:</b> shift the whole loop left or right against the requirements. Then loop-sh
  "gs23em": "Sonuçları okumak", // Reading the results
  "1jmvoi0": "35–50° faz payı, 6 dB üstünde kazanç payı ve 6 dB altında tepe duyarlılığı |S|<sub>maks</sub> (modül payı 0,5 üstünde) hedefleyin.", // Aim for a phase margin of 35–50°, a gain margin above 6 dB, and a peak sensitivity |S|<sub
  "10tjx44": "Su yatağı etkisi: S'yi düşük frekansta bastırmak onu geçiş frekansı civarında yükseltir.", // The waterbed effect: suppressing S at low frequency raises it near crossover.
  "1h7xs9q": "Koşullu kararlılık: integratör ve kütleyle üç integratör vardır. Yaklaşık 10 katlık bir kazanç düşüşü de döngüyü kararsız yapar.", // Conditional stability: with integrator and a mass there are three integrators. A gain drop
  "kkij6x": "Çok mod: modal toplam", // Many modes: the modal sum
  "1flidi1": "Gerçek bir tablanın birden fazla rezonansı vardır. Bölüm 3.3, eyleyicideki yanıtı katı cisim artı her doğal mod için bir kütle-yay terimi olarak yazar; her birinin etkin modal kütlesi M<sub>eff</sub>'dir. Modal süreç oluşturucu tam olarak bu toplamı kullanır, böylece bir FE modelinden veya modal testten modları girebilirsiniz.", // A real stage has more than one resonance. Section 3.3 writes its response at the actuator 
  "1if6kln": "Katı cisimle aynı fazda bir mod (pozitif M<sub>eff</sub>) bir anti-rezonanstan sonra rezonans verir: denetlemesi kolaydır. Ters fazda bir mod (negatif M<sub>eff</sub>) öncesinde anti-rezonans olmadan rezonans ve 360°'lik faz düşüşü verir: geçiş frekansını bunun epey altında tutun.", // A mode in phase with the rigid body (positive M<sub>eff</sub>) gives a resonance after an 
  "1qw48fj": "s'den z'ye", // From s to z
  "1td7f2k": "Tustin (çift doğrusal) dönüşümü s'yi K(z−1)/(z+1)'e eşler. f<sub>c</sub>'de ön bükme ile ayrık denetleyici geçiş frekansında sürekli olanla tam olarak örtüşür. f<sub>s</sub>'yi en az 10× f<sub>c</sub> (tercihen 20–40×) tutun ve döngü gecikmesine yarım örnek (tutucu) artı hesaplama süresi ekleyin.", // The Tustin (bilinear) transform maps s → K(z−1)/(z+1). With prewarping at f<sub>c</sub> th
  "da5ltq": "Uygulama için filtre ikinci dereceden kesitlere bölünür. Kutupları z = 1'e yakın tek bir yüksek dereceli polinom, katsayılar yuvarlandığında doğruluğu hızla kaybeder; biquad zinciri kaybetmez. Sabit nokta seçeneği her katsayıyı seçilen kelime uzunluğuna yuvarlar, bunun yanıta etkisini gösterir ve integratör kutbunu tam olarak z = 1'de tutar.", // For the implementation, the filter is split into second-order sections. One high-order pol
  "78jstw": "Kitap: 4.5 (Z düzlemi, Tustin), 4.3.1 (duyarlılık fonksiyonları), 4.3.2 (kararlılık payları), 4.4.2 (yay yataklı kütle), 4.4.7 (döngü şekillendirme, α, çentikler), 4.4.8 (tasarım adımları).", // Book: 4.5 (Z-domain, Tustin), 4.3.1 (sensitivity functions), 4.3.2 (stability margins), 4.
  "1wa9fvs": "Modal süreç oluşturucu", // Modal plant builder
  "1ywyr0b": "Süreç katı cisim (hareketli kütle m, asılma k, yukarıdaki ζ) artı her doğal mod için bir satırdır: <code>f [Hz], ζ, M_eff [kg]</code>. M<sub>eff</sub> eyleyici ve sensördeki etkin modal kütledir (bölüm 3.3, denk. 3.97). Küçük bir M<sub>eff</sub> güçlü bir mod demektir. Negatif bir M<sub>eff</sub> modu katı cisimle ters faza koyar, eş konumlu olmayan bir sensördeki gibi. En fazla 8 mod.", // The plant is the rigid body (moving mass m, suspension k, ζ above) plus one row per eigenm
  "12r543u": "Ölçülen frekans yanıtı", // Measured frequency response
  "gubrbw": "Her frekans için bir satır yapıştırın: <code>f [Hz], genlik, faz [derece]</code>; virgül, sekme veya boşlukla ayrılmış. Eyleyici girişinden sensör çıkışına süreci m/N cinsinden (veya kendi tutarlı birimlerinizle) kullanın. # ile başlayan satırlar yok sayılır. Veriler bu tarayıcıda kalır.", // Paste one row per frequency: <code>f [Hz], magnitude, phase [deg]</code>, separated by com
  "1jx5bvi": "Genlik dB cinsinden", // Magnitude in dB
  "1haenuq": "Genlik doğrusal", // Magnitude linear
  "6jkp31": "Denetleyici katsayıları", // Controller coefficients
  "1uom25b": "Sayısal uygulama (Tustin)", // Digital implementation (Tustin)
  "64ciqk": "faz payı #° · |S|maks # dB", // phase margin #° · |S|max # dB
  "quoqe": "Kararlı", // Stable
  "qa2rw6": "seri biçim", // series form
  "ezgnkb": "koşullu kararlı · #", // conditionally stable · #
  "jky36t": "Açık döngü L = C·G, denetleyici C ve süreç G", // Open loop L = C·G, controller C and plant G
  "1ez9ov1": "Duyarlılık S ve tümleyen duyarlılık T", // Sensitivity S and complementary sensitivity T
  "1xbvid5": "Genlik [dB]", // Magnitude [dB]
  "fp8k6i": "# civarında L'nin Nyquist'i", // Nyquist of L near #
  "7eg2dg": "|S| = # dB çemberi", // |S| = # dB circle
  "mfmazt": "birim çember", // unit circle
  "5etmp1": "Ayar noktasına basamak yanıtı (aşım %#)", // Reference step response (overshoot # %)
  "og2xid": "konum y", // position y
  "9fp8lh": "Bozucu kuvvetten konuma: açık döngü ve kapalı döngü", // Force disturbance to position: open loop vs. closed loop
  "dhmuty": "Uyum [m/N]", // Compliance [m/N]
  "qeeik3": "G (denetimsiz)", // G (no control)
  "ea748": "G·S (servo)", // G·S (servo)
  "c75rso": "Büyüklük", // Quantity
  "1m2g8kq": "Değer", // Value
  "1az3v8k": "Anlamı", // Meaning
  "1azdhu1": "k<sub>p</sub> (seri)", // k<sub>p</sub> (series)
  "10a8wy4": "Yukarıdaki seri biçimin kazancı", // Gain of the series form above
  "159nv33": "k<sub>p</sub> (paralel)", // k<sub>p</sub> (parallel)
  "dhow9y": "k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)", // k<sub>p</sub>(# + ω<sub>i</sub>/ω<sub>d</sub>)
  "o1rczz": "k<sub>d</sub>", // k<sub>d</sub>
  "1ja290n": "k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>", // k<sub>p</sub>/ω<sub>d</sub> = k<sub>p</sub>·τ<sub>d</sub>
  "f2adv8": "k<sub>i</sub>", // k<sub>i</sub>
  "1u6pxwh": "k<sub>p</sub>·ω<sub>i</sub>", // k<sub>p</sub>·ω<sub>i</sub>
  "xlp8hq": "Türev alıcı ve evcilleştirme zaman sabitleri", // Differentiator and taming time constants
  "1gbztah": "Kapalı döngü kutupları", // Closed-loop poles
  "1eqh9t0": "En büyük normalize reel kısım # (negatif = kararlı). Gecikme #. dereceden Padé olarak modellenmiştir.", // Max normalised real part # (negative = stable). The delay is modelled as a #nd-order Padé.
  "h8dk0j": "Tepe kuvvet, birim basamak", // Peak force, unit step
  "3vijaj": "Metre basamak başına denetleyici çıkışı. Büyük hareketler için ileri besleme kullanın.", // Controller output per metre of step. Use feedforward for large moves.
  "17io2do": "Denetleyici derecesi #. f<sub>c</sub>'de ayrık filtre süreklisinden #e# dB ve #e#° sapar. Gerçek döngüde sıfırıncı dereceden tutucu f<sub>c</sub>'de yaklaşık #° ek gecikme ekler (yarım örnek); bunu yukarıdaki döngü gecikmesine dahil edin.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "10lp5xd": "sürekli C(s)", // continuous C(s)
  "1dlb790": "ayrık C(z)", // discrete C(z)
  "2c1xdu": "Denetleyici: # ile sürekli ve Tustin", // Controller: continuous vs. Tustin at #
  "1bd79t9": "b<sub>i</sub> (pay)", // b<sub>i</sub> (numerator)
  "1d5k9td": "a<sub>i</sub> (payda)", // a<sub>i</sub> (denominator)
  "1on40b8": "Doğrudan biçim: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. z = #'e yakın kutuplar bu katsayıları yuvarlamaya duyarlı yapar, bu yüzden dışa aktarım doğrudan biçimi seçmediğiniz sürece ikinci dereceden kesitler kullanır.", // Direct form: u[n] = Σ b<sub>i</sub>·e[n−i] − Σ<sub>i≥#</sub> a<sub>i</sub>·u[n−i]. Poles n
  "1hd2qof": "İkinci dereceden kesitler (bu sırayla çalıştırın)", // Second-order sections (run in this order)
  "y4psuv": "Kutup yarıçapı", // Pole radius
  "e7m88k": "Buraya kadar tepe kazanç", // Peak gain so far
  "18m3j5e": "# (integratör)", // # (integrator)
  "1kocah5": "# toplam kazanç, son kesitten sonra uygulanır", // # overall gain, applied after the last section
  "1my4vqv": "Kutuplar en yakın sıfırlarıyla eşleştirilir ve kutupları z = #'e en yakın kesitler en sona gelir; bu düşük yuvarlama gürültüsü için olağan yöntemdir. „Buraya kadar tepe kazanç”, f<sub>c</sub>/# ile f<sub>s</sub>/# arasında girişten o kesitin çıkışına kadar en büyük kazançtır: her katmanın ihtiyaç duyduğu payı gösterir.", // Poles are paired with their nearest zeros and the sections with poles closest to z = # run
  "114l631": "KARARSIZ", // UNSTABLE
  "49jnvl": "# dB'den # geçiş", // # crossings of # dB
  "c0cnn1": "en kötü durum, @ #", // worst case, @ #
  "13pudlw": "Ayar noktasına basamak yanıtı (aşım %#e+#)", // Reference step response (overshoot #e+# %)
  "1wuj8pg": "aşağıya bir FRF yapıştırın", // paste an FRF below
  "y1y3f2": "Veri yok", // No data
  "e2q44o": "koşullu kararlı değil", // not conditionally stable
  "1c6lasb": "yok", // none
  "17xi1wo": "Denetleyici derecesi #. f<sub>c</sub>'de ayrık filtre süreklisinden # dB ve #° sapar. Gerçek döngüde sıfırıncı dereceden tutucu f<sub>c</sub>'de yaklaşık #° ek gecikme ekler (yarım örnek); bunu yukarıdaki döngü gecikmesine dahil edin.", // Controller order #. At f<sub>c</sub> the discrete filter differs from the continuous one b
  "tqotr2": "#-bit katsayılar", // #-bit coefficients
  "1wjuh3": "Q biçimi", // Q format
  "on9hgv": "Q# (integratör)", // Q# (integrator)
  "j6sbv4": "# (Q#) toplam kazanç, son kesitten sonra uygulanır", // # (Q#) overall gain, applied after the last section
  "hofvbx": "<b>#-bit katsayılar:</b> f<sub>c</sub>'de yanıt #e# dB ve #e#° değişir. En büyük sapma #e# dB, # konumunda (f<sub>c</sub>/# ile f<sub>s</sub>/# arası). Nicemlenmiş tüm kutuplar birim çemberin içinde kalır; integratör kutbu tam olarak z = #'de kalır.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by #e# dB and #e#°. Large
  "196megi": "# (# × #^#) toplam kazanç, son kesitten sonra uygulanır", // # (# × #^#) overall gain, applied after the last section
  "cm61mt": "<b>#-bit katsayılar:</b> f<sub>c</sub>'de yanıt # dB ve #° değişir. En büyük sapma # dB, # konumunda (f<sub>c</sub>/# ile f<sub>s</sub>/# arası). Nicemlenmiş tüm kutuplar birim çemberin içinde kalır; integratör kutbu tam olarak z = #'de kalır.", // <b>#-bit coefficients:</b> at f<sub>c</sub> the response changes by # dB and #°. Largest d
  "vnmzgk": "Gerilimle denetlenen bir yay", // A voltage-controlled spring
  "1qafjqx": "Her seramik katman d₃₃·V kadar genişler. n katmanı üst üste koymak stroku çarpar, direngenlik ise dolu bir çubuğunki gibi kalır. Dış bir yaya karşı yığın, direngenliklerin oranında strok kaybeder. Yük çizgisi serbest stroktan (kuvvet yok) bloklama kuvvetine (hareket yok) uzanır.", // Each ceramic layer expands by d₃₃·V. Stacking n layers multiplies the stroke, while the st
  "tohe2m": "Histerezis (%10–15) ve sünme, açık döngü gerilim denetimini hassasiyetsiz yapar. Yük (şarj) denetimi histerezisi yaklaşık 5 kat azaltır. Konum sensörüyle denetim onu ortadan kaldırır.", // Hysteresis (10–15 %) and creep make open-loop voltage control inaccurate. Charge control c
  "1lpfq0v": "Seramik çekmede zayıftır. Yığına ön yük verin ve kesme ile eğilmeyi esnek kılavuzlarla uzak tutun.", // Ceramic is weak in tension. Preload the stack and keep shear and bending off it with flexu
  "1o0prp6": "Mekanik yükseltme (kollar, esnek mafsallar) direngenliği kol oranının karesiyle strok karşılığında takas eder.", // Mechanical amplification (levers, flexure hinges) trades stiffness for stroke by the lever
  "rnxd0v": "Kullanılabilir kapalı döngü bant genişliği f₀'ın bir kesridir. Akım sınırı, tam stroktaki frekansı çoğu zaman çok daha aşağıda sınırlar.", // Usable bandwidth in closed loop is a fraction of f₀. The current limit often caps full-str
  "1im02ra": "Kitap: 5.5.1–5.5.5 (piezoelektrik, dönüştürücü modelleri, doğrusal olmama, mekanik ve elektriksel yönler), 4.4.5 (piezonun PID denetimi).", // Book: 5.5.1–5.5.5 (piezoelectricity, transducer models, non-linearity, mechanical and elec
  "wcrwyb": "serbest strok # · %#", // free stroke # · # %
  "1cz3la9": "birim uzama # ‰", // strain # ‰
  "1g1ol5t": "yük # µC", // charge # µC
  "gwoq7q": "yığın kütlesi # g", // stack mass # g
  "17gpa6n": "Yük çizgisi: kuvvet ve strok", // Load line: force vs stroke
  "1032bh6": "Strok [m]", // Stroke [m]
  "1kng244": "V_maks'ta piezo", // piezo at V_max
  "an6x98": "yük yayı k_L", // load spring k_L
  "1i19oqu": "V_maks/#'de piezo", // piezo at V_max/#
  "pvci8t": "Frekansa göre en büyük sinüs strok (tepeden tepeye)", // Max sinusoidal stroke (peak-to-peak) vs frequency
  "p6867f": "Strok tepeden tepeye [m]", // Stroke p-p [m]
  "19hc2gf": "akımla sınırlı strok", // current-limited stroke
  "1g00k3h": "akım sınırı", // current limit
  "u1jp9l": "yük # mC", // charge # mC
  "i86qqb": "Plakada yerel ısı kaynağı", // Local heat source on a plate
  "9ra9pf": "Plakada ısı", // Heat on a plate
  "18tsyp8": "Yerel bir ısı kaynağı çevresinde 2B sıcaklık alanı, iki nokta arası kayma, havaya ısı kaybı ve bir yüz ısıtıldığında zamana bağlı eğilme.", // 2-D temperature field around a local heat source, drift between two points, heat lost to t
  "1v7htwu": "Bir taban plakasındaki motor, sensör kafası veya yükselteç sıcak bir nokta oluşturur. Plaka orada en çok genişler, böylece plakadaki iki nokta arasındaki mesafe konumlarına bağlı bir miktar kayar. Tek yüzün ısıtılması plakayı ayrıca eğer; önce güçlü, ısı içeri işledikçe daha az. Kaynağı ve ölçüm noktalarını yerleştirin, neyin ne kadar hızlı hareket ettiğini görün.", // A motor, a sensor head or an amplifier on a base plate makes a warm spot. The plate grows 
  "1702v8j": "Plaka", // Plate
  "re1651": "Uzunluk x", // Length x
  "ub5wik": "Genişlik y", // Width y
  "1l8hu45": "Kalınlık", // Thickness
  "1q4a202": "Havaya ısı transferi h (her yüz)", // Heat transfer to air h (each face)
  "xgdpyw": "Kaynaktan gelen ısı", // Heat of the source
  "ereddv": "Yerel ısı kaynağı", // Local heat source
  "15awhob": "Kaynak konumu x", // Source position x
  "150wvzc": "Kaynak konumu y", // Source position y
  "1ph1sp5": "Kaynak boyutu (kare)", // Source size (square)
  "sy1ofx": "Referans noktası A, x", // Reference point A, x
  "1n6em0i": "Ölçüm noktaları", // Measurement points
  "so22qy": "Referans noktası A, y", // Reference point A, y
  "1uqcvt5": "Sensör noktası B, x", // Sensor point B, x
  "1ugda46": "Sensör noktası B, y", // Sensor point B, y
  "qoilfl": "Tek yüze giren ısı akısı", // Heat flux into one face
  "1ga9uum": "ışınım, bir lamba veya ısıtıcı ped", // radiation, a lamp or a heater mat
  "rxe4wy": "Tek yüzü ısıtma (eğilme)", // Heating one face (bending)
  "vki4me": "Diğer yüz", // Other face
  "mggxkn": "Yalıtılmış (plaka ısınır)", // Insulated (the plate warms up)
  "1sg2s0m": "Ortam sıcaklığında tutulan (soğutulmuş plaka)", // Held at ambient (cooled plate)
  "1pc8t51": "x boyunca destek", // Support along x
  "ioz0xv": "Bir ucundan ankastre (konsol)", // Clamped at one end (cantilever)
  "1wlrj7g": "Alüminyum taban plakası, köşeye yakın 5 W motor", // Aluminium base plate, 5 W motor near a corner
  "19ip9bt": "Aynı plaka paslanmaz çelikten", // Same plate in stainless steel
  "mb2un5": "Granit masa, ortada 2 W sensör kafası", // Granite table, 2 W sensor head in the middle
  "1nfnthg": "SiSiC tutucu, 0,5 W sıcak nokta, üstten 20 W/m²", // SiSiC chuck, 0.5 W hot spot, 20 W/m² on top
  "1aqgmyj": "Isı nereye gider", // Where the heat goes
  "13v2t3r": "Yerel bir kaynağın ısısı plaka içinde, çerçevenin ortam sıcaklığında tuttuğu kenarlara doğru yayılır ve iki yüzden havaya çıkar. Sıcaklık kaynakta tepe yapar ve plakadaki iletim ile havaya kayıp arasındaki oranın belirlediği bir mesafede düşer. İyi iletkenden kalın bir plaka ısıyı uzağa yayar ve tepeyi düşük tutar. Kötü iletkenden ince bir plaka sıcak, yerel bir nokta alır.", // The heat of a local source spreads through the plate to the edges, which the frame keeps a
  "255jxh": "İki nokta arası kayma", // Drift between two points
  "1u45cc8": "Serbestçe genleşebilen bir parça, iki nokta arasındaki çizgi boyunca integre edilmiş sıcaklığın α katı kadar uzar. Kaynağa yakın iki nokta, soğuk taraftaki aynı mesafedeki iki noktadan çok daha fazla birbirine göre kayar. Referans ve sensörü aradaki çizgi ısıdan uzak kalacak şekilde yerleştirin, veya yalnızca toplamları önemliyse ikisini simetrik olarak iki yana koyun.", // A part that is free to expand grows by α times the temperature integrated along the line b
  "1l2mfeo": "Tek yüz ısıtıldığında eğilme", // Bending when one face is heated
  "yhw0gv": "Bir yüze giren ısı o yüzü diğerinden daha sıcak yapar; o yüz daha çok genişler ve plaka eğilir. Diğer yüz soğutuluyorsa sürekli bir sıcaklık farkı kalır ve plaka eğik kalır. Diğer yüz yalıtılmışsa plaka bütün olarak ısınmaya devam eder, ama eğrilik soğutulmuş değerin yarısına oturur. Her iki durumda da eğrilik kalınlığa bağlı değildir, yalnızca ısı akısına ve α/λ'ya bağlıdır.", // Heat entering one face makes that face warmer than the other, so it expands more and the p
  "1rmyhri": "Isıyı ölçüm çerçevesine ulaşmadan yayın: motorun altındaki bakır veya alüminyum bir ısı yayıcı tepe sıcaklığı ve yerel kaymayı düşürür.", // Spread the heat before it reaches the metrology frame: a copper or aluminium heat spreader
  "fjqf6": "Plakadaki ısıl kayma yerel bir etkidir. Isı kaynaklarını referans ile sensör arasındaki çizgiden uzak tutun.", // Thermal drift in a plate is a local effect. Keep heat sources away from the line between t
  "1w9smj2": "Tek yüz ısıtmasından gelen eğilme, ısı yükünden gelen kayma gibi α/λ ile ölçeklenir. Aynı ısı akısında SiSiC ve alüminyum paslanmaz çelik veya granitten daha az eğilir.", // Bending from heating one face scales with α/λ, as the drift from a heat load does. SiSiC a
  "lumi60": "Zaman sabiti plaka boyutunun karesiyle büyür: büyük granit masaların ısı yükü değişiminden sonra kararlı hâle gelmesi saatler sürer.", // The time constant grows with the square of the plate size: large granite tables take hours
  "d62492": "Kitap: 8.1.7 (ısıl bozucular), 9.5.1.1 (wafer tarayıcılarda ısıl etkiler). Çözümler: standart ısı iletim kuramı (çift Fourier serisi; zamana bağlı 1B iletim).", // Book: 8.1.7 (thermal disturbances), 9.5.1.1 (thermal effects in wafer scanners). Solutions
  "1y74yso": "Plakada sıcaklık artışı (kararlı durum)", // Temperature rise in the plate (steady state)
  "1yacoy8": "A ile B arası kayma", // Drift between A and B
  "1ueirou": "kararlı durum · # aralık · ortalama artış #", // steady state · # apart · mean rise #
  "czqvfd": "En yüksek sıcaklık artışı", // Peak temperature rise
  "1md11bo": "kaynakta", // at the source
  "d6at2": "A ve B'de sıcaklık", // Temperature at A and B
  "qqokis": "Plaka zaman sabiti", // Plate time constant
  "10a14uj": "plakanın en yavaş modu", // slowest mode of the plate
  "1wpxr1r": "Havaya ısı kaybı", // Heat lost to the air
  "bkaxd5": "kalanı kenarlara akar", // the rest flows to the edges
  "18h616d": "Ortada sehim", // Bow at mid-span
  "pvxdee": "tek yüz ısıtılmış · eğrilik # #/m", // heating one face · curvature # #/m
  "hqavi9": "Eğilme zaman sabiti", // Bending time constant
  "1mvg0y5": "kalınlık boyunca · plaka saatte # ısınır", // through the thickness · the plate warms # per hour
  "xktxnc": "# açıldıktan sonra A–B kayması", // Drift A–B after switching on #
  "184ehim": "Zaman [dak]", // Time [min]
  "3ffj9m": "kararlı durum", // steady state
  "1jhvg3w": "Tek yüze #/m² başladıktan sonra eğilme", // Bending after #/m² starts on one face
  "35l6pm": "Ortada sehim [m]", // Bow at mid-span [m]
  "1rrppfr": "diğer yüz yalıtılmış", // other face insulated
  "1df2o7a": "diğer yüz soğutulmuş", // other face cooled
  "1o6fyge": "Zaman [sa]", // Time [h]
  "1tdihz": "kalınlık boyunca", // through the thickness
  "1t5gi7i": "Uç sehimi [m]", // Deflection at the end [m]
  "1aycqdi": "Sinyali değil anahtarlamayı filtreleyin", // Filter the switching, not the signal
  "1bzsbj": "Köprü, ortalaması komutu izleyen bir kare dalga üretir. LC filtresi düşük frekanslı ortalamayı geçirir ve anahtarlama frekansını yaklaşık (f₀/f<sub>sw</sub>)² oranında zayıflatır. Filtrenin sönümü yükünden gelir. Bir ses bobini düşük frekansta dirençsel, ama f₀ civarında neredeyse tamamen endüktif davranır. Bu yüzden filtre neredeyse sönümsüz kalır. Çıkışa paralel bir seri RC (Zobel), DC'de güç harcamadan yaklaşık 1 kHz üstünde ona dirençsel bir yük verir.", // The bridge produces a square wave whose average follows the command. The LC filter passes 
  "6ptp6t": "Hassas sürücüler tercihen akım denetimi (yüksek çıkış empedansı) kullanır. O zaman zıt EMK sönümü, Lorentz modülünde anlatıldığı gibi, zemin titreşimini tablaya iletemez.", // Precision drives prefer current control (a high output impedance). Then back-EMF damping c
  "j6iv93": "f₀'ı akım döngüsü bant genişliğinin yaklaşık 10 katı üstünde ve f<sub>sw</sub>'yi f₀'ın en az 10 katı üstünde tutun.", // Keep f₀ about 10× above the current-loop bandwidth and f<sub>sw</sub> at least 10× above f
  "2s4o1j": "Zobel direnci dalgalanma gerilimini görür. f<sub>sw</sub>'deki gücünü kontrol edin.", // The Zobel resistor sees the ripple voltage. Check its power at f<sub>sw</sub>.
  "13w1s99": "Piezoda yük kapasitiftir ve C'ye eklenir. Yine de bir sönüm ağı gerekir, bazen de seri bir bobin.", // For a piezo the load is capacitive and adds to C. It still needs a damping network, and so
  "3qe4nt": "Rezonanslı katmanlar (bölüm 6.3.3) sıfır voltta anahtarlar. Bu, anahtarlama kayıplarının ve EMI'nin çoğunu ortadan kaldırır.", // Resonant-mode stages (Section 6.3.3) switch at zero voltage. That removes most switching l
  "lwd5s1": "Kitap: 6.3.1 (eyleyici sürücü gereksinimleri), 6.3.2 (anahtarlamalı yükselteçler, enerji akışı, H köprüsü, çıkış filtresi), 6.3.3 (rezonanslı yükselteçler).", // Book: 6.3.1 (actuator drive requirements), 6.3.2 (switched-mode amplifiers, energy flow, H
  "1pxsbrp": "Kayıpların dağılımı", // Loss breakdown
  "19xvero": "# · sönüm ağıyla", // at # · with damping network
  "1c7qfzq": "tepe yük akımının %#'i", // # % of peak load current
  "1vwk9x0": "tepeden tepeye, yakl.", // p-p, approx.
  "hv00ns": "yük #", // load #
  "12dby2k": "gereken ≥ # + L·dI/dt + EMK", // need ≥ # + L·dI/dt + EMF
  "1tof6qj": "Zobel ile", // with Zobel
  "hqqig3": "olmadan", // without
  "12ouycg": "Çıkış filtresi V_çıkış / V_köprü", // Output filter V_out / V_bridge
  "1e6ifpw": "Filtrenin gördüğü yük empedansı", // Load impedance seen by the filter
  "nzrrc4": "yalnızca eyleyici", // actuator only
  "1uzxt47": "√(L/C): kritik yük", // √(L/C): critical load
  "7rwfgs": "Kayıplar sert anahtarlama için tahminlerdir. Kapı sürme, diyot ters toparlanması ve bobin çekirdek kayıpları dahil değildir.", // Losses are estimates for hard switching. Gate-drive, diode reverse-recovery and inductor c
  "1nwh46o": "# · sönüm ağı olmadan", // at # · without damping network
  "t1yohj": "Bu değerler nereden geliyor", // Where these come from
  "1fxq4wb": "Havanın kırılma indisi duyarlılıkları, 20 °C, 101,3 kPa ve %50 bağıl nem civarındaki olağan Edlén yaklaşımlarıdır.", // Air-index sensitivities are the usual Edlén approximations near 20 °C, 101.3 kPa and 50 %R
  "vlfh8u": "cetvel ekseni", // scale axis
  "1tow7e0": "ilgi noktası", // point of interest
  "1pusmo1": "Abbe ilkesi: cetveli ilgi noktasıyla aynı hizaya koyun. Aksi hâlde kılavuzun her µrad'lık yalpası d·µrad'a mal olur.", // The Abbe principle: put the scale in line with the point of interest. Otherwise every µrad
  "11epbvv": "Birçok üst düzey tabla iş parçası düzleminde interferometrelerle ölçer ve kalanı düzeltmek için dönme ölçümü ekler.", // Many high-end stages measure in the plane of the work with interferometers, and add rotati
  "jeji4w": "Havanın kırılma indisi uzun interferometre yollarında büyük bir hata kaynağıdır. Ölü yolu kısaltın, havayı şartlandırın veya vakum kullanın.", // Air refractive index is a major error source for long interferometer paths. Shorten dead p
  "pvz38n": "Kitap: 8.7.3.1 (Abbe hatası), 8.5.2 (kapasitif sensörler), 8.7.2 (lazer interferometreler ve belirsizlik), 8.1.7.2 (elektronik gürültü), 7.4.4 (NA ve alan derinliği).", // Book: 8.7.3.1 (Abbe error), 8.5.2 (capacitive sensors), 8.7.2 (laser interferometers and u
  "1daoyau": "Hata = d·tan θ", // Error = d·tan θ
  "gimbuy": "µrad eğim başına", // Per µrad of tilt
  "agb2by": "d ofsetini küçültün veya dönmeyi ölçüp düzeltin.", // Reduce the offset d or measure the rotation and correct for it.
  "1de6zrk": "Kosinüs hatası", // Cosine error
  "1gf13zf": "Hata = L(# − cos φ)", // Error = L(# − cos φ)
  "17qd4ql": "Göreli", // Relative
  "hu95ay": "Açıda ikinci derecedendir, bu yüzden #'e hizalamak çoğu zaman yeterlidir.", // Second order in angle, so alignment to # is often enough.
  "19vks6v": "# için ΔT", // ΔT for #
  "4pjtu": "Duyarlılık dC/dd", // Sensitivity dC/dd
  "1sn6mfl": "nm başına", // Per nm
  "1vpbnrk": "Femtofarad düzeyinde değişimler: koruma halkaları ve kısa ekranlı kablolar kullanın.", // Femtofarad-level changes: use guard rings and short shielded cables.
  "1cj3d7z": "Çözünürlük", // Resolution
  "1kjfows": "Havanın Δn'i", // Δn of air
  "9cgv90": "Hava yolundaki hata", // Air path error
  "1o339zv": "Çizgi periyodu", // Fringe period
  "cgjakb": "RMS gerilim", // RMS voltage
  "1khe3mw": "Akım gürültüsü", // Current noise
  "nn2rwr": "Rayleigh sınırı", // Rayleigh limit
  "oxb58w": "Alan derinliği ±", // Depth of focus ±
  "mxrniw": "f sayısı ≈ #/(#NA)", // f-number ≈ #/(#NA)
  "1l01i5d": "Boşluktaki enerji demiri çeker", // Energy in the gap pulls the iron in
  "8ndrtk": "Demirin relüktansı çok daha düşük olduğundan manyetik enerjinin neredeyse tamamı hava boşluğundadır. Kuvvet, bu enerjinin boşluk uzunluğuyla değişimidir. Boşluk kapandıkça relüktans düşer ve aynı akımda akı artar. Yani boşluk kapandıkça kuvvet artar: negatif bir direngenlik.", // Almost all magnetic energy sits in the air gap, because iron has a much lower reluctance. 
  "15xeyzh": "Kalıcı mıknatısla doğrusallaştırma", // Linearising with a permanent magnet
  "qpk07f": "Çift taraflı bir eyleyicide kalıcı mıknatıs iki boşluğa da bir öngerilim akısı B₀ sağlar, bobin ise bir tarafa +B<sub>c</sub>, diğerine −B<sub>c</sub> ekler. Karesel terimler birbirini götürür ve kuvvet akımda doğrusal olur. Öngerilim yine de kararlı kılınması gereken negatif bir direngenlik verir.", // In a double-sided actuator a permanent magnet supplies a bias flux B₀ to both gaps, and th
  "11jthn9": "Demir doygunluğundan ve histerezisten uzak kalmak için boşluktaki B'yi yaklaşık 1,2–1,5 T altında tutun.", // Keep the gap B below about 1.2–1.5 T to stay clear of iron saturation and hysteresis.
  "1wanbkz": "Denetleyici k<sub>neg</sub> üstünde pozitif bir direngenlik sağlamalıdır. Bu yüzden manyetik yatağın P denetiminin en düşük bir kazancı vardır (bölüm 4.4.6).", // The controller must provide positive stiffness above k<sub>neg</sub>. That is why P-contro
  "yhepgj": "Yüksek frekanstaki girdap akımlarını sınırlamak için laminasyon yapın veya ferrit ya da SMC çekirdek kullanın.", // Laminate or use ferrite or SMC cores to cut eddy currents at high frequency.
  "1dn49sy": "Daha iyi tekrarlanabilirlik için akım yerine akıyı (Hall sensörü veya ölçüm bobiniyle) denetleyin. Bu aktif doğrusallaştırmadır, bölüm 5.3.5.", // For better repeatability, control flux (with a Hall sensor or sense coil) instead of curre
  "1pqrr81": "Kitap: 5.1.1 (Hopkinson yasası), 5.3.2–5.3.5 (relüktans kuvveti, hibrit eyleyici, manyetik yataklar, doğrusallaştırma).", // Book: 5.1.1 (Hopkinson's law), 5.3.2–5.3.5 (reluctance force, hybrid actuator, magnetic be
  "1siiuk8": "boşlukta B = # mT", // B = # mT in gap
  "1p4fpa9": "bu akımda", // at this current
  "1ti1xkn": "doğrusal: #/A", // linear: #/A
  "191kkqi": "Kuvvet ve akım", // Force vs current
  "8bofyt": "Akım [A]", // Current [A]
  "haqwv1": "relüktans F ∝ I²", // reluctance F ∝ I²
  "4lkhyi": "hibrit, doğrusal", // hybrid, linear
  "1w5lbih": "doygunluk", // saturation
  "1u43pwn": "Sabit akımda kuvvet ve boşluk", // Force vs gap at fixed current
  "1ft16ls": "Boşluk [m]", // Gap [m]
  "1kaylab": "nominal", // nominal
  "1954f8": "B₀ > # ayarlayın", // set B₀ > #
  "6vgnen": "Isının bir çerçeveyi hareket ettirdiği iki yol", // Two ways heat moves a frame
  "61hnpo": "Bir motor bobini, sensör kafası veya elektronik gibi bir <b>ısı yükü</b>, parçanın içinden soğutulduğu yere akar. Kararlı durumda sıcaklık yol boyunca doğrusal artar ve parça, bu sıcaklık profilinin altındaki alanın α katı kadar uzar. Bu uzama α/λ'ya bağlıdır, dolayısıyla orta α'lı iyi bir iletken, küçük α'lı kötü bir iletkeni geçebilir. Bir <b>ortam değişimi</b> tüm parçayı ısıtır. Parça α·L·ΔT kadar uzar, taşınım zaman sabitiyle yumuşatılmış olarak: durgun havadaki kalın, ağır parçalar odayı yalnızca yavaşça izler.", // A <b>heat load</b>, such as a motor coil, a sensor head or electronics, flows through the 
  "9a52jn": "T(x): kararlı durumda doğrusal", // T(x): linear in steady state
  "1scwzbv": "referans, T = T₀", // reference, T = T₀
  "gapne5": "sensör / ısı kaynağı", // sensor / heat source
  "abxdti": "Isı kaynaklarını ölçüm döngüsünün dışında tutun veya ısıyı girdiği yerde uzaklaştırın (su soğutma, Peltier), böylece yukarıdaki formüldeki P yalnızca kalan kısım olur.", // Keep heat sources out of the metrology loop, or remove the heat where it enters (water coo
  "1f9d53t": "Isı yükünden gelen kararlı durum kayması α/λ ile ölçeklenir. Tablodaki sütunu karşılaştırın: alüminyum ve SiSiC, α'larına rağmen çoğu zaman paslanmaz çelikten iyidir.", // Steady drift from a heat load scales with α/λ. Compare the column in the table: aluminium 
  "184bkxo": "Odadaki yavaş değişimler için ağır, iyi yalıtılmış bir çerçeve bir alçak geçiren filtredir. Hızlı değişimlerde yalnızca küçük α yardımcı olur.", // For slow room changes a heavy, well-insulated frame is a low-pass filter. For fast changes
  "1x8y2l9": "Kalınlık boyunca bir sıcaklık farkı parçayı eğer: bir taraf diğerinden fazla uzar. 20 mm'lik çelik bir kiriş boyunca birkaç on milikelvin, 300 mm'lik bir konsolu mikroradyanlarca eğer; Abbe ofseti bunu konum hatasına çevirir. Simetrik ısı yolları bunu önler.", // A temperature difference across the thickness bends a part: one side grows more than the o
  "1wvqtw4": "Sensörü ısıl merkeze (bölüm 8.5.2), sıcaklık değiştiğinde hareket etmeyen noktaya yerleştirin. α₁L₁ = α₂L₂ olan ikinci bir malzemeden geri dönen bir parça onu oraya taşır.", // Place the sensor at the thermal centre (Section 8.5.2), the point that does not move when 
  "ex5q08": "300 mm'lik bir silisyum wafer boyunca bir derece, kenarı yaklaşık 400 nm kaydırır (bölüm 9.5.1.1). Bu yüzden wafer'lar çok sayıda küçük çıkıntı üzerine sıkıştırılır.", // One degree over a 300 mm silicon wafer moves its edge by about 400 nm (Section 9.5.1.1). T
  "kcm2n": "Model: homojen bir çubuk, bir uç sabit sıcaklıkta, ısı diğer uçtan girer; yanlardan ya hiç ısı kaybı yok (en kötü durum) ya da havaya taşınım (kanatçık modeli). Eğilme, kalınlık boyunca doğrusal bir sıcaklık profili ve serbest, yüksüz bir kiriş varsayar. Hava sıcaklığına yanıt, toplu bir taşınım zaman sabiti kullanır (λ, h çarpı kalınlığa göre büyükse geçerli). Malzeme verileri oda sıcaklığındaki tipik değerlerdir: tedarikçinizin veri sayfasını kontrol edin.", // Model: a uniform bar, one end at a fixed temperature, heat entering the other end; along t
  "husxe7": "Kitap: 8.1.7 (bozucuların ısıl nedenleri), 8.5.2 (kapasitif sensörlerin ısıl merkezi), 9.5.1.1 (wafer tarayıcılarda ısıl etkiler). Isı denkleminin çözümü: standart ısı iletim kuramı.", // Book: 8.1.7 (thermal root cause of disturbances), 8.5.2 (thermal centre of capacitive sens
  "afizp5": "Bu geometri ve yük için malzeme karşılaştırması", // Material comparison for this geometry and load
  "1lqqwh5": "kararlı durum · parça boyunca #", // steady state · # across the part
  "iwlvzc": "α·L·ΔT, # ppm/K", // α·L·ΔT, # ppm/K
  "1hqre0h": "ısı akışının en yavaş modu", // slowest mode of the heat flow
  "12p5yb7": "açıldıktan sonra dakikada #", // # per minute after switch-on
  "ks6bi9": "genlik, her # dakikada #", // amplitude, # every # min
  "vcj8u3": "eğrilik # #/m · eğim #", // curvature # #/m · tilt #
  "1e9tfmg": "ısıl merkezi sensöre getirir (α₁L₁ = α₂L₂)", // puts the thermal centre at the sensor (α₁L₁ = α₂L₂)
  "1vs7gk6": "# açıldıktan sonra kayma", // Drift after switching on #
  "1n6s6n": "±# hava dalgalanmasından kayma", // Drift from ±# air swings
  "1eketzi": "Periyot [dak]", // Period [min]
  "b4p03v": "Genlik δL [m]", // δL amplitude [m]
  "16o4lqc": "periyot", // period
  "13ypk7k": "sizin döngünüz", // your cycle
  "eq57d1": "α [ppm/K]", // α [ppm/K]
  "1snbhdr": "α/λ [nm·m/W]", // α/λ [nm·m/W]
  "72f6pq": "Kayma, ısı yükü", // Drift, heat load
  "4fc5on": "τ iletim", // τ conduction
  "ht3n0e": "Düzgün K başına kayma", // Drift per K uniform
  "1sl2m1s": "Her malzeme için aynı uzunluk, kesit ve ısı yükü. ★ = ısı yükünden en az kayma.", // Same length, cross-section and heat load for every material. ★ = least drift from the heat
  "82o9kk": "kararlı durum · parça boyunca #e+#", // steady state · #e+# across the part
  "704w16": "kararlı durum · parça boyunca # · yan kayıplarla", // steady state · # across the part · with side losses
  "1euuw0r": "pratik olmayacak kadar uzun: daha büyük α'lı bir malzeme seçin", // impractically long: choose a material with a larger α
  "1auvs2k": "Sarsıntı neden sınırlanır", // Why limit jerk
  "17s6ndi": "İvmede bir basamak, kuvvette bir basamak demektir. Bu basamak makinenin ve çerçevenin her modunu uyarır. Sarsıntı sınırlaması kuvveti rampaya çevirir, böylece rezonans frekanslarına daha az enerji ulaşır. Hareket biraz uzar, oturma ise çok kısalır.", // A step in acceleration means a step in force. That step excites every mode of the machine 
  "3ordqa": "Kısa bir strokta profil hız sınırına (hatta ivme sınırına) hiç ulaşmaz. Araç bu durumda mesafe tutana kadar tepe hızı ikiye bölme yöntemiyle düşürür.", // When the stroke is short, the profile never reaches the velocity limit (or even the accele
  "136xorq": "İleri besleme servo hatasını kütle tahmininin doğruluğu kadar küçültür: %1'lik bir kütle hatası kuvvetin %1'ini geri beslemeye bırakır.", // Feedforward cuts the servo error by the accuracy of the mass estimate: a 1 % mass error le
  "1tgiej2": "Sarsıntıyı, sarsıntı süresi t<sub>j</sub> baskın modun yaklaşık 1/f₀'ından uzun olacak şekilde seçin. Böylece f₀'a az enerji gider.", // Choose the jerk so the jerk time t<sub>j</sub> is longer than about 1/f₀ of the dominant m
  "1y92d9b": "Isı F²<sub>rms</sub> ile gider. Daha kısa bekleme süreleri veya daha yüksek ivmeler motor ısınmasını hızla artırır.", // Heat goes with F²<sub>rms</sub>. Shorter dwell times or higher accelerations raise motor h
  "1fuh4nl": "Girdi şekillendirme ve uyarlamalı (öğrenen) ileri besleme bunu daha da iyileştirir (bölüm 4.2.2–4.2.3).", // Input shaping and adaptive (learning) feedforward refine this further (Section 4.2.2–4.2.3
  "1caqjc6": "Kitap: 4.1.2 (ileri beslemeye genel bakış), 4.2.1 (model tabanlı İB), 4.2.4 (yörünge profili oluşturma), 5.2.6 (diklik).", // Book: 4.1.2 (feedforward overview), 4.2.1 (model-based FF), 4.2.4 (trajectory profile gene
  "xy7916": "bekleme dahil döngü #", // cycle incl. dwell #
  "hj80cm": "sınıra ulaşıldı", // limit reached
  "1c36irz": "tepe #", // peak #
  "1quewx6": "Konum", // Position
  "tkd2ga": "son", // end
  "1fof39u": "Hız", // Velocity
  "14tec5i": "İleri besleme kuvveti m·a", // Feedforward force m·a
  "1heugnz": "Sarsıntı", // Jerk
  "1yi1ahz": "sınıra ulaşılmadı", // limit not reached
  "1s693mm": "Tek bakışta modal ayrıştırma", // Modal decomposition in one picture
  "df16gj": "Hafif sönümlü her yapı doğal modların toplamı olarak yazılabilir. Her mod kendi koordinatında bir kütle-yay sistemidir. Serbest bir cisim artı bir iç mod için kuvvetten sensöre yanıt", // Every lightly damped structure can be written as a sum of eigenmodes. Each mode is a mass–
  "1o8hyug": "α, modun sensörde katı cisim hareketine göre ne kadar güçlü göründüğünü karşılaştırır. Pozitif α, eyleyici ve sensör noktalarının o modda aynı fazda hareket ettiği (eş konumlu) anlamına gelir. Negatif α, birbirlerine karşı hareket ettikleri anlamına gelir. α'nın işareti ve büyüklüğü bölüm 3.4.2'deki dört karakteristik yanıt türünü verir.", // α compares how strongly the mode shows up at the sensor with the rigid-body motion. Positi
  "1m2zofh": "Tür", // Type
  "ryxthk": "Sıra", // Sequence
  "15tuga": "α &gt; 0", // α &gt; 0
  "1mb9168": "sıfır çifti, sonra kutup çifti", // zero pair, then pole pair
  "1guslbz": "−1 &lt; α &lt; 0", // −1 &lt; α &lt; 0
  "fnz93s": "kutup çifti, sonra sıfır çifti", // pole pair, then zero pair
  "1wduxwv": "kutup çifti, sonra −4 eğimi", // pole pair, then −4 slope
  "1c0gbyc": "α &lt; −1", // α &lt; −1
  "kfp5f1": "kutup çifti, sonra minimum fazlı olmayan sıfırlar", // pole pair, then non-minimum-phase zeros
  "1scx49j": "İki kütleli sistemin denklemleri", // Two-body equations
  "8xchig": "İttiğiniz yerde ölçün (eş konum). Anti-rezonans o zaman her zaman rezonanstan önce gelir, böylece faz −180°'nin üstünde kalır.", // Measure where you push (collocate). The anti-resonance always comes before the resonance, 
  "bosowi": "İlgi noktası uzaktaki kütleyse (eş konumlu olmayan sensör), geçiş frekansını yaklaşık f₀/3 ile f₀/5 altında tutun veya iç moda sönüm ekleyin.", // If the point of interest is the far mass (a non-collocated sensor), keep crossover below a
  "19t6tub": "f₀'ı yükseltmek için bağlantıyı rijitleştirin veya yükü hafifletin. f₀, μ indirgenmiş kütle olmak üzere √(k/μ) ile ölçeklenir.", // Stiffen the link or lighten the payload to raise f₀. f₀ scales with √(k/μ), where μ is the
  "5j2uqg": "Kitap: 3.2.5 (dördüncü dereceden sistem), 3.3 (modal ayrıştırma), 3.4.2 (FRF türleri I–IV).", // Book: 3.2.5 (fourth-order system), 3.3 (modal decomposition), 3.4.2 (FRF Types I–IV).
  "70gk9s": "Mod şekilleri", // Mode shapes
  "d1tpga": "FRF türü gezgini", // FRF type explorer
  "1wdvkbs": "serbest yüzen", // free-floating
  "avkw1g": "kuvvet ve sensör m₁'de", // force and sensor on m₁
  "6efc62": "Tür I", // Type I
  "1e2miqz": "sensör m₂'de", // sensor on m₂
  "znfrhc": "Tür III", // Type III
  "1wpisrt": "x₁/F eş konumlu", // x₁/F collocated
  "1wh09a4": "x₂/F eş konumlu değil", // x₂/F non-collocated
  "1gmzqm8": "katı cisim", // rigid body
  "1ol6xh8": "Kuvvetten konuma", // Force to position
  "15kocs5": "Mod # (katı cisim) · #", // Mode # (rigid body) · #
  "9vezwb": "Mod # · #", // Mode # · #
  "rnewvd": "Tür II", // Type II
  "1oi2gr8": "x_s/F_a (m = # kg)", // x_s/F_a (m = # kg)
  "1tgd7jf": "Nyquist (ölçekli)", // Nyquist (scaled)
  "11uz1wk": "tür III benzeri", // Type III-like
  "11eq4dg": "Skyhook: zemine bağlantısız sönüm", // Skyhook: damping without a connection to the floor
  "1p6jvdi": "Zemin ile çerçeve arasındaki pasif bir sönümleyici 1 Hz'lik rezonansı sönümler. Üstünde aynı sönümleyici zemin hızını çerçeveye iletir ve düşüş −2 yerine −1 olur. Skyhook sönümü çerçevenin mutlak hızını ölçer (jeofon veya integre edilmiş ivmeölçerle) ve bir Lorentz eyleyiciyle buna karşı kuvvet uygular. Çerçeve, havada sabit bir noktaya asılıymış gibi sönümlenir ve yüksek frekanstaki düşüş −2 kalır.", // A passive damper between floor and frame damps the 1 Hz resonance. Above it, the same damp
  "hwif7d": "Yükün bir iç modu (çerçevesindeki mercek) yalıtıcının bastırmadığı bir rezonans ekler. Onu yüksek ve iyi sönümlü tutun.", // An internal mode of the payload (the lens on its frame) adds a resonance that the isolator
  "10wcoj4": "Statik çökme g/ω₀²'dir (1 Hz'de 25 cm). Seviye denetimli hava yayları çökme olmadan düşük direngenlik verir.", // Static sag is g/ω₀² (25 cm at 1 Hz). Air mounts with level control give low stiffness with
  "1egke5x": "Daha ağır bir denge kütlesi daha az yer değiştirme demektir, ama daha çok alan ve hava yatağı yüzeyi gerektirir. Kitaptaki örnekte 80 kg'lık bir tabla yaklaşık 500 kg denge kütlesi gerektirir.", // A heavier balance mass means less travel, but needs more space and air-bearing area. In th
  "12on57w": "Motor stroku (1 + m<sub>s</sub>/m<sub>b</sub>) ile büyür, zıt EMK gerilimi de öyle.", // The motor stroke grows by (1 + m<sub>s</sub>/m<sub>b</sub>), and so does the back-EMF volt
  "1qyybqq": "Kuvvetleri ağırlık merkezinden uygulayın. Her ofset tepki kuvvetlerini çerçeveyi sallayan momentlere çevirir.", // Apply forces through the centre of mass. Any offset turns reaction forces into torques tha
  "12iils0": "Titreşim kriterleri (VC), üçte bir oktav bandı başına RMS hızlardır. Eğriler 8 ile 80 Hz arasında düzdür ve 8 Hz altında sabit ivmeye sahiptir. Araç bu biçimi gereksinime uygular. Zemin düz bir hız seviyesi olarak modellenmiştir; bu bir fab zemini (VC-C veya VC-D) için gerçekçidir.", // Vibration criteria (VC) are RMS velocities per one-third-octave band. The curves are flat 
  "hmj69r": "Kitap: 9.2.1 (denge kütleleri), 9.2.2 (titreşim yalıtımı, skyhook sönümü), 9.2.2.1 (hassas parçaların kendi dinamiği), 3.2.4 (geçirgenlik).", // Book: 9.2.1 (balance masses), 9.2.2 (vibration isolation, skyhook damping), 9.2.2.1 (eigen
  "aeslyq": "Tek bakışta denge kütlesi", // Balance mass in one picture
  "5dq3uz": "# @ #, izin verilen #", // # at #, allowed #
  "1kax3i8": "RMS, #–#", // RMS, #–#
  "1ogcnmv": "motor stroku #", // motor stroke #
  "1vst58z": "denge kütlesi olmadan çerçeveye", // to the frame without a balance mass
  "lp60vl": "denge kütlesiyle @ #", // with balance mass at #
  "1w7lcw7": "Geçirgenlik zemin → yük", // Transmissibility floor → payload
  "fvw9sn": "|x / x_zemin|", // |x / x_floor|
  "nvg46d": "yük, skyhook", // payload, skyhook
  "1qdrv38": "çerçeve, skyhook", // frame, skyhook
  "10n0380": "yük, aynı sönüm pasif", // payload, same damping passive
  "16v016o": "iç", // internal
  "9sqkxw": "Üçte bir oktav hızı: zemin ve yük", // One-third-octave velocity: floor vs payload
  "oa3coh": "Bant merkezi [Hz]", // Band centre [Hz]
  "1quqg19": "RMS hız [m/s]", // RMS velocity [m/s]
  "1faxtzx": "zemin", // floor
  "e610o5": "yük", // payload
  "1lr09bc": "gereksinim", // requirement
  "unwua4": "Çerçeveye ulaşan tepki kuvveti", // Reaction force reaching the frame
  "44w4ry": "F_çerçeve / F_eyleyici", // F_frame / F_actuator
  "ipf7ze": "stator çerçevede", // stator on frame
  "1skekyf": "denge kütlesiyle", // with balance mass
  "19strtx": "hareket eder", // moves
  "1lghunq": "denge kütlesi # kg", // balance mass # kg
  "1evkzlq": "tabla # kg", // stage # kg
  "1n8cxuc": "Karşılaştır", // Compare
  "clqlz2": "Mevcut tasarımı referans olarak ekle", // Add the current design as a reference
  "mh796d": "Bir tasarım dosyasından referans ekle…", // Add a reference from a design file…
  "w4nn9": "Referansları temizle", // Clear the references
  "1ndknwo": "En fazla üç referans. Dördüncüsü en eskisinin yerine geçer.", // Up to three references. Adding a fourth replaces the oldest.
  "eumzzr": "Referans #", // Reference #
  "twej0x": "Bu bir Mechatronics Design Toolkit dosyası değil.", // This is not a Mechatronics Design Toolkit file.
  "10yndjw": "Bu dosyada bu modül için girdi yok.", // This file has no inputs for this module.
  "1524bs3": "Dosya açılamadı.", // Could not open this file.
  "iswzke": "En az bir modül seçin.", // Choose at least one module.
  "23kvel": "Kenarlar", // Edges
  "mw5eey": "Çerçeve tarafından ortam sıcaklığında tutulur", // Held at ambient by the frame
  "50ndxy": "Serbest (ısı havadan ve bağlantılardan çıkar)", // Free (heat leaves through the air and the mounts)
  "5khwqt": "Kaynağın altında ısı yayıcı", // Heat spreader under the source
  "2te1de": "Isı yayıcı ve bağlantılar", // Heat spreader and mounts
  "deku7v": "Yok", // None
  "1pimbfq": "Alüminyum", // Aluminium
  "1xle4k8": "Yayıcı boyutu (kare)", // Spreader size (square)
  "1xk8der": "Yayıcı kalınlığı", // Spreader thickness
  "bgbvv9": "Bağlantı noktaları", // Mounting points
  "1oehes8": "4, köşelere yakın", // 4, near the corners
  "n5fdf5": "3, kinematik (iki köşe ve karşı kenarın ortası)", // 3, kinematic (two corners and the middle of the far side)
  "15ni1j0": "Bağlantıların kenarlardan uzaklığı", // Mount inset from the edges
  "uxhvcf": "Bağlantı başına ısıl iletkenlik", // Conductance of each mount
  "bo9cgz": "ortam sıcaklığındaki bir çerçeveye cıvata ve temas", // bolt and contact to a frame at ambient
  "ims8in": "Paslanmaz plaka, bakır yayıcı üzerinde 5 W motor", // Stainless plate, 5 W motor on a copper spreader
  "rmaft3": "3 kinematik bağlantı üzerinde alüminyum plaka, serbest kenarlar", // Aluminium plate on 3 kinematic mounts, free edges
  "wmxs47": "Yayıcılar, bağlantılar ve serbest kenarlar", // Spreaders, mounts and free edges
  "1ybxa1a": "Isı yayıcı, kaynağın altına yapıştırılmış ince bir bakır veya alüminyum plakadır. Isı akısının en yüksek olduğu yere iletkenlik ekler, böylece sıcak nokta genişler ve alçalır. Serbest kenarlı ve birkaç bağlantı noktası üzerindeki bir plaka ısısını yalnızca bağlantılardan ve havadan kaybeder. Sıcaklığı çok daha fazla yükselir ve ısı bağlantılara doğru akar, bu yüzden kayma bağlantıların nerede olduğuna bağlıdır. Bu durumlar bir ızgara üzerinde sayısal olarak çözülür; bunlar olmadan araç tam seriyi kullanır.", // A heat spreader is a thin plate of copper or aluminium bonded under the source. It adds co
  "1slrmyg": "Model: homojen bir plaka, kenarlar ortam sıcaklığında veya serbest, iki yüzde aynı ısı transfer katsayısı, tam temaslı bir yayıcı, ortam sıcaklığına noktasal ısı çıkışı olarak bağlantılar, düzlem içi alan için kalınlık boyunca düzgün sıcaklık. İki nokta arası kayma, çizgi boyunca serbest genleşmeyi varsayar (kısıt gerilmesi yok). Eğilme, düzgün bir ısı akısıyla kalınlık boyunca 1B bir model kullanır ve plakayı x boyunca bir kiriş olarak ele alır. Karmaşık biçimler ve bağlantılar için sonlu elemanlar modeli kullanın.", // Model: a uniform plate, edges at ambient temperature or free, the same heat transfer coeff
  "3q814e": "kalanı bağlantılara akar", // the rest flows into the mounts
  "17pjhf1": "%# bağlantılara, kalanı kenarlara", // # % into the mounts, the rest to the edges
  "18mrogp": "PID döngüsünün tolerans analizi", // Tolerance analysis of the PID loop
  "155o7dt": "Toleranslar", // Tolerances
  "1cf6wee": "PID tasarımcısındaki döngü üzerinde Monte Carlo: kütle, direngenlik, sönüm, rezonanslar, gecikme ve kazancı değiştirin ve payların ne sıklıkla tuttuğunu görün.", // Monte Carlo on the loop from the PID designer: vary mass, stiffness, damping, resonances, 
  "1y5qctg": "Denetleyici nominal değerlere göre ayarlanır, ama gerçek makine farklıdır: yük değişir, yaylar ve rezonanslar parçadan parçaya değişir, eyleyici ve sensör kazançları kayar. Bu sayfa PID tasarımcısındaki denetleyiciyi korur ve toleranslarınız içinde çok sayıda süreç çeker. Döngünün ne sıklıkla kararlı kaldığını ve payları karşıladığını, hangi parametrenin en çok önemli olduğunu ve en kötü durumun neye benzediğini gösterir.", // The controller is tuned on nominal values, but the real machine differs: the payload chang
  "147dt66": "Örnek sayısı", // Number of samples
  "18rwzao": "Örnekleme", // Sampling
  "am9g7f": "Dağılım", // Distribution
  "fhrlws": "Normal, tolerans = 3σ", // Normal, tolerance = 3σ
  "1ck7pcy": "± tolerans içinde düzgün", // Uniform within ± tolerance
  "1idsm7z": "Rastgele tohum", // Random seed
  "1istq11": "farklı bir örnek kümesi çekmek için değiştirin", // change it to draw a different set of samples
  "1530d66": "Kütleler (m, m₂)", // Masses (m, m₂)
  "10fzh8e": "Direngenlikler (k, k₁₂)", // Stiffnesses (k, k₁₂)
  "uwdenv": "Sönüm oranları", // Damping ratios
  "1mk37rd": "Mod frekansları (modal toplam)", // Mode frequencies (modal sum)
  "11ibuul": "Döngü kazancı (eyleyici, yükselteç, sensör)", // Loop gain (actuator, amplifier, sensor)
  "1y1n25y": "En düşük faz payı", // Minimum phase margin
  "lon3a9": "Gereksinimler", // Requirements
  "1xjef9": "En yüksek |S| tepesi", // Maximum |S| peak
  "192s8pn": "Tipik üretim yayılımı (normal, 3σ)", // Typical production spread (normal, 3σ)
  "tsd611": "Boştan doluya yük (kütle ± %40)", // Payload from empty to full (mass ± 40 %)
  "19s2ein": "En kötü köşeler (düzgün, geniş)", // Worst-case corners (uniform, wide)
  "u4px4u": "Gürbüzlük, süreç değiştiğinde koruduğunuz paydır", // Robustness is margin you keep when the plant changes
  "1hnn4ax": "Nominal değerlerle tasarlanmış bir döngü paylarını yalnızca o tek süreç için karşılar. Daha ağır bir yük geçiş frekansını düşürür, daha düşük bir eyleyici kazancı da öyle; daha sert veya daha yumuşak bir yay bir rezonansı geçiş bölgesine sokar veya çıkarır. Faz payı ve duyarlılık |S| tepesi, döngünün ne kadar değişime dayanabileceğini söyler, ama belirli bir değişimin ne kadar olası olduğunu söylemez. Bir Monte Carlo çalışması bunu yanıtlar: toleranslar içinde çok sayıda süreç çeker, denetleyiciyi sabit tutar ve kaçının gereksinimleri karşıladığını sayar.", // A loop designed on nominal values meets its margins only for that one plant. A heavier pay
  "mq1iub": "Yüzdelik değerler çoğu makinenin ne göreceğini söyler: faz payının 5. yüzdeliği, örneklerin %95'inin aştığı değerdir. Tablo her toleransın etkisini tüm örneklerden geçen bir doğruyla tahmin eder: o toleransın alt ucundan üst ucuna faz payındaki ve |S| tepesindeki değişim. Çabayı en büyük kalemlere harcayın, örneğin yük kütlesini ölçerek veya eyleyici kazancını kalibre ederek.", // The percentile values say what most machines will see: the 5th percentile of the phase mar
  "14gzg0s": "Kütle çizgisinde %x'lik bir kazanç değişimi geçiş frekansını yaklaşık %x/2 kaydırır. α kuralıyla faz ilerlemesi geniştir, bu yüzden paylar yavaş değişir: iyi evcilleştirilmiş bir PID büyük kütle ve kazanç yayılımlarına dayanır.", // On a mass line, a gain change of x % moves the crossover by about x/2 %. With the α-rule t
  "1o1liob": "Geçiş frekansına yakın bir rezonans, arızaların olağan nedenidir. Geçiş frekansını eş konumlu olmayan bir modun en az 3–5 katı altında tutun veya frekansı değişiyorsa onu daha geniş bir çentikle bastırın.", // A resonance near the crossover is the usual cause of failures. Keep the crossover at least
  "3v7gks": "Gecikme, geçiş frekansıyla orantılı faz kaybettirir: kilohertz bant genişliklerinde birkaç mikrosaniye önemlidir.", // Delay costs phase in proportion to the crossover frequency: a few microseconds matter at k
  "5twsth": "Ölçülmüş bir FRF'de yalnızca kazanç ve gecikme değiştirilebilir: gerisini ölçümün kendisi belirler.", // With a measured FRF, only the gain and the delay can be varied: the measurement itself fix
  "1d37lme": "Kitap: 4.3.1–4.3.2 (duyarlılık, kararlılık payları ve gürbüzlük), 4.4 (kütle ve yay yataklı süreçler için PID tasarımı), 3.3 (modal toplam).", // Book: 4.3.1–4.3.2 (sensitivity, stability margins and robustness), 4.4 (PID design on mass
  "djm6rn": "Hangi tolerans önemli", // Which tolerance matters
  "7e50jn": "# belirsiz parametre", // # uncertain parameters
  "ovccwz": "Denetleyici ve süreç <a href=\"#pid\">PID tasarımcısından</a> gelir: döngüyü orada değiştirin, bu analiz onu izler.", // Controller and plant come from the <a href="#pid">PID designer</a>: change the loop there 
  "106iq7v": "Sönüm ζ", // Damping ζ
  "1h1fnei": "Döngü kazancı", // Loop gain
  "1o1mkd3": "Gereksinimleri karşılayan", // Meet the requirements
  "1r84e31": "faz payı ≥ #° ve |S| tepesi ≤ # dB · # örnek", // phase margin ≥ #° and |S| peak ≤ # dB · # samples
  "1a6bofq": "Faz payı, #. yüzdelik", // Phase margin, #th percentile
  "4gl7la": "nominal #° · en düşük #°", // nominal #° · lowest #°
  "1iz2qjb": "|S| tepesi, #. yüzdelik", // |S| peak, #th percentile
  "cnkriu": "nominal # dB · en yüksek # dB", // nominal # dB · highest # dB
  "1oqyntg": "Kazanç payı, #. yüzdelik", // Gain margin, #th percentile
  "k4po3p": "nominal ∞", // nominal ∞
  "4ixbmv": "Geçiş frekansı, %#–#", // Crossover, #–# %
  "y827wu": "nominal #", // nominal #
  "eg44va": "En kötü örnek", // Worst sample
  "1dk6ibg": "# örnek için açık döngü |L|", // Open loop |L| for # samples
  "18rfd0c": "Aynı örnekler için duyarlılık |S|", // Sensitivity |S| for the same samples
  "lo81k8": "Örnekler üzerinde faz payı", // Phase margin over the samples
  "k1j9kk": "Faz payı [°]", // Phase margin [°]
  "1cgsln9": "Örneklerin payı [%]", // Share of samples [%]
  "pkhcxo": "örnekler", // samples
  "14xdpfb": "en düşük", // minimum
  "6qkf5c": "Parametre", // Parameter
  "1llx3uw": "Tolerans", // Tolerance
  "s1vm8q": "Faz payı, alt → üst", // Phase margin, low → high
  "sd86qf": "|S| tepesi, alt → üst", // |S| peak, low → high
  "khy4tv": "Kararlı örnekler üzerinde doğrusal uydurma, faz payına etkisine göre sıralı.", // Linear fit over the stable samples, sorted by the effect on the phase margin.
  "8iz9i0": "nominal # dB", // nominal # dB
  "1ne253r": "Nominal döngü", // Nominal loop
  "1n4e8kb": "önce döngüyü PID tasarımcısında düzeltin", // fix the loop in the PID designer first
  "4kqc4b": "nominal #° · en düşük —", // nominal #° · lowest —
  "19ulty1": "nominal # dB · en yüksek —", // nominal # dB · highest —
  "8alz55": "Mod # frekansı", // Mode # frequency
  "1wtcbdo": "<span><a href=\"#pid\">PID tasarımcısında</a> henüz ölçülmüş bir FRF yok: oraya bir tane yapıştırın veya örneği yükleyin.</span>", // <span>The <a href="#pid">PID designer</a> has no measured FRF yet: paste one there or load
  "o8v3bj": "PID tasarımcısına bir FRF yapıştırın", // paste an FRF in the PID designer
  "novj9f": "Kapalı döngü (FRF paylarından)", // Closed loop (from FRF margins)
  "uzlunv": "Kapalı döngü |T| (ölçüm verisi için zaman modeli yok)", // Closed-loop |T| (no time model for measured data)
  "1tlmzje": "Uyum [süreç birimleri]", // Compliance [plant units]
  "wnbc3s": "Kararlılık", // Stability
  "yzqw8a": "paylar uygun", // margins OK
  "1po2as3": "Ölçülmüş FRF'den paylar yoluyla. Açık döngünün kendisinin kararlı olduğunu varsayar.", // From the measured FRF via margins. Assumes the open loop itself is stable.
  "1cizito": "Birleşik rapor", // Combined report
  "13n0icz": "Dahil edilecek modülleri seçin. Her biri mevcut girdileriyle çalışır ve girdileri, sonuçları ve grafikleriyle art arda yazdırılır. Kendi girdileriniz olan modüller başlangıçta seçilidir.", // Choose the modules to include. Each one runs with its current inputs and is printed with i
  "1m7skbo": "Açıklamaları dahil et", // Include the explanations
  "to8z8y": "Tümünü seç", // Select all
  "mobjyh": "Hiçbirini seçme", // Select none
  "auazde": "Raporu oluştur", // Build the report
  "bk85tv": "Oynat", // Play
  "j4z771": "Duraklat", // Pause
  "6k4ohi": "Animasyon zamanı", // Animation time
  "gbxw42": "Animasyon hızı", // Animation speed
  "17305b4": "Animasyonun gösterdiği", // What the animation shows
  "1einr10": "giriş çizilemeyecek kadar hızlı", // input too fast to draw
  "jg2mmk": "Kütle hareketi kırpıldı: ölçekli değil", // Mass motion clipped: not to scale
  "vf07aq": "Ağır çekimde örnekleme", // Sampling in slow motion
  "1at17ig": "Noktalar örneklerdir. Tutulan çıkış her örneği bir sonrakine kadar tutar ve ancak hesaplama gecikmesinden sonra görünür; bu nedenle girişin ortalama yarım örnek artı bu gecikme kadar gerisinde kalır. Nyquist frekansının üzerinde örnekler girişi daha yavaş bir sinyalden ayıramaz: fazör her örnekte neredeyse tam bir tur döner ve bir filmdeki araba tekerleği gibi yavaşça dönüyormuş gibi görünür.", // The dots are the samples. The held output keeps each sample until the next one and only ap
  "1xbmwzf": "giriş", // input
  "3og4kr": "tutulan çıkış", // held output
  "7il644": "örneklerin gösterdiği", // what the samples show
  "1f3ie84": "Her örnekteki fazör", // Phasor at each sample
  "1mwodsv": "ince: giriş · solan: son örnekler", // thin: input · fading: last samples
  "ya0l88": "Örneklenen ve tutulan bir sinüsün fazörüyle birlikte animasyonu", // Animation of a sine being sampled and held, with its phasor
  "o5flu7": "Giriş örnek başına # tur döner; örnekler # tur görür, bu yüzden # değerinde görünür", // The input makes # turns per sample; the samples see # turns, so it appears at #
  "zlm8vf": "Nyquist frekansının altında: periyot başına # örnek", // Below the Nyquist frequency: # samples per cycle
  "m8tzos": "Sarsma tablası: zemin titreşir ve kütle onu izler", // Shake table: the floor vibrates and the mass follows
  "yv61b9": "Saniyede bir periyoda yavaşlatıldı. f₀ altında kütle zemini izler. f₀ yakınında zeminden daha fazla hareket eder ve yaklaşık 90° geride kalır. √2·f₀ üzerinde zeminden daha az ve ters fazda hareket eder.", // Slowed down to one cycle per second. Below f₀ the mass follows the floor. Near f₀ it moves
  "1q04x5d": "kütle", // mass
  "12dhq1h": "İletkenlik |T|", // Transmissibility |T|
  "t0xrx8": "frekans (log)", // frequency (log)
  "ev1sy2": "Titreşen bir zemin üzerinde yay ve sönümleyici üzerindeki bir kütlenin animasyonu", // Animation of a mass on a spring and damper on a vibrating floor
  "1v8kodg": "# · |T| = # · kütle zeminin #° gerisinde", // # · |T| = # · mass lags the floor by #°
  "1jwi4ah": "Bozucu frekansta", // At the disturbance frequency
  "ap4v9d": "Rezonans boyunca tarama", // Sweep through the resonance
  "9m63vt": "Kaynak açıldıktan sonra ısınma", // Warming up after the source is switched on
  "1sbdwv2": "A ile B arasındaki kayma, son değerinin oranı olarak", // Drift between A and B as a share of its final value
  "1ilocwv": "# τ · A–B kayması #", // # τ · drift A–B #
  "1jnzvht": "Bobin çalışırken", // The coil at work
  "qo3jyz": "Bobin, hareketli kütleyi sizin F kuvvetinizle, tepe hızının sizin hızınıza eşit olduğu frekansta ileri geri iter. Yükselteç dirençteki gerilim düşümünü R·I, endüktif gerilimi L·dI/dt ve zıt EMK'yı Bℓ·v sağlamalıdır. Burada kuvvet ile hız arasında 90° vardır, bu yüzden tepe gerilimi, sonuçlardaki iki tepenin aynı anda olduğunu varsayan en kötü durum IR + Bℓv'den düşüktür.", // The coil pushes the moving mass back and forth with your force F, at the frequency where i
  "18dcr0": "beslemenin üstünde: yükselteç doyuma gider", // above the supply: the amplifier saturates
  "17ummqw": "kuvvet F = Bℓ·I", // force F = Bℓ·I
  "1e9cqjk": "hız v", // velocity v
  "1mbijq7": "Alan aşağı, akım sayfadan dışarı (•) veya içeri (×)", // Field down, current out of (•) or into (×) the page
  "1oepawt": "Yükseltecin sağlaması gereken gerilim", // Voltage the amplifier must supply
  "1fuacnc": "Mıknatıs aralığında hareket eden bir bobinin ve gerilim bütçesinin animasyonu", // Animation of a moving coil in a magnet gap and its voltage budget
  "1w5hz17": "Döngü çalışırken: bir basamak, sonra bir itme", // The loop at work: a step, then a push
  "cthr29": "Kontrollü kütle önce ayar noktasının bir basamağını izler. Yarı yolda sabit bir kuvvet onu iter; büyüklüğü k<sub>p</sub> çarpı basamağın yarısıdır. Zaman her olaydan hemen sonra en yavaş akar. Kontrolcü kuvveti (yeşil), itmeyi (kırmızı) dengeleyene kadar büyür. İntegratör açıkken konum ayar noktasına döner; kapalıyken bir sapma kalır.", // The controlled mass first follows a step of the setpoint. Halfway, a constant force pushes
  "17tryq3": "ayar noktası", // setpoint
  "lhxgfy": "kontrolcü kuvveti", // controller force
  "11kui8t": "itme", // push
  "1wi0z3k": "Konum ÷ basamak boyu", // Position ÷ step size
  "umui5": "Bir basamak ve bir bozucu kuvvetten sonra kontrollü kütlenin animasyonu", // Animation of the controlled mass after a step and a force disturbance
  "1ic6472": "t = # · konum # × basamak", // t = # · position # × the step
  "d45frw": "ayar noktası basamağı", // reference step
  "16ck5ds": "bozucu kuvvet", // disturbance force
  "jk2u9i": "sabit bir kuvvet kütleyi itiyor", // a constant force pushes the mass
  "1rxpn3n": "Ağır çekimde anahtarlama", // Switching in slow motion
  "trlxqp": "Anahtarlar her periyotta bir kez konum değiştirir. Yüksek tarafta geçen sürenin payı (görev oranı) ortalama gerilimi belirler; filtre de bunu geçirir. Bobin akımı yük akımının etrafında artar ve azalır: dalgalanma %50 görev oranında en büyüktür ve uçlara doğru küçülür.", // The switches change over once per period. The share of time on the high side (the duty cyc
  "1rtoxrd": "yük", // load
  "1045dxm": "Köprü gerilimi ve ortalaması", // Bridge voltage and its average
  "f8iu40": "Bobin dalgalanma akımı (yük akımının etrafında)", // Inductor ripple current (around the load current)
  "to9k0h": "saniyede bir anahtarlama periyodu", // one switching period per second
  "vh092s": "Anahtarlanan köprünün ve dalgalanma akımının animasyonu", // Animation of the switching bridge and its ripple current
  "1y0sexl": "görev oranı % # · ortalama # · dalgalanma # p-p", // duty # % · average # · ripple # p-p
  "1lsdewt": "Örneklerin çekilmesi", // Drawing the samples
  "1fzmimf": "Her örnek, toleranslarınız içinde çekilmiş, aynı kontrolcüye sahip bir sistemdir. Duyarlılığı |S| solda gösterilir, faz payı sağdaki histograma düşer. Gereksinimleri karşılayanların payı örnekler biriktikçe oturur: az örnekle hâlâ sıçrar.", // Each sample is one plant drawn within your tolerances, with the same controller. Its sensi
  "1nw4wl3": "En yeni örneğin duyarlılığı |S|", // Sensitivity |S| of the newest sample
  "1xy128a": "Şimdiye kadarki örneklerin faz payı", // Phase margin of the samples so far
  "1yyixmk": "gereksinimleri karşılıyor", // meets the requirements
  "1owfnei": "karşılamıyor", // fails
  "16yl6iy": "Histogramı dolduran Monte Carlo örneklerinin animasyonu", // Animation of the Monte Carlo samples filling the histogram
  "8vul6m": "# / # örnek · % # gereksinimleri karşılıyor", // # of # samples · # % meet the requirements
  "1dv7jlx": "Ağır çekimde hareket", // The move in slow motion
  "ibc1k6": "Bekleme dahil tüm hareket 8 saniyede oynar. Kuvvet oku m·a, yani ileri besleme kuvvetidir. Sıçramak yerine rampa ile değiştiğine dikkat edin: sarsıntı (en alt satır) kuvvetin eğimidir ve onu sınırlamak rezonansları sakin tutar.", // The whole move plus the dwell plays in 8 seconds. The force arrow is m·a, the feedforward 
  "aubhb4": "Sarsıntı evresi: kuvvet artıyor", // Jerk phase: the force ramps up
  "rzb7xn": "Sabit ivme", // Constant acceleration
  "1drpe1h": "Sarsıntı evresi: kuvvet azalıyor", // Jerk phase: the force ramps down
  "faataw": "Sabit hız", // Constant velocity
  "3m86pv": "Frenleme: kuvvet artıyor", // Braking: the force ramps up
  "1rsjrtc": "Sabit yavaşlama", // Constant deceleration
  "1f3ndli": "Frenleme: kuvvet azalıyor", // Braking: the force ramps down
  "1j4t37j": "Bekleme: duruyor", // Dwell: standing still
  "3wop5y": "ileri besleme kuvveti m·a", // feedforward force m·a
  "1t2py59": "Ayar noktasını izleyen arabanın animasyonu", // Animation of the carriage following the setpoint
  "rtmdff": "Mod şekilleri ve anti-rezonans", // Mode shapes and the anti-resonance
  "qtwc6p": "m₁'i anti-rezonans fₐ'nın altından iç mod f₀'ın üstüne kadar sürmek için \"m₁'i taranan bir kuvvetle it\" seçeneğini seçin. fₐ'da m₂, yayı kuvveti dengeleyecek şekilde m₁'e karşı salınır: m₁ (eş konumlu sensör) neredeyse durur. f₀'da iki kütle de zıt yönlerde çok hareket eder.", // Pick “Push m₁ with a sweeping force” to drive m₁ from below the anti-resonance fₐ to above
  "1jvyfqp": "Mod 1 (rijit gövde): kütleler birlikte hareket eder", // Mode 1 (rigid body): the masses move together
  "43vdk6": "Mod 2: kütleler birbirine karşı hareket eder", // Mode 2: the masses move against each other
  "gtf0bm": "Bir yayla birleştirilmiş iki kütlenin animasyonu", // Animation of two masses joined by a spring
  "zpdech": "Mod #: # · mod #: # (yavaşlatılmış)", // Mode #: # · mode #: # (slowed down)
  "kt57u7": "m₁'i taranan bir kuvvetle it", // Push m₁ with a sweeping force
  "ka8a35": "kuvvet kesikli", // force dashed
  "hnov3u": "Hareket ÷ rijit gövde hareketi", // Motion ÷ rigid-body motion
  "18w33zg": "# · m₁ rijit gövde hareketinin # ×, m₂ # × kadar hareket ediyor", // # · m₁ moves # × and m₂ # × the rigid-body motion
  "nznspf": "Rezonans yakınında hareket kırpıldı: ölçekli değil", // Motion clipped near the resonance: not to scale
  "lause8": "Mod 1: kütleler süspansiyon üzerinde birlikte hareket eder", // Mode 1: the masses move together on the suspension
  "ov9zbh": "kararsız", // unstable
  "1q0akij": "Bütçe doluyor", // The budget filling up
  "1qmf7bc": "Bir imleç en düşük frekanstan en yükseğe ilerler ve her kaynağın varyansı arkasında birikir. Geniş bantlı gürültü bir eğim gibi, bir ton ise ani bir basamak gibi büyür. Sağ kenarda yığın toplam σ²'dir ve çubuklar her kaynağın payını gösterir.", // A cursor sweeps from the lowest to the highest frequency and the variance of each source p
  "bif0u4": "Kümülatif varyans, kaynağa göre yığılmış", // Cumulative variance, stacked by source
  "zmy5xx": "Kümülatif güç spektrumunun oluşmasının animasyonu", // Animation of the cumulative power spectrum building up
  "fxt06u": "#'e kadar: σ = #, toplam varyansın % #'i", // up to #: σ = #, # % of the total variance
  "p39o03": "Yüküne karşı yığın", // The stack against its load
  "76qb4p": "Gerilim yavaşça artıp azalır. Her katman d₃₃·V kadar uzar, bu yüzden yığın tek başına kesikli serbest stroka ulaşırdı. Yük yayı geri iter ve kendisi de bir yay olan yığın esner: çalışma noktası, bu gerilimdeki piezo doğrusunun yük doğrusunu kestiği yerdir. Yük ne kadar sertse o kadar çok strok kaybolur.", // The voltage rises and falls slowly. Every layer grows by d₃₃·V, so the stack would reach t
  "1n6u6l5": "serbest strok", // free stroke
  "olv4yl": "strok büyütülmüş çizildi", // stroke drawn enlarged
  "1etf391": "strok", // stroke
  "1nayogb": "bu gerilimdeki piezo", // piezo at this voltage
  "1by3j36": "yük yayı", // load spring
  "156j0ll": "Bir yük yayına karşı iten piezo yığınının animasyonu", // Animation of a piezo stack pushing against a load spring
  "mzdfa8": "V = # · strok #, serbest # · yüke kuvvet #", // V = # · stroke # of # free · force on the load #
  "1gsetj2": "Negatif rijitlik: çekme ve bırakma", // Negative stiffness: pull-in and release
  "4totj9": "Armatür bir yaya asılıdır; yay burada akımınızın 1,5 katında, demir daha önce doyuma gidecekse daha düşükte çekilecek şekilde seçilmiştir. Akım arttıkça aralık kapanır ve mıknatıs çekişi yay kuvvetinden hızlı büyür. Asıl aralığın üçte ikisinde eğriler artık kesişmez ve armatür dayanağa yapışır. Ancak akım çok daha fazla düştüğünde bırakır: bir kontrolcünün yenmesi gereken aynı negatif rijitlik.", // The armature hangs on a spring, chosen here so that it pulls in at 1.5 × your current, or 
  "agsipm": "Kararlı: yay mıknatıs çekişinden daha sert", // Stable: the spring is stiffer than the magnet pull
  "p8abw3": "Çekildi: mıknatısın negatif rijitliği kazandı", // Pulled in: the negative stiffness of the magnet won
  "9rr7np": "Kapalı tutuluyor: bırakması için akım çekme akımının çok altına inmeli", // Held closed: the current must drop far below the pull-in current to release
  "19gocz2": "armatür", // armature
  "1mwm4oi": "bobin", // coil
  "khsgg8": "Armatüre etkiyen kuvvet - aralık", // Force on the armature vs gap
  "k039an": "aralık", // gap
  "1keyeat": "dayanak", // stop
  "13b9m06": "mıknatıs çekişi", // magnet pull
  "rqalws": "yay", // spring
  "cbryuk": "Bir elektromıknatısın yaya karşı çektiği armatürün animasyonu", // Animation of an armature pulled in by an electromagnet against a spring
  "102ihxa": "I = # · aralık # · mıknatıs #", // I = # · gap # · magnet #
  "m0c8tk": "Aynı zeminde pasif sönümleyici veya skyhook", // Passive damper or skyhook on the same floor
  "1ny2gnl": "Zemin (altta) iki makineyi de yavaşça yükselen aynı frekansta sarsar. İzolatör frekansı f₀'da ikisi de aynı şekilde sönümlenir. Bunun üstünde pasif sönümleyici zemin hareketini çerçeveye iter; \"gökyüzüne\" bağlı skyhook sönümleyici ise bunu yapmaz: yükü giderek durgunlaşır. Üstteki küçük blok, iç modu üzerindeki yüktür.", // The floor (bottom) shakes both machines at the same frequency, which sweeps slowly upwards
  "mpqu2z": "pasif sönümleyici", // passive damper
  "1n3ynxu": "skyhook sönümleyici", // skyhook damper
  "1kxdy5y": "gökyüzü", // sky
  "3e20a8": "Yük hareketi ÷ zemin hareketi", // Payload motion ÷ floor motion
  "1afqyji": "pasif", // passive
  "1ggu93l": "skyhook", // skyhook
  "ms7zld": "Aynı titreşen zemin üzerinde pasif ve skyhook sönümlü iki makinenin animasyonu", // Animation of a passively damped and a skyhook-damped machine on the same vibrating floor
  "1uyd27": "# · yük, pasif sönümleyiciyle zeminin # katı, skyhook ile # katı hareket ediyor", // # · payload moves # × the floor with a passive damper, # × with skyhook
  "8y8r6": "Isıl kayma yavaştır: çoğu en düşük frekansın altında kalır. \"Yavaş kayma\" türü bunu Isıl kayma veya Plakada ısı modülünden alır ve yalnızca en düşük frekansın bir periyodu içinde değişen kısmı tutar; bu, kitabın gözlem süresi için verdiği pratik kuraldır. Bu penceredeki ortalama, kalibrasyon için bir ofsettir. f₀'ı düşürmek pencereyi uzatır ve kaymanın daha fazlasını içeri alır; ölçek çarpanı kaymayı ilgilenilen noktaya, örneğin bir Abbe kolu üzerinden, dönüştürür.", // Thermal drift is slow: most of it lies below the lowest frequency. The "Slow drift" type t
  "e20r2g": "Yavaş kayma (Isıl veya Plaka modülü)", // Slow drift (Thermal or Plate module)
  "lv75or": "ilgilenilen noktaya ölçek [×]", // scale to the point of interest [×]
  "16b8siv": "Isıl kayma: ısı yükü açıldı", // Thermal drift: heat load switched on
  "yryigj": "Isıl kayma: hava sıcaklığı salınımı", // Thermal drift: air temperature swing
  "olh8fi": "Plakada ısı: kaynak açıldı", // Heat on a plate: source switched on
  "lz85n8": "kayma kaynağı", // drift from
  "69f8qw": "Yavaş kayma, <a href=\"#thermal\">Isıl kayma</a> ve <a href=\"#plate\">Plakada ısı</a> modüllerinden, güncel girdileriyle alınır. En düşük frekansın bir periyodu kadar bir pencerede (#) ortalama, kalibrasyonun kaldırdığı bir ofsettir; bütçe onun etrafındaki değişimi tutar.", // Slow drift is taken from the <a href="#thermal">Thermal drift</a> and <a href="#plate">Hea
  "ybxg3c": "son kayma #, zaman sabiti #; açıldıktan sonraki pencerede # değişir, σ = #", // final drift #, time constant #; changes by # in the window after switch-on, σ = #
  "13yd2xi": "genlik #, periyot #; pencerede # değişir, σ = #", // amplitude #, period #; changes by # in the window, σ = #
  "1y2q24o": "gereksinim # · karşılıyor", // requirement # · meets
  "1oag5c4": "yuvarlamadan sonra bir filtre bölümünün birim çemberin dışında bir kutbu var", // a filter section has a pole outside the unit circle after rounding
  "6j8qui": "İkinci kaynağın ısısı", // Heat of a second source
  "1ugrgm2": "0 = ikinci kaynak yok", // 0 = no second source
  "7m3l7i": "İkinci kaynak ve bir delik", // Second source and a hole
  "1n7cnje": "İkinci kaynak x", // Second source x
  "1nhc98d": "İkinci kaynak y", // Second source y
  "92c7q3": "İkinci kaynağın boyutu (kare)", // Second source size (square)
  "1r7a84e": "Delik çapı", // Hole diameter
  "1a1jn5y": "0 = delik yok; delik yalıtılmış bir kesiktir, örneğin kablolar veya bir mercek için", // 0 = no hole; a hole is an insulated cut-out, for example for cables or a lens
  "17y0q2y": "Delik merkezi x", // Hole centre x
  "1880brx": "Delik merkezi y", // Hole centre y
  "1ll99po": "İki kaynak ve aralarında bir kablo deliği", // Two sources and a cable hole between them
  "1sp2l14": "Birden çok kaynak basitçe toplanır: ısı denklemi doğrusaldır. A–B'nin öbür tarafındaki ikinci bir kaynak, birincinin kaymasını kısmen bile giderebilir, ama yalnızca kararlı durumda, çünkü ikisi farklı hızlarda ısınır.", // Several sources simply add up: the temperature equation is linear. A second source on the 
  "1tbjq7v": "Delik yalıtılmış bir kesiktir. Bir kaynak ile çerçeve arasında ısı yolunu keser, bu yüzden kaynak daha sıcak çalışır; kaynak ile ölçüm çizgisi arasında çizgiyi korur. Deliğin üzerinden geçerken kayma, kenarın sıcaklığını kullanır.", // A hole is an insulated cut-out. Placed between a source and the frame it blocks the heat p
  "1w1kdh1": "iki kaynak, toplam #", // two sources, # in total
  "1865mxu": "Çentik frekansı (kontrolcü)", // Notch frequency (controller)
  "1iwcgac": "yalnızca PID tasarımcısında çentik açıkken: analog parçalar veya başka bir makinede ayarlanmış bir çentik", // only when the notch is on in the PID designer: analog parts, or a notch tuned on another m
  "5sc4v9": "Dijital kontrolcü", // Digital controller
  "1wmqs60": "PID tasarımcısının dışa aktardığı gibi", // As exported by the PID designer
  "v8f0cj": "Tam (kayan nokta)", // Exact (floating point)
  "5o7au5": "24 bit sabit nokta", // 24-bit fixed point
  "1a3r0tg": "16 bit sabit nokta", // 16-bit fixed point
  "1kr0v9s": "12 bit sabit nokta", // 12-bit fixed point
  "1ecynm9": "Çentik ± %5 kaymış ve 16 bit katsayılar", // Notch detuned ± 5 % and 16-bit coefficients
  "1nu554f": "Bir çentik yalnızca rezonansın üzerinde durduğu sürece işe yarar. Kendi frekansı da sapabilir (analog parçalar, başka bir makinede ayarlanmış bir çentik) ve rijitlik ile kütle toleransları rezonansı kaydırır: birlikte çentiğin ne kadar geniş olması gerektiğine karar verirler. PID tasarımcısında çentik açıkken ön ayarı deneyin.", // A notch only works while it sits on the resonance. Its own frequency can be off as well (a
  "sydnzl": "Sabit noktalı katsayılar dijital filtrenin kutuplarını ve sıfırlarını kaydırır. Zarar en çok z = 1'e yakın kutuplarda olur: yüksek örnekleme hızında düşük bir integratör veya çentik frekansı. Kelime uzunluğu her örneğe uygulanır; tablo, kontrolcüyü geçiş frekansında ne kadar kaydırdığını gösterir.", // Fixed-point coefficients move the poles and zeros of the digital filter. The damage is lar
  "y57s1s": "f_c'de değişim · en çok # dB (# frekansında)", // change at f_c · largest # dB at #
  "1ivsvfa": "Delikteki kaynak", // Source in the hole
  "1bxilul": "bir kaynak tamamen deliğin içinde ve hesaba katılmıyor", // a source lies entirely inside the hole and is left out
  "1esoh6h": "Turu başlat", // Take the tour
  "1rrxv6z": "<b>Yeni misiniz?</b> Bir dakikalık bir tur her şeyin nerede olduğunu gösterir.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "Hayır, teşekkürler", // No thanks
  "1nccmit": "Turu atla", // Skip the tour
  "1hzmxtu": "Geri", // Back
  "1padbm0": "İleri", // Next
  "13cn9g1": "Bitti", // Done
  "134v75m": "Adım # / #", // Step # of #
  "168ocb5": "Bir hesaplayıcı seçin", // Pick a calculator
  "xb1tq": "Her sekme, kitabın bir bölümüne dayanan bir modüldür. Genel bakış sayfası hepsini kısa bir açıklamayla listeler. Tur, kütle–yay–sönümleyici modülünde devam eder.", // Each tab is one module, built on a section of the book. The overview page lists them all w
  "1x5tdqd": "Girdiler ve ön ayarlar", // Inputs and presets
  "65ww37": "Her değeri alanda veya kaydırıcıyla değiştirin. Ön ayarlar kitaptan çözülmüş örnekleri yükler. Girdileriniz bu tarayıcıda, yeniden yüklemeden sonra da hatırlanır.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Sonuçlar", // Results
  "x9hkye": "Temel sonuçlar siz yazarken güncellenir. Kırmızı bir değer bir gereksinimi veya tasarım kuralını ihlal eder; her değerin altındaki küçük metin nasıl bulunduğunu söyler.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "1cs0rdv": "Grafikler", // Plots
  "x1iw4z": "Değerleri okumak için bir grafiğin üzerine gelin veya dokunun. Köşedeki düğme çizilen verileri CSV olarak indirir.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animasyonlar", // Animations
  "b1zmjl": "Birçok modül fiziği girdilerinizden hesaplanmış olarak hareket halinde gösterir. Oynatın, duraklatın, zaman kaydırıcısını sürükleyin veya hızı değiştirin. Yalnızca ekrandayken çalışırlar.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Karşılaştır, paylaş ve yazdır", // Compare, share and print
  "1lsenh5": "Bir tasarımı, değişikliklerinizin yanında görmek için referans olarak saklayın. Paylaşım bağlantısı modülün tüm girdilerini taşır ve yazdırma girdilerle birlikte temiz bir rapor verir.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "Arkasındaki fizik", // The physics behind it
  "4td0ca": "Hesaplayıcının altında her modül modelini, denklemleri ve kitabın tasarım kurallarını, bakmanız için bölüm numaralarıyla birlikte açıklar.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Dil, yardım ve tema", // Language, help and theme
  "15gjhiy": "Dili veya açık ile koyu arasında burada geçiş yapın. Hakkında arka plan bilgisi verir ve bu turu yeniden başlatır. Genel bakış sayfasındaki tasarım dosyası tüm modülleri bir kerede kaydeder.", // Switch the language or between light and dark here. About has background and starts this t
  "620e9h": "Tüm modüller", // All modules
  "yxhccj": "Tek cümleyle", // In one sentence
  "pcl1hg": "Şununla devam edin", // Continue with
  "1yc7mn1": "Önce tahmin edin, sonra bakın", // Predict, then check
  "1c7r8bb": "Deneyin", // Try it
  "ootbe7": "Yeniden", // Again
  "1fydf1y": "Örnek değerler yüklü.", // Example values are loaded.
  "qb37dg": "Girdilerimi geri getir", // Put my inputs back
  "18fqem7": "Bunları koru", // Keep these
  "1e30p3g": "Çözümlü örnek, adım # / #", // Worked example, step # of #
  "1bhqoze": "Sonraki adım", // Next step
  "1bnyhn9": "Örnekten çık", // Leave the example
  "185ucaa": "Bitir", // Finish
  "10wpdt7": "Bütçeyi aç", // Open the budget
  "f5796e": "Elektronik bir sinyale ne yapar", // What the electronics do to a signal
  "md6o01": "Geçiş frekansının çok üstündeki bir filtre bile sinyali biraz geciktirir ve hareket döngüsü bu gecikmeyi faz payıyla öder. İkinci görünüm, çıkıştan artan frekansta büyük bir sinyal ister. Tam güç bant genişliğinin üstünde çıkış artık izleyemez ve sinüs üçgene dönüşür.", // A filter far above the crossover still delays the signal a little, and the motion loop pays for that delay in phase margin. The second view asks the output for a large signal at a rising frequency. Above the full-power bandwidth the output can no longer follow and turns into a triangle.
  "nn2tpw": "Bir sinüs dalgası ile filtre ve yükselteçten sonraki gecikmiş kopyası", // A sine wave and its delayed copy after the filter and the amplifier
  "1jgjtkn": "filtre", // filter
  "1x7x75w": "yükselteç", // amplifier
  "1q69bas": "kaybolan faz", // lost phase
  "3g87pn": "f = # · çıkış #° geride, gecikme karşılığı #", // f = # · the output lags #°, like a delay of #
  "15dhk52": "Döngü geçiş frekansında faz gecikmesi", // Phase lag at the loop crossover
  "1y48d5r": "Dönüş hızı: çok hızlı, çok büyük", // Slew rate: too fast, too large
  "q0vufd": "Yükseltecin dönüş hızıyla sınırlanan bir sinüs dalgası", // A sine wave that is limited by the slew rate of the amplifier
  "1ipt42h": "op-amp", // op-amp
  "1lojuni": "istenen", // wanted
  "15neddg": "ulaşılan genlik", // amplitude reached
  "g62d3f": "f = # · tam güç bant genişliği #", // f = # · full-power bandwidth #
  "lla0dm": "Bir nanometreyi ölçmenin iki yolu", // Two ways to measure a nanometre
  "qber5g": "Mikroradyan kadar yatan bir kılavuz, ölçek ekseninde olmayan her şeyi oynatır ve ölçek bunu fark etmez. İkinci görünüm, bir interferometrenin aydınlık ve karanlığı nasıl saydığını ve cetvelinin neden ışığın dalga boyu olduğunu gösterir.", // A guide that tilts by microradians moves everything that is not on the scale axis, and the scale does not notice. The second view shows how an interferometer counts light and dark, and why its ruler is the wavelength of the light.
  "aax46x": "Yatan bir araba: ölçek okuması aynı kalırken ilgilenilen nokta yana kayar", // A carriage that tilts: the point of interest moves sideways while the scale reading stays the same
  "ihkqe3": "ölçek okuma hatası", // scale reading error
  "1f31z23": "noktadaki hata", // error at the point
  "53rwr0": "yatma büyütülmüş çizildi", // tilt drawn enlarged
  "jn8v8o": "yatma = # · hata = d · yatma", // tilt = # · error = d · tilt
  "15q6lbf": "Abbe hatası: yatan bir kılavuz", // Abbe error: a tilting guide
  "166gn9z": "İnterferometre: saçak sayma", // Interferometer: counting fringes
  "7tyhyk": "Hareketli aynalı interferometre ve dedektördeki ışık sinyali", // Interferometer with a moving mirror and the light signal on the detector
  "17qyh70": "lazer", // laser
  "197pp6g": "sabit ayna", // fixed mirror
  "v9hffz": "dedektör", // detector
  "15wgh6q": "hareketli ayna", // moving mirror
  "1w0xyyb": "dedektördeki ışık", // light on the detector
  "1j790tk": "# saçak = #", // # fringes = #
  "5ncu40": "bir saçak = λ/k = # · bir sayım = #", // one fringe = λ/k = # · one count = #
  "1y0co2l": "Çubuğun uzamasını izleyin", // Watch the bar grow
  "mibo9a": "Isı kaynağı önce kendi ucunu ısıtır. Isının yayılması zaman alır, bu yüzden kaynağın yanı ısındıktan sonra da kayma uzun süre devam eder. İkinci görünümde bütün oda salınır: ağır bir çubuk geç ve daha az izler. Isıl kütle bu yüzden yalnızca hızlı değişimlere karşı korur.", // A heat source warms its own end first. The heat needs time to spread, so the drift goes on long after the part near the source feels warm. In the second view the whole room swings: a heavy bar follows late and by less, and that is why thermal mass protects against fast changes only.
  "iw0fi2": "Sağ ucundan ısıtılan ve uzayan bir çubuk", // A bar that is heated at its right end and grows
  "1dtiv82": "çubuk boyunca sıcaklık", // temperature along the bar
  "9jpymr": "ısı", // heat
  "1jhinko": "uzama büyütülmüş çizildi", // expansion drawn enlarged
  "xr7z8z": "ucun kayması", // drift of the end
  "1mpwxma": "açıldıktan # sonra", // # after switch-on
  "1pef40y": "açıldıktan # min sonra", // # min after switch-on
  "yiawbu": "açıldıktan # h sonra", // # h after switch-on
  "1hlb7ie": "Isı kaynağı açıldı", // Heat source switched on
  "1immn0j": "Oda sıcaklığı salınıyor", // Room temperature swings
  "45b2nz": "Sıcaklığı yavaşça salınan bir odadaki çubuk", // A bar in a room whose temperature swings slowly
  "fj9bp6": "oda", // room
  "wxttsq": "çubuk", // bar
  "1g97xr0": "salınım # min · çubuk # min geriden, salınımın % # kadarıyla izler", // swing # min · the bar follows # min later with # % of the swing
  "14bkvli": "açıldıktan # d sonra", // # d after switch-on
  "16odeom": "Kütleler, yaylar ve zeminler nasıl hareket eder", // How masses, springs and floors move
  "yilmwx": "Tabla istediğiniz yere nasıl gider", // How to make the stage go where you want
  "8h08kh": "Eyleyiciler ve elektronik", // Actuators and electronics
  "1yy2lem": "İten nedir, onu ne sürer", // What pushes, and what drives it
  "q9csk9": "Ölçme ve hatalar", // Measurement and errors
  "1j6aexc": "Son nanometreleri ne sınırlar", // What limits the last nanometres
  "1qb5h8z": "Rezonansın altında kütleyi yay tutar. Üstünde yalnızca kendi ataleti tutar.", // Below resonance the spring holds the mass. Above resonance only its inertia does.
  "620iu3": "Desteği dört kat rijit yapıyorsunuz. Doğal frekans ne kadar yükselir?", // You make the support four times stiffer. How much does the natural frequency rise?
  "oc5kve": "Yalnızca iki katına çıkar. Doğal frekans k/m oranının kareköküyle büyür, yani her iki kat için dört kat rijitlik gerekir.", // It only doubles. The natural frequency grows with the square root of k/m, so every factor of two costs a factor of four in stiffness.
  "7p54cl": "Rezonansı yatıştırmak için on kat fazla sönüm ekliyorsunuz. 50 Hz zemin titreşiminin daha azı mı geçer?", // You add ten times more damping to calm the resonance. Does less of the 50 Hz floor vibration get through?
  "1a4l1un": "Hayır, yaklaşık üç kat fazlası geçer. Rezonansın üstünde sönümleyici, zeminden kütleye ikinci bir yoldur. Tepeyi yatıştırır ama yalıtımı bozar.", // No, about three times more. Above resonance the damper is a second path from the floor to the mass. It calms the peak and spoils the isolation.
  "x8rc0i": "Bir tabla hiçbir zaman tek bir rijit kütle değildir. Kontrolün ne kadar hızlı olabileceğini ilk iç mod belirler.", // A stage is never one rigid mass. The first internal mode sets how fast the control can be.
  "huaqvs": "Toplam 3 kg kalıyor, ama iki gövdeye eşit bölüyorsunuz. İç mod frekansına ne olur?", // The total stays 3 kg, but you split it equally over the two bodies. What happens to the internal mode?
  "7kh1z3": "Bu bağlantı için en düşük değerine iner. Eşit bölme en büyük indirgenmiş kütleyi verir. Ağır bir parçanın üstündeki hafif parça daha yüksek frekansta rezonansa girer.", // It drops to its lowest value for this link. An equal split gives the largest reduced mass. A light part on a heavy one resonates at a higher frequency.
  "1nq2zw9": "İkinci gövdenin kütlesini yarıya indiriyorsunuz. Güvenli geçiş frekansı ne kadar kazanır?", // You halve the mass of the second body. How much does the safe crossover gain?
  "3b3njm": "Yaklaşık %30. İndirgenmiş kütle 0,67 kg'dan 0,4 kg'a düşer ve frekans bunun kareköküne göre değişir.", // About 30 %. The reduced mass falls from 0.67 to 0.4 kg, and the frequency follows its square root.
  "bqkkv5": "Yumuşak bir bağlantı iyi yalıtır. Sönüm, sallanan zemine değil, sakin bir referansa karşı çalışmalıdır.", // A soft mount isolates well. Damping should act against a quiet reference, not against the shaking floor.
  "xwwjvo": "Bağlantılar 1 Hz'den 0,5 Hz'e iniyor. 10 Hz'de ne kadar daha az zemin titreşimi geçer?", // The mounts go from 1 Hz to 0.5 Hz. How much less floor vibration comes through at 10 Hz?
  "1xgr5un": "Üç kattan daha az. Bedeli, ağırlık altındaki çökmedir: dört kat fazla, düz bir yay için yaklaşık bir metre. Bu kadar yumuşak bağlantılar bu yüzden hava yayıdır.", // More than three times less. The price is the sag under gravity: four times more, about a metre for a plain spring. That is why such soft mounts are air springs.
  "g6cte2": "Skyhook sönümü yerine zemine aynı miktarda sıradan sönüm koyuyorsunuz. 10 Hz'de ne olur?", // You replace the skyhook damping by the same amount of ordinary damping to the floor. What happens at 10 Hz?
  "1digtb5": "Beş kattan fazla titreşim geçer. Rezonans aynı ölçüde sakindir, ama sönümleyici artık zemin hareketini çerçeveye taşır.", // More than five times as much vibration comes through. The resonance is just as calm, but the damper now carries floor motion to the frame.
  "1a05o3o": "Düzgün bir referans daha az uyarır. İşi ileri besleme yapar, kalanı geri besleme temizler.", // A smooth setpoint excites less. Feedforward does the work, and feedback cleans up what is left.
  "b7vqs7": "İki kat ivmeye izin veriyorsunuz. 300 mm'lik hareket ne kadar kısalır?", // You allow twice the acceleration. How much shorter does the 300 mm move get?
  "zynvqb": "Yalnızca yaklaşık %2. Sarsıntı sınırı yüzünden tabla yeni ivmeye hiç ulaşamaz ve zamanın çoğu sabit hızda geçer.", // Only about 2 %. The jerk limit keeps the stage from ever reaching the new acceleration, and most of the time is spent at constant velocity.
  "n0ong6": "Bunun yerine iki kat hıza izin veriyorsunuz. Bu, motor ısısını nasıl etkiler?", // You allow twice the velocity instead. What does that do to the motor heat?
  "e44aqs": "Hareket 100 ms kısalır, ama motor neredeyse üç kat fazla ısı üretir, çünkü çevrimin çok daha büyük bir bölümünde ivmelenir.", // The move takes 100 ms less, but the motor gets almost three times as hot, because it accelerates for a much larger part of the cycle.
  "di6gmi": "Bant genişliği fazla ödenir. Her gecikme ve her rezonans bu fazın bir kısmını alır.", // Bandwidth is bought with phase. Every delay and every resonance takes some of it away.
  "125hu1z": "Döngüye bir milisaniye gecikme giriyor. Faz payından geriye ne kalır?", // One millisecond of delay enters the loop. What is left of the phase margin?
  "1adh6sn": "Yalnızca yaklaşık 13°. Gecikmenin bedeli 360° × geçiş frekansı × gecikmedir: burada 100 Hz'de 36°.", // Only about 13°. A delay costs 360° × crossover frequency × delay: here 36° at 100 Hz.
  "1ollpkv": "Geçiş frekansını iki katına çıkarmak istiyorsunuz. Denetleyicinin ne kadar daha fazla kazanca ihtiyacı var?", // You want twice the crossover frequency. How much more gain does the controller need?
  "rp1vnx": "Dört kat. Kendi rezonansının üstünde sistem saf bir kütledir ve kütlenin yanıtı frekansın karesiyle düşer.", // Four times more. Above its own resonance the plant is a pure mass, and the response of a mass falls with the square of the frequency.
  "waqdgc": "Kâğıt üzerinde çalışan bir döngü, sevk ettiğiniz en kötü makinede de çalışmalıdır.", // A loop that works on paper must also work on the worst machine you ship.
  "my0805": "Hareketli kütle, örneğin yüklü ve yüksüz, ±%40 değişebiliyor. Geçiş frekansı ne kadar yayılır?", // The moving mass can vary by ±40 %, for example with and without a payload. How far does the crossover spread?
  "2qzu81": "Çok daha fazla. Hafif tablanın geçiş frekansı daha yüksek, ağır tablanınki daha düşüktür. Denetleyici faz payını bütün aralıkta korumalıdır.", // Much further. A lighter stage crosses over at a higher frequency and a heavier one lower, so the controller has to keep its phase margin over the whole range.
  "1vf8myd": "Gecikme 10 µs yerine 200 µs'ye kadar değişiyor. En kötü faz paylarına ne olur?", // The delay varies by up to 200 µs instead of 10 µs. What happens to the worst phase margins?
  "4dndn7": "Birkaç derece kaybederler. Zamanlamadaki oynama da sabit bir gecikme gibi faz kaybettirir.", // They lose a few degrees. Jitter in the timing costs phase, just like a fixed delay does.
  "19ew89s": "Kuvvet akımla, ısı akımın karesiyle orantılıdır. Motorun ne kadar iyi olduğunu mıknatıs ve bakır hacmi belirler.", // Force is proportional to current, and heat to current squared. The magnet and the copper volume decide how good the motor is.
  "w1cj3g": "İki kat kuvvet istiyorsunuz. Bobin ne kadar daha fazla ısı üretir?", // You ask for twice the force. How much more heat does the coil make?
  "1bgve7g": "Dört kat. Tepe kuvvetler bu yüzden bir an için sorun değildir ve motorun boyutunu çevrim boyunca RMS kuvvet belirler.", // Four times more. That is why peak forces are fine for a moment, and the RMS force over the cycle sizes the motor.
  "5mejp8": "Aynı bobin hacmi, ama daha ince telden iki kat sarım (R ve L dört kat). Motor daha serin mi çalışır?", // Same coil space, but twice the turns of thinner wire (R and L four times higher). Does the motor run cooler?
  "3gzi21": "Hayır, ısı tam olarak aynıdır. Sarım sayısı yalnızca akımı gerilimle takas eder. Daha serin çalışma için daha çok bakır ya da daha güçlü bir mıknatıs gerekir.", // No, the heat is exactly the same. The number of turns only trades current against voltage. Cooler needs more copper or a stronger magnet.
  "1djajd6": "Demir küçük aralıklarda güçlü çeker, ama yalnızca çeker ve yaklaştıkça daha güçlü çeker.", // Iron pulls hard over small gaps, but only pulls, and it pulls harder the closer it gets.
  "w9iux5": "Hava aralığı aynı akımda 0,5 mm'den 1 mm'ye çıkıyor. Kuvvetten geriye ne kalır?", // The gap doubles from 0.5 to 1 mm at the same current. What is left of the force?
  "15za3rh": "Dörtte biri. Akı yarıya iner ve kuvvet akının karesini izler. Relüktans eyleyicilerin yeri küçük aralıklardır.", // A quarter. The flux halves, and the force follows the square of the flux. Reluctance actuators belong at small gaps.
  "2hfa0p": "Akımı yarıya indiriyorsunuz. Düz bir mıknatıs kuvvetinin dörtte üçünü kaybeder. Ya hibrit olan?", // You halve the current. A plain magnet loses three quarters of its force. And the hybrid one?
  "1wpt2qc": "Tam yarısını. Kalıcı mıknatıs öngerilimi kare yasasını düz bir çizgiye çevirir ve kontrol döngüsü sabit bir kazanç elde eder.", // Exactly half. The permanent-magnet bias turns the square law into a straight line, and the control loop gets a constant gain.
  "1ccb5az": "Piezo, gerilimle uzatabildiğiniz çok rijit bir yaydır. Yük rijitliği strokun bir kısmını alır.", // A piezo is a very stiff spring that you can stretch with voltage. The load stiffness takes part of the stroke.
  "15rfpjq": "Yük, yığının kendisi kadar rijit (278 N/µm). Ne kadar strok kalır?", // The load is as stiff as the stack itself (278 N/µm). How much stroke is left?
  "1uipbke": "Serbest strokun yarısı. Yığın yük yayını uzatır ve kendisi de aynı miktarda sıkışır.", // Half of the free stroke. The stack stretches the load spring and compresses itself by the same amount.
  "lfvgsl": "Aynı gerilimde 100 µm yerine 50 µm katmanlar. Strok iki katına çıkar. Hıza ne olur?", // Layers of 50 µm instead of 100 µm, at the same voltage. The stroke doubles. What happens to the speed?
  "1f3wupw": "Dörtte birine düşer. Her biri iki kat sığalı iki kat katman, aynı yükselteçten dört kat yük ister.", // It falls to a quarter. Twice as many layers, each with twice the capacitance, need four times the charge from the same amplifier.
  "91ttn3": "Anahtarlama verimli ama gürültülüdür. Çıkış filtresi dalgalanmayı temizler ve kendisi çınlamamalıdır.", // Switching is efficient but noisy. The output filter removes the ripple and must not ring itself.
  "1wme1ng": "100 kHz yerine 200 kHz'de anahtarlıyorsunuz. Dalgalanma akımına ne olur?", // You switch at 200 kHz instead of 100 kHz. What happens to the ripple current?
  "1o1ett5": "Yarıya iner, çünkü bobinin dolmak için yalnızca yarı zamanı vardır. Ama anahtarlama kayıpları iki katına çıkar: kayıp dağılımına bakın.", // It halves, because the inductor has only half the time to charge. The switching losses double, though: look at the loss breakdown.
  "1ii0z6a": "İki parça tasarruf etmek için sönüm devresini çıkarıyorsunuz. Filtre köşe frekansında ne yapar?", // You leave out the damping network to save two parts. What does the filter do at its corner frequency?
  "1d3gcqu": "Yüksek bir tepeyle çınlar. Yükselteç, bu frekansın yakınındaki her kontrol sinyalini ve gürültüyü güçlü biçimde büyütür.", // It rings with a tall peak. The amplifier would strongly amplify any control signal or noise near that frequency.
  "cjyo92": "Sensör yolundaki her filtre, hareket döngüsünün geçiş frekansında faz kaybettirir.", // Every filter in the sensor path costs phase at the crossover of the motion loop.
  "1lf20wq": "Filtrenin kesim frekansını 2 kHz'den 10 kHz'e çıkarıyorsunuz. Döngü ne kadar fazı geri alır?", // You move the filter cut-off from 2 kHz to 10 kHz. How much phase does the loop get back?
  "19sdi0h": "6°'den fazla. Kesim frekansının çok altında bir filtre küçük bir gecikme gibi davranır ve bu gecikme kesim frekansıyla ters orantılı olarak küçülür.", // More than 6°. Well below its cut-off a filter behaves like a small delay, and that delay shrinks in proportion to the cut-off frequency.
  "1di4u4u": "Aynı op-amp'tan 10 yerine 100 kazanç istiyorsunuz. Bant genişliğine ne olur?", // You ask for a gain of 100 instead of 10 from the same op-amp. What happens to the bandwidth?
  "1ikk7p3": "Onda birine düşer. Kazanç çarpı bant genişliği sabit bir bütçedir. Onluk iki kat, yüzlük tek kattan çok daha hızlıdır.", // It falls to a tenth. Gain times bandwidth is a fixed budget. Two stages of ten are much faster than one stage of a hundred.
  "1dxkwc4": "Hataları değil, varyansları toplayın. En büyük kaynak belirleyicidir, bu yüzden önce onunla uğraşın.", // Add variances, not errors. The largest source decides, so work on that one first.
  "5entw": "Hatayı 0,1 Hz yerine ancak 10 Hz'den itibaren sayıyorsunuz. Toplam küçülür mü?", // You count the error only from 10 Hz instead of 0.1 Hz upwards. Does the total get smaller?
  "wk1oep": "İki değeri karşılaştırın. Neredeyse aynıysalar hatalarınız yüksek frekanstadır ve sık kalibrasyon yardımcı olmaz. Toplam düşerse yavaş kayma önemlidir ve kalibrasyon işe yarar.", // Compare the two values. If they hardly differ, your errors live at high frequencies and re-calibrating often will not help. If the total drops, slow drift matters and calibration pays off.
  "6hls8h": "Yerel bir ısı kaynağında ısıyı uzaklaştırmak, düşük genleşme kadar önemlidir.", // With a local heat source, conducting the heat away counts as much as low expansion.
  "tsfe7": "Alüminyum çeliğin iki katı genleşir. Isıtılan çubuk alüminyumda da daha çok mu kayar?", // Aluminium expands twice as much as steel. Does the heated bar also drift more in aluminium?
  "oatziv": "Hayır, daha az. Alüminyum ısıyı çok daha iyi iletir, bu yüzden çubuk daha serin kalır. Isı yükünde önemli olan α/λ oranıdır, tek başına α değil.", // No, less. Aluminium conducts the heat away much better, so the bar stays cooler. For a heat load α/λ counts, and α alone does not.
  "6gkp7": "Çubuk iki kat uzuyor, ucundaki ısı aynı. Ne kadar daha fazla kayar?", // The bar gets twice as long, with the same heat at its end. How much more does it drift?
  "1bl4krr": "Dört kat: uç iki kat ısınır ve genleşecek iki kat malzeme vardır. Kısa ölçme döngüleri iki kez kazanır.", // Four times more: the end gets twice as warm, and there is twice as much material to expand. Short metrology loops win twice.
  "1m3bzgc": "Isı yerel bir sıcaklık tümseği oluşturur. Ölçme noktalarını ondan uzak tutun ya da ona göre eşit konuma koyun.", // Heat makes a local bump of temperature. Keep the measuring points away from it, or on equal terms with it.
  "c146nm": "Alüminyum plakayı iki kat kalın yapıyorsunuz. A ile B arasındaki kaymaya ne olur?", // You make the aluminium plate twice as thick. What happens to the drift between A and B?
  "1uh2g7s": "Yaklaşık yarıya iner. Aynı ısı iki kat kesite yayılır, bu yüzden her sıcaklık farkı yarı yarıya küçülür.", // It roughly halves. The same heat spreads through twice the cross-section, so every temperature difference is half as large.
  "1rdxqsc": "Motoru A–B çizgisinden uzağa, en sol üst köşeye taşıyorsunuz. Buna değer mi?", // You move the motor to the far upper left corner, away from the line A–B. Is that worth it?
  "vmkucb": "Evet. Soğuk çerçevenin yakınında ısının çoğu ölçme çizgisine varmadan çıkar. Bir kaynağı taşımak çoğu zaman onu soğutmaktan ucuzdur.", // Yes. Near the cold frame most of the heat leaves before it reaches the measuring line. Moving a source is often cheaper than cooling it.
  "utx4b7": "Örneklenen bir döngü hep geçmişe bakar. Örnekleme ve hesaplama faz kaybettirir.", // A sampled loop always looks at the past. Sampling and computing cost phase.
  "foyo61": "9,9 kHz'lik bir titreşim 10 kHz ile örnekleniyor. Denetleyici ne görür?", // A vibration at 9.9 kHz is sampled at 10 kHz. What does the controller see?
  "2514r5": "Kontrol bandının tam içinde, 100 Hz'lik yavaş bir hareket. Örneklemeden sonra kimse onu gerçeğinden ayıramaz, bu yüzden ADC'den önce filtreleyin.", // A slow motion at 100 Hz, right inside the control bandwidth. After sampling nobody can tell it from a real one, so filter before the ADC.
  "1k3cssr": "İki kat hızlı örnekliyorsunuz. Kaybolan fazın ne kadarı geri gelir?", // You sample twice as fast. How much of the lost phase comes back?
  "10hujx7": "Neredeyse yarısı. ADC dönüşüm süresi aynı kalır, bu yüzden hepsini geri alamazsınız.", // Almost half. The ADC conversion time stays the same, so you do not get all of it.
  "m4fxbp": "Mikrometrelerce kayma küçük açılarda, milikelvinlerde ve havada saklanır. Hızlı bir tahmin hangisiyle uğraşmanız gerektiğini gösterir.", // Micrometres of drift hide in small angles, millikelvins and air. A quick estimate shows which one to attack.
  "1icjrij": "Hava basıncı, rüzgârlı bir gündeki gibi 20 Pa yerine 100 Pa değişiyor. Lazer interferometre bundan ne çıkarır?", // The air pressure changes by 100 Pa instead of 20 Pa, as on a windy day. What does the laser interferometer make of it?
  "1tbpxjf": "Yarım metre havada 100 nm'den fazla. Dalga boyunun kendisi değişirken 154 pm çözünürlük işe yaramaz.", // More than 100 nm over half a metre of air. A resolution of 154 pm does not help when the wavelength itself changes.
  "eloya7": "Oda on kat daha kararlı oluyor: 10 mK. Şimdi en büyük hata hangisi?", // The room gets ten times more stable: 10 mK. Which error is now the largest?
  "1wtv14w": "100 nm'lik Abbe hatası. Genleşme 46 nm'ye indi, yani sonraki adım daha da iyi bir oda değil, ölçeğin kaçıklığıdır.", // The Abbe error of 100 nm. Expansion is down to 46 nm, so the next step is the offset of the scale and not an even better room.
  "1e2fd5t": "Tabla ne kadar güçlü itilmeli?", // How hard must the stage be pushed?
  "16ny5qb": "10 kg'lık bir tabla 300 mm hareket ediyor. Yörünge, tepe kuvveti ve çevrim boyunca RMS kuvveti verir.", // A 10 kg stage moves 300 mm. The trajectory gives the peak force and the RMS force over the cycle.
  "fqhmu8": "Bir motor bunu aşırı ısınmadan verebilir mi?", // Can a motor deliver that without cooking?
  "1pwb419": "RMS kuvvet için bir Lorentz motoru boyutlandırın, ısısını ve tam hızdaki gerilimi denetleyin.", // Size a Lorentz motor for the RMS force, and check its heat and the voltage at full speed.
  "17w1ei": "Hangi rezonans engel oluyor?", // Which resonance is in the way?
  "1ea5c4n": "Motor 8 kg'ı sürüyor ve üstünde 2 kg'lık bir masa var. Aralarındaki bağlantı ilk iç modu belirler.", // The motor drives 8 kg, and a 2 kg table sits on top. Their connection sets the first internal mode.
  "c0r5h6": "Bilgisayarın bedeli ne?", // What does the computer cost?
  "1twyrjh": "Denetleyici 20 kHz'de çalışıyor. Örnekleme ve hesaplama 150 Hz geçiş frekansında şimdiden biraz faz alıyor.", // The controller runs at 20 kHz. Sampling and computing already take some phase at a crossover of 150 Hz.
  "57ahmg": "Döngü yeterli payla kararlı mı?", // Is the loop stable, with margin to spare?
  "1m4g6wb": "PID'yi bu gecikmeyle 10 kg'lık tabla için 150 Hz'de ayarlayın.", // Tune the PID at 150 Hz for the 10 kg stage with that delay.
  "epp8m8": "Zemin onu bozuyor mu?", // Does the floor disturb it?
  "1epq974": "Tabla, yumuşak bağlantılı ve skyhook sönümlü 2500 kg'lık bir çerçevenin üstünde duruyor.", // The stage stands on a 2500 kg frame with soft mounts and skyhook damping.
  "1rjsrpi": "Yeterince hassas mı?", // Is it precise enough?
  "wogbg2": "Kalan bütün hataları dinamik hata bütçesinde toplayın ve sırada hangisiyle uğraşacağınızı görün.", // Add up all remaining errors in the dynamic error budget, and see which one to attack next.
  "1fno5na": "oturma süresi", // settling time
  "19b05hi": "faz payı", // phase margin
  "zfuth": "Çok yavaş: tabla bir sonraki adımdan önce durulmuyor.", // Too slow: the stage is not still before the next step.
  "jlgh8w": "Yalıtılmış granit masadaki bir tabla adım atıyor, alttaki grafik konum hatasını gösteriyor", // A stage on an isolated granite table makes a step, and the plot below shows its position error
  "1l0r8yk": "yumuşak bağlantılı granit masa", // granite table on soft mounts
  "v3mdt6": "ölçme kafası", // measuring head
  "vgec4o": "Konum hatası", // Position error
  "6qnlsk": "hareket", // move
  "1wl47hj": "hiç durulmuyor", // never still
  "dra7tz": "hareket ediyor", // moving
  "i3w0pp": "duruluyor", // settling
  "1amilw4": "Sakin ama yavaş: makine tablayı bekliyor.", // Calm but slow: the machine waits for the stage.
  "13hjuzy": "# bekle, sonra ölç", // waiting #, then measure
  "9x5wdc": "ölçmek için yeterince durgun", // still enough to measure
  "19cf6qk": "İyi bir denge: çabuk duruluyor ve payı var.", // A good compromise: quick to settle, with margin to spare.
  "2ocwbd": "Kâğıt üzerinde hızlı ama gergin: biraz daha ağır bir yük ya da daha uzun bir gecikme onu kararsız yapar.", // Quick on paper, but nervous: a slightly heavier load or a longer delay makes it unstable.
  "1uy8j89": "Kararsız: gecikme bütün fazı yiyor ve tabla sallana sallana kontrolden çıkıyor.", // Unstable: the delay eats all the phase, and the stage shakes itself apart.
  "nphrwh": "Bir sayıyı değiştirin ve makinenin tepkisini izleyin. Her modül canlı bir hesaplayıcıyı arkasındaki fizikle yan yana koyar: animasyonlar, küçük deneyler ve tasarım kuralları.", // Change a number and watch the machine react. Each module puts a live calculator next to the physics it comes from, with animations, small experiments and the design rules.
  "hmx367": "7 adımda bir tabla tasarlayın", // Design a stage in 7 steps
  "lajncs": "Deneyin: bu tabla ne kadar hızlı kontrol edilmeli?", // Try it: how fast should this stage be controlled?
  "amolpn": "Kontrol bant genişliği", // Control bandwidth
  "2pb69u": "Gerçek bir döngü benzetimi: PID kontrol, 0,2 ms gecikme ve %5 hatalı bir ileri besleme. Yeşil bant, ölçmenin izin verdiği ±30 nm'dir. <a href=\"#pid\">Kendi döngünüzü ayarlayın</a>", // A real loop simulation: PID control, 0.2 ms delay, and a feedforward that is 5 % off. The green band is the ±30 nm that the measurement allows. <a href="#pid">Tune your own loop</a>
  "1s6s7nv": "Çözümlü örnek: 7 adımda bir tabla tasarlayın", // Worked example: design a stage in 7 steps
  "1kf7th6": "10 kg'lık bir tabla, ilk hareketten hata bütçesine kadar. Her adım bir modülü örnek değerlerle açar ve kendi girdileriniz saklanır.", // One 10 kg stage, from the first move to the error budget. Each step opens a module with the example values, and your own inputs are kept.
  "1nvvgy7": "Bu menü bütün modülleri konularına göre listeler, yanındaki sekmeler geçerli konunun modüllerini gösterir. Tur, kütle–yay–sönümleyici modülünde devam eder.", // This menu lists every module by topic, and the tabs next to it show the modules of the current topic. The tour continues on the mass–spring–damper module.
  "mp0vu5": "Küçük deneyler: önce yanıtı tahmin edin, sonra düğmeye basın. Örnek değerler yüklenir ve kendi girdilerinizi istediğiniz zaman geri alabilirsiniz.", // Small experiments: guess the answer first, then press the button. The example values are loaded, and you can take your own inputs back at any time.
  "1vx0wyj": "Yuvarlak", // Round
  "6dmxwu": "Dikdörtgen", // Rectangle
  "15hlqfz": "genişlik", // width
  "1nb00ua": "yükseklik", // height
  "1g9t650": "Kesiği kaldır", // Remove cut-out
  "18pwwy4": "Ölçülmüş spektrum", // Measured spectrum
  "x2w9eu": "Henüz veri yok: frekans ve değer içeren en az 2 satır gerekir.", // No data yet: at least 2 rows with a frequency and a value are needed.
  "1lnog7x": "Ölçülen bandın dışında bu kaynak sıfır sayılır.", // Outside the measured band this source counts as zero.
  "eeb19h": "Ölçülmüş bir spektrum tahminden iyidir. Zemin titreşimi genellikle ivme spektrumu olarak gelir: araç, yer değiştirmeyi bulmak için PSD'yi (2πf)⁴ ile böler ve döngü onu |S| ile şekillendirir. Analizörünüzün ASD (√Hz başına) mi yoksa PSD (Hz başına) mi verdiğini ve değerlerin tek taraflı olup olmadığını kontrol edin.", // A measured spectrum beats a guess. Floor vibration usually comes as an acceleration spectrum: the tool divides the PSD by (2πf)⁴ to get displacement, and the loop shapes it with |S|. Check whether your analyser gives an ASD (per √Hz) or a PSD (per Hz), and one-sided values.
  "3qnvnp": "Ölçülmüş spektrumlar", // Measured spectra
  "wmjbcz": "İki sütun yapıştırın, Hz cinsinden frekans ve spektrum, veya bir metin dosyası açın. Başlık satırları atlanır. Veriler bu tarayıcıda kalır. Uzun bir ölçüm 300 noktaya indirgenir; her nokta kendi bandının ortalama gücünü korur.", // Paste two columns, frequency in Hz and the spectrum, or open a text file. Header lines are skipped. The data stay in this browser. A long measurement is condensed to 300 points; each point keeps the average power of its band.
  "nnhuzi": "Diğer kesikler", // More cut-outs
  "uzgkz7": "yuvarlak veya dikdörtgen, merkez x, y ve mm cinsinden boyut", // round or rectangular, centre x, y and size in mm
  "13phf3x": "Kaynağın açık kalma oranı", // On-time of the source
  "179iy7f": "%100 = her zaman açık; yukarıdaki ısı, kaynak açıkken verilen ısıdır", // 100 % = always on; the heat above is the heat while it is on
  "1q5j75f": "Açılıp kapanan kaynaklar", // Sources that switch on and off
  "1c1ms7v": "Kaynağın periyodu", // Period of the source
  "1bjcjp5": "İkinci kaynağın açık kalma oranı", // On-time of the second source
  "1y6vnor": "İkinci kaynağın periyodu", // Period of the second source
  "1bnd4nt": "Dört cepli çerçeve plakası", // Frame plate with four pockets
  "g1phls": "Termostatlı ısıtıcı: 10 W, zamanın yarısında, 2 dakikada bir", // Heater with a thermostat: 10 W, half of the time, every 2 minutes
  "16kamyu": "Bir termostat, her çevrimde bir kez hareket eden bir motor veya yanıp sönen bir lamba plakayı darbeler hâlinde ısıtır. Ortalama kayma ortalama ısıyı izler. Bunun üzerinde kayma, anahtarlamayla birlikte dalgalanır. Plaka bir alçak geçiren filtredir: zaman sabitinden çok daha kısa bir anahtarlama periyodu neredeyse görünmez ve kaynaktan uzak bir nokta dalgalanmayı yakındaki bir noktadan daha zayıf ve daha geç hisseder.", // A thermostat, a motor that moves once per cycle or a lamp that blinks heats the plate in pulses. The mean drift follows the average heat. On top of it the drift ripples with the switching. The plate is a low-pass filter: a switching period much shorter than the time constant hardly shows, and a point far from the source sees less ripple, and later, than a point close to it.
  "yvdsyp": "Burada s(t), kaynak bir kez açıldıktan sonraki kayma, T periyot ve D kaynağın açık olduğu zaman oranıdır.", // Here s(t) is the drift after switching the source on once, T the period and D the share of the time it is on.
  "h43jf2": "Cepler ve yarıklar geriye dar kaburgalar bırakır ve ısı bunların arasından geçmek zorunda kalır. Kaynak ile ölçüm çizgisi arasındaki bir yarık ısıl engel görevi görür, ancak plakanın rijitliğini de azaltır.", // Pockets and slots leave narrow ribs, and the heat has to squeeze through them. A slot between the source and the measurement line works as a thermal barrier, but it also makes the plate less stiff.
  "nwd9cj": "Kalibrasyon ortalama kaymayı giderir, dalgalanmayı gidermez. Anahtarlama periyodunu kısaltın veya kaynak kapalıyken açık olan bir yapay yükle ısıyı sabit tutun.", // Calibration removes the mean drift, not the ripple. Shorten the switching period, or keep the heat constant with a dummy load that is on when the source is off.
  "1ery5jj": "Renkler yukarıdaki kararlı durum haritasının ölçeğini kullanır. Çubuk, A ile B arasındaki kaymayı son değerinin oranı olarak gösterir: bir zaman sabiti τ sonra yaklaşık üçte ikisine ulaşır. Açılıp kapanan bir kaynakta bu görünüm ortalama ısıyı kullanır; anahtarlamayı görmek için “Bir çevrim, ısınmış” seçeneğini seçin.", // The colours use the scale of the steady-state map above. The bar shows the drift between A and B as a share of its final value: after one time constant τ it has reached about two thirds. With a source that switches, this view uses its average heat; choose “One cycle, warmed up” to see the switching.
  "ckmop4": "çevrimlerin ortalaması · # aralık · ortalama artış #", // average over the cycles · # apart · mean rise #
  "1s821mp": "Kayma dalgalanması, tepeden tepeye", // Drift ripple, peak to peak
  "1lb1a9h": "#'lik her çevrimde", // in every cycle of #
  "12k9qj3": "Bir kaynaktaki en sıcak an", // Hottest moment at a source
  "207t2f": "açık kalma süresinin sonunda", // at the end of an on-time
  "1qhduuj": "kaynakta, çevrimlerin ortalaması", // at the source, average over the cycles
  "1xhcpo4": "Anahtarlama başladıktan sonra A–B kayması", // Drift A–B after the switching starts
  "6hfodk": "ortalama", // average
  "1t7qset": "Plaka ısındıktan sonra A–B kayması", // Drift A–B once the plate has warmed up
  "16k4brb": "anahtarlamalı kayma", // drift with the switching
  "1bicsne": "kapalı", // off
  "1d4yy65": "Isınma", // Warming up
  "1fcg5ie": "Bir çevrim, ısınmış", // One cycle, warmed up
  "ky5fjg": "Bir çevrim boyunca A ile B arasındaki kayma", // Drift between A and B over one cycle
  "1psbqza": "tepeden tepeye", // peak to peak
  "1x06rqo": "çevrimde # · A–B kayması #", // # into the cycle · drift A–B #
  "poptfu": "Modlara bağlı yük", // Payload, linked to the modes
  "1ro1lcs": "hareketli kütlenin oranı; tek bir yük, kütleyi ve mod frekanslarını birlikte değiştirir", // share of the moving mass; one payload changes the mass and the mode frequencies together
  "ejluoy": "Yükün modlarca hissedilen oranı", // Share of the payload that the modes feel
  "fkewkp": "0 = bir düğüm noktasında durur, 100 = modla birlikte tam hareket eder", // 0 = it sits at a node, 100 = it moves fully with the mode
  "1dz7rok": "Değişen yük ± %40, kütle ve modlar bağlı", // Changing payload ± 40 %, mass and modes linked
  "1aaq8zb": "Toleranslar her zaman bağımsız değildir. Daha ağır bir yük geçiş frekansını <em>ve</em> mod frekanslarını düşürür, daha hafif bir yük ikisini de yükseltir. Ayrı ayrı çekildiklerinde hiçbir gerçek makinede olmayan birleşimler ortaya çıkabilir veya gerçek olanlar kaçırılabilir. Taşınan yük için bağlı yükü kullanın, kütle toleransını parçaların kendisi için bırakın.", // Tolerances are not always independent. A heavier payload lowers the crossover <em>and</em> the mode frequencies, a lighter one raises both. Drawn separately, the two can meet in combinations that no real machine has, or miss the ones it does have. Use the linked payload for the load, and keep the mass tolerance for the parts themselves.
  "5x14ie": "Denetleyici, nominal geçiş frekansına ölçeklenmiş olarak PID tasarımcısındaki denetleyicidir. Kütleleri ve mod frekanslarını birlikte değiştiren bağlı yük dışında her parametre bağımsız olarak değişir: f ∝ 1/√(1 + oran × yük). Kararlılık, model süreçlerde kapalı döngü kutuplarından (gecikme 2. dereceden Padé olarak), ölçülmüş bir FRF'de paylardan gelir. Etki tahminleri doğrusaldır ve etkileşimleri yok sayar.", // The controller is the one from the PID designer, scaled to its nominal crossover. Each parameter varies independently, except the linked payload, which moves the masses and the mode frequencies together: f ∝ 1/√(1 + share × payload). Stability comes from the closed-loop poles (delay as a 2nd-order Padé) for model plants, and from the margins for a measured FRF. The effect estimates are linear and ignore interactions.
  "12r3yl7": "Yük (bağlı)", // Payload (linked)
  "1if5zjd": "Yüke göre faz payı, diğer her şey nominal", // Phase margin over the payload, everything else nominal
  "1yjlxi6": "Yükün değişimi [hareketli kütlenin %'si]", // Change of the payload [% of the moving mass]
  "104lmwn": "Kaynak iki kat ısı verir, ama yalnızca zamanın yarısında, 2 dakikalık çevrimlerle. Ortalama kaymaya ne olur?", // The source gives twice the heat, but only half of the time, in cycles of 2 minutes. What happens to the average drift?
  "1kgy89q": "Hiçbir şey: ortalama ısı aynıdır. Ama kayma artık her çevrimde bu ortalamanın etrafında, onun yaklaşık beşte biri kadar salınır. Kalibrasyon bu dalgalanmayı gideremez.", // Nothing: the average heat is the same. But the drift now swings around that average in every cycle, by about a fifth of it. Calibration cannot remove that ripple.
  "xjpk98": "farklı periyotlar: iki dalgalanma toplandı, en kötü durum", // different periods: both ripples added, the worst case
  "xxsis": "Dışarıda bırakılan kesikler", // Cut-outs left out
  "1xrjtev": "#'lik bir ızgara hücresinden küçük", // smaller than a grid cell of #
  "1cif7c0": "Yer değiştirme ASD'si [m/√Hz]", // Displacement ASD [m/√Hz]
  "joznq1": "Yer değiştirme PSD'si [m²/Hz]", // Displacement PSD [m²/Hz]
  "1vwk0yy": "İvme ASD'si [(m/s²)/√Hz]", // Acceleration ASD [(m/s²)/√Hz]
  "1pewy79": "İvme PSD'si [(m/s²)²/Hz]", // Acceleration PSD [(m/s²)²/Hz]
  "v53y7": "verideki değerler", // values in the data
  "ppls6q": "olduğu gibi", // as it is
  "qz792p": "× |S| (PID): zemin veya referans bozucusu", // × |S| (PID): floor or reference disturbance
  "1lws3dk": "× |T| (PID): sensör gürültüsü", // × |T| (PID): sensor noise
  "17npdtr": "× |G·S| (PID): kuvvet, veriler m yerine N", // × |G·S| (PID): force, data in N instead of m
  "1ntdzra": "# nokta, # ile # arası", // # points, # to #
  "1gyj6we": "# noktadan indirgendi", // condensed from # points
  "pw8zzo": "Sürüm 1.10 · E. Tozlu", // Version 1.10 · by E. Tozlu
  "8ppsg9": "Kaynak ekle", // Add source
  "79btcf": "Ölçülmüş spektrum ekle", // Add measured spectrum
  "yhrqyc": "Örnek bütçeyi geri yükle", // Restore example budget
  "rue11": "Döngü üzerinden", // Through the loop
  "n8kdq4": "Dosya aç", // Open a file
  "11v3eu9": "Örnek verileri yükle", // Load example data
};
