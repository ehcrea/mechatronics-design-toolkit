/* Module: local heat source on a plate, 2-D temperature field and drift; transient bending from heating one face */
{
  const MAT = TK.thermalMaterials, mat = TK.thermalMat;
  const NM = 60; // modes in x and in y
  const fmtT = (s) => (s < 120 ? TK.si(s, 's') : s < 7200 ? TK.num(s / 60, 3) + ' min' : s < 172800 ? TK.num(s / 3600, 3) + ' h' : TK.num(s / 86400, 3) + ' d');

  /* Plate 0…a × 0…b, thickness t, edges held at ambient, both faces lose heat to the air (h).
     Heat P on a square patch s × s at (x0, y0). In-plane conduction with face losses:
       λ t ∇²T − 2h T + q″ = 0  →  T = Σ A_mn sin(mπx/a) sin(nπy/b),  A_mn = Q_mn / (λ t (α_m² + β_n²) + 2h)
     Each mode settles with τ_mn = ρ c t / (λ t (α_m² + β_n²) + 2h). */
  const field = (M, g) => {
    const { a, b, t, h } = g;
    // every source is a square patch; the field is the sum of their fields (the equation is linear)
    const src = (g.src || [{ P: g.P, x0: g.x0, y0: g.y0, s: g.s }]).map(({ P, x0, y0, s }) => {
      const x1 = Math.max(0, x0 - s / 2), x2 = Math.min(a, x0 + s / 2), y1 = Math.max(0, y0 - s / 2), y2 = Math.min(b, y0 + s / 2);
      return { x1, x2, y1, y2, qpp: P / Math.max(1e-12, (x2 - x1) * (y2 - y1)) };
    });
    const A = [], tau = [];
    for (let m = 1; m <= NM; m++) {
      const am = (m * Math.PI) / a, Ix = src.map((q) => (Math.cos(am * q.x1) - Math.cos(am * q.x2)) / am);
      const rA = [], rT = [];
      for (let n = 1; n <= NM; n++) {
        const bn = (n * Math.PI) / b, Q = src.reduce((sum, q, i) => sum + q.qpp * Ix[i] * ((Math.cos(bn * q.y1) - Math.cos(bn * q.y2)) / bn), 0);
        const D = M.lam * t * (am * am + bn * bn) + 2 * h;
        rA.push(((4 / (a * b)) * Q) / D);
        rT.push((M.rho * M.c * t) / D);
      }
      A.push(rA); tau.push(rT);
    }
    const T = (x, y) => {
      let sum = 0;
      for (let m = 0; m < NM; m++) { const sx = Math.sin(((m + 1) * Math.PI * x) / a); if (!sx) continue; for (let n = 0; n < NM; n++) sum += A[m][n] * sx * Math.sin(((n + 1) * Math.PI * y) / b); }
      return sum;
    };
    // ∫ T ds along the straight line p → q, per mode (Simpson), for the drift α ∫ T ds
    const lineInt = (p, q, K = 400) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), I = A.map((r) => r.map(() => 0));
      if (L === 0) return { L, I };
      const Sx = [], Sy = [], w = [];
      for (let k = 0; k <= K; k++) w.push(((k === 0 || k === K ? 1 : k % 2 ? 4 : 2) * L) / (3 * K));
      for (let m = 0; m < NM; m++) { Sx.push([]); Sy.push([]); for (let k = 0; k <= K; k++) { const u = k / K; Sx[m].push(Math.sin(((m + 1) * Math.PI * (p[0] + u * (q[0] - p[0]))) / a)); Sy[m].push(Math.sin(((m + 1) * Math.PI * (p[1] + u * (q[1] - p[1]))) / b)); } }
      for (let m = 0; m < NM; m++) for (let n = 0; n < NM; n++) { let sum = 0; for (let k = 0; k <= K; k++) sum += w[k] * Sx[m][k] * Sy[n][k]; I[m][n] = sum; }
      return { L, I };
    };
    // ∫∫ T dA: only odd m and n contribute
    let mean = 0;
    for (let m = 0; m < NM; m += 2) for (let n = 0; n < NM; n += 2) mean += A[m][n] * ((2 * a) / ((m + 1) * Math.PI)) * ((2 * b) / ((n + 1) * Math.PI));
    return { A, tau, T, lineInt, intT: mean, tau1: tau[0][0] };
  };
  TK.plateField = field;

  /* Finite-volume model for what the series cannot do: a heat spreader bonded under the source (extra λt and ρct
     on a square patch), mounting points that sink heat to ambient through a conductance G each, and free edges.
     Cell-centred grid, harmonic-mean face conductances, solved with Jacobi-preconditioned conjugate gradients. */
  const fdModel = (M, g, o) => {
    const { a, b, t, h, x0, y0 } = g;
    const nx = o.nx || 72, ny = Math.max(8, Math.min(96, Math.round((nx * b) / a))), dx = a / nx, dy = b / ny, N = nx * ny, dA = dx * dy;
    const ov = (u0, u1, v0, v1) => Math.max(0, Math.min(u1, v1) - Math.max(u0, v0));
    const cover = (cx, cy, half) => Array.from({ length: N }, (_, k) => { const i = k % nx, j = (k / nx) | 0; return (ov(i * dx, (i + 1) * dx, cx - half, cx + half) * ov(j * dy, (j + 1) * dy, cy - half, cy + half)) / dA; });
    const S = o.spreader, fs = S ? cover(x0, y0, S.size / 2) : null;
    const kc = new Float64Array(N), cap = new Float64Array(N), q = new Float64Array(N), diag = new Float64Array(N), gx = new Float64Array(N), gy = new Float64Array(N), gm = new Float64Array(N);
    /* a round hole: cells whose centre lies inside carry no material, so its rim is an insulated edge */
    const Hl = o.hole, hole = new Uint8Array(N);
    if (Hl && Hl.r > 0) for (let k = 0; k < N; k++) { const i = k % nx, j = (k / nx) | 0; if (Math.hypot((i + 0.5) * dx - Hl.x, (j + 0.5) * dy - Hl.y) < Hl.r) hole[k] = 1; }
    for (let k = 0; k < N; k++) { kc[k] = hole[k] ? 0 : M.lam * t + (S ? fs[k] * S.M.lam * S.t : 0); cap[k] = hole[k] ? 0 : (M.rho * M.c * t + (S ? fs[k] * S.M.rho * S.M.c * S.t : 0)) * dA; }
    let lost = 0; // heat of a source patch that falls in the hole is spread over the rest of that patch
    for (const sr of g.src || [{ P: g.P, x0, y0, s: g.s }]) {
      const fsrc = cover(sr.x0, sr.y0, sr.s / 2).map((x, k) => (hole[k] ? 0 : x)), tot = fsrc.reduce((x, y) => x + y, 0);
      if (!tot) { lost += sr.P; continue; }
      for (let k = 0; k < N; k++) q[k] += (sr.P * fsrc[k]) / tot;
    }
    const hm = (u, v) => (u + v > 0 ? (2 * u * v) / (u + v) : 0), held = o.edges !== 'free';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      if (hole[k]) continue;
      diag[k] += 2 * h * dA;
      if (i < nx - 1) { const G = (hm(kc[k], kc[k + 1]) * dy) / dx; gx[k] = G; diag[k] += G; diag[k + 1] += G; }
      if (j < ny - 1) { const G = (hm(kc[k], kc[k + nx]) * dx) / dy; gy[k] = G; diag[k] += G; diag[k + nx] += G; }
      if (held) { if (i === 0 || i === nx - 1) diag[k] += (2 * kc[k] * dy) / dx; if (j === 0 || j === ny - 1) diag[k] += (2 * kc[k] * dx) / dy; }
    }
    const mounts = (o.mounts || []).map(([mx, my]) => { const i = Math.min(nx - 1, Math.max(0, Math.floor(mx / dx))), j = Math.min(ny - 1, Math.max(0, Math.floor(my / dy))); return j * nx + i; });
    mounts.forEach((k) => { gm[k] += o.G; diag[k] += o.G; });
    for (let k = 0; k < N; k++) if (diag[k] <= 0) diag[k] = 1e-12;
    const Kfix = (x, y, shift) => { // y = (K + shift·C) x; diag already holds every conductance
      for (let k = 0; k < N; k++) y[k] = (diag[k] + (shift ? shift * cap[k] : 0)) * x[k];
      for (let k = 0; k < N; k++) { if (gx[k]) { y[k] -= gx[k] * x[k + 1]; y[k + 1] -= gx[k] * x[k]; } if (gy[k]) { y[k] -= gy[k] * x[k + nx]; y[k + nx] -= gy[k] * x[k]; } }
      return y;
    };
    const cg = (rhs, x, shift, tol = 1e-10) => {
      const r = new Float64Array(N), z = new Float64Array(N), p = new Float64Array(N), Ap = new Float64Array(N);
      Kfix(x, Ap, shift); let bn = 0;
      for (let k = 0; k < N; k++) { r[k] = rhs[k] - Ap[k]; bn += rhs[k] * rhs[k]; }
      bn = Math.sqrt(bn) || 1;
      const pre = (k) => diag[k] + (shift ? shift * cap[k] : 0);
      let rz = 0; for (let k = 0; k < N; k++) { z[k] = r[k] / pre(k); p[k] = z[k]; rz += r[k] * z[k]; }
      for (let it = 0; it < 4 * N && rz > 0; it++) { // rz = 0: nothing to solve (no heat at all)
        Kfix(p, Ap, shift); let pAp = 0; for (let k = 0; k < N; k++) pAp += p[k] * Ap[k];
        const al = rz / pAp; let rn = 0;
        for (let k = 0; k < N; k++) { x[k] += al * p[k]; r[k] -= al * Ap[k]; rn += r[k] * r[k]; }
        if (Math.sqrt(rn) < tol * bn) break;
        let rz2 = 0; for (let k = 0; k < N; k++) { z[k] = r[k] / pre(k); rz2 += r[k] * z[k]; }
        const be = rz2 / rz; rz = rz2; for (let k = 0; k < N; k++) p[k] = z[k] + be * p[k];
      }
      return x;
    };
    const Tss = cg(q, new Float64Array(N), 0);
    // slowest mode: inverse iteration on K φ = λ C φ
    let v = new Float64Array(N).fill(1), lam = 0;
    for (let it = 0; it < 30; it++) {
      const rhs = v.map((x, k) => x * cap[k]), w = cg(rhs, Float64Array.from(v), 0, 1e-8);
      let num = 0, den = 0; const Kw = Kfix(w, new Float64Array(N), 0);
      for (let k = 0; k < N; k++) { num += w[k] * Kw[k]; den += w[k] * cap[k] * w[k]; }
      const l2 = num / den, nn = Math.sqrt(den); v = w.map((x) => x / nn);
      if (lam && Math.abs(l2 - lam) < 1e-6 * l2) { lam = l2; break; }
      lam = l2;
    }
    const rim = []; // cells next to the hole
    for (let k = 0; k < N; k++) if (!hole[k]) { const i = k % nx, j = (k / nx) | 0; if ((i > 0 && hole[k - 1]) || (i < nx - 1 && hole[k + 1]) || (j > 0 && hole[k - nx]) || (j < ny - 1 && hole[k + nx])) rim.push(k); }
    const fill = (T) => { if (!rim.length) return T; let m = 0; for (const k of rim) m += T[k]; m /= rim.length; const U = Float64Array.from(T); for (let k = 0; k < N; k++) if (hole[k]) U[k] = m; return U; };
    const at = (T, x, y) => { // bilinear on cell centres; ghost cells mirror the edge cell (free edge) or its negative (edge at 0)
      const fx = Math.max(-0.5, Math.min(nx - 0.5, x / dx - 0.5)), fy = Math.max(-0.5, Math.min(ny - 0.5, y / dy - 0.5));
      const i0 = Math.min(nx - 1, Math.floor(fx)), j0 = Math.min(ny - 1, Math.floor(fy)), u = fx - i0, w = fy - j0;
      const c = (i, j) => { const ii = Math.max(0, Math.min(nx - 1, i)), jj = Math.max(0, Math.min(ny - 1, j)), v = T[jj * nx + ii]; return held && (ii !== i || jj !== j) ? -v : v; };
      return (1 - u) * (1 - w) * c(i0, j0) + u * (1 - w) * c(i0 + 1, j0) + (1 - u) * w * c(i0, j0 + 1) + u * w * c(i0 + 1, j0 + 1);
    };
    const lineInt = (T, p, r, K = 400) => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]); if (!L) return 0; let sum = 0; for (let k = 0; k <= K; k++) { const u = k / K; sum += (k === 0 || k === K ? 1 : k % 2 ? 4 : 2) * at(T, p[0] + u * (r[0] - p[0]), p[1] + u * (r[1] - p[1])); } return (sum * L) / (3 * K); };
    // transient after switching on: BDF2 (first step implicit Euler), returns T at the given times
    const transient = (times, f) => {
      const out = [0]; let Tm1 = new Float64Array(N), T0 = new Float64Array(N);
      for (let n = 1; n < times.length; n++) {
        const dt = times[n] - times[n - 1], rhs = new Float64Array(N); let Tn;
        if (n === 1) { for (let k = 0; k < N; k++) rhs[k] = q[k] + (cap[k] / dt) * T0[k]; Tn = cg(rhs, Float64Array.from(T0), 1 / dt, 1e-8); }
        else { for (let k = 0; k < N; k++) rhs[k] = q[k] + (cap[k] / dt) * (2 * T0[k] - 0.5 * Tm1[k]); Tn = cg(rhs, Float64Array.from(T0), 1.5 / dt, 1e-8); }
        Tm1 = T0; T0 = Tn; out.push(f(Tn));
      }
      return out;
    };
    let air = 0, mnt = 0, Tmax = 0;
    for (let k = 0; k < N; k++) { if (hole[k]) continue; air += 2 * h * dA * Tss[k]; mnt += gm[k] * Tss[k]; if (Tss[k] > Tmax) Tmax = Tss[k]; }
    const Tf = fill(Tss);
    return { nx, ny, dx, dy, T: Tss, Tmax, tau1: 1 / lam, at: (x, y) => at(Tf, x, y), lineInt: (p, r) => lineInt(Tf, p, r), lineIntOf: (T, p, r) => lineInt(fill(T), p, r), transient, air, mounts: mnt, cap, kc, hole, lost };
  };
  TK.plateFD = fdModel;

  /* Plate heated with flux q on one face (z = t); the other face (z = 0) insulated ('ins') or held at ambient ('sink').
     Curvature κ = 12/t³ ∫ α T (z − t/2) dz, from the series solution of the 1-D heat equation through the thickness. */
  const bend = (M, q, t, back, time) => {
    let k = 0;
    if (back === 'sink') {
      k = (M.alpha * q) / M.lam;
      for (let n = 1; n <= 200; n++) {
        const be = ((2 * n - 1) * Math.PI) / (2 * t), sg = n % 2 ? 1 : -1, c = (2 * q * sg) / (M.lam * t * be * be);
        k -= ((12 * M.alpha) / t ** 3) * c * (sg / (be * be) - t / (2 * be)) * Math.exp(-M.a * be * be * time);
      }
    } else {
      k = (M.alpha * q) / (2 * M.lam);
      for (let n = 1; n <= 399; n += 2) {
        const kk = (n * Math.PI) / t, d = (2 * q) / (M.lam * t * kk * kk);
        k += ((12 * M.alpha) / t ** 3) * d * (-2 / (kk * kk)) * Math.exp(-M.a * kk * kk * time);
      }
    }
    return k;
  };
  TK.plateBend = bend;

  const VIR = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
  const rgb = (u) => { u = Math.max(0, Math.min(1, u)) * 4; const i = Math.min(3, Math.floor(u)), f = u - i, A = VIR[i], B = VIR[i + 1]; return A.map((c, j) => Math.round(c + f * (B[j] - c))); };
  const col = (u) => `rgb(${rgb(u).join(',')})`;

  /* warming up: the field at 161 times over 5 τ₁ (series: computed per frame when first shown; grid: the BDF2 snapshots),
     drawn on a canvas on the steady-state colour scale, with the drift A–B as a share of its final value */
  const warm = (host, p) => {
    const { W, H, overlay, tt, dv, dSS, tau1, Tmax, fieldAt } = p, K = tt.length - 1, DUR = 12, cache = [];
    const frame = (k) => cache[k] || (cache[k] = fieldAt(tt[k], k));
    let img = null;
    TK.anim(host, {
      id: 'plate',
      dur: DUR, hold: 2,
      label: (t) => { const s = (t / DUR) * K, k = Math.min(K - 1, Math.floor(s)), w = s - k, time = tt[k] + w * (tt[k + 1] - tt[k]), d = dv[k] + w * (dv[k + 1] - dv[k]);
        return `t = ${TK.td(fmtT(time))} · ${TK.td(`${TK.num(time / tau1, 2)} τ · drift A–B ${TK.si(d, 'm')}`)}`; },
      setup(stage) {
        stage.innerHTML = `<div class="an-map" style="aspect-ratio:${W}/${H}"><canvas></canvas><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${overlay}<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="var(--line2)"/></svg></div>
          <svg viewBox="0 0 600 34" style="max-width:600px" role="img" aria-label="${TK.esc(TK.t('Drift between A and B as a share of its final value'))}"><rect x="0" y="8" width="600" height="12" rx="3" fill="var(--panel2)" stroke="var(--line)"/><rect class="pl-bar" x="0" y="8" width="0" height="12" rx="3" fill="var(--acc)"/>
          <line x1="${600 * (1 - Math.exp(-1))}" x2="${600 * (1 - Math.exp(-1))}" y1="4" y2="24" stroke="var(--line2)" stroke-dasharray="3 3"/><text x="${600 * (1 - Math.exp(-1)) + 4}" y="32" class="mt" style="font-size:12px">63 % (τ)</text></svg>`;
        img = null;
      },
      draw(t, stage) {
        const s = (t / DUR) * K, k = Math.min(K - 1, Math.floor(s)), w = s - k;
        const A = frame(k), B = frame(k + 1);
        if (!A || !A.T || !B || !B.T) return;
        const cv = stage.querySelector('canvas'), cx = cv && cv.getContext && cv.getContext('2d');
        const bar = stage.querySelector('.pl-bar'), d = dv[k] + w * (dv[k + 1] - dv[k]);
        if (bar && bar.setAttribute) bar.setAttribute('width', (600 * Math.max(0, Math.min(1, dSS ? d / dSS : 0))).toFixed(1));
        if (!cx) return;
        const { nx, ny } = A;
        if (cv.width !== nx || cv.height !== ny) { cv.width = nx; cv.height = ny; img = null; }
        img = img || cx.createImageData(nx, ny);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const q = j * nx + i, c = rgb(((1 - w) * A.T[q] + w * B.T[q]) / Tmax), r = ((ny - 1 - j) * nx + i) * 4;
          img.data[r] = c[0]; img.data[r + 1] = c[1]; img.data[r + 2] = c[2]; img.data[r + 3] = 255;
        }
        cx.putImageData(img, 0, 0);
      },
    });
  };

  /* the plate model for a set of inputs: temperature field, drift between A and B (steady and transient); also used by the
     error budget, which reads the plate's stored inputs */
  const model = (v) => {
    const M = mat(v.mat), mm = 1e-3;
    const a = v.a * mm, b = v.b * mm, t = v.t * mm;
    const cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const g = { a, b, t, h: v.h, P: v.P, x0: cl(v.x0 * mm, 0, a), y0: cl(v.y0 * mm, 0, b), s: v.s * mm };
    g.src = [{ P: v.P, x0: g.x0, y0: g.y0, s: g.s }];
    if (v.P2 > 0) g.src.push({ P: v.P2, x0: cl(v.x2 * mm, 0, a), y0: cl(v.y2 * mm, 0, b), s: (v.s2 || v.s) * mm });
    const Ptot = g.src.reduce((x, q) => x + q.P, 0);
    const hole = v.hd > 0 ? { x: cl(v.hx * mm, 0, a), y: cl(v.hy * mm, 0, b), r: (v.hd * mm) / 2 } : null;
    const pA = [cl(v.xa * mm, 0, a), cl(v.ya * mm, 0, b)], pB = [cl(v.xb * mm, 0, a), cl(v.yb * mm, 0, b)];
    const mi = Math.min(v.mi * mm, a / 2, b / 2);
    const mounts = v.mnt === '4' ? [[mi, mi], [a - mi, mi], [mi, b - mi], [a - mi, b - mi]] : v.mnt === '3' ? [[mi, mi], [mi, b - mi], [a - mi, b / 2]] : [];
    if (v.edge === 'free' && !mounts.length) g.h = Math.max(g.h, 1e-3); // a free plate needs some way out for the heat
    const useFD = v.spm !== 'none' || mounts.length > 0 || v.edge === 'free' || !!hole;
    let holeMask = null, lost = 0, fieldAt, snaps, Tat, Tpk, tau1, dSS, toAir, toMounts = 0, driftCurve, mapGrid, LL = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
    if (!useFD) {
      const F = field(M, g), LI = F.lineInt(pA, pB);
      const driftAt = (time) => { let d = 0; for (let m = 0; m < NM; m++) for (let n = 0; n < NM; n++) d += F.A[m][n] * LI.I[m][n] * (time === Infinity ? 1 : 1 - Math.exp(-time / F.tau[m][n])); return M.alpha * d; };
      Tat = F.T; Tpk = Math.max(...g.src.map((q) => F.T(q.x0, q.y0))); tau1 = F.tau1; dSS = driftAt(Infinity); toAir = Ptot > 0 ? (2 * v.h * F.intT) / Ptot : 0;
      driftCurve = (tt) => tt.map(driftAt);
      let basis = null; // sin(mπx/a), sin(nπy/b) at 64 × ny cell centres, made on first use
      fieldAt = (time) => {
        if (!basis) { const nx = 64, ny = Math.max(8, Math.min(64, Math.round((64 * b) / a))); basis = { nx, ny, Sx: [], Sy: [] }; for (let m = 0; m < NM; m++) { basis.Sx.push(Float64Array.from({ length: nx }, (_, i) => Math.sin(((m + 1) * Math.PI * (i + 0.5)) / nx))); basis.Sy.push(Float64Array.from({ length: ny }, (_, j) => Math.sin(((m + 1) * Math.PI * (j + 0.5)) / ny))); } }
        const { nx, ny, Sx, Sy } = basis, out = new Float32Array(nx * ny);
        for (let m = 0; m < NM; m++) {
          const Bm = new Float64Array(ny);
          for (let n = 0; n < NM; n++) { const c = F.A[m][n] * (1 - Math.exp(-time / F.tau[m][n])); if (c) for (let j = 0; j < ny; j++) Bm[j] += c * Sy[n][j]; }
          for (let j = 0; j < ny; j++) { const bj = Bm[j], row = j * nx; for (let i = 0; i < nx; i++) out[row + i] += Sx[m][i] * bj; }
        }
        return { nx, ny, T: out };
      };
      mapGrid = () => { // series evaluated at 64 × ny cell centres
        const nx = 64, ny = Math.max(8, Math.min(64, Math.round((64 * b) / a))), Sx = [], Sy = [];
        for (let m = 0; m < NM; m++) { Sx.push(Array.from({ length: nx }, (_, i) => Math.sin(((m + 1) * Math.PI * (i + 0.5)) / nx))); Sy.push(Array.from({ length: ny }, (_, j) => Math.sin(((m + 1) * Math.PI * (j + 0.5)) / ny))); }
        const Bm = F.A.map((row) => Array.from({ length: ny }, (_, j) => row.reduce((s, A, n) => s + A * Sy[n][j], 0)));
        return { nx, ny, grid: Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => { let s = 0; for (let m = 0; m < NM; m++) s += Sx[m][i] * Bm[m][j]; return s; })) };
      };
    } else {
      const sp = v.spm !== 'none' ? { M: mat(v.spm), size: v.sps * mm, t: v.spt * mm } : null;
      const D = fdModel(M, g, { nx: 64, edges: v.edge, spreader: sp, mounts, G: v.mg, hole });
      holeMask = D.hole; lost = D.lost;
      Tat = D.at; Tpk = D.Tmax; tau1 = D.tau1; dSS = M.alpha * D.lineInt(pA, pB);
      toAir = Ptot > 0 ? D.air / Ptot : 0; toMounts = Ptot > 0 ? D.mounts / Ptot : 0;
      driftCurve = (tt) => { const fr = TK._cap ? null : [new Float32Array(D.nx * D.ny)]; snaps = fr; return D.transient(tt, (T) => { if (fr) fr.push(Float32Array.from(T)); return M.alpha * D.lineIntOf(T, pA, pB); }); };
      fieldAt = (time, k) => ({ nx: D.nx, ny: D.ny, T: snaps[k] });
      mapGrid = () => ({ nx: D.nx, ny: D.ny, grid: Array.from({ length: D.ny }, (_, j) => Array.from(D.T.slice(j * D.nx, (j + 1) * D.nx))) });
    }
    return { M, mm, a, b, t, g, pA, pB, mi, mounts, useFD, fieldAt, Tat, Tpk, tau1, dSS, toAir, toMounts, driftCurve, mapGrid, LL, cl, Ptot, hole, holeMask, lost };
  };
  TK.plateModel = model;

  TK.register({
    id: 'plate', short: 'Heat on a plate', title: 'Local heat source on a plate', area: 'Measurement', chapter: '8.1.7, 9.5.1.1',
    blurb: '2-D temperature field around a local heat source, drift between two points, heat lost to the air, and transient bending when one face is heated.',
    lede: 'A motor, a sensor head or an amplifier on a base plate makes a warm spot. The plate grows most around it, so the distance between two points on the plate drifts by an amount that depends on where they are. Heating one face also bends the plate, first strongly and then less as the heat soaks through. Place the source and the measurement points and see what moves and how fast.',
    inputs: [
      { id: 'mat', label: 'Material', type: 'select', value: 'al', group: 'Plate', options: MAT.map((m) => [m[0], `${m[1]} · α ${TK.num(m[2] * 1e6, 3)} ppm/K`]) },
      { id: 'a', label: 'Length x', unit: 'mm', value: 400, min: 10, max: 5000, log: true },
      { id: 'b', label: 'Width y', unit: 'mm', value: 300, min: 10, max: 5000, log: true },
      { id: 't', label: 'Thickness', unit: 'mm', value: 20, min: 0.5, max: 500, log: true },
      { id: 'h', label: 'Heat transfer to air h (each face)', unit: 'W/(m²·K)', value: 5, min: 0, max: 200 },
      { id: 'edge', label: 'Edges', type: 'select', value: 'amb', options: [['amb', 'Held at ambient by the frame'], ['free', 'Free (heat leaves through the air and the mounts)']] },
      { id: 'P', label: 'Heat of the source', unit: 'W', value: 5, min: 0, max: 500, group: 'Local heat source' },
      { id: 'x0', label: 'Source position x', unit: 'mm', value: 100, min: 0, max: 5000 },
      { id: 'y0', label: 'Source position y', unit: 'mm', value: 100, min: 0, max: 5000 },
      { id: 's', label: 'Source size (square)', unit: 'mm', value: 40, min: 1, max: 1000, log: true },
      { id: 'P2', label: 'Heat of a second source', unit: 'W', value: 0, min: 0, max: 500, group: 'Second source and a hole', help: '0 = no second source' },
      { id: 'x2', label: 'Second source x', unit: 'mm', value: 300, min: 0, max: 5000 },
      { id: 'y2', label: 'Second source y', unit: 'mm', value: 220, min: 0, max: 5000 },
      { id: 's2', label: 'Second source size (square)', unit: 'mm', value: 40, min: 1, max: 1000, log: true },
      { id: 'hd', label: 'Hole diameter', unit: 'mm', value: 0, min: 0, max: 2000, help: '0 = no hole; a hole is an insulated cut-out, for example for cables or a lens' },
      { id: 'hx', label: 'Hole centre x', unit: 'mm', value: 260, min: 0, max: 5000 },
      { id: 'hy', label: 'Hole centre y', unit: 'mm', value: 80, min: 0, max: 5000 },
      { id: 'spm', label: 'Heat spreader under the source', type: 'select', value: 'none', group: 'Heat spreader and mounts', options: [['none', 'None'], ['cu', 'Copper'], ['al', 'Aluminium']] },
      { id: 'sps', label: 'Spreader size (square)', unit: 'mm', value: 120, min: 5, max: 2000, log: true },
      { id: 'spt', label: 'Spreader thickness', unit: 'mm', value: 3, min: 0.1, max: 50, log: true },
      { id: 'mnt', label: 'Mounting points', type: 'select', value: 'none', options: [['none', 'None'], ['4', '4, near the corners'], ['3', '3, kinematic (two corners and the middle of the far side)']] },
      { id: 'mi', label: 'Mount inset from the edges', unit: 'mm', value: 30, min: 0, max: 1000 },
      { id: 'mg', label: 'Conductance of each mount', unit: 'W/K', value: 0.2, min: 0, max: 100, log: false, help: 'bolt and contact to a frame at ambient' },
      { id: 'xa', label: 'Reference point A, x', unit: 'mm', value: 200, min: 0, max: 5000, group: 'Measurement points' },
      { id: 'ya', label: 'Reference point A, y', unit: 'mm', value: 150, min: 0, max: 5000 },
      { id: 'xb', label: 'Sensor point B, x', unit: 'mm', value: 350, min: 0, max: 5000 },
      { id: 'yb', label: 'Sensor point B, y', unit: 'mm', value: 150, min: 0, max: 5000 },
      { id: 'q', label: 'Heat flux into one face', unit: 'W/m²', value: 20, min: 0, max: 1e4, log: false, group: 'Heating one face (bending)', help: 'radiation, a lamp or a heater mat' },
      { id: 'back', label: 'Other face', type: 'select', value: 'ins', options: [['ins', 'Insulated (the plate warms up)'], ['sink', 'Held at ambient (cooled plate)']] },
      { id: 'sup', label: 'Support along x', type: 'select', value: 'ss', options: [['ss', 'Supported at both ends (bow at mid-span)'], ['cant', 'Clamped at one end (cantilever)']] },
    ],
    presets: [
      { name: 'Aluminium base plate, 5 W motor near a corner', values: { edge: 'amb', spm: 'none', mnt: 'none', mat: 'al', a: 400, b: 300, t: 20, h: 5, P: 5, x0: 100, y0: 100, s: 40, xa: 200, ya: 150, xb: 350, yb: 150, P2: 0, hd: 0 } },
      { name: 'Same plate in stainless steel', values: { edge: 'amb', spm: 'none', mnt: 'none', mat: 'ss', a: 400, b: 300, t: 20, h: 5, P: 5, x0: 100, y0: 100, s: 40, xa: 200, ya: 150, xb: 350, yb: 150, P2: 0, hd: 0 } },
      { name: 'Granite table, 2 W sensor head in the middle', values: { edge: 'amb', spm: 'none', mnt: 'none', mat: 'granite', a: 1000, b: 800, t: 150, h: 5, P: 2, x0: 500, y0: 400, s: 60, xa: 100, ya: 400, xb: 500, yb: 400, q: 5, P2: 0, hd: 0 } },
      { name: 'SiSiC chuck, 0.5 W hot spot, 20 W/m² on top', values: { edge: 'amb', spm: 'none', mnt: 'none', mat: 'sic', a: 320, b: 320, t: 15, h: 10, P: 0.5, x0: 160, y0: 160, s: 20, xa: 40, ya: 160, xb: 280, yb: 160, q: 20, back: 'sink', P2: 0, hd: 0 } },
      { name: 'Stainless plate, 5 W motor on a copper spreader', values: { mat: 'ss', a: 400, b: 300, t: 20, h: 5, edge: 'amb', P: 5, x0: 100, y0: 100, s: 40, spm: 'cu', sps: 120, spt: 3, mnt: 'none', xa: 200, ya: 150, xb: 350, yb: 150, P2: 0, hd: 0 } },
      { name: 'Aluminium plate on 3 kinematic mounts, free edges', values: { mat: 'al', a: 400, b: 300, t: 20, h: 5, edge: 'free', P: 5, x0: 100, y0: 100, s: 40, spm: 'none', mnt: '3', mi: 30, mg: 0.2, xa: 200, ya: 150, xb: 350, yb: 150, P2: 0, hd: 0 } },
      { name: 'Two sources and a cable hole between them', values: { mat: 'al', a: 400, b: 300, t: 20, h: 5, edge: 'amb', P: 5, x0: 100, y0: 100, s: 40, P2: 3, x2: 320, y2: 230, s2: 30, hd: 70, hx: 190, hy: 225, spm: 'none', mnt: 'none', xa: 200, ya: 150, xb: 350, yb: 150 } },
    ],
    layout: `<div class="card"><h3>Temperature rise in the plate (steady state)</h3><div id="pl-map" class="plate-map"></div></div>
      <div class="card"><h3>Warming up after the source is switched on</h3><div id="pl-anim"></div>
        <p class="an-cap">The colours use the scale of the steady-state map above. The bar shows the drift between A and B as a share of its final value: after one time constant τ it has reached about two thirds.</p></div>
      <div class="grid2"><div class="card"><div class="fig" id="pl-drift"></div></div><div class="card"><div class="fig" id="pl-bend"></div></div></div>`,
    explain: `<div><h2>Where the heat goes</h2>
      <p>The heat of a local source spreads through the plate to the edges, which the frame keeps at ambient temperature, and leaves through both faces to the air. The temperature peaks at the source and falls off over a distance set by the ratio of conduction in the plate to the loss to the air. A thick plate of a good conductor spreads the heat widely and keeps the peak low. A thin plate of a poor conductor gets a hot, local spot.</p>
      <div class="eq"><div data-tex="\\lambda t\\,\\nabla^2 T-2h\\,T+q''=0,\\qquad T=\\sum_{m,n}A_{mn}\\sin\\frac{m\\pi x}{a}\\sin\\frac{n\\pi y}{b}"></div>
      <div data-tex="A_{mn}=\\frac{Q_{mn}}{\\lambda t\\,(\\alpha_m^2+\\beta_n^2)+2h},\\qquad \\tau_{mn}=\\frac{\\rho c\\,t}{\\lambda t\\,(\\alpha_m^2+\\beta_n^2)+2h}"></div>
      <div data-tex="\\delta_{AB}\\approx\\alpha\\int_A^B T\\,ds"></div></div>
      <h3>Drift between two points</h3>
      <p>A part that is free to expand grows by α times the temperature integrated along the line between two points. Two points close to the source drift apart much more than two points at the same distance on the cold side. Put the reference and the sensor so that the line between them stays away from the heat, or put them on either side of it symmetrically when only their sum matters.</p>
      <h3>Spreaders, mounts and free edges</h3>
      <p>A heat spreader is a thin plate of copper or aluminium bonded under the source. It adds conductance where the heat flux is highest, so the hot spot gets wider and lower. A plate on a few mounting points with free edges loses its heat only through the mounts and the air. Its temperature rises much more, and the heat flows towards the mounts, so the drift depends on where they are. These cases are solved numerically on a grid; without them the tool uses the exact series.</p>
      <h3>Bending when one face is heated</h3>
      <p>Heat entering one face makes that face warmer than the other, so it expands more and the plate bends. If the other face is cooled, a steady temperature difference remains and the plate stays bent. If the other face is insulated, the plate keeps warming up as a whole, but the curvature settles at half of the cooled value. In both cases the curvature does not depend on the thickness, only on the heat flux and on α/λ.</p>
      <div class="eq"><div data-tex="\\kappa=\\frac{12}{t^3}\\int_0^t \\alpha\\,T(z)\\Big(z-\\frac{t}{2}\\Big)dz,\\qquad \\kappa_{cooled}=\\frac{\\alpha q}{\\lambda},\\qquad \\kappa_{insulated}=\\frac{\\alpha q}{2\\lambda}"></div></div></div>
      <div><h3>Design hints</h3><ul>
        <li>Spread the heat before it reaches the metrology frame: a copper or aluminium heat spreader under a motor lowers the peak temperature and the local drift.</li>
        <li>Thermal drift in a plate is a local effect. Keep heat sources away from the line between the reference and the sensor.</li>
        <li>Bending from heating one face scales with α/λ, as the drift from a heat load does. SiSiC and aluminium bend less than stainless steel or granite for the same heat flux.</li>
        <li>The time constant grows with the square of the plate size: large granite tables take hours to settle after a change in heat load.</li>
        <li>Several sources simply add up: the temperature equation is linear. A second source on the far side of A–B can even partly cancel the drift of the first, but only in the steady state, since the two warm up at different rates.</li>
        <li>A hole is an insulated cut-out. Placed between a source and the frame it blocks the heat path, so the source runs hotter; placed between the source and the measurement line it shields the line. Across the hole, the drift uses the temperature of the rim.</li></ul>
        <p class="note">Model: a uniform plate, edges at ambient temperature or free, the same heat transfer coefficient on both faces, a spreader in perfect contact, mounts as point sinks to ambient, temperature uniform through the thickness for the in-plane field. The drift between two points assumes free expansion along the line (no constraint stresses). Bending uses a 1-D model through the thickness with a uniform heat flux and treats the plate as a beam along x. Use a finite-element model for complex shapes and mounts.</p>
        <p class="ref-tag">Book: 8.1.7 (thermal disturbances), 9.5.1.1 (thermal effects in wafer scanners). Solutions: standard conduction theory (double Fourier series; 1-D transient conduction).</p></div>`,
    update(v, el) {
      const { M, mm, a, b, t, g, pA, pB, mi, mounts, useFD, fieldAt, Tat, Tpk, tau1, dSS, toAir, toMounts, driftCurve, mapGrid, LL, cl, Ptot, hole, holeMask, lost } = model(v);
      const F = { tau1 };
      const kapSS = bend(M, v.q, t, v.back, Infinity), span = v.sup === 'cant' ? 0.5 : 0.125;
      const tauB = v.back === 'sink' ? (4 * t * t) / (Math.PI ** 2 * M.a) : (t * t) / (Math.PI ** 2 * M.a);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Drift between A and B', value: TK.si(dSS, 'm'), big: true, sub: `steady state · ${TK.si(LL, 'm')} apart · mean rise ${TK.num((LL ? dSS / (M.alpha * LL) : 0) * 1e3, 3)} mK` },
        { label: 'Peak temperature rise', value: TK.num(Tpk * 1e3, 3) + ' mK', sub: g.src.length > 1 ? `two sources, ${TK.si(Ptot, 'W')} in total` : 'at the source', warn: lost > 0 },
        ...(lost > 0 ? [{ label: 'Source in the hole', value: TK.si(lost, 'W'), sub: 'a source lies entirely inside the hole and is left out', warn: true }] : []),
        { label: 'Temperature at A and B', value: `${TK.num(Tat(...pA) * 1e3, 3)} · ${TK.num(Tat(...pB) * 1e3, 3)} mK` },
        { label: 'Plate time constant', value: fmtT(F.tau1), sub: 'slowest mode of the plate' },
        { label: 'Heat lost to the air', value: TK.num(toAir * 100, 3) + ' %', sub: v.edge === 'free' ? 'the rest flows into the mounts' : mounts.length ? `${TK.num(toMounts * 100, 3)} % into the mounts, the rest to the edges` : 'the rest flows to the edges' },
        { label: v.sup === 'cant' ? 'Bending deflection at the end' : 'Bow at mid-span', value: TK.si(kapSS * span * a * a, 'm'), sub: `heating one face · curvature ${TK.num(kapSS, 3)} 1/m` },
        { label: 'Bending time constant', value: fmtT(tauB), sub: v.back === 'sink' ? 'through the thickness' : `through the thickness · the plate warms ${TK.si((v.q / (M.rho * M.c * t)) * 3600, 'K')} per hour` },
      ]);
      // temperature map
      const W = 600, H = Math.round((W * b) / a), { nx, ny, grid } = mapGrid();
      let Tmax = 1e-15; grid.forEach((r) => r.forEach((x) => { if (x > Tmax) Tmax = x; }));
      const cw = W / nx, ch = H / ny, X = (x) => (x / a) * W, Y = (y) => H - (y / b) * H;
      let o = '';
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (!(holeMask && holeMask[j * nx + i])) o += `<rect x="${(i * cw).toFixed(1)}" y="${(H - (j + 1) * ch).toFixed(1)}" width="${(cw + 0.6).toFixed(1)}" height="${(ch + 0.6).toFixed(1)}" fill="${col(grid[j][i] / Tmax)}"/>`;
      const cells = o; o = '';
      g.src.forEach((q) => {
        const sx0 = X(Math.max(0, q.x0 - q.s / 2)), sx1 = X(Math.min(a, q.x0 + q.s / 2)), sy0 = Y(Math.min(b, q.y0 + q.s / 2)), sy1 = Y(Math.max(0, q.y0 - q.s / 2));
        o += `<rect x="${sx0}" y="${sy0}" width="${sx1 - sx0}" height="${sy1 - sy0}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 3"/>`;
      });
      if (hole) o += `<ellipse cx="${X(hole.x)}" cy="${Y(hole.y)}" rx="${(hole.r / a) * W}" ry="${(hole.r / b) * H}" fill="var(--panel)" stroke="#fff" stroke-width="1.5"/>`;
      if (v.spm !== 'none') { const hs = (v.sps * mm) / 2, u0 = X(Math.max(0, g.x0 - hs)), u1 = X(Math.min(a, g.x0 + hs)), w0 = Y(Math.min(b, g.y0 + hs)), w1 = Y(Math.max(0, g.y0 - hs)); o += `<rect x="${u0}" y="${w0}" width="${u1 - u0}" height="${w1 - w0}" fill="none" stroke="#fff" stroke-width="1" stroke-opacity=".7"/>`; }
      mounts.forEach(([mx, my]) => (o += `<path d="M${X(mx) - 7} ${Y(my)}h14M${X(mx)} ${Y(my) - 7}v14" stroke="#fff" stroke-width="2.5"/><circle cx="${X(mx)}" cy="${Y(my)}" r="5" fill="none" stroke="#fff" stroke-width="1.5"/>`));
      o += `<line x1="${X(pA[0])}" y1="${Y(pA[1])}" x2="${X(pB[0])}" y2="${Y(pB[1])}" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/>`;
      [[pA, 'A'], [pB, 'B']].forEach(([p, l]) => (o += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="#fff" stroke="#000" stroke-width="1.5"/><text x="${X(p[0]) + 9}" y="${Y(p[1]) - 8}" style="fill:#fff;font:600 15px system-ui;paint-order:stroke;stroke:#000;stroke-width:3px">${l}</text>`));
      const overlay = o; o = cells + overlay;
      const gid = TK.uid('pl-cb');
      const bar = Array.from({ length: 5 }, (_, i) => `<stop offset="${i / 4}" stop-color="${col(i / 4)}"/>`).join('');
      el.querySelector('#pl-map').innerHTML = `<svg viewBox="0 0 ${W} ${H + 34}" shape-rendering="crispEdges" role="img" aria-label="Temperature map of the plate" style="width:100%;max-width:${W}px;display:block">
        <defs><linearGradient id="${gid}">${bar}</linearGradient></defs>${o}<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="var(--line2)"/>
        <rect x="0" y="${H + 10}" width="${W * 0.5}" height="10" fill="url(#${gid})"/><text x="0" y="${H + 33}" class="mt" style="font-size:12px;fill:var(--mute)">0</text>
        <text x="${W * 0.5}" y="${H + 33}" text-anchor="end" style="font-size:12px;fill:var(--mute)">${TK.num(Tmax * 1e3, 3)} mK</text>
        <text x="${W}" y="${H + 20}" text-anchor="end" style="font-size:12px;fill:var(--mute)">${TK.num(v.a, 4)} × ${TK.num(v.b, 4)} mm</text></svg>`;
      // drift after switching on the source
      const tEnd = 5 * F.tau1, tt = Array.from({ length: 161 }, (_, i) => (tEnd * i) / 160), dv = driftCurve(tt);
      const sc = tEnd > 7200 ? [3600, 'h'] : tEnd > 120 ? [60, 'min'] : [1, 's'];
      TK.plot(el.querySelector('#pl-drift'), {
        title: `Drift A–B after switching on ${TK.si(Ptot, 'W')}`, xlabel: `Time [${sc[1]}]`, ylabel: 'δ [m]', xname: 't', xfmt: (x) => TK.num(x, 3) + ' ' + sc[1], yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: tt.map((x) => x / sc[0]), y: dv, name: M.name }, { x: [0, tEnd / sc[0]], y: [dSS, dSS], name: 'steady state', color: 'var(--s4)', dash: '5 4', width: 1.2, noTip: true }],
        vlines: [{ x: F.tau1 / sc[0], label: 'τ' }],
      });
      warm(el.querySelector('#pl-anim'), { W, H, overlay, tt, dv, dSS, tau1: F.tau1, Tmax, fieldAt });
      // bending after the face heating starts
      const tE = 5 * tauB, tb = Array.from({ length: 161 }, (_, i) => (tE * i) / 160);
      const sb = tE > 7200 ? [3600, 'h'] : tE > 120 ? [60, 'min'] : [1, 's'];
      TK.plot(el.querySelector('#pl-bend'), {
        title: `Bending after ${TK.num(v.q, 3)} W/m² starts on one face`, xlabel: `Time [${sb[1]}]`, ylabel: v.sup === 'cant' ? 'Deflection at the end [m]' : 'Bow at mid-span [m]', xname: 't', xfmt: (x) => TK.num(x, 3) + ' ' + sb[1], yfmt: (y) => TK.si(y, 'm'),
        series: [{ x: tb.map((x) => x / sb[0]), y: tb.map((x) => bend(M, v.q, t, v.back, x) * span * a * a), name: v.back === 'sink' ? 'other face cooled' : 'other face insulated' },
          { x: tb.map((x) => x / sb[0]), y: tb.map((x) => bend(M, v.q, t, v.back === 'sink' ? 'ins' : 'sink', x) * span * a * a), name: v.back === 'sink' ? 'other face insulated' : 'other face cooled', color: 'var(--s6)', dash: '5 3', width: 1.2 }],
        vlines: [{ x: tauB / sb[0], label: 'τ' }],
      });
      window.dispatchEvent(new CustomEvent('plate-changed'));
    },
  });
}
