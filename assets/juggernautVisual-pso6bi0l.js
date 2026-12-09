import{Ot as e,br as t,g as n,vt as r,yr as i,yt as a}from"./three.core-om7amj4v.js";import{n as o,t as s}from"./programVariants-l1p21tc1.js";import{F as c,j as l,m as u}from"./materials-1i4ekzfr.js";var d=6,f=1.2,p=Object.freeze({juggernaut:Object.freeze({color:3517183,pattern:0,name:`Juggernaut surface highlight`}),flagOwn:Object.freeze({color:7334023,pattern:1,name:`Flag carrier surface highlight`}),flagEnemy:Object.freeze({color:15886946,pattern:1,name:`Flag carrier surface highlight`}),infected:Object.freeze({color:8449845,pattern:2,name:`Infected surface highlight`})}),m=`|tank-mode-energy-v7`,h=`|tank-mode-energy-preview-v2`,g=`
        for(int i = 0; i < ${d}; i++) {
          if(i >= juggernautActiveHits) break;
          float age = juggernautHits[i].w;
          if(age >= 0.0 && age < ${f}) {
            vec3 offset = shieldSurface - juggernautHits[i].xyz;
            float d = length(offset);
            vec3 direction = offset / max(d, 0.0001);
            // Smooth 3-D lobes avoid a circular stamp or an angular seam.
            float rippleWarp = (sin(direction.x * 7.0 + direction.y * 5.0 + age * 10.0) * 0.15
              + sin(direction.z * 9.0 - direction.y * 6.0 - age * 7.0) * 0.10)
              * smoothstep(0.0, 0.28, age);
            float ring = 1.0 - smoothstep(0.0, 0.24, abs(d - max(0.0, age * 2.4 + rippleWarp)));
            float core = (1.0 - smoothstep(0.0, 0.45, d)) * (1.0 - smoothstep(0.0, 0.4, age));
            float fade = 1.0 - smoothstep(0.25, ${f}, age);
            hitGlow += (ring + core) * fade;
          }
        }
        hitGlow = min(hitGlow, 2.0);
`,_=new WeakMap,v=new WeakMap,y=new WeakMap;function b(e){return y.get(e)??e}function x(e,t=!1){let n=v.get(e);n?.parked||n?.dispose();let r=_.get(e)??1;r!==1&&e.scale.multiplyScalar(1/r),_.delete(e),t&&(e.traverse(e=>{if(!(e instanceof a))return;let t=e.material;Array.isArray(t)?t.some(e=>y.has(e))&&(e.material=t.map(b)):e.material=b(t)}),e.userData.programVariants&&o(e,{onlyAlreadySplit:!0}))}function S(e){let t=v.get(e);t?.preview&&(t.strength.value=0,E(t,!1))}function C(e){let t=v.get(e);if(!t?.preview)x(e,!0);else{for(let e of t.surfaces)e.mesh.material===e.highlight&&(e.mesh.material=e.original);t.parked=!0,t.installed=!1,t.lit=!1,t.strength.value=0,E(t,!1),e.userData.programVariants&&o(e,{onlyAlreadySplit:!0})}}function w(e,t){let n=v.get(e);n?.preview?n.parked&&(n.parked=!1,n.refresh()):(D(e,t,1.12,1,1,0,!1,p.juggernaut,!0),S(e))}function T(e){return v.get(e)?.preview===!0}function E(e,t){for(let[n,r]of e.materials)r.name=t?e.style.name:n.name}function D(e,o,s,c,u,m,h=!0,g=p.juggernaut,y=!1,x=!1){let S=_.get(e)??1,C=h?s:1;S!==C&&(e.scale.multiplyScalar(C/S),_.set(e,C));let w=v.get(e);w&&w.preview!==y&&(w.dispose(),w=void 0);let T=s>1&&c>0;if(!T&&(y||!x))return w?.dispose(),!1;let D=!w,k=w?.materials.size??0;if(!w){let o=[],s=new Map,c={value:0},u={value:0},f={value:new r},p=Array.from({length:d},()=>({anchor:null,local:new i,sample:new t(0,0,0,-1)})),m={value:0},h=()=>{for(let e of o)e.mesh.material===e.highlight&&(e.mesh.material=e.original);c.value=0,m.value=0;for(let[e,t]of s)e.removeEventListener(`dispose`,h),e.needsUpdate=!0,l(t),t.dispose();for(let e of x)e.removeEventListener(`childadded`,C),e.removeEventListener(`childremoved`,C);x.clear(),s.clear(),o.length=0,v.delete(e)},_=new WeakMap,x=new Set,S=!0,C=()=>{S=!0},E=e=>{x.has(e)||(x.add(e),e.addEventListener(`childadded`,C),e.addEventListener(`childremoved`,C))},D=t=>{if(E(t),!(t instanceof a))return;for(let n=t;n&&n!==e;n=n.parent)if(n.userData.excludeModeEnergy)return;let n=_.get(t);if(n&&t.material===n.highlight)return;let r=t.material,i=Array.isArray(r)?r.map(b):b(r),s=Array.isArray(i)?i.map(e=>A(e,w)):A(i,w);if(!(Array.isArray(i)?!s.some((e,t)=>e!==i[t]):s===i)){if(n)n.original=i,n.highlight=s;else{let e={mesh:t,original:i,highlight:s};o.push(e),_.set(t,e)}t.material=s}};w={preview:y,lit:T,installed:!1,surfaces:o,materials:s,strength:c,time:u,rootInverse:f,style:g,color:{value:new n(g.color)},pattern:{value:g.pattern},impacts:p,activeHits:m,hitPositions:{value:p.map(e=>e.sample)},nextImpact:0,dispose:h,refresh:()=>{if(w.installed=!0,S)e.traverse(D),S=!1;else for(let e of o)e.mesh.material!==e.highlight&&D(e.mesh)},refreshIn:0},v.set(e,w)}if(w.style!==g){w.style=g,w.color.value.setHex(g.color),w.pattern.value=g.pattern,w.lit&&E(w,!0);for(let e of w.impacts)e.anchor=null,e.sample.w=-1}if(!T){if(!w.installed&&c>0&&w.refresh(),w.lit||D){w.lit=!1,w.strength.value=0,w.activeHits.value=0,w.refreshIn=0;for(let e of w.impacts)e.anchor=null,e.sample.w=-1;E(w,!1)}return w.materials.size>k}w.lit||(w.lit=!0,w.refreshIn=0,E(w,!0)),w.refreshIn-=m,w.refreshIn<=0&&(w.refresh(),w.refreshIn=.25);let j=Number.isFinite(m)?Math.max(0,m):0;w.time.value+=j,e.updateWorldMatrix(!0,!1),w.rootInverse.value.copy(e.matrixWorld).invert(),w.activeHits.value=0;for(let e=0;e<w.impacts.length;e++){let t=w.impacts[e];t.anchor&&(t.sample.w+=j,t.sample.w>=f?(t.anchor=null,t.sample.w=-1):(w.activeHits.value=e+1,t.anchor.updateWorldMatrix(!0,!1),O.copy(t.local).applyMatrix4(t.anchor.matrixWorld).applyMatrix4(w.rootInverse.value),t.sample.set(O.x,O.y,O.z,t.sample.w)))}return w.preview&&w.strength.value===0&&E(w,!0),w.strength.value=.55+.08*Math.sin(w.time.value*1.8)+.3*Math.max(0,c/Math.max(1,u)),w.materials.size>k}var O=new i;function k(e,t,n){let r=v.get(e);if(!r||r.preview||!r.lit||t.length<3||!Number.isFinite(t[0])||!Number.isFinite(t[1])||!Number.isFinite(t[2]))return!1;let i=n===`turret`?`rig_turret`:n===`gun`||n===`barrel`?`rig_gun`:null,a=i&&e.getObjectByName(i)||e,o=r.impacts[r.nextImpact];return r.activeHits.value=Math.max(r.activeHits.value,r.nextImpact+1),r.nextImpact=(r.nextImpact+1)%d,e.updateWorldMatrix(!0,!1),a.updateWorldMatrix(!0,!1),o.local.set(t[0],t[1],t[2]),a.worldToLocal(o.local),o.anchor=a,O.set(t[0],t[1],t[2]),e.worldToLocal(O),o.sample.set(O.x,O.y,O.z,0),!0}function A(t,n){if(!(t instanceof e)||!t.colorWrite||t.transparent)return t;let r=n.materials.get(t);if(r)return r;let i=s(t),a=u(t,e=>{e.name=n.lit?n.style.name:i.name,e.color=i.color,e.emissive=i.emissive,e.userData={...i.userData}});a.onBeforeCompile=function(e,t){c(i,this,e,t),e.uniforms.juggernautStrength=n.strength,e.uniforms.juggernautTime=n.time,e.uniforms.energyColor=n.color,e.uniforms.energyPattern=n.pattern,e.uniforms.juggernautRootInverse=n.rootInverse,e.uniforms.juggernautHits=n.hitPositions,e.uniforms.juggernautActiveHits=n.activeHits,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 juggernautRootInverse;
uniform float juggernautStrength;
varying vec3 vJuggernautPosition;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vJuggernautPosition = vec3(0.0);
        if (juggernautStrength > 0.0) {
          vec4 shieldPoint = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            shieldPoint = batchingMatrix * shieldPoint;
          #endif
          #ifdef USE_INSTANCING
            shieldPoint = instanceMatrix * shieldPoint;
          #endif
          vJuggernautPosition = (juggernautRootInverse * modelMatrix * shieldPoint).xyz;
        }
      `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float juggernautStrength;\nuniform float juggernautTime;\nuniform vec3 energyColor;\nuniform float energyPattern;\nuniform int juggernautActiveHits;\nuniform vec4 juggernautHits[${d}];\nvarying vec3 vJuggernautPosition;`).replace(`#include <opaque_fragment>`,`
        if (juggernautStrength > 0.0) {
        float juggernautRim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
        juggernautRim *= juggernautRim;
        vec3 shieldSurface = vJuggernautPosition;
        float wave;
        if(energyPattern < 0.5) {
          wave = smoothstep(0.78, 1.0, sin(shieldSurface.z * 1.65 + shieldSurface.y * 2.6 - juggernautTime * 2.8
            + sin(shieldSurface.x * 2.4 + juggernautTime * 1.3)
            + sin(shieldSurface.z * 2.1 - juggernautTime * 0.8) * 0.4));
        } else if(energyPattern < 1.5) {
          wave = smoothstep(0.78,1.0,sin(shieldSurface.y*6.0-abs(shieldSurface.x)*3.5-juggernautTime*3.2));
          wave *= 0.7+0.3*sin(shieldSurface.z*3.0+juggernautTime);
        } else {
          float veins = sin(shieldSurface.x*4.2+sin(shieldSurface.z*3.5+juggernautTime))
            + sin(shieldSurface.y*5.6-shieldSurface.z*2.8-juggernautTime*1.6);
          wave = smoothstep(0.8,1.65,veins)*(0.7+0.3*sin(juggernautTime*2.2));
        }
        float hitGlow = 0.0;
        ${n.preview?``:g}
        outgoingLight += energyColor * (0.055 + juggernautRim * 0.65 + wave * 0.6) * juggernautStrength
          + mix(energyColor,vec3(1.0),0.4) * hitGlow * 2.0;
        }
        #include <opaque_fragment>`)};let o=n.preview?h:m;return a.customProgramCacheKey=()=>i.customProgramCacheKey.call(i)+o,t.addEventListener(`dispose`,n.dispose),y.set(a,t),n.materials.set(t,a),a}export{S as a,D as c,C as i,x as n,w as o,T as r,k as s,p as t};