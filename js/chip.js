// The main chip's language: short plain lines, compiled once, then run sixty times a second.
// Blocks: "on start:", "on stop:", "always:". Lines: "coil on", "wait 0.5", "wait until rpm > 300", "if ... :", "else:", "set boost_limit 1.2", "shift up", "launch 4000".
export const FREE = ['key', 'throttle', 'brake', 'speed', 'auto', 'nitro_button', 'time'], GLOBAL = ['governor', 'launch']; // always known, no wire needed
const names = o => new Set(!o ? [] : Array.isArray(o) ? o : Object.keys(o));
function near(w, set) { let b = null, e = 3; for (const s of set) { const m = w.length, n = s.length; if (Math.abs(m - n) > 2) continue; let r = [...Array(n + 1).keys()]; for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(q[j - 1] + 1, r[j] + 1, r[j - 1] + (w[i - 1] !== s[j - 1])); r = q; } if (r[n] < e) { e = r[n]; b = s; } } return b; }
const WORDS = { fuel_pump: 'fuel pump', coil: 'coil', injectors: 'injectors', starter: 'starter', nitrous: 'nitro bottle', shift: 'gearbox', inverter: 'inverter', main_relay: 'drive battery', extra_push: 'inverter', boost_limit: 'turbo or supercharger', rev_limit: 'engine', rpm: 'engine', temp: 'engine', gear: 'gearbox', boost: 'turbo', volts: 'battery', fuel: 'tank', nitro: 'nitro bottle', lights: 'light bar', wing: 'wing', water_pump: 'water pump', fan: 'radiator', afterburner: 'nozzle', knock: 'engine', oil: 'engine', idle: 'engine', charge: 'drive battery' };
const base = n => n.replace(/_\d+$/, ''), Bad = class extends Error {};
// expressions: numbers, names, + - * /, comparisons, and, or, not, brackets
function expr(src, sense) {
  const t = src.match(/\d*\.\d+|\d+|[a-z_][a-z_0-9]*|>=|<=|==|!=|[-+*/()<>=]|\S/gi) || []; let i = 0; const eat = x => t[i] === x && ++i;
  const atom = () => { const x = t[i++]; if (x === undefined) throw new Bad('Something is missing at the end of this line.'); if (x === '(') { const e = or(); if (!eat(')')) throw new Bad('A bracket is open but never closed.'); return e; } if (x === '-') { const e = atom(); return s => -e(s); } if (/^[\d.]/.test(x)) { const n = +x; return () => n; } if (x === 'on' || x === 'true' || x === 'yes') return () => 1; if (x === 'off' || x === 'false' || x === 'no') return () => 0;
    if (/^[a-z_]/i.test(x)) { if (sense.has(x)) return s => +s[x] || 0; const b = base(x), k = near(x, sense); throw new Bad(WORDS[b] && !sense.has(b) ? `"${x}" can't be read: join the ${WORDS[b]} to the chip.` : `Nothing called "${x}" can be read.${k ? ` Did you mean "${k}"?` : ''}`); } throw new Bad(`"${x}" doesn't belong here.`); };
  const mul = () => { let a = atom(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], l = a, r = atom(); a = o === '*' ? s => l(s) * r(s) : s => l(s) / (r(s) || 1e-9); } return a; }, sum = () => { let a = mul(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], l = a, r = mul(); a = o === '+' ? s => l(s) + r(s) : s => l(s) - r(s); } return a; };
  const cmp = () => { const l = sum(), o = t[i]; if (!['>', '<', '>=', '<=', '=', '==', '!='].includes(o)) return l; i++; const r = sum(); return o === '>' ? s => +(l(s) > r(s)) : o === '<' ? s => +(l(s) < r(s)) : o === '>=' ? s => +(l(s) >= r(s)) : o === '<=' ? s => +(l(s) <= r(s)) : o === '!=' ? s => +(Math.abs(l(s) - r(s)) > 1e-6) : s => +(Math.abs(l(s) - r(s)) <= 1e-6); };
  const not = () => { if (eat('not')) { const e = not(); return s => +!e(s); } return cmp(); }, and = () => { let a = not(); while (eat('and')) { const l = a, r = not(); a = s => +(l(s) && r(s)); } return a; }, or = () => { let a = and(); while (eat('or')) { const l = a, r = and(); a = s => +(l(s) || r(s)); } return a; };
  const e = or(); if (i < t.length) throw new Bad(`"${t[i]}" is one word too many here.`); return e;
}
// prog = { start, stop, always }, each a flat list of steps: {op, line, ...}. Lines with mistakes are left out and reported, the rest still runs.
export function compile(text, pins = {}) {
  const act = names(pins.act), sense = names(pins.sense), errors = [], prog = { start: [], stop: [], always: [] }; FREE.forEach(k => sense.add(k)); let block = null, name = '', seen = {}; const stack = [], lines = String(text ?? '').split('\n');
  const shut = d => { while (stack.length && stack[stack.length - 1].d >= d) { const f = stack.pop(); if (!f.body) errors.push({ line: f.line, text: 'Nothing is written under this line. Move the next line in with two spaces.' }); f.op.to = block.length; f.done = 1; last = f; } }; let last = null;
  lines.forEach((raw, n) => { const line = n + 1, src = raw.replace(/#.*/, '').replace(/\t/g, '  ').trimEnd(), s = src.trim().toLowerCase().replace(/\s+/g, ' '); if (!s) return; const d = src.length - src.trimStart().length;
    try {
      const h = s.match(/^(on start|on stop|always) ?:?$/); if (h && d === 0) { if (block) { last = null; shut(0); } name = h[1].replace('on ', ''); if (!s.endsWith(':')) errors.push({ line, text: `Put a ":" at the end: "${h[1]}:".` }); if (seen[name]) throw new Bad(`There are two "${h[1]}:" parts. Put them together.`); seen[name] = 1; block = prog[name]; return; }
      if (!block) throw new Bad('This line stands before any part. Write "on start:" above it.'); if (d === 0) throw new Bad('Move this line in with two spaces, so it belongs to the part above.');
      last = null; const top = stack[stack.length - 1]; if (top && !top.body && d > top.d) top.body = 1; shut(d);
      if (/^else ?:?$/.test(s)) { const f = last; if (!f || f.d !== d || f.els) throw new Bad('This "else:" has no "if" above it.'); const op = { op: 'jump', line, to: 0 }; block.push(op); f.op.to = block.length; stack.push({ d, op, line, els: 1 }); return; }
      const c = s.match(/^if (.+?) ?(:?)$/); if (c) { const op = { op: 'if', line, to: 0 }; stack.push({ d, op, line }); block.push(op); op.e = () => 0; if (!c[2]) errors.push({ line, text: 'Put a ":" at the end of the "if" line.' }); op.e = expr(c[1], sense); return; }
      const step = parse(s, line, act, sense); if (step.op === 'wait' && name === 'always') throw new Bad('"wait" only works under "on start:" and "on stop:". "always:" runs all the time.'); block.push(step);
    } catch (e) { if (!(e instanceof Bad)) throw e; errors.push({ line, text: e.message }); } });
  if (block) shut(0); return { ok: !errors.length, errors, prog };
}
function parse(s, line, act, sense) {
  let m; const pin = k => { if (act.has(k)) return k; const b = base(k), g = near(k, act); throw new Bad(WORDS[b] && !act.has(b) ? `"${k}" can't be switched: join the ${WORDS[b]} to the chip.` : `Nothing called "${k}" is joined to the chip.${g ? ` Did you mean "${g}"?` : ''}`); };
  if ((m = s.match(/^wait until (.+)$/))) return { op: 'wait', line, e: expr(m[1], sense) }; if ((m = s.match(/^wait (\d*\.?\d+)( s| seconds?)?$/))) return { op: 'wait', line, t: +m[1] }; if (/^wait/.test(s)) throw new Bad('Write "wait 0.5" (seconds) or "wait until rpm > 300".');
  if ((m = s.match(/^shift (up|down|neutral|\d)$/))) { pin('shift'); return { op: 'shift', line, k: 'shift', v: m[1] === 'up' ? 1 : m[1] === 'down' ? -1 : m[1] === 'neutral' ? 100 : 100 + +m[1] }; } if (/^shift/.test(s)) throw new Bad('Write "shift up", "shift down" or "shift neutral".');
  if ((m = s.match(/^launch (.+)$/))) return { op: 'set', line, k: 'launch', e: expr(m[1], sense) }; if ((m = s.match(/^set ([a-z_0-9]+)(?: to| =)? (.+)$/))) return { op: 'set', line, k: GLOBAL.includes(m[1]) ? m[1] : pin(m[1]), e: expr(m[2], sense) }; if (/^set/.test(s)) throw new Bad('Write "set", a name and a number, like "set rev_limit 7000".');
  if ((m = s.match(/^([a-z_][a-z_0-9]*) (on|off)$/))) { const k = pin(m[1]); if (k === 'shift' || k === 'gear') throw new Bad('Write "shift up" or "shift down".'); return { op: 'set', line, k, v: m[2] === 'on' ? 1 : 0 }; }
  const w = s.split(' ')[0]; if (act.has(w)) throw new Bad(`Write "${w} on" or "${w} off".`); const g = near(w, ['wait', 'if', 'else', 'set', 'shift', 'launch', ...act]); throw new Bad(`I don't understand "${s}".${g ? ` Did you mean "${g}"?` : ''}`);
}
export class Chip {
  // line: the line of the start or stop part being run (0 = none); alwaysLine: the last line run in "always:"; phase: off, start, run, stop; done: the start part is finished
  constructor(prog, pins) { this.prog = prog || { start: [], stop: [], always: [] }; this.pins = pins; this.reset(); }
  reset() { this.phase = 'off'; this.pc = 0; this.t = 0; this.clock = 0; this.line = 0; this.alwaysLine = 0; this.done = false; this.waited = 0; }
  key(on) { if (on && (this.phase === 'off' || this.phase === 'stop')) { this.phase = 'start'; this.pc = 0; this.t = 0; this.done = false; this.waited = 0; } else if (!on && (this.phase === 'start' || this.phase === 'run')) { this.phase = 'stop'; this.pc = 0; this.t = 0; this.waited = 0; } }
  // runs one program part; stops at a wait. Returns true when it reached the end
  run(list, dt, S, A) { let guard = 0; while (this.pc < list.length && guard++ < 400) { const o = list[this.pc]; this.line = o.line; if (o.op === 'wait') { this.waited += dt; if (o.e ? !o.e(S) : (this.t += dt) < o.t - 1e-9) return false; this.t = 0; this.waited = 0; this.pc++; dt = 0; continue; } this.pc = this.one(o, this.pc, S, A); } return this.pc >= list.length; }
  one(o, i, S, A) { if (o.op === 'set') { const v = o.e ? o.e(S) : o.v; A[o.k] = v === v && Math.abs(v) < 1e9 ? v : 0; return i + 1; } if (o.op === 'shift') { A.shift = o.v; return i + 1; } if (o.op === 'if') return o.e(S) ? i + 1 : Math.max(o.to, i + 1); return Math.max(o.to, i + 1); }
  step(dt, sense, act) { this.clock += dt; sense.time = this.clock;
    if (this.phase === 'start') { if (this.run(this.prog.start, dt, sense, act)) { this.phase = 'run'; this.done = true; this.line = 0; } } else if (this.phase === 'stop') { if (this.run(this.prog.stop, dt, sense, act)) { this.phase = 'off'; this.done = false; this.line = 0; } }
    if (this.phase === 'run' || this.phase === 'start') { const l = this.prog.always; let i = 0; while (i < l.length) { this.alwaysLine = l[i].line; i = this.one(l[i], i, sense, act); } } }
}
