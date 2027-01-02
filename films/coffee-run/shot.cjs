/* eslint-disable @typescript-eslint/no-require-imports */
const {start}=require('./lib.cjs');
const phone={viewport:{width:844,height:390},deviceScaleFactor:2,isMobile:true,hasTouch:true};
const sv={car:'Macchiato',gfx:'High',night:true,help:true,best:48210,trip:2,stars:[5,0,0,0,0,0,0,0,0,0],cups:1};
const run=(mode,seed,t,night=true,max)=>async g=>{await g.pg.evaluate(([mode,seed,t,night,max])=>{if(game.S.night!==night)document.getElementById('mood').onclick();game.S.s=120+seed*777;game.choose(mode);game.begin2(seed*97);game.bot=makeBot({max:max||(mode==='endless'?64:50)});const n=Math.round(t*30);for(let i=0;i<n;i++)game.tick(1/30,{place:i>n-250})},[mode,seed,t,night,max])};
const J={
 cover:[{},async g=>{await run('delivery',3,40.7)(g);await g.pg.addStyleTag({content:'body>*:not(#gl){display:none!important}'});await g.pg.evaluate(()=>game.resize())}],
 menu:[{},async()=>{}],
 endless:[{},run('endless',5,28.5)],
 day:[{},run('endless',7,26.7,false)],
 zone:[{},run('delivery',3,41.6)],
 done:[{},run('delivery',3,46)],
 crash:[{},async g=>{await run('endless',5,27)(g);await g.pg.evaluate(()=>{game.bot=()=>{game.keys.add('g');const t=game.traffic.filter(t=>t.live&&t.s>game.S.s).sort((a,b)=>a.s-b.s)[0];game.grab.id='b';game.grab.t=Math.max(-1,Math.min(1,(t.d-game.S.d)*.6-game.S.yaw*4))};let i=0;while(game.S.mode==='run'&&i++<900)game.tick(1/30);for(let i=0;i<10;i++)game.tick(1/30);game.tick(1/30,{draw:true});for(let i=0;i<50;i++)game.tick(1/30)})}],
 garage:[{},async g=>{await g.pg.evaluate(()=>{document.getElementById('gar').onclick()})}],
 pmenu:[phone,async()=>{}],
 pdrive:[phone,run('delivery',3,20.3)],
 pgarage:[phone,async g=>{await g.pg.evaluate(()=>{document.getElementById('gar').onclick()})}],
};
(async()=>{for(const k of process.argv.slice(2)){const[o,f]=J[k];const g=await start({...o,save:sv});await f(g);
 await g.pg.evaluate(()=>{const n=game.S.mode==='garage'?8:3;for(let i=0;i<n;i++)game.tick(1/30,{draw:true})});
 await g.pg.screenshot({path:k+'.png',animations:'disabled'});console.log(k,await g.pg.evaluate(()=>[game.S.mode,game.S.near,game.S.combo,(game.S.v*3.6)|0,game.S.why].join()));await g.end()}})()
