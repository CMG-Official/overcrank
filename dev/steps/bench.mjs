export default [
  ['open', 'await w(900); return g.b.probs.map(p=>p.level+": "+p.text)'],
  ['start', 'click(".bn-start"); const r=[g.run(.9)]; await w(400); return r'],
  ['running', 'const r=[g.run(4)]; g.thr(.6); r.push(g.run(3)); await w(700); return r'],
  ['engine', 'g.b.do_hideSeq(); g.tapAt(g.mid("engine")); await w(800); return g.b.sel'],
  ['drag', 'const m=g.b.bp.parts.find(p=>p.t==="coil"); g.b.unlink(g.b.bp.links.findIndex(l=>l.a[0]==="coil"&&l.a[1]==="out")); g.b.board.show("coil",null,1.1); await w(600); g.still(); await w(100); g.drag(g.port("coil","out"), g.port("engine","fuel"), {keep:1}); await w(500); const t=document.querySelector(".bn-tip").textContent; return [t]'],
  ['dead', 'const c=g.b.board.c; g.fire(c,"pointerup",...g.port("engine","fuel")); const r=g.run(4); g.b.do_tab("check"); await w(900); return [r, document.querySelector(".bn-toast").textContent, g.b.allProbs().slice(0,2).map(p=>p.text)]'],
  ['fixed', 'g.drag(g.port("coil","out"), g.port("engine","spark")); await w(200); if(!g.b.keyOn) click(".bn-start"); const r=g.run(6); await w(700); return [r, g.b.probs.length]'],
  ['gears', 'g.b.board.fit(false); g.tapAt(g.mid("gearbox")); await w(300); g.thr(.7); const r=g.run(5); await w(900); return r'],
  ['code', 'click("[data-tab=code]"); await w(300); const t=g.b.ta; t.value=t.value.replace("coil on","coyl on"); t.dispatchEvent(new Event("input",{bubbles:true})); await w(700); return document.querySelector(".bn-err").textContent'],
  ['dyno', 'g.b.do_undo(); const e=g.b.board.part("engine"); g.b.edit("x",()=>{e.p.bore=92;e.p.redline=8600}); click("[data-tab=dyno]"); await w(2200); return document.querySelector(".bn-tab").innerText.replace(/\\s+/g," ")'],
  ['steps', 'g.b.do_steps(); await w(1200); return 1'],
];
