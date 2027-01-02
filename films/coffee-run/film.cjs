/* eslint-disable @typescript-eslint/no-require-imports */
// film.cjs <segment>: draws one segment of the film frame by frame, on a fixed 30 fps clock
const {start}=require('./lib.cjs'),fs=require('fs');
const SEG={a:{menu:true,len:2.3},b:{from:14.7,len:5.7},c:{from:38.9,len:6.3}};
(async()=>{const k=process.argv[2],s=SEG[k],dir='frames/'+k;fs.mkdirSync(dir,{recursive:true});
const g=await start({viewport:{width:1280,height:800},save:{car:'Macchiato',gfx:'High',night:true,help:true,best:0,trip:2,stars:[5,0,0,0,0,0,0,0,0,0],cups:1}});
if(s.menu)await g.pg.addStyleTag({content:'body>*:not(#gl){display:none!important}'});
await g.pg.evaluate(([s])=>{if(s.menu){for(let i=0;i<90;i++)game.tick(1/30)}else{game.S.s=120+3*777;game.choose('delivery');game.begin2(3*97);game.bot=makeBot({max:50});const n=Math.round(s.from*30);for(let i=0;i<n;i++)game.tick(1/30,{place:i>n-250})}},[s]);
const n=Math.round(s.len*30);for(let i=0;i<n;i++){await g.pg.evaluate(()=>{game.tick(1/30,{draw:true});
 // CSS and pop-up animations follow the film's clock too
 for(const a of document.getAnimations()){a.pause();a.t=(a.t||0)+1000/30;const e=a.effect.getComputedTiming().endTime;if(a.t>=e)a.finish();else a.currentTime=a.t}});
 await g.pg.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:96})}
console.log('done',k);await g.end()})()
