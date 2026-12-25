// Every vehicle in the game: size, weight, grip and the engine it leaves the factory with. All names are invented. Pure data, also runs in Node.
// car row: id, name, maker, class, style, price, kg, length, width, height, wheelbase, wheel radius, tyre width, drive, drag area, grip, colour, engine, gears, final, blurb
const E = (l, b, s, cr, rl, cam, boost = 0, o = {}) => ({ type: 'piston', l, b, s, cr, rl, cam, boost, ...o }), EV = (kw, nm, rl, kwh) => ({ type: 'electric', kw, nm, rl, kwh });
const CARS = [
  ['pip', 'Pip', 'Asuka', 'D', 'kei', 0, 720, 3.35, 1.48, 1.62, 2.30, .27, .155, 'fwd', .62, .98, '#8fd3f0', E('I3', 66, 64, 10.5, 9000, .5, .6), [3.6, 2.1, 1.4, 1.05, .82], 4.6, 'A lunchbox with a turbo. Everyone starts somewhere.'],
  ['tango', 'Tango Sport', 'Ostermark', 'D', 'hatch', 9000, 1080, 3.95, 1.70, 1.40, 2.48, .30, .195, 'fwd', .66, 1.02, '#e23b2e', E('I4', 81, 86, 10.5, 7200, .5, .4), [3.4, 2.1, 1.45, 1.12, .89], 4.0, 'Three wheels on the ground in every corner, and proud of it.'],
  ['mochi', 'Mochi', 'Asuka', 'D', 'roadster', 12000, 940, 3.92, 1.68, 1.20, 2.30, .29, .195, 'rwd', .58, 1.08, '#f7f3e8', E('I4', 83, 85, 11, 7800, .6), [3.6, 2.2, 1.6, 1.24, 1], 4.1, 'Light, small and always sideways.'],
  ['dune', 'Dune Rat', 'Norrvik', 'D', 'buggy', 15000, 780, 3.60, 1.90, 1.55, 2.60, .36, .28, 'rwd', .80, 1.04, '#ff8a1e', E('B4', 92, 78, 9.5, 7000, .5, .3), [3.4, 2.0, 1.4, 1.0], 4.4, 'Four wheels, some pipes and no doors.'],
  ['kanzashi', 'Kanzashi S', 'Asuka', 'C', 'coupe', 28000, 1240, 4.50, 1.74, 1.29, 2.55, .32, .225, 'rwd', .60, 1.12, '#2f7de0', E('I6', 86, 73, 9, 8200, .6, .9), [3.3, 2.0, 1.35, 1.0, .78], 4.0, 'The drift coupe. Blue, of course.'],
  ['fjord', 'Fjord RS', 'Norrvik', 'C', 'rally', 34000, 1230, 4.35, 1.80, 1.42, 2.55, .33, .235, 'awd', .72, 1.16, '#1f63d6', E('B4', 92, 75, 8.5, 7600, .55, 1.2), [3.2, 2.0, 1.45, 1.1, .86, .72], 4.3, 'Built for gravel, snow and arguments.'],
  ['hammer', 'Hammerhead', 'Brannock', 'C', 'muscle', 38000, 1560, 4.75, 1.90, 1.34, 2.74, .34, .275, 'rwd', .76, 1.05, '#d8431f', E('V8', 108, 95, 10, 6600, .5), [2.8, 1.9, 1.4, 1.0], 3.5, 'Seven litres and an opinion about corners.'],
  ['ostra', 'Ostra 5', 'Ostermark', 'C', 'sedan', 42000, 1620, 4.85, 1.86, 1.43, 2.90, .34, .265, 'rwd', .64, 1.12, '#7d8790', E('V8', 92, 75, 11.5, 8300, .65), [4.1, 2.4, 1.6, 1.2, 1.0, .85], 3.6, 'Four doors, five seats, no patience.'],
  ['mule', 'Packmule', 'Brannock', 'C', 'truck', 36000, 1980, 5.30, 2.00, 1.85, 3.20, .42, .305, 'awd', 1.02, 1.08, '#e9c33b', E('V8', 101, 92, 10, 6200, .45, .5, { sc: 1 }), [3.1, 1.9, 1.35, 1.0, .75], 3.9, 'Carries hay. Also carries grudges.'],
  ['ibex', 'Ibex', 'Norrvik', 'C', 'suv', 39000, 1880, 4.60, 1.95, 1.80, 2.75, .41, .285, 'awd', .98, 1.10, '#4b6b4a', E('I6', 90, 92, 9.5, 6400, .45, .8), [3.4, 2.1, 1.4, 1.0, .8], 4.1, 'Goes up things that are not roads.'],
  ['halfpipe', 'Halfpipe Van', 'Asuka', 'C', 'van', 26000, 1420, 4.30, 1.72, 1.90, 2.45, .32, .215, 'rwd', 1.0, 1.02, '#3fb9a8', E('I4', 86, 86, 9, 7800, .6, 1.1), [3.5, 2.1, 1.4, 1.0, .8], 4.3, 'It delivered noodles. Then somebody found a turbo.'],
  ['corsaro', 'Corsaro 62', 'Velluto', 'B', 'classic', 78000, 1090, 4.30, 1.66, 1.18, 2.40, .33, .205, 'rwd', .56, 1.06, '#b3121f', E('V12', 73, 58.8, 9.8, 8200, .7), [2.9, 1.9, 1.35, 1.0, .82], 4.0, 'Twelve tiny cylinders and one long bonnet.'],
  ['strada', 'Stradale 9', 'Velluto', 'B', 'super', 145000, 1390, 4.55, 1.94, 1.19, 2.65, .35, .305, 'rwd', .62, 1.24, '#f2b705', E('V8', 94, 81, 12.5, 9200, .8), [3.1, 2.2, 1.65, 1.3, 1.05, .85], 4.3, 'Screams at nine thousand. So will you.'],
  ['raijin', 'Raijin', 'Asuka', 'B', 'gt', 120000, 1680, 4.70, 1.90, 1.37, 2.78, .36, .285, 'awd', .62, 1.24, '#8c97a6', E('V6', 95, 88, 9, 7400, .6, 1.3), [4.0, 2.3, 1.6, 1.25, 1.0, .8], 3.7, 'A computer that grew wheels.'],
  ['vesper', 'Vesper GT', 'Halcro', 'B', 'gt', 160000, 1710, 4.75, 1.95, 1.28, 2.80, .36, .305, 'rwd', .61, 1.18, '#1d4a3b', E('V12', 89, 80, 11, 7600, .6), [3.2, 2.1, 1.5, 1.15, .92, .75], 3.6, 'Crosses a continent before lunch.'],
  ['volt', 'Pallas One', 'Pallas', 'B', 'sedan', 98000, 2050, 4.90, 1.94, 1.38, 2.95, .36, .285, 'awd', .50, 1.18, '#f4f6f8', EV(520, 880, 17000, 90), [1], 9.2, 'No engine, no gears, no warning.'],
  ['scorch', 'Scorch', 'Brannock', 'A', 'muscle', 210000, 1720, 4.80, 2.02, 1.36, 2.72, .36, .325, 'rwd', .74, 1.20, '#ff5a1f', E('V8', 104, 95, 9.5, 7200, .6, 1.4, { sc: 1 }), [3.0, 2.0, 1.45, 1.1, .85, .68], 3.4, 'The supercharger has its own postcode.'],
  ['aquila', 'Aquila V', 'Velluto', 'A', 'super', 320000, 1320, 4.58, 2.02, 1.12, 2.70, .35, .335, 'awd', .60, 1.34, '#39c06b', E('V10', 85, 93, 12.7, 9000, .8, .5), [3.1, 2.2, 1.65, 1.3, 1.05, .86, .72], 3.9, 'A wedge of green noise.'],
  ['zephyr', 'Zephyrine', 'Pallas', 'A', 'hyper', 450000, 1780, 4.65, 2.02, 1.15, 2.75, .35, .325, 'awd', .52, 1.36, '#c9d6ff', EV(960, 1400, 21000, 80), [1], 8.4, 'Silent until it is behind you.'],
  ['oracle', 'Oracle', 'Halcro', 'S', 'hyper', 900000, 1360, 4.62, 2.04, 1.11, 2.72, .36, .345, 'awd', .56, 1.46, '#2450ff', E('V8', 92, 97, 9, 8800, .75, 2.0), [2.9, 2.0, 1.5, 1.2, .98, .8, .66], 3.6, 'The top of the garage. Twin turbos and no apologies.'],
  ['lemure', 'Lemure LMP', 'Halcro', 'S', 'proto', 1200000, 930, 4.75, 1.98, 1.03, 2.95, .355, .36, 'rwd', .54, 1.62, '#ffffff', E('V8', 88, 72, 12, 10200, .9, .9), [2.8, 2.1, 1.65, 1.35, 1.12, .94], 4.0, 'A twenty-four hour race with a seat in it.'],
  ['needle', 'Needle', 'Brannock', 'S', 'rail', 700000, 1010, 7.20, 1.90, 1.60, 5.20, .42, .42, 'rwd', .70, 1.30, '#e6007e', E('V8', 106, 114, 7, 8400, .8, 2.8, { sc: 1 }), [2.2, 1.5, 1.0], 3.2, 'Very fast. In one direction.'],
];
// bike: id, name, maker, class, style, price, kg, length, wheelbase, wheel r front, rear, tyre, seat height, drag area, grip, colour, engine, gears, final, blurb
const BIKES = [
  ['wasp', 'Wasp 125', 'Fenn', 'D', 'moped', 4000, 105, 1.85, 1.28, .25, .25, .10, .76, .42, 1.0, '#ffd23f', E('I1', 57, 48.8, 11, 10500, .5), [2.8, 1.8, 1.3, 1.05, .9], 7.5, 'Smells of two things: pizza and freedom.'],
  ['trail', 'Trailhound 450', 'Fenn', 'C', 'dirt', 14000, 118, 2.18, 1.48, .355, .335, .12, .95, .52, 1.08, '#ff6a00', E('I1', 97, 60.8, 12.8, 11500, .7), [2.4, 1.8, 1.45, 1.2, 1.0], 9.2, 'Mud first, questions later.'],
  ['ronin', 'Ronin 650', 'Kurogane', 'C', 'naked', 22000, 188, 2.08, 1.41, .30, .315, .17, .81, .46, 1.12, '#2d6cdf', E('I2', 83, 60, 11, 11000, .6), [2.44, 1.71, 1.33, 1.11, .97, .85], 5.6, 'Two cylinders, wide bars, bad influence.'],
  ['longroad', 'Longroad 1800', 'Brannock', 'C', 'cruiser', 30000, 330, 2.42, 1.70, .33, .32, .20, .66, .62, .94, '#5a1420', E('V2', 107, 100, 9.5, 5800, .4), [2.6, 1.8, 1.35, 1.05, .85], 3.6, 'Sounds like a barn falling down the stairs.'],
  ['ibis', 'Ibis Adventure', 'Norrvik', 'B', 'adventure', 42000, 228, 2.22, 1.55, .34, .325, .16, .87, .60, 1.08, '#e8e4d8', E('B2', 102, 76, 12.5, 9000, .55), [2.6, 1.75, 1.35, 1.1, .92, .8], 5.0, 'For people who think maps are too small.'],
  ['katabatic', 'Katabatic R', 'Kurogane', 'B', 'sport', 68000, 172, 2.03, 1.39, .30, .315, .19, .83, .36, 1.28, '#1b57ff', E('I4', 67, 42.5, 13, 15500, .85), [2.6, 2.0, 1.67, 1.44, 1.28, 1.15], 5.4, 'Six hundred cubic centimetres of shouting.'],
  ['oni', 'Oni S', 'Kurogane', 'A', 'sport', 150000, 216, 2.08, 1.45, .30, .325, .20, .83, .37, 1.30, '#20c04b', E('I4', 76, 55, 8.5, 14000, .7, 1.4, { sc: 1 }), [2.5, 1.85, 1.5, 1.27, 1.12, 1.0], 4.6, 'A supercharger with handlebars.'],
  ['quill', 'Quill E', 'Pallas', 'A', 'sport', 130000, 232, 2.10, 1.45, .30, .315, .19, .82, .35, 1.26, '#f5f7fa', EV(150, 230, 18000, 18), [1], 9.0, 'The only noise is your own heartbeat.'],
  ['superbike', 'Seraph RR', 'Velluto', 'S', 'sport', 280000, 166, 2.05, 1.44, .30, .325, .20, .84, .34, 1.42, '#d01525', E('V4', 81, 53.5, 14, 16500, .9), [2.4, 1.9, 1.58, 1.36, 1.2, 1.08], 5.2, 'Wings, and it needs them.'],
];
// boat: id, name, maker, class, style, price, kg, length, beam, height, number of engines, drag, grip, colour, engine, reduction, propeller (diameter m, pitch m), blurb
const BOATS = [
  ['skipper', 'Skipper 12', 'Tidewright', 'D', 'jetski', 8000, 340, 3.1, 1.2, 1.1, 1, .9, 1.1, '#ffce1f', E('I3', 85, 64, 10, 8200, .5, .4), 1.0, [.20, .24], 'Half boat, half trampoline.'],
  ['marlin', 'Marlin Rib', 'Tidewright', 'C', 'rib', 34000, 1650, 7.2, 2.6, 2.1, 2, 1.2, 1.0, '#ff7a1a', E('V6', 87, 85, 10, 6400, .5), 1.75, [.38, .56], 'Orange, unsinkable and very wet.'],
  ['tern', 'Tern Runabout', 'Velluto', 'C', 'runabout', 48000, 1400, 6.2, 2.1, 1.4, 1, 1.0, .95, '#8a4b22', E('V8', 101, 88, 9.5, 5800, .45), 1.3, [.36, .60], 'Varnish, chrome and lake water.'],
  ['skiff', 'Glades Fan', 'Brannock', 'C', 'airboat', 30000, 900, 5.4, 2.3, 2.9, 1, 1.4, .85, '#5fae4b', E('V8', 101, 92, 10, 5600, .5), 2.0, [2.0, 1.5], 'A propeller on a tea tray.'],
  ['manta', 'Manta 38', 'Tidewright', 'B', 'offshore', 160000, 3900, 11.6, 2.7, 1.9, 2, 1.1, 1.05, '#1257c9', E('V8', 108, 101, 9, 6200, .55, .8, { sc: 1 }), 1.35, [.42, .82], 'Two V8s and a very pointy nose.'],
  ['hydra', 'Hydra Foil', 'Pallas', 'A', 'foil', 260000, 1700, 7.8, 2.6, 1.6, 1, .55, 1.25, '#e7f1f5', EV(340, 620, 12000, 70), 3.2, [.40, .80], 'Leaves the water behind, literally.'],
  ['thunder', 'Thunderhead', 'Halcro', 'S', 'hydro', 620000, 1300, 8.2, 4.0, 1.8, 1, .75, 1.2, '#ff2d55', E('V12', 101, 88, 8, 8200, .7, 1.6), .62, [.40, .92], 'Touches the water at three points, sometimes.'],
];
// heli: ..., kg, length, rotor diameter, height, blades, drag, colour, engine, rotor rpm, blurb
const HELIS = [
  ['midge', 'Midge', 'Rotora', 'C', 'bubble', 60000, 620, 8.4, 7.8, 2.6, 2, 1.1, '#e9402f', E('B4', 130, 98.4, 8.5, 2900, .4), 510, 'A fishbowl with ambitions.'],
  ['kestrel', 'Windhover', 'Rotora', 'B', 'light', 180000, 1450, 10.2, 9.8, 3.1, 4, 1.4, '#1f6feb', { type: 'turbine', kw: 480 }, 400, 'Quick, quiet and good at parking.'],
  ['atlas', 'Oxcart', 'Brannock', 'B', 'cargo', 260000, 3600, 14.6, 14.2, 4.2, 4, 3.2, '#f2b233', { type: 'turbine', kw: 1500 }, 300, 'Lifts cars. Has lifted a cow.'],
  ['mantis', 'Mantis X', 'Halcro', 'A', 'stealth', 480000, 2300, 12.2, 11.0, 3.4, 5, 1.5, '#39424e', { type: 'turbine', kw: 1350 }, 380, 'Folded out of dark paper.'],
  ['duster', 'Tandem 2', 'Corvane', 'S', 'coax', 760000, 2500, 11.0, 10.4, 3.9, 6, 1.2, '#f4f4f2', { type: 'turbine', kw: 2200 }, 420, 'Two rotors, one tail fan, no manners.'],
];
// plane: ..., kg, length, wingspan, height, wing area, drag area, colour, engine, reduction, propeller, blurb
const PLANES = [
  ['sparrow', 'Sparrow', 'Corvane', 'D', 'trainer', 40000, 680, 6.6, 8.6, 2.3, 12.5, .42, '#ffd84a', E('B4', 118, 98.4, 8.5, 2900, .4), 1, [1.75, 1.3], 'Forgives almost everything.'],
  ['barnstorm', 'Barnstormer', 'Corvane', 'C', 'biplane', 90000, 780, 6.1, 7.2, 2.6, 15, .62, '#d62839', E('R7', 128, 122, 7.5, 2800, .45, .2), 1, [2.2, 1.8], 'Two wings, because one is showing off.'],
  ['pelican', 'Pelican', 'Tidewright', 'C', 'seaplane', 130000, 1650, 9.2, 12.4, 3.4, 23, .85, '#ffffff', E('R9', 140, 140, 7.5, 2700, .4, .4), 1.5, [2.7, 2.2], 'Lands on whatever is wet.'],
  ['dart', 'Dart 300', 'Corvane', 'B', 'racer', 210000, 640, 6.4, 7.4, 2.0, 9.2, .22, '#0f5bd7', E('B6', 130, 112, 10, 3000, .55, .5), 1, [1.9, 2.3], 'Air-race pylons fear it.'],
  ['squall', 'Squall V', 'Halcro', 'A', 'warbird', 420000, 3400, 9.8, 11.3, 3.4, 22, .42, '#5b6f52', E('V12', 137, 152, 6.5, 3400, .5, 1.6, { sc: 1 }), 2.1, [3.3, 4.2], 'Twenty-seven litres of history that never happened.'],
  ['gannet', 'Gannet Jet', 'Corvane', 'A', 'jet', 560000, 2900, 9.6, 8.2, 3.1, 15.5, .34, '#ff5a36', { type: 'jet', kn: 24 }, 1, null, 'A kettle that wants to be a dart.'],
  ['valkyr', 'Skylance', 'Halcro', 'S', 'delta', 1500000, 5200, 12.8, 7.8, 3.6, 28, .36, '#dfe5ee', { type: 'jet', kn: 78 }, 1, null, 'Mostly engine. The pilot is a guest.'],
];
export const FLEET = [
  ...CARS.map(([id, name, maker, cls, style, price, mass, L, W, H, base, r, tw, drive, cda, grip, color, eng, gears, final, blurb]) => { const t = W / 2 - tw / 2 - .02, rf = style === 'rail' ? .27 : r, tf = style === 'rail' ? .12 : tw * (drive === 'rwd' ? .86 : 1), x = base / 2 + (style === 'rail' ? .7 : 0); return { id, name, maker, kind: 'car', cls, style, price, mass, L, W, H, base, drive, cda, grip, color, eng, gears, final, blurb, wheels: [[x, -t, rf, tf, 1], [x, t, rf, tf, 1], [x - base, -t, r, tw, 0], [x - base, t, r, tw, 0]].map(([x, z, r, w, f]) => ({ x, y: r, z, r, w, front: !!f, drive: drive === 'awd' || (drive === 'fwd') === !!f })) }; }),
  ...BIKES.map(([id, name, maker, cls, style, price, mass, L, base, rf, rr, tw, seat, cda, grip, color, eng, gears, final, blurb]) => ({ id, name, maker, kind: 'bike', cls, style, price, mass, L, W: style === 'cruiser' ? .92 : .78, H: seat + .32, base, seat, drive: 'rwd', cda, grip, color, eng, gears, final, blurb, wheels: [{ x: base * .52, y: rf, z: 0, r: rf, w: tw * .7, front: true, drive: false }, { x: -base * .48, y: rr, z: 0, r: rr, w: tw, front: false, drive: true }] })),
  ...BOATS.map(([id, name, maker, cls, style, price, mass, L, W, H, engines, cda, grip, color, eng, final, prop, blurb]) => ({ id, name, maker, kind: 'boat', cls, style, price, mass, L, W, H, engines, drive: style === 'airboat' ? 'air' : 'prop', cda, grip, color, eng, gears: [1], final, prop, blurb, wheels: [] })),
  ...HELIS.map(([id, name, maker, cls, style, price, mass, L, rotor, H, blades, cda, color, eng, rotorRpm, blurb]) => ({ id, name, maker, kind: 'heli', cls, style, price, mass, L, W: rotor, H, rotor, blades, drive: 'rotor', cda, grip: 1, color, eng, gears: [1], final: 1, rotorRpm, blurb, wheels: [] })),
  ...PLANES.map(([id, name, maker, cls, style, price, mass, L, span, H, wing, cda, color, eng, final, prop, blurb]) => ({ id, name, maker, kind: 'plane', cls, style, price, mass, L, W: span, H, span, wing, drive: prop ? 'airscrew' : 'jet', cda, grip: 1, color, eng, gears: [1], final, prop, blurb, wheels: [] })),
];
export const BY = Object.fromEntries(FLEET.map(s => [s.id, s])), KINDS = ['car', 'bike', 'boat', 'heli', 'plane'], CLASSES = ['D', 'C', 'B', 'A', 'S'];
export const FITS = { car: ['land'], bike: ['land'], boat: ['sea'], heli: ['air'], plane: ['air'] };
export const litres = e => e.type === 'piston' ? Math.PI / 4 * e.b ** 2 * e.s * +e.l.slice(1) / 1e6 : 0;
