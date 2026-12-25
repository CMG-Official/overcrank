// ?test=bench : the workshop alone, with helpers that press, drag and pinch through real pointer events
import { Bench } from '../bench.js'; import { BY, FLEET } from '../fleet.js'; import { PARTS } from '../parts.js';
const root = document.querySelector('#ui'), log = []; try { localStorage.setItem('overcrank.bench.steps', '1'); } catch { }
const b = new Bench(root, { onDone: bp => log.push(['done', bp]), onCancel: () => log.push(['cancel']), audio: { ui: n => log.push(['ui', n]), bench() { } } });
const fire = (el, t, x, y, o = {}) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: o.id || 1, pointerType: o.type || 'mouse', isPrimary: true, button: t === 'pointermove' ? -1 : 0, buttons: t === 'pointerup' ? 0 : 1 }));
const at = (x, y) => document.elementFromPoint(x, y), port = (id, p) => { const q = b.board.part(id), P = PARTS[q.t].ports.find(k => k.id === p), [x, y] = b.board.screen(...b.board.xy(q, P)); return [x + b.board.left, y + b.board.top]; }, mid = id => { const q = b.board.part(id), P = PARTS[q.t], [x, y] = b.board.screen((q.x + P.w / 2) * 20, (q.y + P.h / 2) * 20); return [x + b.board.left, y + b.board.top]; };
const g = window.__game = { b, BY, FLEET, log, PARTS, fire, at, port, mid,
  open(id, bp) { b.close(); b.open(BY[id], bp); return b.probs.length; },
  // press at a, move to c in steps, let go (unless keep)
  drag(a, c, o = {}) { const el = o.el || at(...a); fire(el, 'pointerdown', ...a, o); for (let i = 1; i <= 8; i++) fire(el, 'pointermove', a[0] + (c[0] - a[0]) * i / 8, a[1] + (c[1] - a[1]) * i / 8, o); if (!o.keep) fire(el, 'pointerup', ...c, o); return el.className; },
  tapAt(p, o = {}) { const el = at(...p); fire(el, 'pointerdown', ...p, o); fire(el, 'pointerup', ...p, o); if (el !== b.board.c) el.click?.(); return el.className; },
  run(s) { b.fast = 1; for (let i = 0; i < s * 60; i++) { b.advance(1 / 60 + 1e-6); b.board.spin(1 / 60); if (i % 5 === 0) b.watch(); } b.fast = 0; b.gauges(); b.board.dirty = true; return { rpm: Math.round(b.o.rpm || 0), gear: b.o.gear, on: !!b.pt?.running, v: +(b.roll.v * 3.6).toFixed(1), temp: Math.round(b.o.temp || 0), phase: b.pt?.chip?.phase }; },
  thr(x) { const t = document.querySelector('#bn-thr'); t.value = x; t.dispatchEvent(new Event('input', { bubbles: true })); }, key(k, o = {}) { (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o })); },
  still() { b.board.to && (b.board.v = b.board.to.b, b.board.to = null); b.board.dirty = true; }, info: () => ({ parts: b.bp.parts.length, links: b.bp.links.length, bad: b.probs.filter(p => p.level === 'stop').length, warn: b.probs.filter(p => p.level === 'warn').length, ms: +(b.board.ms || 0).toFixed(1) }) };
g.open(new URLSearchParams(location.search).get('v') || 'mochi'); document.fonts?.ready.then(() => { b.board.dirty = true; }); document.documentElement.dataset.ready = 1;
