const a = 'await w(2600); return window.__game.info().v', S = (p, o) => `g.show(['${p}'],{cockpit:1,state:{t:{nitro:.6},p:null},${o || ''}}); window.__game.cock=1; await w(3200); return window.__game.info().calls`;
export default [
  ['c1', `g.show(['aquila','oracle'],{cols:2,gx:5.2,h:.14}); ${a}`],
  ['c2', `g.show(['fjord','lemure'],{cols:2,gx:5.2,h:.14,a:2.4}); ${a}`],
  ['c3', `g.show(['pip','tango','mochi','dune','kanzashi','fjord','hammer','ostra','mule','ibex','halfpipe','corsaro'],{cols:4,low:1,h:.25}); ${a}`],
  ['h1', `g.show(['kestrel','atlas'],{cols:2,gx:12,h:.1,up:6,state:{t:{}}}); ${a}`],
  ['p1', `g.show(['sparrow','squall'],{cols:2,gx:12,h:.1,up:5,state:{t:{}}}); ${a}`],
  ['i1', S('katabatic')], ['i2', S('trail')], ['i3', S('skipper', 'sea:1')], ['i4', S('kestrel', 'up:8')], ['i5', S('sparrow', 'up:8')], ['i6', S('mule')], ['i7', S('valkyr', 'up:8')], ['i8', S('tern', 'sea:1')],
  ['n1', `await g.sky('neon'); window.__game.cock=0; window.__game.night=1; g.show(['kanzashi','scorch'],{cols:2,gx:5.2,h:.14,night:1}); ${a}`],
  ['n2', `g.show(['strada','vesper'],{cols:2,gx:5.2,h:.14,a:2.5,night:1}); ${a}`],
];
