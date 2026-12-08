var e=3.5,t=.8,n=.12;function r(e){e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>\n#ifdef OPAQUE\n\tgl_FragColor.a = ${5 .toFixed(1)};\n#endif`)}function i(){return{uVehOcc:{value:0},uVehOccStrength:{value:.8},uVehOccDirect:{value:0}}}var a=e=>e.toFixed(4),o=`
    // owner 2026-10-02: vehicle-only cavity occlusion (vehicleOcclusion.ts)
    uniform float uVehOcc;
    uniform float uVehOccStrength;
    uniform float uVehOccDirect;
    float cotVehicleCavity( vec2 uv, vec3 P, vec3 N, float dist ) {
      float pxPerM = 0.5 / max( uTan.y * dist * uInvSize.y, 1e-6 );
      float rPx = clamp( pxPerM * ${a(t)}, ${a(3)}, ${a(56)} );
      float rM = rPx / pxPerM;
      float sum = 0.0;
      for ( int d = 0; d < 8; d++ ) {
        float ang = ( float( d ) + 0.5 ) * ${a(Math.PI*2/8)};
        vec2 stepUv = vec2( cos( ang ), sin( ang ) ) * uInvSize * rPx;
        float best = 0.0;
        for ( int s = 0; s < 4; s++ ) {
          float t = ( float( s ) + 1.0 ) / ${a(4)};
          t *= 0.35 + 0.65 * t;
          vec2 q = uv + stepUv * t;
          if ( any( lessThan( q, vec2( 0.0 ) ) ) || any( greaterThan( q, vec2( 1.0 ) ) ) ) break;
          vec3 Q = cotWorldAt( q );
          vec3 V = Q - P;
          float l = length( V );
          if ( l < 1e-4 ) continue;
          float w = 1.0 - smoothstep( 0.5 * rM, rM, l );
          float h = ( dot( V, N ) / l - ${a(n)} ) * w;
          // only an opaque lit surface occludes: never a grass or leaf card, water or glass
          if ( h > best && texture2D( tDiffuse, q ).a >= 1.5 ) best = h;
        }
        sum += clamp( best / ${a(.88)}, 0.0, 1.0 );
      }
      return sum / ${a(8)};
    }
    float cotVehicleOcclusionShade( vec2 uv, vec3 P, float dist, float alpha ) {
      if ( alpha < ${a(e)} ) return 1.0;
      float sunVis = clamp( alpha - 4.0, 0.0, 1.0 );
      vec3 N = cotNormalAt( uv, P );
      float T = uContactSunLum * max( dot( N, uSunDir ), 0.0 ) * sunVis;
      float amb = mix( uContactAmb.y, uContactAmb.x, N.y * 0.5 + 0.5 ) + uContactAmb.z
        + uContactAmb.w * max( dot( N, uContactFillDir ), 0.0 );
      float ambShare = amb / max( T + amb, 1e-4 );
      float fade = 1.0 - smoothstep( ${a(80)}, ${a(120)}, dist );
      return 1.0 - cotVehicleCavity( uv, P, N, dist ) * fade * uVehOccStrength * mix( ambShare, 1.0, uVehOccDirect );
    }
`;function s(e,t){let n=e,r=t,i=n.geometry?.attributes??{},a=n.geometry?.morphAttributes??{},o=i.color,s=(a.position??a.normal??a.color)?.length??0;return[n.isInstancedMesh?`i${n.instanceColor==null?``:`c`}${n.morphTexture==null?``:`m`}`:``,n.isBatchedMesh?`b${(n._colorsTexture??n.colorTexture??null)===null?``:`c`}`:``,n.isSkinnedMesh?`s`:``,r.vertexColors===!0&&o&&o.itemSize===4?`a`:``,i.tangent&&(r.normalMap||(r.anisotropy??0)>0)?`t`:``,a.position?`mp`:``,a.normal?`mn`:``,a.color?`mc`:``,s?`#${s}`:``].join(``)}var c=new WeakMap,l=new WeakMap,u=new WeakMap;function d(e){return l.get(e)??e}var f=new WeakSet;function p(e){if(f.has(e))return;f.add(e);let t=null,n=e.onBeforeCompile,r=function(r,i){if(n.call(this,r,i),this!==e&&l.get(this)!==e)return;let a=r;if(!t)t=a.uniforms;else{for(let e of Object.keys(a.uniforms))e in t||(t[e]=a.uniforms[e]);a.uniforms=t}};e.onBeforeCompile=r,Object.prototype.hasOwnProperty.call(e,`customProgramCacheKey`)||(e.customProgramCacheKey=function(){let e=this.onBeforeCompile;return(e===r?n:e).toString()})}function m(e,t){p(e);let n=c.get(e);n||(n=new Map,c.set(e,n));let r=n.get(t);if(r)return r;r=Object.create(e);let i=0;return Object.defineProperty(r,"version",{configurable:!0,enumerable:!0,get:()=>e.version+i,set:t=>{i=t-e.version}}),r._listeners={},e.addEventListener(`dispose`,()=>r.dispose()),l.set(r,e),n.set(t,r),r}function h(e,{onlyAlreadySplit:t=!1}={}){let n=new Map;e.traverse(e=>{let t=e;t.isMesh&&t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach((e,r)=>{if(!e)return;let i=s(t,e),a=n.get(e);a||(a=new Map,n.set(e,a));let o=a.get(i);o||(o=[],a.set(i,o)),o.push({object:t,index:Array.isArray(t.material)?r:-1})})});let r=0,i=0,a=0;for(let[e,o]of n){if(o.size<2||t&&!u.has(d(e)))continue;r++;let n=o.has(``)?``:null;if(n===null){let e=-1;for(let[t,r]of o)r.length>e&&(e=r.length,n=t)}let s=d(e);s===e&&u.set(s,n);for(let[e,t]of o){if(e===n)continue;let r=e===u.get(s)||(c.get(s)?.has(e)??!1),o=e===u.get(s)?s:m(s,e);r||i++;for(let{object:e,index:n}of t)n<0?e.material=o:e.material[n]=o,a++}}return{materials:n.size,split:r,twins:i,objects:a}}export{i as a,o as i,h as n,r as o,e as r,d as t};