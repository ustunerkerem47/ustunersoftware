// Sokaktaki insanlar: yol kenarında yürür, durur, telefona bakar, araçtan kaçar.
const hyp=Math.hypot,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function create(X){const{W}=X,KEYS=['y0','y1','y2','y3','y4','y5','y6','y7','y0','y4'],L=[];let T0=0,sayT=0,on=true;
 const place=(a,near)=>{const[x,z]=X.pos(),S=W.spots;for(let t=0;t<26;t++){const i=Math.random()*S.length|0;let j=i,q=S[i],d=hyp(q.x-x,q.z-z);
   // rastgele nokta uzaktaysa çevreden seç
   if(d>95||d<(near?8:30)){const n=W.nearRoad(x+(Math.random()-.5)*150,z+(Math.random()-.5)*150);if(!n)continue;q=n;j=S.indexOf(n);d=hyp(q.x-x,q.z-z);if(d>100||d<(near?6:26))continue}
   if(q.k===2)continue;const s=Math.random()<.5?1:-1,o=q.w/2+.9;a.i=j;a.s=s;a.dir=Math.random()<.5?1:-1;const px=q.x+q.tz*s*o,pz=q.z-q.tx*s*o;if(W.push(px,pz,.35))continue;if(L.some(b=>b!==a&&b.on&&hyp(b.x-px,b.z-pz)<4))continue;a.p.g.rotation.set(0,0,0);Object.assign(a,{vur:null,x:px,z:pz,on:true,w:0,run:0,yaw:Math.atan2(q.tx,q.tz)+(a.dir<0?Math.PI:0),sp:1.15+Math.random()*.4});a.p.g.visible=true;a.p.act=null;return}a.on=false;a.p.g.visible=false};
 for(let i=0;i<X.n;i++){const p=X.person(KEYS[i]);p.g.visible=false;L.push({p,on:false,x:0,z:0,yaw:0,i:0})}
 const hide=()=>L.forEach(a=>{a.on=false;a.vur=null;a.p.g.visible=false});
 return{L,hide,kork(x,z,f){for(const a of L)if(a.on&&!a.vur){const dx=a.x-x,dz=a.z-z,d=hyp(dx,dz);if(d<17&&(dx*Math.sin(f)+dz*Math.cos(f))>-2){const s=Math.sign(dx*Math.cos(f)-dz*Math.sin(f))||1;a.run=1;a.ex=Math.cos(f)*s;a.ez=-Math.sin(f)*s}}},set(v){on=v;if(!v)hide()},tick(dt){if(!on)return;const[x,z]=X.pos();if((T0-=dt)<0){T0=.5;let k=0;for(const a of L){const d=hyp(a.x-x,a.z-z);if((!a.on||d>115)&&k++<2)place(a,!a.once),a.once=true}}
  const c=X.car(),v=X.mode()==='car'?c.v.length():0;sayT-=dt;
  for(const a of L){if(!a.on)continue;const S=W.spots,q=S[a.i];
   // yaklaşan araçtan kaç
   if(v>3){const dx=a.x-c.p.x,dz=a.z-c.p.z,d=hyp(dx,dz),f=(dx*c.v.x+dz*c.v.z)/v;if(d<4+v*.7&&f>-.5&&Math.abs(dx*c.v.z-dz*c.v.x)/v<2.2){const sd=Math.sign(dx*c.v.z-dz*c.v.x)||1;a.run=.7;a.ex=c.v.z/v*sd;a.ez=-c.v.x/v*sd}}
   if(!a.vur){const f=X.yaw(c),dx=a.x-c.p.x,dz=a.z-c.p.z,l=dx*Math.sin(f)+dz*Math.cos(f)-c.c.zc,w=dx*Math.cos(f)-dz*Math.sin(f),k=(c.v.x*Math.sin(f)+c.v.z*Math.cos(f));if(Math.abs(l)<c.c.len/2+.3&&Math.abs(w)<c.c.w/2+.25){if(v>3.4){a.vur={t:0,y:0,vx:c.v.x*.62+(Math.random()-.5),vz:c.v.z*.62+(Math.random()-.5),vy:1.6+Math.min(3.4,v*.2),d:Math.random()<.5?1:-1};a.p.act=null;a.p.v=0;a.run=0;a.w=0;c.v.multiplyScalar(.93);X.carpti(a,v,L.filter(b=>b!==a&&b.on&&hyp(b.x-a.x,b.z-a.z)<38).length)}else{const s=Math.sign(w||1)*(c.c.w/2+.36)-w;a.x+=Math.cos(f)*s;a.z-=Math.sin(f)*s;if(sayT<0){sayT=6;X.say(['"Yavaş ol be!"','"Ehliyeti nereden aldın?"','"Oğlum önüne bak!"'][Math.random()*3|0],2)}}}}
   if(a.vur){const u=a.vur,g=a.p.g;u.t+=dt;u.y=Math.max(0,u.y+u.vy*dt);u.vy-=9.8*dt;if(u.y<=0&&u.vy<0){u.vy*=-.22;u.vx*=Math.exp(-dt*7);u.vz*=Math.exp(-dt*7);if(Math.abs(u.vy)<.5)u.vy=0}a.x+=u.vx*dt;a.z+=u.vz*dt;const h=W.push(a.x,a.z,.35,true);if(h){a.x+=h.x*h.d;a.z+=h.z*h.d}const k=u.t<4.6?Math.min(1,u.t*3.2):Math.max(0,1-(u.t-4.6)/1.1);g.rotation.set(-1.5*k*u.d,a.yaw,0,'YXZ');g.position.set(a.x,W.height(a.x,a.z)+.02+u.y+.14*k,a.z);a.p.v=0;if(u.t>5.8){a.vur=null;g.rotation.set(0,a.yaw,0);a.run=5;const d=hyp(a.x-c.p.x,a.z-c.p.z)||1;a.ex=(a.x-c.p.x)/d;a.ez=(a.z-c.p.z)/d}continue}
   let vx=0,sp=0;if(a.run>0){a.run-=dt;a.yaw+=wrap(Math.atan2(a.ex,a.ez)-a.yaw)*Math.min(1,dt*14);sp=4.6;a.w=0;a.p.act=null}
   else if(a.w>0){if((a.w-=dt)<=0)a.p.act=null}
   else{let n=S[a.i+a.dir];if(!n||hyp(n.x-q.x,n.z-q.z)>6||n.k===2){a.dir*=-1;n=q}const o=n.w/2+.9,tx=n.x+n.tz*a.s*o,tz=n.z-n.tx*a.s*o,d=hyp(tx-a.x,tz-a.z);if(d<1.1||n===q){if(n!==q)a.i+=a.dir;if(Math.random()<.02){a.w=4+Math.random()*6;a.p.act=['mesaj','telefon','dur2','dur'][Math.random()*4|0]}}a.yaw+=wrap(Math.atan2(tx-a.x,tz-a.z)-a.yaw)*Math.min(1,dt*4);sp=a.sp}
   if(sp){a.x+=Math.sin(a.yaw)*sp*dt;a.z+=Math.cos(a.yaw)*sp*dt;const h=W.push(a.x,a.z,.3);if(h){a.x+=h.x*h.d;a.z+=h.z*h.d;if((a.st=(a.st||0)+dt)>2.5){a.st=0;a.dir*=-1}}else a.st=0}
   a.p.v=sp;const g=a.p.g;g.position.set(a.x,W.height(a.x,a.z)+.02,a.z);g.rotation.y=a.yaw}}}}
