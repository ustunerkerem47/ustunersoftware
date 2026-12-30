// Silahlar: omuz kamerasıyla nişan, şarjör, geri tepme, nişan yardımı.
import * as T from './three.module.min.js';
export const SILAH={
 tabanca:{ad:'Tabanca',fiyat:9000,h:1,sarj:12,hiz:.28,menzil:70,sac:.007,tep:.02,dolum:1.3,mermi:[24,600],ac:'Hafif, hızlı doldurulur.'},
 pompali:{ad:'Av tüfeği',fiyat:18000,h:.5,tane:8,sarj:5,hiz:.85,menzil:34,sac:.04,tep:.055,dolum:2.2,mermi:[10,700],uz:1,ac:'Yakında çok güçlü, uzakta zayıf.'},
 tufek:{ad:'Uzun tüfek',fiyat:42000,h:.8,sarj:30,hiz:.115,menzil:140,sac:.011,tep:.011,dolum:1.9,mermi:[60,1500],uz:1,ac:'Seri atar, uzağa isabet eder.'}};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hyp=Math.hypot;
let M;const mat=()=>M??={k:new T.MeshPhongMaterial({color:'#22262a',shininess:60,specular:'#667'}),g:new T.MeshPhongMaterial({color:'#4a5056',shininess:90,specular:'#99a'}),t:new T.MeshPhongMaterial({color:'#6b3f22',shininess:35,specular:'#432'}),s:new T.MeshLambertMaterial({color:'#15181a'})};
// kabza başlangıç noktasında, namlu +z yönünde
export function yap(id){const m=mat(),g=new T.Group,b=(w,h,d,x,y,z,q='k',rx=0)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m[q]);e.position.set(x,y,z);e.rotation.x=rx;g.add(e)},c=(r,l,x,y,z,q='g')=>{const e=new T.Mesh(new T.CylinderGeometry(r,r,l,14).rotateX(Math.PI/2),m[q]);e.position.set(x,y,z);g.add(e)};
 if(id==='tabanca'){b(.03,.034,.19,0,.062,.055,'g');b(.027,.026,.17,0,.034,.055);b(.028,.1,.045,0,-.018,-.012,'s',.22);b(.006,.006,.05,0,.004,.05);b(.006,.024,.006,0,.014,.074);b(.004,.022,.01,0,.014,.042);c(.008,.01,0,.064,.153,'s');b(.005,.009,.008,0,.083,.14);b(.016,.009,.008,0,.083,-.03);for(const e of[-1,1])for(let i=0;i<4;i++)b(.001,.024,.003,e*.0155,.062,-.028+i*.007,'s')}
 else if(id==='pompali'){c(.0125,.62,0,.075,.44);c(.0125,.5,0,.045,.39);b(.036,.06,.2,0,.056,.06,'g');b(.032,.09,.05,0,-.005,-.03,'t',.5);b(.034,.075,.27,0,.005,-.2,'t',.13);b(.035,.1,.014,0,-.015,-.335,'s',.05);c(.024,.17,0,.045,.36,'t');for(let i=0;i<6;i++)c(.0252,.006,0,.045,.3+i*.024,'s');b(.005,.01,.008,0,.094,.74);b(.006,.006,.06,0,-.006,.03);b(.006,.028,.006,0,.006,.06)}
 else{b(.038,.062,.27,0,.062,.09);c(.0095,.34,0,.07,.5);c(.014,.05,0,.07,.67,'s');b(.04,.048,.2,0,.066,.32,'t');b(.03,.1,.042,0,-.02,-.02,'s',.3);b(.028,.1,.055,0,-.005,.12,'g',-.12);b(.028,.09,.05,0,-.085,.142,'g',-.36);b(.034,.07,.24,0,.035,-.18,'t',.08);b(.036,.105,.014,0,.02,-.3,'s',.04);b(.012,.03,.012,0,.105,.6,'k');b(.02,.02,.03,0,.102,.18,'k');b(.006,.006,.06,0,0,.035);b(.006,.026,.006,0,.012,.062)}
 g.userData.s=1;g.userData.uc=id==='tabanca'?.17:id==='pompali'?.76:.7;return g}
export function create(X){const{W,sc,$,me,man,look,say}=X,S=()=>X.sv().silah;
 let acik=false,gor=false,talim=false,odunc=null,tetik=0,nis=false,bek=0,dol=0,ac=0,kamD=1.9,alev=0,isa=0,hT=0,hd=null,dn=0,rk=0;
 const el=new T.Group,mod={};el.userData.s=1;for(const k in SILAH){mod[k]=yap(k);mod[k].visible=false;el.add(mod[k])}man.hand(el);
 const pt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'#fffbe0');g.addColorStop(.35,'#ffc34a');g.addColorStop(1,'rgba(255,120,20,0)');k.fillStyle=g;k.beginPath();for(let i=0;i<14;i++){const r=i%2?14:31,a=i*Math.PI/7;k.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}k.fill();const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));m.visible=false;el.add(m);return m})();
 // iz ve çarpma noktası
 const TR=16,tp=new Float32Array(TR*6).fill(-99),tg=new T.BufferGeometry;tg.setAttribute('position',new T.BufferAttribute(tp,3));const tl=new T.LineSegments(tg,new T.LineBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.8}));tl.frustumCulled=false;sc.add(tl);let ti=0;const tt=new Float32Array(TR);
 const iz=(a,b)=>{tp.set([...a,...b],ti*6);tt[ti]=.06;ti=(ti+1)%TR;tg.attributes.position.needsUpdate=true};
 const usta=()=>gor||talim,kimde=()=>{const s=S();return s.sec&&s.s[s.sec]?s.sec:Object.keys(s.s)[0]};
 // görevde ve talimde mermi bitmez, silahı olmayana tabanca verilir
 const cur=()=>{if(usta()){const k=kimde()||'tabanca';if(!odunc||odunc.k!==k)odunc={k,m:SILAH[k].sarj,c:Infinity};return odunc}const k=kimde();return k?Object.assign(S().s[k],{k}):null};
 const yon=(a=X.cy(),p=-look.y)=>[Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)],omuz=()=>{const a=X.cy();for(const o of[.46,.2,0]){const x=me.x-Math.cos(a)*o,z=me.z+Math.sin(a)*o;if(!o||!W.push(x,z,.12,true))return[x,me.y+1.56,z]}};
 // ışın: önce duvar ve zemin, sonra hedefler
 function isin(P,D,men,yrd){let t=.4,q=men,w=false;for(;t<men;t+=.45){const x=P[0]+D[0]*t,y=P[1]+D[1]*t,z=P[2]+D[2]*t,g=W.height(x,z);if(y<g+.02){q=t;w=true;break}const h=W.push(x,z,.03);if(h&&!(h.o&&y-g>1.35)&&y-g<14){q=t;w=true;break}}
  const l=hyp(D[0],D[2])||1e-6,dx=D[0]/l,dz=D[2]/l;let b=null;for(const e of X.hedef()){const ex=e.x-P[0],ez=e.z-P[2],s=ex*dx+ez*dz;if(s<.3)continue;const T0=s/l;if(T0>q+.4)continue;const yan=Math.abs(ex*dz-ez*dx),y=P[1]+D[1]*T0-e.y,pay=yrd&&e.d?s*.012+.03:0;if(yan>(e.r||.3)+pay||y<(e.a||0)-pay||y>(e.h||1.82)+pay)continue;if(b&&b.t<T0)continue;b={t:T0,e,yan,y,bas:!e.tahta&&y>1.5&&yan<.17}}
  return{t:b?b.t:q,b,w:w&&!b}}
 // omuz köşeye takılırsa ama gövde hedefi görüyorsa yine vurur
 function nisanla(P,D,men,yrd){const r=isin(P,D,men,yrd);if(r.b)return r;const C=[me.x,me.y+1.5,me.z],A=Math.atan2(D[0],D[2]),pi=Math.asin(clamp(D[1],-1,1));for(const e of X.hedef()){if(!e.d||e.tahta)continue;const dx=e.x-P[0],dz=e.z-P[2],d=hyp(dx,dz);if(d>men||Math.abs(wrap(Math.atan2(dx,dz)-A))>.03+.28/d||Math.abs(Math.atan2(e.y+1.2-P[1],d)-pi)>.05+.6/d||isinKes(C,e,d))continue;return{t:d,b:{t:d,e,yan:.2,y:1.2,bas:false},w:false}}return r}
 function cek(v){v=!!v;if(v&&!cur()){return}if(v===acik)return;acik=v;tetik=0;nis=false;dol=0;look.y=clamp(look.y,-.3,.3);if(!v){man.aim=null;kilit(false)}X.degis?.();ui()}
 function kilit(o){if(X.coarse)return;try{if(o&&document.pointerLockElement!==$('c')){const p=$('c').requestPointerLock?.();p?.catch?.(()=>{})}else if(!o&&document.pointerLockElement)document.exitPointerLock()}catch{}}
 function doldur(){const c=cur();if(!c||dol>0||c.m>=SILAH[c.k].sarj)return;if(c.c<=0){say('Mermin bitti. Silahçıdan mermi alabilirsin.',3);return}dol=SILAH[c.k].dolum;X.klik(700,.06,.08);setTimeout(()=>X.klik(1100,.05,.08),dol*620)}
 function degistir(){const k=Object.keys(S().s);if(k.length<2||dol>0)return;S().sec=k[(k.indexOf(kimde())+1)%k.length];odunc=null;bek=.3;X.klik(800,.05,.07);ui();say(SILAH[S().sec].ad,1.2)}
 function ates(){const c=cur(),w=SILAH[c.k];if(c.m<=0){tetik&&doldur();if(c.c<=0){tetik=0;X.klik(1500,.03,.05)}return}bek=w.hiz;c.m--;const P=omuz(),A=X.cy(),yv=yardim();X.ses(c.k);alev=.05;const a0=[me.x-Math.cos(A)*.16+Math.sin(A)*.75,me.y+1.44,me.z+Math.sin(A)*.16+Math.cos(A)*.75];let vur=0,bas=false;const n=w.tane||1,top=new Map;
  for(let i=0;i<n;i++){const s=(w.sac*(nis?.5:1)+ac*.5)*Math.sqrt(Math.random()),f=Math.random()*6.283,D=yon(A+Math.cos(f)*s,-look.y+Math.sin(f)*s),r=nisanla(P,D,w.menzil,yv&&i<(w.tane?4:1)),e=[P[0]+D[0]*r.t,P[1]+D[1]*r.t,P[2]+D[2]*r.t];if(i<4)iz(a0,e);if(r.w)X.toz(...e);if(r.b){const g=w.tane?clamp(1.25-r.t/28,.25,1):1,o=top.get(r.b.e)||{h:0,bas:false,b:r.b};o.h+=w.h*g*(r.b.bas?2.5:1);o.bas||=r.b.bas;top.set(r.b.e,o)}}
  for(const[e,o]of top){e.vur(o.h,o.bas,yon(),o.b);vur=1;bas||=o.bas}if(vur){isa=.16;$('nisan').dataset.v=bas?2:1;X.klik(bas?2600:1700,.04,.06)}
  {const g=w.tep*(nis?.6:1);look.y=clamp(look.y-g,-.6,.9);rk=Math.min(.12,rk+g)}X.cy(A+(Math.random()-.5)*w.tep*.7);ac=Math.min(.05,ac+w.tep*.45);if(c.m<=0)doldur();ui();X.atesli?.(me.x,me.z)}
 const yardim=()=>X.sv().nisan!==false;
 function ui(){const v=acik&&X.yuru(),c=v&&cur();$('nisan').hidden=!v;$('mer').hidden=!v;const d=X.coarse;for(const i of['bAtes','bNis','bDol'])$(i).hidden=!v||!d;$('bDeg').hidden=!v||!d||Object.keys(S().s).length<2;document.body.classList.toggle('sl',!!v);$('bSil').hidden=!d||gor||talim||!X.yuru()||!X.serbest()||!kimde();$('bSil').classList.toggle('on',acik);if(c)$('mer').innerHTML=`<b>${dol>0?'...':c.m}</b> / ${c.c===Infinity?'∞':c.c}<small>${SILAH[c.k].ad}</small>`}
 // düğmeler
 const bas=(i,a,b)=>X.press($(i),a,b);{let px=0,py=0;const f=$('bAtes');bas('bAtes',e=>{px=e.clientX;py=e.clientY;tetik=1},()=>tetik=0);f.addEventListener('pointermove',e=>{if(!f.classList.contains('bas'))return;X.bak(e.clientX-px,e.clientY-py);px=e.clientX;py=e.clientY;dn=.35})}
 bas('bNis',()=>nis=!nis);bas('bDol',()=>doldur());bas('bDeg',degistir);bas('bSil',()=>cek(!acik));
 const olur=()=>acik&&X.yuru()&&X.serbest();
 if(!X.coarse){const c=$('c');c.addEventListener('mousedown',e=>{if(!olur())return;kilit(true);if(e.button===0)tetik=1;if(e.button===2)nis=true});addEventListener('mouseup',e=>{if(e.button===0)tetik=0;if(e.button===2)nis=false});c.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('mousemove',e=>{if(document.pointerLockElement===c)X.bak(e.movementX*.5,e.movementY*.5)})}
 addEventListener('keyup',e=>{if(e.code==='KeyE')tetik=0});
 return{SILAH,cek,doldur,degistir,ui,get acik(){return acik&&X.yuru()},get nis(){return nis},get var(){return!!kimde()},cur,isin,kilit,
  gorev(v){gor=v;odunc=null;cek(v);ui()},talim(v){talim=v;odunc=null;cek(v);ui()},tetik:v=>tetik=v,
  tus(e){if(!X.yuru()||!X.serbest())return false;if(e.code==='KeyQ'&&!gor){if(!kimde()){say('Silahın yok. Silahçıdan alabilirsin.',2.5);return true}cek(!acik);return true}if(!acik)return false;if(e.code==='KeyR'){doldur();return true}if(e.code==='Digit1'||e.code==='KeyX'){degistir();return true}if(e.code==='KeyE'&&gor){tetik=1;return true}return false},
  // omuz kamerası
  kam(dt){const P=omuz(),D=yon(),is=nis?1.05:1.95;let d=is;for(let t=.2;t<=is;t+=.2){const x=P[0]-D[0]*t,y=P[1]-D[1]*t,z=P[2]-D[2]*t;if(W.push(x,z,.2,true)||y<W.height(x,z)+.25){d=Math.max(.25,t-.2);break}}kamD=d<kamD?d:kamD+(d-kamD)*Math.min(1,dt*7);const y=P[1]-D[1]*kamD;return{p:[P[0]-D[0]*kamD,y,P[2]-D[2]*kamD],a:[P[0]+D[0]*20,P[1]+D[1]*20,P[2]+D[2]*20],f:nis?40:56,yakin:kamD<.75}},
  tick(dt){for(let i=0;i<TR;i++)if(tt[i]>0&&(tt[i]-=dt)<=0){tp.fill(-99,i*6,i*6+6);tg.attributes.position.needsUpdate=true}
   if(isa>0&&(isa-=dt)<=0)$('nisan').dataset.v=0;const yr=X.yuru();if(ui.y!==yr||ui.s!==X.serbest()){ui.y=yr;ui.s=X.serbest();ui()}
   if(acik&&!usta()&&(!yr||!X.serbest()||X.iceri()))cek(false);const c=acik&&yr&&cur();for(const k in mod)mod[k].visible=!!c&&k===c.k;alev-=dt;pt.visible=!!c&&alev>0;if(!c){if(yr)man.aim=null;return}
   const w=SILAH[c.k];if(pt.visible){pt.position.set(0,.066,w.uz?mod[c.k].userData.uc:.18);pt.scale.setScalar(.22+Math.random()*.16+(w.uz?.1:0))}
   man.uz=!!w.uz;const P=omuz(),D=yon();(man.aim??=new T.Vector3).set(P[0]+D[0]*22,P[1]+D[1]*22,P[2]+D[2]*22);
   if(!X.serbest()){tetik=0;return}ac=Math.max(0,ac-dt*.09);bek-=dt;dn-=dt;if(rk>0){const d=Math.min(rk,dt*(.05+rk*5));rk-=d;look.y=clamp(look.y+d,-.6,.9)}
   if(dol>0){if((dol-=dt)<=0){const n=Math.min(w.sarj-c.m,c.c);c.m+=n;if(c.c!==Infinity)c.c-=n;X.kaydet();ui()}}
   // nişan yardımı: yakındaki hedefe yumuşakça çeker
   if(yardim()){let b=null,bs=1;const A=X.cy(),p=-look.y;for(const e of X.hedef()){if(!e.d)continue;const dx=e.x-P[0],dz=e.z-P[2],d=hyp(dx,dz);if(d>w.menzil||d<.6)continue;const ya=wrap(Math.atan2(dx,dz)-A),pa=Math.atan2(e.y+(e.o||1.28)-P[1],d)-p,L=X.coarse?.3:.16;if(Math.abs(ya)>L||Math.abs(pa)>.4)continue;const s=Math.abs(ya)/L+d*.004;if(s<bs&&!(isinKes(P,e,d)&&isinKes([me.x,0,me.z],e,d))){bs=s;b=[ya,pa]}}if(b){const k=Math.min(1,dt*(dn>0||look.t>2.35?1.6:X.coarse?7:4));X.cy(A+b[0]*k);look.y=clamp(look.y-b[1]*k,-.6,.9)}}
   if(tetik&&bek<=0&&dol<=0)ates();
   if((hT-=dt)<0){hT=.1;const r=nisanla(P,yon(),w.menzil,yardim());hd=r.b?.e||null;$('nisan').dataset.h=hd?.d?1:0}
   $('nisan').style.setProperty('--g',(nis?5:9)+ac*420+me.v*2.2+(w.tane?10:0)+'px')}};
 function isinKes(P,e,d){const n=Math.ceil(d/.9);for(let i=1;i<n;i++)if(W.push(P[0]+(e.x-P[0])*i/n,P[2]+(e.z-P[2])*i/n,.04))return true;return false}}
