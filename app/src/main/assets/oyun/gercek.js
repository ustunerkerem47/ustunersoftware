// Dışarıdan alınan araç modelleri. Kaynak ve lisans: arabalar/LISANS.txt
import * as T from './three.module.min.js';
import {CARS} from './physics.js';
import {env} from './cars.js';
import {camYama} from './yeniarac.js';
const V3=T.Vector3,DOS={makam:'passat',konsept:'konsept'},veri={},geo={};
export const AGIR={otobus:{len:12.4,w:2.56,agir:1},ambulans:{len:7.5,w:2.3,agir:1}};
export const var1=id=>!!DOS[id];
const ham=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
export const al=async ad=>{for(let i=0;;i++)try{const r=await fetch(new URL('arabalar/'+ad+'.json',import.meta.url));if(!r.ok)throw Error(r.status);return await r.json()}catch(e){if(i>1)throw e;await new Promise(r=>setTimeout(r,700))}};
const cozG=q=>{const p=ham(q.p,Int16Array),n=ham(q.n,Int8Array),g=new T.BufferGeometry,P=new Float32Array(p.length);for(let i=0;i<p.length;i++)P[i]=p[i]/4000;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(n,3,true));g.setIndex(new T.BufferAttribute(ham(q.i,q.g?Uint32Array:Uint16Array),1));return g};
// uzaktan görünen hafif modeller: açılışta bir kez iner
export async function yukle(){const[u,o,a]=await Promise.all(['uzak','otobus','ambulans'].map(k=>al(k).catch(()=>null)));veri.uzak=u;veri.otobus=o;veri.ambulans=a}
export const hazir=id=>DOS[id]?!!veri.uzak:!!veri[id];
const RK={krom:'#c9ced2',siyah:'#15171a',ic:'#1c1e21',lastik:'#141517',jant:'#b9bec3',far:'#e9eef0',stop:'#8f1118',boya2:'#191b1e',sinyal:'#c9701c'};
// park ve trafik için: [geometri, malzeme, renk alır mı]
export function uzakParca(id){if(veri[id]?.g){return veri[id].g.map(q=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(ham(q.p,Float32Array),3));g.setAttribute('normal',new T.BufferAttribute(ham(q.n,Float32Array),3));g.setAttribute('uv',new T.BufferAttribute(ham(q.u,Float32Array),2));g.setIndex(new T.BufferAttribute(ham(q.i,Uint16Array),1));const im=new Image,t=new T.Texture(im);im.onload=()=>t.needsUpdate=true;im.src='data:image/webp;base64,'+q.t;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return[g,new T.MeshPhongMaterial({map:t,shininess:50,specular:'#333'}),q.ad==='govde']})}
 const d=veri.uzak[DOS[id]],c=CARS[id],P=[],N=[],C=[],I=[],q=new T.Color,ek=(k,dx=0,dy=0,dz=0,ters=1)=>{const g=cozG(k),p=g.attributes.position,n=g.attributes.normal,o=P.length/3,ix=g.index;q.set(RK[k.ad]||'#1b1d20');for(let i=0;i<p.count;i++){P.push(p.getX(i)*ters+dx,p.getY(i)+dy,p.getZ(i)*ters+dz);N.push(n.getX(i)*ters,n.getY(i),n.getZ(i)*ters);C.push(q.r,q.g,q.b)}for(let i=0;i<ix.count;i++)I.push(o+ix.getX(i))};
 let boya,cam;for(const k of d.govde){if(k.ad==='boya')boya=cozG(k);else if(k.ad==='cam')cam=cozG(k);else ek(k)}
 const zf=c.L*(1-c.front)-c.zc,zr=-c.L*c.front-c.zc;for(const z of[zf,zr])for(const e of[1,-1])for(const k of d.teker)ek(k,e*c.tr/2,c.R,z,e);
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);
 return[[boya,boyaM('#fff'),true],[cam,new T.MeshPhongMaterial({color:'#0d1114',shininess:140,specular:'#667',envMap:env,combine:T.MixOperation,reflectivity:.22}),false],[g,new T.MeshPhongMaterial({vertexColors:true,shininess:40,specular:'#333'}),false]]}
const boyaM=c=>new T.MeshPhongMaterial({color:c,shininess:130,specular:'#777',envMap:env,combine:T.MixOperation,reflectivity:.16,side:T.DoubleSide});
export const var2=id=>!!veri[DOS[id]];
export const detay=async id=>{const k=DOS[id];if(!k)return;veri[k]??=await al(k)};
// oyuncunun kullandığı ayrıntılı model
export function model(id,color){const c=CARS[id],d=veri[DOS[id]],G=geo[id]??=Object.fromEntries(['govde','teker','direksiyon'].map(k=>[k,d[k].map(q=>[q.ad,cozG(q)])])),g=new T.Group,b=new T.Group;b.position.set(0,-c.cg,c.zc);g.add(b);
 const ph=(col,sh,rf,o={})=>new T.MeshPhongMaterial({color:col,shininess:sh,specular:'#555',side:T.DoubleSide,...(rf?{envMap:env,combine:T.MixOperation,reflectivity:rf}:{}),...o}),bas=col=>new T.MeshBasicMaterial({color:col,side:T.DoubleSide});
 const M={boya:boyaM(color),boya2:ph('#17191c',110,.12),krom:ph('#c4c9cd',150,.5),siyah:ph('#101214',45,.05),ic:ph('#26282c',14,0),ickirmizi:ph('#6d1218',18,0),cam:ph('#0b0f12',150,.18,{transparent:true,opacity:.62,depthWrite:false}),far:ph('#dfe6ea',150,.35),stop:bas('#8f1118'),sinyal:ph('#d9781f',90,.1),ayna:ph('#aab4bb',160,.75),lastik:ph('#17181a',8,0),jant:ph('#b4b9be',120,.28),fren:ph('#a01218',60,0)};
 camYama(M.cam);const camL=[];const kur=(l,p)=>{for(const[ad,q]of l){const m=new T.Mesh(q,M[ad]||M.siyah);if(ad==='cam'){m.renderOrder=2;if(p===b)camL.push(m)}p.add(m)}};kur(G.govde,b);
 const dr=new T.Group;dr.position.set(...d.dk);dr.rotation.order='XYZ';b.add(dr);const di=new T.Group,eg=id==='makam'?.42:.32;
 // direksiyon milin çevresinde döner: önce mil düzleştirilir, sonra geri yatırılır
 dr.rotation.x=eg;const dn=new T.Group;dr.add(dn);di.rotation.x=-eg;dn.add(di);kur(G.direksiyon,di);
 const cv=document.createElement('canvas');cv.width=256;cv.height=56;{const k=cv.getContext('2d');k.fillStyle='#fff';k.fillRect(0,0,256,56);k.fillStyle='#17479e';k.fillRect(0,0,28,56);k.fillStyle='#111';k.font='800 42px Arial';k.textAlign='center';k.fillText('47 MRD 01',142,43,216)}
 const pt=new T.CanvasTexture(cv);pt.colorSpace=T.SRGBColorSpace;const pm=new T.MeshLambertMaterial({map:pt});for(const[y,z]of id==='makam'?[[.44,c.len/2+.004],[.5,-c.len/2-.004]]:[[.3,-c.len/2-.02]]){const o=new T.Mesh(new T.BoxGeometry(.5,.11,.015),pm);o.position.set(0,y,z);b.add(o)}
 const wh=[0,1,2,3].map(i=>{const h=new T.Group,q=new T.Group,y=new T.Group;y.rotation.y=i%2?Math.PI:0;kur(G.teker,y);q.add(y);h.add(q);h.spin=q;g.add(h);return h});
 return{g,b,cam:camL,wh,stops:[M.stop],paint:col=>M.boya.color.set(col),goz:id==='makam'?new V3(.375,1.13,-.2+c.zc):new V3(0,.93,.28+c.zc),yon:a=>dn.rotation.z=-a*6,icerde:v=>{M.cam.opacity=v?.12:.62}}}
// ayrıntılı model inene kadar uzak modelle göster
export function ara(id,color){const g=new T.Group,c=CARS[id];let b;for(const[q,m,t]of uzakParca(id)){const o=new T.Mesh(q,m);o.position.set(0,-c.cg,c.zc);g.add(o);if(t){b=m;m.color.set(color)}}return{g,stops:[],paint:v=>b.color.set(v),wh:[0,1,2,3].map(()=>{const h=new T.Group;h.spin=new T.Group;h.add(h.spin);return h})}}
