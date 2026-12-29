// Araç gövdeleri: tek parça kabuk + kabin. Tasarımlar özgündür. x: sol, y: yukarı (yerden), z: ileri.
import * as T from './three.module.min.js';
import {CARS} from './physics.js';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sp=(l,z)=>{if(z<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(z<=l[i][0]){const a=l[i-1],b=l[i],t=(z-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return lerp(a[1],b[1],lerp(t,s,.6))}return l[l.length-1][1]};
// top: kaput-bel çizgisi, cab: kabin çatısı; konumlar arka (0) - ön (1) oranıdır
const ST={
 sedan:{n:5.2,clr:.2,top:[[0,.95],[.05,1.0],[.2,1.0],[.62,.93],[.72,.9],[.9,.8],[.97,.7],[1,.62]],belt:.93,cab:[[.13,0],[.29,1],[.36,1.0],[.5,1.02],[.57,1],[.76,0]],tum:.2,pil:[.2,.455,.655],lamp:'ince',rim:0},
 hatch:{n:5.4,clr:.2,top:[[0,.9],[.04,.98],[.6,.93],[.74,.9],[.91,.8],[.97,.7],[1,.62]],belt:.93,cab:[[.015,0],[.1,.93],[.2,1],[.42,1.02],[.53,1],[.76,0]],tum:.2,pil:[.17,.41,.63],lamp:'damla',rim:1},
 kombi:{n:6,clr:.21,top:[[0,1.0],[.04,1.05],[.62,1.02],[.78,.98],[.92,.88],[.98,.76],[1,.66]],belt:1.02,cab:[[.0,0],[.035,.97],[.1,1],[.45,1.02],[.6,1],[.8,0]],tum:.13,pil:[.06,.36,.62],lamp:'dik',rim:2},
 pikap:{n:7,clr:.32,top:[[0,1.08],[.02,1.12],[.6,1.12],[.66,1.1],[.93,1.02],[.98,.94],[1,.8]],belt:1.1,cab:[[.36,0],[.385,.95],[.43,1],[.55,1.01],[.61,1],[.755,0]],tum:.2,pil:[.4,.53,.68],lamp:'kutu',rim:3,bed:[.03,.345]},
 eski:{n:9,clr:.2,top:[[0,.84],[.015,.9],[.2,.92],[.64,.9],[.72,.88],[.97,.8],[.99,.76],[1,.66]],belt:.9,cab:[[.16,0],[.27,1],[.35,1],[.52,1],[.565,.98],[.7,0]],tum:.2,pil:[.215,.44,.62],lamp:'yuvarlak',rim:4},
 dolmus:{n:9,clr:.24,top:[[0,1.12],[.02,1.15],[.86,1.12],[.93,1.06],[.985,.94],[1,.78]],belt:1.12,cab:[[.0,0],[.02,.96],[.07,1],[.6,1.02],[.8,1],[.985,0]],tum:.12,pil:[.035,.215,.4,.585,.76],lamp:'dik',rim:2,serit:true},
 cift:{n:7,clr:.34,top:[[0,1.12],[.02,1.17],[.29,1.17],[.33,1.13],[.66,1.13],[.72,1.12],[.86,1.08],[.955,1.0],[.985,.92],[1,.78]],belt:1.13,cab:[[.295,0],[.32,.95],[.37,1],[.5,1.015],[.585,1],[.735,0]],tum:.17,pil:[.335,.475,.655],lamp:'cekik',rim:5,bed:[.025,.285]},
 makam:{n:5.6,clr:.19,top:[[0,.96],[.02,1.02],[.16,1.03],[.62,.95],[.72,.92],[.9,.82],[.975,.72],[1,.62]],belt:.95,cab:[[.1,0],[.27,.98],[.36,1.01],[.5,1.02],[.575,1],[.765,0]],tum:.2,pil:[.2,.455,.655],lamp:'genis',rim:6},
 arazi:{n:7.5,clr:.33,top:[[0,1.16],[.02,1.2],[.66,1.18],[.76,1.17],[.93,1.12],[.985,1.02],[1,.84]],belt:1.18,cab:[[0,0],[.025,.97],[.07,1],[.45,1.02],[.61,1],[.725,0]],tum:.12,pil:[.05,.245,.44,.645],lamp:'agir',rim:7}};
const V3=T.Vector3;export const env=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const k=c.getContext('2d'),g=k.createLinearGradient(0,0,0,128);g.addColorStop(0,'#5f97cc');g.addColorStop(.46,'#eef3f3');g.addColorStop(.5,'#cdbb91');g.addColorStop(.56,'#8a7a58');g.addColorStop(1,'#4d4436');k.fillStyle=g;k.fillRect(0,0,256,128);k.fillStyle='#c9b484';for(let i=0;i<24;i++)k.fillRect(i*11,56-(i*37%11),9,14);const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t})();
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]},ct=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
function geoFrom(P,U,cols,flip){const id=[],rows=P.length/3/cols;for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=j*cols+i,b=a+1,c=a+cols,d=c+1;flip?id.push(a,c,b,b,c,d):id.push(a,b,c,b,d,c)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(id);g.computeVertexNormals();return g}
function spec(id,NS){const c=CARS[id],s=ST[id],a=c.w/2,b=c.len/2,Q=[],fine=2400;let acc=0,px,pz;
 for(let i=0;i<=fine;i++){const f=-Math.PI/2+i/fine*Math.PI*2,C=Math.cos(f),S=Math.sin(f),x=a*Math.sign(C)*Math.abs(C)**(2/s.n),z=b*Math.sign(S)*Math.abs(S)**(2/s.n);if(i)acc+=Math.hypot(x-px,z-pz);Q.push([x,z,acc]);px=x;pz=z}
 const Per=acc,at=q=>{q=((q%Per)+Per)%Per;let l=0,r=fine;while(r-l>1){const m=l+r>>1;Q[m][2]<q?l=m:r=m}const t=(q-Q[l][2])/((Q[r][2]-Q[l][2])||1);return[lerp(Q[l][0],Q[r][0],t),lerp(Q[l][1],Q[r][1],t)]};
 const zf=c.L*(1-c.front)-c.zc,zr=-c.L*c.front-c.zc,ra=c.R+.055,top=z=>sp(s.top,(z+b)/c.len),bot=(z,x)=>{let y=s.clr+.05*Math.max(0,Math.abs(z)/b-.72)*3;if(Math.abs(x)>a*.72)for(const w of[zf,zr]){const d=Math.abs(z-w);if(d<ra)y=Math.max(y,c.R+Math.sqrt(ra*ra-d*d))}return y};
 const fx=y=>1-.05*clamp((.42-y)/.25,0,1)-.035*clamp((y-.72)/.35,0,1),fz=(y,z)=>z>0?1-.012*clamp((y-.52)/.3,0,1)-.012*clamp((.35-y)/.2,0,1):1-.012*clamp((y-.6)/.4,0,1);
 const pt=(q,y,o=0)=>{const[x,z]=at(q),n=[Math.sign(x)*Math.abs(x/a)**(s.n-1)/a,Math.sign(z)*Math.abs(z/b)**(s.n-1)/b],l=Math.hypot(...n)||1;return[x*fx(y)+n[0]/l*o,y,z*fz(y,z)+n[1]/l*o]};
 const sOf=(z,side)=>{let l=0,r=fine/2;while(r-l>1){const m=l+r>>1;Q[m][1]<z?l=m:r=m}return side>0?Q[l][2]:Per-Q[l][2]};
 return{c,s,a,b,Per,at,top,bot,pt,sOf,zf,zr,fx}}
ST.konsept=ST.makam;
export function build(id,color,lo){const e=spec(id),{c,s,a,b,Per,at,top,bot,pt,sOf}=e,NS=lo?64:200,NY=lo?5:10,HY=1.3;
 // kabuk
 const P=[],U=[],deck=lo?[.06,1]:[.02,.07,.2,.55,1];for(let j=0;j<=NY;j++)for(let i=0;i<=NS;i++){const q=i/NS*Per,[x,z]=at(q),y0=bot(z,x),y=lerp(y0,Math.max(top(z),y0+.02),j/NY);P.push(...pt(q,y));U.push(i/NS,y/HY)}
 for(const d of[0,...deck])for(let i=0;i<=NS;i++){const q=i/NS*Per,[x,z]=at(q),y=top(z),p=pt(q,y);const cr=.035*(1-(1-d)**2);P.push(p[0]*(1-d),y+cr,p[2]*(d>.5?.995:1));U.push(.002,.995)}
 const shell=geoFrom(P,U,NS+1,false);
 // kabuk dokusu
 const PX=lo?1024:2048,PY=lo?128:256,[tc,k]=canvas(PX,PY),X=q=>q/Per*PX,Y=y=>PY-y/HY*PY;
 const paintShell=col=>{k.fillStyle=col;k.fillRect(0,0,PX,PY);const R=(q0,q1,y0,y1,f)=>{k.fillStyle=f;k.fillRect(X(Math.min(q0,q1)),Y(y1),Math.abs(X(q1)-X(q0)),Y(y0)-Y(y1))},S=(z0,z1,y0,y1,f)=>{R(sOf(z0,1),sOf(z1,1),y0,y1,f);R(sOf(z1,-1),sOf(z0,-1),y0,y1,f)},Z=t=>t*c.len-b;
  const pk=id==='pikap'||id==='cift'||id==='arazi',c4=id==='cift',mk=id==='makam',az=id==='arazi',es=id==='eski',dm=id==='dolmus',F=Per/2,w=c.w;
  if(s.serit){S(Z(0),Z(1),.62,.8,'#1f5fa8');R(0,Per,.62,.8,'#1f5fa8');R(0,Per,.83,.86,'#1f5fa8')}
  k.fillStyle='rgba(0,0,0,.16)';k.fillRect(0,Y(s.clr+.16),PX,PY);R(0,Per,.0,s.clr+(es?.03:.09),'#191b1d');
  for(const zc of[e.zf,e.zr])for(const sd of[1,-1]){k.fillStyle='rgba(0,0,0,.35)';const q=X(sOf(zc,sd)),r=c.R+.085;k.beginPath();k.ellipse(q,Y(c.R),r/Per*PX,r/HY*PY,0,0,7);k.fill()}
  // kapı çizgileri ve kollar
  const L=s.pil,ln='rgba(10,12,14,.62)',y0=s.clr+.12,y1=s.belt+.02,doors=c4?[[.345,.475],[.475,.7]]:az?[[.255,.44],[.44,.69]]:dm?[[.76,.93],[.4,.585]]:pk?[[L[0]+.005,L[1]],[L[1],L[2]+.03]]:id==='kombi'?[[.36,.62],[.62-.26+.26,.745]]:[[Math.max(L[0],.24),L[1]],[L[1],L[2]+.055]];
  for(const[u,v]of doors){for(const z of[u,v])S(Z(z)-.006,Z(z)+.006,y0,y1,ln);S(Z(u),Z(v),y0-.006,y0+.008,ln);S(Z(u)+.08,Z(u)+.25,s.belt-.13,s.belt-.095,es?'#c9ccd0':'rgba(12,14,16,.7)')}
  S(Z(.05),Z(.95),s.belt-.215,s.belt-.2,'rgba(255,255,255,.18)');S(Z(.05),Z(.95),s.belt-.232,s.belt-.215,'rgba(0,0,0,.16)');if(es)S(Z(.03),Z(.97),.5,.525,'#c9ccd0');if(mk){S(Z(.12),Z(.88),s.clr+.11,s.clr+.125,'#c9ced1');S(Z(.11),Z(.75),s.belt-.012,s.belt+.006,'#c9ced1')}if(az)S(Z(.06),Z(.72),s.belt-.012,s.belt+.01,'#c9ced1');if(c4||az)for(const zc of[e.zf,e.zr])S(zc-c.R-.16,zc+c.R+.16,c.R*.9,c.R*2.42,'rgba(20,22,24,.0)');if(id==='kombi'||id==='pikap')S(Z(.12),Z(.86),.44,.54,'#22262a');
  // ön yüz
  const g='#15181b',ty=top(b*.985);if(es){R(F-w*.42,F+w*.42,.5,.7,g);for(let i=0;i<4;i++)R(F-w*.4,F+w*.4,.53+i*.042,.538+i*.042,'#8d9296');R(F-w*.55,F+w*.55,.33,.43,'#c3c7cb')}
  else if(c4){k.fillStyle=g;k.beginPath();for(const[u,v]of[[-.25,.98],[.25,.98],[.33,.8],[.24,.56],[-.24,.56],[-.33,.8]])k.lineTo(X(F+w*u),Y(v));k.fill();for(let i=0;i<3;i++)R(F-w*(.235+.03*(i===1)),F+w*(.235+.03*(i===1)),.63+i*.11,.665+i*.11,'#b9bec2');R(F-w*.52,F+w*.52,.36,.53,'#23272a');R(F-w*.2,F+w*.2,.385,.5,'#0f1113');for(const d of[-1,1])R(F+d*w*.36,F+d*w*.44,.41,.49,'#e9eef0')}
  else if(az){R(F-w*.34,F+w*.34,.64,1.0,g);for(let i=0;i<4;i++)R(F-w*.33,F+w*.33,.68+i*.085,.72+i*.085,'#c6cbcf');R(F-w*.34,F+w*.34,.995,1.03,'#d5d9dc');R(F-w*.52,F+w*.52,.36,.56,'#23272a');R(F-w*.24,F+w*.24,.38,.52,'#0f1113');for(const d of[-1,1])R(F+d*w*.37,F+d*w*.44,.42,.5,'#eef2f3')}
  else if(mk){R(F-w*.33,F+w*.33,.545,.695,g);for(let i=0;i<4;i++)R(F-w*.33,F+w*.33,.56+i*.036,.571+i*.036,'#c9ced1');R(F-w*.55,F+w*.55,.695,.706,'#d5d9dc');k.fillStyle=g;k.beginPath();k.moveTo(X(F-w*.46),Y(.44));k.lineTo(X(F+w*.46),Y(.44));k.lineTo(X(F+w*.36),Y(.27));k.lineTo(X(F-w*.36),Y(.27));k.fill();R(F-w*.42,F+w*.42,.3,.312,'#c9ced1')}
  else if(pk){R(F-w*.31,F+w*.31,.6,.88,g);R(F-w*.31,F+w*.31,.725,.755,'#aeb3b7');R(F-w*.5,F+w*.5,.34,.52,'#22262a')}
  else if(dm){R(F-w*.3,F+w*.3,.66,.8,g);R(F-w*.6,F+w*.6,.26,.5,'#2a2e32')}
  else{const wd=id==='hatch'?.2:id==='kombi'?.27:.3;R(F-w*wd,F+w*wd,.54,.63,g);R(F-w*wd,F+w*wd,.58,.588,'#9aa0a5');k.fillStyle=g;k.beginPath();k.moveTo(X(F-w*.36),Y(.42));k.lineTo(X(F+w*.36),Y(.42));k.lineTo(X(F+w*.28),Y(.27));k.lineTo(X(F-w*.28),Y(.27));k.fill()}
  // arka yüz
  for(const q of[0,Per]){R(q-w*.4,q+w*.4,s.belt-(pk?.52:.1),s.belt-(pk?.51:.09),ln);if(es||pk)R(q-w*.6,q+w*.6,.33,.45,pk?'#2a2e32':'#c3c7cb');else R(q-w*.34,q+w*.34,.26,.38,g)}
  k.fillStyle=col;k.fillRect(0,0,PX*.006,PY*.03);sT.needsUpdate=true};
 const sT=ct(tc);
 // kabin
 const CZ=lo?18:46,CU=lo?14:32,CP=[],CUv=[],z0=s.cab[0][0]*c.len-b,z1=s.cab[s.cab.length-1][0]*c.len-b,roofH=c.h-s.belt,hc=z=>Math.max(0,sp(s.cab,(z+b)/c.len)),kn=id==='dolmus'?6.5:id==='kombi'?5.5:4.6,plan=z=>a*Math.pow(Math.max(0,1-Math.abs(z/b)**s.n),1/s.n);
 const cab=(z,t)=>{const f=t*Math.PI,C=Math.cos(f),S=Math.sin(f),h=hc(z)*roofH/1.02,m=(z-z0)/(z1-z0)*2-1,hw=Math.min(a*.955*(1-.07*Math.abs(m)**6),plan(z)*.965),yf=Math.abs(S)**(2/kn),x=hw*Math.sign(C)*Math.abs(C)**(2/kn),y=Math.max(s.belt-.03,top(z)-.03)+h*yf*(1+(s.belt-Math.max(s.belt-.03,top(z)-.03))/roofH);return[x*(1-s.tum*(h*yf/roofH)**1.3),y,z,yf,h]};
 // dik ön ve arka camlarda da eşit çözünürlük: istasyonlar profil uzunluğuna göre dağılır
 const arc=[[0,z0]];{let l=0;for(let i=1;i<=400;i++){const z=lerp(z0,z1,i/400),y=lerp(z0,z1,(i-1)/400);l+=Math.hypot(z-y,(hc(z)-hc(y))*roofH);arc.push([l,z])}}const zAt=v=>{const l=v*arc[400][0];let i=1;while(i<400&&arc[i][0]<l)i++;const a0=arc[i-1],b0=arc[i];return lerp(a0[1],b0[1],(l-a0[0])/((b0[0]-a0[0])||1))};
 for(let j=0;j<=CZ;j++)for(let i=0;i<=CU;i++){const v=j/CZ,q=cab(zAt(v),i/CU);CP.push(q[0],q[1],q[2]);CUv.push(v,i/CU)}
 const cabin=geoFrom(CP,CUv,CU+1,true),CW=lo?256:768,CH=lo?128:384,[cc,ck]=canvas(CW,CH),cT=ct(cc);
 const paintCab=col=>{const im=ck.createImageData(CW,CH),d=im.data,C=new T.Color(col).getRGB({r:0,g:0,b:0},T.SRGBColorSpace),bc=[C.r*255,C.g*255,C.b*255],Z=t=>t*c.len-b,kn0=s.cab.find(q=>q[1]>=.93)[0],kn1=[...s.cab].reverse().find(q=>q[1]>=.97)[0],zA=Z(kn0),zB=Z(kn1),vanR=id==='kombi'||id==='dolmus'||id==='pikap'||id==='cift'||id==='arazi';
  for(let i=0;i<CW;i++){const z=zAt((i+.5)/CW),R=hc(z)*roofH;for(let j=0;j<CH;j++){const t=1-(j+.5)/CH,q=cab(z,t),yy=q[1]-s.belt,xr=Math.abs(q[0])/(Math.min(a*.955,plan(z)*.965)*(1-s.tum*Math.max(0,yy/roofH)**1.3)),o=(j*CW+i)*4;let g=0;const side=xr>.9;
    if(!side&&z>zB+.035&&z<z1-.05&&xr<.87)g=1;else if(!side&&z<zA+(vanR?.02:-.02)&&xr<.82&&yy>.07&&yy<roofH*.84)g=1;
    else if(side&&yy>.045&&yy<Math.min(R-.085,roofH*.84)&&z>Z(s.cab[0][0])+.12){g=1;s.pil.forEach((p,n)=>{const w=n===0?.05:.032;if(Math.abs(z-Z(p)-(n===0?-(yy-.2)*.0:0))<w)g=2});if(id==='kombi'&&z<Z(.36)&&z>Z(.06))g=1;if(z>Z(s.pil[s.pil.length-1])+.03&&id!=='dolmus')g=yy<R-.11?1:g}
    const v=g===1?[22+yy*26,32+yy*34,40+yy*42]:g===2?[18,20,22]:bc;d[o]=v[0];d[o+1]=v[1];d[o+2]=v[2];d[o+3]=255}}
  ck.putImageData(im,0,0);cT.needsUpdate=true};
 paintShell(color);paintCab(color);
 const wheelG=new T.LatheGeometry([[c.R*.6,-.1],[c.R*.92,-.105],[c.R,-.07],[c.R,.07],[c.R*.92,.105],[c.R*.6,.1]].map(p=>new T.Vector2(p[0],p[1]*(['pikap','dolmus','cift','arazi'].includes(id)?1.25:id==='makam'?1.08:.95))),lo?12:26).rotateZ(-Math.PI/2);
 return{e,shell,sT,cabin,cT,wheelG,paint:q=>{paintShell(q);paintCab(q)}}}
const rimT={};function rim(k){if(rimT[k])return rimT[k];const[c,q]=canvas(256,256);q.translate(128,128);q.fillStyle='#17191b';q.beginPath();q.arc(0,0,128,0,7);q.fill();const al=k===3?'#9aa0a5':k===4?'#aab0b4':'#c9ced2';q.strokeStyle=al;q.lineWidth=12;q.beginPath();q.arc(0,0,118,0,7);q.stroke();
 const n=[5,10,8,6,0,6,14,8][k];if(k===4||k===2){q.fillStyle=al;q.beginPath();q.arc(0,0,110,0,7);q.fill();q.fillStyle='#24272a';for(let i=0;i<8;i++){q.save();q.rotate(i*Math.PI/4);q.beginPath();q.arc(76,0,k===4?13:17,0,7);q.fill();q.restore()}if(k===4){q.fillStyle='#d9dde0';q.beginPath();q.arc(0,0,48,0,7);q.fill()}}
 else for(let i=0;i<n;i++){q.save();q.rotate(i*Math.PI*2/n);q.fillStyle=al;q.beginPath();q.moveTo(14,-15);q.lineTo(116,n>8?-7:-16);q.lineTo(116,n>8?7:16);q.lineTo(14,15);q.fill();q.fillStyle='rgba(0,0,0,.22)';q.fillRect(20,2,94,n>8?4:9);q.restore()}
 q.fillStyle='#e2e5e7';q.beginPath();q.arc(0,0,20,0,7);q.fill();q.fillStyle='#53585c';for(let i=0;i<5;i++){q.beginPath();q.arc(Math.cos(i*1.257)*13,Math.sin(i*1.257)*13,2.6,0,7);q.fill()}return rimT[k]=ct(c)}
export function model(id,color){const c=CARS[id],s=ST[id],m=build(id,color,false),{e}=m,g=new T.Group,b=new T.Group;b.position.set(0,-c.cg,c.zc);g.add(b);
 const mat=(map,sh=90)=>new T.MeshPhongMaterial({map,shininess:sh,specular:'#666',envMap:env,combine:T.MixOperation,reflectivity:.13,side:T.DoubleSide});b.add(new T.Mesh(m.shell,mat(m.sT)));const cm=mat(m.cT,140);cm.reflectivity=.2;b.add(new T.Mesh(m.cabin,cm));
 const dark=new T.MeshPhongMaterial({color:'#141618',shininess:12}),box=(q,w,h,d,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),q);o.position.set(x,y,z);b.add(o);return o};
 box(dark,c.w-.5,.34,c.len*.9,0,s.clr+.2,0);for(const z of[e.zf,e.zr])box(dark,c.w-.42,.3,c.R*2.1,0,c.R*1.25,z);
 // lambalar gövdeye oturan yüzeylerdir
 const patch=(q0,q1,y0,y1,mt,cut=0)=>{const P=[],U=[],n=10;for(let j=0;j<=3;j++)for(let i=0;i<=n;i++){const f=i/n,y=lerp(lerp(y0,y0+cut*(1-f),1),y1,j/3);P.push(...e.pt(lerp(q0,q1,f),y,.012));U.push(f,j/3)}const o=new T.Mesh(geoFrom(P,U,n+1,q1<q0),mt);b.add(o);return o};
 const[hc,hk]=canvas(128,64);hk.fillStyle='#e8f1f4';hk.fillRect(0,0,128,64);hk.fillStyle='#2b3338';hk.fillRect(0,0,128,7);hk.fillRect(0,57,128,7);for(const x of[36,88]){const q=hk.createRadialGradient(x,32,2,x,32,24);q.addColorStop(0,'#fff');q.addColorStop(.55,'#cfdde2');q.addColorStop(1,'#66757c');hk.fillStyle=q;hk.beginPath();hk.arc(x,32,22,0,7);hk.fill()}const head=new T.MeshBasicMaterial({map:ct(hc),side:T.DoubleSide}),amb=new T.MeshBasicMaterial({color:'#e58a24',side:T.DoubleSide}),stop=new T.MeshBasicMaterial({color:'#8f1118',side:T.DoubleSide}),F=e.Per/2,w=c.w,y=s.lamp;
 for(const d of[1,-1]){if(y==='ince'){patch(F+d*w*.33,F+d*w*.62,.6,.69,head,.04);patch(d*w*.2,d*w*.6,.78,.88,stop)}
  if(y==='damla'){patch(F+d*w*.3,F+d*w*.6,.58,.71,head,.06);patch(d*w*.36,d*w*.56,.62,.9,stop)}
  if(y==='dik'){patch(F+d*w*.34,F+d*w*(id==='dolmus'?.47:.58),id==='dolmus'?.62:.62,id==='dolmus'?.84:.8,head);patch(d*w*.41,d*w*.5,.6,1.0,stop)}
  if(y==='kutu'){patch(F+d*w*.33,F+d*w*.53,.68,.88,head);patch(d*w*.41,d*w*.5,.66,1.0,stop)}
  if(y==='cekik'){patch(F+d*w*.315,F+d*w*.64,.8,.965,head,.05);patch(F+d*w*.64,F+d*w*.67,.84,.95,amb);patch(d*w*.4,d*w*.52,.74,1.08,stop)}
  if(y==='genis'){patch(F+d*w*.335,F+d*w*.62,.6,.705,head,.03);patch(d*w*.17,d*w*.62,.77,.9,stop)}
  if(y==='agir'){patch(F+d*w*.345,F+d*w*.56,.76,.99,head,.02);patch(F+d*w*.56,F+d*w*.6,.78,.97,amb);patch(d*w*.4,d*w*.5,.74,1.12,stop)}
  if(y==='yuvarlak'){for(const x of[.36,.255]){const o=new T.Mesh(new T.CylinderGeometry(.078,.085,.05,18).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#f6f6ea'}));o.position.set(d*w*x,.61,e.b*.985);b.add(o)}patch(F+d*w*.455,F+d*w*.5,.54,.68,amb);patch(d*w*.2,d*w*.42,.56,.7,stop);patch(d*w*.43,d*w*.49,.56,.7,amb)}
  const mz=(s.pil[s.pil.length-1]+(id==='dolmus'?.1:.045))*c.len-e.b,mo=new T.Mesh(new T.SphereGeometry(.12,12,8).scale(.85,id==='dolmus'?1.6:.72,.5),y==='yuvarlak'?dark:new T.MeshPhongMaterial({color,shininess:90}));mo.position.set(d*(w/2+.1),s.belt+.09,mz);mo.name='ayna';b.add(mo);box(dark,.12,.03,.05,d*(w/2+.01),s.belt+.03,mz)}
 const[pc,pk]=canvas(256,56);pk.fillStyle='#fff';pk.fillRect(0,0,256,56);pk.fillStyle='#17479e';pk.fillRect(0,0,28,56);pk.fillStyle='#111';pk.font='800 42px Arial';pk.textAlign='center';pk.fillText('47 MRD 01',142,43,216);const pm=new T.MeshBasicMaterial({map:ct(pc)});const py=id==='eski'?.47:id==='pikap'?.6:id==='cift'?.66:id==='arazi'?.7:.44;box(pm,.52,.11,.02,0,py,-e.b*.995-.012);box(pm,.52,.11,.02,0,id==='eski'?.3:id==='cift'||id==='arazi'?.45:.36,e.b*.995+.008);
 if(s.bed){const z0=s.bed[0]*c.len-e.b,z1=s.bed[1]*c.len-e.b;box(dark,w-.3,.05,z1-z0,0,s.belt+.045,(z0+z1)/2);for(const d of[1,-1])box(dark,.07,.07,z1-z0,d*(w/2-.13),s.belt+.07,(z0+z1)/2)}
 const krom=new T.MeshPhongMaterial({color:'#c4c9cd',shininess:140,envMap:env,combine:T.MixOperation,reflectivity:.45}),boru=(m,p,r=.032)=>{const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new V3(...q)),false,'catmullrom',.15),24,r,8),m);b.add(o);return o};
 if(id==='cift'||id==='arazi'){const Z=t=>t*c.len-e.b;for(const d of[1,-1]){boru(krom,[[d*(w/2-.03),.44,Z(id==='cift'?.34:.28)],[d*(w/2+.09),.4,Z(.4)],[d*(w/2+.09),.4,Z(.64)],[d*(w/2-.03),.44,Z(.7)]],.04);
   // çamurluk
   for(const zc of[e.zf,e.zr]){const P=[],U=[],n=18;for(let i=0;i<=n;i++){const a=-.18+i/n*(Math.PI+.36),R=c.R+.075;for(const[o,r]of[[-.05,.0],[.045,.0],[.045,.075],[-.05,.1]]){P.push(d*(w/2*e.fx(.6)+o),c.R+Math.sin(a)*(R+r),zc+Math.cos(a)*(R+r));U.push(0,0)}}const f=new T.Mesh(geoFrom(P,U,4,d<0),new T.MeshPhongMaterial({color:'#1b1e20',shininess:22,side:T.DoubleSide}));b.add(f)}}
  if(id==='cift'){for(const q of[.262,.215])boru(krom,[[w/2-.17,s.belt+.02,Z(q-.03)],[w/2-.22,c.h-.16,Z(q)],[-(w/2-.22),c.h-.16,Z(q)],[-(w/2-.17),s.belt+.02,Z(q-.03)]],.035);for(let i=0;i<4;i++){const o=new T.Mesh(new T.CylinderGeometry(.075,.06,.07,16).rotateX(Math.PI/2),dark),l=new T.Mesh(new T.CircleGeometry(.062,16),new T.MeshBasicMaterial({color:'#f4f1dc'}));o.position.set(-.48+i*.32,c.h-.05,Z(.262));l.position.set(-.48+i*.32,c.h-.05,Z(.262)+.037);b.add(o,l)}box(krom,w*.62,.05,.1,0,.52,-e.b*.995-.03)}
  else{for(const d of[1,-1]){boru(krom,[[d*w*.36,c.h-.02,Z(.1)],[d*w*.36,c.h+.07,Z(.14)],[d*w*.36,c.h+.07,Z(.54)],[d*w*.36,c.h-.02,Z(.58)]],.026)}for(const q of[.18,.34,.5])box(dark,w*.72,.03,.05,0,c.h+.055,Z(q));boru(krom,[[-w*.44,.5,e.b*.99],[-w*.3,.47,e.b+.06],[w*.3,.47,e.b+.06],[w*.44,.5,e.b*.99]],.035)}}
 if(id==='makam'){for(const d of[1,-1])for(const q of[.3])box(krom,.09,.045,.1,d*q*w,.26,-e.b*.985)}
 if(id==='dolmus'){const[tc,k]=canvas(512,96);k.fillStyle='#f5f2e6';k.fillRect(0,0,512,96);k.fillStyle='#17479e';k.font='800 58px "Arial Narrow",Arial';k.textAlign='center';k.fillText('Yenişehir - Eski Mardin',256,68,490);const t=box(new T.MeshBasicMaterial({map:ct(tc)}),1.3,.24,.05,0,c.h+.08,e.b*.5);box(dark,1.36,.3,.03,0,c.h+.08,e.b*.5-.05)}
 const rm=new T.MeshPhongMaterial({map:rim(s.rim),shininess:60}),wh=[0,1,2,3].map(i=>{const h=new T.Group,q=new T.Group,t=new T.Mesh(m.wheelG,dark),wd=['pikap','dolmus','cift','arazi'].includes(id)?.123:id==='makam'?.104:.092;q.add(t);for(const d of[1,-1]){const f=new T.Mesh(new T.CircleGeometry(c.R*.66,26).rotateY(d*Math.PI/2),rm);f.position.x=d*wd;q.add(f)}h.add(q);h.spin=q;g.add(h);return h});
 return{g,wh,stops:[stop],paint:col=>{m.paint(col);b.traverse(o=>{if(o.name==='ayna'&&o.material!==dark)o.material.color.set(col)})}}}
// park etmiş araçlar için hafif, tek seferde çizilen sürüm
export function parkedParts(id){const c=CARS[id],m=build(id,'#ffffff',true),lm=t=>new T.MeshPhongMaterial({map:t,shininess:80,specular:'#555',side:T.DoubleSide}),pos=[],nor=[],put=(g,x,z)=>{const q=g.toNonIndexed(),p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i)+x,p.getY(i)+c.R,p.getZ(i)+z);nor.push(n.getX(i),n.getY(i),n.getZ(i))}};
 const disk=new T.CylinderGeometry(c.R,c.R,.2,12).rotateZ(Math.PI/2);for(const z of[m.e.zf,m.e.zr])for(const x of[c.tr/2,-c.tr/2])put(disk,x,z);put(new T.BoxGeometry(c.w-.45,.4,c.len*.86).translate(0,ST[id].clr+.24-c.R,0),0,0);
 const w=new T.BufferGeometry;w.setAttribute('position',new T.Float32BufferAttribute(pos,3));w.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return[[m.shell,lm(m.sT),true],[m.cabin,lm(m.cT),true],[w,new T.MeshLambertMaterial({color:'#17191b'}),false]]}
