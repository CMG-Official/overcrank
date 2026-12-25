// real speed, real clicks and keys, on this server
const go = (car, id) => `const {COURSES}=await import('/js/land.js');g.choose('${car}');await g.start(COURSES.find(c=>c.id==='${id}'),{mode:'race',laps:1});const {Bot}=await import('/js/race.js');g.auto=new Bot(g.race.me,g.race,.8);g.skip(9);key('KeyW',1);let a=performance.now(),k=0;while(performance.now()-a<4000){await new Promise(r=>requestAnimationFrame(r));k++}key('KeyW',0);return {ms:+((performance.now()-a)/k).toFixed(1),kmh:Math.round(g.race.me.speed*3.6),lv:g.ad?.lv}`;
export default [
  ['menu', 'await w(3500);return g.info()'],
  ['garage', 'click("[data-a=garage]");await w(5000);return 1'],
  ['pick', 'click("[data-a=leave]");await w(300);click("[data-a=courses]");await w(800);return $(".go").innerText'],
  ['drive', 'click("[data-a=start]");for(let i=0;i<200&&g.mode!=="race";i++)await w(100);const t0=g.race.phase;key("KeyW",1);await w(6500);key("KeyD",1);await w(300);key("KeyD",0);key("ShiftLeft",1);await w(1200);const me=g.race.me;return {t0,phase:g.race.phase,kmh:Math.round(me.speed*3.6),pos:me.r.pos,lat:+me.loc.lat.toFixed(1),nitro:me.t.nitro}'],
  ['drift', 'key("ShiftLeft",0);key("Space",1);key("KeyA",1);await w(700);const d=g.race.me.t.drift;key("Space",0);key("KeyA",0);return d'],
  ['cockpit', 'tap("KeyC");await w(300);tap("KeyC");await w(1500);key("KeyW",0);return (await import("/js/save.js")).save.set.view'],
  ['pause', 'tap("Escape");await w(700);const a=g.race.clock;await w(500);return [g.mode,g.race.clock===a]'],
  ['after', 'click("[data-a=resume]");await w(200);await tap("KeyC");await tap("KeyC");const {Bot}=await import("/js/race.js");g.auto=new Bot(g.race.me,g.race,.9);for(let i=0;i<30&&!g.race.me.r.done;i++)g.skip(10);await w(4500);return [g.mode,$("#ui").innerText.slice(0,300)]'],
  ['next', 'click("[data-a=next]");await w(1500);return [g.mode,g.ui.page,g.ui.course.id]'],
  ['cedar', go('trail', 'cedar')], ['neon', go('kanzashi', 'neon')], ['boat', go('tern', 'storm')], ['heli', go('kestrel', 'threader')], ['plane', go('squall', 'summit')],
  ['save', 'await w(400);const s=JSON.parse(localStorage["overcrank.v1"]);return [s.credits,s.now,s.best]', 1],
];
