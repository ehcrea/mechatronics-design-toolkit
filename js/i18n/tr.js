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
  "69s8gq": "Açıklamalar, grafikler ve tablolar İngilizcedir.", // Explanations, plots and tables are in English.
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
  "1n6ad8a": "f_s / f_c", // f_s / f_c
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
  "eswwq1": "d₃₃", // d₃₃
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
  "1x1i4xn": "t_a · t_v", // t_a · t_v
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
  "11tt3an": "Sürüm 1.2 · E. Tozlu", // Version 1.2 · by E. Tozlu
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
};
