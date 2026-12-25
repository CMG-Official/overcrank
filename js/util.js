// Small maths shared by everything: numbers, noise, random, closed curves. No three.js in here, so it also runs in Node.
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const TAU = Math.PI * 2, wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; }, damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export function rng(s) { s = s >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const P = new Uint8Array(512), G = new Float32Array(512); { const r = rng(77), p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = r() * (i + 1) | 0;[p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; for (let i = 0; i < 256; i++) { const a = r() * TAU; G[i * 2] = Math.cos(a); G[i * 2 + 1] = Math.sin(a); } }
export function noise(x, y) { // gradient noise, about -0.7 to 0.7
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, X = xi & 255, Y = yi & 255, u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = P[P[X] + Y] * 2, b = P[P[X + 1] + Y] * 2, c = P[P[X] + Y + 1] * 2, d = P[P[X + 1] + Y + 1] * 2;
  const n0 = G[a] * fx + G[a + 1] * fy, n1 = G[b] * (fx - 1) + G[b + 1] * fy, n2 = G[c] * fx + G[c + 1] * (fy - 1), n3 = G[d] * (fx - 1) + G[d + 1] * (fy - 1);
  const p = n0 + (n1 - n0) * u; return p + (n2 + (n3 - n2) * u - p) * v; }
export function fbm(x, y, o = 5, g = .5) { let s = 0, a = 1; for (let i = 0; i < o; i++) { s += noise(x, y) * a; x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= g; } return s; }
export function ridge(x, y, o = 5) { let s = 0, a = .5, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x, y)) * 1.9; n = n * n * w; w = clamp(n * 1.6); s += n * a; x = x * 2.1 + 5.3; y = y * 2.1 + 1.9; a *= .5; } return s; }
// Catmull-Rom curve (centripetal), any number of dimensions, resampled at even steps
export function curve(pts, step, closed = true) {
  const n = pts.length, D = pts[0].length, raw = [], at = i => closed ? pts[(i % n + n) % n] : i < 0 ? pts[0].map((v, k) => 2 * v - pts[1][k]) : i >= n ? pts[n - 1].map((v, k) => 2 * v - pts[n - 2][k]) : pts[i];
  const dist = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(...a.map((v, k) => v - b[k]))));
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t1 = dist(p0, p1), t2 = t1 + dist(p1, p2), t3 = t2 + dist(p2, p3); const m = Math.max(8, Math.ceil(Math.hypot(...p1.map((v, k) => v - p2[k])) / 1.5));
    for (let j = 0; j < m; j++) { const t = t1 + (t2 - t1) * j / m; raw.push(p1.map((_, k) => { const a1 = (t1 - t) / t1 * p0[k] + t / t1 * p1[k], a2 = (t2 - t) / (t2 - t1) * p1[k] + (t - t1) / (t2 - t1) * p2[k], a3 = (t3 - t) / (t3 - t2) * p2[k] + (t - t2) / (t3 - t2) * p3[k], b1 = (t2 - t) / t2 * a1 + t / t2 * a2, b2 = (t3 - t) / (t3 - t1) * a2 + (t - t1) / (t3 - t1) * a3; return (t2 - t) / (t2 - t1) * b1 + (t - t1) / (t2 - t1) * b2; })); } }
  if (closed) raw.push(raw[0]); else raw.push(pts[n - 1]);
  const L = [0]; for (let i = 1; i < raw.length; i++) L.push(L[i - 1] + Math.hypot(...raw[i].map((v, k) => v - raw[i - 1][k])));
  const len = L[L.length - 1], N = Math.round(len / step), out = []; let k = 0; for (let i = 0; i < N + (closed ? 0 : 1); i++) { const s = i * len / N; while (k < L.length - 2 && L[k + 1] < s) k++; const f = (s - L[k]) / (L[k + 1] - L[k] || 1); out.push(raw[k].map((v, d) => v + (raw[k + 1][d] - v) * f)); }
  return { pts: out, len, step: len / N, N: out.length, closed, D }; }
export function smooth(a, r, passes, closed) { const n = a.length; for (let p = 0; p < passes; p++) { const b = new Float32Array(n); let s = 0; const g = i => closed ? a[(i % n + n) % n] : a[clamp(i, 0, n - 1)]; for (let i = -r; i <= r; i++) s += g(i); for (let i = 0; i < n; i++) { b[i] = s / (2 * r + 1); s += g(i + r + 1) - g(i - r); } a = b; } return a; }
export const time = s => { if (!isFinite(s)) return '–'; const m = s / 60 | 0, r = s - m * 60; return `${m}:${r < 10 ? 0 : ''}${r.toFixed(2)}`; };
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
