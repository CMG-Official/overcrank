// what costs the time: switch one thing off, measure the average frame, switch it on again
const M = `const G=g.g;const m=async(n,off,on)=>{off?.();await w(500);let a=performance.now(),k=0;while(performance.now()-a<1800){await new Promise(r=>requestAnimationFrame(r));k++}out[n]=+((performance.now()-a)/k).toFixed(1);on?.()};const out={};const vis=(n,o)=>m(n,()=>o.visible=false,()=>o.visible=true);
await m('all');await vis('-near',G.flora.near);await vis('-far',G.flora.far);await vis('-grass',G.grass.group);await vis('-ground',G.ter.mesh);await vis('-road',G.roads);await vis('-props',G.props.group);await vis('-sky',G.sky.mesh);await vis('-sea',G.sea.mesh);
const sh=G.shadows;await m('-shadows',()=>G.shadows=()=>{},()=>{delete G.shadows});const run=G.post.run;await m('-post',()=>G.post.run=()=>{},()=>{delete G.post.run});
await m('half px',()=>{G.scale=.7;G.size()},()=>{G.scale=1;G.size()});
const s=G.q.msaa;await m('msaa0',()=>{G.post.q={...G.q,msaa:0};G.W=0;G.size()},()=>{G.post.q=G.q;G.W=0;G.size()});await m('all2');return out;`;
export default [['cedar', 'await g.sky("rain");g.at("cedar",500,2.2);await w(1500);' + M], ['blossom', 'await g.sky("spring");g.at("blossom",700,2.2);await w(1500);' + M]];
