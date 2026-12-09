import{Dt as e,H as t,S as n,Yn as r,o as i,vt as a,zt as o}from"./three.core-kndt79wg.js";import{t as s}from"./BufferGeometryUtils-dd9xwomf.js";function c(c=7334023){let l=new t;l.name=`Capture flag assembly`;let u=new e({color:6582393,metalness:.8,roughness:.32}),d=new e({color:13743740,metalness:.7,roughness:.4}),f=new n(.023,.033,2.35,10).translate(0,1.175,0),p=[];for(let e of[.07,.23,1.36,2.23])p.push(new n(.049,.049,.055,10).translate(0,e,0));p.push(new r(.052,10,6).translate(0,2.39,0)),p.push(new i(.16,.06,.16).translate(0,.03,0));let m=s(p);p.forEach(e=>e.dispose());let h=new o(1.36,.86,24,14),g=h.getAttribute(`position`);for(let e=0;e<g.count;e++){let t=h.getAttribute(`uv`).getX(e),n=h.getAttribute(`uv`).getY(e);g.setXYZ(e,.045+t*(1.36-.17*(1-Math.abs(n*2-1))),1.36+n*.86,0)}h.computeVertexNormals();let _=new e({color:c,roughness:.96,metalness:0,side:2}),v={value:0};_.onBeforeCompile=e=>{e.uniforms.flagTime=v,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform float flagTime; varying vec2 vFlagUv;
      float flagWave(vec2 p) {
        float freeEdge = smoothstep(0.04, 1.35, p.x);
        return freeEdge * (0.13 * sin(p.x * 5.0 - flagTime * 2.8 + p.y * 1.8)
          + 0.045 * sin(p.x * 11.0 - flagTime * 4.4 - p.y * 4.0));
      }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        float dx = (flagWave(position.xy + vec2(0.005,0.0)) - flagWave(position.xy - vec2(0.005,0.0))) / 0.01;
        float dy = (flagWave(position.xy + vec2(0.0,0.005)) - flagWave(position.xy - vec2(0.0,0.005))) / 0.01;
        objectNormal = normalize(vec3(-dx,-dy,1.0));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFlagUv = uv; transformed.z += flagWave(position.xy);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFlagUv;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 edge = min(vFlagUv, 1.0-vFlagUv);
        float hem = 1.0-smoothstep(0.018,0.032,min(edge.x,edge.y));
        vec2 emblem = (vFlagUv-vec2(0.48,0.5))*vec2(1.55,1.0);
        float diamond = abs(emblem.x)+abs(emblem.y);
        float badge = (1.0-smoothstep(0.24,0.255,diamond))*smoothstep(0.15,0.165,diamond);
        float stitch = hem * step(0.5,fract((vFlagUv.x+vFlagUv.y)*95.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86,0.91,0.85), max(badge,hem*0.72));
        diffuseColor.rgb *= 1.0-stitch*0.15;`)},_.customProgramCacheKey=()=>`ctf-woven-banner-v1`;let y=new a(h,_);return y.name=`Woven team banner`,y.frustumCulled=!1,l.add(new a(f,u),new a(m,d),y),{root:l,material:_,update(e){v.value=e},dispose(){l.removeFromParent(),f.dispose(),m.dispose(),h.dispose(),u.dispose(),d.dispose(),_.dispose()}}}export{c as t};