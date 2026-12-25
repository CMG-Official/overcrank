export default [
  ['e1', 'g.open("oracle"); await w(400); const t=performance.now(); g.b.board.plan(); const p=performance.now()-t; click(".bn-start"); g.run(4); g.thr(.7); g.run(3); g.tapAt(g.mid("gearbox")); await w(600); const o=[...document.querySelectorAll(".bn-run>*")].filter(e=>!e.hidden&&e.offsetWidth).map(e=>{const r=e.getBoundingClientRect(),q=e.parentNode.getBoundingClientRect();return [e.className,Math.round(r.left-q.left),Math.round(q.right-r.right)]}); return [Math.round(p),o]'],
  ['e2', 'g.open("marlin"); const t=performance.now(); g.b.board.plan(); const p=performance.now()-t; g.b.do_steps(); await w(800); g.still(); await w(200); return Math.round(p)'],
  ['e3', 'g.b.do_skip(); g.open("mochi"); click("[data-tab=code]"); await w(100); click(".bn-start"); for(let i=0;i<34;i++) g.b.advance(1/60+1e-6); g.b.watch(); g.b.gauges(); g.b.watch(); g.b.advance=()=>{}; g.b.board.dirty=true; await w(100); return g.b.line'],
  ['e5', 'delete g.b.advance; g.b.do_hideSeq(); g.b.board.show("engine",null,1.15); g.run(3); g.thr(.5); g.run(2); await w(600); g.still(); await w(200); return 1'],
  ['e4', 'g.b.do_help(); await w(300); return 1'],
];
