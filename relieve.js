import * as T from 'three';
export const PLAST=0,TELA=1,CUERO=2,MADERA=3,METAL=4,ESPUMA=5,GOMA=6,PAPEL=7,PARED=8,PINTADO=9,PATA=10;
const N=256,PI2=Math.PI*2;
let q=1234567;const rn=()=>(q=(q*16807)%2147483647)/2147483647;
const ruido=(cx,cy)=>{const g=new Float32Array(cx*cy).map(rn),o=new Float32Array(N*N);for(let j=0;j<N;j++){const y=j/N*cy,b=y|0,v=y-b,sv=v*v*(3-2*v),b1=(b+1)%cy;for(let i=0;i<N;i++){const x=i/N*cx,a=x|0,u=x-a,su=u*u*(3-2*u),a1=(a+1)%cx;o[j*N+i]=(g[b*cx+a]*(1-su)+g[b*cx+a1]*su)*(1-sv)+(g[b1*cx+a]*(1-su)+g[b1*cx+a1]*su)*sv}}return o};
const celdas=n=>{const p=Array.from({length:n*n},(_,k)=>[(k%n+.15+.7*rn()),((k/n|0)+.15+.7*rn()),rn()]),o=new Float32Array(N*N),r=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N*n,y=j/N*n,a=x|0,b=y|0;let d1=9,d2=9,w=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const c=p[((b+v+n)%n)*n+(a+u+n)%n],X=c[0]+(a+u<0?-n:a+u>=n?n:0),Y=c[1]+(b+v<0?-n:b+v>=n?n:0),d=Math.hypot(X-x,Y-y);if(d<d1){d2=d1;d1=d;w=c[2]}else if(d<d2)d2=d}o[j*N+i]=Math.min(1,(d2-d1)*2.2);r[j*N+i]=w}return[o,r]};
const capa=(H,C,B,f)=>{const o=new Uint8Array(N*N*4),b=v=>Math.max(0,Math.min(255,v*255));for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,dx=H[j*N+(i+1)%N]-H[j*N+(i+N-1)%N],dy=H[((j+1)%N)*N+i]-H[((j+N-1)%N)*N+i];o[k*4]=b(C(k,i,j)*.5);o[k*4+1]=b(.5+dx*f);o[k*4+2]=b(.5+dy*f);o[k*4+3]=b(.5+B(k,i,j))}return o};
const mapa=(...c)=>{const o=new Float32Array(N*N);for(let k=0;k<N*N;k++){let v=0;for(const [a,w] of c)v+=a[k]*w;o[k]=v}return o};
const texturas=()=>{const f1=ruido(128,128),f2=ruido(64,64),f3=ruido(24,24),f4=ruido(9,9),f5=ruido(4,4),L=[];
 {const h=mapa([f1,.5],[f2,.5]);L.push(capa(h,k=>.94+.12*f3[k],k=>(f3[k]-.5)*.22,.9))}
 {const h=new Float32Array(N*N),n=26;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,x=i/N*n,y=j/N*n,s=((x|0)+(y|0))%2,a=Math.abs(Math.sin(x*Math.PI)),b=Math.abs(Math.sin(y*Math.PI));h[k]=(s?Math.sqrt(a)*(.55+.45*b):Math.sqrt(b)*(.55+.45*a))+.25*f1[k]}L.push(capa(h,k=>.60+.42*h[k]+.22*(f4[k]-.5)+.16*(f3[k]-.5),()=>0,.55))}
 {const [e,r]=celdas(26),[e2]=celdas(11),h=mapa([e,.8],[e2,.35],[f1,.12]);L.push(capa(h,k=>.72+.30*e[k]+.10*r[k]+.14*(f4[k]-.5),k=>(1-e[k])*.30+(f4[k]-.5)*.2,.75))}
 {const v1=ruido(3,70),v2=ruido(5,150),v3=ruido(2,18),h=mapa([v1,.6],[v2,.5]);L.push(capa(h,(k,i,j)=>.84+.16*v1[k]+.12*v2[k]+.09*Math.sin(v3[k]*22),k=>(v1[k]-.5)*.3,.34))}
 {const v1=ruido(3,128),v2=ruido(8,200),h=mapa([v1,.6],[v2,.5]);L.push(capa(h,k=>.94+.06*v1[k]+.05*v2[k],k=>(v1[k]-.5)*.12+(f4[k]-.5)*.2,.22))}
 {const [e,r]=celdas(20),h=mapa([e,1],[f1,.3]);L.push(capa(h,k=>.45+.6*e[k]+.15*r[k],()=>0,1.1))}
 {const h=new Float32Array(N*N),n=12;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+j)/N*n%1-.5,y=(i-j+N)/N*n%1-.5,d=Math.max(Math.abs(x),Math.abs(y));h[j*N+i]=Math.min(1,Math.max(0,(.46-d)*7))+.2*f1[j*N+i]}L.push(capa(h,k=>.72+.28*h[k]+.2*(f4[k]-.5),k=>(f3[k]-.5)*.3,.6))}
 {const a=ruido(40,170),b=ruido(170,40),h=mapa([a,.5],[b,.5],[f1,.4]);L.push(capa(h,k=>.80+.18*a[k]+.16*b[k]+.14*(f4[k]-.5),()=>0,.8))}
 {const h=mapa([f1,.55],[f2,.60],[f3,.35],[f4,.25]);L.push(capa(h,k=>.88+.10*f4[k]+.10*f5[k]+.05*f2[k],k=>(f4[k]-.5)*.18,.62))}
 {const h=mapa([f2,.8],[f1,.3]);L.push(capa(h,k=>.95+.08*f3[k],k=>(f3[k]-.5)*.2,.55))}
 const D=new Uint8Array(N*N*4*L.length);L.forEach((l,i)=>D.set(l,i*N*N*4));const t=new T.DataArrayTexture(D,N,N,L.length);t.format=T.RGBAFormat;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
const nube=()=>{const n=32,D=new Uint8Array(n**3).map(()=>rn()*255),t=new T.Data3DTexture(D,n,n,n);t.format=T.RedFormat;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t};
const K=[[10,.46,0,.5],[6.5,.96,0,1.0],[8,.44,0,.9],[2.6,.52,0,.8],[8,.34,.55,.5],[22,1,0,1.1],[11,.78,0,.9],[5,.92,0,.8],[1.9,.90,0,.75],[20,.46,.15,.5],[2.6,.52,0,.8]].map(a=>new T.Vector4(...a));
const blanco=()=>{const t=new T.Data3DTexture(new Uint8Array([170]),1,1,1);t.format=T.RedFormat;t.unpackAlignment=1;t.needsUpdate=true;return t};
const U={tR:{value:texturas()},tN:{value:nube()},tA:{value:blanco()},uK:{value:K},uA0:{value:new T.Vector3()},uA1:{value:new T.Vector3(1,1,1)},uAO:{value:1}};
export const rico=(mt,k,{solo=false,env=.6}={})=>{mt.userData.k=k;if(mt.isMeshStandardMaterial)mt.envMapIntensity=env;const por=mt.userData.por=!!mt.userData.por,std=mt.isMeshStandardMaterial;
 mt.onBeforeCompile=h=>{Object.assign(h.uniforms,U);h.uniforms.uT={value:k};
  h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTp,vTn,vWp,vWn;'+(por?'attribute float kt;flat varying float vK;':'')).replace('#include <project_vertex>','#include <project_vertex>\nvTp=transformed*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vTn=objectNormal;vWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=mat3(modelMatrix)*objectNormal;'+(por?'vK=kt;':''));
  let f=h.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vTp,vTn,vWp,vWn;${por?'flat varying float vK;':'uniform float uT;'}
uniform mediump sampler2DArray tR;uniform mediump sampler3D tN;uniform mediump sampler3D tA;uniform vec4 uK[11];uniform vec3 uA0,uA1;uniform float uAO;uniform mat3 normalMatrix;
vec4 rT,rK;vec3 rO;float rM;`).replace('#include <color_fragment>',`#include <color_fragment>
{int ik=int(${por?'vK':'uT'}+.5);rK=uK[ik];float la=ik==10?3.:float(ik);vec3 w=pow(abs(normalize(vTn)),vec3(5.));w/=w.x+w.y+w.z;vec3 p=vTp*rK.x;rT=vec4(0.);rO=vec3(0.);
bool ve=ik==10||ik==4;vec4 a=texture(tR,vec3(ve?p.yz:p.zy,la)),b=texture(tR,vec3(p.xz,la)),c=texture(tR,vec3(ve?p.yx:p.xy,la));rT=a*w.x+b*w.y+c*w.z;
vec2 na=a.yz-.5,nb=b.yz-.5,nc=c.yz-.5;if(ve){na=na.yx;nc=nc.yx;}rO=(vec3(0.,na.y,na.x)*w.x+vec3(nb.x,0.,nb.y)*w.y+vec3(nc.x,nc.y,0.)*w.z)*rK.w*2.;
rM=texture(tN,vWp*.11).r*.6+texture(tN,vWp*.43).r*.4;${solo?'':'diffuseColor.rgb*=rT.r*2.*(.80+.40*rM);'}}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 o=normalMatrix*rO;float l=length(rO);if(l>.0005)normal=normalize(normal-normalize(o)*l);}`)
  .replace('#include <aomap_fragment>',`#include <aomap_fragment>
{vec3 g=normalize(vWn);${mt.side==T.DoubleSide?'g*=gl_FrontFacing?1.:-1.;':''}vec3 u=(vWp+g*.075-uA0)/(uA1-uA0);float ao=clamp(texture(tA,u).r*1.5,0.,1.);ao=mix(1.,ao*ao*(1.6-.6*ao),uAO);
reflectedLight.indirectDiffuse*=ao;reflectedLight.directDiffuse*=mix(.42,1.,ao);${std?'reflectedLight.indirectSpecular*=ao;':''}reflectedLight.directSpecular*=mix(.35,1.,ao);}`);
  if(std)f=f.replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(rK.y+(rT.a-.5)+(rM-.5)*.35,.12,1.);`).replace('#include <metalnessmap_fragment>','float metalnessFactor=rK.z;');
  h.fragmentShader=f};
 mt.customProgramCacheKey=()=>'rico'+por+solo+std+mt.side;return mt};
export const apoyo=(s,X,Z,A,fuera)=>{const d=.06,n=[Math.ceil(X*2/d),Math.ceil(A/d),Math.ceil(Z*2/d)],[a,b,c]=n,ab=a*b,S=new Uint8Array(ab*c),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],e1=new T.Vector3(),e2=new T.Vector3(),p=new T.Vector3(),pon=()=>{const i=(p.x+X)/d|0,j=p.y/d|0,k=(p.z+Z)/d|0;if(i>=0&&j>=0&&k>=0&&i<a&&j<b&&k<c)S[i+j*a+k*ab]=1};
 s.updateMatrixWorld(true);s.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;for(let g=o;g;g=g.parent)if(!g.visible||fuera.has(g))return;const q=o.geometry.attributes.position,ix=o.geometry.index,m=ix?ix.count:q.count;for(let t=0;t<m;t+=3){for(let i=0;i<3;i++)v[i].fromBufferAttribute(q,ix?ix.getX(t+i):t+i).applyMatrix4(o.matrixWorld);e1.subVectors(v[1],v[0]);e2.subVectors(v[2],v[0]);const u=Math.ceil(e1.length()/.045),w=Math.ceil(e2.length()/.045);if(u<2&&w<2){p.copy(v[0]).add(v[1]).add(v[2]).multiplyScalar(1/3);pon();continue}for(let i=0;i<=u;i++)for(let j=0;j<=w;j++)if(i/u+j/w<=1.001){p.copy(v[0]).addScaledVector(e1,i/u).addScaledVector(e2,j/w);pon()}}});
 const D=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const l=Math.abs(x)+Math.abs(y)+Math.abs(z);if(l==1||l==3)D.push([x,y,z,Math.sqrt(l)*d])}
 const R=.62,O=new Uint8Array(ab*c);for(let k=0;k<c;k++)for(let j=0;j<b;j++)for(let i=0;i<a;i++){const id=i+j*a+k*ab;if(S[id])continue;let su=0;for(const [x,y,z,l] of D){let i1=i,j1=j,k1=k,r=0,f=1;while(r<R){i1+=x;j1+=y;k1+=z;r+=l;if(i1<0||j1<0||k1<0||i1>=a||j1>=b||k1>=c||S[i1+j1*a+k1*ab]){f=Math.min(1,(r-l*.5)/R);break}}su+=Math.sqrt(f)}O[id]=Math.max(1,su/D.length*255)}
 const P=O.slice();for(let k=0;k<c;k++)for(let j=0;j<b;j++)for(let i=0;i<a;i++){const id=i+j*a+k*ab;if(!S[id])continue;let su=0,w=0;for(const [x,y,z] of D){const i1=i+x,j1=j+y,k1=k+z;if(i1<0||j1<0||k1<0||i1>=a||j1>=b||k1>=c)continue;const g=O[i1+j1*a+k1*ab];if(g){su+=g;w++}}P[id]=w?su/w:60}
 const t=new T.Data3DTexture(P,a,b,c);t.format=T.RedFormat;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;U.tA.value=t;U.uA0.value.set(-X,0,-Z);U.uA1.value.set(-X+a*d,b*d,-Z+c*d)};
export const reflejos=(r,s)=>{const g=new T.PMREMGenerator(r),y=s.position.y,e=s.environment,b=r.shadowMap.enabled;s.environment=null;s.position.y=-1.35;s.updateMatrixWorld(true);const t=g.fromScene(s,.02,.05,12);s.position.y=y;s.updateMatrixWorld(true);g.dispose();s.userData.rt?.dispose();s.userData.rt=t;s.environment=t.texture};
export const ajuste=U;
