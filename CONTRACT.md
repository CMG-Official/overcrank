# Overcrank: how the pieces fit
Racing game (cars, bikes, boats, helicopters, planes) with an engine workshop whose result drives the vehicle. three.js 0.180, WebGL2, plain ES modules, no build step. Code style: dense, few comments, comments in plain English.
Runs on a weak PC (Intel HD 530): target 60 fps at 1024x576. Hard rules: only our files + jsdelivr/Google Fonts; no alert/confirm/prompt, no downloads, no clipboard reading, no WebSocket/WebRTC; localStorage and audio in try/catch. No real brand or model names. No emoji.

## Axes and units
Metres, kg, seconds, radians, N, Nm, kW. Vehicle space: **+x forward, +y up, +z right**, origin on the ground under the middle (boats: at the still waterline). Heading `yaw`: forward = (cos yaw, 0, -sin yaw), which is three.js rotation.y. Road frame from `land.js`: forward (tx,tz), `lat` positive to the right, right = (-tz, tx).
60 fixed steps per second for physics.

## Owners. Only edit your own files; if you need a change elsewhere, write it in your final report
- lead: util land shade sky post ground flora props gfx kit fleet main net css/base.css index.html
- A looks: `body.js` (geometry), `view.js`
- B machine: `parts.js` `chip.js` `powertrain.js` `dev/test-machine.mjs`
- C driving: `drive.js` `race.js` `dev/test-drive.mjs`
- D feel: `fx.js` `audio.js` `hud.js` `css/hud.css`
- E workshop: `bench.js` `css/bench.css`

## fleet.js (done)
`FLEET[] , BY{id}, KINDS, CLASSES, FITS, litres(eng)`. Read it. `spec.wheels[] = {x,y,z,r,w,front,drive}`.

## parts.js (B)
`PARTS[type] = { name, group, kinds?, desc, w, h, ports:[{id,x,y,io:'in'|'out'|'both',t,name}], params:[{k,name,min,max,step,unit,def}|{k,name,opts:[],def}], pins:{act:[names a chip can switch], sense:[names it can read]}, mass(p), cost(p) }` where t (link type) is one of `fuel air exhaust coolant oil power signal spark hv shaft`; w,h,x,y are in bench grid units (1 = 20 px), ports sit on the edge of the box.
Types: tank pump injectors filter turbo supercharger intercooler throttle engine coil battery alternator starter radiator waterpump oilpump exhaust chip nitrous hvbattery inverter motor turbine jet clutch gearbox gearpair splitter diff wheels propeller rotor tailrotor airscrew nozzle lights wing.
`Blueprint = { v:1, vehicle:id, name, parts:[{id,t,x,y,p:{}}], links:[{a:[partId,portId], b:[partId,portId]}], code }`
Exports: `PARTS, LINKS{t:{name,color,kind:'pipe'|'wire'|'shaft'}}, stock(spec) -> Blueprint` (complete, tidy layout with no overlaps, starts first time), `canLink(bp,a,b) -> null | 'plain reason'`, `check(bp,spec) -> [{level:'stop'|'warn'|'tip', part, port, text, fix?}]` (plain words a 12-year-old follows, e.g. "The spark plugs get no power: wire the coil to the battery."), `autofix(bp,spec) -> bp`, `massOf(bp), costOf(bp)`.
## chip.js (B)
Text language for the main chip. `compile(text, pins) -> {ok, errors:[{line,text}], prog}`; `class Chip{ constructor(prog, pins); step(dt, sense, act) }`. Blocks: `on start:` `on stop:` `always:`; lines: `fuel_pump on`, `starter off`, `wait 0.5`, `wait until rpm > 300`, `if rpm > 8200 and gear < 6:` + indented body, `else:`, `set boost_limit 1.2`, `shift up`, `launch 4000`. Pin names come from the parts wired to the chip (`fuel_pump`, `coil`, second one `coil_2`). Every stock blueprint has readable code with # comments.
## powertrain.js (B)
`class Powertrain { constructor(blueprint, spec) }`, fields: `mass`, `diag[]` (live, same shape as check), `running, starting, stalled`.
`key(on)` turns the key (runs the chip's start block); `instant()` = already warm and running (used at race start).
`step(dt, input, v)`: input `{throttle 0..1, brake, clutch, up, down (one-step pulses), nitro:bool, auto:bool}`; v = `{wheel: surface speed of the driven wheels m/s (cars, bikes) , air: speed m/s, load: 0..1 rotor collective}`.
Result in `this.o = { rpm, idle, redline, gear (0 = neutral, -1 reverse), gears, torque, power, force: [front N, rear N] at the tyre contact, thrust N (boat, plane, jet), lift N (rotor), boost bar, temp C, oil, volts, fuel 0..1, nitro 0..1, limiter:bool, shift:0|1|-1, pop:bool (exhaust bang), knock, health 0..1, flow:{linkIndex: 0..1} (for the bench animation), spin:{partId: rad/s} }`.
`perf(blueprint, spec) -> { ok, kW, Nm, rpmP, rpmT, top (m/s), t100 (s to 100 km/h), mass, curve:[[rpm,Nm,kW]] }` quick, no time stepping where possible.
`class SimpleMotor { constructor(perf, spec); step(...) same signature and .o }` cheap version for the 7 bots.
Must run in Node (no three.js, no DOM). 1 full Powertrain step <= 40 microseconds.

## drive.js (C)
`class World { constructor(land, course, waveAmp) ; surface(x,z,hint) -> {y, n:{x,y,z}, type:'asphalt'|'dirt'|'gravel'|'grass'|'sand'|'snow'|'water'|'city', wet} ; sea(x,z,t) ; solids near }`. Roads: use `locate/along` from land.js for y and bank on the road, `land.h` elsewhere; sea height `seaY(x,z,t,amp,out)` from `waves.js` (lead, pure). `props.solids [x,y,z,r]` and `props.build [x,y,z,a,w,h,d,seed]` are handed in as plain arrays.
`class Vehicle { constructor(spec, world, motor, {bot,name,paint}) ; place(s, lat) ; step(dt, input) ; }`
`input = {steer -1..1 (right +), throttle, brake, hand, nitro, pitch -1..1 (nose up +), roll, yaw, lift -1..1, up, down, look, respawn}`
State that everybody reads: `v.p{x,y,z} v.q{x,y,z,w} v.vel{x,y,z} v.speed (m/s forward) v.yaw v.steer v.loc{i,lat,s} v.motor.o`
`v.wheels[i] = {y (suspension offset, m), spin (rad), steer, slip 0..1, load, ground:type|null, x,y,z (world contact)}`
`v.t = { drift 0..1, driftTime, air (s), lean (rad), roll, pitch, nitro 0..1 (bar), nitroOn 0|1|2|3 (3 = perfect), draft, wreck (s left), rough, planing (boats), g:{x,y} }`
`v.events[]` this step: `{t:'land'|'hit'|'scrape'|'wreck'|'reset'|'nitro'|'perfect'|'drift'|'nearmiss'|'jump'|'takedown'|'shift'|'splash'|'pickup'|'ring'|'lap', ...}`.
Feel: arcade like Asphalt: easy to hold long drifts (tap brake or hand), drift/air/near miss fill nitro, second tap in the green zone = perfect nitro, strong grip on the road, forgiving walls (glance off), wreck only on hard hits then back on the road in 1.6 s. Bikes lean and wheelie. Boats ride the real waves, jump and slam. Planes and helicopters: arcade, auto-level when hands off, can't stall into the ground easily.
## race.js (C)
`class Race { constructor({land, course, mode:'race'|'time'|'free'|'drag', laps, player:{spec,motor,paint,name}, bots:[{spec,motor,paint,name,skill}], props, seed}) ; vehicles[], me ; phase:'grid'|'go'|'done' ; clock ; count (3..0) ; step(dt, inputs: Map|{0:input}) ; order[] ; pickups[{x,y,z,on}] ; ramps[{x,y,z,a}] ; rings[{x,y,z,a,done}] ; result }`. Per vehicle `v.r = {lap, laps, pos, prog (m), lapTime, best, times[], done, gap, credits}`. `makePickups(land, course)` and `makeRamps(land, course)` are exported so the view can show them. Deterministic for the same seed and inputs. `snapshot()` / `apply(snap)`: compact arrays, for multiplayer later.
Bots: `class Bot { constructor(v, race, skill) ; input(dt) }`, racing line from curvature, brake for bends, overtake, rubber band (gentle), use nitro, drift.

## view.js (A)
`class VehicleView { constructor(spec, {paint:'#hex', accent, low:false}) ; group (Object3D) ; cast (Object3D for the shadow scene) ; update(v, dt, {cockpit:bool, night:bool}) ; paint(hex) ; dispose() ; eye(out Vector3), exhausts[] , lamps }`, works with a plain `{wheels, steer, t, motor:{o}, speed}` or null for the garage turntable. Triangles: hero <= 45k, `low` <= 9k. Everything writes output alpha 0 (vehicle mask: see `uMask` in shade.js `solid({vehicle:true})`).
Cockpit view: dash with live speed/gear/rpm, steering wheel or handlebars with gloved hands, wipers in rain. Rider and pilot wear a **blue helmet**.
## fx.js (D)
`class Fx { constructor(gfx) ; frame(dt, race, me, cam) ; reset() }`: dust, smoke, spray, rain streaks, petals, sparks, exhaust flames, nitro flame, skid marks, wakes (`gfx.foam.add(x,z,r,a)`), glass bits, drops on the lens. Instanced, few draw calls, blended things keep the destination alpha (`mat(...,{blend:true})`).
## audio.js (D)
`class Audio { unlock() ; frame(dt, race, me, cam) ; ui(name) ; music(name|null) ; set({master,engine,music}) ; bench(o) }`. WebAudio only, all synthesised (AudioWorklet from a Blob URL may be blocked: use buffers/oscillators).
## hud.js (D)
`class Hud { constructor(root) ; show(race, me) ; frame(dt) ; hide() ; toast(text) ; count(n) }`. Clean condensed white type like a TV broadcast: top-left LAP + position, top-right TIME/BEST, bottom-left minimap outline with dots, bottom-right big speed + gear + rpm bar, nitro bar centre bottom with green perfect zone; aircraft get altitude and ring arrow. Touch controls (`hud.touch` -> input object) when the pointer is coarse.
## bench.js (E)
`class Bench { constructor(root, {onDone(bp), onCancel, audio}) ; open(spec, blueprint) ; close() }`. White workshop board. Uses only parts.js, chip.js, powertrain.js.
## UI style
White, light, playful, rounded cards, blue `#1b57ff` accent, ink `#12151c`, soft grey `#eef1f6`; fonts from css/base.css (`--display: 'Barlow Condensed'`, `--text: 'Barlow'`). NO dark dashboards, no pastel-on-black, no gradients on text, no all-caps eyebrows everywhere. Buttons say what happens. Works from 360 px wide to desktop.

## Testing
Node tests for pure code. In the browser: **one graphics test at a time on this server**: always `bash dev/t.sh <steps> <cols> pictures…` (it takes a shared lock and a memory cap; steps file `dev/steps/<steps>.mjs`, pictures land in `~/.cache/overcrank/<steps>/`, contact sheet `~/.cache/overcrank/<steps>.jpg`). Never start Chrome any other way, never raise the cap. Test page: `index.html?test=<name>` loads `js/tests/<name>.js` (make your own file there; set `window.__game` and `document.documentElement.dataset.ready = 1`). `PAGE=<name> bash dev/t.sh …` picks it.

## Testing, update 14:20 (replaces the t.sh rules above)
Pictures now run on a rented machine: `PAGE=<test> bash dev/cloud.sh <steps> <cols> pictures...` (same steps files, same output places as t.sh; W, H, Q, SLOTS work too; it copies your working tree each time, two runs at once). It draws on a processor: pictures are right, speed is not (about 0.5 s per frame), so do not judge fps there and do not wait for real time in steps: advance simulations by calling step() in a loop, then draw one frame. If it answers 'not reachable', use `dev/t.sh` on this server (one at a time, waits for other Chromes). Real frame times: lead measures with t.sh at the end.
Do everything you can in Node. Save files early and in pieces. `js/ui.js save.js net.js stage.js`, `css/ui.css base.css` exist (lead).
