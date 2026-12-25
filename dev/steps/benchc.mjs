const T = '{type:"touch"}';
export default [
  ['p1', 'g.open("mochi"); await w(500); g.still(); await w(300); return document.documentElement.scrollWidth'],
  ['p2', `const z=g.b.board.v.z,c=g.b.board.c,f=(t,id,x)=>g.fire(c,t,x,400,{id,type:"touch"}); f("pointerdown",1,150);f("pointerdown",2,210);f("pointermove",1,120);f("pointermove",2,240);f("pointerup",1,120);f("pointerup",2,240); const big=g.b.board.v.z/z; click("[data-do=fit]"); await w(600); g.still(); g.tapAt(g.mid("gearbox"),${T}); await w(700); g.still(); await w(300); return [big,g.b.sel, g.b.board.v.z]`],
  ['p3', 'click("[data-sheet=run]"); await w(300); click(".bn-start"); const r=[g.run(6)]; g.thr(.5); r.push(g.run(2)); await w(600); return r'],
  ['p4', 'click("[data-sheet=parts]"); await w(500); const i=document.querySelector(".bn-find input"); i.value="gear"; i.dispatchEvent(new Event("input",{bubbles:true})); await w(400); return document.querySelectorAll(".bn-card").length'],
  ['p5', 'click(".bn-card[data-t=gearpair]"); await w(700); g.still(); await w(400); return [g.b.sel, document.querySelector(".bn-toast").textContent]'],
  ['p6', 'click("[data-sheet=check]"); await w(600); return g.b.allProbs().map(p=>p.text)'],
  ['p7', 'g.b.do_undo(); click("[data-sheet=code]"); await w(600); return 1'],
  ['p8', 'click("[data-sheet=dyno]"); await w(1900); return 1'],
  ['p9', 'g.b.do_sheet(""); g.b.do_steps(); await w(900); g.still(); await w(300); return 1'],
  ['p10', 'g.b.do_skip(); g.open("mochi"); g.b.unlink(g.b.bp.links.findIndex(l=>l.a[0]==="coil"&&l.a[1]==="out")); g.b.do_sheet(""); await w(300); const n=g.b.bp.links.length; g.drag(g.port("coil","out"),g.port("engine","spark"),{type:"touch",keep:1}); await w(300); const q=[...g.port("engine","spark")], tip=document.querySelector(".bn-tip").textContent; return [n,tip]'],
  ['p11', 'const n=g.b.bp.links.length; g.fire(g.b.board.c,"pointerup",...g.port("engine","spark"),{type:"touch"}); await w(100); const ok=g.b.bp.links.length===n+1; g.b.pick({part:"chip"},true); g.b.do_remove(); click("[data-do=save]"); await w(300); return [ok, document.querySelector(".bn-ask").innerText]'],
  ['p12', 'g.b.shut(); g.b.do_undo(); g.b.pick(null); g.b.do_sheet("run"); g.b.do_key(); g.run(3); g.thr(.6); g.run(3); g.b.do_hideSeq(); await w(500); return document.querySelector(".bn-run").scrollWidth-document.querySelector(".bn-run").clientWidth'],
];
