// Görüntü: gökyüzü, güneş, dinamik gölge, canlı yansıma, su ve kare hızı denetimi.
import * as T from './three.module.min.js';
// durağan grupları malzemeye göre tek parçaya indirir: çizim çağrısı azalır
export function birlestir(G){G.updateMatrixWorld(true);const ters=G.matrixWorld.clone().invert(),K=new Map,sil=[];G.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.material.transparent)return;const m=o.material,duz=m.type==='MeshLambertMaterial'&&!m.map&&!m.vertexColors&&!(m.emissive?.getHex()&&m.emissiveIntensity),k=duz?'duz'+m.side:m.uuid;let q=K.get(k);if(!q)K.set(k,q={m,duz,l:[]});q.l.push(o)});const M=new T.Matrix4,N3=new T.Matrix3,v=new T.Vector3;
 for(const{m,duz,l}of K.values()){if(l.length<2)continue;const P=[],N=[],U=[],C=[];for(const o of l){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;M.multiplyMatrices(ters,o.matrixWorld);N3.getNormalMatrix(M);const ayna=M.determinant()<0;for(let i=0;i<p.count;i++){const j=ayna?i-i%3+[0,2,1][i%3]:i;v.fromBufferAttribute(p,j).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,j).applyMatrix3(N3).normalize();N.push(v.x,v.y,v.z);U.push(u?u.getX(j):0,u?u.getY(j):0);if(duz)C.push(o.material.color.r,o.material.color.g,o.material.color.b)}sil.push(o)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(duz)g.setAttribute('color',new T.Float32BufferAttribute(C,3));G.add(new T.Mesh(g,duz?new T.MeshLambertMaterial({vertexColors:true,side:m.side}):m))}
 for(const o of sil){o.removeFromParent();for(const c of[...o.children])G.attach(c)}return G}
// su: iki yönde akan dalga, güneş parıltısı ve gökyüzü yansıması
export const SU={t:{value:0},gok:{value:new T.Color('#8fb6d8')},ufuk:{value:new T.Color('#dcdccb')},gun:{value:new T.Vector3(.5,.7,.5)},gr:{value:new T.Color('#fff')}};
let suT=null;const dalga=()=>suT??=(()=>{const N=128,d=new Uint8Array(N*N*4),H=(x,y)=>{let h=0;for(const[a,b,k,f]of[[1,2,1,0],[3,1,.6,1.3],[-2,3,.55,2.1],[5,-3,.3,.7],[4,6,.24,4],[-7,5,.18,2.9],[9,4,.13,5.2]])h+=k*Math.sin((a*x+b*y)/N*6.28318+f);return h};for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4;d[o]=128+(H(x+1,y)-H(x-1,y))*190;d[o+1]=128+(H(x,y+1)-H(x,y-1))*190;d[o+2]=128+H(x,y)*36;d[o+3]=255}const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
export function suM(renk='#2f6f7c',olcek=7,boy=.05){const m=new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),dT:{value:dalga()},renk:{value:new T.Color(renk)},ol:{value:olcek},by:{value:boy},...SU},
 vertexShader:`#include <fog_pars_vertex>
 uniform float t,ol,by;varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=(sin(w.x*.55+t*1.3)+sin(w.z*.43+t*1.05))*by;wp=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`,fragmentShader:`#include <common>
 #include <fog_pars_fragment>
 uniform sampler2D dT;uniform vec3 renk,gok,ufuk,gun,gr;uniform float t,ol;varying vec3 wp;void main(){vec2 u=wp.xz/ol;vec2 a=texture2D(dT,u+vec2(t*.021,t*.013)).rg,b=texture2D(dT,u.yx*.43+vec2(-t*.011,t*.017)).rg,c=texture2D(dT,u*3.1+vec2(t*.05,-t*.04)).rg;vec2 d=(a+b+c*.5-1.255)*.3;vec3 v=cameraPosition-wp;float r=length(v);v/=r;vec3 n=normalize(vec3(-d.x*(1./(1.+r*.012)),1.,-d.y*(1./(1.+r*.012))));float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 R=reflect(-v,n);vec3 g=mix(ufuk,gok,pow(clamp(R.y,0.,1.),.55));float s=pow(max(dot(R,gun),0.),260.)*6.+pow(max(dot(R,gun),0.),24.)*.22;vec3 o=mix(renk*(.55+.45*max(dot(n,gun),0.))*(.35+.65*dot(ufuk,vec3(.33))),g,f)+gr*s;gl_FragColor=vec4(o,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`});return m}
export function create(X){const{R,sc,cam,sun,hemi,coarse}=X;
 // kalite: 0 pil dostu, 1 dengeli, 2 yüksek
 const KAL=[{g:0,y:0,pr:1,fps:30},{g:1024,y:96,pr:coarse?1.35:1.5,fps:30},{g:2048,y:160,pr:2,fps:60}];let k=X.kalite,Q=KAL[k];
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
 // gökyüzü
 const gu={A:{value:new T.Color},B:{value:new T.Color},gun:SU.gun,gr:{value:new T.Color('#fff')},t:SU.t,bu:{value:.5},gc:{value:0},nT:{value:(()=>{const N=256,d=new Uint8Array(N*N*4),yum=f=>{const a=new Float32Array(f*f);for(let i=0;i<f*f;i++)a[i]=Math.random();return(x,y)=>{const u=x/N*f,v=y/N*f,i=u|0,j=v|0,s=u-i,t=v-j,S=s*s*(3-2*s),T2=t*t*(3-2*t),A=(i,j)=>a[(j%f)*f+i%f];return(A(i,j)*(1-S)+A(i+1,j)*S)*(1-T2)+(A(i,j+1)*(1-S)+A(i+1,j+1)*S)*T2}},L=[4,8,16,32,64].map(yum);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,w=.5;for(const f of L){v+=f(x,y)*w;w*=.52}d.fill(Math.min(255,v*262),(y*N+x)*4,(y*N+x)*4+4)}const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})()}};
 const gok=new T.Mesh(new T.SphereGeometry(8000,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:gu,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`#include <common>
 uniform vec3 A,B,gun,gr;uniform float t,bu,gc;uniform sampler2D nT;varying vec3 d;void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(A,B,pow(min(1.,y/.62),.62));float s=max(dot(v,gun),0.);c+=gr*(pow(s,900.)*9.*(1.-gc)+pow(s,60.)*.18+pow(s,7.)*.13);
 if(v.y>.015&&bu>0.){vec2 u=v.xz/(v.y+.14)*.16;float a=texture2D(nT,u+t*.0011).r,b=texture2D(nT,u*2.7-t*.0017).r,n=a*.68+b*.32;float m=smoothstep(.66-bu*.3,.9-bu*.22,n)*smoothstep(.015,.16,v.y);float g=texture2D(nT,u+gun.xz*.025+t*.0011).r;vec3 w=mix(gr*.9+A*.42,A*.72,clamp((g-a)*2.2+.42+n*.3,0.,1.));c=mix(c,w*(1.-gc*.82),m*.86);}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));gok.renderOrder=-1;gok.frustumCulled=false;sc.add(gok);
 // gölge
 const gd=new T.Vector3(.5,.7,.5).normalize(),KU=34,hdf=new T.Vector3,_r=new T.Vector3,_u=new T.Vector3;sc.add(sun.target);R.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.camera.near=10;sun.shadow.camera.far=420;sun.shadow.bias=-.00035;sun.shadow.normalBias=.045;
 const golgeKur=()=>{const g=Q.g;R.shadowMap.enabled=!!g;sun.castShadow=!!g;if(g){const c=sun.shadow.camera,w=KU*(k>1?1.25:1);c.left=c.bottom=-w;c.right=c.top=w;c.updateProjectionMatrix();sun.shadow.mapSize.set(g,g);sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.radius=k>1?1.6:1.3}sc.traverse(o=>{if(o.material)for(const m of[].concat(o.material))m.needsUpdate=true})};
 // gölge düşüren ve alan nesneler: sonradan eklenenler de taranır
 const isle=o=>{if(!o.isMesh||o.gI)return;o.gI=1;const m=[].concat(o.material)[0];if(!m||m.isShaderMaterial||m.type==='MeshBasicMaterial')return;o.receiveShadow=!m.transparent||!!m.alphaTest;o.castShadow=!o.isSkinnedMesh&&!m.userData.z&&(!m.transparent||!!m.alphaTest)&&!m.polygonOffset};let tT=0;
 // canlı yansıma: her karede küpün bir yüzü çizilir
 let kup=null,kc=null,yuz=0,dolu=false,mlz=null;const kupKur=()=>{kup?.dispose();kup=null;dolu=false;yuz=0;if(!Q.y)return;kup=new T.WebGLCubeRenderTarget(Q.y,{type:T.HalfFloatType,generateMipmaps:false,minFilter:T.LinearFilter});kc=new T.CubeCamera(.6,420,kup);sc.add(kc);kc.coordinateSystem=R.coordinateSystem;kc.updateCoordinateSystem()};
 const gunSn=new T.Vector3;
 const o={k,KAL,gok,suM,
  isik(A,B,gr,gc,dir,siddet){gu.A.value.copy(A);gu.B.value.copy(B);SU.ufuk.value.copy(A);SU.gok.value.copy(B);gu.gr.value.copy(gr).multiplyScalar(Math.min(1,siddet/2.2));SU.gr.value.copy(gu.gr.value);gu.gc.value=gc;gd.copy(dir).normalize();SU.gun.value.copy(gd)},
  bulut(v){gu.bu.value=v},ayar(n){k=o.k=n;Q=KAL[n];golgeKur();kupKur()},get hedefFps(){return Q.fps},get pr(){return Q.pr},
  dus(){// zorlanan telefonda önce yansıma, sonra gölge çözünürlüğü iner
   if(kup){kupKur.son=1;Q={...Q,y:0};kup.dispose();kup=null;dolu=false;return true}if(Q.g>512){Q={...Q,g:512};golgeKur();return true}if(Q.g){Q={...Q,g:0};golgeKur();return true}return false},
  tick(dt,x,y,z,arac,ic){SU.t.value+=dt;gok.position.copy(cam.position);if((tT-=dt)<0){tT=.6;sc.traverse(isle)}
   if(Q.g){const ac=!ic&&sun.intensity>.7;if(sun.castShadow!==ac)sun.castShadow=ac;
    // ışık uzayında piksele yapıştır: gölge kenarı titremesin
    _r.set(0,1,0).cross(gd).normalize();_u.copy(gd).cross(_r);const px=(sun.shadow.camera.right*2)/Q.g;hdf.set(x,y,z);const a=hdf.dot(_r),b=hdf.dot(_u),c=hdf.dot(gd);hdf.set(0,0,0).addScaledVector(_r,Math.round(a/px)*px).addScaledVector(_u,Math.round(b/px)*px).addScaledVector(gd,c);sun.target.position.copy(hdf);sun.position.copy(hdf).addScaledVector(gd,200)}else{sun.target.position.set(0,0,0);sun.position.copy(gd)}
   if(kup&&arac&&!ic){if(mlz!==arac.canli){mlz=arac.canli;dolu=false;yuz=0;if(mlz)for(const m of mlz)m.eskiEnv??=m.envMap}if(mlz&&(o.say=(o.say||0)+1)%(k>1?1:2)===0){const g=arac.g,v=g.visible,sh=sun.castShadow,tm=R.toneMapping,au=R.shadowMap.autoUpdate;g.visible=false;R.shadowMap.autoUpdate=false;R.toneMapping=T.NoToneMapping;kc.position.set(g.position.x,g.position.y+.35,g.position.z);kc.updateMatrixWorld(true);const uz=X.sade(true);for(let n=dolu?1:6;n--;){R.setRenderTarget(kup,yuz);R.clear();R.render(sc,kc.children[yuz]);yuz=(yuz+1)%6}R.setRenderTarget(null);X.sade(false,uz);R.toneMapping=tm;R.shadowMap.autoUpdate=au;g.visible=v;if(!dolu){dolu=true;X.yansit(mlz,kup.texture)}}}}};
 golgeKur();kupKur();return o}
