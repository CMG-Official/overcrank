export default [
 ['h1','g.open({course:"blossom",s:900,v:62,t:{nitroOn:1,needle:.7,nitro:.6},rivals:[["fjord",14,-2,"Nadia"]],o:{rpm:7400}}); return await g.run(.3)'],
 ['h2','g.open({course:"summit",s:500,v:80,id:"valkyr",alt:90,cam:[-19,4,3],rings:[{x:-2000,y:200,z:-500,done:false}]}); return await g.run(.3)'],
 ['writes','g.open({course:"blossom",s:900,v:30,rivals:[["fjord",14,-2,"Nadia"]]}); let n=0; const m=new MutationObserver(l=>n+=l.length); m.observe($(".hud"),{subtree:true,childList:true,characterData:true,attributes:true}); for(let i=0;i<120;i++) g.step(1/60); await w(50); m.disconnect(); const N=6000,t=performance.now(); for(let i=0;i<N;i++) g.hud.frame(1/60); return {changesPerFrame:n/120, scriptMsPerFrame:(performance.now()-t)/N}',1],
];
