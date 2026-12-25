<h1 align="center">
  <img src="docs/poster.jpg" width="100%" alt="Overcrank · Build the engine, then race it">
</h1>

<p align="center">
  <img alt="Three.js WebGL2" height="20" src="https://img.shields.io/badge/Three.js-WebGL2-267494?logo=threedotjs&logoColor=white">
  <img alt="JavaScript no build step" height="20" src="https://img.shields.io/badge/JavaScript-no%20build%20step-c99700?logo=javascript&logoColor=white">
  <img alt="Vehicles 50" height="20" src="https://img.shields.io/badge/Vehicles-50-1f6bff">
  <img alt="Courses 12" height="20" src="https://img.shields.io/badge/Courses-12-1f6bff">
  <img alt="Status first playable" height="20" src="https://img.shields.io/badge/Status-first%20playable-e06c00">
</p>

**Overcrank is a racing game that runs in your browser.** Slide a car through a neon city, throw a boat across the bay, thread a plane between the rings, or open the workshop and wire up your own engine first.

## Quick start

### With an AI coding agent

Paste this into Claude Code, Codex or another agent.

```text
Clone https://github.com/CMG-Official/overcrank, serve it locally and open the game in a desktop browser.
```

### By hand

You need Git, Python 3, a browser with WebGL 2 and an internet connection.

```sh
git clone https://github.com/CMG-Official/overcrank.git
cd overcrank
python3 -m http.server 8000
```

Then open [localhost:8000](http://localhost:8000).

## Gallery

<p align="center">
  <img src="docs/neon.jpg" width="49%" alt="Night race in the city">
  <img src="docs/mesa.jpg" width="49%" alt="Racing through the canyon">
  <img src="docs/bay.jpg" width="49%" alt="Boat race on the bay">
  <img src="docs/summit.jpg" width="49%" alt="Air race along the coast">
  <img src="docs/cedar.jpg" width="49%" alt="Dirt bike in the rain">
  <img src="docs/blossom.jpg" width="49%" alt="Dirt road under blossom">
</p>

## Garage and workshop

<p align="center">
  <img src="docs/garage.jpg" width="49%" alt="The garage">
  <img src="docs/workshop.jpg" width="49%" alt="The engine workshop">
</p>

Buy and paint vehicles in the garage. In the workshop, connect parts with pipes, wires and shafts, choose gears, and program the main chip that decides how the engine starts.

## Features

- 50 invented vehicles and 12 courses, with bot rivals and time trials
- Garage with paint, buying and unlocking
- Workshop: parts, pipes, wires, shafts, gears and a programmable main chip that decides how the engine starts
- Synthesised engine sounds, effects and music
- Keyboard, gamepad and touch controls; progress saved in the browser
- Fixed-step races with a `Session` layer, ready for multiplayer to be added later

## Controls

| Key | Road and water | Air |
|---|---|---|
| <kbd>W</kbd> <kbd>S</kbd> | go, brake | faster, slower |
| <kbd>A</kbd> <kbd>D</kbd> | steer | turn |
| <kbd>Up</kbd> <kbd>Down</kbd> | go, brake | climb, dive |
| <kbd>Space</kbd> | drift | tight turn |
| <kbd>Shift</kbd> | nitro (tap again in the green) | same |
| <kbd>E</kbd> <kbd>Q</kbd> | gear up, down | same |
| <kbd>C</kbd> <kbd>B</kbd> | camera, look back | same |
| <kbd>R</kbd> <kbd>Esc</kbd> | back on course, pause | same |

Gamepads and touch screens are also supported.

## Project layout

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
