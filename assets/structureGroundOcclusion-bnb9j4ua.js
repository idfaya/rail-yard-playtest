const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/earthLandMask-d5rvf5lu.js","assets/three.core-kndt79wg.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-lr9qjrqr.js";import{T as t,Tn as n,_r as r,lr as i}from"./three.core-kndt79wg.js";import{r as a}from"./programVariants-l1p21tc1.js";import{v as o}from"./groundBounce-jchyw48c.js";var s=null,c=null;function l(e){return(e?.earth??0)>.5}function u(){return c??=e(()=>import(`./earthLandMask-d5rvf5lu.js`).then(e=>(s=e,e),e=>{throw c=null,e}),__vite__mapDeps([0,1])),c}function d(){return s?s.earthLandTexture():null}var f=2048,p=1.2,m=Math.PI*2;function h(e){let t=e.shape2;return t&&Array.isArray(t.parts)?t.parts:t&&typeof t.kind==`string`?[t]:[{kind:`obb`,cx:(e.min[0]+e.max[0])/2,cz:(e.min[2]+e.max[2])/2,hw:(e.max[0]-e.min[0])/2,hl:(e.max[2]-e.min[2])/2,yaw:0}]}function g(e){let t;if(e.kind===`circle`){t=[];let n=e.r??0;for(let r=0;r<10;r++){let i=r/10*m;t.push(e.cx+Math.cos(i)*n,e.cz+Math.sin(i)*n)}}else if(e.kind===`convex`)t=(e.points??[]).slice();else{let n=e.yaw??0,r=Math.sin(n),i=Math.cos(n),a=i,o=-r,s=e.hw??0,c=e.hl??0;t=[];for(let[n,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(e.cx+a*s*n+r*c*l,e.cz+o*s*n+i*c*l)}let n=0;for(let e=0;e<t.length;e+=2){let r=(e+2)%t.length;n+=t[e]*t[r+1]-t[r]*t[e+1]}if(n<0){let e=[];for(let n=t.length-2;n>=0;n-=2)e.push(t[n],t[n+1]);t=e}return t}function _(e){if(!e||e.treeIdx!=null)return null;let t=[],n=e.min[1];for(let r of h(e)){let i=r.y0??e.min[1],a=r.y1??e.max[1];if(!(a-n>=.3)||!(a>i))continue;let o=g(r);o.length<6||t.push(o.length/2,i,a,n,...o)}return t.length?new Float32Array(t):null}function v(e,t=e.map(_)){let n=0;for(let r=0;r<e.length;r++)t[r]&&!e[r].dead&&!e[r].crushed&&(n+=t[r].length);let r=new Float32Array(n);for(let n=0,i=0;n<e.length;n++){let a=t[n];!a||e[n].dead||e[n].crushed||(r.set(a,i),i+=a.length)}return r}function y(e,t,n,r,i,a){let o=t*a-n*i,s=n*r-e*a,c=e*i-t*r,l=Math.sqrt(o*o+s*s+c*c);return l<1e-12?0:Math.atan2(l,e*r+t*i+n*a)*s/l}function b(e,t,n,r,i,a,o,s,c){let l=r-e,u=i-n,d=a-e,f=o-n,p=s-t,h=c-t,g=y(l,p,u,d,p,f)+y(d,h,f,l,h,u);return Math.abs(g)/m}function x(e,t,n,r,i,a,o){let s=o-t,c=0;for(let t=0;t<a;t++){let o=(t+1)%a;c+=y(r[i+2*t]-e,s,r[i+2*t+1]-n,r[i+2*o]-e,s,r[i+2*o+1]-n)}return Math.abs(c)/m}function S(e,t,n,r,i,a,o,s,c){if(s<=t)return c&&(c[0]=1/0),0;let l=Math.max(o,t),u=0,d=-1/0;for(let o=0;o<a;o++){let c=(o+1)%a,f=r[i+2*o],p=r[i+2*o+1],m=r[i+2*c],h=r[i+2*c+1],g=m-f,_=h-p,v=Math.hypot(g,_)||1,y=((e-f)*_-(n-p)*g)/v;y>d&&(d=y),y>0&&(u+=b(e,t,n,f,p,m,h,l,s))}return t<o&&(u+=x(e,t,n,r,i,a,o)),c&&(c[0]=d),Math.min(1,u)}var C=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function w(e,t,n,r,i=f,a=512){let o=2*a/i,s=e=>Math.max(0,Math.min(i,e));return[s(Math.floor((e+a)/o)),s(Math.floor((t+a)/o)),s(Math.ceil((n+a)/o)),s(Math.ceil((r+a)/o))]}function T(e,t){return Math.min(10,2*Math.max(0,e-t))}function E(e,t=null,n=f,r=512){let i=typeof performance<`u`?performance.now():Date.now(),a=2*r/n,[o,s,c,l]=t??[0,0,n,n],u=Math.max(0,o-1),d=Math.max(0,s-1),m=Math.min(n,c+1),h=Math.min(n,l+1),g=m-u,_=h-d,v=new Float32Array(g*_).fill(1),y=new Float32Array(g*_),b=new Float32Array(g*_),x=new Uint8Array(g*_),E=new Float64Array(1),D=0;for(let t=0;t<e.length;){let i=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=t+4;t=l+2*i;let f=T(s,c);if(!(f>0))continue;let _=1/0,O=1/0,k=-1/0,A=-1/0;for(let t=0;t<i;t++){let n=e[l+2*t],r=e[l+2*t+1];n<_&&(_=n),n>k&&(k=n),r<O&&(O=r),r>A&&(A=r)}let[j,M,N,P]=w(_-f,O-f,k+f,A+f,n,r),F=Math.max(j,u),I=Math.max(M,d),L=Math.min(N,m),R=Math.min(P,h);if(F>=L||I>=R)continue;D++;let z=o-c<p,B=f*.6;for(let t=I;t<R;t++){let n=-r+(t+.5)*a;for(let p=F;p<L;p++){let m=(t-d)*g+(p-u);if(x[m])continue;let h=S(-r+(p+.5)*a,c,n,e,l,i,o,s,E),_=E[0];_<=0&&z?(x[m]=1,b[m]=c):_>=f||(_>B&&(h*=1-C(B,f,_)),!(h<=1e-4)&&(v[m]*=1-h,h>y[m]&&(y[m]=h,b[m]=c)))}}}let O=c-o,k=l-s,A=new Uint8Array(O*k*2),j=(e,t)=>Math.max(0,Math.min(127,Math.round(e*127)))<<1|!!t,M=e=>{let t=(e%64+64)%64;return Math.round(t/64*256)&255};for(let e=s;e<l;e++)for(let t=o;t<c;t++){let n=(e-d)*g+(t-u),r=1-v[n],i=b[n];if(x[n]){r=0;for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let a=t+i-u,o=e+n-d;if(a<0||o<0||a>=g||o>=_)continue;let s=o*g+a;if(x[s])continue;let c=1-v[s];c>r&&(r=c)}}let a=((e-s)*O+(t-o))*2;A[a]=j(r,x[n]===1),A[a+1]=r>0||x[n]?M(i):0}let N=typeof performance<`u`?performance.now():Date.now();return{rg:A,rect:[o,s,c,l],parts:D,ms:N-i}}var D=.8,O=.2,k=.5,A=.8,j=.6,M=.6,N=.4,P=.6,F=2.5,I=.6,L=Math.cos(Math.PI/180),R=(()=>{let e=new t(new Uint8Array([0,0]),1,1,n,i);return e.unpackAlignment=2,e.needsUpdate=!0,e})();function z(){return{uSgo:{value:0},tSgo:{value:R},uAur:{value:new r},tAur:{value:R},uSgoBroad:{value:1}}}function B(e,t,n,r){let i=e,a=t.userData.structureGroundOcclusion,s=!!(r&&a&&a.active()),c=t.userData.lightModel,l=s?Math.min(I,Math.max(0,c?.deckAureole??0)*Math.max(0,o(`DECK_AUREOLE`,F))):0,u=c?.mode===`physical`?Math.min(1,Math.max(0,(c.overcast??0)*(c.deckClosure??0))):0;i.uSgoBroad.value=1+(Math.max(1,o(`SGO_DECK_BROAD`,1))-1)*u;let d=e.uSunDir?.value;l>.001&&a&&d&&a.requestAureole([d.x,d.y,d.z]);let f=s&&a?a.strength:0,p=l>.001&&a?a.aureoleStrength:0;a&&(f>.001||p>.001)&&a.flush(n),!(f>.001)||!a?(i.uSgo.value=0,i.tSgo.value=R):(i.uSgo.value=f,i.tSgo.value=a.texture);let m=a?.aureoleTexture??null,h=e.uContactAmb?.value,g=Math.max(0,e.uContactFillDir?.value.y??0);if(!(p>.001)||!m||!h){i.uAur.value.set(0,0),i.tAur.value=R;return}let _=l*h.x*p,v=h.x+h.z+h.w*g;i.uAur.value.set(_,v>1e-6?_/v:0),i.tAur.value=m}var V=e=>e.toFixed(5),H=`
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
      float d = near.g * ${V(63.75)} - mod( y, ${V(64)} );
      d -= ${V(64)} * floor( d * ${V(1/64)} + 0.5 );
      bool coveredHere = mod( floor( near.r * 255.0 + 0.5 ), 2.0 ) > 0.5;
      return coveredHere ? 1.0 - smoothstep( ${V(O)}, ${V(.4)}, -d )
        : 1.0 - smoothstep( gateM, gateM + softM, -d );
    }
    float cotStructureGroundShade( vec2 uv, vec3 P, float alpha, float dist ) {
      vec2 t = P.xz * ${V(1/1024)} + 0.5;
      if ( any( lessThan( t, vec2( 0.0 ) ) ) || any( greaterThan( t, vec2( 1.0 ) ) ) ) return 1.0;
      // the occlusion in R's upper seven bits (the covered flag's lowest bit is noise under 1/254 in the filtered read)
      float occ = texture2D( tSgo, t ).r * ${V(255/254)};
      float aur = uAur.x > 0.0 ? texture2D( tAur, t ).r * ${V(255/254)} : 0.0;
      if ( occ < 0.008 && aur < 0.008 ) return 1.0;
      occ = 1.0 - pow( 1.0 - min( occ, 1.0 ), uSgoBroad );
      ivec2 ti = ivec2( min( t * ${V(f)}, vec2( ${V(f-1)} ) ) );
      float gate = 0.0;
      if ( occ >= 0.008 ) {
        // the strongest occluder's base, stored modulo 64 m: the one nearest the pixel's own height
        vec2 near = texelFetch( tSgo, ti, 0 ).rg;
        float baseMod = near.g * ${V(63.75)};
        float d = baseMod - mod( P.y, ${V(64)} );
        d -= ${V(64)} * floor( d * ${V(1/64)} + 0.5 );
        // inside a standing solid's footprint only the ground at its base (the wall foot under the filter), never its top
        bool covered = mod( floor( near.r * 255.0 + 0.5 ), 2.0 ) > 0.5;
        gate = covered ? 1.0 - smoothstep( ${V(O)}, ${V(.4)}, -d )
          : 1.0 - smoothstep( ${V(D)}, ${V(1.5)}, -d );
      }
      // the aureole's shade: its shading solid's base by its own texel, a wider gate for a shadow tens of metres long
      float aGate = aur >= 0.008 ? cotAurGate( texelFetch( tAur, ti, 0 ).rg, P.y, ${V(2)}, ${V(2)} ) : 0.0;
      if ( gate <= 0.0 && aGate <= 0.0 ) return 1.0;
      float range = 1.0 - smoothstep( ${V(150)}, ${V(220)}, dist );
      gate *= range;
      aGate *= range;
      float sunVis = cotSunVisOf( alpha );
      float ambShare = ${V(j)};
      float aurDark = uAur.y * aur * aGate * ${V(j)};
      if ( sunVis >= 0.0 ) {
        vec3 N = cotNormalAt( uv, P );
        float up = smoothstep( ${V(k)}, ${V(A)}, N.y );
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
      return 1.0 - min( uSgo * occ * ${V(.7)} * gate * ambShare + aurDark, ${V(P)} );
    }
`,U=a;export{H as a,p as c,v as d,_ as f,l as g,d as h,U as i,f as l,u as m,M as n,z as o,w as p,N as r,B as s,L as t,E as u};