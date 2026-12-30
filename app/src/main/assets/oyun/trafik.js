// Hareketli trafik. Araçlar yol ağını izler, öndekine, oyuncuya ve yayalara göre yavaşlar, çarpılınca savrulup durur.
import * as T from './three.module.min.js';
import {CARS} from './physics.js';
import {trafikTir} from './agir.js';
const hyp=Math.hypot,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),R=Math.random;
const TUR=[['sedan',.2],['hatch',.18],['kombi',.16],['cift',.1],['makam',.08],['eski',.1],['dolmus',.06],['pikap',.05],['tir',.06],['otobus',.045],['ambulans',.02],['konsept',.012]],RENK=['#9aa1a6','#f1f1ed','#2a2e33','#2a4a78','#a3262d','#c9b78c'];
const TIR={len:12.4,w:2.5,zc:0,h:3.8,agir:1};
export const tirParca=trafikTir;
export const tirMat=()=>new T.MeshLambertMaterial({vertexColors:true});
export function create(X){const{W,sc,eco:E,n:MAX}=X,L=[],dyn=W.dyn;let gece=0,on=true,yT=0,sesT=0;
 // çizim: her tür tek seferde çizilir. Matrisler yakındaki bir merkeze göre yazılır, uzakta titremesin
 const PM={},O=new T.Object3D,Q=new T.Quaternion,UP=new T.Vector3(0,1,0),C=new T.Color,org=new T.Vector3;
 const parca=id=>PM[id]??=(id==='tir'?[[tirParca(),tirMat(),true]]:X.parkedParts(id)).map(([g,m,t])=>{const i=new T.InstancedMesh(g,m,MAX);i.frustumCulled=false;i.count=0;if(t)i.setColorAt(0,C.set('#fff'));i.tint=t;sc.add(i);return i});
 const lam=(()=>{const P=[],K=[],I=[];const q=(x,y,z,w,h,c,yer)=>{const o=P.length/3;if(yer)P.push(x-w*.35,y,z,x+w*.35,y,z,x+w,y,z+h,x-w,y,z+h);else P.push(x-w,y-h,z,x+w,y-h,z,x+w,y+h,z,x-w,y+h,z);for(let i=0;i<4;i++)K.push(...(yer&&i>1?[0,0,0]:c));I.push(o,o+1,o+2,o,o+2,o+3)};for(const e of[-.62,.62]){q(e,.68,1.02,.2,.13,[1,.95,.75]);q(e,.72,-1.02,.17,.09,[.9,.03,.04])}q(0,.1,1.3,1.3,3.6,[.3,.27,.19],1);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),MAX);m.frustumCulled=false;m.count=0;sc.add(m);return m})();
 const gen=n=>E.rw[E.road[n]]||6,uy=n=>!E.shut[n]&&!E.dar[n]&&gen(n)>=6.4;
 const serit=(w,k)=>w>12?(k?w*.385:w*.17):w*.25;
 // yolu ileri doğru uzat
 function uzat(c){while(c.len-c.t<70){const p=c.p,m=p.length,n=p[m-1],o=p[m-2];let b=null,bw=0;const a0=Math.atan2(E.gx[n]-E.gx[o],E.gz[n]-E.gz[o]);for(const[v]of E.ad[n]){if(v===o||!uy(v))continue;const a=Math.abs(wrap(Math.atan2(E.gx[v]-E.gx[n],E.gz[v]-E.gz[n])-a0));if(a>2.1)continue;const w=(Math.exp(-a*2.4)+(gen(v)>12?.3:0))*(.25+R());if(w>bw){bw=w;b=v}}if(b===null){c.son=true;return}p.push(b);const l=hyp(E.gx[b]-E.gx[n],E.gz[b]-E.gz[n]);c.cum.push(c.len+=l)}
  while(c.p.length>6&&c.cum[2]<c.t-12){c.p.shift();c.cum.shift()}}
 const nk=(c,t)=>{const u=c.cum;let i=1;while(i<u.length-1&&u[i]<t)i++;const a=c.p[i-1],b=c.p[i],l=u[i]-u[i-1]||1,f=(t-u[i-1])/l,dx=(E.gx[b]-E.gx[a])/l,dz=(E.gz[b]-E.gz[a])/l,wa=gen(a),wb=gen(b),o=serit(wa,c.k)*(1-clamp(f,0,1))+serit(wb,c.k)*clamp(f,0,1)+c.kay;return[E.gx[a]+dx*l*f-dz*o,E.gz[a]+dz*l*f+dx*o,Math.min(wa,wb),dx,dz]};
 function koy(c,uz){const[x,z]=X.pos(),hiz=X.mode()==='car'?X.car().v:null,sp=hiz?hiz.length():0;for(let i=0;i<14;i++){let a=R()*6.283;if(sp>8&&R()<.75)a=Math.atan2(hiz.x,hiz.z)+(R()-.5)*.8;const d=uz?70+R()*230:(sp>16?330:150)+R()*170,[n,e]=E.net(x+Math.sin(a)*d,z+Math.cos(a)*d);if(n<0||e>50||!uy(n)||!E.ad[n].length)continue;const g=E.ad[n].filter(q=>uy(q[0]));if(!g.length)continue;const m=g[R()*g.length|0][0],w=gen(n);if(w<8&&R()<.5)continue;
   let t=0,r=R();while(t<TUR.length-1&&r>TUR[t][1])r-=TUR[t++][1];let id=TUR[t][0];if((id==='tir'||id==='otobus')&&w<12)id='kombi';if((id==='otobus'||id==='ambulans'||id==='konsept')&&!X.hazir(id))id='sedan';if(id==='dolmus'&&W.uzak.disarida(x,z)&&w>12&&R()<.6)id='sedan';const q=id==='tir'?TIR:X.agirlar[id]||CARS[id],s=c;Object.assign(s,{id,q,p:[n,m],cum:[0,hyp(E.gx[m]-E.gx[n],E.gz[m]-E.gz[n])],t:3,k:q.agir?1:R()<.55?1:0,kay:0,v:6,hz:id==='ambulans'?1.25:id==='konsept'?1.3:q.agir?.78:.86+R()*.34,son:false,vur:0,ox:0,oz:0,oa:0,bek:0,renk:id==='eski'?['#b3222b','#f1f1ed','#d8c79a','#3f6b8c'][R()*4|0]:id==='ambulans'?'#ffffff':id==='otobus'?['#ffffff','#ffffff','#e6eef8','#f6e3dc'][R()*4|0]:id==='tir'?['#f4f4f0','#c8202e','#1d5fa8','#e0a31f'][R()*4|0]:RENK[Math.min(5,R()*R()*8|0)],hw:q.w/2,hl:q.len/2});s.len=s.cum[1];uzat(s);if(s.len<30)continue;const[X0,Z0,,dx,dz]=nk(s,3);if(L.some(o=>o!==s&&o.on&&hyp(o.x-X0,o.z-Z0)<16)||hyp(X0-x,Z0-z)<(uz?35:90))continue;s.x=X0;s.z=Z0;s.a=Math.atan2(dx,dz);s.v=hedefHiz(s,gen(n))*.9;s.on=true;return true}return false}
 const hedefHiz=(c,w)=>(w>12?(W.uzak.disarida(c.x,c.z)&&!/^[^ ]+$/.test(yerC(c))?27:14):w>8.5?9.5:6.5)*c.hz;
 const yerC=c=>{if(!(c.yT>0)){c.yT=1.2;c.yr=W.uzak.disarida(c.x,c.z)?W.uzak.yerAdi(c.x,c.z):'-'}return c.yr};
 for(let i=0;i<MAX;i++)L.push({on:false});
 function tick(dt){if(!on){dyn.length=0;dyn.push(...W.ekDyn,...X.birak());return}const[px,pz]=X.pos(),pc=X.car(),drv=X.mode()==='car',f=X.yaw(pc),pv=pc.v.length();sesT-=dt;
  if((yT-=dt)<0){yT=.25;let k=0;for(const c of L){const d=c.on?hyp(c.x-px,c.z-pz):1e9;if(d>560||c.son&&d>110)c.on=false;if(!c.on&&k++<2)koy(c,c.yeni!==1);c.yeni=1}}
  dyn.length=0;
  for(const c of L){if(!c.on)continue;c.yT-=dt;
   if(c.vur>0){c.vur-=dt;const v=hyp(c.vx,c.vz);if(v>.05){const k=Math.max(0,1-dt*(v>1?6.5/v:9));c.x+=c.vx*dt;c.z+=c.vz*dt;c.vx*=k;c.vz*=k;c.a+=c.w*dt;c.w*=Math.exp(-dt*2.4);const h=W.push(c.x,c.z,c.hw,true);if(h){c.x+=h.x*h.d;c.z+=h.z*h.d;c.vx*=.5;c.vz*=.5}}c.v=0;if(c.vur<=0){c.vur=0;
   // toparlanıp şeridine döner
   const r=nk(c,c.t);c.ox=c.x-r[0];c.oz=c.z-r[1];c.oa=wrap(c.a-Math.atan2(r[3],r[4]));if(hyp(c.ox,c.oz)>9||hyp(c.x-px,c.z-pz)>95&&hyp(c.ox,c.oz)>3)c.on=false}continue}
   uzat(c);const w=gen(c.p[1]);let tv=hedefHiz(c,w);
   // viraj
   {const a=nk(c,Math.min(c.len,c.t+7+c.v*.8)),d=Math.abs(wrap(Math.atan2(a[3],a[4])-c.a));if(d>.12)tv=Math.min(tv,Math.max(3.4,tv*(1-d*.85)))}
   // öndekiler
   const sn=Math.sin(c.a),cs=Math.cos(c.a);let gap=1e9,gv=0;const bak=(x,z,vx,vz,hl,hw)=>{const dx=x-c.x,dz=z-c.z,l=dx*sn+dz*cs,y=Math.abs(dx*cs-dz*sn);if(l>0&&l<14+c.v*2.6&&y<c.hw+hw+.35+l*.012){const g=l-c.hl-hl;if(g<gap){gap=g;gv=vx*sn+vz*cs}}};
   for(const o of L)if(o!==c&&o.on)bak(o.x,o.z,o.vur>0?0:Math.sin(o.a)*o.v,o.vur>0?0:Math.cos(o.a)*o.v,o.hl,o.hw);for(const o of[...W.ekDyn,...X.birak(),...(X.dorse?.()&&drv?[X.dorse()]:[])])bak(o.x,o.z,Math.sin(o.a)*o.v,Math.cos(o.a)*o.v,o.hl,o.hw);bak(pc.p.x,pc.p.z,pc.v.x,pc.v.z,pc.c.len/2,pc.c.w/2);if(!drv)bak(px,pz,0,0,.4,.5);for(const y of X.yaya())if(y.on)bak(y.x,y.z,0,0,.4,.35);
   if(gap<1e8){const s=Math.max(0,gv),br=Math.sqrt(Math.max(0,s*s+2*4.6*(gap-2.4)));tv=Math.min(tv,br);if(gap<2)tv=0;
    if(w>12&&s<c.hz*18&&gap<34&&!(c.sT>0)){const yan=1-c.k,of=(serit(w,yan)-serit(w,c.k));const tx=c.x-cs*of,tz=c.z+sn*of;if(![...L.filter(o=>o!==c&&o.on),{x:pc.p.x,z:pc.p.z}].some(o=>{const dx=o.x-tx,dz=o.z-tz,l=dx*sn+dz*cs,y=Math.abs(dx*cs-dz*sn);return y<1.9&&l>-22&&l<30})){c.kay=serit(w,c.k)-serit(w,yan)+c.kay;c.k=yan;c.sT=4}}
    if(gap<5&&gv<.6&&c.v<1&&(c.bek+=dt)>2.5){c.bek=-5;if(sesT<0&&hyp(c.x-px,c.z-pz)<32){sesT=2;X.korna(.35)}}}else c.bek=Math.min(0,c.bek);
   c.sT-=dt;c.kay*=Math.exp(-dt*1.5);c.fren=tv<c.v-.6;c.v=Math.max(0,c.v+clamp(tv-c.v,-(gap<1e8?8.5:4)*dt,2.6*dt));c.t+=c.v*dt;
   const B=c.hl*.62,a=nk(c,Math.max(0,c.t-B)),b=nk(c,Math.min(c.len,c.t+B));c.x=(a[0]+b[0])/2;c.z=(a[1]+b[1])/2;c.a=Math.atan2(b[0]-a[0],b[1]-a[1]);if(c.ox||c.oz){const k=Math.exp(-dt*(.12+c.v*.28));c.ox*=k;c.oz*=k;c.oa*=k;if(hyp(c.ox,c.oz)<.05)c.ox=c.oz=c.oa=0;c.x+=c.ox;c.z+=c.oz;c.a+=c.oa}if(c.son&&c.len-c.t<4)c.on=false}
  for(const c of L)if(c.on)dyn.push(c);dyn.push(...W.ekDyn,...X.birak());
  // oyuncunun aracı çarptı mı
  if(pc.dokun){const c=pc.dokun;pc.dokun=null;if(c.on&&c.p){const vx=c.vur>0?c.vx:Math.sin(c.a)*c.v,vz=c.vur>0?c.vz:Math.cos(c.a)*c.v,rv=hyp(pc.dv.x-vx,pc.dv.z-vz);if(rv>1.6){const m=c.q.agir?.16:.52,d=hyp(c.x-pc.p.x,c.z-pc.p.z)||1;c.vx=vx+(pc.dv.x-vx)*m;c.vz=vz+(pc.dv.z-vz)*m;c.w=clamp(((c.x-pc.p.x)*pc.dv.z-(c.z-pc.p.z)*pc.dv.x)/d*-.06,-1.6,1.6)*(c.q.agir?.2:1);if(!(c.vur>0)&&rv>2.5)X.vurdu(rv);{const u=c.vur>0?c.vur:0;c.vur=u?Math.max(u,2.5):5+R()*3}c.v=0}}}}
 function ciz(cx,cz){org.set(Math.round(cx/200)*200,0,Math.round(cz/200)*200);const n={};let l=0;for(const c of L){if(!c.on)continue;const G=parca(c.id);const i=n[c.id]=(n[c.id]??-1)+1;const g=W.ground(c.x,c.z);O.position.set(c.x-org.x,g.y+.03,c.z-org.z);O.quaternion.setFromUnitVectors(UP,g.n).multiply(Q.setFromAxisAngle(UP,c.a));O.scale.setScalar(1);O.updateMatrix();C.set(c.renk);for(const m of G){m.setMatrixAt(i,O.matrix);if(m.tint)m.setColorAt(i,C)}if(gece>.15&&!(c.vur>0)){O.scale.set(c.q.w/1.75,c.q.agir?1.45:1.05,c.hl);O.updateMatrix();lam.setMatrixAt(l++,O.matrix)}}
  for(const id in PM)for(const m of PM[id]){m.count=(n[id]??-1)+1;m.position.copy(org);m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}lam.count=l;lam.position.copy(org);lam.instanceMatrix.needsUpdate=true}
 return{L,tick,ciz,set(v){on=v;if(!v){for(const c of L)c.on=false;dyn.length=0}},temizle(x,z,r){for(const c of L)if(c.on&&hyp(c.x-x,c.z-z)<r)c.on=false},yenile(){for(const c of L){c.on=false;c.yeni=0}},gece:v=>gece=v,get on(){return on}}}
