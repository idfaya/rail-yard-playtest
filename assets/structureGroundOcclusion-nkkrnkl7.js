const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/earthLandMask-dgjeckiq.js","assets/three.core-om7amj4v.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-lr9qjrqr.js";import{En as t,T as n,br as r,ur as i,vr as a}from"./three.core-om7amj4v.js";import{r as o}from"./programVariants-l1p21tc1.js";import{y as s}from"./groundBounce-xetcvwg7.js";var c=null,l=null;function u(e){return(e?.earth??0)>.5}function d(){return l??=e(()=>import(`./earthLandMask-dgjeckiq.js`).then(e=>(c=e,e),e=>{throw l=null,e}),__vite__mapDeps([0,1])),l}function f(){return c?c.earthLandTexture():null}var p=Object.freeze([.03,.08]),m=.84;function h(){return{tCotCloudShade:{value:null},uCotCloudShade:{value:new r(0,0,1/12e3,0)},uCotCloudSun:{value:new r(0,1,0,1400)}}}function g(e,t){e.uniforms.tCotCloudShade=t.tCotCloudShade,e.uniforms.uCotCloudShade=t.uCotCloudShade,e.uniforms.uCotCloudSun=t.uCotCloudSun}function _(e,t,n){t?(e.tCotCloudShade.value=t.texture,e.uCotCloudShade.value.set(t.rect.x,t.rect.y,1/Math.max(t.rect.z,1),1),e.uCotCloudSun.value.set(n.x,n.y,n.z,t.baseM)):e.uCotCloudShade.value.w=0}var v=e=>Number.isInteger(e)?e.toFixed(1):String(e),y=`
uniform sampler2D tCotCloudShade;
uniform vec4 uCotCloudShade;
uniform vec4 uCotCloudSun;
// the share of the sun a world point keeps under the clouds (cloudShadeMap.ts): the point projected up the sun's ray to
// the cloud base, the undithered shade there; 1 with the map off, a grazing sun or outside the square
float cotCloudSun( vec3 wp ) {
	if ( uCotCloudShade.w < 0.5 || uCotCloudSun.y < ${v(p[0])} ) return 1.0;
	vec2 p = wp.xz + uCotCloudSun.xz * ( ( uCotCloudSun.w - wp.y ) / uCotCloudSun.y );
	vec2 uv = ( p - uCotCloudShade.xy ) * uCotCloudShade.z + 0.5;
	float edge = max( abs( uv.x - 0.5 ), abs( uv.y - 0.5 ) ) * 2.0;
	if ( edge >= 1.0 ) return 1.0;
	float shade = textureLod( tCotCloudShade, uv, 0.0 ).r;
	return 1.0 - shade * ( 1.0 - smoothstep( ${v(m)}, 1.0, edge ) )
		* smoothstep( ${v(p[0])}, ${v(p[1])}, uCotCloudSun.y );
}
`,b=/uniform\s+(?:(?:lowp|mediump|highp)\s+)?(?:sampler2D|sampler3D|samplerCube|sampler2DArray|sampler2DShadow|usampler2D|isampler2D)\s+([^;]+);/g,x=Object.freeze(`map.alphaMap.aoMap.bumpMap.normalMap.displacementMap.emissiveMap.lightMap.metalnessMap.roughnessMap.specularMap.gradientMap.matcap.envMap.clearcoatMap.clearcoatNormalMap.clearcoatRoughnessMap.sheenColorMap.sheenRoughnessMap.transmissionMap.thicknessMap.iridescenceMap.iridescenceThicknessMap.anisotropyMap.specularIntensityMap.specularColorMap`.split(`.`)),S=`
vec2 cotDfgApprox( const in float roughness, const in float dotNV ) {
	const vec4 c0 = vec4( - 1.0, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1.0, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( - 1.04, 1.04 ) * a004 + r.zw;
}
`,C=`uniform sampler2D dfgLUT;`,w=/texture2D\( dfgLUT, vec2\( ([^,()]+), ([^,()]+) \) \)\.rg/g;function T(e){if(e.split(C).length!==2)return null;let t=e.replace(C,S).replace(w,`cotDfgApprox( $1, $2 )`);return t.includes(`dfgLUT`)?null:t}function E(e){return/#include +<lights_physical_pars_fragment>/.test(e)||e.includes(C)}function D(e,t,n,r,i){let a=e=>{let t=0,n=new Set(x);for(let r of e.matchAll(b))for(let e of r[1].split(`,`)){let r=e.trim();r&&!n.has(r)&&r!==`dfgLUT`&&t++}return t},o=t,s=a(e.fragmentShader)+n;for(let e of x)o[e]?.isTexture&&s++;r&&!o.envMap&&o.isMeshStandardMaterial&&s++;let c=!!o.isMeshStandardMaterial&&E(e.fragmentShader);c&&s++;let l=a(e.vertexShader)+ +!!i;return{fragment:s,vertex:l,total:s+l,dfg:c}}var O=Object.freeze({CLOUD_DECK_FILTER:1.6,CLOUD_DECK_COVER:1,CLOUD_DECK_SHAPE:1.4,CLOUD_DECK_DETAIL:1.4}),k=48e3,A=1200,j=(e,t,n)=>e<t?t:e>n?n:e,M=.82,N=Object.freeze({core:.8,filter:.45,shape:.85}),P=1.125,F=.0175;function I(e,t){if(t){let t=e*(1-.08*j((.93-e)/.2,0,1))+j((e-.93)/.07,0,1)*.25;return j(Math.max(t,P*e-F),0,1.25)}return j(e*1.2+.03*j(e/.1,0,1),0,1)}var L=Object.freeze({});function ee(e){let t=[],n=j(e.stratiform,0,1),r=j(e.cells,0,1),i=Math.max(n,r*.9),a=i>.5,o=(e,t,n)=>e+(t-e)*n,s=a?j((e.coverage-.85)/.1,0,1):0,c=a?Math.max(j(1-e.fieldMix,0,1)*(1-i),.5*(1-s)):1,l=[c,0,1-c,0],u=a?0:j(e.fieldMix,0,1)*.85,d=a?Math.max(r,.75):r,f=a?o(N.filter,.55,s):1.35,p=a?o(N.core,M,s):.46+.28*j((e.towers-.5)/.5,0,1),m=e.thicknessM*(1+e.towers*.6);t.push({baseM:e.baseM,topM:e.baseM+m,cover:Math.min(1.25,I(e.coverage,a)*(1-.3*j(e.towers,0,1))/(1-.5*u)),density:a?Math.max(e.density*.45,(10+15*j((e.coverage-.85)/.15,0,1))/(m*p)):e.density,mediumShare:a?j(e.deckDensity??1,.05,1):1,channels:l,streets:j(e.streets,0,1)*(1-i),envelope:u,shape:a?o(N.shape,.7,s):(1-.4*i)*(1-.45*j(e.towers,0,1)),detail:a?o(.85,.6,s):1-.55*i,bias:a?.65:.375+.5*i,filter:f,exponent:1,cells:d,wisp:j(e.wispiness-.3,0,1)*.8,flat:a?o(.45,1,s):j((i-.3)/.5,0,1),hang:a?.15*d:r>0?.18*r:0,anvil:j(e.anvil,0,1),core:p,lumps:d>0?j(Math.max(e.lumps??0,.5),0,1):0,profile:i>.5?[0,0,.2,.8]:[0,0,.6,.4],diffuse:a?Math.max(j(e.deckLight,0,1)*i*.5,.35):.15,shadow:!0});let h=L[e.regime];if(h&&h.coverage>0){let n=e.baseM+m+h.lift;t.push({baseM:n,topM:n+h.thickness,cover:I(h.coverage,!1),density:h.density,channels:[0,.35,.65,0],streets:0,envelope:0,shape:.6,detail:.5,bias:.6,filter:1.6,exponent:1,cells:0,wisp:.4,flat:.5,hang:0,anvil:0,core:.55,lumps:0,profile:[0,0,.5,.5],diffuse:0,shadow:!0})}let g=1/0,_=-1/0;for(let e of t)g=Math.min(g,R(e)),_=Math.max(_,e.topM);return{lanes:t,lowM:g,highM:_,turbulenceM:e.windSpeed>0?180+e.windSpeed*12:0,weatherWarpM:a?0:j((e.towers-.25)/.75,0,1)*320,cellPeriodM:k*Math.max(100,e.cellM)/A*j(e.baseM/1e3,.35,1),cellStretch:a?o(1.7,1.2,s):1,shapePeriodM:i>.5?1400:j(3200*e.thicknessM/820,1600,3200),closing:s}}function R(e){return e.baseM-(e.topM-e.baseM)*e.hang}var te=70,z=Object.freeze([24,64]);function ne(e){let t=0;for(let n of e.lanes)t+=n.topM-R(n);return j(Math.round(t/te),z[0],z[1])}var B=.7,re=.1125;function ie(e){let t=e.lanes[0];return t?t.density*t.core*(t.topM-t.baseM)*B:0}function ae(e,t,n){let r=j(e,0,1),i=1/(1+re*Math.max(0,t)),a=Math.min(2.5,1/Math.max(.4,1-j(n,0,1)*(1-r)*(1-i)));return(r+(1-r)*i)*a}function oe(e,t){let n=t=>e.lanes[t]??null,r=(e,r,i=0)=>{let a=t[e].value,o=e=>{let t=n(e);return t?r(t):i};a.set(o(0),o(1),o(2),o(3))};r(`uLayerBase`,e=>e.baseM,1e6),r(`uLayerTop`,e=>e.topM,1e6+1),r(`uLayerCover`,e=>e.cover),r(`uLayerDensity`,e=>e.density*(e.mediumShare??1)),r(`uLayerShape`,e=>e.shape),r(`uLayerDetail`,e=>e.detail),r(`uLayerBias`,e=>e.bias,1),r(`uLayerFilter`,e=>e.filter,.5),r(`uLayerExp`,e=>e.exponent,1),r(`uLayerStreets`,e=>e.streets),t.uLayerEnvelope&&r(`uLayerEnvelope`,e=>e.envelope),r(`uLayerCells`,e=>e.cells),r(`uLayerWisp`,e=>e.wisp),r(`uLayerFlat`,e=>e.flat),r(`uLayerHang`,e=>e.hang),r(`uLayerAnvil`,e=>e.anvil),r(`uLayerCore`,e=>e.core),r(`uLayerLumps`,e=>e.lumps),r(`uProfA`,e=>e.profile[0]),r(`uProfB`,e=>e.profile[1]),r(`uProfC`,e=>e.profile[2]),r(`uProfD`,e=>e.profile[3],1),t.uLayerDiffuse&&r(`uLayerDiffuse`,e=>e.diffuse);let i=t.uLayerChannels.value;for(let e=0;e<4;e++){let t=n(e)?.channels??[0,0,0,0];for(let n=0;n<4;n++)i.elements[n*4+e]=t[n]}t.uHeightRange.value.set(e.lowM,e.highM),t.uCellPeriod&&(t.uCellPeriod.value=e.cellPeriodM),t.uCellStretch&&(t.uCellStretch.value=e.cellStretch),t.uShapePeriod&&(t.uShapePeriod.value=e.shapePeriodM),t.uTurbulence&&(t.uTurbulence.value=e.turbulenceM),t.uWeatherWarp&&(t.uWeatherWarp.value=e.weatherWarpM)}var V=2048,H=1.2,U=Math.PI*2;function W(e){let t=e.shape2;return t&&Array.isArray(t.parts)?t.parts:t&&typeof t.kind==`string`?[t]:[{kind:`obb`,cx:(e.min[0]+e.max[0])/2,cz:(e.min[2]+e.max[2])/2,hw:(e.max[0]-e.min[0])/2,hl:(e.max[2]-e.min[2])/2,yaw:0}]}function G(e){let t;if(e.kind===`circle`){t=[];let n=e.r??0;for(let r=0;r<10;r++){let i=r/10*U;t.push(e.cx+Math.cos(i)*n,e.cz+Math.sin(i)*n)}}else if(e.kind===`convex`)t=(e.points??[]).slice();else{let n=e.yaw??0,r=Math.sin(n),i=Math.cos(n),a=i,o=-r,s=e.hw??0,c=e.hl??0;t=[];for(let[n,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(e.cx+a*s*n+r*c*l,e.cz+o*s*n+i*c*l)}let n=0;for(let e=0;e<t.length;e+=2){let r=(e+2)%t.length;n+=t[e]*t[r+1]-t[r]*t[e+1]}if(n<0){let e=[];for(let n=t.length-2;n>=0;n-=2)e.push(t[n],t[n+1]);t=e}return t}function K(e){if(!e||e.treeIdx!=null)return null;let t=[],n=e.min[1];for(let r of W(e)){let i=r.y0??e.min[1],a=r.y1??e.max[1];if(!(a-n>=.3)||!(a>i))continue;let o=G(r);o.length<6||t.push(o.length/2,i,a,n,...o)}return t.length?new Float32Array(t):null}function se(e,t=e.map(K)){let n=0;for(let r=0;r<e.length;r++)t[r]&&!e[r].dead&&!e[r].crushed&&(n+=t[r].length);let r=new Float32Array(n);for(let n=0,i=0;n<e.length;n++){let a=t[n];!a||e[n].dead||e[n].crushed||(r.set(a,i),i+=a.length)}return r}function q(e,t,n,r,i,a){let o=t*a-n*i,s=n*r-e*a,c=e*i-t*r,l=Math.sqrt(o*o+s*s+c*c);return l<1e-12?0:Math.atan2(l,e*r+t*i+n*a)*s/l}function ce(e,t,n,r,i,a,o,s,c){let l=r-e,u=i-n,d=a-e,f=o-n,p=s-t,m=c-t,h=q(l,p,u,d,p,f)+q(d,m,f,l,m,u);return Math.abs(h)/U}function le(e,t,n,r,i,a,o){let s=o-t,c=0;for(let t=0;t<a;t++){let o=(t+1)%a;c+=q(r[i+2*t]-e,s,r[i+2*t+1]-n,r[i+2*o]-e,s,r[i+2*o+1]-n)}return Math.abs(c)/U}function ue(e,t,n,r,i,a,o,s,c){if(s<=t)return c&&(c[0]=1/0),0;let l=Math.max(o,t),u=0,d=-1/0;for(let o=0;o<a;o++){let c=(o+1)%a,f=r[i+2*o],p=r[i+2*o+1],m=r[i+2*c],h=r[i+2*c+1],g=m-f,_=h-p,v=Math.hypot(g,_)||1,y=((e-f)*_-(n-p)*g)/v;y>d&&(d=y),y>0&&(u+=ce(e,t,n,f,p,m,h,l,s))}return t<o&&(u+=le(e,t,n,r,i,a,o)),c&&(c[0]=d),Math.min(1,u)}var de=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function J(e,t,n,r,i=V,a=512){let o=2*a/i,s=e=>Math.max(0,Math.min(i,e));return[s(Math.floor((e+a)/o)),s(Math.floor((t+a)/o)),s(Math.ceil((n+a)/o)),s(Math.ceil((r+a)/o))]}function fe(e,t){return Math.min(10,2*Math.max(0,e-t))}function pe(e,t=null,n=V,r=512){let i=typeof performance<`u`?performance.now():Date.now(),a=2*r/n,[o,s,c,l]=t??[0,0,n,n],u=Math.max(0,o-1),d=Math.max(0,s-1),f=Math.min(n,c+1),p=Math.min(n,l+1),m=f-u,h=p-d,g=new Float32Array(m*h).fill(1),_=new Float32Array(m*h),v=new Float32Array(m*h),y=new Uint8Array(m*h),b=new Float64Array(1),x=0;for(let t=0;t<e.length;){let i=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=t+4;t=l+2*i;let h=fe(s,c);if(!(h>0))continue;let S=1/0,C=1/0,w=-1/0,T=-1/0;for(let t=0;t<i;t++){let n=e[l+2*t],r=e[l+2*t+1];n<S&&(S=n),n>w&&(w=n),r<C&&(C=r),r>T&&(T=r)}let[E,D,O,k]=J(S-h,C-h,w+h,T+h,n,r),A=Math.max(E,u),j=Math.max(D,d),M=Math.min(O,f),N=Math.min(k,p);if(A>=M||j>=N)continue;x++;let P=o-c<H,F=h*.6;for(let t=j;t<N;t++){let n=-r+(t+.5)*a;for(let f=A;f<M;f++){let p=(t-d)*m+(f-u);if(y[p])continue;let x=ue(-r+(f+.5)*a,c,n,e,l,i,o,s,b),S=b[0];S<=0&&P?(y[p]=1,v[p]=c):S>=h||(S>F&&(x*=1-de(F,h,S)),!(x<=1e-4)&&(g[p]*=1-x,x>_[p]&&(_[p]=x,v[p]=c)))}}}let S=c-o,C=l-s,w=new Uint8Array(S*C*2),T=(e,t)=>Math.max(0,Math.min(127,Math.round(e*127)))<<1|!!t,E=e=>{let t=(e%64+64)%64;return Math.round(t/64*256)&255};for(let e=s;e<l;e++)for(let t=o;t<c;t++){let n=(e-d)*m+(t-u),r=1-g[n],i=v[n];if(y[n]){r=0;for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let a=t+i-u,o=e+n-d;if(a<0||o<0||a>=m||o>=h)continue;let s=o*m+a;if(y[s])continue;let c=1-g[s];c>r&&(r=c)}}let a=((e-s)*S+(t-o))*2;w[a]=T(r,y[n]===1),w[a+1]=r>0||y[n]?E(i):0}let D=typeof performance<`u`?performance.now():Date.now();return{rg:w,rect:[o,s,c,l],parts:x,ms:D-i}}var me=.8,Y=.2,he=.5,ge=.8,X=.6,_e=.6,ve=.4,ye=.6,be=2.5,Z=.6,xe=Math.cos(Math.PI/180),Q=(()=>{let e=new n(new Uint8Array([0,0]),1,1,t,i);return e.unpackAlignment=2,e.needsUpdate=!0,e})();function Se(){return{uSgo:{value:0},tSgo:{value:Q},uAur:{value:new a},tAur:{value:Q},uSgoBroad:{value:1}}}function Ce(e,t,n,r){let i=e,a=t.userData.structureGroundOcclusion,o=!!(r&&a&&a.active()),c=t.userData.lightModel,l=o?Math.min(Z,Math.max(0,c?.deckAureole??0)*Math.max(0,s(`DECK_AUREOLE`,be))):0,u=c?.mode===`physical`?Math.min(1,Math.max(0,(c.overcast??0)*(c.deckClosure??0))):0;i.uSgoBroad.value=1+(Math.max(1,s(`SGO_DECK_BROAD`,1))-1)*u;let d=e.uSunDir?.value;l>.001&&a&&d&&a.requestAureole([d.x,d.y,d.z]);let f=o&&a?a.strength:0,p=l>.001&&a?a.aureoleStrength:0;a&&(f>.001||p>.001)&&a.flush(n),!(f>.001)||!a?(i.uSgo.value=0,i.tSgo.value=Q):(i.uSgo.value=f,i.tSgo.value=a.texture);let m=a?.aureoleTexture??null,h=e.uContactAmb?.value,g=Math.max(0,e.uContactFillDir?.value.y??0);if(!(p>.001)||!m||!h){i.uAur.value.set(0,0),i.tAur.value=Q;return}let _=l*h.x*p,v=h.x+h.z+h.w*g;i.uAur.value.set(_,v>1e-6?_/v:0),i.tAur.value=m}var $=e=>e.toFixed(5),we=`
    // 2026-10-09: the ground's sky beside the world's solids (structureGroundOcclusion.ts)
    uniform float uSgo;
    uniform sampler2D tSgo;
    // 2026-10-17 (227 SKY-03): a thin deck's aureole (structureAureoleBake.ts) — x its light on up-facing ground in the
    // rig's units, y its share of that ground's ambient (a card's)
    uniform vec2 uAur;
    uniform sampler2D tAur;
    // (227 v2) the occlusion's broadening under a closed deck: occ' = 1 - (1 - occ)^k
    uniform float uSgoBroad;
    // the aureole raster's gate, as the occlusion's below: its texel's base (stored modulo 64 m, the one nearest
    // the pixel's own height) against the pixel's height; inside a standing solid's footprint only the ground at its base
    float cotAurGate( vec2 near, float y, float gateM, float softM ) {
      float d = near.g * ${$(63.75)} - mod( y, ${$(64)} );
      d -= ${$(64)} * floor( d * ${$(1/64)} + 0.5 );
      bool coveredHere = mod( floor( near.r * 255.0 + 0.5 ), 2.0 ) > 0.5;
      return coveredHere ? 1.0 - smoothstep( ${$(Y)}, ${$(.4)}, -d )
        : 1.0 - smoothstep( gateM, gateM + softM, -d );
    }
    float cotStructureGroundShade( vec2 uv, vec3 P, float alpha, float dist ) {
      vec2 t = P.xz * ${$(1/1024)} + 0.5;
      if ( any( lessThan( t, vec2( 0.0 ) ) ) || any( greaterThan( t, vec2( 1.0 ) ) ) ) return 1.0;
      // the occlusion in R's upper seven bits (the covered flag's lowest bit is noise under 1/254 in the filtered read)
      float occ = texture2D( tSgo, t ).r * ${$(255/254)};
      float aur = uAur.x > 0.0 ? texture2D( tAur, t ).r * ${$(255/254)} : 0.0;
      if ( occ < 0.008 && aur < 0.008 ) return 1.0;
      occ = 1.0 - pow( 1.0 - min( occ, 1.0 ), uSgoBroad );
      ivec2 ti = ivec2( min( t * ${$(V)}, vec2( ${$(V-1)} ) ) );
      float gate = 0.0;
      if ( occ >= 0.008 ) {
        // the strongest occluder's base, stored modulo 64 m: the one nearest the pixel's own height
        vec2 near = texelFetch( tSgo, ti, 0 ).rg;
        float baseMod = near.g * ${$(63.75)};
        float d = baseMod - mod( P.y, ${$(64)} );
        d -= ${$(64)} * floor( d * ${$(1/64)} + 0.5 );
        // inside a standing solid's footprint only the ground at its base (the wall foot under the filter), never its top
        bool covered = mod( floor( near.r * 255.0 + 0.5 ), 2.0 ) > 0.5;
        gate = covered ? 1.0 - smoothstep( ${$(Y)}, ${$(.4)}, -d )
          : 1.0 - smoothstep( ${$(me)}, ${$(1.5)}, -d );
      }
      // the aureole's shade: its shading solid's base by its own texel, a wider gate for a shadow tens of metres long
      float aGate = aur >= 0.008 ? cotAurGate( texelFetch( tAur, ti, 0 ).rg, P.y, ${$(2)}, ${$(2)} ) : 0.0;
      if ( gate <= 0.0 && aGate <= 0.0 ) return 1.0;
      float range = 1.0 - smoothstep( ${$(150)}, ${$(220)}, dist );
      gate *= range;
      aGate *= range;
      float sunVis = cotSunVisOf( alpha );
      float ambShare = ${$(X)};
      float aurDark = uAur.y * aur * aGate * ${$(X)};
      if ( sunVis >= 0.0 ) {
        vec3 N = cotNormalAt( uv, P );
        float up = smoothstep( ${$(he)}, ${$(ge)}, N.y );
        gate *= up;
        aGate *= up;
        if ( gate <= 0.0 && aGate <= 0.0 ) return 1.0;
        float T = uContactSunLum * max( dot( N, uSunDir ), 0.0 ) * clamp( sunVis, 0.0, 1.0 );
        float A = mix( uContactAmb.y, uContactAmb.x, N.y * 0.5 + 0.5 ) + uContactAmb.z
          + uContactAmb.w * max( dot( N, uContactFillDir ), 0.0 );
        ambShare = A / max( T + A, 1e-4 );
        // the aureole's light the solid hides, over all the light the pixel takes (never the occluder's own light given back:
        // the face turned to its shadow is the face the aureole does not light)
        aurDark = uAur.x * aur * aGate / max( T + A, 1e-4 );
      }
      // (v3) never deeper than SGO_DARK_MAX together: a pocket under a reel or a deck stays shade, not a hole
      return 1.0 - min( uSgo * occ * ${$(.7)} * gate * ambShare + aurDark, ${$(ye)} );
    }
`,Te=o;export{u as A,g as C,_ as D,D as E,d as O,y as S,T,ie as _,we as a,ee as b,H as c,se as d,K as f,ne as g,O as h,Te as i,f as k,V as l,B as m,_e as n,Se as o,J as p,ve as r,Ce as s,xe as t,pe as u,ae as v,h as w,oe as x,I as y};