import{A as e,B as t,F as n,H as r,I as i,L as a,M as o,P as s,R as c,V as l,z as u}from"./turretSeatPlane-b0v6aimj.js";import{Dr as d,G as f,H as p,It as m,Jn as h,K as g,Mr as _,Nt as v,O as y,Or as b,Pn as x,V as S,Vn as C,Zn as w,c as T,d as E,g as D,gt as O,h as k,ht as A,kr as j,q as M,rn as N,rr as P,s as F,wt as I,xt as L,yr as R,zn as z}from"./three.core-oicig9cw.js";import{j as B,o as V,y as H}from"./groundBounce-lz7b9wuh.js";import{i as U}from"./frameScheduler-jhuduy3w.js";import{S as W,f as G,o as K,p as q,v as ee}from"./quality-klo1wr6o.js";import{n as te}from"./resourceLifetime-d3hkb3f5.js";import{t as ne}from"./fullscreenProgramWarm-obc28wi4.js";import{a as re,n as ie,r as ae,t as oe}from"./groundRedux-noz6t6pv.js";import{a as se,i as ce,o as le,r as ue,s as de}from"./assaultLines-mln3s91d.js";import{C as fe,S as pe,a as me,i as he,l as ge,n as _e,o as ve,r as ye,s as be,t as xe,x as Se}from"./roadEndpoints-lavrd0of.js";import{a as Ce,n as we,o as Te,r as Ee,s as De,t as Oe}from"./shoreline-csbbbxmp.js";import{n as ke,r as Ae,t as J}from"./proceduralTexture-fp9o80e5.js";function je(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+a(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t}function Me(e,t,n){if(n<=0)return e[0];if(n>=t[t.length-1])return e[e.length-1];let r=0,i=t.length-1;for(;i-r>1;){let e=r+i>>>1;t[e]<n?r=e:i=e}let a=(n-t[r])/(t[i]-t[r]);return e[r]+(e[i]-e[r])*a}function Ne(e,t){for(let n=0;n<e.length;n++){let r=je(e[n]),i=t[n];for(let e=0;e<4;e++){let e=i.slice();for(let t=1;t<i.length-1;t++)i[t]=.25*Me(e,r,r[t]-32)+.5*e[t]+.25*Me(e,r,r[t]+32)}}}function Pe(e,t,n,r,i,o){let s=[];for(let c=1;c<e[i].length;c++)for(let l=1;l<e[o].length;l++){let u=e[i][c-1],d=e[i][c],f=e[o][l-1],p=e[o][l],m=d[0]-u[0],h=d[1]-u[1],g=p[0]-f[0],_=p[1]-f[1],v=m*_-h*g;if(Math.abs(v)<1e-8)continue;let y=f[0]-u[0],b=f[1]-u[1],x=(y*_-b*g)/v,S=(y*h-b*m)/v;if(x<-1e-8||x>1+1e-8||S<-1e-8||S>1+1e-8)continue;let C=u[0]+m*x,w=u[1]+h*x;if(s.some(e=>a(e[0]-C,e[1]-w)<1))continue;s.push([C,w]);let T=n[i][c-1]+a(m,h)*x,E=n[o][l-1]+a(g,_)*S,D=(Me(t[i],n[i],T)+Me(t[o],n[o],E))*.5;r[i].push({at:T,level:D}),r[o].push({at:E,level:D})}}function Fe(e,t,n,r){let i=n[r].sort((e,t)=>e.at-t.at);if(i.length)for(let n=0;n<t[r].length;n++){let a=e[r][n],o=i.findIndex(e=>e.at>=a);o<0&&(o=i.length);let s=i[Math.max(0,o-1)],c=i[Math.min(i.length-1,o)],l=Math.abs(a-s.at)<Math.abs(a-c.at)?s:c,u=Math.abs(a-l.at),d=Math.max(0,Math.min(1,(128-u)/96)),f=l.level;if(s!==c&&u>32){let e=Math.max(0,Math.min(1,(a-s.at-32)/Math.max(1,c.at-s.at-64)));f=s.level+(c.level-s.level)*e}t[r][n]+=(f-t[r][n])*d}}function Ie(e,t){let n=e.map(je),r=e.map(()=>[]);for(let i=0;i<e.length;i++)for(let a=i+1;a<e.length;a++)Pe(e,t,n,r,i,a);for(let i=0;i<e.length;i++)Fe(n,t,r,i)}function Le(e,t){let n=`#include <shadowmap_pars_fragment>`;if(!e.includes(n))throw Error(`Missing coast shadow shader anchor`);return e.replace(n,`${n}
#ifdef USE_SHADOWMAP
#if defined(SHADOWMAP_TYPE_PCF)
#define COAST_SHADOW_SAMPLER sampler2DShadow
#else
#define COAST_SHADOW_SAMPLER sampler2D
#endif
float coastShadow(COAST_SHADOW_SAMPLER shadowMap, vec2 mapSize, float intensity, float bias, float radius, vec4 coord) {
  float shadow = getShadow(shadowMap, mapSize, intensity, bias, radius, coord);
  float distanceFromCenter = max(abs(${t}.x), abs(${t}.z));
  return mix(shadow, 1.0, smoothstep(1100.0, 1400.0, distanceFromCenter));
}
#undef COAST_SHADOW_SAMPLER
#define getShadow coastShadow
#endif
`)}function Re(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ze(e,t,n){let r=Math.max(Math.abs(t),Math.abs(n))-512;if(r<=0||!e.getOutlandHeightAt)return e.getHeightAt(t,n);let i=Math.max(-511.5,Math.min(511.5,t)),a=Math.max(-511.5,Math.min(511.5,n)),o=e.getHeightAt(i,a)-e.getOutlandHeightAt(i,a);return e.getOutlandHeightAt(t,n)+o*(1-Re(0,180,r))}function Be(e){let t=new Map;return(n,r)=>{let i=Math.max(Math.abs(n),Math.abs(r))-512;if(i<=0||!e.getOutlandHeightAt)return e.getHeightAt(n,r);let a=Math.max(-511.5,Math.min(511.5,n)),o=Math.max(-511.5,Math.min(511.5,r)),s;if(a===0||o===0)s=e.getHeightAt(a,o)-e.getOutlandHeightAt(a,o);else{let n=t.get(a);n||t.set(a,n=new Map),s=n.get(o),s===void 0&&n.set(o,s=e.getHeightAt(a,o)-e.getOutlandHeightAt(a,o))}return e.getOutlandHeightAt(n,r)+s*(1-Re(0,180,i))}}function Ve(e,t,n,r,i,o,s,c,l){let u=s+c>1,d=u?o:n,f=r,p=i,m=u?1-c:s,h=u?1-s:c,g=e[d*3],_=e[d*3+2],v=t[d],y=e[f*3]-g,b=e[f*3+2]-_,x=t[f]-v,S=e[p*3]-g,C=e[p*3+2]-_,w=t[p]-v;l.x=g+y*m+S*h,l.y=v+x*m+w*h,l.z=_+b*m+C*h;let T=x*C-b*w,E=b*S-y*C,D=y*w-x*S;return l.slope=a(T,D)/Math.max(1e-6,Math.abs(E)),l}var He=8,Ue=16;function We(e,t){let n=e.getAttribute(`position`),r=new Int8Array(n.count);for(let e=0;e<n.count;e++){let i=n.getX(e),a=n.getZ(e),o=Math.max(0,Math.min(1,(Math.max(Math.abs(i),Math.abs(a))-512)/80)),s=1-o*o*(3-2*o);s>0&&(r[e]=Math.round(t(i,a)*s*127))}e.setAttribute(`fold`,new F(r,1,!0))}function Ge(e,t){let n=Math.max(0,Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-514)/14));return 1-n*n*(3-2*n)}function Ke(e,t,n){let r=e.attributes,i=r.position,o=t+1,s=i.count/o,c=Object.fromEntries(Object.entries(r).map(([e,t])=>[e,Array.from(t.array)])),l=[],u=new Map,d=Be(n),f=new Float64Array(i.count),p=new Uint8Array(i.count);function m(e){return p[e]||(f[e]=d(i.getX(e),i.getZ(e)),p[e]=1),f[e]}function h(e,n,s,l){let f=`${e+l}:${(n+s)%t}`,p=u.get(f);if(p!==void 0)return p;let h=e*o+n,g=[h,h+1,h+o,h+o+1],_=s+l<=1?[1-s-l,s,l,0]:[0,1-l,1-s,s+l-1],v=(e,t,n)=>_.reduce((r,i,a)=>r+e[g[a]*t+n]*i,0),y=v(i.array,3,0),b=v(i.array,3,2),x=e===0&&l===0?0:Ge(y,b),S=v(i.array,3,1);if(x!==0){let e=_.reduce((e,t,n)=>e+m(g[n])*t,0);S+=(d(y,b)-e)*x}let C=c.position.length/3;for(let[e,t]of Object.entries(r))if(e===`position`)c[e].push(y,S,b);else if(e===`normal`){let n=v(t.array,3,0),r=v(t.array,3,1),i=v(t.array,3,2);if(x!==0){let e=128/96,t=d(y-e,b)-d(y+e,b),o=2*e,s=d(y,b-e)-d(y,b+e),c=a(t,o,s);n=n*(1-x)+t/c*x,r=r*(1-x)+o/c*x,i=i*(1-x)+s/c*x}let o=1/a(n,r,i);c[e].push(n*o,r*o,i*o)}else for(let n=0;n<t.itemSize;n++)c[e].push(v(t.array,t.itemSize,n));return u.set(f,C),C}for(let e=0;e<s-1;e++)for(let n=0;n<t;n++){let t=e*o+n,r=[t,t+1,t+o,t+o+1];if(Math.min(...r.slice(e===0?2:0).map(e=>Math.max(Math.abs(i.getX(e)),Math.abs(i.getZ(e)))-512))>=Ue){l.push(t,t+o,t+1,t+1,t+o,t+o+1);continue}let a=e===0?1:2;for(let t=0;t<a;t++)for(let r=0;r<He;r++){let i=h(e,n,r/He,t/a),o=h(e,n,(r+1)/He,t/a),s=h(e,n,r/He,(t+1)/a),c=h(e,n,(r+1)/He,(t+1)/a);l.push(i,s,o,o,s,c)}}for(let[t,n]of Object.entries(r)){let r=n.array.constructor;e.setAttribute(t,new F(new r(c[t]),n.itemSize,n.normalized))}e.setIndex(l),e.computeBoundingSphere()}var qe=.5*(Math.sqrt(3)-1),Je=(3-Math.sqrt(3))/6,Ye=1/3,Xe=1/6,Ze=(Math.sqrt(5)-1)/4,Qe=(5-Math.sqrt(5))/20,$e=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),et=new Float64Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),tt=new Uint8Array([0,1,2,3,0,1,3,2,0,0,0,0,0,2,3,1,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,0,0,2,1,3,0,0,0,0,0,3,1,2,0,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,1,3,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,0,3,0,0,0,0,1,3,0,2,0,0,0,0,0,0,0,0,0,0,0,0,2,3,0,1,2,3,1,0,1,0,2,3,1,0,3,2,0,0,0,0,0,0,0,0,0,0,0,0,2,0,3,1,0,0,0,0,2,1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,1,3,0,0,0,0,0,0,0,0,0,0,0,0,3,0,1,2,3,0,2,1,0,0,0,0,3,1,2,0,2,1,0,3,0,0,0,0,0,0,0,0,0,0,0,0,3,1,0,2,0,0,0,0,3,2,0,1,3,2,1,0]);function nt(e,t,n){return e>t?n:0}function rt(e,t){return+(e>=t)}function it(e,t,n,r,i){let a=.6-e*e-t*t-n*n-r*r;return a<0?0:(a*=a,a*a*(et[i]*e+et[i+1]*t+et[i+2]*n+et[i+3]*r))}var at=class{_perm;_pm12;_pm32;constructor(e=Math){let t=new Int32Array(256);for(let n=0;n<256;n++)t[n]=Math.floor(e.random()*256);let n=new Int32Array(512),r=new Int32Array(512),i=new Int32Array(512);for(let e=0;e<512;e++){let a=t[e&255];n[e]=a,r[e]=a%12,i[e]=a%32}this._perm=n,this._pm12=r,this._pm32=i}noise(e,t){let n=this._perm,r=this._pm12,i,a,o,s=(e+t)*qe,c=Math.floor(e+s),l=Math.floor(t+s),u=(c+l)*Je,d=c-u,f=l-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+Je,v=m-g+Je,y=p-1+2*Je,b=m-1+2*Je,x=c&255,S=l&255,C=r[x+n[S]]*3,w=r[x+h+n[S+g]]*3,T=r[x+1+n[S+1]]*3,E=.5-p*p-m*m;E<0?i=0:(E*=E,i=E*E*($e[C]*p+$e[C+1]*m));let D=.5-_*_-v*v;D<0?a=0:(D*=D,a=D*D*($e[w]*_+$e[w+1]*v));let O=.5-y*y-b*b;return O<0?o=0:(O*=O,o=O*O*($e[T]*y+$e[T+1]*b)),70*(i+a+o)}noise3d(e,t,n){let r=this._perm,i=this._pm12,a,o,s,c,l=(e+t+n)*Ye,u=Math.floor(e+l),d=Math.floor(t+l),f=Math.floor(n+l),p=(u+d+f)*Xe,m=u-p,h=d-p,g=f-p,_=e-m,v=t-h,y=n-g,b,x,S,C,w,T;_>=v?v>=y?(b=1,x=0,S=0,C=1,w=1,T=0):_>=y?(b=1,x=0,S=0,C=1,w=0,T=1):(b=0,x=0,S=1,C=1,w=0,T=1):v<y?(b=0,x=0,S=1,C=0,w=1,T=1):_<y?(b=0,x=1,S=0,C=0,w=1,T=1):(b=0,x=1,S=0,C=1,w=1,T=0);let E=_-b+Xe,D=v-x+Xe,O=y-S+Xe,k=_-C+2*Xe,A=v-w+2*Xe,j=y-T+2*Xe,M=_-1+3*Xe,N=v-1+3*Xe,P=y-1+3*Xe,F=u&255,I=d&255,L=f&255,R=i[F+r[I+r[L]]]*3,z=i[F+b+r[I+x+r[L+S]]]*3,B=i[F+C+r[I+w+r[L+T]]]*3,V=i[F+1+r[I+1+r[L+1]]]*3,H=.6-_*_-v*v-y*y;H<0?a=0:(H*=H,a=H*H*($e[R]*_+$e[R+1]*v+$e[R+2]*y));let U=.6-E*E-D*D-O*O;U<0?o=0:(U*=U,o=U*U*($e[z]*E+$e[z+1]*D+$e[z+2]*O));let W=.6-k*k-A*A-j*j;W<0?s=0:(W*=W,s=W*W*($e[B]*k+$e[B+1]*A+$e[B+2]*j));let G=.6-M*M-N*N-P*P;return G<0?c=0:(G*=G,c=G*G*($e[V]*M+$e[V+1]*N+$e[V+2]*P)),32*(a+o+s+c)}noise4d(e,t,n,r){let i=this._perm,a=this._pm32,o,s,c,l,u,d=(e+t+n+r)*Ze,f=Math.floor(e+d),p=Math.floor(t+d),m=Math.floor(n+d),h=Math.floor(r+d),g=(f+p+m+h)*Qe,_=f-g,v=p-g,y=m-g,b=h-g,x=e-_,S=t-v,C=n-y,w=r-b,T=(nt(x,S,32)+nt(x,C,16)+nt(S,C,8)+nt(x,w,4)+nt(S,w,2)+nt(C,w,1))*4,E=tt[T],D=tt[T+1],O=tt[T+2],k=tt[T+3],A=rt(E,3),j=rt(D,3),M=rt(O,3),N=rt(k,3),P=rt(E,2),F=rt(D,2),I=rt(O,2),L=rt(k,2),R=rt(E,1),z=rt(D,1),B=rt(O,1),V=rt(k,1),H=x-A+Qe,U=S-j+Qe,W=C-M+Qe,G=w-N+Qe,K=x-P+2*Qe,q=S-F+2*Qe,ee=C-I+2*Qe,te=w-L+2*Qe,ne=x-R+3*Qe,re=S-z+3*Qe,ie=C-B+3*Qe,ae=w-V+3*Qe,oe=x-1+4*Qe,se=S-1+4*Qe,ce=C-1+4*Qe,le=w-1+4*Qe,ue=f&255,de=p&255,fe=m&255,pe=h&255,me=a[ue+i[de+i[fe+i[pe]]]]*4,he=a[ue+A+i[de+j+i[fe+M+i[pe+N]]]]*4,ge=a[ue+P+i[de+F+i[fe+I+i[pe+L]]]]*4,_e=a[ue+R+i[de+z+i[fe+B+i[pe+V]]]]*4,ve=a[ue+1+i[de+1+i[fe+1+i[pe+1]]]]*4;return o=it(x,S,C,w,me),s=it(H,U,W,G,he),c=it(K,q,ee,te,ge),l=it(ne,re,ie,ae,_e),u=it(oe,se,ce,le,ve),27*(o+s+c+l+u)}};function ot(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var st=.5*(Math.sqrt(3)-1),ct=(3-Math.sqrt(3))/6,lt=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1],ut=class{perm=new Uint8Array(512);constructor(e){let t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),i=t[n];t[n]=t[r],t[r]=i}for(let e=0;e<512;e++)this.perm[e]=t[e&255]}noise(e,t,n){let r=this.perm,i=(e+t)*st,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*ct,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+ct,p=l-d+ct,m=c-1+2*ct,h=l-1+2*ct,g=a&255,_=o&255,v=0,y=0,b=0,x=.5-c*c-l*l;if(x>0){let e=r[g+r[_]]%12*2,t=lt[e],n=lt[e+1],i=x*x,a=i*i,o=t*c+n*l;v+=a*o;let s=-8*i*x*o;y+=s*c+a*t,b+=s*l+a*n}let S=.5-f*f-p*p;if(S>0){let e=r[g+u+r[_+d]]%12*2,t=lt[e],n=lt[e+1],i=S*S,a=i*i,o=t*f+n*p;v+=a*o;let s=-8*i*S*o;y+=s*f+a*t,b+=s*p+a*n}let C=.5-m*m-h*h;if(C>0){let e=r[g+1+r[_+1]]%12*2,t=lt[e],n=lt[e+1],i=C*C,a=i*i,o=t*m+n*h;v+=a*o;let s=-8*i*C*o;y+=s*m+a*t,b+=s*h+a*n}return n[0]=y*70,n[1]=b*70,v*70}};function dt(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var ft=(e,t,n)=>e<t?t:e>n?n:e;function pt(e,n,r,a,o,c){let l=Math.floor(e),u=Math.floor(n),d=e-l,f=n-u,p=0,m=0,h=0,g=0;for(let e=-2;e<=1;e++)for(let n=-2;n<=1;n++){let c=l-n,_=u-e,v=d+n-dt(c,_,o)*.5,y=f+e-dt(c,_,o^1540483477)*.5,b=i(-(v*v+y*y)*2);g+=b;let x=(v*r+y*a)*6.283185307179586;p+=s(x)*b;let S=-t(x)*b;m+=S*r,h+=S*a}c[0]=p/g,c[1]=m/g,c[2]=h/g}function mt(e,t){let n=e-1;return 1+t*(n<0?Math.max(-1,n):n/(1+1.5*n))}function ht(e,n,r=[700,1400]){let i=n,a=ot(e>>>0),o=new ut(a),c=a()*512-256,l=a()*512-256,d=a()*512-256,f=a()*512-256,p=(Math.floor(a()*2147483647)|1)>>>0,m=new Float64Array(2),h=new Float64Array(3),g=1/i.baseWavelengthM,_=i.gullyWavelengthM,v=(e,t)=>{let n=o.noise(e*g+c,t*g+l,m),r=m[0]*g,a=m[1]*g;n+=.35*o.noise(e*g*2+d,t*g*2+f,m),r+=.35*m[0]*g*2,a+=.35*m[1]*g*2;let s=n/1.35*.5+.5,u=r/2.7,v=a/2.7,y=0,b=0,x=0,S=.5,C=1/_;for(let n=0;n<i.gullyOctaves;n++){let r=(v+x*i.branch)*_*i.slopeStrength,a=-(u+b*i.branch)*_*i.slopeStrength;pt(e*C,t*C,r,a,p+Math.imul(n,2654435769)>>>0,h),y+=h[0]*S,b+=h[1]*S*C*.5,x+=h[2]*S*C*.5,S*=i.gullyGain,C*=2}return s+(y-.5)*i.erosion},y=0,b=1,x=.5,S=1;{let e=[];for(let n=0;n<16;n++)for(let i=0;i<128;i++){let a=(i+.5*(n&1))/128*Math.PI*2,o=r[0]+(n+.5)/16*(r[1]-r[0]);e.push(v(s(a)*o,t(a)*o))}let n=e.slice().sort((e,t)=>e-t);y=n[Math.floor(n.length*.04)],b=n[Math.floor(n.length*.97)];let a=0;for(let t of e)a+=u(ft((t-y)/Math.max(1e-6,b-y),0,1.15),i.concavity);x=Math.max(.001,a/e.length);let o=0;for(let t of e)o+=mt(u(ft((t-y)/Math.max(1e-6,b-y),0,1.15),i.concavity)/x,i.contrast);S=Math.max(.001,o/e.length)}let C=Math.max(1e-6,b-y);return{settings:i,multiplier(e,t){return mt(u(ft((v(e,t)-y)/C,0,1.15),i.concavity)/x,i.contrast)/S}}}function*gt(e,t){let{columns:n,rowCount:r,positions:i,heights:o,floors:s,weights:c}=e,l=t.settings,u=new Float32Array(n),d=new Float32Array(n),f=0,p=0;for(let e=0;e<r;e++){let r=c[e];if(r<=0)continue;let m=e*n,h=a(i[m*3],i[m*3+2]),g=Math.max(0,Math.round(l.smoothM/Math.max(1,2*Math.PI*h/n)/1.7));for(let t=0;t<n;t++)u[t]=Math.max(0,o[m+t]-s[e]);for(let e=0;e<3&&g>0;e++){let e=0;for(let t=-g;t<=g;t++)e+=u[(t+n)%n];for(let t=0;t<n;t++)d[t]=e/(2*g+1),e+=u[(t+g+1)%n]-u[(t-g+n)%n];u.set(d)}for(let a=0;a<n;a++){let n=m+a,c=s[e]+u[a]*t.multiplier(i[n*3],i[n*3+2]),l=o[n]<s[e]?o[n]:c;o[n]+=(l-o[n])*r}_t(o,i,m,n);for(let e=0;e<n;e++){let t=m+e;i[t*3+1]=o[t],o[t]>f&&(f=o[t])}++p&3||(yield)}return f}function _t(e,t,n,r,i){for(let o=0;o<r;o++){let s=n+o,c=n+(o+r-1)%r,l=n+(o+1)%r;if(i&&i[s]<=0)continue;let u=a(t[l*3]-t[c*3],t[l*3+2]-t[c*3+2])*.5,d=Math.max(e[c],e[l])+u;e[s]>d&&Math.min(e[s]-e[c],e[s]-e[l])>u&&(e[s]=d)}}function*vt(e,t,n){let{columns:r,rowCount:i,positions:a,heights:o,floors:s,weights:c}=e,l=0;for(let e=0;e<i;e++){let i=c[e];if(!(i<=0)){for(let c=0;c<r;c++){let l=e*r+c;if(o[l]<=s[e])continue;let u=Math.min(1,t.multiplier(a[l*3],a[l*3+2])+n);u>=1||(o[l]+=(s[e]+(o[l]-s[e])*u-o[l])*i,a[l*3+1]=o[l])}++l&3||(yield)}}}var yt={polar:{character:`polar`,lowAmpM:48,highAmpM:7,warpM:150,warpWavelengthM:760,wavelengthM:300,crestSharpness:1.35,footSharpness:.85,billow:.15,gullyM:6,gullyWavelengthM:46,gullyElongation:4,fineElongation:1.9,rangeBoost:1.35,rangeCount:3,rangeElongation:3.6,talusFloor:.28,driftM:.9,aoReachM:170,aoStrength:.75,shadowSoft:.06,far:{ampM:640,floor:.3,hazeIn:.19,hazeOut:.34,snowline:.18,sharpness:1.4},massif:{baseWavelengthM:900,gullyWavelengthM:300,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:3,erosion:.45,concavity:1.15,contrast:.42,smoothM:140},drainage:{wavelengthM:280,octaves:3,depthM:30,gain:.55,slopeStrength:2.6,branch:1.8,grainM:.5},cover:{forest:0,canopy:0,fields:0,varnish:.14,beds:0,bedScale:4}},alpine:{character:`alpine`,lowAmpM:52,highAmpM:8,warpM:110,warpWavelengthM:620,wavelengthM:260,crestSharpness:1.5,footSharpness:.95,billow:.05,gullyM:6.5,gullyWavelengthM:40,gullyElongation:4,fineElongation:1.4,rangeBoost:1.3,rangeCount:4,rangeElongation:3.2,talusFloor:.3,driftM:0,aoReachM:160,aoStrength:.8,shadowSoft:.05,far:{ampM:660,floor:.34,hazeIn:.2,hazeOut:.34,snowline:.55,sharpness:1.3},massif:{baseWavelengthM:850,gullyWavelengthM:290,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:3,erosion:.45,concavity:1.15,contrast:.42,smoothM:140},drainage:{wavelengthM:260,octaves:3,depthM:26,gain:.55,slopeStrength:3,branch:1.6,grainM:.6},cover:{forest:.62,canopy:.5,fields:0,varnish:.06,beds:.12,bedScale:3.5}},rolling:{character:`rolling`,lowAmpM:22,highAmpM:5,warpM:90,warpWavelengthM:700,wavelengthM:320,crestSharpness:.9,footSharpness:.7,billow:.45,gullyM:2.6,gullyWavelengthM:60,gullyElongation:4,fineElongation:1.5,rangeBoost:1.1,rangeCount:3,rangeElongation:2.8,talusFloor:.5,driftM:0,aoReachM:140,aoStrength:.6,shadowSoft:.08,far:{ampM:360,floor:.4,hazeIn:.22,hazeOut:.35,snowline:2,sharpness:.85},massif:{baseWavelengthM:1100,gullyWavelengthM:420,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.42,concavity:1.1,contrast:.36,smoothM:160},drainage:{wavelengthM:200,octaves:3,depthM:3.5,gain:.55,slopeStrength:2.6,branch:1.4,grainM:.5},cover:{forest:.42,canopy:.5,fields:.36}},mesa:{character:`mesa`,lowAmpM:5,highAmpM:6,warpM:40,warpWavelengthM:520,wavelengthM:220,crestSharpness:1.1,footSharpness:.8,billow:.3,gullyM:3.8,gullyWavelengthM:34,gullyElongation:7,fineElongation:.5,rangeBoost:1,rangeCount:0,rangeElongation:3.4,talusFloor:.35,driftM:0,aoReachM:120,aoStrength:.7,shadowSoft:.05,far:{ampM:470,floor:.45,hazeIn:.21,hazeOut:.35,snowline:2,sharpness:.75},massif:null,drainage:{wavelengthM:150,octaves:3,depthM:5,gain:.55,slopeStrength:3,branch:1.4,grainM:.4},cover:{forest:0,canopy:0,fields:0,varnish:.46,beds:.38}},volcanic:{character:`volcanic`,lowAmpM:18,highAmpM:6,warpM:60,warpWavelengthM:560,wavelengthM:240,crestSharpness:1,footSharpness:.75,billow:.35,gullyM:5.5,gullyWavelengthM:30,gullyElongation:6,fineElongation:2,rangeBoost:1.15,rangeCount:3,rangeElongation:2.6,talusFloor:.4,driftM:0,aoReachM:130,aoStrength:.7,shadowSoft:.06,far:{ampM:500,floor:.28,hazeIn:.21,hazeOut:.35,snowline:2,sharpness:.95},massif:{baseWavelengthM:950,gullyWavelengthM:280,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2,erosion:.42,concavity:1.05,contrast:.32,smoothM:160},drainage:{wavelengthM:140,octaves:3,depthM:9,gain:.55,slopeStrength:3,branch:1.4,grainM:.5},cover:{forest:.2,canopy:.42,fields:0,varnish:.28,beds:.08}},coastal:{character:`coastal`,lowAmpM:20,highAmpM:5,warpM:80,warpWavelengthM:640,wavelengthM:300,crestSharpness:.95,footSharpness:.7,billow:.4,gullyM:2.8,gullyWavelengthM:52,gullyElongation:4.5,fineElongation:1.4,rangeBoost:1.08,rangeCount:3,rangeElongation:3,talusFloor:.5,driftM:0,aoReachM:130,aoStrength:.6,shadowSoft:.08,far:{ampM:300,floor:.35,hazeIn:.23,hazeOut:.36,snowline:2,sharpness:.9},massif:{baseWavelengthM:1100,gullyWavelengthM:400,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.42,concavity:1.1,contrast:.36,smoothM:160},drainage:{wavelengthM:200,octaves:3,depthM:3,gain:.55,slopeStrength:2.6,branch:1.4,grainM:.5},cover:{forest:.32,canopy:.46,fields:.36}},martian:{character:`martian`,lowAmpM:16,highAmpM:4,warpM:120,warpWavelengthM:900,wavelengthM:420,crestSharpness:.8,footSharpness:.7,billow:.55,gullyM:2,gullyWavelengthM:70,gullyElongation:4.5,fineElongation:1.3,rangeBoost:1.15,rangeCount:2,rangeElongation:4.2,talusFloor:.6,driftM:0,aoReachM:160,aoStrength:.55,shadowSoft:.07,far:{ampM:1050,floor:.5,hazeIn:.17,hazeOut:.31,snowline:2,sharpness:.6},massif:{baseWavelengthM:1400,gullyWavelengthM:520,gullyOctaves:3,gullyGain:.5,slopeStrength:2,branch:2,erosion:.35,concavity:1.05,contrast:.3,smoothM:200},drainage:{wavelengthM:240,octaves:3,depthM:3,gain:.55,slopeStrength:2.4,branch:1.2,grainM:.4},cover:{forest:0,canopy:0,fields:0,varnish:.34,beds:.3}},karst:{character:`karst`,lowAmpM:30,highAmpM:6,warpM:70,warpWavelengthM:480,wavelengthM:200,crestSharpness:1.4,footSharpness:1.2,billow:.25,gullyM:3,gullyWavelengthM:36,gullyElongation:5,fineElongation:1.6,rangeBoost:1.25,rangeCount:4,rangeElongation:2.4,talusFloor:.35,driftM:0,aoReachM:120,aoStrength:.75,shadowSoft:.06,far:{ampM:460,floor:.3,hazeIn:.22,hazeOut:.36,snowline:2,sharpness:1.25},massif:{baseWavelengthM:650,gullyWavelengthM:230,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.45,concavity:.95,contrast:.42,smoothM:120},drainage:{wavelengthM:130,octaves:3,depthM:7,gain:.55,slopeStrength:3,branch:1.5,grainM:.5},cover:{forest:.74,canopy:.5,fields:.1}}};function bt(e,t){if(e?.relief&&yt[e.relief])return e.relief;if(t===`winter`||t===`whiteout`)return`polar`;if(t===`caldera`||t===`blackglass`)return`volcanic`;if(t===`mars`)return`martian`;if(t===`monsoon`||t===`mangrove`)return`karst`;if(t===`coastal`||t===`saltwind`||t===`fjord`||t===`polders`)return t===`fjord`?`alpine`:`coastal`;let n=e?.ringStyle||e?.style;return n===`alpine`?`alpine`:n===`mesa`?`mesa`:`rolling`}function xt(e){return yt[e]}Object.freeze(Object.keys(yt));function St(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ct=(e,t,n)=>e<t?t:e>n?n:e,wt=(e,t,n)=>{let r=Ct((n-e)/(t-e),0,1);return r*r*(3-2*r)},Tt=3,Et=3,Dt=2,Ot=2.05,kt=.52,At=.42;function jt(e,n){let r=n,i=new at({random:St(e>>>0)}),c=St((e^40503)>>>0),l=new Float64Array(5),d=new Float64Array(5),f=new Float64Array(5),p=new Float64Array(5),m=1/r.wavelengthM,h=1;for(let e=0;e<5;e++)l[e]=m,d[e]=c()*200-100,f[e]=c()*200-100,p[e]=h,m*=Ot,h*=kt;let g=p[0]+p[1]+p[2],_=new Float64Array(Et),v=new Float64Array(Et),y=new Float64Array(Et),b=1,x=0;for(let e=0;e<Et;e++)_[e]=b,x+=b,v[e]=c()*200-100,y[e]=c()*200-100,b*=At;let S=1/r.warpWavelengthM,C=1/r.gullyWavelengthM,w=C/r.gullyElongation,T=1e3*C,E=1e3*S*3,D=S*3/2.5,O={wx:0,wz:0,weight:1},k=(e,t)=>{O.wx=e+i.noise(e*S+31.7,t*S-12.9)*r.warpM,O.wz=t+i.noise(e*S-57.3,t*S+44.1)*r.warpM},A=(e,t)=>{let n=i.noise(O.wx*l[e]+d[e],O.wz*l[e]+f[e]),a=Math.abs(n),o=1-a+(a-(1-a))*r.billow;return o=u(Ct(o,0,1),t),o*=O.weight,O.weight=Ct(o*2,0,1),o},j=(e,t,n)=>{k(e,t),O.weight=1;let r=0;for(let e=0;e<Tt;e++)r+=A(e,n)*p[e];return r/g},M=St((e^23063)>>>0),N=[],P=[[620,980],[820,1250],[1e3,1560]];for(let e=0;e<r.rangeCount;e++){let n=2*Math.PI/r.rangeCount,i=e*n+(M()-.5)*n*.5,[a,o]=P[(e+Math.floor(M()*2))%P.length],c=(M()<.5?-1:1)*(.35+M()*.5),l=(a+o)*.5;N.push({theta:i,halfSpan:Math.PI/r.rangeCount*(1.05+M()*.45),phi:i+Math.PI/2+c,cx:s(i)*l,cz:t(i)*l,rIn:a,rOut:o,height:.75+M()*.55,steepSide:M()<.5?-1:1,steepness:1.6+M()*.6,sub:.28+M()*.12,lambdaAlong:r.wavelengthM*r.rangeElongation*(.9+M()*.3),lambdaAcross:r.wavelengthM*(.85+M()*.3),o1:M()*100,o2:M()*100,o3:M()*100,o4:M()*100,jitterPhase:M()*100})}let F=Math.PI*2,I=(e,n,r)=>{let c=o(n,e),l=a(e,n),d=0;for(let a of N){let o=c-a.theta;o-=Math.round(o/F)*F;let f=1-wt(a.halfSpan*.55,a.halfSpan,Math.abs(o));if(f<.001)continue;let p=f*(wt(a.rIn-140,a.rIn,l)*(1-wt(a.rOut,a.rOut+140,l)));if(p<.001)continue;let m=s(a.phi),h=t(a.phi),g=e-a.cx,_=n-a.cz,v=g*m+_*h,y=-g*h+_*m;y*a.steepSide<0&&(y*=a.steepness);let b=v+i.noise(v/(a.lambdaAlong*1.7)+a.o1*.37+53.1,y/(a.lambdaAcross*2)+a.o2*.61-17.4)*a.lambdaAlong*.28,x=i.noise(b/a.lambdaAlong+a.o1,y/a.lambdaAcross+a.o2),S=u(1-Math.abs(x),r),C=Ct(S*2,0,1),w=i.noise(b/(a.lambdaAlong*.6)+a.jitterPhase,7.7)*a.lambdaAlong*.15,T=i.noise((b+w)/(a.lambdaAlong/3)+a.o3,y/(a.lambdaAcross/2)+a.o4),E=u(1-Math.abs(T),r)*C;d+=p*a.height*(S*(1-a.sub)+E*a.sub+.35)}return N.length?d+j(e,n,r)*.35:j(e,n,r)},L=(r.crestSharpness+r.footSharpness)*.5,R=0,z=1;{let e=new Float64Array(2304),n=0;for(let r=0;r<48;r++)for(let i=0;i<48;i++){let a=i/48*F,o=640+r/48*900,c=I(s(a)*o,t(a)*o,L);e[r*48+i]=c,n+=c}R=n/2304;let r=0;for(let t=0;t<e.length;t++)r+=(e[t]-R)*(e[t]-R);z=Math.max(1e-4,Math.sqrt(r/e.length))}let B=.5*r.lowAmpM/z,V={dx:0,dz:0,weight:1},H=.42,U=1,W=(e,n,a,o)=>{let c=a,d=0;for(let a=0;a<Et;a++){let f=l[Dt+a],p=1e3*f,m=i.noise3d(s(e)*p+v[a],t(e)*p+y[a],n*f+y[a]*.37),h=Math.abs(m),g=1-h+(h-(1-h))*r.billow;g=u(Ct(g,0,1),o)*c,c=Ct(g*2,0,1),d+=g*_[a]}return d/x};{let e=new Float64Array(4096),n=0;for(let i=0;i<64;i++)for(let a=0;a<64;a++){let o=a/64*Math.PI*2,c=700+i/64*700;k(s(o)*c,t(o)*c),O.weight=1;for(let e=0;e<Tt;e++)A(e,L);let l=W(o,c/r.fineElongation,O.weight,L);e[i*64+a]=l,n+=l}H=n/4096;let i=0;for(let t=0;t<e.length;t++)i+=(e[t]-H)*(e[t]-H);U=.45*r.highAmpM/Math.max(1e-4,Math.sqrt(i/e.length))}return{settings:r,low(e,t){return(I(e,t,L)-R)*B},prepare(e,t,n,r){k(e,t),O.weight=1;for(let e=0;e<Tt;e++)A(e,n);r.dx=O.wx-e,r.dz=O.wz-t,r.weight=O.weight},finish(e,n,a,o,c,l,d,f){O.weight=a;let p=s(f),m=t(f),h=-m*e+p*n,g=p*e+m*n,_=f+d*.001*Nt,v=s(_),y=t(_),b=i.noise3d(v*E+8.3,y*E-21.7,d*D+2.2)*r.warpM*.35,x=i.noise3d(v*E-44.9,y*E+13.1,d*D-6.4)*r.warpM*.35,S=f+(h+b)/Math.max(1,d),C=(d+g+x)/r.fineElongation,k=W(S,C,a,o),A=wt(.08,.45,c),j=(k-H)*U*(1-A*(1-r.talusFloor)),M=i.noise3d(p*2.3+31.7,m*2.3-12.9,d*.0031+8.2)+.5*i.noise3d(p*5.7-14.2,m*5.7+27.1,d*.0068+1.9),N=i.noise3d(p*3.1-6.1,m*3.1+19.3,d*.0022-2.7),P=f+M*.22,F=i.noise3d(s(P)*T+7.7,t(P)*T-3.3,d*w+5.1),I=-u(1-Math.abs(F),3)*r.gullyM*(.25+.75*l)*(1-A*.6)*(.65+.55*N);if(r.driftM<=0)return j+I;let L=1-wt(.08,.3,l);if(L<.001)return j+I;let R=p*d,z=m*d,B=R*Pt+z*Ft,V=-R*Ft+z*Pt,G=i.noise(B/120+3.1,V/26+9.7)*.35,K=i.noise(B/120-17.3,(V+G*26)/26+41.9),q=u(1-Math.abs(K),2.5)*r.driftM*L*(.7+.3*i.noise(B/380+5.5,V/380-2.2));return j+I+q},high(e,t,n,i,s,c,l){let u=r.footSharpness+(r.crestSharpness-r.footSharpness)*Ct(n,0,1);return this.prepare(e,t,u,V),this.finish(V.dx,V.dz,V.weight,u,i,s,c??a(e,t),l??o(t,e))}}}var Mt=1560,Nt=l(35*Math.PI/180),Pt=s(1.05),Ft=t(1.05),It=8,Lt=[5,10,20,40,80,160],Rt=[4,8,14,22,34,50,72,100,140,190,260,340,440,560],zt=.7,Bt=1.4,Vt=.8,Ht=.85;function Ut(e,t){let n=Vt*zt,r=(1-(1-u(Ct(e,0,1),Bt))*n)*t;return u(1-Ct((1-r)/n,0,1),1/Bt)}function Wt(e,t){let n=Ht*zt;return 1-Ct((1-(1-(1-Ct(e,0,1))*n)*t)/n,0,1)}function Gt(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var Kt=[720,900],qt=[720,880];function*Jt(e,n){let{W:r,H:i,r0:o,dr:c,macro:l,marine:u,settings:d,seed:f}=e,p=d.drainage,m=Math.PI*2,h=e=>e*m/r,g=new at({random:St((f^53921)>>>0)}),_=new Float32Array(l),v=new Float32Array(r*i),y=Math.max(1,Math.round(20/c));for(let e=0;e<2;e++){for(let e=0;e<i;e++){let t=Math.max(1,Math.round(20/h(o+(e+.5)*c))),n=0;for(let i=-t;i<=t;i++)n+=_[e*r+(i%r+r)%r];for(let i=0;i<r;i++)v[e*r+i]=n/(2*t+1),n+=_[e*r+(i+t+1)%r]-_[e*r+((i-t)%r+r)%r]}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=0,a=0;for(let o=Math.max(0,t-y);o<=Math.min(i-1,t+y);o++)n+=v[o*r+e],a++;_[t*r+e]=n/a}yield}let b=(e,n,a)=>{let l=o+(n+.5)*c,u=h(l),d=(e-1+r)%r,f=(e+1)%r,p=Math.max(0,n-1),g=Math.min(i-1,n+1),v=(_[n*r+f]-_[n*r+d])/(2*u),y=(_[g*r+e]-_[p*r+e])/((g-p)*c),b=e/r*m,x=s(b),S=t(b);a[0]=y*x-v*S,a[1]=y*S+v*x},x=r>>1,S=i>>1,C=new Float32Array(x*S),w=new Float64Array(2),T=new Float64Array(3),E=(Math.imul(f,2654435761)^5369127)>>>0;for(let e=0;e<S;e++){let n=o+(e*2+1)*c;for(let i=0;i<x;i++){let o=(i*2+.5)/r*m,c=s(o)*n,l=t(o)*n;b(i*2,e*2,w);let u=a(w[0],w[1]),d=wt(.03,.3,u)*(.6+.8*wt(.3,1,u));if(d<.001){C[e*x+i]=0;continue}let f=0,h=0,_=0,v=p.depthM,y=p.wavelengthM;for(let e=0;e<p.octaves;e++){let t=(w[1]+_*p.branch)*p.slopeStrength,n=-(w[0]+h*p.branch)*p.slopeStrength;pt(c/y,l/y,t,n,E+Math.imul(e,2654435769)>>>0,T),f+=T[0]*v,h+=T[1]*v/y,_+=T[2]*v/y,v*=p.gain,y*=.5}let S=wt(-.35,.55,g.noise(c/600+61.7,l/600-23.9)+.35*g.noise(c/230-5.3,l/230+8.8));C[e*x+i]=f*d*(.3+.7*S)}(e&7)==7&&(yield)}let D=(e,t)=>{let n=(e-.5)*.5,r=(t-.5)*.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;i=(i%x+x)%x;let c=(i+1)%x;a=a<0?0:a>=S?S-1:a;let l=a+1>=S?S-1:a+1,u=C[a*x+i]+(C[a*x+c]-C[a*x+i])*o;return u+(C[l*x+i]+(C[l*x+c]-C[l*x+i])*o-u)*s},O=e.treelineM,k=e.snowlineM,A=d.cover&&(d.cover.forest>0||d.cover.fields>0)&&(O===null||O>1)?d.cover:null,j=d.cover&&((d.cover.varnish??0)>0||(d.cover.beds??0)>0)?d.cover:null,M=A,N=A||j?new Float32Array(r*i).fill(1):null,P=A?new Float32Array(r*i):null,F=new Float32Array(512),I=new Float32Array(513);{let e=-400,t=d.cover?.bedScale??1;for(let n=0;n<512;n++)I[n]=e,e+=(3+Gt(n,17,f)*11)*t,F[n]=Gt(n,23,f);I[512]=e}let L=e=>{let t=0,n=512;if(e<=I[0])return 0;if(e>=I[512])return 511;for(;n-t>1;){let r=t+n>>1;I[r]<=e?t=r:n=r}return t},R=Gt(7,11,f)*Math.PI,z=s(R),B=t(R);for(let v=0;v<i;v++){let y=o+(v+.5)*c,x=h(y),S=Math.max(1,Math.round(60/x)),C=Math.max(1,Math.round(60/c)),T=M?wt(Kt[0],Kt[1],y):0,E=wt(560,700,y);for(let o=0;o<r;o++){let h=v*r+o,A=o/r*m,I=s(A),R=t(A),V=I*y,H=R*y,U=wt(0,60,Math.max(Math.abs(V),Math.abs(H))-511.5),W=(1-u[h])*U;if(W<=.001){n[h]=0;continue}let G=(g.noise(V/26+17.3,H/26-5.1)*.65+g.noise(V/11-3.7,H/11+29.9)*.35)*p.grainM,K=D(o,v),q=K+G;if(N&&j){b(o,v,w);let e=wt(.25,.7,a(w[0],w[1])+g.noise(V/70-3.1,H/70+8.3)*.12)*W;if(e>.001){let t=Ct(-K/Math.max(.5,p.depthM),0,1),n=(j.varnish??0)*(.65+.35*t),r=6*Math.max(1,d.cover?.bedScale??1),i=l[h]+g.noise(V/160+5.7,H/160-1.9)*r+(g.noise(V/900-2.3,H/900+7.1)*.5+(V*.6+H*.8)*.012)*(r-6),a=(j.beds??0)*(F[L(i)]-.35);N[h]*=Ct(1-e*(n+a),.3,1)}}if(N&&M){b(o,v,w);let t=a(w[0],w[1]),n=_[h],s=Ct(((_[v*r+(o+S)%r]+_[v*r+(o-S+r)%r]-2*n)/(S*x*(S*x))+(_[Math.min(i-1,v+C)*r+o]+_[Math.max(0,v-C)*r+o]-2*n)/(C*c*(C*c)))*60*60/12,-1,1),l=V+g.noise(V/380+9.1,H/380-2.3)*120,u=H+g.noise(V/380-6.7,H/380+5.5)*120,d=g.noise(l/420+3.3,u/420-8.1),p=g.noise(l/160-11.7,u/160+4.9),m=g.noise(l/45+21.1,u/45+13.3),D=wt(-.05,.05,d*.55+p*.3+m*.15+((M.forest-.5)*1+.2*wt(.08,.4,t)+.25*s)),A=e.woodsAt?1-wt(qt[0],qt[1],y):0,j=A>.001?D+(e.woodsAt(V,H)-D)*A:D;j*=1-wt(.8,1.1,t),O!==null&&(j*=1-wt(O*.86,O*1.02,n+m*.06*O)),k!==null&&(j*=1-wt(k-60,k-10,n+p*20));let F=j*T*W,I=0;if(F>.001){let e=g.noise(V/16+41.3,H/16-7.7)*.7+g.noise(V/9-2.9,H/9+17.1)*.3;q+=F*e*1.3,I=e,P&&(P[h]=F*(16+e*3))}let L=g.noise(V/38+13.7,H/38-29.1),R=1-F*M.canopy*(.92+I*.42+L*.16);if(M.fields>0&&e.fields){let e=(1-F)*(1-wt(.1,.22,t))*E*W;if(e>.001){let t=V*z+H*B,n=-V*B+H*z,r=Math.floor(n/170),i=Gt(r,3,f)*300,a=160+Gt(r,5,f)*160,o=Gt(Math.floor((t+i)/a),r,f^753),s=o<.125?.62:.06+o*.3;R*=1-e*M.fields*s}}N[h]*=R}n[h]=q*W}(v&7)==7&&(yield)}return{canopyLight:N,canopyH:P}}function*Yt(e,n,r,i={width:2048,height:256}){let{columns:o,rowCount:c,positions:l,heights:d,maxHeight:f}=e,p=i.width,m=i.height,h=Mt,g=1150/m,_=e.cover===void 0?n.settings:{...n.settings,cover:e.cover},v=new Float32Array(o*c),y=new Float32Array(o*c),b=new Float32Array(o*c);for(let t=0;t<c;t++)for(let n=0;n<o;n++){let r=t*o+n;v[n*c+t]=a(l[r*3],l[r*3+2]),y[n*c+t]=d[r],b[n*c+t]=e.marine?e.marine[r]:0}let x=(e,t,n)=>{let r=e*c,i=0,a=c-1;if(t<=v[r])return n[0]=b[r],y[r];if(t>=v[r+a])return n[0]=b[r+a],y[r+a];for(;a-i>1;){let e=i+a>>1;v[r+e]<=t?i=e:a=e}let o=(t-v[r+i])/Math.max(.001,v[r+a]-v[r+i]);return n[0]=b[r+i]+(b[r+a]-b[r+i])*o,y[r+i]+(y[r+a]-y[r+i])*o},S=new Float32Array(1),C=new Float32Array(1),w=new Float32Array(p*m),T=new Float32Array(p*m),E=Math.PI*2,D=()=>typeof performance<`u`?performance.now():Date.now(),O=D();for(let e=0;e<m;e++){let t=410+(e+.5)*g;for(let n=0;n<p;n++){let r=n/p*o,i=Math.floor(r)%o,a=(i+1)%o,s=r-Math.floor(r),c=x(i,t,S),l=x(a,t,C);w[e*p+n]=c+(l-c)*s,T[e*p+n]=S[0]+(C[0]-S[0])*s}(e&15)==15&&(yield)}let k=D(),A=new Float32Array(p*m),j=1/0,M=-1/0,N=null,P=null,F=e=>e*E/p;if(_.drainage){let t=yield*Jt({W:p,H:m,r0:410,dr:g,macro:w,marine:T,settings:_,seed:(e.seed??24301)>>>0,treelineM:e.treelineM??null,snowlineM:e.snowlineM??null,woodsAt:e.woodsAt??null,fields:e.fields!==!1},A);N=t.canopyLight,P=t.canopyH;for(let e=0;e<p*m;e++){let t=A[e];t<j&&(j=t),t>M&&(M=t)}}else{let e=Math.max(2,Math.round(40/g)),r=p>>1,i=m>>1,o=new Float32Array(r*i),c=new Float32Array(r*i),l=new Float32Array(r*i),u={dx:0,dz:0,weight:1},d=e=>_.footSharpness+(_.crestSharpness-_.footSharpness)*Ct(e,0,1);for(let e=0;e<i;e++){let i=410+(e*2+1)*g;for(let a=0;a<r;a++){let m=(a*2+.5)/p*E,h=s(m)*i,g=t(m)*i,_=w[e*2*p+a*2];n.prepare(h,g,d(_/Math.max(1,f)),u);let v=e*r+a;o[v]=u.dx,c[v]=u.dz,l[v]=u.weight}(e&7)==7&&(yield)}let h=(e,t,n)=>{let a=(t-.5)*.5,o=(n-.5)*.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;s=(s%r+r)%r;let d=(s+1)%r;c=c<0?0:c>=i?i-1:c;let f=c+1>=i?i-1:c+1,p=e[c*r+s]+(e[c*r+d]-e[c*r+s])*l;return p+(e[f*r+s]+(e[f*r+d]-e[f*r+s])*l-p)*u};for(let r=0;r<m;r++){let i=410+(r+.5)*g,u=Math.max(0,r-e),_=Math.min(m-1,r+e),v=F(i);for(let e=0;e<p;e++){let y=r*p+e,b=w[u*p+e],x=w[_*p+e],S=w[y],C=Ct((b+x-2*S)/40,-1,1),D=(e-1+p)%p,O=(e+1)%p,k=(w[r*p+O]-w[r*p+D])/(2*v),N=(w[Math.min(m-1,r+1)*p+e]-w[Math.max(0,r-1)*p+e])/(2*g),P=wt(.22,.65,a(k,N)),F=e/p*E,I=wt(0,60,Math.max(Math.abs(s(F)*i),Math.abs(t(F)*i))-511.5),L=(1-T[y])*I*(1+2.2*P),R=L>.001?n.finish(h(o,e,r),h(c,e,r),h(l,e,r),d(S/Math.max(1,f)),C,P,i,F)*L:0;A[y]=R,R<j&&(j=R),R>M&&(M=R)}(r&7)==7&&(yield)}}let I=D(),L=new Float32Array(p*m);for(let e=0;e<p*m;e++)L[e]=w[e]+A[e]+(P?P[e]:0);let R=new Uint8Array(p*m*4),z=a(r[0],r[2]),B=r[1]/Math.max(.001,z),V=r[0]/Math.max(1e-6,z),H=r[2]/Math.max(1e-6,z),U=[],W=p>>1,G=m>>1,K=new Float32Array(W*G),q=new Float32Array(W*G),ee=new Float32Array(W),te=new Float32Array(W),ne=new Float32Array(W),re=new Float32Array(W);for(let e=0;e<W;e++){let n=(e+.5)/W*E;ee[e]=s(n),te[e]=t(n),ne[e]=(-te[e]*V+ee[e]*H)*p/E,re[e]=(ee[e]*V+te[e]*H)/g}let ie=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],ae=Lt.filter(e=>e<=_.aoReachM),oe=new Int32Array(It*ae.length),se=new Int32Array(It*ae.length),ce=new Float32Array(It*ae.length),le=0,ue=0;for(let e=0;e<G;e++){let n=e*2,r=410+(n+1)*g,i=F(r);for(let e=0;e<It;e++){let[t,n]=ie[e],r=a(t*i,n*g);for(let i=0;i<ae.length;i++){let a=Math.max(1,Math.round(ae[i]/r));oe[e*ae.length+i]=t*a,se[e*ae.length+i]=n*a,ce[e*ae.length+i]=a*r}}for(let i=0;i<W;i++){let a=i*2,o=n*p+a,c=L[o],l=0;for(let e=0;e<It;e++){let t=0;for(let r=0;r<ae.length;r++){let i=e*ae.length+r,o=a+oe[i],s=n+se[i];o<0?o+=p:o>=p&&(o-=p),s<0?s=0:s>=m&&(s=m-1);let l=(L[s*p+o]-c)/ce[i];l>t&&(t=l)}l+=t/Math.sqrt(1+t*t)}let d=1-l/It,f=ne[i]/r,h=re[i],g=-1;for(let e=0;e<Rt.length;e++){let t=Rt[e],r=a+Math.round(f*t),i=n+Math.round(h*t);r=(r%p+p)%p,i<0?i=0:i>=m&&(i=m-1);let o=(L[i*p+r]-c)/t-B;o>g&&(g=o)}let v=(a+.5)/p*E,y=wt(0,60,Math.max(Math.abs(s(v)*r),Math.abs(t(v)*r))-511.5),b=(1-T[o])*y,x=1-wt(-_.shadowSoft,_.shadowSoft,g)*b,S=1-(1-u(d,1.6))*b;K[e*W+i]=S,q[e*W+i]=x,le+=S,ue+=x}(e&7)==7&&(yield)}let de=(e,t,n)=>{let r=(t-.5)*.5,i=(n-.5)*.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o;a=(a%W+W)%W;let l=(a+1)%W;o=o<0?0:o>=G?G-1:o;let u=o+1>=G?G-1:o+1,d=e[o*W+a]+(e[o*W+l]-e[o*W+a])*s;return d+(e[u*W+a]+(e[u*W+l]-e[u*W+a])*s-d)*c};for(let e=0;e<m;e++){let n=F(410+(e+.5)*g);for(let r=0;r<p;r++){let i=e*p+r,o=r/p*E,c=s(o),l=t(o),u=r===0?p-1:r-1,d=r===p-1?0:r+1,f=(A[e*p+d]-A[e*p+u])/(2*n),h=(A[Math.min(m-1,e+1)*p+r]-A[Math.max(0,e-1)*p+r])/(2*g),_=h*c-f*l,v=h*l+f*c;i&1023||U.push(a(_,v)),R[i*4]=Ct(Math.round((_/4*.5+.5)*255),0,255),R[i*4+1]=Ct(Math.round((v/4*.5+.5)*255),0,255);let y=de(K,r,e),b=de(q,r,e);N&&N[i]<.999&&(y=Ut(y,N[i]),b=Wt(b,N[i])),R[i*4+2]=Ct(Math.round(y*255),0,255),R[i*4+3]=Ct(Math.round(b*255),0,255)}(e&15)==15&&(yield)}le/=W*G,ue/=W*G;let fe=D();return U.sort((e,t)=>e-t),{width:p,height:m,data:R,r0:410,r1:h,gradScale:4,stats:{aoMean:le,shadowMean:ue,gradP95:U.length?U[Math.min(U.length-1,Math.floor(U.length*.95))]:0,fineRangeM:M-j,passMs:[k-O,I-k,fe-I]}}}function Xt(e,t,n,r){let i=Yt(e,t,n,r),a=i.next();for(;!a.done;)a=i.next();return a.value}var Zt=new WeakMap;function Qt(e,t){Zt.set(e,t)}function $t(e,t,n,{columns:r=287,bands:i=2,continuousGround:a=!1,ground:o,seamFinished:s=!1}={}){let c=Zt.get(e),l=e.geometry,u=l.index;if(!c||!u||Array.isArray(e.material)||l.groups.length)throw Error(`Expected private unbound horizon ring`);let d=i*r*6;if(!s){let e=l.attributes.position.count/(r+1);if(!Number.isInteger(e)||e<i+1||u.count!==(e-1)*r*6)throw Error(`Expected the ring topology of `+r+` columns`);a&&o?.getOutlandHeightAt&&Ke(l,r,o)}let f=l.attributes.uv,p=l.attributes.shore,m=l.index,h=e=>{for(let t=0;t<3;t++){let n=m.getX(e+t);if(f&&f.getY(n)<-.001||p&&p.getX(n)>0)return!0}return!1},g=[],_=[];for(let e=0;e<m.count;e+=3){let t=m.getX(e),n=m.getX(e+1),r=m.getX(e+2);a||e<d||h(e)?g.push(t,r,n):_.push(t,n,r)}let v=new m.array.constructor(m.count);v.set(g,0),v.set(_,g.length),m.array.set(v),m.needsUpdate=!0;let y=g.length;l.addGroup(0,y,1),m.count>y&&l.addGroup(y,m.count-y,0);let b=e.material;e.material=[e.material,t],e.receiveShadow=!0;for(let e of n)c.includes(e)||c.push(e);Zt.delete(e),cn(e,n[0],n[4]),tn(e,b,t),a&&en(e,t)}function en(e,t){let n=e.getObjectByName(`horizon-far-range`);if(!n||Array.isArray(n.material))return;let r=n.geometry,i=r.index;if(i){for(let e=0;e<i.count;e+=3){let t=i.getX(e+1);i.setX(e+1,i.getX(e+2)),i.setX(e+2,t)}i.needsUpdate=!0,r.setAttribute(`normal`,r.getAttribute(`aFarNormal`)),r.setAttribute(`shore`,new F(new Uint8Array(r.attributes.position.count),1,!0)),r.addGroup(0,i.count,1),n.material=[n.material,t],n.receiveShadow=!0}}function tn(e,t,n){let r=t.userData.horizonVista,i=n.userData.ringReliefUniforms;if(!r||!i)return;let a=r.uniforms.uVReliefAmp?.value,o=r.uniforms.uVRelief?.value;if(!a||!o)return;let s=r.uniforms.uVReliefR?.value;s&&i.uRingReliefR.value.set(s.x,s.y),i.uRingReliefAmp.value=a*rn,i.uRingReliefGrad.value=(r.uniforms.uVReliefGrad?.value??1)*nn/rn;let c=e.userData.horizonRing?.relief,l=c?an[c]:void 0,u=i.uRingReliefWall?.value;u&&u.set(...l??on);let d=i.uNrmM,f=i.uRingDraw,p=d.value,m=e.onBeforeRender;e.onBeforeRender=function(e,t,r,i,a,s){m.call(this,e,t,r,i,a,s),a===n&&(d.value=o,f.value=1,e.state.useProgram(null))},e.onAfterRender=(e,t,r,i,a)=>{a===n&&(d.value=p,f.value=0,e.state.useProgram(null))}}var nn=.18,rn=zt,an={mesa:[.06,.25],martian:[.06,.25]},on=[2,3];function sn(e){let t=e?.image;if(!t||!t.width||!t.height||typeof document>`u`)return null;try{let e=document.createElement(`canvas`);e.width=2,e.height=2;let n=e.getContext(`2d`);if(!n)return null;n.drawImage(t,0,0,2,2);let r=n.getImageData(0,0,2,2).data,i=new D(0,0,0),a=new D;for(let e=0;e<4;e++)a.setRGB(r[e*4]/255,r[e*4+1]/255,r[e*4+2]/255).convertSRGBToLinear(),i.add(a);return i.multiplyScalar(.25)}catch{return null}}function cn(e,t,n){let r=(Array.isArray(e.material)?e.material:[e.material]).map(e=>e.userData.horizonVista).find(Boolean),i=e.userData.horizonPanorama;if(i?.setGroundTone&&!i.baked){let e=sn(t),r=sn(n);i.setGroundTone(e?e.multiplyScalar(.94):null,r?r.multiplyScalar(.96):null)}if(!r||!r.uniforms.uVMeadowTint&&!r.uniforms.uVRockTint)return;let a=sn(t);if(a){let e=r.uniforms.uVMeadowTint?.value;e&&e.set(a.r*.94,a.g*.94,a.b*.96)}let o=sn(n);if(o){let e=r.uniforms.uVRockTint?.value,t=r.uniforms.uVScreeTint?.value;e&&e.set(o.r*.96,o.g*.96,o.b*.97),t&&t.set(o.r*1.13,o.g*1.12,o.b*1.1)}}var ln=`horizonRingFinished`;function un(e){return e.userData[ln]===!0}function dn(e,t){let{ground:n,shoreAt:r,foldAt:i,roadExits:a,columns:o,bands:s}=t,c=e.getAttribute(`position`);if(r){let t=new Uint8Array(c.count);for(let e=0;e<c.count;e++){let n=r(c.getX(e),c.getZ(e));t[e]=n>=32?0:255-Math.round(255/32*Math.max(0,n))}e.setAttribute(`shore`,new F(t,1,!0))}if(n._roadExitAt){let t=new Float32Array(c.count*2),r=[0,0],i=a?a.at:n._roadExitAt,o=!1;for(let e=0;e<c.count;e++)i(c.getX(e),c.getZ(e),r),t[e*2]=r[0],t[e*2+1]=r[1],r[1]>0&&(o=!0);o&&e.setAttribute(`roadExit`,new F(t,2))}if(n._borderParcelAt){let t=new Float32Array(c.count*4),r=[0,0,0,1],i=!1;for(let e=0;e<c.count;e++)n._borderParcelAt(c.getX(e),c.getZ(e),r),t.set(r,e*4),r[3]<1&&(i=!0);i&&e.setAttribute(`borderTint`,new F(t,4))}if(n._railExitAt){let t=new Float32Array(c.count*2),r=[0,0],i=!1;for(let e=0;e<c.count;e++)n._railExitAt(c.getX(e),c.getZ(e),r,c.getY(e)),t[e*2]=r[0],t[e*2+1]=r[1],r[1]>0&&(i=!0);i&&e.setAttribute(`railExit`,new F(t,2))}if(n._borderTrackAt){let t=new Float32Array(c.count*4),r=[0,0,0,0],i=!1;for(let e=0;e<c.count;e++)n._borderTrackAt(c.getX(e),c.getZ(e),r),t.set(r,e*4),r[0]>0&&(i=!0);i&&e.setAttribute(`borderTrack`,new F(t,4))}let l=e.index,u=c.count/(o+1);if(!l||!Number.isInteger(u)||u<s+1||l.count!==(u-1)*o*6)throw Error(`Expected the ring topology of `+o+` columns`);n.getOutlandHeightAt&&Ke(e,o,n),i&&We(e,i),e.userData[ln]=!0}var fn=1024,pn=fn/2,mn=128,hn=96;function gn(e,t,n,r){return e+r-t-n>1&&Math.max(Math.abs(t-e),Math.abs(n-e),Math.abs(r-t),Math.abs(r-n))>.75}function _n(e,t,n,r,i){return gn(e,t,n,r)&&Math.abs(i-(e+r)*.5)+.1<Math.abs(i-(t+n)*.5)}function vn(e,t,n,r,i,a,o){return o?i>=a?e+(t-e)*i+(r-t)*a:e+(n-e)*a+(r-n)*i:i+a<=1?e+(t-e)*i+(n-e)*a:r+(n-r)*(1-i)+(t-r)*(1-a)}var yn=769,bn=mn/hn;function xn(e){let t=new Float32Array(yn*yn),n=new Uint8Array(Math.ceil(yn*yn/8)),r=new Float32Array(yn),i=new Float64Array(yn);for(let e=0;e<yn;e++){let t=Math.min(Math.floor(e/hn),fn/mn-1);i[e]=-512+t*mn+(e-t*hn)*bn,r[e]=i[e]}function o(r,a){let o=a*yn+r,s=o>>>3,c=1<<(o&7);return n[s]&c||(t[o]=e(i[r],i[a]),n[s]|=c),t[o]}function s(e){let t=Math.max(0,Math.min(767,Math.floor((e+pn)/bn)));return t>0&&e<r[t]?t--:t<767&&e>r[t+1]&&t++,t}let c=new Map;function l(t,n,r,a,o,s){if(!gn(r,a,o,s))return!1;let l=n*yn+t,u=c.get(l);return u===void 0&&(u=_n(r,a,o,s,Math.fround(e(i[t]+bn*.5,i[n]+bn*.5))),c.set(l,u)),u}let u=-1,d=-1,f=0,p=0,m=0,h=0,g=!1,_=NaN,v=NaN,y=((t,n)=>{if(!Number.isFinite(t)||!Number.isFinite(n))return 0;if(t<-512||t>pn||n<-512||n>pn)return e(t,n);let i=s(t),a=s(n),c=(t-r[i])/(r[i+1]-r[i]),y=(n-r[a])/(r[a+1]-r[a]);return(i!==u||a!==d)&&(f=o(i,a),p=o(i+1,a),m=o(i,a+1),h=o(i+1,a+1),g=l(i,a,f,p,m,h),u=i,d=a),_=t,v=n,vn(f,p,m,h,c,y,g)});y.cellFlippedAt=(e,t)=>{if(e===_&&t===v)return g;if(!Number.isFinite(e)||!Number.isFinite(t)||e<-512||e>pn||t<-512||t>pn)return!1;let n=s(e),r=s(t);return l(n,r,o(n,r),o(n+1,r),o(n,r+1),o(n+1,r+1))};let b=e=>{let t=Math.round((e+pn)/bn);return t>=0&&t<yn&&i[t]===e?t:-1};return y.seedGrid=(r,i,a,o,s,c)=>{if(c!==e||!(o>0)||s.length<o*o)return 0;let l=0;for(let e=0;e<o;e++){let c=b(i+(e-1)*a);if(!(c<0))for(let i=0;i<o;i++){let u=b(r+(i-1)*a);if(u<0)continue;let d=c*yn+u,f=d>>>3,p=1<<(d&7);n[f]&p||(t[d]=s[e*o+i],n[f]|=p,l++)}}return l},y.normalAt=(e,t,n)=>{if(!Number.isFinite(e)||!Number.isFinite(t)||e<-512||e>pn||t<-512||t>pn)return n.x=0,n.y=1,n.z=0,n;let i=s(e),c=s(t),u=r[i+1]-r[i],d=r[c+1]-r[c],f=(e-r[i])/u,p=(t-r[c])/d,m=o(i,c),h=o(i+1,c),g=o(i,c+1),_=o(i+1,c+1),v,y;l(i,c,m,h,g,_)?f>=p?(v=(h-m)/u,y=(_-h)/d):(v=(_-g)/u,y=(g-m)/d):f+p<=1?(v=(h-m)/u,y=(g-m)/d):(v=(_-g)/u,y=(_-h)/d);let b=1/a(v,1,y);return n.x=-v*b,n.y=b,n.z=-y*b,n},y}var Sn=Object.freeze([200,430]);function Cn(e,t=2){let n=Sn[0]*(t===0?1.1:.9),r=Sn[1]*(t<=1?1.1:.9);return e<n?0:e<r?1:2}function wn(e){return e<Sn[0]?[0]:e<Sn[1]?[1]:[2]}function Tn(e,t,n,r,i){if(i){if(e.index>=0&&e.urgent&&r>=e.distanceM)return e}else if(e.urgent||e.index>=0&&r>=e.distanceM)return e;return{index:t,level:n,distanceM:r,urgent:i}}function En(e,t,n){return e===2&&t<Sn[1]+125?1:e===1&&t<Sn[0]+125?0:e<2&&!n[2]?2:null}function Dn(e,t,n,r=null){let i={index:-1,level:2,distanceM:1/0,urgent:!1};for(let r=0;r<e.length;r++){let o=e[r],s=a(t-o.cx,n-o.cz),c=Cn(s,o.level),l=o.present||o.lods;if(!l)continue;if(!l[c]){i=Tn(i,r,c,s,!0);continue}if(i.urgent)continue;let u=En(c,s,l);u!==null&&!l[u]&&(i=Tn(i,r,u,s,!1))}if(i.index<0)return null;let o=r||{};return o.index=i.index,o.level=i.level,o.distanceM=i.distanceM,o.urgent=i.urgent,o}function On(e,t,n,{roughInAlpha:r=!1,roughMul:i=1,tint:a=null,desat:o=0,lift:s=0}={}){let c=e,l=t,u=r?n:null,d=a?a[0]:1,f=a?a[1]:1,p=a?a[2]:1;for(let e=0;e<c.length;e+=4){let t=l?l[e]/255:1,n=c[e]*t*d,a=c[e+1]*t*f,m=c[e+2]*t*p;if(o>0){let e=n*.299+a*.587+m*.114;n+=(e-n)*o,a+=(e-a)*o,m+=(e-m)*o}s>0&&(n+=s*255,a+=s*255,m+=s*255),c[e]=Math.min(255,n),c[e+1]=Math.min(255,a),c[e+2]=Math.min(255,m),c[e+3]=r?Math.max(8,Math.min(255,(u?u[e]:230)*i)):255}}function kn(e,t,n,r=1){let i=e,a=t,o=n;for(let e=0;e<i.length;e+=4)i[e]=a?a[e]:255,i[e+1]=Math.max(8,Math.min(255,(o?o[e]:230)*r)),i[e+2]=0,i[e+3]=255}var An=`sourced-texture-composition-v1`,jn=1024;function Mn(e){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`Expected protocol object`);return e}function Nn(e,t,n=t){if(Object.keys(e).some(e=>!t.includes(e))||n.some(t=>!Object.hasOwn(e,t)))throw Error(`Unexpected protocol fields`)}function Pn(e){if(e.protocol!==`sourced-texture-composition-v1`)throw Error(`Wrong composition protocol`);if(typeof e.requestId!=`number`||!Number.isSafeInteger(e.requestId)||e.requestId<=0)throw Error(`Invalid composition requestId`);if(typeof e.key!=`string`||e.key.length===0||e.key.length>1024)throw Error(`Invalid composition key`)}function Fn(e){if(typeof e!=`number`||!Number.isInteger(e)||e<=0||e>jn)throw Error(`Invalid composition size`)}function In(e,t){let n=t*t*4;if(!(e instanceof Uint8ClampedArray)||!(e.buffer instanceof ArrayBuffer)||e.byteOffset!==0||e.byteLength!==n||e.buffer.byteLength!==n)throw Error(`Invalid composition RGBA buffer`)}function Ln(e,t){let n=Mn(e);if(Pn(n),n.requestId!==t.requestId||n.key!==t.key)throw Error(`Wrong composition reply identity`);if(n.type===`error`){if(Nn(n,[`type`,`protocol`,`requestId`,`key`,`error`]),typeof n.error!=`string`||n.error.length===0||n.error.length>2048)throw Error(`Invalid worker error`);return n}if(Nn(n,[`type`,`protocol`,`requestId`,`key`,`size`,`albedo`,`surface`,`closedBitmaps`]),n.type!==`complete`||n.size!==t.size)throw Error(`Wrong composition output contract`);if(Fn(n.size),In(n.albedo,n.size),t.includeSurface){if(In(n.surface,n.size),n.surface.buffer===n.albedo.buffer)throw Error(`Aliased composition outputs`)}else if(n.surface!==null)throw Error(`Unexpected surface output`);if(!Number.isInteger(n.closedBitmaps)||n.closedBitmaps!==t.closedBitmaps||t.closedBitmaps<1||t.closedBitmaps>3)throw Error(`Incomplete bitmap cleanup`);return n}function Rn(e){if(!e||typeof e!=`object`)return!1;let t=e;return t.type===`ready`&&t.protocol===`sourced-texture-composition-v1`&&Object.keys(t).length===2}function zn(e){return{roughInAlpha:e.roughInAlpha??!1,separateSurface:e.separateSurface??!1,roughMul:e.roughMul??1,tint:e.tint?[e.tint[0],e.tint[1],e.tint[2]]:null,desat:e.desat??0,lift:e.lift??0}}function Bn(e){return{color:e.images.color,ao:!e.options.separateSurface||e.includeSurface?e.images.ao:null,rough:e.options.roughInAlpha||e.includeSurface?e.images.rough:null}}function Vn(e,{timeoutMs:t=15e3,idleMs:n=5e3,maxPending:r=8}={}){if(![t,n,r].every(e=>Number.isFinite(e)&&e>0)||!Number.isInteger(r))throw Error(`Invalid sourced composition limits`);let i=[],a=new Map,o=new WeakMap,s=0,c=0,l=null,u=!1,d=!1,f=null,p=null,m=0;function h(){m++,p?.(),p=null}function g(){h();let e=l;if(l=null,u=!1,e){e.onmessage=e.onerror=e.onmessageerror=null;try{e.terminate()}catch{}}}function _(e){for(let t of e.bitmaps)try{t.close()}catch{}e.bitmaps.clear()}function v(e,t){if(!e.finished){e.finished=!0,e.cancelTimer(),_(e),a.get(e.key)===e&&a.delete(e.key);for(let n of e.consumers)n.detach(),n.resolve(t);e.consumers.clear()}}function y(){d=!0,g();let e=f;f=null,e&&v(e,null);for(let e of i.splice(0))v(e,null)}function b(e,t){f!==e||e.finished||(f=null,v(e,t),D())}function x(e,t){if(l!==e||d)return;if(Rn(t)){if(u){y();return}u=!0,D();return}let n=f;if(!n?.posted)y();else try{let e=Ln(t,{requestId:n.requestId,key:n.key,size:n.input.size,includeSurface:n.input.includeSurface,closedBitmaps:Object.values(Bn(n.input)).filter(Boolean).length});e.type===`error`&&g(),b(n,e.type===`complete`?e:null)}catch{y()}}function S(){if(l)return!0;let t=e.createWorker();return t?(l=t,t.onmessage=e=>x(t,e.data),t.onerror=t.onmessageerror=()=>{l===t&&y()},!0):!1}async function C(t,n){if(!n)return null;try{let r=await e.createBitmap(n);return t.finished?(r.close(),null):(t.bitmaps.add(r),r)}catch{return null}}function w(e){return e.finished||f!==e?!1:e.consumers.size?!0:(b(e,null),!1)}async function T(t){t.preparing=!0;let n=Bn(t.input),r={color:null,ao:null,rough:null};for(let i of[`color`,`ao`,`rough`])if(n[i]){if(!w(t)||(await e.yieldPreparation?.(),!w(t)))return;r[i]=await C(t,n[i])}if(t.finished||f!==t)return;let{color:i,ao:a,rough:o}=r;if(!i||n.ao&&!a||n.rough&&!o||!t.consumers.size){b(t,null);return}let s=[...t.bitmaps],c={type:`compose`,protocol:An,requestId:t.requestId,key:t.key,size:t.input.size,options:t.input.options,includeSurface:t.input.includeSurface,bitmaps:{color:i,ao:a,rough:o}};try{t.posted=!0,l.postMessage(c,s),t.bitmaps.clear()}catch{y()}}function E(){let t=l,r=++m;p=e.schedule(()=>{r===m&&l===t&&!f&&g()},n)}function D(){if(!d)try{if(!f){if(!i.length){E();return}f=i.shift(),f.cancelTimer=e.schedule(y,t)}if(!S()){y();return}u&&!f.preparing&&T(f).catch(y)}catch{y()}}function O(e){if(!e||typeof e.key!=`string`||!e.key.length||e.key.length>512||!Number.isInteger(e.size)||e.size<1||e.size>1024||typeof e.includeSurface!=`boolean`||!e.images?.color||typeof e.images.color!=`object`)throw Error(`Invalid sourced composition input`);let t={...e,options:zn(e.options),images:{...e.images}},n=Object.values(Bn(t)).map(e=>e?(o.has(e)||o.set(e,++s),o.get(e)):null);return{input:t,key:JSON.stringify([e.key,e.size,t.options,e.includeSurface,n])}}function k(e,t){return new Promise(n=>{let r=()=>{if(e.consumers.delete(o),o.detach(),n(null),e.consumers.size)return;if(a.get(e.key)===e&&a.delete(e.key),f===e){e.preparing||b(e,null);return}let t=i.indexOf(e);t>=0&&i.splice(t,1),v(e,null)},o={resolve:n,detach:()=>t?.removeEventListener(`abort`,r)};e.consumers.add(o),t?.addEventListener(`abort`,r,{once:!0}),t?.aborted&&r()})}function A(e,t){if(d||t?.aborted)return Promise.resolve(null);let n;try{n=O(e)}catch{return Promise.resolve(null)}let o=a.get(n.key);if(o)return k(o,t);if(i.length+Number(!!f)>=r)return Promise.resolve(null);h();let s={requestId:++c,key:n.key,input:n.input,consumers:new Set,cancelTimer:()=>{},bitmaps:new Set,preparing:!1,posted:!1,finished:!1},l=k(s,t);return s.finished||(a.set(s.key,s),i.push(s),D()),l}return{compose:A,available:()=>!d,dispose:y}}var Hn=null;function Un(){let e=new Worker(new URL(`/rail-yard-playtest/assets/sourcedTextureCompositionWorker-niehl7zj.js`,``+import.meta.url),{type:`module`}),t={onmessage:null,onerror:null,onmessageerror:null,postMessage:(t,n)=>e.postMessage(t,n),terminate(){e.onmessage=e.onerror=e.onmessageerror=null,e.terminate()}};return e.onmessage=e=>t.onmessage?.({data:e.data}),e.onerror=()=>t.onerror?.(),e.onmessageerror=()=>t.onmessageerror?.(),t}async function Wn(e){try{let t=await fetch(e.currentSrc||e.src,{cache:`force-cache`});if(t.ok)return await createImageBitmap(await t.blob())}catch{}return createImageBitmap(e)}function Gn(){return typeof Worker==`function`&&typeof OffscreenCanvas==`function`&&typeof createImageBitmap==`function`&&typeof ImageData==`function`&&typeof document<`u`&&(!Hn||Hn.available())}function Kn(e,t){return Gn()?(Hn??=Vn({createWorker:Un,createBitmap:Wn,yieldPreparation:U,schedule:(e,t)=>{let n=setTimeout(e,t);return()=>clearTimeout(n)}}),Hn.compose(e,t)):Promise.resolve(null)}var qn=new WeakMap;function Jn(e,t){e.dispose();let n=qn.get(t);n||(n=new P(t),qn.set(t,n)),e.source=n,e.needsUpdate=!0}function Yn(e){return Array.isArray(e)}var Xn=`/rail-yard-playtest/textures/terrain`,Zn=`/rail-yard-playtest/textures/buildings`,Qn=(e,t)=>({color:`${e}/${t}_1K-JPG_Color.jpg`,normal:`${e}/${t}_1K-JPG_NormalGL.jpg`,rough:`${e}/${t}_1K-JPG_Roughness.jpg`,ao:`${e}/${t}_1K-JPG_AmbientOcclusion.jpg`}),$n={grass:Qn(Xn,`Grass004`),dryGrass:((e,t)=>({color:`${e}/${t}_diff_1k.jpg`,normal:`${e}/${t}_nor_gl_1k.jpg`,rough:`${e}/${t}_rough_1k.jpg`,ao:`${e}/${t}_ao_1k.jpg`}))(Xn,`withered_grass`),dirt:Qn(Xn,`Ground071`),sand:Qn(Xn,`Ground093C`),snow:Qn(Xn,`Snow010A`),rock:Qn(Xn,`Rock058`),rockWarm:Qn(Xn,`Rock063`),cobble:Qn(Xn,`PavingStones046`),plaster:{...Qn(Zn,`Plaster007`),color:`${Zn}/Plaster007_1K-JPG_Color-even.jpg`,normal:`${Zn}/Plaster007_1K-JPG_NormalGL-smooth.jpg`},roof:Qn(Zn,`RoofingTiles012A`),wood:Qn(Zn,`Planks023A`),brick:Qn(Zn,`Bricks097`)},er={moon:{G:{set:`sand`,desat:1,tint:[.44,.43,.41],roughMul:1.3},D:{set:`sand`,desat:1,tint:[.37,.36,.35],roughMul:1.3},R:{set:`rock`,desat:1,tint:[.8,.79,.78],roughMul:1.2},M:null},verdant:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.55,tint:[.46,.4,.37],roughMul:1.3},R:`rock`,M:null},orchard:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.4,tint:[.86,.88,.88],roughMul:1.3},R:`rock`,M:null},polders:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.65,tint:[.74,.78,.745],roughMul:1.3},R:`rock`,M:null},desert:{G:{set:`sand`,tint:[.88,.845,.78],roughMul:1.2},D:{set:`sand`,tint:[.8,.745,.66],roughMul:1.25},R:null,M:null},winter:{G:{set:`snow`,roughMul:1.15},D:{set:`dirt`,tint:[.74,.73,.72],roughMul:1.3},R:{set:`rock`,tint:[1.16,1.18,1.22],desat:.5,roughMul:1.1},M:null},urban:{G:{set:`grass`,tint:[.92,.92,.88],roughMul:1.25},D:{set:`dirt`,tint:[.78,.77,.75],roughMul:1.3},R:{set:`cobble`,tint:[1,.94,.84],roughMul:1.45},M:null},coastal:{G:{set:`grass`,tint:[.9,.92,.76],roughMul:1.25},D:{set:`sand`,tint:[.92,.87,.76],roughMul:1.25},R:{set:`rock`,tint:[1.12,1.05,.95],roughMul:1.15},M:null},autumn:{G:{set:`grass`,tint:[1.22,1.04,.68],roughMul:1.25},D:{set:`dirt`,tint:[.84,.78,.7],roughMul:1.3},R:{set:`rock`,tint:[1.02,1,.94],roughMul:1.15},M:null},steppe:{G:{set:`dryGrass`,tint:[.8,.82,.58],roughMul:1.25},D:{set:`dirt`,tint:[.84,.78,.62],roughMul:1.3},R:{set:`rock`,tint:[1.26,1.12,.9],roughMul:1.15},M:null},railyard:{G:{set:`grass`,tint:[.8,.78,.66],roughMul:1.3},D:{set:`dirt`,tint:[.62,.61,.6],desat:.5,roughMul:1.35},R:{set:`cobble`,tint:[.88,.88,.86],roughMul:1.5},M:null},frontier:{G:{set:`grass`,tint:[.96,.94,.76],roughMul:1.28},D:{set:`dirt`,desat:.35,tint:[.66,.68,.68],roughMul:1.3},R:{set:`rock`,tint:[1.02,1,.92],roughMul:1.15},M:null},longleaf:{G:{set:`grass`,desat:.35,tint:[.82,.8,.62],roughMul:1.28},D:{set:`dirt`,desat:.45,tint:[.62,.58,.52],roughMul:1.3},R:{set:`dirt`,desat:.3,tint:[.62,.5,.4],roughMul:1.3},M:null},fjord:{G:{set:`grass`,tint:[.76,.86,.8],roughMul:1.28},D:{set:`dirt`,tint:[.68,.7,.68],roughMul:1.35},R:{set:`rock`,tint:[.6,.66,.74],roughMul:1.15},M:null},delta:{G:{set:`grass`,tint:[.68,.94,.6],roughMul:1.22},D:{set:`dirt`,tint:[.67,.59,.43],roughMul:1.28},R:{set:`rock`,tint:[.88,.94,.78],roughMul:1.18},M:null},badlands:{G:{set:`sand`,tint:[.9,.68,.52],roughMul:1.24},D:{set:`sand`,tint:[.7,.46,.36],roughMul:1.28},R:null,M:null},mars:{G:{set:`sand`,desat:.35,tint:[.86,.64,.47],roughMul:1.28},D:{set:`sand`,desat:.9,tint:[.33,.29,.27],roughMul:1.3},R:null,M:null},monsoon:{G:{set:`grass`,tint:[.57,.82,.58],roughMul:1.22},D:{set:`dirt`,tint:[.59,.55,.44],roughMul:1.3},R:{set:`grass`,tint:[.4,.5,.3],desat:.15,roughMul:1.3},M:null},alpine:{G:{set:`snow`,roughMul:1.15},D:{set:`dirt`,tint:[.7,.7,.71],roughMul:1.32},R:{set:`rock`,tint:[1.16,1.18,1.22],desat:.5,roughMul:1.1},M:null},caldera:{G:{set:`grass`,desat:.2,tint:[.92,.87,.6],roughMul:1.25},D:{set:`dirt`,desat:.4,tint:[.42,.4,.38],roughMul:1.3},R:{set:`rock`,desat:.6,tint:[.52,.5,.46],lift:.025,roughMul:1.3},M:null},foundry:{G:{set:`grass`,tint:[.66,.65,.56],roughMul:1.32},D:{set:`dirt`,tint:[.52,.51,.48],roughMul:1.38},R:{set:`cobble`,tint:[.76,.77,.76],roughMul:1.52},M:null},titan_gorge:{G:{set:`sand`,tint:[.94,.8,.66],roughMul:1.24},D:{set:`sand`,tint:[.78,.6,.46],roughMul:1.28},R:null,M:null},skybridge:{G:{set:`sand`,tint:[.86,.66,.5],roughMul:1.24},D:{set:`sand`,tint:[.66,.48,.37],roughMul:1.28},R:null,M:null},copper_mesa:{G:{set:`dirt`,desat:.45,tint:[1.46,1.36,1.49],lift:.05,roughMul:1.26},D:{set:`dirt`,desat:.15,tint:[1.43,1.18,.95],lift:.03,roughMul:1.3},R:{set:`rock`,desat:.35,tint:[1.45,1.12,1.1],lift:.04,roughMul:1.2},M:null},ruinspires:{G:{set:`grass`,tint:[1.05,1,1.15],desat:.4,roughMul:1.32},D:{set:`dirt`,tint:[.86,.9,.98],desat:.45,roughMul:1.38},R:{set:`rock`,tint:[1.32,1.28,1.22],lift:.02,roughMul:1.2},M:null},blackglass:{G:{set:`grass`,tint:[.62,.7,.78],desat:.45,lift:.05,roughMul:1.32},D:{set:`dirt`,tint:[.58,.62,.7],desat:.45,lift:.05,roughMul:1.38},R:{set:`rock`,tint:[.92,.98,1.08],lift:.05,roughMul:1.2},M:null}};function tr(e,t){let n=e.tint||null;return t?n?[n[0]*t[0],n[1]*t[1],n[2]*t[2]]:t:n}function nr(e,t={}){return t.sourcedPalette?t.sourcedPalette:Object.hasOwn(er,e)?e:`verdant`}function rr(e,t={},n=`R`){return er[nr(e,t)][n]!=null}function ir(e,t={},n=`R`){let r=er[nr(e,t)][n];return r==null?null:typeof r==`string`?r:r.set}var ar=32,or=new Map;function sr(e){let t=or.get(e);return t?pr(or,e,t,ar):pr(or,e,new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`sourced texture missing: ${e}`)),r.src=e}),ar)}var cr=null,lr=null,ur=0;function dr(e,t){let n=e.getContext(`2d`,t);if(!n)throw Error(`Canvas2D is unavailable for sourced texture composition`);return n}function fr(e,t){if(!e)return null;if(cr||(cr=document.createElement(`canvas`),lr=dr(cr,{willReadFrequently:!0})),ur!==t&&(cr.width=t,cr.height=t,ur=t),!lr)throw Error(`Canvas2D readback context was not initialized`);return lr.drawImage(e,0,0,t,t),lr.getImageData(0,0,t,t).data}function pr(e,t,n,r){for(e.delete(t),e.set(t,n);e.size>r;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}return n}var mr=new Map,hr=new Map,gr=8,_r=4;function vr(e,t={}){let{roughInAlpha:n=!1,separateSurface:r=!1,roughMul:i=1,tint:a=null,desat:o=0,lift:s=0}=t;return`${e}|${+!!n}|${+!!r}|${i}|${a?a.join(`,`):`-`}|${o}|${s}`}function yr(e,t,n,r={}){let i=Math.min(e.width,W(1024)),a=document.createElement(`canvas`);a.width=a.height=i;let o=dr(a,{willReadFrequently:!0});o.drawImage(e,0,0,i,i);let s=o.getImageData(0,0,i,i),c=fr(t,i),l=r.roughInAlpha?fr(n,i):null;return On(s.data,c,l,r),o.putImageData(s,0,0),a}function br(e,t,n,r=1){let i=fr(e,n),a=fr(t,n),o=document.createElement(`canvas`);o.width=o.height=n;let s=dr(o),c=s.createImageData(n,n);return kn(c.data,i,a,r),s.putImageData(c,0,0),o}function xr(e,t,n){for(let r of mr.values())if(r.surface&&r.setKey===e&&r.size===t&&r.roughMul===n)return r.surface;return null}function Sr(e,t,n,r,i){return xr(e,r,i)??br(t,n,r,i)}function Cr(e){let t=Math.min(e.width,W(1024)),n=document.createElement(`canvas`);return n.width=n.height=t,dr(n).drawImage(e,0,0,t,t),n}function wr(e,t){e.dispose(),e.image=t,e.needsUpdate=!0}async function Tr(e){let t=$n[e],n=[],r=e=>sr(e).catch(e=>(n.push(e instanceof Error?e.message:String(e)),null)),[i,a,o,s]=await Promise.all([r(t.color),r(t.normal),t.rough?r(t.rough):null,t.ao?r(t.ao):null]);return{color:i,normal:a,rough:o,ao:s,failures:n}}function Er(e,t,n){let{color:r,normal:i,rough:a,ao:o}=t;if(!r||!i)return null;let s=Math.min(r.width,W(1024)),c=!!n.separateSurface,l=vr(e,{...n,separateSurface:c}),u=mr.get(l);if(!u||u.size!==s){let t=n.roughMul??1;u={setKey:e,roughMul:t,size:s,canvas:yr(r,c?null:o,a,n),surface:c?Sr(e,o,a,s,t):null}}pr(mr,l,u,gr);let d=hr.get(e);return d&&d.size===s||(d={size:s,canvas:Cr(i)}),pr(hr,e,d,_r),{albedo:u.canvas,normal:d.canvas,surface:u.surface}}function Dr(e,t,n){let r=document.createElement(`canvas`);return r.width=r.height=t,dr(r,n?{willReadFrequently:!0}:void 0).putImageData(new ImageData(e,t,t),0,0),r}async function Or(e,t,n,r){let{color:i,normal:a,ao:o,rough:s}=t;if(!i||!a||typeof createImageBitmap!=`function`)return Er(e,t,n);let c=Math.min(i.width,W(1024)),l=!!n.separateSurface,u=mr.get(vr(e,{...n,separateSurface:l}))?.size!==c,d=u&&l&&!xr(e,c,n.roughMul??1),f=[],p=async(e,t,n=c)=>{if(!e||!t||e.width!==n||e.height!==n)return e;try{let t=await Wn(e);return f.push(t),t}catch{return e}},[m,h,g,_]=await Promise.all([p(i,u),p(a,hr.get(e)?.size!==c,Math.min(a.width,W(1024))),p(o,l?d:u),p(s,!!n.roughInAlpha&&u||d)]);try{return r?.aborted?null:Er(e,{color:m,normal:h,ao:g,rough:_},n)}finally{for(let e of f)e.close()}}async function kr(e,t,n,r){let{color:i,normal:a,ao:o,rough:s}=t;if(r?.aborted||!i||!a)return null;let c=Math.min(i.width,W(1024)),l=n.tint?[n.tint[0],n.tint[1],n.tint[2]]:null,u={...n,tint:l},d=vr(e,u);if(mr.get(d)?.size===c||!Gn())return Or(e,t,u,r);let f=u.roughMul??1,p=u.separateSurface?xr(e,c,f):null;try{let n=await Kn({key:e,size:c,options:u,includeSurface:!!u.separateSurface&&!p,images:{color:i,ao:o,rough:s}},r);if(r?.aborted)return null;if(mr.get(d)?.size===c||c!==Math.min(i.width,W(1024)))return Or(e,t,u,r);n&&pr(mr,d,{setKey:e,roughMul:f,size:c,canvas:Dr(n.albedo,c,!0),surface:p??(n.surface?Dr(n.surface,c,!1):null)},gr)}catch{}return r?.aborted?null:Or(e,t,u,r)}async function Ar(e,t,n,r={},i=wr){if(r.signal?.aborted)return{applied:!1,failures:[`Source composition canceled`]};let a=await Tr(e);if(r.signal?.aborted)return{applied:!1,failures:[...a.failures,`Source composition canceled`]};let o={...n,separateSurface:!!t.surface},s=r.worker?await kr(e,a,o,r.signal):Er(e,a,o);return r.signal?.aborted?{applied:!1,failures:[...a.failures,`Source composition canceled`]}:s?(wr(t.albedo,s.albedo),t.surface&&s.surface&&i(t.surface,s.surface),i(t.normal,s.normal),{applied:!0,failures:a.failures}):{applied:!1,failures:a.failures}}async function jr(e,t,n,r,i={},a=wr){try{let o=await Ar(t,n,r,i,a);return o.failures.length&&console.warn(`[sourcedTextures] ${e}: ${o.failures.join(`; `)}`),{target:e,...o}}catch(t){let n=t instanceof Error?t.message:String(t);return console.warn(`[sourcedTextures] ${e}: ${n}`),{target:e,applied:!1,failures:[n]}}}function Mr(e,t,n={},r={}){let i=er[nr(e,n)],a=[];for(let o of[`G`,`D`,`R`,`M`]){let s=i[o],c=t[o];if(!s||!c)continue;let l=typeof s==`string`?{set:s}:s,u=(o===`M`?n.mudRough??1:1)*(l.roughMul??1);a.push(jr(`terrain ${e}/${o}`,l.set,c,{roughInAlpha:!0,roughMul:u,tint:tr(l,n.sourcedTint?.[o]),desat:l.desat??0,lift:l.lift??0},r))}return Promise.all(a)}function Nr(e,t,n){let r=new E(e);return r.wrapS=r.wrapT=C,r.anisotropy=t,n&&(r.colorSpace=h),r}function Pr(e,t={},{worker:n=!1}={}){let r=er[nr(e,t)],i=new Map,a=[],o=new AbortController,s={worker:n,signal:o.signal};for(let e of[`G`,`D`,`R`,`M`]){let n=r[e];if(!n)continue;let o=typeof n==`string`?{set:n}:n,s={set:o.set,opts:{roughInAlpha:!0,roughMul:(o.roughMul??1)*(e===`M`?t.mudRough??1:1),tint:tr(o,t.sourcedTint?.[e]),desat:o.desat??0,lift:o.lift??0},images:null,composed:null,created:new WeakSet};i.set(e,s),a.push(Tr(o.set).then(e=>{s.images=e},()=>{}))}return{ready:Promise.all(a).then(()=>{}),...n?{async prepareLayer(e){let t=i.get(e);if(t?.images&&!o.signal.aborted)try{let e=await kr(t.set,t.images,t.opts,o.signal);o.signal.aborted||(t.composed=e)}catch{}}}:{},tryCreateLayer(e,t){let r=i.get(e);if(!r?.images||o.signal.aborted)return null;let a;try{a=n?r.composed:Er(r.set,r.images,r.opts)}catch{return null}if(!a||n&&a.albedo.width!==Math.min(r.images.color.width,W(1024)))return null;let s={albedo:Nr(a.albedo,t,!0),normal:Nr(a.normal,t,!1)};return r.created.add(s),s},apply(n){let r={},a=[];for(let t of[`G`,`D`,`R`,`M`]){let s=n[t],c=i.get(t);if(!o.signal.aborted&&s&&c?.images&&c.created.has(s)){let n=`terrain ${e}/${t}`,r=c.images.failures;r.length&&console.warn(`[sourcedTextures] ${n}: ${r.join(`; `)}`),a.push({target:n,applied:!0,failures:r})}else s&&(r[t]=s)}return Mr(e,r,t,s).then(e=>[...a,...e].sort((e,t)=>`GDRM`.indexOf(e.target.slice(-1))-`GDRM`.indexOf(t.target.slice(-1))))},cancel(){o.abort(`cancelled`);for(let e of i.values())e.composed=null}}}var Fr=new Set([`grass`,`dryGrass`,`dirt`,`sand`,`snow`,`cobble`]);function Ir(e){try{let t=e,n=t.getContext(`2d`,{willReadFrequently:!0});if(!n||!t.width||!t.height)return null;let r=n.getImageData(0,0,t.width,t.height).data,i=e=>{let t=e/255;return t<=.04045?t/12.92:u((t+.055)/1.055,2.4)},a=0,o=0,s=0,c=0;for(let e=0;e<r.length;e+=28)a+=i(r[e]),o+=i(r[e+1]),s+=i(r[e+2]),c++;return c>0&&a>0&&o>0&&s>0?[a/c,o/c,s/c]:null}catch{return null}}function Lr(e,t,n={},r={},i=null){let a=er[nr(t,n)].R,o=a==null?null:typeof a==`string`?{set:a}:a,s=o&&!Fr.has(o.set)?o:{set:`rock`},c=s===o?tr(s,n.sourcedTint?.R):null;return jr(`boulders ${t}/stone`,s.set,{albedo:e.albedo,normal:e.normal},{roughInAlpha:!1,tint:c,desat:s.desat??0,lift:s.lift??0},r).then(t=>{if(t.applied&&i){let t=Ir(e.albedo.image);t&&i(t)}return[t]})}var Rr={plaster:{tint:[.82,.71,.59],desat:.2},roof:{tint:[.62,.55,.52],desat:.44,lift:.018},wood:{tint:[.64,.54,.43],desat:.18},stone:{tint:[.94,.76,.62],desat:.18}},zr={urban:{plaster:{tint:[.94,.86,.74],desat:.16}},ruinspires:{plaster:{tint:[.72,.62,.52],desat:.22},wood:{tint:[.62,.54,.44],desat:.24}},blackglass:{plaster:{tint:[.67,.59,.5],desat:.24},roof:{tint:[.56,.5,.47],desat:.36},wood:{tint:[.57,.5,.42],desat:.24},stone:{tint:[.72,.58,.47],desat:.16}},skybridge:{plaster:{tint:[.91,.75,.59],desat:.12},roof:{tint:[.72,.58,.5],desat:.22},wood:[.73,.61,.46],stone:[.94,.73,.54]},desert:{plaster:[1.08,.92,.7],wood:[1.05,.95,.8]},winter:{roof:{tint:[.96,1.02,1.14],desat:.62,lift:.1}},coastal:{plaster:[1.04,1.02,.96],wood:{tint:[.82,.83,.84],desat:.3}},autumn:{plaster:[1.02,.97,.88],wood:[.94,.86,.74]},orchard:{plaster:[1.02,.97,.88],wood:[.94,.86,.74],roof:{tint:[.48,.53,.57],desat:.9,lift:.015}},steppe:{plaster:[1.06,1,.86],wood:[1,.92,.78]},railyard:{plaster:{tint:[.84,.83,.8],desat:.25},roof:{tint:[.88,.9,.94],desat:.6,lift:.05},wood:{tint:[.78,.76,.72],desat:.2},stone:{tint:[1.1,.98,.88],desat:.1}},frontier:{plaster:[1,.96,.86],wood:[.92,.84,.7]},fjord:{plaster:[1.03,1.04,1.02],roof:{tint:[.77,.84,.91],desat:.48,lift:.02},wood:{tint:[.72,.76,.78],desat:.38}},delta:{plaster:[1.04,.96,.78],wood:[.8,.7,.53]},badlands:{plaster:[1.08,.79,.58],wood:[.83,.69,.52]},monsoon:{plaster:[.78,.81,.72],wood:[.67,.66,.54]},alpine:{roof:{tint:[.94,1.01,1.14],desat:.68,lift:.11}},caldera:{plaster:{tint:[.65,.53,.42],desat:.26},roof:{tint:[.52,.43,.4],desat:.42},wood:[.57,.47,.36],stone:[.71,.55,.42]},foundry:Rr,ironworks:{...Rr,stone:{tint:[.8,.75,.7],desat:.34}}};function Br(e,t={}){return t.sourcedPalette??e}function Vr(e,t){return Object.hasOwn(zr,e)?zr[e][t]??null:null}function Hr(e){return e===`urban`||e===`railyard`||e===`foundry`||e===`caldera`||e===`ruinspires`||e===`blackglass`||e===`skybridge`}function Ur(e,t,n={},r={}){let i=Br(t,n),a={plaster:`plaster`,roof:`roof`,wood:`wood`};Hr(t)&&e.stone&&(a.stone=`brick`),(t===`urban`||t===`ruinspires`)&&delete a.roof;let o=[];for(let[n,s]of Object.entries(a)){let a=n,c=e[a];if(!c||!s)continue;let l=Vr(i,a),u=l===null?{tint:null}:Yn(l)?{tint:l}:l;o.push(jr(`building ${t}/${n}`,s,c,{roughInAlpha:!1,...u},r,Jn))}return Promise.all(o)}var Wr=null;function Gr(e){Wr=e}function Kr(){if(!Wr)throw Error(`terrain meshes need the horizon ring: import src/world/maps/horizon.ts before building them`);return Wr}var qr=new Map,Jr=(e,t)=>`${e}|${t}`;function Yr(e){e?qr.set(Jr(e.request.mapId,e.request.terrainVariant===`assault-trenches`),e):qr.clear()}function Xr(e){let t=Jr(e.request.mapId,e.request.terrainVariant===`assault-trenches`);qr.get(t)===e&&qr.delete(t)}function Zr(e){return e?qr.get(Jr(e.id,!!e.assaultTrenches))??null:null}var Qr=new Map,$r=(e,t)=>`${e}|${t}`;function ei(e){e?Qr.set($r(e.request.mapId,e.request.terrainVariant===`assault-trenches`),e):Qr.clear()}function ti(e){let t=$r(e.request.mapId,e.request.terrainVariant===`assault-trenches`);Qr.get(t)===e&&Qr.delete(t)}function ni(e){return e?Qr.get($r(e.id,!!e.assaultTrenches))??null:null}var ri=Object.freeze({kind:`coast`,depthM:.72,color:1921638,opacity:.72,roughness:.24,shallowColor:4033158,foam:.85,flowX:.012,flowZ:.008,shoreColor:6322032,waveScale:.064,waveStrength:1.6}),ii=Object.freeze({kind:`lake`,depthM:.58,color:2049091,opacity:.7,roughness:.28,shallowColor:5212786,foam:.35,flowX:.004,flowZ:.003,shoreColor:6320220,waveScale:.052,waveStrength:.8}),ai=Object.freeze({kind:`river`,depthM:.64,color:2771520,opacity:.72,roughness:.34,shallowColor:7047768,foam:.45,flowX:.016,flowZ:.005,shoreColor:7104848,waveScale:.072,waveStrength:.9}),oi=Object.freeze({kind:`marsh`,depthM:.43,color:3619365,opacity:.74,roughness:.46,shallowColor:6975294,foam:.15,flowX:.002,flowZ:.003,shoreColor:6906692,waveScale:.043,waveStrength:.5}),si=Object.freeze({...oi,color:2046005,opacity:.73,roughness:.4,shoreColor:6713693,waveScale:.048,waveStrength:.6}),ci=Object.freeze({...ri,color:1324360,opacity:.76,roughness:.22,shallowColor:4161414,foam:.7,shoreColor:6059132,flowX:.009,flowZ:.006,waveScale:.057,waveStrength:1}),li=Object.freeze({...ri,color:2246735,opacity:.74,roughness:.34,shallowColor:5934984,foam:1,shoreColor:7566689,waveScale:.07,waveStrength:1.2}),ui=Object.freeze({...ii,color:1522253,opacity:.75,roughness:.22,shallowColor:4161666,foam:.3,shoreColor:5860973,waveScale:.046,waveStrength:.7}),di=Object.freeze({...ii,color:1595982,opacity:.7,roughness:.26,shallowColor:6270872,foam:.25,shoreColor:8550232,waveScale:.058,waveStrength:.75}),fi=Object.freeze({...ai,color:4276530,opacity:.75,roughness:.43,shoreColor:7562829,flowX:.013,flowZ:.007,waveScale:.063,waveStrength:.52}),pi=Object.freeze({...ai,color:3683616,opacity:.73,roughness:.42,shallowColor:5984822,shoreColor:6969661,flowX:.01,flowZ:.004,waveScale:.052,waveStrength:.44}),mi=Object.freeze({...ii,color:2785166,opacity:.68,roughness:.2,shallowColor:9425616,foam:.3,shoreColor:9083539,waveScale:.046,waveStrength:.6}),hi=Object.freeze({...ii,color:2836055,opacity:.74,roughness:.18,shallowColor:8232368,foam:.2,shoreColor:8358800,waveScale:.04,waveStrength:.45}),gi=Object.freeze({...ii,color:2312255,shallowColor:6263920,shoreColor:6254424}),_i=Object.freeze({...ai,color:4147763,opacity:.74,roughness:.36,shallowColor:5921334,foam:.15,shoreColor:7827276,flowX:.018,flowZ:.006,waveScale:.068,waveStrength:.8}),vi=Object.freeze({...oi,color:2828826,opacity:.78,roughness:.4,shallowColor:5920561,foam:.12,shoreColor:6183486,waveScale:.04,waveStrength:.45}),yi=Object.freeze({...si,color:2375738,shallowColor:6261358,roughness:.36,waveScale:.044,waveStrength:.5}),bi=Object.freeze({...ii,color:2898492,opacity:.78,roughness:.3,shallowColor:5664876,foam:.15,shoreColor:6580838,waveScale:.05,waveStrength:.5}),xi=Object.freeze({...ii,color:3816761,opacity:.8,roughness:.28,shallowColor:7303528,foam:.1,shoreColor:6118228,waveScale:.044,waveStrength:.4}),Si=Object.freeze({...ii,color:4865578,opacity:.9,roughness:.52,shallowColor:7298622,foam:.08,shoreColor:6183500,flowX:.01,flowZ:.002,waveScale:.05,waveStrength:.45}),Ci=Object.freeze({...ii,color:1985119,opacity:.72,roughness:.2,shallowColor:6266288,foam:.3,shoreColor:7175552,waveScale:.048,waveStrength:.65}),wi=Object.freeze({...oi,color:4867637,opacity:.8,roughness:.48,shallowColor:8221776,foam:.1,shoreColor:8023117,waveScale:.04,waveStrength:.35}),Ti=Object.freeze({...di,color:1994596,shallowColor:8376509,opacity:.66,roughness:.22}),Ei=Object.freeze({...fi,color:5065262,shallowColor:5919283,opacity:.78,foam:.12}),Di=Object.freeze({...ri,color:2049618,shallowColor:5799282,seaTurquoise:.12,seaDeepBlue:.4,seaSkyGrade:.5});function Oi(e){switch(e){case`fjord`:return ci;case`saltwind`:return li;case`coastal`:return Di;case`reservoir`:return ui;case`oasis`:return Ti;case`monsoon`:return Ei;case`autumn`:return pi;case`mangrove`:return vi;case`polders`:return yi;case`delta`:return _i;case`alpine`:return mi;case`winter`:case`whiteout`:return hi;case`verdant`:case`orchard`:case`longleaf`:case`frontier`:return gi;case`urban`:case`railyard`:case`foundry`:case`ruinspires`:case`airfield`:return bi;case`caldera`:return xi;case`blackglass`:return Si;case`skybridge`:case`titan_gorge`:return Ci;case`badlands`:case`copper_mesa`:return wi;default:return ii}}function ki(e,t){let n=Math.max(0,Math.min(1,e));return t*n*n*(3-2*n)}var Ai=.12;function ji(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Mi(n){return .5-t(e(1-2*Math.min(1,Math.max(0,n)))/3)}function Ni(e,t,n){return e+(t-e)*Mi(1-n)}function Pi(e,t,n){return e-ki(n,t)+Ai*(1-n)}function Fi(e,t,n){if(!(n<4))return t;let r=Math.min(Ai,e+Ai-t);return r>0?t+r*(1-ji(0,4,Math.max(0,n))):t}function Ii(e,t,n){return ji(t,n,e)}var Li=.94,Ri=.01,zi=.45;function Bi(e,t,n=Li){let r=t.x-e.x,i=t.z-e.z,s=a(r,i);if(s>(e.r+t.r)*n)return!1;let c=o(i,r);return s<=(Ce(e,c)+Ce(t,c+Math.PI))*n}function Vi(e,t=1.5){let n=[],r=new Uint8Array(e.length);for(let i=0;i<e.length;i++){if(r[i])continue;let a=[i];r[i]=1;for(let n=0;n<a.length;n++)for(let i=0;i<e.length;i++)!r[i]&&Bi(e[a[n]],e[i],t)&&(r[i]=1,a.push(i));n.push(a)}return n}function Hi(e,t){for(let n of Vi(e,1)){let r=1/0,i;for(let a of n){let n=e[a].level;if(!Number.isFinite(t[a]))throw RangeError(`Liquid lake levels must be finite`);if(r=Math.min(r,t[a]),n!==void 0){if(!Number.isFinite(n))throw RangeError(`Authored liquid lake levels must be finite`);if(i!==void 0&&Math.abs(i-n)>1e-9)throw RangeError(`Overlapping liquid lakes require one authored waterline`);i=n}}let a=i??r;for(let e of n)t[e]=a}}function Ui(e){e.sort((e,t)=>e-t);let t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])*.5}function Wi(e,n,r,i){let a=0,c=0,l=0,u=[],d=[];for(let t of e){let e=n[t];a+=e.x,c+=e.z,l=Math.max(l,e.r),u.push(i(e.x,e.z)),e.level!==void 0&&d.push(e.level);for(let t of r)Bi(e,t)&&d.push(t.level)}if(a/=e.length,c/=e.length,d.length)return[Ui(d),0,0];let f=0,p=0,m=0;for(let t of e){let e=n[t].x-a,r=n[t].z-c;f+=e*e,p+=e*r,m+=r*r}let h=.5*o(2*p,f-m),g=s(h),_=t(h),v=1/0,y=-1/0,b=0,x=0,S=Ui(u.slice());for(let t=0;t<e.length;t++){let r=n[e[t]],i=(r.x-a)*g+(r.z-c)*_;v=Math.min(v,i),y=Math.max(y,i),b+=i*(u[t]-S),x+=i*i}let C=e.length>=3&&y-v>l*3?Math.max(-.01,Math.min(Ri,b/Math.max(1,x))):0,w=g*C,T=_*C;if(e.length>1)return[S-w*a-T*c,w,T];let E=n[e[0]],D=S;for(let e=0;e<12;e++){let n=e*Math.PI/6,r=Ce(E,n)*Li;D=Math.min(D,i(E.x+s(n)*r,E.z+t(n)*r))}return[D-Math.min(.25,Math.max(.08,(E.dip??2.6)*.1)),0,0]}function Gi(e,n,r,i,a){let o=0;for(let c=0;c<12;c++){let l=c*Math.PI/6,u=Ce(e,l);for(let c of[Li,1.32,1.8]){let d=e.x+s(l)*u*c,f=e.z+t(l)*u*c;o=Math.max(o,Math.abs(a(d,f)-(n+r*d+i*f)))}}let c=o*2/zi;return Math.max(1.32,Li+c/Math.max(1,Oe(e)))}function Ki(e,t){let n=new Float64Array(e.length);for(let r=0;r<e.length;r++)n[r]=e[r].bankBand??Gi(e[r],e[r].level,0,0,t);return n}function qi(e,t,n=[]){let r=new Float64Array(e.length*4);for(let i of Vi(e)){let[a,o,s]=Wi(i,e,n,t);for(let n of i){let i=e[n],c=n*4;r[c]=a,r[c+1]=o,r[c+2]=s,r[c+3]=Gi(i,a,o,s,t)}}return r}function Ji(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Yi(e,t,n,r){let i=Ji(t,.94,e);if(r&&n>0){let t=Ji(1.32,.94,e);i+=(t-i)*n}return i}function Xi(e,t,n,r,i,a,s,c,l,u=null,d=null){let f=0,p=0,m=0,h=0,g=0,_=0,v=1,y=1/0,b=0,x=r&&n!==null;l.wetness=0;let S=u?u.length:e.length;for(let r=0;r<S;r++){let S=u?u[r]:r,C=n?n[S]:1.32,w=Ee(e[S],i,a,C);if(n&&l.wetness<1&&w<.96&&(l.wetness=Math.max(l.wetness,De(w,!0))),d&&n&&Number.isFinite(w)){let n=e[S],r=Ce(n,o(a-n.z,i-n.x)),s=n.shelfM===void 0?.8:Math.min(.94,1-n.shelfM/Math.max(1,r)),c=Ii(De(w,!0,s),d.rampStart,d.rampEnd);if(c>g)g=c,_=t[S];else if(c===0){let e=Math.max(0,(w-Ni(s,.96,d.rampStart))*r);e<4&&e<y&&(y=e,b=t[S])}}if(!(w<C))continue;let T=Yi(w,C,c,n!==null);if(!x){s+=(t[S]-s)*T,v*=1-T;continue}if(T===1){m+=t[S],h++;continue}if(T===0)continue;let E=T/(1-T);f+=E,p+=t[S]*E}l.height=x?h>0?m/h:(s+p)/(1+f):s,d&&(l.bedLevel=_,l.bedCoverage=g,l.shoreBeyondM=y,l.shoreLevel=b,l.liftWeight=x?h>0?1:f/(1+f):1-v)}var Zi=9,Qi=16;function $i(e,t,n=1.32){if(e.length<Zi)return null;let r=e.map((e,r)=>e.r*Math.max(n,t?t[r]??0:0)+.5),i=1/0,a=-1/0,o=1/0,s=-1/0;e.forEach((e,t)=>{i=Math.min(i,e.x-r[t]),a=Math.max(a,e.x+r[t]),o=Math.min(o,e.z-r[t]),s=Math.max(s,e.z+r[t])});let c=Math.max(1,Math.ceil((a-i)/Qi)),l=Math.max(1,Math.ceil((s-o)/Qi)),u=Array.from({length:c*l},()=>[]);return e.forEach((e,t)=>{let n=Math.max(0,Math.floor((e.x-r[t]-i)/Qi)),a=Math.min(c-1,Math.floor((e.x+r[t]-i)/Qi)),s=Math.max(0,Math.floor((e.z-r[t]-o)/Qi)),d=Math.min(l-1,Math.floor((e.z+r[t]-o)/Qi));for(let e=s;e<=d;e++)for(let r=n;r<=a;r++)u[e*c+r].push(t)}),{x0:i,z0:o,cell:Qi,nx:c,nz:l,cells:u.map(e=>Int32Array.from(e)),empty:new Int32Array}}function ea(e,t,n){let r=Math.floor((t-e.x0)/e.cell),i=Math.floor((n-e.z0)/e.cell);return r<0||i<0||r>=e.nx||i>=e.nz?e.empty:e.cells[i*e.nx+r]}function ta(e,t,n,r){let i=16/n,a=n*.5,o=Math.max(0,Math.min(15,(e+a)*i|0));return(Math.max(0,Math.min(15,(t+a)*i|0))*16+o)*r}function na(e,t,n,r,i,a){let o=0;for(let s=0;s<r;s++){let r=t[n+s];for(;r;){let t=r&-r,n=s*32+31-Math.clz32(t);if(r^=t,o=Math.max(o,Te(e[n],i,a,!1)),o===1)return 1}}return o}function ra(e,t,n){if(e.length<=8)return null;let r=Math.ceil(e.length/32),i=new Uint32Array(256*r),a=n*.5,o=16/n,s=e=>Math.max(0,Math.min(15,Math.floor((e+a)*o)));for(let n=0;n<e.length;n++){let a=e[n],o=a.r*t[n*4+3],c=s(a.x-o),l=s(a.x+o),u=s(a.z-o),d=s(a.z+o);for(let e=u;e<=d;e++)for(let t=c;t<=l;t++)i[(e*16+t)*r+(n>>>5)]|=1<<(n&31)}return i}function ia(e,t){let n=[];if(!e.stock?.length)return n;let r=[],i=0;for(let t=1;t<e.path.length;t++){let[n,a]=e.path[t-1],[o,s]=e.path[t],c=ha(o-n,s-a);c>0&&(r.push({ax:n,az:a,ux:(o-n)/c,uz:(s-a)/c,from:i,run:c}),i+=c)}let a=e=>{let t=r.find(t=>e<=t.from+t.run)??r[r.length-1],n=e-t.from;return{x:t.ax+t.ux*n,z:t.az+t.uz*n,ux:t.ux,uz:t.uz}};for(let r of e.stock){let e=r.atM;for(let i of r.kinds){let o=t[i];if(!(o>0))throw Error(`railStockPlacements: unknown rolling stock ${i}`);let s=a(e+o/2);n.push({kind:i,x:s.x,z:s.z,ux:r.facingBack?-s.ux:s.ux,uz:r.facingBack?-s.uz:s.uz}),e+=o}}return n}function aa(e){let t=e.coalStage;if(!t)return[];let n=t.offsetM??6.4,r=[],i=0;for(let a=1;a<e.path.length;a++){let[o,s]=e.path[a-1],[c,l]=e.path[a],u=ha(c-o,l-s);if(!(u>0))continue;let d=(c-o)/u,f=(l-s)/u;for(let e=Math.ceil(Math.max(0,t.fromM-i)/7)*7;e<=u&&i+e<=t.toM;e+=7)i+e<t.fromM||r.push({x:o+d*e-f*n*t.side,z:s+f*e+d*n*t.side,ux:d,uz:f});i+=u}return r}var oa=1.44,sa=3.6,ca=.015,la=1.6,ua=20,da=sa-3/2,fa=1/3,pa=.45,ma=.5;function ha(e,t){return e===0?Math.abs(t):t===0?Math.abs(e):a(e,t)}function ga(e,t=10,n=!1){let r=[];for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=c-o,d=ha(l,u);if(!(d>0))continue;let f=l/d,p=u/d,m=Math.max(1,Math.round(d/t)),h=n?d/m:t;for(let e=0;e<m;e++){let t=e*h,i=n&&e===m-1?d:Math.min(d,t+h);r.push({ax:a+f*t,az:o+p*t,bx:a+f*i,bz:o+p*i})}}return r}function _a(e,t,n,r,i,a,o){let s=o>0?((e-n)*i+(t-r)*a)/o:0;s=s<0?0:s>1?1:s;let c=n+i*s-e,l=r+a*s-t;return c*c+l*l}function va(e,t=sa){return Sa(e?.filter(e=>e.berth!==`clearance`),t)}function ya(e){let t=e?.filter(e=>e.berth===`clearance`)??[];for(let e of t)if(e.cutting)throw Error(`a clearance rail spur takes no cutting`);let n=Sa(t,sa);return n?{_railBerth:n}:{}}function ba(e,n,r,i){if(e(n,r))return!0;for(let a=0;a<16;a++){let o=a*Math.PI/8;if(e(n+s(o)*i,r+t(o)*i))return!0}return!1}function xa(e){let t=[];for(let n of e??[])if(n.berth===`clearance`)for(let e=1;e<n.path.length;e++){let[r,i]=n.path[e-1],[o,s]=n.path[e],c=a(o-r,s-i);c>0&&t.push({x:(r+o)/2,z:(i+s)/2,halfWidth:sa,halfLength:c/2+sa,cos:(s-i)/c,sin:(o-r)/c})}return t}function Sa(e,t){if(!e?.length)return null;let n=[];for(let t of e){let e=t.path;for(let t=1;t<e.length;t++){let r=e[t-1][0],i=e[t-1][1],a=e[t][0]-r,o=e[t][1]-i;n.push(r,i,a,o,a*a+o*o)}}if(n.length===0)return null;let r=Float64Array.from(n),i=t*t;return(e,t)=>{for(let n=0;n<r.length;n+=5)if(_a(e,t,r[n],r[n+1],r[n+2],r[n+3],r[n+4])<=i)return!0;return!1}}function Ca(e,t,n){let r=(n-e)/(t-e),i=r<0?0:r>1?1:r;return i*i*(3-2*i)}function wa(e){if(!e?.length)return null;let t=[];for(let n of e){let e=n.cutting;if(!e)continue;let r=n.path;if(r.length<2)throw Error(`a rail cutting needs a spur path of two or more points`);let[i,a]=r[r.length-2],[o,s]=r[r.length-1],c=o-i,l=s-a,u=ha(c,l);if(!(u>0))throw Error(`a rail cutting needs a last edge with length`);let d=c/u,f=l/u,[p,m]=e.from,h=Math.abs((p-i)*-f+(m-a)*d),g=(o-p)*d+(s-m)*f;if(h>.01||g<0||g>u+.01)throw Error(`rail cutting portal ${p},${m} is not on the spur's last edge`);let _=p+d*g,v=m+f*g;t.push({px:p,pz:m,ux:d,uz:f,endAlong:g,ex:_,ez:v,grade:e.grade??.024,halfFloor:e.halfFloor??4,batter:e.batter??.7})}return t.length?t:null}function Ta(e,t,n,r=null){let i=n-e.endAlong;if(i<=0||!r)return t+e.grade*n;let a=Math.min(r.ys.length-1.0001,i/20),o=Math.floor(a),s=a-o;return r.ys[o]+(r.ys[o+1]-r.ys[o])*s}function Ea(e,t,n){let r=new Float64Array(46),i=new Float64Array(46);for(let t=0;t<=45;t++)r[t]=n(e.ex+e.ux*t*20,e.ez+e.uz*t*20);i[0]=t+e.grade*e.endAlong;let a=20*ca;for(let e=1;e<=45;e++){let t=0,n=0;for(let i=Math.max(1,e-2);i<=Math.min(45,e+2);i++)t+=r[i],n++;i[e]=Math.min(i[e-1]+a,Math.max(i[e-1]-a,t/n))}return{ys:i}}var Da={along:0,lateral:0,halfFloor:0,batter:1};function Oa(e,t,n){let r=t-e.px,i=n-e.pz,a=r*e.ux+i*e.uz;if(a<=-12||a>=e.endAlong+900)return null;let o=Da;if(o.along=a,o.lateral=Math.abs(r*-e.uz+i*e.ux),o.halfFloor=e.halfFloor,o.batter=e.batter,a>e.endAlong){let t=Ca(0,30,a-e.endAlong);o.halfFloor+=(Math.max(e.halfFloor,12)-e.halfFloor)*t,o.batter+=(Math.max(e.batter,la)-e.batter)*t}return o}function ka(e,t,n,r,i,a=null){for(let o=0;o<e.length;o++){let s=e[o],c=Oa(s,n,r);if(c===null)continue;let{along:l,lateral:u,halfFloor:d,batter:f}=c,p=l-s.endAlong,m=Ca(-12,0,l);if(p>0&&(m*=1-Ca(558,900,p)),m<=0)continue;let h=Ta(s,t[o],l,a?.[o]??null),g;if(i<h){let e=i+(h-i)*(1-Ca(d,d+2,u));g=p>0?e+(Math.max(i,h-Math.max(0,u-d)/la)-e)*Ca(0,ua,p):e}else{let e=h+(u>d?(u-d)/f:0);g=i>e?e:i}i+=(g-i)*m}return i}function Aa(e,t,n,r,i,a=null){let o=0;for(let s=0;s<e.length;s++){let c=e[s],l=Oa(c,n,r);if(l===null||l.along<=0)continue;let{along:u,lateral:d,halfFloor:f,batter:p}=l,m=i(n,r)-Ta(c,t[s],u,a?.[s]??null),h=f+(m>0?m*p:u>c.endAlong?-m*la:0);if(d>=h+30)continue;let g=1-Ca(h,h+30,d);g>o&&(o=g)}return o}function ja(e,t,n,r,i,a,o=null){for(let s=0;s<e.length;s++){let c=e[s],l=Oa(c,n,r);if(l===null)continue;let{along:u,lateral:d,halfFloor:f,batter:p}=l;if(u>0&&d<=f+da)return!0;if(d>f+2+a*Math.max(p,u>c.endAlong?1.6:0))continue;let m=i(n,r);if(Math.abs(m-ka(e,t,n,r,m,o))>.05)return!0}return!1}function Ma(e,t,n,r,i,a,o=null){let s=0;for(let c=0;c<e.length;c++){let l=e[c],u=Oa(l,n,r);if(u===null||u.along<=0)continue;let{along:d,lateral:f,halfFloor:p,batter:m}=u;if(f<=p+da)return 0;if(f>p+2+a*m)continue;let h=i(n,r)-Ta(l,t[c],d,o?.[c]??null);if(h<=.05)continue;let g=(f-p)/m;if(g>=h-.05)continue;let _=g/h;if(_<=.3333333333333333)continue;let v=pa*(_-fa)/.6666666666666667;v>s&&(s=v)}return s}var Na=new Float64Array(2),Pa=new Uint32Array(Na.buffer);function Fa(e,t,n){if(e<=0)return!1;Na[0]=t,Na[1]=n;let r=(Pa[0]^Math.imul(Pa[1],2654435761)^Math.imul(Pa[2],2246822507)^Math.imul(Pa[3],3266489909))>>>0;return r=Math.imul(r^r>>>16,73244475),r=Math.imul(r^r>>>16,73244475),r=(r^r>>>16)>>>0,r/4294967296<e}function Ia(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function La(e,t,n,r){let i=3.85+t+n,a=Math.max(.55,r),o=1-Ia(i-a,i+a,e),s=1-Ia(.25,.95,e+t*.12);return o*(1-.66*Math.min(1,.6/r)*s)}function Ra(e,t=1024){return t/Math.max(1,e)<=2.5?2.4:0}var za=Object.freeze({asphalt:1,cobble:2,patched:3,dirt:4,clinker:5,concrete:6,brick:7}),Ba=Object.freeze({urban:Object.freeze({street:`patched`,townStreet:`cobble`,square:`cobble`,setts:`fan`,kerbs:!0,gutterM:.36,patches:1,cracks:1,covers:1,puddles:.6,markings:1,tone:.92,squareTone:1.4,squareJoint:.55,squareArc:[3.6,2.4]}),ruinspires:Object.freeze({street:`patched`,square:`cobble`,kerbs:!0,gutterM:.24,patches:1.3,cracks:1.3,covers:1,puddles:.15,markings:1,holeFills:1}),blackglass:Object.freeze({street:`asphalt`,square:`cobble`,kerbs:!0,gutterM:.24,patches:.6,cracks:.8,covers:.6,puddles:.5,tone:.85}),foundry:Object.freeze({street:`cobble`,square:`cobble`,townOnly:!0,tone:.62}),monsoon:Object.freeze({tone:.7,patches:.6,cracks:.3,covers:0}),cliffbridge:Object.freeze({street:`cobble`,square:`cobble`,townOnly:!0,tone:1.1})}),Va=Object.freeze({polders:Object.freeze([`clinker`,`clinker`,`clinker`,`clinker`,`clinker`]),delta:Object.freeze([`brick`,`brick`,null,null,`brick`]),blackglass:Object.freeze([null,null,null,`cobble`,null,null]),monsoon:Object.freeze([null,`asphalt`,null,null,null])}),Ha=Object.freeze({relief:0,stones:0,potholes:0,treads:0,washboard:0,toneFloor:0,laneTone:1,windrow:0}),Ua=Object.freeze({vegetated:Object.freeze({relief:1,stones:.55,potholes:.8,treads:1,washboard:0,toneFloor:.92,laneTone:.55,windrow:.5}),arid:Object.freeze({relief:1,stones:.9,potholes:.35,treads:1,washboard:.8,toneFloor:.92,laneTone:.5,windrow:1}),snow:Object.freeze({relief:.8,stones:0,potholes:0,treads:1,washboard:0,toneFloor:0,laneTone:.7,windrow:0})}),Wa=Object.freeze({...Object.fromEntries([`verdant`,`frontier`,`winter`,`saltwind`,`reservoir`,`railyard`,`coastal`,`desert`,`fjord`].map(e=>[e,Ha])),moon:Object.freeze({potholes:0,washboard:0}),mars:Object.freeze({potholes:0})});function Ga(e,t,n){let r={...Ua[t],...n??{},...Wa[e]??{}};return{a:[r.relief,r.stones,r.potholes,r.treads],b:[r.washboard,r.toneFloor,r.laneTone,r.windrow]}}function Ka(e,t){if(!e)return{cls:[0,0,0,0],wear:[1,1,1,0],town:[0,0,0,0],extra:[1,0,0,0],square:[1,0,0,0]};let n=e.street?za[e.street]:0;return{cls:[n,e.square===`print`?0:e.square?za[e.square]:n,+(e.setts===`fan`),e.kerbs?Math.max(0,e.gutterM??0):0],wear:[e.patches??1,e.cracks??1,e.covers??1,e.puddles??0],town:e.kerbs?[(t.x0+t.x1)/2,(t.z0+t.z1)/2,(t.x1-t.x0)/2,(t.z1-t.z0)/2]:[0,0,0,0],extra:[e.tone??1,e.kerbs&&e.townStreet?za[e.townStreet]:0,e.markings??0,e.holeFills??0],square:[e.squareTone??1,e.squareJoint??0,e.squareArc?.[0]??0,e.squareArc?.[1]??0]}}function qa(e){return e===`desert`||e===`badlands`||e===`moon`||e===`copper_mesa`||e===`mars`?`sand`:e===`winter`||e===`alpine`?`snow`:e===`coastal`?`shore`:`earth`}function Ja(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ya(e,t,n,r,i){if(e===`earth`||t<14)return 0;if(e===`snow`)return n>0?0:3;let a=Ja(r,i,n);return a>.02?0:e===`sand`||Ja(.02,r,n)*(1-a)>.5?2:0}function Xa(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Za(e,t,n){if(e!==`fjord`)return;let r=t[1],i=t[2],a=r.length-1,o=i.length-1;if(r[a][1]!==512||i[o][1]!==512||Math.abs(r[a][0]-i[o][0])>=14)throw Error(`Fjord northern grade ownership changed`);to(t,n)}function Qa(e,t,n){for(let r of e)if(r[0]===t&&r[1]===n)return!0;return!1}function $a(e,t,n){if(e!==`copper_mesa`)return;let r=t[1],i=t[2],a=r?.[r.length-1],o=i?.[i.length-1];if(!a||!o||a[1]!==512||o[1]!==512||!Qa(r,-72,462)||!Qa(i,4,458)||Math.abs(a[0]-(-72+4900/178))>1e-9||Math.abs(o[0]-(4+2592/268))>1e-9)throw Error(`Copper northern grade ownership changed`);to(t,n)}function eo(e,t,n){if(e!==`polders`)return;let r=t[2],i=t[3];if(r?.[r.length-1]?.[1]!==512||i?.[i.length-1]?.[1]!==512||!Qa(r,320,458)||!Qa(i,376,456))throw Error(`Polders northern grade ownership changed`);to(t,n,2,3)}function to(e,t,n=1,r=2){let i=e[n],a=e[r],o=t[n],s=t[r],c=i.length-1,l=a.length-1,u=(o[c]-o[c-1])/(i[c][1]-i[c-1][1]),d=(s[l]-s[l-1])/(a[l][1]-a[l-1][1]),f=Math.max(-.12,Math.min(.12,(u+d)*.5)),p=(o[c]+s[l])*.5;for(let i=n;i<=r;i++){let n=e[i],r=t[i];for(let e=0;e<n.length;e++){let t=n[e][1];if(t<=398)continue;let i=p+(t-512)*f;r[e]=t>=430?i:r[e]+(i-r[e])*Xa(398,430,t)}}}function no(e){return e===`alpine`||e===`reservoir`||e===`monsoon`||e===`blackglass`||e===`titan_gorge`||e===`skybridge`||e===`badlands`}function ro(e,t){let n=Math.min(Math.max(Math.abs(e[0]),Math.abs(e[1])),Math.max(Math.abs(t[0]),Math.abs(t[1]))),r=t[0]-e[0],i=t[1]-e[1];for(let t=-1;t<=1;t+=2){let a=(t*e[1]-e[0])/(r-t*i);a>0&&a<1&&(n=Math.min(n,Math.max(Math.abs(e[0]+r*a),Math.abs(e[1]+i*a))))}return n}function io(e,t,n){return(e[0]!==t[0]||e[1]!==t[1])&&Math.max(Math.abs(e[0]),Math.abs(e[1]))<n}function ao(e,t,n){let r=e.findIndex(e=>e[0]===t[0]&&e[1]===t[1]);if(r<0)throw Error(`Added boundary approach lost its authored anchor`);let i=n?1:-1,a=1/0;for(let t=r;t+i>=0&&t+i<e.length;t+=i)a=Math.min(a,ro(e[t],e[t+i]));return a}function oo(e,t,n,r,i){let a=xe[e];if(!a)return null;let o=i/2,s=e===`alpine`||e===`reservoir`,c=null;for(let e=0;e<n.length;e++)for(let i=0;i<2;i++){if(a[e+r][i]!==`boundary`)continue;let l=n[e],u=t[e+r],d=i?l[l.length-1]:l[0];if(!io(d,i?u[u.length-1]:u[0],o))continue;let f=s?ao(u,d,i)-32:o-82;c=Math.min(c??f,f)}return c}function so(e,t,n,r,i,o,s,c){let l=n/2,u=n/(t-1),d=r[0]-i[0],f=r[1]-i[1],p=a(d,f),m=d/p,h=f/p;if(!p)throw Error(`Degenerate road border corridor`);let g=c?0:6;for(let n=0;n<t;n++)for(let i=0;i<t;i++){let a=i*u-l,c=n*u-l,d=Math.max(Math.abs(a),Math.abs(c));if(d<=s+u)continue;let f=(a-r[0])*m+(c-r[1])*h,p=Math.abs((a-r[0])*h-(c-r[1])*m);if(f<=-32||p>=o)continue;let _=Xa(s+u,s+32,d)*Xa(-32,16,f)*(1-Xa(g,o,p)),v=n*t+i;e[v]=Math.max(e[v],_)}}function co(e,t,n,r,i,a,o,s){let c=xe[e],l=oo(e,t,n,r,s);if(l===null)return null;let u=s/2,d=e===`skybridge`?68:64,f=e===`badlands`?64:Math.min(no(e)?d:1/0,Math.max(32,6+Math.abs(i)*2.4));for(let i=0;i<n.length;i++)for(let d=0;d<2;d++){if(c[i+r][d]!==`boundary`)continue;let p=n[i],m=t[i+r],h=d?p[p.length-1]:p[0];io(h,d?m[m.length-1]:m[0],u)&&so(a,o,s,h,d?p[p.length-2]:p[1],f,l,e===`skybridge`)}return l}function lo(e,t,n){let r=0,i=-1;for(;r<n&&(i=t.indexOf(e[r]),!(i>=0));r++);let a=r-1;for(;a+1<n&&t[i+a+1-r]===e[a+1];)a++;for(let r=a+1;r<n;r++)if(t.includes(e[r]))throw Error(`Noncontiguous authored road stations`);return r===0&&a===n-1&&i===0&&t.length===n?null:{count:n,first:r,last:a,offset:i-r}}function uo(e,t,n=[]){let r=e.map((e,r)=>lo(e,t[r],n[r]??e.length));return r.some(Boolean)?r:void 0}function fo(e,t){return e.roadStations?.[t]?.count??e.roads[t].length}function po(e,t,n,r=0,i=1){let a=e.roadStations?.[t];if(a?.indices){if(!Number.isInteger(n)||!Number.isInteger(r)||!Number.isInteger(i)||r<0||i<0||n-r<0||n+i>=a.count)return-1;for(let e=n-r;e<=n+i;e++)if(a.indices[e]<0)return-1;return a.indices[n]}let o=a?.first??0,s=a?.last??e.roads[t].length-1;return n-r<o||n+i>s?-1:n+(a?.offset??0)}function mo(e){return e===`saltwind`||e===`whiteout`||e===`polders`||e===`copper_mesa`||e===`orchard`||e===`longleaf`||e===`oasis`||e===`urban`||e===`coastal`||e===`foundry`}var ho=24;function go(e){if(!e.length)return[];let t=[0],n=0;for(let r=1;r<e.length-1;r++)n+=a(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]),!(n+1e-8<ho)&&(t.push(r),n=0);return e.length>1&&t.push(e.length-1),t}function _o(e,t,n,r){return mo(e)?t.map((e,t)=>{let r=go(e).map(r=>n[t].indexOf(e[r])),i=r.findIndex(e=>e>=0),a=r.length-1;for(;a>=0&&r[a]<0;)a--;return{count:r.length,first:i<0?r.length:i,last:a,offset:0,indices:r}}):r}function vo(e,t){let n=e.roads[t];if(!e.roadStations?.[t]?.indices)return Array.from({length:Math.max(0,n.length-2)},(e,t)=>t+1);let r=[],i=fo(e,t);for(let a=1;a<i-1;a++){let i=po(e,t,a,1,1);i>0&&i<n.length-1&&r.push(i)}return r}var yo=3;function bo(e,t,n,r,i){if(!Number.isInteger(n)||n<1||e.length!==n*n*4||t.length!==n*n||e.buffer===t.buffer)throw Error(`Shore dirt requires separate, equally sized mask and scratch buffers`);if(!Number.isFinite(r)||r<=0||!Number.isFinite(i)||i<=0||i>1)throw Error(`Shore dirt requires finite metres and a positive normalized water onset`)}function xo(e,t,n,r,i){let a=n-r,o=i*Math.SQRT2,s=r>0?0:t-1;for(let c=s;c>=0&&c<t;c+=r){let s=n*t+c,l=c-r,u=e[s];if(l>=0&&l<t&&(u=Math.min(u,e[s-r]+i)),a>=0&&a<t){let n=a*t+c;u=Math.min(u,e[n]+i),c>0&&(u=Math.min(u,e[n-1]+o)),c+1<t&&(u=Math.min(u,e[n+1]+o))}e[s]=u}}function So(e,t){for(let n=0;n<t.length;n++){let r=n*4;if(e[r]!==0)continue;let i=Math.max(0,Math.min(1,(t[n]-yo)/7)),a=1-i*i*(3-2*i);e[r+3]=Math.max(e[r+3],a*255)}}function Co(e,t,n,r,i){bo(e,t,n,r,i);let a=Math.ceil(i*255),o=!1;for(let n=0;n<t.length;n++){let r=e[n*4+2]>=a;t[n]=r?0:1/0,o||=r}if(!o)return;let s=r/n;for(let e=0;e<n;e++)xo(t,n,e,1,s);for(let e=n-1;e>=0;e--)xo(t,n,e,-1,s);So(e,t)}function wo(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function To(e){if(e.boundary.length<3||e.boundary.length>24||!Number.isFinite(e.feather)||e.feather<4||e.feather>24||!Number.isFinite(e.strength)||e.strength<=0||e.strength>1)throw Error(`Worked ground requires 3–24 vertices, 4–24m feather and normalized strength`);for(let t=0;t<e.boundary.length;t++){let n=e.boundary[t],r=e.boundary[(t+1)%e.boundary.length];if(!n.every(Number.isFinite)||n[0]===r[0]&&n[1]===r[1])throw Error(`Worked ground boundary requires finite, distinct adjacent vertices`)}}function Eo(e,t,n){let r=!1,i=1/0;for(let a=0;a<e.boundary.length;a++){let o=e.boundary[a],s=e.boundary[(a+1)%e.boundary.length],c=s[0]-o[0],l=s[1]-o[1],u=Math.max(0,Math.min(1,((t-o[0])*c+(n-o[1])*l)/(c*c+l*l))),d=t-o[0]-u*c,f=n-o[1]-u*l;i=Math.min(i,d*d+f*f),o[1]>n!=s[1]>n&&t<o[0]+(n-o[1])*c/l&&(r=!r)}return Math.sqrt(i)*(r?-1:1)}function Do(e,t,n,r,i){let a=n/2,o=n/t,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let[e,t]of r.boundary)s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,t),u=Math.max(u,t);let d=r.feather+3,f=Math.max(0,Math.floor((s-d+a)/o)),p=Math.min(t-1,Math.ceil((c+d+a)/o)),m=Math.max(0,Math.floor((l-d+a)/o)),h=Math.min(t-1,Math.ceil((u+d+a)/o));for(let n=m;n<=h;n++)for(let s=f;s<=p;s++){let c=(n*t+s)*4;if(e[c]||e[c+2])continue;let l=(s+.5)*o-a,u=(n+.5)*o-a,f=Eo(r,l,u);if(f>=d)continue;let p=1-wo((f+i.noise(l*.047+12,u*.047-6)*3+r.feather*.25)/r.feather),m=wo((i.noise(l*.028-41,u*.028+19)+.12)/.78),h=p*r.strength*(1-m*.38);e[c+3]=Math.max(e[c+3],h*255)}}function Oo(e,t,n,r,i){if(!Number.isInteger(t)||t<=0||e.length!==t*t*4||!Number.isFinite(n)||n<=0||r.length>4)throw Error(`Worked ground requires a valid RGBA raster and at most four patches`);for(let e of r)To(e);for(let a of r)Do(e,t,n,a,i)}function ko(e,n,r,i,a,o=5,c=.9){if(!Number.isInteger(n)||n<=0||e.length!==n*n*4||!Number.isFinite(r)||r<=0||i.length>96)throw Error(`Yard wear requires a valid RGBA raster and at most 96 yards`);for(let l of i){if(![l.x,l.z,l.w,l.l,l.yawDeg].every(Number.isFinite)||l.w<2||l.l<2)throw Error(`Yard wear requires a finite box at least 2 m across`);let i=l.yawDeg*Math.PI/180,u=s(i),d=t(i),f=l.w/2,p=l.l/2,m={boundary:[[-f,-p],[f,-p],[f,p],[-f,p]].map(([e,t])=>[l.x+e*u+t*d,l.z-e*d+t*u]),feather:o,strength:c};To(m),Do(e,n,r,m,a)}}var Ao=Object.freeze({x:-78,z:20,rx:178,rz:214,depth:11,maximumCut:8});function jo(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Mo(e,t){return e>-256&&e<40&&t>-194&&t<234}function No(e){return Ao.depth*(.34*jo(.28,.39,e)+.33*jo(.52,.63,e)+.33*jo(.76,.89,e))}function Po(e,t,n,r,i){if(!Mo(e,t)||i<=24)return n;let o=a((e-Ao.x)/Ao.rx,(t-Ao.z)/Ao.rz);if(o>=1)return n;let s=a(e+66,t-32);if(s<=44)return n;let c=(1-jo(.84,1,o))*jo(24,44,i)*(1-jo(0,40,e))*jo(44,60,s),l=1-jo(.12,1,o),u=Ao.depth*(1-l*l*(3-2*l)),d=Math.max(-.22,Math.min(.22,(n-r-u)*.08));return n+(Math.max(n-Ao.maximumCut,Math.min(n,r+No(o)+d))-n)*c}function Fo(e,t,n){return Number.isFinite(e)&&e>=t&&e<=n}function Io(e){if(![`spur`,`glacial`,`terrace`].includes(e.kind))throw Error(`Unknown playable relief profile`);for(let t of[e.startX,e.startZ,e.endX,e.endZ])if(!Fo(t,-480,480))throw Error(`Playable relief axis outside authored bounds`);let t=e.endX-e.startX,n=e.endZ-e.startZ,r=a(t,n);if(!Fo(r,80,900))throw Error(`Playable relief axis length must be80–900m`);if(!Fo(e.leftWidthM,24,180)||!Fo(e.rightWidthM,24,180))throw Error(`Playable relief shoulder width must be24–180m`);if(!Fo(e.bendM,-r*.15,r*.15))throw Error(`Playable relief bend exceeds axis budget`);if(e.branchSide!==-1&&e.branchSide!==1)throw Error(`Playable relief branch side must be signed`);if(!Fo(e.notchAtFraction,.25,.75))throw Error(`Playable relief notch must remain inside its axis`);return{...e,axisX:t/r,axisZ:n/r,inverseLength:1/r,lengthM:r}}function Lo(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ro(e,t,n){let r=1-t*.42,i=(n<0?e.leftWidthM:e.rightWidthM)*r,a=1-Lo(.06,1,Math.abs(n)/i),o=e.branchSide<0?e.leftWidthM:e.rightWidthM,s=t+.5-e.notchAtFraction,c=e.branchSide*o*.7*Lo(.18,.78,s),l=(1-Lo(.08,1,Math.abs(n-c)/(o*.28)))*Lo(.14,.38,s)*(1-Lo(.7,.94,s));return a+(1-a)*l*.64}function zo(e,t,n){let r=n<0?e.leftWidthM:e.rightWidthM,i=1-Lo(.08,1,Math.abs(n)/r),a=(t-e.notchAtFraction)*e.lengthM-n*e.branchSide*.55,o=1-Lo(0,e.lengthM*.13,Math.abs(a));return i*i*(1-o*.46)}function Bo(e,t,n){let r=n<0?e.leftWidthM:e.rightWidthM,i=Math.abs(n)/r,a=(1-Lo(.6,1,i))*.38+(1-Lo(.12,.32,i))*.62,o=(t-e.notchAtFraction)*e.lengthM-n*e.branchSide*.85;return a*(1-(1-Lo(0,e.lengthM*.12,Math.abs(o)))*Lo(.02,.64,n*e.branchSide/r)*.76)}function Vo(e,t,n){let r=t-e.startX,i=n-e.startZ,a=(r*e.axisX+i*e.axisZ)*e.inverseLength;if(a<=0||a>=1)return 0;let o=-r*e.axisZ+i*e.axisX-e.bendM*4*a*(1-a),s=Lo(0,.16,a)*(1-Lo(.8,1,a));return e.kind===`spur`?s*Ro(e,a,o):e.kind===`glacial`?s*zo(e,a,o):s*Bo(e,a,o)}var Ho=2,Uo=8;function Wo(e,t,n,r,i,a){let o=1-i,s=i*i,c=s*i,l=o*o*o/6,u=(3*c-6*s+4)/6,d=(-3*c+3*s+3*i+1)/6,f=c/6;a[0]=l*e[0]+u*t[0]+d*n[0]+f*r[0],a[1]=l*e[1]+u*t[1]+d*n[1]+f*r[1]}function Go(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}var Ko=new WeakMap;function qo(e,t){let n=Ko.get(e)?.get(t);if(n)return n;let r=Jo(e,t),i=Ko.get(e);return i||(i=new Map,Ko.set(e,i)),i.set(t,r),r}function Jo(e,t){if(e.length<2)throw Error(`A landform path needs two control points or more`);for(let t of e)if(!Number.isFinite(t[0])||!Number.isFinite(t[1]))throw Error(`A landform path point is not finite`);let n=[];if(e.length===2)n.push([e[0][0],e[0][1]],[e[1][0],e[1][1]]);else{let t=[e[0],e[0],...e,e[e.length-1],e[e.length-1]],r=[0,0];for(let e=0;e+3<t.length;e++){let i=a(t[e+2][0]-t[e+1][0],t[e+2][1]-t[e+1][1])+1,o=Math.max(2,Math.ceil(i/Ho));for(let i=e===0?0:1;i<=o;i++){Wo(t[e],t[e+1],t[e+2],t[e+3],i/o,r);let s=n[n.length-1];(!s||a(r[0]-s[0],r[1]-s[1])>1e-6)&&n.push([r[0],r[1]])}}}let r=n.length,i=new Float64Array(r),o=new Float64Array(r),s=new Float64Array(r),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let e=0;e<r;e++)i[e]=n[e][0],o[e]=n[e][1],e&&(s[e]=s[e-1]+a(i[e]-i[e-1],o[e]-o[e-1])),c=Math.min(c,i[e]),l=Math.max(l,i[e]),u=Math.min(u,o[e]),d=Math.max(d,o[e]);let f=s[r-1];if(!(f>1))throw Error(`A landform path must be longer than a metre`);let p=1/0;for(let e=2;e+2<r;e++){let t=i[e-2],n=o[e-2],r=i[e],s=o[e],c=i[e+2],l=o[e+2],u=Math.abs((r-t)*(l-n)-(s-n)*(c-t));if(u<1e-9)continue;let d=a(r-t,s-n)*a(c-r,l-s)*a(c-t,l-n)/(2*u);p=Math.min(p,d)}let m=c-t-Uo,h=u-t-Uo,g=Math.max(1,Math.ceil((l+t+Uo-m)/Uo)),_=Math.max(1,Math.ceil((d+t+Uo-h)/Uo)),v=r-1,y=Array.from({length:g*_},()=>[]);for(let e=0;e<v;e++){let n=(e,t)=>Math.max(0,Math.floor((e-t)/Uo)),r=n(Math.min(i[e],i[e+1])-t-Uo,m),a=Math.min(g-1,n(Math.max(i[e],i[e+1])+t+Uo,m)),s=n(Math.min(o[e],o[e+1])-t-Uo,h),c=Math.min(_-1,n(Math.max(o[e],o[e+1])+t+Uo,h));for(let t=s;t<=c;t++)for(let n=r;n<=a;n++)y[t*g+n].push(e)}let b=[];for(let e=0;e<_;e++)for(let n=0;n<g;n++){let r=m+n*Uo,a=h+e*Uo,s=r+Uo,c=a+Uo,l=(r+s)/2,u=(a+c)/2,d=1/0,f=[];for(let p of y[e*g+n]){let e=Math.sqrt(Go(l,u,i[p],o[p],i[p+1],o[p+1]));if(e-Uo*Math.SQRT1_2>t)continue;let n=i[p],m=o[p],h=i[p+1],g=o[p+1],_=Math.sqrt(Math.max(Go(r,a,n,m,h,g),Go(s,a,n,m,h,g),Go(r,c,n,m,h,g),Go(s,c,n,m,h,g)));d=Math.min(d,_),f.push(p,e)}let p=[];for(let e=0;e<f.length;e+=2)f[e+1]-Uo*Math.SQRT1_2<=d&&p.push(f[e]);b.push(p)}let x=new Int32Array(g*_+1),S=0;for(let e=0;e<b.length;e++)x[e]=S,S+=b[e].length;x[b.length]=S;let C=new Int32Array(S);for(let e=0,t=0;e<b.length;e++)for(let n of b[e])C[t++]=n;return{xs:i,zs:o,s,length:f,cx:(c+l)/2,cz:(u+d)/2,halfDiagonal:a(l-c,d-u)/2,reach:t,minRadius:p,gx:m,gz:h,cell:Uo,nx:g,nz:_,start:x,items:C}}function Yo(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a=0;a<e.xs.length;a++)t=Math.min(t,e.xs[a]),n=Math.max(n,e.xs[a]),r=Math.min(r,e.zs[a]),i=Math.max(i,e.zs[a]);let a=e.reach+1;return[t-a,n+a,r-a,i+a]}function Xo(e,t,n,r){let i=Math.floor((t-e.gx)/e.cell),o=Math.floor((n-e.gz)/e.cell);if(i<0||o<0||i>=e.nx||o>=e.nz)return!1;let s=o*e.nx+i,c=e.start[s],l=e.start[s+1];if(c===l)return!1;let{xs:u,zs:d}=e,f=1/0,p=-1,m=0;for(let r=c;r<l;r++){let i=e.items[r],a=u[i],o=d[i],s=u[i+1]-a,c=d[i+1]-o,l=s*s+c*c,h=l>0?((t-a)*s+(n-o)*c)/l:0;h=h<0?0:h>1?1:h;let g=a+s*h-t,_=o+c*h-n,v=g*g+_*_;v<f&&(f=v,p=i,m=h)}if(p<0||f>e.reach*e.reach)return!1;let h=u.length-2,g=u[p],_=d[p],v=u[p+1]-g,y=d[p+1]-_,b=Math.max(1e-9,a(v,y)),x=v/b,S=y/b;if(p===0&&m<=0||p===h&&m>=1){let i=p===0&&m<=0?g:u[p+1],a=p===0&&m<=0?_:d[p+1],o=(t-i)*x+(n-a)*S;return r.lx=(p===0&&m<=0?0:e.length)+o-e.length/2,r.lz=-(t-i)*S+(n-a)*x,!0}let C=g+v*m,w=_+y*m;return r.lx=e.s[p]+m*b-e.length/2,r.lz=(-(t-C)*S+(n-w)*x<0?-1:1)*Math.sqrt(f),!0}function Zo(e,t,n){let r=(t,n)=>{let r=Math.max(0,Math.min(e.length,t)),i=0,a=e.s.length-1;for(;a-i>1;){let t=i+a>>1;e.s[t]<=r?i=t:a=t}let o=e.s[a]-e.s[i],s=o>0?(r-e.s[i])/o:0;return n.x=e.xs[i]+(e.xs[a]-e.xs[i])*s,n.z=e.zs[i]+(e.zs[a]-e.zs[i])*s,n},i=t+e.length/2;r(i,n);let o=r(i-2,{x:0,z:0}),s=r(i+2,{x:0,z:0}),c=a(s.x-o.x,s.z-o.z)||1;return n.tx=(s.x-o.x)/c,n.tz=(s.z-o.z)/c,n}var Qo=Math.PI*2,$o=[.45,.62],es=[.74,.8],ts=.16;function Y(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ns(e,t,n){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,739982445),r=Math.imul(r^r>>>12,695872825),((r^r>>>15)>>>0)/4294967296}function rs(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=ns(r,i,n),u=ns(r+1,i,n),d=ns(r,i+1,n),f=ns(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function is(e){return Math.floor(ns(Math.round(e.x*8),Math.round(e.z*8),7151)*1e9)}function as(e,n){let r=0,i=0;for(let a=2;a<=5;a++){let o=1/(a-1);r+=o*t(a*e+ns(a,0,n)*Qo),i+=o}return r/i}function os(e,t,n){return(rs(e/60,t*3.7,n)*.62+rs(e/22+9.1,t*5.3,n+1)*.38)*2-1}function ss(e){let t=1-Y(.12,1,e);return t*t*(3-2*t)}function cs(e){let t=1-Y(.22,1,e);return t*t*(3-2*t)}function ls(e,t){let n=Math.max(.05,Math.min(.8,t.crest??.25));if(e<=n)return 1;if(e>=1)return 0;let r=(e-n)/(1-n),i=.125,a=1/.875;if(r<i)return 1-a*r*r/(2*i);if(r>.875){let e=1-r;return a*e*e/(2*i)}return 1-a*(i/2+(r-i))}function us(e){if(e>=0){let t=(e-.06)/.86;return t<=0?1:t>=1?0:1-t*t*(3-2*t)}let t=(-e-.06)/.94;if(t<=0)return 1;if(t>=1)return 0;let n=.2,r=1/.8;if(t<n)return 1-r*t*t/(2*n);if(t>.8){let e=1-t;return r*e*e/(2*n)}return 1-r*(n/2+(t-n))}function ds(e,t){let[n,r]=t.wall??$o,i=t.apron??.28;if(e>=1)return 0;if(e<=n)return 1-.06*(e/n)**2;if(e<=r){let t=(e-n)/(r-n);return .94-(.94-i)*t*t*(3-2*t)}let a=(e-r)/(1-r);return i*(1-a)*(1-a)}function fs(e,t){let[n,r]=t.wall??es,i=Math.max(0,Math.min(.6,t.apron??.3));if(e>=r)return 0;let a=Math.max(.05,n-ts);if(e<=a)return 1;if(e<=n){let t=(e-a)/(n-a);return 1-i*t*t}let o=(e-n)/Math.max(1e-6,r-n);return(1-i)*(1-o*o*(3-2*o))}function ps(e,t,n,r,i){let[a,o]=t.wall??es,s=Math.max(0,Math.min(.6,t.apron??.3)),c=Math.max(.05,a-ts);if(s>0&&e<=c)return 1;if(e<=a){if(s<=0)return 1;let t=(e-c)/(a-c);return 1-s*t*t}let l=1-s,u=t.brow?Math.max(0,Math.min(.3,t.brow.drop)):0,d=t.ledge,f=o;if(d){let t=Math.max(10,d.period??70),s=rs(n/t,7.3,i+41)*(1-r)+rs(n/t,11.9,i+43)*r,c=Math.max(0,d.share)*Y(.3,.7,s),p=Math.max(u+.05,Math.min(l-.05,d.level)),m=.04*(d.share>0?c/d.share:0),h=(o-a)/2,g=a+h,_=g+c;if(f=_+h,e<=g){let t=(e-a)/h;return l-(l-p)*(1-(1-t)*(1-t))}if(e<=_)return p-m*(e-g)/Math.max(1e-6,c);if(e<=f){let t=(e-_)/h;return p-m-(p-m-u)*t*t}}else if(e<=o){let t=(e-a)/(o-a);return l-(l-u)*t*t*(3-2*t)}let p=t.brow?Math.max(0,t.brow.share):0;if(p<=0||e>=f+p)return 0;let m=(e-f)/p;return u*(1-m)*(1-m)}function ms(e,t){let[n,r]=t.wall??es;return Y(n-.04,n+.01,e)*(1-Y(r+.02,r+.07,e))}function hs(e,t,n,r,i){let a=0,o=1;for(let s of e.ramps??[]){let c=Math.abs(t-s.bearingDeg*Math.PI/180)%Qo;c>Math.PI&&(c=Qo-c);let l=Math.max(1,s.halfWidthDeg??9)*Math.PI/180,u=1-Y(l*.6,l,c);if(u<=a)continue;let d=(e.wall??es)[1],f=Math.max(1,s.runM??Math.abs(i)*6)/Math.max(1,r);a=u,o=Math.max(0,Math.min(1,(d-n)/f))}return[a,o]}function gs(e){if(e>=1)return 0;if(e<=.45)return .82;if(e<=.7)return .82+.18*Y(.45,.7,e);if(e<=.78)return 1;if(e<=.9)return 1-.78*Y(.78,.9,e);let t=(e-.9)/.1;return .22*(1-t)*(1-t)}function _s(e,t,n){if(e>=1)return 0;let r=Math.max(.02,Math.min(.5,t.crater?.rim??.12));if(e<r)return 1-(t.crater?t.crater.depthM/Math.max(1e-6,Math.abs(n)):0)*(1-(e/r)**2);let a=1-(e-r)/(1-r);return a*(1-i(-6*a))/(1-i(-6))}var vs=.08;function ys(e,t,n,r=4,i=0,a=vs,o=0,c=.3,l=0,d=.8){if(e>=1)return 0;if(l>=2){let u=ys(e,t,n,r,i,a,o,c);if(u<=n)return u;let f=(u-n)/(1-n),p=Math.min(.95,Math.max(0,d))/(Math.PI*l);return n+(1-n)*(f-p*.5*(1-s(2*Math.PI*l*f)))}if(i>0){let r=t*i;if(e<=r)return 1-a*(e/r)**2;if(e<=t){let i=(e-r)/(t-r);if(o>=2){let e=Math.round(o),t=Math.min(e-1,Math.floor(i*e)),r=i*e-t,s=r<c?0:(r-c)/(1-c),l=s*s*(3-2*s);return n+(1-a-n)*(1-(t+l)/e)}return n+(1-a-n)*(1-i*i*(3-2*i))}}else if(e<=t)return 1-(1-n)*u(e/t,r);let f=(1-e)/(1-t);return n*f*f}function bs(e,t,n){let r=Math.max(.3,Math.min(.9,e.foot??.68)),i=Math.max(0,Math.min(.3,e.footVary??.12)),a=Math.max(0,Math.min(.5,e.apron??.16)),o=Math.max(.25,Math.min(.92,r*(1+i*as(t,n+29)))),c=xs(e);if(c>0&&e.flutes&&e.flutes.count>=1){let r=Math.round(e.flutes.count),i=Math.max(0,Math.min(1,e.flutes.depth??.5));if(e.flutes.joints){let e=(t/Qo+1)*r,a=Math.floor(e),s=0;for(let t=a-1;t<=a+1;t++){let i=(t%r+r)%r,a=t+.5+.7*(ns(i,5,n+37)-.5),o=.12+.15*ns(i,6,n+37);s=Math.max(s,Math.max(0,1-Math.abs(e-a)/o)*(.45+.55*ns(i,7,n+37)))}o-=s*i*(1-.4*c)*o}else{let e=t/Qo*r+ns(r,3,n+37),a=Math.max(0,s(e*Qo))**2;o-=a*i*(1-c)*o}}return[o,a*(1+.5*as(t,n+31))]}function xs(e){return e.profile===`inselberg`&&e.rim?Math.max(.5,Math.min(.95,e.rim)):0}function Ss(e,n,r,i,o){let c=e.bosses;if(!c||c.count<1||!(c.heightM>0))return 0;let l=0;for(let e=0;e<Math.round(c.count);e++){let u=ns(e,1,o+41)*Qo,d=Math.sqrt(ns(e,2,o+41))*i*.62,f=i*(Math.max(.15,Math.min(.6,c.radius??.3))+.16*ns(e,3,o+41)),p=a(n-s(u)*d,r-t(u)*d)/f;if(p>=1)continue;let m=(1-p*p)**2*(.6+.4*ns(e,4,o+41));l=Math.max(l,m)}return c.heightM*l}function Cs(e,t,n,r,i=null){let a=t.profile??`dome`;return a===`inselberg`&&i?ys(e,i[0],i[1],Math.max(1.5,t.crown??4),xs(t),Math.max(0,Math.min(.4,t.capDrop??vs)),t.tiers?.count??0,Math.max(0,Math.min(.6,t.tiers?.ledge??.3)),t.beehive?.bands??0,t.beehive?.strength??.8):a===`butte`?ds(e,t):a===`dyke`?ls(e,t):a===`cone`?_s(e,t,n):a===`flow`?gs(e):a===`canyon`?fs(e,t):r(e)}function ws(e,t,n=null){let r=t.profile??`dome`;if(r===`inselberg`&&n){let r=xs(t);return r>0?Y(n[0]*r-.14,n[0]*r,e)*(1-Y(n[0],n[0]+.12,e)):Y(n[0]*.3,n[0]*.75,e)*(1-Y(n[0],n[0]+.18,e))}if(r===`butte`){let[n,r]=t.wall??$o;return Y(n*.8,r,e)*(1-Y(.75,1,e))}if(r===`cone`){let n=t.crater?.rim??.12;return Y(n,n+.15,e)*(1-Y(.8,1,e))}return r===`flow`?Y(.72,.8,e)*(1-Y(.88,1,e)):Y(.08,.35,e)*(1-Y(.7,1,e))}function Ts(e,n,r,i,a,o=0){let s=e+i,c=Math.floor(s),l=0;for(let e=c;e<=c+1;e++){let i=o>0?(e%o+o)%o:e,c=.14*t(n*7+ns(i,1,a)*Qo)+.06*t(n*17+ns(i,2,a)*Qo),u=Math.abs(s+c-e),d=Math.max(.05,r*(.7+.6*ns(i,3,a))*.5);if(u>=d)continue;let f=.4+.6*ns(i,4,a),p=.05+.4*ns(i,5,a);l=Math.max(l,Y(0,1,1-u/d)*f*Y(p,p+.18,n))}return l}function Es(e,n,r,i,a,o,s,c=.82){if(n<=c||n>=1+s)return 0;let l=e+i,u=Math.floor(l),d=Y(c,Math.min(1,c+.18),n)*(1-Y(1,1+s,n)),f=(n-c)/(1-c+s),p=0;for(let e=u;e<=u+1;e++){let n=o>0?(e%o+o)%o:e,i=.14*t(7+ns(n,1,a)*Qo)+.06*t(17+ns(n,2,a)*Qo),s=Math.abs(l+i-e),c=Math.max(.05,r*(.7+.6*ns(n,3,a))*.5)*(1+1.6*f);if(s>=c)continue;let u=.5+.5*ns(n,6,a),m=s/c;p=Math.max(p,(1-m*m)*d*u)}return p}function Ds(e,t,n,r,i,a){if(e<=0)return e;let o=Math.max(.5,t.stepM),s=Math.max(.05,Math.min(.95,t.riser??.3)),c=(rs(r/31+3.3,i/31-8.1,a+21)-.5)*o*.9,l=(e+n+c)/o,u=Math.floor(l),d=l-u,f=.75+.5*ns(u,7,a),p=(u+Y(1-Math.min(.95,s*f),1,d))*o-n-c,m=.35+.65*Y(.25,.75,rs(r/23-4.7,i/23+2.9,a+23)),h=Math.max(Y(o*.8,o*.2,e),1-m);return p+(e-p)*h}function Os(e,t,n){return(rs(e/7+31,t/7-17,n+3)*.65+rs(e/3+5,t/3+9,n+5)*.35)*2-1}function ks(e,n,r){let i=e.geology;if(!i)return null;let c=Math.max(1,e.rx||e.r||70),l=Math.max(1,e.rz||e.r||c),u=e.height||0,d=n/c,f=r/l,p=Math.sqrt(d*d+f*f),m=Math.max(0,Math.min(.35,i.outline??0)),h=i.fans&&i.gullies&&u>0?i.fans:null,g=h?Math.max(.05,Math.min(.6,h.reach??.3)):0;if(p>(1+m)*(1+g)+.01)return 0;let _=is(e),v=o(f,d);m>0&&(p/=1+m*as(v,_));let y=i.profile===`inselberg`?bs(i,v,_):null,b=()=>{if(!h||!i.gullies)return 0;let e=Math.max(1,Math.round(i.gullies.count)),n=(rs(s(v)*1.6+7,t(v)*1.6-3,_+11)-.5)*.6;return(h.heightM??i.gullies.depthM*.6)*Es((v/Qo+1)*e,p,i.gullies.width??.45,n,_+13,e,g,y?y[0]:.82)};if(p>=1)return b();let x=Cs(p,i,u,ss,y),S=i.profile===`cone`?i.crater?.breachDeg:void 0;if(S!==void 0){let e=Math.abs(v-S*Math.PI/180)%Qo;e>Math.PI&&(e=Qo-e);let t=Math.max(.02,Math.min(.5,i.crater?.rim??.12)),n=Y(p<t?0:.75,t,p);x-=Math.max(0,1-e/.45)*n*.35*Math.max(0,x)}let C=i.profile===`canyon`&&u<0,w=0;if(C&&i.ramps?.length){let e=a(s(v)*c,t(v)*l),[n,r]=hs(i,v,p,e,u);w=n,x+=(Math.min(x,r)-x)*n}let T=u*x,E=y?xs(i):0;if(E>0&&y&&u>0){let e=y[0]*E;T+=Ss(i,d,f,e,_)*(1-Y(e*.8,e,p))}if(i.gullies&&u>0){let e=(rs(s(v)*1.6+7,t(v)*1.6-3,_+11)-.5)*.6,n=Math.max(1,Math.round(i.gullies.count)),r=Ts((v/Qo+1)*n,p,i.gullies.width??.45,e,_+13,n);T-=i.gullies.depthM*r*ws(p,i,y)*Math.min(1,x*3)}if(i.strata&&u>0&&(T=Ds(T,i.strata,(d*.6+f*.25)*i.strata.stepM*.5,n,r,_)),C){if(i.gullies){let e=(rs(s(v)*1.6+7,t(v)*1.6-3,_+11)-.5)*.6,n=Math.max(1,Math.round(i.gullies.count)),r=Ts((v/Qo+1)*n,p,i.gullies.width??.45,e,_+13,n);T-=i.gullies.depthM*r*ms(p,i)*(1-w)}if(i.strata){let e=T-u,t=Ds(e,i.strata,(d*.6+f*.25)*i.strata.stepM*.5,n,r,_);T=u+t+(e-t)*w}}return i.rough&&(T+=i.rough*Os(n,r,_)*Math.min(1,Math.abs(x)*2.5)*Math.sign(u||1)*(1-w)),T+b()}function As(e){return e===`nose`?0:e===`nose-start`?-1:e===`nose-end`?1:null}var js={across:0,at:0,side:0};function Ms(e,t,n,r,i){js.across=Math.abs(n),js.at=t,js.side=+(n>=0);let s=As(e.geology?.cliffEnd);if(s===null)return js;let c=Math.max(0,Math.max(1,(e.length||100)*.5)-r*(1+i)),l=Math.abs(t)-c;return l<=0||s!==0&&Math.sign(t)!==s||(js.across=a(n,l),js.at=Math.sign(t)*c,js.side=.5+o(n,l)/Math.PI),js}function Ns(e,t,n){return t>=1?os(e,1,n):t<=0?os(e,-1,n):os(e,-1,n)*(1-t)+os(e,1,n)*t}function Ps(e,t,n,r,i,a){let o=(rs(e*r*.9,t*2.3,a+11)-.5)*.6;return Ts(e*r+t*.37,n,i,o,a+(t>0?13:14))}function Fs(e,t,n,r,i,a){return t>=1?Ps(e,1,n,r,i,a):t<=0?Ps(e,-1,n,r,i,a):Ps(e,-1,n,r,i,a)*(1-t)+Ps(e,1,n,r,i,a)*t}function Is(e,t,n,r){let i=e.geology;if(!i)return null;let a=Vs(e,t),o=e.height||0,s=Math.max(0,Math.min(.35,i.outline??0)),{across:c,at:l,side:u}=Ms(e,t,n,a,s),d=As(i.cliffEnd);if(d===0)r=1;else if(d!==null){let n=Math.max(1,(e.length||100)*.5);r=Math.sign(t)===d||t===0?1:1-Y(.94,1,Math.abs(t)/n)}if(r<=0||c>a*(1+s)+.5)return 0;let f=is(e),p=c/a;if(s>0&&(p/=1+s*Ns(l,u,f)),p>=1)return 0;let m=i.profile===`canyon`&&o<0&&(i.ledge||i.brow)?ps(p,i,l,u,f):i.profile===`scarp`?us(p*(n*(i.face??1)>=0?1:-1)):Cs(p,i,o,cs);if(i.front){let n=Math.max(1,(e.length||100)*.5),a=Math.max(-1,Math.min(1,t/n))*i.front;if(r=a>0?1-Y(.92,1,a):1-Y(.5,1,-a),r<=0)return 0}else if(i.cliffEnd&&d===null&&(i.cliffEnd===`both`||t*i.cliffEnd>0)){let n=Math.max(1,(e.length||100)*.5);if(r=1-Y(.94,1,Math.abs(t)/n),r<=0)return 0}let h=1;if(i.taper){let n=Math.max(1,(e.length||100)*.5),r=Math.max(0,Math.min(1,(t/n+1)/2));h=1-Math.min(1,Math.abs(i.taper))*(i.taper>0?r:1-r)}let g=o*r*h*m;if(i.gullies&&o>0){let e=Math.max(.01,i.gullies.count/100),t=Fs(l,u,p,e,i.gullies.width??.45,f);g-=i.gullies.depthM*t*ws(p,i)*Math.min(1,r*m*3)}return i.strata&&o>0&&(g=Ds(g,i.strata,t/Math.max(1,e.length||100)*i.strata.stepM,t,n,f)),i.rough&&(g+=i.rough*Os(t,n,f)*Math.min(1,r*Math.abs(m)*2.5)*Math.sign(o||1)),g}var Ls=4,Rs=3,zs={lx:0,lz:0};function Bs(e,n,r){if(e._path)return Xo(e._path,n,r,zs);let i=(e.yawDeg??0)*Math.PI/180,a=e._c??s(i),o=e._s??t(i),c=n-e.x,l=r-e.z;return zs.lx=c*a+l*o,zs.lz=-c*o+l*a,!0}function Vs(e,t){let n=e._widths;if(!n||n.length<2||!e._path)return Math.max(1,e.width||45);let r=Math.max(0,Math.min(1,(t+e._path.length/2)/e._path.length))*(n.length-1),i=Math.min(n.length-2,Math.floor(r)),a=r-i,o=a*a*(3-2*a);return Math.max(1,n[i]+(n[i+1]-n[i])*o)}function Hs(e,t,n){let r=Math.max(1,e._widths?Math.max(...e._widths):e.width||45)*(1+t)+n;return e._path?e._path.halfDiagonal+r:a(Math.max(1,(e.length||100)*.5)+n,r)}function Us(e){let t=e.geology;return t?e.kind===`ridge`?t.profile===`flow`:t.profile===`cone`||!!(t.fans&&t.gullies&&(e.height||0)>0):!1}function Ws(e,n,r,i){i[0]=0,i[1]=0,i[2]=0;let c=e.geology;if(!c||!Bs(e,n,r))return i;let l=zs.lx,u=zs.lz,d=Math.max(0,Math.min(.35,c.outline??0)),f=is(e);if(e.kind===`ridge`){if(c.profile!==`flow`)return i;let t=Vs(e,l),n=Math.max(1,(e.length||100)*.5),r=t*(d>0?1+d*os(l,u>=0?1:-1,f):1);return i[0]=(1-Y(0,Ls,Math.abs(u)-r))*(1-Y(0,Ls,Math.abs(l)-n)),i}let p=Math.max(1,e.rx||e.r||70),m=Math.max(1,e.rz||e.r||p),h=l/p,g=u/m,_=o(g,h),v=Math.sqrt(h*h+g*g);if(d>0&&(v/=1+d*as(_,f)),c.profile===`cone`){let e=a(l,u);i[1]=v>1?1-Y(0,Rs,(v-1)*e/v):1}let y=c.fans&&c.gullies&&(e.height||0)>0?c.fans:null;if(y&&c.gullies){let e=Math.max(.05,Math.min(.6,y.reach??.3)),n=Math.max(1,Math.round(c.gullies.count)),r=(rs(s(_)*1.6+7,t(_)*1.6-3,f+11)-.5)*.6,a=c.profile===`inselberg`?bs(c,_,f)[0]:.82;i[2]=Es((_/Qo+1)*n,v,c.gullies.width??.45,r,f+13,n,e,a)}return i}function Gs(e){let t=e.geology,n=Math.max(0,Math.min(.35,t.outline??0));if(e.kind===`ridge`)return Hs(e,n,Ls);let r=Math.max(1,e.rx||e.r||70),i=Math.max(1,e.rz||e.r||r),a=t.fans?Math.max(.05,Math.min(.6,t.fans.reach??.3)):0;return Math.max(r,i)*(1+n)*(1+a)+Rs}function Ks(e){let t=e.filter(Us);if(!t.length)return null;let n=t.map(Gs),r=[0,0,0];return(e,i,a)=>{a[0]=0,a[1]=0,a[2]=0;for(let o=0;o<t.length;o++){let s=e-t[o].x,c=i-t[o].z;s*s+c*c>n[o]*n[o]||(Ws(t[o],e,i,r),r[0]>a[0]&&(a[0]=r[0]),r[1]>a[1]&&(a[1]=r[1]),r[2]>a[2]&&(a[2]=r[2]))}return a}}function qs(e,n,r){let i=e.geology??{},a=is(e),o=n*Qo,c=i.profile??`dome`,l=c===`inselberg`?bs(i,o,a)[0]:c===`butte`?(i.wall??$o)[1]:c===`cone`?.72:c===`canyon`?(i.wall??es)[0]:.6,d=i.fans?Math.max(.05,Math.min(.6,i.fans.reach??.3)):.15,f=c===`canyon`?l-ts*1.2*u(Math.max(0,Math.min(1,r)),1.6):l+(1+d-l)*u(Math.max(0,Math.min(1,r)),1.6),p=Math.max(0,Math.min(.35,i.outline??0)),m=p>0?f*(1+p*as(o,a)):f,h=Math.max(1,e.rx||e.r||70),g=Math.max(1,e.rz||e.r||h),_=m*s(o)*h,v=m*t(o)*g,y=(e.yawDeg??0)*Math.PI/180,b=e._c??s(y),x=e._s??t(y);return[e.x+_*b-v*x,e.z+_*x+v*b]}function Js(e,n,r,i,a){let o=e.getHeightAt(n,r),c=l(a*Math.PI/180);for(let a=1;a<=4;a++){let l=.8*a*i;for(let i=0;i<8;i++){let a=i*Math.PI/4;if(o-e.getHeightAt(n+s(a)*l,r+t(a)*l)>c*l)return!1}}return!0}function Ys(e){let t=e.geology?.profile;return t===`butte`||t===`inselberg`||t===`canyon`||t===`flow`&&e.kind===`ridge`||e.geology?.material===`slag`}function Xs(e,t,n){if(!Ys(e))return 0;let r=e.geology;if(!Bs(e,t,n))return 0;let i=zs.lx,s=zs.lz,c=Math.max(0,Math.min(.35,r.outline??0)),l=is(e);if(e.kind===`ridge`){let t=Vs(e,i),n=Math.max(1,(e.length||100)*.5),{across:a,at:o,side:u}=Ms(e,i,s,t,c),d=t*(c>0?1+c*Ns(o,u,l):1),f=As(r.cliffEnd),p=f===0||f!==null&&Math.sign(i)===f?1:1-Y(0,Ls,Math.abs(i)-n);return(1-Y(0,Ls,a-d))*p}let u=Math.max(1,e.rx||e.r||70),d=Math.max(1,e.rz||e.r||u),f=i/u,p=s/d,m=Math.sqrt(f*f+p*p);return c>0&&(m/=1+c*as(o(p,f),l)),m>1?1-Y(0,Ls,(m-1)*a(i,s)/m):1}function Zs(e){let t=e.filter(Ys);if(!t.length)return null;let n=t.map(e=>{let t=Math.max(0,Math.min(.35,e.geology?.outline??0));return e.kind===`ridge`?Hs(e,t,Ls):Math.max(e.rx||e.r||70,e.rz||e.r||e.rx||70)*(1+t)+Ls});return(e,r)=>{let i=0;for(let a=0;a<t.length&&i<1;a++){let o=e-t[a].x,s=r-t[a].z;o*o+s*s>n[a]*n[a]||(i=Math.max(i,Xs(t[a],e,r)))}return i}}var Qs=Object.freeze({centerX:8,axisSlope:.16,floorHalfWidth:210,mouthHalfWidth:330,flareStart:230,flareEnd:430,floorY:4,floorGrade:.004,westHeight:64,eastHeight:86,closureStart:740,disiTopM:9,paleContactM:56,headLiftM:70,ravineBedHalfWidth:30,cornerRoundM:50,headWadis:[-178,168]});function $s(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ec(e,t){let n=Math.imul(e|0,668265261)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296}function tc(e,t){let n=Math.floor(e),r=e-n,i=r*r*(3-2*r),a=ec(n,t);return a+(ec(n+1,t)-a)*i}var nc=12;function rc(e,t){return(e+.6*(ec(e,t+41)-.5))*nc}function ic(e,t){return .9+1.5*ec(e,t+42)}function ac(e,t){let n=Math.floor(e/nc);e<rc(n,t)?n--:e>=rc(n+1,t)&&n++;let r=rc(n-1,t),i=rc(n,t),a=rc(n+1,t),o=rc(n+2,t),s=Math.min(2.2+1.4*ec(n,t+44),.45*Math.min(i-r,a-i)),c=Math.min(2.2+1.4*ec(n+1,t+44),.45*Math.min(a-i,o-a)),l=e=>1.1*ec(e,t+43),u=e=>ic(e,t),d=e-i,f=a-e,p=l(n);return d<s&&(p+=(l(n-1)-l(n))*.5*(1-d/s)),f<c&&(p+=(l(n+1)-l(n))*.5*(1-f/c)),p+Math.max(u(n)*Math.max(0,1-d/s),u(n+1)*Math.max(0,1-f/c))}var oc=.16,sc=.12,cc=6,lc=[0,0,0,0,0,0],uc=[0,0,0,0,0,0];function dc(e,t,n){let r=cc,i=0;for(let e=0;e<r;e++)lc[e]=.65+.7*tc(t/47+e*1.37,n+50+e),i+=lc[e];for(let a=0;a<r;a++){lc[a]*=e/i;let r=tc(t/90+a*3.1,n+80+a),o=r*r*(3-2*r);uc[a]=a<5?.4+1.2*tc(t/39+a*2.11,n+70+a)+1.2*Math.max(0,o-.55)/.45:0}return r}function fc(e,t,n){let r=dc(e,t,n),i=0;for(let e=0;e<r;e++)i+=oc*lc[e]+uc[e];return i}function pc(e,t,n,r){let i=dc(t,n,r),a=0,o=0;for(let t=0;t<i;t++){let n=oc*lc[t];if(e<a+n){let r=Math.max(0,(e-a)/n),i=sc,s=2*i*.88;return o+lc[t]*(r<i?r*r/s:r>.88?1-(1-r)*(1-r)/s:(r-i/2)/.88)}if(a+=n,o+=lc[t],e<a+uc[t])return o;a+=uc[t]}return t}function mc(e,t){let n=Math.floor(e/70),r=0;for(let i=n-1;i<=n+1;i++){if(ec(i,t+21)<.45)continue;let n=(i+.2+.6*ec(i,t+22))*70,a=6+4*ec(i,t+23),o=(e-n)/a;o*o>=1||(r=Math.max(r,a*(.5+.25*ec(i,t+24))*(1-o*o)**2))}return r}function hc(e,t){let n=Math.floor(e/70),r=0;for(let i=n-1;i<=n+1;i++){if(ec(i,t+21)<.45)continue;let n=(i+.2+.6*ec(i,t+22))*70,a=(6+4*ec(i,t+23))*2.4,o=(e-n)/a;o*o>=1||(r=Math.max(r,(4+5*ec(i,t+25))*(1-o*o)**2))}return r}function gc(e,t){let n=Math.floor(e/nc);e<rc(n,t)?n--:e>=rc(n+1,t)&&n++;let r=0;for(let i=n-1;i<=n+2;i++){if(ec(i,t+45)>=.6)continue;let n=2.5*(2.4+2.2*ec(i,t+44)),a=(e-rc(i,t))/n;a*a>=1||(r=Math.max(r,(2+4*ec(i,t+46))*(1-a*a)**2))}return r}function _c(e,t,n,r,i,a,o,c,l,d){let f=Math.floor(e/r),p=Math.floor(t/r),m=0,h=0;for(let g=f-1;g<=f+1;g++)for(let f=p-1;f<=p+1;f++){let p=g*7919+f,_=(g+.5+.7*(ec(p,d+31)-.5))*r,v=(f+.5+.7*(ec(p,d+32)-.5))*r,y=i+a*ec(p,d+33),b=((e-_)**2+(t-v)**2)/(y*y);if(b>=1)continue;let x=Math.min(n*(o+c*ec(p,d+34)),l*y)*s(1.5708*u(b,.8));x>m?(h=m,m=x):x>h&&(h=x)}let g=m-h;return m+(g<4&&h>0?(4-g)*(4-g)/16*Math.min(1,h/4):0)}function vc(e,t,n,r,i){let a=i*(1-$s(28,52,n)),o=$s(12,40,n),c=Math.max(a>0?a*_c(e,t,r,34,11,18,.06,.2,.6,401):0,o>0?o*_c(e,t,r,68,24,22,.06,.15,.5,406):0);return c-bc*.5*(1-s(2*Math.PI*c/yc))}var yc=4,bc=1,xc=0,Sc=0;function Cc(e,t,n,r,i,a,o=r){let s=tc(t/64,a),c=tc(t/27+3.7,a+1),l=tc(t/41+8.1,a+2),d=1-r,f=o*(hc(t,a)+.85*gc(t,a)),p=o*3.2*(tc(t/11+2.2,a+47)-.5),m=Math.max(3,7+6*s+8*i+6*d+1.2*f+p),h=3+2.5*c+f,g=Math.max(h+3,Math.min(n*.45,Qs.disiTopM+5*(l-.5)+4*o*(tc(t/23+5.3,a+9)-.5))),_=10+7*c+10*i+10*d,v=m+_;if(xc=1/0,Sc=1/0,e<=0)return 0;if(e<=m)return h*u(e/m,1.6);if(e<=v){let t=(e-m)/_;return h+(g-h)*(1-(1-t)**2.2)}let y=v+(2+9*l)+8*tc(t/52+1.9,a+3),b=o*mc(t,a),x=o*ac(t,a),S=y+b,C=y+Math.max(b,x),w=n-g-.8,T=Math.max(4,w*(.19+.55*d)),E=o>0?fc(w,t,a):T,D=T+(E-T)*o;if(xc=C+D,Sc=S+D,e<=y)return g+.8*(e-v)/(y-v);let O=g+.8+1.6*(e-y);if(e<=C)return Math.min(n,O);let k=e=>{if(e>=D)return 1;let n=Math.max(0,e/D),r=n<.12?n*n/.2112:n>.88?1-(1-n)*(1-n)/.2112:(n-.06)/.88;if(d>0){let e=n*n*(3-2*n);r+=d*(e*(2-e)-r)}return o>0&&(r+=(pc(n*E,w,t,a)/w-r)*o),r},A=k(e-C),j=k(e-S),M=g+.8+w*j,N=Math.max($s(.68,.96,j),.66*$s(Qs.paleContactM-6,Qs.paleContactM+10,M)),P=A+(j-A)*N;return Math.min(n,Math.max(O,g+.8+w*P))}function wc(e){return Qs.centerX+Qs.axisSlope*e}function Tc(e){return Qs.floorHalfWidth+(Qs.mouthHalfWidth-Qs.floorHalfWidth)*$s(Qs.flareStart,Qs.flareEnd,Math.abs(e))}function Ec(e){return-207+e*.035}function Dc(e){return 110+Math.abs(e)*.24}function Oc(e,n){let r=.94+.06*t(e*.007+(n?.5:2.4));return 32*($s(330,430,Math.abs(e))*(1-$s(560,720,Math.abs(e))))+r*(24+12*t(e*.029+(n?.8:2.5))+6*t(e*.071+(n?2.1:.3)))}function kc(e,n,r,i,o,s,c=0){let l=e<0,u=.94+.06*t(r*.007+(l?.5:2.4)),d=i-Oc(r,l);if(d<=0)return 0;let f=s?$s(220,330,Math.abs(r)):0,p=(l?Qs.westHeight+6*$s(-380,-40,r)-12*$s(170,360,r):Qs.eastHeight-2*$s(-280,-40,r)+6*$s(100,380,r))*(1+u*(.035*t(r*.031)+.018*t(r*.067)))+c,m=l?101:211,h=0,g=0,_=1/0,v=1/0,y=0,b=0,x=0,S=0;if(s){let t=l?-1:1,n=-(Tc(r+1)-Tc(r-1))/2-Qs.axisSlope*t;for(let i=0;i<2;i++){let o=r-(i===0?Ec(e):Dc(e)),s=o<0?0:1,c=Math.abs(o)-Qs.ravineBedHalfWidth-6*tc(e/37,m+60+20*i+7*s);if(c>170)continue;let l=o<0?-1:1,u=i===0?.035:.24*Math.sign(e),f=-l*u,p=l+Qs.axisSlope*l*u,C=(t*f+n*p)/(a(t,n)*a(f,p)),w=Math.sqrt(Math.max(.04,(1+C)/2)),T=Qs.cornerRoundM*Math.max(.8,Math.min(2.6,.7071/w)),E=Math.max(T-Math.abs(d-c),0)/T,D=E*E*T*.25,O=E*(1-$s(.45,.6,w));i===0?(_=c,y=D,x=O):(v=c,b=D,S=O),D>h&&(h=D),E>g&&(g=E)}}let C=o*(1-$s(.55,1,g)),w=Cc(d-h,n,p,o,f,m,C),T=xc,E=w,D=d-h-Sc,O=1/0;for(let t=0;t<2;t++){let n=t===0?_:v;if(n===1/0)continue;let i=t===0?y:b,a=r-(t===0?Ec(e):Dc(e))<0?0:1,s=Cc(n-i,e,p,o,0,m+60+20*t+7*a,C),c=d-n,l=c*c<144?w+(s-w)*$s(-12,12,c):Math.min(w,s);l<E&&(E=l),n-i-Sc<D&&(D=n-i-Sc);let u=t===0?x:S;if(u>0){let e=p*(.3+.7*$s(-40,100,d-h-T+(n-i-xc)));e<p&&(O=Math.min(O,p-u*u*(3-2*u)*(p-e)))}}let k=Math.min(8,p-O);if(k>0&&E>O-k){let e=E-O;E=e>=k?O:E-(e+k)*(e+k)/(4*k)}let A=(o+.8*(1-o))*$s(-3,5,D);return A>0?E+A*vc(e,r,D,p,o):E}function Ac(e,n){let r=$s(560,1050,Math.max(Math.abs(e),Math.abs(n))),i=1-$s(470,505,Math.max(Math.abs(e),Math.abs(n))),a=e+r*(65*t(n*.008)+24*t(n*.019+2)),o=n+r*(70*t(e*.007+1)+24*t(e*.018)),s=r*(9*t(e*.008)*t(n*.006)+2*t(e*.023+n*.011));e=a,n=o;let c=Qs.floorY+Qs.floorGrade*Math.max(-600,Math.min(600,n)),l=e-wc(n),u=Tc(n),d=Math.abs(l)-u,f=d<=0?c:c+kc(l,n,n,d,i,!0);if(Math.abs(n)<=Qs.closureStart-132)return f+s;let p=100*t(e*.008+(n>0?.4:2.1))+32*t(e*.029+1.1),m=n<0?1:-1,h=Math.max(0,Math.abs(n)-560),g=1-$s(840,945,Math.abs(n)),_=0;for(let e of Qs.headWadis){let r=105+.1*h,i=(l-m*e-18*t(n*.006+e))/r;i*i<1&&(_=Math.max(_,(1-i*i)**2*g))}let v=Math.abs(n)-Qs.closureStart+p-640*_;if(v<=0)return f+s;let y=$s(-u,u,l),b=Qs.headLiftM,x=c+kc(-1,e,n,v,i,!1,b)*(1-y)+kc(1,e,n,v,i,!1,b)*y;return Math.max(f,x)+s}var jc=Math.PI*2,Mc=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Nc(e,n){let r=Pc(e),i=t(r*e.x*12.9898+r*e.z*78.233+n*37.719)*43758.5453;return(i-Math.floor(i))*jc}function Pc(e){return e.x<0||e.x===0&&e.z<0?-1:1}function Fc(e,n,r,i){if(i<=0)return 0;let a=Pc(e);n*=a,r*=a;let o=e.dune??{kind:`seif`},s=Math.max(1,e.width||45),c=e.height||0,l=Math.max(20,o.wavelengthM??110),d=o.sinuosity??.16,f=Math.max(.12,o.slip??.3),p=Nc(e,0),m=Nc(e,1),h=Nc(e,2),g=.62*t(jc*n/l+p)+.38*t(jc*n/(l*.41)+m),_=g*d*s,v=r-_,y=v>=0?Mc(-.3,.3,g):Mc(-.3,.3,-g),b=1+d*Math.abs(g)*(v*g>=0?-1:1),x=s*(b+(f-b)*y),S=Math.abs(v)/Math.max(1,x);if(S>=1)return 0;let C=1.7+-.55*y;return c*(.8+.2*t(jc*n/(l*1.7)+h))*u(1-S,C)*i}function Ic(e,n,r){let i=Pc(e);n*=i,r*=i;let c=e.dune??{kind:`star`},l=Math.max(1,e.rx||e.r||70),d=Math.max(1,e.rz||e.r||l),f=e.height||0,p=n/l,m=r/d,h=a(p,m);if(h>=1)return 0;let g=Math.max(3,Math.min(5,Math.round(c.arms??4))),_=Math.max(.3,Math.min(.95,c.waist??.6)),v=o(m,p),y=Nc(e,3),b=0;for(let e=0;e<g;e++){let n=y+e/g*jc+.35*t(e*1.7+y),r=Math.max(0,s(v-n));b=Math.max(b,u(r,18))}let x=_+(1-_)*b,S=Math.max(0,Math.min(.8,c.base??.5)),C=1-Mc(.12,1,h),w=S*C*C*(3-2*C),T=h/x;if(T>=1)return f*w;let E=1+.08*b*t(h*9+y);return f*(w+(1-S)*u(1-T,1.15)*E)}function Lc(e,t,n,r){return e.dune?e.kind===`ridge`&&e.dune.kind===`seif`?Fc(e,t,n,r):e.kind!==`ridge`&&e.dune.kind===`star`?Ic(e,t,n):null:null}var Rc=8,zc=3,Bc=5,Vc=.5,Hc=6;function Uc(e,n,r,i,a){let o=e.boundary>2.5,c=e.sample(),l=s(e.heading),u=t(e.heading),d=-u,f=l,p=(n+r)*Math.SQRT2+20,m=new Set,h=(e,t)=>(Math.floor(e/Hc)+4096)*8192+(Math.floor(t/Hc)+4096),g=(e,t)=>{let a=Math.max(Math.abs(e),Math.abs(t))-n;return a>=20&&a<=r&&i(e,t)},_=(t,n)=>(e.at(t,n,c),c.active>0?o?c.edgeM<1:c.hedge>.5:!1),v=(e,t,n,r)=>{let i=NaN,a=NaN;for(let o=-5;o<=Bc;o+=Vc)if(_(e+n*o,t+r*o))Number.isNaN(i)&&(i=o),a=o;else if(!Number.isNaN(i))break;if(Number.isNaN(i))return null;let o=(i+a)*.5;return[e+n*o,t+r*o]},y=[],b=[[l,u,d,f,e.blockV/3]];o&&b.push([d,f,l,u,e.blockU/3]);for(let[e,t,n,r,i]of b){let a=Math.max(10,i);for(let i=-p;i<=p;i+=a){let a=!1;for(let o=-p;o<=p;o+=zc){let s=n*i+e*o,c=r*i+t*o;if(!g(s,c)){a=!1;continue}let l=_(s,c);if(l&&!a&&!m.has(h(s,c))){let i=v(s,c,e,t);if(i){let a=x(i,n,r,e,t);a.xs.length>=2&&y.push(a)}}a=l}}}return y;function x(e,t,n,r,i){let o=[],s=[e];for(let a of[1,-1]){let c=a>0?s:o,[l,u]=e;for(let e=0;e<400;e++){let e=v(l+t*Rc*a,u+n*Rc*a,r,i);if(!e||!g(e[0],e[1]))break;let o=h(e[0],e[1]);if(m.has(o))break;m.add(o),c.push(e),[l,u]=e}}m.add(h(e[0],e[1]));let c=o.reverse().concat(s);return{xs:c.map(e=>e[0]),zs:c.map(e=>e[1]),w:c.map(e=>a(e[0],e[1]))}}}var Wc=(()=>{let e=40/82,t=e*e*(3-2*e);return t*t})(),Gc=46,Kc={temperate:[.32,.25],steppe:[.13,.1],polder:[.55,.08]},qc=.42,Jc=7,Yc={a:0,b:0};function Xc(e){let n=t(e*12.9898+78.233)*43758.5453;return n-Math.floor(n)}var Zc=Object.freeze({pasture:[.86,1.12,.62,.5],wheat:[3.85,2.78,1.12,1],barley:[3.72,3.13,1.59,1],green:[1.13,1.77,.45,1],plough:[.66,.45,.28,1],stubble:[3.41,2.83,1.76,1],sunflower:[.66,.93,.33,1],rapeseed:[3.2,2.9,.55,1]}),Qc=Object.freeze({steppe:[[`pasture`,.16],[`wheat`,.27],[`barley`,.11],[`green`,.14],[`plough`,.15],[`stubble`,.11],[`sunflower`,.06]],temperate:[[`pasture`,.22],[`wheat`,.21],[`barley`,.13],[`green`,.15],[`plough`,.15],[`stubble`,.1],[`sunflower`,.04]],polder:[[`pasture`,.46],[`wheat`,.1],[`barley`,.06],[`green`,.14],[`plough`,.12],[`stubble`,.07],[`rapeseed`,.05]]});function $c(e,t){let n=Qc[e]??Qc.temperate,r=0;for(let[e,i]of n)if(r+=i,t<r)return Zc[e];return Zc[n[n.length-1][0]]}var el={rolling:{enclosure:.42,hillHeight:1.9,reachM:260,rimFloor:.22,wavelengthM:560,ridged:.2,terrace:0,forest:.34,hedgerows:.7,fields:.6,crops:`temperate`,farms:10,buildings:`temperate`,erosion:.3},escarpment:{enclosure:.5,hillHeight:2,reachM:240,rimFloor:.25,wavelengthM:540,ridged:.35,terrace:.25,forest:.3,hedgerows:.45,fields:.45,crops:`temperate`,farms:6,buildings:`temperate`,erosion:.34},alpine:{enclosure:.7,hillHeight:2.3,reachM:220,rimFloor:.35,wavelengthM:520,ridged:.6,terrace:0,forest:.42,hedgerows:.15,fields:.15,crops:`temperate`,farms:4,buildings:`alpine`,erosion:.4},mesa:{enclosure:.55,hillHeight:1.9,reachM:240,rimFloor:.3,wavelengthM:560,ridged:.3,terrace:.85,forest:.06,hedgerows:0,fields:0,crops:`temperate`,farms:2,buildings:`arid`,erosion:.2}},tl={verdant:{forest:.36,hedgerows:.85,fields:.75,farms:12},desert:{forest:.03,enclosure:.5,hedgerows:0,fields:0,farms:4,buildings:`arid`},winter:{forest:.44,hedgerows:.2,fields:.1,farms:6,buildings:`winter`},urban:{forest:.28,hedgerows:.5,fields:.45,farms:14},coastal:{forest:.24,enclosure:.36,hedgerows:.55,fields:.5,farms:9},autumn:{forest:.42,enclosure:.5,hedgerows:.9,fields:.8,farms:12},steppe:{enclosure:.12,hillHeight:1.25,reachM:340,rimFloor:.18,wavelengthM:760,forest:.07,hedgerows:.55,fields:.85,crops:`steppe`,farms:10,buildings:`steppe`},railyard:{forest:.22,hedgerows:.55,fields:.6,farms:9},frontier:{forest:.36,enclosure:.5,hedgerows:.6,fields:.6,farms:10},fjord:{forest:.42,fields:.1,farms:5,buildings:`nordic`},delta:{enclosure:.08,hillHeight:.6,reachM:360,rimFloor:.15,wavelengthM:700,forest:.26,hedgerows:.35,fields:.55,crops:`polder`,farms:10,buildings:`tropical`,erosion:0},monsoon:{forest:.6,fields:.25,farms:6,buildings:`tropical`},alpine:{forest:.32,fields:.05},caldera:{forest:.06,terrace:.55,ridged:.45,hedgerows:0,fields:0,farms:1,farmBuildings:!1},foundry:{forest:.2,hedgerows:.55,fields:.55,farms:8},ruinspires:{forest:.1,hedgerows:.2,fields:.1,farms:3,farmBuildings:!1},blackglass:{forest:.1,hedgerows:.2,fields:.1,farms:2,buildings:`nordic`,farmBuildings:!1},titan_gorge:{forest:.02,hedgerows:0,farms:1,farmBuildings:!1},skybridge:{forest:.05,hedgerows:0,farms:1,farmBuildings:!1},polders:{enclosure:.04,hillHeight:.35,reachM:420,rimFloor:.12,wavelengthM:820,forest:.12,hedgerows:.55,fields:.8,crops:`polder`,farms:12,buildings:`polder`,erosion:0},copper_mesa:{forest:.03,hedgerows:0,farms:2,farmBuildings:!1},airfield:{enclosure:.18,hillHeight:1.2,reachM:360,rimFloor:.18,wavelengthM:700,forest:.62,hedgerows:.12,fields:.3,crops:`steppe`,farms:5,buildings:`steppe`},oasis:{enclosure:.32,hillHeight:1.3,forest:.02,hedgerows:0,fields:0,farms:4,buildings:`arid`},whiteout:{forest:0,ridged:.4,hedgerows:0,fields:0,farms:0},orchard:{forest:.4,hedgerows:.75,fields:.65,farms:12},longleaf:{forest:.62,hedgerows:.2,fields:.15,farms:6},mangrove:{enclosure:.04,hillHeight:.35,reachM:420,rimFloor:.12,wavelengthM:820,forest:.42,hedgerows:0,fields:0,farms:6,buildings:`tropical`,erosion:0},saltwind:{forest:.14,terrace:.35,hedgerows:.35,fields:.3,crops:`steppe`,farms:7,buildings:`steppe`},reservoir:{forest:.5,fields:.15,farms:6},mars:{forest:0,hedgerows:0,fields:0,farms:0},moon:{forest:0,hillHeight:1.6,hedgerows:0,fields:0,farms:0},cliffbridge:{forest:.36,hedgerows:.7,fields:.65,farms:9}};function nl(e,t,n){return{...el[e??`rolling`]??el.rolling,...n?tl[n]??{}:{},...t??{}}}function X(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function rl(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var il=70,al=190,ol=90,sl=300;function cl(e,n,r,i=[],c=null){let l=new at({random:rl((e^11582949)>>>0)}),{enclosure:u,hillHeight:d,reachM:f,rimFloor:p,wavelengthM:m,ridged:h,terrace:g}=r,_=r.erosion>0&&!r.classic?ht((e^58381)>>>0,{baseWavelengthM:620,gullyWavelengthM:180,gullyOctaves:2,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.5,concavity:1.1,contrast:r.erosion,smoothM:0},[560,1500]):null,v=1/Math.max(120,m),y=r.openArcs?.length?r.openArcs:null;function b(e,t){if(!y)return 0;let n=(o(e,t)*180/Math.PI+360)%360,r=0;for(let[e,t]of y){let i=((t-e)%360+360)%360,a=((n-e)%360+360)%360,o=a<=i?Math.min(a,i-a):-Math.min(a-i,360-a);r=Math.max(r,X(-6,8,o))}return r}let x=(Math.max(0,Math.min(1,u))*2-1)*.75,S=NaN,C=NaN,w=0;function T(e,t){return e===S&&t===C||(S=e,C=t,w=D(e,t)),w}function E(e,t,n,r){let i=r;if(t<e.minX-i||t>e.maxX+i||n<e.minZ-i||n>e.maxZ+i)return i;for(let r=0;r+1<e.xs.length;r++){let o=e.xs[r],s=e.zs[r],c=e.xs[r+1]-o,l=e.zs[r+1]-s,u=Math.max(0,Math.min(1,((t-o)*c+(n-s)*l)/(c*c+l*l))),d=a(t-o-c*u,n-s-l*u);d<i&&(i=d)}return i}function D(e,t){let n=al;for(let r=0;r<i.length;r++)n=E(i[r],e,t,n);return 1-X(il,al,n)}let O=i.filter(e=>(e.holdM??0)>0);function k(e,t){let n=0;for(let r=0;r<O.length;r++){let i=O[r],a=E(i,e,t,sl);a<sl&&(n=Math.max(n,i.holdM*(1-X(ol,sl,a))))}return n}let A=NaN,j=NaN,M=0;function N(e,t){return e===A&&t===j||(A=e,j=t,M=P(e,t)),M}function P(e,t){let n=X(-.55,.55,l.noise(e*82e-5+17.3,t*82e-5-41.9)*.8+l.noise(e*.0019-5.1,t*.0019+23.7)*.25+x);return i.length&&(n*=1-.9*T(e,t)),y&&(n*=1-b(e,t)),n}function F(e,t){return X(330,450,Math.min(Math.abs(e),Math.abs(t)))}function I(e,t,n){let r=y?p+(Math.min(p,.12)-p)*b(e,t):p;return Wc*(r+(1-r)*n)*(1-.55*F(e,t))}let L=NaN,R=NaN,z=0;function B(e,t){return e===L&&t===R||(L=e,R=t,z=V(e,t)),z}function V(e,t){let n=e+l.noise(e*.0024+3.7,t*.0024-8.1)*90,r=t+l.noise(e*.0024-12.2,t*.0024+6.4)*90,i=n*v,a=r*v,o=l.noise(i+51.3,a-7.7),s=l.noise(i*2.07-13.1,a*2.07+29.5),c=l.noise(i*4.31+7.9,a*4.31-61.2),u=X(-.55,.85,(o*(1-h)+((1-Math.abs(o))*2-1.15)*h)*.62+s*.27+c*.11);if(g<=0)return u;let d=u*3+c*.18,f=Math.floor(d),p=d-f;return u+(Math.max(0,Math.min(1,(f+X(.4,.6,p))/3))-u)*g}function H(e,t,n,r){let a=I(e,t,r),o=B(e,t);i.length&&(o*=1-.65*T(e,t));let s=l.noise(e*.0031+91.1,t*.0031-33.3)*55,c=n-470+s,u=f*(1.3-.7*r),p=1+1.1*X(u,u+520,c),m=d*(.12+.88*o)*(.5+.5*r)*p;if(y&&(m*=1-.9*b(e,t)),_){let r=X(20,120,n-512);r>0&&(m*=1+(_.multiplier(e,t)-1)*r)}let h=X(-25,u,c);return a+(m-a)*h}let U=c?c.sample():{active:0,hedge:0,edgeM:1e9,boundary:0},W=rl((e^15851989)>>>0),G=(W()<.5?-1:1)*(.12+.24*W()),K=c?c.heading:G,q=s(K),ee=t(K),te=Kc[r.crops]??Kc.temperate,ne=NaN,re=NaN,ie=0,ae=0;function oe(e,t){if(e!==ne||t!==re){let n=e*q+t*ee,r=t*q-e*ee;ie=(n+22*l.noise(e*.0011+5.1,t*.0011-3.7))/Gc,ae=(r+22*l.noise(e*.0011-8.2,t*.0011+6.6))/Gc,ne=e,re=t}return Yc.a=ie,Yc.b=ae,Yc}let se=(e,t)=>Xc(e*1.618+t*311.7+.5),ce=1024,le=2049,ue=[new Uint8Array(le),new Uint8Array(le)];for(let e=0;e<2;e++)for(let t=0;t<le;t++){let n=se(t-ce,e);ue[e][t]=+(n<te[e])|(n<te[e]*qc?2:0)}let de=(e,t,n)=>{let r=e+ce;return r>=0&&r<le?(ue[t][r]&n)!==0:se(e,t)<te[t]*(n===2?qc:1)},fe=(e,t)=>de(e,t,1),pe=(e,t)=>de(e,t,2);function me(e,t){let n=Math.floor(e);for(let e=0;e<64&&!fe(n,t);e++)n--;return n}function he(e,t){let{a:n,b:r}=oe(e,t),i=0;for(let e=0;e<2;e++){let t=e?r:n,a=Math.round(t);if(!fe(a,e))continue;let o=Math.abs(t-a)*Gc;if(o>=5)continue;let s=me(e?n:r,1-e);Xc(a*3.7+s*11.3+e*5.9)>.8||(i=Math.max(i,1-X(2,5,o)))}return i}function ge(e,t){return l.noise(e*.0024-33.1,t*.0024+57.9)*.62+l.noise(e*.0062+12.4,t*.0062-8.8)*.3+l.noise(e*.019-2.2,t*.019+4.6)*.08+(B(e,t)-.5)*.35}let _e=(()=>{let e=Math.max(0,Math.min(1,r.forest));if(e<=0)return 1/0;if(e>=1)return-1/0;let t=[];for(let e=20;e<=400;e+=40)for(let n=0;n<236;n++){let r=n/236*4,i=Math.floor(r),a=r-i,o=-512-e+a*(1024+2*e),s=512+e,c=i===0?o:i===1?s:i===2?-o:-s,l=i===0?s:i===1?-o:i===2?-s:o;t.push(ge(c,l))}return t.sort((e,t)=>e-t),t[Math.min(t.length-1,Math.floor((1-e)*t.length))]})(),ve=NaN,ye=NaN,be=0;function xe(e,t){return e===ve&&t===ye||(be=Ce(e,t),ve=e,ye=t),be}let Se=new Map;function Ce(e,t){if(!Number.isFinite(_e))return+(_e<0);if(r.fields<=0||c){let n=Math.max(Math.abs(e),Math.abs(t))-512,r=_e+.18*(1-X(30,160,n))+.08*(1-X(160,320,n));return X(r-.025,r+.025,ge(e,t))}let{a:n,b:i}=oe(e,t),a=me(n,0),o=me(i,1),s=(a+4096)*8192+(o+4096),l=Se.get(s);l===void 0&&(l=we(a,o),Se.set(s,l));let u=Math.max(Math.abs(e),Math.abs(t))-512,d=_e+.06+.3*(1-X(40,190,u))+.12*(1-X(190,380,u));return Math.max(l,X(d,d+.05,ge(e,t)))}function we(e,t){let n=e+1,r=t+1;for(let e=0;e<64&&!fe(n,0);e++)n++;for(let e=0;e<64&&!fe(r,1);e++)r++;let i=(e+n)*.5*Gc,a=(t+r)*.5*Gc,o=i*q-a*ee,s=i*ee+a*q,c=(e,t)=>{let n=Math.max(Math.abs(e),Math.abs(t))-512;return .3*(1-X(40,190,n))+.12*(1-X(190,380,n))},l=1/0;for(let[i,a]of[[e,t],[n,t],[n,r],[e,r]]){let e=i*Gc,t=a*Gc;l=Math.min(l,Math.max(Math.abs(e*q-t*ee),Math.abs(e*ee+t*q))-512)}return+(l>70&&ge(o,s)>_e+c(o,s))}if(r.classic){let e=e=>{let t=X(430,512,e);return t*t*n};return{settings:r,fieldAngle:0,liftAt:(t,n,r)=>e(r),rimFactorAt:()=>1,handOverAt:(e,t)=>1-X(140,460,Math.max(Math.abs(e),Math.abs(t))-512),woodsAt:()=>0,hedgeAt:()=>0,traceHedgeLines:()=>[],parcelTintAt:(e,t,n)=>(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n),trackAt:(e,t,n)=>(n[0]=0,n[1]=0,n[2]=0,n[3]=0,n)}}return{settings:r,fieldAngle:K,hedgeAt(e,t){if(c){let n=X(25,110,Math.max(Math.abs(e),Math.abs(t))-512);return n<=0?0:(c.at(e,t,U),U.active>0?U.hedge*n*(1-xe(e,t)):0)}if(r.hedgerows<=0)return 0;let n=X(25,110,Math.max(Math.abs(e),Math.abs(t))-512);if(n<=0)return 0;let i=he(e,t);return i<=0?0:i*X(-.3,0,l.noise(e*.017+3.3,t*.017-7.1))*n*r.hedgerows},traceHedgeLines(e,t){if(c)return Uc(c,512,c.boundary>2.5?Math.min(e,260):e,t??(()=>!0),(e,t)=>X(25,110,Math.max(Math.abs(e),Math.abs(t))-512)*(1-xe(e,t)));let n=[];if(r.hedgerows<=0)return n;let i=(512+e)*Math.SQRT2+40,a=Math.ceil(i/Gc)+2;for(let o=0;o<2;o++)for(let s=-a;s<=a;s++){if(!fe(s,o))continue;let a=null,c=()=>{a&&a.xs.length>=2&&n.push(a),a=null};for(let n=-i;n<=i;n+=8){let i=s*Gc,u=0,d=0,f=()=>{o===0?(u=i*q-n*ee,d=i*ee+n*q):(u=n*q-i*ee,d=n*ee+i*q)};f();let p=Math.max(Math.abs(u),Math.abs(d))-512;if(p<-10||p>e+40){c();continue}for(let e=0;e<3;e++){let e=oe(u,d);i-=((o?e.b:e.a)-s)*Gc,f()}let m=Math.max(Math.abs(u),Math.abs(d))-512;if(m<20||m>e||t&&!t(u,d)){c();continue}let h=oe(u,d),g=me(o?h.a:h.b,1-o),_=0;Xc(s*3.7+g*11.3+o*5.9)<=.8&&(_=X(-.3,0,l.noise(u*.017+3.3,d*.017-7.1))*X(25,110,m)*Math.min(1,r.hedgerows*1.25),_>0&&(_*=1-xe(u,d))),a||={xs:[],zs:[],w:[]},a.xs.push(u),a.zs.push(d),a.w.push(_)}c()}return n},trackAt(e,t,n){if(n[0]=0,n[1]=0,n[2]=0,n[3]=0,r.fields<=0||c)return n;let i=X(20,80,Math.max(Math.abs(e),Math.abs(t))-512)*(1-.6*xe(e,t))*Math.min(1,r.fields*1.5);if(i<=.02)return n;let{a:o,b:s}=oe(e,t),l=o,u=s,d=oe(e+3,t).a,f=Yc.b,p=oe(e,t+3).a,m=Yc.b,h=[3/Math.max(1e-6,a(d-l,p-l)),3/Math.max(1e-6,a(f-u,m-u))];for(let e=0;e<2;e++){let t=e?u:l,r=e?l:u,a=Math.round(t),o=NaN;for(let t=0;t<48&&Number.isNaN(o);t++)pe(a+t,e)?o=a+t:t>0&&pe(a-t,e)&&(o=a-t);let s=999;!Number.isNaN(o)&&Xc(o*2.3+Math.floor(r/Jc)*17.9+e*3.3)<.7&&(s=Math.max(-999,Math.min(999,((t-o)*h[e]-4)/i))),n[e*2]=s+1e3,n[e*2+1]=Number.isNaN(o)?0:o}return n},parcelTintAt(e,t,n){if(n[0]=0,n[1]=0,n[2]=0,n[3]=1,c)return n[3]=1-(1-xe(e,t))*(1-.7*X(.62,.92,B(e,t))),n;if(r.fields<=0)return n;let i=X(0,40,Math.max(Math.abs(e),Math.abs(t))-512);if(i<=0)return n;let a=Math.min(1,r.fields*1.25)*i*(1-xe(e,t))*(1-.7*X(.62,.92,B(e,t)));if(a<=.002)return n;let{a:o,b:s}=oe(e,t),l=me(o,0)*7919+me(s,1)*104729,u=$c(r.crops,Xc(l)),d=u[3]<1,f=(d?.78:.9)+(d?.44:.2)*Xc(l+31),p=a*u[3];return n[0]=u[0]*f*p,n[1]=u[1]*f*p,n[2]=u[2]*f*p,n[3]=1-p,n},woodsAt:xe,liftAt(e,t,r){if(r<=430)return 0;let i=N(e,t),a=I(e,t,i)/Wc,o=X(430,512,r),s=o*o*a,c=s;if(r>470){let n=X(470,510,r);c=s+(H(e,t,r,i)-s)*n}return c*n},rimFactorAt(e,t){return I(e,t,N(e,t))/Wc},handOverAt(e,t){return 1-X(330,820,Math.max(Math.abs(e),Math.abs(t))-512+l.noise(e*.0019-71.7,t*.0019+14.9)*110-(O.length?k(e,t):0))}}}var ll={bank:1/2.5,ditch:1/1.2},ul=8;function dl(e){if(!e?.length)return null;let t=[];for(let n of e){if(!n||n.path.length<2||!(n.widthM>0)||!Number.isFinite(n.level))throw Error(`canal: a path of two points or more, a width and a level`);if(n.ends===`square`&&n.path.length!==2)throw Error(`canal: square ends take a straight two-point path`);let e=n.path.length-1,r=new Float64Array(e),i=new Float64Array(e),a=new Float64Array(e),o=new Float64Array(e),s=new Float64Array(e),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<e;t++){let[e,f]=n.path[t],[p,m]=n.path[t+1];r[t]=e,i[t]=f,a[t]=p-e,o[t]=m-f,s[t]=a[t]*a[t]+o[t]*o[t],c=Math.min(c,e,p),l=Math.max(l,e,p),u=Math.min(u,f,m),d=Math.max(d,f,m)}let f=n.widthM/2,p=n.bankSlope??ll[n.profile??`bank`],m=n.shelfM??Math.min(2,n.widthM/4),h=f+ul/p;t.push({ax:r,az:i,dx:a,dz:o,len2:s,minX:c-h,maxX:l+h,minZ:u-h,maxZ:d+h,half:f,level:n.level,slope:p,shelf:Math.min(m,f),reach:h,squareLen:n.ends===`square`?Math.sqrt(s[0]):0,depth:n.depthM!==void 0&&n.depthM>0?n.depthM:NaN})}return{canals:t}}function fl(e,t,n){if(t<e.minX||t>e.maxX||n<e.minZ||n>e.maxZ)return 1/0;if(e.squareLen>0){let r=t-e.ax[0],i=n-e.az[0],o=e.squareLen,s=(r*e.dx[0]+i*e.dz[0])/o,c=Math.abs(r*e.dz[0]-i*e.dx[0])/o,l=s<0?-s:s>o?s-o:0;return l>0?e.half+a(Math.max(0,c-e.half),l):c<e.half?e.half-Math.min(e.half-c,s,o-s):c}let r=1/0;for(let i=0;i<e.ax.length;i++){let a=t-e.ax[i],o=n-e.az[i],s=e.len2[i]>0?Math.max(0,Math.min(1,(a*e.dx[i]+o*e.dz[i])/e.len2[i])):0,c=a-s*e.dx[i],l=o-s*e.dz[i],u=c*c+l*l;u<r&&(r=u)}return Math.sqrt(r)}function pl(e,t,n,r,i,a){if(a>=1)return r;let o=r;for(let r of e.canals){let e=fl(r,t,n);if(!(e<r.reach))continue;let a=r.level-(r.depth===r.depth?r.depth:i),s;s=e<=r.half-r.shelf?a:e<=r.half?a+(r.level-a)*((e-(r.half-r.shelf))/Math.max(1e-6,r.shelf)):r.level+(e-r.half)*r.slope,s<o&&(o=s)}return o<r?r+(o-r)*(1-a):r}function ml(e,t,n){let r=0;for(let i of e.canals){let e=fl(i,t,n);if(!(e<i.half+1))continue;let a=e<=i.half-1?1:1-(e-(i.half-1))/2;if(a>r&&(r=a),r>=1)break}return r}function hl(e,t,n){let r=1/0,i=NaN;for(let a of e.canals){let e=fl(a,t,n);e<a.half+1&&e<r&&(r=e,i=a.level)}return i}function gl(e,t,n,r=1.5){for(let i of e.canals)if(fl(i,t,n)<i.half+r)return!0;return!1}var _l=1.6,vl=.4,yl=.05,bl=.8,xl=1,Sl=.25,Cl=.5,wl=.42;function Tl(e){let n=(e.yawDeg??0)*Math.PI/180;return{c:s(n),s:t(n),hw:e.widthM/2,hl:e.lengthM/2}}function El(e,t,n,r){let i=n-e.x,o=r-e.z,s=Math.abs(i*t.c-o*t.s)-t.hw,c=Math.abs(i*t.s+o*t.c)-t.hl;return a(Math.max(0,s),Math.max(0,c))+Math.min(0,Math.max(s,c))}function Dl(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ol(e){if(!e?.length)return null;for(let t of e)if(!t||!(t.widthM>2)||!(t.lengthM>2)||!Number.isFinite(t.x)||!Number.isFinite(t.z))throw Error(`paddy: a position, a width and a length over 2 m`);return{paddies:e,frames:e.map(Tl),floors:null}}function kl(e,t){let n=new Float64Array(e.paddies.length);e.paddies.forEach((r,i)=>{let a=e.frames[i],o=[];for(let e=-a.hl;e<=a.hl+1e-6;e+=2)for(let n=-a.hw;n<=a.hw+1e-6;n+=2)o.push(t(r.x+a.s*e+a.c*n,r.z+a.c*e-a.s*n));o.sort((e,t)=>e-t),n[i]=o[o.length>>1]}),e.floors=n}function Al(e,t,n,r){let i=e.floors;if(i===null)return r;let a=-1/0,o=0,s=0;for(let r=0;r<e.paddies.length;r++){let c=El(e.paddies[r],e.frames[r],t,n);if(c>=8.6)continue;if(c<=0)return i[r];if(c<2.3){let e=i[r]+vl*Dl(0,.3*_l,c)*(1-Dl(_l,2.3,c));e>a&&(a=e)}let l=1-Dl(_l,8.6,c);l>o&&(o=l,s=i[r])}let c=o>0?r+(s-r)*o:r;return a>c?a:c}function jl(e){let t=e.floors;if(t===null)throw Error(`paddy: the floors are resolved before the water`);return e.paddies.map((n,r)=>{let i=e.frames[r];return{path:[[n.x-i.s*i.hl,n.z-i.c*i.hl],[n.x+i.s*i.hl,n.z+i.c*i.hl]],widthM:n.widthM,level:t[r]-yl,ends:`square`,bankSlope:xl,shelfM:bl,depthM:Sl,name:`paddy ${r}`}})}function Ml(e,t,n){let r=e.floors;if(r===null)return NaN;let i=2.3,a=NaN;for(let o=0;o<e.paddies.length;o++){let s=El(e.paddies[o],e.frames[o],t,n);s<i&&(i=s,a=r[o]-yl)}return a}var Nl=.6;function Pl(e){let t=e.floors;return t===null?[]:e.paddies.map((n,r)=>{let i=e.frames[r];return{x:n.x,z:n.z,c:i.c,s:i.s,hw:i.hw+Nl,hl:i.hl+Nl,level:t[r]-yl}})}function Fl(e,t,n){for(let r=0;r<e.paddies.length;r++)if(El(e.paddies[r],e.frames[r],t,n)<2.1)return!0;return!1}function Il(e,t,n){for(let r=0;r<e.paddies.length;r++)if(El(e.paddies[r],e.frames[r],t,n)<12.6)return!0;return!1}function Ll(e,t,n,r){let i=e.floors;if(i===null)return null;for(let a=0;a<e.paddies.length;a++){let o=e.paddies[a],s=e.frames[a],c=t-o.x,l=n-o.z,u=c*s.c-l*s.s,d=c*s.s+l*s.c;if(Math.abs(u)>s.hw-.9||Math.abs(d)>s.hl-.9)continue;let f=(Math.round(u/Cl+.5)-.5)*Cl,p=(Math.round(d/wl+.5)-.5)*wl;return r.x=o.x+s.c*f+s.s*p,r.z=o.z-s.s*f+s.c*p,r.level=i[a]-yl,r.depthM=Sl,r}return null}var Rl=Math.PI*2,zl=.58,Bl=(e,t)=>e+t-e*t,Vl=.6,Hl=4096;function Ul(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var Wl=e=>e===void 0?[]:Array.isArray(e)?e:[e];function Gl(e){return((90-e*180/Math.PI)%360+360)%360}function Kl(e,n){let r=Math.PI/2-n.azimuthDeg*Math.PI/180,i=Math.abs(o(t(e-r),s(e-r))),a=Math.min(175,Math.max(10,n.widthDeg))*Math.PI/360;return 1-Ul(a*(n.shoulder??zl),a,i)}function ql(e,t){let n=0;for(let r of Wl(t))n=Math.max(n,Kl(e,r));return n}function Jl(e,n,r,i=512){let a=Math.PI/2-r.azimuthDeg*Math.PI/180,o=s(a),c=t(a),l=e*o+n*c-i/Math.max(Math.abs(o),Math.abs(c)),u=Math.max(240,Math.min(480,(r.coastReachM??0)*1.5+80)),d=r.bankProfile?1-Ul(0,u,l):0,f=1-d*.75;return 1-Ul(-18*f,22*f,Yl(e,n,r,i)+2*f*d)}function Yl(e,n,r,i=512){let a=Math.PI/2-r.azimuthDeg*Math.PI/180,o=s(a),c=t(a),u=i/Math.max(Math.abs(o),Math.abs(c)),d=e-o*u,f=n-c*u,p=d*o+f*c,m=-d*c+f*o,h=Math.min(175,Math.max(10,r.widthDeg))*Math.PI/360,g=e=>{let n=i*l(h*(r.shoulder??zl))+Math.max(0,e)*l(h*.72),o=Ul(0,160,e),s=t(e*.004+a*3)*Math.min(90,n*.12)*o,c=(t(e*.012+a)*.7+t(e*.031-a)*.3)*Math.min(28,n*.05)*o,u=Ul(150,700,e)*Math.min(260,n*.3),d=(t(e*.0021+a*5+1.3)*.55+t(e*.0057-a*2)*.3+t(e*.0149+a*7)*.15)*u,f=(t(e*.0019-a*4+.4)*.55+t(e*.0063+a*3)*.3+t(e*.0137-a*6)*.15)*u;return[s-n-c+d,s+n+c+f]},[_,v]=g(p),y=r.bankProfile,b=Math.max(240,Math.min(480,(r.coastReachM??0)*1.5+80));if(y&&p<b){let e=g(b),t=g(b-1),n=g(b+1),r=Math.max(0,p)/b,i=r*r,a=i*r,o=o=>(2*a-3*i+1)*y[o]+(a-2*i+r)*b*y[o+2]+(-2*a+3*i)*e[o]+(a-i)*b*(n[o]-t[o])*.5;_=o(0),v=o(1)}return Math.max(_-m,m-v,-p)}var Xl=`
vec2 seaBanks(float along, vec4 o, float halfSize) {
  float width = halfSize * tan(o.y * o.z) + max(0.0, along) * tan(o.y * 0.72);
  float grow = smoothstep(0.0, 160.0, along);
  float bend = sin(along * 0.004 + o.x * 3.0) * min(90.0, width * 0.12) * grow;
  float recess = (sin(along * 0.012 + o.x) * 0.7 + sin(along * 0.031 - o.x) * 0.3) * min(28.0, width * 0.05) * grow;
  float far = smoothstep(150.0, 700.0, along) * min(260.0, width * 0.3);
  float lowCoast = (sin(along * 0.0021 + o.x * 5.0 + 1.3) * 0.55 + sin(along * 0.0057 - o.x * 2.0) * 0.3
    + sin(along * 0.0149 + o.x * 7.0) * 0.15) * far;
  float highCoast = (sin(along * 0.0019 - o.x * 4.0 + 0.4) * 0.55 + sin(along * 0.0063 + o.x * 3.0) * 0.3
    + sin(along * 0.0137 - o.x * 6.0) * 0.15) * far;
  return vec2(bend - width - recess + lowCoast, bend + width + recess + highCoast);
}
float seaCoastWeight(vec2 world, vec4 o, vec4 profile, float halfSize) {
  vec2 direction = vec2(cos(o.x), sin(o.x));
  vec2 p = world - direction * (halfSize / max(abs(direction.x), abs(direction.y)));
  float along = dot(p, direction), across = dot(p, vec2(-direction.y, direction.x));
  vec2 banks = seaBanks(along, o, halfSize);
  float length = clamp(o.w * 1.5 + 80.0, 240.0, 480.0);
  if (profile.y > profile.x + 1.0 && along < length) {
    float t = max(0.0, along) / length, t2 = t * t, t3 = t2 * t;
    vec2 tangent = (seaBanks(length + 1.0, o, halfSize) - seaBanks(length - 1.0, o, halfSize)) * 0.5;
    banks = (2.0 * t3 - 3.0 * t2 + 1.0) * profile.xy + (t3 - 2.0 * t2 + t) * length * profile.zw
      + (-2.0 * t3 + 3.0 * t2) * seaBanks(length, o, halfSize) + (t3 - t2) * length * tangent;
  }
  float mouth = profile.y > profile.x + 1.0 ? 1.0 - smoothstep(0.0, length, along) : 0.0;
  float scale = 1.0 - mouth * 0.75;
  return 1.0 - smoothstep(-18.0 * scale, 22.0 * scale,
    max(max(banks.x - across, across - banks.y), -along) + 2.0 * scale * mouth);
}
`;function Zl(e,n,r){let i=0;for(let a of Wl(n)){let n=Math.PI/2-a.azimuthDeg*Math.PI/180,c=Math.abs(o(t(e-n),s(e-n))),l=Math.min(175,Math.max(10,a.widthDeg))*Math.PI/360;i=Math.max(i,1-Ul(l+r*.35,l+r,c))}return i}function Ql(e,t){let n=null,r=0;for(let i of Wl(t)){let t=Kl(e,i);t>r&&(n=i,r=t)}return n}function $l(e,{stepM:t=4,minRunM:n=40,insetM:r=20,wetThreshold:i=.5}={}){let a=e.size/2-r,s=[],c=[e=>[a,e],e=>[-e,a],e=>[-a,-e],e=>[e,-a]],l=(t,n)=>e.getHeightAt(t,n),u=(e,t,n)=>{let r=o(t,e);if(n!==null){for(;r<n-Math.PI;)r+=Rl;for(;r>n+Math.PI;)r-=Rl}return r},d=null,f=null,p=()=>{d&&d.samples*t>=n&&s.push(d),d=null};for(let n of c)for(let r=-a;r<=a+1e-6;r+=t){let[t,a]=n(r),o=u(t,a,f);f=o,e.getWaterMaskAt(t,a)>=i?(d||={angleStart:o,angleEnd:o,levelSum:0,samples:0},d.angleEnd=o,d.levelSum+=l(t,a),d.samples++):p()}p();let m=[];for(let e of s){let n=m[m.length-1];n&&e.angleStart-n.angleEnd<=t/a*1.5+1e-6?(n.angleEnd=e.angleEnd,n.levelSum+=e.levelSum,n.samples+=e.samples):m.push({...e})}if(m.length>1){let e=m[0],n=m[m.length-1];e.angleStart+Rl-n.angleEnd<=t/a*1.5+1e-6&&(e.angleStart=n.angleStart-Rl,e.levelSum+=n.levelSum,e.samples+=n.samples,m.pop())}return m.map(e=>{let t=(e.angleStart+e.angleEnd)/2,n=(e.angleEnd-e.angleStart)/2,r=Math.min(175,Math.max(10,n/Vl*180/Math.PI+1.5));return{azimuthDeg:Math.round(Gl(t)*100)/100,widthDeg:Math.round(r*2*100)/100,level:Math.round(e.levelSum/e.samples*1e3)/1e3,shoulder:Vl,source:`edge`}})}function eu(e){let t=[];for(let n=0;n<4;n++){let r=e[n];t.push(r?new j(Math.PI/2-r.azimuthDeg*Math.PI/180,Math.min(175,Math.max(10,r.widthDeg))*Math.PI/360,r.shoulder??zl,r.coastReachM??0):new j(0,0,1,0))}return t}function tu(e){return Array.from({length:4},(t,n)=>new j(...e[n]?.bankProfile??[0,0,0,0]))}function nu(e,n,r){let i=Math.PI/2-e.azimuthDeg*Math.PI/180,a=s(i),o=t(i),c=r/Math.max(Math.abs(a),Math.abs(o)),l=e=>{let t=t=>(n(a*(c+e)-o*t,o*(c+e)+a*t)?.wetness??0)>=.5;if(!t(0))return null;let i=e=>{let n=0,i=4;for(;i<r*2&&t(i*e);)n=i,i+=4;for(let r=0;r<12;r++){let r=(n+i)/2;t(r*e)?n=r:i=r}return(n+i)*.5*e};return[i(-1),i(1)]},u=l(0),d=l(-4),f=l(4);if(u&&d&&f)return[u[0],u[1],Math.max(-1,Math.min(1,(f[0]-d[0])/8)),Math.max(-1,Math.min(1,(f[1]-d[1])/8))]}function ru(e,t){return Math.abs(((e-t)%360+540)%360-180)}function iu(e,t,n){let r=Oi(n).color,i=e?[{shoulder:zl,source:`authored`,...e,colorHex:e.colorHex??r}]:[];if(t&&typeof t.getWaterMaskAt==`function`&&typeof t.getHeightAt==`function`&&Number.isFinite(t.size))for(let e of $l(t))i.some(t=>ru(t.azimuthDeg,e.azimuthDeg)<(t.widthDeg+e.widthDeg)/2)||i.push({...e,colorHex:r});let a=t&&typeof t.getOutlandWaterAt==`function`?t.getOutlandWaterAt:null,o=t&&Number.isFinite(t.size)?t.size/2:512;for(let e of i)e.coastReachM=ou(e,a,o),e.source===`edge`&&a&&(e.bankProfile=nu(e,a,o));return i}function au(e,t){if(t)return[0,24];let n=Math.max(0,e??0);return[n*.12,n*.5+8]}function ou(e,n,r=512){if(!n)return 0;let i=Math.PI/2-e.azimuthDeg*Math.PI/180,a=s(i),o=t(i),c=r/Math.max(Math.abs(a),Math.abs(o)),l=0;for(let e=4;e<=900;e+=4){let t=c+e,r=n(a*t,o*t);if(r&&r.wetness>=.5)l=e;else if(e-l>48)break}return l}var su=8;function*cu(e,t,n=512,r=Hl,{cellM:i=16,depthM:o=0,wetThreshold:s=.02,ramp:c}={}){if(!t)return lu(e,n,r,{depthM:o});if(!e.length)return null;let l=[],u=[],d=[],f=new Map,p=(r,i)=>{let a=t(r,i);if((a?.wetness??0)>=1)return a;let o=Math.max(Math.abs(r),Math.abs(i))-n,s=0,c=a?.level??e[0].level;for(let t of e){let[e,l]=au(t.coastReachM,t.bankProfile),u=Jl(r,i,t,n)*Ul(e,l,o);u>s&&(s=u,u>(a?.wetness??0)&&(c=t.level))}let l=Bl(a?.wetness??0,s);return l>0?{wetness:l,level:c}:null},m=(e,t,n=i)=>{let r=null,a=0;for(let[i,o]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,0]]){let c=p(e+i*n,t+o*n);c&&c.wetness>=s&&c.wetness>a&&(a=c.wetness,r=c.level)}return r},h=(e,t,n)=>{let r=`${e},${t}`,a=f.get(r);if(a!==void 0)return a;let s=l.length/3;f.set(r,s);let d=e*i,m=t*i,h=o;return c&&(h=ki(Ul(c[0],c[1],p(d,m)?.wetness??0),o)),l.push(d,n+h,m),u.push(0,1,0),s},g=Math.min(Math.ceil(1024/(i*4))*4,Math.ceil(r/i)),_=Math.ceil(r/(i*4))*4,v=_>g?[[1,0,g],[4,g,_]]:[[1,0,g]];for(let[e,t,o]of v)for(let s=-o,c=0;s<o;s+=e,c++)for(let l=-o;l<o;l+=e){l===-o&&c>0&&c%su===0&&(yield);let u=(l+e*.5)*i,f=(s+e*.5)*i;if(Math.max(Math.abs(u),Math.abs(f))<Math.max(n,t*i)||a(u,f)>r)continue;let p=m(u,f,e*i);if(p===null)continue;let g=[[l,s],[l,s+e],[l+e,s+e],[l+e,s]],_=[];for(let n=0;n<4;n++){let r=g[n],i=g[(n+1)%4],a=e>1&&Math.max(Math.abs((r[0]+i[0])/2),Math.abs((r[1]+i[1])/2))===t?e:1;for(let e=0;e<a;e++)_.push(h(r[0]+(i[0]-r[0])*e/a,r[1]+(i[1]-r[1])*e/a,p))}if(_.length===4)d.push(_[0],_[1],_[3],_[3],_[1],_[2]);else{let t=h(l+e/2,s+e/2,p);for(let e=0;e<_.length;e++)d.push(t,_[e],_[(e+1)%_.length])}}if(!d.length)return null;let y=new T;return y.setAttribute(`position`,new S(l,3)),y.setAttribute(`normal`,new S(u,3)),y.setIndex(d),y.computeBoundingSphere(),y}function lu(e,n=512,r=Hl,{arcStepDeg:i=2,radialSegments:a=4,depthM:o=0}={}){let c=[],l=[],u=[];for(let d of e){let e=Math.PI/2-d.azimuthDeg*Math.PI/180,f=Math.min(175,Math.max(10,d.widthDeg))*Math.PI/360,p=d.shoulder??zl,m=f*(p+(1-p)*.5),h=Math.max(2,Math.ceil(m*2/(i*Math.PI/180))),g=c.length/3;for(let i=0;i<=h;i++){let u=e-m+m*2*(i/h),f=s(u),p=t(u),g=(n-12)/Math.max(Math.abs(f),Math.abs(p));for(let e=0;e<=a;e++){let t=g+(r-g)*(e/a);c.push(f*t,d.level+o,p*t),l.push(0,1,0)}}let _=a+1;for(let e=0;e<h;e++)for(let t=0;t<a;t++){let n=g+e*_+t,r=n+_,i=n+1,a=r+1;u.push(n,r,i,r,a,i)}}if(!u.length)return null;let d=new T;return d.setAttribute(`position`,new S(c,3)),d.setAttribute(`normal`,new S(l,3)),d.setIndex(u),d.computeBoundingSphere(),d}var uu=.015,du=4,fu=.5,pu=[[0,0],[1,0],[0,1],[1,1],[.5,.5]];function mu(e){let t=e.getPaddyWaterLevelAt;return!t||!e.getPaddyWaterQuads?.().length?null:(n,r,i)=>{for(let[a,o]of pu)if(!Number.isNaN(t.call(e,n+a*i,r+o*i)))return!0;return!1}}function hu(e){let t=String(e);return/[.e]/.test(t)?t:`${t}.0`}function gu(e){let t=Math.ceil(e.size/8),n=t+1,r=e.size/t,i=e.size/2,a=t*du,o=r/du,s=new Uint8Array(a*a),c=0,l=(t,n)=>(c++,e.getWaterMaskAt(t,n)),u=new Float32Array(n*n);for(let e=0;e<n;e++)for(let t=0;t<n;t++)u[e*n+t]=l(t*r-i,e*r-i);let d=mu(e);for(let e=0;e<t;e++)for(let c=0;c<t;c++){let t=e*n+c,f=u[t],p=u[t+1],m=u[t+n],h=u[t+n+1],g=(c+.5)*r-i,_=(e+.5)*r-i,v=NaN;if(Math.max(f,p,m,h)<=.002&&(v=l(g,_),v<=.002)||d?.(c*r-i,e*r-i,r))continue;let y=e*du,b=c*du;if(Math.min(f,p,m,h)>=fu&&(Number.isNaN(v)&&(v=l(g,_)),v>=fu))for(let e=0;e<du;e++)s.fill(1,(y+e)*a+b,(y+e)*a+b+du);else for(let e=0;e<du;e++){let t=-i+(y+e+.5)*o;for(let n=0;n<du;n++)l(-i+(b+n+.5)*o,t)>=.015&&(s[(y+e)*a+b+n]=1)}}return{size:e.size,cells:a,cellM:o,water:s,samples:c}}var _u=2,vu=[.17,.15,.09],yu=1;function bu(e,t,n,r){let i=Math.min(r-1,Math.max(0,Math.floor((e+t)/n)));return i>0&&e<Math.fround(i*n-t)?i--:i<r-1&&e>=Math.fround((i+1)*n-t)&&i++,i}function xu(e,t,n,r){let i=r+1,a=n.size/r,o=n.size/2,s=Math.fround(o);return(c,l)=>{if(!Number.isFinite(c)||!Number.isFinite(l)||c<-s||c>s||l<-s||l>s)return n.getHeightAt(c,l);let u=bu(c,o,a,r),d=bu(l,o,a,r),f=d*r+u;if(!(t[f>>3]&1<<(f&7)))return n.getHeightAt(c,l);let p=Math.fround(u*a-o),m=Math.fround((u+1)*a-o),h=Math.fround(d*a-o),g=Math.fround((d+1)*a-o),_=(c-p)/(m-p),v=(l-h)/(g-h),y=d*i+u,b=e[y],x=e[y+1],S=e[y+i],C=e[y+i+1];return _+v<=1?b*(1-_-v)+x*_+S*v:x*(1-v)+S*(1-_)+C*(_+v-1)}}var Su=3.5,Cu=Object.freeze({colourM:25,alphaM:15,shallowAlpha:.35}),wu=Object.freeze({turquoise:.6,deepBlue:.8,deepDarken:.5}),Tu=Object.freeze({slope:.08,lengthM:55,classicNormal:.6}),Eu=1.25,Du=[8,60];function Ou(e){return Math.min(Du[1],Math.max(Du[0],Eu/Math.max(e,.001)))}function*ku(e,t,n,r=null){let i=e.image,a=i?.width??0,o=i?.height??0,s=i?.data;if(!s||!a||!o||s.length<a*o*4)return null;let c=Math.min(512,a,o),l=t/c,u=1e9,d=new Float32Array(c*c),f=new Int32Array(c*c).fill(-1);for(let e=0;e<c;e++){let t=Math.min(o-1,Math.floor((e+.5)*o/c));for(let r=0;r<c;r++){let i=Math.min(a-1,Math.floor((r+.5)*a/c)),o=e*c+r;s[(t*a+i)*4+2]/255<n?(d[o]=0,f[o]=o):d[o]=u}}let p=Math.SQRT2,m=(e,t,n)=>{d[t]+n<d[e]&&(d[e]=d[t]+n,f[e]=f[t])};for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=e*c+t;d[n]!==0&&(t>0&&m(n,n-1,1),e>0&&(m(n,n-c,1),t>0&&m(n,n-c-1,p),t<c-1&&m(n,n-c+1,p)))}for(let e=c-1;e>=0;e--)for(let t=c-1;t>=0;t--){let n=e*c+t;d[n]!==0&&(t<c-1&&m(n,n+1,1),e<c-1&&(m(n,n+c,1),t<c-1&&m(n,n+c+1,p),t>0&&m(n,n+c-1,p)))}let h=new Map,g=e=>{if(!r||e<0)return 0;let n=h.get(e);return n===void 0&&(n=Ou(r((e%c+.5)*l-t/2,(Math.floor(e/c)+.5)*l-t/2)),h.set(e,n)),n},_=new Uint8Array(c*c*2),v=performance.now();for(let e=0;e<c*c;e++)_[e*2]=Math.min(255,Math.round(d[e]>=u?255:d[e]*l)),_[e*2+1]=Math.min(255,Math.round(g(f[e]))),(e&31)==31&&performance.now()-v>=8&&(yield,v=performance.now());let b=new y(_,c,c,x,R);return b.minFilter=A,b.magFilter=A,b.wrapS=b.wrapT=k,b.name=`shallow-water-shore-distance`,b.needsUpdate=!0,b}function*Au(e){let n=Math.ceil(e.size/8),r=n+1,i=e.size/n,a=e.size/2,o=new Float32Array(r*r);for(let t=0;t<r;t++){for(let n=0;n<r;n++)o[t*r+n]=e.getWaterMaskAt(n*i-a,t*i-a);yield}let c=new Int32Array(r*r).fill(-1),l=new Uint8Array(Math.ceil(n*n/8)),u=e.getPaddyWaterQuads?.()??[],d=(t,n)=>e.getPaddyWaterLevelAt?.(t,n)??NaN,f=mu(e),p=[],m=[],h=[],g=(t,n)=>{let r=t*i-a,o=n*i-a;return e.getHeightAt(r,o)+(e.getWaterDepthAt?.(r,o)??0)},_=e.getWaterBodySurfaceAt,v=(e,t)=>{if(_){let n=_(e*i-a,t*i-a);if(n===n)return n}return g(e,t)};function y(e,t){let n=t*r+e;if(c[n]>=0)return c[n];let s=e*i-a,l=t*i-a,u=p.length/3;c[n]=u;let d=o[n]>.002?v(e,t):g(e,t);if(o[n]<=.002){let n=-1/0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let s=e+a,c=t+i;(a||i)&&s>=0&&c>=0&&s<r&&c<r&&o[c*r+s]>.002&&(n=Math.max(n,v(s,c)))}n>-1/0&&(_||d>n+yu)&&(d=n)}return p.push(s,d,l),m.push(0,1,0),u}for(let t=0;t<n;t++){for(let s=0;s<n;s++){let c=t*r+s;if(Math.max(o[c],o[c+1],o[c+r],o[c+r+1])<=.002&&e.getWaterMaskAt((s+.5)*i-a,(t+.5)*i-a)<=.002||f?.(s*i-a,t*i-a,i))continue;let u=y(s,t),d=y(s+1,t),p=y(s,t+1),m=y(s+1,t+1);h.push(u,p,d,d,p,m);let g=t*n+s;l[g>>3]|=1<<(g&7)}yield}for(let e of u){let t=Math.max(1,Math.round(2*e.hw/_u)),n=Math.max(1,Math.round(2*e.hl/_u)),r=p.length/3;for(let r=0;r<=n;r++)for(let i=0;i<=t;i++){let a=-e.hw+2*e.hw*i/t,o=-e.hl+2*e.hl*r/n;p.push(e.x+e.s*o+e.c*a,e.level,e.z+e.c*o-e.s*a),m.push(0,1,0)}for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=r+e*(t+1)+n,a=i+1,o=i+t+1,s=o+1;h.push(i,o,a,a,o,s)}yield}if(!h.length)return null;let b=new T;b.setAttribute(`position`,new S(p,3)),b.setAttribute(`normal`,new S(m,3)),b.setIndex(h),b.computeBoundingSphere();let x=b.getAttribute(`position`);for(let e=0;e<c.length;e++)o[e]=c[e]<0?NaN:x.getY(c[e]);b.userData.landRiseAt=(n,r)=>{let i=e.getHeightAt(n,r),a=i;for(let i=0;i<12;i++){let o=i*Math.PI/6;for(let i of[15,30])a=Math.max(a,e.getHeightAt(n+s(o)*i,r+t(o)*i))}return(a-i)/30},u.length&&(b.userData.paddyQuads=u.slice(0,16));let C=xu(o,l,e,n);return{geometry:b,heightAt:u.length?(e,t)=>{let n=d(e,t);return n===n?n:C(e,t)}:C}}var ju=8,Mu=3.4,Nu=1.8,Pu=`
      uniform sampler2D uOceanDisp;   // (λDx, Dy, λDz, foam) per cascade tile
      uniform sampler2D uOceanDeriv;  // (dDy/dx, dDy/dz, λ dDx/dx, λ dDz/dz)
      uniform vec3 uOceanPatch;       // cascade patch sizes (m), large to small
      uniform vec4 uOceanGrid;        // (grid n, rows per tile, cascades, active 0/1)
      uniform vec4 uOceanLook;        // (whitecap foam, shore break, caustics, significant wave height m)
      varying vec2 vOceanLag;         // the vertex's world xz before the displacement: the Lagrangian sample point
      varying float vOceanWet;
      float oceanPatch(float c) { return c < 0.5 ? uOceanPatch.x : (c < 1.5 ? uOceanPatch.y : uOceanPatch.z); }
      vec2 oceanUv(vec2 xz, float c) {
        vec2 f = fract(xz / oceanPatch(c));
        return vec2(f.x + 0.5 / uOceanGrid.x, (f.y * uOceanGrid.x + 0.5 + c * uOceanGrid.y) / (uOceanGrid.y * uOceanGrid.z));
      }`,Fu=`
  ${Xl}
  uniform vec4 uOutlandOpenings[4];
  uniform vec4 uOutlandBanks[4];
  uniform float uOutlandOpeningCount;
  float outlandSectorWet(vec2 world, float distanceM) {
    if (uOutlandOpeningCount < 0.5) return smoothstep(uOutlandSeaBlend.x, uOutlandSeaBlend.y, distanceM);
    float wet = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uOutlandOpeningCount) break;
      vec4 o = uOutlandOpenings[i];
      vec4 profile = uOutlandBanks[i];
      float sector = seaCoastWeight(world, o, profile, uWaterSize * 0.5);
      float far = profile.y > profile.x + 1.0 ? smoothstep(0.0, 24.0, distanceM) : smoothstep(o.w * 0.12, o.w * 0.5 + 8.0, distanceM);
      wet = max(wet, sector * far);
    }
    return wet;
  }
`;function*Iu(e,t,n,r,i,a){return Oi(r).kind!==`coast`||!a?null:yield*ku(t,n,i[0]+.02,e.userData.landRiseAt??null)}function Lu(e,t,n,r,i,o,s=null,c=null,l=null,u=null,f=void 0){let p=Oi(i),m={value:0},h={value:new j(.45,Su,1.15,.35)},g=f;if(g===void 0){let n=Iu(e,t,r,i,o,u),a=n.next();for(;!a.done;)a=n.next();g=a.value}let _={value:new j(+!!g,Cu.colourM,Cu.alphaM,Cu.shallowAlpha)},y=p.seaTurquoise??wu.turquoise,x=p.seaDeepBlue??wu.deepBlue,S=p.seaSkyGrade??0,C={value:new j(y,x,wu.deepDarken,S)},w=(u?.state.swellDirDeg??0)*Math.PI/180,T={value:new j(u?Tu.slope:0,Tu.lengthM,w,u?Tu.classicNormal:1)},E={value:new j(1,0,1,0)},O={value:new b(1,0,0)},k=Array.from({length:ju},()=>new j(0,0,0,1)),A=Array.from({length:ju},()=>new j(0,0,Mu,Nu)),M={value:0},N=e.userData.paddyQuads??[],P=Array.from({length:16},(e,t)=>N[t]?new j(N[t].x,N[t].z,N[t].c,N[t].s):new j),F=Array.from({length:16},(e,t)=>N[t]?new d(N[t].hw,N[t].hl):new d),L=new v({color:p.color,roughness:p.roughness,metalness:0,envMapIntensity:1,transparent:!0,opacity:p.opacity,depthWrite:!1,side:2});L.forceSinglePass=!0,L.name=`water:${p.kind}`;let R=e=>{Object.assign(e.uniforms,{uWaterMask:{value:t},uWaterWave:{value:n},uWaterSize:{value:r},uWaterTime:m,uWaterRamp:{value:new d(...o)},uWaterFlow:{value:new d(p.flowX,p.flowZ)},uWaterShore:{value:new D(p.shoreColor)},uWaterShallow:{value:new D(p.shallowColor)},uWaterFoam:{value:p.foam},uWaterWaveScale:{value:p.waveScale},uWaterWaveStrength:{value:p.waveStrength},uWaterDebug:{value:0},uWaterWakeA:{value:k},uWaterWakeB:{value:A},uWaterWakeCount:M,uWaterRipple:c?.stateUniform??{value:null},uWaterRippleParams:{value:c?.params??new j(1,0,0,0)},uWaterRippleTexel:{value:c?.texel??new d(1,1)},uOutlandWater:{value:l?.texture??null},uOutlandWaterSize:{value:l?.sizeM??0},uOutlandOpenings:{value:eu(l?.openings??[])},uOutlandBanks:{value:tu(l?.openings??[])},uOutlandOpeningCount:{value:Math.min(4,l?.openings?.length??0)},uOutlandSeaBlend:{value:new d(...l?.sectorBlend??[120,360])},uOceanDisp:u?.displacement??{value:null},uOceanDeriv:u?.derivative??{value:null},uOceanPatch:{value:u?.patches??new b(400,96,12)},uOceanGrid:{value:u?.grid??new j(128,129,3,0)},uOceanLook:{value:new j(u?.state.foam??0,u?.state.breakers??0,u?.state.caustics??0,u?.hs??0)},uOceanDepth:{value:p.depthM},uWaterQa:h,uPaddyA:{value:P},uPaddyB:{value:F},uPaddyCount:{value:Math.min(16,N.length)},uPaddyMud:{value:new b(...vu)},uShoreDist:{value:g},uSeaShelf:_,uSeaTint:C,uSwell:T,uSeaLook:E,uSeaRough:O}),L.userData.waterShader=e,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      varying vec3 vWaterWorld;
      ${Pu}
      uniform sampler2D uWaterMask;
      uniform float uWaterSize;
      uniform vec2 uWaterRamp;
      uniform sampler2D uOutlandWater;
      uniform float uOutlandWaterSize;
      uniform vec2 uOutlandSeaBlend;
      ${Fu}
      /** The sheet's wetness at a vertex — the fragment rule (the square's mask ramp, the apron's contour past the edge). */
      float oceanVertexWet(vec2 xz) {
        vec2 uv = (xz + uWaterSize * 0.5) / uWaterSize;
        float pastEdgeM = max(max(-uv.x, uv.x - 1.0), max(-uv.y, uv.y - 1.0)) * uWaterSize;
        float edgeWet = smoothstep(uWaterRamp.x, uWaterRamp.y, texture2D(uWaterMask, clamp(uv, 0.0, 1.0)).b);
        float wet = mix(edgeWet, 1.0, smoothstep(0.0, 320.0, pastEdgeM));
        if (uOutlandWaterSize > 0.5 && pastEdgeM > 0.0) {
          float coast = texture2D(uOutlandWater, xz / uOutlandWaterSize + 0.5).r;
          float sector = outlandSectorWet(xz, pastEdgeM);
          wet = smoothstep(uWaterRamp.x, uWaterRamp.y, coast + sector - coast * sector);
        }
        return wet;
      }`),e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 oceanWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        vOceanLag = oceanWorld.xz;
        float oceanWet = oceanVertexWet(oceanWorld.xz);
        vOceanWet = oceanWet;
        if (uOceanGrid.w > 0.5) {
          vec3 oceanD = texture2D(uOceanDisp, oceanUv(oceanWorld.xz, 0.0)).xyz;
          float oceanLift = smoothstep(0.06, 0.55, oceanWet);
          transformed += oceanD * oceanLift;
          transformed.y += clamp(oceanD.y / max(uOceanLook.w, 0.02), 0.0, 1.0) * 0.05 * uOceanLook.y * (1.0 - oceanLift) * step(0.001, oceanWet);
        }
      }`),e.vertexShader=e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWaterWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vWaterWorld;
      ${N.length?`uniform vec4 uPaddyA[16]; uniform vec2 uPaddyB[16]; uniform float uPaddyCount; uniform vec3 uPaddyMud;`:``}
      uniform sampler2D uWaterMask;
      uniform sampler2D uWaterWave;
      uniform float uWaterSize;
      uniform float uWaterTime;
      uniform vec2 uWaterRamp;
      uniform vec2 uWaterFlow;
      uniform vec3 uWaterShore;
      uniform vec3 uWaterShallow;
      uniform float uWaterFoam;
      uniform float uWaterWaveScale;
      uniform float uWaterWaveStrength;
      uniform float uWaterDebug;
      uniform vec4 uWaterWakeA[8];
      uniform vec4 uWaterWakeB[8];
      uniform int uWaterWakeCount;
      uniform sampler2D uWaterRipple;
      uniform vec4 uWaterRippleParams;
      uniform vec2 uWaterRippleTexel;
      uniform sampler2D uOutlandWater;   // round 47: the map's bay contours baked past the square (R = wetness)
      uniform float uOutlandWaterSize;   // 0 = no contour (frozen fields, receipts): the round-40 ramp alone
      uniform vec2 uOutlandSeaBlend;
      ${Fu}     // round 47: metres past the edge where the open-sea sector fades in / is open
      /** Water pass 8: 1 inside the reactive field's window around the camera focus, 0 past its fade band. */
      float waterRippleWindow(vec2 world) {
        if (uWaterRippleParams.w < 0.5) return 0.0;
        vec2 off = abs(world - uWaterRippleParams.yz) / uWaterRippleParams.x;
        return 1.0 - smoothstep(0.36, 0.44, max(off.x, off.y));
      }
      float waterHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float waterValueNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(waterHash(i), waterHash(i + vec2(1.0, 0.0)), u.x), mix(waterHash(i + vec2(0.0, 1.0)), waterHash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      /** Water pass 5: sediment / weed-bed field, 0..1, ~45 m and ~17 m octaves. */
      float waterTurbidityField(vec2 world) {
        float n = waterValueNoise(world / 45.0) * 0.65 + waterValueNoise(world / 17.0 + vec2(3.7, 9.1)) * 0.35;
        return smoothstep(0.25, 0.85, n);
      }
      float waterDeep;
      float waterBank;
      float waterGrazing;
      float waterTurbidity;
      ${Pu}
      uniform float uOceanDepth;      // the map's wading depth (m): getWaterDepthAt's bed law, evaluated here from the mask
      uniform vec4 uWaterQa;          // 2026-10-04 (QA: WATER_ENV_NORMAL / _GRAZING, WATER_SPEC_CAP, WATER_BODY_GRAZE): the sky's reflection at normal and grazing incidence, the specular cap, the body's darkening at grazing
      float oceanBed;                 // the bed under this fragment (m below the surface) by that law
      uniform sampler2D uShoreDist;   // 2026-10-04: metres from the shore (R8, one metre a unit; the coast with an FFT ocean)
      uniform vec4 uSeaShelf;         // (on, the colour's shelf m, the clarity's shelf m, the alpha at the shore)
      uniform vec4 uSeaTint;          // (the shelf's turquoise share, the deep blue's share, the deep body's darkening, the sky grade: WaterContactProfile.seaSkyGrade)
      uniform vec4 uSwell;            // (the swell's slope, its length m, its heading rad, the tiled ripple's scale on an FFT sea)
      uniform vec3 uSeaRough;         // 2026-10-05: (the open sea's sun-lobe roughness share, -, -)
      uniform vec4 uSeaLook;          // 2026-10-05: (the sky mirror's grazing exponent, the per-coast shelf's share, its width's scale, the sun glints' cap on the open sea — 0: the joint cap)
      float seaShoreM;
      float seaShelfM;
      float oceanDebug;
    `),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 waterUV = (vWaterWorld.xz + uWaterSize * 0.5) / uWaterSize;
      // Round 40 (2026-09-22): the sea apron past the square (edgeWater.ts) shares this material. Past the edge the
      // mask has no meaning, so the apron continues the edge texel's wetness (the bay may be a shoal there) and deepens
      // to open water over the next 320 m — no colour step at the seam, no shore ramp or foam line offshore.
      // Round 47 (2026-09-23, owner: "evident right angle with shore and water at the border"): past the edge the
      // wetness is the map's own bay contour (uOutlandWater, baked over ±1536 m) blended toward open sea between 120
      // and 360 m out, so the apron's shoreline is the bay's curve continued, not a chord or a cell edge.
      vec2 waterUvC = clamp(waterUV, 0.0, 1.0);
      float pastEdgeM = max(max(-waterUV.x, waterUV.x - 1.0), max(-waterUV.y, waterUV.y - 1.0)) * uWaterSize;
      float edgeWet = smoothstep(uWaterRamp.x, uWaterRamp.y, texture2D(uWaterMask, waterUvC).b);
      float wet = mix(edgeWet, 1.0, smoothstep(0.0, 320.0, pastEdgeM));
      if (uOutlandWaterSize > 0.5 && pastEdgeM > 0.0) {
        // the same authored ramp the square applies to its mask: the apron ends where the sheet inside would, not up the bank
        float coast = texture2D(uOutlandWater, vWaterWorld.xz / uOutlandWaterSize + 0.5).r;
        float sector = outlandSectorWet(vWaterWorld.xz, pastEdgeM);
        wet = smoothstep(uWaterRamp.x, uWaterRamp.y, coast + sector - coast * sector);
      }
      // Round 66: the run-up. Where the bank band meets the strand the long cascade's crest pushes the water's edge a
      // little way up the sand and the trough draws it back (the swash of a breaking wave), so the edge breathes with
      // the swell instead of standing on one mask contour. The sheet is a thin film there; its alpha stays low.
      oceanBed = uOceanDepth * wet * wet * (3.0 - 2.0 * wet);
      if (uOceanGrid.w > 0.5 && wet < 0.22) {
        float swashCrest = clamp(texture2D(uOceanDisp, oceanUv(vOceanLag, 0.0)).y / max(uOceanLook.w, 0.02) * 1.4, 0.0, 1.0);
        wet = max(wet, mix(wet, 0.09, swashCrest * uOceanLook.y * smoothstep(0.003, 0.025, wet) * (1.0 - smoothstep(0.0, 0.22, wet))));
      }
      ${N.length?`// (the paddies' look pass) a paddy's own rectangle: its water whatever the mask carries there (a landform-gated
      // map's mask channel is its landform, not its water: Caldera)
      float paddyW = 0.0;
      for (int i = 0; i < 16; i++) {
        if (float(i) >= uPaddyCount) break;
        vec2 pd = vWaterWorld.xz - uPaddyA[i].xy;
        float pAcross = abs(pd.x * uPaddyA[i].z - pd.y * uPaddyA[i].w) - uPaddyB[i].x;
        float pAlong = abs(pd.x * uPaddyA[i].w + pd.y * uPaddyA[i].z) - uPaddyB[i].y;
        paddyW = max(paddyW, 1.0 - smoothstep(-0.6, 0.0, max(pAcross, pAlong)));
      }
      wet = max(wet, paddyW);`:``}
      if (wet < ${hu(uu)}) discard;
      vec3 eye = normalize(cameraPosition - vWaterWorld);
      float grazing = pow(1.0 - abs(eye.y), 3.0);
      waterGrazing = grazing;
      waterDeep = smoothstep(0.18, 0.86, wet);
      waterBank = smoothstep(0.015, 0.20, wet) * (1.0 - smoothstep(0.32, 0.74, wet));
      // 2026-10-04 (the sea's shelf): the metres from the shore stand in for the depth — the body's share of the colour
      // rises over the shelf, not over the mask's few-metre ramp (which painted the bay deep right up to the sand)
      vec2 seaShore = uSeaShelf.x > 0.0 ? texture2D(uShoreDist, waterUvC).rg * 255.0 : vec2(0.0);
      seaShoreM = seaShore.x + (uSeaShelf.x > 0.0 ? max(pastEdgeM, 0.0) : 0.0);
      // (2026-10-05: the shelf's width follows the coast — a beach holds a wide one, a steep coast drops off in metres)
      seaShelfM = mix(uSeaShelf.y, max(seaShore.y * uSeaLook.z, 4.0), uSeaLook.y * step(0.5, seaShore.y));
      waterDeep = mix(waterDeep, 1.0 - exp(-seaShoreM / seaShelfM), uSeaShelf.x);
      ${N.length?`waterDeep *= 1.0 - 0.85 * paddyW; // (the paddies' look pass: a quarter metre, no deep body)`:``}
      // Water 2026-09-12: the bed shows through the shallows — the deep colour
      // rises out of a sunlit bank tint instead of one flat sheet.
      // Water pass 5 (2026-09-13): the bank colour reaches further into the body
      // (0.05..0.75 -> 0.02..0.90) so a lake is not one saturated sheet 20 m out.
      // (2026-10-04: on the shelf a sand bed's turquoise, past it the deep blue — SEA_TINT)
      vec3 seaShallowCol = mix(uWaterShallow, vec3(0.028, 0.45, 0.42), uSeaTint.x * uSeaShelf.x);
      vec3 seaDeepTarget = vec3(0.006, 0.065, 0.195);
      #ifdef USE_FOG
      // (2026-10-24, seaSkyGrade) the deep water the depth of the place's own horizon haze, not a clear sky's navy
      seaDeepTarget = mix(seaDeepTarget, fogColor * 0.18, uSeaTint.w);
      #endif
      vec3 seaDeepCol = mix(diffuseColor.rgb, seaDeepTarget, uSeaTint.y * uSeaShelf.x);
      diffuseColor.rgb = mix(seaShallowCol, seaDeepCol, smoothstep(0.02, 0.90, waterDeep));
      ${N.length?`diffuseColor.rgb = mix(diffuseColor.rgb, uPaddyMud, 0.75 * paddyW);`:``}
      // Water pass 4 (2026-09-13, owner: "significantly better, more varied,
      // more like real life"): the deep body darkens harder and the surface
      // leans on what the SKY does — mirror-like at grazing angles, bed and
      // body colour when looked into — instead of one saturated sheet.
      diffuseColor.rgb *= mix(0.90, mix(0.58, uSeaTint.z, uSeaShelf.x), waterDeep);
      diffuseColor.rgb *= 1.0 - uWaterQa.w * grazing;
      // (2026-10-04: clear over the shelf — the bed shows through its first metres — opaque past it)
      float seaOpacity = mix(opacity, mix(uSeaShelf.w, opacity, 1.0 - exp(-seaShoreM / (uSeaShelf.z * seaShelfM / uSeaShelf.y))), uSeaShelf.x);
      diffuseColor.a = smoothstep(0.0, 0.55, wet) * mix(mix(seaOpacity, 0.86, grazing), 1.0, smoothstep(900.0, 1600.0, pastEdgeM));
      ${N.length?`diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.84), paddyW); // (silt over the dark wet mud)`:``}
      // Blend the last ocean cells into their continuous ground receiver. The
      // finite carrier must never reveal its stair-stepped outer grid edge.
      if (uOutlandOpeningCount > 0.5) diffuseColor.a *= 1.0 - smoothstep(${Hl-192}.0, ${Hl}.0, length(vWaterWorld.xz));
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 waveUV = vWaterWorld.xz * uWaterWaveScale;
      vec2 drift = uWaterFlow * uWaterTime;
      vec4 waveNear = texture2D(uWaterWave, waveUV + drift);
      vec4 waveBroad = texture2D(uWaterWave, waveUV * 0.61 - drift * 0.7);
      vec2 wave = waveNear.xy * 2.0 - 1.0;
      // water pass 3 (2026-09-12): the broad swell carries more of the relief so
      // the open sea keeps the 1049e4e bay's long wave bands, not just fine chop
      wave += (waveBroad.xy * 2.0 - 1.0) * 0.9;
      // Water pass 4: a fine, faster ripple layer breaks the two-scale pattern
      // into sun sparkle instead of a printed texture.
      vec4 waveFine = texture2D(uWaterWave, waveUV * 2.7 + drift * 1.9 + vec2(0.37, 0.11));
      wave += (waveFine.xy * 2.0 - 1.0) * 0.35;
      // 2026-10-04 (the sea's swell): where the FFT ocean runs the tiled ripple steps back (SEA_CLASSIC_NORMAL), and three
      // long-crested trains a little apart in length and heading beat into wave groups (SEA_SWELL_*); each fades where the
      // pixel can no longer hold it, and over the bank band like the FFT's own swell
      wave *= uOceanGrid.w > 0.5 ? uSwell.w : 1.0;
      vec2 swellN = vec2(0.0);
      float swellFoot = length(fwidth(vWaterWorld.xz));
      // (2026-10-05: the trains only where a pixel can still hold the longest of them — past that every fade is zero)
      if (uSwell.x > 0.0 && swellFoot < uSwell.y * 0.41) {
        for (int si = 0; si < 3; si++) {
          float lam = uSwell.y * (si == 0 ? 1.0 : si == 1 ? 0.87 : 1.17);
          float fade = 1.0 - smoothstep(lam * 0.12, lam * 0.35, swellFoot);
          if (fade <= 0.0) continue;
          float hdg = uSwell.z + (si == 0 ? 0.0 : si == 1 ? 0.14 : -0.10);
          float share = si == 0 ? 0.45 : si == 1 ? 0.33 : 0.22;
          float kS = 6.2831853 / lam;
          vec2 dS = vec2(cos(hdg), sin(hdg));
          float ph = kS * dot(dS, vWaterWorld.xz) - sqrt(9.81 * kS) * uWaterTime + float(si) * 2.1;
          swellN += dS * (cos(ph) * share * uSwell.x * fade);
        }
        swellN *= smoothstep(0.06, 0.55, wet);
      }
      // Water pass 6 (2026-09-14, owner: "more interactive") pushed concentric rings out
      // of every vehicle. Water pass 7 (2026-09-20, owner: "right now it's just a bunch of
      // radiating circles that follow you"): each vehicle is a hull footprint with a
      // heading and a speed. A standing hull only laps the water at its skirt; a moving
      // one throws a bow wave, two diverging arms, transverse waves between them and a
      // churned wash lane that fades out behind the stern. Everything is built in the
      // hull frame, so the pattern trails the vehicle instead of pulsing around it, and
      // a fragment beyond a slot's reach skips that slot entirely.
      float wakeFoam = 0.0;
      float wakeWash = 0.0;
      // Water pass 8 (2026-09-23, owner: "not reactive, a static PNG following you"): inside the reactive field's
      // window the surface is the simulated one — its height gradient tilts the normal, its foam whitens, its crests
      // catch light — and the hull-frame pattern below is switched off for every slot the field covers, keeping only
      // the contact line at the skirt. Slots beyond the window (far vehicles, mobile tier) keep the procedural wake.
      float rippleW = waterRippleWindow(vWaterWorld.xz);
      vec2 rippleGrad = vec2(0.0);
      float rippleH = 0.0;
      float rippleFoam = 0.0;
      if (rippleW > 0.001) {
        vec2 ruv = fract(vWaterWorld.xz / uWaterRippleParams.x);
        vec4 rc = texture2D(uWaterRipple, ruv);
        float rr = texture2D(uWaterRipple, ruv + vec2(uWaterRippleTexel.x, 0.0)).r;
        float ru = texture2D(uWaterRipple, ruv + vec2(0.0, uWaterRippleTexel.x)).r;
        rippleGrad = vec2(rr - rc.r, ru - rc.r) / uWaterRippleTexel.y;
        // a real slope, capped: a 30 cm crest over a texel is a breaking face, not a mirror flip
        float gl = length(rippleGrad);
        rippleGrad *= (min(gl, 0.45) / max(gl, 1e-4)) * rippleW;
        rippleH = rc.r * rippleW;
        // the fine wave texture breaks the foam field into streaks and clots instead of a flat white lane
        rippleFoam = rc.a * rippleW * (0.35 + 1.3 * waveFine.x);
      }
      // Round 66 (2026-09-24): the FFT ocean. Each cascade tile contributes its slope (dDy/dx, dDy/dz), the diagonal
      // of its choppy Jacobian (the normal of a displaced surface divides by 1 + λ dDx/dx) and its whitecap foam,
      // weighted by how well this pixel can resolve the tile — a cascade finer than the pixel's footprint fades out
      // instead of aliasing into sparkle (the maps carry no mip chain: the tiles share one texture).
      vec2 oceanSlope = vec2(0.0);
      vec2 oceanJ = vec2(0.0);
      float oceanFoam = 0.0;
      float oceanLift = 0.0;
      float oceanLiftMid = 0.0;
      float oceanFineW = 0.0;
      float oceanWhite = 0.0;
      oceanDebug = 0.0;
      float oceanFootprint = length(fwidth(vOceanLag));
      if (uOceanGrid.w > 0.5) {
        for (int c = 0; c < 3; c++) {
          float texel = oceanPatch(float(c)) / uOceanGrid.x;
          float w = 1.0 - smoothstep(texel * 1.5, texel * 5.0, oceanFootprint);
          if (w < 0.002) continue;
          vec2 ouv = oceanUv(vOceanLag, float(c));
          vec4 dv = texture2D(uOceanDeriv, ouv);
          vec4 dp = texture2D(uOceanDisp, ouv);
          oceanSlope += dv.xy * w;
          oceanJ += dv.zw * w;
          oceanFoam += dp.a * w;
          if (c == 0) oceanLift = dp.y;
          if (c == 1) oceanLiftMid = dp.y;
          if (c == 2) oceanFineW = w;
        }
        // the shelf: where the bed rises into the wave band the waves steepen (shoaling) and only the TOP of each
        // crest breaks white as it crosses the bank band — a moving line torn by the fine texture, never a foam band;
        // past the break the whitewater runs up the strand with the crest and drains back (the run-up)
        float bankBand = smoothstep(0.03, 0.16, wet) * (1.0 - smoothstep(0.30, 0.62, wet));
        float crestPhase = (oceanLift + 0.6 * oceanLiftMid) / max(uOceanLook.w, 0.02) * 1.6 + 0.5;
        float crest = smoothstep(0.55, 0.95, crestPhase);
        oceanSlope *= 1.0 + 1.2 * uOceanLook.y * (1.0 - smoothstep(0.08, 0.55, wet));
        float breaker = uOceanLook.y * bankBand * crest;
        float swash = uOceanLook.y * (1.0 - smoothstep(0.0, 0.07, wet)) * smoothstep(0.6, 0.95, crestPhase) * smoothstep(0.015, 0.04, wet);
        // whitecaps only where the Jacobian folded the surface; every foam is torn by the fine wave texture (round 46)
        oceanWhite = oceanFoam * uOceanLook.x * (0.35 + 1.3 * waveFine.x)
          + breaker * (0.3 + 1.4 * waveFine.y) + swash * (0.5 + 0.8 * waveFine.x);
        oceanDebug = uWaterDebug > 4.5 ? 0.0 : uWaterDebug > 3.5 ? oceanFineW : uWaterDebug > 2.5 ? clamp(oceanWhite, 0.0, 1.0)
          : clamp(oceanLift / max(uOceanLook.w, 0.02) + 0.5, 0.0, 1.0);
      }
      vec2 oceanN = vec2(oceanSlope.x / max(1.0 + oceanJ.x, 0.3), oceanSlope.y / max(1.0 + oceanJ.y, 0.3));
      for (int i = 0; i < 8; i++) {
        if (i >= uWaterWakeCount) break;
        vec4 wa = uWaterWakeA[i];
        vec4 wb = uWaterWakeB[i];
        vec2 rel = vWaterWorld.xz - wa.xy;
        float spd = wb.x;
        float hl = wb.z, hw = wb.w;
        float reach = hl + 7.0 + spd * 26.0;
        if (dot(rel, rel) > reach * reach) continue;
        vec2 fwd = wa.zw;
        vec2 side = vec2(-fwd.y, fwd.x);
        float along = dot(rel, fwd);
        float across = dot(rel, side);
        float str = wb.y;
        float phase = float(i) * 1.7;
        // the procedural wake only where the reactive field does not reach this slot's hull
        float proc = 1.0 - waterRippleWindow(wa.xy);
        float mov0 = smoothstep(0.04, 0.35, spd);
        float calm = (1.0 - mov0) * (0.3 + 0.7 * proc);
        float mov = mov0 * proc;
        // Rounded, signed contact distance. A zero distance across the entire rectangular
        // footprint made the old lapping/foam term draw a permanent luminous box.
        float corner = min(0.65, hw * 0.45);
        vec2 q = abs(vec2(along, across)) - vec2(hl, hw) + corner;
        float hullDist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
        // (2026-10-29, the owner: "we still have a square outline when going through water", most on the phone tier, which
        // draws this wake everywhere) the rings round a hull run round an ellipse through its ends, not its plan: the
        // contours of the plan's distance were rounded rectangles, a square drawn in rings round a standing or slow hull.
        // outside: the metres past that ellipse along the ray from the hull's centre.
        float relLen = length(rel);
        float ringR = length(vec2(along, across) / (vec2(hl, hw) + 0.9));
        float outside = max(relLen * (1.0 - 1.0 / max(ringR, 1e-3)), 0.0);
        vec2 radial = rel / max(relLen, 1e-3);
        float lap = sin(outside * 5.5 - uWaterTime * 3.4 + phase) * exp(-outside * 0.9);
        wave += radial * lap * 0.45 * calm * str * proc * smoothstep(0.85, 1.0, ringR);
        // Small glints at the actual contact, torn by moving water, where a moving hull pushes into it: its bow and the
        // fore half of its flanks. A band all round the plan was a white frame round the hull (the owner's square).
        float contactBreak = smoothstep(0.42, 0.78, waveFine.x * 0.65 + waveNear.y * 0.35);
        float contactBand = exp(-pow((hullDist - 0.12) * 3.2, 2.0)) * smoothstep(-0.15, 0.12, hullDist)
          * smoothstep(-0.1 * hl, 0.7 * hl, along);
        wakeFoam += contactBand * contactBreak * 0.10 * mov0 * str;
        // bow wave: a mound pushed ahead of the bow, its slope facing forward on the front face
        float bowCentre = hl + 0.6 + 1.3 * spd;
        float bowAcross = exp(-pow(across / (hw + 1.0), 2.0));
        float bow = exp(-pow((along - bowCentre) * 1.5, 2.0)) * bowAcross;
        wave += fwd * (-(along - bowCentre) * 3.2 * bow) * mov * str;
        wave += side * (-across / (hw + 1.0) * 1.2 * bow) * mov * str;
        wakeFoam += bow * smoothstep(0.35, 1.0, spd) * 0.8 * str * proc; // the field's own bow mound whitens inside the window
        // diverging arms: two crests running back and outward from the bow corners (~23 degrees)
        float behindBow = max(hl - along, 0.0);
        float armLine = hw + behindBow * 0.42;
        float da = (abs(across) - armLine) * 0.92;
        float armEnv = exp(-abs(da) * 0.75) * exp(-behindBow * 0.09) * (1.0 - smoothstep(hl - 1.0, hl + 0.5, along));
        float arm = sin(da * 3.2 - uWaterTime * 1.5 + phase) * armEnv * (0.7 + 0.6 * waveFine.x);
        vec2 armN = normalize(side * sign(across) + fwd * 0.42);
        wave += armN * arm * 0.85 * mov * str;
        wakeFoam += smoothstep(0.5, 1.0, armEnv) * exp(-behindBow * 0.16) * (0.28 + 0.5 * waveNear.y) * mov * str;
        // transverse waves between the arms behind the stern; the wavelength grows with speed
        float behindStern = max(-hl - along, 0.0);
        float inside = 1.0 - smoothstep(armLine - 1.5, armLine, abs(across));
        // (the waves and the wash lane rise behind the stern over a couple of metres: cut at its line, they drew the plan's
        // back edge straight across the water)
        float sternIn = smoothstep(0.0, 2.2, behindStern);
        float trans = sin(behindStern * (1.25 / (0.4 + spd)) + uWaterTime * 0.8) * exp(-behindStern * 0.11) * inside * sternIn;
        wave += fwd * trans * 0.9 * mov * str;
        // wash lane: churned, foamy water the tracks leave behind, spreading and fading out
        float trailLen = hl + 4.0 + spd * 22.0;
        float back = clamp(behindStern / trailLen, 0.0, 1.0);
        float laneHalf = hw * (1.0 + 0.7 * back);
        // the tracks' churn spreading behind: soft across, rising behind the stern from its middle out. A plateau the hull's
        // width with straight sides and a straight front drew a pale box behind it (the owner's square, the phone's stills)
        float acrossN = abs(across) / laneHalf;
        float lane = exp(-acrossN * acrossN * 1.6) * smoothstep(0.0, 2.2, behindStern - 1.4 * acrossN * acrossN);
        float wash = lane * (1.0 - back) * (1.0 - back) * mov * str;
        wakeWash += wash;
        wave += (waveFine.xy * 2.0 - 1.0) * wash * 1.2;
        wakeFoam += wash * (0.16 + 0.6 * smoothstep(0.35, 0.8, waveFine.x * 0.6 + waveNear.y * 0.4));
      }
      // the simulated surface tilts the normal by its real slope (×1.6: a 5 cm ripple still reads at 20 m)
      normal = normalize((viewMatrix * vec4(normalize(vec3(wave.x * uWaterWaveStrength - rippleGrad.x * 1.6 - oceanN.x - swellN.x, 1.0,
        wave.y * uWaterWaveStrength - rippleGrad.y * 1.6 - oceanN.y - swellN.y)), 0.0)).xyz);
      normal *= faceDirection;
      // Surface colour breakup reuses the same two wave fetches: moving
      // two-scale value variation, a shore tint band and sparse crests.
      // diffuseColor is consumed by the lighting pass after this point.
      float broadWave = waveBroad.x;
      float fineWave = waveNear.y;
      diffuseColor.rgb *= 0.96 + (broadWave - 0.5) * 0.22 + (fineWave - 0.5) * 0.06;
      // Water pass 5 (2026-09-13, owner: "more varied colours, more like real
      // life"): a very large-scale drift of the same wave texture stands in for
      // suspended sediment and weed beds — the body brightens and dulls in
      // 40-60 m patches (0.42 x the wave scale) and leans toward the bank colour
      // where it is thick.
      // (a normal-map fetch read as one flat sheet at this scale — a normal map
      // hugs 0.5 — so the field is two octaves of value noise on world position)
      float turbidity = waterTurbidityField(vWaterWorld.xz + drift * 6.0);
      waterTurbidity = turbidity;
      diffuseColor.rgb *= 0.80 + turbidity * 0.40;
      diffuseColor.rgb = mix(diffuseColor.rgb, uWaterShallow * 0.80, smoothstep(0.45, 0.90, turbidity) * 0.38 * waterDeep);
      diffuseColor.rgb = mix(diffuseColor.rgb, uWaterShore, waterBank * (0.24 + broadWave * 0.12));
      diffuseColor.rgb += vec3(0.018, 0.026, 0.028)
        * smoothstep(0.66, 0.90, broadWave) * (0.35 + fineWave * 0.65) * waterDeep;
      // Water 2026-09-12: shoreline foam — broken wave crests pile up on the
      // bank band and a few sparse crests whiten open water on the sea maps.
      float foamBank = smoothstep(0.52, 0.86, broadWave * 0.7 + fineWave * 0.5) * waterBank;
      float foamCrest = smoothstep(0.80, 0.96, broadWave) * smoothstep(0.55, 0.9, fineWave) * waterDeep * 0.6;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.85, 0.84), (foamBank * 0.55 + foamCrest * 0.45) * uWaterFoam);
      // Water pass 8: crests catch the light and troughs darken; the field's foam is churn and breaking water
      diffuseColor.rgb *= 1.0 + clamp(rippleH, -0.2, 0.2) * 0.6;
      wakeFoam += rippleFoam * 0.45 + smoothstep(0.25, 0.60, length(rippleGrad)) * 0.25 * (0.5 + waveFine.y);
      wakeWash += rippleFoam * 0.3;
      // Round 66: whitecaps, the shore break and the run-up whiten through the same foam path as the churn
      wakeFoam += oceanWhite;
      // Water pass 6/7: the wash lane stirs bed sediment into the body colour, and churned
      // water around and behind a vehicle whitens regardless of the map's foam profile.
      diffuseColor.rgb = mix(diffuseColor.rgb, uWaterShallow * 0.95, clamp(wakeWash, 0.0, 1.0) * 0.35 * waterDeep);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.90, 0.90), clamp(wakeFoam, 0.0, 0.85) * 0.85);
    `),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColor *= 0.85;
material.specularF90 = 0.9;
float waterSkyRough = material.roughness;
material.roughness = max(material.roughness * uSeaRough.x, 0.0525);`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`material.roughness = waterSkyRough;
#include <lights_fragment_maps>`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
radiance *= mix(uWaterQa.x, uWaterQa.y, pow(waterGrazing, uSeaLook.x));
radiance *= 1.15 - 0.55 * smoothstep(0.35, 0.85, waterTurbidity);
#ifdef USE_FOG
if (uSeaTint.w > 0.0) { float seaRl = dot(radiance, vec3(0.2126, 0.7152, 0.0722)); vec3 seaHaze = fogColor / max(dot(fogColor, vec3(0.2126, 0.7152, 0.0722)), 1e-4); radiance = mix(radiance, seaHaze * seaRl, uSeaTint.w * (0.5 + 0.5 * waterGrazing)); }
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      // (2026-10-05, the sea's second round; the gauntlet's wave 78: the glitter "tops out at a dull grey-white that never
      // clips"): on the open sea the sun's glints keep their energy over white (uSeaLook.w) while the sky's mirror keeps
      // the cap (a joint cap at 3 whitened the far band); every other water keeps the joint cap
      if (uSeaLook.w > 0.0) outgoingLight -= max(vec3(0.0), reflectedLight.indirectSpecular - vec3(uWaterQa.z))
        + max(vec3(0.0), reflectedLight.directSpecular - vec3(uSeaLook.w));
      else outgoingLight -= max(vec3(0.0), totalSpecular - vec3(uWaterQa.z));
      #if NUM_DIR_LIGHTS > 0
      // the whole body is the shelf: the bed lies the wading depth (≤ 0.8 m) under every fragment, so the network runs
      // wherever the bed shows through the sheet — its share (1 − α) scales the term — and fades with the fine tile
      if (uOceanGrid.w > 0.5 && uOceanLook.z > 0.0) {
        vec3 causticSun = normalize(transpose(mat3(viewMatrix)) * directionalLights[0].direction);
        vec3 causticRay = refract(-causticSun, vec3(0.0, 1.0, 0.0), 0.75);
        vec2 causticEntry = vOceanLag - causticRay.xz * (oceanBed / max(-causticRay.y, 0.2));
        float causticTexel = uOceanPatch.z / uOceanGrid.x;
        float causticFineW = 1.0 - smoothstep(causticTexel * 1.5, causticTexel * 5.0, oceanFootprint);
        vec2 cuv = oceanUv(causticEntry, 2.0);
        vec2 du = vec2(1.0 / uOceanGrid.x, 0.0), dv2 = vec2(0.0, 1.0 / (uOceanGrid.y * uOceanGrid.z));
        float causticLap = (texture2D(uOceanDeriv, cuv + du).x - texture2D(uOceanDeriv, cuv - du).x
          + texture2D(uOceanDeriv, cuv + dv2).y - texture2D(uOceanDeriv, cuv - dv2).y) / (2.0 * causticTexel);
        // the lens constant (1 − 1/n = 0.25) is raised twelvefold: the finest grid resolves ripples of 20 cm and
        // longer, whose curvature is a fraction of the capillary ripples that focus real shallow-water caustics.
        // The concentration 1 / (1 + x) has a positive mean over a zero-mean curvature field (it bleached the whole
        // band white); a bounded odd shaping keeps the network — converging bright, diverging dark — energy-neutral.
        float causticFocus = tanh(-4.5 * oceanBed * causticLap);
        // a real caustic is a bright network over a bed that is barely darker between the lines: the converging half
        // at full weight, the diverging half at a third (the symmetric term read as dark blotches from the chase camera)
        causticFocus = causticFocus > 0.0 ? causticFocus : causticFocus * 0.33;
        float causticGain = uOceanLook.z * causticFineW * smoothstep(0.03, 0.14, oceanBed);
        vec3 causticSunColor = directionalLights[0].color / max(max(directionalLights[0].color.r, max(directionalLights[0].color.g, directionalLights[0].color.b)), 1e-3);
        outgoingLight += causticFocus * causticGain * 0.42 * uWaterShallow * causticSunColor * (1.0 - diffuseColor.a) / max(diffuseColor.a, 0.35);
        if (uWaterDebug > 4.5) oceanDebug = clamp(0.5 + causticFocus * 0.4, 0.0, 1.0);
      }
      #endif
      if (uWaterDebug > 5.5) oceanDebug = clamp(seaShoreM / 120.0, 0.0, 1.0); // 2026-10-04 QA: the metres from the shore
      if (uWaterDebug > 6.5) oceanDebug = clamp(seaShelfM / 120.0, 0.0, 1.0); // 2026-10-05 QA: the shelf's width here
      if (uWaterDebug > 0.5) { outgoingLight = uWaterDebug > 1.5 ? vec3(oceanDebug) : vec3(waterTurbidity); diffuseColor.a = 1.0; }
      #include <opaque_fragment>`),l?.openings?.length&&(e.fragmentShader=Le(e.fragmentShader,`vWaterWorld`))};s?s(L,R):L.onBeforeCompile=R,L.customProgramCacheKey=()=>`shallow-water-v24-${l?.openings?.length?`coast`:`land`}${N.length?`-paddy`:``}`;let z=new I(e,L);return z.name=`shallow_water_${i}`,z.userData.ocean=u,z.matrixAutoUpdate=!1,z.updateMatrix(),z.renderOrder=2,{mesh:z,ripples:c,ocean:u,update(e,t,n){h.value.set(H(`WATER_ENV_NORMAL`,.45),H(`WATER_ENV_GRAZING`,Su),H(`WATER_SPEC_CAP`,1.15),H(`WATER_BODY_GRAZE`,.35)),_.value.set(g?H(`SEA_SHELF`,1):0,H(`SEA_SHELF_COLOUR_M`,Cu.colourM),H(`SEA_SHELF_ALPHA_M`,Cu.alphaM),H(`SEA_SHALLOW_ALPHA`,Cu.shallowAlpha)),C.value.set(H(`SEA_TURQUOISE`,y),H(`SEA_DEEP_BLUE`,x),H(`SEA_DEEP_DARKEN`,wu.deepDarken),H(`SEA_SKY_GRADE`,S)),T.value.set(u?H(`SEA_SWELL_SLOPE`,Tu.slope):0,H(`SEA_SWELL_M`,Tu.lengthM),w,u?H(`SEA_CLASSIC_NORMAL`,Tu.classicNormal):1),E.value.set(H(`WATER_GRAZE_POW`,u?2:1),g?H(`SEA_SHELF_BY_COAST`,1):0,H(`SEA_SHELF_WIDTH_SCALE`,1),u?H(`WATER_GLINT_CAP`,3):0),O.value.set(u?H(`WATER_ROUGH`,.4):1,0,0),Number.isFinite(e)&&e>0&&(m.value+=Math.min(e,.1),u?.update(e),c&&t!==void 0&&n!==void 0&&c.step(e,t,n))},setTime(e){Number.isFinite(e)&&(m.value=Math.max(0,e),u?.setTime(e))},setDisturbances(e){c?.setDisturbances(e);let t=Math.min(ju,e.length);for(let n=0;n<t;n++){let t=e[n],r=t.dirX??0,i=t.dirZ??1,o=a(r,i);Number.isFinite(o)&&o>1e-6?(r/=o,i/=o):(r=0,i=1);let s=Math.abs(t.speed??0),c=Number.isFinite(s)?Math.min(1,s/8):0,l=Number.isFinite(t.strength)?Math.min(1,Math.max(0,t.strength)):0;k[n].set(t.x,t.z,r,i),A[n].set(c,l,Math.max(.5,t.halfLength??Mu),Math.max(.3,t.halfWidth??Nu))}M.value=t}}}var Ru=1/60,zu=9.81,Bu=.7,Vu=.36,Hu=.36,Uu=.3,Wu=8,Gu=()=>!!globalThis.__WORLD_SIM_DEBUG?.noSleep,Ku=3.4,qu=1.8,Ju=`varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Yu=`void main(){ gl_FragColor = vec4(0.0); }`,Xu=`
varying vec2 vUv;
uniform sampler2D tState;
uniform float uTexel;
uniform float uDx;
uniform float uSize;
uniform vec2 uAnchor;
uniform float uDt;
uniform float uGravity;
uniform float uDepth;
uniform float uDamping;
uniform float uFoamDecay;
uniform float uTime;
uniform vec4 uHullA[8];
uniform vec4 uHullB[8];
uniform int uHullCount;
uniform vec4 uImpulse[8];
uniform float uImpulseFoam[8];
uniform int uImpulseCount;
uniform sampler2D tMask;
uniform float uMapSize;
uniform vec2 uRamp;
float wetness(vec2 w) {
vec2 uv = w / uMapSize + 0.5;
if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 1.0;
return smoothstep(uRamp.x, uRamp.y, texture2D(tMask, uv).b);
}
vec2 texelWorld(vec2 uv) {
vec2 w = uv * uSize;
return w + uSize * floor((uAnchor - w) / uSize + 0.5);
}
float hullDistance(vec2 w, vec4 a, vec4 b) {
vec2 rel = w - a.xy;
vec2 fwd = a.zw;
vec2 side = vec2(-fwd.y, fwd.x);
float corner = min(b.x, b.y);
vec2 q = abs(vec2(dot(rel, fwd), dot(rel, side))) - b.xy + corner;
return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
}
float hullPressure(vec2 w) {
float p = 0.0;
for (int i = 0; i < 8; i++) {
if (i >= uHullCount) break;
p += uHullB[i].z * (1.0 - smoothstep(-0.9, 0.1, hullDistance(w, uHullA[i], uHullB[i])));
}
return p;
}
float trackChurn(vec2 w) {
float c = 0.0;
float clots = 0.65 + 0.22 * sin(w.x * 3.7 + w.y * 2.9 - uTime * 4.1)
+ 0.18 * sin(w.x * 7.1 - w.y * 4.3 + uTime * 6.3);
for (int i = 0; i < 8; i++) {
if (i >= uHullCount) break;
vec4 a = uHullA[i];
vec4 b = uHullB[i];
vec2 rel = w - a.xy;
vec2 fwd = a.zw;
vec2 side = vec2(-fwd.y, fwd.x);
float along = dot(rel, fwd);
float across = abs(dot(rel, side));
float lane = smoothstep(b.y - 0.95, b.y - 0.6, across) * (1.0 - smoothstep(b.y + 0.05, b.y + 0.4, across));
float span = 1.0 - smoothstep(b.x, b.x + 0.5, abs(along));
c += b.w * lane * span * (1.0 + smoothstep(b.x - 2.0, b.x, -along));
}
return c * clots;
}
void main() {
vec4 c = texture2D(tState, vUv);
vec4 l = texture2D(tState, vUv - vec2(uTexel, 0.0));
vec4 r = texture2D(tState, vUv + vec2(uTexel, 0.0));
vec4 d = texture2D(tState, vUv - vec2(0.0, uTexel));
vec4 u = texture2D(tState, vUv + vec2(0.0, uTexel));
vec2 w = texelWorld(vUv);
float pl = hullPressure(w - vec2(uDx, 0.0));
float pr = hullPressure(w + vec2(uDx, 0.0));
float pd = hullPressure(w - vec2(0.0, uDx));
float pu = hullPressure(w + vec2(0.0, uDx));
float inv2dx = 0.5 / uDx;
float wet = wetness(w);
float depth = uDepth * mix(0.25, 1.0, wet);
vec2 grad = vec2((r.r + pr) - (l.r + pl), (u.r + pu) - (d.r + pd)) * inv2dx;
vec2 vel = c.gb - uGravity * grad * uDt;
vel *= 1.0 - uDamping * uDt;
vel *= 1.0 - min(1.0, 6.0 * uDt) * (1.0 - wet);
float div = ((r.g - l.g) + (u.b - d.b)) * inv2dx;
float h = c.r - depth * div * uDt;
h *= 1.0 - min(1.0, 3.0 * uDt) * (1.0 - wet);
h = mix(h, (l.r + r.r + u.r + d.r) * 0.25, 0.04);
vel = mix(vel, (l.gb + r.gb + u.gb + d.gb) * 0.25, 0.04);
float foam = mix(c.a, (l.a + r.a + u.a + d.a) * 0.25, 0.05) * exp(-uFoamDecay * uDt);
for (int i = 0; i < 8; i++) {
if (i >= uImpulseCount) break;
vec4 imp = uImpulse[i];
vec2 rel = w - imp.xy;
float g = exp(-dot(rel, rel) / (imp.z * imp.z));
h -= imp.w * g;
foam += uImpulseFoam[i] * g;
}
foam += trackChurn(w) * uDt * 1.25 * wet;
foam += smoothstep(0.70, 1.60, length(vel)) * uDt * 0.35;
foam = clamp(foam, 0.0, 1.0);
vec2 off = abs(w - uAnchor) / uSize;
float window = 1.0 - smoothstep(0.40, 0.47, max(off.x, off.y));
gl_FragColor = vec4(h, vel, foam) * window;
}
`;function Zu(e,t){let n=new _(e,e,{type:M,depthBuffer:!1,stencilBuffer:!1,minFilter:A,magFilter:A,generateMipmaps:!1,wrapS:C,wrapT:C});return n.texture.name=t,n}function Qu(e,t={}){if(!e||typeof e.setRenderTarget!=`function`||typeof e.render!=`function`||(t.tier??K())===`mobile`||q())return null;let n=t.windowM??192,r=t.texels??512,i=n/r,o=Zu(r,`waterRipples.a`),s=Zu(r,`waterRipples.b`),c=Array.from({length:Wu},()=>new j(0,0,0,1)),l=Array.from({length:Wu},()=>new j(Ku,qu,0,0)),u=Array.from({length:Wu},()=>new j(0,0,1,0)),f=Array(Wu).fill(0),p=0,m={tState:{value:o.texture},uTexel:{value:1/r},uDx:{value:i},uSize:{value:n},uAnchor:{value:new d(0,0)},uDt:{value:Ru},uGravity:{value:zu},uDepth:{value:t.depthM??2},uDamping:{value:Bu},uFoamDecay:{value:Vu},uTime:{value:0},uHullA:{value:c},uHullB:{value:l},uHullCount:{value:0},uImpulse:{value:u},uImpulseFoam:{value:f},uImpulseCount:{value:0},tMask:{value:t.mask??null},uMapSize:{value:t.mapSizeM??1024},uRamp:{value:new d(t.ramp?.[0]??.4,t.ramp?.[1]??.78)}},h=new w({uniforms:m,vertexShader:Ju,fragmentShader:Xu,depthTest:!1,depthWrite:!1});h.name=`waterRipples:step`;let g=new w({vertexShader:Ju,fragmentShader:Yu,depthTest:!1,depthWrite:!1});g.name=`waterRipples:reset`;let _=new B(h),v=new B(g),y={value:null},b=new j(n,0,0,0),x=new d(1/r,i),S=e,C=0,T=!1,E=!1,D=0,O=0,k=!1,A=0;function M(){S.setRenderTarget(o),v.render(S),S.setRenderTarget(s),v.render(S),T=!0}return{stateUniform:y,params:b,texel:x,get steps(){return D},get asleep(){return k},get sleptSteps(){return A},setDisturbances(e){let t=Math.min(Wu,e.length);for(let n=0;n<t;n++){let t=e[n],r=t.dirX??0,i=t.dirZ??1,o=a(r,i);Number.isFinite(o)&&o>1e-6?(r/=o,i/=o):(r=0,i=1);let s=Number.isFinite(t.strength)?Math.min(1,Math.max(0,t.strength)):0,u=Math.abs(t.speed??0),d=Number.isFinite(u)?Math.min(1,u/8)*s:0,f=Uu+.7*(Number.isFinite(u)?Math.min(1,u/3):0);c[n].set(t.x,t.z,r,i),l[n].set(Math.max(.5,t.halfLength??Ku),Math.max(.3,t.halfWidth??qu),s*Hu*f,d)}m.uHullCount.value=t},addImpulse(e,t,n,r,i=.6){p>=Wu||!Number.isFinite(e)||!Number.isFinite(t)||(u[p].set(e,t,Math.max(.4,n||0),Math.max(0,r||0)),f[p]=Math.min(1,Math.max(0,i)),p++)},step(e,t,r){if(E||!Number.isFinite(e)||e<=0||!Number.isFinite(t)||!Number.isFinite(r))return;C=Math.min(C+Math.min(e,.1),Ru*3);let i=Math.floor(C/Ru+1e-6);if(i<=0)return;C-=i*Ru,m.uAnchor.value.set(t,r),b.set(n,t,r,1);let a=m.uHullCount.value>0||p>0||Gu();if(O=a?0:O+i*Ru,k&&!a){m.uTime.value+=i*Ru,A+=i;return}k=!1;let c=S.getRenderTarget(),l=S.autoClear;S.autoClear=!1;try{T||M();for(let e=0;e<i;e++){m.uTime.value+=Ru,m.tState.value=o.texture,m.uImpulseCount.value=e===0?p:0,S.setRenderTarget(s),_.render(S);let t=o;o=s,s=t,D++}}finally{S.setRenderTarget(c),S.autoClear=l}if(p=0,!a&&O>=20){let e=S.getRenderTarget(),t=S.autoClear;S.autoClear=!1;try{M()}finally{S.setRenderTarget(e),S.autoClear=t}k=!0}y.value=o.texture},clear(){if(E)return;let e=S.getRenderTarget(),t=S.autoClear;S.autoClear=!1;try{M()}finally{S.setRenderTarget(e),S.autoClear=t}C=0,m.uTime.value=0,p=0,O=0,k=!1,b.w=0,y.value=null},compilePrograms(){return E?0:ne(S,[{material:g,target:o},{material:h,target:s}])},dispose(){E||(E=!0,o.dispose(),s.dispose(),_.dispose(),v.dispose(),h.dispose(),g.dispose(),b.w=0,y.value=null)}}}var $u=9.81,ed=Math.PI*2,td=Object.freeze({coast:Object.freeze({windSpeed:5,windDirDeg:200,fetchKm:24,swell:.3,swellDirDeg:200,amplitude:1,choppiness:.9,patches:[400,96,12],foam:.5,depthM:40,breakers:.8,caustics:.6,spread:.85}),lake:Object.freeze({windSpeed:3.4,windDirDeg:160,fetchKm:4,swell:0,swellDirDeg:160,amplitude:1,choppiness:.6,patches:[200,48,8],foam:.1,depthM:20,breakers:.25,caustics:.5,spread:.8}),river:Object.freeze({windSpeed:2.6,windDirDeg:120,fetchKm:2,swell:0,swellDirDeg:120,amplitude:1,choppiness:.4,patches:[120,30,6],foam:0,depthM:6,breakers:.1,caustics:.35,spread:.7}),marsh:Object.freeze({windSpeed:2.8,windDirDeg:140,fetchKm:2.5,swell:0,swellDirDeg:140,amplitude:1,choppiness:.4,patches:[140,32,6],foam:0,depthM:5,breakers:.1,caustics:.3,spread:.7})});function nd(e,t,n,r){return Number.isFinite(e)?Math.min(r,Math.max(n,e)):t}function rd(e,t=null){let n=td[e]??td.lake,r=t??{},i=nd(r.windDirDeg,n.windDirDeg,-1e6,1e6),a=r.patches,o=a&&a.length===3&&a.every(e=>Number.isFinite(e)&&e>.5)&&a[0]>a[1]&&a[1]>a[2]?[a[0],a[1],a[2]]:n.patches;return Object.freeze({kind:e,windSpeed:nd(r.windSpeed,n.windSpeed,.1,30),windDirDeg:i,fetchKm:nd(r.fetchKm,n.fetchKm,.1,2e3),swell:nd(r.swell,n.swell,0,1),swellDirDeg:nd(r.swellDirDeg,Number.isFinite(r.windDirDeg)?i:n.swellDirDeg,-1e6,1e6),amplitude:nd(r.amplitude,n.amplitude,0,4),choppiness:nd(r.choppiness,n.choppiness,0,1.2),patches:o,foam:nd(r.foam,n.foam,0,1),depthM:nd(r.depthM,n.depthM,.5,5e3),breakers:nd(r.breakers,n.breakers,0,1),caustics:nd(r.caustics,n.caustics,0,1),spread:nd(r.spread,n.spread,0,1)})}var id=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,1.5056327351493116e-7];function ad(e){if(e<.5)return c(Math.PI/t(Math.PI*e))-ad(1-e);--e;let n=id[0],r=e+7.5;for(let t=1;t<9;t++)n+=id[t]/(e+t);return .5*c(2*Math.PI)+(e+.5)*c(r)-r+c(n)}function od(e,t){return Math.sqrt($u*e*r(Math.min(e*t,20)))}function sd(e,t){let i=Math.min(e*t,20),a=r(i),o=n(i);return $u*(a+i/(o*o))/(2*od(e,t))}function cd(e,t){let n=e*Math.sqrt(t/$u);return n<=1?n*n*.5:n<2?1-(2-n)*(2-n)*.5:1}function ld(e,t,n,r,i,a,o){let s=Math.max(.1,e),c=Math.max(100,t*1e3);return{scale:r,dirRad:n*Math.PI/180,spread:i,swell:a,alpha:.076*u(s*s/(c*$u),.22),peakOmega:22*u($u*$u/(s*c),1/3),gamma:3.3,fadeM:o}}function ud(e,t){let n=c(e.peakOmega*.2),r=c(e.peakOmega*16),a=0;for(let o=0;o<400;o++){let s=n+(r-n)*(o+.5)/400,c=i(s);a+=dd(c,e,t)*c*(r-n)/400}return a}function dd(e,t,n){let r=e<=t.peakOmega?.07:.09,a=e-t.peakOmega,o=i(-a*a/(2*r*r*t.peakOmega*t.peakOmega)),s=1/e,c=t.peakOmega*s;return t.scale*cd(e,n)*t.alpha*$u*$u*u(s,5)*i(-1.25*c*c*c*c)*u(t.gamma,o)}function fd(e,t,n){let a=t/n.peakOmega,o=(t>n.peakOmega?9.77*u(a,-2.5):6.97*u(a,5))+16*r(Math.min(a,20))*n.swell*n.swell,c=e-n.dirRad,l=i(ad(o+1)-ad(o+.5))/(2*Math.sqrt(Math.PI))*u(Math.abs(s(c*.5)),2*o),d=s(c),f=d>0?d*d*(2/Math.PI):0;return f+(l-f)*n.spread}function pd(e){return e=(e^e>>>16)>>>0,e=Math.imul(e,2146121005)>>>0,e=(e^e>>>15)>>>0,e=Math.imul(e,2221713035)>>>0,e=(e^e>>>16)>>>0,(e+.5)/4294967296}function md(e){return e.map((t,n)=>[n===0?1e-4:ed*6/e[n],n===e.length-1?1/0:ed*6/e[n+1]])}function*hd(e,n=128,r=1337){let l=e.patches.length,u=n+1,d=n>>1,f=new Float32Array(n*u*l*4),p=md(e.patches),m=ld(e.windSpeed,e.fetchKm,e.windDirDeg,1,e.spread,.05,.01),h=[m];if(e.swell>0){let t=ld(e.windSpeed*1.4,400,e.swellDirDeg,1,1,.9,.1),n=e.swell*ud(m,e.depthM)/Math.max(1e-9,ud(t,e.depthM));h.push({...t,scale:n})}let g=e.amplitude*e.amplitude,_=[],v=0;for(let m=0;m<l;m++){m>0&&(yield null);let l=ed/e.patches[m],[y,b]=p[m],x=new Float64Array(n*n*2),S=0;for(let u=0;u<n;u++)for(let f=0;f<n;f++){if(f===0||u===0)continue;let p=(f-d)*l,_=(u-d)*l,v=a(p,_);if(v<y||v>=b||v<1e-6)continue;let C=od(v,e.depthM),w=sd(v,e.depthM),T=o(_,p),E=0;for(let t of h){let n=dd(C,t,e.depthM)*fd(T,C,t)*i(-t.fadeM*t.fadeM*v*v);E+=n}if(E*=Math.abs(w)/v*g,!(E>0))continue;let D=E*l*l;S+=D;let O=.5*Math.sqrt(D),k=(r*7919+m*1000003+u*4099+f)*2>>>0,A=pd(k),j=pd(k+1),M=Math.sqrt(-2*c(A)),N=(u*n+f)*2;x[N]=M*s(j*ed)*O,x[N+1]=M*t(j*ed)*O}v+=S,_.push(4*Math.sqrt(S));for(let e=0;e<u;e++){let t=e===n?0:e;for(let r=0;r<n;r++){let i=(t*n+r)*2,a=(n-r)%n,o=((n-t)%n*n+a)*2,s=((m*u+e)*n+r)*4;f[s]=x[i],f[s+1]=x[i+1],f[s+2]=x[o],f[s+3]=-x[o+1]}}}yield{n,rows:u,cascades:l,data:f,bands:p,hs:4*Math.sqrt(v),hsPerCascade:_}}function gd(e){if(!Number.isInteger(e)||e<2||e&e-1)throw Error(`ocean FFT size must be a power of two, got ${e}`);let t=[],n=1;for(;n<e;){let r=e/n,i=r>=16?16:r>=8?8:r>=4?4:2;t.push(i),n*=i}return t}var _d=`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;function vd(e){let{n:t,cascades:n,radix:r,ns:i,horizontal:a,first:o,last:s}=e,c=t+1,l=t>>1,u=t/r,d=i*r,f=a?`ivec2(idx, p.y)`:`ivec2(p.x, tile * ROWS + idx)`;return`
#define N ${t}
#define ROWS ${c}
#define CASCADES ${n}
#define RADIX ${r}
#define NS ${i}
#define SPAN ${d}
#define STRIDE ${u}
uniform sampler2D tA;
uniform sampler2D tB;
uniform sampler2D tH0;
uniform sampler2D tPrev;
uniform float uTime;
uniform float uDt;
uniform float uDepth;
uniform float uChop;
uniform vec4 uFoam;
uniform vec3 uPatch;
layout(location = 0) out vec4 oA;
layout(location = 1) out vec4 oB;
const float TAU = 6.283185307179586;
const float G = ${$u.toFixed(2)};
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec4 cmul2(vec4 v, vec2 w) { return vec4(cmul(v.xy, w), cmul(v.zw, w)); }
${o?`
// Tessendorf: h̃(k, t) = h̃0(k) e^{iωt} + h̃0*(−k) e^{−iωt}, then the packed displacement / derivative spectra of one k.
void spectrumFields(ivec2 tc, int ix, int iz, float L, out vec4 a, out vec4 b) {
  vec4 h = texelFetch(tH0, tc, 0);
  float dk = TAU / L;
  float kx = float(ix - ${l}) * dk;
  float kz = float(iz - ${l}) * dk;
  float k = length(vec2(kx, kz));
  float ik = k > 1e-6 ? 1.0 / k : 0.0;
  float omega = sqrt(G * k * tanh(min(k * uDepth, 20.0)));
  float ph = omega * uTime;
  float cs = cos(ph), sn = sin(ph);
  float hr = h.x * cs - h.y * sn + h.z * cs + h.w * sn;
  float hi = h.x * sn + h.y * cs - h.z * sn + h.w * cs;
  float fx = kx * ik, fz = kz * ik;
  vec2 c0 = vec2(-(fx * hi + fz * hr), fx * hr - fz * hi);      // Dx + i Dz
  float q = -(kx * kz * ik);
  vec2 c1 = vec2(hr - q * hi, hi + q * hr);                      // Dy + i dDx/dz
  vec2 c2 = vec2(-(kx * hi + kz * hr), kx * hr - kz * hi);       // dDy/dx + i dDy/dz
  float ax = -(kx * kx * ik), bz = -(kz * kz * ik);
  vec2 c3 = vec2(ax * hr - bz * hi, ax * hi + bz * hr);          // dDx/dx + i dDz/dz
  a = vec4(c0, c1);
  b = vec4(c2, c3);
}`:``}
void main() {
ivec2 p = ivec2(gl_FragCoord.xy);
int tile = p.y / ROWS;
int yl = p.y - tile * ROWS;
if (yl >= N) yl = 0;
int o = ${a?`p.x`:`yl`};
int q = o / SPAN;
int rem = o - q * SPAN;
int r = rem / NS;
int jm = rem - r * NS;
int j = q * NS + jm;
float ang = TAU * float(jm) / float(SPAN);
vec4 accA = vec4(0.0), accB = vec4(0.0);
for (int rr = 0; rr < RADIX; rr++) {
int idx = j + rr * STRIDE;
ivec2 tc = ${f};
vec4 a, b;
${o?`    spectrumFields(tc, idx, yl, uPatch[tile], a, b);`:`    a = texelFetch(tA, tc, 0);
    b = texelFetch(tB, tc, 0);`}
float tw = float(rr) * ang;
vec2 w = vec2(cos(tw), sin(tw));
float da = TAU * float((r * rr) % RADIX) / float(RADIX);
vec2 wd = vec2(cos(da), sin(da));
accA += cmul2(cmul2(a, w), wd);
accB += cmul2(cmul2(b, w), wd);
}
${s?`
  // the k origin sits at texel N/2: (−1)^{x+z} moves it to texel 0
  float sign = ((p.x + yl) & 1) == 0 ? 1.0 : -1.0;
  vec4 A = accA * sign, B = accB * sign;
  float Dx = A.x, Dz = A.y, Dy = A.z, Dxz = A.w;
  float Dyx = B.x, Dyz = B.y, Dxx = B.z, Dzz = B.w;
  float lam = uChop;
  // Jacobian of the choppy map: det < 1 is a folding crest (breaking); the foam it leaves decays and spreads in time
  float jxx = 1.0 + lam * Dxx, jzz = 1.0 + lam * Dzz, jxz = lam * Dxz;
  float J = jxx * jzz - jxz * jxz;
  float prev = texelFetch(tPrev, p, 0).a;
  float gen = clamp((uFoam.x - J) * uFoam.y, 0.0, 1.0);
  float foam = clamp(max(prev * exp(-uFoam.z * uDt) + gen * uFoam.w * uDt, gen * 0.5), 0.0, 1.0);
  oA = vec4(lam * Dx, Dy, lam * Dz, foam);
  oB = vec4(Dyx, Dyz, lam * Dxx, lam * Dzz);`:`  oA = accA;
  oB = accB;`}
}`}function yd(e,t){let n=gd(e),r=[];for(let i of[!0,!1]){let a=1;n.forEach((o,s)=>{r.push({n:e,cascades:t,radix:o,ns:a,horizontal:i,first:i&&s===0,last:!i&&s===n.length-1}),a*=o})}return r}function bd(e){return e===`low`?64:128}function xd(e){return e===`high`||e===`ultra`?1:2}function Sd(e,t=K()){return!e||typeof e.setRenderTarget!=`function`||typeof e.render!=`function`||t===`mobile`||q()?!1:e.extensions?.has(`EXT_color_buffer_float`)===!0}function Cd(e,t,n,r,i,a){let o=new _(e,t,{count:2,type:n,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:r,magFilter:r,wrapS:i,wrapT:k});return o.textures[0].name=`${a}.a`,o.textures[1].name=`${a}.b`,o}var wd=`layout(location = 0) out vec4 oA;
layout(location = 1) out vec4 oB;
void main(){ oA = vec4(0.0); oB = vec4(0.0); }`;function Td(e,t,n,r={}){if(!Sd(e,r.tier??K()))return null;let i=e,a=xd(r.preset??ee()),{n:o,rows:s,cascades:c}=t,l=s*c,u=new y(t.data,o,l,N,p);u.name=`ocean.spectrum`,u.minFilter=m,u.magFilter=m,u.generateMipmaps=!1,u.needsUpdate=!0;let d=[Cd(o,l,p,m,k,`ocean.ping0`),Cd(o,l,p,m,k,`ocean.ping1`)],h=[Cd(o,l,M,A,C,`ocean.maps0`),Cd(o,l,M,A,C,`ocean.maps1`)],g={tA:{value:null},tB:{value:null},tH0:{value:u},tPrev:{value:null},uTime:{value:0},uDt:{value:1/60},uDepth:{value:n.depthM},uChop:{value:n.choppiness},uFoam:{value:new j(.62+.38*n.foam,3,.35,2.5)},uPatch:{value:new b(...n.patches)}},_=yd(o,c).map(e=>{let t=new w({uniforms:g,glslVersion:f,vertexShader:_d,fragmentShader:vd(e),depthTest:!1,depthWrite:!1});return t.name=`ocean:${e.horizontal?`h`:`v`}${e.radix}${e.first?`:spectrum`:e.last?`:maps`:``}`,{material:t,last:e.last}}),v=new w({glslVersion:f,vertexShader:_d,fragmentShader:wd,depthTest:!1,depthWrite:!1});v.name=`ocean:reset`;let x=new B(_[0].material),S={value:null},T={value:null},E=new b(...n.patches),D=new j(o,s,c,0),O=0,P=0,F=0,I=!1,L=!1,R=0;function z(e){let t=i.getRenderTarget(),n=i.autoClear;i.autoClear=!1;try{if(!I){x.material=v;for(let e of h)i.setRenderTarget(e),x.render(i);I=!0}g.uTime.value=O,g.uDt.value=Math.min(e,.1);let t=R&1,n=t^1,r=0;for(let e of _)g.tA.value=d[r].textures[0],g.tB.value=d[r].textures[1],g.tPrev.value=h[n].textures[0],i.setRenderTarget(e.last?h[t]:d[r^1]),x.material=e.material,x.render(i),r^=1;S.value=h[t].textures[0],T.value=h[t].textures[1],R++,D.w=1,F++}finally{i.setRenderTarget(t),i.autoClear=n}}return{displacement:S,derivative:T,patches:E,grid:D,state:n,spectrum:t,hs:t.hs,get frames(){return F},update(e){L||!Number.isFinite(e)||e<=0||(O+=Math.min(e,.1),P++,P%a===0&&z(Math.min(e,.1)*a))},setTime(e){Number.isFinite(e)&&(O=Math.max(0,e))},compilePrograms(){return L?0:ne(i,[{material:v,target:h[0]},..._.map(e=>({material:e.material,target:e.last?h[0]:d[1]}))])},dispose(){if(!L){L=!0;for(let e of d)e.dispose();for(let e of h)e.dispose();for(let e of _)e.material.dispose();v.dispose(),x.dispose(),u.dispose(),S.value=null,T.value=null,D.w=0}}}}var Ed=`    // roads lane R1a (2026-10-09; owner: "make sure roads and stuff are really good", R029 "the roads are so flat"; the
    // gauntlet: "flat grey or near-black roads", "a flat smeared pink-brown band with no ruts, ridges or tyre marks",
    // Redrock's "smeared tracks"): the carriageway as a worked surface — the wheel ruts as grooves (a floor, steep walls,
    // the soil squeezed up in a lip beside each, the floor beside the sun's wall in the wall's shadow) instead of two soft
    // painted bands; the vehicles' treads printed in their floors; the crown and camber; the grader's windrow of loose
    // stone at the edge; stones strewn on the crown and the edges and swept out of the wheel paths; potholes, puddled on
    // a wet map; washboard on an arid track. Each term holds while its feature spans enough pixels across its own
    // direction (stripeVis: a groove seen down the road holds far past tileVis's grazing major axis) and fades to tone
    vec2 acrU = gradD / max(length(gradD), 0.25);
    float wR = roadCore * (1.0 - gRoadTex);
    // (the tier: Low draws none of it, Medium the grooves alone, High everything)
    if (dW > 0.002 && wR > 0.002 && uRoadSurf.x + uRoadSurf.y + uRoadSurf.z + uRoadSurfB.x > 0.0 && uLandTier > 0.5) {
      float e = dRoad - 1.55 - laneWob, ae = abs(e), se = e < 0.0 ? -1.0 : 1.0;
      float fwA = max(abs(dot(gDwX, acrU)) + abs(dot(gDwY, acrU)), 1e-4);
      float relV = stripeVis(0.60, acrU) * uRoadSurf.x;
      grooveRel = relV * wR;
      rutShade = mix(1.0, uRoadSurfB.z, grooveRel);
      // (1) the profile across the road, metres: h = -depth·groove + lip·lip + crown + windrow
      float wg = 0.30, sw = max(0.09, 1.6 * fwA);
      float tW = clamp((ae - (wg - sw)) / (2.0 * sw), 0.0, 1.0);
      float groove = 1.0 - tW * tW * (3.0 - 2.0 * tW);
      float depth = (0.035 + 0.05 * rutAmp) * min(uRoadRuts.x, 1.5);
      float lipX = (ae - wg - sw - 0.08) / 0.11;
      float lip = exp(-lipX * lipX) * (se > 0.0 ? 1.0 : 0.7) * rutAmp;
      float hwv = max(roadHalfB, 2.6);
      float wX = (dRoad - hwv + 0.10) / 0.28;
      float windrow = exp(-wX * wX) * uRoadSurfB.w * roadCore;
      float dh = depth * 6.0 * tW * (1.0 - tW) / (2.0 * sw) * se
        - 0.04 * 2.0 * lipX / 0.11 * lip * se
        - 0.10 * dRoad / (hwv * hwv) * roadCore
        - 0.035 * 2.0 * wX / 0.28 * windrow;
      // (R2, the first frames: seen from 12–16 m up the grooves' walls and their shadow drew two thin dark lines — the
      // gauntlet's old "ink lines") a wall ~0.15 m across holds while it spans enough pixels across the road; past that the
      // groove is its soft floor tone alone
      float wallV = stripeVis(2.4, acrU);
      if (nrmOn) n.xy -= 0.5 * dh * acrU * relV * wallV * (1.0 - gRoadTex);
      // the floor compacted and cleaner, the lip loose and paler; the floor beside the wall on the sun's side shaded by it
      float sunA = dot(uSunDirW.xz, acrU);         // > 0: the sun stands outward of the road, its light falls inward
      float shL = depth * abs(sunA) / max(uSunDirW.y, 0.08);
      float uS = sunA >= 0.0 ? e : -e;             // the wall on the sun's side at uS = +wg
      float shade = groove * smoothstep(wg - shL - sw, wg - shL + sw, uS) * step(0.02, abs(sunA));
      // (r4 frames: near the camera the grooves read as black channels on Monsoon and Amberford) the wall's shadow and the
      // floor's tone held soft — the relief's own shading carries most of the groove
      a.rgb *= 1.0 - (0.045 * groove * rutAmp + (0.14 * shade - 0.05 * lip) * wallV - 0.05 * windrow) * relV * wR;
      // (2) the treads printed in a rut's floor: a tank's track plates (0.16 m pitch) or a lorry's chevrons (0.128 m),
      // one vehicle's print a 9 m stretch (both its ruts), some stretches worn smooth — laid in the road frame
      if (gRoadFrameW > 0.5 && uRoadSurf.w > 0.0 && uLandTier > 1.5) {
        // (R2: the first frames' treads read as a ruled ladder down whole ruts) a print holds a few metres where the last
        // vehicle passed, worn in and out (field b at 0.09), its bars uneven, centred in the groove's floor
        vec2 ph = cellHash2(vec2(floor(gRoadS / 9.0), 7.0));
        float chevron = step(0.55, ph.x);
        float pitch = mix(0.16, 0.128, chevron);
        float floorW = 1.0 - smoothstep(0.08, 0.24, ae);
        float hold = smoothstep(0.45, 0.70, nz(vec2(gRoadS, ae * 4.0), 0.09, vec2(0.17, 0.59)).g);
        float tv = stripeVis(pitch, gRoadAlong) * floorW * hold * step(ph.x, 0.62) * rutAmp * uRoadSurf.w * gRoadFrameW * wR;
        if (tv > 0.01) {
          float barI = floor((gRoadS + chevron * 0.55 * ae) / pitch);
          float phase = 6.2831853 * ((gRoadS + chevron * 0.55 * ae) / pitch + ph.y);
          float barK = 0.45 + 0.55 * cellHash2(vec2(barI, ph.y * 97.0)).x;
          if (nrmOn) n.xy += 0.5 * 0.006 * (6.2831853 / pitch) * sin(phase) * gRoadAlong * tv * barK;
          a.rgb *= 1.0 - 0.03 * (0.5 - 0.5 * cos(phase)) * tv * barK;
        }
      }
      // (3) stones: one candidate a 0.12 m cell, strewn on the crown and the edges, swept out of the wheel paths; past
      // their own pixels, their speckle
      if (uRoadSurf.y > 0.0 && uLandTier > 1.5) {
        float crownW = 1.0 - smoothstep(0.5, 1.1, dRoad);
        float edgeW = smoothstep(hwv - 1.4, hwv - 0.2, dRoad);
        float dens = uRoadSurf.y * (0.06 + 0.30 * crownW + 0.34 * edgeW + 0.40 * windrow) * (1.0 - 0.8 * groove);
        float sv = tileVis(0.12);
        if (sv > 0.01) {
          vec2 sp = wp.xz / 0.12, sci = floor(sp), scf = fract(sp);
          vec2 h1 = cellHash2(sci + vec2(19.0, 3.0));
          if (h1.x < dens) {
            vec2 h2 = cellHash2(sci + vec2(-7.0, 41.0));
            vec2 dv = (scf - (0.30 + 0.40 * h2)) / (0.14 + 0.16 * h1.y);
            float q = dot(dv, dv);
            if (q < 1.6) {
              float body = 1.0 - smoothstep(0.80, 1.0, q);
              vec3 stoneC = mix(uMeanR.rgb, a.rgb, 0.35) * (0.70 + 0.55 * h2.x);
              a.rgb = mix(a.rgb, stoneC, body * sv * wR);
              a.rgb *= 1.0 - 0.30 * smoothstep(0.85, 1.0, q) * (1.0 - smoothstep(1.0, 1.6, q)) * sv * wR; // its seat's shadow
              if (nrmOn) n.xy += 0.5 * dv * 0.9 * body * sv * wR;
            }
          }
        }
        float gritV = tileVis(0.43) * (1.0 - sv) * (1.0 - smoothstep(30.0, 80.0, camDist));
        if (gritV > 0.01) {
          float grit = nz(uv, 2.3, vec2(0.71, 0.13)).r;
          a.rgb *= 1.0 - (0.22 * smoothstep(0.66, 0.88, grit) - 0.10 * (1.0 - smoothstep(0.04, 0.22, grit))) * min(dens * 1.6, 1.0) * gritV * wR;
        }
      }
      // (4) potholes: one candidate a 5 m world cell, an oval bowl 0.6–1.8 m long down the road, its floor damp and, on a
      // wet map, holding water; its rim of crumbs paler
      if (uRoadSurf.z > 0.0 && uLandTier > 1.5) {
        float hv = tileVis(1.2);
        vec2 pci = floor(wp.xz / 5.0);
        vec2 p1 = cellHash2(pci + vec2(61.0, 17.0));
        if (hv > 0.01 && p1.x < 0.16 * uRoadSurf.z) {
          vec2 p2 = cellHash2(pci + vec2(5.0, 89.0));
          vec2 pc = (pci + 0.25 + 0.5 * p2) * 5.0;
          vec2 al = gRoadFrameW > 0.5 ? gRoadAlong : vec2(-acrU.y, acrU.x);
          vec2 dq = wp.xz - pc;
          vec2 pe = vec2(dot(dq, al) / (0.30 + 0.60 * p1.y), dot(dq, vec2(-al.y, al.x)) / (0.28 + 0.40 * p2.y));
          float q = dot(pe, pe);
          if (q < 1.5) {
            float bowl = q < 1.0 ? (1.0 - q) * (1.0 - q) : 0.0;
            float rim = smoothstep(0.85, 1.05, q) * (1.0 - smoothstep(1.05, 1.5, q));
            float pw = hv * wR;
            if (nrmOn && q < 1.0) {
              vec2 gq = 2.0 * vec2(pe.x / (0.30 + 0.60 * p1.y), pe.y / (0.28 + 0.40 * p2.y));
              vec2 gw = gq.x * al + gq.y * vec2(-al.y, al.x);    // ∇q in world xz
              n.xy -= 0.5 * (0.10 * 2.0 * (1.0 - q)) * gw * pw;  // h = -0.10·(1 - q)², ∇h = 0.20·(1 - q)·∇q
            }
            a.rgb *= 1.0 - (0.22 * bowl - 0.07 * rim) * pw;
            if (uReduxD.y < 0.5) {
              // (R2: a whole-sky mirror in a small oval read as a blue paint dot) muddy water — its own brown, half the gloss
              float pond = smoothstep(0.30, 0.70, bowl) * uRoadPuddle * pw;
              a.rgb = mix(a.rgb, a.rgb * 0.42 + uMeanD.rgb * 0.10, pond);
              n.xy = mix(n.xy, vec2(0.5), pond);
              gRoadPuddle = max(gRoadPuddle, pond * 0.45);
            }
          }
        }
      }
      // (5) washboard: corrugations across an arid track every 0.8 m, in stretches, strongest in the wheel paths
      if (uRoadSurfB.x > 0.0 && gRoadFrameW > 0.5 && uLandTier > 1.5) {
        float wv = stripeVis(0.8, gRoadAlong) * uRoadSurfB.x * gRoadFrameW * wR * (0.55 + 0.45 * lane);
        if (wv > 0.01) wv *= smoothstep(0.42, 0.62, nz(uv, 0.011, vec2(0.27, 0.59)).g);
        if (wv > 0.01) {
          float wph = 6.2831853 * gRoadS / 0.8;
          if (nrmOn) n.xy += 0.5 * 0.025 * (6.2831853 / 0.8) * sin(wph) * gRoadAlong * wv;
          a.rgb *= 1.0 + 0.04 * cos(wph) * wv;
        }
      }
    }`,Dd=`      // roads lane R1c (2026-10-09; owner: the roads "need to look a lot better, especially paved ones"; the gauntlet:
      // Steinburg's street "a flat near-black band … no cobble, kerb, wear", its square "a uniform grey cobble plane",
      // Suzhou Creek's "navy-black asphalt plane", Ruinspires' "featureless blue-grey asphalt"): the surface here is a
      // styled path's own, else the map's paved class (splat.pavedSurface: its streets, and its squares off any
      // centreline), else the R layer's print as before (and the airfield's slabs) — each drawn in the road's frame
      // a kerbed town's streets paved out to the kerbs' face (props.ts KERB_OFFSET_M 5.05: splat.pavedSurface.kerbs)
      float paveTownW = 0.0;
      if (uPaveTown.z > 0.0 && uLandTier > 0.5) {
        vec2 tq = abs(wp.xz - uPaveTown.xy) - uPaveTown.zw;
        paveTownW = 1.0 - smoothstep(0.0, 6.0, max(tq.x, tq.y));
        paveCore = max(paveCore, paveTownW * (1.0 - smoothstep(4.95, 5.10, dRoad)) * gRoadTex * step(dRoad, 11.9));
      }
      float onStreet = max(1.0 - smoothstep(roadHalf + 0.6, roadHalf + 2.4, dRoad), paveTownW * (1.0 - smoothstep(5.1, 5.4, dRoad)));
      float streetCls = paveTownW > 0.5 && uPaveExtra.y > 0.5 ? uPaveExtra.y : uPaveClass.x;
      float pCls = gRoadClass > 0.5 && abs(gRoadClass - 4.0) > 0.5 ? gRoadClass : (onStreet > 0.5 ? streetCls : uPaveClass.y);
      if (uLandTier < 0.5) pCls = gRoadClass > 0.5 && gRoadClass < 3.5 ? gRoadClass : 0.0; // (Low: the old law)
      vec4 pav = vec4(0.0), pnn = NRM_MEAN;
      if (pCls < 0.5) {
        pav = splatSamp(uAlbR, uv * 0.31, df, mipB, uMeanR);
        pnn = splatSamp(uNrmR, uv * 0.31, df, mipB, NRM_MEAN);
        pnn.z = 0.5;
        float pvar = nz(uv, 0.037, vec2(0.77, 0.19)).r; // NB: "patch" is a reserved word in GLSL ES
        // r6: 0.86+0.26 -> 0.72+0.22 — the near-white sett sheet under a blue
        // sky ambient read as a frozen canal; darker worn stone keeps the
        // street below the facade value range
        pav.rgb *= 0.72 + smoothstep(0.35, 0.75, pvar) * 0.22;
        if (uPaveSlab.x > 0.0) {
          // maps lane B (2026-10-03, the gauntlet: Kestrel Airfield's apron "reads as a cobbled plaza"): airfield
          // concrete in place of the map's sett print — square slabs with sealed expansion joints, a tone per slab (pours
          // of different age), the aggregate's mottle, oil and fuel stains, and rubber streaks along the runway's axis
          vec2 slabP = wp.xz / uPaveSlab.x;
          vec2 slabH = cellHash2(floor(slabP));
          vec2 slabF = fract(slabP);
          vec2 jointD = min(slabF, 1.0 - slabF) * uPaveSlab.x;
          vec2 jointFw = max(fwidth(wp.xz), vec2(1e-4));
          vec2 jointL = 1.0 - smoothstep(vec2(uPaveSlab.y) - jointFw, vec2(uPaveSlab.y) + jointFw, jointD);
          float joint = max(jointL.x, jointL.y) * tileVis(uPaveSlab.x);
          vec3 conc = vec3(dot(uMeanR.rgb, vec3(0.30, 0.59, 0.11))) * vec3(1.03, 1.01, 0.97);
          conc *= 0.88 + slabH.x * 0.18;
          conc *= 0.92 + nz(uv, 0.23, vec2(0.29, 0.63)).r * 0.16;
          float stain = smoothstep(0.64, 0.84, nzq(uv, 0.11, vec2(0.17, 0.41)).x) * uPaveSlab.z;
          stain = max(stain, smoothstep(0.80, 0.96, slabH.y) * smoothstep(0.45, 0.75, nz(uv, 0.37, vec2(0.83, 0.07)).g) * uPaveSlab.z);
          conc *= 1.0 - stain * 0.40;
          // (the noise stretched 150:1 along the runway's x axis, read at the across-axis scale's explicit LOD; faint, as
          // the slab roads up from the valleys run across that axis)
          float tyre = smoothstep(0.70, 0.86, nz(vec2(wp.x * 0.00677, wp.z), 0.31, vec2(0.0)).r)
            * smoothstep(0.40, 0.66, nz(uv, 0.006, vec2(0.37, 0.91)).g) * uPaveSlab.w;
          conc *= 1.0 - tyre * 0.22;
          conc *= 1.0 - joint * 0.55;
          pav = vec4(conc, mix(0.86, 0.60, stain));
          pnn = NRM_MEAN;
        }
      } else if (uLandTier < 0.5) {
        // (the Low tier — the phones' default — draws a styled path by the law before the roads lane, verbatim)
        // (2026-10-05) a styled path's own surface (terrain.ts RoadPathStyle), in the road's frame: setts in courses
        // across it, or asphalt — dark and even, the wheel paths polished paler, oil down the lanes' middles — and, patched,
        // its repairs (newer darker, older paler and greyer, their seams sealed) and the old surface's cracks
        if (gRoadClass > 0.5 && gRoadClass < 3.5) {
          vec2 rq = vec2(dot(wp.xz, gRoadDir), dot(wp.xz, vec2(-gRoadDir.y, gRoadDir.x)));
          if (gRoadClass > 1.5 && gRoadClass < 2.5) {
            // setts: courses 0.16 m along the road, setts 0.18–0.26 m across, the joints staggered course to course
            float course = rq.x / 0.16, ci = floor(course);
            vec2 cr = cellHash2(vec2(ci, 17.0));
            float sw = 0.18 + 0.08 * cr.y;
            float sc = (rq.y + cr.x * sw) / sw, si = floor(sc);
            vec2 sh = cellHash2(vec2(ci, si + 311.0));
            vec2 sf = vec2(fract(course) * 0.16, fract(sc) * sw);
            float edgeD = min(min(sf.x, 0.16 - sf.x), min(sf.y, sw - sf.y));
            float settVis = tileVis(0.35);
            float jointS = (1.0 - smoothstep(0.010, 0.018 + 0.5 * gFootM, edgeD)) * settVis;
            vec3 sett = vec3(0.128, 0.125, 0.119) * (0.78 + 0.44 * sh.x) * vec3(1.0 + 0.08 * (sh.y - 0.5), 1.0, 1.0 - 0.06 * (sh.y - 0.5));
            pav = vec4(mix(mix(vec3(0.112, 0.109, 0.104), sett, settVis), vec3(0.040, 0.036, 0.031), jointS), 0.88);
            // a sett's worn, rounded top
            vec2 st2 = vec2(sf.x / 0.16 - 0.5, sf.y / sw - 0.5);
            pnn = vec4(vec2(0.5) + (st2.x * gRoadDir + st2.y * vec2(-gRoadDir.y, gRoadDir.x)) * 0.45 * settVis * (1.0 - jointS), 0.5, 1.0);
          } else {
            float agg = nz(uv, 1.9, vec2(0.31, 0.57)).r;
            vec3 asph = vec3(0.068, 0.068, 0.072) * (0.92 + 0.16 * agg);
            float laneP = abs(fract(rq.y / 3.5) - 0.5) * 3.5; // metres from a 3.5 m lane's middle
            float wheelP = (laneP - 0.95) / 0.35;
            asph *= 1.0 + 0.10 * exp(-wheelP * wheelP) * tileVis(1.0);
            asph *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.45, laneP)) * smoothstep(0.55, 0.80, nz(uv, 0.21, vec2(0.13, 0.71)).g);
            if (gRoadClass > 2.5) {
              vec2 pc = vec2(rq.x / 4.2, rq.y / 2.4), pcI = floor(pc), pcF = fract(pc);
              vec2 ph = cellHash2(pcI + vec2(53.0, 7.0));
              float inPatch = step(ph.x, 0.38);
              vec2 pe = min(pcF, 1.0 - pcF) * vec2(4.2, 2.4);
              float seam = (1.0 - smoothstep(0.03, 0.06 + gFootM, min(pe.x, pe.y))) * inPatch * tileVis(0.6);
              asph = mix(asph, ph.y > 0.5 ? asph * 0.78 : mix(asph, vec3(0.13, 0.128, 0.122), 0.55), inPatch);
              asph *= 1.0 - 0.45 * seam;
              float crack = (1.0 - smoothstep(0.0, 0.02 + gFootM, abs(nz(uv, 0.9, vec2(0.71, 0.29)).r - 0.5) * 0.12))
                * (1.0 - inPatch) * tileVis(0.5) * 0.5;
              asph *= 1.0 - crack;
            }
            pav = vec4(asph, 0.80);
            pnn = NRM_MEAN;
          }
        }
      } else {
        // the road's own frame on a street (along: the running length; across: signed metres off the centreline, its side
        // from the distance field's gradient), the world's axes on a square off any centreline
        bool fr = gRoadFrameW > 0.5 && onStreet > 0.5;
        vec2 al = fr ? gRoadAlong : vec2(1.0, 0.0), pr = vec2(-al.y, al.x);
        vec2 rq = fr ? vec2(gRoadS, gRoadYOk > 0.5 ? gRoadY : dRoad * (dot(gradD, pr) < 0.0 ? -1.0 : 1.0)) : wp.xz;
        float fwP = max(gFootM, 1e-3);
        // the wheel paths of a two-lane street: 0.85 m either side of each 3.2 m lane's middle
        float wpX = (abs(abs(rq.y) - 1.6) - 0.85) / 0.32;
        float wheelW = fr ? exp(-wpX * wpX) : 0.0;
        vec2 pN = vec2(0.0);
        if (abs(pCls - 2.0) < 0.5) {
          // SETTS — courses across the road (or the segmental arcs of a German street, uPaveClass.z), a course 0.17 m
          // along, its setts 0.17–0.26 m across and staggered course to course; each sett its own stone of one rock (its
          // greys ±12 %, a faint warm or cool cast on some), its top domed and worn round, the wheel tracks grimed darker,
          // some sunk or tilted, one in a hundred and twenty lost; the joints sand and grit, mossed where no wheel runs.
          // (R2, the first frames: Ironworks' setts read "a tiled bathroom" near and a smooth pale band past 20 m.) Each
          // joint direction holds while its own lines span enough pixels — the joints along the road (between a course's
          // setts) stay as streaks far down the street where the courses' joints, foreshortened, fade — and past both the
          // stone's tone and the joints' average carry an irregular drift of the ground (relaid stretches, wear) and the
          // map's own stone tone (uPaveExtra.x: Ironworks' sooty basalt, Ronda's pale limestone)
          float vC = stripeVis(0.17, al), vL = stripeVis(0.22, pr);
          float sv = max(vC, vL), svs = min(vC, vL);
          float mossy = (1.0 - wheelW) * smoothstep(0.45, 0.75, nz(uv, 0.08, vec2(0.21, 0.63)).g);
          vec3 col;
          float jointS = 0.0;
          if (sv > 0.004) {
            vec2 sq = rq;
            // (the maps lane, 228 r2) a civic square's own arcs off the centrelines (uPaveSquare.zw: chord, radius), gentler
            // than the street's 2.6 m on 1.7 m (the critics: "a stamped, moire-like repeat at eye level"); absent: the street's
            float arcC = !fr && uPaveSquare.z > 0.0 ? uPaveSquare.z : 2.6, arcR = !fr && uPaveSquare.z > 0.0 ? uPaveSquare.w : 1.7;
            if (mod(uPaveClass.z, 2.0) > 0.5) { float cc = (fract(sq.y / arcC) - 0.5) * arcC; sq.x += arcR - sqrt(arcR * arcR - cc * cc); }
            float course = sq.x / 0.17, ci = floor(course);
            vec2 cr = cellHash2(vec2(ci, 17.0));
            float swd = 0.17 + 0.09 * cr.y;
            float sc = (sq.y + cr.x * swd) / swd, si = floor(sc);
            vec2 sh = cellHash2(vec2(ci, si + 311.0));
            vec2 sf = vec2(fract(course) * 0.17, fract(sc) * swd);
            // (ground lane, 2026-10-15: Ironworks' setts read as a plain brown band — dust-coloured hairline joints, gone past
            // 9 m) sand-and-grit joints a centimetre and more, dark, held to 40 m; each stone ±18 %, its dome lit
            float jw = 0.010 + 0.006 * sh.y;
            float jC = (1.0 - smoothstep(jw, jw + 0.004 + 0.6 * fwP, min(sf.x, 0.17 - sf.x))) * vC;
            float jL = (1.0 - smoothstep(jw, jw + 0.004 + 0.6 * fwP, min(sf.y, swd - sf.y))) * vL;
            // (r4 frames: a square's joints along the view still ruled it in fine stripes 20–50 m out — a corduroy) the joints'
            // dust lightens them toward the stones' own tone with distance
            jointS = max(jC, jL) * (1.0 - 0.5 * smoothstep(12.0, 40.0, camDist));
            vec3 stone = vec3(0.150, 0.146, 0.139) * (0.82 + 0.36 * sh.x)
              * mix(vec3(1.0), sh.y > 0.5 ? vec3(1.04, 1.0, 0.95) : vec3(0.96, 0.99, 1.04), 0.6 * fract(sh.x * 3.7));
            stone *= 1.0 - 0.12 * wheelW; // (wave 333: worn wheel tracks darker, grimed with rubber and oil)
            vec3 jointC = mix(mix(stone * 0.30, uMeanD.rgb * 0.40, 0.35), uMeanG.rgb * 0.50, mossy * 0.5);
            // (228 r2) a civic square's joints sanded paler (uPaveSquare.y), so its field reads as stone, not a black grid
            if (!fr) jointC = mix(jointC, stone * 0.66, uPaveSquare.y);
            float lost = step(0.992, sh.y) * svs;
            vec3 settMean = mix(vec3(0.150, 0.146, 0.139), jointC, 0.26) * (1.0 - 0.10 * wheelW);
            col = mix(mix(settMean, stone, sv), jointC, jointS);
            col = mix(col, jointC * 0.6, lost);
            vec2 st2 = vec2(sf.x / 0.17 - 0.5, sf.y / swd - 0.5);
            vec2 tilt = (cellHash2(vec2(si, ci) + 3.7) - 0.5) * 0.18;
            pN = ((st2.x * 0.80 + tilt.x) * al + (st2.y * 0.80 + tilt.y) * pr) * (1.0 - jointS) * (1.0 - lost) * svs;
          } else {
            // (roads lane R1 cost, 2026-10-10: past both sets of joints' resolution — a wide paved view's far half, where the
            // v3 series measured the paving's cost — the stones' limit at once: no per-sett hash, the same mean tone)
            vec3 jointM = mix(mix(vec3(0.150, 0.146, 0.139) * 0.30, uMeanD.rgb * 0.40, 0.35), uMeanG.rgb * 0.50, mossy * 0.5);
            col = mix(vec3(0.150, 0.146, 0.139), jointM, 0.26) * (1.0 - 0.10 * wheelW);
          }
          col *= 0.94 + 0.12 * nzq(uv, 0.35, vec2(0.23, 0.41)).x;
          if (fr) col *= 1.0 - 0.14 * (1.0 - smoothstep(0.0, 0.45, abs(abs(rq.y) - 1.6))) * smoothstep(0.50, 0.78, nz(uv, 0.21, vec2(0.13, 0.71)).g);
          col *= uPaveExtra.x * (fr ? 1.0 : uPaveSquare.x);
          pav = vec4(col, mix(0.86, 0.68, wheelW * (1.0 - jointS)));
        } else if ((pCls > 4.5 && pCls < 5.5) || pCls > 6.5) {
          // BRICK — clinker (5: the Dutch dyke road's klinkers in herringbone across the road, sand-jointed, red-brown to
          // purple) or brick soling (7: the char's herringbone of common brick, broken and mud-dressed)
          bool soling = pCls > 6.5;
          float bw = soling ? 0.115 : 0.10;
          vec2 hq = vec2(rq.x + rq.y, rq.y - rq.x) * 0.70710678 / bw;   // 45° to the road
          vec2 hc = floor(hq), hf = fract(hq);
          float hd = mod(hc.x - hc.y, 4.0);
          vec2 lp, sz = vec2(2.0, 1.0), bid = hc;
          if (hd < 0.5) lp = hf;
          else if (hd < 1.5) { lp = vec2(hf.x + 1.0, hf.y); bid = hc - vec2(1.0, 0.0); }
          else if (hd < 2.5) { lp = vec2(hf.x, hf.y + 1.0); sz = vec2(1.0, 2.0); bid = hc - vec2(0.0, 1.0); }
          else { lp = hf; sz = vec2(1.0, 2.0); }
          vec2 bh = cellHash2(bid + vec2(sz.x * 13.0, 5.0));
          float bEdge = min(min(lp.x, sz.x - lp.x), min(lp.y, sz.y - lp.y)) * bw;
          float bv = tileVis(bw * 2.0);
          float jointB = (1.0 - smoothstep(0.005, 0.009 + 0.6 * fwP, bEdge)) * bv;
          // (R2, the first frames: Jade River's soling a saturated orange tile floor near and a smooth salmon band past
          // 10 m) weathered brick — dust-browned, ±18 % brick to brick, the joints filled with the road's own dust — under
          // an irregular drift, the wheel tracks smoothed and darkened, and on a soling road its broken stretches: holes
          // 0.5–2 m where the bricks are gone, mud in their floors, loose bricks round them
          vec3 brick = soling ? vec3(0.212, 0.122, 0.086) : vec3(0.150, 0.082, 0.066);
          brick *= 0.88 + 0.24 * bh.x;
          brick = mix(brick, brick * vec3(0.82, 0.80, 0.90), step(0.88, bh.y));     // the burnt purple ones
          brick = mix(brick, brick * vec3(1.14, 1.08, 0.96), step(0.90, fract(bh.x * 6.7)) * (soling ? 1.0 : 0.0));
          vec3 jointC = soling ? mix(brick * 0.75, uMeanD.rgb * 0.95, 0.6) : vec3(0.22, 0.20, 0.16);
          vec3 bMean = mix(soling ? vec3(0.195, 0.116, 0.084) : vec3(0.140, 0.080, 0.067), jointC, 0.22);
          vec3 col = mix(bMean, mix(brick, jointC, jointB), bv);
          col *= 0.92 + 0.16 * nzq(uv, 0.35, vec2(0.61, 0.23)).x;
          col *= 1.0 - 0.12 * wheelW;
          float broken = soling ? step(0.90, bh.y) * bv : 0.0;           // a brick gone or broken: the mud under it
          if (soling) {
            vec2 hci = floor(wp.xz / 4.0);
            vec2 hh = cellHash2(hci + vec2(37.0, 71.0));
            if (hh.x < 0.22) {
              vec2 hh2 = cellHash2(hci + vec2(3.0, 19.0));
              vec2 hc0 = (hci + 0.25 + 0.5 * hh2) * 4.0;
              float hr = 0.35 + 0.65 * hh.y;
              // (r4 frames: the holes read as smooth dark ovals) their edges as ragged as lost bricks leave them — the outline
              // stepped along the brick courses and broken by two noise octaves, the mud's edge soft where it creeps out
              float hdist = length((wp.xz - hc0) * vec2(1.0, 1.0 + 0.6 * hh2.x)) + (nz(uv, 1.3, vec2(0.71, 0.43)).g - 0.5) * 0.50
                + (nz(uv, 4.3, vec2(0.29, 0.13)).r - 0.5) * 0.18 + (bh.x - 0.5) * 0.16;
              float hole = 1.0 - smoothstep(hr - 0.10, hr + 0.06 + fwP, hdist);
              float loose = (1.0 - smoothstep(hr, hr + 0.35, hdist)) * (1.0 - hole) * step(0.6, bh.x);
              broken = max(broken, hole * tileVis(0.6));
              col = mix(col, col * 0.85, loose * 0.6);
            }
          }
          col = mix(col, uMeanD.rgb * 0.58, broken);
          // the dust and mud the traffic spreads over it (a soling road between its fields; a dyke road's sand in the joints)
          float dressing = soling ? 0.25 + 0.35 * smoothstep(0.40, 0.70, nz(uv, 0.06, vec2(0.33, 0.17)).g) : 0.10;
          col = mix(col, uMeanD.rgb * vec3(1.0, 0.97, 0.92), dressing * (1.0 - 0.5 * wheelW));
          pav = vec4(col, mix(0.88, 0.95, broken));
          vec2 bq = (lp / sz - 0.5);
          vec2 hb = vec2(bq.x - bq.y, bq.x + bq.y) * 0.70710678;          // back from the 45° frame
          vec2 tiltB = (bh - 0.5) * (soling ? 0.22 : 0.08);
          pN = ((hb.x * 0.35 + tiltB.x) * al + (hb.y * 0.35 + tiltB.y) * pr) * (1.0 - jointB) * bv * (1.0 - broken);
        } else if (abs(pCls - 6.0) < 0.5) {
          // CONCRETE — a lane road in slabs: sawn transverse joints every 4.5 m, the centre joint, each slab its own pour
          // (tone), the aggregate's speckle, a corner crack in some, rubber darkening the wheel paths, the joints sealed
          float slabL = 4.5;
          float si2 = floor(rq.x / slabL), side2 = rq.y < 0.0 ? 0.0 : 1.0;
          vec2 slh = cellHash2(vec2(si2, side2 + 37.0));
          float jx = abs(fract(rq.x / slabL) - 0.5) * slabL;
          float jT = 1.0 - smoothstep(slabL * 0.5 - 0.012, slabL * 0.5 - 0.012 + fwP + 0.004, jx);
          float jL = fr ? 1.0 - smoothstep(0.012, 0.016 + fwP, abs(rq.y)) : 0.0;
          float jointC2 = max(jT, jL) * tileVis(0.5);
          vec3 conc = vec3(0.30, 0.295, 0.28) * (0.86 + 0.20 * slh.x);
          conc *= 1.0 + (nz(uv, 3.1, vec2(0.41, 0.23)).r - 0.5) * 0.22 * tileVis(0.08);
          conc *= 1.0 - 0.16 * wheelW;
          float lc = fract(rq.x / slabL) - 0.5;
          float crackLine = abs((lc * slabL) - (rq.y - (side2 - 0.5) * 2.0) * (slh.y - 0.5) * 2.0);
          float cornerCrack = step(0.70, slh.y) * (1.0 - smoothstep(0.004, 0.006 + fwP, crackLine)) * step(abs(lc), 0.30) * tileVis(0.3);
          conc *= 1.0 - 0.55 * max(jointC2, cornerCrack);
          float stainC = smoothstep(0.66, 0.86, nzq(uv, 0.11, vec2(0.17, 0.41)).x);
          conc *= 1.0 - 0.25 * stainC;
          pav = vec4(conc, mix(0.88, 0.70, wheelW));
        } else {
          // ASPHALT (1) / PATCHED (3) — an aged binder course, mid grey with its aggregate showing; paler and smoother in the
          // wheel paths, dark with drip down the lanes' middles; the centre seam and transverse cracks sealed with tar, a
          // crazed net in the worn wheel paths; repairs cut square along it (a patched street's rule, a few on any), and on
          // a patched street the round fills of old holes; iron covers on the crown and the lanes
          float agg = nz(uv, 1.9, vec2(0.31, 0.57)).r;
          float big = nz(uv, 0.021, vec2(0.17, 0.83)).g;
          vec3 asph = vec3(0.118, 0.116, 0.111) * (0.90 + 0.16 * agg) * (0.88 + 0.24 * big);
          // (roads lane R1 cost, 2026-10-10: each fine term's taps only while it can resolve — the v3 series measured the
          // procedural paving on wide views)
          float aggV = tileVis(0.06);
          if (aggV > 0.01) {
            float aggF = nz(uv, 6.1, vec2(0.13, 0.77)).r;
            asph *= 1.0 + (smoothstep(0.62, 0.86, aggF) * 0.45 - smoothstep(0.30, 0.10, aggF) * 0.18) * aggV;
          }
          // (R2: the first frames' asphalt "smooth plastic") the aggregate's second octave, the binder bled dark in blotches
          // of a few metres, and on a country road its edge ravelled — the binder gone, the stone paler and broken — before
          // the verge
          float aggGV = tileVis(0.03);
          if (aggGV > 0.01) asph *= 1.0 + (nz(uv, 13.0, vec2(0.53, 0.29)).r - 0.5) * 0.22 * aggGV;
          asph *= 1.0 - 0.13 * smoothstep(0.56, 0.84, nzq(uv, 0.09, vec2(0.71, 0.37)).x);
          if (fr) {
            float ravel = smoothstep(roadHalf - 1.0, roadHalf - 0.15, dRoad) * (1.0 - paveTownW)
              * smoothstep(0.40, 0.70, nz(uv, 1.1, vec2(0.37, 0.61)).r);
            asph = mix(asph, asph * vec3(1.20, 1.19, 1.15), ravel);
          }
          float laneP = abs(abs(rq.y) - 1.6);
          asph *= 1.0 + 0.09 * wheelW;
          if (fr) asph *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.45, laneP)) * smoothstep(0.50, 0.78, nz(uv, 0.21, vec2(0.13, 0.71)).g);
          float rough = mix(0.82, 0.66, wheelW);
          float crk = 0.0;
          if (fr && gFootM < 0.4) {
            float wv = (nz(vec2(rq.x, 0.0), 0.37, vec2(0.71, 0.29)).r - 0.5) * 0.10;
            crk = (1.0 - smoothstep(0.018, 0.018 + fwP, abs(rq.y + wv))) * step(0.5, uPaveWear.y);
            float tci = floor(rq.x / 7.0);
            vec2 th = cellHash2(vec2(tci, 23.0));
            float tx = (tci + 0.15 + 0.7 * th.x) * 7.0 + (nz(vec2(0.0, rq.y), 0.6, vec2(0.11, 0.47)).r - 0.5) * 0.25;
            crk = max(crk, (1.0 - smoothstep(0.008, 0.008 + fwP, abs(rq.x - tx))) * step(0.35, th.y) * step(abs(rq.y), 1.0 + 3.0 * th.y) * uPaveWear.y);
          }
          float netV = wheelW * smoothstep(0.55, 0.75, big) * uPaveWear.y * tileVis(0.26);
          if (netV > 0.01) {
            vec2 cq = rq / 0.26 + (vec2(nz(uv, 0.7, vec2(0.3, 0.1)).g, nz(uv, 0.7, vec2(0.6, 0.9)).g) - 0.5) * 0.9;
            vec2 cf = fract(cq);
            float cE = min(min(cf.x, 1.0 - cf.x), min(cf.y, 1.0 - cf.y)) * 0.26;
            crk = max(crk, (1.0 - smoothstep(0.003, 0.003 + fwP, cE)) * netV);
          }
          crk *= tileVis(0.12);
          asph *= 1.0 - 0.55 * crk;
          rough = mix(rough, 0.45, crk * 0.6);
          // the repairs (wave 333 on Suzhou Creek: the patched style's "large pale rectangles read as pasted blocks"): each a
          // cut reinstated by hand — an outline that wanders (field b at 1.4: tongues of 0.2–0.7 m), a newer fill darker and
          // smoother sealed with a thin tar seam, an older one barely off the road's own grey; trench strips along the lanes
          float patchRate = (pCls > 2.5 ? 0.30 : 0.08) * uPaveWear.x;
          vec2 cellS = vec2(7.0, 3.2);
          vec2 pcI = floor(rq / cellS);
          vec2 ph = cellHash2(pcI + vec2(53.0, 7.0));
          float seam = 0.0;
          if (ph.x < patchRate) {
            vec2 ph2 = cellHash2(pcI + vec2(11.0, 29.0));
            vec2 hs = ph2.x > 0.7 ? vec2(2.6 + 0.8 * ph2.y, 0.35 + 0.15 * ph.y) : vec2(0.6 + 1.6 * ph2.y, 0.45 + 0.9 * ph.y);
            vec2 pc0 = (pcI + 0.5) * cellS + (ph2 - 0.5) * max(cellS - 2.0 * hs, vec2(0.0)) * vec2(1.0, 0.8);
            vec2 bd = abs(rq - pc0) - hs;
            float sd = length(max(bd, 0.0)) + min(max(bd.x, bd.y), 0.0) - 0.12;
            sd += (nz(uv, 1.4, vec2(0.19, 0.73)).g - 0.5) * 0.30 + (tileVis(0.25) > 0.01 ? (nz(uv, 4.1, vec2(0.61, 0.07)).r - 0.5) * 0.06 : 0.0);
            float inPatch = 1.0 - smoothstep(-0.01, 0.01 + fwP, sd);
            float newer = step(0.45, ph.y);
            seam = (1.0 - smoothstep(0.012, 0.024 + fwP, abs(sd))) * tileVis(0.4) * newer;
            asph = mix(asph, newer > 0.5 ? asph * 0.84 : asph * vec3(1.05, 1.05, 1.03), inPatch);
            rough = mix(rough, newer > 0.5 ? 0.70 : 0.84, inPatch);
          }
          asph *= 1.0 - 0.30 * seam;
          if (pCls > 2.5 && uPaveExtra.w > 0.0) {
            // the fills of shell holes (uPaveExtra.w: a shelled city's), their edges as ragged as the holes were
            vec2 rci = floor(rq / 6.0);
            vec2 rh = cellHash2(rci + vec2(91.0, 13.0));
            float on = step(rh.y, 0.22 * uPaveExtra.w);
            float rr = 0.35 + 0.55 * fract(rh.x * 7.3);
            float rd = length(rq - (rci + 0.3 + 0.4 * rh) * 6.0) + (nz(uv, 1.7, vec2(0.43, 0.29)).g - 0.5) * 0.40
              + (nz(uv, 5.3, vec2(0.17, 0.83)).r - 0.5) * 0.10;
            asph = mix(asph, asph * 0.84, on * (1.0 - smoothstep(rr - 0.03, rr + 0.03 + fwP, rd)));
            asph *= 1.0 - 0.22 * on * (1.0 - smoothstep(0.015, 0.035 + fwP, abs(rd - rr))) * tileVis(0.5);
          }
          // a road's centre line (uPaveExtra.z, a map from the 1950s on): worn white paint, 6 m dashes with 12 m gaps along
          // the running length, flaked in patches — on the country roads (a kerbed town's streets carry none)
          if (fr && uPaveExtra.z > 0.0 && paveTownW < 0.5 && gRoadYOk > 0.5) {
            float dash = step(fract(gRoadS / 18.0), 6.0 / 18.0);
            float lineW = 1.0 - smoothstep(0.06, 0.06 + fwP, abs(rq.y));
            float paint = dash * lineW * stripeVis(0.12, pr) * (0.55 + 0.45 * smoothstep(0.30, 0.60, nz(uv, 2.7, vec2(0.83, 0.19)).r))
              * uPaveExtra.z;
            asph = mix(asph, vec3(0.46, 0.46, 0.43), paint * 0.85);
            rough = mix(rough, 0.60, paint);
          }
          if (fr && uPaveWear.z > 0.0 && paveTownW > 0.5) {
            float mci = floor(rq.x / 34.0);
            vec2 mh = cellHash2(vec2(mci, 71.0));
            vec2 mc = vec2((mci + 0.2 + 0.6 * mh.x) * 34.0, mh.y > 0.5 ? 0.0 : (mh.y > 0.25 ? 1.6 : -1.6));
            float md = length(rq - mc);
            float cover = (1.0 - smoothstep(0.31, 0.31 + fwP, md)) * step(fract(mh.x * 9.1), uPaveWear.z) * tileVis(0.62);
            if (cover > 0.0) {
              float boss = step(0.5, fract(floor((rq.x - mc.x) / 0.055) * 0.5 + floor((rq.y - mc.y) / 0.055) * 0.5)) * tileVis(0.11);
              vec3 iron = vec3(0.070, 0.064, 0.058) * (1.0 + 0.25 * boss) * mix(vec3(1.0), vec3(1.25, 0.95, 0.75), smoothstep(0.6, 0.9, agg));
              iron *= 1.0 - 0.5 * (1.0 - smoothstep(0.012, 0.02 + fwP, abs(md - 0.29)));
              asph = mix(asph, iron, cover);
              rough = mix(rough, 0.52, cover);
              pN += (rq - mc) / max(md, 1e-3) * 0.3 * (1.0 - smoothstep(0.0, 0.03 + fwP, abs(md - 0.31))) * cover;
            }
          }
          pav = vec4(asph * uPaveExtra.x, rough);
          pN = (pN.x * al + pN.y * pr) * 1.0;
        }
        // the gutter: rows of small setts along the kerb, the street's dirt and leaves gathered in them (a kerbed street,
        // uPaveClass.w its width)
        float gutW = uPaveClass.w;
        if (gutW > 0.0 && fr && abs(pCls - 2.0) > 0.5) {
          float gIn = dRoad - (5.0 - gutW);
          float gutB = smoothstep(-0.01, 0.01 + fwP, gIn) * (1.0 - smoothstep(5.1, 5.3, dRoad)) * paveTownW;
          if (gutB > 0.001) {
            float row = floor(gIn / 0.12), colI = floor(gRoadS / 0.12 + row * 0.5);
            vec2 gh2 = cellHash2(vec2(colI, row + 61.0));
            vec2 gf = vec2(fract(gRoadS / 0.12 + row * 0.5), fract(gIn / 0.12)) * 0.12;
            float gE = min(min(gf.x, 0.12 - gf.x), min(gf.y, 0.12 - gf.y));
            float gv = tileVis(0.12);
            float gJ = (1.0 - smoothstep(0.006, 0.010 + 0.6 * fwP, gE)) * gv;
            vec3 gStone = vec3(0.19, 0.185, 0.175) * (0.78 + 0.44 * gh2.x);
            vec3 gDirt = uMeanD.rgb * 0.55;
            vec3 gCol = mix(mix(vec3(0.165), gDirt, 0.2), mix(gStone, gDirt, gJ), gv);
            gCol = mix(gCol, gDirt * 0.8, 0.35 * smoothstep(gutW * 0.5, gutW, gIn) * smoothstep(0.45, 0.7, nz(uv, 0.09, vec2(0.61, 0.13)).g));
            pav = mix(pav, vec4(gCol, 0.86), gutB);
            pN = mix(pN, ((gf.y / 0.12 - 0.5) * pr * 0.35 + (gf.x / 0.12 - 0.5) * al * 0.35) * (1.0 - gJ) * gv, gutB);
          }
        }
        // (wave 333: "flat single-material planes … no wear, kerb spill or contact darkening") the grime against a kerb —
        // the street's dirt and leaves washed to its foot, darkest at the face; on a square off any centreline its edges
        // trodden darker and weedy, its middle worn in broad stains
        if (fr && paveTownW > 0.0) {
          float kg = smoothstep(4.35, 5.0, dRoad) * (1.0 - smoothstep(5.05, 5.25, dRoad)) * paveTownW;
          pav.rgb *= 1.0 - 0.24 * kg * (0.7 + 0.3 * nz(uv, 0.9, vec2(0.37, 0.53)).r);
          pav.rgb = mix(pav.rgb, uMeanD.rgb * 0.5, 0.25 * kg * smoothstep(0.55, 0.8, nz(uv, 2.6, vec2(0.11, 0.91)).r) * tileVis(0.2));
        }
        if (!fr && uLandTier > 0.5) {
          float edgeG = 1.0 - smoothstep(0.55, 0.95, mk.r);
          pav.rgb *= 1.0 - 0.18 * edgeG;
          pav.rgb = mix(pav.rgb, uMeanG.rgb * 0.7, 0.30 * edgeG * smoothstep(0.55, 0.80, nz(uv, 0.31, vec2(0.71, 0.23)).g) * tileVis(0.3));
          pav.rgb *= 1.0 - 0.12 * smoothstep(0.52, 0.80, nzq(uv, 0.05, vec2(0.47, 0.19)).x);
        }
        // standing water (uPaveWear.w, a wet town's): in the gutters and the worn wheel paths' low spots, dark and smooth
        if (uPaveWear.w > 0.0 && fr) {
          float lowSpot = max(smoothstep(4.3, 4.9, dRoad) * paveTownW, wheelW * 0.7);
          float pond = smoothstep(0.62, 0.80, nzq(uv, 0.06, vec2(0.29, 0.83)).x + 0.12 * lowSpot) * lowSpot * uPaveWear.w * uRoadPuddle;
          pav.rgb = mix(pav.rgb, pav.rgb * 0.45, pond);
          pav.a = mix(pav.a, 0.08, pond);
          pN *= 1.0 - pond;
          gRoadPuddle = max(gRoadPuddle, pond * paveCore);
        }
        pnn = vec4(vec2(0.5) + pN, 0.5, 1.0);
      }`,Od=Object.freeze({margin:0,ditch:1,bund:2,wall:3}),kd=Object.freeze({pasture:0,wheat:1,barley:2,green:3,plough:4,stubble:5,sunflower:6,rowCrop:7,paddyWater:8,paddyGreen:9,paddyRipe:10,terraRossa:11,vineyard:12,hay:13,jute:14,slag:15,ballast:16,ruderal:17,hardstanding:18,gravel:19}),Ad=Object.freeze({0:[.092,.16,.045],1:[.3,.22,.075],2:[.33,.28,.12],3:[.085,.148,.04],4:[.05,.042,.034],5:[.3,.25,.13],6:[.045,.1,.025],7:[.05,.105,.03],8:[.04,.046,.04],9:[.085,.165,.036],10:[.26,.22,.085],11:[.16,.1,.075],12:[.06,.115,.035],13:[.17,.2,.085],14:[.045,.12,.032],15:[.075,.072,.07],16:[.16,.155,.15],17:[.2,.19,.1],18:[.095,.094,.092],19:[.15,.14,.122]}),jd=Object.freeze({0:{sward:!0,height:1,keep:-1},1:{sward:!0,height:1.1,keep:.75},2:{sward:!0,height:1,keep:.75},3:{sward:!0,height:.75,keep:.65},4:{sward:!1,height:0,keep:0},5:{sward:!0,height:.24,keep:.55},6:{sward:!0,height:1.6,keep:.7},7:{sward:!1,height:0,keep:0},8:{sward:!1,height:0,keep:0},9:{sward:!0,height:.6,keep:.8},10:{sward:!0,height:.75,keep:.75},11:{sward:!0,height:.5,keep:.12,weed:!0},12:{sward:!0,height:.35,keep:.35,weed:!0},13:{sward:!0,height:.3,keep:.8},14:{sward:!0,height:1.9,keep:.85},15:{sward:!1,height:0,keep:0},16:{sward:!0,height:.4,keep:.12,weed:!0},17:{sward:!0,height:.85,keep:.6},18:{sward:!0,height:.35,keep:.05,weed:!0},19:{sward:!0,height:.4,keep:.035,weed:!0}}),Md=Object.freeze({steppe:[[0,.16],[1,.27],[2,.11],[3,.14],[4,.15],[5,.11],[6,.06]],bocage:[[0,.5],[1,.12],[2,.06],[3,.12],[4,.12],[5,.08],[6,0]],temperate:[[0,.3],[1,.19],[2,.12],[3,.14],[4,.13],[5,.08],[6,.04]],polder:[[0,.4],[1,.18],[7,.16],[3,.1],[4,.08],[5,.08],[13,0]],upland:[[0,.5],[13,.2],[3,.08],[1,.07],[4,.07],[5,.08],[2,0]],strip:[[0,.16],[1,.2],[2,.12],[3,.14],[4,.14],[7,.12],[5,.12]],podhale:[[4,.08],[5,.4],[13,.4],[2,.12]],paddy:[[9,.38],[8,.22],[14,.15],[10,.1],[4,.07],[0,.08],[7,0]],terrace:[[9,.44],[8,.2],[10,.1],[7,.1],[0,.16],[4,0],[5,0]],terraceSummer:[[9,.48],[8,.1],[10,.1],[7,.12],[0,.12],[5,.08]],terraceDry:[[9,.52],[10,.12],[7,.14],[0,.14],[5,.08]],bare:[[31,1]],karst:[[11,.2],[12,.18],[0,.46],[5,.08],[1,.08],[13,0],[4,0]],brownfield:[[17,.4],[15,.22],[16,.18],[0,.12],[4,.08],[5,0],[3,0]],coalfield:[[0,.26],[17,.22],[4,.14],[5,.14],[1,.12],[3,.06],[15,.06]],cityfloor:[[18,.62],[16,.16],[17,.22]],citycourt:[[0,.34],[17,.28],[7,.2],[4,.08],[16,.1]],cityslope:[[7,.28],[12,.22],[13,.2],[0,.2],[4,.1]],cemetery:[[13,1]],park:[[0,.75],[13,.25]],worksfloor:[[15,.64],[19,.36]],furnace:[[15,1]],sidings:[[16,.8],[15,.2]],court:[[19,.8],[18,.12],[16,.08]],cinder:[[15,.74],[19,.22],[17,.04]],secano:[[1,.28],[2,.16],[5,.22],[4,.14],[17,.1],[12,.06],[6,.04]],tselina:[[1,.3],[5,.32],[4,.18],[2,.08],[13,.06],[17,.06]]}),Nd=Object.freeze({steppe:`margin`,bocage:`margin`,temperate:`margin`,upland:`margin`,strip:`margin`,podhale:`margin`,polder:`ditch`,paddy:`bund`,terrace:`bund`,karst:`wall`,brownfield:`margin`,coalfield:`margin`,cityfloor:`margin`,citycourt:`margin`,cityslope:`margin`,cemetery:`margin`,park:`margin`,worksfloor:`margin`,furnace:`margin`,sidings:`margin`,court:`margin`,cinder:`margin`,secano:`margin`,terraceDry:`bund`,terraceSummer:`bund`,bare:`margin`,tselina:`margin`});function Pd(e){let t=Md[e],n=0;for(let[,e]of t)n+=e;let r=[],i=0;for(let e=0;e<6;e++)i+=(t[e]?.[1]??0)/n,r.push(i);return r}function Fd(e){let t=Md[e],n=e=>(t[e]?.[0]??t[t.length-1][0])&31;return[n(0)+32*n(1)+1024*n(2)+32768*n(3),n(4)+32*n(5)+1024*n(6)]}var Id=[[-112.5,172,101.3],[-77.8,165,-78.7],[-92.6,181.8,11.3],[-96.5,162.7,101.3],[-43.5,107.5,100.3],[-8.8,101.2,-79.7],[-28.7,91.1,10.3],[-25.2,110.3,-79.7],[37.4,165.7,70.3],[70.7,177.6,-109.7],[49.4,184.3,-19.7],[55.9,166,70.3],[115.7,141.8,72.2],[149.3,152.6,-107.8],[130.5,152.9,-107.8],[-68.6,-109,66.8],[-36.2,-95,-113.2],[-47.2,-114.5,-23.2],[-54.9,-96.5,-113.2],[23.1,-53.8,98.1],[58,-58.8,-81.9],[39.5,-62.2,98.1],[126.9,-133.7,124.8],[155.9,-153.9,-55.2],[133.6,-154.8,34.8],[144.7,-138.8,-55.2],[-120,195,180],[30,105,0],[98,-125,-30],[-365,150,90],[-385,45,90],[-395,150,0],[-40,175,20],[100,-40,-20],[-378,100,0]],Ld=80,Rd=Object.freeze({verdant:{strength:1,heading:.32,blockU:230,blockV:150,maxSplit:3,marginM:2.2,trackShare:.55,hedgeShare:.3,warpM:26,region:`steppe`,salt:17},coastal:{strength:1,heading:-.48,blockU:120,blockV:92,maxSplit:2,marginM:2.6,trackShare:.22,hedgeShare:.75,warpM:30,region:`bocage`,salt:29},frontier:{strength:1,heading:.95,blockU:200,blockV:45,maxSplit:4,marginM:2.4,trackShare:.5,hedgeShare:.55,warpM:18,region:`strip`,salt:41,meadow:{ax:-512,az:34,bx:512,bz:-34,halfWidthM:60}},polders:{strength:1,heading:-.25,blockU:260,blockV:64,maxSplit:3,marginM:2,trackShare:.85,hedgeShare:.3,warpM:0,region:`polder`,salt:53},reservoir:{strength:1,heading:.14,blockU:140,blockV:95,maxSplit:2,marginM:2.4,trackShare:.3,hedgeShare:.65,warpM:28,region:`upland`,salt:61},urban:{strength:1,heading:1.62,blockU:200,blockV:84,maxSplit:4,marginM:1.2,trackShare:.5,hedgeShare:.15,warpM:18,region:`strip`,salt:67},delta:{strength:1,heading:1.05,blockU:80,blockV:52,maxSplit:3,marginM:.7,trackShare:.12,hedgeShare:.12,warpM:12,region:`paddy`,salt:71},saltwind:{strength:1,heading:1.19,blockU:64,blockV:46,maxSplit:2,marginM:1.2,trackShare:.15,hedgeShare:.05,warpM:16,region:`karst`,salt:79},caldera:{strength:1,heading:.18,blockU:60,blockV:28,maxSplit:2,marginM:.8,trackShare:.22,hedgeShare:.14,warpM:10,region:`terrace`,salt:103,zones:[...Id.map(([e,t,n])=>({region:`bare`,box:{x:e,z:t,w:26,l:26,yawDeg:n},cut:!0})),{region:`terraceDry`,disc:{x:-302,z:-380,r:Ld}},{region:`terraceDry`,disc:{x:22,z:388,r:Ld}},{region:`terraceSummer`,rect:{x0:-1e6,x1:1e6,z0:-1e6,z1:1e6}}]},foundry:{strength:1,heading:0,blockU:96,blockV:64,maxSplit:3,marginM:.8,trackShare:.45,hedgeShare:.35,warpM:18,region:`brownfield`,salt:89,urban:!0,works:!0,zones:[...[[-74,-29],[-20.6,58.2],[-20.9,232.9],[-278.2,116.4],[20.2,-202.2],[117,-105]].map(([e,t])=>({region:`furnace`,disc:{x:e,z:t,r:28},cut:!0})),...[[-87.6,-22.7],[-60.4,-35.3]].map(([e,t])=>({region:`furnace`,disc:{x:e,z:t,r:22},cut:!0})),...[[40,-235,235],[49,-235,235],[58,-205,210],[67,-175,185],[76,-150,160],[-66,-235,-85],[-66,15,235],[-57,-190,-80],[-57,10,200]].map(([e,t,n])=>({region:`sidings`,rect:{x0:e-4.5,x1:e+4.5,z0:t-3,z1:n+3},cut:!0})),{region:`sidings`,rect:{x0:81.5,x1:93.5,z0:-55.5,z1:-6.5},cut:!0},{region:`court`,box:{x:0,z:-72,w:74,l:74,yawDeg:56},cut:!0},{region:`court`,box:{x:-258,z:50,w:80,l:80,yawDeg:0},cut:!0},{region:`court`,box:{x:200,z:-176,w:80,l:80,yawDeg:104},cut:!0},{region:`court`,rect:{x0:82,x1:176,z0:-162,z1:-87},cut:!0},{region:`court`,rect:{x0:71,x1:163,z0:-123,z1:-70},cut:!0},...[0,-258,258].map(e=>({region:`cinder`,rect:{x0:e-14,x1:e+14,z0:-290,z1:290},cut:!0})),...[0,-260,262].map(e=>({region:`cinder`,rect:{x0:-290,x1:290,z0:e-14,z1:e+14},cut:!0})),...[[[-258,-225],[-120,-126],[48,-12],[220,112],[258,136]],[[-258,211],[-248,206],[-94,118],[72,26],[232,-86],[258,-108]],[[-258,-189],[-190,-210],[-42,-196],[104,-158],[248,-194],[258,-203]]].map(e=>({region:`cinder`,line:{points:e,w:14},cut:!0})),{region:`worksfloor`,rect:{x0:-290,x1:290,z0:-290,z1:290}},{region:`brownfield`,rect:{x0:-1e6,x1:1e6,z0:-1e6,z1:1e6}}]},railyard:{strength:.65,heading:.066,blockU:84,blockV:52,maxSplit:3,marginM:1.5,trackShare:.3,hedgeShare:.3,warpM:14,region:`coalfield`,salt:97},airfield:{strength:.85,heading:.08,blockU:120,blockV:64,maxSplit:3,marginM:1.8,trackShare:.35,hedgeShare:.12,warpM:14,region:`upland`,salt:211},steppe:{strength:.64,heading:1.457,blockU:620,blockV:104,maxSplit:2,marginM:1.8,trackShare:.35,hedgeShare:.18,warpM:12,region:`tselina`,salt:103},ruinspires:{strength:1,heading:0,blockU:48,blockV:24,maxSplit:3,marginM:1,trackShare:.25,hedgeShare:0,warpM:6,region:`citycourt`,salt:107,urban:!0,zones:[{region:`cemetery`,rect:{x0:-200,x1:-140,z0:-284,z1:-240},mirror:!0,trackShare:.5,hedgeShare:0},{region:`park`,disc:{x:-200,z:230,r:52},mirror:!0,trackShare:.45,hedgeShare:0},{region:`park`,disc:{x:170,z:250,r:46},mirror:!0,trackShare:.45,hedgeShare:0},{region:`cityfloor`,band:{zMin:0,zMax:70,xMin:-330,xMax:330},trackShare:0,hedgeShare:0},{region:`citycourt`,band:{zMin:70,zMax:185,xMin:-360,xMax:360},trackShare:.25,hedgeShare:0},{region:`cityslope`,band:{zMin:185,zMax:300,xMin:-360,xMax:360},trackShare:.4,hedgeShare:0}]},cliffbridge:{strength:1,heading:1.571,blockU:170,blockV:110,maxSplit:3,marginM:2,trackShare:.4,hedgeShare:.05,warpM:20,region:`secano`,salt:103}});function zd(e){return Rd[e??``]??null}function Bd(e){return e===`high`||e===`ultra`?2:+(e===`medium`||e===`mobile-high`)}function Vd(e){if(!e||!(e.strength>0))return{landA:[0,0,200,150],landB:[1,2,0,0],landC:[0,0,1,1],landD:[1,1,1,1],landE:[0,0,0,0]};let t=Pd(e.region),n=Fd(e.region);return{landA:[Math.min(1,e.strength),e.heading,Math.max(40,e.blockU),Math.max(24,e.blockV)],landB:[Math.max(1,Math.min(4,Math.round(e.maxSplit))),Math.max(.5,e.marginM),Math.min(1,Math.max(0,e.trackShare)),Math.min(1,Math.max(0,e.hedgeShare))],landC:[Math.max(0,e.warpM),e.salt>>>0,t[4],t[5]],landD:[t[0],t[1],t[2],t[3]],landE:[n[0],n[1],Od[Nd[e.region]],e.urban?e.works?2:1:0]}}var Hd=e=>e>>>0;function Ud(e){return e=Hd(e^e>>>16),e=Hd(Math.imul(e,2146121005)),e=Hd(e^e>>>15),e=Hd(Math.imul(e,2221713035)),e=Hd(e^e>>>16),e}function Wd(e,t,n){return(Ud(Hd(Math.imul(Hd(e+4096),2654435761)^Ud(Hd(Hd(t+4096)^Hd(Math.imul(n>>>0,2246822507))))))>>>8)/16777216}function Gd(){return{active:0,crop:0,edgeM:1e9,endM:1e9,sU:1e9,sV:1e9,split:1,alongU:1,marginM:0,track:0,hedge:0,rowX:1,rowZ:0,jitter:0,id:0,boundary:0,tintR:0,tintG:0,tintB:0,sward:1,cropHeight:1,cropKeep:-1,weed:0,urban:0,works:0}}function Kd(e,n){return t(e*.00523+n*.00311+1.3)+.5*t(e*-.00197+n*.00877+4.1)}function qd(e,n){return t(e*.00409-n*.00587+2.7)+.5*t(e*.00913+n*.00241+.6)}function Jd(e,t){for(let n=0;n<6;n++)if(t<e[n])return n;return 6}function Yd(e){let t=Pd(e),n=Fd(e),r=new Float64Array(6);for(let e=0;e<6;e++)r[e]=Math.fround(t[e]);let i=new Uint8Array(7);for(let e=0;e<7;e++)i[e]=Math.fround(e<4?n[0]:n[1])>>(e<4?e:e-4)*5&31;return{cum:r,kinds:i}}function Xd(e,n,r){let i=(n,r)=>{if(e.band)return Math.abs(r)>=e.band.zMin&&Math.abs(r)<e.band.zMax&&n>=e.band.xMin&&n<e.band.xMax;if(e.rect)return n>=e.rect.x0&&n<e.rect.x1&&r>=e.rect.z0&&r<e.rect.z1;if(e.disc)return(n-e.disc.x)**2+(r-e.disc.z)**2<e.disc.r*e.disc.r;if(e.box){let i=e.box.yawDeg*Math.PI/180,a=s(i),o=t(i),c=n-e.box.x,l=r-e.box.z;return Math.abs(c*a-l*o)<e.box.w*.5&&Math.abs(c*o+l*a)<e.box.l*.5}if(e.line){let t=e.line.points,i=e.line.w*e.line.w;for(let e=0;e+1<t.length;e++){let[a,o]=t[e],[s,c]=t[e+1],l=s-a,u=c-o,d=Math.max(0,Math.min(1,((n-a)*l+(r-o)*u)/(l*l+u*u)));if((n-a-d*l)**2+(r-o-d*u)**2<i)return!0}}return!1};return i(n,r)||!!e.mirror&&i(-n,-r)}var Zd=new WeakMap;function Qd(e){let n=Zd.get(e);if(n)return n;let r=Vd(e),i=new Float64Array(6);[...r.landD,r.landC[2],r.landC[3]].forEach((e,t)=>{i[t]=Math.fround(e)});let a=new Uint8Array(7);for(let e=0;e<7;e++)a[e]=(e<4?r.landE[0]:r.landE[1])>>(e<4?e:e-4)*5&31;return n={ch:s(r.landA[1]),sh:t(r.landA[1]),blockU:r.landA[2],blockV:r.landA[3],maxSplit:r.landB[0],marginM:r.landB[1],trackShare:r.landB[2],hedgeShare:r.landB[3],warpM:r.landC[0],salt:r.landC[1],cum:i,kinds:a,boundary:r.landE[2],urban:+(r.landE[3]>.5),works:+(r.landE[3]>1.5),zones:e.zones?.length?e.zones.map(t=>({zone:t,...Yd(t.region),trackShare:Math.min(1,Math.max(0,t.trackShare??e.trackShare)),hedgeShare:Math.min(1,Math.max(0,t.hedgeShare??e.hedgeShare))})):null},Zd.set(e,n),n}function $d(e,n,r,i){if(i.active=0,i.crop=0,i.edgeM=1e9,i.endM=1e9,i.sU=1e9,i.sV=1e9,i.split=1,i.alongU=1,i.marginM=0,i.track=0,i.hedge=0,i.rowX=1,i.rowZ=0,i.jitter=0,i.id=0,i.boundary=0,i.tintR=0,i.tintG=0,i.tintB=0,i.sward=1,i.cropHeight=1,i.cropKeep=-1,i.weed=0,i.urban=0,i.works=0,i.laneQ=1e9,!e||!(e.strength>0))return i;let{ch:o,sh:c,blockU:l,blockV:u,maxSplit:d,marginM:f,warpM:p,salt:m,boundary:h,urban:g,works:_,zones:v}=Qd(e),{trackShare:y,hedgeShare:b,cum:x,kinds:S}=Qd(e),C=n+Kd(n,r)*p,w=r+qd(n,r)*p,T=o*C+c*w,E=-c*C+o*w,D=Math.floor(E/u),O=Wd(D,7,m)*l,k=T+O,A=Math.floor(k/l),j=k-A*l,M=E-D*u,N=1+Math.min(d-1,Math.floor(Wd(D,A,m+13)*d)),P=Wd(D,A,m+17)<.5,F,I,L,R,z,B,V,H;if(P){let e=l/N;F=Math.min(N-1,Math.floor(j/e)),I=j-F*e,L=e-I,z=Math.min(I,L),B=Math.min(M,u-M),V=I<=L?I:-L,H=M<=u-M?M:M-u,R=e>u}else{let e=u/N;F=Math.min(N-1,Math.floor(M/e)),I=M-F*e,L=e-I,B=Math.min(I,L),z=Math.min(j,l-j),H=I<=L?I:-L,V=j<=l-j?j:j-l,R=l>e}let U=D,W=A*8+F;if(v){let e=(P?l:u)/N,t=P?A*l+(F+.5)*e-O:A*l+l*.5-O,a=P?D*u+u*.5:D*u+(F+.5)*e,s=o*t-c*a,d=c*t+o*a,f=null;for(let e of v)if(e.zone.cut?Xd(e.zone,n,r):Xd(e.zone,s,d)){f=e;break}if(!f)return i;x=f.cum,S=f.kinds,y=f.trackShare,b=f.hedgeShare}let G=S[Jd(x,Wd(U,W,m+23))];if(G===31)return i;let K=Hd(Math.imul(U+4096,65537)^W+4096)%1000003;G===kd.paddyWater&&e.floodIds&&!e.floodIds.has(K)&&(G=kd.paddyGreen);let q=e.meadow;if(q){let e=(P?l:u)/N,t=(P?A*l+(F+.5)*e:(A+.5)*l)-O,n=P?(D+.5)*u:D*u+(F+.5)*e,r=o*t-c*n,i=c*t+o*n,s=q.bx-q.ax,d=q.bz-q.az,f=s*s+d*d,p=f>0?Math.max(0,Math.min(1,((r-q.ax)*s+(i-q.az)*d)/f)):0;a(r-q.ax-s*p,i-q.az-d*p)<q.halfWidthM&&(G=Wd(U,W,m+53)<.6?kd.hay:kd.pasture)}let ee=Wd(M<u*.5?D:D+1,Math.floor(T/120),m+31)<y,te=Math.min(M,u-M);if(i.track=ee?1-rf(1.6,2.6,te):0,ee&&te<2.6){let e=o*n+c*r,t=H-ef(e),a=t<0?-1:1;i.laneQ=(Math.abs(t)-tf(e,a))/nf(e,a)}let ne=Wd(D,A*8+(P?F:7),m+37)<b,re=P?Math.min(z,Math.min(j,l-j)):Math.min(j,l-j);i.hedge=ne?1-rf(1.2,2.4,re):0,i.active=1,i.urban=g,i.works=_,i.crop=G,i.edgeM=Math.min(z,B),i.endM=R?z:B,i.sU=V,i.sV=H,i.split=N,i.alongU=+!!P;let ie=R?o:-c,ae=R?c:o,oe=(Wd(U,W,m+41)-.5)*.7,se=s(oe),ce=t(oe);i.rowX=ie*se-ae*ce,i.rowZ=ie*ce+ae*se,i.jitter=Wd(U,W,m+29),i.marginM=h>2.5?1.2:h>1.5?.7:f*(.7+.6*i.jitter),i.boundary=h;let le=Ad[G],ue=jd[G];return i.tintR=le[0],i.tintG=le[1],i.tintB=le[2],i.sward=+!!ue.sward,i.cropHeight=ue.height,i.cropKeep=ue.keep,i.weed=+!!ue.weed,i.id=K,i}function ef(e){return .3*t(e*.105+.7)+.18*t(e*.043+2.3)}function tf(e,n){return .85+.11*(.5*t(e*.53+n*1.9)+.32*t(e*1.37+n*.7+1.1)+.18*t(e*3.11+n*2.3+.4))+.025*t(e*7.9+n*3.1)}function nf(e,n){return .24*(1+.32*t(e*.37+n*2.6+.4)+.16*t(e*1.13+n*1.3+2))}function rf(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var af=256,of=32768,sf=.32,cf=e=>Math.min(255,Math.max(0,Math.round((e/sf*.5+.5)*255)));function lf(e,t,n,r){let i=s(e*.00523+t*.00311+1.3),a=s(e*-.00197+t*.00877+4.1),o=s(e*.00409-t*.00587+2.7),c=s(e*.00913+t*.00241+.6);r[0]=n*(.00523*i-985e-6*a),r[1]=n*(.00311*i+.004385*a),r[2]=n*(.00409*o+.004565*c),r[3]=n*(-.00587*o+.001205*c)}var uf=e=>Math.min(65535,Math.max(0,Math.round(e*af+of)));function*df(e,t,n,r,i=64){if(r.length!==t*t*4*3)throw Error(`bakeLandUseSteps: the output holds three n × n RGBA8 layers`);let a=Gd(),s=t*t*4,c=t*t*8,l=e&&e.strength>0?Qd(e).warpM:0,u=new Float64Array(4);for(let d=0;d<t;d++){let f=((d+.5)/t-.5)*n;for(let i=0;i<t;i++){let p=((i+.5)/t-.5)*n;$d(e,p,f,a);let m=(d*t+i)*4;r[m]=(a.active?a.crop&31:31)|(a.track>0?32:0)|(a.hedge>0?64:0)|(a.alongU?128:0),r[m+1]=Math.min(63,Math.round(a.jitter*63))<<2|a.split-1&3;let h=o(a.rowZ,a.rowX)/(2*Math.PI),g=Math.round((h-Math.floor(h))*65536)&65535;r[m+2]=g>>8,r[m+3]=g&255;let _=uf(a.sU),v=uf(a.sV);r[s+m]=_>>8,r[s+m+1]=_&255,r[s+m+2]=v>>8,r[s+m+3]=v&255,lf(p,f,l,u),r[c+m]=cf(u[0]),r[c+m+1]=cf(u[1]),r[c+m+2]=cf(u[2]),r[c+m+3]=cf(u[3])}(d+1)%i===0&&d+1<t&&(yield)}return r}var ff=.35;function pf(e,t,n,r=5,i=ff){let a={...e,floodIds:null},o=Gd(),s=new Map;for(let e=-n+r/2;e<n;e+=r)for(let i=-n+r/2;i<n;i+=r){if($d(a,i,e,o),!o.active||o.crop!==kd.paddyWater||o.edgeM<o.marginM+.5)continue;let n=s.get(o.id);n||s.set(o.id,n=[]),n.push(t(i,e))}let c=new Set;for(let[e,t]of s)t.length<8||(t.sort((e,t)=>e-t),t[Math.floor(t.length*.9)]-t[Math.floor(t.length*.1)]<=i&&c.add(e));return c}function mf(e){return[e.region,...(e.zones??[]).map(e=>e.region)].some(e=>(Md[e]??[]).some(([e])=>e===kd.paddyWater))}function hf(e,t,n){if(!e||!(e.strength>0)||!mf(e))return e;let r=null,i={...e};return Object.defineProperty(i,"floodIds",{enumerable:!0,get:()=>r??=pf(e,t,n)}),i}var gf=`
uniform vec4 uLandA;
uniform vec4 uLandB;
uniform vec4 uLandC;
uniform vec4 uLandD;
uniform vec4 uLandE;
uniform vec4 uLandBake;
uniform float uLandTier; // landUseTierOf: 0 the bake's crop on its edges, 1 + the cheap reads, 2 the full block
uniform vec2 uLandRot; // (cos, sin) of the field grid's heading (uLandA.y), once on the CPU
// the bake's three texels at a world point (the material reads them at the top of the splat, with the ground mask's own
// read, and decodes them where it draws the fields: on a light frame nothing else would hide their latency)
void lu_fetch(vec2 p, out vec4 a, out vec4 b, out vec4 k, out ivec2 t) {
  float n = uLandBake.x;
  t = clamp(ivec2(floor((p / uLandBake.y + 0.5) * n)), ivec2(0), ivec2(int(n) - 1));
  int row0 = int(uLandBake.z + 0.5);
  a = texelFetch(uMask, t + ivec2(0, row0), 0);
  b = texelFetch(uMask, t + ivec2(0, row0 + int(n)), 0);
  k = texelFetch(uMask, t + ivec2(0, row0 + 2 * int(n)), 0);
}
void lu_decode(vec2 p, vec4 a, vec4 b, vec4 k, ivec2 t, out float crop, out float edgeM, out float track, out vec2 rowDir, out float jitter, out float hedge) {
  float n = uLandBake.x;
  // the texel's signed offsets to the field's nearer edge across each axis, carried to p along the warped grid — through
  // the warp's Jacobian at the texel's centre (layer C, landUse.ts warpJacobian) and the grid's heading: no trigonometry
  vec2 dp = p - ((vec2(t) + 0.5) / n - 0.5) * uLandBake.y;
  vec4 K = (k * 2.0 - 1.0) * ${sf};
  vec2 dw = dp + vec2(K.x * dp.x + K.y * dp.y, K.z * dp.x + K.w * dp.y);
  vec2 d = vec2(uLandRot.x * dw.x + uLandRot.y * dw.y, -uLandRot.y * dw.x + uLandRot.x * dw.y);
  float tU = (b.r * 65280.0 + b.g * 255.0 - ${of}.0) / ${af}.0, tV = (b.b * 65280.0 + b.a * 255.0 - ${of}.0) / ${af}.0;
  float sU = tU + d.x, sV = tV + d.y;
  int r = int(a.r * 255.0 + 0.5), g = int(a.g * 255.0 + 0.5);
  // the field's own extent along each axis (its block's, cut split ways along one): within the field the distance to
  // an axis's edges is min(|s|, width − |s|), past its medial line too; a point across the texel field's edge lies in
  // the neighbour, whose other edges the texel does not know, so its distance is the crossed line's
  float split = float((g & 3) + 1);
  bool alongU = (r & 128) != 0;
  float wU = alongU ? uLandA.z / split : uLandA.z, wV = alongU ? uLandA.w : uLandA.w / split;
  bool crossU = sU * tU < 0.0, crossV = sV * tV < 0.0;
  float eU = crossU ? abs(sU) : min(abs(sU), wU - abs(sU)), eV = crossV ? abs(sV) : min(abs(sV), wV - abs(sV));
  edgeM = crossV == crossU ? min(eU, eV) : crossV ? abs(sV) : abs(sU);
  crop = float(r & 31);
  track = (r & 32) != 0 ? 1.0 - smoothstep(1.6, 2.6, abs(sV)) : 0.0;
  hedge = (r & 64) != 0 ? 1.0 - smoothstep(1.2, 2.4, abs(sU)) : 0.0;
  float turn = (a.b * 65280.0 + a.a * 255.0) * (6.2831853 / 65536.0);
  rowDir = vec2(cos(turn), sin(turn));
  jitter = float(g >> 2) / 63.0;
}
// the signed offset to the field's long edge at p (lu_decode's own reconstruction of sV): which side of a track's line p
// lies on, for the wheel lanes' relief (2026-10-04, the ground lane)
float lu_sV(vec2 p, vec4 b, vec4 k, ivec2 t) {
  vec2 dp = p - ((vec2(t) + 0.5) / uLandBake.x - 0.5) * uLandBake.y;
  vec4 K = (k * 2.0 - 1.0) * ${sf};
  vec2 dw = dp + vec2(K.x * dp.x + K.y * dp.y, K.z * dp.x + K.w * dp.y);
  return (b.b * 65280.0 + b.a * 255.0 - ${of}.0) / ${af}.0 - uLandRot.y * dw.x + uLandRot.x * dw.y;
}
// a track's wheel lanes along its line: the centre's distance from the lanes' meandering mid-line and the half-width (m)
// at the along coordinate u = dot(p, uLandRot), side ±1 the mid-line's side (landUse.ts trackLaneCentre /
// trackLaneHalfWidth / trackLaneMeander)
float lu_laneC(float u, float side) {
  return 0.85 + 0.11 * (0.50 * sin(u * 0.53 + side * 1.9) + 0.32 * sin(u * 1.37 + side * 0.7 + 1.1) + 0.18 * sin(u * 3.11 + side * 2.3 + 0.4))
    + 0.025 * sin(u * 7.9 + side * 3.1);
}
float lu_laneW(float u, float side) { return 0.24 * (1.0 + 0.32 * sin(u * 0.37 + side * 2.6 + 0.4) + 0.16 * sin(u * 1.13 + side * 1.3 + 2.0)); }
float lu_laneM(float u) { return 0.30 * sin(u * 0.105 + 0.7) + 0.18 * sin(u * 0.043 + 2.3); } // the lanes' common meander
void lu_field(vec2 p, out float crop, out float edgeM, out float track, out vec2 rowDir, out float jitter, out float hedge) {
  vec4 a, b, k; ivec2 t;
  lu_fetch(p, a, b, k, t);
  lu_decode(p, a, b, k, t, crop, edgeM, track, rowDir, jitter, hedge);
}
`;function _f(e,n,r,i,a,c){e.lineCap=`round`;let l=[`refrozen`,`open`,`hair`];for(let e=l.length-1;e>0;e--){let t=i()*(e+1)|0;[l[e],l[t]]=[l[t],l[e]]}let u=(t,n,r,i,a,o)=>{e.strokeStyle=a,e.lineWidth=i,e.globalAlpha=o,e.beginPath(),e.moveTo(t[n][0],t[n][1]);for(let i=n+1;i<=r;i++)e.lineTo(t[i][0],t[i][1]);e.stroke()};function d(l,f,p,m,h,g,_){let v=[[l,f]],y=[];for(let e=0;e<m;e++){p+=(i()-.5)*.65;let e=(22+i()*14)*r;l+=s(p)*e,f+=t(p)*e,v.push([l,f]),y.push(i())}let b=g===`refrozen`&&m>3?1+(i()*(m-2)|0):-1;if(a(e,n,()=>{for(let e=0;e<m;e++){let t=1-Math.abs((e+.5)/m-.5)*1.3,n=y[e],i=h*Math.max(.3,t)*(g===`hair`||e===b?.45:1);g===`open`?(u(v,e,e+1,i+1.4*r,c(.56,.06,.62),.22+n*.12),u(v,e,e+1,i*.8,c(.57,.12,.16+n*.08),.55+n*.2)):g===`hair`||e===b?u(v,e,e+1,i,c(.575,.04,.78+n*.08),.32+n*.2):(u(v,e,e+1,i+1.8*r,c(.58,.1,.36),.26+n*.08),u(v,e,e+1,i,c(.575,.05,.86+n*.06),.72+n*.18))}e.globalAlpha=1}),_&&m>3&&i()<.35){let e=o(v[2][1]-v[1][1],v[2][0]-v[1][0]);d(v[2][0],v[2][1],e+(i()<.5?.8:-.8),2,h*.45,g===`open`?`hair`:g,!1)}}for(let e=0;e<3;e++)d((e+.2+i()*.5)/3*n,i()*n,e*2.1+i()*.6,6,(2.6+i()*.8)*r,l[e],!0);for(let e=0;e<4;e++)d(i()*n,i()*n,i()*Math.PI*2,2,(.9+i()*.5)*r,`hair`,!1);e.globalAlpha=1}var vf=Object.freeze({franconian:Object.freeze({id:`franconian`,kerb:{width:.25,face:.12,unit:[1,1.4],hex:10986910},pavement:{course:.5,length:[.75,1],hex:9866104,tone:.09,joint:5919302},gutter:{rows:3,width:.45,dish:.02,hex:7236710},bands:{granite:9407621,basalt:4868422,sett:9341570,bay:10196879},edging:{kerb:{width:.25,face:.15,hex:10986910},wall:{width:.3,height:.25,hex:10917504,coping:.03},pier:{size:.4,height:.9,hex:10521712},railing:{kind:`fenceiron`,pitch:2.4,scale:.96}},path:{hex:12101768,edgeHex:9078398,worn:10127976},lawn:{bare:8022602,greens:[5204530,6125624,6715964,5599290]},flowers:[12069418,15262940,13119546,15921126],hedge:2902564,grate:{iron:2763304,frame:8354933},steps:12099708}),sarajevo:Object.freeze({id:`sarajevo`,kerb:{width:.18,face:.15,unit:[1,1],hex:10263188},pavement:{course:.4,length:[.4,.4],hex:9341828,tone:.08,joint:5591628,step:2,maxCourses:2},gutter:{rows:1,width:.3,dish:.015,hex:7302504},bands:{granite:9078656,basalt:4999751,sett:8288882,bay:10131086},edging:{kerb:{width:.15,face:.25,hex:10263188},wall:{width:.25,height:.45,hex:9078656,coping:.02},pier:{size:.35,height:.6,hex:9078656},railing:null},path:{hex:8157812,edgeHex:9341828,worn:7236192},lawn:{bare:7234120,greens:[5202480,5793850,6188604,5596730]},flowers:[12077626,10107442,13148224,14735560],hedge:3426346,grate:{iron:2894890,frame:9078656},steps:10131343}),andalusian:Object.freeze({id:`andalusian`,kerb:{width:.2,face:.12,unit:[.8,1.2],hex:11052186},pavement:{course:.2,length:[.2,.2],hex:10130826,tone:.06,joint:6973022,step:1.5,maxCourses:2},gutter:{rows:2,width:.3,dish:.03,hex:9077360},bands:{granite:10131084,basalt:5920076,sett:11905423,bay:13155490},edging:{kerb:{width:.2,face:.18,hex:11576458},wall:{width:.35,height:.45,hex:15262420,coping:.04},pier:{size:.45,height:.9,hex:15262420},railing:null},path:{hex:13153420,edgeHex:11051152,worn:11573872},lawn:{bare:10126432,greens:[6187572,6713402,7371328,6451256]},flowers:[13119568,15231530,15921126,10498154],hedge:3033638,grate:{iron:2500132,frame:11052186},steps:13155490}),shanghai:Object.freeze({id:`shanghai`,kerb:{width:.3,face:.15,unit:[1,1.5],hex:9078655},pavement:{course:.6,length:[.6,.9],hex:10130312,tone:.11,joint:4867648,step:2,maxCourses:2},gutter:{rows:1,width:.35,dish:.02,hex:6973538},bands:{granite:9407621,basalt:4868422,sett:8025710,bay:9341570},edging:{kerb:{width:.25,face:.15,hex:10131343},wall:{width:.3,height:.35,hex:9067080,coping:.03},pier:{size:.4,height:1,hex:9067080},railing:{kind:`fenceiron`,pitch:2.4,scale:.9}},path:{hex:11049080,edgeHex:9078398,worn:9338464},lawn:{bare:6970948,greens:[4874800,5400634,5926458,5269050]},flowers:[14204992,15262940,13119546,15921126],hedge:2769954,grate:{iron:2763304,frame:9407621},steps:10131086}),polder:Object.freeze({id:`polder`,kerb:{width:.12,face:.05,unit:[.21,.21],hex:5913136},pavement:{course:.3,length:[.4,.6],hex:7226936,tone:.12,joint:4075561,step:1,maxCourses:3},gutter:{rows:2,width:.25,dish:.02,hex:4863534},bands:{granite:6974574,basalt:4079164,sett:7358520,bay:9068104},edging:{kerb:{width:.12,face:.08,hex:6185058},wall:{width:.22,height:.3,hex:7226422,coping:.02},pier:{size:.35,height:.8,hex:7226422},railing:null},path:{hex:8016450,edgeHex:5585454,worn:6965820},lawn:{bare:6969920,greens:[5595962,5990717,6385728,5793339]},flowers:[7228034,10505772,12884532,14077372],hedge:2902564,grate:{iron:2763304,frame:6974574},steps:6974574}),lorrain:Object.freeze({id:`lorrain`,kerb:{width:.22,face:.14,unit:[.8,1.2],hex:12099704},pavement:{course:.4,length:[.5,.8],hex:10261124,tone:.07,joint:6182990,step:1,maxCourses:3},gutter:{rows:2,width:.32,dish:.025,hex:7235678},bands:{granite:9735294,basalt:4999750,sett:9208950,bay:10787464},edging:{kerb:{width:.22,face:.15,hex:12099704},wall:{width:.32,height:.38,hex:12362868,coping:.04},pier:{size:.45,height:.95,hex:12362868},railing:{kind:`fenceiron`,pitch:2.4,scale:.88}},path:{hex:12365974,edgeHex:10129536,worn:10391148},lawn:{bare:8022600,greens:[6187572,6713402,7238720,5924916]},flowers:[13122090,15259824,14187050,9058922],hedge:3033638,grate:{iron:2763304,frame:11049594},steps:12625526}),bengal:Object.freeze({id:`bengal`,kerb:{width:.12,face:.08,unit:[.24,.24],hex:10111538},pavement:{course:.115,length:[.24,.24],hex:10113080,tone:.1,joint:6969928,step:1,maxCourses:3},gutter:{rows:1,width:.25,dish:.02,hex:6965816},bands:{granite:9077880,basalt:4868164,sett:10113080,bay:11037258},edging:{kerb:{width:.12,face:.15,hex:10111538},wall:{width:.25,height:.45,hex:15130834,coping:.03},pier:{size:.3,height:.6,hex:15130834},railing:null},path:{hex:9073752,edgeHex:10113080,worn:8021064},lawn:{bare:8022602,greens:[5208622,5932084,6456890,5668918]},flowers:[15235626,14204992,13118010,15921126],hedge:3037734,grate:{iron:2763304,frame:9077880},steps:15130834}),wadirum:Object.freeze({id:`wadirum`,kerb:{width:.15,face:.18,unit:[.5,.5],hex:14209732},pavement:{course:.2,length:[.2,.2],hex:13150338,tone:.06,joint:10126438,step:1,maxCourses:3},gutter:{rows:1,width:.3,dish:.02,hex:11047024},bands:{granite:12629148,basalt:6969930,sett:12098164,bay:13680800},edging:{kerb:{width:.15,face:.2,hex:14209732},wall:{width:.2,height:.5,hex:14207144,coping:.02},pier:{size:.3,height:.6,hex:14207144},railing:null},path:{hex:13936756,edgeHex:13152400,worn:12621928},lawn:{bare:13146730,greens:[9079370,8028736,9342032,8553534]},flowers:[14174858,15259840,13122106,15245360],hedge:4872750,grate:{iron:3815992,frame:13155492},steps:13681834})});function yf(e){let t=vf[e];if(!t)throw Error(`civic: no regional style '${e}'`);return t}var bf={x0:-92.4,x1:-8.7,z0:-40.3,z1:40.2},xf={x0:-83.4,x1:-59,z0:9.5,z1:31},Sf={x0:-83.4,x1:-59,z0:-31,z1:-9.5},Cf={x0:-40,x1:-21.5,z0:11,z1:38.5},wf=-30.75,Tf=24.75,Ef=-71.2,Df=20.25,Of=-19.8,kf={x:-62.5,z:-19.8},Af=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2);function jf(e,t,n,r=2.2){return e===`n`?[[n-r,t.z1+.25],[n+r,t.z1+.25]]:e===`s`?[[n-r,t.z0-.25],[n+r,t.z0-.25]]:e===`e`?[[t.x1+.25,n-r],[t.x1+.25,n+r]]:[[t.x0-.25,n-r],[t.x0-.25,n+r]]}var Mf=[...jf(`n`,xf,Ef),...jf(`s`,xf,Ef),...jf(`e`,xf,Df),...jf(`w`,xf,Df),...jf(`n`,Sf,Ef),...jf(`s`,Sf,Ef),...jf(`w`,Sf,Of),[Sf.x1+.25,-23.400000000000002],[Sf.x1+.25,-16.2]].map(([e,t])=>({kind:`poller`,x:+e.toFixed(2),z:+t.toFixed(2),yawDeg:0})),Nf=2.5,Pf=[{x0:-58.5,x1:-54.1,z0:bf.z0-Nf,z1:-4.1},{x0:-45.9,x1:-41.5,z0:bf.z0-Nf,z1:-4.1},{x0:-58.5,x1:-54.1,z0:4.1,z1:bf.z1+Nf},{x0:-45.9,x1:-41.5,z0:4.1,z1:bf.z1+Nf},{x0:bf.x0-Nf,x1:-58.5,z0:-9,z1:-4.1},{x0:bf.x0-Nf,x1:-58.5,z0:4.1,z1:9},{x0:-41.5,x1:bf.x1+Nf,z0:-9,z1:-4.1},{x0:-41.5,x1:bf.x1+Nf,z0:4.1,z1:9}],Ff=[-79.9,-67.5],If=27.5,Lf=13,Rf={mapId:`urban`,style:`franconian`,streetParking:[{kind:`sedan`,x:-53.18,z:-52.87,yawDeg:5},{kind:`wagon`,x:-53.71,z:-60.85,yawDeg:3.5},{kind:`wagon`,x:-54.25,z:-68.84,yawDeg:2.9},{kind:`pickup`,x:16.25,z:-12.03,yawDeg:-84.8},{kind:`sedan`,x:18,z:-24.79,yawDeg:4.1},{kind:`sedan`,x:17.35,z:-38,yawDeg:-.8},{kind:`wagon`,x:17.35,z:-46,yawDeg:.9},{kind:`sedan`,x:17.35,z:-54,yawDeg:-.4},{kind:`wagon`,x:-51.89,z:66.57,yawDeg:.7},{kind:`sedan`,x:-7.3,z:66.64,yawDeg:-72.4},{kind:`sedan`,x:-19.52,z:69.99,yawDeg:-80.9}],overlay:{hedgehogsAtApproaches:!0,monumentKind:`memorialcolumn`},pathways:{classes:{0:`main`,1:`main`,6:`gasse`,7:`gasse`,8:`gasse`,9:`gasse`,10:`gasse`,11:`gasse`,12:`gasse`,13:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:3,maxWalkM:3.3,openWalkM:2,cornerDepthM:5,lane:{face:.08,maxWalkM:2.8,openWalkM:1.4},exclude:[bf],gates:[{x:-51.839,z:100.564,halfWidth:4.1,yawDeg:2},{x:-48.339,z:-101.256,halfWidth:4.1,yawDeg:184}],inside:[[[-262,22],[-226,18],[-216,50],[-188,80],[-150,96],[-104,104],[-64,101],[-36,100],[0,94],[34,80],[58,56],[68,22],[68,-26],[58,-64],[34,-90],[-2,-104],[-38,-102],[-66,-100],[-104,-104],[-156,-98],[-196,-76],[-218,-44],[-226,-12],[-262,-14]]],mouths:[[bf.x0,0],[bf.x1,0],[-50,bf.z1],[-50,bf.z0]]},areas:[{id:`friedensplatz`,room:bf,paved:{x0:-96,x1:-6,z0:-47.5,z1:41.5},rinnen:[{from:[bf.x0,-3.8],to:[-59.4,-3.8]},{from:[bf.x0,3.8],to:[-59.4,3.8]},{from:[-40.6,-3.8],to:[bf.x1,-3.8]},{from:[-40.6,3.8],to:[bf.x1,3.8]},{from:[-53.8,bf.z0],to:[-53.8,-9.6]},{from:[-46.2,bf.z0],to:[-46.2,-9.6]},{from:[-53.8,9.6],to:[-53.8,bf.z1]},{from:[-46.2,9.6],to:[-46.2,bf.z1]}],vetoExempt:[`lamp`],keepOuts:[{x0:-116,x1:-92.4,z0:19,z1:48},{x0:-8.7,x1:0,z0:6,z1:36}],clears:[{rect:{x0:-100,x1:0,z0:-56,z1:56},kinds:[`servicegarage`,`checkpointhut`,`drum`,`drumred`,`pallet`,`barrel`,`gasbottle`,`jerrycan`,`cablespool`]},{rect:{x0:-262,x1:72,z0:-104,z1:104},kinds:[`drum`,`drumred`]}],pad:0,arms:[{x0:bf.x0,x1:bf.x1,z0:-9,z1:9},{x0:-58.5,x1:-41.5,z0:-41,z1:41}],corridors:[{from:[-22,0],to:[-22,24],half:5},{from:[-22,24],to:[-36,38],half:4},{from:[-50,0],to:[-39.1,-9.7],half:4},{from:[0,0],to:[-25,25],half:6},{from:[-25,0],to:[-36,37.9],half:5.5},{from:[-24,6],to:[-35.5,14],half:5},{from:[-35.5,14],to:[-35.5,37.9],half:6}],lanes:[{id:`west-walk`,rect:{x0:bf.x0,x1:xf.x0,z0:-34,z1:bf.z1},minWidth:9},{id:`north-walk`,rect:{x0:xf.x0,x1:xf.x1,z0:xf.z1,z1:bf.z1},minWidth:9},{id:`south-walk`,rect:{x0:Sf.x0,x1:Sf.x1,z0:bf.z0,z1:Sf.z0},minWidth:9}],holds:[{id:`ac130-extraction`,x:-39.1,z:-9.7,r:8},{id:`frontline-line-2`,x:-36,z:37.9,r:15}],centre:{x:-50,z:0,ringR:[8,9],roseR:0,rays:0,hidden:!0},beds:[{id:`blumenrondell`,rect:xf,mouths:[{side:`n`,at:Ef,width:3},{side:`s`,at:Ef,width:3},{side:`e`,at:Df,width:3},{side:`w`,at:Df,width:3}],paths:[{from:[Ef,xf.z0],to:[Ef,xf.z1],width:3},{from:[xf.x0,Df],to:[xf.x1,Df],width:3}],feature:{kind:`flowerRondell`,x:Ef,z:Df,r:2.5,ring:5}},{id:`ehrenhain`,rect:Sf,mouths:[{side:`w`,at:Of,width:3},{side:`n`,at:Ef,width:3},{side:`s`,at:Ef,width:3},{side:`e`,at:Of,width:6,open:6}],paths:[{from:[Sf.x0,Of],to:[kf.x-2.9,Of],width:3},{from:[Ef,Sf.z0],to:[Ef,Sf.z1],width:3}],feature:{kind:`hedgeArc`,x:kf.x,z:kf.z,r:3.4,height:.55,fromDeg:190,toDeg:350}},{id:`nordgruen`,rect:Cf,low:!0,mouths:[{side:`n`,at:wf,width:2.6},{side:`s`,at:wf,width:2.6},{side:`e`,at:Tf,width:2.6},{side:`w`,at:Tf,width:2.6}],paths:[{from:[wf,Cf.z0],to:[wf,Cf.z1],width:2.6},{from:[Cf.x0,Tf],to:[Cf.x1,Tf],width:2.6}],feature:{kind:`flowerRondell`,x:wf,z:Tf,r:2.2,ring:4}}],paving:[{rect:{x0:xf.x0,x1:-58.5,z0:9,z1:xf.z0},kind:`granite`},{rect:{x0:xf.x1,x1:-58.5,z0:xf.z0,z1:xf.z1},kind:`granite`},{rect:{x0:Sf.x0,x1:-58.5,z0:Sf.z1,z1:-9},kind:`granite`},{rect:{x0:Sf.x1,x1:-58.5,z0:Sf.z0,z1:-22.8},kind:`granite`},{rect:{x0:Sf.x1,x1:-58.5,z0:-16.8,z1:Sf.z1},kind:`granite`},{rect:{x0:kf.x-2.9,x1:-58.5,z0:-22.8,z1:-16.8},kind:`setts`},...Pf.map(e=>({rect:e,kind:`flags`,cell:.5})),{rect:{x0:-72.4,x1:-70,z0:-4.1,z1:4.1},kind:`basalt`},{rect:{x0:-54.1,x1:-45.9,z0:19.05,z1:21.45},kind:`basalt`},{rect:{x0:-54.1,x1:-45.9,z0:-21,z1:-18.6},kind:`basalt`},{rect:{x0:-29.2,x1:-26.8,z0:-4.1,z1:4.1},kind:`basalt`}],covers:[{x:-86,z:1.5},{x:-78,z:-1.5},{x:-22,z:1.5},{x:-14,z:-1.5},{x:-50,z:-29},{x:-48.6,z:26},{x:-51.2,z:-18.5}],litterR:3.2,monument:{kind:`memorialcolumn`,x:kf.x,z:kf.z,faceX:-50,faceZ:0},trees:{species:`oak`,scale:[.95,1.05],stations:[...Ff.flatMap(e=>[{x:e,z:If},{x:e,z:Lf}]),...Ff.flatMap(e=>[{x:e,z:-13},{x:e,z:-26.5}]),{x:-17.5,z:-11,grate:!0},{x:-40,z:-25,grate:!0},{x:-40,z:-33,grate:!0},{x:-26,z:-30,grate:!0},{x:-19.3,z:-30,grate:!0},{x:-88.5,z:-37.5,grate:!0},{x:-8,z:21,grate:!0},{x:-8,z:28,grate:!0},{x:-104,z:24},{x:-112,z:34},{x:-103,z:44}]},furniture:[...[[-75.58,24.63],[-66.82,24.63],[-75.58,15.87],[-66.82,15.87]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:Af(e,t,Ef,Df)})),{kind:`bench`,x:-67,z:-16.6,yawDeg:180},{kind:`bench`,x:-76,z:-16.6,yawDeg:180},{kind:`bench`,x:-67,z:-23,yawDeg:0},{kind:`bench`,x:-76,z:-23,yawDeg:0},{kind:`bench`,x:-19.4,z:35.2,yawDeg:200},{kind:`bench`,x:-17.8,z:29.5,yawDeg:90},{kind:`bench`,x:-69,z:45.5,yawDeg:90},{kind:`bench`,x:-69,z:48.5,yawDeg:90},...Mf,{kind:`abfallkorb`,x:-60.2,z:17.6,yawDeg:0},{kind:`abfallkorb`,x:-60.2,z:-27.5,yawDeg:0},{kind:`abfallkorb`,x:-66.5,z:41.2,yawDeg:0},{kind:`abfallkorb`,x:-29,z:-19.5,yawDeg:0},...[[-64,41.5],[-60,41.5],[-29.5,-17],[-23,-17],[-10.8,-9.6]].map(([e,t])=>({kind:`pflanzkuebel`,x:e,z:t,yawDeg:0})),...[24.5,28,31.5].map(e=>({kind:`stall`,x:-12.5,z:e,yawDeg:-90})),...[-34.5,-31].map(e=>({kind:`stall`,x:e,z:-29,yawDeg:0})),{kind:`bench`,x:-27.5,z:-24.6,yawDeg:0},{kind:`crate`,x:-33.6,z:-31.3,yawDeg:17},{kind:`crate`,x:-29.6,z:-31.2,yawDeg:-11},{kind:`bench`,x:-12.5,z:-30,yawDeg:-90},{kind:`pflanzkuebel`,x:-12.5,z:-26.5,yawDeg:0},{kind:`kiosk`,x:-15.5,z:-14.5,yawDeg:-45},{kind:`bench`,x:-20.5,z:-23,yawDeg:0},{kind:`pflanzkuebel`,x:-22.4,z:-37.2,yawDeg:0},{kind:`pflanzkuebel`,x:-16.7,z:-37.2,yawDeg:0},{kind:`litfass`,x:-24,z:-21,yawDeg:0},{kind:`litfass`,x:-17,z:36.5,yawDeg:20},{kind:`telzelle`,x:-11,z:-21,yawDeg:-90},{kind:`telzelle`,x:-10,z:31.5,yawDeg:-90}],parking:[{kind:`wagon`,x:-34,z:-37.2,yawDeg:91.5},{kind:`sedan`,x:-28.3,z:-37.3,yawDeg:88.5},{kind:`sedan`,x:-14.2,z:36.4,yawDeg:.6},{kind:`sedan`,x:-5.5,z:31.5,yawDeg:179.2},{kind:`wagon`,x:-25,z:-43.8,yawDeg:90.8}],bayMarks:[],lamps:[[-61.1,22.45],[-61.5,15],[-61,-26.6],[-53.6,44],[-41,9.9],[-27.5,-11],[-16.5,26],[-34,-21],[-14,-24],[-12,-17.5],[-31.5,-13.8]].map(([e,t])=>({kind:`lamp`,x:e,z:t,yawDeg:0})),fountainRing:{x:-62,z:47,r:5.5},steps:[{x:-75.8,z:39.9,width:6,yawDeg:180,count:2,rise:.12}],lawns:[xf,Sf,Cf],targets:{records:145,benches:10,lawnM2:900,lampsAround:12,openShare:.02,largestDisc:9}}]},zf=e=>({x:-e.x,z:-e.z,yawDeg:((e.yawDeg??0)+180)%360}),Bf=e=>({x0:-e.x1,x1:-e.x0,z0:-e.z1,z1:-e.z0}),Vf=e=>e.flatMap(e=>[e,{...e,...zf(e)}]),Hf={x0:-38,x1:38,z0:-30,z1:30},Uf={x0:10,x1:19.5,z0:-27,z1:-13},Wf=Bf(Uf),Gf=14.75,Kf=-20,qf={id:`planter-se`,rect:Uf,mouths:[{side:`n`,at:Gf,width:3},{side:`w`,at:Kf,width:3}],paths:[{from:[Gf,Uf.z0+.6],to:[Gf,Uf.z1],width:3},{from:[Uf.x0,Kf],to:[Uf.x1-.6,Kf],width:3}],feature:{kind:`flowerRondell`,x:Gf,z:Kf,r:1.8,ring:3.2}},Jf={id:`planter-nw`,rect:Wf,mouths:[{side:`s`,at:-14.75,width:3},{side:`e`,at:20,width:3}],paths:[{from:[-14.75,Wf.z1-.6],to:[-14.75,Wf.z0],width:3},{from:[Wf.x1,20],to:[Wf.x0+.6,20],width:3}],feature:{kind:`flowerRondell`,x:-14.75,z:20,r:1.8,ring:3.2}},Yf=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2);function Xf(e,t,n){let r=(e,t)=>n?[-e,-t]:[e,t],i=e=>n?Bf(e):e,o=e=>n?{...e,...zf(e)}:e,s=i({x0:-263,x1:-187,z0:-30,z1:30}),c={x0:-258,x1:-234,z0:13,z1:27},l={x0:-258,x1:-238,z0:-27,z1:-13},u=(e,t,a)=>{let o=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2,c=i(t),[l,u]=r(o,s);return{id:e,rect:c,mouths:[{side:n?a===`s`?`n`:`s`:a,at:l,width:3},{side:n?`w`:`e`,at:u,width:3}],paths:[{from:[l,c.z0+.6],to:[l,c.z1-.6],width:3},{from:[c.x0+.6,u],to:[c.x1-.6,u],width:3}],feature:{kind:`flowerRondell`,x:l,z:u,r:2,ring:3.8}}},d=[u(`${e}-nw`,c,`s`),u(`${e}-sw`,l,`n`)],f=e=>{let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2;return[[t-3.4,n-3.4],[t+3.4,n-3.4],[t-3.4,n+3.4],[t+3.4,n+3.4]].map(([e,r])=>({kind:`bench`,x:e,z:r,yawDeg:Yf(e,r,t,n)}))},p=[...f(c).filter(e=>a(e.x+225,e.z)>31),...f(l).filter(e=>a(e.x+225,e.z)>31),...[[-258.8,12.2],[-258.8,-12.2]].map(([e,t])=>({kind:`pflanzkuebel`,x:e,z:t,yawDeg:0}))].map(o);return{id:e,room:s,paved:i({x0:-267,x1:-183,z0:-34,z1:34}),rinnen:[],vetoExempt:[`lamp`],holds:[{id:n?`zone-3`:`zone-1`,x:r(-225,0)[0],z:r(-225,0)[1],r:30,planOnly:!0}],keepOuts:[i({x0:-194,x1:-179,z0:-8,z1:8}),i({x0:-271,x1:-256,z0:-8,z1:8}),i({x0:-208,x1:-192,z0:-38,z1:-23})],clears:[],pad:t,arms:[i({x0:-263,x1:-187,z0:-10,z1:10}),i({x0:-207,x1:-193,z0:-30,z1:-10})],corridors:[{from:r(-200,-25),to:r(-225,0),half:5},{from:r(-225,-25),to:r(-225,0),half:5},{from:r(-205,-30),to:r(-225,-25),half:4},{from:r(-200,-25),to:r(-195,-5),half:4},{from:r(-200,0),to:r(-200,30),half:4}],lanes:[],centre:{x:r(-225,0)[0],z:r(-225,0)[1],ringR:[8.5,9],roseR:3,rays:8},beds:d,paving:[{rect:i({x0:c.x0,x1:c.x1,z0:10,z1:c.z0}),kind:`granite`},{rect:i({x0:l.x0,x1:l.x1,z0:l.z1,z1:-10}),kind:`granite`}],monument:null,trees:{species:`oak`,scale:[1.05,1.2],stations:[[-252.5,16],[-252.5,-16],[-252.5,-24]].map(([e,t])=>{let[n,i]=r(e,t);return{x:n,z:i}})},furniture:p,parking:[o({kind:`sedan`,x:-258.5,z:28.6,yawDeg:90}),o({kind:`wagon`,x:-258.5,z:-28.6,yawDeg:90})],bayMarks:[],lamps:[o({kind:`lamp`,x:-256,z:10.5,yawDeg:0})],fountainRing:null,steps:[],lawns:[i(c),i(l)],targets:{records:9,benches:3,lawnM2:500,lampsAround:0,openShare:.15,largestDisc:17}}}var Zf={mapId:`ruinspires`,style:`sarajevo`,streetParking:[{kind:`sedan`,x:-272,z:-3.85,yawDeg:-90},{kind:`sedan`,x:272,z:3.85,yawDeg:90},{kind:`wagon`,x:288,z:3.85,yawDeg:90},{kind:`wagon`,x:-290.4,z:-7,yawDeg:180},{kind:`sedan`,x:296.15,z:-26,yawDeg:0},{kind:`sedan`,x:-296.15,z:29,yawDeg:180},{kind:`van`,x:295.75,z:42.4,yawDeg:-8.5},{kind:`van`,x:-295.75,z:-42.4,yawDeg:171.5},{kind:`wagon`,x:294.38,z:-51.52,yawDeg:8.5},{kind:`wagon`,x:-293.79,z:55.47,yawDeg:-171.5},{kind:`pickup`,x:319.39,z:-.05,yawDeg:78.7},{kind:`pickup`,x:-322.81,z:-.64,yawDeg:78.7},{kind:`sedan`,x:286.79,z:89.16,yawDeg:-18.9},{kind:`sedan`,x:-287.44,z:-87.26,yawDeg:161.1}],streetFurniture:[{kind:`handcart`,x:-270,z:3.85,yawDeg:90},{kind:`handcart`,x:270,z:-3.85,yawDeg:-90},{kind:`haycart`,x:-280,z:-3.85,yawDeg:-90},{kind:`haycart`,x:280,z:3.85,yawDeg:90},{kind:`handcart`,x:-296.15,z:-15,yawDeg:180},{kind:`handcart`,x:296.15,z:15,yawDeg:0}],overlay:{},pathways:{classes:{0:`main`,1:`main`,2:`main`,3:`main`,4:`main`,5:`main`,6:`main`,7:`gasse`,8:`gasse`,9:`gasse`,10:`gasse`},kerbM:5,frontage:[1.2,3.5],returnR:4,maxWalkM:3,openWalkM:2.5,lane:{face:.12,maxWalkM:2,openWalkM:1.5},exclude:[Hf,{x0:-263,x1:-187,z0:-30,z1:30},{x0:187,x1:263,z0:-30,z1:30}],gates:[],inside:[[[-330,-200],[330,-200],[330,200],[-330,200]]],mouths:[[Hf.x0,0],[Hf.x1,0],[-25,Hf.z0],[25,Hf.z1],[-263,0],[-187,0],[187,0],[263,0],[-200,-30],[200,30]],openGapM:20},areas:[{id:`trg-republike`,room:Hf,paved:{x0:-44,x1:44,z0:-36,z1:36},rinnen:[{from:[Hf.x0,-5.2],to:[-9.4,-5.2]},{from:[Hf.x0,5.2],to:[-9.4,5.2]},{from:[9.4,-5.2],to:[Hf.x1,-5.2]},{from:[9.4,5.2],to:[Hf.x1,5.2]}],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[{x0:Hf.x0,x1:Hf.x1,z0:-10,z1:10},{x0:-32,x1:-18,z0:Hf.z0,z1:-10},{x0:18,x1:32,z0:10,z1:Hf.z1}],corridors:[{from:[-28,-30],to:[-3,-3],half:5},{from:[28,30],to:[3,3],half:5},{from:[-32,-27],to:[4,-27],half:4},{from:[32,27],to:[-4,27],half:4},{from:[4,-30],to:[4,-9],half:4},{from:[-4,30],to:[-4,9],half:4},{from:[25,36],to:[25,-36],half:5},{from:[-25,-36],to:[-25,36],half:5}],lanes:[],holds:[{id:`ac130-extraction`,x:0,z:.1,r:8},{id:`zone-2`,x:0,z:0,r:30}],centre:{x:0,z:0,ringR:[8.5,9],roseR:3,rays:8},beds:[qf,Jf],paving:[{rect:{x0:Uf.x0,x1:Uf.x1,z0:Uf.z1,z1:-10},kind:`granite`},{rect:Bf({x0:Uf.x0,x1:Uf.x1,z0:Uf.z1,z1:-10}),kind:`granite`},{rect:{x0:30.5,x1:36.5,z0:-28,z1:-12},kind:`granite`},{rect:Bf({x0:30.5,x1:36.5,z0:-28,z1:-12}),kind:`granite`}],monument:null,trees:{species:`oak`,scale:[1.05,1.2],stations:[]},furniture:Vf([{kind:`bench`,x:-34.5,z:33.5,yawDeg:180},{kind:`bench`,x:-40,z:35,yawDeg:Yf(-40,35,0,0)},{kind:`trashcan`,x:-36.5,z:35.6,yawDeg:0},{kind:`pflanzkuebel`,x:-44,z:-34,yawDeg:0}]),parking:[],bayMarks:[],lamps:Vf([{kind:`lamp`,x:-38,z:11.5,yawDeg:0}]),fountainRing:null,steps:[],lawns:[Uf,Wf],targets:{records:2,benches:4,lawnM2:250,lampsAround:0,openShare:.06,largestDisc:10}},Xf(`trg-zapad`,1,!1),Xf(`trg-istok`,2,!0)]},Qf=e=>({x0:e.x0,x1:e.x1,z0:-e.z1,z1:-e.z0}),$f=e=>({...e,z:-e.z,yawDeg:(540-e.yawDeg)%360}),ep=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2);function tp(e,t){let n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return{id:e,rect:t,mouths:[{side:`n`,at:n,width:2.6},{side:`s`,at:n,width:2.6},{side:`e`,at:r,width:2.6},{side:`w`,at:r,width:2.6}],paths:[{from:[n,t.z0],to:[n,t.z1],width:2.6},{from:[t.x0,r],to:[t.x1,r],width:2.6}],feature:{kind:`fountain`,x:n,z:r,r:1.7,ring:3.4}}}function np(e,t,n){let r=e=>n?Qf(e):e,i=e=>n?e.map($f):[...e],o=r({x0:-49.5,x1:38.5,z0:-212,z1:-132}),s=[tp(`${e}-w1`,r({x0:-32,x1:-13,z0:-205,z1:-178})),tp(`${e}-w2`,r({x0:-32,x1:-13,z0:-166,z1:-139})),tp(`${e}-e1`,r({x0:13,x1:32,z0:-205,z1:-178})),tp(`${e}-e2`,r({x0:13,x1:32,z0:-166,z1:-139}))],c=n?172:-172,l=[[-25.5,-149.5],[-27.25,-145.75],[-11.2,-140.5],[-17.75,-145.75],[17.75,-145.75]],u=(e,t,r)=>a(e,t-c)>30+r&&!l.some(([r,i])=>a(r-e,i-(n?-t:t))<.05),d=[...s.flatMap(e=>{let t=e.rect,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return[[(t.x0+n)/2,(t.z0+r)/2],[(n+t.x1)/2,(t.z0+r)/2],[(t.x0+n)/2,(r+t.z1)/2],[(n+t.x1)/2,(r+t.z1)/2]].map(([e,t])=>({x:+e.toFixed(2),z:+t.toFixed(2)}))}),...[16,22.5,29].flatMap(e=>[{x:e,z:c,grate:!0},{x:-e,z:c,grate:!0}]),...[-170,-163.5,-157,-150.5,-144].map(e=>({x:-45,z:n?-e:e,grate:!0}))].filter(e=>u(e.x,e.z,.6)),f=[...s.flatMap(e=>{let t=e.rect,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return[[-3,-3],[3,-3],[-3,3],[3,3]].map(([e,t])=>({kind:`bench`,x:n+e,z:r+t,yawDeg:ep(n+e,r+t,n,r)}))}),...i([[19.25,-174.4,0],[25.75,-169.6,180],[-19.25,-174.4,0],[-25.75,-169.6,180],[-45,-166.75,90],[-45,-153.75,90],[-45,-147.25,90]].map(([e,t,n])=>({kind:`bench`,x:e,z:t,yawDeg:n})))].filter(e=>u(e.x,e.z,1));return{id:e,room:o,paved:r({x0:-52,x1:43,z0:-216,z1:-128}),rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:t,arms:[r({x0:-9,x1:9,z0:-212,z1:-132})],corridors:[n?{from:[0,132],to:[0,212],half:9}:{from:[0,-212],to:[0,-132],half:9},n?{from:[-36,131],to:[-8,131],half:4}:{from:[-36,-131],to:[-8,-131],half:4}],lanes:[],holds:[{id:n?`zone-2`:`zone-1`,x:0,z:c,r:30,planOnly:!0}],centre:{x:0,z:c,ringR:[8.5,9],roseR:3,rays:8},beds:s,paving:[{rect:r({x0:o.x0,x1:-32,z0:-212,z1:-132}),kind:`tiles`},{rect:r({x0:-13,x1:13,z0:-212,z1:-132}),kind:`tiles`},{rect:r({x0:32,x1:o.x1,z0:-212,z1:-132}),kind:`tiles`},...[[-32,-13],[13,32]].flatMap(([e,t])=>[[-212,-205],[-178,-166],[-139,-132]].map(([n,i])=>({rect:r({x0:e,x1:t,z0:n,z1:i}),kind:`tiles`}))),{rect:r({x0:-40,x1:38.5,z0:-218,z1:-212}),kind:`tiles`},{rect:r({x0:-40,x1:38.5,z0:-132,z1:-127}),kind:`tiles`}],monument:null,trees:{species:`oak`,scale:[.5,.58],stations:d},furniture:f,parking:i([{kind:`sedan`,x:-38.6,z:-199,yawDeg:1.2},{kind:`wagon`,x:-38.5,z:-193.2,yawDeg:-.6},{kind:`sedan`,x:-38.7,z:-150.5,yawDeg:179}]),bayMarks:[],lamps:i([[-11.2,-203.5],[11.2,-203.5],[-11.2,-140.5],[11.2,-140.5],[11.5,-172],[-11.5,-172],[-41.5,-160.25],[-41.5,-147.25]].map(([e,t])=>({kind:`lamp`,x:e,z:t,yawDeg:0}))).filter(e=>u(e.x,e.z,.3)),fountainRing:null,steps:[],lawns:s.map(e=>e.rect),targets:{records:24,benches:6,lawnM2:1500,lampsAround:4,openShare:.08,largestDisc:10}}}var rp=[[-140,-282],[140,-282],[140,-106],[-140,-106]],ip={mapId:`cliffbridge`,style:`andalusian`,streetParking:[{kind:`sedan`,x:-7,z:-218,yawDeg:.6},{kind:`sedan`,x:-7,z:218,yawDeg:179.4},{kind:`wagon`,x:7,z:-223,yawDeg:179.2},{kind:`wagon`,x:7,z:223,yawDeg:.8},{kind:`sedan`,x:-37.23,z:-251.8,yawDeg:83.2},{kind:`sedan`,x:-37.23,z:251.8,yawDeg:96.8},{kind:`sedan`,x:-21.53,z:-255.25,yawDeg:-95.9},{kind:`sedan`,x:-21.53,z:255.25,yawDeg:-84.1}],overlay:{},pathways:{classes:{0:`main`,1:`gasse`,2:`gasse`,3:`gasse`,4:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:2.5,maxWalkM:1.6,openWalkM:1.2,lane:{face:.06,maxWalkM:1,openWalkM:.8},exclude:[{x0:-49.5,x1:38.5,z0:-212,z1:-132},{x0:-49.5,x1:38.5,z0:132,z1:212}],openGapM:15,gates:[],inside:[rp,rp.map(([e,t])=>[e,-t])],mouths:[[0,-212],[0,-132],[0,132],[0,212]]},areas:[np(`plaza-sur`,0,!1),np(`plaza-norte`,1,!0)]},ap={mapId:`blackglass`,style:`shanghai`,overlay:{},streetParking:[{kind:`sedan`,x:-41.8,z:-98.69,yawDeg:95.9},{kind:`wagon`,x:-33.83,z:-99.43,yawDeg:94.4},{kind:`sedan`,x:-12.79,z:-101.4,yawDeg:96.4},{kind:`van`,x:-4.83,z:-102.14,yawDeg:94.9},{kind:`sedan`,x:-27.35,z:-105.36,yawDeg:-83.9},{kind:`sedan`,x:-10.3,z:-106.95,yawDeg:-85.9},{kind:`wagon`,x:107.05,z:-91.76,yawDeg:83.8},{kind:`sedan`,x:114.99,z:-90.83,yawDeg:82.6},{kind:`pickup`,x:135.86,z:-88.39,yawDeg:84.3},{kind:`sedan`,x:-30.22,z:56.21,yawDeg:-41.9},{kind:`wagon`,x:-18.32,z:50.69,yawDeg:139.6},{kind:`sedan`,x:1.12,z:33.35,yawDeg:-133.1},{kind:`sedan`,x:-216.82,z:-47.73,yawDeg:-169.5},{kind:`van`,x:-218.18,z:-55.61,yawDeg:-171},{kind:`wagon`,x:-4.42,z:151.38,yawDeg:-78.5},{kind:`sedan`,x:3.45,z:149.95,yawDeg:-80}],streetFurniture:[{kind:`handcart`,x:-25.87,z:-100.18,yawDeg:95.3},{kind:`handcart`,x:-46.27,z:-103.6,yawDeg:-84.7},{kind:`handcart`,x:3.14,z:-102.88,yawDeg:95.3},{kind:`handcart`,x:-2.33,z:-107.7,yawDeg:-84.7},{kind:`stall`,x:-40.34,z:-107.82,yawDeg:5.3},{kind:`stall`,x:-28.34,z:-108.93,yawDeg:5.3},{kind:`stall`,x:-10.34,z:-110.6,yawDeg:5.3}],pathways:{classes:{0:`main`,1:`main`,2:`main`,3:`gasse`,4:`main`,5:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:3.5,maxWalkM:5,openWalkM:2,walkEase:.35,minRunM:8,lane:{face:.1,maxWalkM:1.6,openWalkM:1.2},exclude:[],gates:[],inside:[[[-294,-288],[304,-288],[304,302],[-294,302]]],mouths:[]},areas:[]},op={x0:-75,x1:-12,z0:-30,z1:36},sp={x0:-72,x1:-46,z0:-28,z1:-10},cp={x0:-55,x1:-37,z0:26,z1:35},lp={x:-59,z:-19},up={x:-46.5,z:30.5},dp=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2),fp=e=>[{rect:{x0:e.x0-1.2,x1:e.x1+1.2,z0:e.z0-1.2,z1:e.z0},kind:`setts`},{rect:{x0:e.x0-1.2,x1:e.x1+1.2,z0:e.z1,z1:e.z1+1.2},kind:`setts`},{rect:{x0:e.x0-1.2,x1:e.x0,z0:e.z0,z1:e.z1},kind:`setts`},{rect:{x0:e.x1,x1:e.x1+1.2,z0:e.z0,z1:e.z1},kind:`setts`}],pp={mapId:`polders`,style:`polder`,overlay:{},pathways:{classes:{0:`gasse`},kerbM:2.3,frontage:[1.2,6],returnR:2,maxWalkM:1.6,openWalkM:.6,lane:{face:.05,maxWalkM:1.6,openWalkM:.6},openGapM:6,minRunM:6,exclude:[op],gates:[],inside:[[[-178,-96],[68,-96],[68,122],[-178,122]]],mouths:[]},areas:[{id:`brink`,room:op,paved:{x0:-46.3,x1:-33.7,z0:-6.3,z1:6.3},rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[],corridors:[{from:[-28,40],to:[-28,10],half:5},{from:[-28,10],to:[-40,0],half:5},{from:[-12,4],to:[-75,4],half:5},{from:[-80,20],to:[-58,4],half:5},{from:[-38,-33],to:[-9.2,5.1],half:6},{from:[-76,22],to:[-24,22],half:3.5},{from:[-60,24],to:[-59,36],half:3}],lanes:[],holds:[{id:`ac130-extraction`,x:-52.7,z:3.8,r:8}],centre:{x:-40,z:0,ringR:[8,9],roseR:3,rays:8,fill:!0},beds:[{id:`brink-south`,rect:sp,mouths:[{side:`n`,at:lp.x,width:2.6},{side:`e`,at:lp.z,width:2.6},{side:`s`,at:lp.x,width:2.6}],paths:[{from:[lp.x,sp.z0],to:[lp.x,sp.z1],width:2.6},{from:[sp.x0+.6,lp.z],to:[sp.x1,lp.z],width:2.6}],feature:null},{id:`brink-north`,rect:cp,mouths:[{side:`s`,at:up.x,width:2.6},{side:`e`,at:up.z,width:2.6}],paths:[{from:[up.x,cp.z0],to:[up.x,cp.z1-.6],width:2.6},{from:[cp.x0+.6,up.z],to:[cp.x1,up.z],width:2.6}],feature:{kind:`flowerRondell`,x:up.x,z:up.z,r:1.6,ring:2.6}}],paving:[...fp(sp),...fp(cp),{rect:{x0:up.x-1.2,x1:up.x+1.2,z0:5.6,z1:cp.z0-1.2},kind:`setts`},{rect:{x0:-41.2,x1:-38.8,z0:sp.z0,z1:-8.6},kind:`setts`},{rect:{x0:sp.x1+1.2,x1:-41.2,z0:lp.z-1.2,z1:lp.z+1.2},kind:`setts`},{rect:{x0:-75,x1:-48.6,z0:-1.2,z1:1.2},kind:`setts`},{rect:{x0:-31.4,x1:-15.5,z0:-1.2,z1:1.2},kind:`setts`},{rect:{x0:cp.x1+1.2,x1:-17.5,z0:up.z-1.2,z1:up.z+1.2},kind:`setts`},{rect:{x0:-41.5,x1:-35.5,z0:32.6,z1:35.8},kind:`setts`}],monument:null,trees:{species:`oak`,scale:[.78,.88],stations:[...[-63.4,-56.8,-50.2].flatMap(e=>[{x:e,z:-25.5},{x:e,z:-12.5}]),...[-53,-46.5,-40].map(e=>({x:e,z:27})),...[-49.75,-43.25].map(e=>({x:e,z:33.5}))]},furniture:[{kind:`well`,x:lp.x,z:lp.z,yawDeg:0},...[[-62,-16],[-56,-16],[-62,-22],[-56,-22]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:dp(e,t,lp.x,lp.z)})),{kind:`bench`,x:-50.5,z:30.5,yawDeg:90},{kind:`bench`,x:-42.5,z:30.5,yawDeg:-90},{kind:`haycart`,x:-38.5,z:34.2,yawDeg:90},{kind:`handcart`,x:-66.5,z:-19,yawDeg:15}],parking:[{kind:`sedan`,x:-18,z:13.5,yawDeg:15}],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[sp,cp],targets:{records:20,benches:6,lawnM2:600,lampsAround:0,openShare:.3,largestDisc:18}}]},mp={x0:-127,x1:-84,z0:74,z1:119.5},hp={x0:-97,x1:-84,z0:82,z1:99},gp={x:-87.5,z:94.6},_p=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2),vp={mapId:`autumn`,style:`lorrain`,overlay:{monumentKind:`monument`},pathways:null,areas:[{id:`la-place`,room:mp,paved:mp,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:-1,arms:[],corridors:[{from:[-124,66],to:[-124,134],half:4.5},{from:[-125,100],to:[-100,100],half:3},{from:[-110,100],to:[-99.3,68],half:5},{from:[-110,100],to:[-116.9,124],half:5},{from:[-110,100],to:[-131,88],half:5},{from:[-110,100],to:[-80,115],half:5}],lanes:[],holds:[],centre:{x:-110,z:100,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[{id:`monument-bed`,rect:hp,mouths:[{side:`w`,at:gp.z,width:2.4}],paths:[{from:[hp.x0,gp.z],to:[gp.x-2.9,gp.z],width:2.4}],feature:null}],paving:[{rect:{x0:-107.5,x1:-102.5,z0:113,z1:121.2},kind:`setts`},{rect:{x0:-102.5,x1:-98,z0:113,z1:119.5},kind:`setts`},{rect:{x0:-98,x1:-90,z0:116,z1:119.3},kind:`setts`}],monument:{kind:`monument`,x:gp.x,z:gp.z,faceX:-110,faceZ:100},trees:{species:`oak`,scale:[.95,1.08],stations:[{x:-95,z:97},{x:-95,z:90.5},{x:-95,z:84},{x:-88.5,z:84},{x:-116.5,z:78.5}]},furniture:[...[[-90.5,91.6],[-90.5,97.6],[-87.5,90],[-91.5,86.5]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:_p(e,t,gp.x,gp.z)})),{kind:`bench`,x:-105,z:115.5,yawDeg:160},{kind:`bench`,x:-98.5,z:114,yawDeg:200},{kind:`bench`,x:-85.2,z:101.5,yawDeg:-90},{kind:`well`,x:-113.5,z:87,yawDeg:30},{kind:`stall`,x:-113,z:80.5,yawDeg:_p(-113,80.5,-110,100)},{kind:`stall`,x:-117,z:85.5,yawDeg:_p(-117,85.5,-110,100)},{kind:`handcart`,x:-111,z:76.5,yawDeg:70}],parking:[{kind:`sedan`,x:-90.5,z:78.5,yawDeg:90}],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[hp],targets:{records:30,benches:7,lawnM2:150,lampsAround:0,openShare:.1,largestDisc:9}}]},yp=-4,bp=14,xp=(e,t)=>[+(-8-e).toFixed(2),+(28-t).toFixed(2)],Sp=e=>e.flatMap(e=>{let[t,n]=xp(e.x,e.z);return[e,{...e,x:t,z:n,yawDeg:(e.yawDeg+180)%360}]}),Cp=(e,t,n)=>[{from:e,to:t,half:n},{from:xp(e[0],e[1]),to:xp(t[0],t[1]),half:n}],wp=(e,t,n,r)=>+(o(n-e,r-t)*180/Math.PI).toFixed(2),Tp=25*Math.SQRT2-3*Math.SQRT2,Ep=[[yp-Tp,bp],[yp,bp+Tp],[yp+Tp,bp],[yp,bp-Tp]].map(([e,t])=>[+e.toFixed(2),+t.toFixed(2)]),Dp=[[-26.1,30.9,-15.2,42.2],[-15.5,-27.7,-2.9,-14.5]];function Op(e,t,n=1.3){let r=a(t[0]-e[0],t[1]-e[1]),i=Math.ceil(r/.25),o=[],s=n=>[+(e[0]+(t[0]-e[0])*n).toFixed(2),+(e[1]+(t[1]-e[1])*n).toFixed(2)],c=e=>{let[t,r]=s(e);return Dp.every(([e,i,o,s])=>a(Math.max(e-t,0,t-o),Math.max(i-r,0,r-s))>n)},l=-1;for(let e=0;e<=i;e++){let t=e/i,n=c(t);if(n&&l<0&&(l=t),(!n||e===i)&&l>=0){let a=n?t:(e-1)/i;(a-l)*r>=2&&o.push([s(l),s(a)]),l=-1}}return o}var kp={mapId:`delta`,style:`bengal`,overlay:{},pathways:null,areas:[{id:`haat`,room:{x0:-29,x1:21,z0:-11,z1:39},roomYawDeg:45,paved:{x0:-21.7,x1:13.7,z0:-3.7,z1:31.7},frontage:!1,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[],corridors:[...Cp([0,50],[yp,bp],5),...Cp([-25,50],[yp,bp],5),...Cp([25,50],[yp,bp],5),...Cp([0,-25],[0,0],5),...Cp([0,0],[yp,bp],5),...Cp([25,0],[yp,bp],4),...Cp([0,-25],[0,50],4),...Cp([-25,50],[-25,25],4),...Cp([-25,25],[0,0],4)],lanes:[],holds:[{id:`zone-2`,x:yp,z:bp,r:30,planOnly:!0}],centre:{x:yp,z:bp,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[],paving:[],strips:[...[[[yp,44],[yp,-16]],[[-37,bp],[29,bp]]].flatMap(([e,t])=>Op(e,t,1.6).map(([e,t])=>({from:e,to:t,width:2.6,kind:`brick`}))),...Ep.flatMap((e,t)=>Op(e,Ep[(t+1)%4]).map(([e,t])=>({from:e,to:t,width:2,kind:`brick`})))],platforms:[],monument:null,trees:{species:`acacia`,scale:[1.45,1.6],stations:[]},furniture:Sp([{kind:`stall`,x:-41.5,z:4,yawDeg:wp(-41.5,4,yp,bp)},{kind:`well`,x:-50,z:16,yawDeg:45},{kind:`rugframe`,x:-38.5,z:6.5,yawDeg:45}]),parking:[],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[],targets:{records:6,benches:0,lawnM2:0,lampsAround:0,openShare:.08,largestDisc:9}}]},Ap=8,jp=0,Mp=(e,t)=>[+(16-e).toFixed(2),+(0-t).toFixed(2)],Np=e=>e.flatMap(e=>{let[t,n]=Mp(e.x,e.z);return[e,{...e,x:t,z:n,yawDeg:(e.yawDeg+180)%360}]}),Pp=(e,t,n)=>[{from:e,to:t,half:n},{from:Mp(e[0],e[1]),to:Mp(t[0],t[1]),half:n}],Fp=[[44,9],[37.5,18],[45,26]],Ip=[],Lp=e=>e.flatMap(([e,t],n)=>{let[r,i]=Mp(e,t),a=+(.96+n*37%13/100).toFixed(2),o=[e,t];return[{x:e,z:t,scale:a,noiseAt:o},{x:r,z:i,scale:a,noiseAt:o}]}),Rp=Lp([...Fp,[-17.5,33.5]]),zp=Lp(Ip),Bp=(e,t,n,r=2.6)=>{let i=r/2;return{id:n,rect:{x0:+(e-i).toFixed(2),x1:+(e+i).toFixed(2),z0:+(t-i).toFixed(2),z1:+(t+i).toFixed(2)},mouths:[],paths:[],feature:null}},Vp={mapId:`badlands`,style:`wadirum`,overlay:{},pathways:null,areas:[{id:`saha`,room:{x0:-24,x1:40,z0:-38,z1:38},paved:{x0:-22,x1:38,z0:-30,z1:30},frontage:!1,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[{rect:{x0:-24,x1:40,z0:-38,z1:38},kinds:[`checkpointhut`,`drum`,`drumred`]}],pad:0,arms:[],corridors:[...Pp([-50,28],[-25,26],5),...Pp([-25,26],[Ap,jp],5),...Pp([25,50],[25,25],5),...Pp([25,25],[Ap,jp],5),...Pp([-25,25],[25,25],4),...Pp([25,25],[25,-25],4),...Pp([25,-25],[-25,25],4),{from:[-28,-150],to:[44,150],half:7}],lanes:[],holds:[{id:`zone-2`,x:Ap,z:jp,r:30,planOnly:!0},{id:`line-2`,x:14.5,z:39.4,r:30,planOnly:!0}],centre:{x:Ap,z:jp,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[...Rp.filter(e=>Math.abs(e.x-Ap)<=30.7&&Math.abs(e.z)<=36.7).map((e,t)=>Bp(e.x,e.z,`palm-${t}`)),...zp.map((e,t)=>Bp(e.x,e.z,`island-${t}`,2))],paving:[],strips:[{from:[37.6,-14],to:[40.5,-2],width:3.6,kind:`pavers`},{from:Mp(37.6,-14),to:Mp(40.5,-2),width:3.6,kind:`pavers`}],monument:null,trees:{species:`palm`,scale:[.95,1.1],stations:[...Rp,...zp]},furniture:Np([{kind:`bench`,x:44,z:13,yawDeg:-76.5},{kind:`bench`,x:38.5,z:14.5,yawDeg:-76.5},{kind:`bench`,x:-19.5,z:32.5,yawDeg:180}]),parking:Np([{kind:`pickup`,x:40,z:9.5,yawDeg:193.5},{kind:`jeep`,x:40,z:3.5,yawDeg:193.5}]),bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[],targets:{records:12,benches:4,lawnM2:0,lampsAround:0,openShare:.3,largestDisc:21}}]},Hp=Object.freeze({urban:Rf,ruinspires:Zf,cliffbridge:ip,blackglass:ap,polders:pp,autumn:vp,delta:kp,badlands:Vp});Object.freeze(Object.keys(Hp));function Up(e){return globalThis.__cotCivicOff===!0?null:e&&Hp[e]||null}function Wp(e,t){let n=e.overlay;n.plazaNest===!1&&(t.plazaNest=!1),n.hedgehogsAtApproaches&&(t.dressingRules={...t.dressingRules??{},hedgehogsAtApproaches:!0})}function Gp(e){return Up(e)?.areas.flatMap(e=>e.lawns)??[]}function Kp(e){return Up(e)?.areas.map(e=>e.paved)??[]}function qp(e,t,n,r=0){return t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r}function Jp(e,t=.65){let n=Up(e);if(!n)return null;let r=n.areas.flatMap(e=>e.lawns),i=n.areas.flatMap(e=>e.beds),o=n.areas.flatMap(e=>e.monument?[e.monument]:[]);return(e,n)=>{if(!r.some(t=>qp(t,e,n,-.2)))return!1;for(let r of i){if(!qp(r.rect,e,n))continue;if(!qp(r.rect,e,n,-t))return!1;for(let t of r.paths){let r=t.to[0]-t.from[0],i=t.to[1]-t.from[1],o=r*r+i*i||1,s=Math.max(0,Math.min(1,((e-t.from[0])*r+(n-t.from[1])*i)/o));if(a(e-t.from[0]-r*s,n-t.from[1]-i*s)<t.width/2+.25)return!1}let i=r.feature;return(i?.kind===`flowerRondell`||i?.kind===`fountain`)&&a(e-i.x,n-i.z)<i.ring+.2||i?.kind===`hedgeArc`&&Math.abs(a(e-i.x,n-i.z)-i.r)<.45?!1:!o.some(t=>a(e-t.x,n-t.z)<3.1)}return!1}}var Yp=new Map;function Xp(e,t){let n=Up(e),r=n?.pathways;if(!n||!r||!e)return null;let i=`${e}:${t.length}:${t.map(e=>`${e.length}@${e[0]?.[0]??``},${e[0]?.[1]??``}`).join(`;`)}`,o=Yp.get(i);if(o!==void 0)return o;let s=vf[n.style]?.kerb.width??.25,c=Object.entries(r.classes).filter(([,e])=>e===`main`||e===`gasse`).map(([e,n])=>({road:t[Number(e)]??[],lo:r.kerbM-.35,hi:r.kerbM+s+(n===`main`?r.maxWalkM:r.lane.maxWalkM)+.3})),l=r.inside,u=1/0,d=-1/0,f=1/0,p=-1/0;for(let e of l)for(let[t,n]of e)u=Math.min(u,t),d=Math.max(d,t),f=Math.min(f,n),p=Math.max(p,n);let m=.5,h=Math.ceil((d-u)/m)+1,g=Math.ceil((p-f)/m)+1,_=new Uint8Array(h*g),v=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};for(let e of c)for(let t=0;t+1<e.road.length;t++){let[n,r]=e.road[t],[i,o]=e.road[t+1],s=i-n,c=o-r,l=s*s+c*c||1,d=Math.max(0,Math.floor((Math.min(n,i)-e.hi-u)/m)),p=Math.min(h-1,Math.ceil((Math.max(n,i)+e.hi-u)/m)),v=Math.max(0,Math.floor((Math.min(r,o)-e.hi-f)/m)),y=Math.min(g-1,Math.ceil((Math.max(r,o)+e.hi-f)/m));for(let t=v;t<=y;t++)for(let i=d;i<=p;i++){let o=u+i*m,d=f+t*m,p=Math.max(0,Math.min(1,((o-n)*s+(d-r)*c)/l)),g=a(o-n-s*p,d-r-c*p),v=t*h+i;g<e.lo?_[v]=2:g<=e.hi&&_[v]!==2&&(_[v]=1)}}let y=n.areas.flatMap(e=>e.paving.map(e=>e.rect)),b=n.areas.filter(e=>e.centre.fill).map(e=>({x:e.centre.x,z:e.centre.z,r:e.centre.ringR[1]+.3})),x=(e,t)=>{let n=Math.round((e-u)/m),i=Math.round((t-f)/m);return y.some(n=>qp(n,e,t,.3))||b.some(n=>a(e-n.x,t-n.z)<n.r)?!0:n<0||i<0||n>=h||i>=g||_[i*h+n]!==1?!1:l.some(n=>v(n,e,t))&&!r.exclude.some(n=>qp(n,e,t))};return Yp.set(i,x),x}function Zp(e){return Up(e)?.areas.flatMap(e=>e.trees.stations.map(t=>({x:t.x,z:t.z,species:e.trees.species,scale:t.scale===void 0?e.trees.scale:[t.scale,t.scale],...t.noiseAt?{noiseAt:t.noiseAt}:{}})))??[]}function Qp(...e){return Kr().buildHorizonRingSteps(...e)}function $p(e){return e?.widthM?$(e.widthM/2,2,9):0}var em=3,tm=2.4,nm=12.4,rm=.07,im=8,am=60,om=18,sm=[];function cm(e,t){let n=e.getContext(`2d`,t);if(!n)throw Error(`Terrain texture canvas requires a 2D context`);return n}function lm(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Z=512,um=1024;function dm(e){return(e??[]).filter(e=>e.polygon.length>=3&&e.stepM>0).map(e=>{let t=Float64Array.from(e.polygon.map(e=>e[0])),n=Float64Array.from(e.polygon.map(e=>e[1]));return{xs:t,zs:n,minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n),feather:Math.max(1,e.feather??24),stepM:e.stepM,riserGrade:e.riserGrade??.6,minGrade:e.minGrade??.05,fullGrade:Math.max((e.minGrade??.05)+.01,e.fullGrade??.1),settlement:$(e.settlement??0,0,1),ramps:(e.ramps??[]).filter(e=>e.nodes.length>=2).map(e=>{let t=Math.max(.5,e.halfWidth??1.6),n=Math.max(.5,e.feather??2),r=t+n,i=e.nodes.map(e=>e[0]),a=e.nodes.map(e=>e[1]);return{nodes:e.nodes,halfWidth:t,feather:n,minX:Math.min(...i)-r,maxX:Math.max(...i)+r,minZ:Math.min(...a)-r,maxZ:Math.max(...a)+r}})}})}function fm(e,t,n,r,i){let o=i;for(let i of e){if(n<i.minX||n>i.maxX||r<i.minZ||r>i.maxZ)continue;let{nodes:e,halfWidth:s,feather:c}=i,l=0,u=0,d=0;for(let t=0;t+1<e.length;t++){let i=e[t][0],o=e[t][1],f=e[t][2],p=e[t+1][0]-i,m=e[t+1][1]-o,h=p*p+m*m,g=h>0?$(((n-i)*p+(r-o)*m)/h,0,1):0,_=a(n-i-p*g,r-o-m*g);if(_>=s+c)continue;let v=1-Q(s,s+c,_);l+=v,u+=v*(f+(e[t+1][2]-f)*g),d=Math.max(d,v)}d>0&&(o+=(u/l-o)*d*t)}return o}function pm(e){let t=Array.from({length:4},()=>new j),n=dm(e).slice(0,4);n.forEach((e,n)=>t[n].set(e.minX,e.minZ,e.maxX,e.maxZ));let r=n.reduce((e,t)=>Math.max(e,t.feather),1);return{uTerraceRect:{value:t},uTerraceParam:{value:new j(n.length,r,.035,.09)}}}function mm(e,t,n){let r=null;for(let i of e){if(t<i.minX||t>i.maxX||n<i.minZ||n>i.maxZ)continue;let{xs:e,zs:a}=i,o=e.length,s=!1,c=1/0;for(let r=0,i=o-1;r<o;i=r++){let o=e[r],l=a[r],u=e[i],d=a[i];l>n!=d>n&&t<(u-o)*(n-l)/(d-l)+o&&(s=!s);let f=u-o,p=d-l,m=f*f+p*p,h=m>0?Math.max(0,Math.min(1,((t-o)*f+(n-l)*p)/m)):0,g=t-o-f*h,_=n-l-p*h;c=Math.min(c,g*g+_*_)}if(!s)continue;let l=Q(0,i.feather,Math.sqrt(c));(!r||l>r.weight)&&(r={zone:i,weight:l})}return r&&r.weight>0?r:null}function Q(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function $(e,t,n){return e<t?t:e>n?n:e}function hm(e,t,n,r,i){let a=e[n]+(e[n+1]-e[n])*r;return a+(e[n+t]+(e[n+t+1]-e[n+t])*r-a)*i}function gm(e,t,n,r,i,a,o){return e||t?hm(n,r,i,a,o):1/0}function _m(e,t,n){return e&&t>0?1-Q(18,64,n):1}function vm(e,t,n,r,i){return e===null||t&&n?1:1-r*i}function ym(e,t,n,r,i,a){if(e===null||i<=0)return 0;let o=Q(e,e+32,r);return(t===`alpine`||t===`blackglass`||t===`titan_gorge`||t===`skybridge`||t===`badlands`)&&n?Math.min(o,i,a):o*i*a}function bm(){let e=[];for(let n=-512;n<=Z;n+=32)e.push([10+26*t(n*.0062)+8*t(n*.017+2.1),n]);let n=[];for(let e=-512;e<=Z;e+=32)n.push([e,46+34*t(e*.0043+1)+7*t(e*.013-.6)]);return[e,n]}function xm(e,n,r=!0){let i=[],a=e.jitter??2.5,o=e=>typeof e==`number`?{at:e,lo:-512,hi:Z}:{at:e.at,lo:e.lo??-512,hi:e.hi??Z};for(let s=0;s<e.xs.length;s++){let{at:c,lo:l,hi:u}=o(e.xs[s]),d=[];for(let e=l;e<=u;e+=32)d.push([c+t(e*.011+s*2.3)*a,e]);n.push(d.length),r&&d.length&&d[d.length-1][1]<u&&d.push([c+t(u*.011+s*2.3)*a,u]),i.push(d)}for(let s=0;s<e.zs.length;s++){let{at:c,lo:l,hi:u}=o(e.zs[s]),d=[];for(let e=l;e<=u;e+=32)d.push([e,c+t(e*.011+s*1.7)*a]);n.push(d.length),r&&d.length&&d[d.length-1][0]<u&&d.push([u,c+t(u*.011+s*1.7)*a]),i.push(d)}return i}function Sm(e){let t=[];for(let n of e||[]){if(!Array.isArray(n)||n.length<2)continue;let e=[];for(let t=0;t<n.length-1;t++){let[r,i]=n[t],[o,s]=n[t+1],c=Math.max(1,Math.ceil(a(o-r,s-i)/32));for(let t=0;t<c;t++){let n=t/c;e.push([r+(o-r)*n,i+(s-i)*n])}}let r=n[n.length-1];e.push([r[0],r[1]]),t.push(e)}return t}var Cm=40,wm=18;function Tm(e,n){let r=new at({random:lm((n^3023317)>>>0)}),i=[],c=[];for(let n=0;n<e.length;n++){let l=e[n];if(!(l.length<2))for(let e of[0,l.length-1]){let[u,d]=l[e];if(Math.max(Math.abs(u),Math.abs(d))<488)continue;let f=l[e===0?Math.min(l.length-1,2):Math.max(0,l.length-3)],p=u-f[0],m=d-f[1],h=a(p,m);if(h<1)continue;p/=h,m/=h;let g=Math.abs(u)>=Math.abs(d),_=g?Math.sign(u):0,v=g?0:Math.sign(d);if(p*_+m*v<.35||c.some(([e,t])=>a(e-u,t-d)<30))continue;c.push([u,d]);let y=new Float64Array(19),b=new Float64Array(19),x=new Float64Array(19);y[0]=u,b[0]=d;let S=o(m,p),C=o(v,_);for(let i=1;i<=wm;i++)S+=r.noise(i*.43+n*3.1,e*7.7+.5)*.16,S=C+$(o(t(S-C),s(S-C)),-.95,.95),y[i]=y[i-1]+s(S)*Cm,b[i]=b[i-1]+t(S)*Cm,x[i]=x[i-1]+Cm;let w=1/0,T=-1/0,E=1/0,D=-1/0;for(let e=0;e<=wm;e++)w=Math.min(w,y[e]),T=Math.max(T,y[e]),E=Math.min(E,b[e]),D=Math.max(D,b[e]);i.push({xs:y,zs:b,ss:x,route:n,minX:w,maxX:T,minZ:E,maxZ:D})}}return i}var Em={hillScale:1,microScale:1,rimH:24,village:{x0:-60,x1:80,z0:-40,z1:120,cx:10,cz:40,feather:42,flatten:.85},marshes:[{x:220,z:-140,r:38},{x:-190,z:-210,r:48},{x:-330,z:330,r:30}],lakes:[],frozenMarshes:!1,dunes:null,mesas:null,landforms:[],roads:`country`},Dm={player:{x:14,z:-78},enemies:[{x:-30,z:320},{x:140,z:350},{x:265,z:235},{x:-215,z:270},{x:-330,z:140},{x:330,z:130},{x:15,z:430}]};function Om(e=null,n=!0){let r={...Em,...e?.terrain??{}};r.landforms=(r.landforms||[]).map(e=>{if(e.path){if(e.kind!==`ridge`)throw Error(`A landform path is for ridges (${e.kind})`);let t=Math.max(0,Math.min(.35,e.geology?.outline??0));if(e.widths&&e.widths.length!==e.path.length)throw Error(`A landform path takes one width per control point`);let n=e.widths?Math.max(...e.widths):e.width||45,r=qo(e.path,Math.max(1,n)*(1+t)+4);return{...e,x:r.cx,z:r.cz,length:r.length,yawDeg:0,_c:1,_s:0,_path:r,_bounds:Yo(r),...e.widths?{_widths:Float64Array.from(e.widths)}:{}}}let n=L.degToRad(e.yawDeg||0),r=e.relief?{...e,_c:s(n),_s:t(n),_relief:Io(e.relief)}:{...e,_c:s(n),_s:t(n)};return r._bounds=Nm(r),r});let i={...Em.village,...r.village||{}},a=e&&e.spawns||Dm,c={...a.player},l=a.enemies.map(e=>({...e})),u=0,d=0;for(let e of l)u+=e.x,d+=e.z;u/=l.length||1,d/=l.length||1,c.yaw=o(u-c.x,d-c.z);for(let e of l)e.yaw=o(c.x-e.x,c.z-e.z);let f,p=null,m=[];if(r.roads===`country`||!r.roads)f=bm();else{f=[],r.roads.grid&&f.push(...xm(r.roads.grid,m,n));let t=f.length;r.roads.paths&&f.push(...Sm(r.roads.paths));let i=e?.id&&Va[e.id]||null;r.roads.paths&&(r.roads.pathStyles?.some(e=>!!e)||i?.some(e=>!!e))&&(p=Array(t).fill(null),r.roads.paths.forEach((e,t)=>{if(!Array.isArray(e)||e.length<2)return;let n=r.roads===`country`?null:r.roads?.pathStyles?.[t]??null,a=i?.[t]??null;p.push(n?n.surface||!a?n:{...n,surface:a,catalogue:!0}:a?{surface:a,catalogue:!0}:null)}))}f.length===0&&(f=bm());let h=n?he(e?.id,f):f,g=_o(e?.id,f,h,uo(f,h,m));return{village:i,marshes:(r.marshes||[]).map(e=>Object.assign({dip:2.6},e)),lakes:(r.lakes||[]).map(e=>({...e})),spawns:{player:c,enemies:l},roads:h,...p&&p.length===h.length?{roadStyles:p}:{},...g?{roadStations:g}:{},...r.railSpurs?.length?{railSpurs:r.railSpurs}:{},...Gp(e?.id).length?{civicGround:{lawns:Gp(e?.id),paved:Kp(e?.id)}}:{},terrain:r}}function km(e,t){if(!ge(t))return null;let n=e.roads,r=he(t,n);if(r===n)return null;e.roads=r;let i=uo(n,r);return i&&(e.roadStations=i),n}function Am(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=$(l,0,1);let u=n+o*l-e,d=r+s*l-t;return{d:Math.sqrt(u*u+d*d),t:l}}function jm(e,t,n,r,i){for(let o=0;o<r.length;o++){let s=r[o],c=a(e-s.x,t-s.z);if(c>=s.baseR)continue;let l=c<=s.crestR?0:(c-s.crestR)/Math.max(.01,s.baseR-s.crestR),u=.125,d=1/.875,f=l<u?1-d*l*l/(2*u):l>.875?d*(1-l)*(1-l)/(2*u):1-d*(u/2+(l-u));n+=(i[o]-n)*f}return n}var Mm={lx:0,lz:0};function Nm(e){if(e._relief)return null;let t,n;if(e.kind===`gorge`){let r=e.length||700,i=e.width||90;if(!(r>0)||!(i>0))return null;if(t=r*.5,!e.wall&&!e.meander)n=i;else{let t=e.wall?e.wall[0]:.65,r=e.wall?e.wall[1]:1;if(!(r>t))return null;n=i*r+Math.max(0,-(e.meander||0))}}else if(e.kind===`ridge`){let r=Math.max(1,(e.length||100)*.5),i=Math.max(1,e.width||45);if(t=r,n=i,e.geology){let a=Math.max(0,Math.min(.35,e.geology.outline??0));n=i*(1+a)+.5,e.geology.cliffEnd===`nose`&&(t=Math.max(r,Math.max(0,r-i*(1+a))+n))}}else{let r=Math.max(1,e.rx||e.r||70),i=Math.max(1,e.rz||e.r||r),a=1;if(e.geology){let t=e.geology,n=Math.max(0,Math.min(.35,t.outline??0)),r=t.fans&&t.gullies&&(e.height||0)>0?t.fans:null,i=r?Math.max(.05,Math.min(.6,r.reach??.3)):0;a=(1+n)*(1+i)+.01}t=r*a,n=i*a}let r=Math.abs(e._c??1),i=Math.abs(e._s??0),a=r*t+i*n+1,o=i*t+r*n+1;return!Number.isFinite(a)||!Number.isFinite(o)?null:[e.x-a,e.x+a,e.z-o,e.z+o]}function Pm(e,n,r,i=`authored-relief`){if(i===`authored-relief`&&e._relief)return(e.height||0)*Vo(e._relief,n,r);let a=n-e.x,o=r-e.z,c=e._c??s(L.degToRad(e.yawDeg||0)),l=e._s??t(L.degToRad(e.yawDeg||0)),u=a*c+o*l,d=-a*l+o*c;if(e._path){if(!Xo(e._path,n,r,Mm))return 0;u=Mm.lx,d=Mm.lz}let f=e.height||0;if(e.kind===`gorge`){let n=1-Q((e.length||700)*.36,(e.length||700)*.5,Math.abs(u));if(!e.wall&&!e.meander){let t=1-Q((e.width||90)*.65,e.width||90,Math.abs(d));return f*n*t}let r=e.width||90,i=e.wall?e.wall[0]:.65,a=e.wall?e.wall[1]:1,o=.55*t(u/41+.7)+.3*t(u/17.3+2.3)+.15*t(u/7.9+4.1),s=-(e.meander||0)*Q(0,30,Math.abs(u))*(.5+.5*o),c=1-Q(r*i+s,r*a+s,Math.abs(d));return f*n*c}if(e.kind===`ridge`){let t=Math.max(1,(e.length||100)*.5),n=Math.max(1,e.width||45),r=1-Q(t*.72,t,Math.abs(u));if(e.dune)return Lc(e,u,d,r)??0;if(e.geology)return Is(e,u,d,r)??0;let i=1-Q(n*.22,n,Math.abs(d)),a=i*i*(3-2*i);return f*r*a}if(e.dune)return Lc(e,u,d,1)??0;if(e.geology)return ks(e,u,d)??0;let p=Math.max(1,e.rx||e.r||70),m=Math.max(1,e.rz||e.r||p),h=1-Q(.12,1,Math.sqrt(u*u/(p*p)+d*d/(m*m)));return f*h*h*(3-2*h)}function Fm(e=1337,t=null){let n=Lm(e,t),r=n.next();for(;!r.done;)r=n.next();if(!(`size`in r.value))throw Error(`Incomplete live terrain field`);return r.value}async function Im(e=1337,t=null,n=null){let r=Lm(e,t),i=!1;try{let e=r.next();for(;!e.done;)n&&await n(e.value),e=r.next();if(i=!0,!(`size`in e.value))throw Error(`Incomplete live terrain field`);return e.value}finally{if(!i)try{r.return?.()}catch{}}}function*Lm(e=1337,n=null,r=!1){let c=Om(n,!r&&!ge(n?.id)),l=r?null:km(c,n?.id),u=c.terrain,d=n?.id===`badlands`&&u.redrockCanyon===!0,f=Se(u.hardstands),p=va(u.railSpurs),m=wa(u.railSpurs),h=new Float64Array(m?m.length:0),g=null,_=!1,v=!1,y=u.mounds??[],x=null,S=dl(u.canals),C=Ol(u.paddies),w=c.village,T=c.marshes,E=dm(u.terraces),D=.3,O=new Map;function k(e){let n=T[e].sorFlat,r=O.get(n);if(r!==void 0)return r;let i=1/0,a=0;for(let e of T){if(e.sorFlat!==n)continue;a=Math.max(a,e.sorSinkM??.35);let r=Math.max(12,Math.ceil(Math.PI*e.r));for(let n=0;n<r;n++){let a=n/r*Math.PI*2,o=Ce(e,a),c=e.x+s(a)*o,l=e.z+t(a)*o;if(T.some(t=>t!==e&&t.sorFlat!==void 0&&Ee(t,c,l,1)<.999))continue;let u=He(xe,c,l),d=Ge(c,l);i=Math.min(i,yt(c,l,Ut(c,l,u,d),u,d,0))}}let o=i-a;return O.set(n,o),o}let A=-1;function j(e,t){let n=0;A=-1;for(let r=0;r<T.length;r++){let i=T[r];if(i.sorFlat===void 0)continue;let a=Ee(i,e,t,1);if(a>=1)continue;let o=Math.min(1,(1-a)/D),s=o*o;s>n&&(n=s,A=r)}return n}let M=T.some(e=>e.sorFlat!==void 0);function N(e,t){let n=j(e,t);if(A<0)return 0;let r=nn(e,t)-k(A),i=Math.sqrt(n);return r<=.02?.36+.64*i:.26*Math.min(1,i*3)*(1-Q(.02,.35,r))}let P=c.lakes,F=c.spawns.player,I=c.spawns.enemies,L,R=()=>{if(L!==void 0)return L;if(!n?.assaultTrenches)return L=null;let{alpha:e,bravo:t}=ce({x:F.x,z:F.z},I.map(e=>({x:e.x,z:e.z}))),r=le(e,t),i=r.lines.map(e=>Ge(e.x,e.z)<.4),a=r.lines.filter((e,t)=>i[t]),o=r.lines.map((e,t)=>i[t]?{x:e.x,z:e.z}:null);return L=a.length?{lines:a,connector:r.connector,sectors:o}:null,L},z,B=()=>{if(z!==void 0)return z;if(n?.fieldTrenches===!1)return z=null;let e=Ye&&!nt&&T.length>0,{alpha:t,bravo:r}=ce({x:F.x,z:F.z},I.map(e=>({x:e.x,z:e.z}))),i=R(),o=(e,t)=>{let n=0;for(let r=0;r<T.length;r++){let i=nt?nt[r*4+3]:1,a=Ee(T[r],e,t,i);a<1&&(n=Math.max(n,1-a)),nt&&a<i&&(n=Math.max(n,Q(i,Li,a)))}return(1-Ge(e,t))*(1-n)},s=de(t,r).lines.filter(e=>{for(let t=-2;t<=2;t++){let n=t/2*e.halfLengthM,r=e.x+e.lx*n,i=e.z+e.lz*n;if(Math.max(Math.abs(r),Math.abs(i))>455||Ge(r,i)>=.4||He(te,r,i)<26||Dn(r,i)>.02||o(r,i)<.75||P.some(e=>Ee(e,r,i,1.25)<1.25)||T.some(e=>Ee(e,r,i,1.25)<1.25))return!1}return!i||!i.lines.some(t=>a(t.x-e.x,t.z-e.z)<t.halfLengthM+e.halfLengthM+10)}),c=s.length?{lines:s,connector:null,profile:ue.profile}:null;return e||(z=c),c},V=new at({random:lm((e^2654435769)>>>0)}),H=Tm(c.roads,e),U=(u.railSpurs??[]).flatMap(e=>{let t=e.path[e.path.length-1],n=e.path[e.path.length-2];if(!t||!n||Math.max(Math.abs(t[0]),Math.abs(t[1]))<508)return[];let r=a(t[0]-n[0],t[1]-n[1])||1,i=(t[0]-n[0])/r,o=(t[1]-n[1])/r,s=[],c=[];for(let e=0;e<=900;e+=40)s.push(t[0]+i*e),c.push(t[1]+o*e);return[{xs:s,zs:c,minX:Math.min(...s),maxX:Math.max(...s),minZ:Math.min(...c),maxZ:Math.max(...c),holdM:320}]}),W=cl(e,u.rimH,nl(n?.horizon?.style,u.border,n?.id),[...H,...U]),G=e=>{let t=Q(430,512,e);return t*t*u.rimH},K=!1;function q(e,t){let n=V.noise(e*.0016+13.7,t*.0016-4.2)*80,r=V.noise(e*.0016-27.1,t*.0016+9.3)*80,i=1-Math.abs(V.noise((e+n)*.0026+51,(t+r)*.0026-33)),a=i*i*6.5,o=V.noise(e*.0038+101,t*.0038-71)*8.5,s=V.noise(e*.0079-11,t*.0079+177)*4.1,c=a+o+s;c+=V.noise(e*.0152+301,t*.0152+41)*1.9,c+=V.noise(e*.0313-222,t*.0313-97)*.85,c+=V.noise(e*.064+77,t*.064+13)*.35,c+=V.noise(e*.131-8,t*.131+259)*.14;let l=a*.5+o+s*.45;return{d:c,s:l}}let ee=um/256,te=new Float32Array(66049).fill(1e9),ne=new Float32Array(66049),ie=new Int16Array(66049),fe=new Int16Array(66049),he=new Float32Array(66049),xe=new Float32Array(66049),Oe=!r&&c.roadStyles?.some(e=>(e?.crownLiftM??0)>0)?c.roadStyles:null,ke=Oe?new Float32Array(66049):null,Ae=Oe?new Float32Array(66049):null,J=c.roads,je=J.reduce((e,t)=>e+Math.max(0,t.length-1),0)+257+1+129,Me=0,Pe=[F,...I].map(e=>[e.x,e.z,w.cx,w.cz]);function Fe(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;for(let i=0;i<257;i++){let a=i*ee-Z;for(let l=0;l<257;l++){let u=l*ee-Z,d=i*257+l,f=c>0?((u-n)*o+(a-r)*s)/c:0;f=$(f,0,1);let p=n+o*f-u,m=r+s*f-a,h=Math.sqrt(p*p+m*m);h<te[d]&&(te[d]=h,ie[d]=e,fe[d]=t,he[d]=f)}}}function*Le(){for(let e=0;e<J.length;e++){let t=J[e];for(let n=0;n<t.length-1;n++)Fe(e,n,t[n][0],t[n][1],t[n+1][0],t[n+1][1]),yield++Me/je}for(let e=0;e<257;e++){let t=e*ee-Z;for(let n=0;n<257;n++){let r=n*ee-Z,i=e*257+n,a=0;for(let e of Pe){let{d:n}=Am(r,t,e[0],e[1],e[2],e[3]);a=Math.max(a,1-Q(8,30,n))}xe[i]=a}yield++Me/je}}yield*Le();function Re(){return r||u.roads===`country`||!u.roads.paths?null:co(n?.id,J,u.roads.paths,u.roads.grid?u.roads.grid.xs.length+u.roads.grid.zs.length:0,u.rimH,xe,257,um)}let Be=l?null:Re(),Ve=Be!==null&&no(n?.id);function He(e,t,n){let r=$((t+Z)/ee,0,255.9999),i=$((n+Z)/ee,0,255.9999),a=r|0,o=i|0,s=r-a,c=i-o,l=o*257+a,u=e[l]+(e[l+1]-e[l])*s;return u+(e[l+257]+(e[l+257+1]-e[l+257])*s-u)*c}function Ue(e,t){let n=V.noise(e*9e-4+77,t*9e-4-31)*95;return V.noise((e+n)*.0014-310,(t-n*.8)*.0014+208)*.5+.5}let We=q(w.cx,w.cz).s;function Ge(e,t){let n=Math.max(w.x0-e,e-w.x1,0),r=Math.max(w.z0-t,t-w.z1,0);return(1-Q(0,w.feather,a(n,r)))*(w.flatten??.85)}let Ke=new Float64Array(8),qe=[F,...I],Je=new Float64Array(Math.max(1,P.length)),Ye=!!n?.splat?.seaLake&&!u.frozenMarshes,Xe=Ye||!!u.paddies?.length&&!u.frozenMarshes,Ze=Xe?Oi(n?.id||``).depthM:0,Qe=n?.splat?.seaRamp?.[0]??.4,$e=n?.splat?.seaRamp?.[1]??.78,et=Ni(.45,1,Qe),tt=null,nt=null,rt=null,it=P.some(e=>e.radii!==void 0),ot={height:0,wetness:0},st={level:0,coverage:0,lift:0,beyondM:1/0,shoreLevel:0},ct=$i(P,null),lt=(e,t)=>ct?ea(ct,e,t):null,ut=(e,t)=>{let n=lt(e,t);if(!n)return we(T,P,e,t);let r=0;for(let i=0;i<n.length;i++)if(r=Math.max(r,Te(P[n[i]],e,t,!0)),r===1)return 1;for(let n=0;n<T.length;n++)if(r=Math.max(r,Te(T[n],e,t,!1)),r===1)return 1;return r},dt=null,ft=null,pt=`legacy-support`,mt=Math.ceil(T.length/32),ht=sm,gt={span:0,approach:0,deckY:0};function _t(e,t){let n=gt;n.span=0,n.approach=0,n.deckY=0;for(let r=0;r<ht.length;r++){let i=ht[r],a=e-i.x,o=t-i.z,s=Math.abs(a*i.ux+o*i.uz);if(!(s>=i.halfLength+i.approachM)&&!(Math.abs(a*i.uz-o*i.ux)>om))return n.deckY=i.deckY,s<i.halfLength?(n.span=1-Q(i.halfLength-em,i.halfLength,s),n.approach=1):n.approach=1-Q(i.halfLength,i.halfLength+i.approachM,s),n}return n}function vt(e,t){for(let n=0;n<ht.length;n++){let r=ht[n],i=e-r.x,a=t-r.z;if(Math.abs(i*r.ux+a*r.uz)<=r.halfLength&&Math.abs(i*r.uz-a*r.ux)<=r.halfWidth)return r}return null}function yt(e,t,n,r,i,o){let s=1;if(d&&(n+=Ac(e,t)),u.dunes||u.mesas||u.landforms.length)for(let n=0;n<qe.length;n++){let r=e-qe[n].x,i=t-qe[n].z;if(r*r+i*i>=8100)continue;let o=a(r,i);o<90&&(s=Math.min(s,Q(36,90,o)))}if(u.dunes){let a=1-Math.abs(V.noise(e*.0021+402,t*.0046+91)),o=1-Math.abs(V.noise((e-12.8)*.0021+402,(t-9.6)*.0046+91)),c=V.noise(e*.0064-55,t*.0064+233)*.5+.5,l=a*.62+o*.38,d=o*.65+a*.35,f=l*l*(3-2*l),p=$((f-d*d*(3-2*d))*2,-.28,.28),m=f*u.dunes.amp*(.7+c*.5)*(1+p*.55);m+=Q(.55,.95,f)*V.noise(e*.041+17,t*.041-63)*.45*u.dunes.amp*.08,n+=m*(1-r*.7)*(1-i)*s}if(u.mesas){let a=Ue(e,t),c=u.mesas.thr1-u.mesas.thr0,l=u.mesas.wallWidth??.42,d=u.mesas.tierWidth??.045,f=Q(u.mesas.thr0,u.mesas.thr0+c*l,a);if(u.mesas.capCliff){let e=u.mesas.capCliff,t=e.share??.3,n=e.from??.84,r=e.to??.92,i=$((a-u.mesas.thr0)/(c*l),0,1);f=(1-t)*Q(0,n,i)+t*Q(n,r,i)}let p=Q(u.mesas.thr1+.04,u.mesas.thr1+.04+d,a),m=u.mesas.tierScale??.45,h=.97+.03*V.noise(e*.012+31,t*.012-74),g=1-r*(1-(u.mesas.corridorFloor??0));n+=(f+p*m)*u.mesas.amp*h*g*(1-i)*(1-o)*s}let c=0,l=0;for(let a=0;a<u.landforms.length;a++){let d=u.landforms[a],f=d._bounds;if(f&&(e<f[0]||e>f[1]||t<f[2]||t>f[3]))continue;let p=d.corridorScale??.62,m=d.settlementScale??.45,h=d.wetScale??.3,g=(1-r*(1-p))*(1-i*(1-m))*(1-o*(1-h)),_=Pm(d,e,t,pt)*s*g;d.union===`carve`?_<l&&(l=_):d.union?_>c&&(c=_):n+=_}return n+c+l}function bt(e,t,n,r){let i=St(e,t);if(i<=0)return n;let a=xt(e,t,n,r);return i>=1?a:n+(a-n)*i}function xt(e,t,n,r){let i=st.level,a=st.coverage,o=st.lift,s=st.beyondM,c=st.shoreLevel;if(r&&tt!==null){(ot.bedCoverage??0)>a&&(a=ot.bedCoverage,i=ot.bedLevel);let e=ot.liftWeight??0;o=1-(1-o)*(1-e),(ot.shoreBeyondM??1/0)<s&&(s=ot.shoreBeyondM,c=ot.shoreLevel)}if(a>0){let r=Q(Qe,$e,Dn(e,t)),a=i+Ze;return r>0?Pi(a,Ze,r):Math.max(n,a+Ai)}let l=o>0?n+(Ze+Ai)*o:n;return s<4?Fi(c+Ze,l,s):l}function St(e,t){return 1-Q(480,508,Math.max(Math.abs(e),Math.abs(t)))}function Ct(e,t,n,r,i,o,s,c,l,d,f,p,m,h=0){let g=0,_=!1;c&&p>0&&r<1&&(g=hm(ne,257,l,d,f)+h,_=!0,n+=(g-n)*p*(1-r));let v=0;o&&(Xi(P,Je,rt,it,e,t,n,i,ot,lt(e,t),tt),n=ot.height,v=ot.wetness),Ze>0&&(tt!==null||nt!==null)&&(n=bt(e,t,n,o));let y=1;if(s){let r=v>0?676:484;for(let i=0;i<qe.length;i++){let o=e-qe[i].x,s=t-qe[i].z;if(o*o+s*s>=r)continue;let c=a(o,s);c<22&&(n+=(Ke[i]-n)*(1-Q(9,22,c))),v>0&&(y*=Q(22,26,c))}}if(!c)return n;if(m<14){if(_||(g=hm(ne,257,l,d,f)+h),ht.length){let r=_t(e,t);g+=(r.deckY-g)*r.approach,n+=(g-n)*(1-Q(3.8,14,m))*(1-r.span)}else n+=(g-n)*(1-Q(3.8,14,m));if(ke){let r=hm(ke,257,l,d,f)*(1-Q(400,430,Math.max(Math.abs(e),Math.abs(t))));if(r>0){let i=hm(Ae,257,l,d,f);n+=r*(1-Q(i,i+6,m))*(ht.length?1-_t(e,t).approach:1)}}}let b=wt(e,t,n,m,i,r,v,y),x=u.bridges?.length?vt(e,t):null;return x?Math.min(b,x.deckY):b}function wt(e,t,n,r,a,o,s,c){if(r>4&&r<22){let l=s>0?1-Q(Qe,$e,s*Q(14,18,r)*c):1;if(l===0||o===1)return n;let u=.5+.5*V.noise(e*.031+71,t*.031-44),d=i(-(((r-7)/1.9)**2))*.26*u,f=-i(-(((r-11.5)/2.4)**2))*.2*(1-u*.5);n+=(d+f)*(1-a)*(1-o)*l}return n}function Tt(e,t){let n=u.coastRimFadeM??0;if(n<=0)return 1;let r=1;for(let i=0;i<P.length;i++){let s=P[i],c=e-s.x,l=t-s.z,u=a(c,l)-Ce(s,o(l,c))*.96;r=Math.min(r,Q(0,n,u))}return r}function Et(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0;if(nt)for(let l=0;l<T.length;l++){let u=T[l],d=l*4,f=nt[d+3],p=Ee(u,e,t,f);if(p<1){let e=1-p;n+=u.dip*e*e*(3-2*e),r=Math.max(r,e)}if(p<f){let n=Q(f,Li,p),r=nt[d]+nt[d+1]*e+nt[d+2]*t;i=Math.max(i,n);let l=n/Math.max(1e-9,1-n);o+=l,a+=r*l,p<=.94&&(s+=r,c++)}}let l;if(c)l=s/c;else{l=Ut(e,t,0,0)-n,l=yt(e,t,l,0,0,r);let s=Math.max(Math.abs(e),Math.abs(t)),c=W.liftAt(e,t,s);l+=c*(1-i)*(c>0?Tt(e,t):1),kt||(l-=jt(e,t,l)),i>0&&(l+=(a/o-l)*i)}return rt!==null&&(Xi(P,Je,rt,it,e,t,l,0,Dt,lt(e,t)),l=Dt.height),l}let Dt={height:0,wetness:0},Ot=null,kt=!1;function At(){if(Ot)return Ot;let e=new Float32Array(376);kt=!0;for(let t=0;t<376;t++){let n=t*10,r=Math.floor(n/940),i=n-r*940,a=r===0?-470+i:r===1?470:r===2?470-i:-470,o=r===0?470:r===1?470-i:r===2?-470:-470+i;e[t]=Et(a,o)}kt=!1;let t=new Float32Array(376);for(let n=0;n<376;n++){let r=0;for(let t=-4;t<=4;t++)r+=e[(n+t+376)%376];t[n]=r/9}return Ot=t,t}function jt(e,t,n,r=1/0){if(Math.max(Math.abs(e),Math.abs(t))<=470||W.settings.classic)return 0;let i=$(e,-470,470),o=$(t,-470,470),s=a(e-i,t-o),c=Q(260,540,s);if(c>=1)return 0;let l=At(),u=l.length,d=(o>=470?i+470:i>=470?940+(470-o):o<=-470?1880+(470-i):2820+(o+470))/10,f=Math.floor(d),p=d-f,m=n-(l[(f%u+u)%u]*(1-p)+l[((f+1)%u+u)%u]*p+2+s*.044);if(m<=-4)return 0;let h=m>=4?m:(m+4)**2/16,g=r<95?1-Q(18,95,r):0;return h*Q(0,40,s)*(1-c)*(1-g)}let Mt=null;function Nt(){if(Mt)return Mt;let e=[];Mt=e;for(let t of H){let{xs:n,zs:r,ss:i}=t;if(Ye&&(En(n[1],r[1])?.wetness??0)>.2)continue;let a=new Float64Array(19),o=new Float64Array(19);for(let e=0;e<=wm;e++)o[e]=Et(n[e],r[e]);a[0]=Bt($(n[0],-512,Z),$(r[0],-512,Z),!0,!0);for(let e=1;e<=wm;e++){let t=0,n=0;for(let r=Math.max(1,e-2);r<=Math.min(wm,e+2);r++)t+=o[r],n++;let r=Cm*.07;a[e]=$(t/n,a[e-1]-r,a[e-1]+r)}e.push({xs:n,zs:r,ys:a,ss:i,length:i[wm],minX:t.minX,maxX:t.maxX,minZ:t.minZ,maxZ:t.maxZ})}return e}let Pt={exit:-1,offset:0,y:0,along:0};function Ft(e,t,n){let r=Nt(),i=Pt;i.exit=-1;let o=n;for(let s=0;s<r.length;s++){let c=r[s];if(!(e<c.minX-n||e>c.maxX+n||t<c.minZ-n||t>c.maxZ+n))for(let n=0;n<wm;n++){let r=c.xs[n],l=c.zs[n],u=c.xs[n+1]-r,d=c.zs[n+1]-l,f=u*u+d*d,p=$(((e-r)*u+(t-l)*d)/f,0,1),m=e-(r+u*p),h=t-(l+d*p),g=a(m,h);g>=o||(o=g,i.exit=s,i.offset=u*h-d*m>=0?g:-g,i.y=c.ys[n]+(c.ys[n+1]-c.ys[n])*p,i.along=c.ss[n]+Cm*p)}}return i}function It(e,t){let n=Et(e,t),r=Ft(e,t,34);if(r.exit<0)return n;let i=Mt[r.exit],a=(1-Q(5,30,Math.abs(r.offset)))*(1-Q(i.length*.62,i.length,r.along));return n+(r.y-n)*a}function Lt(e,t,n){n[0]=0,n[1]=0;let r=Math.max(Math.abs(e),Math.abs(t))-Z;if(r<-2)return n;let i=Ft(e,t,40);if(i.exit<0)return n;let a=Mt[i.exit];return n[0]=i.offset,n[1]=Q(-2,6,r)*(1-Q(a.length*.55,a.length*.95,i.along))*Q(.45,.9,W.handOverAt(e,t)),n}function Rt(e){let t=Nt(),n={getHeightAt:nn,getOutlandHeightAt:Vn},r=new Float64Array(t.length).fill(1/0);if(t.length)for(let t=0;t<e.heights.length;t++){let i=e.positions[t*3],a=e.positions[t*3+2];if(Math.max(Math.abs(i),Math.abs(a))<514)continue;let o=Ft(i,a,12);o.exit<0||o.along>=r[o.exit]||Math.abs(e.heights[t]-ze(n,i,a))>1.5&&(r[o.exit]=o.along)}return{at(e,t,n){if(Lt(e,t,n),n[1]<=0)return n;let i=r[Pt.exit];return Number.isFinite(i)&&(n[1]*=1-Q(i-100,i,Pt.along)),n},lines:t.map((e,t)=>{let n=r[t];if(!Number.isFinite(n))return{xs:e.xs,zs:e.zs,length:e.length};let i=Math.min(wm,Math.ceil(n/Cm))+1;return{xs:e.xs.slice(0,i),zs:e.zs.slice(0,i),length:Math.min(e.length,n)}})}}function zt(e,t,n,r=NaN){if(n[0]=0,n[1]=0,!m||!g)return n;let i=Math.max(Math.abs(e),Math.abs(t))-Z;if(i<-40)return n;let a=40;for(let r of m){let o=e-r.ex,s=t-r.ez,c=o*r.ux+s*r.uz;if(c<-40||c>940)continue;let l=o*-r.uz+s*r.ux;Math.abs(l)>=a||(a=Math.abs(l),n[0]=l,n[1]=Q(-2,6,i)*(1-Q(900*.55,810,c))*Q(.45,.9,W.handOverAt(e,t)))}if(n[1]>0&&Number.isFinite(r)){let i=ka(m,h,e,t,It(e,t),g);n[1]*=1-Q(.6,2,Math.abs(r-i))}return n}function Bt(e,t,r,i,a=!0){e=$(e,-512,Z),t=$(t,-512,Z);let s=$((e+Z)/ee,0,255.9999),c=$((t+Z)/ee,0,255.9999),l=s|0,d=c|0,f=s-l,p=c-d,b=d*257+l,w=hm(xe,257,b,f,p),O=gm(i,Ve,te,257,b,f,p),A=Ge(e,t),j=a?nt:null,M=j?dt:null,N=M?ta(e,t,um,mt):0,P=0,F=M?M[N]:0,I=j?0:Ut(e,t,w,A),L=0,z=0,H=0,U=0,q=-1,ne=0,re=0,ie=0,ae=0,oe=0,ce=0;st.level=0,st.coverage=0,st.lift=0,st.beyondM=1/0,st.shoreLevel=0;for(let n=0;n<T.length;n++){if(M){for(;!F&&++P<mt;)F=M[N+P];if(!F)break;let e=F&-F;n=P*32+31-Math.clz32(e),F^=e}let r=T[n],i=n*4,a=j?j[i+3]:1,s=Ee(r,e,t,a);if(r.sorFlat!==void 0){let i=s<1?s:Ee(r,e,t,1.6);if(i<1){let e=Math.min(1,(1-i)/D),t=e*e;z=Math.max(z,r.dip*t),(t>H||q<0)&&(H=t,q=n)}i<1.6&&(U=Math.max(U,1-Q(1,1.6,i)))}else if(s<1){let e=1-s,t=r.dip*e*e*(3-2*e);j?L+=t:I-=t,ne=Math.max(ne,e)}if(j&&s<a){let n=Q(a,Li,s),c=j[i]+j[i+1]*e+j[i+2]*t;re=Math.max(re,n);let l=n/Math.max(1e-9,1-n);if(ae+=l,ie+=c*l,s<=.94&&(oe+=c,ce++),r.sorFlat===void 0&&Ze>0){let n=Ii(De(s,!1),Qe,$e);if(n>st.coverage)st.coverage=n,st.level=c;else if(n===0){let n=Math.max(0,(s-et)*Ce(r,o(t-r.z,e-r.x)));n<4&&n<st.beyondM&&(st.beyondM=n,st.shoreLevel=c)}}}}if(ce)return st.lift=1,Ct(e,t,oe/ce,1,A,a,r,i,b,f,p,0,O);j&&(I=Ut(e,t,w,A)-L),I=yt(e,t,I,w,A,ne);let le=E.length?mm(E,e,t):null;{let n=V.noise(e*.0104+610,t*.0104-320),r=V.noise(e*.0233-105,t*.0233+77),i=1-Math.abs(n);i*=i;let a=Q(.42,.92,i)*(2.1+r*.8)-Q(.55,.92,r)*1.5;a*=(1-w*.55)*(1-A)*(1-Math.max(ne,U))*u.microScale,le&&(a*=1-.85*le.weight),I+=a}{let n=V.noise(e*.143+88,t*.143-141),r=V.noise(e*.317-260,t*.317+33);I+=(n*.16+r*.07)*(1-A)*(1-Math.max(ne*.7,U))*u.microScale}if(le&&(I=Vt(le,e,t,I,w,A,ne)),q>=0){I-=z;let e=k(q);I<e&&(I=e)}let ue=Math.max(Math.abs(e),Math.abs(t)),de=i||K?W.liftAt(e,t,ue):G(ue),fe=de>0?Tt(e,t):1,pe=_m(Ve,w,O);I+=de*(1-re)*fe*vm(Be,i,Ve,w,pe);let me=i&&ue>470?jt(e,t,I,O)*(1-re):0;I-=me;let he=-me;if(he<0&&ue>470){let e=ue-470;he=Math.max(he,-.12*(e<20?e*e/40:e-10))}if(re>0){let e=ie/ae;I+=(e-I)*re,ne=Math.max(ne,re),st.lift=re}let ge=ym(Be,n?.id,i,ue,w,pe);I=Ct(e,t,I,ne,A,a,r,i,b,f,p,ge,O,he),ft!==null&&Mo(e,t)&&(I=Po(e,t,I,ft,He(te,e,t)));let _e=R();if(_e){let n=se(e,t,_e);n>0&&(I-=n*(1-A)*(1-ne))}if(i&&r){let n=B();if(n){let r=se(e,t,n);r>0&&(I-=r*(1-A)*(1-ne))}}if(_&&i&&r&&!v&&(I=ka(m,h,e,t,I,g)),C!==null&&i&&r&&(I=Al(C,e,t,I)),S!==null&&i&&r){let n=1-Q(6,10,He(te,e,t));I=pl(S,e,t,I,Ze,ht.length?n*(1-_t(e,t).span):n)}return x!==null&&i&&r&&(I=jm(e,t,I,y,x)),I}function Vt(e,t,n,r,i,a,o){let s=Ht(e,t,n,r,i,a,o);return e.zone.ramps.length?fm(e.zone.ramps,e.weight,t,n,s):s}function Ht(e,t,n,r,i,o,s){let c=e.zone,l=(1-i*.85)*(1-o*(1-c.settlement))*(1-s);if(l<=.001)return r;let u=(e,t)=>yt(e,t,Ut(e,t,i,o),i,o,s),d=u(t,n),f=a(u(t+2,n)-d,u(t,n+2)-d)/2,p=e.weight*l*Q(c.minGrade,c.fullGrade,f);if(p<=.001)return r;let m=$(f/c.riserGrade,.12,.85),h=r/c.stepM,g=Math.floor(h),_=h-g;return r+((g+Q(1-m,1,_))*c.stepM-r)*p}function Ut(e,t,n,r){let{d:i,s:a}=q(e,t),o=(i+(a-i)*(n*.72))*u.hillScale;return r>0&&(o+=(We*u.hillScale+(a-We)*(w.relief??.1)-o)*r),o}function Wt(e){if(mo(n?.id))Ne(l??J,e);else for(let t of e)for(let e=0;e<4;e++){let e=t.slice();for(let n=1;n<t.length-1;n++)t[n]=e[n-1]*.25+e[n]*.5+e[n+1]*.25}}let Gt=[0,0,1e9];function Kt(e,t,n=J){let r=0,i=0,o=1e9;for(let s=0;s<n[e].length;s++)for(let c=0;c<n[t].length;c++){let l=a(n[e][s][0]-n[t][c][0],n[e][s][1]-n[t][c][1]);l<o&&(o=l,r=s,i=c)}return Gt[0]=r,Gt[1]=i,Gt[2]=o,Gt}function qt(e,t=J){if(mo(n?.id))Ie(t,e);else for(let n=0;n<t.length;n++)for(let r=n+1;r<t.length;r++){let[i,a,o]=Kt(n,r,t);if(o>40)continue;let s=(e[n][i]+e[r][a])*.5;for(let t=-3;t<=3;t++){let o=(1-Math.abs(t)/4)*.85;e[n][i+t]!==void 0&&(e[n][i+t]+=(s-e[n][i+t])*o),e[r][a+t]!==void 0&&(e[r][a+t]+=(s-e[r][a+t])*o)}}}function Jt(e,n){for(let r of u.bridges??[]){let i=e[r.route],a=n[r.route];if(!i||!a)continue;let o=r.yawDeg*Math.PI/180,c=s(o),l=t(o),u=r.spanM/2,d=u+4,f=Bt(r.x-c*d,r.z-l*d,!1,!1),p=Bt(r.x+c*d,r.z+l*d,!1,!1);for(let e=0;e<i.length;e++){let t=i[e][0]-r.x,n=i[e][1]-r.z,o=t*c+n*l;Math.abs(o)>u||Math.abs(t*l-n*c)>r.widthM/2||(a[e]=f+(p-f)*(o+d)/(2*d))}}}function Yt(){let e=l??J,t=e.map(e=>e.map(([e,t])=>Bt(e,t,!1,!1)));!r&&u.bridges?.length&&Jt(e,t),K=!r;let i=r?null:e.map(e=>e.map(([e,t])=>Bt(e,t,!1,!1)));K=!1,i&&Jt(e,i);let o=(e,t)=>{if(!W.settings.classic){K=!0;for(let n=0;n<t.length;n++){let r=e[n],i=t[n],o=!1;for(let e=0;e<i.length;e++){let[t,n]=i[e];if(Math.max(Math.abs(t),Math.abs(n))<430)continue;let a=Bt(t,n,!1,!1)+1.5;r[e]>a&&(r[e]=a,o=!0)}if(o)for(let e=0;e<2;e++)for(let t=1;t<i.length;t++){let n=e?i.length-1-t:t,o=e?n+1:n-1,s=a(i[n][0]-i[o][0],i[n][1]-i[o][1]);r[n]=Math.max(r[n],r[o]-.15*s)}}K=!1}};if(!r&&!l&&u.roads!==`country`&&u.roads.paths){let e=u.roads.grid?u.roads.grid.xs.length+u.roads.grid.zs.length:0;me(n?.id,J,t,u.roads.paths,e),i&&(me(n?.id,J,i,u.roads.paths,e),o(i,J))}if(Wt(t),i&&Wt(i),qt(t,e),i&&qt(i,e),l){if(Be=Re(),Ve=Be!==null&&no(n?.id),be(l,J,t),i&&be(l,J,i),u.roads!==`country`&&u.roads.paths){let e=u.roads.grid?u.roads.grid.xs.length+u.roads.grid.zs.length:0;me(n?.id,J,t,u.roads.paths,e),i&&(me(n?.id,J,i,u.roads.paths,e),o(i,J))}_e(n?.id,l,J,t),i&&_e(n?.id,l,J,i)}if(r||(Za(n?.id,J,t),$a(n?.id,J,t),eo(n?.id,J,t)),i){Za(n?.id,J,i),$a(n?.id,J,i),eo(n?.id,J,i);for(let e=0;e<J.length;e++)for(let n=0;n<J[e].length;n++){let r=Q(430,460,Math.max(Math.abs(J[e][n][0]),Math.abs(J[e][n][1])));r>0&&(t[e][n]+=(i[e][n]-t[e][n])*r)}}for(let e=0;e<66049;e++){let n=t[ie[e]],r=fe[e];ne[e]=n[r]+(n[r+1]-n[r])*he[e]}Oe&&Xt(Oe,t)}function Xt(e,t){let n=J.map((t,n)=>!((e[n]?.crownLiftM??0)>0)),r=J.map((r,i)=>{let a=e[i]?.crownLiftM??0;if(!(a>0))return r.map(()=>0);let o=e[i]?.crownRampM??40;return r.map(([e,r],s)=>{let c=1/0;for(let t=0;t<J.length;t++){if(!n[t])continue;let i=J[t];for(let t=0;t+1<i.length;t++)c=Math.min(c,Am(e,r,i[t][0],i[t][1],i[t+1][0],i[t+1][1]).d)}return $(a-(t[i][s]-Bt(e,r,!1,!1)),0,a)*Q(8,8+o,c)})});for(let t=0;t<66049;t++){if(!(te[t]<1e8))continue;let n=ie[t],i=fe[t],a=r[n];ke[t]=a[i]+(a[i+1]-a[i])*he[t],Ae[t]=(e[n]?.widthM?$(e[n].widthM/2,2,9):3.85)+1.2}}Yt(),l=null;function Zt(){if(u.hardstands?.length&&(pe(u.hardstands,te,ne,257,um,(e,t)=>He(ne,e,t)),!r&&u.roads!==`country`&&u.roads.paths&&f)){let e=u.roads.grid?u.roads.grid.xs.length+u.roads.grid.zs.length:0;ye(n?.id,J,u.roads.paths,e,{size:257,mapSize:um,route:ie,segment:fe,elevation:ne,sample:(e,t)=>He(ne,e,t)},f)}}Zt(),ie=null,fe=null,he=null;function Qt(){for(let e=0;e<P.length;e++){let n=P[e],r=1/0;for(let e=0;e<12;e++){let i=e*Math.PI/6,a=Ce(n,i)*.95,o=Bt(n.x+s(i)*a,n.z+t(i)*a,!1,!1,!1);o<r&&(r=o)}Je[e]=n.level??Math.min(r,Bt(n.x,n.z,!1,!1,!1))-(n.depth??1.4)}}function $t(){for(let e=0;e<qe.length;e++)Ke[e]=Bt(qe[e].x,qe[e].z,!1,!0)}Qt(),$t(),Ye&&P.length&&Hi(P,Je);let en=Ye?P.map((e,t)=>({...e,level:Je[t]})):[];Ye&&T.length&&(nt=qi(T,(e,t)=>Bt(e,t,!1,!1,!1),en),dt=ra(T,nt,um)),en.length&&(Ze>0&&(tt={depthM:Ze,rampStart:Qe,rampEnd:$e}),rt=Ki(en,(e,t)=>Bt(e,t,!1,!1,!1)),ct=$i(P,rt));function tn(){let e=[];for(let t of T){if(t.crossing!==`bridge`)continue;let n=1/0,r=t.x,i=t.z,o=1,s=0,c=-1;for(let e=0;e<J.length;e++){let l=J[e];for(let u=0;u<l.length-1;u++){let{d,t:f}=Am(t.x,t.z,l[u][0],l[u][1],l[u+1][0],l[u+1][1]);if(d>=n)continue;let p=l[u+1][0]-l[u][0],m=l[u+1][1]-l[u][1],h=a(p,m);h<=0||(n=d,c=e,o=p/h,s=m/h,r=l[u][0]+p*f,i=l[u][1]+m*f)}}if(n>t.r)throw Error(`bridge station at ${t.x},${t.z} has no road inside its radius`);let l=0;for(let e of[-1,1])for(let n=0;n<=t.r*2;n+=.25)we(T,P,r+o*n*e,i+s*n*e)>Qe&&(l=Math.max(l,n));let u=l+em,d=Bt(r,i,!1,!1),f=d+Ze,p=Math.max(He(ne,r,i),f+(t.deckClearM??tm)),m=im;for(let e of[-1,1]){let t=Math.abs(p-He(ne,r+o*u*e,i+s*u*e));m=Math.max(m,Math.min(am,t/rm))}e.push({x:r,z:i,ux:o,uz:s,route:c,halfLength:u,halfWidth:(t.deckWidthM??nm)/2,deckY:p,bedY:d,waterY:f,approachM:t.approachM??m})}return e.length?Object.freeze(e):sm}if(Xe&&nt&&(ht=tn()),u.bridges?.length){let e=u.bridges.map(e=>{let n=e.yawDeg*Math.PI/180,r=s(n),i=t(n),a=e.spanM/2,o=Bt(e.x,e.z,!1,!1),c=-1/0;for(let t=-a;t<=a;t+=2)for(let n of[-e.widthM/2,0,e.widthM/2])c=Math.max(c,Bt(e.x+r*t-i*n,e.z+i*t+r*n,!0,!1));return c+=.08,{...e,ux:r,uz:i,halfLength:a,halfWidth:e.widthM/2,deckY:c,bedY:o,waterY:o}});ht=Object.freeze([...ht,...e])}if(n?.id===`copper_mesa`&&u.quarryBenches&&(ft=Bt(Ao.x,Ao.z,!0,!0)),m!==null){pt=`authored-relief`;for(let e=0;e<m.length;e++)h[e]=Bt(m[e].px,m[e].pz,!0,!0);_=!0,g=m.map((e,t)=>Ea(e,h[t],It))}if(y.length){let e=pt;pt=`authored-relief`,x=Float64Array.from(y,e=>Bt(e.x,e.z,!0,!0)+e.height),pt=e}if(C!==null){let e=pt;pt=`authored-relief`,kl(C,(e,t)=>Bt(e,t,!0,!0)),S=dl([...u.canals??[],...jl(C)]),pt=e}pt=`authored-relief`;let nn=(e,t)=>Bt(e,t,!0,!0),rn=new b,an=1.2;if(r)return{getHeightAt:nn,getNormalAt:_n,getGroundType:bn,_roadDist:(e,t)=>He(te,e,t)};let on=xn(nn),sn=1025,cn=Math.ceil(um/16),ln=new Float32Array(sn*sn),un=new Uint8Array(4096),dn=new Uint8Array(131329);function fn(e,t){let n=t*sn+e,r=n>>>3,i=1<<(n&7);dn[r]&i||(ln[n]=Bt(e-Z,t-Z,!0,!0),dn[r]|=i)}function pn(e,t){let n=e*16,r=t*16,i=Math.min(um,n+16),a=Math.min(um,r+16);for(let e=r;e<=a;e++)for(let t=n;t<=i;t++)fn(t,e);un[t*cn+e]=1}function mn(e,t){let n=$(e+Z,0,1023.9999),r=$(t+Z,0,1023.9999),i=n|0,a=r|0,o=i/16|0,s=a/16|0;un[s*cn+o]||(fn(i,a),fn(i+1,a),fn(i,a+1),fn(i+1,a+1));let c=n-i,l=r-a,u=a*sn+i,d=ln[u]+(ln[u+1]-ln[u])*c;return d+(ln[u+sn]+(ln[u+sn+1]-ln[u+sn])*c-d)*l}function*hn(e){let t=new Set;for(let n of e||[]){if(!n)continue;let e=Math.max(0,Number(n.radiusM)||0),r=$(gn(n.x)+Z-e,0,1023.9999),i=$(gn(n.z)+Z-e,0,1023.9999),a=$(gn(n.x)+Z+e,0,1023.9999),o=$(gn(n.z)+Z+e,0,1023.9999),s=(r|0)/16|0,c=(i|0)/16|0,l=(a|0)/16|0,u=(o|0)/16|0;for(let e=c;e<=u;e++)for(let n=s;n<=l;n++)t.add(e*cn+n)}for(let e of t){let t=e%cn,n=e/cn|0;un[e]||(pn(t,n),yield e)}}function gn(e){return Number.isFinite(e)?e:0}function _n(e,t){let n=nn(e-an,t),r=nn(e+an,t),i=nn(e,t-an),a=nn(e,t+an);return rn.set(n-r,2*an,i-a).normalize()}let vn=qa(nr(n?.id??`verdant`,n?.splat));function yn(e,t){if(vn===`earth`)return 0;let n=He(te,e,t);if(n<14)return 0;let r=Xe?Dn(e,t):ut(e,t);return Ya(vn,n,r,Qe,$e)}function bn(e,t){if(He(te,e,t)<4.3||ht.length&&vt(e,t)!==null)return`hard`;let n=lt(e,t),r=n?n.length:P.length;for(let i=0;i<r;i++){let r=P[n?n[i]:i];if(Ee(r,e,t,.95)<.95)return u.softLakes?`soft`:`hard`}for(let n of T)if(Ee(n,e,t,.65)<.65)return u.frozenMarshes?`hard`:`soft`;return S!==null&&ml(S,e,t)>.5?u.softLakes?`soft`:`hard`:`medium`}let Sn=re(n?.splat,c.village);function Cn(e,t){let n=bn(e,t);return n===`soft`&&Ye&&wn(e,t)<=.02?`medium`:n}function wn(e,t){if(!Xe)return 0;let n=Dn(e,t);return Q(Qe,$e,n)}function Tn(e,t){if(C!==null&&Ze){let n=Ml(C,e,t);if(n===n)return Math.min(Sl,ki(wn(e,t),Ze))}return Ze?ki(wn(e,t),Ze):0}function En(e,t){let n=0,r=0,i=lt(e,t),a=i?i.length:P.length;for(let o=0;o<a;o++){let a=i?i[o]:o,s=Te(P[a],e,t,!0);s>n&&(n=s,r=Je[a])}if(nt)for(let i=0;i<T.length;i++){let a=Te(T[i],e,t,!1);if(a>n){n=a;let o=i*4;r=nt[o]+nt[o+1]*e+nt[o+2]*t}}return n>0?{wetness:n,level:r}:null}function Dn(e,t){if(!Ye)return S===null?0:ml(S,e,t)*Q(9.5,10.5,He(te,e,t));let n=dt?na(T,dt,ta(e,t,um,mt),mt,e,t):ut(e,t);if(dt&&n<1){let r=lt(e,t),i=r?r.length:P.length;for(let a=0;a<i&&(n=Math.max(n,Te(P[r?r[a]:a],e,t,!0)),n!==1);a++);}let r=S===null?0:ml(S,e,t)*(ht.length?Math.max(Q(9.5,10.5,He(te,e,t)),_t(e,t).span):Q(9.5,10.5,He(te,e,t)));if(n<=0)return r;let i=Q(14,18,He(te,e,t));if(n*=ht.length?i+(1-i)*_t(e,t).span:i,n<=0)return r;for(let r of qe){let i=e-r.x,o=t-r.z;if(i*i+o*o>=676)continue;let s=a(i,o);s<26&&(n*=Q(22,26,s))}return r>n?r:n}function On(e,t){if(S!==null&&gl(S,e,t)||C!==null&&Fl(C,e,t)||p!==null&&p(e,t)||_&&ja(m,h,e,t,kn,u.rimH+8,g))return!0;let n=lt(e,t),r=n?n.length:P.length;for(let i=0;i<r;i++){let r=P[n?n[i]:i];if(r.radii){if(Ee(r,e,t,1.04)<1.04)return!0;continue}let a=e-r.x,o=t-r.z;if(a*a+o*o<(r.r*1.04)**2)return!0}for(let n of T){if(n.sorFlat!==void 0)continue;let r=e-n.x,i=t-n.z,a=r*r+i*i;if(u.frozenMarshes&&a<n.r*n.r)return!0;let o=n.r*(Ye?1:.55);if((u.clearMarshVeg||Ye)&&a<o*o)return!0}return!!(M&&(j(e,t),A>=0&&mn(e,t)-k(A)<=.03))}function kn(e,t){v=!0;let n=Bt(e,t,!0,!0);return v=!1,n}function*An(){let e=1/0,t=-1/0;for(let n=0;n<=128;n++){for(let r=0;r<=128;r++){let i=nn(r*8-Z,n*8-Z);i<e&&(e=i),i>t&&(t=i)}yield++Me/je}return[e,t]}yield++Me/je;let[jn,Mn]=yield*An(),Nn=u.mesas,Pn=Ks(u.landforms),Fn=Pn&&u.landforms.some(e=>e.kind===`ridge`&&e.geology?.profile===`flow`)?Pn:null,In=u.landformRock?Zs(u.landforms):null;function Ln(){if(!Nn&&!Fn&&!In)return null;let e=[0,0,0];return(t,n)=>{let r=0;if(Nn){let e=Ue(t,n),i=Nn.thr1-Nn.thr0;r=Q(Nn.thr0-i*.55,Nn.thr0+i*(Nn.wallWidth??.42),e)}let i=Q(408,468,Math.max(Math.abs(t),Math.abs(n)))*Q(.35,.8,W.rimFactorAt(t,n));return In?Math.max(r,i,In(t,n)):Fn?Math.max(r,i,Fn(t,n,e)[0]):Math.max(r,i)}}let Rn=Ln(),zn=hf(zd(n?.id),nn,um/2),Bn=typeof location<`u`&&/[?&]ground=legacy(&|$)/.test(location.search??``),Vn=m===null?It:(e,t)=>ka(m,h,e,t,It(e,t),g);return{getHeightAt:nn,getHeightAtFast:mn,getContactHeightAt:on,warmFastTilesAround:hn,getNormalAt:_n,getGroundType:bn,getDriveGroundType:Cn,getContactNormalAt:on.normalAt,getContactCellFlippedAt:on.cellFlippedAt,seedContactGrid:on.seedGrid,getOutlandHeightAt:Vn,...m===null?{}:{getOutlandSeatWeightAt:(e,t)=>Aa(m,h,e,t,It,g)},getWaterMaskAt:wn,getWaterDepthAt:Tn,getTrackSurfaceAt:yn,...C===null?{}:{getPaddyWaterLevelAt:(e,t)=>Ml(C,e,t),getPaddyWaterQuads:()=>Pl(C)},getBorderHandOverAt:W.handOverAt,...W.settings.classic?{}:{getBorderWoodsAt:W.woodsAt,getBorderHedgeAt:W.hedgeAt,_borderParcelAt:W.parcelTintAt,_borderTrackAt:W.trackAt,_borderHedgeLines:W.traceHedgeLines,_borderFarmsteads:{count:W.settings.farms,style:W.settings.buildings,fieldAngle:W.fieldAngle,buildings:W.settings.farmBuildings!==!1}},_roadExitAt:Lt,_roadExitLines:()=>Nt().map(e=>({xs:e.xs,zs:e.zs,length:e.length})),_roadExitOnRing:Rt,...m===null?{}:{_railExitAt:zt},...Pn?{_geologyZoneAt:Pn}:{},...n?.navigationWaterPolicy?{navigationWaterPolicy:n.navigationWaterPolicy}:{},bridgeDecks:ht,size:um,minY:jn,maxY:Mn,_roadDist:(e,t)=>He(te,e,t),getRoadPaveAt:(e,t)=>Sn(He(te,e,t),e,t,ht.length>0&&vt(e,t)!==null),_villageMask:Ge,...zn&&!Bn?{_landUseAt:(e,t,n)=>$d(zn,e,t,n),_landUseProfile:zn}:{},...(ae(n?.id).cinderYard??0)>0&&!Bn?{_yardWeedsAt:oe}:{},assaultTrenchLines:R(),fieldTrenchLines:B(),_noVeg:f?(e,t)=>f(e,t)||On(e,t):On,...C===null?{}:{_treeClearAt:(e,t)=>Il(C,e,t),_paddyRiceAt:(e,t,n)=>Ll(C,e,t,n)},...(ae(n?.id).swardSlope??0)>0&&!Bn?{_swardSlope:(()=>{let e=fh(n?.sky),t=a(e.x,e.z)||1;return Object.freeze([e.x/t,e.z/t,Math.min(1,ae(n?.id).swardSlope??0)])})()}:{},...ya(u.railSpurs),...m===null?{}:{_batterSeedAt:(e,t)=>Ma(m,h,e,t,kn,u.rimH+8,g)},_layout:c,...c.roadStations?{_createRoadPlacementSampler:function*(){return yield*Lm(e,ve(n),!0)}}:{},_mesaW:Rn,...Xe?{_waterWetnessAt:Dn,getOutlandWaterAt:En,getWaterBodySurfaceAt:(e,t)=>{let n=S===null?NaN:hl(S,e,t);if(n===n)return n;let r=En(e,t);if(!r)return NaN;let i=St(e,t),a=r.level+Ze;if(i>=1)return a;let o=nn(e,t)+Tn(e,t);return o+(a-o)*i}}:{},...M?{_sorWetnessAt:N}:{}}}var Rm=new D,zm={h:0,s:0,l:0};function Bm(e,t){if(!t)return e;for(let n=0;n<e.length;n+=4){Rm.setRGB(e[n]/255,e[n+1]/255,e[n+2]/255),Rm.getHSL(zm);let[r,i,a]=t(zm.h,zm.s,zm.l);Rm.setHSL((r%1+1)%1,$(i,0,1),$(a,0,1)),e[n]=Rm.r*255,e[n+1]=Rm.g*255,e[n+2]=Rm.b*255}return e}var Vm=null,Hm=256;function Um(){if(Vm)return Vm;let e=Wm(),t=e.next();for(;!t.done;)t=e.next();return t.value}function*Wm(){if(Vm)return Vm;let e=Hm,t=new at({random:lm(3011)}),n=new Float32Array(e*e),r=new Float32Array(e*e);for(let i=0;i<e;i++){for(let a=0;a<e;a++){let o=a/e,s=i/e,c=i*e+a;n[c]=Ae(t,o,s,4,4,3)*.6+Ae(t,o,s,9,9,27)*.4,r[c]=Ae(t,o,s,2,2,55)*.7+Ae(t,o,s,5,5,91)*.3}if(yield,Vm)return Vm}return Vm={a:n,b:r},Vm}function Gm(e,t,n){let r=Hm,i=t*r-.5,a=n*r-.5,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;o&=255,s&=255;let u=o+1&255,d=s+1&255,f=e[s*r+o],p=e[s*r+u],m=e[d*r+o],h=e[d*r+u];return f+(p-f)*c+(m-f)*l+(f-p-m+h)*c*l}function Km(e){return e-Math.floor(e)}function qm(e,t,n=null){let r=Um(),i=Km(e*9e-4+.53),a=Km(t*9e-4+.17),o=Gm(r.a,i,a),s=Gm(r.b,i,a),c=e+o*.5*48,l=t+s*.5*48,u=Gm(r.a,Km(c*.0117),Km(l*.0117)),d=Gm(r.b,Km(c*.0031+.41),Km(l*.0031+.13)),f=Gm(r.a,Km(c*.0121+.63),Km(l*.0121+.29))*.62+Gm(r.b,Km(c*.00779+.19),Km(l*.00779+.71))*.38,p=n||{n1:0,n2:0,mA:0};return p.n1=u*.5+.5,p.n2=d*.5+.5,p.mA=f*.5+.5,p}var Jm=new D;function Ym(e,t,n){return Jm.setHSL(e,t,n),Jm.getStyle()}function Xm(e,t,n){for(let r of[-t,0,t])for(let i of[-t,0,t])e.save(),e.translate(r,i),n(),e.restore()}function Zm(e,n,r=null){let i=W(256),a=new at({random:lm(e)}),o=lm(e^32586),c=document.createElement(`canvas`);c.width=c.height=i;let l=cm(c,{willReadFrequently:!0}),u=l.createImageData(i,i);for(let e=0;e<i;e++){let t=e/i;for(let n=0;n<i;n++){let r=n/i,o=(e*i+n)*4,s=Ae(a,r,t,3,3,11)*.6+Ae(a,r,t,7,7,23)*.4,c=Ae(a,r,t,43,43,61)*.5+.5,l=s*.5+.5,d=Q(.54,.88,l),f=Q(.34,.1,l);Jm.setHSL(.192+s*.03-d*.075-f*.085,.245-d*.075-f*.1,.16+l*.07+c*.05-f*.015),u.data[o]=Jm.r*255,u.data[o+1]=Jm.g*255,u.data[o+2]=Jm.b*255,u.data[o+3]=255}}l.putImageData(u,0,0),l.lineCap=`round`;for(let e=0;e<3400;e++){let e=o()*i,n=o()*i,r=o()<.24,a=.16+o()*.17+(r?.12:0);l.strokeStyle=r?Ym(.1+o()*.035,.26+o()*.08,a):Ym(.175+o()*.075,.26+o()*.13,a),l.lineWidth=1.1+o()*1.4;let c=7+o()*12,u=o()*Math.PI*2,d=(o()-.5)*8;Xm(l,i,()=>{l.beginPath(),l.moveTo(e,n),l.quadraticCurveTo(e+s(u)*c*.5-t(u)*d,n+t(u)*c*.5+s(u)*d,e+s(u)*c,n+t(u)*c),l.stroke()})}for(let e=0;e<420;e++){let e=o()*i,t=o()*i,n=1+o()*2;l.fillStyle=Ym(.26+o()*.05,.4,.2+o()*.16),Xm(l,i,()=>{l.beginPath(),l.arc(e,t,n,0,Math.PI*2),l.fill()})}let d=l.getImageData(0,0,i,i),f=new Uint8ClampedArray(d.data),p=new Float32Array(i*i);for(let e=0;e<i*i;e++){let t=f[e*4+1]/255;p[e]=t,f[e*4+3]=$(.9-t*.1,.03,1)*255}return Bm(f,r),{albedo:ke(f,i,{srgb:!0,anisotropy:n}),normal:J(p,i,2.4,n)}}function Qm(e,n,r=null){let i=W(256),a=new at({random:lm(e)}),o=lm(e^11921),c=document.createElement(`canvas`);c.width=c.height=i;let l=cm(c,{willReadFrequently:!0}),d=l.createImageData(i,i);for(let e=0;e<i;e++){let t=e/i;for(let n=0;n<i;n++){let r=n/i,o=(e*i+n)*4,s=Ae(a,r,t,4,4,7)*.65+Ae(a,r,t,9,9,31)*.35,c=Ae(a,r,t,47,47,3)*.5+.5,l=s*.5+.5;Jm.setHSL(.077+s*.014,.25-c*.05,.16+l*.1+c*.045),d.data[o]=Jm.r*255,d.data[o+1]=Jm.g*255,d.data[o+2]=Jm.b*255,d.data[o+3]=255}}l.putImageData(d,0,0);for(let e=0;e<110;e++){let e=o()*i,t=o()*i,n=8+o()*22,r=n*(.5+o()*.7),a=o()*Math.PI,s=o()<.5;l.globalAlpha=.14+o()*.14,l.fillStyle=Ym(.075+o()*.015,.24,s?.12:.3),Xm(l,i,()=>{l.beginPath(),l.ellipse(e,t,n,r,a,0,Math.PI*2),l.fill()})}l.globalAlpha=1,l.lineCap=`round`;for(let e=0;e<26;e++){let e=o()*i,n=o()*i,r=o()*Math.PI*2;l.strokeStyle=Ym(.07,.25,.075+o()*.035),l.lineWidth=.9+o()*1.2;let a=4+o()*5|0,c=[e],u=[n];for(let i=0;i<a;i++)r+=(o()-.5)*1.2,e+=s(r)*(7+o()*12),n+=t(r)*(7+o()*12),c.push(e),u.push(n);Xm(l,i,()=>{l.beginPath(),l.moveTo(c[0],u[0]);for(let e=1;e<c.length;e++)l.lineTo(c[e],u[e]);l.stroke()})}for(let e=0;e<640;e++){let e=o()*i,t=o()*i,n=.8+u(o(),1.8)*3.2,r=.2+o()*.2,a=Ym(.075,.2,.08),s=Ym(.075+o()*.02,.1+o()*.12,r);Xm(l,i,()=>{l.beginPath(),l.arc(e+n*.4,t+n*.5,n,0,Math.PI*2),l.fillStyle=a,l.fill(),l.beginPath(),l.arc(e,t,n,0,Math.PI*2),l.fillStyle=s,l.fill()})}let f=l.getImageData(0,0,i,i),p=new Uint8ClampedArray(f.data),m=new Float32Array(i*i);for(let e=0;e<i*i;e++){let t=(p[e*4]*.45+p[e*4+1]*.4+p[e*4+2]*.15)/255;m[e]=t,p[e*4+3]=$(.98-t*.09,.03,1)*255}return Bm(p,r),{albedo:ke(p,i,{srgb:!0,anisotropy:n}),normal:J(m,i,3,n)}}function $m(e,t){let n=W(256),r=new at({random:lm(e)}),i=lm(e^7397),a=document.createElement(`canvas`);a.width=a.height=n;let o=cm(a,{willReadFrequently:!0}),s=o.createImageData(n,n),c=new Float32Array(n*n);for(let e=0;e<n;e++){let t=e/n;for(let i=0;i<n;i++){let a=i/n,o=(e*n+i)*4,l=Ae(r,a,t,1,1,9)*.6+Ae(r,a,t,2,2,41)*.4,u=Ae(r,a,t,3,3,77)*.5+.5,d=Q(.45,.88,1-(l*.5+.5));c[e*n+i]=.5+l*.12,Jm.setHSL(.535+l*.015,.055+d*.06,.37-d*.27+u*.03),s.data[o]=Jm.r*255,s.data[o+1]=Jm.g*255,s.data[o+2]=Jm.b*255,s.data[o+3]=255}}o.putImageData(s,0,0);let l=n/256;for(let e=0;e<10;e++){let e=i()*n,t=i()*n,r=(38+i()*38)*l,a=(10+i()*14)*l;o.globalAlpha=.22+i()*.2,Xm(o,n,()=>{o.translate(e,t),o.rotate(.6),o.scale(r,a);let n=o.createRadialGradient(0,0,0,0,0,1);n.addColorStop(0,`rgba(232,238,242,1)`),n.addColorStop(1,`rgba(232,238,242,0)`),o.fillStyle=n,o.beginPath(),o.arc(0,0,1,0,Math.PI*2),o.fill()})}_f(o,n,l,i,Xm,Ym);let u=o.getImageData(0,0,n,n),d=new Uint8ClampedArray(u.data);for(let e=0;e<n*n;e++){let t=Q(.72,.9,(d[e*4]*.3+d[e*4+1]*.45+d[e*4+2]*.25)/255);d[e*4+3]=$(.1+t*.72,.05,1)*255}return{albedo:ke(d,n,{srgb:!0,anisotropy:t}),normal:J(c,n,.8,t)}}function eh(e,t,n=null){let r=W(256),i=new at({random:lm(e)}),a=new Uint8ClampedArray(r*r*4),o=new Float32Array(r*r);for(let e=0;e<r;e++){let t=e/r;for(let n=0;n<r;n++){let s=n/r,c=(e*r+n)*4,l=Ae(i,s,t,2,3,19)*.6+Ae(i,s,t,5,7,47)*.4,u=Ae(i,s,t,23,23,83)*.5+.5,d=l*.5+.5,f=Q(.6,.9,1-d);Jm.setHSL(.545-d*.035,.3+f*.1-u*.05,.135+d*.075-f*.05+u*.025),a[c]=Jm.r*255,a[c+1]=Jm.g*255,a[c+2]=Jm.b*255,a[c+3]=(.1+u*.035)*255,o[e*r+n]=l*.075+(u-.5)*.003}}return Bm(a,n),{albedo:ke(a,r,{srgb:!0,anisotropy:t}),normal:J(o,r,1,t)}}function th(e,t,n=null,r=1){let i=W(256),a=new at({random:lm(e)}),o=lm(e^23117),s=[];{let e=0;for(;e<i;){let t=o()<.16&&r>.5,n=t?4+o()*6:34+o()*76;s.push({y0:e,y1:e+n,marker:t,tone:o(),hueJ:o(),hard:o()}),e+=n}}function c(e){for(let t of s)if(e>=t.y0&&e<t.y1)return t;return s[s.length-1]}let l=r>.5?0:6,u=new Float32Array(i),d=new Float32Array(i),f=new Float32Array(i);for(let e=0;e<i;e++){let t=c(e);u[e]=t.tone,d[e]=t.hueJ,f[e]=t.hard}if(l>0){let e=Float32Array.from(u),t=Float32Array.from(d),n=Float32Array.from(f);for(let r=0;r<i;r++){let a=0,o=0,s=0,c=0;for(let u=-l;u<=l;u++){let d=1-Math.abs(u)/(l+1),f=((r+u)%i+i)%i;a+=e[f]*d,o+=t[f]*d,s+=n[f]*d,c+=d}u[r]=.5+(a/c-.5)*.5,d[r]=.5+(o/c-.5)*.5,f[r]=.5+(s/c-.5)*.5}}let p=new Uint8ClampedArray(i*i*4),m=new Float32Array(i*i);for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=t/i,o=e/i,s=e*i+t,h=s*4,g=Ae(a,n,o,2,2,7)*2.2+Ae(a,n,o,6,6,33)*.8,_=((e+g)%i+i)%i,v=c(_),y=(_-v.y0)/Math.max(1,v.y1-v.y0),b=1-$(Math.min(_-v.y0,v.y1-_)/3.2,0,1),x=Ae(a,n,o,38,38,61)*.5+.5,S=Ae(a,n,o,13,13,99)*.5+.5,C=Ae(a,n,o*.15,3,1,145)*.5+.5,w=Math.min(i-1,Math.floor(_)),T=l>0?u[w]:v.tone,E=l>0?d[w]:v.hueJ,D=.062+E*.022-.006*S,O=.33+E*.08-x*.06,k=v.marker?.185+v.tone*.05:.315+T*.2+(y-.5)*.03*r+x*.05+(C-.5)*.07;k*=1-b*.38*r,Jm.setHSL(D,$(O,0,1),$(k,.04,.75)),p[h]=Jm.r*255,p[h+1]=Jm.g*255,p[h+2]=Jm.b*255;let A=.4+(l>0?f[w]:v.hard)*.42+x*.1-(v.marker?.26:0);A-=b*.3*r,m[s]=$(A,0,1),p[h+3]=$(.86-x*.06,.45,1)*255}return Bm(p,n),{albedo:ke(p,i,{srgb:!0,anisotropy:t}),normal:J(m,i,2.6,t)}}function nh(e,t,n,r=null,i=1){let a=rh(e,t,n,r,i),o=a.next();for(;!o.done;)o=a.next();return o.value}function*rh(e,t,n,r=null,i=1){let a=W(256),o=new at({random:lm(e)}),s=new Uint8ClampedArray(a*a*4),c=new Float32Array(a*a),l=2;for(let e=0;e<a;e++){let n=e/a;for(let r=0;r<a;r++){let u=r/a,d=e*a+r,f=d*4,p=.9,m=.5;if(t===`rock`){let e=Ae(o,u,n,3,3,17)*.5+.5,t=1-Math.abs(Ae(o,u,n,6,6,41)),r=1-Math.abs(Ae(o,u,n,15,15,8)),i=Q(.86,.985,t*.62+r*.38);m=.72-i*.62+(e-.5)*.34,Jm.setHSL(.082,.055+e*.035,(.4+e*.14)*(1-i*.45)),p=.76+i*.12-e*.06,l=3}else{let e=Ae(o,u,n,3,3,29)*.5+.5,t=Ae(o,u,n,42,42,13)*.5+.5,r=Q(.56,.76,e);m=e*.55+t*.18-r*.28+.25,Jm.setHSL(.068,.27-r*.12,.145+(1-r)*.075+t*.028),p=.84-r*.1,l=1.5}m=$(m,0,1),c[d]=m;let h=.72+.28*m;s[f]=Jm.r*h*255,s[f+1]=Jm.g*h*255,s[f+2]=Jm.b*h*255,s[f+3]=$(p*i,.45,1)*255}(e&7)==7&&(yield)}return Bm(s,r),{albedo:ke(s,a,{srgb:!0,anisotropy:n}),normal:J(c,a,l,n)}}var ih=64;function*ah(e,n,r,i,c,l,u,d,f){let p=n.village,m=n.terrain.villageWear===`activity-patches`,h=n.terrain.villageWear===`plots`?oh(n):null,g=W(512),_=g/um,v=um/256;function b(){if(!r)return null;let e=new Float32Array(66049);for(let t=0;t<257;t++)for(let n=0;n<257;n++)e[t*257+n]=$(r(n*v-Z,t*v-Z),0,1);return e}let x=b();x&&(yield);function S(e,t){let n=x;if(!n)return 0;let r=$((e+Z)/v,0,255.9999),i=$((t+Z)/v,0,255.9999),a=r|0,o=i|0,s=r-a,c=i-o,l=o*257+a,u=n[l]+(n[l+1]-n[l])*s;return u+(n[l+257]+(n[l+257+1]-n[l+257])*s-u)*c}let C=new Float32Array(g*g).fill(1e9),w=n.roadStyles??null,T=w?new Int16Array(g*g).fill(-1):null,E=n.roads.length>0,D=w||E?new Float32Array(g*g):null,j=E?new Float32Array(g*g):null,M=E?new Int8Array(g*g):null;function P(){for(let e=0;e<n.roads.length;e++){let t=n.roads[e],r=0;for(let n=0;n<t.length-1;n++,r+=a(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1])){let[i,s]=t[n],[c,l]=t[n+1],u=o(l-s,c-i),d=a(c-i,l-s),f=$(Math.floor((Math.min(i,c)-14+Z)*_),0,g-1),p=$(Math.ceil((Math.max(i,c)+14+Z)*_),0,g-1),m=$(Math.floor((Math.min(s,l)-14+Z)*_),0,g-1),h=$(Math.ceil((Math.max(s,l)+14+Z)*_),0,g-1);for(let t=m;t<=h;t++)for(let n=f;n<=p;n++){let{d:a,t:o}=Am((n+.5)/_-Z,(t+.5)/_-Z,i,s,c,l),f=t*g+n;if(a<C[f]&&(C[f]=a,T&&(T[f]=e),D&&(D[f]=u),j&&(j[f]=r+o*d),M)){let e=(n+.5)/_-Z,r=(t+.5)/_-Z;M[f]=(c-i)*(r-s)-(l-s)*(e-i)>=0?1:-1}}}}}P(),yield;let F=new Uint8ClampedArray(g*g*4);function I(t,n,r,i){let a=C[r];if(a>=13)return;let o=e.noise(t*.055,n*.055)*.8+e.noise(t*.21,n*.21)*.35,s=e.noise(t*.011+41,n*.011-17)*1.5,c=T&&T[r]>=0?$p(w[T[r]]):0,l=La(a,o,s+(c>0?c-3.85:0),1/_);F[i]=l*255,F[i+1]=Math.max(0,1-a/12)*255}let L=l?n.marshes.filter(e=>e.sorFlat===void 0):n.marshes;function R(e,t){let r=i?i(e,t):we(L,n.lakes,e,t);return l?Math.max(r,l(e,t)):r}function z(t,n,r){let i=Math.max(p.x0-t,t-p.x1,0),o=Math.max(p.z0-n,n-p.z1,0),s=1-Q(0,26,a(i,o));if(s<=0)return;if(h){let e=.25/_;F[r+3]=s*.25*(h(t-e,n-e)+h(t+e,n-e)+h(t-e,n+e)+h(t+e,n+e))*255;return}let c=.45+.55*(e.noise(t*.045-19,n*.045+8)*.5+.5);F[r+3]=s*c*.8*255}let B=u?(n.terrain.bridges??[]).map(e=>({x:e.x,z:e.z,ux:s(e.yawDeg*Math.PI/180),uz:t(e.yawDeg*Math.PI/180),hl:e.spanM/2,hw:Math.max(e.widthM/2,12)})):[];function V(e,t){for(let n of B){let r=e-n.x,i=t-n.z;if(Math.abs(r*n.ux+i*n.uz)<=n.hl&&Math.abs(r*n.uz-i*n.ux)<=n.hw)return!0}return!1}function*H(){for(let e=0;e<g;e++){e&&e%ih===0&&(yield);let t=(e+.5)/_-Z;for(let n=0;n<g;n++){let r=(n+.5)/_-Z,i=e*g+n,a=i*4;V(r,t)||I(r,t,i,a),F[a+2]=(x?S(r,t):R(r,t))*255,(!m||F[a]||F[a+2])&&z(r,t,a)}}}yield*H(),yield;let U=null;if(T){let e=new Uint8Array(g*g*4);for(let t=0;t<g*g;t++){let n=T[t];if(n<0||C[t]>=11.9)continue;let r=w[n];if(!r)continue;e[t*4]=(r.surface?za[r.surface]??0:0)|(r.catalogue?128:0),e[t*4+1]=Math.round($p(r)*10);let i=D[t]/(2*Math.PI),a=Math.round((i-Math.floor(i))*65536)&65535;e[t*4+2]=a>>8,e[t*4+3]=a&255}U=e,yield}let G=null;if(j){let e=new Uint8Array(g*g*4);for(let t=0;t<g*g;t++){if(C[t]>=14)continue;let n=Math.round(j[t]*64)&32767|(M[t]<0?32768:0);e[t*4]=n>>8,e[t*4+1]=n&255;let r=D[t]/(2*Math.PI),i=Math.round((r-Math.floor(r))*65536)&65535;e[t*4+2]=i>>8,e[t*4+3]=i&255}G=e,yield}n.terrain.hardstands?.length&&fe(n.terrain.hardstands,F,g,um);for(let e of f){let t=Math.max(0,Math.floor((e.x0-2+Z)*_)),n=Math.min(g-1,Math.ceil((e.x1+2+Z)*_)),r=Math.max(0,Math.floor((e.z0-2+Z)*_)),i=Math.min(g-1,Math.ceil((e.z1+2+Z)*_));for(let a=r;a<=i;a++)for(let r=t;r<=n;r++){let t=(r+.5)/_-Z,n=(a+.5)/_-Z,i=Math.min(t-e.x0,e.x1-t,n-e.z0,e.z1-n)+1,o=Math.max(0,Math.min(1,i/1.6+.5));if(o<=0)continue;let s=(a*g+r)*4;F[s]=Math.max(F[s],o*255),F[s+1]*=1-o,F[s+3]*=1-o}}for(let e of d){let t=Math.max(0,Math.floor((e.x0+Z)*_)-1),n=Math.min(g-1,Math.ceil((e.x1+Z)*_)+1),r=Math.max(0,Math.floor((e.z0+Z)*_)-1),i=Math.min(g-1,Math.ceil((e.z1+Z)*_)+1);for(let a=r;a<=i;a++)for(let r=t;r<=n;r++){let t=(r+.5)/_-Z,n=(a+.5)/_-Z,i=Math.min(t-e.x0,e.x1-t,n-e.z0,e.z1-n),o=Math.max(0,Math.min(1,(i-.2)/1.6+.5));if(o<=0)continue;let s=(a*g+r)*4;F[s]*=1-o,F[s+1]*=1-o,F[s+3]*=1-o}}c!==null&&Co(F,C,g,um,c),n.terrain.workedGround?.length&&Oo(F,g,um,n.terrain.workedGround,e),n.terrain.yardWear?.length&&ko(F,g,um,n.terrain.yardWear,e);let K=new y(new Uint8Array(F.buffer),g,g,N);return K.flipY=!1,K.wrapS=K.wrapT=k,K.minFilter=O,K.magFilter=A,K.generateMipmaps=!0,U&&(K.userData.roadLayer={data:U,n:g}),G&&(K.userData.roadFrame={data:G,n:g}),K.anisotropy=4,K.needsUpdate=!0,K}function oh(e){let t=e.village,n=[];e.roads.forEach((e,r)=>{let i=0;for(let o=0;o+1<e.length;o++){let[s,c]=e[o],[l,u]=e[o+1],d=a(l-s,u-c);d>1e-6&&Math.max(Math.min(s,l)-t.x1,t.x0-Math.max(s,l),Math.min(c,u)-t.z1,t.z0-Math.max(c,u))<86&&n.push({ax:s,az:c,tx:(l-s)/d,tz:(u-c)/d,len:d,s0:i,road:r}),i+=d}});let r=(e,t,n)=>{let r=Math.imul(e+40503,2246822507)^Math.imul(t+32586,3266489909)^Math.imul(n+9541,668265263);return r^=r>>>15,r=Math.imul(r,739982445),r^=r>>>12,(r>>>8)/16777216};return(e,t)=>{let i=1/0,a=0,o=1,s=-1;for(let r of n){let n=e-r.ax,c=t-r.az,l=Math.min(r.len,Math.max(0,n*r.tx+c*r.tz)),u=n-l*r.tx,d=c-l*r.tz,f=u*u+d*d;f<i&&(i=f,a=r.s0+l,o=r.tx*c-r.tz*n>=0?1:-1,s=r.road)}if(s<0)return .15;let c=Math.sqrt(i),l=15+6*r(s,o,Math.floor(a/21)),u=Math.floor(a/l),d=a-u*l,f=Math.min(d,l-d),p=r(s,o*7+3,u),m=18+10*p,h=m+26+18*r(s,o*7+5,u);if(c<6)return .55;let g,_;if(c<m)_=0,g=p<.4?.46:.1;else if(c<h){_=1;let e=r(s,o*7+9,u);g=e<.34?.86:e<.56?.16:.07}else _=2,g=.1;let v=Math.min(Math.abs(c-m),_>0?Math.abs(c-h):1/0);return _<2&&(f<.7||v<.7)&&(g=Math.max(g,.42)),g}}var sh=64;function ch(e,t,n,r=null,i=null){let a=e.image.width,o=e.image.height;if(!t&&!r&&!i)return{texture:e,stack:new j(1,.5/a,1-.5/a,1/o),bake:new j(1,um,0,1/a),road:new j(1,0,0,0),frame:new j(1,0,0,0)};let s=t?t.length/(n*n*4):0;if(t&&(n>a||!Number.isInteger(s)||s<1))throw Error(`stackLandUseBake: the bake must be whole n × n RGBA8 layers with n ≤ the mask width`);if(r&&(r.n>a||r.data.length!==r.n*r.n*4))throw Error(`stackLandUseBake: the road layer must be one n × n RGBA8 layer with n ≤ the mask width`);if(i&&(i.n>a||i.data.length!==i.n*i.n*4))throw Error(`stackLandUseBake: the road frame layer must be one n × n RGBA8 layer with n ≤ the mask width`);let c=o+128,l=c+s*n,u=l+(r?r.n:0),d=u+(i?i.n:0),f=new Uint8Array(a*d*4),p=e.image.data;f.set(p.subarray(0,a*o*4));let m=p.subarray((o-1)*a*4,o*a*4);for(let e=0;e<sh;e++)f.set(m,(o+e)*a*4);let h=new Uint8Array(a*4),g=(e,t,n)=>{h.set(e.subarray(n*t*4,(n+1)*t*4));let r=e.subarray(((n+1)*t-1)*4,(n+1)*t*4);for(let e=t;e<a;e++)h.set(r,e*4);return h};t?g(t,n,0):r?g(r.data,r.n,0):g(i.data,i.n,0);for(let e=0;e<sh;e++)f.set(h,(o+sh+e)*a*4);if(t)for(let e=0;e<s*n;e++)f.set(g(t,n,e),(c+e)*a*4);if(r)for(let e=0;e<r.n;e++)f.set(g(r.data,r.n,e),(l+e)*a*4);if(i)for(let e=0;e<i.n;e++)f.set(g(i.data,i.n,e),(u+e)*a*4);let _=new y(f,a,d,N);return _.flipY=!1,_.wrapS=_.wrapT=k,_.minFilter=e.minFilter,_.magFilter=e.magFilter,_.generateMipmaps=e.generateMipmaps,_.anisotropy=e.anisotropy,_.needsUpdate=!0,_.name=`terrain:maskStack`,{texture:_,stack:new j(o/d,.5/a,1-.5/a,1/d),bake:t?new j(n,um,c,1/a):new j(1,um,0,1/a),road:r?new j(r.n,l,1,0):new j(1,0,0,0),frame:i?new j(i.n,u,1,0):new j(1,0,0,0)}}function lh(e){let t=Hm,{a:n,b:r}=Um(),i=new Uint8ClampedArray(t*t*4);for(let e=0;e<t*t;e++)i[e*4]=(n[e]*.5+.5)*255,i[e*4+1]=(r[e]*.5+.5)*255,i[e*4+2]=0,i[e*4+3]=255;let a=ke(i,t,{anisotropy:16});return a.flipY=!1,a}function uh(e,t,n){for(let r=0;r<n;r++)for(let i=0;i<n;i++)e[(r*n+i)*4+2]=Math.round(Math.max(0,Math.min(1,t[r*n+i]))*255)}function dh(e,t,n){let r=e.replace(t,n);if(r===e)throw Error(`world/terrain: shader anchor missing: ${t}`);return r}function fh(e){let n=(e?.sunAzimuthDeg??115)*Math.PI/180,r=(e?.sunElevationDeg??32)*Math.PI/180;return new b(t(n)*s(r),t(r),s(n)*s(r))}var ph=`
#define MID_SWARD_GAIN 0.5
#define SWARD_DAP_RELIEF 0.4
// 2026-10-14 (the engine-cs lane): the terrain's snow cover rides the scene alpha to the aerial pass (engine/sceneAlpha.ts)
#define COT_SNOW_COVER 1
float cotSnowCover = 0.0;
varying vec3 vWPos;
varying vec3 vWNormal;
uniform sampler2D uAlbG, uAlbD, uAlbR, uAlbM;
uniform sampler2D uNrmG, uNrmD, uNrmR, uNrmM;
uniform sampler2D uMask, uNoise;
uniform float uMaskSize;
// ground lane (2026-10-03, the land-use bake): uMask holds the ground mask in its first rows and the land use baked under
// it (stackLandUseBake) — uMaskStack = (the mask's share of the stack's height, the half-texel clamp, 1 − it, 1 / the
// stack's height); every mask read goes through maskAt, half a texel inside the mask's rows
uniform vec4 uMaskStack;
// 2026-10-05: a styled road net's road layer in the stack (stackLandUseBake): (its texels a side, its first row, 1, 0)
uniform vec4 uRoadClass;
float gRoadTex = 0.0;        // the road's paved share here: the map's uRoadTex, 1 inside a paved town rect (SplatConfig
                             // townPaving, map revival lane 2), or a styled path's own surface (asphalt, setts) over both
float gRoadClass = 0.0;      // a styled path's surface (terrain.ts ROAD_SURFACE_CODE): 0 the map's own road
// roads lane (2026-10-09): the road frame (uRoadFrame, the stack's frame layer): the nearest line's heading, the running
// length along it at this pixel (m, wrapping at 1024 m) and 1 where the frame holds (inside the square, on a road's ramp)
uniform vec4 uRoadFrame;
vec2 gRoadAlong = vec2(1.0, 0.0);
float gRoadS = 0.0;
float gRoadY = 0.0; // the signed offset from the centreline (m, + left of the heading), exact where the frame holds
float gRoadYOk = 0.0; // 1 where gRoadY agrees with the distance field (no pad stamp, no other road's texel)
float gRoadFrameW = 0.0;
vec2 gRoadDir = vec2(1.0, 0.0); // the styled path's heading here (world xz)
vec4 maskAt(vec2 uv) {
  return texture2D(uMask, vec2(clamp(uv.x, uMaskStack.y, uMaskStack.z), clamp(uv.y, uMaskStack.y, uMaskStack.z) * uMaskStack.x));
}
// Terrain v2 (2026-10-01, the cost pass): each albedo layer's linear tile mean (rgb) and mean packed roughness (a),
// measured from the layer's own image (terrain.ts layerAlbedoMean) when it is painted or swapped for its sourced set.
// They stand in for the deep-mip "tile mean" fetches the far variant and the zero-mean octaves used to take.
uniform vec4 uMeanG, uMeanD, uMeanR, uMeanM;
uniform vec3 uTintA, uTintB, uTintC, uRoadTint;
uniform vec3 uSoilTint; // ground lane (wave 79): the land's soil where the dirt layer is drawn as soil (SplatConfig soilTint)
uniform vec3 uPloughLift; // ground lane (wave 83): a turned field's tone over the darkened soil (SplatConfig ploughLift, per channel)
uniform float uMarshGloss;
uniform vec4 uFormation; // ground lane: (boundary y, its wander m, the boundary's half-width m, -); x < -1e8 = one formation
uniform vec4 uFormationLow; // the lower formation: a tint on the rock's luminance (rgb) and the share it takes (w)
uniform vec4 uFormationUp;  // the upper formation: likewise
uniform float uCliffStrata; // ground lane (2026-10-15): the beds every sheer face carries (splat.cliffStrata)
uniform float uMicroAmp, uStrata, uRoadTex, uTownWear, uWornDirtStrength, uShoulderDirt, uLaneK, uIceDrift, uMidRelief, uFieldPatch;
uniform vec2 uWallWeather; // the Redrock lane: the joint blocks' tone step and the varnish streaks' darkening (default 0.26, 0.50)
uniform vec4 uJebelFace;   // the Redrock lane, round 9: x on (1) / off (0); y flutes, z tafoni, w varnish (splat.jebelFace)
uniform float uRippleNear; // the Redrock lane, round 10: the near ripple trains' strength (splat.rippleNear; rippleAmp's by default)
uniform vec3 uRoadRuts;    // the Redrock lane, round 10: the wheel lanes' relief gain, darkening and the carriageway's gravel
uniform float uRoadPuddle; // ground lane: the map's share of the ruts' puddles and their mud (splat.roadPuddles, default 1)
uniform float uDetailGain; // the map-revival lane: the detail normal's strength (splat.detailNormal, default 1)
// Ultra Low (2026-10-13; quality.ts terrainLite): 1 = the splat's cheapest variant — one ground sampling instead of the
// anti-tiling pair, the far variant from 56 m, the layers' measured means past ~150 m (a noise-broken edge, inside the
// haze), detail normals within 40 m and no 0-48 m micro-detail pass. A uniform branch: every other preset keeps its
// program and its picture exactly
uniform float uTerrainLite;
uniform float uRoadFromG;  // the map-revival lane: 1 when the carriageway is packed from the base layer (splat.roadLayer 'ground')
// roads lane (2026-10-09, terrain.ts roadSurfaceUniforms): the worked carriageway — (relief, stones, potholes, tread
// imprints) and (washboard, the dry road's tone floor against the field, the lanes' albedo share near the camera, the
// grader's windrow)
uniform vec4 uRoadSurf, uRoadSurfB;
// roads lane R1c (2026-10-09, terrain.ts pavedSurfaceUniforms): the paved surfaces — (street class, square class, setts in
// arcs, the gutter's width) by ROAD_SURFACE_CODE (0: the R layer's print), (patches, cracks, iron covers, —), and the
// kerbed town rect (centre xz, half-size xz; z 0 = no kerbs)
uniform vec4 uPaveClass, uPaveWear, uPaveTown;
// (R2) the procedural paving's (stone tone, a kerbed town's street class, centre lines, shell-hole fills)
uniform vec4 uPaveExtra;
// (the maps lane, 228) a square's setts' tone over the streets' (x; 1 on every map that names none)
uniform vec4 uPaveSquare;
// the map-borders lane (2026-10-03): 1 when the map's R layer is its paving (a cobble set: Cinder Junction, Steinburg,
// Ironworks, Kestrel) — its natural steep faces then take the D layer (bare ground) instead of drawing cobbles
uniform float uPavedRock;
uniform vec4 uPaveSlab;   // maps lane B (2026-10-03): airfield concrete (slab m, joint half-width m, stains, tyres); x 0 = off
uniform vec4 uTownPave;   // map revival lane 2 (2026-10-05): the paved town rect (centre xz, half-size xz); z 0 = off
// ground lane (2026-10-08): the village is a rail yard floored in cinder (groundRedux.ts cinderYard, Cinder Junction); 0 = off
uniform float uYardCinder;
// ground lane (2026-10-08, wave 274): the thatch and soil under a thick sward near the camera (groundRedux.ts thatch); 0 = off
uniform float uThatch;
uniform vec4 uSaltCrust;  // maps lane B (2026-10-03): a sor's salt crust (on, polygon cell m, damp margin, unused)
uniform vec4 uRipple; // xy = wind dir, z = ripple amplitude, w = shore-only
uniform float uSandMacro; // r3: desert macro variation (gravel basins / scour sheets)
uniform vec3 uIceSky;     // r3: fresnel sky tint reflected by clear lake ice
uniform float uMidFar;    // r3: far edge of the mid-relief dapple band (m)
uniform float uSlopeGrassHold; // round 45: shifts the slope→rock thresholds (tropical hills hold turf longer)
uniform vec2 uRingRock;        // round 49: slope band over which a ring face past the square becomes landform rock
uniform vec2 uRingCap;         // ground lane (wave 65): the height band over which the ring's ground becomes caprock (x > 1e8: off)
uniform vec2 uCaprockY;        // the Redrock lane: the height band over which the square's ground becomes caprock (x > 1e8: off)
uniform float uBeddedR;        // round 55: 1 when the R layer is the procedural bedded sandstone tile (no sourced R)
uniform vec3 uSunDirW;    // round 42: world direction toward the sun (the vista ring's uSunDirW)
uniform float uWallSkyLift; // round 42: sky light a steep face turned from the sun receives (0 = off)
float gWallSky = 0.0;     // round 42: steep × turned-from-the-sun weight, read by the indirect-light hook
float gVolcShade = 0.0;   // ground lane (wave 85): a volcanic basin's slope turned from the sun (its warm bounce, the lights hook)
// round 72b: the horizon ring's baked surface atlas (horizonRelief.ts: the fine relief's gradient, its occlusion and the
// sun's visibility over the annulus), read by the ring's terrain-material bands past the square so the first ridge
// carries the same striations, rock breaks, snow line, folds and cast shadows as the vista ranges behind it.
// This program sits at the GPU's sampler limit (ten layer samplers, four cascades, the environment map and three's DFG
// LUT = 16 = MAX_TEXTURE_IMAGE_UNITS): a seventeenth sampler fails to link. The atlas rides in the M (marsh/ice)
// normal's unit instead — the ring bands' draw binds it there (horizonAutumnGround.ts) with uRingDraw = 1, and the
// marsh normal is off during that draw (past the square its 19 cm tile is sub-pixel at every ring distance).
uniform float uRingDraw; uniform vec2 uRingReliefR; uniform float uRingReliefGrad; uniform float uRingReliefAmp;
float gRingAo = 1.0; float gRingSun = 1.0; vec2 gRingGrad = vec2(0.0);
// terrain v3: the slope band (of the ring's own geometric face) over which the atlas's fine-relief GRADIENT fades — the
// height-field relief is a slope's detail; on a near-vertical wall it printed dimples and chevrons (the occlusion and
// the sun visibility keep their full weight). (2, 3) = no fade.
uniform vec2 uRingReliefWall;
uniform float uRockGate;  // r6: 1 = slope-rock takeover keyed to the mask-B landform weight (desert mesas)
// the map-revival lane (2026-10-05): the terrace zones' bounding rects (x0, z0, x1, z1) and (count, feather m, the riser
// slope band's low and high edge) — terrainTerraceUniforms; count 0 on every map without terraces
uniform vec4 uTerraceRect[4];
uniform vec4 uTerraceParam;
float terraceZoneW(vec2 p) {
  float w = 0.0;
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uTerraceParam.x) break;
    vec4 r = uTerraceRect[i];
    vec2 d = min(p - r.xy, r.zw - p);
    w = max(w, smoothstep(0.0, uTerraceParam.y, min(d.x, d.y)));
  }
  return w;
}
uniform float uSea;       // maps r1: 1 = M layer is OPEN WATER (sea/river), 0 = legacy mud/ice
uniform float uSeaFoam;   // maps r1: surf/whitecap strength (0 disables)
uniform vec2 uSeaRamp;    // maps r1: fM band that ramps to open water (sea wide, river tight)
uniform vec4 uSeaOpenings[4]; // round 40: sea openings past the square (direction angle, half-width, shoulder, 0)
uniform vec4 uSeaBanks[4];
uniform float uSeaOpeningCount;
// Round 73 (2026-09-25, the ground redux — groundRedux.ts): four packed vectors and a clock, no sampler (the material
// sits at the 16-unit budget). uReduxA = (height-blend strength, mid-detail octave, scree band, snow glint);
// uReduxFold = (hollow moisture, fold occlusion, crest dryness, the ground lane's volcanic zoning); uReduxSwash = (swash rate rad/s or 0 for a still
// bank, band width in mask units, wet strength, 0); uReduxSnow = (scour/powder macro, drift amplitude, 0).
uniform vec4 uReduxA;
uniform vec4 uReduxFold;
uniform vec4 uReduxSwash;
uniform vec3 uReduxSnow;
uniform float uGroundTime;   // round 73: the world clock the swash breathes on (the water sheet's own time)
// Round 73b (2026-09-26, the second pass — the integrator's eye-check: the terrain terms and the strand were invisible
// at the ground-mid and strand views): two more packed vectors, still no sampler. uReduxB = (border lip, road verge,
// outcrop rim, mid albedo octave); uReduxC = (the outcrop rim's climate tint rgb, the snow drifts' lee edge).
// uReduxSwash.y is now the swash's mean reach in METRES (the band is read off the baked shore distance, not the mask's
// two-metre apron) and uReduxSwash.w the foam / wrack line strength.
uniform vec4 uReduxB;
uniform vec4 uReduxC;
// Terrain v2 (2026-10-01, grounded realism): uReduxD = (exposure strength, climate class 0 vegetated / 1 arid / 2 snow,
// bed irregularity 0..1, the cover's 2–8 m patchwork) — the slope-aspect ecology, the non-periodic bedding and the
// patchwork (groundRedux.ts), no sampler.
uniform vec4 uReduxD;
// ground lane (2026-10-03): the land use's field layout (landUse.ts) — three vec4 uniforms, no sampler
${gf}
varying float vShore;        // metres landward of the waterline (32 = no shore near)
varying vec2 vRoadExit;      // the map-borders lane: [signed offset from a road exit line (m), presence] on the ring
varying vec2 vRailExit;      // the map-borders lane: [signed offset from a railway's open line (m), presence] on the ring
varying vec4 vBorderTint;    // the map-borders lane: the ring's field crop [colour / sward luminance x w, 1 - w] (default: none)
varying vec4 vBorderTrack;   // the map-borders lane: the ring's farm tracks, per family [1000 + metres, boundary] (0 = none)
float gScour = 0.0;          // round 73b: the wind-scoured crust (a satin sheen in the roughness stage)
float gStrandFoam = 0.0;     // round 73b: the foam line the last run-up left (matte in the roughness stage)
float gRoadPuddle = 0.0;     // ground lane: water standing in a road's ruts (smooth in the roughness stage)
float gFieldWater = 0.0;     // ground lane: a flooded paddy's or a polder ditch's water (smooth in the roughness stage)
float gPaddyWater = 0.0;     // (Caldera round 4) a flooded paddy's alone: its planted sheet satin, not a ditch's mirror
float gCropW = 0.0;          // ground lane: a sown field's weight (not pasture or hay): the sward's own relief stands down there
float gCropReliefW = 0.0;    // ground lane (wave 274): gCropW for the sward's relief — none on a young green crop (a short sward)
float gSoilW = 0.0;          // ground lane: a bare field's weight (plough, terra rossa, a vineyard's earth, slag, ballast, gravel)
float gJebelMatte = 0.0;     // the Redrock lane, round 11b: a jebel face's weight (its sheen cut in the aomap stage)
float gLaneSheen = 0.0;      // ground lane (wave 86): a field track's pressed lane floor (its faint satin in the roughness stage)
float gYardOil = 0.0;        // ground lane (2026-10-08): a cinder yard's oil stains (a satin in the roughness stage)
vec3 gMeadowTint = vec3(1.0); // ground lane: the meadow's macro tint the base took (a field divides it back out)
varying float vFold;         // round 73: the baked fold attribute (−1 crest .. +1 hollow) the chunk vertices carry
float gFoldAO = 1.0;         // round 73: indirect occlusion in the folds, read by the aomap hook
vec3 gSplatAlbedo; float gSplatRough; vec3 gSplatNrm; float gSplatFar; float gSplatSteepAtt;
float gSeaFoam; // maps r1: foam coverage this fragment (mattes the water gloss)
// r7 axis-triplanar wall basis (set in splatCompute): two FIXED world-axis
// projections + a pow-sharpened blend weight. The r6 tangent projection built
// its U axis from the interpolated normal — on undulating cliff walls that
// frame rotated per-fragment, dragging the sample coordinate back and forth
// across the face (the melted-taffy smear on the desert mesas).
vec2 gWallUVx; vec2 gWallUVz; vec2 gWallSigns; float gWallW;
float gSnowRock = 0.0; // ground lane (wave 62): the snow lying on a snow map's rock (the rock passes below stand down under it)
float gRingCap = 0.0;  // ground lane (wave 65): the ring's caprock weight (ledges and tops high on its bedded walls)
float gCinderW = 0.0;  // ground lane (wave 62): a volcanic basin's cinder (the cones' flanks and their talus) — dead matte
float gTileMix; // r8 anti-tiling: stochastic rotation-blend weight (set in splatCompute)
float gCliffJ;  // r8: per-cliff jitter field (set with the wall basis)
float gBedWob = 0.0; // ground lane: the beds' wander in metres of height (set with the wall basis)
// Terrain v2 (2026-10-01, the cost pass — the material was ~60 % of Whiteout's GPU frame): the shared 256 px noise
// texture is read at an explicit isotropic level of detail. Its fields are smooth at every scale the material reads
// them (features of 9 m and up), yet the anisotropic sampler (x16, kept for the few near taps that still use the
// implicit path) spent up to sixteen trilinear probes per tap at a grazing view — the far ground of every skyline view.
// gNoiseLog is log2 of the fragment's footprint in noise texels at scale 1 (set once in splatCompute); a field read
// at scale s sits at level log2(footprint × s × 256), the level the hardware would pick for an isotropic footprint.
float gNoiseLog = 0.0;
float gLiteMean = 0.0; // Ultra Low: 1 where a layer sample is its measured mean (set in splatCompute)
vec4 nz(vec2 p, float s, vec2 o) { return textureLod(uNoise, p * s + o, max(0.0, gNoiseLog + log2(s))); }
// Ground lane (2026-10-03, the gauntlet's "moiré of concentric arcs in the grass"): a tiled texture read at a world
// period P is a periodic signal however well its mip chain is filtered — once one period spans only a few pixels of the
// fragment's footprint, the tile repeat itself beats against the pixel grid (concentric arcs from a raised camera, the
// round-73 mid octave's 1.08 m tile at 100–190 m). gFootM is the footprint's major axis (m per pixel, set once in
// splatCompute); tileVis(P) keeps a term whole while a period spans 10 px or more and fades it out by 4 px.
// ground lane (2026-10-07, Orchard's dry-stone risers): the terrace riser band's weight, set where the rock takes the
// risers (splatCompute) and read by the rock layer's coursed-stone pass
float gRiserW = 0.0;
float gFootM = 0.01;
float tileVis(float periodM) { return smoothstep(4.0, 10.0, periodM / max(gFootM, 1e-4)); }
// ground lane (farmland): the world xz a pixel steps across and down the screen — a stripe of period P across the unit
// direction dir spans P / (|dFdx·dir| + |dFdy·dir|) px, so a field's furrows along the view hold their lines where furrows
// across it, foreshortened, fade (tileVis's major axis is the worst case of every direction)
vec2 gDwX = vec2(0.01, 0.0), gDwY = vec2(0.0, 0.01);
float stripeVis(float periodM, vec2 dir) {
  return smoothstep(4.0, 10.0, periodM / max(abs(dot(gDwX, dir)) + abs(dot(gDwY, dir)), 1e-4));
}
// (wave 69, the establishing views' ploughed foregrounds: "the ploughed field nearest the camera smears") stripeVis fades
// a stripe from 10 px a period, so a turned field's furrows and lands were mostly a blurred tone at 30–80 m. The pixel's
// own box filter of a sine keeps sinc(r) of it, r its footprint across the stripe in periods — 0.98 at 10 px a period,
// 0.90 at 4, 0.76 at 3 — and below 3.3 px a period, where the sampled stripe would beat into moiré, it fades out by 1.8
// (wave 81, Verdant's establishing view: the furrows still "smear into streaky, motion-blur-like banding and moiré" at
// the frame's bottom corners) at a grazing view the footprint is a long sliver along the view: a furrow nearly along it
// is resolved across but its phase races along the sliver, and the pixel's sample aliases there. The contrast goes to
// its mean as a period nears ~2 px along the footprint's LONG axis (gFootM) as well as across the stripe
float stripeAA(float periodM, vec2 dir) {
  float r = (abs(dot(gDwX, dir)) + abs(dot(gDwY, dir))) / periodM;
  float x = 3.14159 * min(r, 0.95);
  return (x < 1e-3 ? 1.0 : sin(x) / x) * (1.0 - smoothstep(0.30, 0.55, r)) * (1.0 - smoothstep(0.32, 0.50, gFootM / periodM));
}
float gFarVis = 1.0; // ground lane: tileVis of the far variants' shortest tile (the base layer's 18 m)
// Ground lane: a field of the shared noise with no world period — the same texture read twice, at incommensurate
// scales and turned 42° apart, summed (its variance restored), so no blotch repeats on a grid (the round-73b
// patchwork's 17.5 m tile read as "softly repeating blotches at a readable, regular interval")
vec2 nzq(vec2 p, float s, vec2 o) {
  vec2 a = nz(p, s, o).rg;
  vec2 b = nz(vec2(0.7431 * p.x - 0.6691 * p.y, 0.6691 * p.x + 0.7431 * p.y), s * 0.7243, o.yx + vec2(0.37, 0.19)).gr;
  return clamp((a + b - 1.0) * 0.72 + 0.5, 0.0, 1.0);
}
// maps lane B (2026-10-03): two hash values in [0, 1) per integer cell, for the airfield's slab tones and the salt
// crust's desiccation polygons
// ground lane (2026-10-07, Ironworks round 4, wave 223: "no black slag, cinder or soot anywhere", "white-outlined orange
// patches") a works' slag and cinder: black-grey, a breath warm where it has weathered (rust only a stain), soot drifted
// over it in broad gradients (n2 the ~300 m field, n1h the ~20 m one)
vec3 worksSlag(float n1h, float n2, float jit) {
  vec3 s = mix(vec3(0.054, 0.054, 0.057), vec3(0.068, 0.061, 0.055), smoothstep(0.45, 0.80, n1h));
  return s * (0.88 + 0.24 * jit) * (0.80 + 0.34 * smoothstep(0.25, 0.75, n2));
}
vec2 cellHash2(vec2 p) {
  return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}
// the flat normal a layer's normal tile averages to (x, z perturbation 0; the packed third channel is unused)
const vec4 NRM_MEAN = vec4(0.5, 0.5, 0.5, 1.0);
vec4 splatSamp(sampler2D t, vec2 uv, float df, float mb, vec4 mean) {
  if (gLiteMean > 0.5) return mean; // Ultra Low past ~150 m: the layer's measured mean, no fetch
  // Terrain v2: the near tap is skipped once the far variant owns the fragment (df ~ 1 past ~160 m), and the far
  // variant's deep-mip tile-mean tap is the layer's measured mean (a uniform) — one fetch at range instead of three.
  if (df < 0.004) return texture2D(t, uv, mb);
  // r5 terrain_environment: the far variant re-samples the SAME hand-painted
  // blade-stroke sheet at 0.2317x scale — its 7-12 px curved strokes became
  // half-meter Van Gogh brush swirls across the whole 45-160 m band (the
  // "painterly swirl" critique on the player_view midfield). A constant
  // +1.6 mip bias melts the stroke shapes into isotropic tonal breakup while
  // the macro clump variation the far variant exists for survives.
  // Keep resolved mid-range albedo grains; retain the former horizon blur.
  // This reuses the same fetch rather than adding another detail octave.
  vec4 farS = texture2D(t, uv * 0.2317 + vec2(0.5), mb + mix(0.85, 1.6, min(mb * 0.5, 1.0)));
  // r8: past the mid ring, ease the far variant toward its tile MEAN (deep
  // mip). The 16x anisotropic sampler otherwise keeps the ~18 m repeat's
  // blade/clod features crisp to the horizon, where they resolve as periodic
  // stipple rows on bright sand/snow albedo (mb tracks farM: 0 inside 90 m,
  // 2 by 330 m -> mean weight 0..0.66).
  // r6: mean weight floor 0.18 -> 0.30 — the far variant's 2-6 m macro blobs
  // repeated on the 18 m tile grid as a visible mottled-blotch print across
  // the 50-150 m midground (critique); softer far contrast + the uncorrelated
  // octave in splatCompute carry that band instead
  farS = mix(farS, mean, min(0.24 + mb * 0.30, 0.64));
  // ground lane: at a grazing view the far tile's own 18–40 m repeat shrinks to a few pixels deep (the stipple rows
  // past 300 m) — it eases to the tile mean there
  farS = mix(mean, farS, gFarVis);
  if (df > 0.996) return farS;
  return mix(texture2D(t, uv, mb), farS, df);
}
// r8 anti-tiling ground samplers: every ground layer tiles at ONE fixed world
// period (4.2 m near / 18 m far variant) — from the establishing camera the
// repeats compress into periodic stipple ROWS and the far variant's macro
// blobs stamp a hard-edged patchwork grid (worst on the winter snow set).
// Blend a second sampling of the SAME texture, rotated ~42 deg and rescaled
// x1.16 with an offset, masked by the warped ~10-20 m noise patches (n1w):
// no world-periodic feature survives more than ~one tile in any direction.
const mat2 TILEROT = mat2(0.7431, 0.6691, -0.6691, 0.7431);
// Fixed heightfield chart. Camera/normal-derived axes move pigment across a
// stationary surface. Its sampled normal must return to the world-XZ frame
// used by the existing terrain normal accumulator, via this chart's transpose.
vec2 groundChartUv(vec2 xz) {
  return vec2(TILEROT[0].x * xz.x + TILEROT[1].x * xz.y,
              TILEROT[0].y * xz.x + TILEROT[1].y * xz.y);
}
vec2 groundChartNormalXZ(vec2 encoded) {
  float u = encoded.x * 2.0 - 1.0;
  float v = encoded.y * 2.0 - 1.0;
  return vec2(TILEROT[0].x * u + TILEROT[0].y * v,
              TILEROT[1].x * u + TILEROT[1].y * v);
}
// Terrain v2: the rotation blend fetches only the sampling(s) its mask needs — the warped 10–20 m patches are fully
// one sampling or the other over about half the ground, so half the second fetches were multiplied by zero.
vec4 groundSamp(sampler2D t, vec4 mean, vec2 uv, float df, float mb) {
  if (gTileMix < 0.003) return splatSamp(t, uv, df, mb, mean);
  vec4 sB = splatSamp(t, TILEROT * uv * 1.16 + vec2(0.37, 0.61), df, mb, mean);
  if (gTileMix > 0.997) return sB;
  return mix(splatSamp(t, uv, df, mb, mean), sB, gTileMix);
}
// normal-map variant: the rotated sample's tangent-space xy must be counter-
// rotated back into the world frame or its bump lighting points 42 deg off
vec4 groundNrm(sampler2D t, vec2 uv, float df, float mb) {
  vec4 sA = vec4(0.5), sB = vec4(0.5);
  if (gTileMix < 0.997) sA = splatSamp(t, uv, df, mb, NRM_MEAN);
  if (gTileMix > 0.003) {
    sB = splatSamp(t, TILEROT * uv * 1.16 + vec2(0.37, 0.61), df, mb, NRM_MEAN);
    vec2 nB = sB.xy * 2.0 - 1.0;
    sB.xy = vec2(0.7431 * nB.x + 0.6691 * nB.y, -0.6691 * nB.x + 0.7431 * nB.y) * 0.5 + 0.5;
  }
  // Packed detail uses world X,Z,Y, not the normal texture's unused blue.
  // A horizontal projection has no vertical perturbation.
  sA.z = 0.5; sB.z = 0.5;
  return mix(sA, sB, gTileMix);
}
// Each wall projection has a different horizontal tangent, but both V axes
// point down world Y. Transform before blending: mixing encoded texture
// normals first incorrectly sends vertical wall relief along world Z.
vec3 wallNormalDelta(vec2 xNormal, vec2 zNormal) {
  vec2 nx = xNormal * 2.0 - 1.0;
  vec2 nz = zNormal * 2.0 - 1.0;
  return vec3(-gWallSigns.y * nz.x * gWallW,
    gWallSigns.x * nx.x * (1.0 - gWallW), -mix(nx.y, nz.y, gWallW));
}
// Terrain v2: the sharpened axis weight (pow 6) leaves most wall fragments on one projection; the other is fetched
// only inside the crossover band.
vec4 wallNrm(sampler2D t, float sc, float df, float mb) {
  vec4 sx = vec4(0.5), sz = vec4(0.5);
  if (gWallW < 0.997) sx = splatSamp(t, gWallUVx * sc, df, mb, NRM_MEAN);
  if (gWallW > 0.003) sz = splatSamp(t, gWallUVz * sc, df, mb, NRM_MEAN);
  return vec4(wallNormalDelta(sx.xy, sz.xy) * 0.5 + 0.5, mix(sx.a, sz.a, gWallW));
}
vec4 wallSamp(sampler2D t, vec4 mean, float sc, float df, float mb) {
  if (gWallW < 0.003) return splatSamp(t, gWallUVx * sc, df, mb, mean);
  if (gWallW > 0.997) return splatSamp(t, gWallUVz * sc, df, mb, mean);
  return mix(splatSamp(t, gWallUVx * sc, df, mb, mean), splatSamp(t, gWallUVz * sc, df, mb, mean), gWallW);
}
vec3 wallTex(sampler2D t, float sc) {
  if (gWallW < 0.003) return texture2D(t, gWallUVx * sc).xyz;
  if (gWallW > 0.997) return texture2D(t, gWallUVz * sc).xyz;
  return mix(texture2D(t, gWallUVx * sc).xyz, texture2D(t, gWallUVz * sc).xyz, gWallW);
}
float wallNoiseG(float sc, vec2 off) {
  if (gWallW < 0.003) return nz(gWallUVx, sc, off).g;
  if (gWallW > 0.997) return nz(gWallUVz, sc, off).g;
  return mix(nz(gWallUVx, sc, off).g, nz(gWallUVz, sc, off).g, gWallW);
}
// Terrain v2 (2026-10-01, grounded realism — the beds read as a printed ladder: every bed and ledge was a sine of the
// world height, one spacing per face): a non-periodic bed signal in -1..1 along the world height. Two lines through
// the shared noise texture at incommensurate scales (its 4- and 9-cell fields), offset per cliff, so the beds run in
// unequal thicknesses — a thick bed, two thin ones, a parting — and no two faces share a sequence. \`scale\` sets the
// mean spacing as the sine it replaces did (a 9-cell feature is a ninth of 1 / scale metres).
float bedSignal(float y, float scale, float ph) {
  float a = nz(vec2(y, ph * 37.0), scale, vec2(0.13, 0.71)).r;
  float b = nz(vec2(y, ph * 23.0 + 11.0), scale * 0.405, vec2(0.57, 0.29)).g;
  return clamp((a * 0.65 + b * 0.35 - 0.5) * 3.4, -1.0, 1.0);
}
// Terrain v2 (2026-10-01, grounded realism — the census close-ups of Sirocco, Titan, Sunscar, Olympus and Earthrise:
// concentric dark contour loops, "marble", on every sand floor): oriented sand waves without the phase explosion.
// Round 43 turned the wind per position and kept the global phase dot(world, wind); a turn of a tenth of a radian
// 300 m from the origin moved that phase by 30 m of travel, so the crests ran along the ISOLINES of the turn field —
// closed contour loops around its every extremum. Each wave train now lives in its own cell (a local origin, a heading
// within ±swing of the map's wind, its own phase) and the four nearest cells blend smoothly: the heading wanders by
// region, the crests stay parallel inside a train and meet the next train in a soft interference band (the junctions
// a real ripple field shows). Two wave numbers share one cell's heading (ripples and megaripples); the result is the
// surface slope along each train's wind, summed (a normal perturbation), and the first wave's tone.
vec2 sandWaves(vec2 p, vec2 w0, float cellM, float swing, float warp, vec2 k, vec2 amp, out float tone) {
  vec2 g = p / cellM - 0.5;
  vec2 c0 = floor(g);
  vec2 f = g - c0;
  vec2 bl = f * f * (3.0 - 2.0 * f);
  vec2 slopeV = vec2(0.0);
  tone = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 c = c0 + vec2(float(i), float(j));
      float h1 = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453);
      float h2 = fract(sin(dot(c, vec2(269.5, 183.3))) * 43758.5453);
      float ang = (h1 - 0.5) * 2.0 * swing;
      float ca = cos(ang), sa = sin(ang);
      vec2 w = vec2(w0.x * ca - w0.y * sa, w0.x * sa + w0.y * ca);
      float d = dot(p - (c + 0.5) * cellM, w);
      float wt = (i == 0 ? 1.0 - bl.x : bl.x) * (j == 0 ? 1.0 - bl.y : bl.y);
      float s1 = sin(d * k.x + h2 * 6.2832 + warp);
      float s2 = sin(d * k.y + h1 * 6.2832 + warp * 0.4);
      slopeV += w * (s1 * amp.x + s2 * amp.y) * wt;
      tone += s1 * wt;
    }
  }
  return slopeV;
}
// (264b, Main's flags from 264's blind critics: the Desert's and Mars's chase frames, "regular parallel ripple stripes")
// sandWaves' cells drew every crest of a 22 m cell straight, at one spacing and one strength — a ruled sheet at the chase
// camera. The ripples' own trains: each cell its own spacing (±12 %); the crests bend with the caller's phase field (ph,
// metres: a crest wanders half a spacing along its run) and stand sharp over broad troughs (a second harmonic); the
// caller fades them in patches, so crests end and begin again. The megaripples take a breath of the bend.
vec2 sandRipples(vec2 p, vec2 w0, float cellM, float swing, vec2 ph, vec2 k, vec2 amp) {
  vec2 g = p / cellM - 0.5;
  vec2 c0 = floor(g);
  vec2 f = g - c0;
  vec2 bl = f * f * (3.0 - 2.0 * f);
  vec2 slopeV = vec2(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 c = c0 + vec2(float(i), float(j));
      float h1 = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453);
      float h2 = fract(sin(dot(c, vec2(269.5, 183.3))) * 43758.5453);
      float ang = (h1 - 0.5) * 2.0 * swing;
      float ca = cos(ang), sa = sin(ang);
      vec2 w = vec2(w0.x * ca - w0.y * sa, w0.x * sa + w0.y * ca);
      float d = dot(p - (c + 0.5) * cellM, w);
      float wt = (i == 0 ? 1.0 - bl.x : bl.x) * (j == 0 ? 1.0 - bl.y : bl.y);
      float a1 = d * k.x * (0.88 + 0.24 * fract(h2 * 7.13 + h1 * 3.1)) + h2 * 6.2832 + ph.x;
      float s1 = sin(a1) - 0.35 * sin(2.0 * a1);
      float s2 = sin(d * k.y + h1 * 6.2832 + ph.y);
      slopeV += w * (s1 * amp.x + s2 * amp.y) * wt;
    }
  }
  return slopeV;
}
// Round 73 (2026-09-25, the ground redux): height-and-noise transitions. Every layer's local relief is read as its
// albedo's luminance against the tile's own mean (the painters bake cavity shade into the colour and the sourced sets
// carry their AO — no packed height channel, no sampler), and the incoming layer wins where its relief stands high
// over the base's: grass pokes through the dirt at a patch edge, a rock's top clears the snow. The modulation
// vanishes at full and zero coverage (a road stays a road) and fades with the far variant (no shimmer at range).
float reduxLuma(vec3 c) { return dot(c, vec3(0.36, 0.42, 0.22)); }
float reduxHeightMix(float f, float hBase, float hLayer, float k) {
  if (k < 0.001 || f < 0.002 || f > 0.998) return f;
  float x = f + (hLayer - hBase) * k * 4.0 * f * (1.0 - f);
  return smoothstep(0.0, 1.0, clamp(x, 0.0, 1.0));
}
// Round 55: the bedded sandstone maps' coarse wall relief (see the uBeddedR branch) — a height field over the wall
// plane (q.x along the wall, q.y world height, both metres) of ~17 m buttresses leaning with height, ~6 m ribs and
// ~33 m ledges of mass, from incommensurate sines with a slow per-cliff phase; no texture, so no mip speckle and no
// bed boundary. wallCragTilt is its tangent-space tilt (-A * gradient) by a half-metre central difference.
float wallCragField(vec2 q, float ph) {
  float lean = sin(q.y * 0.11 + ph * 2.0) * 0.9;
  float a = sin(q.x * 0.37 + ph * 6.0 + lean);
  float b = sin(q.x * 1.05 + ph * 11.0 + sin(q.y * 0.31 + ph) * 0.8);
  float c = sin(q.y * 0.19 + ph * 3.0 + sin(q.x * 0.23) * 0.7);
  return a * (0.62 + 0.38 * c) * 0.65 + b * 0.35;
}
vec2 wallCragTilt(vec2 q, float ph) {
  float h0 = wallCragField(q, ph);
  return -vec2(wallCragField(q + vec2(0.5, 0.0), ph) - h0, wallCragField(q + vec2(0.0, 0.5), ph) - h0) * 1.1;
}
// The Redrock lane, round 10 (the gauntlet's wave 270: "a single-tone maroon curtain with soft, blurred vertical streaks
// of identical width and spacing"; "thin wavy lines drawn over a soft surface read as texture overlay"): Wadi Rum's faces
// as relief in the normal. Hoskins' hash11 for the beds' and joints' draws.
float jh1(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
// (MAPS 227) a soft value field on jh1's lattice (smoothstep between its four corners), seeded by s: the honeycomb's patches
float jvn(vec2 p, float s) {
  vec2 i = floor(p), f = fract(p), w = f * f * (3.0 - 2.0 * f);
  float a = jh1(i.x * 17.3 + i.y * 61.7 + s), b = jh1((i.x + 1.0) * 17.3 + i.y * 61.7 + s);
  float c = jh1(i.x * 17.3 + (i.y + 1.0) * 61.7 + s), d = jh1((i.x + 1.0) * 17.3 + (i.y + 1.0) * 61.7 + s);
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}
// One wall projection of a jebel face: u along the wall and y the bed height (both metres), ph the cliff's slow phase;
// returns (tilt along the wall, tilt up, albedo factor). The beds ~6.5 m (±35 %) parted by grooves (the upper lip facing
// down, the floor up, faintly dark in the groove, some partings near gone), each bed a shade of its own and cross-bedded
// (inclined laminae at ±30°); the joints vertical fractures through the beds, 6.5-13.5 m apart and wandering a little,
// a crack showing where a bed still holds it (two beds in three) — never offset bed by bed, which laid the face in a
// running bond — each a V (its walls turned a little into the crack, dark at its root); each column between two joints a
// face of its own; and low on the near faces the honeycomb (tafoni), bowl pits 0.4-1.2 m across in patches. footM is the
// pixel's footprint (m): the partings and cracks never narrow under about two pixels.
vec3 jebelFaceV2(float u, float y, float ph, float nearW, float tafW, float footM) {
  float yb = y + 1.6 * sin(u * 0.011 + ph * 6.0);
  float T = 6.5, k = floor(yb / T);
  float b0 = (k + 0.35 * (jh1(k * 1.7 + 3.1) - 0.5)) * T;
  if (yb < b0) { k -= 1.0; b0 = (k + 0.35 * (jh1(k * 1.7 + 3.1) - 0.5)) * T; }
  float b1 = (k + 1.0 + 0.35 * (jh1((k + 1.0) * 1.7 + 3.1) - 0.5)) * T;
  if (yb >= b1) { k += 1.0; b0 = b1; b1 = (k + 1.0 + 0.35 * (jh1((k + 1.0) * 1.7 + 3.1) - 0.5)) * T; }
  float dBot = yb - b0, dTop = b1 - yb, f = dBot / max(b1 - b0, 0.1);
  float w = max(0.24, 2.0 * footM);
  float sk = 0.15 + 0.85 * jh1(k * 2.3 + 0.7), sk1 = 0.15 + 0.85 * jh1((k + 1.0) * 2.3 + 0.7);
  float gB = clamp(1.0 - dBot / w, 0.0, 1.0), gT = clamp(1.0 - dTop / w, 0.0, 1.0);
  float tv = -0.6 * sk * gB + 0.6 * sk1 * gT;
  float shade = (1.0 - 0.2 * sk * gB * gB) * (1.0 - 0.2 * sk1 * gT * gT);
  // the bed's own shade, and its cross-bedding near
  shade *= 0.94 + 0.12 * jh1(k * 5.1 + 2.0);
  float ang = (jh1(k * 3.7 + 1.1) - 0.5) * 1.05, sp = 0.35 + 0.45 * jh1(k * 4.3 + 9.2);
  float lam = fract((u * sin(ang) + yb * cos(ang)) / sp);
  shade *= 1.0 - 0.11 * nearW * smoothstep(0.80, 0.97, lam) * (1.0 - smoothstep(0.78, 1.0, f));
  // the joints: vertical through the beds (their lines shared by every bed, wandering a metre down the face)
  float W = 10.0, uj = u + 1.1 * sin(yb * 0.045 + ph * 5.0), j = floor(uj / W);
  float c0 = (j + 0.7 * (jh1(j * 1.37 + 8.0) - 0.5)) * W;
  if (uj < c0) { j -= 1.0; c0 = (j + 0.7 * (jh1(j * 1.37 + 8.0) - 0.5)) * W; }
  float c1 = (j + 1.0 + 0.7 * (jh1((j + 1.0) * 1.37 + 8.0) - 0.5)) * W;
  if (uj >= c1) { j += 1.0; c0 = c1; c1 = (j + 1.0 + 0.7 * (jh1((j + 1.0) * 1.37 + 8.0) - 0.5)) * W; }
  // (round 11, the gauntlet's wave 282: "hairline drawn cracks" — the terrain's own clefts carry the joints now: here a
  // soft dark seam half a metre to a metre wide on about half the beds' stretches of each line, turned a little)
  float dl = uj - c0, dr = c1 - uj, hw = max(0.5, 3.0 * footM);
  float pl = step(0.55, jh1(j * 7.7 + k * 1.3)), pr = step(0.55, jh1((j + 1.0) * 7.7 + k * 1.3));
  float vl = pl * clamp(1.0 - dl / hw, 0.0, 1.0), vr = pr * clamp(1.0 - dr / hw, 0.0, 1.0);
  float tu = -0.35 * pl * step(dl, hw) + 0.35 * pr * step(dr, hw);
  shade *= (1.0 - 0.3 * vl * vl) * (1.0 - 0.3 * vr * vr);
  // the column's own face: a lean and a shade per column, whole down the cliff
  tu += (jh1(j * 3.3 + 1.9) - 0.5) * 0.22;
  // (round 11, the gauntlet's wave 282: "no fluting") its flutes: one to three rounded grooves across the column, each
  // column its own count, depth and phase, in the red below the pale formation (whose domes are not fluted)
  float fu = clamp((uj - c0) / max(c1 - c0, 0.5), 0.0, 1.0), fn = 1.0 + floor(3.0 * jh1(j * 4.9 + 0.3));
  float fA = 0.3 * jh1(j * 8.3 + 2.6) * (1.0 - smoothstep(46.0, 60.0, y)) * smoothstep(0.0, 0.12, fu) * smoothstep(0.0, 0.12, 1.0 - fu);
  tu += fA * sin(6.2831853 * (fn * fu + 0.5 * jh1(j * 2.2 + 5.1)));
  tv += (jh1(j * 5.9 + 0.4) - 0.5) * 0.05;
  shade *= 0.95 + 0.10 * jh1(j * 2.9 + 6.1);
  // the honeycomb: pits in 1.3 m cells, in patches
  // (round 11, the gauntlet's wave 282: "a stamped pattern of evenly sized, evenly spaced elliptical pits, like Swiss
  // cheese", "pale decals" — each stretch of rock its own cell size, 1-2.2 m; a pit in two cells of five; most pits
  // small, a few large; dark in their hollows; in patches)
  // (MAPS 227, Redrock's blind critics on v2: "dark blotchy 'eye' holes" on the lane dome, "an artificial pockmark
  // pattern": the pits stood apart, up to 2.3 m across and near black at their hearts (a fifth of the rock's light), and
  // the patches were 7 x 5 m blocks, so a pit was cut off at a block's edge) tafoni are a honeycomb: hollows a hand to an
  // arm across, packed side by side with thin walls of rock between them (the cells of a jittered lattice, a hollow's
  // depth zero at the wall between it and its neighbour), each a little darker in its bowl (two thirds of the light at
  // the deepest, the bowl's own tilt shading one side); the patches a soft field, the walls thickening toward a patch's
  // edge so the comb thins out into a few separate pits; and a cell never under five pixels across
  if (tafW > 0.003) {
    float cs = 0.36 + 0.34 * jh1(floor(u / 11.0) * 5.7 + floor(yb / 7.0) * 3.3 + 0.7);
    // (not 'patch': a word GLSL ES 3.00 reserves for future use, so the program would not compile)
    float pitPatch = smoothstep(0.54, 0.8, jvn(vec2(u / 5.5, yb / 3.2), 1.9) * 0.75 + jvn(vec2(u / 1.9, yb / 1.3), 4.1) * 0.25);
    float wpit = tafW * pitPatch * smoothstep(2.5, 5.0, cs / max(footM, 0.001));
    if (wpit > 0.003) {
      vec2 p = vec2(u, yb) / cs, cell = floor(p), nd = vec2(0.0);
      float f1 = 9.0, f2 = 9.0, nk = 0.0;
      for (int i = -1; i <= 1; i++) for (int m = -1; m <= 1; m++) {
        vec2 c = cell + vec2(float(i), float(m));
        vec2 ctr = c + 0.5 + 0.75 * (vec2(jh1(c.x * 3.9 + c.y * 1.7), jh1(c.x * 5.3 + c.y * 9.1)) - 0.5);
        vec2 dpv = p - ctr;
        float d = length(dpv);
        if (d < f1) { f2 = f1; f1 = d; nd = dpv; nk = jh1(c.x * 7.1 + c.y * 2.3); } else if (d < f2) { f2 = d; }
      }
      float wallT = 0.10 + 0.32 * (1.0 - pitPatch);
      float k = wpit * smoothstep(wallT, wallT + 0.28, f2 - f1) * (0.45 + 0.55 * nk);
      vec2 dir = nd / max(f1, 0.001);
      tu -= dir.x * 0.55 * k;
      tv -= dir.y * 0.55 * k;
      shade *= 1.0 - 0.34 * k;
    }
  }
  return vec3(tu, tv, shade);
}
// Round 40 (2026-09-22, AAA program check 13 "water at the edge: same level and shader beyond"): the horizon ring's
// faces inside a sea opening (edgeWater.ts) render with this material as the square's own open water — the same
// mask-driven path, deep tint, fresnel and whitecaps — so the sea does not change shader one metre past the edge.
// round 47: each opening's .w is the bay contour's reach past the edge (m); the sector opens beyond that reach
${Xl}
float outlandSeaWeight(vec2 xz, float edgeOut) {
  float weight = 0.0;
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uSeaOpeningCount) break;
    vec4 o = uSeaOpenings[i];
    vec4 profile = uSeaBanks[i];
    float far = profile.y > profile.x + 1.0 ? smoothstep(0.0, 24.0, edgeOut) : smoothstep(o.w * 0.12, o.w * 0.5 + 8.0, edgeOut);
    weight = max(weight, seaCoastWeight(xz, o, profile, 512.0) * far);
  }
  return weight;
}
void splatCompute() {
  vec3 wp = vWPos;
  vec3 wn = normalize(vWNormal);
  vec2 mUV = wp.xz / uMaskSize + 0.5;
  vec4 mk = maskAt(mUV);
  // ground lane (the GPU cut, hold 16): the land use's bake goes out with the ground mask's own read
  vec4 luA = vec4(0.0), luB = vec4(0.0), luK = vec4(0.5); ivec2 luT = ivec2(0);
  if (uLandA.x > 0.001) lu_fetch(wp.xz, luA, luB, luK, luT);
  // (2026-10-07, Ironworks round 4) a works' floor: its zones' own ground kinds (slag, ballast, hardstanding, gravel)
  // under every texel of it — its lots, its roads, its pads and its banks alike (the bake's crop, read once; the village
  // mask's alpha is the wear, patchy, not the floor); 0 on every other map
  float gWorksFloor = 0.0;
  if (uLandE.w > 1.5) {
    int kc = int(luA.r * 255.0 + 0.5) & 31;
    gWorksFloor = (kc >= 15 && kc <= 16) || (kc >= 18 && kc <= 19) ? 1.0 : 0.0;
  }
  // map revival lane 2 (townPaving): the paved town rect reads as a textured road (after the two fetches above, which
  // go out together)
  gRoadTex = uRoadTex;
  if (uTownPave.z > 0.0) {
    vec2 townQ = abs(wp.xz - uTownPave.xy) - uTownPave.zw;
    gRoadTex = max(gRoadTex, 1.0 - smoothstep(0.0, 6.0, max(townQ.x, townQ.y)));
  }
  // vista pass (2026-09-19): the horizon ring's rim bands render with this material past the playable square,
  // where the clamped mask edge would drag any rim road, shoulder or town wear outward as a radial streak;
  // fade those channels to open ground there (the landform/marsh channel keeps its edge value)
  float edgeOut = max(abs(wp.x), abs(wp.z)) - 512.0;
  float outsideW = smoothstep(0.0, 36.0, edgeOut);
  // round 72b: past the square the ring's atlas relieves the slope the splat reads (rock breaks and the snow line
  // follow the striations), darkens the folds and lays the ridges' cast shadows; the atlas is neutral within 90 m of
  // the seam (the bake fades it there), so the seam row stays the terrain's own
  if (uRingDraw > 0.5 && uRingReliefAmp > 0.001 && edgeOut > 0.0) {
    // The coastal apron extends beyond the relief bake. Clamping its final row
    // extruded the same normal/AO texels into kilometre-long stripes. The beach
    // was also reading mountain relief after its geometry had become sea floor.
    float ringV = (length(wp.xz) - uRingReliefR.x) * uRingReliefR.y;
    float ringW = smoothstep(0.0, 40.0, edgeOut) * (1.0 - smoothstep(0.9, 1.0, ringV)) * uRingReliefAmp;
    if (uSea > 0.5 && uSeaOpeningCount > 0.5) ringW *= 1.0 - smoothstep(0.0, 0.25, outlandSeaWeight(wp.xz, edgeOut));
    vec4 ringRel = textureLod(uNrmM, vec2(atan(wp.z, wp.x) * 0.15915494309, ringV), 0.0);
    gRingGrad = (ringRel.xy * 2.0 - 1.0) * uRingReliefGrad * ringW
      * (1.0 - smoothstep(uRingReliefWall.x, uRingReliefWall.y, 1.0 - clamp(wn.y, 0.0, 1.0)));
    vec2 ringG0 = -wn.xz / max(wn.y, 0.05);
    wn = normalize(vec3(-(ringG0.x + gRingGrad.x), 1.0, -(ringG0.y + gRingGrad.y)));
    gRingAo = 1.0 - (1.0 - pow(ringRel.z, 1.4)) * 0.8 * ringW;
    gRingSun = 1.0 - (1.0 - ringRel.w) * 0.85 * ringW;
  }
  // Round 29 (owner 2026-09-20, "see where the texture just stops"): a road that reaches the playable edge runs on
  // into the ring on its clamped edge texels — a straight continuation of the carriageway and its shoulder — and
  // fades out between 24 and 96 m instead of ending dead on the seam; wear still fades with the 36 m ramp.
  // the map-borders lane (2026-10-03): the clamped texel no longer drags a road out (it bent every oblique road to the
  // perpendicular and left it in the ground 96 m out); a road leaving the square runs on across the ring from the exit
  // attribute (terrain.ts roadExits), with the square's own road law
  float outsideRoadW = smoothstep(0.0, 10.0, edgeOut);
  mk = vec4(mk.r * (1.0 - outsideRoadW), mk.g * (1.0 - outsideRoadW), mk.b, mk.a * (1.0 - outsideW));
  if (vRoadExit.y > 0.002) {
    float dE = abs(vRoadExit.x);
    // a road running out narrows to a track as it fades (to 45 % of its width), so it ends as a lane petering out at the
    // foot of the ranges or in the fields rather than as a full-width carriageway dimming away
    float wE = mix(0.45, 1.0, vRoadExit.y);
    mk.g = max(mk.g, max(0.0, 1.0 - dE / (12.0 * wE)) * vRoadExit.y);
    mk.r = max(mk.r, (1.0 - smoothstep(3.2 * wE, 4.6 * wE, dE)) * vRoadExit.y);
  }
  // round 40: past the square, inside a sea opening, the ring face is this map's water. It starts with the wetness
  // the square carries at its edge (the clamped texel — the bay may still be a turquoise shoal there) and deepens to
  // open sea over the next 320 m, so the seam has no step and the sea reads as a sea offshore.
  // round 47 (2026-09-23, owner: the shore met the border at a right angle): the bay's own contour (baked) rules the
  // first 120–360 m past the edge, the derived sector carries the open sea beyond it — the coast runs on as itself
  float outlandSea = 0.0;
  if (uSea > 0.5 && uSeaOpeningCount > 0.5 && edgeOut > 0.0) {
    outlandSea = outlandSeaWeight(wp.xz, edgeOut);
  }
  // round 47: on a sea map the ring's wetness past the edge IS the contour/sector — a land face beyond a wet edge
  // texel used to inherit the clamped mask's water and render as a dark wet slab (the coast's banks and headlands)
  if (uSea > 0.5 && uSeaOpeningCount > 0.5 && edgeOut > 0.0) mk.b += outlandSea * (1.0 - mk.b);
  else mk.b = max(mk.b, outlandSea * mix(mk.b, 1.0, smoothstep(0.0, 320.0, edgeOut)));
  // r6 terrain_environment: on landform-gated maps (desert) the mask B
  // channel carries the MESA/RIM weight instead of marsh/ice — decode it and
  // zero the marsh weight so none of the wet/ice paths fire on sand.
  float mkB = mk.b;
  float rockGate = 1.0;
  if (uRockGate > 0.5) {
    // Round 35 (owner 2026-09-21, "the sides of mountains in stuff like redrock divide … look so so bare"): past the
    // playable square the landform channel is its clamped edge texel, so a steep RING face on a landform-gated map
    // (Redrock, Titan, Skybridge, Caldera, the desert, Mars) rendered as a sand slip face — a dark, ripple-striated,
    // bare wall — instead of the bedded rock the same slope carries inside the square. Outside, the ring's own slope
    // supplies the landform weight: steep faces are mesa rock with their strata, floors stay sand.
    // Round 49 (owner audit 2026-09-23, Titan "smooth beige ridge faces without strata"): the band was fixed at
    // 0.22–0.48 (39°–59°), so a ring face of 35–50° stayed the wall-projected sand set — smooth beige, no beds. The
    // band is authored per map (splat.ringRockSlope); Titan's bedded walls start at ~34° and are rock by ~47°.
    mkB = max(mkB, smoothstep(uRingRock.x, uRingRock.y, 1.0 - clamp(wn.y, 0.0, 1.0)) * outsideW);
    // (ground lane, wave 65: the ring's ledges and crests high on its walls are the walls' caprock, not sand)
    gRingCap = smoothstep(uRingCap.x, uRingCap.y, wp.y) * outsideW;
    mkB = max(mkB, gRingCap);
    rockGate = smoothstep(0.10, 0.45, mkB);
    mkB = 0.0;
  }
  float camDist = distance(wp, cameraPosition);
  // FOV-aware detail distance: meters-per-pixel footprint normalized to the
  // 60-deg/1080p arcade view, so x8 sniper zoom re-resolves near-scale
  // detail instead of magnifying the blurred far variant (hud_ui r2).
  // min() keeps wide establishing shots byte-identical (footprint >= camDist
  // there); only narrow-FOV (zoomed) frames take the shorter effective
  // distance.
  float effDist = min(camDist, length(fwidth(wp.xz)) * 935.0);
  // terrain v2: the noise reads' level of detail — the major axis of the fragment's world footprint (a wall's vertical
  // footprint counts too: the wall projections read the same texture) in texels of the 256 px noise at scale 1
  gNoiseLog = log2(max(max(length(dFdx(wp)), length(dFdy(wp))) * 256.0, 1e-6));
  gFootM = exp2(gNoiseLog) / 256.0; // ground lane: the same footprint, in metres per pixel, for tileVis
  gDwX = dFdx(wp.xz); gDwY = dFdy(wp.xz); // ground lane (farmland): its axes, for stripeVis
  gFarVis = tileVis(18.0);
  float df = smoothstep(45.0, 160.0, effDist);
  if (uTerrainLite > 0.5) df = smoothstep(28.0, 56.0, effDist); // Ultra Low: one tap per sampling past 56 m
  // Round 35 (owner 2026-09-21, "stuff in background should never be flat"): a wall is seen face-on, so its texels
  // stay dense on screen far longer than a grazing floor's — the near variant holds twice as far on steep faces
  // (the fur-under-a-low-sun fix lives in gSplatSteepAtt, not here, and stays as it was).
  float steepFace = smoothstep(0.30, 0.55, 1.0 - clamp(wn.y, 0.0, 1.0));
  float farM = mix(smoothstep(90.0, 330.0, effDist), smoothstep(180.0, 660.0, effDist), steepFace);
  // Round 42 (AAA program checks 4 and 11, owner audit "shaded slopes go black" on Caldera / Skybridge / Mars): a
  // steep face turned away from the sun sees half the sky dome, yet the hemisphere light hands it a fixed preset
  // colour that never follows the rendered sky (Caldera's inner east wall measured 3 % of the sky's brightness).
  // Weight the faces that qualify here; the indirect-light hook below adds the sky's own colour to them.
  gWallSky = smoothstep(0.12, 0.50, 1.0 - clamp(wn.y, 0.0, 1.0)) * (1.0 - smoothstep(-0.08, 0.30, dot(wn, uSunDirW)));
  // ground lane (wave 85, Caldera's backlit rim): the volcanic slopes that face the sunlit ash floor — from ~14°, not only
  // the walls (the rim's 33° slope sat at the foot of the wall sky light's ramp) — turned from the sun
  gVolcShade = uReduxFold.w * smoothstep(0.03, 0.20, 1.0 - clamp(wn.y, 0.0, 1.0)) * (1.0 - smoothstep(-0.08, 0.30, dot(wn, uSunDirW)));
  // Resolve detail by screen footprint and distance everywhere. Forcing the
  // far variant on exterior floors exposed the square as a quality boundary.
  // detail fade: positive mip bias at range kills the single-frequency
  // speckle shimmer that anisotropic filtering keeps resolving
  float mipB = farM * 2.0;
  vec2 uv = wp.xz;
  float n1 = nz(uv, 0.0117, vec2(0.0)).r;
  float n1h = nz(uv, 0.047, vec2(0.0)).r; // high-freq edge breaker
  float n2 = nz(uv, 0.0031, vec2(0.41, 0.13)).g;
  // r6 DOMAIN WARP for every macro-variation threshold below: thresholding
  // the bilinear-filtered 256px noise texture directly bakes axis-aligned
  // staircase borders into the dirt/meadow patches (the checkerboard blotch
  // artifact at 10-40 m). Warping the sample coordinates by a smooth low-
  // frequency vector field makes every patch border organic. CPU twin:
  // sampleSplatNoise in this file MUST keep the same warp so vegetation
  // thinning stays aligned with the visible dirt.
  vec2 wOff = (nz(uv, 0.0009, vec2(0.53, 0.17)).rg - 0.5) * 48.0;
  vec2 uvW = uv + wOff;
  float n1w = nz(uvW, 0.0117, vec2(0.0)).r;
  float n2w = nz(uvW, 0.0031, vec2(0.41, 0.13)).g;
  // r8: rotation-blend mask for the anti-tiling ground samplers — the warped
  // ~10-20 m n1w patches are aperiodic at exactly the scale the detail tiles
  // repeat, so neither sampling's period can line up across more than a tile
  gTileMix = smoothstep(0.36, 0.64, n1w);
  if (uTerrainLite > 0.5) {
    // Ultra Low: each warped patch takes one of the two samplings whole (no second fetch in the crossovers), and the
    // layers read their means past ~150 m, the edge broken by the same patches so it never draws a ring
    gTileMix = step(0.5, gTileMix);
    gLiteMean = step(130.0 + 40.0 * n1w, effDist);
  }
  float slope = 1.0 - clamp(wn.y, 0.0, 1.0);
  // Ground lane (2026-10-03, wave 11, Sunscar Oasis from the air: "the mesa cliff faces in the background carry the same
  // horizontal sand-dune ripple texture as the desert floor"): on a sand map without the landform gate the ring's
  // normals lean to the sky, so its cliffs read as gentle sand and printed the planar ripple trains as horizontal
  // stripes. Past the edge the face's own slope decides there: a mesa wall is rock, its ripples and sand gone.
  vec3 faceNrmT = normalize(cross(dFdx(wp), dFdy(wp)));
  if (uRockGate < 0.5 && uRipple.z > 0.001 && uRipple.w < 0.5) slope = max(slope, (1.0 - abs(faceNrmT.y)) * outsideW);
  // distance-attenuated edge breaker: full crispness near the camera, eased
  // toward its mean at range so the road blend never shows dither stipple
  // at 50-100 m
  float n1hs = mix(n1h, 0.5, farM * 0.85);
  // road masks: crisp noise-broken compacted core + wider soft dirt shoulder
  // road pass 2026-09-12: G decodes to metres from the road centreline. The
  // compacted core ends on an analytic, noise-wobbled gauge; the twin wheel
  // lanes sit 1.55 m either side of the centre; the crown is the dusty strip
  // between them. Everything below that used to read the 2 m-texel Gaussian
  // lane bytes now reads these continuous profiles instead.
  float dRoad = (1.0 - mk.g) * 12.0;
  // (2026-10-05) a styled road net: the nearest path's surface, half-width and heading from the stack's road layer
  // (one exact texel a 2 m mask texel); a map without one reads nothing and keeps its own road
  // (gRoadTex was set after the paired fetches: the map's uRoadTex, or the paved town rect's; a styled path's own surface
  // takes its place on the path)
  float roadHalfW = 0.0;
  if (uRoadClass.z > 0.5 && dRoad < 11.9) {
    float rn = uRoadClass.x;
    ivec2 rt = clamp(ivec2(floor((wp.xz / 1024.0 + 0.5) * rn)), ivec2(0), ivec2(int(rn) - 1));
    vec4 rc = texelFetch(uMask, rt + ivec2(0, int(uRoadClass.y + 0.5)), 0);
    gRoadClass = floor(rc.r * 255.0 + 0.5);
    // (roads lane: a class the period catalogue gave a path carries bit 7 — the Low tier draws that path as the map's own)
    if (gRoadClass > 127.5) gRoadClass = uLandTier > 0.5 ? gRoadClass - 128.0 : 0.0;
    roadHalfW = floor(rc.g * 255.0 + 0.5) * 0.1;
    float rTurn = (rc.b * 65280.0 + rc.a * 255.0) * (6.2831853 / 65536.0);
    gRoadDir = vec2(cos(rTurn), sin(rTurn));
    if (gRoadClass > 0.5) gRoadTex = abs(gRoadClass - 4.0) < 0.5 ? 0.0 : 1.0; // (4 dirt; 5–7 clinker, concrete, brick)
  }
  // roads lane (2026-10-09): the road frame from the stack's frame layer — one exact texel a mask texel: the nearest line's
  // heading and its running length at the texel's centre, the pixel's own offset added along the heading (exact on a bend,
  // where dot(wp, heading) runs fast or backwards by |wp| / radius). Past the square's edge the clamped texel is no frame
  // (the tier, landUseTierOf: Low — the phones' default — reads no frame and keeps the old road and paving law)
  if (uRoadFrame.z > 0.5 && dRoad < 11.9 && outsideRoadW < 0.999 && uLandTier > 0.5) {
    float fn = uRoadFrame.x;
    ivec2 ft = clamp(ivec2(floor((wp.xz / 1024.0 + 0.5) * fn)), ivec2(0), ivec2(int(fn) - 1));
    vec4 fc = texelFetch(uMask, ft + ivec2(0, int(uRoadFrame.y + 0.5)), 0);
    float fTurn = (fc.b * 65280.0 + fc.a * 255.0) * (6.2831853 / 65536.0);
    gRoadAlong = vec2(cos(fTurn), sin(fTurn));
    vec2 fC = ((vec2(ft) + 0.5) / fn - 0.5) * 1024.0;
    float fArc = fc.r * 65280.0 + fc.g * 255.0;
    float fSide = fArc > 32767.5 ? -1.0 : 1.0;
    gRoadS = (fArc - (fSide < 0.0 ? 32768.0 : 0.0)) * (1.0 / 64.0) + dot(wp.xz - fC, gRoadAlong);
    float fDc = (1.0 - texelFetch(uMask, ft, 0).g) * 12.0;
    gRoadY = fSide * fDc + dot(wp.xz - fC, vec2(-gRoadAlong.y, gRoadAlong.x));
    // (the CPU twin, .qa-dev/frame-probe.mjs: within 2 m of a line a few centimetres off; a texel whose distance a pad's
    // stamp cleared, or whose nearest line is another road's at a junction, disagrees with the pixel's own distance)
    gRoadYOk = step(fDc, 11.9) * step(abs(abs(gRoadY) - dRoad), 1.2);
    gRoadFrameW = 1.0 - outsideRoadW;
  }
  float roadHalf = (roadHalfW > 0.05 ? roadHalfW : 3.85) + (n1hs - 0.5) * 1.1 + (n2 - 0.5) * 1.5;
  float roadCore = 1.0 - smoothstep(roadHalf - 0.55, roadHalf + 0.55, dRoad);
  float shoulder = smoothstep(0.04, 0.60, mk.r + (n1hs - 0.5) * 0.20);
  // Ground lane (wave 69, Frontier's establishing view: the dirt road read as "a perfectly regular diagonal stripe
  // texture with no clod variation or color break"): a country road's wheel tracks are not ruled — the lanes swing a
  // quarter metre either way along it, and they come and go: deep and dark down one stretch, nearly gone on a hard dry
  // one (a 100–300 m field), never two unbroken lines from one end of the map to the other
  // (roads lane, 2026-10-09: the swing reads field b at a 250 m tile — features past 16 m. n1's field a carries half its
  // power at metre scale, which the soft lanes hid and the crisp grooves below drew as a wriggle)
  // (a map on the old road law — uRoadSurf.x 0, the owner's protected maps — keeps the old swing exactly)
  // (roads lane R1 cost, 2026-10-10: the swing reads n2 — the slow field already sampled, features past ~20 m — not a tap of its own)
  float laneWob = uRoadSurf.x > 0.0 && uLandTier > 0.5 ? (n2 - 0.5) * 0.55 : (n1 - 0.5) * 0.55;
  float laneD = (dRoad - 1.55 - laneWob) * uLaneK;
  // uLaneK == 0 marks a coarse (4 m) mask: one bead-free compaction plateau.
  float lane = uLaneK > 0.0 ? exp(-laneD * laneD) : 1.0 - smoothstep(2.6, 3.6, dRoad);
  float rutAmp = (0.22 + 0.78 * smoothstep(0.28, 0.70, n2 * 0.55 + n1 * 0.45)) * (0.72 + 0.28 * n1hs);
  float rut = lane * roadCore * rutAmp;
  float crown = (1.0 - smoothstep(0.0, 1.25, dRoad)) * roadCore;
  // r7: the road mask is an XZ projection — where a road runs along a mesa
  // rim it painted its compacted-earth tint DOWN the cliff face below as a
  // vertical light streak; no road holds on a >30-deg face
  {
    float notCliff = 1.0 - smoothstep(0.28, 0.45, slope);
    roadCore *= notCliff; shoulder *= notCliff; rut *= notCliff;
  }
  // Ground lane (2026-10-03, the gauntlet: "roads are flat painted strips of constant width with hard edges: no verges,
  // ruts, mud, puddles or broken edges"). Where its texels can be seen, a country road's edge wanders by the metre — the
  // turf bites into it in tongues, the wheels spill past it — and it is a sharper line than the 1.1 m feather the gauge
  // keeps at range; the trodden verge beside it ends on a ragged line of its own. Paved streets keep their kerb law.
  float roadVis = tileVis(2.6) * (1.0 - gRoadTex);
  vec2 roadBite = nzq(uv, 0.38, vec2(0.17, 0.53)) - 0.5; // a 2.6 m tile of 0.3–0.7 m tongues
  float roadHalfB = roadHalf + roadBite.x * 1.7 * roadVis;
  if (roadVis > 0.002) {
    float notCliffB = 1.0 - smoothstep(0.28, 0.45, slope);
    float featherB = mix(0.55, 0.22, roadVis);
    float coreB = (1.0 - smoothstep(roadHalfB - featherB, roadHalfB + featherB, dRoad)) * notCliffB;
    roadCore = mix(roadCore, coreB, roadVis);
    rut = lane * roadCore * rutAmp;
    crown = (1.0 - smoothstep(0.0, 1.25, dRoad)) * roadCore;
    float vergeOut = roadHalfB + 1.3 + roadBite.y * 2.2;
    float vergeB = (1.0 - smoothstep(vergeOut - 0.45, vergeOut + 0.45, dRoad)) * (0.55 + 0.45 * smoothstep(0.30, 0.70, n1h))
      * notCliffB;
    shoulder = mix(shoulder, max(roadCore, vergeB), roadVis * smoothstep(0.02, 0.10, mk.g));
  }
  // dirt patches: noise-broken threshold => small worn patches with ragged
  // edges instead of giant airbrushed smears. r6: warped samples + slightly
  // softer band — the hard 0.62-0.78 step on unwarped texels was the
  // axis-aligned checkerboard tell beside the player tank
  // r4 terrain_environment: worn band widened (0.60-0.82 -> 0.55-0.80) and
  // weight 0.62 -> 0.74 — the gameplay-camera near field read as one uniform
  // green noise carpet with "no macro albedo variation" (critique); more
  // visible dirt/dry-patch breakup is the cheapest macro signal at 5-60 m
  // r7: 0.74 -> 0.84 — bare-dirt splats must read as real ground breakup
  // between the road decals (ground-cover critique), not a faint stain
  float worn = smoothstep(0.55, 0.80, n2w + (n1w - 0.5) * 0.45);
  // Ground lane (2026-10-03, the gauntlet: the winter snowfield "marked with swirly brown smudge decals"): snow lies thin
  // and blows off where the wind scours it — the crests — not in patches across the flats, and what shows through is the
  // dead sward, not mud (the tint is laid on the D sample below). On a snow map the worn field opens only over a crest.
  if (uReduxD.y > 1.5) worn *= smoothstep(0.10, 0.50, -vFold) * 0.85;
  // Coastal D doubles as pale beach sand: inland worn turf uses less of it.
  // Keep road/town coverage independent and raw worn aligned with grass scatter.
  // map pass 2026-09-12: uShoulderDirt scales the bare shoulder so snow passes
  // keep white verges beside a packed road instead of a 10 m mud slash.
  // Ground lane (wave 71, every grass view: "bare, blurry soil between tufts … the sward isn't reaching it"): a
  // meadow's worn patch is grazed turf — shorter, yellowed — and its soil shows only at the trodden core: the dirt layer
  // takes the core, the turf's tone the rim (grazeT, laid on the base tile below; the grass tiers thin over the whole
  // patch). The arid maps' sand patches and the snow maps' scoured crests keep the whole patch.
  float wornCore = (uSandMacro > 0.001 || uReduxD.y > 1.5) ? worn : smoothstep(0.78, 1.0, n2w + (n1w - 0.5) * 0.45);
  float grazeT = worn - wornCore;
  // Ground lane (2026-10-07, wave 182's Frosthollow bird view: "dark untextured rectangles" — the two 56 m graded
  // hardstands the zone discs sit on): a hardstand is stamped as the carriageway's full coverage (R) with no centreline
  // near it (G 0, hardstandSurface.ts), so the whole pad was shoulder and none of it road — the dirt layer laid bare
  // over 56 m, which a snow map's wear lets through as bare ground. A pad is graded road ground: the carriageway's own
  // packed surface (dW below: the map's packed earth, or on a snow map packed, trodden snow) with no wheel lanes, ruts
  // or crown (they follow a centreline), and its feather the ground around it — the shoulder's dirt stands down over the
  // whole pad (a ring of bare ground outlined it). A paved map's pads stay paved; a road crossing a pad keeps its own
  // paint (its centreline's G)
  float padK = (1.0 - smoothstep(0.05, 0.25, mk.g)) * (1.0 - step(0.5, gRoadTex));
  float apronK = smoothstep(0.50, 0.90, mk.r) * padK;
  float apronRim = smoothstep(0.04, 0.50, mk.r) * padK;
  // (2026-10-07, wave 235's Monsoon chase: "a flat, uniform brown dirt plane … cut by a ruler-straight edge against a flat
  // green strip"; Whiteout's "no … tracks") a pad's edge is broken into the turf in tongues within its feather (the
  // stamp's own spill already wanders 0–4 m out), and the pad is worked ground: the tracks of the vehicles that formed up
  // on it — pairs of ruts 0.6 m wide, 2.9 m apart, along two families of gently curving lines that come and go across it.
  // Its ruts are the road's ruts: darkened as a road's wheel lanes are, puddled on a wet map, slush on a snow map
  float apronN = nz(uv, 0.21, vec2(0.13, 0.71)).r * 0.6 + n1h * 0.4;
  apronK = smoothstep(0.30, 0.85, mk.r + (apronN - 0.5) * 0.60 * tileVis(4.8)) * padK; // (into the stamp's spill: its tongues)
  float padRut = 0.0;
  vec2 padRutN = vec2(0.0);
  if (apronK > 0.003) {
    // (2026-10-12, the live pads drew topographic rings — Frontier's square, the media's round 14: "dark contour-line
    // rings, like a topographic map"): each family's direction is fixed. A direction that varied with position, projected
    // from the world origin (q below), made the lines follow the direction field's own isolines wherever |wp| times its
    // gradient outgrew the lines' spacing: concentric rings, densest on the pads far from the origin. The noise warp of q
    // alone bends the ruts into gently curving tracks.
    // (2026-10-12, R1b: on 219 the pads drew a polygonal crack net of dark veins — Verdant's two pads at 6 m — not tracks:
    // the warp read the noise texture's fine detail, ±2.5 m at a few metres' scale, so each rut pair wandered and branched
    // into its neighbours; a smooth shared bend then made a regular woven grid, a tiled floor) a yard is packed ground with
    // a few vehicle tracks on it. Each family is cut into lanes about ten metres wide; under half the lanes carry a track,
    // each track a pair of ruts 2.9 m apart that meanders on its own long bends (a hash of its lane) and comes and goes
    // in the presence patches, so the tracks cross at random, never as a lattice. The darkening and the groove are light.
    float th = 0.6;
    float rutVis = smoothstep(0.12, 0.40, 0.30 / max(gFootM, 1e-3)); // gone as the footprint outgrows a rut
    for (int k = 0; k < 2; k++) {
      float t = th + float(k) * 1.15;
      vec2 dP = vec2(-sin(t), cos(t)); // across the family's lanes
      float al = dot(wp.xz, vec2(cos(t), sin(t))); // along them
      float per = 9.0 + 2.0 * float(k); // a lane's width (m)
      float q0 = dot(wp.xz, dP);
      float lane = floor(q0 / per);
      float h1 = fract(sin(lane * 12.9898 + float(k) * 78.233) * 43758.5453);
      float h2 = fract(sin(lane * 39.3468 + float(k) * 11.135) * 24634.6345);
      float bend = 1.1 * sin(al / (18.0 + 14.0 * h2) + 6.2832 * h2) + 0.5 * sin(al / (7.0 + 5.0 * h1) + 6.2832 * h1);
      float f = q0 - (lane + 0.5) * per - bend; // across the lane from its track's centre line (|bend| < 1.6 m: in lane)
      float r1 = (f + 1.45) / 0.30, r2 = (f - 1.45) / 0.30;
      float pres = step(0.55, h1) * smoothstep(0.38, 0.62, nz(uv, 0.043, vec2(0.11 + float(k) * 0.37, 0.83)).r) * rutVis;
      float e1 = exp(-r1 * r1), e2 = exp(-r2 * r2);
      padRut = max(padRut, (e1 + e2) * pres);
      padRutN += dP * (r1 * e1 + r2 * e2) * pres;
    }
    padRut *= apronK;
    padRutN *= apronK;
    rut = max(rut, padRut * rutAmp * 1.2);
  }
  float fD = clamp(max(wornCore * uWornDirtStrength, max(shoulder * uShoulderDirt * (1.0 - apronRim), mk.a * uTownWear * (0.35 + 0.65 * n1))), 0.0, 1.0);
  // ground lane (2026-10-07, wave 251's Orchard bird: "the Chouf in summer isn't uniformly green") a terrace map's dry
  // ground: on the terraces' treads, between the olives, the soil lies bare and stony in patches, and on the valley's
  // steeper slopes (~15-35 deg) the turf thins to dry, stony ground in places — the D layer, the map's own dry stony soil
  // (its palette row); every map without terrace zones as it was
  if (uTerraceParam.x > 0.5) {
    float dryN = nzq(uvW, 0.045, vec2(0.71, 0.33)).x * 0.7 + n1h * 0.3; // ~22 m patches, ragged at the ~5 m scale
    float treadW = terraceZoneW(wp.xz) * (1.0 - smoothstep(uTerraceParam.z, uTerraceParam.w, slope)) * (1.0 - roadCore);
    float steepDry = smoothstep(0.06, 0.18, slope) * (1.0 - smoothstep(0.30, 0.42, slope)) * (1.0 - roadCore);
    fD = max(fD, max(treadW * smoothstep(0.50, 0.72, dryN) * 0.80, steepDry * smoothstep(0.44, 0.70, dryN) * 0.70));
  }
  float fM = mkB;
  // marsh/ice sheets only live on near-flat ground: without this the graded
  // banks around a frozen lake inherit the sheet's glossy blue ice response
  // and read as icy walls — anything steeper than ~10 deg is snow bank
  // Liquid water follows its authored contour even when a cliff's smooth
  // vertex normals lean across the submerged bed. The legacy slope gate
  // otherwise paints triangular grass patches through the transparent sea.
  fM *= mix(1.0 - smoothstep(0.03, 0.08, slope), 1.0, uSea);
  // >>> maps r1 (ADDITIVE, uSea-gated — uSea is 0 on every pre-existing map,
  // so fMs == fM and everything below is bit-identical there). Open-water
  // mode splits fM's wide shore ramp into: a bare sand/mud apron (seaSand,
  // fed from the D layer), a surf waterline, and the open-water weight fMs.
  gSeaFoam = 0.0;
  float fMs = fM;
  float seaSand = 0.0;
  if (uSea > 0.5) {
    fMs = smoothstep(uSeaRamp.x, uSeaRamp.y, fM);
    seaSand = smoothstep(0.02, uSeaRamp.x, fM) * (1.0 - fMs);
  }
  // <<< maps r1 ---------------------------------------------------------------
  // r6 terrain_environment LANDFORM ROCK GATE (rockGate, decoded above): with
  // uRockGate on (desert), the slope-driven rock/sandstone takeover only
  // fires where the mask-B landform weight says the terrain IS mesa/rim rock.
  // Slope alone cannot tell a mesa wall from a dune slip face, so every steep
  // DUNE face used to inherit the BEDDED sandstone layer and print horizontal
  // terracing — the critique's "heightmap quantization" bands on the dunes.
  // Dunes now stay sand at any slope (the steep-sand ripple/grain pass below
  // carries their detail).
  // r5: breakup widened 0.07 -> 0.16 — the moderate-slope band used to hold
  // 30-60% rock alpha EVERYWHERE, dusting whole hill flanks with uniform
  // speckle fur; with stronger noise the same band resolves into distinct
  // rock outcrop patches separated by clean ground
  // Round 45 (AAA checks 3/15, owner audit "monsoon: smooth bare brown mound at the SW corner"): a wet tropical hill
  // keeps its turf to far steeper slopes than a temperate one; the map's hold shifts every slope threshold below.
  // the map-borders lane (2026-10-03, gauntlet wave 1: "a purple ground splotch", the before frames' "blue-grey patch
  // read as a frozen pond"): round the playable edge the faces of 20-35 degrees are the rim's remnants and small banks,
  // not cliffs — a rock patch on them reads as a stain, so there the turf holds to ~35 degrees; real walls stay rock
  float rimBandR = max(abs(wp.x), abs(wp.z));
  float rimBandW = smoothstep(415.0, 445.0, rimBandR) * (1.0 - smoothstep(650.0, 800.0, rimBandR));
  float slopeR = slope - uSlopeGrassHold - 0.085 * rimBandW;
  float fR = smoothstep(0.095, 0.235, slopeR + (n1 - 0.5) * 0.16) * rockGate;
  // rock takeover on steep faces: cliff walls and cut banks always read as
  // rock. r3: WIDE, noise-dithered band — the old razor 0.32-0.50 threshold
  // cut giant hard-edged maroon swaths diagonally across the dunes; the low-
  // freq n1 term wanders the boundary while n1hs keeps near-field raggedness
  fR = max(fR, smoothstep(0.28, 0.58, slopeR + (n1 - 0.5) * 0.10 + (n1hs - 0.5) * 0.08) * rockGate);
  // ...except inside marsh/ice sheet margins: lake banks are snow/soil
  // slumps, and the pale winter rock on them read as a glassy blue cliff
  // wall ringing the frozen lake
  fR *= 1.0 - mkB * 0.85;
  // r6: any face steep enough for the wall-plane projection below is FULLY
  // rock — partial-fR bands left the planar-projected sand layer showing
  // through mid-flank, and its UV stretch was the residual melted-wax smear
  // r8: 0.18-0.40 -> 0.14-0.34 (with the matching steepW change below) — the
  // 15-30 deg mesa flank band still held planar XZ sand UVs and its texture
  // stretched downslope as taffy; wall projection now owns faces from ~28 deg
  // r4 terrain_environment: 0.14-0.34 -> 0.20-0.42 — at 0.14 every moderate
  // DUNE flank flipped to the banded sandstone layer and carried its beds as
  // "pink contour marbling on sand" (desert critique). Rock now takes over
  // from ~37 deg; the 30-37 deg band stays sand (ripples own it).
  fR = max(fR, smoothstep(0.20, 0.42, slopeR) * (1.0 - mkB * 0.85) * 0.95 * rockGate);
  // (the Redrock lane, round 11, the gauntlet's wave 282: the talus "a painted triangle laid on the wall with a seam where
  // it meets the sand" — on a jebel-face map the talus band under the walls, below 13-20 m, is sand drifted between its
  // blocks: the rock gives way to sand in ragged patches 4-20 m across, so the rock's edge wanders up and down the slope)
  if (uJebelFace.x > 0.0) {
    float talusBand = smoothstep(0.16, 0.26, slopeR) * (1.0 - smoothstep(0.40, 0.55, slopeR)) * (1.0 - smoothstep(13.0, 20.0, wp.y));
    float drift = nz(wp.xz, 0.11, vec2(0.27, 0.61)).b * 0.6 + n1h * 0.4;
    fR *= 1.0 - talusBand * (1.0 - smoothstep(0.38, 0.62, drift)) * 0.85;
  }
  // ground lane (wave 65): the caprock is rock whatever its slope — its ledges and tops — a little sand in its hollows
  fR = max(fR, gRingCap * rockGate * (0.72 + 0.28 * smoothstep(0.30, 0.70, n1h)));
  // the Redrock lane: the square's own caprock (splat.caprockY) — the jebels' and domes' tops are bare rock, not sand
  // (past the square too: the canyon's heads and plateau are the same massifs — their ring rows took sand on every
  // facet flatter than the rock band, a patchwork of triangles on the north head)
  // (round 9, the gauntlet: "sand caked on their tops like icing": with the jebel faces on, bare rock in the hollows too)
  if (uCaprockY.x < 1e8) fR = max(fR, smoothstep(uCaprockY.x, uCaprockY.y, wp.y) * rockGate * (1.0 - roadCore)
    * mix(0.72 + 0.28 * smoothstep(0.30, 0.70, n1h), 1.0, uJebelFace.x));
  // triplanar side projection on steep faces: planar XZ UVs smear vertically
  // down cliff walls (the classic heightmap-stretch tell on the mesa cliffs)
  // — resample the rock layer in the wall's own plane and take it over as
  // the slope rises, so cliffs read as stratified rock instead of dragged
  // paint
  float steepW = smoothstep(0.20, 0.42, slope) * (1.0 - mkB * 0.85) * rockGate; // r4: tracks the fR band (marbling fix); r6: landform-gated
  // Ground lane (2026-10-03, the gauntlet: Saltwind's road cut read as "a drainage ditch filled with a flat, unlit
  // blue-grey plane", Cinder Junction's hill as "white blobs and smears", rock as "hard-edged decal patches"). On the
  // vegetated battlefields a steep face beside a road or inside a village is an earthwork — the cut and fill banks the
  // grading left, a yard's terrace — dug soil the turf takes back within a season, never bedrock: only a true cliff
  // (past ~60°) keeps its rock there. Elsewhere the turf holds the moderate slopes (to ~45°) outside the outcrops'
  // own patches, so rock breaks the sod in places instead of printing one slope band over every hill flank. What the
  // earthworks lose to soil is laid back below as a patchy bank of the D layer (bankSoil).
  float bankSoil = 0.0;
  if (uReduxD.y < 0.5 && uRockGate < 0.5) {
    float earthwork = max(smoothstep(0.02, 0.14, mk.g), smoothstep(0.10, 0.35, mk.a)) * (1.0 - smoothstep(0.44, 0.60, slope));
    // (wave 21, Sonnet on the coastal and Verdant chase: "grey rock outcrops with hard unblended edges on green
    // hillsides") a vegetated hill's sod holds its moderate slopes: an outcrop patch shows rock only where the patch is
    // strong (half as many patches), the rock breaks through the turf there in a ragged partial cover rather than one
    // solid grey decal, and a fringe of bare soil and scree rings it into the sward (the bank's D layer, below)
    float outN = nzq(uvW, 0.0093, vec2(0.21, 0.67)).x + (n1h - 0.5) * 0.22;
    float outcrop = smoothstep(0.50, 0.80, outN) * (0.40 + 0.60 * smoothstep(0.35, 0.70, n1hs));
    float moderate = 1.0 - smoothstep(0.24, 0.38, slopeR);
    float held = mix(1.0, outcrop, moderate);
    float rockKeep = (1.0 - earthwork) * held;
    float fringe = moderate * smoothstep(0.38, 0.58, outN) * (1.0 - outcrop) * 0.55;
    bankSoil = max(fR, steepW) * max(earthwork, fringe) * (0.30 + 0.50 * smoothstep(0.35, 0.75, n1h * 0.6 + n1 * 0.4));
    fR *= rockKeep;
    steepW *= rockKeep;
  }
  // the map-revival lane (2026-10-05, Orchard Valley's terraces T2): a terrace zone's risers are its dry-stone walls — the
  // faces the steps stand steeper than the benches (applyTerraces) take the rock layer whatever the turf's hold, the
  // benches keep their ground; the carriageways stay road
  if (uTerraceParam.x > 0.5) {
    gRiserW = terraceZoneW(wp.xz) * (1.0 - roadCore) * smoothstep(uTerraceParam.z, uTerraceParam.w, slope);
    fR = max(fR, gRiserW);
  }
  // Ground lane (2026-10-03, Caldera's gauntlet: the lava shelves' fronts "read as long dark trenches"): on a volcanic
  // basin (groundRedux VOLCANIC) a lava flow — the landform channel, the maps lane's flowCover in the mask — is basalt
  // over its whole surface, its top, levees and front alike, not only where it is steep
  if (uReduxFold.w > 0.001 && uRockGate > 0.5) fR = max(fR, rockGate * uReduxFold.w * (1.0 - roadCore));
  // Ground lane (2026-10-06, Ironworks round 3): on a works' ground (uLandE.w 2) a slag landform — the tips and the
  // banks the rock gate reads (landformRock) — is slag over its whole surface, its gentle top and flanks as well as its
  // faces: the works' lots, which now run up the ore berms to ~40°, stop at the slag (every other map as it was)
  if (uLandE.w > 1.5 && uRockGate > 0.5) fR = max(fR, rockGate * (1.0 - roadCore));
  // (2026-10-07, Ironworks round 4, wave 223: "the highline banks are pale, snow-like mounds" — a hardstand's bank and the
  // high-line's berm are graded ground, not a slag landform, so they drew the map's pale grass and dirt) inside a works'
  // floor (its village mask) a bank past the lots' ~40° is tipped slag too, from where the lots end (the same band)
  if (uLandE.w > 1.5) fR = max(fR, smoothstep(0.22, 0.40, slope) * gWorksFloor * (1.0 - roadCore));
  // r7: SHARPENED AXIS TRIPLANAR replaces the r6 tangent projection. The
  // tangent frame was derived from the interpolated normal, so on undulating
  // walls it rotated per-fragment and the sample coordinate wandered — the
  // melted-taffy smear. Two fixed world-axis projections keep every texel
  // anchored in world space; pow(|n|,6) weights keep the crossover band on
  // diagonal faces narrow enough to be invisible on self-similar rock.
  {
    float wSx = pow(abs(wn.x) + 1e-5, 6.0);
    float wSz = pow(abs(wn.z) + 1e-5, 6.0);
    gWallW = wSz / (wSx + wSz);
    gWallSigns = sign(wn.xz);
    gWallUVx = vec2(wp.z * sign(wn.x), -wp.y);
    gWallUVz = vec2(-wp.x * sign(wn.z), -wp.y);
    // r8 per-cliff bed de-sync: the sandstone layer's bed sequence repeats
    // every ~6.5 m of altitude and every face at the same world height showed
    // the SAME stripes ("uniform synthetic strata on every cliff"). A slow
    // world-XZ field (constant down a vertical column, drifting along the
    // wall run) offsets the V coordinate and stretches bed thickness ±13%
    // per cliff, so bed sequences undulate and never sync between faces.
    float cliffJ = nz(wp.xz, 0.0013, vec2(0.57, 0.23)).g;
    float cliffJ2 = nz(wp.xz, 0.0047, vec2(0.91, 0.13)).g;
    float wallVScale = 0.87 + cliffJ * 0.26;
    float wallVOff = cliffJ * 9.7 + cliffJ2 * 2.3;
    // Ground lane (2026-10-03, Redrock's inselbergs "like extruded clay"): the beds wander along the wall (±1.6 m over
    // ~50 m, ±0.55 m over ~17 m) and swell and thin by region (±18 %), so no wall prints one level ladder
    // (2026-10-06, Titan's zigzag strata: the noise texture's r field carries half its power at 2–8 texels, so the wander's
    // second term (r at 0.0588) drew ±0.55 m teeth every metre or two along every bed, and cliffJ2's r and the swell's
    // the same at their scales; the slow fields read g — its power sits past 16 texels — at the scales the line above names.
    // And the thickness stretch multiplied the ABSOLUTE height: v = −y · k(x, z) sheared every wall read by y · ∇k, about 2
    // at 50 m and 11 at 250 m (the skies lane's emulation) — the beds sawn into slivers and the noise read under its mip.
    // The stretch now lives on a periodic band of the height, zero mean over 48 m: bed sets thicken and thin up a wall and
    // the shear stays under 7.6 m · ∇k anywhere)
    gBedWob = (nz(wp.xz, 0.0050, vec2(0.37, 0.83)).g - 0.5) * 3.2 + (nz(wp.xz, 0.0147, vec2(0.71, 0.19)).g - 0.5) * 1.1;
    float bedSwell = 1.0 + 0.36 * (nz(wp.xz, 0.0031, vec2(0.17, 0.53)).g - 0.5);
    // Skies lane (2026-10-06, the gauntlet's waves 127 and 128: Glacier's and Frosthollow's ring faces "a featureless,
    // vertically smeared grey sheet"): the stretch and the swell multiply the ABSOLUTE height, so their gradients along
    // the wall shear its v by the height itself — about 2 m of v per metre along the wall at 50 m up, 7 at 150 m, 11 at
    // 250 m; the snow maps' steep ring faces stand 50–390 m up, every wall projection there squeezed into vertical slivers.
    // Their walls carry no strata: a snow map keeps the per-cliff offset and the beds' wander and no stretch.
    if (uReduxD.y > 1.5) { wallVScale = 1.0; bedSwell = 1.0; }
    float wallV = wp.y + (wallVScale * bedSwell - 1.0) * 7.6394 * sin((wp.y + wallVOff) * 0.13090);
    gWallUVx.y = -wallV + wallVOff + gBedWob;
    gWallUVz.y = -wallV + wallVOff + gBedWob;
    gCliffJ = cliffJ;
  }
  // r5 terrain_environment: TRUE TRIPLANAR for the GROUND layers, decoupled
  // from the rock takeover. The 24-45 deg dune/mesa-flank band stayed sand
  // (fR/steepW only start at ~37 deg) but kept PLANAR XZ UVs — the 16x aniso
  // sampler dutifully resolved the 1/cos-stretched texels into long downslope
  // strands: the "vertical corduroy" striations on every desert dune face
  // (top critique item). From ~28 deg the base layer re-samples in the two
  // fixed wall planes (same texture, world-anchored), so steep sand reads as
  // bedded sand instead of dragged paint. MATERIAL choice keeps its own
  // thresholds; only the PROJECTION switches early.
  float triW = smoothstep(0.12, 0.30, slope);
  float projW = max(steepW, triW); // gate for every planar-projected extra
  // dirt patches are an XZ-projected field — on slopes they compressed into
  // downslope smears ("dirt/grime streaks" critique); steep faces run clean.
  // Round 47 (2026-09-23, owner: Sirocco/Sunscar "ground patterns too black"): the 30 % residue left on steep faces
  // was the darker worn-sand D set drawn along the contour lines of every ring face — the layer-flag probe showed the
  // dark swirls as the D mask's blend zones. Steep faces now run fully clean; flats keep their patches.
  fD *= 1.0 - triW;
  // Round 47 (2026-09-23, owner: Sirocco/Sunscar "the squigglies on the ground are so black"): on the arid maps the
  // darker worn-sand D set is XZ-projected, so on a dune face its 85 m patches foreshorten into black contour
  // lines. Arid maps (uSandMacro > 0) keep D on the floor only: it fades from ~9° and is gone by ~28°.
  if (uSandMacro > 0.001) fD *= 1.0 - smoothstep(0.012, 0.12, slope);
  // round 73: the scree band — where a map authors it, the D layer (dirt, scree) runs in a noise-broken band on the
  // 12°–30° slopes under the rock take-over, so a snowfield or a meadow meets its cliffs through a talus apron and
  // not on one smoothstep line; then the dirt border itself is a height-and-noise transition (reduxHeightMix)
  float scree = uReduxA.z * smoothstep(0.10, 0.20, slopeR + (n1h - 0.5) * 0.10) * (1.0 - smoothstep(0.32, 0.46, slopeR))
    * (1.0 - mkB * 0.85) * rockGate;
  fD = max(fD, scree * (0.55 + 0.45 * n1hs));
  // Terrain v2 (2026-10-01, the cost pass): coverage-gated sampling. Every coverage weight is known here (the height
  // transitions below keep a weight of 0 at 0 and of 1 at 1), so a layer is fetched only when it shows: the base tile
  // where the dirt, sand, water, rock and wall layers above it leave any of it, the dirt only on worn ground, the water
  // layer only on wet ground, the rock only on rock. The old order sampled all four layers, twice each (albedo and
  // normal), at every fragment and multiplied most of them by zero. Past the far band (farM ~ 1) the layers' detail
  // normals are not fetched at all — at a quarter metre a texel they are sub-pixel there, the geometric normal and the
  // coarse relief terms below carry the shading (SPLAT_NORMAL_FRAG had already faded them to a third).
  bool nrmOn = farM < 0.98;
  if (uTerrainLite > 0.5 && effDist > 40.0) nrmOn = false; // Ultra Low: detail normals within 40 m only
  float keepS = 1.0 - steepW;                      // what the steep wall projection leaves of everything below it
  float keepR = keepS * (1.0 - fR);                 // ... and the rock above the water and the soil
  float keepM = keepR * (1.0 - fMs);
  float covG = keepM * (1.0 - seaSand) * (1.0 - fD); // the base tile's share of the final albedo
  vec4 a = uMeanG; // a skipped base tile reads as its own mean (any residual share neutral, the height transition flat)
  vec4 n = NRM_MEAN;
  if (covG > 0.002) {
    a = groundSamp(uAlbG, uMeanG, uv * 0.240, df, mipB);
    if (nrmOn) n = groundNrm(uNrmG, uv * 0.240, df, mipB);
    // r5 anti-tiling: the ground texture's clump pattern repeats at ONE fixed
    // world scale, so every distance ring shows same-size dark blobs — the
    // "camo carpet" read. Re-sample the same layer at a ~2.3x coarser scale and
    // blend it in over ~35 m noise patches: the characteristic pattern scale
    // now wanders across the map instead of stamping uniformly.
    float scMix = smoothstep(0.40, 0.78, nz(uvW, 0.0071, vec2(0.23, 0.51)).g) * (1.0 - uTerrainLite);
    if (scMix > 0.003) {
      a = mix(a, groundSamp(uAlbG, uMeanG, uv * 0.1043, df, mipB), scMix * 0.7);
      if (nrmOn) n = mix(n, groundNrm(uNrmG, uv * 0.1043, df, mipB), scMix * 0.7);
    }
    if (triW > 0.003) {
      a = mix(a, wallSamp(uAlbG, uMeanG, 0.240, df, mipB), triW);
      if (nrmOn) n = mix(n, wallNrm(uNrmG, 0.240, df, mipB), triW);
    }
    // the worn patch's rim: grazed turf, its green yellowed and a shade lighter (cropped short to the light)
    // (wave 88: the ground between the grass "a pale sandy grey-beige, neither Prokhorovka's black chernozem nor Hesse's
    // brown loam") and the place's soil showing through the cropped sward — four tenths of it, its hue a third greyed
    if (grazeT > 0.003) {
      vec3 grazeSoil = uMeanD.rgb * uSoilTint;
      grazeSoil = mix(grazeSoil, vec3(reduxLuma(grazeSoil)), 0.33);
      a.rgb = mix(a.rgb, mix(a.rgb * vec3(1.14, 1.05, 0.76), grazeSoil, 0.40), grazeT * 0.60 * (1.0 - shoulder) * (1.0 - triW));
    }
  }
  // round 73: the base layer's relief against its tile mean, and the transition strength — full inside
  // the near variant, gone with the far one, off the wall projections whose UVs are not the planar tiles'
  float hK = uReduxA.x * 2.5 * (1.0 - farM) * (1.0 - projW);
  float hBase = 0.0;
  if (hK > 0.001) hBase = reduxLuma(a.rgb) - reduxLuma(uMeanG.rgb);
  // Ground lane (2026-10-03, the coordinator from Glacier Pass and the gauntlet's wave 4 on Winter: "brown swirled
  // smears with a combed brush-stroke pattern"): on a snow map, wear — a yard, a verge, a scoured crest — is snow
  // trampled and compacted, grey-white, slushy in its hollows, not bare soil; the ground shows through only where the
  // wear is strong, and sooner on a slope turned to the sun
  if (uReduxD.y > 1.5 && fD > 0.002) {
    float slush = smoothstep(0.55, 0.82, n1h * 0.6 + n1 * 0.4) * smoothstep(0.0, 0.4, vFold + 0.1);
    vec3 trampled = a.rgb * vec3(0.80, 0.81, 0.84) * (0.93 + 0.10 * n1h);
    trampled = mix(trampled, a.rgb * vec3(0.58, 0.60, 0.63), slush * 0.6);
    a.rgb = mix(a.rgb, trampled, min(1.0, fD * 1.4));
    float sunSide = smoothstep(0.15, 0.65, dot(wn, uSunDirW));
    fD = smoothstep(0.70, 0.95, fD) * mix(0.45, 1.0, sunSide);
  }
  // ground lane (2026-10-08, the gauntlet's wave 260 on Cinder Junction's yard: "a dead-flat plane of dark mulch with
  // evenly spaced identical grass blades" — the dirt photo's forest litter, its twigs and leaf, on a rail yard): a yard's
  // floor is cinder, the engines' ash and clinker spread and trodden, in its own patches — coal dust black where the coal
  // was handled, the spent ash a paler grey where it lay and dried, rust off the scrap and the brake blocks — with oil
  // where the engines stood, and its clinker near the camera (the works' slag grain). The yard is the village mask's on a
  // map whose ground profile floors it so (groundRedux.ts cinderYard); 0 everywhere else, and the block is skipped.
  float yardW = uYardCinder * smoothstep(0.10, 0.55, mk.a);
  // (2026-10-11, the map-revival lane; gauntlet wave 396b: the floor "still soft mottled brown dirt with moss patches ...
  // not black cinder and coal dust with spillage and trodden paths") the yard floored in cinder edge to edge: the dirt
  // layer, which carries it, over all but a twentieth of the yard (the sward's green patches showed between its own)
  if (yardW > 0.002) fD = max(fD, 0.95 * yardW * keepM * (1.0 - seaSand));
  float cinN = 0.5, cinVis = 0.0;
  if (fD > 0.002 && keepM * (1.0 - seaSand) > 0.002) {
    vec4 aD = groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB);
    aD.rgb *= uSoilTint; // (wave 79: the place's own soil, not the strand's sand)
    if (yardW > 0.002) {
      vec3 dM = uMeanD.rgb * uSoilTint;
      // the photo's litter at a sixth of its contrast near the camera, where its twigs read as twigs (the grain below
      // takes their place), and at four fifths of it from ~8 m, where what is left of them is the ground's texture (the
      // anisotropic tap keeps it across a grazing view, where no procedural term of this block survives the footprint);
      // most of its brown taken out, a shade darker
      // (the lab's second and third frames, the yard's low view: a sixth, then a half, left the floor from 5 m on one flat
      // grey plane)
      vec3 cin = dM + (aD.rgb - dM) * mix(0.16, 0.80, smoothstep(0.012, 0.035, gFootM));
      // (a cinder's grey is a little warm — the lab's cold grey read as asphalt)
      // (2026-10-11, the map-revival lane; gauntlet wave 362: the yard floor "the same uniform brown noise as the open
      // ground"; "a 1962 coalfield yard sits on black cinder and coal-dust ballast") the yard's cinder a dark warm grey —
      // four fifths of the dirt photo's brown taken out and its tone two thirds (was three fifths of the brown, 0.85)
      // (2026-10-11, wave 396b: "push the floor much darker") two fifths of the photo's tone (was 0.62): cinder black-grey
      cin = mix(cin, vec3(reduxLuma(cin)), 0.85) * vec3(0.44, 0.43, 0.41);
      // the floor's own lumps and hollows, trodden and spread: ~25 cm and ~60 cm of tone (the noise with no period), a
      // twelfth each way, faded before they can shimmer; and its ~3 m spreads, darker and paler by a sixth, which still
      // read at a grazing 30 m where the finer terms are gone
      vec2 yL = nzq(uv, 0.90, vec2(0.41, 0.19));
      vec2 yM = nzq(uv, 0.071, vec2(0.67, 0.31));
      cin *= 1.0 + ((yL.x - 0.5) * 0.34 * tileVis(0.25) + (yL.y - 0.5) * 0.30 * tileVis(0.6) + (yM.x - 0.5) * 0.36 * tileVis(3.0));
      // the patches (~8 m, the noise with no period): coal dust, dried ash, rust
      vec2 yP = nzq(uv, 0.021, vec2(0.17, 0.43));
      // (2026-10-11: the coal dust over more of the floor and blacker — the yard handled coal)
      float coal = smoothstep(0.40, 0.66, yP.x);
      float ash = smoothstep(0.58, 0.80, 1.0 - yP.x) * smoothstep(0.30, 0.62, yP.y);
      float rust = smoothstep(0.62, 0.82, yP.y) * (1.0 - coal);
      cin *= mix(1.0, 0.38, coal);
      // (2026-10-11, wave 396b: "trodden paths") the paths across the yard — the noise's mid contour on a field drawn out
      // along the line (~17 m along it, ~4 m across), about a metre wide, kept to a third of the floor by a ~30 m field so
      // they run as separate paths, not a mesh: the cinder there trodden flat and compacted, a fifth darker; faded at range
      // before its lines can shimmer
      float pathN = nzq(vec2(uv.x * 0.26, uv.y), 0.05, vec2(0.37, 0.61)).x;
      float trod = (1.0 - smoothstep(0.06, 0.14, abs(pathN - 0.5)))
        * smoothstep(0.55, 0.70, nzq(uv, 0.006, vec2(0.83, 0.11)).y) * tileVis(1.2);
      cin *= 1.0 - 0.22 * trod;
      cin = mix(cin, vec3(reduxLuma(dM) * 1.65) * vec3(1.0, 0.98, 0.95), ash * 0.62);
      cin *= mix(vec3(1.0), vec3(1.30, 0.98, 0.76), rust * 0.55);
      // the oil: stains a metre or two across where the engines stood — kept to some stretches of the yard (the ~14 m
      // field), ragged at their edges (a 16 cm read), black and a little smooth, faded before their edges can shimmer
      float oilY = smoothstep(0.70, 0.82, nz(uv, 0.083, vec2(0.61, 0.29)).g + (nz(uv, 0.61, vec2(0.23, 0.77)).r - 0.5) * 0.22)
        * smoothstep(0.42, 0.66, n1) * tileVis(1.5);
      cin *= 1.0 - 0.5 * oilY;
      // the grain near the camera: cinder and ash in ~3 cm grains, each its own tone (a few rusty, a few pale ash), the
      // gaps between them dark and each grain's face its own tilt (the clinker's relief, below) — the nearest of a
      // jittered cell grid's points by an integer hash (exact anywhere on the map), faded to the pattern's mean while a
      // grain still spans two or three pixels
      cinVis = 1.0 - smoothstep(0.012, 0.028, gFootM);
      if (cinVis > 0.001) {
        vec2 gq = uv / 0.03, gc = floor(gq), gf = gq - gc;
        float d1 = 9.0, d2 = 9.0;
        vec2 h1 = vec2(0.5);
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 o = vec2(float(i), float(j));
            uvec2 q = uvec2(ivec2(gc + o) + ivec2(1 << 20)) * uvec2(1597334673u, 3812015801u);
            uint hn = (q.x ^ q.y) * 1597334673u;
            vec2 h = vec2(uvec2(hn, hn * 16807u) >> 8u) * (1.0 / 16777216.0);
            vec2 r = o + 0.15 + 0.70 * h - gf;
            float d = dot(r, r);
            if (d < d1) { d2 = d1; d1 = d; h1 = h; } else if (d < d2) { d2 = d; }
          }
        }
        // (the lab's second frames: every grain one size, packed edge to edge, read as a mosaic) a third of the cells are
        // the fines between the grains — the ash's own tone, no edge, no face
        float fines = step(0.10, h1.y) * step(h1.y, 0.42);
        float gap = (1.0 - smoothstep(0.03, 0.10 + 0.12 * h1.x, sqrt(d2) - sqrt(d1))) * (1.0 - fines);
        vec3 gTone = vec3(mix(0.68 + 0.64 * h1.x, 0.97, fines)) * (1.0 - 0.50 * gap);
        gTone *= h1.y > 0.88 ? vec3(1.28, 0.96, 0.74) : h1.y < 0.10 ? vec3(1.30) : vec3(1.0);
        cin *= mix(vec3(1.0), gTone / 0.95, cinVis);
        cinN = mix(h1.x * 0.5 + h1.y * 0.5, 0.5, fines);
      }
      aD.rgb = mix(aD.rgb, cin, yardW);
      gYardOil = oilY * yardW;
    }
    // ground lane: under thin snow the ground that shows is the winter sward — flattened straw and heather, a dull
    // khaki — not the photo's brown mud
    if (uReduxD.y > 1.5) {
      float dL = dot(aD.rgb, vec3(0.36, 0.42, 0.22));
      aD.rgb = mix(aD.rgb, vec3(dL) * vec3(1.16, 1.06, 0.80) * 1.08, 0.62);
    }
    // the relief taps and the mix only where the transition runs (the far field and the ?ground=legacy A/B keep
    // the plain mask: with k = 0 reduxHeightMix would still S-curve it)
    if (hK > 0.001) {
      float hD = reduxLuma(aD.rgb) - reduxLuma(uMeanD.rgb * uSoilTint);
      fD = reduxHeightMix(fD, hBase, hD, hK);
      hBase = mix(hBase, hD, fD);
    }
    // (2026-10-07, Ironworks round 4, wave 223: "two flat brown squares with hard edges" — a hardstand is the
    // carriageway's coverage with no centreline, so its whole surface was this layer, the map's pale dirt; and the works'
    // worn ground) inside a works' floor (gWorksFloor) the bare ground is cinder and slag ballast trodden flat —
    // black-grey, mottled at 3 m, its soot in broad gradients (worksSlag); every other map's bare ground as it was
    if (uLandE.w > 1.5) {
      float wkD = gWorksFloor;
      if (wkD > 0.003) aD.rgb = mix(aD.rgb, worksSlag(n1h, n2, 0.5) * 1.12 * (0.86 + 0.28 * nz(uv, 0.31, vec2(0.71, 0.13)).r), wkD);
    }
    a = mix(a, aD, fD);
    if (nrmOn) n = mix(n, groundNrm(uNrmD, uv * 0.210, df, mipB), fD);
    // (the cinder yard: the photo's twig relief mostly flattened, the grains' faces in its place)
    if (nrmOn && yardW > 0.002) {
      float yd = yardW * fD;
      n.xy = mix(n.xy, vec2(0.5), 0.7 * yd) + vec2(cinN - 0.5, fract(cinN * 7.31) - 0.5) * 0.45 * cinVis * yd;
    }
    gYardOil *= fD;
  }
  // (2026-10-07, Ironworks round 4: a green strip of turf down every works road — the base layer between a road and the
  // lots, where no field is drawn) a works' floor is cinder under its turf too, a few weeds' worth of green left in it
  if (gWorksFloor > 0.5 && fD < 0.998) {
    a.rgb = mix(a.rgb, worksSlag(n1h, n2, 0.5) * 1.15 * (0.86 + 0.28 * nz(uv, 0.31, vec2(0.71, 0.13)).r), 0.85 * (1.0 - fD));
  }
  if (seaSand > 0.003) { // maps r1: bare shoreline apron under the surf line
    a = mix(a, groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB), seaSand);
    if (nrmOn) n = mix(n, groundNrm(uNrmD, uv * 0.210, df, mipB), seaSand);
  }
  if (fMs > 0.002 && keepR > 0.002) {
    a = mix(a, groundSamp(uAlbM, uMeanM, uv * 0.190, df, mipB), fMs);
    if (nrmOn && uRingDraw < 0.5) n = mix(n, groundNrm(uNrmM, uv * 0.190, df, mipB), fMs);
  }
  // maps lane B (2026-10-03, the gauntlet: Tarkhan Steppe's pans "read as snow patches or grey mud"): a sor's floor is
  // crusted with salt — white-grey, thinner where the silt shows through, broken into faint desiccation polygons —
  // and its margin is damp silt, darker and smoother than the steppe around it. The crust's edge sits on the floor's
  // shore (the fill in the height field), so the white ends where the hollow's own ground meets the floor.
  if (uSaltCrust.x > 0.5 && fM > 0.002) {
    float crustW = smoothstep(0.26, 0.36, fM);
    float dampW = smoothstep(0.015, 0.09, fM) * (1.0 - crustW) * uSaltCrust.z;
    if (crustW > 0.002) {
      vec3 crustC = vec3(0.44, 0.43, 0.40);
      crustC *= 0.82 + nzq(uv, 0.083, vec2(0.23, 0.59)).x * 0.30;
      crustC = mix(crustC, crustC * vec3(0.78, 0.75, 0.70), smoothstep(0.62, 0.82, nz(uv, 0.031, vec2(0.67, 0.21)).g) * 0.7);
      vec2 cp = wp.xz / uSaltCrust.y;
      vec2 ci = floor(cp);
      vec2 cf = fract(cp);
      float d1 = 8.0;
      float d2 = 8.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 g = vec2(float(i), float(j));
          vec2 r = g + cellHash2(ci + g) * 0.8 + 0.1 - cf;
          float d = dot(r, r);
          if (d < d1) {
            d2 = d1;
            d1 = d;
          } else if (d < d2) {
            d2 = d;
          }
        }
      }
      float edgeM = (sqrt(d2) - sqrt(d1)) * uSaltCrust.y;
      float crackFw = max(length(fwidth(wp.xz)), 1e-4);
      float crack = (1.0 - smoothstep(0.03, 0.03 + crackFw * 1.5, edgeM)) * tileVis(uSaltCrust.y);
      // faint and uneven: a crack shows where the crust has curled (a 5 m patchwork), barely where it has not
      crustC *= 1.0 - crack * (0.06 + 0.14 * nzq(uv, 0.19, vec2(0.61, 0.13)).x);
      a.rgb = mix(a.rgb, crustC, crustW);
      a.a = mix(a.a, 0.93, crustW);
      if (nrmOn) n = mix(n, NRM_MEAN, crustW * 0.75);
    }
    a.rgb *= 1.0 - dampW * 0.40;
    a.rgb = mix(a.rgb, a.rgb * vec3(0.93, 0.89, 0.81), dampW);
    a.a = mix(a.a, a.a * 0.72, dampW);
  }
  // rock layer: pre-blend planar/wall by triW so the partial-fR band (24-45
  // deg) never lays stretched planar rock over the triplanar sand
  if (fR > 0.002 && keepS > 0.002) {
    vec4 aR, nR = NRM_MEAN;
    vec4 meanR = uMeanR;
    if (uPavedRock > 0.5) {
      // the map-borders lane: a paved map's hillside is its bare ground, not its cobbles (the census's white streaks)
      meanR = uMeanD;
      aR = groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB);
      if (nrmOn) nR = groundNrm(uNrmD, uv * 0.210, df, mipB);
      if (triW > 0.003) {
        aR = mix(aR, wallSamp(uAlbD, uMeanD, 0.210, df, mipB), triW);
        if (nrmOn) nR = mix(nR, wallNrm(uNrmD, 0.210, df, mipB), triW);
      }
    } else {
      // (the Redrock lane, round 10, the gauntlet's wave 270: the domes' "crumbly speckled skin" — on Redrock the rock tile
      // reads a level and a third coarser, its sand-grain speckle gone, and the jebel faces' beds and joints carry the
      // rock's detail instead: jebelFaceV2; the bias is the rock's alone, taken off again after it)
      mipB += 1.3 * uJebelFace.x;
      aR = groundSamp(uAlbR, uMeanR, uv * 0.155, df, mipB);
      if (nrmOn) nR = groundNrm(uNrmR, uv * 0.155, df, mipB);
      if (triW > 0.003) {
        aR = mix(aR, wallSamp(uAlbR, uMeanR, 0.155, df, mipB), triW);
        if (nrmOn) nR = mix(nR, wallNrm(uNrmR, 0.155, df, mipB), triW);
      }
      mipB -= 1.3 * uJebelFace.x;
    }
    // (2026-10-07, Ironworks round 4: the tips, the banks and the berms' faces drew the map's cobble print) on a works'
    // ground the rock layer is its slag, mottled by a 3 m field, the photo's relief halved
    if (uLandE.w > 1.5) {
      aR.rgb = worksSlag(n1h, n2, 0.5) * (0.84 + 0.32 * nz(uv, 0.31, vec2(0.13, 0.57)).r);
      // (264b, Main's flag from 264's critics on Ironworks' field beside the slag tip, "a crumpled tarp slope"; this lane's
      // critics: "a quilted diamond grid") the borrowed photo's relief, halved, still drew its pattern's joints as a net of
      // creases over the tip: the slag's relief is its own tipped clinker, the slag lot's two octaves of the noise (~0.7
      // and ~2 m, gone as the footprint outgrows them)
      if (nrmOn) {
        nR = NRM_MEAN;
        if (uLandTier > 0.5 && gFootM < 0.2)
          nR.xy += (nz(uv, 0.53, vec2(0.37, 0.19)).rg * 0.6 + nz(uv, 1.37, vec2(0.83, 0.47)).rg * 0.4 - 0.5) * 0.5 * tileVis(0.8);
      }
    }
    // round 73: the rock border is a height transition too — the outcrop's high faces clear the turf or the snow,
    // its seams stay buried
    if (hK > 0.001) {
      float hR = reduxLuma(aR.rgb) - reduxLuma(meanR.rgb);
      fR = reduxHeightMix(fR, hBase, hR, hK * 0.8);
      hBase = mix(hBase, hR, fR);
    }
    a = mix(a, aR, fR); n = mix(n, nR, fR);
  }
  // wall-coherent low-freq noise: the planar n2 field is near-degenerate down
  // a vertical face (grazing-angle gradient = wavy banding along cliff tops)
  float n2Wall = wallNoiseG(0.0031, vec2(0.41, 0.13));
  if (steepW > 0.001) {
    if (uPavedRock > 0.5) {
      a = mix(a, wallSamp(uAlbD, uMeanD, 0.210, df, mipB), steepW);
      if (nrmOn) n = mix(n, wallNrm(uNrmD, 0.210, df, mipB), steepW);
    } else {
      vec4 aS = wallSamp(uAlbR, uMeanR, 0.155, df, mipB + 1.3 * uJebelFace.x);
      if (uLandE.w > 1.5) aS.rgb = worksSlag(n1h, n2, 0.5) * (0.84 + 0.32 * nz(uv, 0.31, vec2(0.13, 0.57)).r); // (a works' slag)
      a = mix(a, aS, steepW);
      if (nrmOn) n = mix(n, wallNrm(uNrmR, 0.155, df, mipB), steepW);
    }
  }
  // ground lane (2026-10-07, wave 212's Orchard: the risers read as bare rock gashes): a terrace riser is a dry-stone
  // wall — courses 0.30 m high of blocks 0.45–0.85 m long laid along the face, each block's own tone round the
  // palette rock's mean, dark joints (exact cells; the coursing fades out by tileVis before it can alias), the photo's
  // relief flattened — after the rock and the steep wall passes, which both lay the photo rock on a riser. Only where the
  // riser band holds (gRiserW, terrace zones only: every other map draws as before)
  if (gRiserW > 0.002) {
    float cy = wp.y / 0.30, ci = floor(cy);
    vec2 ch = cellHash2(vec2(ci, 41.0));
    float along = abs(wn.x) > abs(wn.z) ? wp.z : wp.x;
    float bw = 0.45 + 0.40 * ch.y;
    float sb = (along + ch.x * bw) / bw, bi = floor(sb);
    vec2 bh = cellHash2(vec2(ci, bi + 77.0));
    vec2 bf = vec2(fract(cy) * 0.30, fract(sb) * bw);
    float jd = min(min(bf.x, 0.30 - bf.x), min(bf.y, bw - bf.y));
    float stoneVis = tileVis(0.45);
    float joint = (1.0 - smoothstep(0.018, 0.034 + 0.5 * gFootM, jd)) * stoneVis;
    // (2026-10-07, wave 252's Orchard bird on mr4's r4: "the terraced knoll shows its risers as bright sandy contour
    // stripes", "rounded pale-cream rock patches that read as golf-course sand bunkers") an old wall is weathered grey
    // limestone, not the cream of a fresh face (its tone 30 % toward its own luminance), and its far tone is the near
    // coursing's mean — the blocks' with their joints' (a quarter of the face at 0.32) — not the bright face alone: the
    // coursing faded to 0.96 of the stone, ~15 % over the walls it stood for
    vec3 wallGrey = mix(uMeanR.rgb, vec3(dot(uMeanR.rgb, vec3(0.2126, 0.7152, 0.0722))), 0.30);
    vec3 stone = wallGrey * (0.80 + 0.40 * bh.x) * vec3(1.0 + 0.06 * (bh.y - 0.5), 1.0, 1.0 - 0.08 * (bh.y - 0.5));
    vec3 dry = mix(mix(wallGrey * 0.83, stone, stoneVis) * (0.92 + 0.16 * smoothstep(0.30, 0.70, n1h)), wallGrey * 0.32, joint);
    a.rgb = mix(a.rgb, dry, gRiserW);
    if (nrmOn) n = mix(n, NRM_MEAN, gRiserW * 0.6);
  }
  // Ground lane (wave 80, Titan Gorge's and Redrock's establishing views: "a glaring magenta/pink wavy decal stripe
  // across the ground" — the 38–76° scarps of their ridges and knolls seen edge-on 350–770 m out, each one flat,
  // saturated ribbon of the rock tone): on an arid map a rock face at range is its weathered skin — half its colour's
  // saturation, pulled a quarter toward the ground around it at its own luminance (the dust on it and the aerial depth
  // between), and streaked along the band by the varnish running down its fall line (the wall projections' noise
  // stretched along the height), so it reads as weathered rock, not a painted ribbon
  float rockFar = max(fR, steepW) * smoothstep(150.0, 450.0, camDist) * step(0.5, uReduxD.y) * step(uReduxD.y, 1.5);
  if (rockFar > 0.003) {
    float lodV = max(0.0, gNoiseLog + log2(0.05));
    float varnish = mix(textureLod(uNoise, gWallUVx * vec2(0.05, 0.006) + vec2(0.29, 0.53), lodV).r,
                        textureLod(uNoise, gWallUVz * vec2(0.05, 0.006) + vec2(0.29, 0.53), lodV).r, gWallW);
    float rockL = reduxLuma(a.rgb);
    vec3 skin = mix(vec3(rockL), a.rgb, 0.50);
    skin = mix(skin, uMeanG.rgb * rockL / max(reduxLuma(uMeanG.rgb), 1e-3), 0.25);
    a.rgb = mix(a.rgb, skin * (0.84 + 0.32 * varnish), rockFar);
  }
  // Ground lane (wave 62, Glacier Pass street-b, 2.2, the worst view: "a blue-and-white swirled marble/agate texture …
  // a broken material", Frosthollow's walls the same): a snow map's rock layer was Rock058 lifted half again and
  // blued (sourcedTextures: "snow-dusted rock"), and its veins became polished marble wherever a slope turned rock. The
  // rock is grey rock again, and snow lies on it as snow lies on a mountain: everywhere up to ~45°, then held in the
  // hollows and the gullies down the fall line (the wall projections' noise stretched along the height, as the
  // cinder's streaks), the ribs and the sheer faces standing out of it — the snow layer itself, its own grain, never a
  // tint over the rock's veins.
  if (uReduxD.y > 1.5) {
    float rockW = max(fR, steepW) * (1.0 - fMs);
    if (rockW > 0.002) {
      // Skies lane (2026-10-06, the gauntlet's waves 127 and 128 — Glacier's and Frosthollow's ring faces "a featureless,
      // vertically smeared grey sheet", "draped cloth"; with the ground lane's ack): the gullies were one field stretched
      // 8:1 down the height at a 22 m repeat, and a steep face lies wholly inside the hold's 45–64° band, so the face printed
      // that field as fine vertical hatching and hung a fringe of snow tongues under every crest. A face now holds its snow
      // in structures: couloirs — the crests of a coarse 3:1 field down the fall line (~25 m across, ~80 m long), only in
      // the systems the slow wall field picks; the hold's own breakup at a quarter of its swing; and from ~48° a lean to
      // bare rock outside the couloirs, so the steep band is rock carrying its snow on ledges (below). The hold line is the
      // ground lane's law, unchanged (snowRockHoldLine swaps it per map).
      float lodG = max(0.0, gNoiseLog + log2(0.006));
      float coulN = mix(textureLod(uNoise, gWallUVx * vec2(0.006, 0.002) + vec2(0.41, 0.17), lodG).g,
                        textureLod(uNoise, gWallUVz * vec2(0.006, 0.002) + vec2(0.41, 0.17), lodG).g, gWallW);
      float couloir = smoothstep(0.55, 0.68, coulN) * smoothstep(0.35, 0.60, 1.0 - n2Wall);
      float gully = 0.5 + (coulN - 0.5) * 0.25 - 0.30 * smoothstep(0.34, 0.48, slope) * (1.0 - couloir) + couloir * 0.55;
      float hold = 1.0 - smoothstep(0.30, 0.56, slope + (0.5 - gully) * 0.40 - vFold * 0.12);
      // ledges: snow on the shelves of round 35's warped height ladder (non-periodic beds ~14–30 m apart, the per-cliff
      // phase, ±2 m of along-wall wander), in runs where the slow wall field is high (the couloirs' systems are where it
      // is low), on the steep band only and gone from the sheerest faces
      float ledgeWarp = wallNoiseG(0.02, vec2(0.31, 0.77));
      float ledge = bedSignal(wp.y + ledgeWarp * 2.2, 0.008, gCliffJ + 0.53);
      float ledgeHold = smoothstep(0.0, 0.35, ledge) * smoothstep(0.38, 0.56, n2Wall)
        * smoothstep(0.26, 0.40, slope) * (1.0 - smoothstep(0.74, 0.86, slope));
      hold = max(hold, ledgeHold * 0.9);
      gSnowRock = hold * rockW;
      if (gSnowRock > 0.002) {
        vec4 snowA = groundSamp(uAlbG, uMeanG, uv * 0.240, df, mipB);
        vec4 snowN = nrmOn ? groundNrm(uNrmG, uv * 0.240, df, mipB) : NRM_MEAN;
        if (triW > 0.003) {
          snowA = mix(snowA, wallSamp(uAlbG, uMeanG, 0.240, df, mipB), triW);
          if (nrmOn) snowN = mix(snowN, wallNrm(uNrmG, 0.240, df, mipB), triW);
        }
        a = mix(a, snowA, gSnowRock);
        if (nrmOn) n = mix(n, snowN, gSnowRock);
      }
    }
  }
  // meadow macro variation, three scales (~80 m, ~230 m, ~600 m): dry-straw
  // patches, dark clover, and broad field-to-field tone shifts so open ground
  // never reads as one continuous green wash at any distance
  // r7 terrain_environment: meadowA is a TWO-SCALE composite. The single
  // 0.0121 sample of the 256-texel noise repeats every ~83 m and the dry-
  // straw patchwork visibly restamped on that period (critique: "mottle
  // pattern visibly repeats, ~50-70 m period"). A second incommensurate
  // scale (~128 m, other channel) breaks the period; CPU twin
  // (sampleSplatNoise) mirrors this exactly for grass/dirt correlation.
  float meadowA = nz(uvW, 0.0121, vec2(0.63, 0.29)).r * 0.62
                + nz(uvW, 0.00779, vec2(0.19, 0.71)).g * 0.38;
  float meadowB = nz(uvW, 0.0043, vec2(0.11, 0.87)).g;
  float meadowC = nz(uvW, 0.0016, vec2(0.37, 0.55)).r;
  // strength capped ~0.30-0.35 with n1 edge breakup so patch borders are
  // ragged at the ~10 m scale — full-strength smoothstep bands read as a
  // broken cloud-shadow projector in wide shots. DARK-CLOVER (uTintB, the
  // only darkening tint) capped at ~0.22 (lighting_post r1): stacked with
  // canopy shadows + grade contrast the old 0.34 max read as amorphous
  // dark masses / a broken cloud-shadow projector in battlefield.png.
  // r7: meadow tints are planar-projected — on cliff walls they stretched
  // into full-height tint stripes (a big taffy-smear contributor); gate them
  // off steep faces and let the wall macro octave below carry the variation
  float meadowG = (1.0 - fD) * (1.0 - projW) * (1.0 - fMs);
  // r4: tint strengths raised ~30% (A 0.22+0.18 -> 0.28+0.20, B 0.14+0.08 ->
  // 0.17+0.09, C 0.16+0.14 -> 0.21+0.16) — the macro dry-straw/clover fields
  // were too subtle to register from the chase camera and the ground read as
  // one continuous green wash (critique: "no macro albedo variation")
  // r7: band recentred for the two-scale composite's lower variance + one
  // more strength step — the dry-straw fields must read from the chase cam
  // (ground lane, wave 69: one product, kept — a sown or grazed field divides it back out: its tone is its own, not the
  // meadow's round patches)
  gMeadowTint = mix(vec3(1.0), uTintA, smoothstep(0.52, 0.80, meadowA) * (0.33 + 0.20 * n1) * meadowG)
    * mix(vec3(1.0), uTintB, smoothstep(0.58, 0.85, 1.0 - meadowB) * (0.17 + 0.09 * n1) * meadowG)
    * mix(vec3(1.0), uTintC, smoothstep(0.52, 0.9, meadowC) * (0.21 + 0.16 * n1) * meadowG)
    * mix(0.93 + meadowC * 0.14, 1.0, projW);
  a.rgb *= gMeadowTint;
  // ground lane (2026-10-08, the gauntlet's wave 274 on Monsoon Ridge's foot: "a smooth, flat, saturated lawn-green surface
  // with no soil, litter or dry thatch" between the tufts): under a thick sward the ground is last season's thatch — dead
  // blades lying flat, a dull straw-brown — and the dark soil between the tussocks, not lawn. Where the sward stands thick
  // (the tall grass's own density field: n1), in patches of ~0.5–1.5 m; at a distance the blades' tops carry the
  // hillside's green and the ground between them shows less, so it eases to under half by 120 m (never to nothing: a
  // ring of brown round the camera would follow it)
  if (uThatch > 0.001 && meadowG > 0.002) {
    vec2 thQ = nzq(uv, 0.55, vec2(0.21, 0.67));
    float thW = uThatch * meadowG * mix(1.0, 0.45, smoothstep(30.0, 120.0, camDist)) * (0.35 + 0.65 * smoothstep(0.30, 0.75, n1))
      * (1.0 - fR) * (1.0 - roadCore);
    if (thW > 0.002) {
      vec3 thatchCol = vec3(0.118, 0.098, 0.052) * (0.85 + 0.30 * thQ.y);
      vec3 soilCol = uMeanD.rgb * uSoilTint * 0.80;
      vec3 under = mix(thatchCol, soilCol, smoothstep(0.58, 0.82, thQ.x));
      a.rgb = mix(a.rgb, under, thW * (0.50 + 0.35 * smoothstep(0.30, 0.70, thQ.x)));
    }
  }
  // ground lane: the earthworks' bank — patchy dug soil between the turf the bank keeps (bankSoil, above), in the
  // ground plane on a gentle bank and the walls' projection on a steep one, so its texels never stretch downslope
  if (bankSoil > 0.003) {
    vec4 aB = groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB);
    vec4 nB = NRM_MEAN;
    if (nrmOn) nB = groundNrm(uNrmD, uv * 0.210, df, mipB);
    if (triW > 0.003) {
      aB = mix(aB, wallSamp(uAlbD, uMeanD, 0.210, df, mipB), triW);
      if (nrmOn) nB = mix(nB, wallNrm(uNrmD, 0.210, df, mipB), triW);
    }
    a = mix(a, aB, bankSoil);
    n = mix(n, nB, bankSoil);
  }
  // Ground lane (2026-10-03, Caldera's gauntlet: "dunes on a volcanic basin — every slope one monotone tan-brown, no lava
  // flows, cinder cones or colour zoning"): a volcanic basin's ground zoned by its landforms' slopes and folds, never by
  // a wind (groundRedux VOLCANIC, uReduxFold.w). The level basin is pumice and ash, a pale warm grey; a cone's flanks —
  // the angle of repose — black cinder, oxidised red in patches, with paler weathered streaks down the fall line (the
  // wall projections' noise stretched along the height: lines of constant x on an x-facing flank are its fall lines);
  // the gentle hollow aprons at the cones' feet a talus of cinder and lighter fragments. The basalt (the rock layer:
  // the flows, the crater walls) keeps its own.
  if (uReduxFold.w > 0.001) {
    float vw = uReduxFold.w * (1.0 - roadCore) * (1.0 - fR);
    if (vw > 0.002) {
      float ashW = 1.0 - smoothstep(0.05, 0.15, slope);
      float coneW = smoothstep(0.13, 0.30, slope);
      float fanW = smoothstep(0.06, 0.13, slope) * (1.0 - smoothstep(0.20, 0.30, slope)) * smoothstep(0.02, 0.30, vFold);
      // ash: pale pumice, a breath of warmth, its own 20–40 m drifts of paler and darker fall
      vec2 af = nzq(uvW, 0.026, vec2(0.47, 0.81));
      a.rgb = mix(a.rgb, a.rgb * vec3(1.32, 1.28, 1.20) * (0.90 + 0.20 * af.x), ashW * vw);
      // cinder: black, oxidised red in ~15–30 m patches, streaked paler down the fall line
      float ox = smoothstep(0.50, 0.78, nzq(uvW, 0.017, vec2(0.13, 0.37)).y);
      // (wave 62, Caldera street-a: "a near-black featureless dome … white specular glints … sparkles with bright
      // pixels", read as "wet asphalt or crumpled foil") scoria is porous and dead matte, and black only fresh: a
      // shade lighter (≈0.09 against the ash's 0.15) so its own streaks and oxidised patches read, and no sheen
      vec3 cinderCol = a.rgb * mix(vec3(0.68, 0.65, 0.62), vec3(0.90, 0.62, 0.48), ox);
      float lodF = max(0.0, gNoiseLog + log2(0.035));
      float fall = mix(textureLod(uNoise, gWallUVx * vec2(0.035, 0.0035) + vec2(0.23, 0.71), lodF).r,
                       textureLod(uNoise, gWallUVz * vec2(0.035, 0.0035) + vec2(0.23, 0.71), lodF).r, gWallW);
      cinderCol *= 1.0 + 0.32 * smoothstep(0.56, 0.80, fall) * tileVis(28.0);
      a.rgb = mix(a.rgb, cinderCol, coneW * vw);
      // talus fans: cinder strewn with paler fragments in metre-scale blotches
      // (wave 62: the talus fans' paler fragments under a low sun were the "white specular glints" on the cone's lower
      // third — the lighter lapilli a step paler than the cinder, never paler than the ash)
      a.rgb = mix(a.rgb, a.rgb * mix(vec3(0.66, 0.63, 0.62), vec3(0.92, 0.88, 0.84), smoothstep(0.45, 0.70, n1h)), fanW * vw * 0.8);
      gCinderW = max(coneW, fanW) * vw;
    }
    // (waves 62 and 76, Caldera street-a and street-b: the rim's 33° slope "a near-black featureless dome") the rim is old
    // basalt in the rock layer, not a cone's fresh cinder: its face weathered and dusted with the ash it stands in — half
    // way to the ash's own tone, a breath warmer — and streaked down the fall line (the wall projections' noise stretched
    // along the height, as the cinder's), faded as a streak nears the pixel
    float rimW = uReduxFold.w * fR * (1.0 - roadCore);
    if (rimW > 0.002) {
      float lodR = max(0.0, gNoiseLog + log2(0.035));
      float fallR = mix(textureLod(uNoise, gWallUVx * vec2(0.035, 0.0035) + vec2(0.61, 0.19), lodR).g,
                        textureLod(uNoise, gWallUVz * vec2(0.035, 0.0035) + vec2(0.61, 0.19), lodR).g, gWallW);
      // (wave 85: the shaded rim "nearly texture-less") the weathering shifts the basalt's tone half way to the ash's —
      // a scale on the rock's own colour, so its grain (the lapilli, the scoria's colour) stays whole in the shade
      vec3 ashShift = mix(vec3(1.0), uMeanG.rgb * vec3(1.08, 1.0, 0.90) / max(uMeanR.rgb, vec3(0.02)), 0.45);
      vec3 weathered = a.rgb * ashShift * (0.88 + 0.30 * smoothstep(0.40, 0.80, fallR) * tileVis(28.0));
      a.rgb = mix(a.rgb, weathered, rimW * 0.75);
    }
  }
  // Ground lane (2026-10-03, the gauntlet: "WoT's Prokhorovka and the Breton bocage photo show patchworks of fields in
  // distinct crops and colours, with boundaries, tracks and hedgerows. Ours is one uniform plain."): the land use
  // (landUse.ts, lu_field) over the open, level ground — off the roads, villages, water, rock and slopes past ~12°.
  // A field takes its crop's colour over the local sward's own tone (the texture's grain survives): ripe wheat, pale
  // barley, young green crop, stubble, dark sunflower, or the soil layer for a plough of black earth; every crop
  // carries its own rows — furrows, tramlines, combine swaths, mowing stripes — each faded by its period over the
  // footprint; a grass margin rings every field, and dirt tracks with two ruts run along the long boundaries.
  // The woods: the stands' cover from the placed trees (vegetation.ts _woodsMask in the noise texture's blue channel,
  // 4 m texels over the square, 0 until the world's assembly applies it — terrain applyWoodsMask). No field is sown
  // under a closed canopy; the forest floor is drawn below.
  float woods = 0.0;
  if (max(abs(wp.x), abs(wp.z)) < 511.0) woods = nz(wp.xz, 1.0 / 1024.0, vec2(0.5)).b;
  float landW = 0.0;
  if (uLandA.x > 0.001) {
    // (farmland, waves 46–47: "a smudged mosaic of green, tan and dark-brown blotches") a field is sown across the
    // sward's worn patches — the meadow's own dirt (fD's worn term) no longer opens holes in it; its yards, verges and
    // rock still do (mk.a, shoulder, fR below)
    // (2026-10-05, Ruinspires: an urban land use — uLandE.w, landUse.ts LandUseProfile.urban — lies inside the village,
    // its yards, courts, allotments and parks under the town's own wear, laid over them below; elsewhere the village and
    // its wear keep the fields off)
    // (Ironworks: a works' ground is uLandE.w 2 — the village's gate reads it as the urban 1)
    landW = uLandA.x * (1.0 - projW) * (1.0 - fMs) * (1.0 - fR) * (1.0 - outsideW) * (1.0 - smoothstep(0.05, 0.30, mk.a) * (1.0 - step(0.5, uLandE.w)))
      * (1.0 - shoulder) * (1.0 - (uLandE.w > 1.5 ? smoothstep(0.22, 0.40, slope) : smoothstep(0.040, 0.100, slope)))
      * (1.0 - smoothstep(0.02, 0.10, fM)) * (1.0 - smoothstep(0.35, 0.70, woods));
    // (wave 81, Frontier's establishing view: "an edgeless blotch of mud-brown, sand and lawn") a field ended wherever
    // its ground passed ~11° — along the contours, so on a rolling map every field was a blob — and around every lone
    // tree (a single crown's 4 m cover read 0.1–0.45). A field is worked up to ~16° and gone by ~25°, and only a closed
    // stand stops it (tallGrass.ts and vegetation.ts read the same slope gate; the trees' own layout is the trees lane's)
    // (2026-10-06, Ironworks round 3, wave 176: "the stair-stepped diagonal green band" was the ore berm's flanks — past
    // the fields' 25° the meadow under the land use came through, a wavy green strip down the works with the berm's
    // grid-stepped contours for its edges) a works' lots run up its berms and tips to ~40° and are gone by ~53°: the
    // spoil is the works' ground too (its rock-gated slag tips and their faces stay the rock layer's)
    if (landW > 0.003) {
      // (the GPU cut, hold 13: the block was bound by its rounds of reads — a read that waited on another's answer cost a
      // whole fetch latency at this material's occupancy, its ALU next to nothing. Two rounds now: the field-wide reads
      // go out with the bake's own — the rows' bend (past a 1.5 m footprint only the faint 13 m passes and the tramlines'
      // lines are left of the rows, so it stands down and skips its read) and the field's wet and dry — and what the
      // texel decides, the edge zone's three reads and the soil, go out together after it)
      float bendW = 1.0 - smoothstep(1.0, 1.5, gFootM);
      // (the tier, landUseTierOf: Low reads the bake alone, Medium adds the field's wet and dry, High everything)
      // (farmland: the rows' bend is a field's contour over tens of metres — one coarse read of the noise, no detail
      // octave: at its own level of detail the 77 m read wobbled the furrows into wood grain beside the tank)
      // (2026-10-06, the urban fast path: a town's lots are 8–24 m across — the rows' bend over tens of metres never shows
      // in one, so an urban land use skips its read)
      bool luUrb = uLandE.w > 0.5;
      float nBend = bendW > 0.001 && uLandTier > 1.5 && !luUrb ? textureLod(uNoise, uvW * 0.0021 + vec2(0.47, 0.13), 4.0).r : 0.5;
      float crop, edgeM, track, jit, hedgeL; vec2 rowDir;
      lu_decode(wp.xz, luA, luB, luK, luT, crop, edgeM, track, rowDir, jit, hedgeL);
      landW *= step(crop, 30.5); // (a zoned land use's texel in no zone — landUse.ts LAND_CROP_NONE: no field there)
      // the region's boundary (landUse.ts BOUNDARIES): 0 a grass margin with tracks, 1 a polder's water ditches on the
      // long lines, 2 a paddy's earth bund, 3 a karst field's dry stone wall
      float bnd = uLandE.z;
      float marginM = uLandB.y * (0.7 + 0.6 * n1h);
      // (wave 14: "a sharp diagonal straight-line seam … a texture-blend bug, not a land-use boundary") a grass margin's
      // field edge wanders ±2–3 m along its boundary and the crop thins raggedly into the margin over 4 m, by a field of no
      // period — the boundary is a strip of rank grass between two worked fields, never a line between two colours. A
      // bund's or a wall's footing keeps its own straight line.
      // (the wander, the headland and the hedge bank reach at most 9 m + 1.3 margins into a field — past that the crop is
      // whole, the headland gone and the hedge far whatever the noise reads, and a bund's or a wall's field never reads
      // them — so the field's interior skips the three reads, exactly; and the wander, the headland's width and the
      // hedge bank's break are a pixel's detail: past a 1–2 m footprint they stand at their means and skip them too)
      bool luEdge = bnd < 1.5 && edgeM < 9.0 + 1.3 * uLandB.y;
      float luNear = 1.0 - smoothstep(1.0, 2.0, gFootM);
      vec3 nEdge = vec3(0.5); // the wander, the headland's width, the hedge bank's break
      // (the urban fast path: a lot ends on its line — its wander a sixth of a field's, no headland and no hedge bank — so
      // an urban land use's edge zone reads none of the three)
      if (luEdge && luNear > 0.001 && uLandTier > 1.5 && !luUrb) nEdge = mix(vec3(0.5), vec3(nzq(uvW, 0.045, vec2(0.21, 0.83)).y,
        nzq(uvW, 0.031, vec2(0.11, 0.59)).y, nzq(uvW, 0.17, vec2(0.83, 0.37)).x), luNear);
      bool soilCrop = (crop > 3.5 && crop < 4.5) || (crop > 6.5 && crop < 8.5) || (crop > 10.5 && crop < 12.5) || (crop > 16.5 && crop < 17.5);
      // (the soil is read where it is drawn — a soil crop but the flooded paddy's water, a track's ruts (not a polder's
      // ditch), a bund's half metre; a wall's field and a paddy's water never read it, exactly — and its photo's grain
      // is the layer's mean past a 1–2 m footprint, a turned field's own lines carrying it from there)
      // (the plough reads no photo: its tone is its mean and its own lines — farmland, waves 46–47)
      bool soilRead = (soilCrop && (crop < 3.5 || crop > 4.5) && (crop < 7.5 || crop > 8.5))
        || (track > 0.01 && (bnd < 0.5 || bnd > 1.5)) || (bnd > 1.5 && bnd < 2.5 && edgeM < 0.56);
      vec4 soil = uMeanD;
      if (soilRead && luNear > 0.001 && uLandTier > 1.5) soil = mix(uMeanD, groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB), luNear);
      float edgeW = edgeM + (n1h - 0.5) * 1.6 + (nEdge.x - 0.5) * 4.4;
      // (waves 46–47, frontier's establishing view: "a smudged mosaic … without crisp parcel edges") the crop's 4 m
      // ragged thinning into its margin is a near-field read; past a footprint of a few decimetres it narrows to a
      // pixel or two, so a field ends on its edge seen from the ridge
      // (never wider than the near field's 4 m: the interior's exact skip below holds at every footprint)
      float fadeM = min(4.0, mix(4.0, max(0.6, 1.5 * gFootM), smoothstep(0.12, 0.60, gFootM)));
      // (2026-10-08, wave 287, Saltwind: the red field "a flat decal with hard edges") a karst field's red earth ends
      // raggedly against its margin — ±0.4 m by the breaker and the metre noise, over 0.9 m — where no wall stands over
      // the line (most of a wall's line is hidden under it where one does); a paddy's bund keeps its line
      float inField = bnd > 2.5 ? smoothstep(0.85, 1.75, edgeM + (n1h - 0.5) * 0.45 + (n1 - 0.5) * 0.40)
                    : bnd > 1.5 ? smoothstep(0.50, 0.85, edgeM)
                                : smoothstep(marginM, marginM + fadeM, edgeW);
      // (2026-10-05, Ruinspires' lab: an urban land use's lots are 8–24 m across, and a field's 4 m ragged thinning into
      // its margin left most of a lot the margin's — its hardstanding showed nowhere) a lot ends on its line, as a kerb,
      // a fence or a pour's edge does: its wander a sixth, its fade 0.6 m (every other map's uLandE.w is 0)
      if (uLandE.w > 0.5 && bnd < 1.5) {
        edgeW = mix(edgeM, edgeW, 0.15);
        inField = smoothstep(marginM, marginM + 0.6, edgeW);
      }
      inField *= 1.0 - track;
      // one row direction a field (landUse.ts: its long side's axis turned by its own hash), its lines bent a little
      // over tens of metres — never ruled stripes repeating field to field (wave 14's "regular crosshatch weave")
      float across = dot(wp.xz, vec2(-rowDir.y, rowDir.x)) + (nBend - 0.5) * 8.0 * bendW;
      // (wave 8, saltwind chase: "an unnaturally regular striped banding pattern"; the verdant plough "a low-resolution
      // repeating texture"): every ruled period a field drew — furrows, the tractor's passes, tramlines, swaths, mown
      // stripes — read as synthetic at full strength. They stand down to a breath of themselves, and where they show
      // at all they come and go by a field of no period (a wet pass, a dry one, the light across them)
      // (waves 46–47: "no crop rows") a field's tillage is its mid-range structure: the rows' tone stays a breath of
      // itself at the tank (wave 8's "regular striped banding" near the camera) and rises to a plain read from 30–40 m
      // on, where their periods still span pixels; a field of no period still varies it field to field
      // (wave 69, Verdant's establishing view: "near-circular blotches … round texture-paint strokes rather than the
      // rectilinear … plots") a field's rows show more or less by the field — its own draw — not by a round noise patch
      float jit2 = fract(jit * 7.31 + 0.13), jit3 = fract(jit * 3.17 + 0.71);
      float rowsShow = uLandTier > 0.5 ? mix(0.22, 0.55, smoothstep(0.08, 0.40, gFootM)) * (0.45 + 0.55 * jit3) : 0.0;
      // (wave 8: "flat tinted patches … a painted map") a field is never one tone: its wetter and drier ground, thinner
      // and thicker stands, ±10 % over tens of metres by the same field of no period
      // (wave 69: the same) a field is never one tone, but its wet and dry follow its ground — darker and greener in its
      // hollows, paler on its crowns (the baked fold) — over a shade of its own; no round noise patch crosses it. And the
      // meadow's macro tint (gMeadowTint: its 80–600 m dry-straw, clover and broad patches) is divided back out of the
      // field: inside its margin a field's tone is its crop's and its husbandry's
      float fieldVar = (0.93 + 0.14 * jit2) * (1.0 - 0.07 * clamp(vFold, -1.0, 1.0));
      vec3 aF = a.rgb / max(gMeadowTint, vec3(0.05));
      // (the map-revival lane, Caldera round 6, 2026-10-11; wave 412: "unexplained bright green blurred blotches" by the
      // farmyards) a crop's colour scales with the local sward's luminance, and at a yard's feathered edge the field kept a
      // share while the ground under it was the yard's paler worn soil: the growing rice there lit up as a lime glow. The
      // sward's luminance is held to 1.2 times the calibrated one (0.075), as a crop's own albedo never runs above it
      float baseL = min(reduxLuma(aF), 0.09);
      float sw = baseL / 0.075; // the local sward against the calibrated one: a crop's albedo keeps the photo's grain
      float bright = 0.90 + 0.20 * jit;
      // pasture: a grazed field paler and yellower, a shut-up one lusher, by the field
      vec3 cropCol = aF * mix(vec3(0.95, 1.0, 0.97), vec3(1.08, 1.04, 0.86), jit2);
      float rows = 0.0; // the crop's row tone, signed
      // the soil photo's own mottle (pebbles, clods, dry crust) halved toward its mean and a third of its hue taken out:
      // a turned field reads as one dark, even soil with its lines, not a sandy blotch (Amberford) or red clay (Frontier)
      vec3 soilF = mix(soil.rgb, uMeanD.rgb, 0.5) * uSoilTint;
      soilF = mix(soilF, vec3(reduxLuma(soilF)), 0.35);
      // (the karst's terra rossa and its vines' earth carry their own calibrated red over the soil's luminance: their hue
      // is the photo's, untinted, or the place's red soil would redden them twice)
      vec3 soilHue = mix(mix(soil.rgb, uMeanD.rgb, 0.5), vec3(reduxLuma(mix(soil.rgb, uMeanD.rgb, 0.5))), 0.35);
      float water = 0.0; // a flooded paddy's water (mirrors the sky in the roughness stage)
      // (2026-10-05, Ironworks: slag round the furnaces and along the works roads, ballast on the sidings, gravel in the
      // courts) a tipped or spread stone's grain near the camera — the noise read at a 0.32 m tile, its finest octave
      // ~4 cm: the lumps of cinder, the crushed stones, the gravel and their gaps (High, gone by a 4 cm footprint; a
      // works' ground only, uLandE.w 2: every other map's slag and ballast are what they were)
      float stoneVis = uLandTier > 1.5 && uLandE.w > 1.5 && ((crop > 14.5 && crop < 16.5) || (crop > 18.5 && crop < 19.5))
        ? 1.0 - smoothstep(0.02, 0.04, gFootM) : 0.0;
      float stoneN = stoneVis > 0.001 ? nz(uv, 3.1, vec2(0.29, 0.61)).r : 0.5;
      float stoneLump = (smoothstep(0.52, 0.68, stoneN) - (1.0 - smoothstep(0.30, 0.44, stoneN))) * stoneVis;
      if (crop < 0.5) {
        // pasture: half the meadows are hay — mown in stripes up and down the field
        rows = jit > 0.5 ? sin(across * 2.094) * 0.06 * tileVis(3.0) : 0.0;
        // (wave 177 and 2026-10-08's wave 287, Saltwind: "a lush lawn-green carpet", "patchy dry grass and scrub") a
        // karst's grazing is garrigue, never mown: cured yellow-grey grass in tussocks over the thin red-brown soil, which
        // shows between them in patches of decimetres (a fifth of its far mean)
        if (bnd > 2.5) {
          rows = 0.0;
          float bareVis = tileVis(1.5);
          // (2026-10-06, the land use's far field: the patches weigh bareVis, exactly zero past their tiles' visibility, so
          // their read is skipped there, the result unchanged)
          float bareG = uLandTier > 0.5 && bareVis > 0.0 ? smoothstep(0.52, 0.72, nzq(uvW, 0.29, vec2(0.61, 0.17)).x) : 0.0;
          vec3 redSoil = soilHue / max(reduxLuma(soilHue), 1e-3) * vec3(2.11, 1.24, 1.04) * 0.095 * bright;
          cropCol = mix(vec3(2.30, 2.10, 1.30) * baseL * bright, redSoil, bareG * 0.70 * bareVis + 0.20 * (1.0 - bareVis));
        }
      } else if (crop < 1.5) {
        // albedo calibration (with the light lane): a ripe crop is cured straw, 0.20–0.25 against the sward's ~0.075
        cropCol = vec3(1.375, 0.994, 0.399) * baseL * 2.8 * bright; // ripe wheat
      } else if (crop < 2.5) {
        cropCol = vec3(1.239, 1.043, 0.530) * baseL * 3.0 * bright; // barley
      } else if (crop < 3.5) {
        cropCol = vec3(0.906, 1.416, 0.362) * baseL * 1.25 * bright; // young green crop
      } else if (crop < 4.5) {
        // plough: the black earth, turned in furrows across the field, pressed into bands by the tractor's passes; the
        // plough's lands (3.2 m) and the tractor's passes (13 m) carry the lines to the far field
        // (the round-2 census: at half strength the soil photo's straw and clods still read as a sandy mottle — a
        // turned field's own lines must carry it, so the soil goes four fifths of the way to its mean)
        // (waves 46–47, the establishing foregrounds: "a blurred, brush-stroke smear … less resolvable detail than fields a
        // kilometre away") the photo's last fifth was that smear at a grazing view — a turned field is its mean, and its
        // structure is its own: the furrows' relief and tone, the lands, the passes, the clods (the near micro grain on top)
        // (wave 83: Hesse's plough "a neutral charcoal grey, a black-earth colour wrong for Hesse's brown loess and
        // red-sandstone soils", Verdant's "a cold blue-black surface") a third of the soil's hue greyed out and a cool-
        // neutral darkening left a dull grey that the sky's blue light turned charcoal: the turned soil keeps its hue
        // (an eighth greyed) and darkens warm, as damp earth does — the place's own tone (soilTint) sets the rest
        vec3 ploughSoil = uMeanD.rgb * uSoilTint;
        ploughSoil = mix(ploughSoil, vec3(reduxLuma(ploughSoil)), 0.12);
        cropCol = ploughSoil * vec3(0.62, 0.55, 0.47) * uPloughLift * bright;
        // (waves 46–47, the establishing views: "no crop rows", "less resolvable detail than fields a kilometre away")
        // a turned field seen from a ridge is its lands — the plough's passes turned alternately toward and away from
        // the light, light and dark bands 3–13 m wide — so they carry a plain ±15 % from 20–30 m on; the furrows'
        // tone stays a breath near the tank (wave 8's banding) and the furrows read there as relief instead
        vec2 acrossDir = vec2(-rowDir.y, rowDir.x);
        // (wave 69: "the ploughed field nearest the camera smears") the furrows' tone and relief filtered by the pixel's
        // own box (stripeAA), so they hold their lines to ~3 px a period instead of fading from 10; the lands a soft
        // swell (below), and the tractor's 13 m passes a breath
        // (wave 83: "an identical diagonal tilling stripe at a visibly regular interval") every field is ploughed to its
        // own widths (±14 %) and phase, and across it the lands drift ±9 % in width over ~37 m and wander ±0.4 m along
        // the rows (the tractor's line is never ruled) — no period repeats field to field
        float kP = 0.86 + 0.28 * fract(jit * 5.77 + 0.29);
        // (2026-10-06, the cost trim: the furrows' wander along their run and their depth's stretches — four sines a
        // fragment, wave 86's — are gone again; the rows keep their field-by-field widths and phase)
        // (2026-10-08, waves 285–286a on Amberford and Steinburg: "wavy, meandering black ripples like wind-blown sand
        // rather than straight furrows", "dune corduroy") the phase took ±0.45 m of the material's n1 noise, whose power
        // sits at 0.7–2.7 m — more than half a 0.8 m furrow, so every furrow meandered along its run every metre or two.
        // A plough's line is straight over metres; it bends only with the field (the rows' bend above, tens of metres).
        float acrossP = (across + 0.55 * sin(across * 0.17 + jit * 6.2832)) / kP + jit * 9.7;
        // (264 round 7, the blind critics on the turned fields of Reservoir, Railyard, Steppe, Cliffbridge, Foundry and
        // Verdant: "evenly spaced dark contour lines", "corduroy") the furrows' tone and relief caught the low sun as ruled
        // lines into the middle distance, and the lands' relief — drawn on every tier — as broad soft bands on the phones. A
        // turned field's furrows show near the tank only (gone by a 2.5 cm footprint, ~15 m at 1080p) and crumble along
        // their run into clods and broken ridges (n1, a metre); its lands are a breath of tone and relief broken by the
        // field's wet and dry (n2), High and Medium only; past the furrows the field is its soil in clods
        float furrowNear = 1.0 - smoothstep(0.010, 0.025, gFootM);
        float clodP = smoothstep(0.20, 0.70, n1);
        // (round 10, Cliffbridge's near field on rounds 8 and 9: "pale streaks … continuous, parallel, across the whole width")
        // the furrows stand only in patches (n1) and crumble along their run into clods (n1h): a turned field's lines break
        float furrowVis = uLandTier > 0.5 ? stripeAA(0.8 * kP, acrossDir) * furrowNear * smoothstep(0.30, 0.65, n1)
          * (0.45 + 0.55 * smoothstep(0.30, 0.70, n1h)) : 0.0;
        float landAmp = 0.5 + 0.5 * n2;
        // (round 8, Delta's turned field "a flat, textureless single colour … plastic") its wet and dry ground in patches of
        // metres to tens of metres (n2) under the clods
        cropCol *= 1.0 + 0.14 * (n1h - 0.5) * (1.0 - smoothstep(0.03, 0.12, gFootM)) + 0.14 * (clodP - 0.5) + 0.14 * (n2 - 0.5);
        // (round 9, the critics on round 8: Foundry's coal-dark field "a flat dark fill", Delta's "plastic") the clods' dry
        // tops pale and grey a little over the damp soil — in patches (n1, a metre), their crumbs near the tank (n1h) — so
        // a turned field keeps an irregular grain at every range and none of it is ruled
        float crustP = smoothstep(0.55, 0.85, n1) * 0.55 + smoothstep(0.50, 0.80, n1h) * 0.45 * (1.0 - smoothstep(0.03, 0.12, gFootM));
        cropCol = mix(cropCol, mix(cropCol, vec3(reduxLuma(cropCol)), 0.35) * 1.55, 0.55 * crustP);
        // (round 10, Foundry's turned field ~0.01 linear, "an unlit void") no turned earth darker than black earth's own
        // albedo (LAND_CROP_ALBEDO's plough, 0.03–0.05), its patches kept
        cropCol = max(cropCol, vec3(0.034, 0.029, 0.024) * bright * (0.85 + 0.30 * clodP));
        // (264b, the critics on Ironworks', Reservoir's and Delta's turned fields: "a flat, untextured olive-brown fill",
        // "smooth clay or a rubber mat") past its furrows' patches a turned field drew its mean and its metre patches only,
        // ±3/255 across Ironworks' plot under the works' haze. Turned earth is clods: lit crowns and shaded crumbs a hand's
        // breadth to a spade's across — two near reads of the noise (~0.1 and ~0.4 m), their tone here and their tilt
        // below, each gone as its features near ~3 px of the pixel's footprint (High and Medium; the far field as it was).
        // A dark soil takes the grain strongest (a damp clod's dry crown pales furthest from its shade; on Ironworks' and
        // Reservoir's plots ±50 % still read flat) and a pale one a little under half (Coastal's at ±75 % read as blotches)
        float clodVis = uLandTier > 0.5 ? 1.0 - smoothstep(0.03, 0.09, gFootM) : 0.0;
        float clodK = mix(0.75, 0.45, smoothstep(0.03, 0.12, reduxLuma(cropCol)));
        vec4 clodS = clodVis > 0.0 ? nz(uv, 1.7, vec2(0.29, 0.83)) : vec4(0.5);
        vec4 clodL = clodVis > 0.0 ? nz(uv, 0.47, vec2(0.61, 0.07)) : vec4(0.5);
        float clodSv = 1.0 - smoothstep(0.012, 0.03, gFootM);
        cropCol *= 1.0 + clodK * clodVis * ((smoothstep(0.30, 0.70, clodS.r) - 0.5) * clodSv + smoothstep(0.28, 0.72, clodL.g) - 0.5);
        // (2026-10-28, the owner: "weird parallel lines on ground … on all maps") the lands were crisp square bands of ±9 %
        // from 40 m on (bandAA), and the turned fields carried ruled stripes at battle range. A land is the light on its
        // furrow slices turned one way or the other: a soft swell of tone, each land its own width by the tractor's line
        // (±11 % across the field), a few percent at the chase camera and a little more from the ridge
        float landPh = acrossP * 1.963 + jit * 3.0 + 0.75 * sin(acrossP * 0.29 + jit * 4.1);
        rows = sin(acrossP * 7.854) * 0.16 * furrowVis + sin(acrossP * 3.927 + jit * 2.0) * 0.07 * stripeAA(1.6 * kP, acrossDir) * furrowNear
          + sin(landPh) * 0.02 * landAmp * stripeAA(3.2 * kP, acrossDir)
          + sin(acrossP * 0.483 + jit * 6.0) * 0.03 * stripeAA(13.0 * kP, acrossDir);
        rowsShow = max(rowsShow, uLandTier > 0.5 ? 0.40 * smoothstep(0.05, 0.20, gFootM) : 0.0);
        // (wave 46, Verdant's establishing foreground: "a blurred, brush-stroke smear of dark brown soil … if the streaks
        // are intended furrows, keep their direction and give them ridge-and-furrow relief and clods") the sward's own
        // relief (the base layers' blade strokes, smeared at a grazing view) stands down on the turned earth, and the
        // furrows are relief instead: flanks of ±27° that catch the light while a furrow spans 4–10 px across its own
        // direction (a furrow seen along the view keeps its line much farther than one seen across it). The furrow slice
        // leans — a lit face and a steeper shaded one (the profile sin x + 0.35 sin 2x) — and the clods break each ridge
        // along its run (n1h, the high-frequency breaker the material already read); the soil layer's own clod relief
        // (the dirt normal, 0.93 m) lies on it near the tank, further down
        float soilHere = inField * landW;
        // (2026-10-06, the land use's far field: the slice's relief weighs furrowVis, exactly zero once a furrow is under two
        // pixels, so past that it is skipped, the result unchanged: the soil's flat relief)
        if (nrmOn) n.xy = mix(n.xy, vec2(0.5), soilHere);
        if (nrmOn && clodVis > 0.0) n.xy += ((clodS.rg - 0.5) * clodSv + (clodL.rg - 0.5) * 0.6) * 0.5 * clodVis * soilHere;
        if (nrmOn && furrowVis > 0.0) {
          float ridge = (cos(acrossP * 7.854) + 0.70 * cos(acrossP * 15.708) * stripeAA(0.4 * kP, acrossDir)) * (0.55 + 0.90 * n1h);
          n.xy += acrossDir * ridge * 0.09 * furrowVis * soilHere;
        }
        // (wave 86, Verdant's establishing view: "a smeared, streaky charcoal texture with no clods or furrow relief") past
        // the furrows' own reach the plough keeps its relief: the lands' low crowns, each 3.2 m land a gentle ridge lit and
        // shaded with the sun (2026-10-06, the cost trim: wave 88's clods — a near read of the noise — are gone again)
        if (nrmOn && uLandTier > 0.5) n.xy += acrossDir * sin(landPh) * 0.015 * landAmp * stripeAA(3.2 * kP, acrossDir) * soilHere;
      } else if (crop < 5.5) {
        cropCol = vec3(1.218, 1.010, 0.627) * baseL * 2.8 * bright; // stubble
        // (wave 88: "a pale sandy grey-beige, which is neither Prokhorovka's black chernozem nor Hesse's brown loam")
        // between the cut stalks lies the place's soil — a third of the stubble field's tone
        cropCol = mix(cropCol, soilF * 1.10, 0.35);
        // the combine's swaths, 6 m: a field's own lines from the ridge (waves 46–47, "no … stubble rows")
        // (2026-10-28: ±7 % at one 6 m width on every stubble field ruled it at battle range) each field cut to its own
        // header's width (±13 %), the swaths a soft few percent
        float kS = 0.87 + 0.26 * fract(jit * 4.31 + 0.53);
        rows = sin(across * 1.047 / kS + jit * 6.0) * 0.08 * stripeVis(6.0 * kS, vec2(-rowDir.y, rowDir.x));
        rowsShow = max(rowsShow, uLandTier > 0.5 ? 0.50 * smoothstep(0.05, 0.20, gFootM) : 0.0);
      } else if (crop < 6.5) {
        cropCol = vec3(0.942, 1.330, 0.466) * baseL * 0.70 * bright; // sunflower
        rows = sin(across * 8.976) * 0.10 * tileVis(0.7);
      } else if (crop < 7.5) {
        // row crop (potato, beet, vegetables): ridges 0.75 m apart, the plants' canopy on the crowns, soil in the furrows
        // (2026-10-28, the owner on Steinburg's spawn: "weird parallel lines on ground … fix that please its weird. on all
        // maps" — the ridges were a square wave of green leaf and brown soil at full contrast, whole to ~50 m: stripes
        // painted under the tank, the tall grass standing across them) a row crop's canopy stands ~0.45 m over its
        // furrows and closes over them seen from a tank: the soil shows only where the gap between two canopies outruns
        // the canopy's height seen at the view's elevation across the rows, so at the chase camera the field is its leafy
        // canopy, its rows a soft shade broken plant by plant, and the furrows open looking steeply down or along the
        // rows. Every field its own pitch, cover and phase; the rows filtered by the pixel's own box (stripeAA), their
        // mean past it
        // (round 3, the desktop chase frames of round 2: a canopy of one tone read as a mown lawn, the farmland gone) the
        // canopy is its plants: a mound across each row (its crown lit, its flanks shaded down to the furrow) broken into
        // plants ~0.4 m apart along it, each its own size; its leaves a deep shade between lit tops (n1h, a decimetre;
        // a near read of the noise at leaf size within a 4 cm footprint); a potato leaf's darker, bluer green than a
        // meadow's; and its relief the plants' own, not the sward's blades. The plants and the rows fade to their means
        // by the pixel's footprint along and across the row, so nothing ruled is left at range — a darker, rougher field
        vec2 acrossDir = vec2(-rowDir.y, rowDir.x);
        float pitchR = 0.75 * (0.88 + 0.24 * fract(jit * 5.77 + 0.29));
        float acrossR = (across + 0.55 * sin(across * 0.17 + jit * 6.2832)) / pitchR + jit * 9.7;
        float rowF = abs(fract(acrossR) - 0.5) * 2.0; // 0 the furrow, 1 the crown
        vec3 eyeR = cameraPosition - wp;
        float soilR = max(0.0, 0.18 + 0.14 * jit2 - 0.45 / pitchR * abs(dot(eyeR.xz, acrossDir)) / max(eyeR.y, 0.05));
        float rowVis = uLandTier > 0.5 ? stripeAA(pitchR, acrossDir) : 0.0;
        float rowAA = (abs(dot(gDwX, acrossDir)) + abs(dot(gDwY, acrossDir))) / pitchR;
        float soilW = mix(soilR, 1.0 - smoothstep(soilR - rowAA, soilR + rowAA, rowF), rowVis);
        // (round 4: plants on a ruled 0.4 × 0.75 m grid, their relief in the sun, quilted the field like a mattress into
        // the middle distance) each plant sits off its cell's middle and spreads its own width, some barely grown; the
        // plants show within ~15 m (a 2 cm footprint) and the rows' mounds soften to a third of themselves past ~5 cm, so
        // the middle distance is the canopy's leaves, not a lattice
        float rowI = floor(acrossR + 0.5);
        float alongR = dot(wp.xz, rowDir) / 0.40 + fract(rowI * 0.618) * 7.0;
        float plantVis = rowVis * (1.0 - smoothstep(0.008, 0.02, gFootM));
        vec2 plantH = plantVis > 0.0 ? cellHash2(vec2(rowI, floor(alongR)) + vec2(jit * 53.0, 11.0)) : vec2(0.5);
        float plantQ = (fract(alongR) - 0.5 - (plantH.y - 0.5) * 0.45) / (0.30 + 0.35 * plantH.x);
        float crownR = rowF * rowF * (3.0 - 2.0 * rowF);
        float plantR = (0.30 + 0.70 * plantH.x * plantH.x) * max(0.0, 1.0 - plantQ * plantQ);
        float rowNear = rowVis * mix(1.0, 0.35, smoothstep(0.01, 0.05, gFootM));
        float moundR = mix(0.5, crownR, rowNear) * mix(0.55, plantR, plantVis);
        float leafN = uLandTier > 0.5 && gFootM < 0.04 ? nz(uv, 0.45, vec2(0.17, 0.43)).r : 0.5;
        float leafF = mix(0.5, smoothstep(0.30, 0.70, leafN), 1.0 - smoothstep(0.015, 0.04, gFootM));
        // (round 5, the phone's frames: past ~20 m the decimetre leaves, squashed by the view, read as wavy streaks — a
        // rippled water — once no grass stood over them) the leaves' contrast and relief go with the pixel's footprint
        // (gone by 12 cm), and the canopy's plants in clumps (n1, ~0.3–1.5 m) carry its texture at range
        float litAmp = 1.0 - smoothstep(0.03, 0.12, gFootM);
        float litR = mix(0.5, smoothstep(0.25, 0.80, n1h), litAmp), clumpR = smoothstep(0.30, 0.70, n1);
        float lightR = (0.62 + 0.50 * moundR) * (0.86 + 0.28 * litR) * (0.75 + 0.50 * leafF) * (0.92 + 0.16 * clumpR);
        // (round 8, the critics on the phone's row crop: "blue-green and yellow-green blotches like camo", "a cold, washed-out
        // blue-grey" at range) the shade's hue a breath cooler than the lit leaves, not blue, and the canopy's tone at range
        // the local sward's (round 6 took a calibrated one there for a streak that was a pasture's, not this field's)
        vec3 leaf = vec3(0.560, 1.150, 0.420) * baseL * bright * lightR
          * mix(vec3(0.97, 0.99, 1.03), vec3(1.03, 1.01, 0.96), smoothstep(0.60, 1.10, lightR));
        cropCol = mix(leaf, soilF * 0.62, soilW);
        if (nrmOn) {
          float reliefW = inField * landW;
          n.xy = mix(n.xy, vec2(0.5), 0.75 * reliefW);
          n.xy += (acrossDir * sin(acrossR * 6.2832) * 0.07 * rowNear - rowDir * plantQ * plantR * 0.10 * plantVis
            + (vec2(litR, leafF) - 0.5) * 0.30) * reliefW;
        }
        rows = sin(across * 0.483 + jit * 6.0) * 0.05 * tileVis(13.0);
      } else if (crop < 8.5) {
        // a flooded paddy: muddy water over the soil, the young rice a faint green haze in it (the roughness stage
        // makes it a mirror of the sky)
        // (Caldera round 4, the map-revival lane; gauntlet wave 359: "glittering blue-white noise", "the water wants muddy
        // reflections or paddy surfaces") a planted paddy: brown water between the rows of young rice — the rows a green
        // stripe near the eye with the water between them, past it a green haze over the water; its sheen satin (the
        // roughness stage, gPaddyWater), so the clouds it mirrors blur into the sky's tone instead of glittering
        float seedRow = smoothstep(0.35, 0.75, 0.5 + 0.5 * sin(across * 20.94)) * tileVis(0.3);
        cropCol = mix(vec3(0.050, 0.050, 0.036), vec3(0.070, 0.105, 0.040), 0.45 + 0.20 * jit);
        cropCol = mix(cropCol, vec3(1.333, 3.067, 0.600) * baseL * bright * 0.7, seedRow * 0.55);
        // (cap9's look: from the establishing height the sheet still mirrored the cumulus as a mottle of blue-white —
        // the young rice covers about a third of a planted paddy's water seen across it, so past the rows' fade the haze
        // takes that share of the sheet)
        water = (1.0 - seedRow * 0.5) * mix(0.68, 1.0, tileVis(0.3));
        cropCol = mix(cropCol, vec3(1.333, 3.067, 0.600) * baseL * bright * 0.55, 0.3 * (1.0 - tileVis(0.3)));
      } else if (crop < 9.5) {
        cropCol = vec3(1.333, 3.067, 0.600) * baseL * bright; // growing rice: one even, bright green
        rows = sin(across * 20.94) * 0.05 * tileVis(0.3);
      } else if (crop < 10.5) {
        cropCol = vec3(3.467, 2.933, 1.133) * baseL * bright; // ripe rice: gold-green
      } else if (crop < 11.5) {
        // terra rossa: the karst's red earth, turned (its grain the soil layer's)
        // (the round-2 chase frame: at 0.19/0.09/0.07 it read as a flat orange floor — the real soil is a duller brick)
        // (wave 8, saltwind establishing: "implausible salmon and rust tones … flat tinted patches") a karst field is
        // stony red earth: a little less red, and strewn with the limestone the plough brings up (grey, 0.3–1 m
        // stones in drifts, a field of no period, faded as they near the pixel)
        // (wave 83, Saltwind's plots: "pastel pink, mauve and beige rather than rust-red terra rossa among grey-white
        // limestone"; the coordinator: the calibrated red "reads too light and desaturated from above") the red earth
        // deeper and redder (~0.22 / 0.064 / 0.032 over the sand's hue, luminance ~0.095), its stones' grey a smaller
        // share of its far mean
        // (2026-10-08, waves 286b–287 on Saltwind: "a flat, saturated red or vermilion decal", "one flat, saturated
        // orange-red in every frame"; it rendered ~104 / 49 / 29 sRGB, saturation 0.72 — red 3.4× its green in albedo)
        // Dalmatian terra rossa is a deeper rust or brick red-brown, dulled by dust and broken by limestone: the base a
        // dusty brick (~0.265 / 0.128 / 0.074 over the sand's hue: red 2.1× its green, green 1.7× its blue — never the
        // bluer mauve of wave 83, 1.6 / 1.33), its dry crust paler and a third greyer on the crowns of the noise and the
        // damp ground a shade darker (decimetres to metres), and the plough's limestone over about a third of the field
        // near the camera — pale cream-grey clasts in drifts — and a fifth of its far mean. No new reads: the crust is
        // the breaker's and n2's, the clasts the two noise reads the stones always took.
        cropCol = soilHue / max(reduxLuma(soilHue), 1e-3) * vec3(2.11, 1.24, 1.04) * 0.105 * bright;
        float crust = smoothstep(0.42, 0.78, n1h);
        cropCol = mix(cropCol * (0.88 + 0.10 * n2), mix(cropCol, vec3(reduxLuma(cropCol)), 0.32) * 1.14, crust);
        vec3 clast = vec3(0.215, 0.205, 0.182) * bright;
        float karstStone = 0.0;
        if (uLandTier > 0.5) {
          vec2 sq = nzq(uvW, 0.61, vec2(0.37, 0.71));
          float drift = smoothstep(0.20, 0.60, nzq(uvW, 0.043, vec2(0.13, 0.29)).y);
          karstStone = max(smoothstep(0.50, 0.66, sq.x) * (0.40 + 0.60 * drift), smoothstep(0.64, 0.74, sq.y) * 0.65);
        }
        float clastVis = tileVis(0.8);
        cropCol = mix(cropCol, clast, karstStone * 0.85 * clastVis);
        cropCol = mix(cropCol, clast, 0.18 * (1.0 - clastVis)); // the clasts' share of the far mean
        float kR = 0.86 + 0.28 * fract(jit * 5.77 + 0.29);
        // (2026-10-08: the plough's law — the furrows straight along their run, no metre-scale meander from n1)
        float acrossR = (across + 0.55 * sin(across * 0.17 + jit * 6.2832)) / kR + jit * 9.7;
        // (264 round 7: the plough's law — the furrows near the tank only, crumbling along their run)
        float furrowNearR = (1.0 - smoothstep(0.010, 0.025, gFootM)) * (0.35 + 0.65 * smoothstep(0.20, 0.70, n1));
        rows = sin(acrossR * 7.854) * 0.10 * tileVis(0.8 * kR) * furrowNearR + sin(acrossR * 0.483 + jit * 6.0) * 0.03 * tileVis(13.0 * kR);
        // the turned red earth's relief is its furrows, not the sward's blade strokes (as the plough's, a little softer)
        // (a breath of relief, broken along its run: wave 8's "unnaturally regular striped banding" was this field's)
        if (nrmOn) n.xy = mix(n.xy, vec2(0.5), 0.80 * inField * landW) + vec2(-rowDir.y, rowDir.x) * cos(acrossR * 7.854) * 0.08
          * (0.55 + 0.90 * n1h) * (uLandTier > 0.5 ? stripeVis(0.8 * kR, vec2(-rowDir.y, rowDir.x)) * furrowNearR : 0.0) * inField * landW;
      } else if (crop < 12.5) {
        // a vineyard: rows 2.2 m apart, the vines' dark canopy 0.9 m wide over the earth between them (red on the
        // karst, the soil layer elsewhere)
        // (the saltwind sky-w pair, wave 5 and hold 3: "a red-and-green striped crop texture" — a lawn-green canopy band
        // over bare red earth, half and half: a vine's canopy is a dusty olive, about 0.7 m of a 2.2 m row, the
        // inter-row carries its weeds and dust, and the canopy shades a strip of it)
        // (2026-10-08: the karst's red earth the terra rossa's dusty brick, as above)
        vec3 earth = bnd > 2.5 ? soilHue / max(reduxLuma(soilHue), 1e-3) * vec3(2.11, 1.24, 1.04) * 0.105 : soilF * 0.85;
        earth = mix(earth, aF * vec3(1.10, 1.02, 0.80), 0.30);
        // (264 round 7, Saltwind's and Cliffbridge's chase frames: "terracotta and olive-green bands … painted on") the
        // rows drew two thirds red earth whatever the view. A vine row stands ~1.4 m and its canopy closes over the inter-row
        // seen from a tank: the earth shows only where the gap outruns the canopy's height at the view's elevation across
        // the rows (the row crop's law), so from the chase camera a vineyard is its rows of dusty olive leaves, broken by
        // their clumps and lit leaves, and the red earth opens looking down or along them; the rows fade by the footprint
        vec2 acrossV = vec2(-rowDir.y, rowDir.x);
        vec3 eyeV = cameraPosition - wp;
        float earthV = max(0.0, 0.62 - 1.4 / 2.2 * abs(dot(eyeV.xz, acrossV)) / max(eyeV.y, 0.05));
        vec3 vine = vec3(0.860, 1.300, 0.560) * baseL * bright
          * (0.84 + 0.32 * mix(0.5, smoothstep(0.25, 0.80, n1h), 1.0 - smoothstep(0.03, 0.12, gFootM))) * (0.90 + 0.20 * smoothstep(0.30, 0.70, n1));
        float vf = fract(across / 2.2 + jit);
        float vHalf = 0.5 * (1.0 - earthV);
        float vrow = 1.0 - smoothstep(vHalf - 0.04, vHalf + 0.04, abs(vf - 0.5));
        float vshade = (1.0 - smoothstep(vHalf, vHalf + 0.10, abs(vf - 0.5))) * (1.0 - vrow) * step(0.5, vf);
        float vVis = uLandTier > 0.5 ? stripeAA(2.2, acrossV) : 0.0;
        // (wave 8: soft to near-invisible — the canopy's average with a trace of its rows near the camera)
        cropCol = mix(mix(earth, vine, 1.0 - earthV), mix(earth * (1.0 - 0.30 * vshade), vine, vrow), 0.30 * vVis);
      } else if (crop < 13.5) {
        // hay: a mown meadow, paler and yellower than the standing sward, its windrows every 6 m a greener line
        cropCol = aF * vec3(1.30, 1.12, 0.80);
        float wr = 1.0 - smoothstep(0.35, 0.65, abs(mod(across + jit * 11.0, 6.0) - 3.0));
        rows = -wr * 0.14 * tileVis(6.0) + sin(across * 2.094) * 0.04 * tileVis(3.0);
      } else if (crop < 14.5) {
        cropCol = vec3(0.600, 1.600, 0.427) * baseL * bright; // jute: tall, dark green
      } else if (crop < 15.5) {
        // slag tipped from the furnaces: black-grey, granular, a little blue in the fresh and rust in the weathered
        // (2026-10-07, Ironworks round 4, wave 223: "orange patches") a works' slag black-grey, its rust only a stain, its
        // soot in broad gradients (worksSlag); every other map's slag as it was
        cropCol = uLandE.w > 1.5 ? worksSlag(n1h, n2, jit)
          : mix(vec3(0.068, 0.068, 0.072), vec3(0.090, 0.072, 0.060), smoothstep(0.40, 0.75, n1h)) * (0.85 + 0.30 * jit);
        if (uLandE.w > 1.5 && uLandTier > 0.5) {
          // the wheels' and the tracks' ruts along the lot's run, a pair every 6–9 m, a darker pressed groove each (gone as
          // the footprint outgrows them)
          float pitchS = 6.0 + 3.0 * fract(jit * 3.71 + 0.41);
          float rq = (abs(fract(across / pitchS + jit * 2.3) - 0.5) * pitchS - 0.9) / 0.26;
          float rutS = exp(-rq * rq) * smoothstep(0.12, 0.45, 0.45 / max(gFootM, 1e-3));
          cropCol *= 1.0 - 0.26 * rutS;
          stoneLump *= 1.0 - 0.6 * rutS;
        }
        // its clinker near the camera: lumps a third paler where the glass catches, the gaps black
        cropCol *= 1.0 + stoneLump * 0.34;
        if (nrmOn) n.xy += vec2(stoneN - 0.5, 0.5 - stoneN) * 0.40 * stoneVis * inField * landW;
        // (round 4, wave 223: "flat … plates") a works' slag lot is tipped and trodden ground, not a sheet: its relief in
        // the light at ~0.7 and ~2 m (two octaves, gone as the footprint outgrows them)
        // (2026-10-10, the landing: High only, and read only where they show — tileVis(0.8) is 0 past a 0.2 m footprint)
        if (nrmOn && uLandE.w > 1.5 && uLandTier > 1.5 && gFootM < 0.2) {
          vec2 tr = nz(uv, 0.53, vec2(0.37, 0.19)).rg * 0.6 + nz(uv, 1.37, vec2(0.83, 0.47)).rg * 0.4 - 0.5;
          n.xy += tr * 0.55 * tileVis(0.8) * inField * landW;
        }
      } else if (crop < 16.5) {
        cropCol = vec3(0.16, 0.155, 0.15) * (0.88 + 0.24 * n1h) * bright; // ballast and hardcore: grey crushed stone
        cropCol *= 1.0 + stoneLump * 0.26; // its stones near the camera, their gaps shaded
        if (nrmOn) n.xy += vec2(stoneN - 0.5, 0.5 - stoneN) * 0.45 * stoneVis * inField * landW;
      } else if (crop > 18.5 && crop < 19.5) {
        // (2026-10-05, Ironworks) a court's gravel: river gravel and its fines, a warm grey, a shade paler on its dry
        // crowns; the lorries' wheels pressed into it in pairs of darker, smoother lanes along the court's run, each
        // pair its own by the court's draw, every 5–8 m (Medium and High); its stones near the camera
        vec3 grav = vec3(0.150, 0.140, 0.122) * (0.90 + 0.20 * n1h) * bright;
        if (uLandTier > 0.5) {
          float pitch = 5.0 + 3.0 * fract(jit * 5.31 + 0.17);
          float lw = abs(fract(across / pitch + jit * 1.7) - 0.5) * pitch;
          float lq = (lw - 0.85) / 0.22;
          float lanes = exp(-lq * lq) * smoothstep(0.12, 0.45, 0.45 / max(gFootM, 1e-3));
          grav *= 1.0 - 0.18 * lanes;
          stoneLump *= 1.0 - 0.7 * lanes; // the wheels' lanes pressed smooth
        }
        cropCol = grav * (1.0 + stoneLump * 0.30);
        if (nrmOn) n.xy = mix(n.xy, vec2(0.5), inField * landW * 0.6) + vec2(stoneN - 0.5, 0.5 - stoneN) * 0.35 * stoneVis * inField * landW;
      } else if (crop > 17.5) {
        // (2026-10-05, Ruinspires) hardstanding: the city's patched asphalt and concrete pours between the street rows —
        // a field one pour (asphalt, or concrete in 4 m slabs, by its draw), repaired in rectangles along its rows (newer
        // darker, older paler and greyer, their seams sealed), the old surface cracked with weeds in the cracks near the
        // camera, oil stains and the town's dust (the tier gate: Low draws the pour, its slabs and repairs — no read;
        // Medium adds its grain and stains, High its cracks)
        vec2 hq = vec2(dot(wp.xz, rowDir), dot(wp.xz, vec2(-rowDir.y, rowDir.x)));
        bool concretePour = fract(jit * 7.31 + 0.13) > 0.64;
        vec3 hard = concretePour ? vec3(0.150, 0.147, 0.140) : vec3(0.084, 0.084, 0.087);
        // (the urban fast path: each pattern is drawn while its period spans pixels and stands at its mean past that — the
        // grain's read skipped once its half metre is under ~4 px, the slabs' and the repairs' tones by their cells')
        bool hFast = luUrb; // (every hardstanding is a town's; the old path kept for any other)
        float hGrain = uLandTier > 0.5 && (!hFast || tileVis(0.53) > 0.004) ? nz(uv, 1.9, vec2(0.31, 0.57)).r : 0.5;
        hard *= 0.92 + 0.16 * hGrain;
        if (concretePour) {
          vec2 sl = fract(hq / 4.0);
          vec2 sd = min(sl, 1.0 - sl) * 4.0;
          hard *= 1.0 - 0.45 * (1.0 - smoothstep(0.02, 0.05 + gFootM, min(sd.x, sd.y))) * tileVis(4.0);
          float slabV = hFast ? tileVis(4.0) : 1.0;
          float slabH = slabV > 0.004 ? cellHash2(floor(hq / 4.0) + vec2(jit * 97.0, 3.0)).x : 0.5;
          hard *= 0.92 + 0.16 * mix(0.5, slabH, slabV);
        }
        vec2 hp = hq / vec2(5.2, 3.1), hpI = floor(hp), hpF = fract(hp);
        // (past its cells' visibility a repaired surface is its mean: three tenths repaired, half of them darker, half paler)
        float repV = hFast ? tileVis(3.1) : 1.0;
        vec2 hh = repV > 0.004 ? cellHash2(hpI + vec2(91.0 + jit * 53.0, 13.0)) : vec2(1.0, 0.0);
        float repair = step(hh.x, 0.30);
        vec2 he = min(hpF, 1.0 - hpF) * vec2(5.2, 3.1);
        float seamH = (1.0 - smoothstep(0.03, 0.06 + gFootM, min(he.x, he.y))) * repair * tileVis(0.6);
        vec3 hardMean = hard * (0.70 + 0.30 * 0.5 * (0.78 + 0.5)) + 0.30 * 0.5 * 0.5 * vec3(0.13, 0.128, 0.122);
        hard = mix(hardMean, mix(hard, hh.y > 0.5 ? hard * 0.78 : mix(hard, vec3(0.13, 0.128, 0.122), 0.5), repair), repV);
        hard *= 1.0 - 0.45 * seamH;
        float crackV = tileVis(0.5);
        float crackH = uLandTier > 1.5 && (!hFast || crackV > 0.004) ? (1.0 - smoothstep(0.0, 0.02 + gFootM, abs(nz(uv, 0.9, vec2(0.71, 0.29)).r - 0.5) * 0.12))
          * (1.0 - repair) * crackV : 0.0;
        hard = mix(hard * (1.0 - 0.45 * crackH), vec3(0.060, 0.070, 0.036), crackH * 0.35 * (1.0 - smoothstep(0.03, 0.08, gFootM)));
        float hStain = uLandTier > 0.5 ? smoothstep(0.62, 0.82, nzq(uv, 0.17, vec2(0.37, 0.83)).x) : 0.0;
        hard *= 1.0 - 0.22 * hStain;
        cropCol = hard;
        if (nrmOn) n.xy = mix(n.xy, vec2(0.5), inField * landW * 0.85);
      } else {
        // brownfield grass: a patchy, cured sward with bare ground between its clumps
        float bare = uLandTier > 0.5 ? smoothstep(0.52, 0.72, nzq(uvW, 0.11, vec2(0.71, 0.23)).x) : 0.0;
        cropCol = mix(aF * vec3(1.35, 1.15, 0.72), soilF * 0.95, bare);
      }
      if (crop > 0.5 && crop < 3.5 && uLandTier > 0.5 && gFootM < 0.04) {
        // (wave 83, Verdant's tree view: "sparse, headless straw blades over bare pale sand") a standing crop seen between
        // the grass tier's blades is more crop, not bare ground: its canopy of ears and their shade, a 5–6 cm mottle of
        // the noise read at its own level of detail (it averages to the field's calibrated tone with range, and is gone
        // by a 4 cm footprint) — the gaps dark and their colour deeper, the ears paler
        vec2 uE = vec2(0.8090 * uv.x - 0.5878 * uv.y, 0.5878 * uv.x + 0.8090 * uv.y);
        float ear = nz(uv, 1.7, vec2(0.31, 0.77)).r * 0.55 + nz(uE, 1.13, vec2(0.62, 0.18)).g * 0.45;
        float ec = clamp((ear - 0.5) * 2.4, -1.0, 1.0) * (1.0 - smoothstep(0.015, 0.04, gFootM));
        cropCol *= 1.0 + ec * vec3(0.50, 0.53, 0.62);
      }
      if (crop > 0.5 && crop < 3.5 && uLandTier > 0.5) {
        // tramlines: the sprayer's wheel tracks, a pair every 18–24 m, a darker crushed line each (a line 0.5 m wide
        // fades as the footprint outgrows it)
        float period = 18.0 + floor(jit * 4.0) * 2.0;
        float dT = abs(mod(across + jit * 37.0, period) - period * 0.5);
        float tq = (dT - 0.9) / 0.25;
        float tram = exp(-tq * tq) * smoothstep(0.12, 0.45, 0.5 / max(gFootM, 1e-3));
        rows -= tram * 0.22;
      }
      // (Ironworks: a works' ballast and gravel under its soot — a third darker)
      // (round 4: 0.66 → 0.58, and the soot's broad gradients over them as over the slag)
      if (uLandE.w > 1.5 && ((crop > 15.5 && crop < 16.5) || (crop > 18.5 && crop < 19.5))) cropCol *= 0.58 * (0.82 + 0.30 * smoothstep(0.25, 0.75, n2));
      cropCol *= (1.0 + rows * rowsShow) * fieldVar;
      a.rgb = mix(a.rgb, cropCol, inField * landW);
      // (an urban land use: the town's wear lies over its parcels — trodden, dusty, dug — at four tenths of the wear the
      // village draws on its bare ground)
      // (2026-10-07, Ironworks round 4: a works' wear is its cinder — toward the map's pale dirt it lifted every lot)
      if (uLandE.w > 0.5) a.rgb = mix(a.rgb, uLandE.w > 1.5 ? worksSlag(n1h, n2, 0.5) * 1.12 : uMeanD.rgb * vec3(1.02, 0.98, 0.92),
        clamp(mk.a * uTownWear * (0.35 + 0.65 * n1), 0.0, 1.0) * 0.40 * inField * landW);
      // (wave 21, the Verdant boundary at tank eye: "a dead-straight, unblended seam between the green grass field and the
      // golden wheat field") a worked field's edge is a feature: inside its grass margin lies the headland, 3–5.5 m where
      // the drill turned — the crop pressed flat and thinner with the soil showing in it, and the turning wheels' two arcs
      // along the edge (the tall-grass tier flattens and weeds the same strip; the margin itself grows rank and tall)
      // (the urban fast path: a lot ends on its line, a kerb or a fence — no drill turned in it, so no headland)
      if (bnd < 0.5 && crop > 0.5 && water < 0.5 && luEdge && uLandTier > 0.5 && !luUrb) {
        float headW = 3.0 + 2.5 * nEdge.y;
        float into = edgeW - marginM;
        float headL = inField * (1.0 - smoothstep(headW - 1.2, headW, into)) * (1.0 - track);
        vec3 soilM = mix(uMeanD.rgb * uSoilTint, vec3(reduxLuma(uMeanD.rgb * uSoilTint)), 0.35);
        vec3 worn = mix(cropCol, soilM, 0.25 + 0.20 * n1h) * vec3(1.05, 1.02, 0.96);
        float hq1 = (into - 1.1) / 0.32, hq2 = (into - 2.9) / 0.32;
        float arcs = (exp(-hq1 * hq1) + exp(-hq2 * hq2)) * smoothstep(0.12, 0.45, 0.5 / max(gFootM, 1e-3));
        a.rgb = mix(a.rgb, worn * (1.0 - 0.22 * arcs), headL * landW * 0.80);
      }
      // (the verdant establishing pair, hold 3: a turned field read as gravel or crumpled paper — the meadow's blade,
      // tussock and coarse-turf relief and their photo tone ran on under the soil; a sown field carries its own rows)
      gCropW = (crop > 0.5 && (crop < 12.5 || crop > 13.5)) ? inField * landW : 0.0;
      // (wave 274, Verdant's slope: a young crop's "bald, flat olive ground" between its tufts) a young green crop is a
      // short leafy sward: its ground keeps the sward's own blade, tussock and turf relief (a pasture's and a hay meadow's
      // do); its meadow patches, worn lips and sheet stay down with every sown field's (gCropW)
      gCropReliefW = (crop > 2.5 && crop < 3.5) ? 0.0 : gCropW;
      gSoilW = ((crop > 3.5 && crop < 4.5) || (crop > 10.5 && crop < 12.5) || (crop > 14.5 && crop < 16.5) || (crop > 18.5 && crop < 19.5))
        ? inField * landW : 0.0;
      gFieldWater = water * inField * landW;
      gPaddyWater = gFieldWater;
      if (water > 0.5 && nrmOn) n = mix(n, NRM_MEAN, gFieldWater);
      if (uLandTier < 0.5) {
        // (Low draws no boundary feature: the field's crop meets the sward of its margin and nothing else)
      } else if (bnd < 1.5) {
        // the margin: an uncultivated strip of rank grass, a shade darker and greener than the fields either side, lumpy
        // with its tussocks; a hedged boundary carries its hedge bank — the shrubs' dark base and their shade, broken
        // along its run, under the hedge's own trees and bushes (the vegetation tier seats them on the same line)
        // (waves 46–47: "without crisp parcel edges … hedgerows or farm lanes") the margin's rank grass is the boundary's
        // line from the ridge: a shade darker and greener than either field, so the strip reads at range
        // (2026-10-05, Ironworks — a works' ground, uLandE.w 2: no grass between its lots) a works' margin is its trodden
        // dirt, the soil half greyed and darkened, a little lumpy
        // (2026-10-07, round 4, wave 223: "white-outlined" lots — the trodden soil was paler than the slag) a works' margin
        // is a sooty seam of the lot's own ground, a shade darker and lumpy
        vec3 marginCol = uLandE.w > 1.5 ? a.rgb * (0.78 + 0.16 * n1h)
                                         : a.rgb * vec3(0.80, 0.93, 0.74) * (0.86 + 0.28 * n1h);
        a.rgb = mix(a.rgb, marginCol, (1.0 - inField) * (1.0 - track) * landW * (uLandE.w > 1.5 ? 0.90 : 0.80));
        if (hedgeL > 0.01) {
          float hb = hedgeL * (0.55 + 0.45 * smoothstep(0.30, 0.70, nEdge.z));
          // (a works' hedge is its birch scrub over cinder: a sooty base, not a green bank)
          a.rgb = mix(a.rgb, a.rgb * (uLandE.w > 1.5 ? vec3(0.56, 0.56, 0.53) : vec3(0.52, 0.60, 0.46)), hb * (1.0 - track) * landW * 0.85);
        }
      } else if (bnd < 2.5) {
        // a paddy's bund: a raised earth line half a metre wide, grassed on its top, between the water and the rice
        // (Caldera round 4, wave 359: "no paddy grid" — the bunds took the field's own green or the soil's dark, so past the
        // near fields the grid between the water and the rice was gone) the bund a little wider, its cut grass a paler,
        // drier green over the earth than the rice or the water either side, so the grid holds into the middle distance
        float bund = (1.0 - smoothstep(0.36, 0.66, edgeM)) * (1.0 - track);
        vec3 bundTop = mix(soilF * 1.05, vec3(1.55, 1.78, 0.78) * baseL * bright, 0.55 + 0.25 * n1h);
        a.rgb = mix(a.rgb, bundTop, bund * landW);
      } else {
        // a dry stone wall's footing: limestone rubble 0.8 m wide, broken into its stones and gaps and grown over in
        // places, its foot shaded on the field side (the round-2 chase frame: a pale unbroken strip read as a painted
        // path — the walls themselves are the scenery lane's to raise on this grid)
        // (wave 8: "separated by uniform pale-gray lines") a shade darker, more broken, grown over in more places
        // (2026-10-08, wave 287, Saltwind's close view: "a grey seam strip along its front edge") the scenery lane's walls
        // keep off the boulders, their aprons, the roads and the objective discs (fieldWorks.ts), so on many lines no wall
        // stands over this footing, and its unbroken band (a quarter strength at its weakest) read as a seam. It is the
        // clearance stones a karst field's edge carries with or without its wall: rubble in clumps with gaps between
        // them (about half the line bare, over decimetres and metres), the field's clasts' cream-grey, and the foot's
        // shade only where the stones lie
        float rubble = smoothstep(0.46, 0.66, n1h) * (0.45 + 0.55 * smoothstep(0.30, 0.70, n1));
        float wall = (1.0 - smoothstep(0.30, 0.55, edgeM + (n1h - 0.5) * 0.25)) * (1.0 - track) * rubble;
        vec3 stone = vec3(0.215, 0.205, 0.182) * (0.72 + 0.36 * fract(n1h * 7.3)) * (1.0 - 0.30 * smoothstep(0.55, 0.80, n1));
        a.rgb = mix(a.rgb, stone, wall * landW * 0.85);
        a.rgb *= 1.0 - 0.18 * (smoothstep(0.55, 0.75, edgeM) * (1.0 - smoothstep(0.85, 1.35, edgeM))) * rubble * landW;
      }
      if (track > 0.01 && uLandTier > 0.5) {
        if (bnd > 0.5 && bnd < 1.5) {
          // a polder's ditch along the long boundary: a metre and a half of still water between wet, rank banks
          // (2026-10-11, the map-revival lane; the sealed lane's vehicle frames on Tidegate Polders: "a drainage stream's
          // water surface runs down the dike face") still water lies level: the ditch's water shows only where the ground
          // is level (gone by ~4 degrees); on a tilted field (the road embankments' and the dykes' aprons lie at 5-7
          // degrees) the ditch is its dug channel — a dark, damp bottom of wet soil and rushes between its rank banks, no
          // water — and a dyke's batter (18 degrees) carries no ditch at all (the channel gone by ~12 degrees). The slope
          // is the face's own (the mesh triangle's) where it is steeper than the smoothed normal's, which still leans to the
          // sky over the first metres of a rising batter (cap11's frames, gated on the smoothed slope alone: the water ran
          // a third of the way up a gentle rise from the road, and the channel on the tilted field before the camera went)
          float ditchSlope = max(slope, 1.0 - abs(faceNrmT.y));
          float channelGate = 1.0 - smoothstep(0.012, 0.022, ditchSlope);
          float waterGate = 1.0 - smoothstep(0.0008, 0.0024, ditchSlope);
          float ditch = (1.0 - smoothstep(0.55, 0.85, edgeM)) * channelGate;
          float bank = (1.0 - smoothstep(0.85, 1.9, edgeM)) * (1.0 - ditch) * channelGate;
          a.rgb = mix(a.rgb, a.rgb * vec3(0.72, 0.82, 0.70), bank * track * landW);
          vec3 ditchFloor = mix(soilF * vec3(0.42, 0.40, 0.36), vec3(0.030, 0.036, 0.032), waterGate);
          a.rgb = mix(a.rgb, ditchFloor, ditch * track * landW);
          gFieldWater = max(gFieldWater, ditch * waterGate * track * landW);
        } else {
          // a track along the boundary line: trodden soil, two wheel ruts 1.7 m apart astride the line, grass on the crown
          // (wave 71, Frontier's close-up: the track "a ring of dirt … like a decal mask" — "its edge is too clean and too
          // red") a field track is two worn ruts in the grass, not a band of soil: grass stands on the crown between them
          // and mostly on their outer verges, the band's edge comes and goes along it (the edge-zone noise and the fine
          // breaker), and the trodden soil is the soil's own tone half greyed — a farm track's dust, not the clay's red
          // (wave 83: the lanes still "two thin, uniform grey-purple stripes painted flat onto pale sandy ground, with no
          // sunken tyre lanes, raised crown, berms or soil-matched mud"; Verdant: "crisp, uniform dark-grey stripes
          // straight into the distance like painted rails") a wheel lane is a groove: its floor 8 cm down between walls
          // of ~45°, a low berm of thrown-up soil along its outer lip. The walls' relief follows the cross-section, so
          // under the map's sun one wall is lit and the other shaded; the floor carries the sun-side lip's shadow (its
          // length the lip's height over the sun's elevation, across the lane) and the walls' occlusion; its soil is the
          // place's own, darker and damper toward the bottom — no tint of its own. Each lane wanders about its line and
          // swells and narrows along the track (landUse.ts trackLaneCentre / trackLaneHalfWidth: the grass tiers keep the
          // same lanes bare), and the track's wear comes and goes along it over tens of metres.
          float uT = dot(wp.xz, uLandRot);
          float sV = lu_sV(wp.xz, luB, luK, luT) - lu_laneM(uT); // across the lanes' meandering mid-line
          float side = sV < 0.0 ? -1.0 : 1.0;
          vec2 vW = vec2(-uLandRot.y, uLandRot.x) * side; // across the lane, away from the lanes' mid-line
          // (its edge ragged by the decimetre near the camera: the edge-zone noise swells and pinches it ±20 %)
          float lw = lu_laneW(uT, side) * (1.0 + (nEdge.z - 0.5) * 0.40);
          float qx = (abs(sV) - lu_laneC(uT, side)) / lw; // across the lane in its half-widths, + outward
          float aq = abs(qx);
          float crownG = 1.0 - smoothstep(0.30, 0.62, abs(sV));
          float bandT = track * smoothstep(0.0, 0.45, track + (nEdge.z - 0.5) * 0.9 + (n1h - 0.5) * 0.5);
          float use = 0.60 + 0.40 * smoothstep(0.25, 0.65, n1);
          // (wave 86: "constant-width strips edged by identical black lines on both sides over a flat grey-brown floor") a
          // lane's edge is broken by the stretch — its walls crumbled in places, its lip there and gone — by two
          // incommensurate waves along it
          float brk = 0.45 + 0.55 * smoothstep(-0.25, 0.55, sin(uT * 1.73 + side * 2.9) * sin(uT * 0.47 + side * 0.8 + 1.0));
          // the pixel's footprint across the lane (in half-widths): the lane, its floor and its wet bottom are box-filtered
          // over it (exact coverage of each interval), the walls' relief and the shadow's edge hold while a wall spans ~2 px
          float fq = max((abs(dot(gDwX, vW)) + abs(dot(gDwY, vW))) / lw, 0.25);
          float laneM = (clamp(qx + 0.5 * fq, -1.0, 1.0) - clamp(qx - 0.5 * fq, -1.0, 1.0)) / fq;
          // (the floor's share of the lane inside the pixel: at range the lane's colour is its floor and walls averaged)
          float floorM = (clamp(qx + 0.5 * fq, -0.6, 0.6) - clamp(qx - 0.5 * fq, -0.6, 0.6)) / fq / max(laneM, 1e-3);
          float wallVis = 1.0 - smoothstep(0.30, 0.65, fq);
          // (2026-10-07, Ironworks round 4: a works' track is trodden cinder, not the map's pale dirt)
          vec3 soilL = uLandE.w > 1.5 ? worksSlag(n1h, n2, 0.5) * 1.25 : soil.rgb * uSoilTint;
          // (wave 88: "pinkish-brown") the trodden soil half greyed, a breath of warmth left — the local soil, darker
          vec3 trodden = mix(soilL, vec3(reduxLuma(soilL)), 0.50) * vec3(1.02, 0.98, 0.92);
          // the floor: the same soil pressed, a shade darker, and damp in its wet stretches — never ink (wave 86)
          vec3 damp = mix(trodden * 0.80, mix(pow(max(soilL, vec3(1e-4)), vec3(1.25)) * 1.35, trodden * 0.70, 0.5), 0.6);
          // (wet and dry stretches of the floor along the lane, a few metres each: the breaker's two fields)
          float wetF = 0.55 + 0.45 * smoothstep(0.30, 0.70, n1h);
          // the light (wave 86: "no inner-wall shading"): only the wall turned from the sun goes dark, by how far it is
          // turned — a wall faces the lane's middle, −vW on the outer side, +vW on the inner — and the sun-side lip's shadow
          // lies on the floor beside it ((8 cm + the 2 cm berm) over the sun's elevation, across the lane); the other wall
          // catches the sun. A sun at the horizon or below shades no wall.
          float sA = dot(uSunDirW.xz, vW);
          float sunW = smoothstep(0.02, 0.15, uSunDirW.y);
          // (2026-10-08, waves 285–286a: "two hard black lines run edge to edge", "the wheel ruts are two hard black crack
          // lines rather than soft muddy tracks") the wall turned from the sun was darkened twice — by its relief normal
          // (below: a ~19° tilt off the sun) and by 0.45 of its colour here — over a band of 0.2 half-widths, so it drew an
          // ink line one or two pixels wide. The relief now carries the wall's own shade over a wider wall (0.40–1.05 of
          // a half-width), its colour a quarter darker at most, and the floor's shadow has a soft penumbra.
          float wallT = smoothstep(0.35, 0.70, aq) * (1.0 - smoothstep(0.90, 1.15, aq));
          float faceSun = -sign(qx) * sA;
          float wallDark = wallT * smoothstep(0.0, 0.5, -faceSun) * 0.22;
          float wallLit = wallT * smoothstep(0.0, 0.5, faceSun) * 0.08;
          float sLq = 0.10 * abs(sA) / max(uSunDirW.y, 0.08) / lw;
          float sh = (sA > 0.0 ? smoothstep(1.0 - sLq - 0.40, 1.0 - sLq + 0.25, qx) : 1.0 - smoothstep(-1.0 + sLq - 0.25, -1.0 + sLq + 0.40, qx))
            * (1.0 - smoothstep(0.85, 1.10, aq));
          float shade = mix(min(0.22 * sLq, 0.26), max(sh * 0.28, wallDark), wallVis) * brk * sunW; // unresolved: its mean
          vec3 laneCol = mix(trodden * 0.86, damp, floorM * wetF) * (1.0 - shade) * (1.0 + wallLit * wallVis * brk * sunW);
          float laneW = bandT * landW * laneM * use;
          // the band: the trodden soil on the lanes' verges (the crown between them keeps its grass), then the lanes;
          // the berm, a faint paler lip of thrown-up soil along a lane's outer edge where the lip stands
          float berm = qx > 0.0 ? smoothstep(0.95, 1.15, qx) * (1.0 - smoothstep(1.35, 1.75, qx)) * wallVis * (brk - 0.45) / 0.55 : 0.0;
          a.rgb = mix(a.rgb, trodden * (1.0 + 0.05 * berm), bandT * landW * clamp(0.22 * (1.0 - crownG) + 0.30 * berm * use, 0.0, 1.0));
          a.rgb = mix(a.rgb, laneCol, laneW);
          a.a = mix(a.a, a.a * mix(0.86, 0.70, floorM), laneW);
          gLaneSheen = laneW * floorM; // (wave 86: "no compacted sheen") the pressed floor's faint satin, in the roughness stage
          if (nrmOn && bandT * landW > 0.01 && wallVis > 0.001) {
            // the cross-section's slope along vW (m per m): the walls rise 8 cm over 0.65 of a half-width (2026-10-08: was
            // half a half-width — a steeper, narrower wall that drew as a line), the berm 2 cm — a breath of it in the
            // relief (the walls' light is the sun's own, above), broken with the walls
            float tw = clamp((aq - 0.40) / 0.65, 0.0, 1.0);
            float tb1 = clamp((qx - 0.95) * 5.0, 0.0, 1.0), tb2 = clamp((qx - 1.35) * 2.5, 0.0, 1.0);
            float hx = (sign(qx) * 0.08 * 9.23 * tw * (1.0 - tw) + 0.02 * (30.0 * tb1 * (1.0 - tb1) - 15.0 * tb2 * (1.0 - tb2))) / lw;
            n.xy = mix(n.xy, vec2(0.5), 0.6 * laneW) - vW * (0.32 * hx * wallVis * bandT * landW * use * brk);
          }
        }
      }
    }
  }
  // Ground lane (2026-10-03, round 77's open item "no floor darkening under the canopy"): the forest floor — leaf
  // litter over the soil, browner and a shade darker than the turf, broken by moss and by the sward that holds on in
  // the light gaps (a ~12 m field with no world period); on a snow map the snow lies thin under the conifers and the
  // needles and the soil show in the wells. Rock and the roads keep their own.
  if (woods > 0.02) {
    float gap = nzq(uvW, 0.021, vec2(0.13, 0.59)).x;
    float floorW = woods * (1.0 - 0.8 * fR) * (1.0 - roadCore);
    vec3 soilF = groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB).rgb;
    if (uReduxD.y > 1.5) {
      a.rgb = mix(a.rgb, soilF * vec3(0.80, 0.70, 0.62), floorW * smoothstep(0.55, 0.95, woods) * smoothstep(0.35, 0.75, gap) * 0.55);
    } else {
      vec3 litter = soilF * vec3(1.06, 0.86, 0.64) * (0.92 + 0.16 * n1h);
      vec3 floorCol = mix(litter, a.rgb * vec3(0.78, 0.96, 0.66), smoothstep(0.55, 0.80, gap) * 0.7);
      a.rgb = mix(a.rgb, floorCol, floorW * (uReduxD.y < 0.5 ? 0.85 : 0.5));
    }
  }
  // Terrain v2 (2026-10-01, grounded realism): the cover's own patchwork at 2–8 m. A meadow is never one green — paler
  // yellow-green swards, darker blue-green clumps, dead patches; a desert floor has its lag and its blown sand; a
  // snowfield its crust and its powder — at a scale below the macro fields and above the tile, where the tile's repeat
  // would otherwise be the only pattern. One non-repeating field (the 4- and 9-cell noise at a 17.5 m tile), inside the
  // gameplay band, by the climate's own hues and the map's strength (uReduxD.w).
  {
    // (ground lane, wave 46: the fields' "green, tan and dark-brown blotches") the sward's own 2–8 m patchwork is the
    // meadow's; a sown or turned field keeps its own tone (its wet and dry are the land use's fieldVar)
    float patchW = uReduxD.w * meadowG * (1.0 - smoothstep(70.0, 240.0, camDist)) * (1.0 - 0.85 * max(gCropW, gSoilW));
    if (patchW > 0.003) {
      vec2 hp = nzq(uvW, 0.057, vec2(0.31, 0.47)) - 0.5; // ground lane: no 17.5 m repeat (nzq)
      vec3 warmP = uReduxD.y < 0.5 ? vec3(1.07, 1.045, 0.84) : uReduxD.y < 1.5 ? vec3(1.035, 1.015, 0.97) : vec3(1.0, 1.0, 1.0);
      vec3 coolP = uReduxD.y < 0.5 ? vec3(0.88, 0.97, 0.93) : uReduxD.y < 1.5 ? vec3(0.96, 0.96, 0.975) : vec3(0.975, 0.985, 1.0);
      a.rgb *= mix(vec3(1.0), hp.x > 0.0 ? warmP : coolP, min(abs(hp.x) * 2.4, 1.0) * 0.55 * patchW);
      a.rgb *= 1.0 + hp.y * 0.12 * patchW;
    }
  }
  // Round 73b (2026-09-26): the borders themselves. Round 73 broke the transition's LINE (a height-and-noise mix) but
  // left both sides their own tone, so at 40–120 m — where the normals have mipped flat — a dirt patch met its turf
  // with nothing to see. A worn patch's edge is where the sod is torn and the soil lies open, darker and damper than
  // the patch's dusty middle; an outcrop's edge carries a rim of lichen or moss (by climate) where its high faces
  // stand out of the turf; a road's shoulder is trodden and gravelled. All three are albedo (they survive the mip
  // fade), all three vanish at full and zero coverage (a road stays a road, a field a field) and off the walls.
  {
    float lipG = uReduxB.x * (1.0 - projW) * (1.0 - farM * 0.7) * (1.0 - roadCore) * (1.0 - fMs)
      * (1.0 - max(gCropW, gSoilW)); // ground lane (farmland): a sown or turned field carries no worn patch's lip
    if (lipG > 0.002) {
      float lip = 4.0 * fD * (1.0 - fD) * (0.40 + 0.60 * n1h) * lipG;
      a.rgb *= 1.0 - 0.15 * lip;
      a.rgb = mix(a.rgb, a.rgb * vec3(0.93, 0.90, 0.85), lip * 0.5);
    }
    float rimG = uReduxB.z * (1.0 - fMs) * (1.0 - farM * 0.5) * (1.0 - roadCore);
    if (rimG > 0.002) {
      float rim = 4.0 * fR * (1.0 - fR) * smoothstep(0.25, 0.70, n1h * 0.55 + n2 * 0.45) * rimG;
      a.rgb = mix(a.rgb, a.rgb * uReduxC.rgb, rim * 0.85);
    }
    float vergeW = uReduxB.y * shoulder * fD * (1.0 - roadCore) * (1.0 - projW) * (1.0 - fMs)
      * (1.0 - smoothstep(90.0, 160.0, camDist)) * (1.0 - gRoadTex * 0.5);
    vergeW *= tileVis(1.2); // ground lane
    if (vergeW > 0.003) {
      // the road's own grit (the carriageway's clamped zero-mean rock grain) and a dusty, paler tone on the trodden verge
      float vgL = dot(texture2D(uAlbR, uv * 0.83).rgb, vec3(0.34, 0.45, 0.21));
      float vgM = dot(uMeanR.rgb, vec3(0.34, 0.45, 0.21)); // terrain v2: the rock tile's measured mean
      a.rgb *= 1.0 + clamp((vgL - vgM) * 1.3, -0.16, 0.20) * vergeW;
      a.rgb = mix(a.rgb, a.rgb * vec3(1.09, 1.06, 0.99), vergeW * 0.45 * (0.6 + 0.4 * n1hs));
      a.a = mix(a.a, max(a.a, 0.95), vergeW);
    }
  }
  // Round 73 (2026-09-25, the ground redux): snow. A snowfield is not one white sheet — the wind scours it to a
  // harder, cooler crust on the exposed patches and leaves powder in the lees (the macro), and combs it into sastrugi
  // and drift waves (the normal), both on the snow maps' own wind (2026-10-14: one heading meandering within bounded
  // warps; the per-cell swing multiplied the world position and ringed the snow — below). Off the arid ripple path: the
  // sand branch keeps its own gates and receipts.
  if (uReduxSnow.x > 0.001) {
    float scour = smoothstep(0.55, 0.85, n2w + (n1w - 0.5) * 0.30) * meadowG * (1.0 - fR);
    float powder = smoothstep(0.60, 0.92, meadowC) * meadowG * (1.0 - fR);
    a.rgb = mix(a.rgb, a.rgb * vec3(0.90, 0.93, 0.98), scour * 0.55 * uReduxSnow.x);
    a.rgb *= 1.0 + powder * 0.035 * uReduxSnow.x;
    gScour = scour * uReduxSnow.x; // round 73b: the crust is hard and takes a satin sheen
  }
  if (uReduxSnow.y > 0.001) {
    // 2026-10-14 (the engine-cs lane; media wave f1, 14 notes on Frosthollow at sunset: "concentric orange contour rings, a
    // banding or marbling artefact that reads like wood grain", Alpine by day: "a repeating swirl and ring texture"): the
    // trains' phases were the noise's contours, not the wind's. n1's 9.5 m and 21 m octaves at 0.9 cycle moved the drift
    // phase four times faster than the 15 m train itself (|grad| p50 0.29 against 0.067 cycles/m; n1h at 5 rad did the same
    // to the sastrugi), and the wind's heading and wavelength fields multiplied the world position (a chirp growing with
    // the distance from the map's centre): every crest and lee line closed into rings round the noise's extrema, repeated
    // at the texture's periods, and a sunset sun (3.5°) flipped each ring between full sun and none under the 4–17° tilt.
    // The trains run on the snow maps' wind now: a fixed heading's ramp plus warps bounded under the train's own wave
    // number (the drifts n2 and the 0.0009 field at 0.2 and 0.3 cycle, the sastrugi n2 and n1 at 0.25 and 0.2 cycle) —
    // the phase strictly monotone along the wind, so no contour closes (heading p99 ±20°, wavelength 11–21 m); the drifts
    // lie in fields (an amplitude on n2w, never a phase); and the tilt's share along the sun's heading, as the detail gain
    // will draw it (SPLAT_NORMAL_FRAG: twice the encoded delta times dk), stays within the larger of 0.35 of the sun's own
    // slope and that slope less 0.12 — every facet keeps the sun (a low sun lights the drift faces unevenly, never past the
    // terminator) and a high sun keeps the whole relief. CPU twin and receipt: snowDrifts.selftest.mjs.
    vec2 swind = vec2(0.6221, 0.7829); // normalize(0.62, 0.78): the snow maps' wind
    float sph = dot(uv, swind);
    float sast = sin(sph * 3.4 + ((n2 - 0.5) * 0.25 + (n1 - 0.5) * 0.2) * 6.2832) * (1.0 - smoothstep(30.0, 120.0, camDist));
    sast *= tileVis(1.85); // ground lane: the 1.85 m sastrugi wave
    // round 73b: the drift is a sawtooth — a long stoss slope climbing to a sharp lee crest that drops in a fifth of
    // the wavelength — so the drifts carry an EDGE (a shaded lee face under the lit crest line) that reads at range in
    // albedo where the normal has mipped away; round 73's sine was one more soft undulation
    float dwave = fract(sph * 0.0669 + (n2 - 0.5) * 0.2 + wOff.y * (0.3 / 48.0)); // wOff.y / 48: the 0.0009 field's G, centred
    float drift = (dwave < 0.8 ? dwave / 0.8 : (1.0 - dwave) / 0.2) * 2.0 - 1.0;
    // (2026-10-07, the ground lane; wave 182's Frosthollow bird under the overcast: "dark wiggly lines" over the open
    // snow; ported by salvage 240 onto the 10-14 trains) the lee band and the sawtooth's drop span a fifth of the 15 m
    // wave (about 3 m), and out to 420 m they were drawn unfiltered: past a pixel or two of footprint they aliased into
    // thin dark lines. Filtered to the pixel's footprint along the wind as the other far terms are (stripeAA): the drop
    // eases to the wave's own fundamental (0.744 · cos, its crest at 0.65 of the wave), the wave to its mean as its whole
    // period nears the pixel, the lee band to its mean (0.12)
    float edgeAA = stripeAA(0.2 / 0.0669, swind);
    drift = mix(0.744 * cos(6.2832 * (dwave - 0.65)), drift, edgeAA) * stripeAA(1.0 / 0.0669, swind);
    drift *= 0.2 + 0.8 * smoothstep(0.35, 0.70, n2w);
    float driftD = 1.0 - smoothstep(120.0, 420.0, effDist);
    float sw = uReduxSnow.y * meadowG * (1.0 - fR) * (1.0 - triW) * (1.0 - roadCore);
    vec2 sTilt = swind * clamp(sast * 0.5 + drift * driftD * 0.9, -0.3, 0.3) * sw;
    {
      float sHl = length(uSunDirW.xz);
      vec2 sH = uSunDirW.xz / max(sHl, 1e-4);
      float dkE = 2.0 * max(uDetailGain, 1e-3) * (1.0 + smoothstep(18.0, 45.0, camDist) * (1.0 - smoothstep(300.0, 600.0, camDist)));
      float fullA = 0.3 * sw * abs(dot(swind, sH)) + 1e-5;
      float tS = max(uSunDirW.y, 0.0) / max(sHl, 0.05); // the sun's own slope (tan of its elevation)
      float keepA = min(1.0, max(0.35 * tS, tS - 0.12) / (dkE * fullA));
      sTilt -= sH * dot(sTilt, sH) * (1.0 - keepA);
    }
    n.xy += sTilt;
    float lee = mix(0.12, smoothstep(0.78, 0.84, dwave) * (1.0 - smoothstep(0.88, 0.98, dwave)), edgeAA);
    a.rgb *= 1.0 + drift * 0.05 * sw * smoothstep(40.0, 120.0, effDist) * driftD;
    a.rgb *= 1.0 - lee * 0.13 * sw * uReduxC.w * smoothstep(15.0, 50.0, effDist) * (0.6 + 0.4 * n1hs);
  }
  // Round 73: the folds. The chunk vertices carry the relief's own curvature (an 8 m and a 24 m Laplacian baked
  // at build, terrainBuildSteps): a hollow holds moisture — darker, a shade greener on turf, less rough — and takes
  // less of the sky (gFoldAO, the indirect hook); a crest dries and lightens. Low frequency, so no distance fade.
  // round 73b: the thresholds reach further down the curvature (a gentle map's folds sit under 0.4) and the
  // drainage darkening / crest bleaching read stronger — macro variation the ground-mid view can see
  float hollow = smoothstep(0.06, 0.50, vFold);
  float crest = smoothstep(0.06, 0.50, -vFold);
  {
    float moist = hollow * uReduxFold.x * (1.0 - projW) * (1.0 - fMs) * (1.0 - roadCore);
    a.rgb *= 1.0 - 0.22 * moist;
    a.rgb = mix(a.rgb, a.rgb * vec3(0.94, 1.0, 0.92), moist * 0.5 * meadowG);
    a.rgb *= 1.0 + 0.09 * crest * uReduxFold.z * (1.0 - projW) * (1.0 - fMs);
    gFoldAO = 1.0 - uReduxFold.y * 0.35 * hollow * (1.0 - fMs);
  }
  // Terrain v2 (2026-10-01, grounded realism): exposure. A slope turned to the sun dries — its turf thins and pales,
  // straw shows, its soil is dust — and a slope turned away holds its moisture: darker, greener, mossier. On snow the
  // sun side crusts (a satin sheen) and the lee keeps its powder; on a desert the shaded side keeps its varnish. The
  // largest colour pattern of a real landscape follows its relief, so the ground keeps reading as terrain where the
  // tile detail has mipped away. The smooth geometric normal against the map's own sun; no fetch.
  if (uReduxD.x > 0.001) {
    float tilt = length(wn.xz);
    float facing = tilt > 1e-4 ? dot(wn.xz / tilt, normalize(uSunDirW.xz + vec2(1e-5))) : 0.0;
    float expo = facing * smoothstep(0.02, 0.26, slope) * uReduxD.x * (1.0 - fMs) * (1.0 - roadCore);
    vec3 sunMul = uReduxD.y < 0.5 ? vec3(1.07, 1.035, 0.89) : uReduxD.y < 1.5 ? vec3(1.06, 1.045, 1.01) : vec3(0.965, 0.975, 0.99);
    vec3 shadeMul = uReduxD.y < 0.5 ? vec3(0.88, 0.96, 0.90) : uReduxD.y < 1.5 ? vec3(0.91, 0.88, 0.86) : vec3(1.025, 1.025, 1.03);
    a.rgb *= mix(vec3(1.0), sunMul, max(expo, 0.0));
    a.rgb *= mix(vec3(1.0), shadeMul, max(-expo, 0.0));
    if (uReduxD.y > 1.5) gScour = max(gScour, max(expo, 0.0) * 0.6);
  }
  // mid-frequency relief + mottle (25-450 m): stroke-free bump from the
  // SMOOTH noise field gradient (texture normals reused at giant scales read
  // as scratch marks), so the midground never collapses into smooth felt
  {
    // r3: far edge is per-map (uMidFar; desert extends it to ~820 m so the
    // dapple carries the open erg past the old 480 m cutoff)
    float dMid = smoothstep(20.0, 55.0, effDist) * (1.0 - smoothstep(uMidFar * 0.46, uMidFar, effDist));
    // terrain v2: the gradient taps at the field's own isotropic level (the explicit-LOD noise reads above)
    vec2 uvA = uv * 0.017;
    float lodA = max(0.0, gNoiseLog + log2(0.017));
    float ha = textureLod(uNoise, uvA, lodA).r;
    vec2 ga = vec2(textureLod(uNoise, uvA + vec2(0.006, 0.0), lodA).r - ha,
                   textureLod(uNoise, uvA + vec2(0.0, 0.006), lodA).r - ha);
    vec2 uvB = uv * 0.0052;
    float lodB = max(0.0, gNoiseLog + log2(0.0052));
    float hb = textureLod(uNoise, uvB, lodB).g;
    vec2 gb = vec2(textureLod(uNoise, uvB + vec2(0.005, 0.0), lodB).g - hb,
                   textureLod(uNoise, uvB + vec2(0.0, 0.005), lodB).g - hb);
    // uMidRelief: per-map scale — bright low-sun sand turns this dapple into
    // a leopard-spot shadow field, so the desert runs it well under 1.0 and
    // leans on the anisotropic wind ripples for mid-frequency character.
    // This is landform relief, not road relief. Applying it to the compacted
    // carriageway made the smooth noise gradients behave like oversized
    // normal-map dents: black circular splotches remained even with CSM,
    // GTAO, tree shadows, and decals all disabled.
    // r5 terrain_environment: planar-noise dapple gated off slopes — its
    // gradient is meaningless down a face and printed streaks (corduroy kin)
    float dapG = (1.0 - triW * 0.85) * (1.0 - roadCore * 0.5); // 2026-09-12: half the landform dapple stays on the carriageway
    // These signed gradients are added before the final normal decode (x2).
    // Large gains made shallow turf look like crumpled metal. Soil relief
    // must also stop at the waterline: water owns its own wave normals.
    // terrain relief pass 2 (2026-09-12, owner: "flat, undetailed, less
    // textured than 1049e4e"): the 1049e4e midground ran this landform dapple
    // at 1.4 / 2.0; the later cut to 0.40 / 0.58 is what flattened the
    // 25-450 m band. Back to ~80 % of the reference, keeping the slope and
    // carriageway gates and the waterline stop the reference did not have.
    // ground lane (farmland, waves 46–47: the establishing views' "brush-stroke smear" on the fields): the 59 m octave's
    // gradient is a dapple of 1–5 m spots — on a sown or turned field it was the mottle, a meadow's tussocks where no
    // meadow grows. A field keeps the 192 m octave (its landform's roll) and its own tone (fieldVar)
    float dapField = 1.0 - 0.9 * max(gCropW, gSoilW);
    // (wave 69, Saltwind's tree view: "visible flat terracing bands in its slope, a stepped-heightmap look"; hold 27
    // turned the candidate terms off one at a time in the game's renderer and the bands went with uMidRelief alone)
    // the dapple is a field in plan: on a slope seen at a grazing angle its 1–5 m spots foreshorten into long bands
    // across the face, lit and shaded by a low sun — a ladder of terraces. On a slope the relief fades as the view
    // grazes it (flat ground keeps all of it). (264b, Main's flags from item 264's blind critics: Blackglass's meadow "dark
    // pocked dimples … rippled water", Monsoon's and Mangrove's phone chase "a grazing smear", the pasture strip behind
    // Steinburg's field2) a vegetated map's sward fades the same way on the flat: seen low over it, its 1–5 m spots
    // stretch into the same smear, and the detail normal (DK_RANGE_GAIN) and the sward's gain stacked them to ×3. The fade
    // runs on all of a vegetated map's open ground, not the meadow alone: Blackglass's phone frame kept "a scaly patch" on
    // the dry ground before its crater, where the meadow layer is thin (fields, arid and snow maps as they were)
    float vegGround = dapField * (1.0 - step(0.5, uReduxD.y));
    float vegSward = meadowG * vegGround;
    float midGraze = mix(1.0, smoothstep(0.15, 0.55, saturate(dot(normalize(cameraPosition - wp), wn))), max(smoothstep(0.01, 0.08, slope), vegGround));
    // ground lane (2026-10-05, local contrast, step 2 (b''): the dapple at twice its map's scale was the second ground
    // term, +11 % on Verdant's establishing view): a vegetated map's sward carries more of it — its tussocks' and hollows'
    // roll — where a field (dapField) and an arid or snow map (the leopard spots under a low sun) keep their own
    float swardGain = 1.0 + MID_SWARD_GAIN * vegSward;
    // (264b) the sward keeps the gain in its tone and gives up most of the relief: the roll it lent the tussocks read as
    // pits; in 264b's tuning stills 0.6 left faint pocks on Blackglass's phone frame and 0.25 left the meadow flat. The
    // cut spans all of a vegetated map's open ground: the graze fade spares a slope that faces the camera, and on the dry
    // ground's lighter patch before Blackglass's crater the full relief still read as "rows of dimples … rippled water"
    // (the critics' f4 phone frame), as on Longleaf's track ("dark leopard-spot patches on brown soil")
    float swardRelief = mix(1.0, SWARD_DAP_RELIEF, vegGround);
    n.xy -= (ga * 1.1 * dapField + gb * 1.55) * dMid * uMidRelief * dapG * swardRelief * (1.0 - fMs) * midGraze;
    float midN2 = nz(uv, 0.0089, vec2(0.71, 0.23)).g;
    a.rgb *= 1.0 + ((ha - 0.5) * 0.09 * dMid
                 + (midN2 - 0.5) * 0.12 * smoothstep(30.0, 90.0, camDist)) * uMidRelief * dapG * swardGain * (1.0 - fMs) * dapField;
    // rock gets its own coarse relief so cliff faces stay craggy at range —
    // wall-plane sample takes over on steep faces (r5). Mix the SAMPLES, not
    // the coordinates: coordinate blending smeared diagonal fur across every
    // partially-steep slope.
    // terrain v2: only on rock inside the mid band (three rock-normal taps ran under every fragment at weight zero)
    float rockRelW = fR * 0.6 * dMid * (1.0 - fMs) * (1.0 - gSnowRock);
    // (264b, Ironworks' slag tip beside its turned plot: "a crumpled tarp slope"; this lane's critics: "a quilted diamond
    // grid") on a paved map (Steinburg, the railyard, Ironworks) the rock layer's tile is its cobbles: this coarse tap laid
    // their joints, a few metres apart at its 24 m period, over the hillsides, tips and banks the material draws as its
    // bare ground (uPavedRock, above) — at range their relief is the bare ground's too
    bool pavedR = uPavedRock > 0.5;
    if (rockRelW > 0.002) {
    vec2 tRa;
    if (pavedR) tRa = texture2D(uNrmD, uv * 0.041).xy; else tRa = texture2D(uNrmR, uv * 0.041).xy;
    vec3 dnRa = vec3(tRa * 2.0 - 1.0, 0.0);
    vec3 dnR = dnRa;
    // (ground lane, 2026-10-07, with the strata's gates: the wall-plane tap where it has weight — at steepW 0 the mix
    // below returned dnRa exactly)
    if (steepW > 0.0) {
      vec3 dnRb;
      if (uBeddedR > 0.5) {
        // Round 55 (2026-09-24, round 49's open item: Titan's "fine wavy partings" on every ring wall inside 300 m).
        // The one-normal-map-at-a-time probe named uNrmR and the tap experiment named THIS sample: the procedural
        // sandstone tile is bedded (a 3 px seam notch at every bed boundary, normal strength 2.6), so projected in the
        // wall plane at a 24 m period it printed a parting every 0.9–2.8 m of world height, contour-tracing the relief
        // on every face, and no mip bias could remove it (a step's derivative stays a line at every level). On the
        // bedded maps the wall crag is analytic instead — buttress masses and ribs along the wall, leaning and ledged
        // with height (wallCragTilt), phased per cliff by one slow noise fetch per wall plane — so the walls keep
        // buttresses and recesses with no line locked to world height and no texture in the gradient (a
        // screen-derivative bump of the mip-sampled noise field was tried first and speckled the whole wall). The
        // planar ground tap (dnRa) and the photo-rock maps keep the tile.
        float phx = nz(gWallUVx, 0.0031, vec2(0.63, 0.21)).r;
        float phz = nz(gWallUVz, 0.0031, vec2(0.63, 0.21)).r;
        vec2 nxv = wallCragTilt(gWallUVx, phx);
        vec2 nzv = wallCragTilt(gWallUVz, phz);
        dnRb = vec3(-gWallSigns.y * nzv.x * gWallW, gWallSigns.x * nxv.x * (1.0 - gWallW), -mix(nxv.y, nzv.y, gWallW));
      } else {
        if (pavedR) dnRb = wallNormalDelta(texture2D(uNrmD, gWallUVx * 0.041).xy, texture2D(uNrmD, gWallUVz * 0.041).xy);
        else dnRb = wallNormalDelta(texture2D(uNrmR, gWallUVx * 0.041).xy, texture2D(uNrmR, gWallUVz * 0.041).xy);
      }
      dnR = mix(dnRa, dnRb, steepW);
    }
    n.xyz += dnR * rockRelW; // relief pass 2: 0.24 -> 0.6 (1049e4e ran 0.9), craggy rock at range
    }
  }
  // The Redrock lane, round 10 (uJebelFace.y): the jebel faces' beds, cross-bedding, joints, column facets and honeycomb in
  // the normal and the albedo (jebelFaceV2) — on the walls and the domes alike, to ~600 m
  if (uJebelFace.y > 0.0 && steepW > 0.0) {
    float jw = steepW * fR * (1.0 - gSnowRock) * (1.0 - smoothstep(380.0, 640.0, camDist));
    gJebelMatte = steepW * fR * (1.0 - gSnowRock);
    if (jw > 0.002) {
      // (its own slow phase field, not the crag's read: a cliff's joints and its buttresses wander independently)
      float fpx = nz(gWallUVx, 0.0031, vec2(0.29, 0.83)).r, fpz = nz(gWallUVz, 0.0031, vec2(0.29, 0.83)).r;
      float nearJ = 1.0 - smoothstep(30.0, 80.0, camDist);
      // (round 11: the honeycomb low on the walls and the domes' feet, where the salts work — not over whole domes)
      float tafJ = uJebelFace.z * (1.0 - smoothstep(40.0, 85.0, camDist)) * (1.0 - smoothstep(9.0, 17.0, wp.y));
      float yJ = wp.y - gBedWob;
      vec3 jx = vec3(0.0, 0.0, 1.0), jz = vec3(0.0, 0.0, 1.0);
      if (gWallW < 0.997) jx = jebelFaceV2(gWallUVx.x, yJ, fpx, nearJ, tafJ, gFootM);
      if (gWallW > 0.003) jz = jebelFaceV2(gWallUVz.x, yJ, fpz, nearJ, tafJ, gFootM);
      n.xyz += vec3(-gWallSigns.y * jz.x * gWallW, gWallSigns.x * jx.x * (1.0 - gWallW), mix(jx.y, jz.y, gWallW))
        * jw * uJebelFace.y * 0.5;
      a.rgb *= mix(1.0, mix(jx.z, jz.z, gWallW), jw);
    }
  }
  // horizontal strata banding on steep faces (mesa cliff walls), world-Y driven
  // r4 terrain_environment: band start 0.24 -> 0.36 slope (~31 deg -> ~40 deg)
  // — moderate DUNE flanks fell inside the old band and carried the sin-bed
  // stripes as "pink contour-band marbling over the sand" (desert critique);
  // strata now live only on genuine cliff faces
  // (ground lane, 2026-10-15; the maps critics, Aegis -0.80 and Redrock: "one smooth stretched ochre wall with a sawtooth
  // crest and no strata or ledges") a sheer face is bedded rock on every map: the beds' strength never under the map's
  // cliff floor past ~55 deg (uCliffStrata; Aegis' 0.16 and Redrock's 0.13 had faded to 40 % on exactly those faces)
  // (perf lane, 2026-10-15: its splat pruner drops a block whose gate is false over the folded map constants; the inner
  // gate reads a local, so this outer one, implied by it, lets a map without beds lose the whole block)
  if (uStrata > 0.001 || uCliffStrata > 0.001) {
  float strataK = max(uStrata, uCliffStrata * smoothstep(0.42, 0.62, slope));
  if (strataK > 0.001) {
    float steep = smoothstep(0.36, 0.58, slope) * rockGate; // r6: beds only on real mesa rock
    // (ground lane, 2026-10-07 — mr2's Aegis toggle hold: the block cost ~1.6 ms GPU p25 at Aegis' chase and bird. Every
    // term below is scaled by steep, so a fragment off the cliffs — most of a frame — ran the beds' six noise reads, the
    // formation's and the wall macro's for a zero result. The beds, the joints and the face tints run where steep > 0, the
    // formation where it has weight (max(fR, steep) > 0: it tints the rock wherever the rock shows); each skipped term was
    // an exact identity (a product with 1, a mix at weight 0), so the frame is unchanged to the bit)
    float bedY = wp.y - gBedWob;
    float pale = 0.0;
    if (steep > 0.0) {
      // r7: bed phase warped by the WALL-plane noise, not planar n2 — planar
      // n2 is sampled at grazing angles down a vertical face, so its rapid
      // horizontal gradient sheared the beds into wavy taffy along cliff tops.
      // n2Wall drifts slowly ALONG the wall: beds wander gently, stay bedded.
      // r8: per-cliff frequency/phase modulation — the fixed 1.9/0.57 wp.y
      // frequencies printed the SAME band ladder on every face at equal
      // altitude ("uniform synthetic strata"); gCliffJ wanders the frequency
      // ±30% and slides the phase several radians per cliff, and the band
      // amplitude itself breathes so some faces are strongly bedded, others
      // nearly massive rock.
      float bedF = 0.76 + gCliffJ * 0.60;
      // (ground lane: the beds weather away on the sheerest faces — the clefts and the joints' walls run massive)
      // (2026-10-15: the sheerest faces keep three quarters of their beds — at 40 % a gorge's wall read unbedded)
      float bedAmp = strataK * steep * (0.65 + gCliffJ * 0.7) * (1.0 - 0.25 * smoothstep(0.80, 0.97, slope))
        * (1.0 - 0.72 * uJebelFace.x); // (round 9: a jebel face's bedding is its relief, the paint under a third)
      // (2026-10-06, Titan's zigzag strata: bedF multiplied the absolute height as the wall basis's stretch did — the beds
      // tilted by y · ∇bedF, ~0.85 at 250 m) the per-cliff frequency as a bed-set stretch on the same 48 m band of the height,
      // the beds' phases at the mean frequency: a cliff's sets still thicken and thin by its own ±28 %, the shear bounded
      float bedH = bedY + (bedF / 1.06 - 1.0) * 7.6394 * sin((bedY + gCliffJ * 9.7) * 0.13090);
      // Round 49 (owner 2026-09-23, "Titan's marbled near walls — the round-35 wall texture reads as flowing water at
      // 300 m"): the uniform-isolation probe pinned the swirl on THIS block (zeroing uStrata calmed the sw-corner ring
      // wall; flat normals changed nothing). A continuous 3.3 m sine ladder (±30 %) lay over the bed tile's own 4–12 m
      // beds, and every band traced the smooth face's contours with nothing breaking it along the wall — dense, even,
      // wavy: water. Bedded sandstone reads as rock through a FEW thick beds of unequal thickness and tone, thin
      // recessed partings, joint blocks whose weathering tone steps along the wall, and dark varnish streaks below the
      // ledges. The fine laminae stay inside ~200 m, where they are laminae and not moiré.
      // (B1/B2 captures: a face-on wall's XZ pixel footprint is tiny, so effDist read the 300 m wall as near and the
      // laminae still drew the fine wavy lines there — they are gated by the TRUE camera distance, gone by 120 m)
      float lamW = 1.0 - smoothstep(40.0, 120.0, camDist);
      // terrain v2: the beds' height signals are non-periodic (bedSignal) by the map's irregularity (uReduxD.z)
      float lamina = mix(sin(bedH * 1.9 * 1.06 + n2Wall * 2.2 + gCliffJ * 9.3), bedSignal(bedH + n2Wall * 1.2, 0.067 * 1.06, gCliffJ), uReduxD.z);
      a.rgb *= 1.0 + lamina * bedAmp * 0.30 * lamW;
      // marker beds: the two long-period terms thresholded into discrete beds — a rust-stained bed 2–5 m thick every
      // 11–17 m on one term, a bleached caprock bed on the other — phase and thickness per cliff (gCliffJ) so no two
      // faces share a sequence, and a thin recessed parting under each rust bed inside 700 m
      float bedA = mix(sin(bedH * 0.57 * 1.06 + n2Wall * 1.9 + gCliffJ * 5.1), bedSignal(bedH + n2Wall * 3.3, 0.020 * 1.06, gCliffJ + 0.31), uReduxD.z);
      float bedB = mix(sin(bedH * 0.23 * 1.06 + n2Wall * 1.1 + 0.8 + gCliffJ * 3.7), bedSignal(bedH + n2Wall * 4.8, 0.0083 * 1.06, gCliffJ + 0.67), uReduxD.z);
      float rust = smoothstep(0.50, 0.82, bedA) * (0.55 + 0.45 * smoothstep(-0.3, 0.4, bedB));
      pale = smoothstep(0.55, 0.90, bedB) * (1.0 - rust);
      float parting = smoothstep(0.84, 0.97, -bedA) * (1.0 - smoothstep(300.0, 700.0, effDist));
      a.rgb = mix(a.rgb, a.rgb * vec3(0.80, 0.68, 0.62), rust * min(bedAmp * 2.6, 0.7));
      a.rgb = mix(a.rgb, a.rgb * vec3(1.16, 1.12, 1.04), pale * steep * 0.40 * (1.0 - 0.72 * uJebelFace.x));
      a.rgb *= 1.0 - parting * min(bedAmp * 1.6, 0.35);
    }
    // ground lane: two formations — under the boundary (wandering with the beds and its own ±m) the paler, harder
    // sandstone, above it the redder; the step is one bed thick, and it reads on the rock wherever the rock shows
    if (uFormation.x > -1e8 && max(fR, steep) > 0.0) {
      float fy = bedY - uFormation.x + (nz(wp.xz, 0.0071, vec2(0.83, 0.41)).g - 0.5) * 2.0 * uFormation.y
        + (nz(wp.xz, 0.031, vec2(0.17, 0.53)).g - 0.5) * 0.7 * uFormation.y;
      float upper = smoothstep(-uFormation.z, uFormation.z, fy);
      // (round 11, the gauntlet's wave 282: "one hard, smeared horizontal band running straight across every wall segment
      // at the same height" — the contact ragged at a 140 m and a 32 m wander, and on the walls the pale formation's wash
      // hanging below it in drips, a metre or two wide and 3-14 m long, down the fall line)
      if (steep > 0.0 && fy < 0.0 && fy > -16.0) {
        float lodP = max(0.0, gNoiseLog + log2(0.09));
        float drip = mix(textureLod(uNoise, gWallUVx * vec2(0.09, 0.0) + vec2(0.41, 0.77), lodP).r,
                         textureLod(uNoise, gWallUVz * vec2(0.09, 0.0) + vec2(0.41, 0.77), lodP).r, gWallW);
        float dlen = 3.0 + 11.0 * mix(textureLod(uNoise, gWallUVx * vec2(0.023, 0.0) + vec2(0.63, 0.12), lodP).g,
                                      textureLod(uNoise, gWallUVz * vec2(0.023, 0.0) + vec2(0.63, 0.12), lodP).g, gWallW);
        upper = max(upper, smoothstep(0.62, 0.84, drip) * (1.0 - smoothstep(0.3 * dlen, dlen, -fy)) * steep * 0.85);
      }
      // (the Redrock lane, 2026-10-07: each formation is a colour on the rock's own luminance — a pale sandstone a buff or
      // cream, not a lighter red; Redrock, the one map with a formation, sets both)
      // (round 10, the gauntlet's wave on Redrock: the tiers' ledges, sunlit over a shadowed face, took the pale tint on
      // their bright planar sample to near white — the luminance the tint reads is capped at a red sandstone's)
      float formL = min(dot(a.rgb, vec3(0.30, 0.59, 0.11)), 0.2);
      vec3 formCol = mix(mix(a.rgb, formL * uFormationLow.rgb, uFormationLow.w),
                         mix(a.rgb, formL * uFormationUp.rgb, uFormationUp.w), upper);
      a.rgb = mix(a.rgb, formCol, max(fR, steep));
    }
    if (steep > 0.0) {
      // joint blocks and varnish where the beds are authored strongly (Titan 0.22 and Skybridge 0.18 full, Copper Mesa
      // and Mars 0.12 six tenths, the desert's 0.10 four tenths, Caldera / Badlands none)
      float jointAmp = smoothstep(0.06, 0.16, strataK) * steep;
      if (jointAmp > 0.002) {
        // blocks ~9 m along the wall and ~5 m tall, one weathering tone per block: the noise texture read at block
        // centres in BOTH wall projections and mixed by the axis weight (samples, never coordinates); the block index
        // steps 95 / 158 texels so neighbouring blocks decorrelate, and the smooth noise's ±0.2 is stretched to a tone
        // terrain v2: one texel per block (level 0) — the implicit level spiked at every block border, where floor() jumps
        float block = mix(textureLod(uNoise, floor(gWallUVx / vec2(9.0, 5.0) + gCliffJ * 3.0) * vec2(0.373, 0.617) + vec2(0.31, 0.77), 0.0).r,
                          textureLod(uNoise, floor(gWallUVz / vec2(9.0, 5.0) + gCliffJ * 3.0) * vec2(0.373, 0.617) + vec2(0.31, 0.77), 0.0).r, gWallW);
        block = clamp((block - 0.5) * 2.4, -0.5, 0.5);
        a.rgb *= 1.0 + block * uWallWeather.x * jointAmp;
        // varnish: along-wall noise stretched ~17:1 down the face, darkest under the pale caprock beds
        float lodS = max(0.0, gNoiseLog + log2(0.010));
        float streak = mix(textureLod(uNoise, gWallUVx * vec2(0.010, 0.0006) + vec2(0.61, 0.29), lodS).g,
                           textureLod(uNoise, gWallUVz * vec2(0.010, 0.0006) + vec2(0.61, 0.29), lodS).g, gWallW);
        streak = smoothstep(0.50, 0.80, streak) * (0.5 + 0.5 * pale);
        a.rgb = mix(a.rgb, a.rgb * vec3(0.66, 0.64, 0.66), streak * uWallWeather.y * jointAmp);
      }
      // The Redrock lane, round 10 (uJebelFace.w; the gauntlet's wave 270: "desert-varnish streaks running down from the
      // rim, dark and patchy"): the run-off from the pale Disi over the red cliffs — streaks of every width (narrow
      // 0.4-1.5 m, broad 2-8 m), each starting at the formation's contact and running 8-60 m down its own length, dark
      // brown-black, patchy along it; under the contact only (the Disi above stays pale)
      if (uJebelFace.w > 0.0) {
        float lodV1 = max(0.0, gNoiseLog + log2(0.040)), lodV2 = max(0.0, gNoiseLog + log2(0.011));
        float v1 = mix(textureLod(uNoise, gWallUVx * vec2(0.040, 0.0016) + vec2(0.17, 0.41), lodV1).r,
                       textureLod(uNoise, gWallUVz * vec2(0.040, 0.0016) + vec2(0.17, 0.41), lodV1).r, gWallW);
        float v2 = mix(textureLod(uNoise, gWallUVx * vec2(0.011, 0.00055) + vec2(0.53, 0.07), lodV2).g,
                       textureLod(uNoise, gWallUVz * vec2(0.011, 0.00055) + vec2(0.53, 0.07), lodV2).g, gWallW);
        float vl = mix(textureLod(uNoise, gWallUVx * vec2(0.021, 0.0) + vec2(0.71, 0.23), lodV2).b,
                       textureLod(uNoise, gWallUVz * vec2(0.021, 0.0) + vec2(0.71, 0.23), lodV2).b, gWallW);
        float below = (uFormation.x > -1e8 ? uFormation.x : 60.0) - bedY;
        float len = 8.0 + 52.0 * vl;
        float run = smoothstep(-1.5, 2.0, below) * (1.0 - smoothstep(len * 0.55, len, below));
        float varn = max(smoothstep(0.54, 0.80, v1) * 0.8, smoothstep(0.48, 0.74, v2)) * run;
        a.rgb = mix(a.rgb, a.rgb * vec3(0.42, 0.37, 0.36), varn * uJebelFace.w * steep * 0.85);
        float wash = (1.0 - smoothstep(0.10, 0.24, v2)) * (1.0 - varn) * smoothstep(0.0, 6.0, below);
        a.rgb = mix(a.rgb, a.rgb * vec3(1.10, 1.06, 1.02), wash * uJebelFace.w * steep * 0.25);
      }
      // r8 per-cliff color drift: warm iron-stained faces vs paler washed faces
      // r4: 0.5 -> 0.30 and flush 0.22 -> 0.12 — the stacked warm shifts were
      // the residual PINK cast in the marbled-cliff read
      a.rgb = mix(a.rgb, a.rgb * vec3(1.07, 0.985, 0.91), steep * gCliffJ * 0.30);
      a.rgb = mix(a.rgb, a.rgb * vec3(1.03, 0.95, 0.88), steep * 0.12); // baked iron-oxide faces
      // r7 macro-variation octave (wall-space): breaks the uniform band print
      // into distinct rock masses / weathered faces along the wall run
      float wallMac = wallNoiseG(0.011, vec2(0.19, 0.67));
      a.rgb *= 1.0 + (wallMac - 0.5) * 0.30 * steep;
    }
  }
  }
  // far-cliff detail rescue: the mip-biased macro fade flattens steep rock
  // faces past ~300 m into featureless sheets — re-project the rock layer at
  // a coarse world scale + its normals so distant mesa/cut walls stay craggy
  {
    // (2026-10-07: nor on a terrace riser, a dry-stone wall: its coursing is the riser pass's)
    float farRock = fR * farM * (1.0 - gSnowRock) * (1.0 - gRiserW); // ground lane (wave 62): not the rock's grain on the snow lying on it
    if (farRock > 0.003) {
      // wall-plane sample takes over on steep faces (r5). Mix SAMPLES, not
      // coordinates — coordinate blending smeared diagonal fur streaks across
      // every partially-steep slope (the gold "furry" mesa flanks).
      // (ground lane, 2026-10-07, with the strata's gates: the wall-plane work here — the albedo's two projections, the
      // masses', the ledges' noise and bed signal, the normal's two — runs where the wall projection has weight; at
      // steepW 0 each was an exact identity, a mix at weight 0 or a product with 1)
      vec3 rrC = texture2D(uAlbR, uv * 0.031).rgb;
      if (steepW > 0.0) rrC = mix(rrC, wallTex(uAlbR, 0.031), steepW);
      vec4 rr = vec4(rrC, 1.0);
      // LUMINANCE-only modulation at reduced strength (r3): the rgb multiply
      // compounded the rock tint with itself and saturated far walls toward
      // maroon; value-only variation keeps the crag without the color drift
      float rrL = dot(rr.rgb, vec3(0.36, 0.42, 0.22));
      a.rgb = mix(a.rgb, a.rgb * (0.80 + rrL * 0.40), farRock * 0.45);
      // Round 35 (owner 2026-09-21, "stuff in background should never be flat"): a wall at 300–700 m kept one
      // luminance octave and a fifth of a coarse normal, so Redrock's outland walls read as one brown sheet. Three
      // more structures, all in the wall plane and all gated to STEEP rock at range so the near cliffs keep their
      // look: (a) rock masses — buttresses and recesses ~90 m across from the same layer sampled coarser;
      // (b) bed ledges — a ~14 m world-height ladder, its shelf lit and its seam shaded, warped along the wall by
      // the per-cliff field so no two faces share a band, carried in albedo where the normals have mipped away
      // (full strength on bedded maps, half on the rest); (c) the coarse normal at wall strength.
      float wallFar = farRock * steepW;
      if (steepW > 0.0) {
        float rrM = dot(wallTex(uAlbR, 0.011), vec3(0.36, 0.42, 0.22));
        a.rgb *= 1.0 + (rrM - 0.5) * 0.36 * wallFar;
        // Round 49: the ladder's along-wall wander 2.6 → 1.0 rad (±5.8 m per 50 m was a third wave system on top of
        // the tile beds and the marker beds; ±2.2 m reads as a gentle fault, not a swell)
        float ledgeWarp = wallNoiseG(0.02, vec2(0.31, 0.77));
        float ledgePhase = wp.y * 0.45 + gCliffJ * 7.0 + ledgeWarp * 1.0;
        float ledge = mix(sin(ledgePhase), bedSignal(wp.y + ledgeWarp * 2.2, 0.016, gCliffJ + 0.53), uReduxD.z); // terrain v2
        float ledgeAmp = mix(0.5, 1.0, smoothstep(0.02, 0.12, uStrata)) * wallFar;
        // (skies lane, 2026-10-06: a snow map's exposed rock keeps its beds at full strength — the snow ledges above lie on
        // these shelves, the seams between them stay dark rock)
        if (uReduxD.y > 1.5) ledgeAmp = wallFar;
        ledgeAmp *= 1.0 - 0.75 * uJebelFace.x; // (round 9: the jebel faces' far ladder too)
        a.rgb *= 1.0 + (smoothstep(0.35, 0.9, ledge) * 0.10 - smoothstep(0.35, 0.9, -ledge) * 0.16) * ledgeAmp;
      }
      vec3 rn = vec3(texture2D(uNrmR, uv * 0.019).xy * 2.0 - 1.0, 0.0);
      if (steepW > 0.0) {
        vec3 rnWall = wallNormalDelta(texture2D(uNrmR, gWallUVx * 0.019).xy,
                                      texture2D(uNrmR, gWallUVz * 0.019).xy);
        rn = mix(rn, rnWall, steepW);
      }
      // 0.55 (r5, was 0.9): under a low sun the full-strength coarse normals
      // rendered far flanks as glittery fur instead of crag; round 35 adds back a quarter on genuine walls only
      n.xyz += rn * farRock * (0.22 + 0.24 * steepW);
    }
  }
  // wind-aligned sand ripples: anisotropic normal waves instead of dot noise.
  // Two wavelengths: ~2 m gameplay-range ripples + ~11 m dune-face waves that
  // still resolve in establishing shots.
  // Coastal maps use grass as G and beach sand as D. Their wind ripples
  // belong only to the existing shore apron, not inland pasture/road dust.
  // Dry dune maps retain full coverage and their exact existing response.
  float sandCoverage = uRipple.w > 0.5 ? seaSand : 1.0;
  if (uRipple.z * sandCoverage > 0.001) {
    // Round 43 (AAA program check 8, owner audit "dune faces carry dark parallel ripple bands at every range — a
    // corduroy repeat" on the desert and Oasis): every ripple and bedform wave below was phase-locked to ONE authored
    // wind vector, so the whole basin printed parallel bands of one heading and one spacing at any distance. A dune
    // field's local wind swings with the dunes themselves: rotate the authored wind per ~400 m cell (±25°) and again
    // per ~90 m cell (±10°), and stretch the wavelength ±25 % per ~250 m cell, so no two trains share a heading or a
    // spacing. The authored direction stays the mean; near-field grain and the shore gate are unchanged.
    // terrain v2: the trains (sandWaves above) — the 2.2 m ripples to 150 m and the 11 m dune-face waves to 300 m (the
    // round-43 field's own two wave numbers and amplitudes) share 36 m cells turned within ±20° of the map's wind, bent
    // by one bounded sinuosity field; the dune bedforms (26 m) ride 260 m cells within ±26°. Same gates and tilt cap.
    vec2 wind0 = uRipple.xy;
    float rMod = 0.55 + 0.9 * nz(uv, 0.0064, vec2(0.83, 0.41)).g;
    float sinuosity = nz(uv, 0.019, vec2(0.0)).r * 1.6;
    float rw = uRippleNear * (1.0 - fR) * (1.0 - triW * 0.9) * (1.0 - fMs) * sandCoverage;
    // (wave 11, Sunscar Oasis: the ring's mesas striped by the floor's ripple trains) a gate-less sand map keeps its trains
    // and bedforms on the battlefield: past the edge its ring is a backdrop of mesas and dunes at 0.5–3 km
    float ringNoTrains = uRockGate < 0.5 && uRipple.w < 0.5 ? 1.0 - outsideW : 1.0;
    rw *= ringNoTrains;
    // Ground lane (2026-10-03, the coordinator's Sirocco smoke frames: "regular, high-contrast dark stripe bands across
    // the whole valley floor at chase range, a few metres apart"): the near train ran at 2.2 m (a megaripple's spacing,
    // not a ripple's) with a 0.34 tilt cap, phase-locked over 36 m cells. Real wind ripples are fine crests — the near
    // train now runs at 0.38 m and fades out by 45 m; the 11 m megaripples are a third as strong; the cells are 22 m
    // and swing ±0.6 rad; the tilt caps at 0.12; and both ride the loose sand sheets only — between them a valley floor
    // is smooth, lag-strewn sand
    float sheet = smoothstep(0.42, 0.68, nzq(uvW, 0.0061, vec2(0.29, 0.61)).x);
    float nearRip = (1.0 - smoothstep(12.0, 45.0, camDist)) * sheet * 0.5;
    float megaRip = 0.36 * (1.0 - smoothstep(80.0, 220.0, camDist)) * rMod * (0.3 + 0.7 * sheet);
    nearRip *= tileVis(0.38); megaRip *= tileVis(11.4); // ground lane: each train fades as its period nears the pixel
    // (wave 8, coastal sky-w: "perfectly regular parallel ripple stripes" on the strand) the arid maps' sand seas keep
    // their trains; a green map's dune band keeps a trace of them
    if (uReduxD.y < 0.5) { nearRip *= 0.25; megaRip *= 0.4; }
    if (rw * max(nearRip, megaRip) > 0.0005) {
      // (264b) the crests bend along their run (n1h, 2–5 m, and the ripples' own read, 1–4 m: a crest wanders up to half
      // a spacing within a few metres) and stand in patches — strong and faint stretches of 10–20 m (n1), and within them
      // crests that end and begin again every metre or two (the ripples' own read). The noise texture's channels hold
      // 4–9 (R) and 2–5 (G) cycles a tile and sit within about ±0.12 of their middle: the windows below are that narrow
      vec4 ripN = nz(uv, 0.11, vec2(0.37, 0.71));
      nearRip *= (0.35 + 0.65 * smoothstep(0.40, 0.60, n1)) * (0.2 + 0.8 * smoothstep(0.42, 0.58, ripN.r));
      vec2 ripPh = vec2(sinuosity + (n1h - 0.5) * 22.0 + (ripN.g - 0.5) * 9.0, sinuosity * 0.4 + (n1h - 0.5) * 2.0);
      vec2 rSlope = sandRipples(uv, wind0, 22.0, 0.6, ripPh, vec2(16.5, 0.55), vec2(nearRip, megaRip));
      rSlope *= rw;
      float rLen = length(rSlope);
      if (rLen > 0.12) rSlope *= 0.12 / rLen;
      n.xy += rSlope * (1.0 - 0.8 * smoothstep(0.004, 0.035, slope));
    }
    float bedMod = smoothstep(0.30, 0.72, nz(uvW, 0.0035, vec2(0.67, 0.23)).r);
    // terrain v3 (2026-10-02, the ring census): dune bedforms belong to the sand sea, not to the flanks of a range — on
    // the ring's moderate faces (15–28°, below the wall band) the 26 m trains printed a corrugated chevron sheet over
    // every desert mountain at 1–2 km. Gentle sand only.
    float bedW = min(uRipple.z * 2.2, 1.0) * bedMod * (1.0 - fR) * (1.0 - roadCore)
               * (1.0 - triW) * smoothstep(60.0, 170.0, effDist) * (1.0 - smoothstep(0.035, 0.09, slope))
               * ringNoTrains * (1.0 - fMs) * sandCoverage;
    if (bedW > 0.002) {
      float bed;
      vec2 bedSlope = sandWaves(uv, wind0, 260.0, 0.45, nz(uv, 0.0021, vec2(0.19, 0.57)).g * 2.0, vec2(0.24, 0.0), vec2(1.0, 0.0), bed);
      // Round 43: the albedo band is what survives to the horizon; past ~320 m it eases to half so the far basin reads as
      // dune trains fading with distance rather than a printed sheet (the normal wave already mips away out there).
      float bedFar = 1.0 - 0.5 * smoothstep(320.0, 640.0, effDist);
      a.rgb *= 1.0 + bed * 0.08 * bedW * bedFar; // ground lane: a low-contrast undulation, not a painted band (was 0.15)
      n.xy += bedSlope * 0.35 * bedW;
    }
    float sandFaceW = triW * (1.0 - fR) * (1.0 - fMs) * sandCoverage;
    if (sandFaceW > 0.01) {
      vec3 wg1 = texture2D(uNrmG, gWallUVx * 0.55).xyz;
      vec3 wg2 = texture2D(uNrmG, gWallUVz * 0.55).xyz;
      vec3 wgn = wallNormalDelta(wg1.xy, wg2.xy);
      // r7: fade 320 -> 560 m — the 300-500 m dune flanks lost every detail
      // pass at once and any residual shading isoline printed bare (part of
      // the "terracing" read); the wall-plane grain now carries those faces
      n.xyz += wgn * 0.65 * sandFaceW * (1.0 - smoothstep(160.0, 560.0, effDist));
      // slope-aligned ripple detail on the same faces: anisotropic waves in
      // the wall frame (V = world height, so crests run along the contour —
      // real wind ripples on a slip face) mask any residual banding
      {
        float wRip = mix(sin(gWallUVx.y * 7.3 + nz(gWallUVx, 0.05, vec2(0.0)).r * 4.0),
                         sin(gWallUVz.y * 7.3 + nz(gWallUVz, 0.05, vec2(0.0)).r * 4.0), gWallW);
        // terrain v2: a slip face carries grain flows, not contour ripples — the contour wave runs at a third
        // terrain v3: and by the TRUE camera distance as well (round 49's lesson: a face-on wall's footprint reads near,
        // so a 0.9 m contour wave survived on the ring's sand faces at a kilometre and aliased into chevrons)
        float wRipW = sandFaceW * (1.0 - smoothstep(200.0, 620.0, effDist)) * (1.0 - smoothstep(150.0, 450.0, camDist)) * 0.10;
        wRipW *= tileVis(0.86); // ground lane
        vec2 hDir = wn.xz / max(length(wn.xz), 1e-4); // fall-line in the map plane
        a.rgb *= 1.0 + wRip * 0.12 * wRipW;
        n.xy += hDir * wRip * wRipW;
      }
      // avalanche flow tongues: value streaks running down the fall line
      // (variation ALONG the wall run = vertical flow structure)
      float flow = mix(
        sin(gWallUVx.x * 1.7 + nz(gWallUVx, 0.06, vec2(0.0)).r * 5.0),
        sin(gWallUVz.x * 1.7 + nz(gWallUVz, 0.06, vec2(0.0)).r * 5.0), gWallW);
      float wgA = mix(texture2D(uAlbG, gWallUVx * 0.10, 1.0).g,
                      texture2D(uAlbG, gWallUVz * 0.10, 1.0).g, gWallW);
      // terrain v3: the 3.7 m flow sine fades by the true camera distance (unmipped, it aliased on the far sand faces)
      flow *= 1.0 - smoothstep(250.0, 600.0, camDist);
      flow *= tileVis(3.7); // ground lane
      a.rgb *= (1.0 + flow * 0.05 * sandFaceW) * (0.88 + wgA * 0.24 * sandFaceW + (1.0 - sandFaceW) * 0.12);
      a.rgb *= 1.0 - sandFaceW * 0.07; // slip-face definition vs the blown flats
    }
  }
  // r3 terrain_environment: desert macro sheet variation — the bowl between
  // the mesas was near-uniform pale cream at establishing range. Broad
  // (~120-400 m) warped fields: darker granular gravel-lag basins and pale
  // wind-scoured sheets, gated off rock/road so the landforms keep their own
  // material response.
  if (uSandMacro > 0.001) {
    float smA = nz(uvW, 0.0024, vec2(0.13, 0.83)).r;
    float smB = nz(uvW, 0.0009, vec2(0.77, 0.31)).g;
    float openW = (1.0 - fR) * (1.0 - roadCore) * (1.0 - projW) * uSandMacro * (1.0 - fMs);
    float gravelW = smoothstep(0.56, 0.82, smA + (n1 - 0.5) * 0.24) * openW;
    float grainG = texture2D(uNoise, uv * 0.11 + vec2(0.41, 0.09)).r;
    vec3 gravelCol = a.rgb * vec3(0.80, 0.755, 0.70) * (0.90 + grainG * 0.20);
    a.rgb = mix(a.rgb, gravelCol, gravelW * 0.8);
    a.a = mix(a.a, max(a.a, 0.92), gravelW * 0.5); // lag surfaces run matte
    float scourW = smoothstep(0.60, 0.90, smB) * openW * (1.0 - gravelW);
    a.rgb = mix(a.rgb, a.rgb * vec3(1.055, 1.035, 1.0), scourW * 0.55);
    // r6: brightest-texel shoulder — open sand at ~1.2+ linear tonemapped to
    // blown paper (critique: "bright sand faces partially blown out"); trim
    // only the top of the albedo range so texture survives the ACES shoulder
    float sandLum = dot(a.rgb, vec3(0.34, 0.42, 0.24));
    a.rgb *= 1.0 - smoothstep(0.60, 0.95, sandLum) * 0.10 * uSandMacro;
  }
  // r6 terrain_environment: UNCORRELATED mid-band octave. Every macro term
  // above keys off the SAME two noise fields (n1/n2 and their warps), and the
  // far-variant tile repeats at ~18 m — together the 50-150 m midground read
  // as one repeating mottled-blotch print (critique). A third pair of fields
  // at fresh offsets/scales (~34 m and ~13 m), band-limited to 35-260 m,
  // decorrelates the repeat without touching the near field.
  {
    float decoW = smoothstep(35.0, 90.0, effDist) * (1.0 - smoothstep(160.0, 260.0, effDist))
      * (1.0 - fM) * (1.0 - roadCore);
    if (decoW > 0.004) {
      float dcA = nzq(uv, 0.0293, vec2(0.83, 0.07)).x; // ground lane: no 34 m / 13.5 m repeat (nzq)
      float dcB = nzq(uv, 0.0741, vec2(0.29, 0.63)).y;
      a.rgb *= 1.0 + ((dcA - 0.5) * 0.11 + (dcB - 0.5) * 0.07) * decoW;
    }
  }
  // 0-48 m detail pass: layered micro normals + albedo speckle + road gravel
  float dNear = (1.0 - smoothstep(18.0, 48.0, camDist)) * (1.0 - uTerrainLite); // Ultra Low: no micro-detail pass
  if (dNear > 0.001) {
    vec3 dn = texture2D(uNrmD, uv * 1.07).xyz * 2.0 - 1.0;
    dn.xy *= tileVis(0.935); // ground lane: the 0.93 m clod tile fades before it beats against the pixels
    // Open soil benefits from clod-scale relief, but the same normal contains
    // isolated cavities that read as black potholes on a compacted road.
    // Keep every near-detail octave off the carriageway; the dedicated road
    // pass below supplies its own shallow, continuous surface response.
    float openNear = dNear * (1.0 - roadCore);
    // 2026-09-12 owner verdict ("everything looks flat"): open ground runs the
    // 1049e4e clod relief again (0.85 there, 0.70 here); the carriageway keeps
    // its own shallow packed-earth response below, so no source cavity is ever
    // decoded as a pothole on a road.
    // ground lane (farmland): on turned earth the clods are a near read — a little stronger beside the tank, gone by
    // 32 m, where at a grazing view the tile smeared into the establishing frames' "brush-stroke smear"
    float dnW = mix(openNear, (1.0 - smoothstep(12.0, 32.0, camDist)) * 1.45 * (1.0 - roadCore), gSoilW);
    // The Redrock lane, round 9 (the gauntlet's wave 261 at cistern-west: "a blurry, vertically smeared texture ...
    // brushed plastic"): this pass's planar projection runs down a wall as vertical streaks; on a jebel face it stands
    // down by the face's steepness, and the rock tile and the grain, projected in the wall's own plane, carry the near
    // relief instead (uJebelFace; absent, wallNear is 0 and the pass is unchanged)
    float wallNear = steepW * uJebelFace.x;
    n.xy += dn.xy * 0.85 * dnW * (1.0 - fMs) * (1.0 - wallNear); // relief pass 2 (2026-09-12): the full 1049e4e clod relief
    float micro = texture2D(uNoise, uv * 0.171).r;
    a.rgb *= 1.0 + (micro - 0.5) * 0.40 * openNear * uMicroAmp * (1.0 - fMs) * (1.0 - wallNear);
    if (wallNear > 0.002) {
      vec3 dw = wallNrm(uNrmR, 0.62, df, mipB).xyz * 2.0 - 1.0;
      n.xyz += dw * 0.6 * openNear * wallNear;
      float wm = wallNoiseG(0.171, vec2(0.21, 0.49)), wm2 = wallNoiseG(0.43, vec2(0.67, 0.13));
      a.rgb *= 1.0 + ((wm - 0.5) * 0.30 + (wm2 - 0.5) * 0.18) * openNear * wallNear;
    }
    // Compacted gravel grain on the carriageway: a CLAMPED zero-mean luminance
    // high-pass of the rock tile, so grit resolves under the hull while the
    // tile's dark cavities cannot return as repeated black marks.
    float gvL = dot(texture2D(uAlbR, uv * 0.83).rgb, vec3(0.34, 0.45, 0.21));
    float gvM = dot(uMeanR.rgb, vec3(0.34, 0.45, 0.21)); // terrain v2: the rock tile's measured mean
    gvL = mix(gvM, gvL, tileVis(1.2)); // ground lane: the 1.2 m grit tile (zero-mean, so it eases to nothing)
    a.rgb *= 1.0 + clamp((gvL - gvM) * 1.4, -0.16, 0.20) * roadCore * dNear * (1.0 - gRoadTex);
    // sub-10 m second octave: clod/blade relief right under the camera
    // r6 terrain_environment: band widened (5-15 -> 6-26 m) and the octave
    // now carries ALBEDO as well as normal — the 5-20 m meadow read as one
    // smeared macro-noise wash with "no visible detail" (critique). The
    // ~0.9 m re-projection of the ground layer is the blade/clod-scale
    // signal that resolves right in front of the hull.
    float dNear2 = 1.0 - smoothstep(6.0, 26.0, camDist);
    dNear2 *= tileVis(0.369); // ground lane: the 0.37 m blade tile at a grazing view
    if (dNear2 > 0.001) {
      vec3 dn2 = texture2D(uNrmG, uv * 2.71).xyz * 2.0 - 1.0;
      float openNear2 = dNear2 * (1.0 - roadCore);
      // Detail belongs to the remaining base layer. Reapplying turf after
      // the dirt/rock blend made worked yards inherit the meadow's grain.
      // The same coverage also keeps base snow/sand off exposed soil/rock.
      float nearG = openNear2 * meadowG * (1.0 - fR) * (1.0 - max(gSoilW, 0.6 * gCropReliefW)); // ground lane: no blades on a turned field
      n.xy += dn2.xy * 0.75 * nearG; // relief pass 2 (2026-09-12): the full 1049e4e blade/clod relief
      // zero-mean albedo octave: deep-mip sample = local tile mean, so the
      // modulation is exposure-neutral on every map palette (sand vs turf)
      float gl2 = dot(texture2D(uAlbG, uv * 2.71).rgb, vec3(0.36, 0.42, 0.22));
      float glM = dot(uMeanG.rgb, vec3(0.36, 0.42, 0.22)); // terrain v2: the base tile's measured mean
      a.rgb *= 1.0 + clamp((gl2 - glM) * 1.9, -0.28, 0.32) * nearG;
    }
  }
  // Round 73: the mid-distance octave. The near passes end by 48 m and the coarse turf relief begins with the far
  // variant at 90 m; between them the ground shaded on the base tile alone. One re-projection of the ground normal at
  // ~1.1 m carries the 26–150 m band (open ground, off the carriageway), fading out before the far band's own relief.
  {
    float dMidN = smoothstep(20.0, 40.0, camDist) * (1.0 - smoothstep(110.0, 190.0, camDist)) * uReduxA.y; // round 73b: 26–150 → 20–190 m
    dMidN *= 1.0 - max(0.85 * gCropReliefW, gSoilW); // ground lane: the tussock octave is the sward's (none on turned earth)
    dMidN *= tileVis(1.075); // ground lane: its 1.08 m tile, seen from a raised camera, was the gauntlet's moiré
    if (dMidN > 0.003) {
      vec3 dnM = texture2D(uNrmG, uv * 0.93).xyz * 2.0 - 1.0;
      n.xy += dnM.xy * 0.42 * dMidN * meadowG * (1.0 - fR) * (1.0 - roadCore);
      // round 73b: the same octave in albedo — the tussocks and clods of the 26–150 m band read by tone where the
      // normal's shading has mipped flat (a zero-mean high-pass of the tile against its deep mip, exposure-neutral)
      float midA = uReduxB.w * dMidN * meadowG * (1.0 - fR) * (1.0 - roadCore);
      if (midA > 0.003) {
        float gmL = dot(texture2D(uAlbG, uv * 0.93).rgb, vec3(0.36, 0.42, 0.22));
        float gmM = dot(uMeanG.rgb, vec3(0.36, 0.42, 0.22)); // terrain v2: the base tile's measured mean
        a.rgb *= 1.0 + clamp((gmL - gmM) * 2.4, -0.30, 0.34) * midA;
      }
    }
  }
  // the distance field's gradient: the across-road direction, away from the centreline (~unit; small over the centre's kink).
  // (roads lane, 2026-10-09: read once here — the worked carriageway below and the lanes' relief after it both use it)
  vec2 gradD = vec2(0.0);
  if (roadCore > 0.002 || (gRoadTex > 0.01 && dRoad < 11.9 && uLandTier > 0.5)) { // (and a paved surface's side of its centreline)
    float texel = 1.0 / 1024.0;
    gradD.x = maskAt(mUV - vec2(texel, 0.0)).g - maskAt(mUV + vec2(texel, 0.0)).g;
    gradD.y = maskAt(mUV - vec2(0.0, texel)).g - maskAt(mUV + vec2(0.0, texel)).g;
    gradD *= 6.0; // byte ramp over a 2 m baseline -> metres per metre, ~unit across the road
  }
  float rutShade = 1.0;   // roads lane: the lanes' albedo darkening kept (below), where the grooves' own relief carries them
  float grooveRel = 0.0;  // roads lane: the share of the lanes' relief the crisp groove profile draws (the soft one the rest)
  {
    // compacted earth road: two-track profile — lightened compacted core,
    // dark wheel ruts, damp borders. uRoadTex (0..1) cross-fades to PAVED
    // town streets: the rock layer (cobble/sett) laid across the full
    // carriageway at every distance, ruts nearly gone.
    float dW = max(roadCore, apronK) * 0.9 * (1.0 - gRoadTex); // (a pad is the carriageway's packed ground too)
    // Build the compacted core from a deliberately low-frequency dirt
    // sample. Keeping only a quarter of the underlying terrain preserves
    // local variation without baking the source texture's AO/cavity blobs
    // into what should read as one continuous, traffic-smoothed surface.
    // A deep mip provides the dirt palette without preserving any individual
    // source clod. Very-low-frequency noise restores gentle soil variation
    // without stamping round marks repeatedly down the road.
    // terrain v2: only on the carriageway (the packed-earth taps ran under every fragment at weight zero)
    if (dW > 0.002) {
      // (the map-revival lane: a map whose dirt layer is not its tracks' — Olympus Basin's basalt sand — packs them from its
      // base layer, splat.roadLayer; the condition is uniform)
      vec3 packedRoad = uRoadFromG > 0.5 ? groundSamp(uAlbG, uMeanG, uv * 0.240, df, mipB + 4.0).rgb
        : groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB + 4.0).rgb;
      packedRoad *= 0.985 + (n2w - 0.5) * 0.035;
      vec3 roadCol = mix(packedRoad, a.rgb, 0.30) * uRoadTint
        + vec3(0.014, 0.010, 0.006);
      // (roads lane, 2026-10-09: the gauntlet's "flat grey or near-black roads") a dry packed road is never darker than the
      // field it crosses — the traffic's dust and the cleared surface reflect more than the soil or the sward beside it;
      // only its wet ruts and puddles go darker (below) — and it keeps more of its soil's hue than the old grey pull
      // (the tier: Low keeps the old law)
      float floorK = uLandTier > 0.5 ? uRoadSurfB.y : 0.0;
      float roadFloorL = floorK * dot(a.rgb, vec3(0.34, 0.45, 0.21));
      roadCol *= clamp(roadFloorL / max(dot(roadCol, vec3(0.34, 0.45, 0.21)), 1e-4), 1.0, 2.2);
      roadCol = mix(roadCol, vec3(dot(roadCol, vec3(0.34, 0.45, 0.21))), floorK > 0.0 ? 0.12 : 0.26);
      // ground lane (2026-10-03, the gauntlet: the winter road was "a flat chocolate-brown slab laid into pristine
      // snow"): a winter road is packed snow, greyer and smoother than the field, with brown slush churned into the two
      // wheel tracks and spattered between them
      if (uReduxD.y > 1.5) {
        vec3 packedSnow = uMeanG.rgb * vec3(0.84, 0.85, 0.87) * (0.94 + 0.12 * n1h);
        // (roads lane, wave 341's packing note: the pads' ruts "dark brown stripes on white snow") a pad's vehicle tracks
        // are snow pressed hard — greyer, glazed — with slush churned through to the ground only in stretches
        float padSlush = padRut * smoothstep(0.55, 0.80, nz(uv, 0.05, vec2(0.61, 0.17)).g);
        float slush = clamp(lane * rutAmp * 1.25 + padSlush * 1.10 + crown * 0.10 + (roadBite.y + 0.5) * 0.18, 0.0, 1.0);
        roadCol = mix(packedSnow, roadCol * 1.05, slush);
        roadCol = mix(roadCol, packedSnow * vec3(0.80, 0.82, 0.86), (padRut - padSlush) * 0.85);
      }
      // (2026-10-07, Ironworks round 4, wave 223: "two flat brown squares with hard edges" — the yards' and the furnace
      // line's hardstands are road ground, the map's brown packed earth) inside a works' floor its roads and yards are
      // trodden cinder: grey-black, a shade paler than the slag lots either side so the streets still read, their wheel
      // lanes and puddles as before
      if (uLandE.w > 1.5) roadCol = mix(roadCol, worksSlag(n1h, n2, 0.5) * 1.30, 0.80 * gWorksFloor);
      a.rgb = mix(a.rgb, roadCol, dW);
      // (the Redrock lane, round 10, splat.roadRuts: the wheel lanes darker where they are worn deep, and gravel strewn on
      // the crown between them near the camera — the carriageway's own stones, not a smooth smear)
      if (uRoadRuts.y + uRoadRuts.z > 0.0) {
        a.rgb *= 1.0 - uRoadRuts.y * lane * rutAmp * dW;
        float grit = nz(uv, 2.3, vec2(0.71, 0.13)).r;
        float gritW = uRoadRuts.z * dW * (1.0 - 0.7 * lane) * (1.0 - smoothstep(25.0, 70.0, camDist)) * tileVis(0.43);
        a.rgb *= 1.0 - 0.30 * smoothstep(0.66, 0.88, grit) * gritW + 0.14 * (1.0 - smoothstep(0.04, 0.22, grit)) * gritW;
      }
      // (a pad's vehicle ruts darken its packed ground here: a road's own wheel lanes give way to their trodden middle
      // past a 0.08 m footprint, which a pad seen low across its 30-60 m loses at once)
      a.rgb *= 1.0 - padRut * 0.24;
      // (and the ground the tracks churned: darker, damper patches along them)
      a.rgb *= 1.0 - 0.14 * apronK * smoothstep(0.50, 0.80, nzq(uv, 0.12, vec2(0.37, 0.61)).x) * (1.0 - gRoadTex);
      // The sourced dirt normal contains deep clod/pothole forms intended for
      // open ground. Repeating it at full strength down a road produced the
      // alternating chain of black ovals visible in Verdant. Use a strongly
      // mip-smoothed, shallow packed-earth normal for the road core; the mask
      // gradient below adds the authored wheel-rut relief afterwards.
      vec2 packedRoadN = nrmOn ? groundNrm(uNrmD, uv * 0.210, df, mipB + 4.0).xy : vec2(0.5);
      packedRoadN = mix(vec2(0.5), packedRoadN, 0.30);
      n.xy = mix(n.xy, packedRoadN, dW);
    }
    // Ground lane (2026-10-03): the road's own surface. Its tone drifts along it — a damp stretch, a dusty one, a
    // gravelled patch every 10–40 m; on stretches of a vegetated map's farm road a weedy crown grows between the wheel
    // tracks; and water stands in the ruts' low spots as puddles ringed with mud (dark, smooth, a mirror of the sky).
    if (dW > 0.002) {
      vec2 drift = nzq(uv, 0.034, vec2(0.61, 0.29));
      a.rgb *= mix(1.0, 0.86 + drift.x * 0.28, dW);
      a.rgb = mix(a.rgb, a.rgb * vec3(1.04, 1.02, 0.95), smoothstep(0.55, 0.85, drift.y) * dW * 0.6);
      if (uReduxD.y < 0.5) {
        // (2026-10-07, Ironworks round 4: no weedy green crown down a works' cinder road)
        float crownGrass = crown * dW * smoothstep(0.48, 0.66, drift.y) * smoothstep(0.30, 0.62, n1h + roadBite.y * 0.4)
          * (1.0 - step(1.5, uLandE.w));
        if (crownGrass > 0.01) {
          vec4 cg = groundSamp(uAlbG, uMeanG, uv * 0.240, df, mipB);
          a = mix(a, cg * vec4(0.92, 0.95, 0.85, 1.0), crownGrass * 0.80);
        }
        float wet = rut * dW * (1.0 - farM * 0.6) * uRoadPuddle;
        float pool = smoothstep(0.62, 0.78, nzq(uv, 0.071, vec2(0.83, 0.11)).x + hollow * 0.18);
        gRoadPuddle = wet * pool;
        float mud = wet * smoothstep(0.52, 0.66, nzq(uv, 0.071, vec2(0.83, 0.11)).x + hollow * 0.18) * (1.0 - gRoadPuddle);
        a.rgb *= 1.0 - 0.30 * mud;
        a.rgb = mix(a.rgb, a.rgb * 0.34 + vec3(0.006, 0.008, 0.010), gRoadPuddle);
        n.xy = mix(n.xy, vec2(0.5), gRoadPuddle);
      }
    }
${Ed}
    // Keep compacted wheel lanes legible without painting near-black marks
    // into the road albedo. The previous 55% dirt-road multiplier turned the
    // low-resolution rut mask into a repeating chain of oval stains on every
    // country-road map. Dirt now relies primarily on shallow normal relief;
    // paved roads retain a little more tonal wear.
    // road pass 2026-09-12: the two-track read is back (1049e4e ran 0.55/0.30)
    // now that the lanes are analytic and continuous: dark damp compacted
    // lanes that run slightly less rough, a paler dusty crown between them,
    // and the far boost that keeps the lanes legible once the tiles mip away.
    // (wave 69: the far boost drew the two lanes as ruled lines across a whole establishing view — hold 26 still showed
    // them ruled at 150–300 m) a lane half a metre wide spans under three pixels past a 0.15 m footprint, and seen from a
    // ridge a country road's two tracks merge into one trodden, darker middle — so past it the lanes give way to a broad
    // soft band over the carriageway's middle third (no stripes), the tracks' own darkening near the camera
    float laneFar = smoothstep(0.08, 0.28, gFootM) * (1.0 - gRoadTex);
    float trodMid = (1.0 - smoothstep(0.6, 2.4, dRoad)) * roadCore * rutAmp;
    a.rgb *= 1.0 - min(mix(rut * rutShade, trodMid * 0.55, laneFar), 1.0) * mix(0.34, 0.26, gRoadTex);
    a.a = mix(a.a, a.a * 0.86, rut * (1.0 - gRoadTex));
    a.rgb *= 1.0 + crown * 0.05 * (1.0 - gRoadTex);
    if (gRoadTex > 0.01) {
      // r5: HARDER pavement edge (0.10-0.26 with less noise wobble) — paved
      // town streets end at a kerb line, they do not alpha-fade into lawn.
      // Patch/repair tone variation breaks the uniform sett sheet.
      // r6: harder pavement edge (0.15-0.24, noise wobble halved) — the wide
      // noise-feathered 0.10-0.26 ramp read as water-eroded banks; a paved
      // street must end on a near-kerb line
      float paveCore = smoothstep(0.15, 0.24, mk.r + (n1hs - 0.5) * 0.025) * gRoadTex;
${Dd}
      // ground lane (2026-10-03, the gauntlet: the cobble road "meets meadow at a knife edge with no verge, mud or broken
      // stones"): a country sett road's margin is broken — setts lost in runs along the edge with soil in the gaps (the
      // shoulder's own soil shows through), grass and moss climbing into the joints of the outer setts, and a strip of
      // trodden mud and grit beyond the last of them
      {
        float paveVis = tileVis(1.6);
        float paveN = nzq(uv, 0.62, vec2(0.71, 0.37)).x;
        // (maps lane B: an airfield's concrete keeps a straight edge — no setts to lose)
        float paveKept = smoothstep(0.15, 0.24, mk.r + (n1hs - 0.5) * 0.025
          + (paveN - 0.5) * 0.20 * paveVis * (1.0 - step(0.001, uPaveSlab.x))
          * (uLandTier < 0.5 ? (gRoadClass > 0.5 && gRoadClass < 3.5 && abs(gRoadClass - 2.0) > 0.5 ? 0.0 : 1.0)
            : (abs(pCls - 1.0) < 0.5 || abs(pCls - 3.0) < 0.5 || abs(pCls - 6.0) < 0.5 ? (paveTownW > 0.5 ? 0.0 : 0.35) : 1.0))) * gRoadTex;
        paveCore = min(paveCore, paveKept);
        float outer = paveCore * (1.0 - smoothstep(0.24, 0.46, mk.r));
        float pavL = dot(pav.rgb, vec3(0.34, 0.45, 0.21)) / max(dot(uMeanR.rgb, vec3(0.34, 0.45, 0.21)) * 0.8, 1e-3);
        float joint = 1.0 - smoothstep(0.55, 0.95, pavL);
        // (a works' outer joints fill with cinder and soot, not moss)
        pav.rgb = mix(pav.rgb, pav.rgb * (uLandE.w > 1.5 ? vec3(0.62, 0.60, 0.58) : vec3(0.70, 0.96, 0.50)), joint * outer * 0.85);
        float margin = smoothstep(0.02, 0.15, mk.r + (paveN - 0.5) * 0.06) * (1.0 - paveCore) * gRoadTex;
        a.rgb = mix(a.rgb, a.rgb * vec3(0.80, 0.76, 0.68), margin * 0.65);
        a.a = mix(a.a, max(a.a, 0.94), margin);
      }
      // (a procedural surface carries its own albedo, a third of the map's road hue over it; the map's tint calibrates its
      // sett print)
      vec3 paveHue = mix(vec3(1.0), uRoadTint / max(dot(uRoadTint, vec3(0.34, 0.45, 0.21)), 0.05), 0.33);
      vec3 paveMul = pCls > 0.5 ? (uLandTier < 0.5 ? vec3(1.0) : paveHue) : uRoadTint;
      // (2026-10-06, Ironworks round 3, wave 176: "the clean concrete apron needs staining" — the casting yard's and the
      // furnace line's hardstands) a works' paving carries its work: soot settled in drifts, oil and tar in blotches where
      // the wagons and the engines stood, a little glossier, and rust run-off between them (uLandE.w 2: a works' ground
      // only — every other map's paving is what it was)
      // (2026-10-07, Ironworks round 4, wave 223: "two flat brown squares with hard edges" — the casting yard's and the
      // furnace line's hardstands are paved, so they drew the map's cobble print) a works' paved hardstand (a pad: no
      // centreline near it) is compacted cinder and slag ballast — black-grey, its lumps near the camera, the lorries' wheel
      // lanes pressed along the works' axis, soot over it in broad gradients (the stains below fall on it as on the setts);
      // a works' streets keep their setts
      float worksPad = uLandE.w > 1.5 ? (1.0 - smoothstep(0.05, 0.25, mk.g)) : 0.0;
      if (worksPad > 0.003 && paveCore > 0.003) {
        vec3 cinder = worksSlag(n1h, n2, 0.5) * 1.30;
        float lumpV = uLandTier > 1.5 ? 1.0 - smoothstep(0.02, 0.04, gFootM) : 0.0;
        float lumpN = lumpV > 0.001 ? nz(uv, 3.1, vec2(0.29, 0.61)).r : 0.5;
        cinder *= 1.0 + (smoothstep(0.52, 0.68, lumpN) - (1.0 - smoothstep(0.30, 0.44, lumpN))) * 0.30 * lumpV;
        float lp = 7.0 + 2.0 * nz(uv, 0.05, vec2(0.61, 0.37)).g;
        float lq = (abs(fract(wp.x / lp) - 0.5) * lp - 0.95) / 0.30;
        cinder *= 1.0 - 0.20 * exp(-lq * lq) * smoothstep(0.12, 0.45, 0.45 / max(gFootM, 1e-3)) * smoothstep(0.35, 0.65, n1h);
        pav.rgb = mix(pav.rgb, cinder / max(paveMul, vec3(0.05)), worksPad);
        pav.a = mix(pav.a, 0.95, worksPad);
        pnn = mix(pnn, NRM_MEAN, worksPad * 0.7);
      }
      if (uLandE.w > 1.5 && paveCore > 0.003) {
        vec2 sq = nzq(uv, 0.071, vec2(0.53, 0.21));
        float soot = smoothstep(0.38, 0.78, sq.x);
        float oil = smoothstep(0.64, 0.80, nz(uv, 0.29, vec2(0.17, 0.83)).r) * smoothstep(0.40, 0.70, sq.y) * tileVis(1.2);
        pav.rgb *= (1.0 - 0.38 * soot) * (1.0 - 0.50 * oil);
        pav.rgb = mix(pav.rgb, pav.rgb * vec3(1.12, 0.90, 0.76), 0.30 * smoothstep(0.58, 0.80, sq.y) * (1.0 - oil));
        pav.a = mix(pav.a, 0.62, oil);
      }
      a.rgb = mix(a.rgb, pav.rgb * paveMul, paveCore * 0.94);
      a.a = mix(a.a, pav.a, paveCore * 0.85);
      n = mix(n, pnn, paveCore * 0.85);
      // gutter shading: a darkened seam just inside the pavement edge gives
      // the street a built profile even before the kerb geometry resolves
      float gutter = smoothstep(0.06, 0.20, mk.r) * (1.0 - smoothstep(0.22, 0.42, mk.r));
      a.rgb *= 1.0 - gutter * 0.18 * gRoadTex;
    }
  }
  // r4: 0.09 -> 0.16 + a dusty desaturation pull — road shoulders must read
  // as worn verge (tracked dirt spilling off the carriageway), not clean lawn
  // running flush to the wheel ruts (critique: "no decals along road edges")
  // r7: NOISE-RAGGED edge band + gravel spill — the road met the grass as
  // one uniform soft feather (decal-ecosystem critique); the worn verge now
  // breaks up on the ~6 m noise and scatters gravel speckle off the
  // carriageway shoulder
  float edgeBand = shoulder * (1.0 - roadCore) * (0.55 + 0.90 * n1hs);
  a.rgb *= 1.0 - edgeBand * 0.16;
  a.rgb = mix(a.rgb, vec3(dot(a.rgb, vec3(0.34, 0.45, 0.21))) * vec3(1.06, 1.0, 0.88), edgeBand * 0.22);
  {
    float gravSpill = shoulder * (1.0 - roadCore) * smoothstep(0.58, 0.9, n1h)
      * (1.0 - smoothstep(30.0, 90.0, effDist));
    gravSpill *= tileVis(1.2); // ground lane
    if (gravSpill > 0.004) {
      vec4 gravE = texture2D(uAlbR, uv * 0.83);
      a.rgb = mix(a.rgb, gravE.rgb * vec3(1.02, 0.97, 0.88), gravSpill * 0.5);
    }
  }
  // (a pad's ruts: two grooves across each line, their walls turned to the light)
  if (nrmOn && padRut > 0.003) n.xy -= padRutN * 0.22;
  // wheel-lane relief and tyre streaks from the distance field: its gradient
  // is the across-road direction and the lane profile's analytic slope shapes
  // two smooth grooves, so a straight road carries no per-texel bumps.
  if (roadCore > 0.002) {
    float laneSlope = -2.0 * laneD * uLaneK * lane;
    n.xy += gradD * laneSlope * 0.14 * roadCore * rutAmp * (1.0 - df * 0.72) * uRoadRuts.x * (1.0 - grooveRel);
    vec2 along = vec2(-gradD.y, gradD.x);
    float streak = texture2D(uNoise, vec2(dot(uv, along) * 0.31, dot(uv, gradD) * 2.7)).r;
    a.rgb *= 1.0 + (streak - 0.5) * 0.16 * max(lane, 0.35 * crown) * roadCore * (1.0 - df);
  }
  // wind-blown snow drifts across the ice sheet + snowbank shoreline blend
  // (maps r1: the whole sheet block reads fMs — identical to fM everywhere
  // uSea is 0, i.e. on every pre-existing map)
  float driftW = 0.0;
  if (uIceDrift > 0.001 && fMs > 0.02) {
    // macro ice re-projection: the detail ice layer tiles every ~5 m, so its
    // cracks/depth blotches average away by 150 m and the whole sheet read
    // as snowfield in establishing shots — overlay the same texture at a
    // ~75 m tile so pressure cracks and dark clear-ice patches survive at
    // range and the lake reads as ICE from the wide camera
    // LUMINANCE-only macro modulation (r5): multiplying the sheet by its own
    // RGB squared the blue saturation — the garish swimming-pool ellipse.
    // Value variation alone keeps the gray-white ice albedo authored in the
    // layer while the cracks/depth blotches still read at range.
    vec4 iceMacro = texture2D(uAlbM, uv * 0.0134);
    float iceLum = dot(iceMacro.rgb, vec3(0.30, 0.45, 0.25));
    // r6: macro contrast up (0.55+0.80 -> 0.45+1.00) so the 75 m-scale
    // pressure cracks and clear-ice fields dominate at range...
    // r4: 0.45+1.00 -> 0.36+1.18 — one more contrast step (see makeIceLayer)
    a.rgb = mix(a.rgb, a.rgb * (0.36 + iceLum * 1.18), fMs * 0.9 * (1.0 - uSea));
    // ...and DESATURATE the sheet with distance: the 5 m detail tile can only
    // resolve as blue salt-speckle from the establishing camera — pull the
    // far sheet toward a cool gray so it reads as one ice surface with crack
    // veins, not a blue static field
    float iceGrey = dot(a.rgb, vec3(0.30, 0.45, 0.25));
    a.rgb = mix(a.rgb, vec3(iceGrey) * vec3(0.965, 1.0, 1.05), fMs * farM * 0.6 * (1.0 - uSea));
    // ground lane (2026-10-03, the gauntlet: "grey frozen ponds dotted with white blobs"): snow on lake ice lies in
    // drifts the wind combs out along itself — long tongues and streaks three times their width — not round blots
    vec2 iceWind = vec2(0.6220, 0.7830); // the snow maps' sastrugi wind (the drift waves above)
    vec2 iceQ = vec2(dot(uv, iceWind) * 0.32, dot(uv, vec2(-iceWind.y, iceWind.x)));
    float driftN = uSea > 0.5 ? nz(uv, 0.021, vec2(0.31, 0.77)).r : nz(iceQ, 0.034, vec2(0.31, 0.77)).r;
    float drift = smoothstep(0.52, 0.78, driftN + (n1h - 0.5) * 0.30);
    float bank = 1.0 - smoothstep(0.25, 0.75, fMs); // shoreline band drifts hardest
    driftW = clamp(drift * uIceDrift * (0.48 + bank * 0.52), 0.0, 1.0) * fMs;
    // maps r1: sand/mud shoals belong in the SHALLOWS — deep-water "drift"
    // read as pale mottling across the whole sheet (uSea=0: multiplier 1)
    driftW *= mix(1.0, 0.30 + bank * 0.70, uSea);
    if (uSea > 0.5) { // maps r1: open water "drifts" are sand shoals, not snow
      a = mix(a, groundSamp(uAlbD, uMeanD, uv * 0.210, df, mipB), driftW * 0.85);
      n = mix(n, groundNrm(uNrmD, uv * 0.210, df, mipB), driftW * 0.85);
    } else {
      a = mix(a, groundSamp(uAlbG, uMeanG, uv * 0.240, df, mipB), driftW);
      n = mix(n, groundNrm(uNrmG, uv * 0.240, df, mipB), driftW);
    }
    // r6: pressure ridges — concentric normal waves + a bright refrozen crest
    // following the shoreline contour (fM isolines via the mask-B gradient).
    // Real lake ice buckles against its banks; the flat noise disc was the
    // last tell. Ridges fade where snow drifts bury the sheet.
    float ridgeBand = smoothstep(0.08, 0.38, fMs) * (1.0 - smoothstep(0.55, 0.88, fMs))
      * (1.0 - uSea); // maps r1: pressure ridges are an ICE feature
    if (ridgeBand > 0.004) {
      float texelR = 2.0 / 1024.0;
      vec2 gM;
      gM.x = maskAt(mUV + vec2(texelR, 0.0)).b - maskAt(mUV - vec2(texelR, 0.0)).b;
      gM.y = maskAt(mUV + vec2(0.0, texelR)).b - maskAt(mUV - vec2(0.0, texelR)).b;
      float gl = length(gM);
      if (gl > 1e-5) {
        vec2 gd = gM / gl;
        // ~14 cycles across the shore ramp (the first 44 aliased into a
        // moire groove pattern from the establishing camera); n1 breaks the
        // ring phase so buckle lines wander instead of tracing isolines
        float ridge = sin(fMs * 14.0 + n1h * 2.2 + n1 * 4.0) * ridgeBand * (1.0 - driftW);
        n.xy += gd * ridge * 0.45;
        a.rgb *= 1.0 + max(ridge, 0.0) * 0.07;
      }
    }
    // r3 terrain_environment: FRESNEL sky sheen on clear ice — the sheet had
    // no view-dependent response at all and read as a flat blue stain. At the
    // near-grazing establishing camera the clear-ice fields now pick up the
    // cold sky tint (drifted snow stays matte), which together with the
    // lowered roughness floor below gives the lake a real ice identity.
    // (first cut at 0.55 toward a bright tint WASHED the sheet whiter than
    // the snow — the sheen must stay a cool mid-tone glaze over DARK ice)
    // r6 terrain_environment: BLUE DEPTH GRADIENT — the sheet read as one
    // flat single-tone disc (critique). Deep water under the interior ice
    // darkens and cools it; the drifted shore band stays snow-toned. Plus a
    // macro normal waviness from the ice layer's own normal map so the
    // fresnel/sun response breaks into streaks instead of one flat sheen.
    {
      float deepW = smoothstep(0.45, 0.95, fMs) * (1.0 - driftW);
      // maps r1: open water deepens toward a darker blue-green (uSea-gated);
      // ice keeps its pale blue depth cue
      vec3 deepTint = mix(vec3(0.74, 0.86, 1.05), vec3(0.34, 0.56, 0.66), uSea);
      a.rgb *= mix(vec3(1.0), deepTint, deepW * mix(0.5, 0.72, uSea));
      vec3 iceN = texture2D(uNrmM, uv * 0.0134).xyz * 2.0 - 1.0;
      n.xy += iceN.xy * mix(0.5, 0.04, uSea) * fMs * (1.0 - driftW) * (1.0 - uRingDraw);
    }
    {
      vec3 vDirIce = normalize(cameraPosition - wp);
      float fresI = pow(1.0 - clamp(dot(vDirIce, wn), 0.0, 1.0), 3.0);
      float clearIce = fMs * (1.0 - driftW);
      // r4: 0.30 -> 0.48 — the sheet still read as a matte pale splat from
      // the establishing camera; a stronger grazing sky sheen (plus the 0.14
      // roughness floor below) finally gives it a specular ice identity
      // lighting_post r4: 0.48 -> 0.62 — winter.js envIntensity dropped
      // 0.60 -> 0.32 to kill the albedo-independent pale wash on props; the
      // ice sheet keeps its DIRECTIONAL sheen by leaning harder on its own
      // fresnel term instead of the scene-wide env (ice vs snow separation).
      // maps r1: open water runs the sheen a step weaker than clear ice —
      // at establishing grazing angles the full 0.62 painted the whole
      // sea/river pale sky-grey (uSea=0 keeps the winter value exactly)
      // Liquid water should reflect the sky without becoming a white sheet.
      // The sea keeps the same draw path as ice, but uses a lower-energy
      // grazing glaze so the authored depth and chop remain visible.
      a.rgb = mix(a.rgb, uIceSky, fresI * clearIce * mix(0.62, 0.16, uSea));
    }
    // >>> maps r1 (uSea-gated): surf line + sparse whitecaps. The surf band
    // rides the RAW fM ramp (it peaks just shoreward of where fMs starts),
    // broken by two noise octaves so the foam edge is ragged, never a ring.
    if (uSea > 0.5 && uSeaFoam > 0.001) {
      // the surf band hugs the fMs waterline whatever ramp the map runs
      float surfBand = smoothstep(0.012, 0.10, fMs) * (1.0 - smoothstep(0.30, 0.62, fMs));
      float fno = nz(uv, 0.045, vec2(0.63, 0.17)).r * 0.55
                + texture2D(uNoise, uv * 0.17 + vec2(0.29, 0.83)).g * 0.45;
      float foam = surfBand * smoothstep(0.42, 0.78, fno + (n1h - 0.5) * 0.20) * uSeaFoam;
      float caps = fMs * smoothstep(0.87, 0.97, nz(uvW, 0.031, vec2(0.51, 0.07)).r)
                 * 0.45 * uSeaFoam * (1.0 - farM * 0.6);
      gSeaFoam = clamp(foam + caps, 0.0, 1.0);
      a.rgb = mix(a.rgb, vec3(0.68, 0.80, 0.84), gSeaFoam * 0.72);
    }
    // <<< maps r1 -------------------------------------------------------------
  }
  // r7: the unconditional macro term reads the PLANAR n2 field — degenerate
  // down vertical faces, it printed full-height value stripes (taffy smear);
  // steep faces take the wall-coherent sample instead
  a.rgb *= 0.90 + mix(n2, n2Wall, projW) * 0.20;
  // wet/dark shoreline band where ground meets a marsh or ice sheet: the
  // sheet blends into darkened damp banks instead of ending on a hard seam
  // maps r1: in open-water mode the damp band hugs the waterline instead of
  // spanning the whole beach apron (which would read as one wet smear)
  float shoreW = uSea > 0.5
    ? smoothstep(0.16, 0.36, fM) * (1.0 - smoothstep(0.48, 0.78, fM))
    : smoothstep(0.04, 0.30, fM) * (1.0 - smoothstep(0.55, 0.95, fM));
  a.rgb *= 1.0 - shoreW * 0.30 * (1.0 - driftW) * (1.0 - uSaltCrust.x);
  // Round 73 (2026-09-25, the ground redux; round 66's open note "run-up whitens the sheet but does not wet the
  // sand"): the wet strand. Below the sheet's waterline the sand apron is dark and glossy where the swash just ran
  // (a film whose reach breathes on the world clock with the map's swell period, arriving at a different phase along
  // the beach), damp up to the high-water mark and dry above it, with a ragged wrack line at the mark; a lake or a
  // river (no period) keeps a steady damp mud band. The terrain cannot read the sheet's run-up field (16 samplers),
  // so the band is analytic on the same clock the sheet's own run-up runs on.
  // Round 73b (2026-09-26): the strand in METRES. Round 73 read its band off the mask's wetness ramp, and on a real
  // beach that ramp is two or three metres wide (Saltwind: a 20 m shelf on a 165 m local radius leaves a 13 m ramp
  // whose 0.02–0.16 apron is two metres), so the wet sand was a line under the surf whatever width the profile asked
  // for. Every vertex now carries its distance landward of the waterline (the shore byte, baked from the map's own shoreline
  // contours) and the swash runs up the beach by metres: a dark, saturated, glossy film to the run-up's breathing
  // reach, a damp band to the high-water mark, a foam line left at the reach, a wrack line of debris at the mark and
  // pebbles in the wet sand; a lake or a river (no period) keeps a steady muddy margin.
  float wetSand = 0.0;
  if (uSea > 0.5 && uReduxSwash.z > 0.001) {
    float strand = (1.0 - fMs) * (1.0 - steepW) * (1.0 - roadCore) * (1.0 - smoothstep(24.0, 31.0, vShore));
    float reachM = uReduxSwash.y;
    float swashPh = uGroundTime * uReduxSwash.x + n1 * 6.0 + n1h * 1.5;
    if (uReduxSwash.x > 0.0) reachM *= 0.55 + 0.45 * sin(swashPh);
    float edgeM = vShore + (n1h - 0.5) * 1.2 + (n1 - 0.5) * 0.6;
    float film = 1.0 - smoothstep(reachM - 0.25, reachM + 0.25, edgeM); // the last wave's line: sharp, ragged
    float markM = uReduxSwash.y * 1.3 + 0.8;
    float damp = 1.0 - smoothstep(markM - 1.0, markM + 0.5, edgeM);
    wetSand = strand * uReduxSwash.z * max(film, damp * 0.55);
    // the foam the last run-up left at its reach and the wrack at the mark: ragged lines a chase camera reads
    float foamM = vShore + (n1h - 0.5) * 0.7; // the foam line wanders less than the film's edge
    gStrandFoam = exp(-pow((foamM - reachM) / 0.30, 2.0)) * smoothstep(0.50, 0.78, n1h * 0.55 + n2 * 0.45) * strand * uReduxSwash.w
      * step(0.001, uReduxSwash.x);
    float wrack = exp(-pow((edgeM - markM) / 0.7, 2.0)) * smoothstep(0.30, 0.70, n1h * 0.5 + n1 * 0.5) * strand * uReduxSwash.w;
    a.rgb *= 1.0 - 0.50 * wetSand;
    float wl = dot(a.rgb, vec3(0.36, 0.42, 0.22));
    a.rgb = max(wl + (a.rgb - wl) * (1.0 + 0.15 * min(wetSand, 1.0)), 0.0); // wet sand is darker and a shade more saturated
    a.rgb = mix(a.rgb, a.rgb * vec3(0.90, 0.95, 1.0), min(wetSand, 1.0) * 0.6); // the water film's cool cast
    if (uReduxSwash.x == 0.0) a.rgb = mix(a.rgb, a.rgb * vec3(0.80, 0.72, 0.58), min(wetSand, 1.0) * 0.6); // a still bank is mud
    a.rgb = mix(a.rgb, vec3(0.78, 0.80, 0.80), gStrandFoam * 0.40);
    a.rgb *= 1.0 - 0.38 * wrack;
    float pebW = (min(wetSand, 1.0) * 0.45 + wrack * 0.7) * (1.0 - smoothstep(30.0, 90.0, camDist));
    pebW *= tileVis(0.77); // ground lane
    if (pebW > 0.01) {
      // pebbles and shell in the wet sand and along the wrack line: the rock tile's clamped zero-mean grain
      float pbL = dot(texture2D(uAlbR, uv * 1.3).rgb, vec3(0.34, 0.45, 0.21));
      float pbM = dot(uMeanR.rgb, vec3(0.34, 0.45, 0.21)); // terrain v2: the rock tile's measured mean
      a.rgb *= 1.0 + clamp((pbL - pbM) * 1.8, -0.30, 0.34) * pebW;
    }
    n.xy = mix(n.xy, vec2(0.5), film * strand * 0.7); // the water smooths the ripples it ran over
  }
  // >>> terrain_environment r2: agrarian field patchwork + far turf relief. --
  // The 150-800 m band used to collapse into one smooth green wash (the bald
  // "gumdrop" midground hills behind the village): by 330 m every detail
  // layer is mip-faded flat and the soft meadow tints carry no structure.
  // (a) per-plot crop-tone variation on a ~92 m warped grid with darker
  //     field-margin lines (hedgerow/verge read from the air),
  // (b) straight mowing/crop strips inside each plot (~20 m pitch),
  // (c) a coarse re-projection of the grass layer's normal+albedo (same trick
  //     as the far-cliff rescue) so distant hills shade like turf-covered
  //     terrain instead of smooth clay.
  {
    // r4: band pulled in 70-150 -> 40-110 m — plowed/mowed field patches must
    // be visible from the gameplay camera, not only in establishing shots
    float fieldW = uFieldPatch * smoothstep(40.0, 110.0, effDist)
      * (1.0 - fD) * (1.0 - fM) * (1.0 - shoulder) * (1.0 - fR) * (1.0 - projW)
      * (1.0 - mk.a);
    if (fieldW > 0.004) {
      vec2 plotUv = uvW * (1.0 / 92.0);
      vec2 pid = floor(plotUv);
      // terrain v2: one texel per plot (level 0): the implicit level spiked along every plot border, where floor() jumps
      float pr = textureLod(uNoise, pid * 0.1371 + vec2(0.29, 0.71), 0.0).r;
      float pg = textureLod(uNoise, pid * 0.2117 + vec2(0.61, 0.37), 0.0).g;
      // per-plot crop tone: hay-gold / dark clover / neutral pasture
      float cropSel = smoothstep(0.40, 0.72, pr);
      vec3 cropTint = mix(vec3(1.0),
        pg > 0.5 ? vec3(1.10, 1.04, 0.80) : vec3(0.84, 0.94, 0.82),
        cropSel * 0.55);
      a.rgb *= mix(vec3(1.0), cropTint, fieldW);
      // straight mowing strips: direction + pitch vary per plot
      float mAng = pr * 6.2832 + pg * 2.1;
      vec2 mdir = vec2(cos(mAng), sin(mAng));
      float strip = sin(dot(uv, mdir) * (0.24 + pg * 0.22));
      strip *= tileVis(13.6); // ground lane
      a.rgb *= 1.0 + strip * 0.05 * fieldW * (0.35 + cropSel);
      // darker margin line along plot borders
      vec2 fr2 = abs(fract(plotUv) - 0.5);
      float margin = smoothstep(0.44, 0.492, max(fr2.x, fr2.y));
      a.rgb *= 1.0 - margin * 0.10 * fieldW;
    }
    // the map-borders lane (2026-10-03): the farmland past the edge in parcels between the hedgerows (stubble, plough,
    // pasture, fallow — the ring's borderTint attribute; zero on the battlefield's own chunks)
    // (calibrated with the ground lane's fields, landUse.ts: the crop's colour as a multiple of the sward's own luminance;
    // the interpolated colour is premultiplied, so two fields blend along their boundary; none on slopes past ~30 degrees)
    float cropWeight = 1.0 - vBorderTint.w;
    if (cropWeight > 0.002) {
      float cropW = cropWeight * (1.0 - fR) * (1.0 - roadCore) * (1.0 - fMs) * (1.0 - projW) * (1.0 - smoothstep(0.07, 0.15, slope));
      a.rgb = mix(a.rgb, vBorderTint.rgb / cropWeight * reduxLuma(a.rgb), cropW);
    }
    // ... and the farm tracks down some of the field boundaries (borderLandform.ts trackAt): 3 m of packed dirt beside the
    // hedge, ragged at the edges, anti-aliased by the pixel's footprint and gone beyond ~1.2 km so it never shimmers
    if (vBorderTrack.x > 0.5) {
      vec2 dc = abs(vBorderTrack.xz - 1000.0);
      vec2 same = 1.0 - step(0.02, abs(vBorderTrack.yw - floor(vBorderTrack.yw + 0.5)));
      vec2 tw = (1.0 - smoothstep(vec2(1.1), vec2(1.9) + fwidth(dc), dc + (n1hs - 0.5) * 0.9)) * same;
      float trackW = max(tw.x, tw.y) * (1.0 - fR) * (1.0 - roadCore) * (1.0 - fMs) * (1.0 - projW)
        * (1.0 - smoothstep(700.0, 1500.0, camDist));
      a.rgb = mix(a.rgb, uMeanD.rgb * vec3(1.06, 1.0, 0.92), trackW * 0.78);
    }
    // ... and a railway's open line past the edge (railSpurs.ts RAIL_OPEN_*; the kit lays its first 240 m): grey-brown
    // ballast 3.6 m wide, a cess of trodden soil either side, the two rails as thin steel lines faded by the footprint
    if (vRailExit.y > 0.002) {
      float dR = abs(vRailExit.x);
      float ballastW = (1.0 - smoothstep(1.5, 2.1, dR)) * vRailExit.y * (1.0 - fMs);
      float cessW = (smoothstep(1.5, 2.1, dR) - smoothstep(2.6, 3.8, dR)) * vRailExit.y * (1.0 - fMs);
      a.rgb = mix(a.rgb, vec3(0.125, 0.121, 0.115) * (0.88 + 0.24 * n1hs), ballastW);
      a.rgb = mix(a.rgb, uMeanD.rgb * vec3(0.92, 0.88, 0.82), cessW * 0.55);
      float railAa = fwidth(dR) + 0.02;
      float rail = (1.0 - smoothstep(0.035, 0.035 + railAa, abs(dR - 0.72))) * vRailExit.y * (1.0 - smoothstep(60.0, 220.0, camDist));
      a.rgb = mix(a.rgb, vec3(0.30, 0.29, 0.28), rail * 0.8);
    }
    // coarse turf relief at range (all maps): the far band keeps macro
    // normal structure where the per-texel detail normals have faded out
    float farG = farM * (1.0 - fR) * meadowG * (1.0 - roadCore) * (1.0 - max(0.85 * gCropReliefW, gSoilW)); // ground lane: nor the coarse turf
    if (farG > 0.003) {
      // Coarse turf is low relief, not another giant clod normal. Albedo
      // retains the source detail while the actual hills own broad shading.
      // ground lane: the coarse turf normal and tone were ONE tile of the grass photo blown up to 48 m and 73 m — its
      // clumps repeated across every far field on that grid; a second read of the same tile, turned 42° and at an
      // incommensurate scale, averaged in (contrast restored), leaves no period to read
      vec2 gnA = texture2D(uNrmG, uv * 0.021).xy * 2.0 - 1.0;
      vec2 gnB = texture2D(uNrmG, TILEROT * uv * 0.0163 + vec2(0.41, 0.23)).xy * 2.0 - 1.0;
      gnB = vec2(0.7431 * gnB.x + 0.6691 * gnB.y, -0.6691 * gnB.x + 0.7431 * gnB.y);
      vec3 gnF = vec3((gnA + gnB) * 0.68, 0.0);
      // 2026-09-12 visual restoration: 0.24 -> 0.45. The 1049e4e meadow ran
      // this coarse relief at 1.5 and read as turf to the horizon; 0.24 left
      // every far field a flat sheet. 0.45 keeps the relief without the
      // clod-normal shimmer the cut was made for.
      // relief pass 2 (2026-09-12): 0.45 -> 0.9 — halfway back to the
      // reference; the far fields still read as felt at 0.45.
      n.xy += gnF.xy * farG * 0.9;
      float gL0 = dot(uMeanG.rgb, vec3(0.36, 0.42, 0.22));
      float gLA = dot(texture2D(uAlbG, uv * 0.0137).rgb, vec3(0.36, 0.42, 0.22));
      float gLB = dot(texture2D(uAlbG, TILEROT * uv * 0.0109 + vec2(0.29, 0.53)).rgb, vec3(0.36, 0.42, 0.22));
      float gLum = gL0 + ((gLA + gLB) * 0.5 - gL0) * 1.41;
      a.rgb *= mix(1.0, 0.86 + gLum * 0.30, farG * 0.55);
    }
  }
  // <<< terrain_environment r2 ------------------------------------------------
  // distant mottling: forest-floor/heather patches keep far hills from reading
  // as one flat green wash
  float mot = nz(uv, 0.0022, vec2(0.17, 0.71)).g;
  // r7: planar-projected far mottling gated off steep faces (vertical stripes)
  // ground lane (farmland): a field's tone at range is its own fieldVar, not the meadow's mottle
  float motG = farM * (1.0 - projW) * (1.0 - 0.75 * max(gCropW, gSoilW));
  // r8: darkening 0.20 -> 0.13 with a wider, later ramp — at 0.20 the term
  // stamped muddy cloud-shadow blotches across mid-distance sand/meadow
  a.rgb *= 1.0 - motG * 0.17 * smoothstep(0.55, 0.95, mot);
  a.rgb *= 1.0 + motG * 0.17 * smoothstep(0.55, 0.85, n1) * (1.0 - smoothstep(0.48, 0.82, mot));
  // >>> grazing-view meadow detail. -----------------------------------------
  // The activation/LOD weights remain view-dependent; the sampled chart does
  // not. This fixed world-XZ chart is intended for heightfield meadow, not a
  // replacement for vertical-rock triplanar mapping. Hardware filtering owns
  // the grazing footprint instead of a moving counter-stretched texture axis.
  {
    vec3 vDirN = normalize(cameraPosition - wp);
    float dNV = saturate(dot(vDirN, wn));
    // r6 terrain_environment: band tightened 0.16-0.40 -> 0.07-0.22. The
    // rescue exists for NEAR-TANGENT chase views (dNV < ~0.1, where the 16x
    // aniso sampler genuinely runs out); at 0.40 it was still partially
    // active for the ~30-70 deg establishing camera and its counter-
    // stretched resample printed the directional "combed fabric" weave
    // across the 80-150 m midground (the mottled-blotch critique).
    float grazeW = (1.0 - smoothstep(0.07, 0.22, dNV))
                 * smoothstep(30.0, 70.0, camDist)
                 * (1.0 - smoothstep(320.0, 480.0, camDist))
                 * (1.0 - projW)
                 * (1.0 - fD) * (1.0 - fM) * (1.0 - roadCore) * (1.0 - fR)
                 * (1.0 - max(gCropW, gSoilW)); // ground lane (farmland): no meadow sheet on a sown or turned field
    if (grazeW > 0.004) {
      vec2 uvG = groundChartUv(wp.xz);
      vec4 aG = splatSamp(uAlbG, uvG * 0.240, df, 0.0, uMeanG);
      vec4 nG = splatSamp(uNrmG, uvG * 0.240, df, 0.0, NRM_MEAN);
      nG.z = 0.5;
      nG.xy = groundChartNormalXZ(nG.xy) * 0.5 + 0.5;
      // Pigment breakup shares the same stationary chart.
      float n1G = nz(uvG, 0.0117, vec2(0.0)).r;
      float n2G = nz(uvG, 0.0031, vec2(0.41, 0.13)).g;
      aG.rgb *= (0.88 + n1G * 0.18) * (0.94 + n2G * 0.12);
      // isotropic planar patch tone re-applied over the stretched sample so
      // the band cannot read as one combed direction
      aG.rgb *= 0.92 + n1w * 0.16;
      // r2: 0.80 -> 0.62 — full-strength replacement stamped its own combed
      // texture band; a partial blend keeps the planar patchwork visible
      // r3: 0.62 -> 0.48, same reasoning one more step
      float gMix = grazeW * 0.38;
      a = mix(a, aG, gMix);
      n = mix(n, nG, gMix);
    }
    // Near climb faces retain their bounded relief in the same fixed chart;
    // an interpolated-normal-derived UV basis would fold across the slope.
    float faceW = smoothstep(0.02, 0.085, slope) * (1.0 - steepW)
                * (1.0 - smoothstep(20.0, 60.0, camDist))
                * (1.0 - fD) * (1.0 - fM) * (1.0 - roadCore) * (1.0 - fR) * (1.0 - gSoilW);
    faceW *= tileVis(0.935); // ground lane (and none on turned earth: its relief is its furrows and clods)
    if (faceW > 0.004) {
      vec2 uvFace = groundChartUv(wp.xz);
      vec2 dnF = groundChartNormalXZ(texture2D(uNrmD, uvFace * 1.07).xy);
      n.xy += dnF * 0.5 * faceW; // relief pass 2 (2026-09-12): 0.22 -> 0.5 (1049e4e ran 0.85 on climb faces)
    }
  }
  // <<< gameplay_feel r4 -----------------------------------------------------
  gSplatAlbedo = a.rgb;
  float iceW = clamp(fMs * uMarshGloss * 1.3, 0.0, 1.0) * (1.0 - driftW);
  float rough0 = clamp(a.a * (1.0 - roadCore * 0.12) * (1.0 + rut * 0.1)
    * (1.0 - fMs * uMarshGloss * (1.0 - driftW)), 0.05, 1.0);
  // ice roughness floor: at 0.05 the grazing-angle Fresnel term mirrors the
  // bright sky across the whole sheet and buries the crack/depth albedo —
  // ~0.45 keeps a satin sheen while the ice texture stays legible from the
  // near-grazing establishing camera
  // r6: 0.45 -> 0.30 — under the overcast winter sky the 0.45 floor killed
  // the sheet's specular response entirely (flat noise disc critique); 0.30
  // gives a believable satin ice sheen while the macro cracks stay legible
  // r9: 0.30 -> 0.20 — with the raised winter envIntensity the sheet still
  // read matte from the establishing camera; 0.20 picks up a real sky sheen
  // on the clear-ice fields while drifted snow (driftW) stays matte
  // terrain_environment r3: 0.20 -> 0.17 — pairs with the fresnel sky tint
  // above; the clear-ice fields need a genuine specular identity (0.13 let
  // the bright overcast env reflection blow the sheet out to snow-white)
  // r4: 0.17 -> 0.14 — one step glossier with the stronger fresnel term
  // Liquid keeps a tighter reflected-sun lobe than the old 0.54 satin floor,
  // which spread a pale leather-like sheen across an entire calm river.
  // Wind chop is carried by the shallow normal field; clear ice is unchanged.
  rough0 = max(rough0, iceW * mix(0.14, 0.22, uSea));
  rough0 = max(rough0, gSeaFoam * 0.88); // maps r1: foam is matte (0 off sea maps)
  // Dry terrain stays truly matte. The previous 0.78 floor left a broad GGX
  // sun lobe on dirt/snow at grazing angles, making the ground look wet even
  // when its albedo and normal detail were correct. Ice and open water keep
  // their authored response through iceW; every dry texel is >= 0.92.
  gSplatRough = max(rough0, 0.92 * (1.0 - iceW) + shoreW * -0.04);
  // ground lane: a puddle is still water — it mirrors the sky; (Longleaf's wave, "a mirror-like specular streak … regardless
  // of viewing angle") past ~20 m its mirror at a grazing view was a bright streak down every road: there it is wet
  // ground (a damp matte by ~36 m), only a near puddle holding the sky
  gSplatRough = mix(gSplatRough, mix(0.12, 0.62, smoothstep(16.0, 36.0, camDist)), gRoadPuddle);
  gSplatRough = mix(gSplatRough, 0.08, gFieldWater); // ... and so is a paddy's or a ditch's
  gSplatRough = mix(gSplatRough, 0.42, gPaddyWater); // (Caldera round 4) a planted paddy's sheet satin, a ditch's a mirror (cap9: 0.26 still mirrored the clouds)
  // Round 73: micro-roughness. Wet sand glosses (the swash band above), a hollow's damp ground a step less matte, and
  // snow sparkles — sparse near texels of a high-frequency noise drop to a tight lobe, so under a grazing sun a few
  // glints light per square metre and move with the camera; gone by 42 m, where a glint would be a shimmer.
  gSplatRough = mix(gSplatRough, 0.30, min(wetSand, 1.0) * 0.95); // round 73b: the film's sheen (0.22 mirrored the whole sky at the strand view's grazing angle and lifted the band pale)
  gSplatRough = mix(gSplatRough, 0.92, gStrandFoam); // round 73b: the foam line is matte
  gSplatRough = mix(gSplatRough, 0.62, gScour * 0.55); // round 73b: the wind-scoured crust takes a satin sheen
  gSplatRough = mix(gSplatRough, 0.74, gLaneSheen * 0.6); // ground lane (wave 86): a track lane's pressed floor, a faint satin
  // ground lane (2026-10-08): a cinder yard's oil, a satin (never a mirror), off the roads and the hardstands laid over it
  gSplatRough = mix(gSplatRough, 0.58, gYardOil * 0.8 * (1.0 - fR) * (1.0 - fMs) * (1.0 - roadCore));
  gSplatRough = mix(gSplatRough, gSplatRough * 0.93, hollow * uReduxFold.x * (1.0 - fMs));
  gSplatRough = mix(gSplatRough, 1.0, gCinderW); // ground lane (wave 62): the cinder's glitter was a sheen on black — none
  // (and the "white specular glints" on the cone's lower third were the detail normals' sun-facing facets lit full on a
  // flank turned from the sun: loose cinder lies at its angle of repose, a fine even surface — half the relief)
  if (nrmOn) n.xy = mix(n.xy, vec2(0.5), 0.5 * gCinderW);
  if (uReduxA.w > 0.001) {
    // read near the finest level: the mip chain averages the peaks away at the 1–3 cm pixel footprint, and a glint
    // that twinkles with the camera's motion is the look (sparse, and gone by 42 m)
    float gs = texture2D(uNoise, uv * 2.9 + vec2(0.13, 0.77), -6.0).r;
    float glint = pow(smoothstep(0.60, 1.0, gs), 4.0) * uReduxA.w * (1.0 - smoothstep(14.0, 42.0, camDist))
      * (1.0 - fD) * (1.0 - fR) * (1.0 - fMs) * (1.0 - roadCore);
    gSplatRough = mix(gSplatRough, 0.14, glint);
  }
  // Liquid's actual sheen now belongs to the translucent surface above this
  // bed. Two reflective layers washed the whole bay white at grazing angles.
  // Retain the authored pigment/detail below the water, but make it matte and
  // dimmer; dry ground and the complete legacy ice response remain unchanged.
  gSplatRough = mix(gSplatRough, 0.95, fMs * uSea);
  gSplatAlbedo *= 1.0 - fMs * uSea * 0.42;
  // 2026-10-14 (the engine-cs lane; contact r2: "key the snow contact on LOCAL snow cover"): the share of this pixel that
  // is snow — on a snow map (the redux climate class), its final albedo's luminance between the snow maps' bare layers
  // (their dirt and rock sets top out at 0.37 at p99.5, the winter sward under them darker) and their snow (the Snow010A
  // set 0.80 at p05, 0.84 its mean; scoured, trampled, slushed and folded snow keeps 0.6 and over). The aerial pass's
  // ground occlusion takes the snow law under and beside a hull standing on it (engine/vehicleGroundOcclusion.ts); bare
  // ground and every other map keep 0, and with it the ordinary law.
  cotSnowCover = uReduxD.y > 1.5 ? smoothstep(0.38, 0.60, dot(gSplatAlbedo, vec3(0.2126, 0.7152, 0.0722))) : 0.0;
  gSplatNrm = n.xyz * 2.0 - 1.0;
  gSplatFar = farM;
  // steep faces beyond gameplay range: their per-texel normal shading is the
  // strand-noise generator under a low sun — hand the shading to the
  // geometric normal early (from ~50 m out) on cliffs specifically
  gSplatSteepAtt = smoothstep(0.20, 0.45, slope) * smoothstep(50.0, 160.0, camDist) * 0.62;
}
`,mh=`
#define DK_RANGE_GAIN 1.0
{
  vec3 dN = gSplatNrm;
  vec3 gN = normalize(vWNormal);
  // (Caldera round 4, the map-revival lane, 2026-10-10; gauntlet wave 359: "the water glitters") a flooded paddy's and a
  // ditch's water lies level: its sheet takes the world's up, not the relief of the ground under it (the splat stage has
  // flattened its detail), so the sky it mirrors is one sheet and not a glitter of facets
  if (gFieldWater > 0.001) gN = normalize(mix(gN, vec3(0.0, 1.0, 0.0), gFieldWater));
  // round 72b: the ring bands' lighting normal carries the atlas gradient the splat slope already read
  if (dot(gRingGrad, gRingGrad) > 0.0) {
    vec2 ringG0 = -gN.xz / max(gN.y, 0.05);
    gN = normalize(vec3(-(ringG0.x + gRingGrad.x), 1.0, -(ringG0.y + gRingGrad.y)));
  }
  // r5: detail-normal strength falls off with distance (0.9 -> ~0.30 by the
  // far band). Past ~300 m per-texel normal shading cannot resolve — on
  // steep faces under a low sun it rendered as high-contrast bright/dark
  // strand noise ("furry" mesa flanks); the geometric normal carries the
  // far shading instead.
  float dk = uDetailGain * (1.0 - max(gSplatFar * 0.62, gSplatSteepAtt));
  // Ground lane (2026-10-05, local contrast, step 2 (b'): the ground's mid-scale contrast measured at 0.17–0.28 against
  // photographs' 0.6–0.8; the detail normal at twice its strength was the strongest single ground term, +13 % on Verdant's
  // establishing view): the relief the detail normal carries is raised where its shading mips flat — from ~20 m, whole by
  // ~45 m, to ~300 m, gone by 600 m — and left as it was beside the camera (where "crumpled metal" set its strength),
  // wherever the steep-face attenuation holds it down (the furry flanks under a low sun stay as they were) and on a field
  {
    float camDk = distance(vWPos, cameraPosition);
    // (hold 54: the gain on a field's crop rows and turned soil was the shimmer — their stripes sit near the pixel's own
    // frequency at range, +2.1 points of a one-pixel jitter's flips on Frontier's establishing view; a field keeps its own)
    dk *= 1.0 + DK_RANGE_GAIN * smoothstep(18.0, 45.0, camDk) * (1.0 - smoothstep(300.0, 600.0, camDk))
      * (1.0 - clamp(gSplatSteepAtt / 0.62, 0.0, 1.0)) * (1.0 - max(gCropW, gSoilW));
  }
  // (waves 62 and 76, Caldera's rim: "white specular glints … crumpled foil" — not specular: a dry texel's roughness is
  // floored at 0.92) on a slope turned from the sun the detail normals' sun-facing facets lit full, where on the ground
  // the grains' own neighbours shade them: the bright speckle of a backlit flank. On a volcanic map the detail relief
  // fades as the surface turns from the sun (its fine ash and basalt grain; the light's own shading carries the slope)
  // (wave 85, the backlit ash after that: "a crushed, nearly texture-less blue-black fill with no skylight fill, rim
  // light or grain") fading the whole relief took its grain out of the sky's light too. Only the facets' tilt toward the
  // sun goes now — the perturbation's component along the sun's heading, where it is positive — so no grain catches the
  // sun its slope is turned from, while every other tilt still shades the sky's and the bounce's light
  vec3 pN = vec3(dN.x, dN.z, dN.y) * dk; // the detail perturbation in world axes (horizontal: the third channel is unused)
  // (the Redrock lane, round 11b, the gauntlet's wave 298b: "bright white jagged flecks" on the backlit jebel faces —
  // the joints' and honeycomb's detail facets tilted to a sun the face is turned from: a jebel face takes the same law)
  // (round 11f, wave 324: "white spikes and flecks along the wall toes" — the sand aprons' ripple crests and grains on
  // the toes' shaded slopes, lit full; on Redrock (uJebelFace.x) every surface turned from the sun takes it)
  float avertW = max(max(uReduxFold.w, gJebelMatte), uJebelFace.x);
  if (avertW > 0.001) {
    float avert = (1.0 - smoothstep(-0.06, 0.32, dot(gN, uSunDirW))) * avertW;
    vec2 sH = uSunDirW.xz / max(length(uSunDirW.xz), 1e-4);
    pN.xz -= sH * max(dot(pN.xz, sH), 0.0) * avert;
  }
  vec3 wN = normalize(vec3(gN.x + pN.x, max(gN.y, 0.02) + pN.y, gN.z + pN.z));
  normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
}
`;function hh(e,t){return e?.seaLake||e?.iceLake?null:t}var gh=`float hold = 1.0 - smoothstep(0.30, 0.56, slope + (0.5 - gully) * 0.40 - vFold * 0.12);`;function _h(e){if(e?.snowRockSlopeDeg===void 0&&e?.snowRockFadeDeg===void 0&&e?.snowRockCrest===void 0)return null;let t=e=>1-s(e*Math.PI/180),n=e.snowRockSlopeDeg===void 0?.3:t(e.snowRockSlopeDeg),r=e.snowRockFadeDeg===void 0?.56:t(e.snowRockFadeDeg),i=e.snowRockCrest??.12;if(!(r>n)||!(i>=0))throw Error(`snowRock: the fade must end past its start and the crest weight be non-negative (${n}, ${r}, ${i})`);return`float hold = 1.0 - smoothstep(${n.toFixed(4)}, ${r.toFixed(4)}, slope + (0.5 - gully) * 0.40 - vFold * ${i.toFixed(4)});`}function vh(e,t){return e.iceLake?$m(3003,t):e.seaLake?eh(3003,t,e.mudTone||null):nh(3003,`mud`,t,e.mudTone||null,e.mudRough??1)}function*yh(e,t){return e.iceLake||e.seaLake?vh(e,t):yield*rh(3003,`mud`,t,e.mudTone||null,e.mudRough??1)}function*bh(e,n,r,i=`verdant`,o=null,c=null,l=null,f=[],p=null,m=null,g=null,_=null){let x=r||{},S=_h(x),C={value:new j(-1e9,0,0,0)},w={value:new j(1.4,1.14,.82,.32)},T={value:new j(1.5,.92,.66,.18)},E={value:new d(1e9,1e9+1)},D=hh(x,o),M=Math.max(16,e.anisotropy??4);function*P(e){l?.prepareLayer&&(yield()=>l.prepareLayer(e))}yield*P(`G`);let F=l?.tryCreateLayer(`G`,M)??Zm(3e3,M,x.grassTone||null);yield,yield*P(`D`);let I=l?.tryCreateLayer(`D`,M)??Qm(3001,M,x.dirtTone||null);yield,yield*P(`R`);let L=l?.tryCreateLayer(`R`,M)??(x.sandstone?th(3002,M,x.rockTone||null,x.sandstoneMarkers??1):nh(3002,`rock`,M,x.rockTone||null));yield;let R=yield*yh(x,M);yield;let B={G:F,D:I,R:L,M:R},H=l?l.apply(B):Mr(i,B,x),U={G:new j(.25,.25,.2,.92),D:new j(.25,.2,.15,.95),R:new j(.25,.25,.25,.85),M:new j(.12,.12,.1,.8)},W=(e,t)=>{let n=e?.image;if(n&&n.width&&n.height&&typeof document<`u`)try{let r=document.createElement(`canvas`);r.width=32,r.height=32;let i=r.getContext(`2d`);if(!i)return;i.drawImage(n,0,0,32,32);let a=i.getImageData(0,0,32,32).data,o=e.colorSpace===h,s=e=>{let t=e/255;return o?t<=.04045?t/12.92:u((t+.055)/1.055,2.4):t},c=0,l=0,d=0,f=0;for(let e=0;e<1024;e++)c+=s(a[e*4]),l+=s(a[e*4+1]),d+=s(a[e*4+2]),f+=a[e*4+3]/255;let p=1/1024;Number.isFinite(c)&&f>0&&t.set(c*p,l*p,d*p,f*p)}catch{}},K=()=>{W(B.G.albedo,U.G),W(B.D.albedo,U.D),W(B.R.albedo,U.R),W(B.M.albedo,U.M)};K(),H.then(K,K);let q=yield*ah(new at({random:lm(3010)}),n,D,c,x.shoreDirt?x.seaRamp?.[0]??.4:null,g,!!x.townPaving,n.civicGround?.lawns??[],n.civicGround?.paved??[]);yield,Vm||(yield*Wm());let te=lh(3011);yield;let ne=x.tintA||[1.16,1.08,.76],re=x.tintB||[.78,.9,.72],oe=x.tintC||[1.1,1.04,.84],se=x.roadTint||[1.08,1.04,.96],ce=ae(i),le=ie(ce),ue=_??zd(i),de=Vd(ue),fe=Math.min(1,Math.max(0,ce.cinderYard??0)),pe=Math.min(1,Math.max(0,ce.thatch??0));typeof location<`u`&&/[?&]ground=legacy(&|$)/.test(location.search??``)&&(pe=0,le.reduxA.fill(0),le.reduxFold.fill(0),le.reduxSwash.fill(0),le.reduxSnow.fill(0),le.reduxB.fill(0),le.reduxC.fill(0),le.reduxD.fill(0),de.landA[0]=0,fe=0);let me=q.image.width,he={value:Bd(ee())},ge=G(()=>{he.value=Bd(ee())}),_e={value:+!!ee().endsWith(`ultralow`)},ve=G(()=>{_e.value=+!!ee().endsWith(`ultralow`)}),ye=de.landA[0]>0?new Uint8Array(me*me*4*3):null;ye&&(yield*df(ue,me,um,ye,16));let be={value:0},xe={uReduxA:{value:new j(...le.reduxA)},uReduxFold:{value:new j(...le.reduxFold)},uReduxSwash:{value:new j(...le.reduxSwash)},uReduxSnow:{value:new b(...le.reduxSnow)},uReduxB:{value:new j(...le.reduxB)},uReduxC:{value:new j(...le.reduxC)},uReduxD:{value:new j(...le.reduxD)}},Se=new v({color:16777215,roughness:1,metalness:0});Se.addEventListener(`dispose`,()=>{ge()}),Se.addEventListener(`dispose`,()=>{ve()});let Ce={uRingDraw:{value:0},uRingReliefR:{value:new d(0,1)},uRingReliefGrad:{value:1},uRingReliefAmp:{value:0},uRingReliefWall:{value:new d(2,3)},uNrmM:{value:B.M.normal}};Se.userData.ringReliefUniforms=Ce,Se.side=2;function we(e){e.uniforms.uAlbG={value:B.G.albedo},e.uniforms.uAlbD={value:B.D.albedo},e.uniforms.uAlbR={value:B.R.albedo},e.uniforms.uAlbM={value:B.M.albedo},e.uniforms.uNrmG={value:B.G.normal},e.uniforms.uNrmD={value:B.D.normal},e.uniforms.uNrmR={value:B.R.normal},e.uniforms.uNrmM=Ce.uNrmM,e.uniforms.uMask={value:ke.texture},e.uniforms.uMaskStack={value:ke.stack},e.uniforms.uLandBake={value:ke.bake},e.uniforms.uRoadClass={value:ke.road},e.uniforms.uRoadFrame={value:ke.frame},e.uniforms.uLandTier=he,e.uniforms.uTerrainLite=_e,e.uniforms.uLandRot={value:new d(s(de.landA[1]),t(de.landA[1]))},e.uniforms.uMaskSize={value:Oe===q?um:Ee},e.uniforms.uNoise={value:te},e.uniforms.uMeanG={value:U.G},e.uniforms.uMeanD={value:U.D},e.uniforms.uMeanR={value:U.R},e.uniforms.uMeanM={value:U.M}}function Te(e){e.uniforms.uTintA={value:new b(...ne)},e.uniforms.uTintB={value:new b(...re)},e.uniforms.uTintC={value:new b(...oe)},e.uniforms.uRoadTint={value:new b(...se)},e.uniforms.uSoilTint={value:new b(...x.soilTint??[1,1,1])};let t=x.ploughLift??1;e.uniforms.uPloughLift={value:typeof t==`number`?new b(t,t,t):new b(...t)},e.uniforms.uMarshGloss={value:x.marshGloss??0},e.uniforms.uMicroAmp={value:x.microAmp??1},e.uniforms.uRoadPuddle={value:x.roadPuddles??1},e.uniforms.uDetailGain={value:x.detailNormal??1},e.uniforms.uRoadFromG={value:+(x.roadLayer===`ground`)},e.uniforms.uStrata={value:x.strata??0},e.uniforms.uCliffStrata={value:x.cliffStrata??(x.strata===0?0:.14)},e.uniforms.uWallWeather={value:new d(...x.wallWeather??[.26,.5])},e.uniforms.uJebelFace={value:x.jebelFace?new j(1,...x.jebelFace):new j(0,0,0,0)},e.uniforms.uFormation=C,e.uniforms.uFormationLow=w,e.uniforms.uFormationUp=T;let r=x.pavedSurface??Ba[i];e.uniforms.uRoadTex={value:x.pavedRoads||r?.street&&!r.townOnly?1:$(x.roadTexMix??0,0,1)};let a=n.village;e.uniforms.uTownPave={value:x.townPaving||r?.townOnly?new j((a.x0+a.x1)/2,(a.z0+a.z1)/2,(a.x1-a.x0)/2,(a.z1-a.z0)/2):new j(0,0,0,0)};let o=Ka(r,a);e.uniforms.uPaveClass={value:new j(...o.cls)},e.uniforms.uPaveWear={value:new j(...o.wear)},e.uniforms.uPaveTown={value:new j(...o.town)},e.uniforms.uPaveExtra={value:new j(...o.extra)},e.uniforms.uPaveSquare={value:new j(...o.square)},e.uniforms.uTownWear={value:x.townWear??1},e.uniforms.uYardCinder={value:fe},e.uniforms.uThatch={value:pe},e.uniforms.uWornDirtStrength={value:$(x.wornDirtStrength??.84,0,1)},e.uniforms.uShoulderDirt={value:$(x.shoulderDirt??1,0,1)},e.uniforms.uLaneK={value:Ra(q.image.width)},e.uniforms.uIceDrift={value:x.iceLake||x.seaLake?x.iceDrift??.85:0}}let Ee=3072,De=(()=>{let e=!!(r?.seaLake&&f.length&&m),t=e?q.image.width*3:1,n=new Uint8Array(t*t);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=r*t+i,o=e?m(((i+.5)/t-.5)*Ee,((r+.5)/t-.5)*Ee)?.wetness??0:0;n[a]=Math.round(Math.min(1,Math.max(0,o))*255)}let i=new y(n,t,t,z);return i.minFilter=A,i.magFilter=A,i.wrapS=k,i.wrapT=k,i.generateMipmaps=!1,i.needsUpdate=!0,i.name=`terrain:outlandWater`,i})(),Oe=(()=>{if(De.image.width===1)return q;let e=De.image.width,t=q.image.width,n=new Uint8Array(e*e*4),r=(e-t)/2,i=De.image.data;for(let t=0;t<e*e;t++)n[t*4+2]=i[t];let a=Math.ceil(e*96/Ee);for(let i=-a;i<t+a;i++)for(let o=-a;o<t+a;o++){let a=(Math.min(t-1,Math.max(0,i))*t+Math.min(t-1,Math.max(0,o)))*4,s=((i+r)*e+o+r)*4;n[s]=q.image.data[a],n[s+1]=q.image.data[a+1],n[s+3]=q.image.data[a+3]}for(let i=0;i<t;i++)n.set(q.image.data.subarray(i*t*4,(i+1)*t*4),((i+r)*e+r)*4);let o=new y(n,e,e,N);return o.minFilter=O,o.magFilter=A,o.wrapS=o.wrapT=k,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o.name=`terrain:continuousCoastMask`,o})(),ke=ch(Oe,ye,me,q.userData.roadLayer??null,q.userData.roadFrame??null);function Ae(e){e.uniforms.uSea={value:+!!x.seaLake},e.uniforms.uSeaOpenings={value:eu(f)},e.uniforms.uSeaBanks={value:tu(f)},e.uniforms.uSeaOpeningCount={value:Math.min(4,f.length)},e.uniforms.uSeaFoam={value:x.seaLake?x.seaFoam??.8:0},e.uniforms.uSeaRamp={value:new d(...x.seaRamp||[.4,.78])},e.uniforms.uMidRelief={value:x.midRelief??1},e.uniforms.uSlopeGrassHold={value:x.slopeGrassHold??0},e.uniforms.uRingRock={value:new d(...x.ringRockSlope??[.22,.48])},e.uniforms.uRingCap=E,e.uniforms.uCaprockY={value:new d(...x.caprockY??[1e9,1e9+1])},e.uniforms.uBeddedR={value:x.sandstone&&!rr(i,x,`R`)?1:0},e.uniforms.uPavedRock={value:+(ir(i,x,`R`)===`cobble`)},e.uniforms.uPaveSlab={value:new j(x.pavement?x.pavement.slabM:0,x.pavement?.jointM??.04,x.pavement?.stains??1,x.pavement?.tyres??1)},e.uniforms.uSaltCrust={value:new j(+!!x.saltCrust,x.saltCrust?.crackM??1.8,x.saltCrust?.damp??1,0)},e.uniforms.uFieldPatch={value:ue?0:x.fieldPatch??0},e.uniforms.uLandA={value:new j(...de.landA)},e.uniforms.uLandB={value:new j(...de.landB)},e.uniforms.uLandC={value:new j(...de.landC)},e.uniforms.uLandD={value:new j(...de.landD)},e.uniforms.uLandE={value:new j(...de.landE)},e.uniforms.uSandMacro={value:x.sandMacro??0},e.uniforms.uIceSky={value:new b(...x.iceSky||[.66,.72,.82])},e.uniforms.uMidFar={value:x.midReliefFar??480},e.uniforms.uRockGate={value:+!!D};let t=pm(n.terrain.terraces);e.uniforms.uTerraceRect=t.uTerraceRect,e.uniforms.uTerraceParam=t.uTerraceParam;let r=x.rippleDir||[.8,.6],o=a(r[0],r[1])||1;e.uniforms.uRipple={value:new j(r[0]/o,r[1]/o,(x.rippleAmp??0)*Math.max(0,ce.windRipple??1),+!!x.rippleShoreOnly)},e.uniforms.uRippleNear={value:(x.rippleNear??x.rippleAmp??0)*Math.max(0,ce.windRipple??1)},e.uniforms.uRoadRuts={value:new b(...x.roadRuts??[1,0,0])};let s=Ga(i,ce.climate,x.roadSurface);e.uniforms.uRoadSurf={value:new j(...s.a)},e.uniforms.uRoadSurfB={value:new j(...s.b)},e.uniforms.uSunDirW={value:fh(p)},Se.userData.sunDirUniform?Object.assign(e.uniforms,{uSunDirW:Se.userData.sunDirUniform}):Se.userData.sunDirUniform=e.uniforms.uSunDirW,e.uniforms.uWallSkyLift=x.wallSkyLift==null?V:{value:x.wallSkyLift},e.uniforms.uRingDraw=Ce.uRingDraw,e.uniforms.uRingReliefR=Ce.uRingReliefR,e.uniforms.uRingReliefGrad=Ce.uRingReliefGrad,e.uniforms.uRingReliefAmp=Ce.uRingReliefAmp,e.uniforms.uReduxA=xe.uReduxA,e.uniforms.uReduxFold=xe.uReduxFold,e.uniforms.uReduxSwash=xe.uReduxSwash,e.uniforms.uReduxSnow=xe.uReduxSnow,e.uniforms.uReduxB=xe.uReduxB,e.uniforms.uReduxC=xe.uReduxC,e.uniforms.uReduxD=xe.uReduxD,e.uniforms.uRingReliefWall=Ce.uRingReliefWall,Se.userData.splatUniforms=e.uniforms,e.uniforms.uGroundTime=be}let J=e=>{we(e),Te(e),Ae(e),e.vertexShader=dh(e.vertexShader,`#include <common>`,`#include <common>
varying vec3 vWPos;
varying vec3 vWNormal;
attribute float fold;
varying float vFold;
attribute float shore;
varying float vShore;
attribute vec2 roadExit;
varying vec2 vRoadExit;
attribute vec4 borderTint;
varying vec4 vBorderTint;
attribute vec4 borderTrack;
varying vec4 vBorderTrack;
attribute vec2 railExit;
varying vec2 vRailExit;`),e.vertexShader=dh(e.vertexShader,`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNormal = normalize(mat3(modelMatrix) * objectNormal);
vFold = fold;
vShore = (1.0 - shore) * 32.0;
vRoadExit = roadExit;
vBorderTint = borderTint;
vBorderTrack = borderTrack;
vRailExit = railExit;`),e.fragmentShader=dh(e.fragmentShader,`#include <common>`,`#include <common>
`+(S?dh(ph,gh,S):ph)),e.fragmentShader=dh(e.fragmentShader,`#include <map_fragment>`,`splatCompute();
diffuseColor.rgb *= gSplatAlbedo;`),e.fragmentShader=dh(e.fragmentShader,`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * gSplatRough;`),e.fragmentShader=dh(e.fragmentShader,`#include <normal_fragment_maps>`,mh),e.fragmentShader=dh(e.fragmentShader,`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#ifdef USE_FOG
reflectedLight.indirectDiffuse += fogColor * (uWallSkyLift * gWallSky) * BRDF_Lambert(diffuseColor.rgb);
#endif
if (uReduxFold.w > 0.001) { float cotWarm = gVolcShade; vec3 cotInd = reflectedLight.indirectDiffuse; reflectedLight.indirectDiffuse = mix(cotInd, vec3(dot(cotInd, vec3(0.299, 0.587, 0.114))) * vec3(1.20, 1.0, 0.76), 0.65 * cotWarm) * (1.0 + 0.45 * cotWarm); }
reflectedLight.directDiffuse *= gRingSun; reflectedLight.directSpecular *= gRingSun; reflectedLight.indirectDiffuse *= gRingAo;`),e.fragmentShader=dh(e.fragmentShader,`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= gFoldAO;
reflectedLight.directSpecular *= 1.0 - 0.7 * gSoilW; reflectedLight.indirectSpecular *= 1.0 - 0.7 * gSoilW;
reflectedLight.directSpecular *= 1.0 - 0.9 * gJebelMatte; reflectedLight.indirectSpecular *= 1.0 - 0.9 * gJebelMatte;`),f.length&&(e.fragmentShader=Le(e.fragmentShader,`vWPos`))};return Se.userData.cotShadowReceiverOnly=!0,e.setupShadowMaterial(Se,J),Se.customProgramCacheKey=()=>`world-terrain-splat-v54-${f.length?`coast`:`land`}${S?`-${S.replace(/[^0-9.]+/g,`_`)}`:``}`,Se.userData.sourcedTexturesReady=H,Se.userData.formationUniform=C,Se.userData.formationLowUniform=w,Se.userData.formationUpUniform=T,Se.userData.ringCapUniform=E,Se.userData.groundClock=be,Se.userData.reduxUniforms=xe,Se.userData.layerMeans=U,{material:Se,waterMask:q,waterNormal:R.normal,outlandWater:{texture:De,sizeM:Ee},textures:[F.albedo,F.normal,I.albedo,I.normal,L.albedo,L.normal,R.albedo,R.normal,q,te,De,...Oe===q?[]:[Oe],...ke.texture===Oe?[]:[ke.texture]],sourcedReady:H.then(()=>void 0,()=>void 0)}}var xh=8,Sh=um/xh,Ch=[96,48,24],wh=6.5,Th=96,Eh=[0,0,!1];function*Dh(e,t,n,r=null,i=8){let a=Sh/Th,o=new Float64Array(9801);for(let s=0;s<99;s++){for(let r=0;r<99;r++)o[s*99+r]=e.getHeightAt(t+(r-1)*a,n+(s-1)*a);(s+1)%i===0&&(r||i===1)&&(yield r?[r.done+.3*(s+1)/99,r.total,!1]:Eh)}return e.seedContactGrid?.(t,n,a,99,o,e.getHeightAt),{hgrid:o,pn:99,stepF:a}}function Oh(e,t,n){let r=Sh/Ch[0],i=(t+Z)/r,a=(n+Z)/r,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=-512+o*r,d=-512+s*r,f=e(u,d),p=e(u+r,d),m=e(u,d+r),h=e(u+r,d+r),g=Math.fround(f),_=Math.fround(p),v=Math.fround(m),y=Math.fround(h),b=!1;if(gn(g,_,v,y)){let t=Math.min(7,Math.floor(o/Ch[0])),n=Math.min(7,Math.floor(s/Ch[0])),i=-512+t*Sh+(o-t*Ch[0])*r,a=-512+n*Sh+(s-n*Ch[0])*r;b=_n(g,_,v,y,Math.fround(e(i+r*.5,a+r*.5)))}return vn(f,p,m,h,c,l,b)}function kh(e,t){let n=e.get(t);if(n)return n.references++,n.attribute;let r=t+1,i=4*t,a=[];for(let e=0;e<t;e++)a.push(e);for(let e=0;e<t;e++)a.push(e*r+(r-1));for(let e=t;e>0;e--)a.push((r-1)*r+e);for(let e=t;e>0;e--)a.push(e*r);let o=new Uint16Array(t*t*6+i*6),s=0;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let t=e*r+n,i=t+1,a=t+r,c=a+1;o[s++]=t,o[s++]=a,o[s++]=i,o[s++]=i,o[s++]=a,o[s++]=c}for(let e=0;e<i;e++){let t=a[e],n=a[(e+1)%i],c=r*r+e,l=r*r+(e+1)%i;o[s++]=t,o[s++]=c,o[s++]=n,o[s++]=n,o[s++]=c,o[s++]=l}let c=new F(o,1);return e.set(t,{attribute:c,references:1}),c}function Ah(e){let t=0,n=0,r=0;for(let i of e.values()){let e=i.attribute.array.byteLength;t+=i.references,n+=e,r+=e*i.references}return{attributes:e.size,references:t,uniqueBytes:n,logicalUint16Bytes:r,avoidedBytes:r-n,previousUint32Bytes:r*2,totalBytesAvoided:r*2-n}}function jh(e,t,n,r,i,a){let o=new Float32Array(n*n),s=new Float32Array(n*n),c=(t,r)=>e[Math.max(0,Math.min(n-1,r))*n+Math.max(0,Math.min(n-1,t))];for(let e=0;e<n;e++)for(let t=0;t<n;t++)o[e*n+t]=(c(t+1,e)-c(t-1,e))/(2*i),s[e*n+t]=(c(t,e+1)-c(t,e-1))/(2*i);let l=a.x,u=a.y,d=a.z,f=(e,t,r,i,a)=>{let o=e[r*n+t],s=e[r*n+t+1],c=e[(r+1)*n+t],l=e[(r+1)*n+t+1];return(o+(s-o)*i)*(1-a)+(c+(l-c)*i)*a};return{clamp(e,a,c,p){let m=c[p+1],h=(e-r)/i,g=(a-r)/i,_=Math.max(0,Math.min(n-2,Math.floor(h))),v=Math.max(0,Math.min(n-2,Math.floor(g))),y=Math.max(0,Math.min(1,h-_)),b=Math.max(0,Math.min(1,g-v)),x=f(t,_,v,y,b),S=Math.max(0,Math.min(1,(-x-.08)/.22)),C=S*S*(3-2*S),w=Math.max(0,Math.min(1,(x-.08)/.22)),T=w*w*(3-2*w);if(m>=.92&&C<=0&&T<=0)return;let E=-f(o,_,v,y,b),D=-f(s,_,v,y,b),O=1/Math.sqrt(E*E+1+D*D),k=1-Math.max(0,Math.min(1,(O-.72)/.16)),A=(E*l+u+D*d)*O,j=Math.max(0,Math.min(1,(A+.05)/.25)),M=1-j*j*(3-2*j),N=c[p],P=c[p+2],F=Math.min(1,Math.max(0,(m-.8)/.12)),I=Math.max(1-F*F*(3-2*F),C,T),L=(N*l+m*u+P*d-Math.max(A,0))*k*M*I;if(L<=0)return;let R=N-l*L,z=m-u*L,B=P-d*L,V=1/Math.sqrt(R*R+z*z+B*B);c[p]=R*V,c[p+1]=z*V,c[p+2]=B*V}}}function*Mh(e,t,n,r,i,o=null,s=null,c=8,l=null,u=null,d=null){let f=r+1,p=Sh/r,m=Th/r,h=i?.hgrid||null,g=i?.pn||0,_=i?.stepF||Sh/Th,v=4*r,y=f*f+v,b=new Float32Array(y*3),x=new Float32Array(y*3),S=new Int8Array(y),C=new Uint8Array(y),w=1/(2*_);function E(r,i){let a=i;for(let i=0;i<f;i++){let o=t+i*p,s=n+r*p,c=h?(r*m+1)*g+(i*m+1):0,f=h?h[c]:e.getHeightAt(o,s);if(b[a*3]=o,b[a*3+1]=f,b[a*3+2]=s,l){let e=l(o,s);S[a]=Math.max(-127,Math.min(127,Math.round((e>1?1:e<-1?-1:e)*127)))}if(u){let e=u(o,s);C[a]=e>=32?0:255-Math.round(255/32*Math.max(0,e))}let v=h?h[c-1]:e.getHeightAt(o-_,s),y=h?h[c+1]:e.getHeightAt(o+_,s),T=h?h[c-g]:e.getHeightAt(o,s-_),E=h?h[c+g]:e.getHeightAt(o,s+_),D=(v-y)*w,O=(T-E)*w;if(D*D+O*O>1.44){let t=D,n=O,r=Math.max(2*_,p),i=Math.max(3*_,1.5*p);t+=(e.getHeightAt(o-r,s)-e.getHeightAt(o+r,s))/(2*r),n+=(e.getHeightAt(o,s-r)-e.getHeightAt(o,s+r))/(2*r),t+=(e.getHeightAt(o-i,s)-e.getHeightAt(o+i,s))/(2*i),n+=(e.getHeightAt(o,s-i)-e.getHeightAt(o,s+i))/(2*i),D=t/3,O=n/3}let k=1/Math.sqrt(D*D+1+O*O);x[a*3]=D*k,x[a*3+1]=k,x[a*3+2]=O*k,d&&d.clamp(o,s,x,a*3),a++}return a}function*D(){let e=0;for(let t=0;t<f;t++)e=E(t,e),(t+1)%c===0&&(o||c===1)&&(yield o?[o.done+.8,o.total,!1]:Eh)}yield*D();let O=[];for(let e=0;e<r;e++)O.push(e);for(let e=0;e<r;e++)O.push(e*f+(f-1));for(let e=r;e>0;e--)O.push((f-1)*f+e);for(let e=r;e>0;e--)O.push(e*f);let k=t+Sh/2,A=n+Sh/2;for(let e=0;e<v;e++){let t=O[e],n=f*f+e;b[n*3]=b[t*3],b[n*3+1]=b[t*3+1]-wh,b[n*3+2]=b[t*3+2];let r=b[t*3]-k,i=b[t*3+2]-A,o=a(r,i)||1;r/=o,i/=o;let s=-.55,c=1/a(r,s,i);x[n*3]=r*c,x[n*3+1]=s*c,x[n*3+2]=i*c,S[n]=S[t],C[n]=C[t]}let j=new T;return j.setAttribute(`position`,new F(b,3)),j.setAttribute(`normal`,new F(x,3)),j.setAttribute(`fold`,new F(S,1,!0)),j.setAttribute(`shore`,new F(C,1,!0)),j.setIndex(Nh(kh(s||new Map,r),r,b,(r,i)=>e.getHeightAt(t+r*p+p*.5,n+i*p+p*.5))),j.computeBoundingSphere(),j}function Nh(e,t,n,r){let i=t+1,a=null;for(let o=0;o<t;o++)for(let s=0;s<t;s++){let c=o*i+s,l=c+1,u=c+i,d=u+1,f=n[c*3+1],p=n[l*3+1],m=n[u*3+1],h=n[d*3+1];if(!gn(f,p,m,h)||!_n(f,p,m,h,Math.fround(r(s,o))))continue;a??=e.array.slice();let g=(o*t+s)*6;a[g]=c,a[g+1]=d,a[g+2]=l,a[g+3]=c,a[g+4]=u,a[g+5]=d}return a?new F(a,1):e}function Ph(e,t,n=null){let r=Bh(e,t,n),i=r.next();for(;!i.done;)i=r.next();let a=i.value.userData.finishHorizonRing;if(a){delete i.value.userData.finishHorizonRing;let e=a();for(;!e.next().done;);}return i.value}async function Fh(e,t,n=null,r=null,i=!1,a=null,o=Pr(n?.id||`verdant`,n?.splat||{},{worker:!0})){let s=Bh(e,t,n,a,o),c=!1;try{let e=s.next();for(;!e.done;)r&&(i||e.value[2]||e.value[3])&&await r(e.value[0],e.value[1]),e.value[3]&&(await e.value[3](),r&&await r(e.value[0],e.value[1])),e=s.next();return c=!0,e.value}finally{if(!c){try{o.cancel?.()}catch{}try{s.return?.()}catch{}}}}async function Ih(e,t=null,n=!1){let r=e.userData.finishHorizonRing;if(!r)return;delete e.userData.finishHorizonRing;let i=r(),a=!1;try{let e=i.next();for(;!e.done;)t&&(n||e.value[2])&&await t(e.value[0],e.value[1]),e=i.next();a=!0}finally{if(!a)try{i.return?.()}catch{}}}function Lh(...e){return Kr().horizonRingGeometrySteps(...e)}function Rh(e,t){if(e?.splat?.seaLake&&!t._layout.terrain.frozenMarshes){let n=e.splat.seaRamp?.[0]??.4,r=0,i=1;for(let e=0;e<28;e++){let e=(r+i)/2;1-e*e*(3-2*e)>n?r=e:i=e}let a=(r+i)/2,s=[...(t._layout.lakes??[]).map(e=>({d:e,lake:!0})),...(t._layout.marshes??[]).map(e=>({d:e,lake:!1}))];if(s.length){let e=t._layout.lakes?.length??0,n=$i(t._layout.lakes??[],null),r=Array.from({length:s.length-e},(t,n)=>e+n);return(e,t)=>{let i=32,c=n?ea(n,e,t):null,l=c?c.length+r.length:s.length;for(let n=0;n<l;n++){let l=c?n<c.length?c[n]:r[n-c.length]:n,{d:u,lake:d}=s[l],f=Ee(u,e,t,1.32);if(!Number.isFinite(f))continue;let p=Ce(u,o(t-u.z,e-u.x)),m=u.shelfM,h=d?m===void 0?.8:Math.min(.94,1-m/Math.max(1,p)):.45,g=(f-(h+a*((d?.96:1)-h)))*p;g<i&&(i=g)}return i<0?0:i}}}return null}function*zh(e){if(typeof e.getHeightAt!=`function`)return null;let t=-536,n=new Float32Array(18225);for(let r=0;r<135;r++){for(let i=0;i<135;i++)n[r*135+i]=e.getHeightAt(t+i*8,t+r*8);(r&15)==15&&(yield)}let r=new Float32Array(18225),i=(e,t)=>n[Math.max(0,Math.min(134,t))*135+Math.max(0,Math.min(134,e))];for(let e=0;e<135;e++)for(let t=0;t<135;t++){let n=i(t,e),a=(i(t-1,e)+i(t+1,e)+i(t,e-1)+i(t,e+1))*.25-n,o=(i(t-3,e)+i(t+3,e)+i(t,e-3)+i(t,e+3))*.25-n,s=a/1.2+o/3.6;r[e*135+t]=s>1?1:s<-1?-1:s}return{foldAt:(e,n)=>{let i=(e-t)/8,a=(n-t)/8,o=Math.max(0,Math.min(133,Math.floor(i))),s=Math.max(0,Math.min(133,Math.floor(a))),c=Math.max(0,Math.min(1,i-o)),l=Math.max(0,Math.min(1,a-s)),u=r[s*135+o],d=r[s*135+o+1],f=r[(s+1)*135+o],p=r[(s+1)*135+o+1];return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l},heights:n,grid:r,n:135,origin:t,step:8}}function*Bh(e,t,n,r=null,i=null){let o=new g;o.name=`terrain`;let s=n?.splat?.seaLake&&!e._layout.terrain.frozenMarshes?iu(n.horizon?.seaOpening,e,n.id||``):[],c=bh(t,e._layout,n?n.splat:null,n&&n.id||`verdant`,e._mesaW||null,e._waterWetnessAt||null,i,s,n?.sky??null,e.getOutlandWaterAt??null,e._sorWetnessAt??null,e._landUseProfile??null),l=c.next();try{for(;!l.done;)yield[1,66,!1,l.value||void 0],l=c.next()}finally{if(!l.done){let e=c;try{e.return?.()}catch{}}}let{material:u,textures:d,sourcedReady:f}=l.value;{let t=n?.splat?.formation,r=u.userData,i=r.formationUniform;if(t&&i){let n=t.pale??.16,a=t.red??.12;i.value.set(t.atY??e.minY+(e.maxY-e.minY)*t.atFrac,t.wobbleM??2.5,t.edgeM??1.2,0);let o=t.lowerTint??[1.4,1.14,.82,Math.min(1,n*2)];r.formationLowUniform?.value.set(o[0],o[1],o[2],o[3]);let s=t.upperTint??[1.5,.92,.66,Math.min(1,a*1.5)];r.formationUpUniform?.value.set(s[0],s[1],s[2],s[3])}let a=n?.splat?.ringCaprockM,o=u.userData.ringCapUniform;a!=null&&o&&Number.isFinite(e.maxY)&&o.value.set(e.maxY+a,e.maxY+a+14)}let p=[],m=new Map,h=null,_=null;{let t=zh(e),r=t.next();for(;!r.done;)yield[1,66,!1],r=t.next();if(r.value&&(h=r.value.foldAt,e._foldAt=h,n?.splat?.jebelFace)){let{heights:e,grid:t,n:i,origin:a,step:o}=r.value;_=jh(e,t,i,a,o,fh(n.sky))}}o.userData.applyWoodsMask=t=>{let n=Math.round(Math.sqrt(t.length)),r=d[9],i=r?.image;if(i&&typeof i.getContext==`function`&&i.width===n&&i.height===n){let e=i.getContext(`2d`);if(e){let i=e.getImageData(0,0,n,n);uh(i.data,t,n),e.putImageData(i,0,0),r.needsUpdate=!0}}let a=1024/n;e._woodsAt=(e,r)=>{let i=Math.max(0,Math.min(n-1.001,(e+512)/a-.5)),o=Math.max(0,Math.min(n-1.001,(r+512)/a-.5)),s=Math.floor(i),c=Math.floor(o),l=i-s,u=o-c,d=c*n+s,f=t[d]+(t[d+1]-t[d])*l;return f+(t[d+n]+(t[d+n+1]-t[d+n])*l-f)*u}};let v=Rh(n,e),y=new Set;te(o,{geometries:y,textures:d});let x=r?.streamFarLods===!0,S=r?.focus||e._layout?.spawns?.player||{x:0,z:0},C=0,w=0;yield[1,66,!0];function*T(t){for(let n=0;n<xh;n++){let r=-512+n*Sh,i=-512+t*Sh,s=r+Sh/2,c=i+Sh/2,l=a(S.x-s,S.z-c),d=x?wn(l):[0,1,2],f=!x||d.some(e=>e<2),g={done:2+t*xh+n,total:66},b=f?yield*Dh(e,r,i,g,2):null;b&&w++;let T=[null,null,null];for(let t of d){let n=yield*Mh(e,r,i,Ch[t],b,g,m,8,h,v,_);T[t]=n,y.add(n),C++}let E=x?d[0]:2,D=new I(T[E],u);D.receiveShadow=!0,D.castShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),o.add(D),p.push({mesh:D,lods:T,fine:x&&d.length<Ch.length?b:null,level:E,cx:s,cz:c,cx0:r,cz0:i}),yield[2+t*xh+n+1,66,n===7]}}for(let e=0;e<xh;e++)yield*T(e);let E=Zr(n),D=ni(n);function*O(){let r={textures:d,layerMeans:u.userData.layerMeans,roadTint:n?.splat?.roadTint,tints:[`tintA`,`tintB`,`tintC`].map(e=>n?.splat?.[e])},i=D.buildSteps({engineCtx:t,heightField:e,ground:r}),a=i.next();for(;!a.done;)yield[65,66,!1],a=i.next();o.add(a.value),o.children.unshift(o.children.pop()),yield[65,66,!0]}function*k(){if(D){yield*O();return}let r=E?E.take():null;if(E&&!r){let t=Lh(n,1337,e,{vista:E.request.vista,debugColors:E.request.debugColors}),i=t.next();for(;!i.done&&(yield[65,66,!1],r=E.take(),!r);)i=t.next();r||(r=i.value,E.remember(r))}let i=Qp(t,n,1337,e,{terrainBound:!0,geometry:r}),a=i.next();for(;!a.done;)yield[65,66,!1],a=i.next();o.add(a.value),o.children.unshift(o.children.pop()),yield[65,66,!0];{let t=a.value,n=t.userData.horizonRing;if(n){let r=n.columns??Kr().HORIZON_SEGMENTS,i=Math.max(2,n.ridgeRow??3);un(t.geometry)||(dn(t.geometry,{ground:e,shoreAt:v,foldAt:h,roadExits:n.roadExits??null,columns:r,bands:i}),yield[65,66,!1]),$t(t,u,d,{columns:r,bands:i,continuousGround:!0,ground:e,seamFinished:!0}),f?.then(()=>cn(t,d[0],d[4]))}}}if(E||D?o.userData.finishHorizonRing=k:yield*k(),o.userData.terrainChunks=p,n&&n.splat&&(n.splat.seaLake||e._layout.terrain.paddies?.length)&&!e._layout.terrain.frozenMarshes){let r=Au(e),i=r.next();for(;!i.done;)yield[65,66,!1],i=r.next();if(i.value){e.getWaterSurfaceHeightAt=i.value.heightAt;let r=au(Math.max(0,...s.map(e=>e.coastReachM??0))),a=Qu(t.renderer,{mask:l.value.waterMask,mapSizeM:e.size,ramp:n.splat.seaRamp||[.4,.78]}),c=null;if(Sd(t.renderer)){let e=rd(Oi(n.id||``).kind,n.ocean),r=ee(),i=null;for(let t of hd(e,bd(r)))t?i=t:yield[65,66,!1];i&&(c=Td(t.renderer,i,e,{preset:r}))}let d=null;{let t=Iu(i.value.geometry,l.value.waterMask,e.size,n.id||``,n.splat.seaRamp||[.4,.78],c),r=t.next();for(;!r.done;)yield[65,66,!1],r=t.next();d=r.value}let f=Lu(i.value.geometry,l.value.waterMask,l.value.waterNormal,e.size,n.id||``,n.splat.seaRamp||[.4,.78],(e,n)=>t.setupShadowMaterial(e,n),a,s.length?{...l.value.outlandWater,sectorBlend:r,openings:s}:null,c,d);if(o.add(f.mesh),a&&(e.addWaterImpulse=a.addImpulse,e.waterRipplesActive=()=>!0,o.userData.disposeWater=a.dispose,o.userData.waterRipples=a),c){let e=o.userData.disposeWater,t=c.dispose;o.userData.disposeWater=()=>{e?.(),t()}}let p=cu(s,e.getOutlandWaterAt??null,e.size/2,void 0,{cellM:8,depthM:Oi(n.id||``).depthM,ramp:n.splat.seaRamp||[.4,.78]}),m=p.next();for(;!m.done;)yield[65,66,!1],m=p.next();let h=m.value;if(h){let e=new I(h,f.mesh.material);e.name=`shallowWaterSeaApron`,e.renderOrder=f.mesh.renderOrder,e.receiveShadow=f.mesh.receiveShadow,e.matrixAutoUpdate=!1,e.updateMatrix(),o.add(e),f.mesh.userData.seaApron=e}let g=u.userData.groundClock;o.userData.compileWaterPrograms=()=>(a?.compilePrograms()??0)+(c?.compilePrograms()??0),o.userData.updateWater=(e,t,n)=>{f.update(e,t,n),g&&Number.isFinite(e)&&e>0&&(g.value+=e)},o.userData.setWaterTime=e=>{f.setTime(e),g&&(g.value=e)},o.userData.resetWater=()=>{f.ripples?.clear(),f.setDisturbances([])},o.userData.setWaterDisturbances=f.setDisturbances}}let A={enabled:x,totalGeometryCount:64*Ch.length,initialGeometryCount:C,initialFineGridCount:w,streamedGeometryCount:0},j=0,M=0,N=0,P=new b,F=null,L={index:-1,level:2,distanceM:0,urgent:!1},R=null;function*z(t){let n=p[t.index];!n.fine&&t.level<2&&(n.fine=yield*Dh(e,n.cx0,n.cz0,null,1));let r=yield*Mh(e,n.cx0,n.cz0,Ch[t.level],n.fine,null,m,1,h,v,_);n.lods[t.level]=r,o.userData.adoptTerrainGeometry?.(t.index,t.level),y.add(r),n.lods.every(Boolean)&&(n.fine=null),A.streamedGeometryCount++,A.indexPool=Ah(m);let i=Cn(a(M-n.cx,N-n.cz),n.level);i===t.level&&(n.level=i,n.mesh.geometry=r)}let B=()=>Dn(p,M,N,L)?(R=z(L),!0):!1,V=()=>R?.next().done?(R=null,!0):!1,H=(e,t)=>{if(!x||!e)return 0;M=e.x,N=e.z;let n=Math.max(0,Math.floor(Number(t)||0)),r=0;for(;r<n&&(R||B());){for(;!V(););r++}return r};return o.userData.updateLOD=e=>{o.userData.syncGroundOverlay?.();for(let t of p){let n=Cn(a(e.x-t.cx,e.z-t.cz),t.level);n!==t.level&&t.lods[n]&&(t.level=n,t.mesh.geometry=t.lods[n])}if(!x)return;let t=F;M=t?t.x:e.x,N=t?t.z:e.z;let n=!(++j&3)||t!==null;if(!R&&(!n||!B()))return;let r=performance.now()+2;for(let e=0;e<32&&!(V()||performance.now()>=r);e++);},o.userData.warmStreaming=H,o.userData.setStreamFocus=e=>{F=e?P.copy(e):null},o.userData.streamingStats=A,A.indexPool=Ah(m),o.userData.sourcedTexturesReady=u.userData.sourcedTexturesReady,o.userData.cancelSourcedTextures=i?.cancel,o}export{Xr as $,nl as A,oa as B,Bl as C,ql as D,Zl as E,qo as F,xa as G,aa as H,fo as I,wa as J,ia as K,po as L,qs as M,Js as N,au as O,Zo as P,Yr as Q,vo as R,Ql as S,Yl as T,Fa as U,ba as V,ha as W,ti as X,ei as Y,Gr as Z,kd as _,Ve as _t,Im as a,Xt as at,gu as b,qm as c,xt as ct,Jp as d,ht as dt,Ur as et,Kp as f,vt as ft,yf as g,Be as gt,Zp as h,ze as ht,Fm as i,Qt as it,Ac as j,Jl as k,Oh as l,bt as lt,Up as m,at as mt,Ph as n,Pr as nt,Ih as o,Yt as ot,Xp as p,_t as pt,ga as q,Fh as r,Hr as rt,lm as s,jt as st,Bm as t,Lr as tt,Wp as u,gt as ut,Gd as v,iu as w,Hl as x,zd as y,ma as z};