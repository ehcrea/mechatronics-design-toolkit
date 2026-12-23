/* Mechatronics Design Toolkit — shared library
   Complex maths, polynomials, transfer functions, simulation, SVG plots, input UI. */
(function () {
  'use strict';
  const TK = (window.TK = { modules: [], byId: {} });
  /* interface translations: js/i18n/<lang>.js fill window.TK_I18N[lang] = { "English": "translation" } */
  const LANGS = ['en', 'de', 'nl', 'tr', 'es'];
  TK.langs = LANGS;
  TK.lang = (() => {
    let l = null;
    try { l = localStorage.getItem('ehcrea.lang'); } catch (e) { /* private mode */ }
    if (!LANGS.includes(l)) l = ((typeof navigator !== 'undefined' && navigator.language) || 'en').slice(0, 2).toLowerCase();
    return LANGS.includes(l) ? l : 'en';
  })();
  /* key = FNV-1a hash of the English text, base 36 (see tools/i18n-strings.js) */
  TK.key = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  /* labels with a value in them ("Transmissibility @ 50.0 Hz") are looked up as a template ("Transmissibility @ #") */
  const NUM = /[-−]?\d+(?:\.\d+)?(?:e[-+]?\d+)?(?:\s[TGMkmµunpf]?(?:Hz|m\/N|m\/s|m|s|V|W|N|A|K|rad|Ω)(?![A-Za-z²³]))?/g;
  TK.tpl = (s) => s.replace(NUM, '#');
  /* collection mode (tools/i18n-strings.js): every string looked up is recorded; dynamic ones (TK.td) as templates */
  TK._collect = null;
  TK.t = (s) => { if (TK._collect && typeof s === 'string') TK._collect.add(s); return look(s); };
  TK.td = (s) => { if (TK._collect && typeof s === 'string') TK._collect.add(/\d/.test(s) ? TK.tpl(s) : s); return look(s); };
  /* HTML: each leaf block (a heading, paragraph, list item, table cell or SVG text with no block inside)
     is translated as a whole, its inline tags and data-tex math included */
  const BLOCK = 'h1|h2|h3|h4|p|li|td|th|figcaption|caption|text|summary|option|small';
  const LEAF = new RegExp(`(<(${BLOCK})\\b[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g');
  const HASBLOCK = new RegExp(`<(?:${BLOCK}|div|ul|ol|table|tr|svg)\\b`);
  TK.tHTML = (html, dyn) => (typeof html !== 'string' ? html : dyn && !HASBLOCK.test(html) ? tWhole(html) : html.replace(LEAF, (all, open, tag, inner, close) => {
    if (HASBLOCK.test(inner)) return open + TK.tHTML(inner, dyn) + close;
    const k = inner.trim().replace(/\s+/g, ' ');
    if (!/[A-Za-z]{2}/.test(k.replace(/<[^>]*>/g, ''))) return all;
    const x = (dyn ? TK.td : TK.t)(k);
    return x === k ? all : open + x + close;
  }));
  // dynamic HTML with no block element in it (a note, a bar label) is translated as one string
  const tWhole = (html) => { const k = html.trim().replace(/\s+/g, ' '); if (!/[A-Za-z]{2}/.test(k.replace(/<[^>]*>/g, ''))) return html; const x = TK.td(k); return x === k ? html : x; };
  function look(s) {
    const d = (window.TK_I18N || {})[TK.lang];
    if (!d || typeof s !== 'string') return s;
    const x = d[TK.key(s)];
    if (x || !/\d/.test(s)) return x || s;
    const y = d[TK.key(TK.tpl(s))], nums = s.match(NUM);
    let i = 0;
    return y ? y.replace(/#/g, () => nums[i++] ?? '#') : s;
  };
  const TAU = 2 * Math.PI;
  TK.TAU = TAU;
  TK.mu0 = 4e-7 * Math.PI;
  TK.eps0 = 8.8541878128e-12;
  TK.kB = 1.380649e-23;

  /* ---------- complex numbers as [re, im] ---------- */
  const C = (TK.C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => {
      const d = b[0] * b[0] + b[1] * b[1];
      return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    },
    abs: (a) => Math.hypot(a[0], a[1]),
    arg: (a) => Math.atan2(a[1], a[0]),
    expj: (th) => [Math.cos(th), Math.sin(th)],
    scale: (a, k) => [a[0] * k, a[1] * k],
  });

  /* ---------- polynomials, descending powers of s ---------- */
  const P = (TK.P = {
    mul(a, b) {
      const r = new Array(a.length + b.length - 1).fill(0);
      for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
      return r;
    },
    add(a, b) {
      const n = Math.max(a.length, b.length), r = new Array(n).fill(0);
      for (let i = 0; i < a.length; i++) r[n - a.length + i] += a[i];
      for (let i = 0; i < b.length; i++) r[n - b.length + i] += b[i];
      return r;
    },
    trim(a) { let i = 0; while (i < a.length - 1 && Math.abs(a[i]) === 0) i++; return a.slice(i); },
    evalC(a, s) { let r = [0, 0]; for (const c of a) r = C.add(C.mul(r, s), [c, 0]); return r; },
    /* Durand–Kerner roots, with frequency scaling w0 for conditioning */
    roots(a, w0 = 1) {
      a = P.trim(a);
      const n = a.length - 1;
      if (n < 1) return [];
      const b = a.map((c, i) => c * Math.pow(w0, n - i));
      const lead = b[0], m = b.map((c) => c / lead);
      let z = Array.from({ length: n }, (_, i) => C.scale(C.expj((TAU * i) / n + 0.4), 1 + 0.05 * i / n));
      for (let it = 0; it < 800; it++) {
        let delta = 0;
        for (let i = 0; i < n; i++) {
          let den = [1, 0];
          for (let j = 0; j < n; j++) if (j !== i) den = C.mul(den, C.sub(z[i], z[j]));
          const step = C.div(P.evalC(m, z[i]), den);
          z[i] = C.sub(z[i], step);
          delta = Math.max(delta, C.abs(step) / (1 + C.abs(z[i])));
        }
        if (delta < 1e-13) break;
      }
      return z.map((r) => C.scale(r, w0));
    },
  });

  /* ---------- transfer functions {num, den, delay} ---------- */
  TK.tf = (num, den, delay = 0) => ({ num, den, delay });
  TK.series = (...tfs) => tfs.reduce((a, b) => TK.tf(P.mul(a.num, b.num), P.mul(a.den, b.den), (a.delay || 0) + (b.delay || 0)));
  TK.evalTF = (g, w) => {
    const s = [0, w];
    let h = C.div(P.evalC(g.num, s), P.evalC(g.den, s));
    if (g.delay) h = C.mul(h, C.expj(-w * g.delay));
    return h;
  };
  TK.logspace = (f0, f1, n) => {
    const a = Math.log10(f0), b = Math.log10(f1), r = [];
    for (let i = 0; i < n; i++) r.push(Math.pow(10, a + ((b - a) * i) / (n - 1)));
    return r;
  };
  /* frequency response over Hz vector → {f, H, mag, db, ph(unwrapped deg)} */
  TK.freqResp = (g, f) => {
    const H = f.map((fi) => (typeof g === 'function' ? g(TAU * fi) : TK.evalTF(g, TAU * fi)));
    return TK.respFromH(f, H);
  };
  TK.respFromH = (f, H) => {
    const mag = H.map(C.abs), db = mag.map((m) => 20 * Math.log10(m));
    const ph = [];
    let prev = 0, off = 0;
    H.forEach((h, i) => {
      let p = (C.arg(h) * 180) / Math.PI;
      if (i) { while (p + off - prev > 180) off -= 360; while (p + off - prev < -180) off += 360; }
      prev = p + off; ph.push(prev);
    });
    return { f, H, mag, db, ph };
  };
  /* bilinear (Tustin) transform, optional prewarp at fw [Hz]. Returns {b, a} in descending powers of z, a[0] = 1 */
  TK.c2d = (g, fs, fw) => {
    const T = 1 / fs, K = fw ? (TAU * fw) / Math.tan((TAU * fw * T) / 2) : 2 * fs;
    const num = P.trim(g.num), den = P.trim(g.den), N = Math.max(num.length, den.length) - 1;
    const pw = (p, k) => { let r = [1]; for (let i = 0; i < k; i++) r = P.mul(r, p); return r; };
    const map = (c) => {
      let r = new Array(N + 1).fill(0);
      const n = c.length - 1;
      c.forEach((ci, idx) => { const i = n - idx; if (!ci) return; r = P.add(r, P.mul(pw([1, -1], i), pw([1, 1], N - i)).map((x) => x * ci * Math.pow(K, i))); });
      return r;
    };
    const b = map(num), a = map(den), a0 = a[0];
    return { b: b.map((x) => x / a0), a: a.map((x) => x / a0), K };
  };
  TK.evalZ = (d, w, fs) => { const z = C.expj(w / fs); return C.div(P.evalC(d.b, z), P.evalC(d.a, z)); };

  const conj = (z) => [z[0], -z[1]];
  /* roots of a real polynomial, with exact zeros split off and near-real roots made real */
  const realRoots = (a, w0) => {
    a = P.trim(a);
    let zeros = 0;
    while (a.length > 1 && a[a.length - 1] === 0) { a = a.slice(0, -1); zeros++; }
    const r = P.roots(a, w0).map((z) => (Math.abs(z[1]) <= 1e-7 * Math.max(C.abs(z), 1e-300) ? [z[0], 0] : z));
    for (let i = 0; i < zeros; i++) r.push([0, 0]);
    return r;
  };
  /* group roots into pairs: complex conjugate pairs, then real roots two by two, most critical first */
  const pairUp = (roots, crit) => {
    const cplx = roots.filter((z) => z[1] > 0).map((z) => [z, conj(z)]);
    const real = roots.filter((z) => z[1] === 0).sort((x, y) => crit(x) - crit(y));
    return { cplx, real };
  };
  /* Tustin → cascade of second-order sections (bilinear map of the s-domain poles and zeros, which
     is better conditioned than factorising the z polynomial). Each numerator is scaled to
     max |b_i| = 1, which keeps fixed-point coefficients in range; g carries the overall gain.
     Returns { sections: [{ b: [b0,b1,b2], a: [1,a1,a2], poles, zeros }], g, K } in run order. */
  TK.sos = (g, fs, fw) => {
    const T = 1 / fs, K = fw ? (TAU * fw) / Math.tan((TAU * fw * T) / 2) : 2 * fs;
    const w0 = fw ? TAU * fw : TAU * fs / 10;
    const toZ = (s) => C.div(C.add([K, 0], s), C.sub([K, 0], s));
    const ps = realRoots(g.den, w0).map(toZ), zs = realRoots(g.num, w0).map(toZ);
    while (zs.length < ps.length) zs.push([-1, 0]); // zeros at s = ∞ land on z = −1
    const dist = (z) => 1 - C.abs(z); // distance inside the unit circle: small = critical
    const pp = pairUp(ps, dist);
    const groups = [...pp.cplx];
    for (let i = 0; i < pp.real.length; i += 2) groups.push(pp.real.slice(i, i + 2));
    // zeros: assign the nearest ones to each pole group, single-pole group first, then by criticality
    let pool = zs.slice();
    const near = (z, grp) => Math.min(...grp.map((p) => C.abs(C.sub(z, p))));
    const take = (z) => { const i = pool.findIndex((q) => q === z); pool.splice(i, 1); return z; };
    const order = groups.map((grp, i) => i).sort((x, y) => (groups[x].length - groups[y].length) || (Math.min(...groups[x].map(dist)) - Math.min(...groups[y].map(dist))));
    const zg = [];
    for (const gi of order) {
      const grp = groups[gi];
      if (grp.length === 1) { const z = pool.filter((q) => q[1] === 0).sort((x, y) => near(x, grp) - near(y, grp))[0]; zg[gi] = [take(z)]; continue; }
      const cz = pool.filter((q) => q[1] > 0).sort((x, y) => near(x, grp) - near(y, grp))[0];
      const rz = pool.filter((q) => q[1] === 0).sort((x, y) => near(x, grp) - near(y, grp)).slice(0, 2);
      const useC = cz && (rz.length < 2 || near(cz, grp) <= Math.max(near(rz[0], grp), near(rz[1], grp)));
      if (useC) {
        take(cz);
        const mate = pool.filter((q) => q[1] < 0).sort((x, y) => C.abs(C.sub(x, conj(cz))) - C.abs(C.sub(y, conj(cz))))[0];
        if (mate) take(mate);
        zg[gi] = [cz, conj(cz)];
      }
      else zg[gi] = rz.map(take);
    }
    const poly = (r) => (r.length === 2 ? [1, -(r[0][0] + r[1][0]), C.mul(r[0], r[1])[0]] : [1, -r[0][0], 0]);
    const wn = w0 * T;
    let sections = groups.map((grp, i) => {
      const a = poly(grp), b = poly(zg[i]);
      const h = Math.max(...b.map(Math.abs));
      return { b: b.map((x) => x / h), a, poles: grp, zeros: zg[i], rmax: Math.max(...grp.map(C.abs)) };
    });
    sections.sort((x, y) => x.rmax - y.rmax); // poles closest to the unit circle (integrator) last
    const dz = TK.c2d(g, fs, fw);
    const prod = sections.reduce((acc, s) => C.mul(acc, C.div(P.evalC(s.b, C.expj(wn)), P.evalC(s.a, C.expj(wn)))), [1, 0]);
    const ratio = C.div(TK.evalZ(dz, w0, fs), prod);
    return { sections, g: ratio[0], K, w0 };
  };
  TK.evalSOS = (sos, w, fs) => sos.sections.reduce((acc, s) => { const z = C.expj(w / fs); return C.mul(acc, C.div(P.evalC(s.b, z), P.evalC(s.a, z))); }, [sos.g, 0]);
  /* fixed-point coefficients: each section in its own Q format (word length `bits`, signed).
     An integrator pole at z = 1 is kept exact: a1 is rounded so that 1 + a1 + a2 = 0 in integers. */
  TK.quantSOS = (sos, bits) => {
    const qf = (maxAbs) => bits - 1 - (maxAbs >= 1 ? Math.floor(Math.log2(maxAbs)) + 1 : 0);
    const sections = sos.sections.map((s) => {
      const c = [...s.b, s.a[1], s.a[2]], F = qf(Math.max(...c.map(Math.abs))), sc = 2 ** F;
      const q = c.map((x) => Math.round(x * sc));
      const integ = Math.abs(1 + s.a[1] + s.a[2]) < 1e-12;
      if (integ) q[3] = -sc - q[4];
      const qa = [1, q[3] / sc, q[4] / sc];
      const disc = qa[1] * qa[1] - 4 * qa[2];
      const r = disc < 0 ? Math.sqrt(qa[2]) : Math.max(Math.abs((-qa[1] + Math.sqrt(disc)) / 2), Math.abs((-qa[1] - Math.sqrt(disc)) / 2));
      return { b: q.slice(0, 3).map((x) => x / sc), a: qa, q, F, integ, rmax: r };
    });
    const Fg = bits - 1 - (Math.abs(sos.g) >= 1 ? Math.floor(Math.log2(Math.abs(sos.g))) + 1 : 0);
    const gq = Math.round(sos.g * 2 ** Fg);
    return { sections, g: gq / 2 ** Fg, gq, Fg, bits };
  };
  /* interpolated measured FRF: rows [f, mag(abs), phase(deg)] sorted by f */
  TK.frfInterp = (rows) => (w) => {
    const f = w / TAU;
    if (!rows.length || f < rows[0][0] || f > rows[rows.length - 1][0]) return [NaN, NaN];
    let i = 1; while (i < rows.length - 1 && rows[i][0] < f) i++;
    const [f0, m0, p0] = rows[i - 1], [f1, m1, p1] = rows[i];
    const t = f1 === f0 ? 0 : Math.log(f / f0) / Math.log(f1 / f0);
    const m = Math.exp(Math.log(m0) + t * (Math.log(m1) - Math.log(m0))), p = ((p0 + t * (p1 - p0)) * Math.PI) / 180;
    return [m * Math.cos(p), m * Math.sin(p)];
  };
  TK.parseFRF = (text, dB) => {
    const rows = [];
    String(text).split(/\r?\n/).forEach((ln) => {
      const v = ln.trim().split(/[\s,;\t]+/).map(Number);
      if (v.length >= 3 && v.every(isFinite) && v[0] > 0) rows.push([v[0], dB ? Math.pow(10, v[1] / 20) : v[1], v[2]]);
    });
    rows.sort((a, b) => a[0] - b[0]);
    // unwrap phase along frequency
    for (let i = 1; i < rows.length; i++) { while (rows[i][2] - rows[i - 1][2] > 180) rows[i][2] -= 360; while (rows[i][2] - rows[i - 1][2] < -180) rows[i][2] += 360; }
    return rows.filter((r) => r[1] > 0);
  };
  /* measured spectrum: two columns, frequency and value; header and comment lines are skipped, decimal commas are read when
     the columns are separated by a semicolon, a tab or a space */
  TK.parseSpectrum = (text) => {
    const m = new Map();
    String(text || '').split(/\r?\n/).forEach((ln) => {
      ln = ln.replace(/#.*/, '').trim();
      if (/[;\t]/.test(ln) || /^\S+,\S*\s+\S+$|^\S+\s+\S*\d,\d\S*$/.test(ln) && !/,\s/.test(ln)) ln = ln.replace(/,(?=\d)/g, '.');
      const v = ln.split(/[\s,;]+/).filter(Boolean).slice(0, 2).map(Number);
      if (v.length === 2 && v.every(isFinite) && v[0] > 0 && v[1] >= 0) m.set(v[0], v[1]);
    });
    return [...m].sort((a, b) => a[0] - b[0]);
  };
  /* at most n points on a logarithmic grid; each keeps the average power of its band, so the variance stays the same */
  TK.condenseSpectrum = (rows, power, n = 300) => {
    if (rows.length <= n) return rows;
    const p = rows.map((r) => (power ? r[1] : r[1] * r[1])), f = rows.map((r) => r[0]), N = f.length;
    const edge = (i) => (i <= 0 ? f[0] : i >= N ? f[N - 1] : (f[i - 1] + f[i]) / 2), q = Math.log(f[N - 1] / f[0]) / (n - 1), out = [];
    for (let i = 0; i < N;) {
      let j = i + 1; const top = f[i] * Math.exp(q); while (j < N && f[j] < top) j++;
      let s = 0, w = 0; for (let k = i; k < j; k++) { const d = edge(k + 1) - edge(k); s += p[k] * d; w += d; }
      const v = j - i === 1 || !w ? p[i] : s / w;
      out.push([j - i === 1 ? f[i] : (edge(i) + edge(j)) / 2, power ? v : Math.sqrt(v)]); i = j;
    }
    return out;
  };
  TK.copyBtn = (btn, getText) => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(getText()); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Copy blocked: select the text manually'; }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
  TK.pade2 = (T) => TK.tf([T * T / 12, -T / 2, 1], [T * T / 12, T / 2, 1]);

  /* ---------- margins from open-loop response ---------- */
  /* margins; with several 0 dB crossings: fc = crossing nearest `target` (or the last), pm = worst over all crossings */
  TK.margins = (r, target) => {
    const { f, mag, ph, H } = r;
    const xs = [];
    for (let i = 1; i < f.length; i++) {
      if (isFinite(mag[i - 1]) && isFinite(mag[i]) && (mag[i - 1] - 1) * (mag[i] - 1) <= 0 && mag[i - 1] !== mag[i]) {
        const t = Math.log(mag[i - 1]) / (Math.log(mag[i - 1]) - Math.log(mag[i]));
        const fx = Math.exp(Math.log(f[i - 1]) + t * (Math.log(f[i]) - Math.log(f[i - 1])));
        const p = ph[i - 1] + t * (ph[i] - ph[i - 1]);
        xs.push({ f: fx, pm: ((((p + 180) % 360) + 540) % 360) - 180 });
      }
    }
    let fc = null, pm = null, fg = null, gm = null, fcLast = null, fpm = null;
    if (xs.length) {
      fcLast = xs[xs.length - 1].f;
      fc = target ? xs.reduce((a, b) => (Math.abs(Math.log(b.f / target)) < Math.abs(Math.log(a.f / target)) ? b : a)).f : fcLast;
      const worst = xs.reduce((a, b) => (b.pm < a.pm ? b : a));
      pm = worst.pm; fpm = worst.f;
    }
    // gain margin: phase crossings of -180 (mod 360) above fc with |L|<1
    for (let i = 1; i < f.length; i++) {
      const a = ph[i - 1], b = ph[i];
      const ka = Math.floor((a + 180) / 360), kb = Math.floor((b + 180) / 360);
      if (ka !== kb && fcLast && f[i] > fcLast) {
        const g = 1 / mag[i];
        if (gm === null || g < gm) { gm = g; fg = f[i]; }
      }
    }
    // lower gain margin: -180 crossings below fc where |L|>1 (conditional stability)
    let gmLow = null, fgLow = null;
    for (let i = 1; i < f.length; i++) {
      const a = ph[i - 1], b = ph[i];
      const ka = Math.floor((a + 180) / 360), kb = Math.floor((b + 180) / 360);
      if (ka !== kb && fc && f[i] < fc && mag[i] > 1) { const g = mag[i]; if (gmLow === null || g < gmLow) { gmLow = g; fgLow = f[i]; } }
    }
    let ms = 0, fms = null;
    H.forEach((h, i) => { const s = 1 / C.abs(C.add([1, 0], h)); if (s > ms) { ms = s; fms = f[i]; } });
    return { fc, pm, fpm, fg, gm, ms, fms, gmLow, fgLow, crossings: xs };
  };

  /* ---------- state-space realisation (controllable canonical) ---------- */
  TK.ss = (g) => {
    let num = P.trim(g.num), den = P.trim(g.den);
    const a0 = den[0];
    num = num.map((c) => c / a0); den = den.map((c) => c / a0);
    const n = den.length - 1;
    while (num.length < n + 1) num.unshift(0);
    const D = num[0];
    const Cv = [];
    for (let i = 1; i <= n; i++) Cv.push(num[i] - D * den[i]);
    // x' = A x + B u ; A companion: x1' = -a1 x1 - a2 x2 ... ; xi' = x(i-1)
    return { n, a: den.slice(1), c: Cv, d: D, x: new Array(n).fill(0) };
  };
  const ssDeriv = (m, x, u) => {
    const dx = new Array(m.n);
    let s = u;
    for (let i = 0; i < m.n; i++) s -= m.a[i] * x[i];
    dx[0] = s;
    for (let i = 1; i < m.n; i++) dx[i] = x[i - 1];
    return dx;
  };
  const ssStep = (m, u, dt) => {
    if (!m.n) return;
    const x = m.x;
    const k1 = ssDeriv(m, x, u);
    const k2 = ssDeriv(m, x.map((v, i) => v + 0.5 * dt * k1[i]), u);
    const k3 = ssDeriv(m, x.map((v, i) => v + 0.5 * dt * k2[i]), u);
    const k4 = ssDeriv(m, x.map((v, i) => v + dt * k3[i]), u);
    for (let i = 0; i < m.n; i++) x[i] += (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  };
  const ssOut = (m, u) => m.c.reduce((s, c, i) => s + c * m.x[i], 0) + m.d * u;
  /* open-loop step / arbitrary input response */
  TK.simulate = (g, uFn, tEnd, dt) => {
    const m = TK.ss(g), t = [], y = [];
    const N = Math.min(200000, Math.ceil(tEnd / dt));
    const every = Math.max(1, Math.floor(N / 1500));
    for (let k = 0; k <= N; k++) {
      const tk = k * dt, u = uFn(tk - (g.delay || 0));
      if (k % every === 0) { t.push(tk); y.push(ssOut(m, u)); }
      ssStep(m, u, dt);
    }
    return { t, y };
  };
  /* closed-loop: r → e → Cc → (delay) → (+ d) → G → y, unity feedback. dFn is an optional force disturbance at the plant input. Returns y, u */
  TK.simLoop = (Cc, G, delay, rFn, tEnd, dt, dFn) => {
    const mc = TK.ss(Cc), mg = TK.ss(G);
    const N = Math.min(250000, Math.ceil(tEnd / dt));
    const nd = Math.round(delay / dt), buf = new Array(nd + 1).fill(0);
    const every = Math.max(1, Math.floor(N / 1500));
    const t = [], y = [], u = [];
    let bi = 0;
    for (let k = 0; k <= N; k++) {
      const tk = k * dt, yk = ssOut(mg, 0);
      const e = rFn(tk) - yk;
      const uk = ssOut(mc, e);
      buf[bi] = uk; const ud = buf[(bi + 1) % buf.length]; bi = (bi + 1) % buf.length;
      if (k % every === 0) { t.push(tk); y.push(yk); u.push(uk); }
      if (!isFinite(yk) || Math.abs(yk) > 1e12) break;
      ssStep(mc, e, dt);
      ssStep(mg, (nd ? ud : uk) + (dFn ? dFn(tk) : 0), dt);
    }
    return { t, y, u };
  };

  /* ---------- formatting ---------- */
  const PFX = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];
  TK.si = (v, unit = '', d = 3) => {
    if (unit === 'kg' && isFinite(v) && Math.abs(v) < 1 && v !== 0) return TK.si(v * 1000, 'g', d);
    if (v === null || v === undefined || !isFinite(v)) return '—';
    if (v === 0) return '0 ' + unit;
    const a = Math.abs(v);
    for (const [k, p] of PFX) if (a >= k * 0.9995) return trimNum(v / k, d) + ' ' + p + unit;
    return v.toExponential(d - 1) + ' ' + unit;
  };
  const trimNum = (x, d) => {
    const a = Math.abs(x), dec = Math.max(0, d - 1 - Math.floor(Math.log10(a || 1)));
    return x.toFixed(Math.min(dec, 6));
  };
  TK.num = (v, d = 3) => (isFinite(v) ? (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(d - 1) : trimNum(v, d)) : '—');
  TK.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- SVG plotting ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const niceTicksLin = (a, b, n = 6) => {
    const span = b - a || 1, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => span / s <= n) || 10 * mag;
    const t = [];
    for (let v = Math.ceil(a / step) * step; v <= b + step * 1e-9; v += step) t.push(+v.toPrecision(12));
    return t;
  };
  /* digits after the point that the ticks of a linear axis need in exponent form, so that no two labels read the same */
  const tickDigits = (t) => { for (let d = 0; d < 4; d++) if (t.every((v) => Math.abs(+v.toExponential(d) - v) <= 1e-6 * Math.abs(v))) return d; return 4; };
  TK.tickLabels = (t, log) => { const d = log ? 0 : tickDigits(t); return t.map((v) => fmtTick(v, log, d)); };
  const fmtTick = (v, log, d = 0) => {
    if (log) {
      const e = Math.round(Math.log10(v));
      if (Math.abs(v - Math.pow(10, e)) / v < 1e-6) {
        if (e >= -2 && e <= 3) return String(+Math.pow(10, e).toPrecision(3));
        return '10' + String(e).replace('-', '−').split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '−' ? '⁻' : c)).join('');
      }
      return '';
    }
    const a = Math.abs(v);
    if (a !== 0 && (a >= 1e5 || a < 1e-3)) return v.toExponential(d);
    return String(+v.toPrecision(4));
  };
  TK.palette = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)'];

  /* cfg: {xlog, ylog, xlabel, ylabel, series:[{x,y,name,color,dash,width}], xr:[a,b], yr:[a,b], vlines:[{x,label}], hlines:[{y,label}], points:[{x,y,label}], height} */
  /* plot texts through the translation (labels with values as templates) */
  TK.tPlot = (cfg) => {
    const tl = (a) => (a || []).map((o) => (o.label ? { ...o, label: TK.td(o.label) } : o));
    return { ...cfg, title: cfg.title && TK.td(cfg.title), xlabel: cfg.xlabel && TK.td(cfg.xlabel), ylabel: cfg.ylabel && TK.td(cfg.ylabel), xname: cfg.xname && TK.td(cfg.xname),
      series: cfg.series.map((x) => (x.name ? { ...x, name: TK.td(x.name) } : x)), vlines: tl(cfg.vlines), hlines: tl(cfg.hlines), points: tl(cfg.points) };
  };
  /* plotted data as CSV: one x column when all series share x, else one row per point */
  TK.plotCSV = (cfg) => {
    const S = cfg.series.filter((x) => x.x && x.x.length);
    const q = (x) => (/[",\n]/.test(x) ? `"${String(x).replace(/"/g, '""')}"` : String(x));
    const f = (v) => (isFinite(v) ? String(+(+v).toPrecision(8)) : '');
    const xh = cfg.xlabel || cfg.xname || 'x', names = S.map((x, i) => x.name || cfg.ylabel || `y${i + 1}`);
    if (!S.length) return xh + '\n';
    const same = S.every((x) => x.x.length === S[0].x.length && x.x.every((v, i) => v === S[0].x[i]));
    const rows = same ? [[xh, ...names].map(q).join(','), ...S[0].x.map((x, i) => [x, ...S.map((y) => y.y[i])].map(f).join(','))]
      : [['series', xh, cfg.ylabel || 'y'].map(q).join(','), ...S.flatMap((x, k) => x.x.map((v, i) => [q(names[k]), f(v), f(x.y[i])].join(',')))];
    return rows.join('\n') + '\n';
  };
  TK.download = (name, text, type) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  let uidN = 0;
  TK.uid = (p) => `${p}-${++uidN}`;
  const REFDASH = ['2 4', '8 4', '1 3'];
  TK.refName = (k, n) => (n > 1 ? TK.td(`Reference ${k + 1}`) : TK.t('Reference'));
  TK.plot = (host, cfg) => {
    if (!host) return;
    cfg = TK.tPlot(cfg);
    if (TK._cap) { TK._cap.plots[host.id] = cfg; return; } // reference run: keep the curves only
    // reference curves (TK._ref: one capture per reference) are added only when both runs use the same axes and units
    (TK._ref || []).forEach((cap, k, all) => {
      const R = cap.plots[host.id];
      if (!R || R.xlabel !== cfg.xlabel || R.ylabel !== cfg.ylabel || !!R.xlog !== !!cfg.xlog || !!R.ylog !== !!cfg.ylog) return;
      const nm = TK.refName(k, all.length);
      cfg = { ...cfg, legend: true, series: [...cfg.series, ...R.series.filter((x) => !x.noTip).map((x, i) => ({ ...x, name: `${nm}${x.name ? ' · ' + x.name : ''}`, color: x.color || TK.palette[i % 6], dash: REFDASH[k % 3], width: 1.6, fill: undefined }))] };
    });
    host.classList.add('plot');
    let svg = host.querySelector('svg');
    if (!svg) {
      svg = document.createElementNS(NS, 'svg'); host.appendChild(svg);
      const tip = document.createElement('div'); tip.className = 'tip'; host.appendChild(tip);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'csv'; b.textContent = 'CSV'; b.title = TK.t('Download the plotted data as CSV');
      b.addEventListener('click', () => TK.download(`${host.id || 'plot'}.csv`, TK.plotCSV(host._cfg), 'text/csv'));
      host.appendChild(b);
    }
    host._cfg = cfg;
    if (!host._ro) {
      host._ro = new ResizeObserver(() => draw(host));
      host._ro.observe(host);
      host.addEventListener('pointermove', (ev) => hover(host, ev));
      host.addEventListener('pointerleave', () => { host.querySelector('.tip').style.display = 'none'; const c = host.querySelector('.cross'); if (c) c.style.display = 'none'; });
    }
    draw(host);
  };
  function extent(arrs, log) {
    let lo = Infinity, hi = -Infinity;
    for (const a of arrs) for (const v of a) if (isFinite(v) && (!log || v > 0)) { if (v < lo) lo = v; if (v > hi) hi = v; }
    if (!isFinite(lo)) return [log ? 1 : 0, log ? 10 : 1];
    if (lo === hi) { if (log) { lo /= 10; hi *= 10; } else { lo -= 1; hi += 1; } }
    return [lo, hi];
  }
  function draw(host) {
    const cfg = host._cfg, svg = host.querySelector('svg');
    const W = host.clientWidth; let H = host.clientHeight;
    if (!W || !H) return;
    const narrow = W < 440;
    const m = { l: narrow ? 44 : 58, r: 12, t: cfg.title ? 24 : 10, b: cfg.xlabel ? 38 : 22 };
    // legend: inside the plot; from five entries on, or in a narrow plot, it gets its own space above, so that it hides no curve
    let lg = host.querySelector('.legend');
    const named = cfg.series.filter((s) => s.name);
    if (!cfg.noLegend && (named.length > 1 || cfg.legend)) {
      if (!lg) { lg = document.createElement('div'); lg.className = 'legend'; host.appendChild(lg); }
      lg.innerHTML = cfg.series.map((s, i) => (s.name ? `<span><i style="background:${s.color || TK.palette[i % 6]}"></i>${TK.esc(s.name)}</span>` : '')).join('');
      const above = named.length > 4 || (narrow && named.length > 1);
      lg.classList.toggle('above', above);
      lg.style.left = m.l + (above ? -8 : 8) + 'px'; lg.style.top = m.t + (above ? -2 : 6) + 'px';
      const room = above ? lg.offsetHeight + 4 : 0;
      if ((host._room || 0) !== room) { host._room = room; host.style.minHeight = ''; if (room) host.style.minHeight = parseFloat(getComputedStyle(host).minHeight) + room + 'px'; }
      if (above) { m.t += room; H = host.clientHeight; }
    } else if (lg) lg.remove();
    let iw = W - m.l - m.r; const ih = H - m.t - m.b;
    let xr = cfg.xr || extent(cfg.series.map((s) => s.x), cfg.xlog);
    let yr = cfg.yr || extent(cfg.series.map((s) => s.y), cfg.ylog);
    if (!cfg.yr && !cfg.ylog) { const pad = (yr[1] - yr[0]) * 0.06; yr = [yr[0] - pad, yr[1] + pad]; }
    if (!cfg.yr && cfg.ylog) {
      // clamp dynamic range to keep plot readable
      if (yr[1] / yr[0] > 1e12) yr[0] = yr[1] / 1e12;
      yr = [yr[0] / 1.5, yr[1] * 1.5];
    }
    const ticks = (r, log, n) => {
      if (!log) return niceTicksLin(r[0], r[1], n);
      const t = [], e0 = Math.floor(Math.log10(r[0])), e1 = Math.ceil(Math.log10(r[1]));
      const stepE = Math.max(1, Math.ceil((e1 - e0) / n));
      for (let e = e0; e <= e1; e += stepE) { const v = Math.pow(10, e); if (v >= r[0] * 0.999 && v <= r[1] * 1.001) t.push(v); }
      return t;
    };
    const yt = ticks(yr, cfg.ylog, Math.max(3, Math.floor(ih / 42))), yl = TK.tickLabels(yt, cfg.ylog);
    // wide tick labels push the plot to the right, clear of the axis title
    const need = (cfg.ylabel ? 26 : 10) + 7 * Math.max(0, ...yl.map((x) => x.length));
    if (need > m.l) { m.l = need; iw = W - m.l - m.r; if (lg && lg.isConnected) lg.style.left = m.l + (lg.classList.contains('above') ? -8 : 8) + 'px'; }
    const tx = (v) => m.l + (cfg.xlog ? (Math.log10(v) - Math.log10(xr[0])) / (Math.log10(xr[1]) - Math.log10(xr[0])) : (v - xr[0]) / (xr[1] - xr[0])) * iw;
    const ty = (v) => m.t + ih - (cfg.ylog ? (Math.log10(v) - Math.log10(yr[0])) / (Math.log10(yr[1]) - Math.log10(yr[0])) : (v - yr[0]) / (yr[1] - yr[0])) * ih;
    host._map = { tx, ty, xr, yr, m, iw, ih, cfg };
    let o = '';
    const xt = ticks(xr, cfg.xlog, narrow ? 4 : 8), xl = TK.tickLabels(xt, cfg.xlog);
    // minor log grid
    if (cfg.xlog) {
      const e0 = Math.floor(Math.log10(xr[0])), e1 = Math.ceil(Math.log10(xr[1]));
      if (e1 - e0 <= 8) for (let e = e0; e <= e1; e++) for (let k = 2; k < 10; k++) { const v = k * Math.pow(10, e); if (v > xr[0] && v < xr[1]) o += `<line class="gm" x1="${tx(v)}" x2="${tx(v)}" y1="${m.t}" y2="${m.t + ih}"/>`; }
    }
    xt.forEach((v, i) => { const x = tx(v); o += `<line class="g" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/><text class="tk" x="${x}" y="${m.t + ih + 15}" text-anchor="middle">${xl[i]}</text>`; });
    yt.forEach((v, i) => { const y = ty(v); o += `<line class="g" x1="${m.l}" x2="${m.l + iw}" y1="${y}" y2="${y}"/><text class="tk" x="${m.l - 6}" y="${y + 4}" text-anchor="end">${yl[i]}</text>`; });
    o += `<rect class="frame" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/>`;
    const cp = host._cp || (host._cp = TK.uid('cp')); // unique: the same module can be on the page twice (combined report)
    o += `<clipPath id="${cp}"><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#${cp})">`;
    (cfg.bands || []).forEach((b) => { o += `<rect class="band-fill" x="${tx(b.x0)}" y="${m.t}" width="${Math.max(0, tx(b.x1) - tx(b.x0))}" height="${ih}" style="fill:${b.color || 'var(--acc)'}"/>`; });
    (cfg.hlines || []).forEach((h) => { const y = ty(h.y); o += `<line class="ref" x1="${m.l}" x2="${m.l + iw}" y1="${y}" y2="${y}"/>`; });
    (cfg.vlines || []).forEach((v) => { const x = tx(v.x); o += `<line class="ref" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/>`; });
    cfg.series.forEach((s, i) => {
      let d = '', pen = false;
      for (let k = 0; k < s.x.length; k++) {
        const xv = s.x[k], yv = s.y[k];
        if (!isFinite(yv) || !isFinite(xv) || (cfg.ylog && yv <= 0) || (cfg.xlog && xv <= 0)) { pen = false; continue; }
        let py = ty(yv); py = Math.max(-1e4, Math.min(1e4, py));
        d += (pen ? 'L' : 'M') + tx(xv).toFixed(1) + ' ' + py.toFixed(1); pen = true;
      }
      o += `<path d="${d}" fill="${s.fill ? s.fill : 'none'}" stroke="${s.color || TK.palette[i % 6]}" stroke-width="${s.width || 2}"${s.opacity ? ` stroke-opacity="${s.opacity}"` : ''} ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} stroke-linejoin="round"/>`;
    });
    (cfg.points || []).forEach((p) => { o += `<circle class="pt" cx="${tx(p.x)}" cy="${ty(p.y)}" r="4.5"/>`; });
    o += '</g>';
    (cfg.vlines || []).forEach((v) => { if (v.label) { const x = tx(v.x); const left = x + 4 + 6.8 * String(v.label).length > W && x - m.l > W - x; if (x > m.l && x < m.l + iw) o += `<text class="rl" x="${left ? x - 4 : x + 4}" y="${m.t + 12}"${left ? ' text-anchor="end"' : ''}>${TK.esc(v.label)}</text>`; } });
    (cfg.hlines || []).forEach((h) => { if (h.label) { const y = ty(h.y); if (y > m.t && y < m.t + ih) o += `<text class="rl" x="${m.l + iw - 4}" y="${y - 4}" text-anchor="end">${TK.esc(h.label)}</text>`; } });
    (cfg.points || []).forEach((p) => { if (p.label) { const x = tx(p.x), y = ty(p.y); if (x > m.l && x < m.l + iw && y > m.t && y < m.t + ih) o += `<text class="rl" x="${x + 7}" y="${y - 7}">${TK.esc(p.label)}</text>`; } });
    if (cfg.title) o += `<text class="pt-title" x="${m.l}" y="15">${TK.esc(cfg.title)}</text>`;
    if (cfg.xlabel) o += `<text class="al" x="${m.l + iw / 2}" y="${H - 6}" text-anchor="middle">${TK.esc(cfg.xlabel)}</text>`;
    if (cfg.ylabel) o += `<text class="al" transform="translate(12 ${m.t + ih / 2}) rotate(-90)" text-anchor="middle">${TK.esc(cfg.ylabel)}</text>`;
    o += `<line class="cross" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" style="display:none"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = o;
    // a long title shrinks to stay clear of the CSV button
    const ti = svg.querySelector('.pt-title'), room = W - m.l - 48, len = ti && ti.getComputedTextLength ? ti.getComputedTextLength() : 0;
    if (len > room) ti.style.fontSize = Math.max(10, (parseFloat(getComputedStyle(ti).fontSize) * room) / len) + 'px';
  }
  function hover(host, ev) {
    const mp = host._map; if (!mp) return;
    const r = host.getBoundingClientRect(), px = ev.clientX - r.left;
    const tip = host.querySelector('.tip'), cross = host.querySelector('.cross');
    if (px < mp.m.l || px > mp.m.l + mp.iw) { tip.style.display = 'none'; cross.style.display = 'none'; return; }
    const fr = (px - mp.m.l) / mp.iw;
    const xv = mp.cfg.xlog ? Math.pow(10, Math.log10(mp.xr[0]) + fr * (Math.log10(mp.xr[1]) - Math.log10(mp.xr[0]))) : mp.xr[0] + fr * (mp.xr[1] - mp.xr[0]);
    const lines = mp.cfg.series.filter((s) => !s.noTip).map((s, i) => {
      let k = 0, best = Infinity;
      for (let j = 0; j < s.x.length; j++) { const d = Math.abs(s.x[j] - xv); if (d < best) { best = d; k = j; } }
      const fy = mp.cfg.yfmt || ((v) => TK.num(v, 4));
      return `<div><i style="background:${s.color || TK.palette[i % 6]}"></i>${s.name ? TK.esc(s.name) + ': ' : ''}<b>${fy(s.y[k])}</b></div>`;
    });
    const fx = mp.cfg.xfmt || ((v) => TK.num(v, 4));
    tip.innerHTML = `<div class="tx">${TK.esc(mp.cfg.xname || 'x')} = ${fx(xv)}</div>` + lines.join('');
    tip.style.display = 'block';
    const left = px + 14 + tip.offsetWidth > r.width ? px - 14 - tip.offsetWidth : px + 14;
    tip.style.left = left + 'px'; tip.style.top = mp.m.t + 8 + 'px';
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.style.display = '';
  }

  /* Bode helper: host gets two stacked plots */
  TK.bode = (host, cfg) => {
    if (!host.querySelector('.bm')) host.innerHTML = `<div class="bm fig" id="${host.id}-m"></div><div class="bp fig short" id="${host.id}-p"></div>`;
    const fmtF = (v) => TK.si(v, 'Hz', 3);
    const magAbs = cfg.abs;
    TK.plot(host.querySelector('.bm'), {
      title: cfg.title, xlog: true, ylog: magAbs, xr: cfg.xr, yr: cfg.yr,
      ylabel: cfg.ylabel || (magAbs ? 'Magnitude' : 'Magnitude [dB]'), xname: 'f', xfmt: fmtF,
      yfmt: magAbs ? (v) => TK.num(v, 3) : (v) => TK.num(v, 3) + ' dB',
      series: cfg.series.map((s) => ({ ...s, x: s.r.f, y: magAbs ? s.r.mag : s.r.db })),
      vlines: cfg.vlines, hlines: cfg.hlines, points: cfg.points, bands: cfg.bands, legend: cfg.legend,
    });
    TK.plot(host.querySelector('.bp'), {
      xlog: true, xr: cfg.xr, yr: cfg.phr, xlabel: 'Frequency [Hz]', ylabel: 'Phase [°]', xname: 'f', xfmt: fmtF,
      yfmt: (v) => TK.num(v, 3) + '°',
      series: cfg.series.map((s) => ({ ...s, name: s.name, x: s.r.f, y: s.r.ph })), vlines: cfg.vlines, hlines: cfg.phlines, noLegend: true,
    });
  };

  /* ---------- material data for the thermal modules ---------- */
  /* [id, name, α 1/K, λ W/(m·K), ρ kg/m³, c J/(kg·K)]: typical room-temperature values */
  TK.thermalMaterials = [
    ['al', 'Aluminium 6061', 23.6e-6, 167, 2700, 896],
    ['steel', 'Steel (C45)', 11.5e-6, 50, 7850, 460],
    ['ss', 'Stainless steel 304', 16e-6, 16.2, 8000, 500],
    ['invar', 'Invar 36', 1.3e-6, 10.4, 8050, 515],
    ['ti', 'Titanium Ti-6Al-4V', 8.6e-6, 6.7, 4430, 526],
    ['cu', 'Copper', 16.5e-6, 390, 8960, 385],
    ['granite', 'Granite', 7e-6, 2.8, 2650, 790],
    ['alox', 'Alumina Al₂O₃ 99.5 %', 7.5e-6, 30, 3900, 880],
    ['sic', 'SiSiC ceramic', 2.6e-6, 150, 3100, 680],
    ['si', 'Silicon', 2.6e-6, 148, 2330, 705],
    ['fs', 'Fused silica', 0.55e-6, 1.38, 2200, 740],
    ['zerodur', 'Zerodur (class 0)', 0.02e-6, 1.46, 2530, 800],
  ];
  TK.thermalMat = (id) => { const m = TK.thermalMaterials.find((x) => x[0] === id) || TK.thermalMaterials[0]; return { id: m[0], name: m[1], alpha: m[2], lam: m[3], rho: m[4], c: m[5], a: m[3] / (m[4] * m[5]) }; };

  /* ---------- module registration & UI ---------- */
  TK.register = (m) => { TK.modules.push(m); TK.byId[m.id] = m; };
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('mtk:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('mtk:' + k, JSON.stringify(v)); } catch (e) {} },
  };
  TK.store = store;

  /* ---------- whole design as a JSON file ---------- */
  const DESIGN = 'mechatronics-design-toolkit';
  const EXTRA = { 'pid-frf': 'object', 'pid-modes': 'object', 'deb-rows': 'array' }; // non-input state
  TK.designData = () => {
    const data = {};
    for (const m of TK.modules) { const v = store.get(m.id); if (v && typeof v === 'object') data[m.id] = v; }
    for (const k of Object.keys(EXTRA)) { const v = store.get(k); if (v !== null && v !== undefined) data[k] = v; }
    return { format: DESIGN, version: 1, saved: new Date().toISOString(), data };
  };
  /* checks a design file and stores what is valid; returns { applied: [...], skipped: [...] } */
  TK.designApply = (obj) => {
    if (!obj || obj.format !== DESIGN || typeof obj.data !== 'object' || !obj.data) throw new Error(TK.t('This is not a Mechatronics Design Toolkit file.'));
    const applied = [], skipped = [];
    for (const [k, val] of Object.entries(obj.data)) {
      const m = TK.byId[k];
      if (m) {
        const r = TK.cleanInputs(m, val);
        skipped.push(...r.skipped);
        if (!r.clean) continue;
        store.set(k, { ...(store.get(k) || {}), ...r.clean }); applied.push(k);
      } else if (EXTRA[k]) {
        const ok = EXTRA[k] === 'array' ? Array.isArray(val) : val && typeof val === 'object' && !Array.isArray(val);
        if (ok) { store.set(k, val); applied.push(k); } else skipped.push(k);
      } else skipped.push(k);
    }
    return { applied, skipped };
  };
  TK.designSave = () => {
    const blob = new Blob([JSON.stringify(TK.designData(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mechatronics-design-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  /* share link: #<module>?s=<base64url(JSON)> with all inputs of the module and the extra state it needs */
  const SHARE_EXTRA = {
    pid: (v) => (v.plant === 'modes' ? ['pid-modes'] : v.plant === 'measured' ? ['pid-frf'] : []),
    deb: () => { // the rows, and the inputs of the modules that the rows take their spectra or drift from
      const on = (store.get('deb-rows') || []).filter((r) => r && r.on), out = ['deb-rows'];
      if (on.some((r) => String(r.type).startsWith('pid') || (r.type === 'psd' && r.shape && r.shape !== 'none'))) out.push('pid', ...SHARE_EXTRA.pid(TK.moduleValues('pid')));
      if (on.some((r) => r.type === 'qs' && (r.p2 === 'thermal' || r.p2 === 'air'))) out.push('thermal');
      if (on.some((r) => r.type === 'qs' && r.p2 === 'plate')) out.push('plate');
      return out;
    },
  };
  const b64e = (str) => { const b = new TextEncoder().encode(str); let bin = ''; b.forEach((x) => (bin += String.fromCharCode(x))); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const b64d = (str) => { const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); };
  TK.moduleValues = (id) => { const m = TK.byId[id]; return { ...Object.fromEntries(m.inputs.map((d) => [d.id, d.value])), ...(store.get(id) || {}) }; };
  TK.shareHash = (id) => {
    const v = TK.moduleValues(id), data = { [id]: v };
    for (const k of (SHARE_EXTRA[id] || (() => []))(v)) { const x = TK.byId[k] ? TK.moduleValues(k) : store.get(k); if (x !== null && x !== undefined) data[k] = x; }
    return `#${id}?s=${b64e(JSON.stringify(data))}`;
  };
  /* applies the inputs carried by a share link; returns the module id or null */
  TK.shareApply = (hash) => {
    const m = /^#?([a-z0-9]+)\?s=([A-Za-z0-9_-]+)$/.exec(hash || '');
    if (!m || !TK.byId[m[1]]) return null;
    const data = JSON.parse(b64d(m[2]));
    const own = data[m[1]];
    if (own && typeof own === 'object') store.set(m[1], {}); // a share link sets every input, not a mix with yours
    TK.designApply({ format: DESIGN, version: 1, data });
    return m[1];
  };
  /* table of a module's inputs, for the printed report */
  TK.inputsSummary = (id) => {
    const m = TK.byId[id], v = TK.moduleValues(id), t = TK.t;
    return `<table class="t"><tbody>${m.inputs.map((d) => {
      const val = d.type === 'cuts' ? cutsText(v[d.id]) : d.type === 'select' ? t((d.options.find((o) => o[0] === v[d.id]) || [, v[d.id]])[1]) : `${TK.num(+v[d.id], 4)} ${d.unit || ''}`;
      return `<tr><td>${t(d.label)}</td><td class="n">${TK.esc(val)}</td></tr>`;
    }).join('')}</tbody></table>`;
  };
  TK.designOpen = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        if (!confirm(`Replace the inputs of all modules with the design in "${f.name}"?`)) return;
        const r = TK.designApply(obj);
        if (r.skipped.length) alert(`Loaded ${r.applied.length} modules. Skipped values that were not valid: ${r.skipped.join(', ')}.`);
        location.reload();
      } catch (e) { alert(`Could not open "${f.name}": ${e.message}`); }
    });
    inp.click();
  };

  /* list of cut-outs, stored as one string so that presets, share links and design files carry it like any other input:
     "o,x,y,d;r,x,y,w,h" in mm (round or rectangular, centre x, y) */
  TK.CUTMAX = 8;
  TK.parseCuts = (str) => String(str || '').split(';').map((c) => { const [type, ...n] = c.split(','); return { type, n: n.map(Number) }; })
    .filter((c) => (c.type === 'o' ? c.n.length === 3 : c.type === 'r' && c.n.length === 4) && c.n.every((x) => isFinite(x) && x >= 0)).slice(0, TK.CUTMAX);
  TK.cutsStr = (list) => list.map((c) => [c.type, ...c.n].join(',')).join(';');
  const cutsText = (str) => TK.parseCuts(str).map(({ type, n }) => (type === 'o' ? `⌀ ${n[2]}` : `▭ ${n[2]} × ${n[3]}`) + ` @ ${n[0]}, ${n[1]} mm`).join('; ') || '—';

  /* Build input panel. inputs: [{id,label,unit,value,min,max,step,log,type:'select',options,group,help}] */
  TK.inputs = (host, mod, onChange) => {
    const saved = store.get(mod.id) || {};
    const vals = {};
    mod.inputs.forEach((d) => { vals[d.id] = saved[d.id] !== undefined && saved[d.id] !== null ? saved[d.id] : d.value; });
    let html = '';
    const t = TK.t;
    if (mod.presets) html += `<label class="fld preset"><span>${t('Preset')}</span><select data-preset>${[`<option value="">${t('Choose a preset…')}</option>`].concat(mod.presets.map((p, i) => `<option value="${i}">${TK.esc(t(p.name))}</option>`)).join('')}</select></label>`;
    let grp = null;
    mod.inputs.forEach((d) => {
      if (d.group && d.group !== grp) { grp = d.group; html += `<h4>${TK.esc(t(grp))}</h4>`; }
      const id = `in-${mod.id}-${d.id}`;
      if (d.type === 'select') {
        html += `<label class="fld" for="${id}"><span>${t(d.label)}</span><select id="${id}" data-k="${d.id}">${d.options.map((o) => `<option value="${o[0]}">${TK.esc(t(o[1]))}</option>`).join('')}</select></label>`;
      } else if (d.type === 'cuts') {
        html += `<div class="fld cuts" data-cuts="${d.id}"><span>${t(d.label)}${d.help ? ` <small>${t(d.help)}</small>` : ''}</span><div class="cut-rows"></div><div class="cut-add"><button type="button" class="btn" data-cut-add="o">+ ${t('Round')}</button><button type="button" class="btn" data-cut-add="r">+ ${t('Rectangle')}</button></div></div>`;
      } else {
        html += `<div class="fld num"><label for="${id}">${t(d.label)}${d.help ? ` <small>${t(d.help)}</small>` : ''}</label><div class="nr"><input id="${id}" data-k="${d.id}" type="number" inputmode="decimal" step="any"><em>${d.unit || ''}</em></div>${d.min !== undefined ? `<input type="range" data-r="${d.id}" min="0" max="1000" aria-label="${TK.esc(t(d.label).replace(/<[^>]+>/g, ''))}">` : ''}</div>`;
      }
    });
    html += `<button class="btn ghost" data-reset>${t('Reset to defaults')}</button>
      <div class="design-io"><button class="btn ghost" data-design-save title="${t('Download the inputs of every module as one JSON file')}">${t('Save design')}</button><button class="btn ghost" data-design-open title="${t('Load a design file saved earlier')}">${t('Open design')}</button></div>`;
    host.innerHTML = html;
    const def = Object.fromEntries(mod.inputs.map((d) => [d.id, d]));
    const toR = (d, v) => (d.log ? (Math.log(v / d.min) / Math.log(d.max / d.min)) * 1000 : ((v - d.min) / (d.max - d.min)) * 1000);
    const fromR = (d, r) => { let v = d.log ? d.min * Math.pow(d.max / d.min, r / 1000) : d.min + ((d.max - d.min) * r) / 1000; return +v.toPrecision(3); };
    const cutRows = (id) => {
      const list = TK.parseCuts(vals[id]), L = { o: ['x', 'y', '⌀'], r: ['x', 'y', t('width'), t('height')] };
      host.querySelector(`[data-cuts="${id}"] .cut-rows`).innerHTML = list.map(({ type, n }, i) => `<div class="cut" data-i="${i}" data-type="${type}"><b>${t(type === 'o' ? 'Round' : 'Rectangle')}</b><button type="button" class="btn" data-cut-del aria-label="${t('Remove cut-out')}">✕</button>${n.map((x, j) => `<label>${L[type][j]}<input type="number" inputmode="decimal" step="any" min="0" value="${x}"></label>`).join('')}</div>`).join('');
      host.querySelectorAll(`[data-cuts="${id}"] [data-cut-add]`).forEach((b) => (b.disabled = list.length >= TK.CUTMAX));
    };
    const sync = () => {
      mod.inputs.forEach((d) => {
        if (d.type === 'cuts') { cutRows(d.id); return; }
        const el = host.querySelector(`[data-k="${d.id}"]`);
        if (document.activeElement !== el) el.value = vals[d.id];
        const r = host.querySelector(`[data-r="${d.id}"]`);
        if (r) r.value = Math.max(0, Math.min(1000, toR(d, +vals[d.id])));
      });
    };
    let raf = 0;
    const fire = () => { clearTimeout(raf); raf = setTimeout(() => { store.set(mod.id, vals); onChange({ ...vals }); }, 16); };
    host.addEventListener('input', (e) => {
      const cut = e.target.closest('.cut');
      if (cut) { // an empty field waits until it holds a number
        const rows = [...cut.parentElement.children].map((c) => ({ type: c.dataset.type, n: [...c.querySelectorAll('input')].map((x) => parseFloat(x.value)) }));
        if (rows.every((c) => c.n.every((x) => isFinite(x) && x >= 0))) { vals[cut.closest('[data-cuts]').dataset.cuts] = TK.cutsStr(rows); fire(); }
        return;
      }
      const k = e.target.dataset.k, r = e.target.dataset.r;
      if (k) {
        const d = def[k];
        if (d.type === 'select') vals[k] = e.target.value;
        else { const v = parseFloat(e.target.value); if (!isFinite(v)) return; vals[k] = v; const rr = host.querySelector(`[data-r="${k}"]`); if (rr) rr.value = toR(d, v); }
        fire();
      } else if (r) { vals[r] = fromR(def[r], +e.target.value); host.querySelector(`[data-k="${r}"]`).value = vals[r]; fire(); }
    });
    host.addEventListener('change', (e) => {
      if (e.target.dataset.preset !== undefined && e.target.value !== '') {
        Object.assign(vals, mod.presets[+e.target.value].values); sync(); fire(); e.target.value = '';
      }
    });
    host.addEventListener('click', (e) => {
      const add = e.target.closest('[data-cut-add]'), del = e.target.closest('[data-cut-del]');
      if (!add && !del) return;
      const id = e.target.closest('[data-cuts]').dataset.cuts, list = TK.parseCuts(vals[id]);
      if (add) list.push(add.dataset.cutAdd === 'o' ? { type: 'o', n: [60, 60, 40] } : { type: 'r', n: [60, 60, 60, 30] }); else list.splice(+del.closest('.cut').dataset.i, 1);
      vals[id] = TK.cutsStr(list); cutRows(id); fire();
      if (add) { const f = host.querySelectorAll(`[data-cuts="${id}"] .cut:last-child input`)[0]; if (f) f.focus(); }
    });
    host.querySelector('[data-reset]').addEventListener('click', () => { mod.inputs.forEach((d) => (vals[d.id] = d.value)); sync(); fire(); });
    host.querySelector('[data-design-save]').addEventListener('click', TK.designSave);
    host.querySelector('[data-design-open]').addEventListener('click', TK.designOpen);
    sync();
    host._set = (o) => { Object.assign(vals, o); sync(); fire(); }; // set inputs from outside (experiments, worked example)
    return vals;
  };

  /* readouts: [{label, value(string), sub, big, warn}] */
  TK.tRO = (r) => ({ ...r, label: r.noT ? r.label : TK.td(r.label), sub: r.sub && (r.rawSub ? r.sub : TK.td(r.sub)), value: typeof r.value === 'string' && /[A-Za-z]{2}/.test(r.value.replace(/<[^>]*>/g, '')) ? TK.td(r.value) : r.value });
  TK.readouts = (host, list) => {
    if (TK._cap) { list.forEach((r) => (TK._cap.ro[r.label] = TK.tRO(r).value)); return; }
    const R = TK._ref || [];
    host.innerHTML = list.map((r0) => { const r = TK.tRO(r0);
      const refs = R.map((cap, k) => { const rv = cap.ro[r0.label]; return rv != null ? `<small class="refv r${k}">${TK.refName(k, R.length)}: ${rv}</small>` : ''; }).join('');
      return `<div class="ro${r.big ? ' big' : ''}${r.wide ? ' wide' : ''}${r.warn ? ' warn' : ''}${r.ok ? ' ok' : ''}"><span>${r.label}</span><b>${r.value}</b>${r.sub ? `<small>${r.sub}</small>` : ''}${refs}</div>`; }).join('');
  };
  /* reference designs (up to 3): the module runs again on a detached copy for each stored set of inputs;
     plots then show their curves dashed and readouts their values (TK._ref = [capture, …]) */
  TK.REFMAX = 3;
  TK.refGet = (id) => { const r = store.get('ref:' + id); return Array.isArray(r) ? r.filter((x) => x && typeof x === 'object') : r && typeof r === 'object' ? [r] : []; };
  TK.refSet = (id, list) => { try { if (list && list.length) store.set('ref:' + id, list.slice(-TK.REFMAX)); else localStorage.removeItem('mtk:ref:' + id); } catch (e) { /* ignore */ } };
  TK.refAdd = (id, v) => TK.refSet(id, [...TK.refGet(id), v]);
  TK.refRun = (m, ghost) => {
    const refs = TK.refGet(m.id);
    if (!refs.length || !ghost) return null;
    const def = Object.fromEntries(m.inputs.map((d) => [d.id, d.value]));
    return refs.map((ref) => {
      const cap = { plots: {}, ro: {} };
      TK._cap = cap;
      try { m.update({ ...def, ...ref }, ghost); } catch (e) { console.error(e); } finally { TK._cap = null; }
      return cap;
    });
  };
  /* a module's inputs from a design file or share data, checked like designApply */
  TK.cleanInputs = (m, val) => {
    const clean = {}, skipped = [];
    if (!val || typeof val !== 'object' || Array.isArray(val)) return { clean: null, skipped: [m.id] };
    for (const d of m.inputs) {
      const x = val[d.id];
      if (x === undefined) continue;
      if (d.type === 'select') { if (d.options.some((o) => o[0] === x)) clean[d.id] = x; else skipped.push(`${m.id}.${d.id}`); }
      else if (d.type === 'cuts') { if (typeof x === 'string' && TK.cutsStr(TK.parseCuts(x)) === x) clean[d.id] = x; else skipped.push(`${m.id}.${d.id}`); }
      else if (typeof x === 'number' && isFinite(x)) clean[d.id] = x;
      else skipped.push(`${m.id}.${d.id}`);
    }
    return { clean, skipped };
  };
  /* reference from a design file: the module's inputs in that file */
  TK.refFromDesign = (id, obj) => {
    if (!obj || obj.format !== DESIGN || typeof obj.data !== 'object' || !obj.data) throw new Error(TK.t('This is not a Mechatronics Design Toolkit file.'));
    const r = TK.cleanInputs(TK.byId[id], obj.data[id]);
    if (!r.clean) throw new Error(TK.t('This file has no inputs for this module.'));
    TK.refAdd(id, { ...TK.moduleDefaults(id), ...r.clean });
    return r;
  };
  TK.moduleDefaults = (id) => Object.fromEntries(TK.byId[id].inputs.map((d) => [d.id, d.value]));

  /* ---------- animation player ----------
     TK.anim(host, {dur, hold, modes:[[id, label]], setup(stage, mode), draw(t, stage, mode), label(t, mode)}):
     a stage and a bar (play/pause, scrubber, speed, optional mode). t runs 0…dur seconds of animation, holds, then loops.
     It plays only while on screen, never starts by itself under prefers-reduced-motion or in the combined report,
     and keeps its time, mode and play state when the inputs change (the module calls TK.anim again on every update). */
  const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  TK.anim = (host, o) => {
    if (!host || TK._cap) return null;
    let A = host._an;
    if (!A) {
      host.classList.add('anim');
      host.innerHTML = `<div class="an-stage"></div><div class="an-bar"><button type="button" class="an-play"></button>
        <input type="range" class="an-pos" min="0" max="1000" step="1" value="0" aria-label="${TK.esc(TK.t('Animation time'))}">
        <span class="an-t" aria-live="off"></span><select class="an-mode" hidden aria-label="${TK.esc(TK.t('What the animation shows'))}"></select>
        <select class="an-sp" aria-label="${TK.esc(TK.t('Animation speed'))}">${[0.25, 0.5, 1, 2, 4].map((s) => `<option value="${s}"${s === 1 ? ' selected' : ''}>${s}×</option>`).join('')}</select></div>`;
      A = host._an = { t: 0, user: null, vis: false, raf: 0, last: 0, sp: 1, mode: null, stage: host.querySelector('.an-stage'),
        btn: host.querySelector('.an-play'), pos: host.querySelector('.an-pos'), lab: host.querySelector('.an-t'), sel: host.querySelector('.an-mode') };
      A.auto = !reduceMotion() && !host.closest('.rep-mod');
      A.btn.addEventListener('click', () => { const p = !on(); if (p && A.t >= dur()) A.t = 0; A.user = p; A.last = 0; paint(); loop(); });
      A.pos.addEventListener('input', () => { A.user = false; A.t = (A.pos.value / 1000) * dur(); paint(); });
      host.querySelector('.an-sp').addEventListener('change', (e) => { A.sp = +e.target.value; });
      A.sel.addEventListener('change', () => { A.mode = A.sel.value; A.t = 0; if (A.o.setup) A.o.setup(A.stage, A.mode); paint(); });
      if (typeof IntersectionObserver === 'function') new IntersectionObserver((es) => { A.vis = es[es.length - 1].isIntersecting; A.last = 0; loop(); }).observe(host);
    }
    const dur = () => (typeof A.o.dur === 'function' ? A.o.dur(A.mode) : A.o.dur);
    const on = () => (A.user ?? A.auto);
    function paint() {
      const D = dur(), t = Math.min(A.t, D);
      A.o.draw(t, A.stage, A.mode);
      // a text marked data-fit="w" shrinks to w user units when it is wider (long translations, larger type on phones)
      A.stage.querySelectorAll('text[data-fit]').forEach((x) => {
        const w = +x.dataset.fit, l = x.getComputedTextLength ? x.getComputedTextLength() : 0;
        if (l > w) x.style.fontSize = (parseFloat(getComputedStyle(x).fontSize) * w) / l + 'px';
      });
      A.pos.value = Math.round((t / D) * 1000);
      A.lab.textContent = A.o.label ? A.o.label(t, A.mode) : '';
      const p = on();
      A.btn.textContent = p ? '❚❚' : '▶';
      A.btn.setAttribute('aria-label', TK.t(p ? 'Pause' : 'Play'));
      A.btn.title = A.btn.getAttribute('aria-label');
    }
    function tick(now) {
      A.raf = 0;
      if (!host.isConnected || !on() || !A.vis) { A.last = 0; return; }
      if (A.last) A.t += Math.min(0.1, (now - A.last) / 1000) * A.sp;
      A.last = now;
      if (A.t > dur() + (A.o.hold || 0)) A.t = 0;
      paint();
      A.raf = requestAnimationFrame(tick);
    }
    function loop() { if (!A.raf && on() && A.vis) A.raf = requestAnimationFrame(tick); }
    A.o = o;
    const modes = o.modes || [];
    if (!modes.some((m) => m[0] === A.mode)) A.mode = modes.length ? modes[0][0] : null;
    A.sel.hidden = !modes.length;
    A.sel.innerHTML = modes.map((m) => `<option value="${m[0]}"${m[0] === A.mode ? ' selected' : ''}>${TK.esc(TK.t(m[1]))}</option>`).join('');
    if (o.setup) o.setup(A.stage, A.mode);
    A.t = Math.min(A.t, dur());
    paint();
    loop();
    return A;
  };

  TK.tex = (root) => {
    if (!window.katex) return;
    root.querySelectorAll('[data-tex]').forEach((el) => {
      if (el.dataset.done) return;
      try { katex.render(el.dataset.tex, el, { displayMode: el.tagName === 'DIV', throwOnError: false }); el.dataset.done = 1; } catch (e) {}
    });
  };
})();
