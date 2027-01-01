// Araç fiziği: 6 serbestlik dereceli gövde, 4 bağımsız tekerlek, birleşik kayma lastik modeli.
import {Vector3 as V,Quaternion} from './three.module.min.js';
const G=9.81,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// Araçlar özgün tasarımdır, gerçek bir marka ya da model değildir. oh: ön çıkıntı (m).
export const CARS={
 sedan:{name:'Aile sedanı',m:1240,L:2.841,tr:1.524,cg:.52,front:.6,R:0.302,tq:[[800,105],[1800,190],[3500,200],[5200,165],[6300,120]],idle:800,red:6200,gears:[3.73,2.05,1.36,1.03,0.82,0.68],fin:4.07,rev:3.55,je:0.14,drag0:14,drag1:0.0042,drive:[1,0],mu:1,cda:.66,len:4.58,w:1.81,h:1.52,oh:0.847,spec:'1240 kg, 120 beygir, önden çekişli, 6 ileri. 0-100: 10,1 sn, en yüksek 198 km/sa'},
 hatch:{name:'Hatchback',m:1080,L:2.516,tr:1.568,cg:.52,front:.61,R:0.32,tq:[[800,85],[1800,150],[3500,155],[5200,130],[6300,95]],idle:800,red:6200,gears:[3.73,2.05,1.39,1.03,0.8],fin:4.07,rev:3.55,je:0.12,drag0:12,drag1:0.0038,drive:[1,0],mu:.98,cda:.68,len:4.0,w:1.86,h:1.56,oh:0.803,spec:'1080 kg, 95 beygir, önden çekişli, 5 ileri. 0-100: 11,1 sn, en yüksek 183 km/sa'},
 kombi:{name:'Hafif ticari',m:1390,L:2.72,tr:1.5,cg:.62,front:.57,R:.31,tq:[[800,130],[1600,210],[2800,215],[4000,170],[4800,110]],idle:800,red:4700,gears:[3.91,2.12,1.32,0.92,0.71],fin:3.94,rev:3.8,je:0.2,drag0:20,drag1:0.0075,drive:[1,0],mu:.95,cda:.9,len:4.4,w:1.79,h:1.82,oh:.86,spec:'1390 kg, 95 beygir dizel, önden çekişli, 5 ileri. 0-100: 13,6 sn, en yüksek 166 km/sa'},
 pikap:{name:'Pikap',m:1890,L:3.225,tr:1.667,cg:.68,front:.56,R:0.383,tq:[[800,220],[1600,360],[2600,370],[3600,300],[4400,200]],idle:800,red:4300,gears:[4.31,2.33,1.44,1,0.79,0.65],fin:3.9,rev:4.0,je:0.3,drag0:28,drag1:0.011,drive:[.4,.6],mu:.94,cda:1.15,len:5.14,w:1.96,h:1.69,oh:0.849,spec:'1890 kg, 150 beygir dizel, dört çeker, 6 ileri. 0-100: 10,8 sn, en yüksek 177 km/sa'},
 eski:{name:'Eski sedan',m:1060,L:2.42,tr:1.34,cg:.53,front:.54,R:.3,tq:[[800,92],[2500,126],[3600,132],[5600,119],[6300,98]],idle:850,red:6200,gears:[3.67,2.1,1.36,1,0.86],fin:4.1,rev:3.53,je:0.15,drag0:15,drag1:0.0045,drive:[0,1],mu:.96,cda:.8,len:4.2,w:1.64,h:1.42,oh:.76,spec:'1060 kg, 95 beygir, arkadan itişli, 5 ileri. 0-100: 12,3 sn, en yüksek 172 km/sa'},
 dolmus:{name:'Dolmuş',m:2700,L:3.65,tr:1.7,cg:.82,front:.5,R:.35,tq:[[800,240],[1500,370],[2600,380],[3500,310],[4200,200]],idle:750,red:4100,gears:[5.0,2.6,1.52,1,0.78,0.64],fin:4.3,rev:4.7,je:0.34,drag0:30,drag1:0.012,drive:[0,1],mu:.92,cda:1.9,len:5.9,w:2,h:2.62,oh:.95,spec:'2700 kg, 150 beygir dizel, arkadan itişli, 6 ileri. 0-100: 16,3 sn, en yüksek 147 km/sa'},
 cift:{name:'Çift kabin 4x4',m:2080,L:3.225,tr:1.667,cg:.7,front:.56,R:0.383,tq:[[800,240],[1500,400],[2700,420],[3500,345],[4300,230]],idle:780,red:4300,gears:[4.4,2.5,1.5,1,0.78,0.63],fin:3.9,rev:4.0,je:0.3,drag0:29,drag1:0.011,drive:[.4,.6],mu:.94,cda:1.2,len:5.14,w:1.96,h:1.72,oh:0.849,spec:'2080 kg, 165 beygir dizel, dört çeker, 6 ileri. Dağ yolu ve konak işleri için.'},
 makam:{name:'Makam sedanı',m:1510,L:2.8,tr:1.51,cg:.52,front:.58,R:.36,tq:[[800,170],[1700,385],[3300,400],[4200,340],[5000,225]],idle:800,red:4900,gears:[3.77,1.96,1.26,0.88,0.72,0.6],fin:3.95,rev:3.9,je:0.18,drag0:16,drag1:0.005,drive:[1,0],mu:1.03,cda:.62,len:4.775,w:1.88,h:1.41,oh:.873,spec:'1510 kg, 170 beygir dizel, önden çekişli, 6 ileri. İçi de modelli: kamera düğmesiyle direksiyona geç.'},
 konsept:{name:'Konsept spor',m:1420,L:2.64,tr:1.86,cg:.42,front:.45,R:.365,tq:[[800,260],[2200,520],[4500,560],[6500,500],[7600,380]],idle:900,red:7600,gears:[3.4,2.2,1.6,1.24,1,0.82],fin:3.7,rev:3.4,je:0.13,drag0:15,drag1:0.004,drive:[.3,.7],mu:1.22,cda:.6,len:4.14,w:2.1,h:1.09,oh:.904,spec:'1420 kg, 480 beygir, dört çeker, 6 ileri. Direksiyonu ortada, oyunun en hızlı aracı.'},
 arazi:{name:'Ağa arazi aracı',m:2480,L:3.083,tr:1.773,cg:0.8,front:.53,R:0.428,tq:[[800,300],[1500,590],[2700,610],[3500,500],[4300,330]],idle:720,red:4400,gears:[4.17,2.34,1.52,1.14,0.87,0.69],fin:3.7,rev:3.9,je:0.38,drag0:34,drag1:0.012,drive:[.45,.55],mu:.97,cda:1.35,len:4.6,w:2.04,h:1.97,oh:0.692,spec:'2480 kg, 235 beygir dizel, dört çeker, 6 ileri. Konvoyun en önündeki araç.'},
 kamyon:{name:'Kamyon',sir:1,m:11500,L:5,tr:2.05,cg:1.12,front:.42,R:.5,tq:[[600,700],[1100,1180],[1700,1150],[2200,820],[2500,500]],idle:560,red:2400,gears:[7.2,4.1,2.5,1.58,1.08,.8],fin:4.3,rev:7,je:1.6,drag0:70,drag1:.03,drive:[0,1],mu:.84,cda:5,len:8.6,w:2.44,h:3.66,oh:1.3,goz:[.55,2.6,-1.0],kam:12.5,spec:'11,5 ton, 280 beygir dizel, arkadan itişli, 6 ileri.'},
 cekici:{name:'Tır',sir:1,m:17000,L:3.7,tr:2.08,cg:1.1,front:.5,R:.5,tq:[[600,1300],[1000,2250],[1500,2300],[1900,1900],[2300,1100]],idle:540,red:2200,gears:[7.6,4.3,2.6,1.62,1.1,.78],fin:4.1,rev:7.4,je:2.8,drag0:130,drag1:.05,drive:[0,1],mu:.86,cda:6.5,len:5.9,w:2.44,h:3.66,oh:1.35,goz:[.55,2.6,-1.0],kam:20,spec:'Çekici ve 13 metre dorse, 460 beygir dizel, 6 ileri.'}};
export class Car{
 constructor(id,up,world){this.set(id,up);this.world=world;this.p=new V;this.q=new Quaternion;this.v=new V;this.w=new V;this.wh=[0,1,2,3].map(()=>({w:0,c:0,slip:0,on:false,rot:0,surf:1}));this.gear=1;this.rpm=900;this.we=85;this.tc=1;this.cut=0;this.stall=false;this.start=.7;this.box='oto';this.en=0;this.shift=0;this.steer=0;this.assist=true;this.hit=0;this.hm=1;this.cek=0;this.tk=[1,1,1,1];this.darbe=null}
 set(id,up){const c=CARS[id];this.id=id;this.c=c;this.up=up;this.tqk=1+.17*up.engine;this.mu=c.mu*(1+.07*up.tyre);this.bk=1+.18*up.brake;this.ks=1+.22*up.susp;
  this.I=new V(c.m/12*(1.5+c.len**2),c.m/12*(c.w**2+c.len**2),c.m/12*(1.8+c.w**2)*1.1);
  const f=c.L*(1-c.front),r=c.L*c.front;this.at=[[c.tr/2,f],[-c.tr/2,f],[c.tr/2,-r],[-c.tr/2,-r]].map(a=>new V(a[0],0,a[1]))}
 place(x,y,z,yaw){this.p.set(x,y+this.c.cg+.05,z);this.q.setFromAxisAngle(new V(0,1,0),yaw);this.v.set(0,0,0);this.w.set(0,0,0);this.gear=this.box==='tam'?0:1;this.we=this.c.idle/9.549;this.stall=false;this.shift=0;this.tc=1;this.steer=0;for(const h of this.wh){h.w=0;h.slip=0}}
 // elle vites: '' olursa geçti, yoksa neden geçmediği
 pick(g,clu){const c=this.c;g=clamp(g,-1,c.gears.length);if(g===this.gear)return'';const v=this.v.dot(new V(0,0,1).applyQuaternion(this.q));
  if(this.box==='tam'&&g!==0&&clu<.6)return'Önce debriyaja bas';
  if(g<0&&v>1.2)return'Geri vites için önce dur';if(g>0&&v<-1.5)return'İleri vites için önce dur';
  if(this.box==='yari'&&g>0&&Math.abs(v)/c.R*c.gears[g-1]*c.fin*9.549>c.red*1.03)return'Bu hız '+g+'. vites için fazla';
  this.gear=g;if(this.box==='yari'&&g)this.shift=.26;return''}
 torque(r){const t=this.c.tq;if(r<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(r<t[i][0]){const a=t[i-1],b=t[i];return a[1]+(b[1]-a[1])*(r-a[0])/(b[0]-a[0])}return 0}
 step(dt,inp){
  const c=this.c,up=new V(0,1,0).applyQuaternion(this.q),fw=new V(0,0,1).applyQuaternion(this.q),vf=this.v.dot(fw),sp=this.v.length();
  // direksiyon: hız arttıkça lastiğin taşıyabileceği açıyla sınırlanır
  const lim=clamp(Math.atan(c.L*this.mu*G/Math.max(vf*vf,1))+(this.assist?.035:.09),.05,.6),tgt=clamp(inp.steer*lim+this.cek*Math.min(.055,lim*.5)*clamp(Math.abs(vf)/5,0,1),-.6,.6),rate=(Math.abs(tgt)<Math.abs(this.steer)?3.2:1.9)*dt;
  this.steer+=clamp(tgt-this.steer,-rate,rate);
  let thr=inp.thr,br=inp.br;const auto=this.box==='oto',full=this.box==='tam',RP=9.549;
  if(auto&&inp.dr){if(inp.dr==='R'){if(this.gear>0||!this.gear){if(vf<1.2)this.gear=-1;else thr=0}}else if(this.gear<1){if(vf>-1.2)this.gear=1;else thr=0}}else if(auto){if(this.gear===0)this.gear=1;if(this.gear>0&&br>.1&&vf<.6&&thr<.1)this.gear=-1;else if(this.gear<0&&thr>.1&&vf>-.6)this.gear=1;if(this.gear<0)[thr,br]=[br,thr]}
  const nG=c.gears.length,rt=g=>g===0?0:(g<0?-c.rev:c.gears[g-1])*c.fin,ratio=rt(this.gear),dw=(this.wh[0].w+this.wh[1].w)/2*c.drive[0]+(this.wh[2].w+this.wh[3].w)/2*c.drive[1],wg=dw*ratio;
  this.shift-=dt;
  if(auto&&this.gear>0&&this.shift<-.35){const g=this.gear,road=Math.abs(vf)/c.R*c.fin*RP;
   if(road*c.gears[g-1]>c.red*(.5+.44*thr)&&g<nG){this.gear++;this.shift=.24}
   else if(g>1&&road*c.gears[g-2]<c.red*(.28+.42*thr)){this.gear--;this.shift=.18}}
  // debriyaj: 0 ayrık, 1 kavramış
  const rpm=this.we*RP,rg=Math.abs(wg)*RP;let en=1;
  if(full)en=1-clamp(((inp.clu||0)-.25)/.6,0,1);
  else{if(this.shift>0)en=0;else{en=clamp(1+(-this.shift-.16)/.16,.15,1);if(rg<c.idle*1.9){const x=clamp((rpm-c.idle*1.03)/(c.idle*.5+thr*(c.red*.34)),0,1);en=Math.min(en,x*x*(3-2*x))}}}
  if(this.shift>0&&!full){if(thr>.1&&rt(this.gear)&&this.shift<.14)this.we+=(clamp(Math.abs(dw*rt(this.gear)),c.idle/RP,c.red/RP)-this.we)*Math.min(1,dt*14);thr*=.12}
  // motor torku: gaz, rölanti denetimi, motor freni, devir kesici
  if(rpm>c.red+80)this.cut=.055;this.cut-=dt;
  let Te=0;if(this.stall){Te=-Math.min(40,this.we*6);if(full&&(inp.clu||0)>.7&&(this.start-=dt)<0){this.stall=false;this.we=c.idle/RP*.9}}
  else{this.start=.7;const th=this.cut>0?0:thr*this.tc,max=this.torque(clamp(rpm,c.tq[0][0],c.red+200))*this.tqk*(1-(1-this.hm)*clamp(.2+Math.abs(vf)/9,0,1))*clamp((rpm-250)/500,0,1);Te=th*max-(1-th)*(c.drag0+rpm*c.drag1);if(rpm<c.idle*1.02)Te+=clamp((c.idle*1.02-rpm)*.35,0,c.tq[0][1]*.55)+(1-th)*(c.drag0+rpm*c.drag1)}
  let T=0;if(ratio&&en>.001){let Iw=0;for(let i=0;i<4;i++)Iw+=c.drive[i>>1]*(this.wh[i].Ie||1.1)*2;
   const cap=c.cap*en*(full?en:1),x=this.we+dt*Te/c.je-wg,tc=clamp(x/(dt/c.je+dt*ratio*ratio/Iw+.004),-cap,cap);this.we+=dt*(Te-tc)/c.je;T=tc*ratio*.9}
  else this.we+=dt*Te/c.je;
  this.we=Math.max(0,this.we);this.rpm=this.we*RP;this.en=en;this.load=thr*this.tc;
  if(full&&!this.stall&&this.rpm<c.idle*.42){this.stall=true;this.start=.7}
  if(!full){this.stall=false;if(this.rpm<c.idle*.6)this.we=c.idle*.6/RP}
  let slipMax=0;for(let i=0;i<4;i++)if(c.drive[i>>1])slipMax=Math.max(slipMax,this.wh[i].slip*Math.sign(ratio));this.tc=this.assist&&slipMax>.12?Math.max(.12,this.tc-dt*11):Math.min(1,this.tc+dt*3.5);
  const F=new V(0,-c.m*G,0),M=new V,rho=.5*1.22*c.cda*sp;F.addScaledVector(this.v,-rho);
  const k=c.m*G/4/.095*this.ks,cd=2*.42*Math.sqrt(k*c.m/4)*this.ks**.3;let ps=[];
  for(let i=0;i<4;i++){const r=this.at[i].clone().applyQuaternion(this.q),P=r.clone().add(this.p),g=this.world.ground(P.x,P.z);const cmp=clamp(c.cg+.095/this.ks-(P.y-g.y)/Math.max(up.y,.3),0,.6);ps.push({r,P,g,cmp})}
  let anyOn=0;
  for(let i=0;i<4;i++){const h=this.wh[i],{r,P,g,cmp}=ps[i],oth=ps[i^1].cmp;h.c=cmp;h.on=cmp>0&&up.y>.15;h.surf=g.mu;
   const drv=T*c.drive[i>>1]/2,rear=i>1;let bt=br*c.m*G*c.R*1.15*this.bk*(rear?.19:.31);
   if(this.assist&&h.slip<-.13&&sp>3)bt*=.25;if(rear&&inp.hand)bt=Math.max(bt,c.m*G*c.R*.6);
   let dT=drv;
   const I=1.1*(c.R/.3)**3;
   if(!h.on){h.w+=dT/I*dt;h.w-=clamp(h.w,-bt/I*dt,bt/I*dt);h.slip=0;h.rot+=h.w*dt;continue}
   anyOn++;const n=g.n,cp=new V(r.x,g.y-this.p.y,r.z),vp=new V().crossVectors(this.w,cp).add(this.v);
   let N=k*cmp-cd*vp.dot(n)+k*.25*(cmp-oth);if(cmp>.2)N+=k*6*(cmp-.2);N=clamp(N,0,c.m*G*3);
   const a=i<2?this.steer:0,d=fw.clone().applyAxisAngle(up,a);d.addScaledVector(n,-d.dot(n)).normalize();const s=new V().crossVectors(n,d);
   const vx=vp.dot(d),vy=vp.dot(s),den=Math.max(Math.abs(vx),2),mu=this.mu*this.tk[i]*g.mu*(1.08-.08*N/(c.m*G/4))*(this.assist?(rear?1.1:.98):1);
   const f=x=>Math.sin(1.45*Math.atan(1.88*x)),sy=vy/den/.13;
   const sx0=(h.w*c.R-vx)/den/.1,q0=Math.max(Math.hypot(sx0,sy),1e-4),fx0=mu*N*f(q0)*sx0/q0,dF=mu*N*Math.min(2.72,f(q0)/q0)*c.R/den/.1,Ie=I+dt*c.R*dF;h.Ie=Ie;
   h.w+=dt*(dT-c.R*fx0)/Ie;const b=dt*bt/Ie;h.w-=clamp(h.w,-b,b);
   const sx=(h.w*c.R-vx)/den/.1,q=Math.max(Math.hypot(sx,sy),1e-4),ff=mu*N*f(q)/q;h.slip=sx*.1;h.lat=sy*.13;h.q=q;
   const W=new V().addScaledVector(n,N).addScaledVector(d,ff*sx-N*(.013+g.drag+(1-this.tk[i])*.03)*clamp(vx,-1,1)).addScaledVector(s,-ff*sy);
   F.add(W);cp.y+=c.cg*.18;M.add(new V().crossVectors(cp,W));h.rot+=h.w*dt}
  // denge kontrolü: araç direksiyonun istediğinden fazla dönerse savrulmayı keser
  if(this.assist&&anyOn>1){const r=this.w.dot(up),vs=Math.max(Math.abs(vf),.1),cap=.95*this.mu*G/Math.max(vs,3),want=clamp(vf*Math.tan(this.steer)/(c.L*(1+vf*vf/900)),-cap,cap),lt=new V().crossVectors(up,fw),vl=this.v.dot(lt),b=Math.atan2(vl,vs),over=r-want,ex=Math.sign(over)*Math.max(0,Math.abs(over)-.06),hb=inp.hand&&sp>4?.25:1;
   M.addScaledVector(up,-ex*this.I.y*7*hb);if(Math.abs(b)>.09&&sp>3){M.addScaledVector(up,clamp(b,-.8,.8)*this.I.y*5*hb);F.addScaledVector(lt,-clamp(vl,-4,4)*c.m*1.6*hb)}
   if(Math.abs(b)>.16)this.tc=Math.min(this.tc,.35)}
  this.v.addScaledVector(F,dt/c.m);const qi=this.q.clone().invert(),wl=this.w.clone().applyQuaternion(qi),ml=M.applyQuaternion(qi);
  wl.x+=ml.x/this.I.x*dt;wl.y+=ml.y/this.I.y*dt;wl.z+=ml.z/this.I.z*dt;wl.multiplyScalar(1-(anyOn?.05:.3)*dt);this.w.copy(wl.applyQuaternion(this.q));
  this.p.addScaledVector(this.v,dt);{const g0=this.world.ground(this.p.x,this.p.z).y;if(this.p.y<g0-.9){this.p.y=g0+c.cg+.2;if(this.v.y<0)this.v.y=0}}const o=new Quaternion(this.w.x*dt/2,this.w.y*dt/2,this.w.z*dt/2,0).multiply(this.q);this.q.set(this.q.x+o.x,this.q.y+o.y,this.q.z+o.z,this.q.w+o.w).normalize();
  this.hit=Math.max(0,this.hit-dt*20);this.walls(fw);
 }
 walls(fw){const n=this.c.len>4.8?[1,.33,-.33,-1]:[1,0,-1],k=this.c.len/2-this.c.w*.42;
  for(const e of n){const off=e*k+this.c.zc,ox=fw.x*off,oz=fw.z*off,h=this.world.push(this.p.x+ox,this.p.z+oz,this.c.w*.5);if(!h)continue;
   {const d=h.sn?Math.min(h.d,.03):h.d;this.p.x+=h.x*d;this.p.z+=h.z*d}const o=h.o,ov=o?(o.vur>0?[o.vx,o.vz]:[Math.sin(o.a)*o.v,Math.cos(o.a)*o.v]):[0,0];if(o&&!this.dokun){this.dokun=o;this.dv={x:this.v.x,z:this.v.z}}const vx=this.v.x+this.w.y*oz-ov[0],vz=this.v.z-this.w.y*ox-ov[1],vn=vx*h.x+vz*h.z;
   if(vn<0){const rn=oz*h.x-ox*h.z,j=(o?(o.id==='tir'||o.q?.agir)?-1.05:-.6:-1.2)*vn/(1/this.c.m+rn*rn/this.I.y);this.v.x+=h.x*j/this.c.m;this.v.z+=h.z*j/this.c.m;this.w.y=clamp(this.w.y+rn*j/this.I.y*.4,-1.6,1.6);this.v.multiplyScalar(.985);this.hit=Math.max(this.hit,-vn);if(-vn>2.4&&!(this.darbe?.v>-vn)){const X=ox-h.x*this.c.w*.5,Z=oz-h.z*this.c.w*.5;this.darbe={v:-vn,x:X*fw.z-Z*fw.x,z:X*fw.x+Z*fw.z-this.c.zc,nx:h.x*fw.z-h.z*fw.x,nz:h.x*fw.x+h.z*fw.z}}}}}
}
for(const c of Object.values(CARS)){c.cap=Math.max(...c.tq.map(t=>t[1]))*1.7;c.zf=c.L*(1-c.front)+c.oh;c.zr=c.zf-c.len;c.zc=(c.zf+c.zr)/2}
