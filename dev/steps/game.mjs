// whole game: menu, garage, workshop, one race of each kind, results. Races are fast-forwarded with g.skip().
const race = (id, car, sec, extra = '') => `const {COURSES}=await import('/js/land.js');const {Bot}=await import('/js/race.js');g.choose('${car}');await g.start(COURSES.find(c=>c.id==='${id}'),{mode:'race',laps:2});g.auto=new Bot(g.race.me,g.race,.8);const r=g.skip(${sec});${extra};await w(3500);return r`;
export default [
  ['home', 'await w(4000);return document.body.innerText.slice(0,200)'],
  ['garage', 'g.ui.garage?.();await w(9000);return g.ui.page'],
  ['bench', 'g.workshop();await w(3000);return document.querySelector("#bench")?.innerText.slice(0,200)'],
  ['benchoff', 'g.closeBench();await w(800);return g.mode', 1],
  ['car', race('blossom', 'pip', 22)],
  ['carcock', 'g.skip(5);const {save}=await import("/js/save.js");save.set.view=2;g.snap=true;await w(3000);return g.race.me.speed'],
  ['v0', 'const {save}=await import("/js/save.js");save.set.view=0;return 1', 1],
  ['bike', race('cedar', 'wasp', 20)],
  ['boat', race('bay', 'skipper', 20)],
  ['heli', race('skyline', 'midge', 18)],
  ['plane', race('summit', 'sparrow', 18)],
  ['results', 'g.finish();await w(1500);return document.querySelector("#ui").innerText.slice(0,300)'],
];
