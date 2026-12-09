import{Jt as e,Mn as t,T as n,lt as r,ut as i,vr as a}from"./three.core-kndt79wg.js";var o=Object.freeze({x:1,z:5.2,cameraAdvanceM:4.38,scaffoldCenterSeparationM:8.41}),s=Object.freeze({x:-.8,z:7.7,rotationRad:Math.PI,canisterCenterSeparationM:3.83}),c=Object.freeze({x:-.4,z:-14.5,rotationRad:0,heroSilhouettePx:0});function l(e){return e.id===`verdant_motor_pool`?s:c}var u=Object.freeze({x:15.72,y:4.1,z:16.3}),d=Object.freeze({x:1.65,z:1.65}),f=Object.freeze({id:`burlak_gantry`,role:`heavy-lift`,x:18.8,z:-10.3,yaw:-.55}),p=Object.freeze({id:`abrams_welding`,role:`welding`,x:-17.7,z:-10,yaw:-2.03+Math.PI}),m=Object.freeze({id:`abrams_welding`,role:`welding`,x:16.5,z:3.2,yaw:-2.03}),h=Object.freeze({id:`t90m_relikt`,role:`component-rebuild`,x:-6.6,z:20.5,yaw:2.4}),g=Object.freeze({id:`rolled_k2`,role:`rollover-teardown`,x:16.25,z:16.85,yaw:.35+Math.PI}),_=Object.freeze([[0,0,0],[.7,-.4,.028],[-.5,.4,-.022],[.35,.55,.018],[-.65,-.2,-.026],[.5,.25,.022],[-.4,-.45,-.018],[.55,.35,.024],[-.6,.2,-.024],[.3,-.55,.016]]);function v(e){return _[e.layout]||_[0]}var y=Object.freeze({x:18.05,z:-11.95,yaw:-.55}),b=Object.freeze({x:-.75,z:1.05,radiusM:5.6});function x(e,t,n){let r=y,i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=-(r.x+t*i+n*a)+d.x,s=-(r.z-t*a+n*i)+d.z,[c,l,u]=v(e),f=Math.cos(u),p=Math.sin(u);return{x:c+o*f+s*p,z:l-o*p+s*f}}var S=Object.freeze([Object.freeze({id:`yard-track-carry`,x:-11.4,z:1.3,radiusM:3.8}),Object.freeze({id:`yard-power-pack`,x:3.55,z:-11.45,radiusM:3.8})]);function C(e){let[t,n,r]=v(e),i=Math.cos(r),a=Math.sin(r);return S.map(e=>Object.freeze({id:e.id,x:t+e.x*i+e.z*a,z:n-e.x*a+e.z*i,radiusM:e.radiusM}))}function w(e){let[t,n,r]=v(e),i=Math.cos(r),a=Math.sin(r);return[f,e.id===`verdant_motor_pool`?p:m,h,g].map(e=>Object.freeze({...e,x:t+e.x*i+e.z*a,z:n-e.x*a+e.z*i,yaw:e.yaw+r}))}var T=Object.freeze({field_shed:{frame:5792090,roof:6120550},shade_depot:{frame:10783586,roof:13153420},repair_bunker:{frame:5134924,roof:12174020},brick_arsenal:{frame:7030328,roof:7237746},naval_drydock:{frame:9147030,roof:10133923},rail_roundhouse:{frame:3093044,roof:5593435},rain_canopy:{frame:5204562,roof:4151880},rock_cavern:{frame:7107704,roof:8291720},recovery_yard:{frame:9067066,roof:10254940},factory_line:{frame:6120038,roof:4540490}}),E=`garage-hardstand-graded-v2`,D=null;function O(a=4){if(D)return D;if(typeof document>`u`)return null;let o=27262,s=()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},c=new Float32Array(262144);for(let e=0;e<262144;e++)c[e]=128+(s()-.5)*22;for(let e=0;e<2600;e++){let e=s()*512,t=s()*512,n=s(),r=.8+n*n*n*7,i=s()<.55?112-s()*30:138+s()*26,a=.5+s()*.45,o=.5+s()*.45,l=s()*Math.PI,u=Math.cos(l),d=Math.sin(l),f=Math.ceil(r+1);for(let n=-f;n<=f;n++)for(let s=-f;s<=f;s++){let l=Math.floor(e)+s,f=Math.floor(t)+n,p=l+.5-e,m=f+.5-t,h=(p*u+m*d)/r,g=(-p*d+m*u)/(r*o),_=Math.sqrt(h*h+g*g),v=Math.min(1,Math.max(0,(1-_)*r*o+.5));if(v<=0)continue;let y=(f%512+512)%512*512+(l%512+512)%512,b=a*v;c[y]=c[y]*(1-b)+i*b}}let l=new Uint8Array(1048576);for(let e=0;e<262144;e++){let t=Math.max(0,Math.min(255,Math.round(c[e])));l[e*4]=t,l[e*4+1]=t,l[e*4+2]=t,l[e*4+3]=255}return D=new n(l,512,512,e),D.wrapS=t,D.wrapT=t,D.magFilter=r,D.minFilter=i,D.generateMipmaps=!0,D.needsUpdate=!0,D.anisotropy=a,D.userData.sharedGarageHardstandGrain=!0,D}var k=Object.freeze({concrete:Object.freeze({tileM:2.5,normal:.85,albedo:.9}),earth:Object.freeze({tileM:3,normal:.7,albedo:.8}),sand:Object.freeze({tileM:4,normal:.85,albedo:.55}),snow:Object.freeze({tileM:5,normal:.6,albedo:.5}),gravel:Object.freeze({tileM:2,normal:.9,albedo:.9})}),A=512,j=new Map,M=new Map,N=null;function P(){return N||(N=new n(new Uint8Array([128,128,128,255]),1,1,e),N.needsUpdate=!0,N.userData.sharedGarageHardstandDetail=`neutral`,N)}function F(e){let t=A,n=e>>>0,r=()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return{S:t,rng:r,octave:(e,n,i,a)=>{let o=new Float32Array(n*i);for(let e=0;e<o.length;e++)o[e]=r()*2-1;for(let r=0;r<t;r++){let s=r/t*i,c=Math.floor(s),l=s-c,u=l*l*(3-2*l),d=c%i*n,f=(c+1)%i*n;for(let i=0;i<t;i++){let s=i/t*n,c=Math.floor(s),l=s-c,p=l*l*(3-2*l),m=c%n,h=(c+1)%n;e[r*t+i]+=a*((o[d+m]*(1-p)+o[d+h]*p)*(1-u)+(o[f+m]*(1-p)+o[f+h]*p)*u)}}},stamp:(e,n,r,i,a,o,s,c,l=!1,u=!1)=>{let d=Math.cos(o),f=Math.sin(o),p=Math.ceil(i+1);for(let o=-p;o<=p;o++)for(let m=-p;m<=p;m++){let p=Math.floor(n)+m,h=Math.floor(r)+o,g=p+.5-n,_=h+.5-r,v=(g*d+_*f)/i,y=(-g*f+_*d)/(i*a),b=Math.sqrt(v*v+y*y),x=Math.min(1,Math.max(0,(1-b)*i*a+.5));if(x<=0)continue;let S=(h%t+t)%t*t+(p%t+t)%t,C=u?Math.sqrt(Math.max(0,1-Math.min(1,b)*Math.min(1,b))):1,w=c*x*C;l?e[S]+=s*w:e[S]=e[S]*(1-w)+s*w}},crazing:e=>{let n=t/e,i=new Float32Array(e*e),a=new Float32Array(e*e);for(let t=0;t<e;t++)for(let o=0;o<e;o++)i[t*e+o]=(o+.12+r()*.76)*n,a[t*e+o]=(t+.12+r()*.76)*n;let o=new Float32Array(t*t);for(let r=0;r<t;r++){let s=Math.floor(r/n);for(let c=0;c<t;c++){let l=Math.floor(c/n),u=1/0,d=1/0;for(let n=-1;n<=1;n++){let o=s+n,f=(o+e)%e,p=o<0?-512:o>=e?t:0;for(let n=-1;n<=1;n++){let o=l+n,s=(o+e)%e,m=o<0?-512:o>=e?t:0,h=f*e+s,g=c+.5-(i[h]+m),_=r+.5-(a[h]+p),v=g*g+_*_;v<u?(d=u,u=v):v<d&&(d=v)}}o[r*t+c]=Math.sqrt(d)-Math.sqrt(u)}}return o}}}function I(e){let{S:t,rng:n,octave:r,stamp:i,crazing:a}=F({concrete:20907,earth:11847,sand:23117,snow:24079,gravel:26529}[e]),o=new Float32Array(t*t),s=new Float32Array(t*t),c=t/k[e].tileM;if(e===`concrete`){r(o,64,64,.14),r(o,128,128,.08),r(o,32,32,.1),r(s,32,32,.035);for(let e=0;e<9e3;e++){let e=n(),r=(.002+e*e*e*.007)*c,a=n()<.5;i(s,n()*t,n()*t,r,.55+n()*.4,n()*Math.PI,a?.16:-.18,.55+n()*.4),n()<.18&&i(o,n()*t,n()*t,r*.8,.8,0,-.9,.9,!0,!0)}let e=a(8);for(let n=0;n<t*t;n++){let t=Math.max(0,1-e[n]/1.4);s[n]-=t*.12,o[n]-=t*.35}}else if(e===`earth`){r(o,16,16,.3),r(o,64,64,.16),r(s,32,32,.05);for(let e=0;e<2600;e++){let e=n(),r=(.004+e*e*e*.022)*c,a=n()*t,l=n()*t,u=.55+n()*.4,d=n()*Math.PI;i(o,a,l,r,u,d,1.6,1,!0,!0),i(s,a,l,r,u,d,(n()-.45)*.4,.8)}for(let e=0;e<12e3;e++)i(s,n()*t,n()*t,(.0015+n()*.002)*c,.7,n()*Math.PI,(n()-.5)*.3,.7);let e=a(7),l=new Float32Array(t*t);r(l,8,8,1);for(let n=0;n<t*t;n++){let t=Math.min(1,Math.max(0,(l[n]-.15)*2.5)),r=Math.max(0,1-e[n]/1.3)*t;s[n]-=r*.12,o[n]-=r*.45}}else if(e===`sand`){let e=new Float32Array(t*t);r(e,4,4,1),r(e,16,16,.25);let a=.11*c,l=Math.round(t/a);for(let n=0;n<t;n++)for(let r=0;r<t;r++){let i=(r/t*l+e[n*t+r]*2.2)%1,a=i<0?i+1:i,c=a<.78?a/.78:(1-a)/.22;o[n*t+r]+=c*.9,s[n*t+r]+=a>.78?-.06:.02*c}r(o,64,64,.08);for(let e=0;e<16e3;e++)i(s,n()*t,n()*t,(.001+n()*.0015)*c,.8,0,(n()-.5)*.35,.8)}else if(e===`snow`){let e=new Float32Array(t*t);r(e,4,16,1),r(e,8,32,.5);for(let n=0;n<t*t;n++)o[n]+=.7*(1-Math.abs(e[n]))**3;r(o,4,4,.4),r(o,32,32,.06);for(let e=0;e<5e3;e++)i(s,n()*t,n()*t,.6+n()*.6,1,0,.35,.9);r(s,8,8,.04)}else{for(let e=0;e<t*t;e++)o[e]=-.6,s[e]=-.22;for(let e=0;e<4200;e++){let e=n(),r=(.006+e*e*.016)*c,a=n()*t,l=n()*t,u=.5+n()*.45,d=n()*Math.PI;i(o,a,l,r,u,d,.2+n()*.8,1,!1,!1),i(o,a,l,r*.8,u,d,.5,1,!0,!0),i(s,a,l,r,u,d,(n()-.5)*.3,1)}}let l=new Uint8Array(t*t*4),u=0;for(let e=0;e<t*t;e++)u+=s[e];u/=t*t;let d=.9;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(e,n)=>o[(n+t)%t*t+(e+t)%t],i=(r(n+1,e)-r(n-1,e))*d,a=(r(n,e+1)-r(n,e-1))*d,c=(e*t+n)*4;l[c]=Math.max(0,Math.min(255,Math.round(128-i*127))),l[c+1]=Math.max(0,Math.min(255,Math.round(128-a*127))),l[c+2]=Math.max(0,Math.min(255,Math.round(128+(s[e*t+n]-u)*255))),l[c+3]=255}return l}function L(e){let t=M.get(e);return t||(t={value:j.get(e)??(typeof document>`u`?null:P())},M.set(e,t)),t}function R(a,o=16){let s=j.get(a);if(s)return s;if(typeof document>`u`)return null;let c=new n(I(a),A,A,e);return c.wrapS=t,c.wrapT=t,c.magFilter=r,c.minFilter=i,c.generateMipmaps=!0,c.anisotropy=o,c.needsUpdate=!0,c.userData.sharedGarageHardstandDetail=a,j.set(a,c),L(a).value=c,c}var z=2.4;function B(e,t,n,r,i=0){return o=>{if(!o.vertexShader.includes(`#include <begin_vertex>`)||!o.fragmentShader.includes(`#include <alphamap_fragment>`)||!o.fragmentShader.includes(`#include <normal_fragment_maps>`)||!o.fragmentShader.includes(`#include <emissivemap_fragment>`))return;o.uniforms.hardstandGrain={value:e},o.uniforms.hardstandGrainStrength={value:e?t:0};let s=n?k[n.kind]:null;o.uniforms.hardstandDetail=n?.uniform??{value:e},o.uniforms.hardstandDetailParams={value:s?new a(1/s.tileM,s.normal,s.albedo):new a(1,0,0)},o.uniforms.hardstandWetMask={value:r?.mask??e},o.uniforms.hardstandWet={value:r?.mask?r.amount:0},o.uniforms.hardstandSparkle={value:i},o.vertexShader=o.vertexShader.replace(`#include <common>`,`#include <common>
attribute float hardstandBlend;
varying float vHardstandBlend;
varying vec2 vHardstandGround;
varying vec3 vHardstandAxisX;
varying vec3 vHardstandAxisZ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHardstandBlend = hardstandBlend;
vHardstandGround = position.xz;
vHardstandAxisX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vHardstandAxisZ = normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);`),o.fragmentShader=o.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHardstandBlend;
varying vec2 vHardstandGround;
varying vec3 vHardstandAxisX;
varying vec3 vHardstandAxisZ;
uniform sampler2D hardstandGrain;
uniform float hardstandGrainStrength;
uniform sampler2D hardstandDetail;
uniform vec3 hardstandDetailParams;
uniform sampler2D hardstandWetMask;
uniform float hardstandWet;
uniform float hardstandSparkle;
float hardstandHash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float hardstandNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hardstandHash(i), hardstandHash(i + vec2(1.0, 0.0)), u.x),
    mix(hardstandHash(i + vec2(0.0, 1.0)), hardstandHash(i + vec2(1.0, 1.0)), u.x), u.y);
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= mix(vec3(1.0), texture2D(hardstandGrain, vHardstandGround * ${(1/2).toFixed(4)}).rgb * 2.0,
  hardstandGrainStrength);
vec4 hardstandDetailTexel = texture2D(hardstandDetail, vHardstandGround * hardstandDetailParams.x);
diffuseColor.rgb *= mix(1.0, hardstandDetailTexel.b * 2.0, hardstandDetailParams.z);
// a large-scale tone in world space that never repeats with the apron's mirrored canvas, so its marks do not read as one
// set of stains tiled across the yard (rejudge6, 2026-10-15: "repeated identical oil stains")
diffuseColor.rgb *= 0.87 + 0.26 * (hardstandNoise(vHardstandGround * 0.045 + 3.1) * 0.65
  + hardstandNoise(vHardstandGround * 0.13 + 9.7) * 0.35);
#ifdef USE_MAP
vec2 hardstandWetTexel = texture2D(hardstandWetMask, vMapUv).rg;
float hardstandWater = hardstandWet * smoothstep(0.3, 0.8, hardstandWetTexel.r);
float hardstandDamp = hardstandWet * hardstandWetTexel.g;
#else
float hardstandWater = 0.0;
float hardstandDamp = 0.0;
#endif
// the wet rim: the ground darker where it is soaked round the water and along the ruts; the water itself is turbid and
// dark, and reads by what it mirrors (rejudge6, 2026-10-15: a pale-blue tint read as "opaque pale-blue oval puddles")
diffuseColor.rgb *= 1.0 - 0.34 * hardstandDamp;
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.3 + vec3(0.012, 0.010, 0.008), hardstandWater);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  vec2 hardstandCrystal = floor(vHardstandGround * 34.0);
  float hardstandGlint = step(0.986, hardstandHash(hardstandCrystal + 7.1))
    * step(0.55, hardstandHash(hardstandCrystal * 1.7 + 3.3));
  totalEmissiveRadiance += vec3(1.5) * hardstandGlint * hardstandSparkle * (1.0 - smoothstep(9.0, 30.0, length(vViewPosition)));
}
#ifdef USE_MAP
{
  // the standing water mirrors the sky (garage r9: "puddles mirroring the sky, replacing the black blots"): the pale
  // after-rain sky in it, strongest at the grazing angles the yard is seen at (Schlick's term), a darker sky near the zenith
  float hardstandFacing = clamp(dot(normalize(vViewPosition), normalize(nonPerturbedNormal)), 0.0, 1.0);
  float hardstandFresnel = 0.04 + 0.96 * pow(1.0 - hardstandFacing, 5.0);
  // (garage r9 g1 r2: a flat grey read as "grey paper cut-outs") the sky's own blue at the grazing angles, the shore
  // a darker wet line where the water thins over the mud
  float hardstandShore = clamp(hardstandWater * (1.0 - hardstandWater) * 4.0, 0.0, 1.0);
  totalEmissiveRadiance += hardstandWater * (1.0 - 0.6 * hardstandShore)
    * mix(vec3(0.03, 0.042, 0.056), vec3(0.15, 0.2, 0.27), clamp(hardstandFresnel * 2.2, 0.0, 1.0));
}
#endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor * (1.0 - 0.28 * hardstandWet) * (1.0 - 0.3 * hardstandDamp), 0.05, hardstandWater);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec2 hardstandSlope = (hardstandDetailTexel.rg * 2.0 - 1.0) * hardstandDetailParams.y;
  normal = normalize(normal + vHardstandAxisX * hardstandSlope.x + vHardstandAxisZ * hardstandSlope.y);
  normal = normalize(mix(normal, nonPerturbedNormal, hardstandWater * 0.96)); // standing water lies flat
  // the rain's rings on it: a ring spreading from a drop in each 0.6 m cell, a few cells at a time
  vec2 hardstandCell = floor(vHardstandGround / 0.6);
  vec2 hardstandDrop = (hardstandCell + vec2(hardstandHash(hardstandCell), hardstandHash(hardstandCell + 5.7))) * 0.6;
  vec2 hardstandFrom = vHardstandGround - hardstandDrop;
  float hardstandRadius = length(hardstandFrom);
  float hardstandRingR = 0.08 + 0.2 * hardstandHash(hardstandCell + 2.3);
  float hardstandRing = step(0.55, hardstandHash(hardstandCell + 9.1))
    * exp(-pow((hardstandRadius - hardstandRingR) / 0.018, 2.0)) * (1.0 - hardstandRingR * 2.5);
  vec2 hardstandRipple = hardstandFrom / max(hardstandRadius, 1e-3) * hardstandRing * 0.35 * hardstandWater;
  normal = normalize(normal + vHardstandAxisX * hardstandRipple.x + vHardstandAxisZ * hardstandRipple.y);
}`).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
{
  float hardstandBreak = hardstandNoise(vHardstandGround * 0.42) * 0.62 + hardstandNoise(vHardstandGround * 1.9 + 17.0) * 0.28
    + hardstandNoise(vHardstandGround * 7.3 + 41.0) * 0.1;
  float hardstandEdge = vHardstandBlend + (hardstandBreak - 0.5) * 0.72;
  // a trodden verge of grit and mud where the pad gives way to the ground, not clean paving cut against bright grass
  // (rejudge6, 2026-10-15)
  diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.62, 0.6, 0.56), diffuseColor.rgb, smoothstep(0.42, 0.85, hardstandEdge));
  diffuseColor.a *= smoothstep(0.36, 0.64, hardstandEdge);
}`)}}export{v as _,B as a,c,y as d,d as f,w as g,l as h,L as i,o as l,u as m,E as n,O as o,b as p,R as r,s,z as t,T as u,C as v,x as y};