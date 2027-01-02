// closed-loop driver: steers the on-screen wheel, hugs traffic, obeys the delivery zone
window.makeBot=(o={})=>{let tgt=1.95;const G=game,cl=(v,a,b)=>Math.min(b,Math.max(a,v));const max=o.max||60;
 return()=>{const S=G.S;if(S.mode!=='run'){G.grab.id=null;return}
  const L=G.LANES,near=G.traffic.filter(t=>t.live&&!t.on),z=t=>t.s-S.s;
  const head=l=>Math.min(400,...near.filter(t=>(Math.abs(t.d-l)<1.9+t.hw-.6||Math.abs(t.to-l)<1)&&z(t)>-7-t.hl).map(t=>{const g=z(t)-t.hl-2.3;return g<3?0:g/Math.max(1,S.v-t.v)*12}));
  const ord=G.order,zo=ord?ord.s-S.s:1e9;let here=Math.abs(tgt-L[0])<Math.abs(tgt-L[1])?L[0]:L[1],other=here===L[0]?L[1]:L[0];
  if(zo<420){if(head(L[1])>20||Math.abs(S.d-L[1])<1)here=L[1]}else if(head(here)<32&&head(other)>head(here)+10)here=other;
  tgt=here;let d=here;const side=near.filter(t=>Math.abs(z(t))<34&&Math.abs(t.d-here)>2).sort((a,b)=>Math.abs(z(a))-Math.abs(z(b)))[0];
  if(side&&zo>420){const s=Math.sign(side.d-here);d=side.d-s*(side.hw+.95+(o.gap||.62));if(Math.abs(d-here)>1.3)d=here}
  G.grab.id='bot';G.grab.t=cl((d-S.d)*.55-S.yaw*4-S.vy*.1,-1,1);
  const lead=near.filter(t=>Math.abs(t.d-S.d)<t.hw+1.1&&z(t)>0).sort((a,b)=>z(a)-z(b))[0];
  let want=max;if(lead){const g=z(lead)-lead.hl-2.3;if(g<(S.v-lead.v)**2/14+6&&g<60)want=lead.v-1}
  if(zo<330)want=Math.min(want,Math.sqrt(20.5**2+2*6*Math.max(0,zo-50)));
  G.keys.clear();if(S.v<want)G.keys.add('g');else if(S.v>want+1.5)G.keys.add('b')}};
