/* Module: sampling, delay, ADC (Ch. 4.5, 8.4) */
{
  const { TAU } = TK;
  TK.register({
    id: 'digital', short: 'Sampling & ADC', title: 'Sampling, delay and ADC resolution', area: 'Digital control', chapter: '4.5, 8.4',
    blurb: 'Phase lost to sampling and latency, maximum bandwidth, quantisation noise and aliasing.',
    lede: 'Every digital loop pays for its sampling with time delay, and delay costs phase in proportion to frequency. Check how much of the phase margin goes to the computer, whether the ADC resolves your position, and where out-of-band signals alias to.',
    inputs: [
      { id: 'fs', label: 'Sample frequency f_s', unit: 'Hz', value: 10000, min: 100, max: 1e6, log: true, group: 'Timing' },
      { id: 'fc', label: 'Loop crossover f_c', unit: 'Hz', value: 300, min: 1, max: 1e5, log: true },
      { id: 'tcomp', label: 'Computation delay', unit: 'samples', value: 1, min: 0, max: 3, help: 'output 1 sample later' },
      { id: 'tadc', label: 'ADC/sensor latency', unit: 's', value: 10e-6, min: 0, max: 5e-4 },
      { id: 'phb', label: 'Phase budget for delay', unit: '°', value: 15, min: 1, max: 60 },
      { id: 'bits', label: 'ADC resolution', unit: 'bit', value: 16, min: 8, max: 24, group: 'Converter' },
      { id: 'vr', label: 'ADC input range (full scale)', unit: 'V', value: 20, min: 0.1, max: 50, log: true },
      { id: 'sens', label: 'Sensor sensitivity', unit: 'V/m', value: 1e4, min: 1, max: 1e9, log: true, help: 'e.g. 10 V/mm' },
      { id: 'fin', label: 'Test signal frequency', unit: 'Hz', value: 9300, min: 1, max: 1e6, log: true, group: 'Aliasing' },
    ],
    presets: [
      { name: 'Industrial servo, 4 kHz', values: { fs: 4000, fc: 80, tcomp: 1, tadc: 50e-6 } },
      { name: 'High-end stage, 20 kHz', values: { fs: 20000, fc: 500, tcomp: 1, tadc: 5e-6, bits: 20 } },
      { name: 'Capacitive sensor 10 V / 100 µm, 18-bit', values: { sens: 1e5, vr: 20, bits: 18 } },
    ],
    layout: `<div class="grid2"><div class="card"><div class="fig" id="dg-ph"></div></div><div class="card"><div class="fig" id="dg-al"></div></div></div>`,
    explain: `<div><h2>Delay is phase</h2><p>A zero-order hold behaves on average like half a sample of delay. Add a sample of computation and the converter latency, and the total delay T<sub>d</sub> takes 360·f·T<sub>d</sub> degrees of phase at frequency f. That phase comes straight off the margin at crossover. A sample rate of 20–40× the crossover frequency is a common rule.</p>
      <div class="eq"><div data-tex="T_d=\\frac{T_s}{2}+n_cT_s+T_{adc},\\qquad \\Delta\\varphi=-360^\\circ f\\,T_d,\\qquad f_{c,\\max}=\\frac{\\varphi_{budget}}{360^\\circ T_d}"></div><div data-tex="q=\\frac{V_{FS}}{2^N},\\quad \\sigma_q=\\frac{q}{\\sqrt{12}},\\quad \\text{SNR}=6.02N+1.76\\text{ dB},\\quad f_{alias}=|f-k f_s|"></div></div></div>
      <div><h3>Design hints</h3><ul><li>Filter before sampling. An anti-alias filter must suppress everything above f<sub>s</sub>/2, and it adds its own phase lag at crossover.</li><li>Sigma-delta ADCs give many bits but have long latency (digital filtering). For feedback, successive-approximation (SAR) converters with a short latency are usually better.</li><li>Quantisation noise is white up to f<sub>s</sub>/2. Oversampling and averaging buy resolution at the cost of delay.</li></ul><p class="ref-tag">Book: 4.5.1–4.5.7 (Z-domain, sampling, filters), 8.4.2 (Nyquist–Shannon, anti-aliasing), 8.4.3 (ADCs and latency), 9.7 rule 7 "timing is essential".</p></div>`,
    update(v, el) {
      const Ts = 1 / v.fs, Td = Ts / 2 + v.tcomp * Ts + v.tadc;
      const phc = 360 * v.fc * Td, fcmax = v.phb / (360 * Td);
      const q = v.vr / 2 ** v.bits, sq = q / Math.sqrt(12), xq = q / v.sens, sx = sq / v.sens;
      const asd = sx / Math.sqrt(v.fs / 2), snr = 6.02 * v.bits + 1.76;
      const k = Math.round(v.fin / v.fs), fal = Math.abs(v.fin - k * v.fs);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Phase lost at f_c', value: TK.num(phc, 3) + '°', big: true, sub: `total delay ${TK.si(Td, 's')} = ${TK.num(Td / Ts, 3)} samples`, warn: phc > v.phb },
        { label: 'Max f_c for budget', value: TK.si(fcmax, 'Hz'), sub: `${TK.num(v.phb, 3)}° budget` },
        { label: 'f_s / f_c', value: TK.num(v.fs / v.fc, 3), warn: v.fs / v.fc < 20, ok: v.fs / v.fc >= 30 },
        { label: 'Nyquist frequency', value: TK.si(v.fs / 2, 'Hz') },
        { label: 'LSB (position)', value: TK.si(xq, 'm'), sub: `${TK.si(q, 'V')} per step` },
        { label: 'Quantisation noise σ', value: TK.si(sx, 'm'), sub: `ASD ${TK.si(asd, 'm/√Hz')}` },
        { label: 'Ideal SNR', value: TK.num(snr, 3) + ' dB' },
        { label: 'Measurement range', value: TK.si(v.vr / v.sens, 'm') },
        { label: `${TK.si(v.fin, 'Hz')} appears at`, value: TK.si(fal, 'Hz'), warn: v.fin > v.fs / 2, sub: v.fin > v.fs / 2 ? 'aliased!' : 'below Nyquist' },
      ]);
      const f = TK.logspace(v.fc / 20, v.fs / 2, 300);
      TK.plot(el.querySelector('#dg-ph'), {
        title: 'Phase lag from delay', xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Phase [°]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.num(y, 3) + '°',
        series: [{ x: f, y: f.map((x) => -360 * x * Td), name: 'total delay', color: 'var(--s2)' }, { x: f, y: f.map((x) => -180 * x * Ts), name: 'ZOH only', color: 'var(--s4)', dash: '5 4' }],
        hlines: [{ y: -v.phb, label: 'budget' }], vlines: [{ x: v.fc, label: 'f_c' }], yr: [-Math.min(180, 360 * v.fs / 2 * Td), 5],
      });
      const fa = Array.from({ length: 801 }, (_, i) => (i / 800) * Math.max(v.fs * 2.2, v.fin * 1.1));
      TK.plot(el.querySelector('#dg-al'), {
        title: 'Aliasing: apparent vs true frequency', xlabel: 'Input frequency [Hz]', ylabel: 'Apparent [Hz]', xname: 'f_in', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (y) => TK.si(y, 'Hz'),
        series: [{ x: fa, y: fa.map((x) => Math.abs(x - Math.round(x / v.fs) * v.fs)), name: 'apparent', color: 'var(--s3)' }],
        vlines: [{ x: v.fs / 2, label: 'f_s/2' }, { x: v.fs, label: 'f_s' }], points: [{ x: v.fin, y: fal, label: 'test signal' }], yr: [0, v.fs / 2 * 1.1],
      });
    },
  });
}
