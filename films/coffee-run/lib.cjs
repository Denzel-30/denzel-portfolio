/* eslint-disable @typescript-eslint/no-require-imports */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
// COFFEE_RUN: a checkout of Denzel-30/Coffee-run
const ROOT=path.join(process.env.COFFEE_RUN||'../../../coffee-run','public');
const T={html:'text/html',js:'text/javascript',webp:'image/webp',png:'image/png',woff2:'font/woff2',glb:'application/octet-stream'};
exports.start=async(opt={})=>{
 const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);
  if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
  let b=fs.readFileSync(f);if(p==='/index.html')b=b.toString().replace('window.game={',`window.game={R:{a:1,b:7},tick(dt,o={}){held=true;const real=Math.random,mk=k=>()=>{let t=game.R[k]=(game.R[k]+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
 if(S.mode==='garage'){garage.tick(dt);return}if(S.mode==='dead')S.deadT+=dt;
 Math.random=mk('a');for(let i=0;i<2;i++){game.bot?.();step(dt/2)}Math.random=mk('b');
 if(o.place!==false||o.draw){stream(S.s,true);if(S.mode==='dead'&&!shot&&S.deadT>.3&&o.draw)snap();place(dt)}
 if(o.draw){draw();coffee(dt);hud(dt)}Math.random=real},begin2(seed){game.R={a:seed,b:7};const real=Math.random;let t0=seed;Math.random=()=>{t0=(t0*16807+11)%2147483647;return t0/2147483647};begin();Math.random=real},LANES,abs,hold(v){held=v},keys,resize,setPaint,drive1,garage,get order(){return order},`);
  r.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});r.end(b)}).listen(0);
 const url='http://localhost:'+srv.address().port+'/';
 const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const cx=await br.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:1,...opt});
 const pg=await cx.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
 if(opt.save)await pg.addInitScript(s=>localStorage.setItem('golden-hour-run',s),JSON.stringify(opt.save));
 await pg.goto(url);await pg.waitForFunction(()=>window.game&&document.getElementById('load').hidden,null,{timeout:150000});
 await pg.evaluate(()=>game.hold(true));await pg.addScriptTag({content:fs.readFileSync(__dirname+'/bot.js','utf8')});
 return{pg,br,end:async()=>{await br.close();srv.close()}}};
