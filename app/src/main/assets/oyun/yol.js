// Şehirlerarası yollar ve komşu şehirler. Haritanın kenarından kesintisiz devam eder.
// Tabeladaki 1 km, oyunda 278 metredir: saatte 100 ile giderken dakikada 6 km yol alırsın.
import * as T from './three.module.min.js';
import {suM} from './gorsel.js';let nehirM=null;
export const KM=1000/3.6,OL=3.6;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},hyp=Math.hypot;
const DS=8,CH=240,HW=9,W0=560;
// parça uzunlukları: ara sokak 80 m, boylamasına sokak 90 m aralıklı
const PAR=[90,180];
const TANIM=[
 {id:'D',x:-1802.2,z:-1661.3,a0:[-.87,-.49],a:[-.42,-.91],son:'Diyarbakır',y0:926,
  yer:[{n:'Çınar',km:58,L:480,g:1,y:690,nuf:'77 bin'},{n:'Diyarbakır',km:93,L:1200,g:2,y:660,nuf:'1,8 milyon',stil:'diyar',nehir:-190}],
  tesis:[24,76],kot:[[10,770],[30,700]],ovaR:'#c8a86a'},
 {id:'U',x:-1897.7,z:627,a0:[-.65,.76],a:[-.93,.37],son:'Gaziantep',y0:781,
  yer:[{n:'Kızıltepe',km:20,L:640,g:2,y:500,nuf:'270 bin'},{n:'Viranşehir',km:95,L:560,g:1,y:580,nuf:'210 bin'},{n:'Şanlıurfa',km:188,L:1040,g:2,y:510,nuf:'2,2 milyon',stil:'urfa'},{n:'Birecik',km:268,L:480,g:1,y:350,nuf:'95 bin',nehir:-170},{n:'Gaziantep',km:328,L:1120,g:2,y:840,nuf:'2,2 milyon',stil:'antep'}],
  tesis:[58,140,228,300],kot:[[8,640]],ovaR:'#b9793f'},
 // Nusaybin: sonunda hayali sınır kapısı, ortasında ana yola paralel toprak yol
 {id:'N',x:-1679.2,z:1651.7,a0:[.05,1],a:[.9,.43],son:'Nusaybin',y0:716,
  yer:[{n:'Nusaybin',km:55,L:560,g:1,y:480,nuf:'110 bin'}],
  tesis:[12,44],kot:[[10,600]],ovaR:'#b9793f',yan:{A:6480,B:8280,d:85},kapi:1}];
export const R=[];let B,hazir=false;
const h32=(a,b=0)=>{let t=(a*374761393+b*668265263)|0;t=Math.imul(t^t>>>13,1274126177);return((t^t>>>16)>>>0)/4294967296};
export function kur(b){B=b;for(const d of TANIM){const r={...d,x:[],z:[],a:[],y:[]};
  for(const c of r.yer){c.s0=c.km*KM;c.s1=c.s0+c.L;c.W=PAR[c.g-1]+45;c.cap=[];for(let s=c.s0+80;s<c.s1-40;s+=80)c.cap.push(s);c.par=PAR.slice(0,c.g);c.r=r}
  const last=r.yer[r.yer.length-1];r.L=last.s1+260;if(r.kapi){r.kapi=last.s1+330;r.L=r.kapi+130}r.tesis=r.tesis.map((k,i)=>({s:k*KM,y:i%2?-1:1}));r.nehir=r.yer.filter(c=>c.nehir).map(c=>c.s0+c.nehir);
  const N=Math.ceil(r.L/DS)+90,sf=s=>{let k=sm(120,700,s);for(const c of r.yer)k*=1-sm(c.s0-900,c.s0-260,s)*(1-sm(c.s1+120,c.s1+800,s));return k},A0=Math.atan2(...r.a0);let A1=Math.atan2(...d.a);A1=A0+Math.atan2(Math.sin(A1-A0),Math.cos(A1-A0));
  const kot=[[0,r.y0],...r.kot.map(([k,y])=>[k*KM,y])];for(const c of r.yer)kot.push([c.s0-330,c.y],[c.s1+80,c.y]);kot.sort((a,b)=>a[0]-b[0]);
  let x=r.x0=d.x,z=r.z0=d.z;for(let i=0;i<N;i++){const s=i*DS,k=sf(s),a=lerp(A0,A1,sm(40,620,s))+k*(.34*Math.sin(s/470+r.x0)+.13*Math.sin(s/171+2));r.a.push(a);r.x.push(x);r.z.push(z);x+=Math.sin(a)*DS;z+=Math.cos(a)*DS;
   let j=0;while(j<kot.length-1&&kot[j+1][0]<s)j++;const p=kot[j],q=kot[j+1]||p;r.y.push((q===p?p[1]:lerp(p[1],q[1],sm(p[0],q[0],s)))+k*7*Math.sin(s/210)*sm(300,900,s))}
  for(let i=0;i<14;i++)r.y[i]=lerp(B.h(r.x[i],r.z[i]),r.y[i],sm(0,13,i));
  R.push(r)}hazir=true}
// toprak yolun ekseni ve ona uzaklık
export const yanD=(r,s)=>{const y=r.yan;return y&&s>y.A&&s<y.B?y.d*sm(y.A,y.A+170,s)*(1-sm(y.B-170,y.B,s)):null};
export const yanK=(r,s,d)=>{const q=yanD(r,s);return q===null?99:Math.abs(d-q)};
// en yakın yol istasyonu
let son=[0,0];
function bul(x,z){if(!hazir)return null;let[ri,i]=son,r=R[ri];const D=k=>(r.x[k]-x)**2+(r.z[k]-z)**2;let d=D(i);for(const st of[24,6,1])for(;;){const a=i+st<r.x.length?D(i+st):1e18,b=i-st>=0?D(i-st):1e18;if(a<d){d=a;i+=st}else if(b<d){d=b;i-=st}else break}
 if(d>420*420){let bd=1e18,B2=null;for(let q=0;q<R.length;q++){const o=R[q];for(let k=0;k<o.x.length;k+=30){const e=(o.x[k]-x)**2+(o.z[k]-z)**2;if(e<bd){bd=e;B2=[q,k]}}}ri=B2[0];r=R[ri];i=B2[1];d=D(i);for(const st of[24,6,1])for(;;){const a=i+st<r.x.length?D(i+st):1e18,b=i-st>=0?D(i-st):1e18;if(a<d){d=a;i+=st}else if(b<d){d=b;i-=st}else break}}
 son=[ri,i];return d<900*900?[r,i]:null}
const out={r:null,s:0,d:0,i:0};
// s: yol boyunca metre, d: yola dik uzaklık (sağ eksi, sol artı)
export function yer(x,z){const q=bul(x,z);if(!q)return null;const[r,i]=q,a=r.a[i],sx=Math.sin(a),cz=Math.cos(a),dx=x-r.x[i],dz=z-r.z[i];out.r=r;out.i=i;out.s=i*DS+dx*sx+dz*cz;out.d=dx*cz-dz*sx;return out}
export const nokta=(r,s,d=0)=>{const i=clamp(Math.floor(s/DS),0,r.x.length-1),a=r.a[i],o=s-i*DS;return[r.x[i]+Math.sin(a)*o+Math.cos(a)*d,r.z[i]+Math.cos(a)*o-Math.sin(a)*d,a]};
const ry=(r,s)=>{const f=clamp(s/DS,0,r.y.length-1.001),i=f|0;return lerp(r.y[i],r.y[i+1],f-i)};
export const sehirde=(r,s,p=0)=>r.yer.find(c=>s>c.s0-p&&s<c.s1+p);
const suY=c=>-9;
const nh=(x,z)=>Math.sin(x/173+z/311)*.45+Math.sin(z/127-x/391)*.35+Math.sin((x+z)/71)*.14+Math.sin(x/37)*Math.sin(z/41)*.08;
function dogal(r,s,d,x,z){const y=ry(r,s),ad=Math.abs(d);let duz=HW+1.6;const c=sehirde(r,s,0),yk=(a,b)=>1-sm(a,b,s);
 for(const c of r.yer){const m=sm(c.s0-70,c.s0,s)*(1-sm(c.s1,c.s1+70,s));if(m>0)duz=Math.max(duz,lerp(duz,c.W+30,m))}
 for(const t of r.tesis)if(d*t.y>0||ad<1){const m=1-sm(34,60,Math.abs(s-t.s));if(m>0)duz=Math.max(duz,lerp(duz,58,m))}
 if(r.kapi){const m=1-sm(100,140,Math.abs(s-r.kapi));if(m>0)duz=Math.max(duz,lerp(duz,62,m))}if(r.yan&&d>0){const m=sm(r.yan.A-80,r.yan.A,s)*(1-sm(r.yan.B,r.yan.B+80,s));if(m>0)duz=Math.max(duz,lerp(duz,106,m))}
 const am=r.id==='D'?lerp(34,7,sm(1500,5200,s)):lerp(26,6,sm(900,3600,s)),bir=r.id==='U'&&s>262*KM&&s<290*KM?18:0;let n=(nh(x,z)+.25)*(am+bir)-1.1;let h=lerp(y,y+n,sm(duz,duz+70,ad));if(ad>duz&&ad<duz+3)h-=.35*sm(duz,duz+1.5,ad);
 for(const q of r.nehir){const w=Math.abs(s-q+ (ad>30?Math.sin(d/90)*14*sm(30,140,ad):0));if(w<64&&ad>HW+1.2)h=lerp(h,y-9.5,(1-sm(34,62,w))*sm(HW+1.2,HW+3,ad))}
 return h}
export function h(x,z){const dout=Math.max(Math.abs(x)-B.CX,Math.abs(z)-B.CZ),q=yer(x,z);if(!q)return B.h(x,z);const v=dogal(q.r,q.s,q.d,x,z);if(dout<200&&q.s<700){const y=ry(q.r,q.s);return lerp(lerp(y,B.h(x,z),sm(HW+1.6,60,Math.abs(q.d))),v,sm(0,200,dout))}return v}
export function yuzey(x,z){const q=yer(x,z);if(!q)return 0;const{r,s,d}=q,ad=Math.abs(d);if(ad<HW)return 1;const c=sehirde(r,s);if(c&&ad<c.W){if(ad<HW+3)return 2;for(const p of c.par)if(Math.abs(ad-p)<3.75&&s>c.cap[0]-4&&s<c.cap[c.cap.length-1]+4)return 1;const k=(s-c.s0)%80;if((k<4.5||k>75.5)&&s>c.s0+60&&s<c.cap[c.cap.length-1]+5)return 1;return 2}
 for(const t of r.tesis)if(Math.abs(s-t.s)<30&&d*t.y>0&&ad<52)return 1;if(r.kapi&&Math.abs(s-r.kapi)<95&&ad<46)return 1;if(r.yan&&yanK(r,s,d)<4.2)return 3;return ad<HW+1.2?3:0}
// yürünebilir koridorun dışına çıkma. null: burası haritanın içi veya kenar serbest
export function sinir(x,z){const ic=Math.abs(x)<B.CX-60&&Math.abs(z)<B.CZ-60;if(ic)return null;const q=yer(x,z),dis=Math.abs(x)>B.CX||Math.abs(z)>B.CZ;if(!q)return undefined;const{r,s,d}=q,ad=Math.abs(d);if(!dis&&(s>10||s<-110||ad>42))return undefined;
 let L=lerp(42,130,sm(60,400,s));for(const c of r.yer)L=Math.max(L,lerp(L,c.W+18,sm(c.s0-60,c.s0,s)*(1-sm(c.s1,c.s1+60,s))));let e=ad-L,a=r.a[q.i],u=[-Math.sign(d)*Math.cos(a),Math.sign(d)*Math.sin(a)];if(s>r.L-20&&s-r.L+20>e){e=s-r.L+20;u=[-Math.sin(a),-Math.cos(a)]}return e>0?{x:u[0],z:u[1],d:Math.min(.5,e),sn:1}:null}
// yol ağı ve kaldırım noktaları
export const uzakYol=[];
export function ag(){for(const r of R){const m=[r.x[0],r.z[0]];let s=24;const cap=r.yer.flatMap(c=>c.cap);const S=[];while(s<r.L-30){S.push(s);s+=24}for(const c of cap)S.push(c);S.sort((a,b)=>a-b);const F=S.filter((v,i)=>cap.includes(v)||!cap.some(c=>Math.abs(c-v)<9));for(const v of F){const p=nokta(r,v);m.push(p[0],p[1])}uzakYol.push({k:2,w:18,p:m,ol:OL});if(r.yan){const p=[];for(let s=r.yan.A;s<=r.yan.B;s+=24){const q=nokta(r,s,yanD(r,s)??0);p.push(q[0],q[1])}uzakYol.push({k:1,w:6.2,p,ol:OL})}
  for(const c of r.yer){const ds=[...c.par.map(p=>-p).reverse(),0,...c.par];for(const s of c.cap){const p=[];for(const d of[-c.W+6,...ds,c.W-6]){const q=nokta(r,s,d);p.push(q[0],q[1])}uzakYol.push({k:1,w:9,p,ol:1})}for(const d of ds)if(d){const p=[];for(const s of c.cap){const q=nokta(r,s,d);p.push(q[0],q[1])}uzakYol.push({k:0,w:7.5,p,ol:1})}}}return uzakYol}
export const sehirler=()=>R.flatMap(r=>r.yer.map(c=>{const s=c.cap[c.cap.length>>1],p=nokta(r,s-30,-5.5);return{n:c.n,x:p[0],z:p[1],c,r,s}}));
export const yerAdi=(x,z)=>{const q=yer(x,z);if(!q)return'';const c=sehirde(q.r,q.s,150);if(c)return c.n;let a='Mardin',b=q.r.yer[0].n;for(let i=0;i<q.r.yer.length;i++)if(q.s>q.r.yer[i].s1){a=q.r.yer[i].n;b=q.r.yer[i+1]?.n||a}return a+' - '+b+' yolu'};
export const disarida=(x,z)=>Math.abs(x)>B.CX||Math.abs(z)>B.CZ;
// --- görüntü
const C=new T.Color,rgb=c=>{C.set(c);return[C.r,C.g,C.b]};
class Kut{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 quad(P,N,c,k=1){const o=this.p.length/3;for(const v of P){this.p.push(...v);this.n.push(...N);this.c.push(c[0]*k,c[1]*k,c[2]*k)}this.i.push(o,o+1,o+2,o,o+2,o+3)}
 box(x,y,z,w,h,d,a,col,alt=true){const c=Math.cos(a),s=Math.sin(a),q=rgb(col),P=(u,v,t)=>[x+u*w/2*c+t*d/2*s,y+v*h,z-u*w/2*s+t*d/2*c],n=(u,t)=>[u*c+t*s,0,-u*s+t*c];this.quad([P(-1,0,1),P(1,0,1),P(1,1,1),P(-1,1,1)],n(0,1),q);this.quad([P(1,0,-1),P(-1,0,-1),P(-1,1,-1),P(1,1,-1)],n(0,-1),q);this.quad([P(1,0,1),P(1,0,-1),P(1,1,-1),P(1,1,1)],n(1,0),q);this.quad([P(-1,0,-1),P(-1,0,1),P(-1,1,1),P(-1,1,-1)],n(-1,0),q);this.quad([P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1)],[0,1,0],q)}
 geo(g,x,y,z,col,k=[1,1,1],a=0){const e=g.index?g.toNonIndexed():g,p=e.attributes.position,n=e.attributes.normal,q=rgb(col),o=this.p.length/3,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<p.count;i++){const X=p.getX(i)*k[0],Z=p.getZ(i)*k[2];this.p.push(x+X*c+Z*s,y+p.getY(i)*k[1],z-X*s+Z*c);const nx=n.getX(i),nz=n.getZ(i);this.n.push(nx*c+nz*s,n.getY(i),-nx*s+nz*c);{const t=g.golge?.8+.3*clamp(p.getY(i)*.5+.5,0,1)+Math.sin(p.getX(i)*23+p.getZ(i)*17)*.07:1;this.c.push(q[0]*t,q[1]*t,q[2]*t)}this.i.push(o+i)}}
 mesh(m){if(!this.i.length)return null;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return new T.Mesh(g,m)}}
let mt,zt,ov,sc,V,duvarM,chunks=new Map;
const YAP=(()=>{const P=[],N=[];for(const[x,y,z,r,q]of[[0,0,0,1,1],[.55,-.25,.3,.68,0],[-.5,-.2,-.35,.66,0]]){const g=new T.IcosahedronGeometry(1,q),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=r*(.86+.24*Math.abs(Math.sin(a*7+b*5)*Math.cos(c*6+b*3)));P.push(x+a*k,y+b*k,z+c*k);N.push(a*.75,b*.75+.35,c*.75)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.golge=1;return g})(),SILV=new T.CylinderGeometry(1,1,1,10).translate(0,.5,0),KON=new T.ConeGeometry(1,1,9).translate(0,.5,0),KUB=new T.SphereGeometry(1,14,7,0,7,0,1.57);
const tabT=new Map;function tabela(L,bg,w,h,o={}){const k=JSON.stringify([L,bg]);let m=tabT.get(k);if(!m){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const q=c.getContext('2d'),H=c.height;if(o.yuv){q.clearRect(0,0,512,H);q.fillStyle='#d3202e';q.beginPath();q.arc(256,H/2,250,0,7);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(256,H/2,192,0,7);q.fill();q.fillStyle='#111';q.font='800 240px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(L[0],256,H/2+14)}
   else{q.fillStyle=bg;q.fillRect(0,0,512,H);q.strokeStyle='#fff';q.lineWidth=7;q.strokeRect(9,9,494,H-18);q.fillStyle='#fff';q.textBaseline='middle';const n=L.length,f=Math.min(74,(H-34)/n*.72);L.forEach((l,i)=>{const y=20+(H-40)*(i+.5)/n;q.font=`700 ${o.b&&i?f*.62:f}px Arial`;if(Array.isArray(l)){q.textAlign='left';q.fillText(l[0],30,y,330);q.textAlign='right';q.fillText(l[1],482,y)}else{q.textAlign='center';q.fillText(l,256,y,460)}})}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;m=new T.MeshLambertMaterial({map:t,transparent:!!o.yuv,emissive:'#fff',emissiveMap:t,emissiveIntensity:.18});tabT.set(k,m)}return m}
export function baslat(scene,o){sc=scene;V=o;mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#d8d8d8';k.fillRect(0,0,256,256);for(let i=0;i<5200;i++){k.fillStyle=`rgba(${h32(i,1)<.55?'70,66,50':'255,255,255'},${.05+h32(i,2)*.16})`;const r=1+h32(i,3)*3.4;k.fillRect(h32(i,4)*256,h32(i,5)*256,r,r*(1+h32(i,6)*2))}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 zt=new T.MeshLambertMaterial({vertexColors:true,map:t});ov=o.ova;duvarM=o.duvar}
const COLS=[-560,-400,-280,-190,-130,-85,-54,-34,-20,-12.2,-10.4,-8.8,8.8,10.4,12.2,20,34,54,85,130,190,280,400,560];
const ekler=new Set;
// bir yol dilimini kur
function dilim(r,n){const s0=n*CH,O=nokta(r,s0+CH/2),oy=ry(r,s0+CH/2),G=new T.Group;G.position.set(O[0],oy,O[1]);const L=(x,y,z)=>[x-O[0],y-oy,z-O[1]];const ilk=!ekler.has(r.id+n);ekler.add(r.id+n);
 const kati=(x,z,w,d,a)=>{if(ilk)V.kati(x,z,w,d,a)},direk=(x,z,q)=>{if(ilk)V.direk(x,z,q)};
 // arazi
 {const cols=COLS,NC=cols.length,NR=CH/DS,P=[],K=[],U=[],I=[];const ova=[['#c9b071','#d2bb7f','#b89a5c','#a98852'],['#a7a35c','#c4ad6b','#8f8f4e','#b9a062']][r.id==='D'?1:0],kir=['#b98a55','#a9743f','#c39a63','#8f9350'],oyun=r.id==='U'?kir.concat(ova):ova.concat(kir.slice(3));
  for(let j=0;j<=NR;j++){const s=s0+j*DS;for(let i=0;i<NC;i++){const d=cols[i],[x,z]=nokta(r,s,d);let y;const ad=Math.abs(d),q=sehirde(r,s);if(!disarida(x,z))y=B.h(x,z)-(ad<HW?.5:.25);else{y=hSD(r,s,d,x,z)}if(ad<HW)y-=.22;P.push(...L(x,y,z));
    let c;const f=h32(Math.floor((s+d*.2)/170),Math.floor((d+900)/95)+n*0+(r.id==='U'?91:0));c=rgb(ad<13?'#b5a37a':oyun[f*oyun.length|0]);let k=.9+h32(j+n*31,i)*.16;if(q&&ad<q.W+16)c=rgb('#a59c8a');for(const t of r.tesis)if(Math.abs(s-t.s)<32&&d*t.y>0&&ad<54)c=rgb('#6d6c69');for(const v of r.nehir)if(Math.abs(s-v)<60&&ad>14)c=rgb(Math.abs(s-v)<40?'#7d8f5a':'#93985f');K.push(c[0]*k,c[1]*k,c[2]*k);U.push(j*DS/9,d/9)}}
  for(let j=0;j<NR;j++)for(let i=0;i<NC-1;i++){const a=j*NC+i,b=a+NC;I.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const nn=g.attributes.normal;for(const j of[0,NR])for(let i=0;i<NC;i++){const s=s0+j*DS,d=cols[i],e=6,[x,z,a]=nokta(r,s,d),H=(p,q)=>{const[X,Z]=nokta(r,p,q);return hSD(r,p,q,X,Z)};const gx=(H(s,d+e)-H(s,d-e))/(2*e),gs=(H(s+e,d)-H(s-e,d))/(2*e),vx=-(gx*Math.cos(a)+gs*Math.sin(a)),vz=-(-gx*Math.sin(a)+gs*Math.cos(a)),l=hyp(vx,1,vz);nn.setXYZ(j*NC+i,vx/l,1/l,vz/l)}
  const m=new T.Mesh(g,zt);m.receiveShadow=false;G.add(m)}
 const k=new Kut,kb=G.kb=new Kut,cA=rgb('#4d4c4b'),cK=rgb('#d3cbb8'),cL=rgb('#f4f2ea'),cM=rgb('#8b9464'),cP=rgb('#b9ae98'),cS=rgb('#e9c341');
 const strip=(sa,sb,u,v,dy,c)=>{const F=(s,d)=>{const[x,z]=nokta(r,s,d);return L(x,ry(r,s)+dy,z)};k.quad([F(sa,u),F(sb,u),F(sb,v),F(sa,v)],[0,1,0],c)};
 // ana yol
 const agiz=s=>r.yer.some(c=>c.cap.some(q=>Math.abs(q-s)<7));
 for(let j=0;j<CH/DS;j++){const a=s0+j*DS,b=a+DS,c=sehirde(r,a+4);if(a>r.L+200)break;for(const u of[-9,-4.5,0,4.5])strip(a,b,u,u+4.5,.045,cA);const X=agiz(a+4);
  if(!X){strip(a,b,-.75,.75,.16,cM);for(const e of[1,-1]){strip(a,b,e>0?.75:-.95,e>0?.95:-.75,.165,cK)}}
  for(const e of[1,-1]){const q=(u,v,y,co)=>strip(a,b,Math.min(e*u,e*v),Math.max(e*u,e*v),y,co);if(!X){q(1.2,1.34,.062,cL);q(8.3,8.46,.062,cL)}if(j%2===0)strip(a,a+4,Math.min(e*4.85,e*4.99),Math.max(e*4.85,e*4.99),.062,cL);if(c&&!X){q(9,9.3,.17,cK);q(9.3,12,.15,cP)}
   if(!c&&r.nehir.some(v=>Math.abs(a+4-v)<66)){const[x,z,h]=nokta(r,a+4,e*9.7);k.box(...L(x,ry(r,a+4)-.4,z),.7,1.35,DS+.1,h,'#8f8878');if(ilk)kati(x,z,.7,DS,h)}}}
 // toprak yol, aradaki çit ve çalılar
 if(r.yan){const T1=rgb('#a48c63'),T2=rgb('#87714c');for(let j=0;j<CH/DS;j++){const a=s0+j*DS,b=a+DS,da=yanD(r,a),db=yanD(r,b);if(da===null||db===null)continue;const q=(u,v,y,c)=>{const F=(s,d)=>{const[x,z]=nokta(r,s,d);return L(x,ry(r,s)+y,z)};k.quad([F(a,Math.max(9,da+u)),F(b,Math.max(9,db+u)),F(b,Math.max(9,db+v)),F(a,Math.max(9,da+v))],[0,1,0],c)};q(-4,4,.03,T1);q(-1.7,-.9,.05,T2);q(.9,1.7,.05,T2);if(da>70){const[x,z,h]=nokta(r,a+4,46);if(h32(a|0,3)>.12){k.box(...L(x,ry(r,a)-.3,z),.6,1.5,DS*.96,h,'#a8966f');if(ilk)kati(x,z,.6,DS,h)}const[X,Z]=nokta(r,a+2,51+h32(a|0,5)*6);k.geo(YAP,...L(X,ry(r,a)+.9,Z),['#5d7038','#6d7b3e','#4f6a3c'][j%3],[1.9,1.7,1.9],a)}}}
 // sokaklar
 for(const c of r.yer)for(const s of c.cap)if(s>=s0&&s<s0+CH){for(const e of[1,-1])for(let u=9;u<c.W-2;u+=12){const v=Math.min(c.W-2,u+12);strip(s-4.5,s+4.5,Math.min(e*u,e*v),Math.max(e*u,e*v),.04,cA);if(u>10)strip(s-.07,s+.07,Math.min(e*u,e*(u+5)),Math.max(e*u,e*(u+5)),.06,cL)}for(const e of[1,-1])for(let i=0;i<7;i++)strip(s-6.6,s-5.2,e*(1.8+i*1.05)-.27,e*(1.8+i*1.05)+.27,.064,cL)}
 for(const c of r.yer)for(const p of c.par)for(const e of[1,-1])for(let j=0;j<CH/DS;j++){const a=s0+j*DS;if(a>=c.cap[0]&&a<c.cap[c.cap.length-1])strip(a,a+DS,e*p-3.75,e*p+3.75,.035,cA)}
 // nehir
 for(const v of r.nehir)if(v>=s0&&v<s0+CH){const y=ry(r,v),nh=[];for(const e of[1,-1]){const D=[];for(let i=0;i<=12;i++){const d=e*(9+i*46);D.push([d,-Math.sin(d/90)*14*sm(30,140,Math.abs(d))])}for(let i=0;i<12;i++){const P=[[v+D[i][1]-42,D[i][0]],[v+D[i][1]+42,D[i][0]],[v+D[i+1][1]+42,D[i+1][0]],[v+D[i+1][1]-42,D[i+1][0]]].map(([s,d])=>{const[x,z]=nokta(r,s,d);return L(x,y-7.6,z)});nh.push(e>0?P:P.reverse())}}{const g=new T.BufferGeometry,q=[];for(const[a,b,c,d]of nh)q.push(...a,...b,...c,...a,...c,...d);g.setAttribute('position',new T.Float32BufferAttribute(q,3));const m=new T.Mesh(g,nehirM??=suM('#3d6a5c',9,.05));m.frustumCulled=false;G.add(m)}
   // on gözlü taş köprü: kemer ayakları
   for(const e of[1,-1])for(let i=-5;i<=5;i++){const[x,z,a]=nokta(r,v+i*8,e*10.2);k.box(...L(x,y-10,z),1.5,8.4,2.2,a,'#6e675a');for(let q=0;q<4&&i<5;q++){const t=(q+.5)/4,[X,Z,A]=nokta(r,v+i*8+t*8,e*9.95);k.box(...L(X,y-1.9+Math.abs(t-.5)*-2.2,Z),.8,1.9+Math.abs(t-.5)*2.2,2.05,A,'#7d7565')}}}
 // yol kenarı: direkler, tabelalar, ağaçlar
 const tel=[],teller=()=>{if(!tel.length)return;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(tel,3));G.add(new T.LineSegments(g,telM??=new T.LineBasicMaterial({color:'#3b3b38'})))};
 const levha=(s,d,mat,w,h,y,sag=true)=>{if(yanK(r,s,d)<7)return;const[x,z,a]=nokta(r,s,d),Y=hSD(r,s,d,x,z),m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(...L(x,Y+y+h/2,z));m.rotation.y=a+(sag?Math.PI:0);G.add(m);const n=new T.Mesh(m.geometry,arkaM??=new T.MeshLambertMaterial({color:'#8d9396'}));n.position.copy(m.position);n.rotation.y=m.rotation.y+Math.PI;const o=sag?1:-1;n.position.x+=Math.sin(a)*.03*o;n.position.z+=Math.cos(a)*.03*o;G.add(n);for(const e of w>1.6?[-.36,.36]:[0])k.box(...L(x+Math.cos(a)*w*e+Math.sin(a)*.08*o,Y-.2,z-Math.sin(a)*w*e+Math.cos(a)*.08*o),.11,y+h+.1,.11,a,'#8d9396');direk(x,z,.2)};
 const kmy=v=>Math.max(1,Math.round(v/KM));
 for(let j=0;j<CH;j+=8){const s=s0+j,c=sehirde(r,s,40),neh=r.nehir.some(v=>Math.abs(s-v)<72),tes=r.tesis.find(t=>Math.abs(s-t.s)<44);if(s<60||s>r.L+100||r.kapi&&Math.abs(s-r.kapi)<145)continue;
  if(j%48===0){const[x,z,a]=nokta(r,s,24),y=hSD(r,s,24,x,z);if(!c&&!neh&&!(tes?.y>0)&&yanK(r,s,24)>7){k.box(...L(x,y-.4,z),.24,9.4,.24,a,'#7a6248');k.box(...L(x,y+8.3,z),2.2,.14,.14,a,'#7a6248');const[x2,z2,a2]=nokta(r,s+48,24),y2=hSD(r,s+48,24,x2,z2);if(!sehirde(r,s+48,40)&&!r.nehir.some(v=>Math.abs(s+48-v)<72))for(const e of[-1,0,1]){let p=null;for(let i=0;i<=5;i++){const t=i/5,q=L(lerp(x+Math.cos(a)*e,x2+Math.cos(a2)*e,t),lerp(y,y2,t)+8.45-Math.sin(t*Math.PI)*1.1,lerp(z-Math.sin(a)*e,z2-Math.sin(a2)*e,t));if(p)tel.push(...p,...q);p=q}}}}
  if(j%40===0&&!c)for(const e of[1,-1]){const[x,z,a]=nokta(r,s,e*9.9),y=hSD(r,s,e*9.9,x,z);if(yanK(r,s,e*9.9)<7)continue;k.box(...L(x,y-.1,z),.12,.85,.06,a,'#f1efe8');k.box(...L(x,y+.5,z),.125,.16,.07,a,e<0?'#d3202e':'#e9a11f')}
  if(c&&j%40===0)for(const e of[1,-1]){const[x,z,a]=nokta(r,s+12,e*10.6);k.box(...L(x,ry(r,s),z),.16,7.6,.16,a,'#6b7075');const[X,Z]=nokta(r,s+12,e*9.5);k.box(...L(X,ry(r,s)+7.5,Z),2.4,.12,.22,a,'#6b7075');const[X2,Z2]=nokta(r,s+12,e*8.6);kb.box(...L(X2,ry(r,s)+7.36,Z2),.8,.1,.3,a,'#fff3c8');direk(x,z,.14);if(ilk)V.lamba(X2,ry(r,s)+7.2,Z2)}
  // ağaç kümeleri ve çalılar
  if(!neh)for(let q=0;q<2;q++){const t=h32(s|0,q+7),e=h32(s|0,q+17)<.5?1:-1,d=e*(c?10.7:16+h32(s|0,q+27)*95);if(c?(q||j%40!==16):t>.34)continue;if(!c&&(tes&&d*tes.y>0||Math.abs(d-24)<3||yanK(r,s,d)<8||yanK(r,s+8,d)<8||yanD(r,s)&&Math.abs(d-48)<6))continue;const[x,z]=nokta(r,s+(c?0:h32(s|0,q+5)*8),d),y=hSD(r,s,d,x,z),b=c?1.5:1.1+h32(s|0,q+9)*1.5,kv=!c&&t<.07;if(kv){k.box(...L(x,y-.3,z),.22,2.4,.22,0,'#6b553a');k.geo(KON,...L(x,y+1.6,z),'#3f5a34',[1.15,7.5,1.15])}else{k.box(...L(x,y-.3,z),.26,b*1.7,.26,0,'#6b553a');k.geo(YAP,...L(x,y+b*2.05,z),['#5d7038','#6d7b3e','#4f6a3c'][h32(s|0,q+3)*3|0],[b*1.35,b*1.15,b*1.35],s)}if(!c||1)direk(x,z,.24)}}
 teller();
 // mesafe ve şehir tabelaları
 const ileri=s=>r.yer.filter(c=>c.s0>s+250),geri=s=>[{n:'Mardin',s1:0},...r.yer].filter(c=>c.s1<s-250).reverse();
 for(let s=Math.ceil(s0/1150)*1150;s<s0+CH;s+=1150){if(s<200||s>r.L-150||sehirde(r,s,110)||r.nehir.some(v=>Math.abs(s-v)<90)||r.tesis.some(t=>Math.abs(s-t.s)<70))continue;const f=ileri(s).slice(0,3),g=geri(s).slice(0,3);if(f.length)levha(s,-14.5,tabela(f.map(c=>[c.n,kmy(c.s0-s)]),'#17479e',4.6,.45+f.length*.8),4.6,.45+f.length*.8,2.1);if(g.length)levha(s+30,14.5,tabela(g.map(c=>[c.n,kmy(s-c.s1)]),'#17479e',4.6,.45+g.length*.8),4.6,.45+g.length*.8,2.1,false)}
 const icte=s=>s>=s0&&s<s0+CH;
 for(let s=Math.ceil(s0/1900)*1900+620;s<s0+CH;s+=1900)if(icte(s)&&!sehirde(r,s,120)){levha(s,-11.6,tabela(['90'],'',1,1,{yuv:1}),1,1,1.9);levha(s+20,11.6,tabela(['90'],'',1,1,{yuv:1}),1,1,1.9,false)}
 for(const c of r.yer){if(icte(c.s0-60)){levha(c.s0-60,-14.2,tabela([c.n.toLocaleUpperCase('tr'),`Nüfus ${c.nuf}, rakım ${c.y} m`],'#17479e',4.4,1.7,{b:1}),4.4,1.7,1.9);levha(c.s0-40,-11.4,tabela(['50'],'',1,1,{yuv:1}),1,1,1.9)}
  if(icte(c.s1+60)&&c!==r.yer[r.yer.length-1]){levha(c.s1+60,14.2,tabela([c.n.toLocaleUpperCase('tr'),`Nüfus ${c.nuf}, rakım ${c.y} m`],'#17479e',4.4,1.7,{b:1}),4.4,1.7,1.9,false);levha(c.s1+40,11.4,tabela(['50'],'',1,1,{yuv:1}),1,1,1.9,false)}}
 if(icte(70)&&n===0)levha(70,14.2,tabela(['MARDİN','Nüfus 890 bin, rakım 1083 m'],'#17479e',4.4,1.7,{b:1}),4.4,1.7,1.9,false);
 const kah={D:[[300,['Dara Antik Kenti','ters yönde']]],U:[]}[r.id]||[];for(const[s,t]of kah)if(0)levha(s,-14,tabela(t,'#6b3f22',4,1.4),4,1.4,2);
 for(const t of r.tesis)if(icte(t.s-420)&&t.y<0||icte(t.s+420)&&t.y>0){const s=t.s+(t.y<0?-420:420);levha(s,t.y*14.4,tabela(['Dinlenme tesisi','1,5 km'],'#17479e',4,1.5),4,1.5,2,t.y<0)}
 // tesisler
 for(const t of r.tesis)if(icte(t.s)){const e=t.y,Y=ry(r,t.s),F=(u,d)=>nokta(r,t.s+u,e*d),bx=(u,d,y,w,h,D,c,kt)=>{const[x,z,a]=F(u,d);k.box(...L(x,Y+y,z),w,h,D,a,c);if(kt)kati(x,z,w,D,a)};
  for(const u of[-7,7]){bx(u,22,0,.4,4.6,.4,'#e9ebea',1);bx(u,30,0,.4,4.6,.4,'#e9ebea',1)}bx(0,26,4.6,14,.75,24,'#f1f1ed');bx(0,26,4.75,14.2,.35,24.2,'#c8202e');bx(0,26,-.02,9,.2,20,'#8d8a83');for(const u of[-7,0,7]){bx(u,26,.15,.9,1.7,.6,'#e9e6dc',1);bx(u,26,1.1,.92,.45,.62,'#20303c')}
  bx(4,44,0,9,4,24,'#efe9da',1);bx(4,39.4,.3,.12,2.5,20,'#43606c');bx(4,39.2,3,1.4,.5,22,'#c8202e');const m=new T.Mesh(new T.PlaneGeometry(9,1.3),tabela(['TAŞOVA PETROL'],'#c8202e',9,1.3)),[x,z,a]=F(4,38.4);m.position.set(...L(x,Y+4.3,z));m.rotation.y=a+(e>0?-Math.PI/2:Math.PI/2);G.add(m);const m2=m.clone(),[x2,z2]=F(0,13.9);m2.position.set(...L(x2,Y+5.1,z2));m2.scale.set(.7,.7,1);G.add(m2);bx(-26,16,0,.3,7,.3,'#6b7075',1);bx(-26,16,4.6,2.4,2.6,.35,'#c8202e');if(ilk)for(const u of[-8,0,8]){const p=F(u,26);V.lamba(p[0],Y+4.4,p[1])}}
 // yolun sonu
 if(r.kapi&&icte(r.kapi))sinirKapisi(r,L,k,G,ilk,kati,levha);
 if(!r.kapi&&icte(r.L-22)){const Y=ry(r,r.L-22);for(let i=-4;i<=4;i++){const[x,z,a]=nokta(r,r.L-22,i*2.1);k.box(...L(x,Y,z),2,.9,.5,a,i%2?'#e9e6dc':'#d3202e')}levha(r.L-24,-4,tabela(['YOL ÇALIŞMASI','Buradan öteye geçiş yok'],'#b36a10',5,1.7,{b:1}),5,1.7,1.4)}
 // şehir
 for(const c of r.yer)if(c.s1>s0-10&&c.s0<s0+CH)sehir(r,c,s0,L,k,G,ilk,kati,direk,O,oy);
 const m=k.mesh(mt);if(m)G.add(m);const m2=kb.mesh(bt??=new T.MeshBasicMaterial({vertexColors:true}));if(m2)G.add(m2);G.traverse(o=>{o.updateMatrix();o.matrixAutoUpdate=false});G.updateMatrixWorld(true);sc.add(G);return{G,r,n,s:s0+CH/2}}
// hayali sınır kapısı: saçak, kulübeler, idare binası, antrepo ve kapalı demir kapı
function sinirKapisi(r,L,k,G,ilk,kati,levha){const K=r.kapi,Y=ry(r,K),bx=(u,d,y,w,h,D,c,kt)=>{const[x,z,a]=nokta(r,K+u,d);k.box(...L(x,Y+y,z),w,h,D,a,c);if(kt&&ilk)kati(x,z,w,D,a)},yaz=(t,bg,w,h,u,d,y,ters)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),tabela(t,bg,w,h)),[x,z,a]=nokta(r,K+u,d);m.position.set(...L(x,Y+y,z));m.rotation.y=a+(ters?0:Math.PI);G.add(m)};
 for(const e of[1,-1])for(let u=-96;u<96;u+=8){const F=(u,d)=>{const[x,z]=nokta(r,K+u,e*d);return L(x,Math.max(ry(r,K+u),h(x,z))+.05,z)};for(const[a,b]of[[9,20],[20,34],[34,46]]){const q=[F(u,a),F(u+8,a),F(u+8,b),F(u,b)];k.quad(e>0?q:q.reverse(),[0,1,0],rgb('#5a5b5e'))}}
 for(const d of[-19,0,19])for(const u of[-9,9])bx(u,d,0,d?.7:.6,6.6,.7,'#e9ebea',1);bx(0,0,6.6,44,1.1,24,'#f1f1ed');bx(0,0,6.75,44.3,.45,24.3,'#17479e');bx(0,0,6.45,42,.16,22,'#cfd4d6');
 yaz(['TAŞOVA SINIR KAPISI'],'#17479e',15,1.5,-12.3,0,8.4);yaz(['TÜRKİYE\'YE HOŞ GELDİNİZ'],'#17479e',15,1.5,12.3,0,8.4,1);
 for(const e of[1,-1]){bx(0,e*11.6,0,3,.22,9,'#b9b6ae');bx(0,e*11.6,.2,2.3,2.7,3.6,'#eef0ef',1);bx(0,e*11.6,1.2,2.36,1,3.1,'#1d2b34');bx(0,e*11.6,2.9,2.9,.2,4.3,'#17479e');for(let i=0;i<4;i++)bx(-4.2,e*(9.95),.2+i*.25,.22,.25,.22,i%2?'#f4f2ea':'#d3202e')}
 bx(16,35,0,13,7.4,34,'#efe9da',1);bx(16,28.4,1,.12,1.7,30,'#43606c');bx(16,28.4,4.3,.12,1.7,30,'#43606c');bx(16,35,7.4,13.8,.5,34.8,'#17479e');bx(-52,-34,0,20,8,44,'#d5d8d6',1);bx(-52,-34,8,20.6,.5,44.6,'#8d9396');for(const u of[-66,-52,-38])bx(u,-23.9,0,.15,4.6,6,'#6b7075');
 for(let d=-45;d<=45;d+=2.5)bx(104,d,0,.1,3.2,.1,'#6b7075');bx(104,0,1.4,91,.1,.08,'#6b7075');bx(104,0,3,91,.1,.08,'#6b7075');for(const e of[1,-1])bx(104,e*5,.3,8.4,2.6,.12,'#8a9196');bx(104,0,0,92,.4,.6,'#b9b6ae',1);for(const e of[1,-1])bx(0,e*46,0,.4,2.6,206,'#cfc8b6',1);
 yaz(['GEÇİŞ KAPALI','Buradan öteye geçiş yok'],'#b36a10',5.5,1.6,103.6,-5,3.6);if(ilk)for(const u of[-8,8])for(const d of[-10,10]){const p=nokta(r,K+u,d);V.lamba(p[0],Y+6.4,p[1])}
 levha(K-190,-14.4,tabela(['SINIR KAPISI','Yavaşla, gümrük kontrolü'],'#17479e',4.6,1.7,{b:1}),4.6,1.7,2)}
let telM,arkaM,bt;
const hSD=(r,s,d,x,z)=>{const dout=Math.max(Math.abs(x)-B.CX,Math.abs(z)-B.CZ),v=dogal(r,s,d,x,z);if(dout<200&&s<700)return lerp(lerp(ry(r,s),B.h(x,z),sm(HW+1.6,60,Math.abs(d))),v,sm(0,200,dout));return v};
// şehir blokları: kapı ve sokaklar boş kalır, geri kalan cepheler caddeye bakar
function sehir(r,c,s0,L,k,G,ilk,kati,direk,O,oy){const Y=c.y,D=[0,1,2].map(()=>({p:[],u:[],c:[],i:[]})),sd=Math.round(c.s0);
 const bina=(s,d,w,dp,kat,ty,renk)=>{const[x,z,a]=nokta(r,s,d),cs=Math.cos(a),sn=Math.sin(a),top=Y+kat*3.2,P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w/2*cs+v*dp/2*sn,z-u*w/2*sn+v*dp/2*cs]),col=new T.Color(renk),b=D[ty],wl=[];
  for(let i=0;i<4;i++){const A=P[i],E=P[(i+1)%4],len=hyp(E[0]-A[0],E[1]-A[1]),U=Math.max(1,Math.round(len/8)),q=(y0,y1,v0,v1,lo)=>{const o=b.p.length/3;for(const[X,Z,y,uu,vv,l]of[[...E,y0,0,v0,lo],[...A,y0,U,v0,lo],[...A,y1,U,v1,1],[...E,y1,0,v1,1]]){b.p.push(...L(X,y,Z));b.u.push(uu,vv);b.c.push(col.r*l,col.g*l,col.b*l)}b.i.push(o,o+1,o+2,o,o+2,o+3)};q(Y-.8,Math.min(top,Y+12.8),-.8/12.8,Math.min(1,kat*3.2/12.8),.74);for(let y=Y+12.8;y<top-.1;y+=6.4){const e=Math.min(top,y+6.4);q(y,e,.5,.5+(e-y)/12.8,1)}wl.push([E[0],E[1],A[0],A[1],len,U])}
  k.box(...L(x,top-.35,z),w,.05,dp,a,ty===0?'#7d7568':'#c5bcab');if(kat>3){k.box(...L(x+cs*1.5,top-.3,z-sn*1.5),3.2,2.2,3.2,a,'#d9d2c4');k.box(...L(x-cs*2,top-.3,z+sn*2),1.7,.9,1.1,a,'#2d3f58')}
  if(ilk){kati(x,z,w,dp,a);V.detay(x,z,{ty,av:Y,top,col,wl,p:P.flat()})}};
 const st=c.stil,sur=[c.s0+44,c.s0+520],eski=s=>st==='diyar'&&s>sur[0]&&s<sur[1],bas=[c.s0+4,...c.cap.map(s=>s+4.5)],bit=[...c.cap.map(s=>s-4.5),c.s1-4];
 const ds=[HW+3,...c.par.flatMap(p=>[p-3.75-1.4,p+3.75+1.4]),c.W-2];
 for(let i=0;i<bas.length;i++)for(let j=0;j<ds.length;j+=2)for(const e of[1,-1]){const a=bas[i]+1.2,b=bit[i]-1.2,u=ds[j],v=ds[j+1],m=(a+b)/2;if(m<s0||m>=s0+CH||b-a<14||v-u<9)continue;const id=h32(sd+i*31,j*7+(e>0?3:0)),oz=ozel(c,i,j,e);if(oz){oz(r,c,a,b,u,v,e,Y,L,k,G,ilk,kati,direk);continue}
   if(id<.09){// park
    for(let q=0;q<9;q++){const s=lerp(a+4,b-4,h32(sd+q,i+j*5)),d=e*lerp(u+4,v-4,h32(sd+q*3,i*7+j)),[x,z]=nokta(r,s,d);k.box(...L(x,Y,z),.26,2.4,.26,0,'#6b553a');k.geo(YAP,...L(x,Y+3.3,z),'#567338',[2,1.8,2],q);direk(x,z,.25)}continue}
   const E=eski(m),sat=v-u>34?2:1;for(let q=0;q<sat;q++){let s=a;const dp=Math.min(E?13:14.5,(v-u)/sat-.5),d=q?v-dp/2:u+dp/2;let n=0;while(s<b-8){const w=Math.min(b-s,(E?9:13)+h32(sd+n*13+q,i*11+j)*(E?7:9));if(b-s-w<8&&b-s<30){}const ww=b-s-w<8?b-s:w,t=h32(sd+n*17,i*5+j+q*9+(e>0?50:0));if(ww>7&&t>.06){const kat=E?1+(t*2.4|0):c.g===1?2+(t*3|0):j===0&&!q?5+(t*4|0):3+(t*4|0);if(!(st==='diyar'&&(Math.abs(s+ww/2-sur[0])<ww/2+9||Math.abs(s+ww/2-sur[1])<ww/2+9)))bina(s+ww/2,e*d,dp,ww-(E?.1:1.1),kat,E?0:t<.42?1:2,E?['#6f6a66','#7d766e','#5f5c5a'][t*3|0]:['#ffffff','#f3dcb4','#e8c9a6','#dfe4e2','#f0e3cf','#d8b79a','#cfd8d4'][(t*97|0)%7])}s+=ww;n++}}}
 for(let ty=0;ty<3;ty++){const b=D[ty];if(!b.i.length)continue;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setIndex(b.i);const e=g.toNonIndexed();e.computeVertexNormals();G.add(new T.Mesh(e,duvarM()[ty]))}
 const icte=s=>s>=s0&&s<s0+CH;
 // Diyarbakır surları: bazalt duvar, burçlar, Mardinkapı ve Dağkapı
 if(st==='diyar'){const BZ=['#3f3d3c','#4a4745','#373534'],kapi=[[-c.W-20,-185],[-175,-95],[-85,-HW-3.4],[HW+3.4,85],[95,175],[185,c.W+20]];for(const[t,S]of sur.entries())if(icte(S)){for(const[a,b]of kapi){const n=Math.max(1,Math.round((b-a)/14));for(let i=0;i<n;i++){const d=lerp(a,b,(i+.5)/n),w=(b-a)/n,[x,z,h]=nokta(r,S,d);k.box(...L(x,Y-1,z),w+.05,10.5+h32(i,t)*.8,4.2,h,BZ[(i+t)%3]);for(let q=0;q<w/2.4;q++){const[X,Z]=nokta(r,S-1.7,d-w/2+1.2+q*2.4);k.box(...L(X,Y+9.5,Z),1.2,1.4,.8,h,BZ[1])}}const[x,z,h]=nokta(r,S,(a+b)/2);kati(x,z,b-a,4.2,h)}
    for(const d of[-HW-7.5,HW+7.5,-135,135]){const[x,z]=nokta(r,S,d);k.geo(SILV,...L(x,Y-1,z),BZ[0],[6,14,6]);k.geo(SILV,...L(x,Y+12.6,z),BZ[1],[6.5,1.4,6.5]);direk(x,z,6)}
    const[x,z,h]=nokta(r,S,0);k.box(...L(x,Y+7.4,z),25,3.6,4,h,BZ[1]);const m=new T.Mesh(new T.PlaneGeometry(9,1.5),tabela([t?'DAĞKAPI':'MARDİNKAPI'],'#6b3f22',9,1.5));const p=nokta(r,S-2.1,0);m.position.set(...L(p[0],Y+9,p[1]));m.rotation.y=h+Math.PI;G.add(m)}}
 if(st==='antep'&&icte(c.s0+520)){const[x,z]=nokta(r,c.s0+520,c.W+95);k.geo(new T.CylinderGeometry(44,82,26,28).translate(0,13,0),...L(x,Y-2,z),'#a99468');for(let i=0;i<16;i++){const a=i/16*6.283,X=x+Math.cos(a)*40,Z=z+Math.sin(a)*40;k.box(...L(X,Y+23,Z),16.2,9,2.4,-a+Math.PI/2,'#cdb88b');if(i%2)k.geo(SILV,...L(X,Y+22,Z),'#c2ab7b',[4,13,4])}k.box(...L(x,Y+24,z),20,7,14,.4,'#d6c398')}
 if(st==='urfa'&&icte(c.s0+520)){const[x,z,a]=nokta(r,c.s0+520,c.W+90);k.geo(new T.CylinderGeometry(52,92,34,9).translate(0,17,0),...L(x,Y-3,z),'#c3a878');for(let i=0;i<9;i++){const q=i/9*6.283;k.box(...L(x+Math.cos(q)*48,Y+29,z+Math.sin(q)*48),34,5.5,2.4,-q+Math.PI/2,'#d8c08e')}for(const e of[-7,7]){const X=x+Math.sin(a)*e-Math.cos(a)*36,Z=z+Math.cos(a)*e+Math.sin(a)*36;k.geo(SILV,...L(X,Y+30,Z),'#e2cd9b',[1.7,17,1.7]);k.box(...L(X,Y+47,Z),4.4,1.2,4.4,a,'#ead9ae')}}}
// özel bloklar: cami ve meydanlar
function cami(tas,kub,kare){return(r,c,a,b,u,v,e,Y,L,k,G,ilk,kati)=>{const m=(a+b)/2,d=(u+v)/2,F=(s,q)=>nokta(r,m+s,e*(d+q)),bx=(s,q,y,w,h,D,col,kt)=>{const[x,z,A]=F(s,q);k.box(...L(x,Y+y,z),w,h,D,A,col);if(kt)kati(x,z,w,D,A)},s2=Math.min(b-a,60)/2,g=Math.min(v-u,60)/2;
  bx(0,0,0,g*2,.12,s2*2,'#cfc6b2');bx(0,g-9,0,16,9,s2*1.5,tas,1);for(const q of[-1,1]){bx(q*(s2-1),0,0,g*2-2,3,.8,tas,1);for(let i=0;i<5;i++)bx(q*(s2-3.2),-g+5+i*5,0,.5,3.6,.5,kub);bx(q*(s2-2.4),-g+15,3.6,24,.4,3.4,tas)}
  const[x,z]=F(0,g-9);k.geo(KUB,...L(x,Y+9,z),kub,[7.4,6.4,7.4]);for(const q of[-1,1]){const[X,Z]=F(q*s2*.52,g-9);k.geo(KUB,...L(X,Y+9,Z),kub,[3.6,3.2,3.6])}const[mx,mz,A]=F(s2-6,g-19);if(kare){k.box(...L(mx,Y,mz),5,30,5,A,tas);k.box(...L(mx,Y+20,mz),5.8,.7,5.8,A,kub);k.box(...L(mx,Y+30,mz),3.4,4,3.4,A,tas);k.geo(KON,...L(mx,Y+34,mz),kub,[2.4,5,2.4])}else{k.geo(SILV,...L(mx,Y,mz),tas,[1.5,30,1.5]);k.geo(SILV,...L(mx,Y+22,mz),kub,[2.5,1,2.5]);k.geo(KON,...L(mx,Y+30,mz),'#6b7075',[1.7,7,1.7])}kati(mx,mz,kare?5:3,kare?5:3,A);const[fx,fz]=F(0,-6);k.geo(SILV,...L(fx,Y,fz),tas,[2.2,1,2.2]);k.geo(KON,...L(fx,Y+3,fz),'#6b7075',[3,1.6,3]);for(let i=0;i<6;i++){const t=i*1.047;k.box(...L(fx+Math.cos(t)*2.4,Y+.9,fz+Math.sin(t)*2.4),.22,2.2,.22,t,kub)}}}
function balikli(r,c,a,b,u,v,e,Y,L,k,G,ilk,kati){const m=(a+b)/2,d=(u+v)/2,F=(s,q)=>nokta(r,m+s,e*(d+q)),bx=(s,q,y,w,h,D,col,kt)=>{const[x,z,A]=F(s,q);k.box(...L(x,Y+y,z),w,h,D,A,col);if(kt)kati(x,z,w,D,A)},g=(v-u)/2-2,s2=(b-a)/2-3;bx(0,0,0,g*2,.1,s2*2,'#d6cba8');bx(0,-4,.08,16,.12,s2*2-10,'#2f7f78',1);for(const q of[-1,1])bx(0,-4+q*8.4,0,.8,.7,s2*2-9,'#e6d6a8');for(let i=0;i<9;i++){const s=-s2+6+i*(s2*2-12)/8;bx(s,9,0,.9,4.4,.9,'#e2cd9b');bx(s,9,4.4,1.4,.5,(s2*2-12)/8+.2,'#ead9ae')}bx(0,g-6,0,10,7.5,s2*2-8,'#dcc591',1);for(const s of[-14,0,14]){const[x,z]=F(s,g-6);k.geo(KUB,...L(x,Y+7.5,z),'#c9b27c',[4.6,4,4.6])}const[x,z]=F(s2-6,6);k.geo(SILV,...L(x,Y,z),'#e2cd9b',[1.3,24,1.3]);k.geo(KON,...L(x,Y+24,z),'#6b7075',[1.5,5,1.5]);for(let i=0;i<7;i++){const[X,Z]=F(-s2+5+i*9,-g+3);k.box(...L(X,Y,Z),.26,2.4,.26,0,'#6b553a');k.geo(YAP,...L(X,Y+3.3,Z),'#567338',[1.9,1.7,1.9],i)}}
// Kızıltepe'deki gazino: önü masalı avlu, arkada sahne ve bina
const gazYer=(r,c,s,q)=>{const a=c.cap[2]+5.7,b=c.cap[3]-5.7;return nokta(r,(a+b)/2+s,-(95.2+q))};
export function gazino(){const r=R[1],c=r.yer[0];return{F:(s,q)=>gazYer(r,c,s,q).slice(0,2),yol:nokta(r,(c.cap[2]+c.cap[3])/2,-90).slice(0,2),a:r.a[Math.round(c.cap[2]/DS)]}}
function gazinoBlok(r,c,a,b,u,v,e,Y,L,k,G,ilk,kati){const bx=(s,q,y,w,h,D,col,kt)=>{const[x,z,A]=gazYer(r,c,s,q);k.box(...L(x,Y+y,z),w,h,D,A,col);if(kt)kati(x,z,w,D,A)};bx(0,30,0,60,.1,60,'#8e8779');bx(0,62,0,18,8,54,'#3a2430',1);bx(0,52.7,6.2,.5,1.9,50,'#c9a24a');bx(0,48,0,8,.7,14,'#5b3b26',1);for(const s of[-7.4,7.4])bx(s,49,.7,.4,5,.4,'#c9a24a');{const pb=(s,q,y,w,h,D,col)=>{const[x,z,A]=gazYer(r,c,s,q);G.kb.box(...L(x,Y+y,z),w,h,D,A,col)};pb(0,51.8,1,.3,4.6,14.6,'#8c2434');for(let i=0;i<9;i++)pb(-6.4+i*1.6,51.6,1,.2,4.6,.5,i%2?'#a52c3e':'#701a28');pb(0,48,.71,7.6,.03,13.4,'#4a3020');for(let i=0;i<13;i++){const t=i/12;pb(-26+t*52,14,3.1-Math.sin(t*Math.PI)*.4,.12,.12,.12,['#ffd98a','#ff9b8a','#a8e0ff'][i%3]);pb(-26+t*52,2,3.1-Math.sin(t*Math.PI)*.4,.12,.12,.12,['#a8e0ff','#ffd98a','#ff9b8a'][i%3])}for(const[s,q]of[[-16,16],[-6,20],[7,17],[17,21],[-12,30],[2,31],[14,33]])pb(s,q,.8,.12,.2,.12,'#ffd98a');for(let i=0;i<30;i++)pb(-24+i*1.65,52.4,8.2,.25,.2,.25,'#ffd98a');if(ilk)for(const[s,q]of[[0,44],[-7,42],[7,42],[-14,20],[4,22],[15,24],[-4,8]]){const p=gazYer(r,c,s,q);V.lamba(p[0],Y+4,p[1])}}for(const s of[-26,26])for(const q of[2,14])bx(s,q,0,.5,3,.5,'#c9a24a',1);
 for(const[s,q]of[[-16,16],[-6,20],[7,17],[17,21],[-12,30],[2,31],[14,33]]){bx(s,q,0,1.5,.74,1.5,'#7a2a30',1);bx(s,q,.74,1.6,.05,1.6,'#f3efe6');for(const[i,j]of[[1.25,0],[-1.25,0]])bx(s+j,q+i,0,.5,.46,.5,'#4a3420');if(ilk){}}
 const[x,z,A]=gazYer(r,c,0,52.2),m=new T.Mesh(new T.PlaneGeometry(13,1.7),tabela(['ALTIN GAZİNO']  ,'#a01c30',13,1.7));m.material=new T.MeshBasicMaterial({map:m.material.map});m.position.set(...L(x,Y+6.3,z));m.rotation.y=A+Math.PI/2;G.add(m)}
const ULU=cami('#4a4745','#8d8576',true),KUC=cami('#e0cfa0','#c9b27c',false),orta=c=>c.cap.length>>1;
function ozel(c,i,j,e){if(c.n==='Kızıltepe'&&i===3&&j===2&&e===-1)return gazinoBlok;if(c.stil==='diyar'&&i===3&&j===2&&e===1)return ULU;if(c.stil==='urfa'&&i===6&&j===2&&e===1)return balikli;if(!c.stil&&i===orta(c)&&j===0&&e===-1)return KUC;if(c.stil==='antep'&&i===5&&j===2&&e===-1)return KUC;if(c.stil==='diyar'&&i===10&&j===2&&e===-1)return KUC;return null}
// kameranın çevresindeki dilimleri kur ve bırak
export const gor={v:2300};let bekT=0;
export function guncelle(x,z,hepsi){if(!hazir||!sc)return;const dis=Math.max(Math.abs(x)-B.CX,Math.abs(z)-B.CZ);let L=[];if(dis>-1400){const q=yer(x,z);if(q&&Math.abs(q.d)<1500){const r=q.r,s=q.s,V2=gor.v;for(let n=Math.max(0,Math.floor((s-V2)/CH));n<=Math.min(Math.ceil((r.L+320)/CH)-1,Math.floor((s+V2)/CH));n++)L.push([Math.abs(n*CH+CH/2-s),r,n]);L.sort((a,b)=>a[0]-b[0]);let k=hepsi||1;for(const[,o,n]of L){const id=o.id+n;if(!chunks.has(id)){chunks.set(id,dilim(o,n));if(--k<=0)break}}
   for(const[id,c]of chunks)if(c.r!==r||Math.abs(c.s-s)>V2+500)sil(id,c);else c.G.visible=Math.abs(c.s-s)<V2+130}}else for(const[id,c]of chunks)sil(id,c);
 if(ov){const t=sm(-200,1500,dis);ov.m.position.set(x*t,lerp(ov.y,(()=>{const q=t>0&&yer(x,z);return q?ry(q.r,q.s)-(q.r.nehir.some(v=>Math.abs(v-q.s)<2600)?13:11):ov.y})(),t),z*t)}}
function sil(id,c){sc.remove(c.G);c.G.traverse(o=>o.geometry?.dispose());chunks.delete(id)}
export const say=()=>chunks.size;
// küçük harita ve bölge haritası için yol çizgileri
export function ciz(k,f,x,z,m,w){for(const r of R){let on=false;k.beginPath();for(let i=0;i<r.x.length&&i*DS<r.L;i+=m>4000?20:3){const p=hyp(r.x[i]-x,r.z[i]-z)<m;if(!p){on=false;continue}const q=f(r.x[i],r.z[i]);on?k.lineTo(...q):k.moveTo(...q);on=true}k.lineWidth=w;k.strokeStyle='#4a4c50';k.stroke();if(m<4000)for(const c of r.yer){const p=nokta(r,(c.s0+c.s1)/2);if(hyp(p[0]-x,p[1]-z)>m+c.L)continue;k.lineWidth=w*.6;k.beginPath();const S=(s,a,b)=>{const p=nokta(r,s,a),q=nokta(r,s,b);k.moveTo(...f(p[0],p[1]));k.lineTo(...f(q[0],q[1]))};for(const s of c.cap)S(s,-c.W+6,c.W-6);for(const d of c.par)for(const e of[1,-1]){const p=nokta(r,c.cap[0],e*d),q=nokta(r,c.cap[c.cap.length-1],e*d);k.moveTo(...f(p[0],p[1]));k.lineTo(...f(q[0],q[1]))}k.stroke()}}}
