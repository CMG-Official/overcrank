# Overcrank

A browser racing game around one island: cars, bikes, boats, helicopters and planes, with a workshop where you build the engine that drives them.

First playable version. Plain ES modules and three.js (WebGL2), no build step.

## Features

- 50 invented vehicles and 12 courses, with bot rivals and time trials
- Garage with paint, buying and unlocking
- Workshop: parts, pipes, wires, shafts, gears and a programmable main chip that decides how the engine starts
- Synthesised engine sounds, effects and music
- Keyboard, gamepad and touch controls; progress saved in the browser
- Fixed-step races with a `Session` layer, ready for multiplayer to be added later

## Play

```sh
git clone https://github.com/CMG-Official/overcrank
cd overcrank
python3 -m http.server 8000
```

Open http://localhost:8000. An internet connection is needed (three.js and fonts load from CDNs).

## Controls

| Key | Road and water | Air |
|---|---|---|
| W / S | go, brake | faster, slower |
| A / D | steer | turn |
| Up / Down | go, brake | climb, dive |
| Space | drift | tight turn |
| Shift | nitro (tap again in the green) | same |
| E / Q | gear up, down | same |
| C / B | camera, look back | same |
| R / Esc | back on course, pause | same |

## Layout

| Path | What is in it |
|---|---|
| `js/main.js` | game loop, cameras, garage, races |
| `js/parts.js`, `chip.js`, `powertrain.js` | engine parts, chip language, simulation |
| `js/drive.js`, `race.js`, `net.js` | physics, bots, race rules, fixed-step session |
| `js/body.js`, `view.js` | vehicle models |
| `js/land.js`, `ground.js`, `flora.js`, `props.js`, `sky.js`, `post.js` | the island and rendering |
| `js/bench*.js` | the workshop screen |
| `js/ui.js`, `hud.js`, `audio.js`, `fx.js` | menus, race display, sound, effects |
| `dev/` | test and profiling scripts |
| `CONTRACT.md` | internal design notes and module APIs |

## Tests

```sh
node dev/test-machine.mjs
node dev/test-drive.mjs
```

The picture tests in `dev/` rely on local machine paths and need adjusting elsewhere.

## Known limits

- Not yet tested on a real phone
- Some cockpit views need better framing
- Below a steady 60 fps on low-end integrated graphics
- No multiplayer yet

## Credits

Surface textures: [Poly Haven](https://polyhaven.com), CC0. Engine library: [three.js](https://threejs.org), MIT.
