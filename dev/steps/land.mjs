const race = (id, car, sec, o = "mode:'race',laps:1", extra = '') => `const {COURSES}=await import('/js/land.js');const {Bot}=await import('/js/race.js');g.choose('${car}');await g.start(COURSES.find(c=>c.id==='${id}'),{${o}});g.auto=new Bot(g.race.me,g.race,.8);const r=g.skip(${sec});${extra};await w(3500);return r`;
export default [
  ['menu', 'await w(3000);return 1'], ['courses', 'g.ui.courses("land");await w(500)'],
  ['cedar', race('cedar', 'tango', 16)], ['neon', race('neon', 'pip', 14)], ['mesa', race('mesa', 'tango', 18)], ['crater', race('crater', 'pip', 30)],
  ['drag', race('strip', 'tango', 11, "mode:'drag',laps:1")], ['grid', race('blossom', 'pip', 1.5)],
  ['finish', 'for(let i=0;i<20&&!g.race.me.r.done;i++)g.skip(10);const t=g.race.me.r.time;await w(9000);return [t,document.querySelector("#ui").innerText.slice(0,400),g.mode]'],
];
