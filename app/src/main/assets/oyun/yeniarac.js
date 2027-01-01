// Dokulu araç modelleri (Gazebo Model Database, CC BY 3.0; kaynaklar arabalar/LISANS.txt) ve ortak araç malzemeleri.
import * as T from './three.module.min.js';
import {CARS} from './physics.js';
import {env} from './cars.js';
let V=null;const HAM={};
export const KAY={sedan:'sedan',taksi:'sedan',hatch:'hatch',arazi:'arazi',pikap:'pikap',cift:'pikap'};
const ham=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
export async function yukle(al){V=await al('yeni');if(V)for(const k in V)for(const q of V[k].g){const p=ham(q.p,Int16Array),n=ham(q.n,Int8Array);HAM[k+q.ad]={P:Float32Array.from(p,v=>v/4000),N:Float32Array.from(n,v=>v/126),U:ham(q.u,Float32Array),I:ham(q.i,Uint16Array)}}}
export const hazir=id=>!!(V&&KAY[id]&&V[KAY[id]]);
export const bilgi=id=>V[KAY[id]];
// Phong döşemesi: kenar ortaları yüzey normaline göre dışarı alınır, köşeli gövde yuvarlaklaşır
function bol({P,N,U,I}){const p=Array.from(P),n=Array.from(N),u=Array.from(U),out=[],ek=new Map;const orta=(a,b)=>{const k=a<b?a*70000+b:b*70000+a;let m=ek.get(k);if(m!==undefined)return m;const A=a*3,B=b*3,mx=(p[A]+p[B])/2,my=(p[A+1]+p[B+1])/2,mz=(p[A+2]+p[B+2])/2;const da=(mx-p[A])*n[A]+(my-p[A+1])*n[A+1]+(mz-p[A+2])*n[A+2],db=(mx-p[B])*n[B]+(my-p[B+1])*n[B+1]+(mz-p[B+2])*n[B+2];const dt=n[A]*n[B]+n[A+1]*n[B+1]+n[A+2]*n[B+2],s=dt>.25?.62:0;m=p.length/3;p.push(mx-s*(da*n[A]+db*n[B])/2,my-s*(da*n[A+1]+db*n[B+1])/2,mz-s*(da*n[A+2]+db*n[B+2])/2);let x=n[A]+n[B],y=n[A+1]+n[B+1],z=n[A+2]+n[B+2];const l=Math.hypot(x,y,z)||1;n.push(x/l,y/l,z/l);u.push((u[a*2]+u[b*2])/2,(u[a*2+1]+u[b*2+1])/2);ek.set(k,m);return m};
 for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],c=I[i+2],d=orta(a,b),e=orta(b,c),f=orta(c,a);out.push(a,d,f,d,b,e,f,e,c,d,e,f)}return{P:p,N:n,U:u,I:out}}
export const kur=q=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));if(q.U)g.setAttribute('uv',new T.Float32BufferAttribute(q.U,2));g.setIndex(Array.from(q.I));return g};
const GE={};export const geo=(id,ad,l=0)=>{const k=KAY[id]+ad;if(!HAM[k])return null;return GE[k+l]??=kur((()=>{let q=HAM[k];for(let i=0;i<l;i++)q=bol(q);return q})())};
const DO={};const doku=(s,k)=>DO[k]??=(()=>{const im=new Image,t=new T.Texture(im);im.onload=()=>t.needsUpdate=true;im.src='data:image/webp;base64,'+s;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t})();
// yansıma bakış açısına göre güçlenir (Fresnel)
const FRE='#include <envmap_fragment>',frn=`#ifdef USE_ENVMAP
 {float fz=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);yansit=mix(yansit,min(1.,yansit*3.4+.1),fz);}
#endif
`;
export const canli={v:null,l:new Set};
// gerçek zamanlı yansıma yalnız oyuncunun aracında
export const yansima=(m,t)=>{for(const q of m){if(q.envMap&&q.envMap!==t){const e=q.envMap.isCubeTexture!==t.isCubeTexture;q.envMap=t;if(e)q.needsUpdate=true}}};
export function parlak(m){m.parl=1;const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o?.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('void main() {','float yansit=1.;\nvoid main() {');const e=T.ShaderChunk.envmap_fragment.replace(/specularStrength \* reflectivity/g,'specularStrength * reflectivity * yansit');s.fragmentShader=s.fragmentShader.replace(FRE,frn+e)};m.customProgramCacheKey=()=>'parlak'+(m.ek||'');return m}
// gövde dokusu: saydamlık kanalı 1 boya, 0,5 lamba ve plastik, 0,25 cam
export function govdeM(id,color,o={}){const d=V[KAY[id]],m=new T.MeshPhongMaterial({color,map:doku(d.t,KAY[id]),shininess:120,specular:'#6a6a6a',envMap:env,combine:T.MixOperation,reflectivity:.2,...o});m.fren={value:0};m.ek='g';m.onBeforeCompile=s=>{s.uniforms.fren=m.fren;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float fren;')
  .replace('#include <map_fragment>',`vec4 dk=texture2D(map,vMapUv);float by=smoothstep(.72,.92,dk.a),cm=1.-smoothstep(.3,.42,dk.a);vec3 rk=diffuse;
  #if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)
  rk*=vColor;
  #endif
  float ko=smoothstep(.12,.5,max(dk.r,max(dk.g,dk.b)));diffuseColor=vec4(dk.rgb*mix(vec3(1.),rk,by*ko),1.);yansit=mix(.35+.65*by*ko,1.6,cm);float kz=(1.-by)*smoothstep(.25,.55,dk.r-max(dk.g,dk.b));`)
  .replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.05,.04)*kz*(.1+fren*.9);')};return parlak(m)}
// cam: saydam, çatlayabilir. kir: [x,y,z,yarıçap] * 3
export function camM(o={}){const m=new T.MeshPhongMaterial({color:'#0c1216',shininess:160,specular:'#8a949a',envMap:env,combine:T.MixOperation,reflectivity:.24,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false,...o});camYama(m);return m}
export function camYama(m){m.kir={value:[new T.Vector4,new T.Vector4,new T.Vector4]};m.ek='c';const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{s.uniforms.kir=m.kir;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 yP,yN;').replace('#include <begin_vertex>','#include <begin_vertex>\nyP=position;yN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 yP,yN;uniform vec4 kir[3];float cat(vec4 c){if(c.w<=0.)return 0.;vec3 d=yP-c.xyz;vec2 q=abs(yN.x)>.65?d.zy:d.xy;float r=length(d);if(r>c.w)return 0.;float a=atan(q.y,q.x)*2.7056,i=floor(a),j=fract(sin(i*12.9898+c.x*7.)*43758.5),k=fract(sin(i*78.2+c.z)*4375.5);float w=fwidth(r)*1.1+.0012,l=abs(fract(a)-.5+(j-.5)*.5+sin(r*23.+j*9.)*.05)*r/2.7;float o=(1.-smoothstep(w*.5,w*1.5,l))*step(r,c.w*(.45+.55*j));float h=abs(fract(r*(4.+2.*k)+j)-.5)/(4.+2.*k);o=max(o,(1.-smoothstep(w*.4,w*1.3,h))*step(r,c.w*.6)*.8);return max(o,1.-smoothstep(.03,.07,r));}`)
  .replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float k=max(cat(kir[0]),max(cat(kir[1]),cat(kir[2])));gl_FragColor=mix(gl_FragColor,vec4(.82,.87,.88,.95),k*.85);}')};return parlak(m)}
const tekM=id=>new T.MeshPhongMaterial({map:doku(V[KAY[id]].tt,'t'+KAY[id]),shininess:70,specular:'#555'});
// taksi tepe lambası
const TAB=(()=>{let t;return()=>t??=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const k=c.getContext('2d');k.fillStyle='#ffd21f';k.fillRect(0,0,256,64);k.fillStyle='#111';k.font='800 46px Arial';k.textAlign='center';k.fillText('TAKSİ',128,49);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()})();
const tabela=(h)=>{const g=new T.BoxGeometry(.62,.15,.16);g.translate(0,h+.07,.02);return g};
function birles(L){const P=[],N=[],U=[],I=[];for(const[g,dx,dy,dz,t]of L){const o=P.length/3,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i)*t+dx,p.getY(i)+dy,p.getZ(i)*t+dz);N.push(n.getX(i)*t,n.getY(i),n.getZ(i)*t);U.push(u.getX(i),u.getY(i))}for(let i=0;i<g.index.count;i++)I.push(o+g.index.getX(i))}return kur({P,N,U,I})}
// 4x4 donanımı: roll bar ve basamaklar
const DON=(()=>{let g;return()=>g??=(()=>{const L=[],b=(w,h,d,x,y,z)=>{const q=new T.BoxGeometry(w,h,d);q.translate(x,y,z);L.push([q,0,0,0,1])};for(const e of[1,-1]){b(.07,.07,1.9,e*.97,.42,.15);b(.07,.62,.07,e*.72,1.45,-.62);b(.07,.07,.8,e*.72,1.2,-1.05)}b(1.5,.07,.07,0,1.76,-.62);for(let i=0;i<4;i++)b(.17,.13,.07,-.48+i*.32,1.84,-.6);return birles(L)})()})();
// park ve trafik için: [geometri, malzeme, renk alır mı]
export function parca(id){const d=V[KAY[id]],te=geo(id,'teker'),L=[];for(const z of[d.zf,d.zr])for(const e of[1,-1])L.push([te,e*d.tr/2,d.R,z,e]);
 const o=[[geo(id,'govde'),govdeM(id,'#fff'),true],[geo(id,'cam'),new T.MeshPhongMaterial({color:'#10171b',shininess:150,specular:'#889',envMap:env,combine:T.MixOperation,reflectivity:.3,side:T.DoubleSide}),false],[birles(L),tekM(id),false]];
 if(id==='taksi')o.push([tabela(d.h),new T.MeshBasicMaterial({map:TAB()}),false]);if(id==='cift')o.push([DON(),new T.MeshPhongMaterial({color:'#24282b',shininess:60}),false]);return o}
const plaka=()=>plaka.m??=(()=>{const c=document.createElement('canvas');c.width=256;c.height=56;const k=c.getContext('2d');k.fillStyle='#fff';k.fillRect(0,0,256,56);k.fillStyle='#17479e';k.fillRect(0,0,28,56);k.fillStyle='#111';k.font='800 42px Arial';k.textAlign='center';k.fillText('47 MRD 01',142,43,216);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
export const plakaM=plaka;
// oyuncunun kullandığı ayrıntılı model
export function model(id,color){const c=CARS[id],d=V[KAY[id]],g=new T.Group,b=new T.Group;b.position.set(0,-c.cg,c.zc);g.add(b);const gm=govdeM(id,color,{side:T.DoubleSide}),cm=camM(),dark=new T.MeshPhongMaterial({color:'#121416',shininess:10});
 const ek=(q,m,x=0,y=0,z=0,p=b)=>{const o=new T.Mesh(q,m);o.position.set(x,y,z);p.add(o);return o};const gv=ek(geo(id,'govde',2),gm),cv=ek(geo(id,'cam',2),cm);cv.renderOrder=2;
 if(id==='arazi')ek(new T.BoxGeometry(c.w-.9,.3,c.len-.9),dark,0,.74,0);else ek(new T.BoxGeometry(c.w-.62,.3,c.len-.5),dark,0,.46,0);let yon=null,goz=null;
 if(d.ti){const im=new T.MeshPhongMaterial({map:doku(d.ti,'ic'+KAY[id]),shininess:12,side:T.DoubleSide});im.color.setScalar(1.7);ek(geo(id,'ic',1),im);const dr=new T.Group;dr.position.set(...d.dk);dr.rotation.x=.38;const dn=new T.Group,di=new T.Group;di.rotation.x=-.38;dr.add(dn);dn.add(di);ek(geo(id,'direksiyon',1),im,0,0,0,di);b.add(dr);yon=a=>dn.rotation.z=-a*6;goz=new T.Vector3(.36,1.19,.06+c.zc)}
 else{// basit iç mekân: koltuklar, torpido, direksiyon
  const H=d.h,S=(x,z)=>{ek(new T.BoxGeometry(.5,.2,.5),dark,x,H*.42,z);const s=ek(new T.BoxGeometry(.48,.62,.13),dark,x,H*.58,z-.27);s.rotation.x=-.18;ek(new T.BoxGeometry(.25,.17,.1),dark,x,H*.78,z-.36)};const z0=id==='arazi'?.15:id==='hatch'?-.1:.35;for(const x of[.4,-.4])S(x,z0);if(id!=='pikap'&&id!=='cift')for(const x of[.42,-.42])S(x,z0-.95);ek(new T.BoxGeometry(c.w-.45,.2,.42),dark,0,H*.58,z0+.85);const t=ek(new T.TorusGeometry(.18,.02,8,22),dark,.4,H*.62,z0+.52);t.rotation.order='YXZ';t.rotation.x=-.4;yon=a=>t.rotation.z=-a*6;goz=new T.Vector3(.4,H*.77,z0-.08+c.zc)}
 if(id==='cift')ek(DON(),new T.MeshPhongMaterial({color:'#24282b',shininess:60}));
 const pm=new T.MeshLambertMaterial({map:plaka()}),py={sedan:[.5,.78],hatch:[.42,.66],arazi:[.62,.72],pikap:[.6,.62],cift:[.6,.62]}[id];for(const[y,e]of[[py[0],1],[py[1],-1]])ek(new T.BoxGeometry(.5,.11,.02),pm,0,y,e*(c.len/2+.006));
 const tm=tekM(id),tg=geo(id,'teker',1),wh=[0,1,2,3].map(i=>{const h=new T.Group,q=new T.Group,o=new T.Mesh(tg,tm);o.rotation.y=i%2?Math.PI:0;q.add(o);h.add(q);h.spin=q;g.add(h);return h});
 return{g,b,wh,stops:[],fren:v=>gm.fren.value=v,paint:v=>gm.color.set(v),yon,goz,cam:[cv],boyali:[gv],canli:[gm,cm],icerde:v=>{cm.opacity=v?.1:.55},ortak:true}}
