import{H as e,Hn as t,K as n,_r as r,cr as i,g as a,ht as o,q as s,s as c,vr as l,vt as u}from"./three.core-kndt79wg.js";import{i as d}from"./three.module-jqj6kg23.js";import{t as f}from"./sceneWind-ilw5j066.js";import{i as p}from"./clock-btrxtvyn.js";import{t as m}from"./sceneLightTint-g0f3sge6.js";Object.freeze([`day`,`sunset`,`night`]);var h=e=>Object.freeze({radiusM:32,nearM:[.6,2],aspect:1,streakS:0,fallMps:0,windShare:.6,minWindMps:0,wobbleM:.3,wobbleHz:.2,spinHz:0,jitterM:0,cluster:0,alpha:1,scatter:0,gain:1,emissive:0,blink:`none`,additive:!1,...e}),g=Object.freeze({fluff:h({motion:`drift`,shape:`fluff`,count:1500,radiusM:24,bandM:[.3,10],nearM:[1.6,3.6],sizeM:[.06,.11],fallMps:.07,windShare:.85,wobbleM:.45,wobbleHz:.2,alpha:.95,scatter:2.2}),leaf:h({motion:`tumble`,shape:`leaf`,count:900,radiusM:18,bandM:[0,12],sizeM:[.09,.14],aspect:.66,fallMps:.85,windShare:.6,wobbleM:.7,wobbleHz:.32,spinHz:.55,alpha:1,scatter:1.1,gain:.55}),petal:h({motion:`tumble`,shape:`petal`,count:900,radiusM:16,bandM:[0,9],sizeM:[.06,.09],aspect:.78,fallMps:.42,windShare:.75,wobbleM:.5,wobbleHz:.42,spinHz:.85,alpha:.95,scatter:1.8,gain:.7}),needle:h({motion:`tumble`,shape:`sliver`,count:800,radiusM:18,bandM:[0,12],sizeM:[.1,.17],aspect:.09,fallMps:1.1,windShare:.5,wobbleM:.25,wobbleHz:.5,spinHz:1.3,alpha:1,scatter:.6,gain:.6}),chaff:h({motion:`tumble`,shape:`sliver`,count:1100,radiusM:20,bandM:[0,9],sizeM:[.05,.09],aspect:.2,fallMps:.33,windShare:.95,wobbleM:.5,wobbleHz:.3,spinHz:1.1,alpha:.95,scatter:1.6,gain:.75}),snow:h({motion:`drift`,shape:`flake`,count:9500,radiusM:30,bandM:[-1,22],nearM:[1.3,3.2],sizeM:[.04,.07],fallMps:.95,windShare:.55,wobbleM:.35,wobbleHz:.24,alpha:1,scatter:.8}),crystal:h({motion:`drift`,shape:`disc`,count:2600,radiusM:20,bandM:[0,10],nearM:[1,2.4],sizeM:[.014,.024],fallMps:.16,windShare:.5,wobbleM:.3,wobbleHz:.18,alpha:.9,scatter:4,blink:`glint`,additive:!0}),spindrift:h({motion:`streak`,shape:`streak`,count:2200,radiusM:28,bandM:[0,1.3],nearM:[3.5,8],sizeM:[.025,.045],streakS:.15,fallMps:.12,windShare:2.2,minWindMps:5,wobbleM:.25,wobbleHz:.6,alpha:.3,scatter:.8}),dust:h({motion:`drift`,shape:`disc`,count:3e3,radiusM:18,bandM:[0,9],nearM:[.9,2.2],sizeM:[.012,.022],fallMps:.015,windShare:.55,wobbleM:.35,wobbleHz:.14,alpha:.9,scatter:3.2}),sand:h({motion:`streak`,shape:`streak`,count:2800,radiusM:24,bandM:[0,1.8],nearM:[2.5,6],sizeM:[.016,.03],streakS:.12,fallMps:0,windShare:2.1,minWindMps:4.5,wobbleM:.18,wobbleHz:.9,alpha:.4,scatter:1}),ash:h({motion:`tumble`,shape:`disc`,count:2e3,radiusM:22,bandM:[0,14],sizeM:[.024,.045],aspect:.8,fallMps:.28,windShare:.7,wobbleM:.5,wobbleHz:.24,spinHz:.45,alpha:.85,scatter:.3,gain:.6}),ember:h({motion:`drift`,shape:`disc`,count:700,radiusM:26,bandM:[0,14],nearM:[1.2,2.8],sizeM:[.05,.085],fallMps:-.55,windShare:.8,wobbleM:.6,wobbleHz:.4,alpha:1,emissive:10,blink:`flicker`,additive:!0}),firefly:h({motion:`drift`,shape:`disc`,count:900,bandM:[.6,3.6],nearM:[1.2,2.8],sizeM:[.06,.09],fallMps:0,windShare:.05,wobbleM:1.4,wobbleHz:.08,alpha:1,emissive:14,blink:`pulse`,additive:!0}),mote:h({motion:`drift`,shape:`disc`,count:2400,radiusM:18,bandM:[0,8],nearM:[.9,2.2],sizeM:[.018,.035],fallMps:.01,windShare:.35,wobbleM:.4,wobbleHz:.12,alpha:.7,scatter:3}),insect:h({motion:`drift`,shape:`disc`,count:600,radiusM:22,bandM:[.5,3],nearM:[.8,1.8],sizeM:[.008,.013],fallMps:0,windShare:.1,wobbleM:.45,wobbleHz:.18,jitterM:.3,cluster:10,alpha:.9,scatter:.4}),drizzle:h({motion:`streak`,shape:`streak`,count:6e3,radiusM:24,bandM:[-1,16],nearM:[1.5,4],sizeM:[.006,.01],streakS:.05,fallMps:5.5,windShare:.5,wobbleM:.05,wobbleHz:.3,alpha:.4,scatter:.8}),spray:h({motion:`drift`,shape:`disc`,count:2e3,radiusM:20,bandM:[0,8],nearM:[.9,2.2],sizeM:[.015,.028],fallMps:.03,windShare:1,wobbleM:.5,wobbleHz:.2,alpha:.75,scatter:3})}),_=(e,t,n={})=>Object.freeze({kind:e,palette:Object.freeze([...t]),...n}),v=Object.freeze([`day`,`sunset`]),y=Object.freeze([`night`]),b=[16052194,15327691,16775920],x=[13041500,15007614,10941028],S=[16777215,15857151,15134200],C=[16054522,15003121,16777215],w=[2762272,3814442,1973272],T=[15659762,14871272,16317178],E=Object.freeze({verdant:[_(`fluff`,b,{times:v}),_(`firefly`,x,{times:y})],desert:[_(`sand`,[14267514,13147234,15124378]),_(`dust`,[14860944,13938298,15785140])],winter:[_(`snow`,S)],urban:[_(`dust`,[13616824,12168862,14538184]),_(`ash`,[5920338,7827561,4078392],{density:.7})],coastal:[_(`spray`,C),_(`fluff`,b,{density:.45,times:v})],autumn:[_(`leaf`,[12075036,14711334,14198580]),_(`dust`,[15983288,16773068,15258792],{density:.6})],steppe:[_(`fluff`,[15919830,15129794,16446694],{density:1.1}),_(`dust`,[14205070,13151608,14996134])],railyard:[_(`ash`,[3025962,4538685,5920079]),_(`ember`,[16738842,16747050,16732692],{density:.6})],frontier:[_(`chaff`,[14202725,15256965,12885582]),_(`firefly`,x,{density:.7,times:y})],fjord:[_(`spray`,T,{density:.8}),_(`fluff`,[15657176,14735556,16315626],{density:.5,times:v})],delta:[_(`mote`,[15790824,15002328,16448240]),_(`insect`,w,{times:v})],badlands:[_(`sand`,[13134138,12081712,14188624]),_(`dust`,[14191196,13136968,15114362])],monsoon:[_(`drizzle`,[13161180,12109008,14476524]),_(`mote`,[15265002,14542050,16054004],{density:.6})],alpine:[_(`spindrift`,S),_(`crystal`,S)],caldera:[_(`ash`,[9078144,7236198,10657175]),_(`ember`,[16742946,16751162,16734740],{density:.4})],foundry:[_(`ember`,[16738842,16747050,16755272]),_(`ash`,[3814962,5261892,2762790],{density:.8})],ruinspires:[_(`dust`,[13222582,11774620,14209734]),_(`ash`,[4867650,6972510,3420462],{density:.8})],blackglass:[_(`leaf`,[12094010,10119722,13148240],{density:.8}),_(`ash`,[4999236,6972768,3683375],{density:.7})],titan_gorge:[_(`dust`,[13928032,12873808,14719604]),_(`sand`,[12607546,13662794,11555890],{density:.8})],skybridge:[_(`mote`,T),_(`dust`,[14198904,13145188,14990480],{density:.7})],polders:[_(`leaf`,[13939258,12622382,11045434],{density:.75}),_(`spray`,C,{density:.8})],copper_mesa:[_(`sand`,[13142634,12089948,14196864],{density:.8}),_(`dust`,[13933180,12879980,14725272])],airfield:[_(`fluff`,b,{density:.7,times:v}),_(`dust`,[13156522,12103576,14077884])],oasis:[_(`sand`,[14862480,13940348,15653544]),_(`insect`,w,{density:.7,times:v})],whiteout:[_(`spindrift`,S,{density:1.3}),_(`snow`,S,{density:.6})],orchard:[_(`petal`,[13906042,15764144,16446192]),_(`dust`,[15785136,14994586,16444616],{density:.6})],longleaf:[_(`needle`,[10119732,11566140,8280622]),_(`chaff`,[14731420,13940872,15390900],{density:.5})],mangrove:[_(`insect`,w,{times:v}),_(`firefly`,x,{density:1.2,times:y})],saltwind:[_(`spray`,C),_(`dust`,[15261900,14208952,15920348],{density:.6})],reservoir:[_(`mote`,[15133934,14476520,15922936]),_(`needle`,[6968372,5784616,8152128],{density:.6})],mars:[_(`dust`,[12608570,11557428,13662796]),_(`sand`,[11030060,12082230,9979434],{density:.7})],moon:[],cliffbridge:[_(`chaff`,[14466160,15257744,13150298]),_(`dust`,[15127208,14205588,15786174],{density:.7})]});function D(e,t){let n=E[e];return n?n.filter(e=>!e.times||e.times.includes(t)):[]}function O(e,t){let n=Number.isFinite(t)?Math.max(0,Math.min(1.5,t)):0;return Math.round(g[e.kind].count*(e.density??1)*n)}function k(e){return e===`night`||e===`dusk`?`night`:e===`dawn`||e===`golden`||e===`sunset`?`sunset`:`day`}function A(e,t){let n=(e>>>0^t>>>0)>>>0;return n=Math.imul(n^n>>>16,569420461),n=Math.imul(n^n>>>15,1935289751),(n^n>>>15)>>>0}var j=[.8,1,1.22],M=8192,N=2.8,P=60,F=[55,90],I=`
attribute vec4 aSeed;
attribute vec4 aRand;
uniform vec3 uBox;
uniform vec3 uOrigin;
uniform vec3 uOffset0;
uniform vec3 uOffset1;
uniform vec3 uOffset2;
uniform vec3 uVel;
uniform float uTime;
uniform vec2 uSize;
uniform float uAspect;
uniform float uStreakS;
uniform vec2 uWobble;
uniform float uSpin;
uniform float uJitter;
uniform float uAlpha;
uniform vec3 uPal0;
uniform vec3 uPal1;
uniform vec3 uPal2;
uniform vec2 uFadeR;
uniform vec2 uNear;
uniform float uVisible;
uniform float uPixel;
uniform vec3 uSunDir;
varying vec2 vC;
varying vec3 vAlbedo;
varying float vAlpha;
varying float vLight;
varying float vScat;
varying float vBlink;
#include <fog_pars_vertex>
const float TAU = 6.28318530718;
vec3 rotAxis( vec3 v, vec3 k, float a ) {
float c = cos( a ), s = sin( a );
return v * c + cross( k, v ) * s + k * dot( k, v ) * ( 1.0 - c );
}
void main() {
float cls = floor( aRand.w * 2.999 );
vec3 off = cls < 0.5 ? uOffset0 : ( cls < 1.5 ? uOffset1 : uOffset2 );
float ph = aRand.z * TAU;
float t = uTime;
float wf = uWobble.y * ( 0.7 + 0.6 * aSeed.w ) * TAU;
vec3 wob = vec3(
sin( t * wf + ph ) + 0.5 * sin( t * wf * 2.31 + ph * 1.7 ),
0.55 * sin( t * wf * 1.37 + ph * 2.3 ),
cos( t * wf * 0.83 + ph * 0.7 ) + 0.5 * sin( t * wf * 1.91 + ph * 3.1 ) ) * uWobble.x;
#ifdef JITTER
wob += vec3( sin( t * 37.0 + ph * 5.0 ) + sin( t * 23.0 + ph * 2.0 ), 0.7 * sin( t * 41.0 + ph * 7.0 ),
sin( t * 29.0 + ph * 3.0 ) + sin( t * 17.0 + ph ) ) * uJitter;
#endif
vec3 p = aSeed.xyz * uBox + off + wob;
p = uOrigin + mod( p - uOrigin, uBox );
vec3 toP = p - cameraPosition;
float dist = length( toP );
float yl = ( p.y - uOrigin.y ) / uBox.y;
float a = uAlpha * uVisible
* ( 1.0 - smoothstep( uFadeR.x, uFadeR.y, length( toP.xz ) ) )
* smoothstep( 0.0, 0.06, yl ) * ( 1.0 - smoothstep( 0.84, 1.0, yl ) )
* smoothstep( uNear.x, uNear.y, dist );
if ( a < 0.002 ) {
vC = vec2( 0.0 ); vAlbedo = vec3( 0.0 ); vAlpha = 0.0; vLight = 0.0; vScat = 0.0; vBlink = 0.0;
#ifdef USE_FOG
vFogDepth = 0.0;
#endif
gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
return;
}
vec3 vdir = toP / max( dist, 1e-3 );
vScat = pow( max( dot( vdir, uSunDir ), 0.0 ), 7.0 );
vLight = 1.0;
vC = position.xy * 2.0;
vAlbedo = aRand.y < 0.45 ? uPal0 : ( aRand.y < 0.8 ? uPal1 : uPal2 );
vAlbedo *= 0.86 + 0.28 * fract( aRand.y * 7.13 + aSeed.w );
float size = mix( uSize.x, uSize.y, aRand.x );
vec4 mvPosition;
#if defined( MOTION_TUMBLE )
vec3 axis = normalize( vec3( aSeed.w - 0.5, 0.45 + 0.3 * aRand.x, aRand.z - 0.5 ) );
float ang = t * uSpin * TAU * ( 0.7 + 0.6 * aRand.x ) + ph + 0.9 * sin( t * wf * 1.1 + ph );
vec3 ex = rotAxis( vec3( 1.0, 0.0, 0.0 ), axis, ang );
vec3 ey = rotAxis( vec3( 0.0, 1.0, 0.0 ), axis, ang );
float px = size * uPixel / max( dist, 0.05 );
float grow = max( 1.0, 2.4 / max( px, 1e-3 ) );
a /= sqrt( grow );
size *= grow;
vec3 wp = p + ( ex * position.x * uAspect + ey * position.y ) * size;
vLight = 0.45 + 0.55 * abs( dot( cross( ex, ey ), uSunDir ) );
mvPosition = viewMatrix * vec4( wp, 1.0 );
#elif defined( MOTION_STREAK )
vec3 vel = cls < 0.5 ? uVel * 0.8 : ( cls < 1.5 ? uVel : uVel * 1.22 );
float lenK = 0.45 + 1.1 * fract( aRand.x * 5.3 + aSeed.w );
a *= ( 0.45 + 0.55 * fract( aRand.y * 3.7 ) ) * ( 0.3 + 0.7 * smoothstep( -0.2, 0.9, sin( t * ( 0.6 + aSeed.w ) + ph * 3.0 ) ) );
vec4 head = viewMatrix * vec4( p, 1.0 );
vec4 tail = viewMatrix * vec4( p - vel * uStreakS * lenK, 1.0 );
vec2 d2 = head.xy / max( -head.z, 0.05 ) - tail.xy / max( -tail.z, 0.05 );
vec2 sd = dot( d2, d2 ) > 1e-12 ? normalize( d2 ) : vec2( 0.0, 1.0 );
float px = size * uPixel / max( -head.z, 0.05 );
float grow = max( 1.0, 1.2 / max( px, 1e-3 ) );
a /= sqrt( grow );
mvPosition = mix( tail, head, position.y + 0.5 );
mvPosition.xy += vec2( -sd.y, sd.x ) * position.x * size * grow;
#else
mvPosition = viewMatrix * vec4( p, 1.0 );
float px = size * uPixel / max( -mvPosition.z, 0.05 );
#ifdef EMISSIVE
float grow = max( 1.0, 2.6 / max( px, 1e-3 ) );
#else
float grow = max( 1.0, 2.2 / max( px, 1e-3 ) );
#endif
a /= sqrt( grow );
size *= grow;
mvPosition.xy += position.xy * size;
#endif
#if defined( BLINK_FLICKER )
float life = fract( t * ( 0.09 + 0.06 * aSeed.w ) + aRand.z );
vBlink = smoothstep( 0.0, 0.12, life ) * ( 1.0 - smoothstep( 0.45, 1.0, life ) )
* ( 0.72 + 0.28 * sin( t * 13.0 + ph * 5.0 ) * sin( t * 7.3 + ph ) );
#elif defined( BLINK_PULSE )
float period = 2.2 + 3.0 * aSeed.w;
float c = fract( t / period + aRand.z );
vBlink = smoothstep( 0.0, 0.06, c ) * ( 1.0 - smoothstep( 0.12, 0.5, c ) );
#elif defined( BLINK_GLINT )
float g = sin( t * ( 1.1 + 1.8 * aSeed.w ) + ph * 9.0 + dot( vdir, vec3( 31.0, 17.0, 23.0 ) ) );
vBlink = 0.12 + 1.6 * pow( max( g, 0.0 ), 28.0 );
#else
vBlink = 1.0;
#endif
vAlpha = a;
gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}
`,L=`
uniform vec3 uTint;
uniform float uGain;
uniform float uScatter;
uniform float uEmissive;
varying vec2 vC;
varying vec3 vAlbedo;
varying float vAlpha;
varying float vLight;
varying float vScat;
varying float vBlink;
#include <fog_pars_fragment>
void main() {
vec2 c = vC;
float r2 = dot( c, c );
float shade = 1.0;
float m;
#if defined( SHAPE_FLUFF )
m = ( 0.55 * exp( -r2 * 12.0 ) + 0.45 * exp( -r2 * 2.4 ) ) * ( 1.0 - smoothstep( 0.7, 1.0, r2 ) );
#elif defined( SHAPE_FLAKE )
m = ( 1.0 - smoothstep( 0.15, 1.0, r2 ) ) * ( 0.65 + 0.35 * exp( -r2 * 6.0 ) );
#elif defined( SHAPE_LEAF )
float hw = pow( max( 1.0 - c.y * c.y, 0.0 ), 0.6 ) * ( 0.9 - 0.14 * c.y );
m = 1.0 - smoothstep( hw - 0.14, hw + 0.02, abs( c.x ) );
shade = ( 1.0 - 0.28 * ( 1.0 - smoothstep( 0.02, 0.09, abs( c.x ) ) ) ) * ( 0.82 + 0.18 * ( 1.0 - abs( c.x ) / max( hw, 0.05 ) ) );
#elif defined( SHAPE_PETAL )
float v = c.y * 0.5 + 0.5;
float hw = sqrt( max( v * ( 1.0 - v ) * 4.0, 0.0 ) ) * ( 0.42 + 0.58 * v );
m = 1.0 - smoothstep( hw - 0.16, hw + 0.02, abs( c.x ) );
shade = 0.78 + 0.22 * v;
#elif defined( SHAPE_SLIVER )
m = ( 1.0 - smoothstep( 0.5, 1.0, abs( c.x ) ) ) * ( 1.0 - smoothstep( 0.78, 1.0, abs( c.y ) ) );
#elif defined( SHAPE_STREAK )
float along = c.y * 0.5 + 0.5;
m = exp( -c.x * c.x * 3.5 ) * ( 1.0 - smoothstep( 0.6, 1.0, abs( c.x ) ) ) * smoothstep( 0.0, 0.65, along )
* ( 1.0 - smoothstep( 0.78, 1.0, along ) );
#else
m = exp( -r2 * 3.4 ) * ( 1.0 - smoothstep( 0.65, 1.0, r2 ) );
#endif
float a = m * vAlpha;
if ( a < 0.003 ) discard;
#ifdef EMISSIVE
vec3 col = vAlbedo * uEmissive * vBlink * ( 0.18 + 2.4 * exp( -r2 * 18.0 ) );
#else
vec3 col = vAlbedo * shade * uTint * uGain * ( vLight + uScatter * vScat ) * vBlink;
#endif
#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp( -fogDensity * fogDensity * vFogDepth * vFogDepth );
#else
float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
#endif
#ifdef ADDITIVE
a *= 1.0 - fogFactor;
#else
col = mix( col, fogColor, fogFactor );
#endif
#endif
gl_FragColor = vec4( col, a );
}
`;function R(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var z=1013904242;function B(e,t,n,r){let i=R(A(e,z+Math.imul(t+1,2654435769)>>>0)),a=new Float32Array(r*4),o=new Float32Array(r*4),s=Math.max(0,Math.floor(n.cluster)),c=0,l=0,u=0,d=0;for(let e=0;e<r;e++){let t=e*4;if(s>0){e%s===0&&(c=i(),l=i(),u=i(),d=i());let r=.9/(n.radiusM*2),f=.6/Math.max(.5,n.bandM[1]-n.bandM[0]);a[t]=(c+(i()-.5)*2*r+1)%1,a[t+1]=Math.min(.94,Math.max(.08,l+(i()-.5)*2*f)),a[t+2]=(u+(i()-.5)*2*r+1)%1,o[t+3]=d}else a[t]=i(),a[t+1]=i(),a[t+2]=i(),o[t+3]=i();a[t+3]=i(),o[t]=i(),o[t+1]=i(),o[t+2]=i()}return{seeds:a,rands:o}}var V=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),H=[0,1,2,0,2,3];function U(e,t){let n=e%t;return n<0?n+t:n}function W(h){let _=new e;_.name=`map-ambience`;let v={value:0},y={value:new a(1,1,1)},b={value:new l(0,1,0)},x={value:900},S={value:1},C=new l,w=[],T=!0,E=null,A=K(),R=null,z=-1,W=!1,G={mapId:null,time:null,enabled:!0,tierScale:A,draws:0,instances:0,layers:[]};function K(){let e=h.getTierScale?.()??1;return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}function q(){return E??A}function J(){let e=q(),t=0,n=0;G.layers.length=0;for(let r of w){let i=Math.min(r.capacity,O(r.layer,e));r.mesh.geometry.instanceCount=i,r.mesh.visible=T&&i>0,r.mesh.visible&&(t++,n+=i),G.layers.push({kind:r.layer.kind,instances:r.mesh.visible?i:0})}G.draws=t,G.instances=n,G.enabled=T,G.tierScale=e}function Y(e,t){let n=e.info.render.frame;if(n===z)return;z=n,C.setFromMatrixPosition(t.matrixWorld);let r=(h.clock??p)(),i=typeof r==`number`&&Number.isFinite(r)?r:0;v.value=U(i,M);let a=h.getHeightAt?.(C.x,C.z),s=typeof a==`number`&&Number.isFinite(a)?a:C.y-1.8,c=C.y-s,l=h.isSightView?.()===!0;S.value=l?0:1-o.smoothstep(c,F[0],F[1]);let u=t,d=u.isPerspectiveCamera?u.fov:P,f=Math.tan(o.degToRad(Math.max(1,d))/2),g=Math.tan(o.degToRad(P)/2)/f,_=Math.max(1,g),T=e.getRenderTarget(),E=T?T.height:e.domElement.height;x.value=E/(2*f),m(h.scene,y.value);let D=h.getSunDirection?.();D&&Number.isFinite(D.x)&&b.value.copy(D).normalize();let O=.2126*y.value.r+.7152*y.value.g+.0722*y.value.b,k=1-o.smoothstep(O,.25,.8);for(let e of w){let t=e.mesh.material.uniforms;t.uNear.value.set(e.def.nearM[0]*_,e.def.nearM[1]*_),t.uGain.value=N*e.def.gain*(1-.3*k),t.uOrigin.value.set(C.x-e.def.radiusM,s+e.def.bandM[0],C.z-e.def.radiusM);for(let n=0;n<j.length;n++){let r=e.vel[n];t[`uOffset${n}`].value.set(U(r.x*i,e.box.x),U(r.y*i,e.box.y),U(r.z*i,e.box.z))}e.def.emissive>0&&(t.uEmissive.value=e.def.emissive*(.5+.5*k))}}function X(e,o,p,m){let h=g[p.kind],_=Math.max(1,O(p,1)),{seeds:C,rands:w}=B(e,o,h,_),T=new s;T.setAttribute(`position`,new c(V,3)),T.setIndex(H),T.setAttribute(`aSeed`,new n(C,4)),T.setAttribute(`aRand`,new n(w,4)),T.instanceCount=_;let E=new l(h.radiusM*2,h.bandM[1]-h.bandM[0],h.radiusM*2),D=f(m),k=Math.max(h.windShare*D.speed,h.minWindMps),A=j.map(e=>new l(D.dirX*k*e,-h.fallMps*e,D.dirZ*k*e)),M=p.palette.map(e=>new a(e)),P={[`MOTION_${h.motion.toUpperCase()}`]:``,[`SHAPE_${h.shape.toUpperCase()}`]:``};h.blink!==`none`&&(P[`BLINK_${h.blink.toUpperCase()}`]=``),h.additive&&(P.ADDITIVE=``),h.emissive>0&&(P.EMISSIVE=``),h.jitterM>0&&(P.JITTER=``);let F=new t({name:`MapAmbience.${p.kind}`,defines:P,uniforms:{...i.clone(d.fog),uBox:{value:E},uOrigin:{value:new l},uOffset0:{value:new l},uOffset1:{value:new l},uOffset2:{value:new l},uVel:{value:A[1].clone()},uTime:v,uSize:{value:new r(h.sizeM[0],h.sizeM[1])},uAspect:{value:h.aspect},uStreakS:{value:h.streakS},uWobble:{value:new r(h.wobbleM,h.wobbleHz)},uSpin:{value:h.spinHz},uJitter:{value:h.jitterM},uAlpha:{value:h.alpha},uPal0:{value:M[0]},uPal1:{value:M[1]},uPal2:{value:M[2]},uFadeR:{value:new r(h.radiusM*.7,h.radiusM*.97)},uNear:{value:new r(h.nearM[0],h.nearM[1])},uVisible:S,uPixel:x,uSunDir:b,uTint:y,uGain:{value:N*h.gain},uScatter:{value:h.scatter},uEmissive:{value:h.emissive}},vertexShader:I,fragmentShader:L,transparent:!0,depthWrite:!1,depthTest:!0,fog:!0,blending:h.additive?2:1,side:2}),R=new u(T,F);return R.name=`map-ambience-${p.kind}`,R.frustumCulled=!1,R.castShadow=!1,R.receiveShadow=!1,R.renderOrder=-2,R.layers.set(30),R.userData.lateFxSceneAgnostic=!0,R.onBeforeRender=(e,t,n)=>Y(e,n),{layer:p,def:h,mesh:R,capacity:_,vel:A,box:E}}function Z(){for(let e of w)e.mesh.removeFromParent(),e.mesh.geometry.dispose(),e.mesh.material.dispose();w.length=0}function Q(e,t,n){if(W)throw Error(`Map ambience is disposed`);let r=k(n),i=(Number.isSafeInteger(e)?e:0)>>>0,a=`${t}|${r}|${i}`;A=K(),a!==R&&(Z(),D(t,r).forEach((e,n)=>{let r=X(i,n,e,t);_.add(r.mesh),w.push(r)}),R=a,G.mapId=t,G.time=r),_.parent!==h.parent&&h.parent.add(_),h.scene.userData.mapAmbience=G,J()}function $(){Z(),_.removeFromParent(),R=null,G.mapId=null,G.time=null,J(),h.scene.userData.mapAmbience===G&&delete h.scene.userData.mapAmbience}return{group:_,prepare:Q,setEnabled(e){T=!!e,J()},get enabled(){return T},refreshTier(){A=K(),J()},setDensityOverride(e){E=e===null||!Number.isFinite(e)?null:Math.max(0,Math.min(1,e)),J()},isActive:()=>_.parent!==null&&G.draws>0,get stats(){return G},reset:$,dispose(){W||=($(),!0)}}}export{B as ambienceSeeds,W as createMapAmbience};