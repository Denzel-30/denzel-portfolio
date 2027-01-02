/* eslint-disable @typescript-eslint/no-require-imports */
// scene.cjs <siteDir> <threeDir> <out prefix> <six|car>: stills of an early scene, three.js served from npm
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [dir,three,out,kind]=process.argv.slice(2);
const T={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.glb':'model/gltf-binary'};
const send=(r,f)=>{if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];send(r,path.join(dir,u==='/'?'index.html':path.basename(u)))}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log('C',m.text()));
 await p.route('https://cdn.jsdelivr.net/**',rt=>{const m=rt.request().url().match(/three@[\d.]+\/(.*)/);rt.fulfill({path:path.join(three,m[1]),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}})});
 const o='http://localhost:'+srv.address().port+'/';p.setDefaultTimeout(280000);
 if(kind==='six'){await p.goto(o);await p.waitForFunction(()=>window.game,null,{timeout:280000});
  await p.addStyleTag({content:'.hud{display:none!important}'});
  for(const n of[0,2,6]){const u=await p.evaluate(n=>{game.S.dist=0;game.S.hit=0;game.show(n,n?0:6);return document.getElementById('gl').toDataURL('image/png')},n);fs.writeFileSync(`${out}-${n}.png`,Buffer.from(u.split(',')[1],'base64'));console.log('shot',n)}}
 else for(const m of['golden','night']){await p.goto(o+'?q=0'+(m==='night'?'&night':''));await p.waitForFunction(()=>document.documentElement.dataset.ready,null,{timeout:280000});
  await p.addStyleTag({content:'header,#dock,#load{display:none!important}'});await p.waitForTimeout(9000);await p.screenshot({path:`${out}-${m}.png`,timeout:280000});console.log('shot',m)}
 await b.close();srv.close()});
