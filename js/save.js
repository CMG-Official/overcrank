// What the game remembers between visits (in this browser only).
const KEY = 'overcrank.v1', FRESH = () => ({ v: 1, credits: 6000, owned: { pip: 1, wasp: 1, skipper: 1, midge: 1, sparrow: 1 }, cars: {}, now: { car: 'pip', bike: 'wasp', boat: 'skipper', heli: 'midge', plane: 'sparrow' }, kind: 'car', best: {}, cups: {}, all: false, seen: {}, set: { quality: 'auto', master: .8, engine: .8, music: .6, unit: 'kmh', view: 0, gears: 'auto', shake: true, skill: 1, rivals: 7, laps: 0 } });
export let save = FRESH();
export function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { const f = FRESH(); save = { ...f, ...s, owned: { ...f.owned, ...s.owned }, now: { ...f.now, ...s.now }, set: { ...f.set, ...s.set } }; } } catch { } return save; }
let t = 0; export function store() { clearTimeout(t); t = setTimeout(flush, 250); } export function flush() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } } addEventListener('pagehide', flush);
export function wipe() { save = FRESH(); flush(); return save; }
export const owns = id => save.all || !!save.owned[id];
