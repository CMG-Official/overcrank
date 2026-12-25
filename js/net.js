// Who is holding the controls? The race only ever sees numbers per seat and per step, so a seat can be a person here, a bot, or later a person far away.
// Multiplayer later needs one new class with the same four functions as Loopback (for example over WebRTC or a room service). Nothing else changes.
export const STEP = 1 / 60;
const KEYS = ['steer', 'throttle', 'brake', 'pitch', 'roll', 'yaw', 'lift'], FLAGS = ['hand', 'nitro', 'up', 'down', 'respawn', 'look', 'auto'];
export const EMPTY = Object.freeze({ steer: 0, throttle: 0, brake: 0, hand: false, nitro: false, pitch: 0, roll: 0, yaw: 0, lift: 0, up: false, down: false, respawn: false, look: false, auto: true });
// one step of input is 8 bytes: seven sticks and a byte of buttons
export function pack(i) { const b = new Int8Array(8); KEYS.forEach((k, n) => { b[n] = Math.round(Math.max(-1, Math.min(1, +i[k] || 0)) * 127); }); let f = 0; FLAGS.forEach((k, n) => { if (i[k]) f |= 1 << n; }); b[7] = f; return b; }
export function unpack(b) { const o = {}; KEYS.forEach((k, n) => { o[k] = b[n] / 127; }); FLAGS.forEach((k, n) => { o[k] = !!(b[7] & 1 << n); }); return o; }
// A pretend network inside this page: delay and lost messages can be set, so the multiplayer path can be tested alone
export class Loopback { constructor({ delay = 0, loss = 0, seed = 1 } = {}) { this.delay = delay; this.loss = loss; this.s = seed; this.t = 0; this.wire = []; this.got = []; this.other = null; } static pair(o) { const a = new Loopback(o), b = new Loopback({ ...o, seed: 2 }); a.other = b; b.other = a; return [a, b]; }
  rand() { this.s = this.s * 16807 % 2147483647; return this.s / 2147483647; } send(m) { if (this.rand() < this.loss) return; this.other.wire.push([this.other.t + this.delay, m]); } tick() { this.t++; while (this.wire.length && this.wire[0][0] <= this.t) this.got.push(this.wire.shift()[1]); } read() { const g = this.got; this.got = []; return g; } }
// Runs a race at a fixed rate and collects everyone's input for each step
export class Session {
  constructor(race, { seat = 0, link = null, host = true } = {}) { this.race = race; this.seat = seat; this.link = link; this.host = host; this.tick = 0; this.acc = 0; this.seats = new Map(); this.sent = []; }
  // the last few inputs are sent again with every message, so one lost message changes nothing
  advance(dt, input, onStep) { this.acc = Math.min(this.acc + dt, .1); let n = 0; while (this.acc >= STEP) { this.acc -= STEP; n++; const mine = pack(input()); if (this.link) { this.sent.push([this.tick, mine]); if (this.sent.length > 6) this.sent.shift(); this.link.send({ k: 'in', seat: this.seat, l: this.sent.map(([t, b]) => [t, [...b]]) }); this.link.tick(); for (const m of this.link.read()) this.take(m); }
      const all = { [this.seat]: unpack(mine) }; for (const [s, q] of this.seats) { const e = q.by.get(this.tick) || q.last; all[s] = e ? unpack(e) : EMPTY; q.by.delete(this.tick - 30); } this.race.step(STEP, all); this.tick++; if (this.link && this.host && this.tick % 6 === 0) this.link.send({ k: 'snap', t: this.tick, d: this.race.snapshot() }); onStep?.(); } return n; }
  take(m) { if (m.k === 'in') { let q = this.seats.get(m.seat); if (!q) this.seats.set(m.seat, q = { by: new Map(), last: null, t: -1 }); for (const [t, b] of m.l) { q.by.set(t, b); if (t > q.t) { q.t = t; q.last = b; } } } else if (m.k === 'snap' && !this.host) { this.race.apply(m.d); this.tick = Math.max(this.tick, m.t); } }
}
