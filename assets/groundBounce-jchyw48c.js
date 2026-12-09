import{t as e}from"./preload-helper-lr9qjrqr.js";import{z as t}from"./turretSeatPlane-g7794fk3.js";import{At as n,Ft as r,Hn as i,Jt as a,L as o,R as s,Sr as c,U as l,c as ee,g as u,h as te,ht as d,lt as f,vr as p,vt as ne,yr as m}from"./three.core-kndt79wg.js";var re=Object.freeze({rain:0,virga:0,lumps:0,cluster:0,baseFlat:0,deckDetail:0}),h=e=>Object.freeze({...re,...e}),g=Object.freeze({"fair-weather-cumulus":h({coverage:.34,baseM:null,thicknessM:820,towers:.15,anvil:0,wispiness:.35,windSpeed:6,shear:.15,streets:.35,cirrus:.12,cirrusAltM:9500,stratiform:.08,fieldMix:0,density:.12,farBand:.25,scud:0,type:[.3,.62],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.6,baseFlat:1}),"cloud-streets":h({coverage:.4,baseM:null,thicknessM:660,towers:.1,anvil:0,wispiness:.3,windSpeed:9,shear:.2,streets:.85,cirrus:.15,cirrusAltM:1e4,stratiform:.05,fieldMix:0,density:.12,farBand:.35,scud:0,type:[.3,.6],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.4,baseFlat:1}),"sea-streets":h({coverage:.32,baseM:1100,thicknessM:600,towers:.1,anvil:0,wispiness:.35,windSpeed:8,shear:.15,streets:.75,cirrus:.08,cirrusAltM:9500,stratiform:.08,fieldMix:0,density:.12,farBand:.6,scud:0,type:[.3,.55],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.4,baseFlat:1}),"towering-cumulus":h({coverage:.38,baseM:1200,thicknessM:1500,towers:.6,anvil:.15,wispiness:.3,windSpeed:5,shear:.3,streets:.15,cirrus:.1,cirrusAltM:11e3,stratiform:.05,fieldMix:.45,density:.1,farBand:.3,scud:0,type:[.45,.9],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.45,virga:.1,cluster:.5,baseFlat:1}),"cumulonimbus-front":h({coverage:.4,baseM:1e3,thicknessM:3e3,towers:1,anvil:1,wispiness:.3,windSpeed:11,shear:.4,streets:.1,cirrus:.25,cirrusAltM:11500,stratiform:.1,fieldMix:.9,density:.11,farBand:.4,scud:.5,type:[.65,1],sunGain:1,ambientScale:1,clearRadiusM:2500,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.85}),"storm-front":h({coverage:.55,baseM:700,thicknessM:2800,towers:1,anvil:1,wispiness:.4,windSpeed:12,shear:.4,streets:.1,cirrus:.3,cirrusAltM:11500,stratiform:.15,fieldMix:.9,density:.12,farBand:.5,scud:.8,type:[.6,1],sunGain:.8,ambientScale:.85,clearRadiusM:1800,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:1}),"cumulus-humilis":h({coverage:.16,baseM:1700,thicknessM:380,towers:0,anvil:0,wispiness:.3,windSpeed:5,shear:.1,streets:.3,cirrus:.45,cirrusAltM:10500,stratiform:.05,fieldMix:0,density:.12,farBand:.15,scud:0,type:[.3,.5],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.3,virga:.85,cluster:0,baseFlat:1}),lenticular:h({coverage:.16,baseM:2400,thicknessM:450,towers:0,anvil:0,wispiness:0,windSpeed:0,shear:0,streets:0,cirrus:.3,cirrusAltM:1e4,stratiform:.6,fieldMix:1,density:.09,farBand:.45,scud:0,type:[.05,.3],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"stratocumulus-deck":h({coverage:.86,baseM:700,thicknessM:420,towers:0,anvil:0,wispiness:.15,windSpeed:6,shear:.05,streets:.2,cirrus:0,cirrusAltM:9e3,stratiform:.55,fieldMix:.45,density:.11,farBand:.6,scud:0,type:[.1,.4],sunGain:1,ambientScale:2,clearRadiusM:0,shadow:!1,cells:1,cellM:2400,deckLight:1,undulatus:.7,interior:0}),"overcast-stratus":h({coverage:.94,baseM:null,thicknessM:330,towers:0,anvil:0,wispiness:.1,windSpeed:4,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.85,fieldMix:1,density:.06,farBand:.5,scud:0,type:[0,.2],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.35,cellM:1600,deckLight:1,undulatus:.3,interior:0}),"low-stratus":h({coverage:.9,baseM:null,thicknessM:300,towers:0,anvil:0,wispiness:.15,windSpeed:4,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.8,fieldMix:1,density:.04,farBand:.5,scud:.2,type:[0,.25],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"ice-fog-stratus":h({coverage:.92,baseM:250,thicknessM:280,towers:0,anvil:0,wispiness:.2,windSpeed:3,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.9,fieldMix:1,density:.05,farBand:.7,scud:.4,type:[0,.15],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.25,cellM:1400,deckLight:1,undulatus:.2,interior:0}),"hazy-altostratus":h({coverage:.7,baseM:2600,thicknessM:500,towers:0,anvil:0,wispiness:.5,windSpeed:6,shear:.1,streets:.1,cirrus:.3,cirrusAltM:9500,stratiform:.7,fieldMix:.7,density:.05,farBand:.35,scud:0,type:[.05,.3],sunGain:1,ambientScale:1.05,clearRadiusM:0,shadow:!1,cells:.45,cellM:1500,deckLight:1,undulatus:.3,interior:0}),"industrial-stratocumulus":h({coverage:.88,baseM:850,thicknessM:520,towers:0,anvil:0,wispiness:.2,windSpeed:5,shear:.05,streets:.15,cirrus:0,cirrusAltM:9e3,stratiform:.6,fieldMix:.55,density:.11,farBand:.55,scud:0,type:[.08,.38],sunGain:1,ambientScale:1.05,clearRadiusM:0,shadow:!1,cells:.9,cellM:1200,deckLight:1,undulatus:.3,interior:0}),altocumulus:h({coverage:.5,baseM:2800,thicknessM:380,towers:0,anvil:0,wispiness:.35,windSpeed:7,shear:.1,streets:.1,cirrus:.3,cirrusAltM:9500,stratiform:.4,fieldMix:.75,density:.1,farBand:.35,scud:0,type:[.15,.45],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.8,cellM:340,deckLight:1,undulatus:.3,interior:.4}),"dense-overcast":h({coverage:.96,baseM:450,thicknessM:500,towers:0,anvil:0,wispiness:.15,windSpeed:5,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.8,fieldMix:1,density:.09,farBand:.6,scud:.1,type:[0,.25],sunGain:.9,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.6,cellM:1300,deckLight:1,undulatus:.3,interior:0}),"ash-veil":h({coverage:.55,baseM:800,thicknessM:450,towers:0,anvil:0,wispiness:.6,windSpeed:5,shear:.15,streets:.2,cirrus:.5,cirrusAltM:8500,stratiform:.5,fieldMix:.5,density:.07,farBand:.4,scud:0,type:[.1,.5],sunGain:.85,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.5,cellM:1200,deckLight:1,undulatus:.2,interior:.3}),"high-cirrus":h({coverage:0,baseM:1500,thicknessM:300,towers:0,anvil:0,wispiness:.5,windSpeed:6,shear:0,streets:0,cirrus:.6,cirrusAltM:10500,stratiform:.1,fieldMix:0,density:.08,farBand:0,scud:0,type:[.3,.5],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"thin-ice-clouds":h({coverage:.06,baseM:2500,thicknessM:400,towers:0,anvil:0,wispiness:.9,windSpeed:4,shear:.2,streets:.2,cirrus:.45,cirrusAltM:12e3,stratiform:.3,fieldMix:0,density:.04,farBand:0,scud:0,type:[.1,.3],sunGain:.9,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0})});Object.freeze(Object.keys(g));var ie=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ae=new r(-1,1,1,-1,0,1),oe=new class extends ee{constructor(){super(),this.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new o([0,2,0,0,2,0],2))}},_=class{constructor(e){this._mesh=new ne(oe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ae)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},v=6360,y=6460,b=Object.freeze({transmittance:[256,64],multiScatter:[32,32],skyView:[200,100]}),[x,S]=b.transmittance,[C,w]=b.multiScatter,[T,E]=b.skyView,D=Object.freeze({transmittance:40,multiScatterDirs:8,multiScatter:20,skyView:32}),O=8,se=.9999566769464484,k=Object.freeze({rayleighScattering:[.005802,.013558,.0331],rayleighScaleHeightKm:8,mieScattering:.003996,mieExtinction:.00444,mieScaleHeightKm:1.2,ozoneAbsorption:[65e-5,.001881,85e-6],ozoneCentreKm:25,ozoneHalfWidthKm:15}),A=Object.freeze({rayleighPerPreset:.7,miePerTurbidityCoefficient:40,sunIlluminance:8,mieGMin:.45,mieGMax:.92,groundAlbedo:[.25,.25,.25],viewHeightKm:.05,legacyMieGain:1.25});function j(e){let t=new u(e);return[t.r,t.g,t.b]}function ce(e,t){let n=new p().setFromSphericalCoords(1,d.degToRad(90-e),d.degToRad(t));return[n.x,n.y,n.z]}function le(){try{let e=globalThis.__ATMO_CALIBRATION;return e&&typeof e==`object`?{...A,...e}:A}catch{return A}}var M=Object.freeze([4,16]),N=Object.freeze([1,1,1,0,1,1,1,0,.1]);function P(e){let[t,n,r]=j(e),i=Math.max(.2126*t+.7152*n+.0722*r,1e-6);return[t/i,n/i,r/i]}function ue(e,t){let n=t.horizonTintHex==null?0:t.horizonTintAmount??.5,r=t.zenithTintHex==null?0:t.zenithTintAmount??.3;if(!(n>0)&&!(r>0))return N;let i=d.clamp,a=i((.3-(e.skyIntensity??1))/.22,0,1),o=i((e.sunElevationDeg-M[0])/(M[1]-M[0]),0,1),s=(1-a)*o*o*(3-2*o),c=t.horizonTintHex==null?[1,1,1]:P(t.horizonTintHex),l=t.zenithTintHex==null?[1,1,1]:P(t.zenithTintHex);return[c[0],c[1],c[2],i(n,0,1)*s,l[0],l[1],l[2],i(r,0,1)*s,d.degToRad(Math.max(t.horizonBandDeg??9,.5))]}function de(e){let t=le(),n=e.atmosphere??{},r=d.clamp,i=Math.max(0,e.turbidity)*Math.max(0,e.mieCoefficient)*t.legacyMieGain;return{rayleighScale:n.rayleighScale??Math.max(.005,e.rayleigh*t.rayleighPerPreset),mieScale:n.mieScale??Math.max(.01,i*t.miePerTurbidityCoefficient),mieG:r(n.mieG??e.mieDirectionalG,t.mieGMin,t.mieGMax),ozoneScale:n.ozoneScale??1,mieTint:n.mieTintHex==null?[1,1,1]:j(n.mieTintHex),groundAlbedo:n.groundAlbedoHex==null?t.groundAlbedo:j(n.groundAlbedoHex),sunIlluminance:n.sunIlluminance??t.sunIlluminance,viewHeightKm:t.viewHeightKm,sunDir:ce(e.sunElevationDeg,e.sunAzimuthDeg),grade:ue(e,n)}}var F=e=>{let t=String(e);return t.includes(`.`)||t.includes(`e`)?t:`${t}.0`},I=`
const float ATMO_RG = ${F(v)};
const float ATMO_RT = ${F(y)};
const float ATMO_PI = 3.14159265358979;
uniform float uAtmoRayleigh;
uniform float uAtmoMie;
uniform float uAtmoOzone;
uniform vec3 uAtmoMieTint;
uniform vec3 uAtmoGroundAlbedo;
uniform float uAtmoMieG;
uniform vec3 uAtmoSunIlluminance;
struct AtmoMedium { vec3 rayScat; vec3 mieScat; vec3 extinction; vec3 scattering; };
AtmoMedium atmoMedium( float hKm ) {
	float rayD = exp( - hKm / ${F(k.rayleighScaleHeightKm)} );
	float mieD = exp( - hKm / ${F(k.mieScaleHeightKm)} );
	float ozD = max( 0.0, 1.0 - abs( hKm - ${F(k.ozoneCentreKm)} ) / ${F(k.ozoneHalfWidthKm)} );
	AtmoMedium m;
	m.rayScat = vec3( ${k.rayleighScattering.map(F).join(`, `)} ) * rayD * uAtmoRayleigh;
	m.mieScat = vec3( ${F(k.mieScattering)} ) * uAtmoMieTint * mieD * uAtmoMie;
	vec3 mieExt = vec3( ${F(k.mieExtinction)} ) * mieD * uAtmoMie;
	vec3 ozAbs = vec3( ${k.ozoneAbsorption.map(F).join(`, `)} ) * ozD * uAtmoOzone;
	m.extinction = m.rayScat + mieExt + ozAbs;
	m.scattering = m.rayScat + m.mieScat;
	return m;
}
// nearest positive intersection of a ray from ro (km, planet centred) with the sphere of the given radius; -1 if none
float atmoRaySphere( vec3 ro, vec3 rd, float radius ) {
	float b = dot( ro, rd );
	float c = dot( ro, ro ) - radius * radius;
	float disc = b * b - c;
	if ( disc < 0.0 ) return -1.0;
	float sq = sqrt( disc );
	float t0 = - b - sq;
	float t1 = - b + sq;
	if ( t0 > 0.0 ) return t0;
	if ( t1 > 0.0 ) return t1;
	return -1.0;
}
// (r, mu) -> transmittance LUT uv (Bruneton's parameterization, the paper's section 4.1)
vec2 atmoTransmittanceUV( float r, float mu ) {
	float H = sqrt( ATMO_RT * ATMO_RT - ATMO_RG * ATMO_RG );
	float rho = sqrt( max( r * r - ATMO_RG * ATMO_RG, 0.0 ) );
	float disc = r * r * ( mu * mu - 1.0 ) + ATMO_RT * ATMO_RT;
	float d = max( 0.0, - r * mu + sqrt( max( disc, 0.0 ) ) );
	float dMin = ATMO_RT - r;
	float dMax = rho + H;
	float xMu = ( d - dMin ) / ( dMax - dMin );
	float xR = rho / H;
	return vec2( ( xMu + ${F(.5/x)} ) * ${F(x/(x+1))}, ( xR + ${F(.5/S)} ) * ${F(S/(S+1))} );
}
uniform sampler2D tAtmoTransmittance;
vec3 atmoTransmittance( float r, float mu ) {
	return texture2D( tAtmoTransmittance, atmoTransmittanceUV( r, mu ) ).rgb;
}
uniform sampler2D tAtmoMultiScatter;
vec3 atmoMultiScatter( float r, float cosSun ) {
	vec2 uv = vec2( cosSun * 0.5 + 0.5, ( r - ATMO_RG ) / ( ATMO_RT - ATMO_RG ) );
	vec2 suv = uv * vec2( ${F((C-1)/C)}, ${F((w-1)/w)} ) + vec2( ${F(.5/C)}, ${F(.5/w)} );
	return texture2D( tAtmoMultiScatter, suv ).rgb;
}
float atmoRayleighPhase( float cosTheta ) {
	return ${F(3/(16*Math.PI))} * ( 1.0 + cosTheta * cosTheta );
}
// Cornette-Shanks (the paper's aerosol phase)
float atmoMiePhase( float cosTheta, float g ) {
	float g2 = g * g;
	return ${F(3/(8*Math.PI))} * ( ( 1.0 - g2 ) * ( 1.0 + cosTheta * cosTheta ) )
		/ ( ( 2.0 + g2 ) * pow( max( 1.0 + g2 - 2.0 * g * cosTheta, 1e-4 ), 1.5 ) );
}
`,L=`
uniform sampler2D tAtmoSky;
uniform vec3 uAtmoSun;
uniform float uAtmoViewH;
uniform vec3 uAtmoKnee;
uniform float uAtmoIntensity;
vec3 atmoSky( vec3 dir ) {
	float rg = ${F(v)};
	float vHorizon = sqrt( max( uAtmoViewH * uAtmoViewH - rg * rg, 0.0 ) );
	float beta = acos( clamp( vHorizon / uAtmoViewH, -1.0, 1.0 ) );
	float zenithHorizon = 3.14159265358979 - beta;
	float vza = acos( clamp( dir.y, -1.0, 1.0 ) );
	float v = vza < zenithHorizon
		? ( 1.0 - sqrt( max( 1.0 - vza / zenithHorizon, 0.0 ) ) ) * 0.5
		: sqrt( max( ( vza - zenithHorizon ) / beta, 0.0 ) ) * 0.5 + 0.5;
	vec2 sunH = normalize( uAtmoSun.xz + vec2( 1e-5, 0.0 ) );
	vec2 dirH = normalize( dir.xz + vec2( 1e-5, 0.0 ) );
	float u = sqrt( clamp( dot( sunH, dirH ) * -0.5 + 0.5, 0.0, 1.0 ) );
	vec2 uv = vec2( u * ${F((T-1)/T)} + ${F(.5/T)}, v * ${F((E-1)/E)} + ${F(.5/E)} );
	return texture2D( tAtmoSky, uv ).rgb;
}
vec3 atmoKnee( vec3 c ) {
	float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
	if ( l > uAtmoKnee.x ) c *= ( uAtmoKnee.x + uAtmoKnee.y * ( 1.0 - exp( - ( l - uAtmoKnee.x ) * uAtmoKnee.z ) ) ) / l;
	return c;
}
vec3 atmoSkyVisible( vec3 dir ) {
	return atmoKnee( atmoSky( dir ) ) * uAtmoIntensity;
}
`,fe=`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = vec4( position.xy, 0.0, 1.0 );
}`,pe=`
${I}
varying vec2 vUv;
void main() {
float xMu = ( vUv.x - ${F(.5/x)} ) * ${F(x/(x-1))};
float xR = ( vUv.y - ${F(.5/S)} ) * ${F(S/(S-1))};
float H = sqrt( ATMO_RT * ATMO_RT - ATMO_RG * ATMO_RG );
float rho = xR * H;
float r = sqrt( rho * rho + ATMO_RG * ATMO_RG );
float dMin = ATMO_RT - r;
float dMax = rho + H;
float d = dMin + xMu * ( dMax - dMin );
float mu = d == 0.0 ? 1.0 : clamp( ( H * H - rho * rho - d * d ) / ( 2.0 * r * d ), -1.0, 1.0 );
vec3 ro = vec3( 0.0, r, 0.0 );
vec3 rd = vec3( sqrt( max( 1.0 - mu * mu, 0.0 ) ), mu, 0.0 );
float tMax = max( atmoRaySphere( ro, rd, ATMO_RT ), 0.0 );
float dt = tMax / ${F(D.transmittance)};
vec3 od = vec3( 0.0 );
for ( int i = 0; i < ${D.transmittance}; i++ ) {
float t = ( float( i ) + 0.5 ) * dt;
vec3 p = ro + rd * t;
od += atmoMedium( length( p ) - ATMO_RG ).extinction * dt;
}
gl_FragColor = vec4( exp( - od ), 1.0 );
}`,me=`
${I}
varying vec2 vUv;
void main() {
float cosSun = ( ( vUv.x - ${F(.5/C)} ) * ${F(C/(C-1))} ) * 2.0 - 1.0;
float hv = clamp( ( vUv.y - ${F(.5/w)} ) * ${F(w/(w-1))}, 0.001, 0.999 );
float r = ATMO_RG + hv * ( ATMO_RT - ATMO_RG );
vec3 sunDir = normalize( vec3( 0.0, cosSun, - sqrt( max( 1.0 - cosSun * cosSun, 0.0 ) ) ) );
vec3 ro = vec3( 0.0, r, 0.0 );
float isoPhase = 1.0 / ( 4.0 * ATMO_PI );
vec3 lSum = vec3( 0.0 );
vec3 fmsSum = vec3( 0.0 );
for ( int i = 0; i < ${D.multiScatterDirs*D.multiScatterDirs}; i++ ) {
float ii = ( float( i - ( i / ${D.multiScatterDirs} ) * ${D.multiScatterDirs} ) + 0.5 ) / ${F(D.multiScatterDirs)};
float jj = ( float( i / ${D.multiScatterDirs} ) + 0.5 ) / ${F(D.multiScatterDirs)};
float theta = ii * 2.0 * ATMO_PI;
float phi = acos( 1.0 - jj * 2.0 );
vec3 rd = vec3( cos( theta ) * sin( phi ), cos( phi ), sin( theta ) * sin( phi ) );
float tBottom = atmoRaySphere( ro, rd, ATMO_RG );
float tTop = atmoRaySphere( ro, rd, ATMO_RT );
bool hitGround = tBottom > 0.0;
float tMax = hitGround ? tBottom : max( tTop, 0.0 );
float dt = tMax / ${F(D.multiScatter)};
vec3 throughput = vec3( 1.0 );
vec3 L = vec3( 0.0 );
vec3 fms = vec3( 0.0 );
for ( int s = 0; s < ${D.multiScatter}; s++ ) {
float t = ( float( s ) + 0.3 ) * dt;
vec3 p = ro + rd * t;
float pr = length( p );
AtmoMedium m = atmoMedium( pr - ATMO_RG );
vec3 up = p / pr;
float cosSunP = dot( up, sunDir );
vec3 tSun = atmoTransmittance( pr, cosSunP );
float earthShadow = atmoRaySphere( p, sunDir, ATMO_RG ) > 0.0 ? 0.0 : 1.0;
vec3 S = tSun * earthShadow * m.scattering * isoPhase;
vec3 tStep = exp( - m.extinction * dt );
vec3 ext = max( m.extinction, vec3( 1e-6 ) );
L += throughput * ( S - S * tStep ) / ext;
fms += throughput * ( m.scattering - m.scattering * tStep ) / ext;
throughput *= tStep;
}
if ( hitGround ) {
vec3 p = ro + rd * tMax;
vec3 up = normalize( p );
float cosS = dot( up, sunDir );
vec3 tSun = atmoTransmittance( ATMO_RG, cosS );
L += tSun * throughput * max( cosS, 0.0 ) * uAtmoGroundAlbedo / ATMO_PI;
}
lSum += L;
fmsSum += fms;
}
float dirWeight = 4.0 * ATMO_PI / ${F(D.multiScatterDirs*D.multiScatterDirs)};
vec3 lIn = lSum * dirWeight * isoPhase;
vec3 fmsAvg = fmsSum * dirWeight * isoPhase;
gl_FragColor = vec4( lIn / ( vec3( 1.0 ) - fmsAvg ), 1.0 );
}`,he=`
${I}
uniform vec3 uAtmoSunDir;
uniform float uAtmoViewHeight;
uniform vec4 uAtmoGradeH;
uniform vec4 uAtmoGradeZ;
uniform float uAtmoGradeBand;
varying vec2 vUv;
void main() {
float u = ( vUv.x - ${F(.5/T)} ) * ${F(T/(T-1))};
float v = ( vUv.y - ${F(.5/E)} ) * ${F(E/(E-1))};
float viewH = uAtmoViewHeight;
float vHorizon = sqrt( max( viewH * viewH - ATMO_RG * ATMO_RG, 0.0 ) );
float beta = acos( clamp( vHorizon / viewH, -1.0, 1.0 ) );
float zenithHorizon = ATMO_PI - beta;
float vza;
if ( v < 0.5 ) {
float c = 1.0 - v * 2.0;
vza = zenithHorizon * ( 1.0 - c * c );
} else {
float c = v * 2.0 - 1.0;
vza = zenithHorizon + beta * c * c;
}
float cosVz = cos( vza );
float sinVz = sin( vza );
float lightViewCos = 1.0 - 2.0 * u * u;
float lightViewSin = sqrt( max( 1.0 - lightViewCos * lightViewCos, 0.0 ) );
float sunCosZ = uAtmoSunDir.y;
float sunSinZ = sqrt( max( 1.0 - sunCosZ * sunCosZ, 0.0 ) );
vec3 sunDir = vec3( sunSinZ, sunCosZ, 0.0 );
vec3 rd = vec3( sinVz * lightViewCos, cosVz, sinVz * lightViewSin );
vec3 ro = vec3( 0.0, viewH, 0.0 );
float tBottom = atmoRaySphere( ro, rd, ATMO_RG );
float tTop = atmoRaySphere( ro, rd, ATMO_RT );
float tMax = tBottom > 0.0 ? tBottom : max( tTop, 0.0 );
float cosTheta = dot( rd, sunDir );
float rayPhase = atmoRayleighPhase( cosTheta );
float miePhase = atmoMiePhase( cosTheta, uAtmoMieG );
vec3 throughput = vec3( 1.0 );
vec3 L = vec3( 0.0 );
for ( int i = 0; i < ${D.skyView}; i++ ) {
float t0 = float( i ) / ${F(D.skyView)};
float t1 = ( float( i ) + 1.0 ) / ${F(D.skyView)};
float ta = t0 * t0 * tMax;
float tb = t1 * t1 * tMax;
float t = mix( ta, tb, 0.3 );
float dt = tb - ta;
vec3 p = ro + rd * t;
float pr = length( p );
AtmoMedium m = atmoMedium( pr - ATMO_RG );
vec3 up = p / pr;
float cosSunP = dot( up, sunDir );
vec3 tSun = atmoTransmittance( pr, cosSunP );
float earthShadow = atmoRaySphere( p, sunDir, ATMO_RG ) > 0.0 ? 0.0 : 1.0;
vec3 ms = atmoMultiScatter( pr, cosSunP );
vec3 phaseScat = m.rayScat * rayPhase + m.mieScat * miePhase;
vec3 S = tSun * earthShadow * phaseScat + ms * m.scattering;
vec3 tStep = exp( - m.extinction * dt );
vec3 ext = max( m.extinction, vec3( 1e-6 ) );
L += throughput * ( S - S * tStep ) / ext;
throughput *= tStep;
}
vec3 sky = L * uAtmoSunIlluminance;
if ( uAtmoGradeH.w + uAtmoGradeZ.w > 0.0 ) {
float wh = exp( - max( ATMO_PI * 0.5 - vza, 0.0 ) / uAtmoGradeBand );
float l = dot( sky, vec3( 0.2126, 0.7152, 0.0722 ) );
sky = mix( sky, uAtmoGradeZ.rgb * l, uAtmoGradeZ.w * ( 1.0 - wh ) );
sky = mix( sky, uAtmoGradeH.rgb * l, uAtmoGradeH.w * wh );
}
gl_FragColor = vec4( sky, 1.0 );
}`,ge=`
${I}
${L}
varying vec2 vUv;
vec3 atmoBand( float elevationDeg, vec3 towards ) {
vec3 sum = vec3( 0.0 );
float el = elevationDeg * ATMO_PI / 180.0;
float base = atan( towards.z, towards.x );
for ( int i = 0; i < 9; i++ ) {
float az = base + ( float( i ) - 4.0 ) * ( 5.0 * ATMO_PI / 180.0 );
vec3 d = vec3( cos( el ) * cos( az ), sin( el ), cos( el ) * sin( az ) );
sum += atmoSkyVisible( d );
}
return sum / 9.0;
}
void main() {
int texel = int( floor( vUv.x * ${F(O)} ) );
vec3 outv = vec3( 0.0 );
if ( texel == 0 ) {
for ( int i = 0; i < 256; i++ ) {
float a = ( float( i - ( i / 16 ) * 16 ) + 0.5 ) / 16.0;
float b = ( float( i / 16 ) + 0.5 ) / 16.0;
float rr = sqrt( b );
float phi = a * 2.0 * ATMO_PI;
vec3 d = vec3( rr * cos( phi ), sqrt( max( 1.0 - b, 0.0 ) ), rr * sin( phi ) );
outv += atmoSkyVisible( d );
}
outv /= 256.0;
} else if ( texel == 1 ) {
outv = atmoTransmittance( uAtmoViewH, uAtmoSun.y );
} else if ( texel == 2 ) {
outv = atmoBand( 1.25, - uAtmoSun );
} else if ( texel == 3 ) {
outv = atmoBand( 16.25, - uAtmoSun );
} else if ( texel == 4 ) {
outv = atmoSkyVisible( vec3( 0.0, 1.0, 0.0 ) );
} else if ( texel == 5 ) {
outv = atmoBand( 1.25, uAtmoSun );
} else if ( texel == 6 ) {
float lum = 0.0;
for ( int i = 0; i < 64; i++ ) {
float a = ( float( i - ( i / 8 ) * 8 ) + 0.5 ) / 8.0;
float b = ( float( i / 8 ) + 0.5 ) / 8.0;
float phi = a * 2.0 * ATMO_PI;
float y = b;
float rr = sqrt( max( 1.0 - y * y, 0.0 ) );
lum += dot( atmoSkyVisible( vec3( rr * cos( phi ), y, rr * sin( phi ) ) ), vec3( 0.2126, 0.7152, 0.0722 ) );
}
outv = vec3( lum / 64.0 );
} else {
for ( int i = 0; i < 256; i++ ) {
float a = ( float( i - ( i / 16 ) * 16 ) + 0.5 ) / 16.0;
float b = ( float( i / 16 ) + 0.5 ) / 16.0;
float rr = sqrt( b );
float phi = a * 2.0 * ATMO_PI;
vec3 d = vec3( rr * cos( phi ), sqrt( max( 1.0 - b, 0.0 ) ), rr * sin( phi ) );
outv += atmoSky( d );
}
outv *= uAtmoIntensity / 256.0;
}
gl_FragColor = vec4( outv, 1.0 );
}`;function R(e,t,n){let r=new c(e,t,{type:n,format:a,minFilter:f,magFilter:f,wrapS:te,wrapT:te,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});return r.texture.name=`atmosphere-lut-${e}x${t}`,r}function _e(e){try{return e.capabilities.isWebGL2!==!1&&e.extensions.has(`EXT_color_buffer_float`)}catch{return!1}}function z(e){return[e.rayleighScale,e.mieScale,e.ozoneScale,...e.mieTint].join(`,`)}function B(e){return`${z(e)}|${e.groundAlbedo.join(`,`)}`}function V(e,t=1){let n=e.grade&&(e.grade[3]>0||e.grade[7]>0)?`|${e.grade.join(`,`)}`:``;return`${B(e)}|${e.mieG},${e.sunIlluminance},${e.viewHeightKm}|${e.sunDir.join(`,`)}|${t}${n}`}var ve=class{transmittance;multiScatter;skyView;summary;summaryTarget;renderer;quad;transmittanceMaterial;multiScatterMaterial;skyViewMaterial;summaryMaterial;mediumKey=null;multiScatterKey=null;skyViewKey=null;context=null;rendererInfo=null;summaryPixels=new Float32Array(32);summaryValid=!1;constructor(e,t){this.renderer=e,this.transmittance=R(x,S,l),this.multiScatter=R(C,w,l),this.skyView=R(T,E,l),this.summaryTarget=R(O,1,s),this.summaryTarget.texture.minFilter=n,this.summaryTarget.texture.magFilter=n;let r=()=>({uAtmoRayleigh:{value:1},uAtmoMie:{value:1},uAtmoOzone:{value:1},uAtmoMieTint:{value:new p(1,1,1)},uAtmoGroundAlbedo:{value:new p(.25,.25,.25)},uAtmoMieG:{value:.8},uAtmoSunIlluminance:{value:new p(1,1,1)},tAtmoTransmittance:{value:this.transmittance.texture},tAtmoMultiScatter:{value:this.multiScatter.texture}}),a=(e,t)=>new i({vertexShader:fe,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1});this.transmittanceMaterial=a(pe,r()),this.multiScatterMaterial=a(me,r()),this.skyViewMaterial=a(he,{...r(),uAtmoSunDir:{value:new p(0,1,0)},uAtmoViewHeight:{value:6360.05},uAtmoGradeH:{value:new m(1,1,1,0)},uAtmoGradeZ:{value:new m(1,1,1,0)},uAtmoGradeBand:{value:.1}}),this.summaryMaterial=a(ge,{...r(),tAtmoSky:{value:this.skyView.texture},uAtmoSun:{value:new p(0,1,0)},uAtmoViewH:{value:6360.05},uAtmoKnee:{value:new p(...t)},uAtmoIntensity:{value:1}}),this.quad=new _(this.transmittanceMaterial),this.summary={irradiance:new u(.3,.4,.6),sunTransmittance:new u(1,1,1),horizon:new u(.45,.5,.55),horizonElevated:new u(.2,.3,.5),zenith:new u(.1,.2,.45),sunHorizon:new u(.5,.5,.5),meanLuminance:.3,elevationFalloff:1,irradianceRaw:new u(.11,.125,.16)}}applyCore(e,t){e.uAtmoRayleigh.value=t.rayleighScale,e.uAtmoMie.value=t.mieScale,e.uAtmoOzone.value=t.ozoneScale,e.uAtmoMieTint.value.set(...t.mieTint),e.uAtmoGroundAlbedo.value.set(...t.groundAlbedo),e.uAtmoMieG.value=t.mieG,e.uAtmoSunIlluminance.value.setScalar(t.sunIlluminance)}renderPass(e,t){let n=this.renderer,r=n.getRenderTarget(),i=n.getActiveCubeFace(),a=n.getActiveMipmapLevel(),o=n.xr.enabled,s=n.toneMapping,c=n.autoClear;try{n.xr.enabled=!1,n.toneMapping=0,n.autoClear=!1,n.setRenderTarget(t),this.quad.material=e,this.quad.render(n)}finally{n.xr.enabled=o,n.toneMapping=s,n.autoClear=c,n.setRenderTarget(r,i,a)}}refreshLifetime(){let e=this.renderer.getContext();(e!==this.context||this.renderer.info!==this.rendererInfo||e.isContextLost())&&(this.context=e,this.rendererInfo=this.renderer.info,this.mediumKey=this.multiScatterKey=this.skyViewKey=null,this.summaryValid=!1)}update(e,t){if(this.refreshLifetime(),this.context?.isContextLost())return!1;let n=z(e),r=B(e),i=V(e,t);if(i===this.skyViewKey&&this.summaryValid)return!1;n!==this.mediumKey&&(this.applyCore(this.transmittanceMaterial.uniforms,e),this.renderPass(this.transmittanceMaterial,this.transmittance),this.mediumKey=n,this.multiScatterKey=null),r!==this.multiScatterKey&&(this.applyCore(this.multiScatterMaterial.uniforms,e),this.renderPass(this.multiScatterMaterial,this.multiScatter),this.multiScatterKey=r);let a=this.skyViewMaterial.uniforms;this.applyCore(a,e),a.uAtmoSunDir.value.set(...e.sunDir).normalize(),a.uAtmoViewHeight.value=v+e.viewHeightKm;let o=e.grade??N;a.uAtmoGradeH.value.set(o[0],o[1],o[2],o[3]),a.uAtmoGradeZ.value.set(o[4],o[5],o[6],o[7]),a.uAtmoGradeBand.value=o[8],this.renderPass(this.skyViewMaterial,this.skyView),this.skyViewKey=i;let s=this.summaryMaterial.uniforms;return this.applyCore(s,e),s.uAtmoSun.value.set(...e.sunDir).normalize(),s.uAtmoViewH.value=v+e.viewHeightKm,s.uAtmoIntensity.value=t,this.renderPass(this.summaryMaterial,this.summaryTarget),this.readSummary(t),!0}readSummary(e){let t=this.summaryPixels;t.fill(0);let n=!1;try{this.renderer.readRenderTargetPixels(this.summaryTarget,0,0,O,1,t),n=!0}catch{n=!1}let r=n&&t.every(Number.isFinite),i=.2126*t[8]+.7152*t[9]+.0722*t[10];if(!r||i<=1e-6*Math.max(e,.001)){this.summaryValid=!1;return}let a=this.summary;a.irradiance.setRGB(t[0],t[1],t[2]),a.sunTransmittance.setRGB(t[4],t[5],t[6]),a.horizon.setRGB(t[8],t[9],t[10]),a.horizonElevated.setRGB(t[12],t[13],t[14]),a.zenith.setRGB(t[16],t[17],t[18]),a.sunHorizon.setRGB(t[20],t[21],t[22]),a.meanLuminance=t[24],a.irradianceRaw.setRGB(t[28],t[29],t[30]);let o=.2126*t[12]+.7152*t[13]+.0722*t[14];a.elevationFalloff=i>1e-6?Math.min(1,Math.max(.05,o/i)):1,this.summaryValid=!0}dispose(){this.transmittance.dispose(),this.multiScatter.dispose(),this.skyView.dispose(),this.summaryTarget.dispose(),this.transmittanceMaterial.dispose(),this.multiScatterMaterial.dispose(),this.skyViewMaterial.dispose(),this.summaryMaterial.dispose(),this.quad.dispose(),this.mediumKey=this.multiScatterKey=this.skyViewKey=null,this.summaryValid=!1}},H=Object.freeze([.21,.18,.11]),U=1.5,W=4.5,G=16773596;function ye(e){return e.sunIntensity!=null||e.sunColorHex!=null?{intensity:e.sunIntensity??W,colorHex:e.sunColorHex??G}:null}var K=.36,be=.66,xe=.2,Se=.21,q=(e,t,n)=>Math.min(n,Math.max(t,e));function J(e,t){try{let n=globalThis.__LIGHT_TUNE?.[e];return typeof n==`number`&&Number.isFinite(n)?n:t}catch{return t}}var Y=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)},Ce=e=>.2126*e[0]+.7152*e[1]+.0722*e[2];function X(e){let n=e=>{let n=e/255;return n<=.04045?n/12.92:t((n+.055)/1.055,2.4)};return[n(e>>16&255),n(e>>8&255),n(e&255)]}function we(e,t){let n=Ce(t)/Math.max(1e-6,Ce(e));return[e[0]*n,e[1]*n,e[2]*n]}function Te(e){let t=e.lighting?.overcast;if(typeof t==`number`&&Number.isFinite(t))return q(t,0,1);let n=e.cloudscape;if(n){let e=n.regime?g[n.regime]:null,t=n.shadow??e?.shadow??!0,r=n.coverage??e?.coverage??0;return t?0:Y(.6,.97,r)}return(e.cloudOpacity??1)>=.95&&(e.cloudOpacity2??.42)>=.9&&(e.turbidity??4)>=7?.8:0}var Ee=Object.freeze([.95,.97]);function De(e,t){if(!t||!(J(`DECK_PATTERN`,1)>0))return 1;let n=e.lighting?.overcast;if(typeof n==`number`&&Number.isFinite(n))return 1;let r=e.cloudscape;if(!r)return 1;let i=r.regime?g[r.regime]:null;return r.shadow??i?.shadow??!0?1:Y(Ee[0],Ee[1],r.coverage??i?.coverage??0)}function Oe(e){let t=e.cloudscape;if(!t||!(J(`DECK_BEAM`,1)>0))return 0;let n=t.regime?g[t.regime]:null;if(t.shadow??n?.shadow??!0)return 0;let r=t.deckBeam;return typeof r==`number`&&Number.isFinite(r)?q(r,0,1):0}function ke(e){return q((.3-e)/.22,0,1)}function Ae(e){return(e.nightSky??0)>.5}function je(e){return Ae(e)?0:ke(e.skyIntensity??1)}function Me(e){let t=e.hemiIntensity??K,n=.15*Math.min(1,Math.max(.5,t/K)),r=H;return{mode:`legacy`,sunIntensity:e.sunIntensity??W,sunColor:X(e.sunColorHex??G),envIntensity:Math.max(e.envIntensity??xe,Se),envDiffuseGain:1,envDiffuseChroma:1,hemiIntensity:t+n,hemiSky:e.shadeHex==null?X(11192565):we(X(e.shadeHex),X(11192565)),hemiGround:e.shadeHex==null?X(9732447):we(X(e.shadeHex),X(9732447)),fillIntensity:e.fillIntensity??be,groundAlbedo:r,groundRadiance:[0,0,0],overcast:Te(e),deckClosure:1,deckBeam:0,deckAureole:0,illuminance:3,exposure:J(`LEGACY_EXPOSURE`,U)*(e.postExposure??1),whiteBalance:[1,1,1],saturation:1,contrast:1,night:je(e),vehicleReadability:1}}var Ne=Object.freeze({groundKm:v,topKm:y,medium:k,transmittanceSteps:D.transmittance,groundAlbedo:H,referenceIlluminance:3}),Z=null,Pe=null;function Fe(){return Pe??=e(()=>import(`./lightModel-fkld982n.js`).then(e=>{Z=e.groundedLightModel(Ne)},()=>{Pe=null}),[])}function Ie(e,t,n,r=null,i=!1){return t&&n&&Z&&!Ae(e)?Z(e,t,n,r,Te(e),je(e),De(e,i),Oe(e)):Me(e)}var Le=.42,Q=Object.freeze([.9,1,1.14]),Re=.4,ze=.92,Be=.45,Ve=.3;function He(e,t,n){let r=Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),i=Math.min(1,Math.max(0,(Number.isFinite(t)?t:0)*J(`AERIAL_TINT_SHARE`,Re)));return n.x=i+(1-i)*r,n.y=J(`AERIAL_TARGET_SKY_K`,ze)*(1+(J(`AERIAL_OVERCAST_K`,Be)-1)*r),n}function Ue(e){let t=J(`AERIAL_EXT_CHROMA`,1);return e.set(1+(Q[0]-1)*t,1+(Q[1]-1)*t,1+(Q[2]-1)*t),e}function We(e){return Math.max(0,(Number.isFinite(e)?e:0)*J(`AERIAL_SIGMA_PER_FOG`,Le))}function Ge(){return 1/Math.max(50,J(`AERIAL_LAYER_SCALE_M`,400))}var Ke=`
float hazeLayerMean( float a0, float a1 ) {
	return abs( a0 - a1 ) < 1e-3 ? exp( -0.5 * ( a0 + a1 ) ) : ( exp( -a1 ) - exp( -a0 ) ) / ( a0 - a1 );
}
vec3 hazeTransmittance( float sigma, float d, float layerMean, vec3 chroma ) {
	return exp( -( sigma * d * layerMean ) * chroma );
}
`,qe=.6,Je=.6,Ye=.5,Xe=.4,Ze={value:7};function Qe(e,t,n,r,i=qe){let a=t*Math.max(n.y,0)*i;return new u(e.r*r.r*a,e.g*r.g*a,e.b*r.b*a)}function $e(){return{uCotBounceRad:{value:new p},uCotBounceHemi:{value:new p},uCotBounceSun:{value:new p(0,1,0)},uCotSkyDiffuse:{value:1},uCotSkyChroma:{value:1},uCotShadowDim:{value:new p(1,1,1)},uCotShadowFacing:{value:0},uCotShadowDepth:{value:1}}}function et(e,t){e.uniforms.uCotBounceRad=t.uCotBounceRad,e.uniforms.uCotBounceHemi=t.uCotBounceHemi,e.uniforms.uCotBounceSun=t.uCotBounceSun,e.uniforms.uCotSkyDiffuse=t.uCotSkyDiffuse,e.uniforms.uCotSkyChroma=t.uCotSkyChroma,e.uniforms.uCotShadowDim=t.uCotShadowDim,e.uniforms.uCotShadowFacing=t.uCotShadowFacing,e.uniforms.uCotShadowDepth=t.uCotShadowDepth}function tt(e,t){if(e.uCotBounceSun.value.set(t.sunDir.x,t.sunDir.y,t.sunDir.z).normalize(),!t.enabled){e.uCotBounceRad.value.set(0,0,0);return}let n=Qe(t.sunColor,t.sunIntensity,t.sunDir,t.groundTone,t.gain??.6);e.uCotBounceRad.value.set(n.r,n.g,n.b),e.uCotBounceHemi.value.set(t.hemiGround.r*t.hemiIntensity,t.hemiGround.g*t.hemiIntensity,t.hemiGround.b*t.hemiIntensity)}var $=e=>e.toFixed(4),nt=`
uniform vec3 uCotBounceRad;
uniform vec3 uCotBounceHemi;
uniform vec3 uCotBounceSun;
uniform float uCotSkyDiffuse;
uniform float uCotSkyChroma;
uniform vec3 uCotShadowDim;
uniform float uCotShadowFacing;
uniform float uCotShadowDepth;
`,rt=`
	iblIrradiance = mix( vec3( dot( iblIrradiance, vec3( 0.2126, 0.7152, 0.0722 ) ) ), iblIrradiance, uCotSkyChroma ) * uCotSkyDiffuse;
	if ( dot( uCotBounceRad, vec3( 1.0 ) ) > 0.0 ) {
		vec3 cotNw = normalize( ( vec4( geometryNormal, 0.0 ) * viewMatrix ).xyz );
		vec2 cotSunH = uCotBounceSun.xz / max( length( uCotBounceSun.xz ), 1e-3 );
		float cotSide = 1.0 - max( -dot( cotNw.xz, cotSunH ), 0.0 ) * clamp( 1.0 - uCotBounceSun.y, 0.0, 1.0 ) * ${$(Je)};
		float cotGroundLit = mix( ${$(Ye)}, cotSide, clamp( cotNw.y + 1.0, 0.0, 1.0 ) );
		float cotRecv = mix( ${$(Xe)}, 1.0, clamp( cotAmbVis, 0.0, 1.0 ) );
		float cotView = clamp( 0.5 - 0.5 * cotNw.y, 0.0, 1.0 );
		irradiance += max( uCotBounceRad * ( cotGroundLit * cotRecv ) - uCotBounceHemi, vec3( 0.0 ) ) * cotView;
	}
`;export{g as A,se as C,de as D,_e as E,_ as O,v as S,V as T,ye as _,$e as a,Ie as b,Ke as c,Re as d,Ue as f,U as g,He as h,et as i,ie as k,Ve as l,We as m,rt as n,Ze as o,Ge as p,tt as r,Q as s,nt as t,ze as u,J as v,ve as w,L as x,Fe as y};