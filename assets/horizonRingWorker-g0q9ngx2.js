import{I as e,T as t,U as n,W as r,X as i,dt as a,ft as o,ht as s,k as c,p as l,t as u,v as d,w as f}from"./geometry-n6g8gx7n.js";import{a as p,c as m,i as h,n as g,o as _,r as v,s as y,t as b}from"./detMath-ckhq1v21.js";import{B as x,C as S,D as C,E as w,F as T,I as E,L as D,M as O,N as k,O as A,P as j,R as M,S as N,T as P,U as F,_ as I,a as L,b as R,c as ee,d as te,f as z,g as B,h as V,i as H,k as ne,l as re,m as ie,o as U,p as ae,r as oe,s as se,t as ce,u as W,v as le,w as ue,x as de,y as G}from"./shedFall-d74s7ils.js";import{$ as fe,g as pe}from"./house-bzn6j8i2.js";import{c as me,i as he,n as ge,r as _e,s as ve,t as ye}from"./shell-ouqzt2dl.js";import{n as be}from"./lattice-hnlrtqxp.js";
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:/*@__PURE__*/ new c(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new r},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new r},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new r}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new r},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new r}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new r}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new r},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new r},normalScale:{value:/*@__PURE__*/ new a(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new r},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new r}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new r}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new r}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new c(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:/*@__PURE__*/ new o},probesMax:{value:/*@__PURE__*/ new o},probesResolution:{value:/*@__PURE__*/ new o}},points:{diffuse:{value:/*@__PURE__*/ new c(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new r},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new r}},sprite:{diffuse:{value:/*@__PURE__*/ new c(16777215)},opacity:{value:1},center:{value:/*@__PURE__*/ new a(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new r},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new r},alphaTest:{value:0}}},xe={basic:{uniforms:/*@__PURE__*/ s([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ s([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:/*@__PURE__*/ new c(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ s([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:/*@__PURE__*/ new c(0)},specular:{value:/*@__PURE__*/ new c(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:/*@__PURE__*/ s([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:/*@__PURE__*/ new c(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ s([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:/*@__PURE__*/ new c(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ s([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ s([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:/*@__PURE__*/ s([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:/*@__PURE__*/ s([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:/*@__PURE__*/ s([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ s([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new r},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new r}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:/*@__PURE__*/ s([q.common,q.displacementmap,{referencePosition:{value:/*@__PURE__*/ new o},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:/*@__PURE__*/ s([q.lights,q.fog,{color:{value:/*@__PURE__*/ new c(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};xe.physical={uniforms:/*@__PURE__*/ s([xe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new r},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new r},clearcoatNormalScale:{value:/*@__PURE__*/ new a(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new r},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new r},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new r},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new c(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new r},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new r},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new r},transmissionSamplerSize:{value:/*@__PURE__*/ new a},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new r},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new c(0)},specularColor:{value:/*@__PURE__*/ new c(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new r},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new r},anisotropyVector:{value:/*@__PURE__*/ new a},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new r}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},(/* @__PURE__ */ new r()).set(-1,0,0,0,1,0,0,0,1),(/* @__PURE__ */ new r()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Se(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ce(e,t,n){let r=Math.max(Math.abs(t),Math.abs(n))-512;if(r<=0||!e.getOutlandHeightAt)return e.getHeightAt(t,n);let i=Math.max(-511.5,Math.min(511.5,t)),a=Math.max(-511.5,Math.min(511.5,n)),o=e.getHeightAt(i,a)-e.getOutlandHeightAt(i,a);return e.getOutlandHeightAt(t,n)+o*(1-Se(0,180,r))}function we(e){let t=/* @__PURE__ */ new Map;return(n,r)=>{let i=Math.max(Math.abs(n),Math.abs(r))-512;if(i<=0||!e.getOutlandHeightAt)return e.getHeightAt(n,r);let a=Math.max(-511.5,Math.min(511.5,n)),o=Math.max(-511.5,Math.min(511.5,r)),s;if(a===0||o===0)s=e.getHeightAt(a,o)-e.getOutlandHeightAt(a,o);else{let n=t.get(a);n||t.set(a,n=/* @__PURE__ */ new Map),s=n.get(o),s===void 0&&n.set(o,s=e.getHeightAt(a,o)-e.getOutlandHeightAt(a,o))}return e.getOutlandHeightAt(n,r)+s*(1-Se(0,180,i))}}function Te(e,t){let n=e.getAttribute(`position`),r=new Int8Array(n.count);for(let e=0;e<n.count;e++){let i=n.getX(e),a=n.getZ(e),o=Math.max(0,Math.min(1,(Math.max(Math.abs(i),Math.abs(a))-512)/80)),s=1-o*o*(3-2*o);s>0&&(r[e]=Math.round(t(i,a)*s*127))}e.setAttribute(`fold`,new f(r,1,!0))}function Ee(e,t){let n=Math.max(0,Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-514)/14));return 1-n*n*(3-2*n)}function De(e,t,n){let r=e.attributes,i=r.position,a=t+1,o=i.count/a,s=Object.fromEntries(Object.entries(r).map(([e,t])=>[e,Array.from(t.array)])),c=[],l=/* @__PURE__ */ new Map,u=we(n),d=new Float64Array(i.count),m=new Uint8Array(i.count);function h(e){return m[e]||(d[e]=u(i.getX(e),i.getZ(e)),m[e]=1),d[e]}function g(e,n,o,c){let d=`${e+c}:${(n+o)%t}`,f=l.get(d);if(f!==void 0)return f;let m=e*a+n,g=[m,m+1,m+a,m+a+1],_=o+c<=1?[1-o-c,o,c,0]:[0,1-c,1-o,o+c-1],v=(e,t,n)=>_.reduce((r,i,a)=>r+e[g[a]*t+n]*i,0),y=v(i.array,3,0),b=v(i.array,3,2),x=e===0&&c===0?0:Ee(y,b),S=v(i.array,3,1);if(x!==0){let e=_.reduce((e,t,n)=>e+h(g[n])*t,0);S+=(u(y,b)-e)*x}let C=s.position.length/3;for(let[e,t]of Object.entries(r))if(e===`position`)s[e].push(y,S,b);else if(e===`normal`){let n=v(t.array,3,0),r=v(t.array,3,1),i=v(t.array,3,2);if(x!==0){let e=128/96,t=u(y-e,b)-u(y+e,b),a=2*e,o=u(y,b-e)-u(y,b+e),s=p(t,a,o);n=n*(1-x)+t/s*x,r=r*(1-x)+a/s*x,i=i*(1-x)+o/s*x}let a=1/p(n,r,i);s[e].push(n*a,r*a,i*a)}else for(let n=0;n<t.itemSize;n++)s[e].push(v(t.array,t.itemSize,n));return l.set(d,C),C}for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let t=e*a+n,r=[t,t+1,t+a,t+a+1];if(Math.min(...r.slice(e===0?2:0).map(e=>Math.max(Math.abs(i.getX(e)),Math.abs(i.getZ(e)))-512))>=16){c.push(t,t+a,t+1,t+1,t+a,t+a+1);continue}let o=e===0?1:2;for(let t=0;t<o;t++)for(let r=0;r<8;r++){let i=g(e,n,r/8,t/o),a=g(e,n,(r+1)/8,t/o),s=g(e,n,r/8,(t+1)/o),l=g(e,n,(r+1)/8,(t+1)/o);c.push(i,s,a,a,s,l)}}for(let[t,n]of Object.entries(r)){let r=n.array.constructor;e.setAttribute(t,new f(new r(s[t]),n.itemSize,n.normalized))}e.setIndex(c),e.computeBoundingSphere()}const Oe=.5*(Math.sqrt(3)-1),ke=(3-Math.sqrt(3))/6,Ae=1/6,je=(Math.sqrt(5)-1)/4,Me=(5-Math.sqrt(5))/20,Ne=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Pe=new Float64Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),Fe=new Uint8Array([0,1,2,3,0,1,3,2,0,0,0,0,0,2,3,1,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,0,0,2,1,3,0,0,0,0,0,3,1,2,0,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,1,3,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,0,3,0,0,0,0,1,3,0,2,0,0,0,0,0,0,0,0,0,0,0,0,2,3,0,1,2,3,1,0,1,0,2,3,1,0,3,2,0,0,0,0,0,0,0,0,0,0,0,0,2,0,3,1,0,0,0,0,2,1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,1,3,0,0,0,0,0,0,0,0,0,0,0,0,3,0,1,2,3,0,2,1,0,0,0,0,3,1,2,0,2,1,0,3,0,0,0,0,0,0,0,0,0,0,0,0,3,1,0,2,0,0,0,0,3,2,0,1,3,2,1,0]);function Ie(e,t,n){return e>t?n:0}function Le(e,t){return+(e>=t)}function Re(e,t,n,r,i){let a=.6-e*e-t*t-n*n-r*r;return a<0?0:(a*=a,a*a*(Pe[i]*e+Pe[i+1]*t+Pe[i+2]*n+Pe[i+3]*r))}var ze=class{_perm;_pm12;_pm32;constructor(e=Math){let t=/* @__PURE__ */ new Int32Array(256);for(let n=0;n<256;n++)t[n]=Math.floor(e.random()*256);let n=/* @__PURE__ */ new Int32Array(512),r=/* @__PURE__ */ new Int32Array(512),i=/* @__PURE__ */ new Int32Array(512);for(let e=0;e<512;e++){let a=t[e&255];n[e]=a,r[e]=a%12,i[e]=a%32}this._perm=n,this._pm12=r,this._pm32=i}noise(e,t){let n=this._perm,r=this._pm12,i,a,o,s=(e+t)*Oe,c=Math.floor(e+s),l=Math.floor(t+s),u=(c+l)*ke,d=c-u,f=l-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+ke,v=m-g+ke,y=p-1+2*ke,b=m-1+2*ke,x=c&255,S=l&255,C=r[x+n[S]]*3,w=r[x+h+n[S+g]]*3,T=r[x+1+n[S+1]]*3,E=.5-p*p-m*m;E<0?i=0:(E*=E,i=E*E*(Ne[C]*p+Ne[C+1]*m));let D=.5-_*_-v*v;D<0?a=0:(D*=D,a=D*D*(Ne[w]*_+Ne[w+1]*v));let O=.5-y*y-b*b;return O<0?o=0:(O*=O,o=O*O*(Ne[T]*y+Ne[T+1]*b)),70*(i+a+o)}noise3d(e,t,n){let r=this._perm,i=this._pm12,a,o,s,c,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),d=Math.floor(t+l),f=Math.floor(n+l),p=(u+d+f)*Ae,m=u-p,h=d-p,g=f-p,_=e-m,v=t-h,y=n-g,b,x,S,C,w,T;_>=v?v>=y?(b=1,x=0,S=0,C=1,w=1,T=0):_>=y?(b=1,x=0,S=0,C=1,w=0,T=1):(b=0,x=0,S=1,C=1,w=0,T=1):v<y?(b=0,x=0,S=1,C=0,w=1,T=1):_<y?(b=0,x=1,S=0,C=0,w=1,T=1):(b=0,x=1,S=0,C=1,w=1,T=0);let E=_-b+Ae,D=v-x+Ae,O=y-S+Ae,k=_-C+2*Ae,A=v-w+2*Ae,j=y-T+2*Ae,M=_-1+3*Ae,N=v-1+3*Ae,P=y-1+3*Ae,F=u&255,I=d&255,L=f&255,R=i[F+r[I+r[L]]]*3,ee=i[F+b+r[I+x+r[L+S]]]*3,te=i[F+C+r[I+w+r[L+T]]]*3,z=i[F+1+r[I+1+r[L+1]]]*3,B=.6-_*_-v*v-y*y;B<0?a=0:(B*=B,a=B*B*(Ne[R]*_+Ne[R+1]*v+Ne[R+2]*y));let V=.6-E*E-D*D-O*O;V<0?o=0:(V*=V,o=V*V*(Ne[ee]*E+Ne[ee+1]*D+Ne[ee+2]*O));let H=.6-k*k-A*A-j*j;H<0?s=0:(H*=H,s=H*H*(Ne[te]*k+Ne[te+1]*A+Ne[te+2]*j));let ne=.6-M*M-N*N-P*P;return ne<0?c=0:(ne*=ne,c=ne*ne*(Ne[z]*M+Ne[z+1]*N+Ne[z+2]*P)),32*(a+o+s+c)}noise4d(e,t,n,r){let i=this._perm,a=this._pm32,o,s,c,l,u,d=(e+t+n+r)*je,f=Math.floor(e+d),p=Math.floor(t+d),m=Math.floor(n+d),h=Math.floor(r+d),g=(f+p+m+h)*Me,_=f-g,v=p-g,y=m-g,b=h-g,x=e-_,S=t-v,C=n-y,w=r-b,T=(Ie(x,S,32)+Ie(x,C,16)+Ie(S,C,8)+Ie(x,w,4)+Ie(S,w,2)+Ie(C,w,1))*4,E=Fe[T],D=Fe[T+1],O=Fe[T+2],k=Fe[T+3],A=Le(E,3),j=Le(D,3),M=Le(O,3),N=Le(k,3),P=Le(E,2),F=Le(D,2),I=Le(O,2),L=Le(k,2),R=Le(E,1),ee=Le(D,1),te=Le(O,1),z=Le(k,1),B=x-A+Me,V=S-j+Me,H=C-M+Me,ne=w-N+Me,re=x-P+2*Me,ie=S-F+2*Me,U=C-I+2*Me,ae=w-L+2*Me,oe=x-R+3*Me,se=S-ee+3*Me,ce=C-te+3*Me,W=w-z+3*Me,le=x-1+4*Me,ue=S-1+4*Me,de=C-1+4*Me,G=w-1+4*Me,fe=f&255,pe=p&255,me=m&255,he=h&255,ge=a[fe+i[pe+i[me+i[he]]]]*4,_e=a[fe+A+i[pe+j+i[me+M+i[he+N]]]]*4,ve=a[fe+P+i[pe+F+i[me+I+i[he+L]]]]*4,ye=a[fe+R+i[pe+ee+i[me+te+i[he+z]]]]*4,be=a[fe+1+i[pe+1+i[me+1+i[he+1]]]]*4;return o=Re(x,S,C,w,ge),s=Re(B,V,H,ne,_e),c=Re(re,ie,U,ae,ve),l=Re(oe,se,ce,W,ye),u=Re(le,ue,de,G,be),27*(o+s+c+l+u)}};function Be(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Ve=.5*(Math.sqrt(3)-1),He=(3-Math.sqrt(3))/6,Ue=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1];var We=class{perm=/* @__PURE__ */ new Uint8Array(512);constructor(e){let t=/* @__PURE__ */ new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),i=t[n];t[n]=t[r],t[r]=i}for(let e=0;e<512;e++)this.perm[e]=t[e&255]}noise(e,t,n){let r=this.perm,i=(e+t)*Ve,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*He,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+He,p=l-d+He,m=c-1+2*He,h=l-1+2*He,g=a&255,_=o&255,v=0,y=0,b=0,x=.5-c*c-l*l;if(x>0){let e=r[g+r[_]]%12*2,t=Ue[e],n=Ue[e+1],i=x*x,a=i*i,o=t*c+n*l;v+=a*o;let s=-8*i*x*o;y+=s*c+a*t,b+=s*l+a*n}let S=.5-f*f-p*p;if(S>0){let e=r[g+u+r[_+d]]%12*2,t=Ue[e],n=Ue[e+1],i=S*S,a=i*i,o=t*f+n*p;v+=a*o;let s=-8*i*S*o;y+=s*f+a*t,b+=s*p+a*n}let C=.5-m*m-h*h;if(C>0){let e=r[g+1+r[_+1]]%12*2,t=Ue[e],n=Ue[e+1],i=C*C,a=i*i,o=t*m+n*h;v+=a*o;let s=-8*i*C*o;y+=s*m+a*t,b+=s*h+a*n}return n[0]=y*70,n[1]=b*70,v*70}};function Ge(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}const Ke=(e,t,n)=>e<t?t:e>n?n:e;function qe(e,t,n,r,i,a){let o=Math.floor(e),s=Math.floor(t),c=e-o,l=t-s,u=0,d=0,f=0,p=0;for(let e=-2;e<=1;e++)for(let t=-2;t<=1;t++){let a=o-t,m=s-e,g=c+t-Ge(a,m,i)*.5,_=l+e-Ge(a,m,i^1540483477)*.5,b=h(-(g*g+_*_)*2);p+=b;let x=(g*n+_*r)*6.283185307179586;u+=v(x)*b;let S=-y(x)*b;d+=S*n,f+=S*r}a[0]=u/p,a[1]=d/p,a[2]=f/p}function Je(e,t){let n=e-1;return 1+t*(n<0?Math.max(-1,n):n/(1+1.5*n))}function Ye(e,t,n=[700,1400]){let r=t,i=Be(e>>>0),a=new We(i),o=i()*512-256,s=i()*512-256,c=i()*512-256,l=i()*512-256,u=(Math.floor(i()*2147483647)|1)>>>0,d=/* @__PURE__ */ new Float64Array(2),f=/* @__PURE__ */ new Float64Array(3),p=1/r.baseWavelengthM,m=r.gullyWavelengthM,h=(e,t)=>{let n=a.noise(e*p+o,t*p+s,d),i=d[0]*p,h=d[1]*p;n+=.35*a.noise(e*p*2+c,t*p*2+l,d),i+=.35*d[0]*p*2,h+=.35*d[1]*p*2;let g=n/1.35*.5+.5,_=i/2.7,v=h/2.7,y=0,b=0,x=0,S=.5,C=1/m;for(let n=0;n<r.gullyOctaves;n++){let i=(v+x*r.branch)*m*r.slopeStrength,a=-(_+b*r.branch)*m*r.slopeStrength;qe(e*C,t*C,i,a,u+Math.imul(n,2654435769)>>>0,f),y+=f[0]*S,b+=f[1]*S*C*.5,x+=f[2]*S*C*.5,S*=r.gullyGain,C*=2}return g+(y-.5)*r.erosion},g=0,b=1,x=.5,S=1;{let e=[];for(let t=0;t<16;t++)for(let r=0;r<128;r++){let i=(r+.5*(t&1))/128*Math.PI*2,a=n[0]+(t+.5)/16*(n[1]-n[0]);e.push(h(v(i)*a,y(i)*a))}let t=e.slice().sort((e,t)=>e-t);g=t[Math.floor(t.length*.04)],b=t[Math.floor(t.length*.97)];let i=0;for(let t of e)i+=_(Ke((t-g)/Math.max(1e-6,b-g),0,1.15),r.concavity);x=Math.max(.001,i/e.length);let a=0;for(let t of e)a+=Je(_(Ke((t-g)/Math.max(1e-6,b-g),0,1.15),r.concavity)/x,r.contrast);S=Math.max(.001,a/e.length)}let C=Math.max(1e-6,b-g);return{settings:r,multiplier(e,t){return Je(_(Ke((h(e,t)-g)/C,0,1.15),r.concavity)/x,r.contrast)/S}}}function*Xe(e,t){let{columns:n,rowCount:r,positions:i,heights:a,floors:o,weights:s}=e,c=t.settings,l=new Float32Array(n),u=new Float32Array(n),d=0,f=0;for(let e=0;e<r;e++){let r=s[e];if(r<=0)continue;let m=e*n,h=p(i[m*3],i[m*3+2]),g=Math.max(0,Math.round(c.smoothM/Math.max(1,2*Math.PI*h/n)/1.7));for(let t=0;t<n;t++)l[t]=Math.max(0,a[m+t]-o[e]);for(let e=0;e<3&&g>0;e++){let e=0;for(let t=-g;t<=g;t++)e+=l[(t+n)%n];for(let t=0;t<n;t++)u[t]=e/(2*g+1),e+=l[(t+g+1)%n]-l[(t-g+n)%n];l.set(u)}for(let s=0;s<n;s++){let n=m+s,c=o[e]+l[s]*t.multiplier(i[n*3],i[n*3+2]),u=a[n]<o[e]?a[n]:c;a[n]+=(u-a[n])*r}Ze(a,i,m,n);for(let e=0;e<n;e++){let t=m+e;i[t*3+1]=a[t],a[t]>d&&(d=a[t])}++f&3||(yield)}return d}function Ze(e,t,n,r,i){for(let a=0;a<r;a++){let o=n+a,s=n+(a+r-1)%r,c=n+(a+1)%r;if(i&&i[o]<=0)continue;let l=p(t[c*3]-t[s*3],t[c*3+2]-t[s*3+2])*.5,u=Math.max(e[s],e[c])+l;e[o]>u&&Math.min(e[o]-e[s],e[o]-e[c])>l&&(e[o]=u)}}function*Qe(e,t,n){let{columns:r,rowCount:i,positions:a,heights:o,floors:s,weights:c}=e,l=0;for(let e=0;e<i;e++){let i=c[e];if(!(i<=0)){for(let c=0;c<r;c++){let l=e*r+c;if(o[l]<=s[e])continue;let u=Math.min(1,t.multiplier(a[l*3],a[l*3+2])+n);u>=1||(o[l]+=(s[e]+(o[l]-s[e])*u-o[l])*i,a[l*3+1]=o[l])}++l&3||(yield)}}}const $e={polar:{character:`polar`,lowAmpM:48,highAmpM:7,warpM:150,warpWavelengthM:760,wavelengthM:300,crestSharpness:1.35,footSharpness:.85,billow:.15,gullyM:6,gullyWavelengthM:46,gullyElongation:4,fineElongation:1.9,rangeBoost:1.35,rangeCount:3,rangeElongation:3.6,talusFloor:.28,driftM:.9,aoReachM:170,aoStrength:.75,shadowSoft:.06,far:{ampM:640,floor:.3,hazeIn:.19,hazeOut:.34,snowline:.18,sharpness:1.4},massif:{baseWavelengthM:900,gullyWavelengthM:300,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:3,erosion:.45,concavity:1.15,contrast:.42,smoothM:140},drainage:{wavelengthM:280,octaves:3,depthM:30,gain:.55,slopeStrength:2.6,branch:1.8,grainM:.5},cover:{forest:0,canopy:0,fields:0,varnish:.14,beds:0,bedScale:4}},alpine:{character:`alpine`,lowAmpM:52,highAmpM:8,warpM:110,warpWavelengthM:620,wavelengthM:260,crestSharpness:1.5,footSharpness:.95,billow:.05,gullyM:6.5,gullyWavelengthM:40,gullyElongation:4,fineElongation:1.4,rangeBoost:1.3,rangeCount:4,rangeElongation:3.2,talusFloor:.3,driftM:0,aoReachM:160,aoStrength:.8,shadowSoft:.05,far:{ampM:660,floor:.34,hazeIn:.2,hazeOut:.34,snowline:.55,sharpness:1.3},massif:{baseWavelengthM:850,gullyWavelengthM:290,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:3,erosion:.45,concavity:1.15,contrast:.42,smoothM:140},drainage:{wavelengthM:260,octaves:3,depthM:26,gain:.55,slopeStrength:3,branch:1.6,grainM:.6},cover:{forest:.62,canopy:.5,fields:0,varnish:.06,beds:.12,bedScale:3.5}},rolling:{character:`rolling`,lowAmpM:22,highAmpM:5,warpM:90,warpWavelengthM:700,wavelengthM:320,crestSharpness:.9,footSharpness:.7,billow:.45,gullyM:2.6,gullyWavelengthM:60,gullyElongation:4,fineElongation:1.5,rangeBoost:1.1,rangeCount:3,rangeElongation:2.8,talusFloor:.5,driftM:0,aoReachM:140,aoStrength:.6,shadowSoft:.08,far:{ampM:360,floor:.4,hazeIn:.22,hazeOut:.35,snowline:2,sharpness:.85},massif:{baseWavelengthM:1100,gullyWavelengthM:420,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.42,concavity:1.1,contrast:.36,smoothM:160},drainage:{wavelengthM:200,octaves:3,depthM:3.5,gain:.55,slopeStrength:2.6,branch:1.4,grainM:.5},cover:{forest:.42,canopy:.5,fields:.36}},mesa:{character:`mesa`,lowAmpM:5,highAmpM:6,warpM:40,warpWavelengthM:520,wavelengthM:220,crestSharpness:1.1,footSharpness:.8,billow:.3,gullyM:3.8,gullyWavelengthM:34,gullyElongation:7,fineElongation:.5,rangeBoost:1,rangeCount:0,rangeElongation:3.4,talusFloor:.35,driftM:0,aoReachM:120,aoStrength:.7,shadowSoft:.05,far:{ampM:470,floor:.45,hazeIn:.21,hazeOut:.35,snowline:2,sharpness:.75},massif:null,drainage:{wavelengthM:150,octaves:3,depthM:5,gain:.55,slopeStrength:3,branch:1.4,grainM:.4},cover:{forest:0,canopy:0,fields:0,varnish:.46,beds:.38}},volcanic:{character:`volcanic`,lowAmpM:18,highAmpM:6,warpM:60,warpWavelengthM:560,wavelengthM:240,crestSharpness:1,footSharpness:.75,billow:.35,gullyM:5.5,gullyWavelengthM:30,gullyElongation:6,fineElongation:2,rangeBoost:1.15,rangeCount:3,rangeElongation:2.6,talusFloor:.4,driftM:0,aoReachM:130,aoStrength:.7,shadowSoft:.06,far:{ampM:500,floor:.28,hazeIn:.21,hazeOut:.35,snowline:2,sharpness:.95},massif:{baseWavelengthM:950,gullyWavelengthM:280,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2,erosion:.42,concavity:1.05,contrast:.32,smoothM:160},drainage:{wavelengthM:140,octaves:3,depthM:9,gain:.55,slopeStrength:3,branch:1.4,grainM:.5},cover:{forest:.2,canopy:.42,fields:0,varnish:.28,beds:.08}},coastal:{character:`coastal`,lowAmpM:20,highAmpM:5,warpM:80,warpWavelengthM:640,wavelengthM:300,crestSharpness:.95,footSharpness:.7,billow:.4,gullyM:2.8,gullyWavelengthM:52,gullyElongation:4.5,fineElongation:1.4,rangeBoost:1.08,rangeCount:3,rangeElongation:3,talusFloor:.5,driftM:0,aoReachM:130,aoStrength:.6,shadowSoft:.08,far:{ampM:300,floor:.35,hazeIn:.23,hazeOut:.36,snowline:2,sharpness:.9},massif:{baseWavelengthM:1100,gullyWavelengthM:400,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.42,concavity:1.1,contrast:.36,smoothM:160},drainage:{wavelengthM:200,octaves:3,depthM:3,gain:.55,slopeStrength:2.6,branch:1.4,grainM:.5},cover:{forest:.32,canopy:.46,fields:.36}},martian:{character:`martian`,lowAmpM:16,highAmpM:4,warpM:120,warpWavelengthM:900,wavelengthM:420,crestSharpness:.8,footSharpness:.7,billow:.55,gullyM:2,gullyWavelengthM:70,gullyElongation:4.5,fineElongation:1.3,rangeBoost:1.15,rangeCount:2,rangeElongation:4.2,talusFloor:.6,driftM:0,aoReachM:160,aoStrength:.55,shadowSoft:.07,far:{ampM:1050,floor:.5,hazeIn:.17,hazeOut:.31,snowline:2,sharpness:.6},massif:{baseWavelengthM:1400,gullyWavelengthM:520,gullyOctaves:3,gullyGain:.5,slopeStrength:2,branch:2,erosion:.35,concavity:1.05,contrast:.3,smoothM:200},drainage:{wavelengthM:240,octaves:3,depthM:3,gain:.55,slopeStrength:2.4,branch:1.2,grainM:.4},cover:{forest:0,canopy:0,fields:0,varnish:.34,beds:.3}},karst:{character:`karst`,lowAmpM:30,highAmpM:6,warpM:70,warpWavelengthM:480,wavelengthM:200,crestSharpness:1.4,footSharpness:1.2,billow:.25,gullyM:3,gullyWavelengthM:36,gullyElongation:5,fineElongation:1.6,rangeBoost:1.25,rangeCount:4,rangeElongation:2.4,talusFloor:.35,driftM:0,aoReachM:120,aoStrength:.75,shadowSoft:.06,far:{ampM:460,floor:.3,hazeIn:.22,hazeOut:.36,snowline:2,sharpness:1.25},massif:{baseWavelengthM:650,gullyWavelengthM:230,gullyOctaves:3,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.45,concavity:.95,contrast:.42,smoothM:120},drainage:{wavelengthM:130,octaves:3,depthM:7,gain:.55,slopeStrength:3,branch:1.5,grainM:.5},cover:{forest:.74,canopy:.5,fields:.1}}};function et(e,t){if(e?.relief&&$e[e.relief])return e.relief;if(t===`winter`||t===`whiteout`)return`polar`;if(t===`caldera`||t===`blackglass`)return`volcanic`;if(t===`mars`)return`martian`;if(t===`monsoon`||t===`mangrove`)return`karst`;if(t===`coastal`||t===`saltwind`||t===`fjord`||t===`polders`)return t===`fjord`?`alpine`:`coastal`;let n=e?.ringStyle||e?.style;return n===`alpine`?`alpine`:n===`mesa`?`mesa`:`rolling`}function tt(e){return $e[e]}Object.freeze(Object.keys($e));function nt(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const rt=(e,t,n)=>e<t?t:e>n?n:e,it=(e,t,n)=>{let r=rt((n-e)/(t-e),0,1);return r*r*(3-2*r)};function at(e,t){let n=t,r=new ze({random:nt(e>>>0)}),i=nt((e^40503)>>>0),a=/* @__PURE__ */ new Float64Array(5),o=/* @__PURE__ */ new Float64Array(5),s=/* @__PURE__ */ new Float64Array(5),c=/* @__PURE__ */ new Float64Array(5),l=1/n.wavelengthM,u=1;for(let e=0;e<5;e++)a[e]=l,o[e]=i()*200-100,s[e]=i()*200-100,c[e]=u,l*=2.05,u*=.52;let d=c[0]+c[1]+c[2],f=/* @__PURE__ */ new Float64Array(3),m=/* @__PURE__ */ new Float64Array(3),h=/* @__PURE__ */ new Float64Array(3),b=1,x=0;for(let e=0;e<3;e++)f[e]=b,x+=b,m[e]=i()*200-100,h[e]=i()*200-100,b*=.42;let S=1/n.warpWavelengthM,C=1/n.gullyWavelengthM,w=C/n.gullyElongation,T=1e3*C,E=1e3*S*3,D=S*3/2.5,O={wx:0,wz:0,weight:1},k=(e,t)=>{O.wx=e+r.noise(e*S+31.7,t*S-12.9)*n.warpM,O.wz=t+r.noise(e*S-57.3,t*S+44.1)*n.warpM},A=(e,t)=>{let i=r.noise(O.wx*a[e]+o[e],O.wz*a[e]+s[e]),c=Math.abs(i),l=1-c+(c-(1-c))*n.billow;return l=_(rt(l,0,1),t),l*=O.weight,O.weight=rt(l*2,0,1),l},j=(e,t,n)=>{k(e,t),O.weight=1;let r=0;for(let e=0;e<3;e++)r+=A(e,n)*c[e];return r/d},M=nt((e^23063)>>>0),N=[],P=[[620,980],[820,1250],[1e3,1560]];for(let e=0;e<n.rangeCount;e++){let t=2*Math.PI/n.rangeCount,r=e*t+(M()-.5)*t*.5,[i,a]=P[(e+Math.floor(M()*2))%P.length],o=(M()<.5?-1:1)*(.35+M()*.5),s=(i+a)*.5;N.push({theta:r,halfSpan:Math.PI/n.rangeCount*(1.05+M()*.45),phi:r+Math.PI/2+o,cx:v(r)*s,cz:y(r)*s,rIn:i,rOut:a,height:.75+M()*.55,steepSide:M()<.5?-1:1,steepness:1.6+M()*.6,sub:.28+M()*.12,lambdaAlong:n.wavelengthM*n.rangeElongation*(.9+M()*.3),lambdaAcross:n.wavelengthM*(.85+M()*.3),o1:M()*100,o2:M()*100,o3:M()*100,o4:M()*100,jitterPhase:M()*100})}let F=Math.PI*2,I=(e,t,n)=>{let i=g(t,e),a=p(e,t),o=0;for(let s of N){let c=i-s.theta;c-=Math.round(c/F)*F;let l=1-it(s.halfSpan*.55,s.halfSpan,Math.abs(c));if(l<.001)continue;let u=l*(it(s.rIn-140,s.rIn,a)*(1-it(s.rOut,s.rOut+140,a)));if(u<.001)continue;let d=v(s.phi),f=y(s.phi),p=e-s.cx,m=t-s.cz,h=p*d+m*f,g=-p*f+m*d;g*s.steepSide<0&&(g*=s.steepness);let b=h+r.noise(h/(s.lambdaAlong*1.7)+s.o1*.37+53.1,g/(s.lambdaAcross*2)+s.o2*.61-17.4)*s.lambdaAlong*.28,x=r.noise(b/s.lambdaAlong+s.o1,g/s.lambdaAcross+s.o2),S=_(1-Math.abs(x),n),C=rt(S*2,0,1),w=r.noise(b/(s.lambdaAlong*.6)+s.jitterPhase,7.7)*s.lambdaAlong*.15,T=r.noise((b+w)/(s.lambdaAlong/3)+s.o3,g/(s.lambdaAcross/2)+s.o4),E=_(1-Math.abs(T),n)*C;o+=u*s.height*(S*(1-s.sub)+E*s.sub+.35)}return N.length?o+j(e,t,n)*.35:j(e,t,n)},L=(n.crestSharpness+n.footSharpness)*.5,R=0,ee=1;{let e=/* @__PURE__ */ new Float64Array(2304),t=0;for(let n=0;n<48;n++)for(let r=0;r<48;r++){let i=r/48*F,a=640+n/48*900,o=I(v(i)*a,y(i)*a,L);e[n*48+r]=o,t+=o}R=t/2304;let n=0;for(let t=0;t<e.length;t++)n+=(e[t]-R)*(e[t]-R);ee=Math.max(1e-4,Math.sqrt(n/e.length))}let te=.5*n.lowAmpM/ee,z={dx:0,dz:0,weight:1},B=.42,V=1,H=(e,t,i,o)=>{let s=i,c=0;for(let i=0;i<3;i++){let l=a[2+i],u=1e3*l,d=r.noise3d(v(e)*u+m[i],y(e)*u+h[i],t*l+h[i]*.37),p=Math.abs(d),g=1-p+(p-(1-p))*n.billow;g=_(rt(g,0,1),o)*s,s=rt(g*2,0,1),c+=g*f[i]}return c/x};{let e=/* @__PURE__ */ new Float64Array(4096),t=0;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=i/64*Math.PI*2,o=700+r/64*700;k(v(a)*o,y(a)*o),O.weight=1;for(let e=0;e<3;e++)A(e,L);let s=H(a,o/n.fineElongation,O.weight,L);e[r*64+i]=s,t+=s}B=t/4096;let r=0;for(let t=0;t<e.length;t++)r+=(e[t]-B)*(e[t]-B);V=.45*n.highAmpM/Math.max(1e-4,Math.sqrt(r/e.length))}return{settings:n,low(e,t){return(I(e,t,L)-R)*te},prepare(e,t,n,r){k(e,t),O.weight=1;for(let e=0;e<3;e++)A(e,n);r.dx=O.wx-e,r.dz=O.wz-t,r.weight=O.weight},finish(e,t,i,a,o,s,c,l){O.weight=i;let u=v(l),d=y(l),f=-d*e+u*t,p=u*e+d*t,m=l+c*.001*ot,h=v(m),g=y(m),b=r.noise3d(h*E+8.3,g*E-21.7,c*D+2.2)*n.warpM*.35,x=r.noise3d(h*E-44.9,g*E+13.1,c*D-6.4)*n.warpM*.35,S=l+(f+b)/Math.max(1,c),C=(c+p+x)/n.fineElongation,k=H(S,C,i,a),A=it(.08,.45,o),j=(k-B)*V*(1-A*(1-n.talusFloor)),M=r.noise3d(u*2.3+31.7,d*2.3-12.9,c*.0031+8.2)+.5*r.noise3d(u*5.7-14.2,d*5.7+27.1,c*.0068+1.9),N=r.noise3d(u*3.1-6.1,d*3.1+19.3,c*.0022-2.7),P=l+M*.22,F=r.noise3d(v(P)*T+7.7,y(P)*T-3.3,c*w+5.1),I=-_(1-Math.abs(F),3)*n.gullyM*(.25+.75*s)*(1-A*.6)*(.65+.55*N);if(n.driftM<=0)return j+I;let L=1-it(.08,.3,s);if(L<.001)return j+I;let R=u*c,ee=d*c,te=R*st+ee*ct,z=-R*ct+ee*st,ne=r.noise(te/120+3.1,z/26+9.7)*.35,re=r.noise(te/120-17.3,(z+ne*26)/26+41.9),ie=_(1-Math.abs(re),2.5)*n.driftM*L*(.7+.3*r.noise(te/380+5.5,z/380-2.2));return j+I+ie},high(e,t,r,i,a,o,s){let c=n.footSharpness+(n.crestSharpness-n.footSharpness)*rt(r,0,1);return this.prepare(e,t,c,z),this.finish(z.dx,z.dz,z.weight,c,i,a,o??p(e,t),s??g(t,e))}}}const ot=m(35*Math.PI/180),st=v(1.05),ct=y(1.05),lt=[5,10,20,40,80,160],ut=[4,8,14,22,34,50,72,100,140,190,260,340,440,560],dt=.7,ft=1.4;function pt(e,t){let n=.8*dt,r=(1-(1-_(rt(e,0,1),ft))*n)*t;return _(1-rt((1-r)/n,0,1),1/ft)}function mt(e,t){let n=.85*dt,r=(1-(1-rt(e,0,1))*n)*t;return 1-rt((1-r)/n,0,1)}function ht(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}const gt=[720,900],_t=[720,880];function*vt(e,t){let{W:n,H:r,r0:i,dr:a,macro:o,marine:s,settings:c,seed:l}=e,u=c.drainage,d=Math.PI*2,f=e=>e*d/n,m=new ze({random:nt((l^53921)>>>0)}),h=new Float32Array(o),g=new Float32Array(n*r),_=Math.max(1,Math.round(20/a));for(let e=0;e<2;e++){for(let e=0;e<r;e++){let t=Math.max(1,Math.round(20/f(i+(e+.5)*a))),r=0;for(let i=-t;i<=t;i++)r+=h[e*n+(i%n+n)%n];for(let i=0;i<n;i++)g[e*n+i]=r/(2*t+1),r+=h[e*n+(i+t+1)%n]-h[e*n+((i-t)%n+n)%n]}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let i=0,a=0;for(let o=Math.max(0,t-_);o<=Math.min(r-1,t+_);o++)i+=g[o*n+e],a++;h[t*n+e]=i/a}yield}let b=(e,t,o)=>{let s=i+(t+.5)*a,c=f(s),l=(e-1+n)%n,u=(e+1)%n,p=Math.max(0,t-1),m=Math.min(r-1,t+1),g=(h[t*n+u]-h[t*n+l])/(2*c),_=(h[m*n+e]-h[p*n+e])/((m-p)*a),b=e/n*d,x=v(b),S=y(b);o[0]=_*x-g*S,o[1]=_*S+g*x},x=n>>1,S=r>>1,C=new Float32Array(x*S),w=/* @__PURE__ */ new Float64Array(2),T=/* @__PURE__ */ new Float64Array(3),E=(Math.imul(l,2654435761)^5369127)>>>0;for(let e=0;e<S;e++){let t=i+(e*2+1)*a;for(let r=0;r<x;r++){let i=(r*2+.5)/n*d,a=v(i)*t,o=y(i)*t;b(r*2,e*2,w);let s=p(w[0],w[1]),c=it(.03,.3,s)*(.6+.8*it(.3,1,s));if(c<.001){C[e*x+r]=0;continue}let l=0,f=0,h=0,g=u.depthM,_=u.wavelengthM;for(let e=0;e<u.octaves;e++){let t=(w[1]+h*u.branch)*u.slopeStrength,n=-(w[0]+f*u.branch)*u.slopeStrength;qe(a/_,o/_,t,n,E+Math.imul(e,2654435769)>>>0,T),l+=T[0]*g,f+=T[1]*g/_,h+=T[2]*g/_,g*=u.gain,_*=.5}let S=it(-.35,.55,m.noise(a/600+61.7,o/600-23.9)+.35*m.noise(a/230-5.3,o/230+8.8));C[e*x+r]=l*c*(.3+.7*S)}(e&7)==7&&(yield)}let D=(e,t)=>{let n=(e-.5)*.5,r=(t-.5)*.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;i=(i%x+x)%x;let c=(i+1)%x;a=a<0?0:a>=S?S-1:a;let l=a+1>=S?S-1:a+1,u=C[a*x+i]+(C[a*x+c]-C[a*x+i])*o;return u+(C[l*x+i]+(C[l*x+c]-C[l*x+i])*o-u)*s},O=e.treelineM,k=e.snowlineM,A=c.cover&&(c.cover.forest>0||c.cover.fields>0)&&(O===null||O>1)?c.cover:null,j=c.cover&&((c.cover.varnish??0)>0||(c.cover.beds??0)>0)?c.cover:null,M=A,N=A||j?new Float32Array(n*r).fill(1):null,P=A?new Float32Array(n*r):null,F=/* @__PURE__ */ new Float32Array(512),I=/* @__PURE__ */ new Float32Array(513);{let e=-400,t=c.cover?.bedScale??1;for(let n=0;n<512;n++)I[n]=e,e+=(3+ht(n,17,l)*11)*t,F[n]=ht(n,23,l);I[512]=e}let L=e=>{let t=0,n=512;if(e<=I[0])return 0;if(e>=I[512])return 511;for(;n-t>1;){let r=t+n>>1;I[r]<=e?t=r:n=r}return t},R=ht(7,11,l)*Math.PI,ee=v(R),te=y(R);for(let g=0;g<r;g++){let _=i+(g+.5)*a,x=f(_),S=Math.max(1,Math.round(60/x)),C=Math.max(1,Math.round(60/a)),T=M?it(gt[0],gt[1],_):0,E=it(560,700,_);for(let i=0;i<n;i++){let f=g*n+i,A=i/n*d,I=v(A),R=y(A),z=I*_,B=R*_,V=it(0,60,Math.max(Math.abs(z),Math.abs(B))-511.5),H=(1-s[f])*V;if(H<=.001){t[f]=0;continue}let ne=(m.noise(z/26+17.3,B/26-5.1)*.65+m.noise(z/11-3.7,B/11+29.9)*.35)*u.grainM,re=D(i,g),ie=re+ne;if(N&&j){b(i,g,w);let e=p(w[0],w[1]),t=it(.25,.7,e+m.noise(z/70-3.1,B/70+8.3)*.12)*H;if(t>.001){let e=rt(-re/Math.max(.5,u.depthM),0,1),n=(j.varnish??0)*(.65+.35*e),r=6*Math.max(1,c.cover?.bedScale??1),i=o[f]+m.noise(z/160+5.7,B/160-1.9)*r+(m.noise(z/900-2.3,B/900+7.1)*.5+(z*.6+B*.8)*.012)*(r-6),a=(j.beds??0)*(F[L(i)]-.35);N[f]*=rt(1-t*(n+a),.3,1)}}if(N&&M){b(i,g,w);let t=p(w[0],w[1]),o=h[f],s=(h[g*n+(i+S)%n]+h[g*n+(i-S+n)%n]-2*o)/(S*x*(S*x))+(h[Math.min(r-1,g+C)*n+i]+h[Math.max(0,g-C)*n+i]-2*o)/(C*a*(C*a)),c=rt(s*60*60/12,-1,1),u=z+m.noise(z/380+9.1,B/380-2.3)*120,d=B+m.noise(z/380-6.7,B/380+5.5)*120,v=m.noise(u/420+3.3,d/420-8.1),y=m.noise(u/160-11.7,d/160+4.9),D=m.noise(u/45+21.1,d/45+13.3),A=v*.55+y*.3+D*.15,j=(M.forest-.5)*1+.2*it(.08,.4,t)+.25*c,F=it(-.05,.05,A+j),I=e.woodsAt?1-it(_t[0],_t[1],_):0,L=I>.001?F+(e.woodsAt(z,B)-F)*I:F;L*=1-it(.8,1.1,t),O!==null&&(L*=1-it(O*.86,O*1.02,o+D*.06*O)),k!==null&&(L*=1-it(k-60,k-10,o+y*20));let R=L*T*H,V=0;if(R>.001){let e=m.noise(z/16+41.3,B/16-7.7)*.7+m.noise(z/9-2.9,B/9+17.1)*.3;ie+=R*e*1.3,V=e,P&&(P[f]=R*(16+e*3))}let ne=m.noise(z/38+13.7,B/38-29.1),re=1-R*M.canopy*(.92+V*.42+ne*.16);if(M.fields>0&&e.fields){let e=(1-R)*(1-it(.1,.22,t))*E*H;if(e>.001){let t=z*ee+B*te,n=-z*te+B*ee,r=Math.floor(n/170),i=ht(r,3,l)*300,a=160+ht(r,5,l)*160,o=ht(Math.floor((t+i)/a),r,l^753),s=o<.125?.62:.06+o*.3;re*=1-e*M.fields*s}}N[f]*=re}t[f]=ie*H}(g&7)==7&&(yield)}return{canopyLight:N,canopyH:P}}function*yt(e,t,n,r={width:2048,height:256}){let{columns:i,rowCount:a,positions:o,heights:s,maxHeight:c}=e,l=r.width,u=r.height,d=1150/u,f=e.cover===void 0?t.settings:{...t.settings,cover:e.cover},m=new Float32Array(i*a),h=new Float32Array(i*a),g=new Float32Array(i*a);for(let t=0;t<a;t++)for(let n=0;n<i;n++){let r=t*i+n;m[n*a+t]=p(o[r*3],o[r*3+2]),h[n*a+t]=s[r],g[n*a+t]=e.marine?e.marine[r]:0}let b=(e,t,n)=>{let r=e*a,i=0,o=a-1;if(t<=m[r])return n[0]=g[r],h[r];if(t>=m[r+o])return n[0]=g[r+o],h[r+o];for(;o-i>1;){let e=i+o>>1;m[r+e]<=t?i=e:o=e}let s=(t-m[r+i])/Math.max(.001,m[r+o]-m[r+i]);return n[0]=g[r+i]+(g[r+o]-g[r+i])*s,h[r+i]+(h[r+o]-h[r+i])*s},x=/* @__PURE__ */ new Float32Array(1),S=/* @__PURE__ */ new Float32Array(1),C=new Float32Array(l*u),w=new Float32Array(l*u),T=Math.PI*2,E=()=>typeof performance<`u`?performance.now():Date.now(),D=E();for(let e=0;e<u;e++){let t=410+(e+.5)*d;for(let n=0;n<l;n++){let r=n/l*i,a=Math.floor(r)%i,o=(a+1)%i,s=r-Math.floor(r),c=b(a,t,x),u=b(o,t,S);C[e*l+n]=c+(u-c)*s,w[e*l+n]=x[0]+(S[0]-x[0])*s}(e&15)==15&&(yield)}let O=E(),k=new Float32Array(l*u),A=1/0,j=-1/0,M=null,N=null,P=e=>e*T/l;if(f.drainage){let t=yield*vt({W:l,H:u,r0:410,dr:d,macro:C,marine:w,settings:f,seed:(e.seed??24301)>>>0,treelineM:e.treelineM??null,snowlineM:e.snowlineM??null,woodsAt:e.woodsAt??null,fields:e.fields!==!1},k);M=t.canopyLight,N=t.canopyH;for(let e=0;e<l*u;e++){let t=k[e];t<A&&(A=t),t>j&&(j=t)}}else{let e=Math.max(2,Math.round(40/d)),n=l>>1,r=u>>1,i=new Float32Array(n*r),a=new Float32Array(n*r),o=new Float32Array(n*r),s={dx:0,dz:0,weight:1},m=e=>f.footSharpness+(f.crestSharpness-f.footSharpness)*rt(e,0,1);for(let e=0;e<r;e++){let r=410+(e*2+1)*d;for(let u=0;u<n;u++){let d=(u*2+.5)/l*T,f=v(d)*r,p=y(d)*r,h=C[e*2*l+u*2];t.prepare(f,p,m(h/Math.max(1,c)),s);let g=e*n+u;i[g]=s.dx,a[g]=s.dz,o[g]=s.weight}(e&7)==7&&(yield)}let h=(e,t,i)=>{let a=(t-.5)*.5,o=(i-.5)*.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;s=(s%n+n)%n;let d=(s+1)%n;c=c<0?0:c>=r?r-1:c;let f=c+1>=r?r-1:c+1,p=e[c*n+s]+(e[c*n+d]-e[c*n+s])*l;return p+(e[f*n+s]+(e[f*n+d]-e[f*n+s])*l-p)*u};for(let n=0;n<u;n++){let r=410+(n+.5)*d,s=Math.max(0,n-e),f=Math.min(u-1,n+e),g=P(r);for(let e=0;e<l;e++){let _=n*l+e,b=C[s*l+e],x=C[f*l+e],S=C[_],E=rt((b+x-2*S)/40,-1,1),D=(e-1+l)%l,O=(e+1)%l,M=(C[n*l+O]-C[n*l+D])/(2*g),N=(C[Math.min(u-1,n+1)*l+e]-C[Math.max(0,n-1)*l+e])/(2*d),P=it(.22,.65,p(M,N)),F=e/l*T,I=it(0,60,Math.max(Math.abs(v(F)*r),Math.abs(y(F)*r))-511.5),L=(1-w[_])*I*(1+2.2*P),R=L>.001?t.finish(h(i,e,n),h(a,e,n),h(o,e,n),m(S/Math.max(1,c)),E,P,r,F)*L:0;k[_]=R,R<A&&(A=R),R>j&&(j=R)}(n&7)==7&&(yield)}}let F=E(),I=new Float32Array(l*u);for(let e=0;e<l*u;e++)I[e]=C[e]+k[e]+(N?N[e]:0);let L=new Uint8Array(l*u*4),R=p(n[0],n[2]),ee=n[1]/Math.max(.001,R),te=n[0]/Math.max(1e-6,R),z=n[2]/Math.max(1e-6,R),B=[],V=l>>1,H=u>>1,ne=new Float32Array(V*H),re=new Float32Array(V*H),ie=new Float32Array(V),U=new Float32Array(V),ae=new Float32Array(V),oe=new Float32Array(V);for(let e=0;e<V;e++){let t=(e+.5)/V*T;ie[e]=v(t),U[e]=y(t),ae[e]=(-U[e]*te+ie[e]*z)*l/T,oe[e]=(ie[e]*te+U[e]*z)/d}let se=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],ce=lt.filter(e=>e<=f.aoReachM),W=new Int32Array(8*ce.length),le=new Int32Array(8*ce.length),ue=new Float32Array(8*ce.length),de=0,G=0;for(let e=0;e<H;e++){let t=e*2,n=410+(t+1)*d,r=P(n);for(let e=0;e<8;e++){let[t,n]=se[e],i=p(t*r,n*d);for(let r=0;r<ce.length;r++){let a=Math.max(1,Math.round(ce[r]/i));W[e*ce.length+r]=t*a,le[e*ce.length+r]=n*a,ue[e*ce.length+r]=a*i}}for(let r=0;r<V;r++){let i=r*2,a=t*l+i,o=I[a],s=0;for(let e=0;e<8;e++){let n=0;for(let r=0;r<ce.length;r++){let a=e*ce.length+r,s=i+W[a],c=t+le[a];s<0?s+=l:s>=l&&(s-=l),c<0?c=0:c>=u&&(c=u-1);let d=(I[c*l+s]-o)/ue[a];d>n&&(n=d)}s+=n/Math.sqrt(1+n*n)}let c=1-s/8,d=ae[r]/n,p=oe[r],m=-1;for(let e=0;e<ut.length;e++){let n=ut[e],r=i+Math.round(d*n),a=t+Math.round(p*n);r=(r%l+l)%l,a<0?a=0:a>=u&&(a=u-1);let s=(I[a*l+r]-o)/n-ee;s>m&&(m=s)}let h=(i+.5)/l*T,g=it(0,60,Math.max(Math.abs(v(h)*n),Math.abs(y(h)*n))-511.5),b=(1-w[a])*g,x=1-it(-f.shadowSoft,f.shadowSoft,m)*b,S=1-(1-_(c,1.6))*b;ne[e*V+r]=S,re[e*V+r]=x,de+=S,G+=x}(e&7)==7&&(yield)}let fe=(e,t,n)=>{let r=(t-.5)*.5,i=(n-.5)*.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o;a=(a%V+V)%V;let l=(a+1)%V;o=o<0?0:o>=H?H-1:o;let u=o+1>=H?H-1:o+1,d=e[o*V+a]+(e[o*V+l]-e[o*V+a])*s;return d+(e[u*V+a]+(e[u*V+l]-e[u*V+a])*s-d)*c};for(let e=0;e<u;e++){let t=P(410+(e+.5)*d);for(let n=0;n<l;n++){let r=e*l+n,i=n/l*T,a=v(i),o=y(i),s=n===0?l-1:n-1,c=n===l-1?0:n+1,f=(k[e*l+c]-k[e*l+s])/(2*t),m=(k[Math.min(u-1,e+1)*l+n]-k[Math.max(0,e-1)*l+n])/(2*d),h=m*a-f*o,g=m*o+f*a;r&1023||B.push(p(h,g)),L[r*4]=rt(Math.round((h/4*.5+.5)*255),0,255),L[r*4+1]=rt(Math.round((g/4*.5+.5)*255),0,255);let _=fe(ne,n,e),b=fe(re,n,e);M&&M[r]<.999&&(_=pt(_,M[r]),b=mt(b,M[r])),L[r*4+2]=rt(Math.round(_*255),0,255),L[r*4+3]=rt(Math.round(b*255),0,255)}(e&15)==15&&(yield)}de/=V*H,G/=V*H;let pe=E();return B.sort((e,t)=>e-t),{width:l,height:u,data:L,r0:410,r1:1560,gradScale:4,stats:{aoMean:de,shadowMean:G,gradP95:B.length?B[Math.min(B.length-1,Math.floor(B.length*.95))]:0,fineRangeM:j-A,passMs:[O-D,F-O,pe-F]}}}function bt(){return`desktop`}const xt=Object.freeze({rain:0,virga:0,lumps:0,cluster:0,baseFlat:0,deckDetail:0}),St=e=>Object.freeze({...xt,...e}),Ct=Object.freeze({"fair-weather-cumulus":St({coverage:.34,baseM:null,thicknessM:820,towers:.15,anvil:0,wispiness:.35,windSpeed:6,shear:.15,streets:.35,cirrus:.12,cirrusAltM:9500,stratiform:.08,fieldMix:0,density:.12,farBand:.25,scud:0,type:[.3,.62],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.6,baseFlat:1}),"cloud-streets":St({coverage:.4,baseM:null,thicknessM:660,towers:.1,anvil:0,wispiness:.3,windSpeed:9,shear:.2,streets:.85,cirrus:.15,cirrusAltM:1e4,stratiform:.05,fieldMix:0,density:.12,farBand:.35,scud:0,type:[.3,.6],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.4,baseFlat:1}),"sea-streets":St({coverage:.32,baseM:1100,thicknessM:600,towers:.1,anvil:0,wispiness:.35,windSpeed:8,shear:.15,streets:.75,cirrus:.08,cirrusAltM:9500,stratiform:.08,fieldMix:0,density:.12,farBand:.6,scud:0,type:[.3,.55],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,cluster:.4,baseFlat:1}),"towering-cumulus":St({coverage:.38,baseM:1200,thicknessM:1500,towers:.6,anvil:.15,wispiness:.3,windSpeed:5,shear:.3,streets:.15,cirrus:.1,cirrusAltM:11e3,stratiform:.05,fieldMix:.45,density:.1,farBand:.3,scud:0,type:[.45,.9],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.45,virga:.1,cluster:.5,baseFlat:1}),"cumulonimbus-front":St({coverage:.4,baseM:1e3,thicknessM:3e3,towers:1,anvil:1,wispiness:.3,windSpeed:11,shear:.4,streets:.1,cirrus:.25,cirrusAltM:11500,stratiform:.1,fieldMix:.9,density:.11,farBand:.4,scud:.5,type:[.65,1],sunGain:1,ambientScale:1,clearRadiusM:2500,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.85}),"storm-front":St({coverage:.55,baseM:700,thicknessM:2800,towers:1,anvil:1,wispiness:.4,windSpeed:12,shear:.4,streets:.1,cirrus:.3,cirrusAltM:11500,stratiform:.15,fieldMix:.9,density:.12,farBand:.5,scud:.8,type:[.6,1],sunGain:.8,ambientScale:.85,clearRadiusM:1800,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:1}),"cumulus-humilis":St({coverage:.16,baseM:1700,thicknessM:380,towers:0,anvil:0,wispiness:.3,windSpeed:5,shear:.1,streets:.3,cirrus:.45,cirrusAltM:10500,stratiform:.05,fieldMix:0,density:.12,farBand:.15,scud:0,type:[.3,.5],sunGain:1,ambientScale:.9,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0,rain:.3,virga:.85,cluster:0,baseFlat:1}),lenticular:St({coverage:.16,baseM:2400,thicknessM:450,towers:0,anvil:0,wispiness:0,windSpeed:0,shear:0,streets:0,cirrus:.3,cirrusAltM:1e4,stratiform:.6,fieldMix:1,density:.09,farBand:.45,scud:0,type:[.05,.3],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!0,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"stratocumulus-deck":St({coverage:.86,baseM:700,thicknessM:420,towers:0,anvil:0,wispiness:.15,windSpeed:6,shear:.05,streets:.2,cirrus:0,cirrusAltM:9e3,stratiform:.55,fieldMix:.45,density:.11,farBand:.6,scud:0,type:[.1,.4],sunGain:1,ambientScale:2,clearRadiusM:0,shadow:!1,cells:1,cellM:2400,deckLight:1,undulatus:.7,interior:0}),"overcast-stratus":St({coverage:.94,baseM:null,thicknessM:330,towers:0,anvil:0,wispiness:.1,windSpeed:4,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.85,fieldMix:1,density:.06,farBand:.5,scud:0,type:[0,.2],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.35,cellM:1600,deckLight:1,undulatus:.3,interior:0}),"low-stratus":St({coverage:.9,baseM:null,thicknessM:300,towers:0,anvil:0,wispiness:.15,windSpeed:4,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.8,fieldMix:1,density:.04,farBand:.5,scud:.2,type:[0,.25],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"ice-fog-stratus":St({coverage:.92,baseM:250,thicknessM:280,towers:0,anvil:0,wispiness:.2,windSpeed:3,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.9,fieldMix:1,density:.05,farBand:.7,scud:.4,type:[0,.15],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.25,cellM:1400,deckLight:1,undulatus:.2,interior:0}),"hazy-altostratus":St({coverage:.7,baseM:2600,thicknessM:500,towers:0,anvil:0,wispiness:.5,windSpeed:6,shear:.1,streets:.1,cirrus:.3,cirrusAltM:9500,stratiform:.7,fieldMix:.7,density:.05,farBand:.35,scud:0,type:[.05,.3],sunGain:1,ambientScale:1.05,clearRadiusM:0,shadow:!1,cells:.45,cellM:1500,deckLight:1,undulatus:.3,interior:0}),"industrial-stratocumulus":St({coverage:.88,baseM:850,thicknessM:520,towers:0,anvil:0,wispiness:.2,windSpeed:5,shear:.05,streets:.15,cirrus:0,cirrusAltM:9e3,stratiform:.6,fieldMix:.55,density:.11,farBand:.55,scud:0,type:[.08,.38],sunGain:1,ambientScale:1.05,clearRadiusM:0,shadow:!1,cells:.9,cellM:1200,deckLight:1,undulatus:.3,interior:0}),altocumulus:St({coverage:.5,baseM:2800,thicknessM:380,towers:0,anvil:0,wispiness:.35,windSpeed:7,shear:.1,streets:.1,cirrus:.3,cirrusAltM:9500,stratiform:.4,fieldMix:.75,density:.1,farBand:.35,scud:0,type:[.15,.45],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.8,cellM:340,deckLight:1,undulatus:.3,interior:.4}),"dense-overcast":St({coverage:.96,baseM:450,thicknessM:500,towers:0,anvil:0,wispiness:.15,windSpeed:5,shear:0,streets:0,cirrus:0,cirrusAltM:9e3,stratiform:.8,fieldMix:1,density:.09,farBand:.6,scud:.1,type:[0,.25],sunGain:.9,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.6,cellM:1300,deckLight:1,undulatus:.3,interior:0}),"ash-veil":St({coverage:.55,baseM:800,thicknessM:450,towers:0,anvil:0,wispiness:.6,windSpeed:5,shear:.15,streets:.2,cirrus:.5,cirrusAltM:8500,stratiform:.5,fieldMix:.5,density:.07,farBand:.4,scud:0,type:[.1,.5],sunGain:.85,ambientScale:1,clearRadiusM:0,shadow:!1,cells:.5,cellM:1200,deckLight:1,undulatus:.2,interior:.3}),"high-cirrus":St({coverage:0,baseM:1500,thicknessM:300,towers:0,anvil:0,wispiness:.5,windSpeed:6,shear:0,streets:0,cirrus:.6,cirrusAltM:10500,stratiform:.1,fieldMix:0,density:.08,farBand:0,scud:0,type:[.3,.5],sunGain:1,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0}),"thin-ice-clouds":St({coverage:.06,baseM:2500,thicknessM:400,towers:0,anvil:0,wispiness:.9,windSpeed:4,shear:.2,streets:.2,cirrus:.45,cirrusAltM:12e3,stratiform:.3,fieldMix:0,density:.04,farBand:0,scud:0,type:[.1,.3],sunGain:.9,ambientScale:1,clearRadiusM:0,shadow:!1,cells:0,cellM:1200,deckLight:0,undulatus:0,interior:0})});Object.freeze(Object.keys(Ct)),Object.freeze({CLOUD_DECK_FILTER:1.6,CLOUD_DECK_COVER:1,CLOUD_DECK_SHAPE:1.4,CLOUD_DECK_DETAIL:1.4}),Object.freeze({core:.8,filter:.45,shape:.85}),Object.freeze({}),Object.freeze([24,64]);const wt=6360,Tt=6460,Et=Object.freeze({transmittance:[256,64],multiScatter:[32,32],skyView:[200,100]}),[Dt,Ot]=Et.transmittance,[kt,At]=Et.multiScatter,[jt,Mt]=Et.skyView,Nt=Object.freeze({transmittance:40,multiScatterDirs:8,multiScatter:20,skyView:32}),Pt=Object.freeze({rayleighScattering:[.005802,.013558,.0331],rayleighScaleHeightKm:8,mieScattering:.003996,mieExtinction:.00444,mieScaleHeightKm:1.2,ozoneAbsorption:[65e-5,.001881,85e-6],ozoneCentreKm:25,ozoneHalfWidthKm:15});Object.freeze({rayleighPerPreset:.7,miePerTurbidityCoefficient:40,sunIlluminance:8,mieGMin:.45,mieGMax:.92,groundAlbedo:[.25,.25,.25],viewHeightKm:.05,legacyMieGain:1.25}),Object.freeze([4,16]),Object.freeze([1,1,1,0,1,1,1,0,.1]);const J=e=>{let t=String(e);return t.includes(`.`)||t.includes(`e`)?t:`${t}.0`},Ft=`
const float ATMO_RG = ${J(wt)};
const float ATMO_RT = ${J(Tt)};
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
	float rayD = exp( - hKm / ${J(Pt.rayleighScaleHeightKm)} );
	float mieD = exp( - hKm / ${J(Pt.mieScaleHeightKm)} );
	float ozD = max( 0.0, 1.0 - abs( hKm - ${J(Pt.ozoneCentreKm)} ) / ${J(Pt.ozoneHalfWidthKm)} );
	AtmoMedium m;
	m.rayScat = vec3( ${Pt.rayleighScattering.map(J).join(`, `)} ) * rayD * uAtmoRayleigh;
	m.mieScat = vec3( ${J(Pt.mieScattering)} ) * uAtmoMieTint * mieD * uAtmoMie;
	vec3 mieExt = vec3( ${J(Pt.mieExtinction)} ) * mieD * uAtmoMie;
	vec3 ozAbs = vec3( ${Pt.ozoneAbsorption.map(J).join(`, `)} ) * ozD * uAtmoOzone;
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
	return vec2( ( xMu + ${J(.5/Dt)} ) * ${J(Dt/(Dt+1))}, ( xR + ${J(.5/Ot)} ) * ${J(Ot/(Ot+1))} );
}
uniform sampler2D tAtmoTransmittance;
vec3 atmoTransmittance( float r, float mu ) {
	return texture2D( tAtmoTransmittance, atmoTransmittanceUV( r, mu ) ).rgb;
}
uniform sampler2D tAtmoMultiScatter;
vec3 atmoMultiScatter( float r, float cosSun ) {
	vec2 uv = vec2( cosSun * 0.5 + 0.5, ( r - ATMO_RG ) / ( ATMO_RT - ATMO_RG ) );
	vec2 suv = uv * vec2( ${J((kt-1)/kt)}, ${J((At-1)/At)} ) + vec2( ${J(.5/kt)}, ${J(.5/At)} );
	return texture2D( tAtmoMultiScatter, suv ).rgb;
}
float atmoRayleighPhase( float cosTheta ) {
	return ${J(3/(16*Math.PI))} * ( 1.0 + cosTheta * cosTheta );
}
// Cornette-Shanks (the paper's aerosol phase)
float atmoMiePhase( float cosTheta, float g ) {
	float g2 = g * g;
	return ${J(3/(8*Math.PI))} * ( ( 1.0 - g2 ) * ( 1.0 + cosTheta * cosTheta ) )
		/ ( ( 2.0 + g2 ) * pow( max( 1.0 + g2 - 2.0 * g * cosTheta, 1e-4 ), 1.5 ) );
}
`,It=`
uniform sampler2D tAtmoSky;
uniform vec3 uAtmoSun;
uniform float uAtmoViewH;
uniform vec3 uAtmoKnee;
uniform float uAtmoIntensity;
vec3 atmoSky( vec3 dir ) {
	float rg = ${J(wt)};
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
	vec2 uv = vec2( u * ${J((jt-1)/jt)} + ${J(.5/jt)}, v * ${J((Mt-1)/Mt)} + ${J(.5/Mt)} );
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
`;`${Ft}${J(.5/Dt)}${J(Dt/(Dt-1))}${J(.5/Ot)}${J(Ot/(Ot-1))}${J(Nt.transmittance)}${Nt.transmittance}`,`${Ft}${J(.5/kt)}${J(kt/(kt-1))}${J(.5/At)}${J(At/(At-1))}${Nt.multiScatterDirs*Nt.multiScatterDirs}${Nt.multiScatterDirs}${Nt.multiScatterDirs}${J(Nt.multiScatterDirs)}${Nt.multiScatterDirs}${J(Nt.multiScatterDirs)}${J(Nt.multiScatter)}${Nt.multiScatter}${J(Nt.multiScatterDirs*Nt.multiScatterDirs)}`,`${Ft}${J(.5/jt)}${J(jt/(jt-1))}${J(.5/Mt)}${J(Mt/(Mt-1))}${Nt.skyView}${J(Nt.skyView)}${J(Nt.skyView)}`,`${Ft}${It}${J(8)}`;const Lt=Object.freeze([.21,.18,.11]);Object.freeze([.95,.97]),Object.freeze({groundKm:wt,topKm:Tt,medium:Pt,transmittanceSteps:Nt.transmittance,groundAlbedo:Lt,referenceIlluminance:3}),Object.freeze({desktop:Object.freeze({pedestalVisuals:6,worldScenes:2}),mobile:Object.freeze({pedestalVisuals:3,worldScenes:1})});const Rt=Object.freeze({centerX:8,axisSlope:.16,floorHalfWidth:210,mouthHalfWidth:330,flareStart:230,flareEnd:430,floorY:4,floorGrade:.004,westHeight:64,eastHeight:86,closureStart:740,disiTopM:9,paleContactM:56,headLiftM:70,ravineBedHalfWidth:30,cornerRoundM:50,headWadis:[-178,168]});function zt(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Bt(e,t){let n=Math.imul(e|0,668265261)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296}function Vt(e,t){let n=Math.floor(e),r=e-n,i=r*r*(3-2*r),a=Bt(n,t);return a+(Bt(n+1,t)-a)*i}function Ht(e,t){return(e+.6*(Bt(e,t+41)-.5))*12}function Ut(e,t){return .9+1.5*Bt(e,t+42)}function Wt(e,t){let n=Math.floor(e/12);e<Ht(n,t)?n--:e>=Ht(n+1,t)&&n++;let r=Ht(n-1,t),i=Ht(n,t),a=Ht(n+1,t),o=Ht(n+2,t),s=Math.min(2.2+1.4*Bt(n,t+44),.45*Math.min(i-r,a-i)),c=Math.min(2.2+1.4*Bt(n+1,t+44),.45*Math.min(a-i,o-a)),l=e=>1.1*Bt(e,t+43),u=e=>Ut(e,t),d=e-i,f=a-e,p=l(n);return d<s&&(p+=(l(n-1)-l(n))*.5*(1-d/s)),f<c&&(p+=(l(n+1)-l(n))*.5*(1-f/c)),p+Math.max(u(n)*Math.max(0,1-d/s),u(n+1)*Math.max(0,1-f/c))}const Gt=.16,Kt=[0,0,0,0,0,0],qt=[0,0,0,0,0,0];function Jt(e,t,n){let r=0;for(let e=0;e<6;e++)Kt[e]=.65+.7*Vt(t/47+e*1.37,n+50+e),r+=Kt[e];for(let i=0;i<6;i++){Kt[i]*=e/r;let a=Vt(t/90+i*3.1,n+80+i),o=a*a*(3-2*a);qt[i]=i<5?.4+1.2*Vt(t/39+i*2.11,n+70+i)+1.2*Math.max(0,o-.55)/.45:0}return 6}function Yt(e,t,n){let r=Jt(e,t,n),i=0;for(let e=0;e<r;e++)i+=Gt*Kt[e]+qt[e];return i}function Xt(e,t,n,r){let i=Jt(t,n,r),a=0,o=0;for(let t=0;t<i;t++){let n=Gt*Kt[t];if(e<a+n){let r=Math.max(0,(e-a)/n),i=.12,s=2*i*.88;return o+Kt[t]*(r<i?r*r/s:r>.88?1-(1-r)*(1-r)/s:(r-i/2)/.88)}if(a+=n,o+=Kt[t],e<a+qt[t])return o;a+=qt[t]}return t}function Zt(e,t){let n=Math.floor(e/70),r=0;for(let i=n-1;i<=n+1;i++){if(Bt(i,t+21)<.45)continue;let n=(i+.2+.6*Bt(i,t+22))*70,a=6+4*Bt(i,t+23),o=(e-n)/a;o*o>=1||(r=Math.max(r,a*(.5+.25*Bt(i,t+24))*(1-o*o)**2))}return r}function Qt(e,t){let n=Math.floor(e/70),r=0;for(let i=n-1;i<=n+1;i++){if(Bt(i,t+21)<.45)continue;let n=(i+.2+.6*Bt(i,t+22))*70,a=(6+4*Bt(i,t+23))*2.4,o=(e-n)/a;o*o>=1||(r=Math.max(r,(4+5*Bt(i,t+25))*(1-o*o)**2))}return r}function $t(e,t){let n=Math.floor(e/12);e<Ht(n,t)?n--:e>=Ht(n+1,t)&&n++;let r=0;for(let i=n-1;i<=n+2;i++){if(Bt(i,t+45)>=.6)continue;let n=2.5*(2.4+2.2*Bt(i,t+44)),a=(e-Ht(i,t))/n;a*a>=1||(r=Math.max(r,(2+4*Bt(i,t+46))*(1-a*a)**2))}return r}function en(e,t,n,r,i,a,o,s,c,l){let u=Math.floor(e/r),d=Math.floor(t/r),f=0,p=0;for(let m=u-1;m<=u+1;m++)for(let u=d-1;u<=d+1;u++){let d=m*7919+u,h=(m+.5+.7*(Bt(d,l+31)-.5))*r,g=(u+.5+.7*(Bt(d,l+32)-.5))*r,y=i+a*Bt(d,l+33),b=((e-h)**2+(t-g)**2)/(y*y);if(b>=1)continue;let x=Math.min(n*(o+s*Bt(d,l+34)),c*y)*v(1.5708*_(b,.8));x>f?(p=f,f=x):x>p&&(p=x)}let m=f-p;return f+(m<4&&p>0?(4-m)*(4-m)/16*Math.min(1,p/4):0)}function tn(e,t,n,r,i){let a=i*(1-zt(28,52,n)),o=zt(12,40,n),s=Math.max(a>0?a*en(e,t,r,34,11,18,.06,.2,.6,401):0,o>0?o*en(e,t,r,68,24,22,.06,.15,.5,406):0);return s-rn*.5*(1-v(2*Math.PI*s/nn))}const nn=4,rn=1;let an=0,on=0;function sn(e,t,n,r,i,a,o=r){let s=Vt(t/64,a),c=Vt(t/27+3.7,a+1),l=Vt(t/41+8.1,a+2),u=1-r,d=o*(Qt(t,a)+.85*$t(t,a)),f=o*3.2*(Vt(t/11+2.2,a+47)-.5),p=Math.max(3,7+6*s+8*i+6*u+1.2*d+f),m=3+2.5*c+d,h=Math.max(m+3,Math.min(n*.45,Rt.disiTopM+5*(l-.5)+4*o*(Vt(t/23+5.3,a+9)-.5))),g=10+7*c+10*i+10*u,v=p+g;if(an=1/0,on=1/0,e<=0)return 0;if(e<=p)return m*_(e/p,1.6);if(e<=v){let t=(e-p)/g;return m+(h-m)*(1-(1-t)**2.2)}let y=v+(2+9*l)+8*Vt(t/52+1.9,a+3),b=o*Zt(t,a),x=o*Wt(t,a),S=y+b,C=y+Math.max(b,x),w=n-h-.8,T=Math.max(4,w*(.19+.55*u)),E=o>0?Yt(w,t,a):T,D=T+(E-T)*o;if(an=C+D,on=S+D,e<=y)return h+.8*(e-v)/(y-v);let O=h+.8+1.6*(e-y);if(e<=C)return Math.min(n,O);let k=e=>{if(e>=D)return 1;let n=Math.max(0,e/D),r=n<.12?n*n/.2112:n>.88?1-(1-n)*(1-n)/.2112:(n-.06)/.88;if(u>0){let e=n*n*(3-2*n);r+=u*(e*(2-e)-r)}return o>0&&(r+=(Xt(n*E,w,t,a)/w-r)*o),r},A=k(e-C),j=k(e-S),M=h+.8+w*j,N=Math.max(zt(.68,.96,j),.66*zt(Rt.paleContactM-6,Rt.paleContactM+10,M)),P=A+(j-A)*N;return Math.min(n,Math.max(O,h+.8+w*P))}function cn(e){return Rt.centerX+Rt.axisSlope*e}function ln(e){return Rt.floorHalfWidth+(Rt.mouthHalfWidth-Rt.floorHalfWidth)*zt(Rt.flareStart,Rt.flareEnd,Math.abs(e))}function un(e){return-207+e*.035}function dn(e){return 110+Math.abs(e)*.24}function fn(e,t){let n=.94+.06*y(e*.007+(t?.5:2.4));return 32*(zt(330,430,Math.abs(e))*(1-zt(560,720,Math.abs(e))))+n*(24+12*y(e*.029+(t?.8:2.5))+6*y(e*.071+(t?2.1:.3)))}function pn(e,t,n,r,i,a,o=0){let s=e<0,c=.94+.06*y(n*.007+(s?.5:2.4)),l=r-fn(n,s);if(l<=0)return 0;let u=a?zt(220,330,Math.abs(n)):0,d=(s?Rt.westHeight+6*zt(-380,-40,n)-12*zt(170,360,n):Rt.eastHeight-2*zt(-280,-40,n)+6*zt(100,380,n))*(1+c*(.035*y(n*.031)+.018*y(n*.067)))+o,f=s?101:211,m=0,h=0,g=1/0,_=1/0,v=0,b=0,x=0,S=0;if(a){let t=s?-1:1,r=-(ln(n+1)-ln(n-1))/2-Rt.axisSlope*t;for(let i=0;i<2;i++){let a=n-(i===0?un(e):dn(e)),o=a<0?0:1,s=Math.abs(a)-Rt.ravineBedHalfWidth-6*Vt(e/37,f+60+20*i+7*o);if(s>170)continue;let c=a<0?-1:1,u=i===0?.035:.24*Math.sign(e),d=-c*u,y=c+Rt.axisSlope*c*u,C=(t*d+r*y)/(p(t,r)*p(d,y)),w=Math.sqrt(Math.max(.04,(1+C)/2)),T=Rt.cornerRoundM*Math.max(.8,Math.min(2.6,.7071/w)),E=Math.max(T-Math.abs(l-s),0)/T,D=E*E*T*.25,O=E*(1-zt(.45,.6,w));i===0?(g=s,v=D,x=O):(_=s,b=D,S=O),D>m&&(m=D),E>h&&(h=E)}}let C=i*(1-zt(.55,1,h)),w=sn(l-m,t,d,i,u,f,C),T=an,E=w,D=l-m-on,O=1/0;for(let t=0;t<2;t++){let r=t===0?g:_;if(r===1/0)continue;let a=t===0?v:b,o=n-(t===0?un(e):dn(e))<0?0:1,s=sn(r-a,e,d,i,0,f+60+20*t+7*o,C),c=l-r,u=c*c<144?w+(s-w)*zt(-12,12,c):Math.min(w,s);u<E&&(E=u),r-a-on<D&&(D=r-a-on);let p=t===0?x:S;if(p>0){let e=d*(.3+.7*zt(-40,100,l-m-T+(r-a-an)));e<d&&(O=Math.min(O,d-p*p*(3-2*p)*(d-e)))}}let k=Math.min(8,d-O);if(k>0&&E>O-k){let e=E-O;E=e>=k?O:E-(e+k)*(e+k)/(4*k)}let A=(i+.8*(1-i))*zt(-3,5,D);return A>0?E+A*tn(e,n,D,d,i):E}function mn(e,t){let n=zt(560,1050,Math.max(Math.abs(e),Math.abs(t))),r=1-zt(470,505,Math.max(Math.abs(e),Math.abs(t))),i=e+n*(65*y(t*.008)+24*y(t*.019+2)),a=t+n*(70*y(e*.007+1)+24*y(e*.018)),o=n*(9*y(e*.008)*y(t*.006)+2*y(e*.023+t*.011));e=i,t=a;let s=Rt.floorY+Rt.floorGrade*Math.max(-600,Math.min(600,t)),c=e-cn(t),l=ln(t),u=Math.abs(c)-l,d=u<=0?s:s+pn(c,t,t,u,r,!0);if(Math.abs(t)<=Rt.closureStart-132)return d+o;let f=100*y(e*.008+(t>0?.4:2.1))+32*y(e*.029+1.1),p=t<0?1:-1,m=Math.max(0,Math.abs(t)-560),h=1-zt(840,945,Math.abs(t)),g=0;for(let e of Rt.headWadis){let n=105+.1*m,r=(c-p*e-18*y(t*.006+e))/n;r*r<1&&(g=Math.max(g,(1-r*r)**2*h))}let _=Math.abs(t)-Rt.closureStart+f-640*g;if(_<=0)return d+o;let v=zt(-l,l,c),b=Rt.headLiftM,x=s+pn(-1,e,t,_,r,!1,b)*(1-v)+pn(1,e,t,_,r,!1,b)*v;return Math.max(d,x)+o}function hn(e,t){let n=Math.cos(e),r=Math.sin(e),i=511.5/Math.max(Math.abs(n),Math.abs(r)),a=n*i,o=r*i;return{angle:e,x:a,z:o,height:t.getHeightAt(a,o)}}function gn(e,t,n){let r=0;for(let i=1;i<8;i++){let a=i/8,o=hn(e.angle+(t.angle-e.angle)*a,n),s=t.x-e.x,c=t.z-e.z,l=((o.x-e.x)*s+(o.z-e.z)*c)/(s*s+c*c);r=Math.max(r,Math.abs(o.height-(e.height+(t.height-e.height)*l)))}return r}function _n(e,t,n,r=!1){let i=Math.PI*2/t,a=Array.from({length:t},(e,t)=>hn(t*i,n)),o=/* @__PURE__ */ new Set;if(r)for(let e=0;e<4;e++){let t=Math.PI/4+e*Math.PI/2,r=Math.round(t/i);a[r]=hn(t,n),o.add(r)}for(let e=0;e<3;e++)for(let e=0;e<t;e++){if(o.has(e))continue;let r=a[(e+t-1)%t],s=a[(e+1)%t],c=e===0?{...r,angle:r.angle-Math.PI*2}:r,l=e===t-1?{...s,angle:s.angle+Math.PI*2}:s,u=a[e],d=Math.max(gn(c,u,n),gn(u,l,n));if(!(d<=2)){for(let t=-4;t<=4;t++){let r=hn((e+t*.1)*i,n),a=Math.max(gn(c,r,n),gn(r,l,n));a<d-1e-6&&(d=a,u=r)}a[e]=u}}for(let r=0;r<t;r++){let i=t+r,o=i*3,s=a[r];e.positions[o]=s.x,e.positions[o+2]=s.z;let c=n.getHeightAt(e.positions[o],e.positions[o+2]);e.positions[o+1]=c,e.heights[i]=c}}function vn(e,t){_n(e,e.heights.length/e.rows.length,t,!0),e.maxHeight=Math.max(1,...e.heights)}function yn(e,t){let n=e.heights.length/e.rows.length;t&&_n(e,n,t,!0),e.maxHeight=1;for(let r=n;r<e.heights.length;r++){let i=r*3,a=r<n*2;if(a){let t=511.5/Math.max(Math.abs(e.positions[i]),Math.abs(e.positions[i+2]));e.positions[i]*=t,e.positions[i+2]*=t}let o=e.positions[i],s=e.positions[i+2],c=a&&t?t.getHeightAt(o,s):t?.getOutlandHeightAt?.(o,s)??mn(o,s);e.heights[r]=c,e.positions[i+1]=c,e.maxHeight=Math.max(e.maxHeight,e.heights[r])}}function bn(e,t,n){if(t<0)return;let r=Math.max(0,Math.min(1,(t-10)/32)),i=Math.max(0,Math.min(1,(n-.12)/.48)),a=(1-r*r*(3-2*r))*(1-i*i*(3-2*i));a!==0&&(e.r+=(.74-e.r)*a,e.g+=(.38-e.g)*a,e.b+=(.14-e.b)*a)}const xn=Object.freeze([.03,.08]),Sn=e=>Number.isInteger(e)?e.toFixed(1):String(e);`${Sn(xn[0])}${Sn(.84)}${Sn(xn[0])}${Sn(xn[1])}`,Object.freeze(/* @__PURE__ */ `map.alphaMap.aoMap.bumpMap.normalMap.displacementMap.emissiveMap.lightMap.metalnessMap.roughnessMap.specularMap.gradientMap.matcap.envMap.clearcoatMap.clearcoatNormalMap.clearcoatRoughnessMap.sheenColorMap.sheenRoughnessMap.transmissionMap.thicknessMap.iridescenceMap.iridescenceThicknessMap.anisotropyMap.specularIntensityMap.specularColorMap`.split(`.`));const Cn=Object.freeze({kind:`coast`,depthM:.72,color:1921638,opacity:.72,roughness:.24,shallowColor:4033158,foam:.85,flowX:.012,flowZ:.008,shoreColor:6322032,waveScale:.064,waveStrength:1.6}),wn=Object.freeze({kind:`lake`,depthM:.58,color:2049091,opacity:.7,roughness:.28,shallowColor:5212786,foam:.35,flowX:.004,flowZ:.003,shoreColor:6320220,waveScale:.052,waveStrength:.8}),Tn=Object.freeze({kind:`river`,depthM:.64,color:2771520,opacity:.72,roughness:.34,shallowColor:7047768,foam:.45,flowX:.016,flowZ:.005,shoreColor:7104848,waveScale:.072,waveStrength:.9}),En=Object.freeze({kind:`marsh`,depthM:.43,color:3619365,opacity:.74,roughness:.46,shallowColor:6975294,foam:.15,flowX:.002,flowZ:.003,shoreColor:6906692,waveScale:.043,waveStrength:.5}),Dn=Object.freeze({...En,color:2046005,opacity:.73,roughness:.4,shoreColor:6713693,waveScale:.048,waveStrength:.6}),On=Object.freeze({...Cn,color:1324360,opacity:.76,roughness:.22,shallowColor:4161414,foam:.7,shoreColor:6059132,flowX:.009,flowZ:.006,waveScale:.057,waveStrength:1}),kn=Object.freeze({...Cn,color:2246735,opacity:.74,roughness:.34,shallowColor:5934984,foam:1,shoreColor:7566689,waveScale:.07,waveStrength:1.2}),An=Object.freeze({...wn,color:1522253,opacity:.75,roughness:.22,shallowColor:4161666,foam:.3,shoreColor:5860973,waveScale:.046,waveStrength:.7}),jn=Object.freeze({...wn,color:1595982,opacity:.7,roughness:.26,shallowColor:6270872,foam:.25,shoreColor:8550232,waveScale:.058,waveStrength:.75}),Mn=Object.freeze({...Tn,color:4276530,opacity:.75,roughness:.43,shoreColor:7562829,flowX:.013,flowZ:.007,waveScale:.063,waveStrength:.52}),Nn=Object.freeze({...Tn,color:3683616,opacity:.73,roughness:.42,shallowColor:5984822,shoreColor:6969661,flowX:.01,flowZ:.004,waveScale:.052,waveStrength:.44}),Pn=Object.freeze({...wn,color:2785166,opacity:.68,roughness:.2,shallowColor:9425616,foam:.3,shoreColor:9083539,waveScale:.046,waveStrength:.6}),Fn=Object.freeze({...wn,color:2836055,opacity:.74,roughness:.18,shallowColor:8232368,foam:.2,shoreColor:8358800,waveScale:.04,waveStrength:.45}),In=Object.freeze({...wn,color:2312255,shallowColor:6263920,shoreColor:6254424}),Ln=Object.freeze({...Tn,color:4147763,opacity:.74,roughness:.36,shallowColor:5921334,foam:.15,shoreColor:7827276,flowX:.018,flowZ:.006,waveScale:.068,waveStrength:.8}),Rn=Object.freeze({...En,color:2828826,opacity:.78,roughness:.4,shallowColor:5920561,foam:.12,shoreColor:6183486,waveScale:.04,waveStrength:.45}),zn=Object.freeze({...Dn,color:2375738,shallowColor:6261358,roughness:.36,waveScale:.044,waveStrength:.5}),Bn=Object.freeze({...wn,color:2898492,opacity:.78,roughness:.3,shallowColor:5664876,foam:.15,shoreColor:6580838,waveScale:.05,waveStrength:.5}),Vn=Object.freeze({...wn,color:3816761,opacity:.8,roughness:.28,shallowColor:7303528,foam:.1,shoreColor:6118228,waveScale:.044,waveStrength:.4}),Hn=Object.freeze({...wn,color:4865578,opacity:.9,roughness:.52,shallowColor:7298622,foam:.08,shoreColor:6183500,flowX:.01,flowZ:.002,waveScale:.05,waveStrength:.45}),Un=Object.freeze({...wn,color:1985119,opacity:.72,roughness:.2,shallowColor:6266288,foam:.3,shoreColor:7175552,waveScale:.048,waveStrength:.65}),Wn=Object.freeze({...En,color:4867637,opacity:.8,roughness:.48,shallowColor:8221776,foam:.1,shoreColor:8023117,waveScale:.04,waveStrength:.35}),Gn=Object.freeze({...jn,color:1994596,shallowColor:8376509,opacity:.66,roughness:.22}),Kn=Object.freeze({...Mn,color:5065262,shallowColor:5919283,opacity:.78,foam:.12}),qn=Object.freeze({...Cn,color:2049618,shallowColor:5799282,seaTurquoise:.12,seaDeepBlue:.4,seaSkyGrade:.5});function Jn(e){switch(e){case`fjord`:return On;case`saltwind`:return kn;case`coastal`:return qn;case`reservoir`:return An;case`oasis`:return Gn;case`monsoon`:return Kn;case`autumn`:return Nn;case`mangrove`:return Rn;case`polders`:return zn;case`delta`:return Ln;case`alpine`:return Pn;case`winter`:case`whiteout`:return Fn;case`verdant`:case`orchard`:case`longleaf`:case`frontier`:return In;case`urban`:case`railyard`:case`foundry`:case`ruinspires`:case`airfield`:return Bn;case`caldera`:return Vn;case`blackglass`:return Hn;case`skybridge`:case`titan_gorge`:return Un;case`badlands`:case`copper_mesa`:return Wn;default:return wn}}function Yn(e,t){let n=Math.max(0,Math.min(1,e));return t*n*n*(3-2*n)}const Xn=Math.PI*2,Zn=.58,Qn=(e,t)=>e+t-e*t,$n=.6;function er(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}const tr=e=>e===void 0?[]:Array.isArray(e)?e:[e];function nr(e){return((90-e*180/Math.PI)%360+360)%360}function rr(e,t){let n=Math.PI/2-t.azimuthDeg*Math.PI/180,r=Math.abs(g(y(e-n),v(e-n))),i=Math.min(175,Math.max(10,t.widthDeg))*Math.PI/360;return 1-er(i*(t.shoulder??Zn),i,r)}function ir(e,t){let n=0;for(let r of tr(t))n=Math.max(n,rr(e,r));return n}function ar(e,t,n,r=512){let i=Math.PI/2-n.azimuthDeg*Math.PI/180,a=v(i),o=y(i),s=e*a+t*o-r/Math.max(Math.abs(a),Math.abs(o)),c=Math.max(240,Math.min(480,(n.coastReachM??0)*1.5+80)),l=n.bankProfile?1-er(0,c,s):0,u=1-l*.75;return 1-er(-18*u,22*u,or(e,t,n,r)+2*u*l)}function or(e,t,n,r=512){let i=Math.PI/2-n.azimuthDeg*Math.PI/180,a=v(i),o=y(i),s=r/Math.max(Math.abs(a),Math.abs(o)),c=e-a*s,l=t-o*s,u=c*a+l*o,d=-c*o+l*a,f=Math.min(175,Math.max(10,n.widthDeg))*Math.PI/360,p=e=>{let t=r*m(f*(n.shoulder??Zn))+Math.max(0,e)*m(f*.72),a=er(0,160,e),o=y(e*.004+i*3)*Math.min(90,t*.12)*a,s=(y(e*.012+i)*.7+y(e*.031-i)*.3)*Math.min(28,t*.05)*a,c=er(150,700,e)*Math.min(260,t*.3),l=(y(e*.0021+i*5+1.3)*.55+y(e*.0057-i*2)*.3+y(e*.0149+i*7)*.15)*c,u=(y(e*.0019-i*4+.4)*.55+y(e*.0063+i*3)*.3+y(e*.0137-i*6)*.15)*c;return[o-t-s+l,o+t+s+u]},[h,g]=p(u),_=n.bankProfile,b=Math.max(240,Math.min(480,(n.coastReachM??0)*1.5+80));if(_&&u<b){let e=p(b),t=p(b-1),n=p(b+1),r=Math.max(0,u)/b,i=r*r,a=i*r,o=o=>(2*a-3*i+1)*_[o]+(a-2*i+r)*b*_[o+2]+(-2*a+3*i)*e[o]+(a-i)*b*(n[o]-t[o])*.5;h=o(0),g=o(1)}return Math.max(h-d,d-g,-u)}function sr(e,t,n){let r=0;for(let i of tr(t)){let t=Math.PI/2-i.azimuthDeg*Math.PI/180,a=Math.abs(g(y(e-t),v(e-t))),o=Math.min(175,Math.max(10,i.widthDeg))*Math.PI/360;r=Math.max(r,1-er(o+n*.35,o+n,a))}return r}function cr(e,t){let n=null,r=0;for(let i of tr(t)){let t=rr(e,i);t>r&&(n=i,r=t)}return n}function lr(e,{stepM:t=4,minRunM:n=40,insetM:r=20,wetThreshold:i=.5}={}){let a=e.size/2-r,o=[],s=[e=>[a,e],e=>[-e,a],e=>[-a,-e],e=>[e,-a]],c=(t,n)=>e.getHeightAt(t,n),l=(e,t,n)=>{let r=g(t,e);if(n!==null){for(;r<n-Math.PI;)r+=Xn;for(;r>n+Math.PI;)r-=Xn}return r},u=null,d=null,f=()=>{u&&u.samples*t>=n&&o.push(u),u=null};for(let n of s)for(let r=-a;r<=a+1e-6;r+=t){let[t,a]=n(r),o=l(t,a,d);d=o,e.getWaterMaskAt(t,a)>=i?(u||={angleStart:o,angleEnd:o,levelSum:0,samples:0},u.angleEnd=o,u.levelSum+=c(t,a),u.samples++):f()}f();let p=[];for(let e of o){let n=p[p.length-1];n&&e.angleStart-n.angleEnd<=t/a*1.5+1e-6?(n.angleEnd=e.angleEnd,n.levelSum+=e.levelSum,n.samples+=e.samples):p.push({...e})}if(p.length>1){let e=p[0],n=p[p.length-1];e.angleStart+Xn-n.angleEnd<=t/a*1.5+1e-6&&(e.angleStart=n.angleStart-Xn,e.levelSum+=n.levelSum,e.samples+=n.samples,p.pop())}return p.map(e=>{let t=(e.angleStart+e.angleEnd)/2,n=(e.angleEnd-e.angleStart)/2,r=Math.min(175,Math.max(10,n/$n*180/Math.PI+1.5));return{azimuthDeg:Math.round(nr(t)*100)/100,widthDeg:Math.round(r*2*100)/100,level:Math.round(e.levelSum/e.samples*1e3)/1e3,shoulder:$n,source:`edge`}})}function ur(e,t,n){let r=Math.PI/2-e.azimuthDeg*Math.PI/180,i=v(r),a=y(r),o=n/Math.max(Math.abs(i),Math.abs(a)),s=e=>{let r=n=>(t(i*(o+e)-a*n,a*(o+e)+i*n)?.wetness??0)>=.5;if(!r(0))return null;let s=e=>{let t=0,i=4;for(;i<n*2&&r(i*e);)t=i,i+=4;for(let n=0;n<12;n++){let n=(t+i)/2;r(n*e)?t=n:i=n}return(t+i)*.5*e};return[s(-1),s(1)]},c=s(0),l=s(-4),u=s(4);if(c&&l&&u)return[c[0],c[1],Math.max(-1,Math.min(1,(u[0]-l[0])/8)),Math.max(-1,Math.min(1,(u[1]-l[1])/8))]}function dr(e,t){return Math.abs(((e-t)%360+540)%360-180)}function fr(e,t,n){let r=Jn(n).color,i=e?[{shoulder:Zn,source:`authored`,...e,colorHex:e.colorHex??r}]:[];if(t&&typeof t.getWaterMaskAt==`function`&&typeof t.getHeightAt==`function`&&Number.isFinite(t.size))for(let e of lr(t))i.some(t=>dr(t.azimuthDeg,e.azimuthDeg)<(t.widthDeg+e.widthDeg)/2)||i.push({...e,colorHex:r});let a=t&&typeof t.getOutlandWaterAt==`function`?t.getOutlandWaterAt:null,o=t&&Number.isFinite(t.size)?t.size/2:512;for(let e of i)e.coastReachM=mr(e,a,o),e.source===`edge`&&a&&(e.bankProfile=ur(e,a,o));return i}function pr(e,t){if(t)return[0,24];let n=Math.max(0,e??0);return[n*.12,n*.5+8]}function mr(e,t,n=512){if(!t)return 0;let r=Math.PI/2-e.azimuthDeg*Math.PI/180,i=v(r),a=y(r),o=n/Math.max(Math.abs(i),Math.abs(a)),s=0;for(let e=4;e<=900;e+=4){let n=o+e,r=t(i*n,a*n);if(r&&r.wetness>=.5)s=e;else if(e-s>48)break}return s}function hr(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const gr=(e,t,n)=>e<t?t:e>n?n:e;function _r(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>{let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296},u=l(r,i),d=l(r+1,i),f=l(r,i+1),p=l(r+1,i+1);return(u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c)*2-1}function vr(e,t){let n=t,r=hr(e>>>0),i=[],a=-200-r()*n.bedM[1];for(;a<900;)i.push(a),a+=n.bedM[0]+r()*(n.bedM[1]-n.bedM[0]);i.push(a);let o=Float64Array.from(i),s=r()*Math.PI*2,c=Math.cos(s)*n.dipPerKm/1e3,l=Math.sin(s)*n.dipPerKm/1e3,u=(Math.floor(r()*2147483647)|1)>>>0,d=(Math.floor(r()*2147483647)|1)>>>0,f=1/n.meanderWavelengthM;return{settings:n,beds:o,apply(e,t,r,i,a=1){let s=r-i;if(s<=0)return r;let p=r+(_r(e*f,t*f,u)*.7+_r(e*f*2.3,t*f*2.3,u^625341585)*.3)*n.meanderM*gr(s/12,0,1)*a,m=e*c+t*l,h=p-m,g=0,_=o.length-1;if(h<=o[0]||h>=o[_])return p;for(;_-g>1;){let e=g+_>>1;o[e]<=h?g=e:_=e}let v=o[g],y=o[g+1],b=(h-v)/(y-v),x=_r(e/700+g*3.7,t/700-g*1.3,d)*.5+.5,S=n.cliffShare[0]+(n.cliffShare[1]-n.cliffShare[0])*x,C=1-S,w;if(b<C){let e=b/C;w=n.talusRise*(e+(e**+n.talusCurve-e)*.6)}else w=n.talusRise+(1-n.talusRise)*((b-C)/S);return Math.max(i,v+(y-v)*w+m)}}}function*yr(e,t,n={}){let{columns:r,rowCount:i,positions:a,heights:o,floors:s,weights:c,weightAt:l}=e,u=new Float32Array(r*i);for(let e=0;e<i;e++){let t=c[e];if(!(t<=0))for(let n=0;n<r;n++){let i=e*r+n;u[i]=l?t*l(a[i*3],a[i*3+2]):t}}let d=gr(t.settings.strength??1,0,1),f=Float32Array.from(o),p=e=>Math.hypot(a[e*3],a[e*3+2]);for(let e=0;e<r*i;e++){let n=u[e];if(n<=0)continue;let c=e/r|0,l=e-c*r,m=a[e*3],h=a[e*3+2],g=c*r+(l+r-1)%r,_=c*r+(l+1)%r,v=(e,t)=>e*t>0?Math.min(Math.abs(e),Math.abs(t)):0,y=Math.max(1,Math.hypot(a[e*3]-a[g*3],a[e*3+2]-a[g*3+2])),b=Math.max(1,Math.hypot(a[_*3]-a[e*3],a[_*3+2]-a[e*3+2])),x=v((f[e]-f[g])/y,(f[_]-f[e])/b),S=c>0?e-r:e,C=c<i-1?e+r:e,w=v((f[e]-f[S])/Math.max(1,p(e)-p(S)),(f[C]-f[e])/Math.max(1,p(C)-p(e))),T=Math.max(x,w),E=t.apply(m,h,o[e],s[c],gr((T-.08)/.3,0,1));o[e]+=(E-o[e])*n*d,l===r-1&&(c&7)==7&&(yield)}yield;let m=n.talusFill??0;if(m>0){let e=new Float32Array(r*i),t=new Float32Array(r*i);for(let e=0;e<i;e++){let n=Math.hypot(a[e*r*3],a[e*r*3+2]),i=Math.max(1,Math.round(70/Math.max(1,2*Math.PI*n/r)));for(let n=0;n<r;n++){let a=0;for(let t=-i;t<=i;t++)a+=o[e*r+(n+t+r)%r];t[e*r+n]=a/(2*i+1)}}for(let n=0;n<i;n++)for(let o=0;o<r;o++){let s=n*r+o,c=Math.hypot(a[s*3],a[s*3+2]),l=0,u=0;for(let e=n;e>=0;e--){let n=e*r+o;if(c-Math.hypot(a[n*3],a[n*3+2])>70)break;l+=t[n],u++}for(let e=n+1;e<i;e++){let n=e*r+o;if(Math.hypot(a[n*3],a[n*3+2])-c>70)break;l+=t[n],u++}e[s]=l/Math.max(1,u)}for(let t=0;t<r*i;t++){let n=u[t];if(n<=0)continue;let i=t/r|0,a=s[i]+Math.max(0,e[t]-s[i])*m;a>o[t]&&(o[t]+=(a-o[t])*n)}}if(n.tables!==!1){let e=new Float32Array(r),t=new Float32Array(r);for(let n=0;n<i;n++){if(c[n]<=0)continue;let i=n*r,s=Math.hypot(a[i*3],a[i*3+2]),l=Math.max(1,Math.round(30/Math.max(1,2*Math.PI*s/r)));for(let t=0;t<r;t++)e[t]=o[i+t];br(e,0,r,l,t);for(let t=0;t<r;t++){let n=i+t,r=u[n];r>0&&e[t]<o[n]&&(o[n]+=(e[t]-o[n])*r)}}}yield;let h=n.maxSlope??3.6,g=e=>Math.hypot(a[e*3],a[e*3+2]),_=(e,t,n)=>{let r=h*Math.max(1,n);o[e]>o[t]+r&&(o[e]=o[t]+r)};for(let e=0;e<4;e++){for(let e=0;e<r;e++){for(let t=1;t<i;t++){let n=t*r+e,i=n-r;u[n]>0&&_(n,i,g(n)-g(i))}for(let t=i-2;t>=0;t--){let n=t*r+e,i=n+r;u[n]>0&&_(n,i,g(i)-g(n))}}for(let e=0;e<i;e++){let t=e*r;for(let e=0;e<r;e++){let n=t+e,i=t+(e+r-1)%r;u[n]>0&&_(n,i,Math.hypot(a[n*3]-a[i*3],a[n*3+2]-a[i*3+2]))}for(let e=r-1;e>=0;e--){let n=t+e,i=t+(e+1)%r;u[n]>0&&_(n,i,Math.hypot(a[n*3]-a[i*3],a[n*3+2]-a[i*3+2]))}c[e]>0&&Ze(o,a,t,r,u)}e===1&&(yield)}let v=0;for(let e=0;e<r*i;e++)a[e*3+1]=o[e],u[e]>0&&o[e]>v&&(v=o[e]);return v}function br(e,t,n,r,i){for(let a=0;a<n;a++){let o=1/0;for(let i=-r;i<=r;i++)o=Math.min(o,e[t+(a+i+n)%n]);i[a]=o}for(let a=0;a<n;a++){let o=-1/0;for(let e=-r;e<=r;e++)o=Math.max(o,i[(a+e+n)%n]);e[t+a]=o}}Object.freeze([{r:1860,lift:0,aer:0},{r:2150,lift:.34,aer:.18},{r:2480,lift:.74,aer:.42},{r:2820,lift:1,aer:.7},{r:3150,lift:.62,aer:.92},{r:3320,lift:.12,aer:1}]),new c,Object.freeze([.9,1,1.14]);const xr=Math.PI/180;Object.freeze({innerM:1500,outerM:9e3,shellM:2600,eyeY:30,elevMin:-3*xr,elevMax:22*xr,width:8192,height:512,gridA:4096,gridR:256,apronM:[1900,2300],wallElevDeg:[-4,22],seaEdgeMaxM:3200});const Sr=Object.freeze({shore:0,shoreM:5600,shoreRange:0,trees:0,mesaTalusM:700,mesaTalusShare:.55,mesaCliffM:50,mesaFluteM:45,peakShare:0,peakM:0,peakRadiusM:600,peakSharp:1.5,forestSlope:.32,air:1,fillLaw:0,rockFloor:-1,scrub:0,ownRock:0,jebelShare:0,jebelM:0,jebelRadiusM:900,jebelFoot:.66,jebelRim:.86,jebelApron:.18,jebelFlutes:16,jebelFluteDepth:.5,jebelBossM:0,jebelFootVary:.14,jebelVarnish:0,jebelNearM:0}),Cr=`
float jebelSection(float q, float foot, float apron, float rim) {
  if (q >= 1.0) return 0.0;
  float top = foot * rim;
  if (q <= top) return 1.0 - ${.08.toFixed(4)} * (q / top) * (q / top);
  if (q <= foot) { float t = (q - top) / (foot - top); return apron + (${.92.toFixed(4)} - apron) * (1.0 - t * t * (3.0 - 2.0 * t)); }
  float t = (1.0 - q) / (1.0 - foot);
  return apron * t * t;
}
`;Object.freeze({alpine:{ampM:1700,foot:.16,macroL:5200,sharp:1.45,midL:1500,gullyL:520,gullyM:55,warpM:900,valley:.4,valleyL:7500,snowline:.4,treeline:.22,rockSlope:.3,bedM:70,strata:.1,tables:!1,farRise:0,layers:1,plinth:!1,...Sr},polar:{ampM:1300,foot:.18,macroL:5800,sharp:1.3,midL:1700,gullyL:560,gullyM:45,warpM:1e3,valley:.4,valleyL:8e3,snowline:.05,treeline:.1,rockSlope:.34,bedM:80,strata:.08,tables:!1,farRise:0,layers:1,plinth:!1,...Sr},rolling:{ampM:620,foot:.24,macroL:5600,sharp:1.3,midL:1600,gullyL:450,gullyM:60,warpM:1100,valley:.35,valleyL:8500,snowline:2,treeline:.85,rockSlope:.42,bedM:60,strata:.05,tables:!1,farRise:1.1,layers:1,plinth:!0,...Sr},coastal:{ampM:520,foot:.24,macroL:5400,sharp:1.3,midL:1500,gullyL:450,gullyM:55,warpM:1100,valley:.35,valleyL:8500,snowline:2,treeline:.8,rockSlope:.4,bedM:50,strata:.06,tables:!1,farRise:.9,layers:1,plinth:!0,...Sr},volcanic:{ampM:1300,foot:.2,macroL:5e3,sharp:1.3,midL:1400,gullyL:420,gullyM:45,warpM:800,valley:.4,valleyL:7500,snowline:2,treeline:.35,rockSlope:.32,bedM:40,strata:.16,tables:!1,farRise:0,layers:1,plinth:!1,...Sr},karst:{ampM:760,foot:.26,macroL:2600,sharp:2.2,midL:900,gullyL:300,gullyM:30,warpM:400,valley:.5,valleyL:5500,snowline:2,treeline:.95,rockSlope:.36,bedM:30,strata:.12,tables:!1,farRise:.3,layers:1,plinth:!1,...Sr},mesa:{ampM:900,foot:.24,macroL:6e3,sharp:1,midL:2e3,gullyL:500,gullyM:30,warpM:900,valley:.3,valleyL:7e3,snowline:2,treeline:0,rockSlope:.3,bedM:46,strata:.32,tables:!0,farRise:0,layers:1,plinth:!1,...Sr},martian:{ampM:1300,foot:.24,macroL:7e3,sharp:1,midL:2400,gullyL:600,gullyM:35,warpM:1100,valley:.5,valleyL:8500,snowline:2,treeline:0,rockSlope:.3,bedM:60,strata:.26,tables:!0,farRise:0,layers:1,plinth:!1,...Sr}}),Object.freeze({plain:{ampM:70,foot:.6,macroL:5e3,sharp:1,midL:1800,gullyL:600,gullyM:4,warpM:900,valley:.2,valleyL:8e3,snowline:2,treeline:1.2,rockSlope:.8,bedM:60,strata:0,tables:!1,farRise:0,layers:0,plinth:!1,...Sr,trees:18},erg:{ampM:40,foot:.7,macroL:2400,sharp:1,midL:900,gullyL:600,gullyM:0,warpM:700,valley:.15,valleyL:6e3,snowline:2,treeline:0,rockSlope:.9,bedM:60,strata:0,tables:!1,farRise:0,layers:0,plinth:!1,...Sr},upland:{ampM:260,foot:.35,macroL:5200,sharp:.9,midL:1700,gullyL:500,gullyM:18,warpM:1e3,valley:.3,valleyL:8e3,snowline:2,treeline:.9,rockSlope:.5,bedM:60,strata:.03,tables:!1,farRise:.25,layers:.45,plinth:!0,...Sr,trees:14},forested:{ampM:900,foot:.22,macroL:4600,sharp:1.2,midL:1400,gullyL:420,gullyM:45,warpM:900,valley:.4,valleyL:7e3,snowline:2,treeline:1,rockSlope:.62,bedM:50,strata:.02,tables:!1,farRise:0,layers:1,plinth:!1,...Sr},karstRidge:{ampM:520,foot:.24,macroL:5400,sharp:1.3,midL:1500,gullyL:450,gullyM:55,warpM:1100,valley:.35,valleyL:8500,snowline:2,treeline:.35,rockSlope:.22,bedM:40,strata:.08,tables:!1,farRise:.9,layers:1,plinth:!0,...Sr,shoreRange:.9},ridges:{ampM:750,foot:.25,macroL:3800,sharp:.95,midL:1500,gullyL:380,gullyM:30,warpM:700,valley:.5,valleyL:6e3,snowline:2,treeline:1.6,rockSlope:.95,bedM:40,strata:.02,tables:!1,farRise:0,layers:.25,plinth:!1,...Sr,forestSlope:.8},jebel:{ampM:45,foot:.7,macroL:2600,sharp:1,midL:1e3,gullyL:600,gullyM:0,warpM:700,valley:.15,valleyL:6e3,snowline:2,treeline:0,rockSlope:.5,bedM:26,strata:.3,tables:!1,farRise:0,layers:0,plinth:!1,...Sr,jebelShare:.65,jebelM:720,jebelRadiusM:700,jebelFoot:.66,jebelRim:.86,jebelApron:.18,jebelFlutes:20,jebelFluteDepth:.8,jebelBossM:110,jebelFootVary:.14,jebelVarnish:.55,jebelNearM:3e3},volcanicField:{ampM:380,foot:.3,macroL:4800,sharp:1,midL:1600,gullyL:420,gullyM:20,warpM:800,valley:.3,valleyL:7e3,snowline:2,treeline:.35,rockSlope:.4,bedM:40,strata:.1,tables:!1,farRise:0,layers:.6,plinth:!1,...Sr,peakShare:.35,peakM:260,peakRadiusM:800,peakSharp:1.2},iceSheet:{ampM:110,foot:.5,macroL:6e3,sharp:1,midL:2200,gullyL:600,gullyM:6,warpM:1e3,valley:.2,valleyL:8e3,snowline:-.5,treeline:0,rockSlope:.35,bedM:80,strata:.04,tables:!1,farRise:0,layers:.3,plinth:!1,...Sr,peakShare:.2,peakM:320,peakRadiusM:380,peakSharp:2.2}});const wr=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// value noise with its analytic derivatives (Quilez): x = value in [-1, 1], yz = d/dx, d/dy
vec3 noised(vec2 x) {
  vec2 p = floor(x), w = fract(x);
  vec2 u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
  float a = hash12(p), b = hash12(p + vec2(1.0, 0.0)), c = hash12(p + vec2(0.0, 1.0)), d = hash12(p + vec2(1.0, 1.0));
  float k1 = b - a, xk2_black_panther = c - a, k4 = a - b - c + d;
  return vec3(-1.0 + 2.0 * (a + k1 * u.x + xk2_black_panther * u.y + k4 * u.x * u.y), 2.0 * du * vec2(k1 + k4 * u.y, xk2_black_panther + k4 * u.x));
}
const mat2 ROT = mat2(1.6, 1.2, -1.2, 1.6);
`,Tr=`
uniform vec4 uJebel;   // sheer jebels: share of 2.6 km cells, height (m), radius (m), the cap's bosses (m)
uniform vec4 uJebel2;  // the wall's foot, the cap's rim, the apron's share, the flutes round the wall
uniform vec4 uJebel3;  // the flutes' depth, the foot's wander, the varnish, the nearest centre (m)
${Cr}
// a smooth wander round a massif in its bearing, in [-1, 1] (maps lane A's lobe: four harmonics, falling amplitude)
float jebelLobe(float th, float salt) {
  float sum = 0.0;
  for (int k = 2; k <= 5; k++) {
    float fk = float(k);
    sum += sin(fk * th + 6.2831853 * hash12(vec2(fk, salt))) / (fk - 1.0);
  }
  return sum / 2.0833333;
}

// the jebels at a point (uJebel.x > 0): the tallest massif's height over the plain (one in a share of 2.6 km cells,
// standing alone on the plain — maps lane A's section, horizonJebelSection: a bossed cap, a sheer wall fluted in vertical
// grooves whose foot wanders round the massif, a short concave talus apron; drawn out along a turned axis). Beside it the
// footprint inside the walls' feet (the height pass writes it for the strip to bare), the varnish down the walls, and for
// the strip the massif the point belongs to: its share of its own height there, its bearing round its centre, its salt
float gJebelBare = 0.0, gJebelVarnish = 0.0, gJebelRel = 0.0, gJebelTh = 0.0, gJebelSalt = 0.0;
float jebelField(vec2 p) {
  gJebelBare = 0.0; gJebelVarnish = 0.0; gJebelRel = 0.0; gJebelTh = 0.0; gJebelSalt = 0.0;
  vec2 cell = floor(p / 2600.0);
  float best = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = cell + vec2(float(i), float(j));
    if (hash12(c + vec2(31.7, 3.1)) < 1.0 - uJebel.x) continue;
    vec2 centre = (c + 0.2 + 0.6 * vec2(hash12(c + vec2(2.9, 7.3)), hash12(c + vec2(6.1, 1.7)))) * 2600.0;
    float rad = uJebel.z * (0.7 + 0.6 * hash12(c + vec2(5.3, 8.8)));
    float el = 1.0 + 0.5 * hash12(c + vec2(0.7, 2.2));
    // (its near edge past the limit: the massif's long axis is rad * el)
    if (length(centre) - rad * el < uJebel3.w) continue;
    float ang = 6.2831853 * hash12(c + vec2(9.1, 4.4));
    vec2 ax = vec2(cos(ang), sin(ang)), q2 = p - centre;
    vec2 lq = vec2(dot(q2, ax) / el, dot(q2, vec2(-ax.y, ax.x))) / rad;
    float q = length(lq);
    if (q >= 1.0) continue;
    float th = atan(lq.y, lq.x), salt = hash12(c + vec2(4.8, 5.9)) * 97.0;
    float rim = uJebel2.y;
    float wall = clamp(uJebel2.x * (1.0 + uJebel3.y * jebelLobe(th, salt + 29.0)), 0.25, 0.92);
    // the flutes: a rounded notch where the cosine peaks, setting the wall back between its spurs
    float notch = pow(max(0.0, cos(6.2831853 * (th / 6.2831853 * uJebel2.w + hash12(c + vec2(3.7, 0.3))))), 2.0);
    wall -= notch * uJebel3.x * (1.0 - rim) * wall;
    float apron = uJebel2.z * (1.0 + 0.5 * jebelLobe(th, salt + 31.0));
    float hgt = uJebel.y * (0.7 + 0.3 * hash12(c + vec2(8.2, 6.6)));
    float hj = hgt * jebelSection(q, wall, apron, rim);
    // the cap's bosses: rounded domes inside the rim (their union), as maps lane A sets them
    float top = wall * rim;
    if (q < top && uJebel.w > 0.0) {
      float boss = 0.0;
      for (int k = 0; k < 4; k++) {
        float fk = float(k);
        float ba = 6.2831853 * hash12(vec2(fk, salt + 41.0)), br = sqrt(hash12(vec2(fk + 7.0, salt + 41.0))) * top * 0.62;
        float bradius = top * (0.3 + 0.16 * hash12(vec2(fk + 13.0, salt + 41.0)));
        float bd = length(lq - vec2(cos(ba), sin(ba)) * br) / bradius;
        if (bd < 1.0) boss = max(boss, (1.0 - bd * bd) * (1.0 - bd * bd) * (0.6 + 0.4 * hash12(vec2(fk + 19.0, salt + 41.0))));
      }
      hj += uJebel.w * boss;
    }
    if (hj > best) { best = hj; gJebelRel = hj / hgt; gJebelTh = th; gJebelSalt = salt; }
    gJebelBare = max(gJebelBare, smoothstep(wall + 0.04, wall - 0.01, q));
    // desert varnish: dark streaks down the wall from under the rim (seepage from the cap), round the massif on the
    // circle (no seam), drawn out down the wall, fading over the talus
    if (uJebel3.z > 0.0 && q > top * 0.9 && q < wall + 0.05) {
      vec2 ring = vec2(cos(th), sin(th));
      float sv = noised(ring * 16.0 + vec2(q * 2.0, salt)).x * 0.65 + noised(ring * 41.0 + vec2(q * 4.0, salt + 5.0)).x * 0.35;
      float down = 1.0 - smoothstep(wall - 0.2 * (wall - top), wall + 0.05, q);
      gJebelVarnish = max(gJebelVarnish, smoothstep(0.08, 0.38, sv) * down);
    }
  }
  return best;
}
`,Er=`
precision highp float;
varying vec2 vUv;
${wr}
${`
uniform vec4 uOff0, uOff1, uOff2, uOff3;  // the seed's offsets
uniform vec4 uChar0;   // ampM, foot, macroL, sharp
uniform vec4 uChar1;   // midL, gullyL, gullyM, warpM
uniform vec4 uChar2;   // valley, valleyL, tables, layers (negative: as a plinth)
uniform vec4 uChar3;   // snowline, treeline, rockSlope, bedM
uniform vec4 uChar4;   // strata, deckM, ampM, farRise
uniform vec4 uFrame;   // innerM, outerM, shellM, eyeY
uniform sampler2D uEdge; // per azimuth: r = the ring's outer height, g = sea weight, b = sea level, a = tan of the ring's skyline
uniform vec4 uShore;   // the far shore's height share (0: open sea), the channel's distance (m), its coastal range's share
uniform vec4 uTrees;   // the tree lines' and woods' canopy (m; 0: none)
uniform vec4 uMesa;    // a table's talus apron (m) and its share of the height, its caprock cliff (m), its rim's alcoves (m)
uniform vec4 uPeaks;   // isolated peaks: share of 2.6 km cells, height (m), radius (m), sharpness
${Tr}
float macroField(vec2 q) {
  float sum = 0.0, amp = 1.0, weight = 1.0, norm = 0.0;
  for (int o = 0; o < 7; o++) {
    float v = 1.0 - abs(noised(q).x);
    v = pow(v, uChar0.w) * weight;
    weight = clamp(v * 1.15, 0.0, 1.0);
    sum += v * amp; norm += amp; amp *= 0.47;
    q = ROT * q;
  }
  return sum / norm;
}
float midField(vec2 q) {
  float a = 0.0, b = 1.0, norm = 0.0; vec2 d = vec2(0.0);
  for (int o = 0; o < 6; o++) {
    vec3 n = noised(q); d += n.yz;
    a += b * n.x / (1.0 + dot(d, d)); norm += b; b *= 0.5;
    q = ROT * q;
  }
  return a / norm;
}
float baseField(vec2 p) {
  vec2 w = p + uChar1.w * vec2(noised(p / 3300.0 + uOff0.zw).x, noised(p / 3300.0 + uOff1.xy).x);
  float m = macroField(w / uChar0.z + uOff0.xy);
  return pow(m, 1.6) * 1.15 + 0.22 * midField(w / uChar1.x + uOff1.zw) * (0.35 + m);
}
// Clay John's erosion octave: waves across the slope (so their crests run down it), cosines in jittered cells
float gullyOctave(vec2 p, vec2 dir, float seed) {
  vec2 i = floor(p), f = fract(p);
  float va = 0.0, wt = 0.0;
  for (int j = -2; j <= 1; j++) for (int k = -2; k <= 1; k++) {
    vec2 c = i - vec2(float(k), float(j));
    vec2 h = vec2(hash12(c + vec2(seed, 0.0)), hash12(c + vec2(0.0, seed))) * 0.5;
    vec2 pp = f + vec2(float(k), float(j)) - h;
    float w = exp(-dot(pp, pp) * 2.0); wt += w;
    va += cos(dot(pp, dir) * 6.2831853) * w;
  }
  return va / wt;
}
float envelopeAt(vec2 p, float r) {
  float d = smoothstep(uFrame.x, uFrame.x + 1600.0, r);
  float rise = (uChar0.y + (1.0 - uChar0.y) * d) * (1.0 - 0.18 * smoothstep(5500.0, 9000.0, r));
  // the hill countries' far ranges: low mountains behind the hills (uChar4.w: their extra rise past 4 km)
  rise *= 1.0 + uChar4.w * smoothstep(3800.0, 7500.0, r);
  float az = noised(p / 11000.0 + uOff2.xy).x * 0.5 + 0.5;
  vec2 w = p + uChar1.w * vec2(noised(p / 3300.0 + uOff0.zw).x, noised(p / 3300.0 + uOff1.xy).x);
  float vf = abs(noised(w / uChar2.y + uOff2.zw).x);
  float valley = 1.0 - uChar2.x * (1.0 - smoothstep(0.0, 0.45, vf));
  // under a low cloud deck the far country stays mostly beneath it (the round-72 far range's law: its ranges scaled
  // under the deck), the summits that still reach it fading into the cloud (the strip's alpha)
  return min(uChar0.x, max(150.0, uChar4.y * 1.4)) * rise * (0.55 + 0.45 * smoothstep(0.15, 0.85, az)) * valley;
}
// a tableland: broad tables cut by canyons, buttes standing off them, a low plain between. Each table is shaped by its
// rim distance (the mask's margin over its own analytic gradient, in metres inside the rim): a concave talus apron 700 m
// wide rising to over half the table, the caprock cliff over the last 50 m, an inset upper tier on the broader tables
// (a bench at two-thirds, its own talus and cliff), the rim bitten by alcoves and spurs and the apron cut by gullies — an
// eroded mesa with its scree, not a box (gauntlet wave 6, Sirocco: "box-like flat-topped blocks with vertical walls …
// primitive shapes rather than eroded buttes"), at seven-tenths of the old tables' height; buttes the same way, a little
// taller, broad (a 1.8 km octave past a higher margin) with 320 m aprons, so no butte stands as a needle
float mesaRamp(float sv, float tw, float cw) {
  float t = smoothstep(-tw, 0.0, sv);
  return uMesa.y * t * t + (1.0 - uMesa.y) * smoothstep(0.0, cw, sv);
}
float mesaField(vec2 p, float A) {
  vec2 w = p + uChar1.w * vec2(noised(p / 3300.0 + uOff0.zw).x, noised(p / 3300.0 + uOff1.xy).x);
  float L1 = uChar0.z, L2 = uChar0.z * 0.37;
  vec3 na = noised(w / L1 + uOff0.xy), nb = noised(w / L2 + uOff1.zw), nr = noised(w / 420.0 + uOff2.xy);
  float big = na.x * 0.65 + nb.x * 0.35 + 0.05 * nr.x;
  vec2 g = na.yz * (0.65 / L1) + nb.yz * (0.35 / L2) + nr.yz * (0.05 / 420.0);
  // (few tables in the first one and a half kilometres past the ring: a near table mapped onto the shell stood over the
  // ring as a curved band from a camera off the square's centre; a third of the far country in tables, not half)
  float th = mix(0.9, 0.16, smoothstep(uFrame.x + 1500.0, uFrame.x + 3000.0, length(p)));
  float s1 = (big - th) / max(length(g), 1e-7);
  // alcoves and spurs along the rim (~180 m), gullies down the apron (~70 m across the slope)
  s1 += uMesa.w * noised(w / 180.0 + uOff3.zw).x;
  float lv = noised(w / (uChar0.z * 1.3) + uOff3.xy).x;
  float level = 0.42 + 0.22 * step(-0.15, lv) + 0.2 * step(0.3, lv) + 0.04 * noised(w / 1300.0).x;
  float prof = mesaRamp(s1, uMesa.x, uMesa.z);
  float inset = 260.0 + 160.0 * (noised(w / 2100.0 + vec2(4.1, -2.7)).x * 0.5 + 0.5);
  float tier = mesaRamp(s1 - inset, 200.0, 30.0);
  prof = prof * (1.0 - 0.32 * smoothstep(0.0, 1.0, tier)) + 0.32 * tier;
  float apron = smoothstep(-uMesa.x, -20.0, s1) * (1.0 - smoothstep(-20.0, 0.0, s1));
  prof *= 1.0 - 0.22 * apron * (noised(w / 70.0 + uOff2.zw).x * 0.5 + 0.5);
  // buttes off the tables: the finer octave's highs past a higher margin, shaped the same way, standing a little taller
  float Lb = uChar0.z * 0.3;
  vec3 nd = noised(w / Lb + uOff2.zw);
  float sb = (nd.x - (th + 0.5)) / max(length(nd.yz) / Lb, 1e-7);
  // (a butte stands to its full height only where it is broad: a narrow top — a noise peak's tip — keeps under half,
  // so it stays a low cone instead of a needle grazing the ring's skyline)
  float bprof = mesaRamp(sb, 320.0, 16.0) * (0.45 + 0.55 * smoothstep(20.0, 160.0, sb)) * (1.0 - smoothstep(-40.0, 40.0, s1));
  float plain = A * (0.04 + 0.05 * (noised(w / 900.0 + uOff3.zw).x * 0.5 + 0.5));
  float top = 1.0 + 0.04 * noised(w / 700.0 + vec2(-3.3, 1.9)).x;
  return plain + 0.7 * max(A * level * max(prof, 0.0) * top, A * (level + 0.22) * bprof);
}
float gPlinth = 0.0; // farField's plinth at its last point (the height pass writes it beside the height)
float gTree = 0.0;   // and its tree cover (the strip colours it as the forest)
float gPeak = 0.0;   // and its isolated peaks' weight (the strip bares them: a nunatak's rock, a cone's scoria)
float gGully = 0.0;  // and its erosion octaves' troughs on the steeper ground (a dry coast's scrub holds them)
float gVarnish = 0.0; // and a jebel country's desert varnish down its walls (written in the tree-cover channel)
float farField(vec2 p) {
  gPlinth = 0.0;
  gGully = 0.0;
  gVarnish = 0.0;
  float r = length(p);
  float A = envelopeAt(p, r);
  float h = uChar2.z > 0.5 ? mesaField(p, A) : A * baseField(p);
  // the gullies: two erosion octaves across the local slope, deeper on the steeper ground
  float e = 30.0;
  vec2 g = A * vec2(baseField(p + vec2(e, 0.0)) - baseField(p - vec2(e, 0.0)), baseField(p + vec2(0.0, e)) - baseField(p - vec2(0.0, e))) / (2.0 * e);
  float s = length(g);
  if (uChar2.z < 0.5 && s > 0.02) {
    vec2 sd = g / s;
    float k = clamp(s * 2.2, 0.4, 2.2);
    vec2 dir = vec2(sd.y, -sd.x) * k;
    float gs = gullyOctave(p / uChar1.y + uOff3.xy, dir, 17.0) + 0.5 * gullyOctave(p / (uChar1.y * 0.5) + uOff3.zw, dir, 48.0);
    h += uChar1.z * smoothstep(0.05, 0.35, s) * gs * (0.4 + 0.6 * smoothstep(0.0, A * 0.5, h));
    gGully = smoothstep(0.1, 0.8, -gs) * smoothstep(0.08, 0.3, s) * (1.0 - smoothstep(1.0, 1.5, h / max(A, 1.0)));
  }
  h = max(0.0, h);
  // the country's trees (uTrees.x > 0): shelterbelts along a slightly turned field grid (one direction dominant, the
  // other sparser, broken in places) and lobed woods favouring the low ground — a canopy on the far field, so the flat and
  // the rolling countries' skyline is their tree lines (the belts ~80 m deep in the grid, a row or two at 3-9 km)
  // isolated peaks (uPeaks.x > 0): one in a share of 2.6 km cells, at a jittered point — rounded cones on a volcanic
  // field, sharp nunataks through an ice sheet
  gPeak = 0.0;
  if (uPeaks.x > 0.0) {
    vec2 cell = floor(p / 2600.0);
    float best = 0.0, foot = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      float present = step(1.0 - uPeaks.x, hash12(c + vec2(13.1, 7.7)));
      vec2 centre = (c + 0.2 + 0.6 * vec2(hash12(c + vec2(1.3, 9.1)), hash12(c + vec2(8.7, 2.9)))) * 2600.0;
      float rad = uPeaks.z * (0.7 + 0.6 * hash12(c + vec2(4.4, 4.4)));
      // the sharp ones drawn out along a turned axis (a nunatak is an outcrop's ridge, not a cone; the rounded cones
      // stay round)
      float ang = 6.2831853 * hash12(c + vec2(5.9, 3.3));
      vec2 ax = vec2(cos(ang), sin(ang)), q = p - centre;
      float el = 1.0 + 0.58 * clamp(uPeaks.w - 1.0, 0.0, 1.2) * hash12(c + vec2(9.4, 0.6));
      float d = length(vec2(dot(q, ax) / el, dot(q, vec2(-ax.y, ax.x))));
      float cone = pow(max(0.0, 1.0 - d / rad), uPeaks.w) * (0.6 + 0.4 * hash12(c + vec2(2.2, 6.6)));
      best = max(best, cone * present);
      foot = max(foot, present * clamp(1.0 - d / rad, 0.0, 1.0));
    }
    // (the sharp ones' crests broken into crags and cols)
    best *= 1.0 + 0.18 * clamp(uPeaks.w - 1.0, 0.0, 1.2) * noised(p / 150.0 + vec2(2.7, -5.1)).x;
    h += uPeaks.y * best;
    gPeak = foot;
  }
  // sheer jebels (uJebel.x > 0): JEBEL_GLSL jebelField — the footprint inside the walls' feet is written for the strip to
  // bare to rock, the varnish in the tree-cover channel; the massifs' heights join after the near band's pressing (v3b:
  // pressed, a massif inside 4.8 km lost its bossed top to a level line under the ring's skyline)
  float hJebel = 0.0;
  if (uJebel.x > 0.0) {
    hJebel = jebelField(p);
    gPeak = max(gPeak, gJebelBare);
    gVarnish = gJebelVarnish * uJebel3.z;
  }
  gTree = 0.0;
  if (uTrees.x > 0.0) {
    float tu = p.x * 0.913 + p.y * 0.408, tv = -p.x * 0.408 + p.y * 0.913;
    float du = abs(fract(tu / 640.0 + 0.5 * noised(vec2(tv, tu) / 2100.0).x) - 0.5) * 640.0;
    float dv = abs(fract(tv / 980.0 + 0.5 * noised(vec2(tu, tv) / 2300.0 + vec2(7.1, 0.0)).x) - 0.5) * 980.0;
    float brk = smoothstep(-0.2, 0.25, noised(p / 700.0 + vec2(3.3, -1.1)).x);
    float belt = max(1.0 - smoothstep(24.0, 40.0, du), 0.8 * (1.0 - smoothstep(24.0, 40.0, dv))) * brk;
    float wn = noised(p / 900.0 + vec2(5.5, -2.2)).x * 0.6 + noised(p / 320.0 + vec2(-4.4, 8.8)).x * 0.4;
    float woods = smoothstep(0.28, 0.38, wn - 0.12 * smoothstep(0.0, uChar0.x, h));
    gTree = max(belt, woods);
    h += uTrees.x * gTree * (0.85 + 0.3 * noised(p / 60.0).x);
  }
  // a dry coast's scrub (uTrees.z, the maquis): it holds the gullies up the bare faces, the limestone the spurs between
  if (uTrees.z > 0.0) gTree = max(gTree, uTrees.z * gGully);
  gTree = max(gTree, gVarnish);
  float a = atan(p.y, p.x) * 0.15915494309;
  vec4 edge = texture2D(uEdge, vec2(fract(a), 0.5));
  // the layers behind the ring (the mountains lane, 2026-10-03: from the battlefield the far country hid behind the
  // ring's own skyline on most bearings): past ~3.5 km the ranges rise until their crests stand a margin above the
  // ring's skyline seen from the eye — the margin wanders round the compass (-0.9 to +4.3 degrees), so some sectors
  // stay behind the ring and the rest show their layers — and never into the cloud deck. Ranges keep their shape (the
  // field is scaled); tables lift to the level (their cliffs keep their profile).
  // (not over a sea sector or beside one: a coast's uplands rose sheer from the water at the sector's edge)
  float behind = abs(uChar2.w) * smoothstep(uChar2.w < 0.0 ? 2800.0 : 3400.0, uChar2.w < 0.0 ? 4200.0 : 6500.0, r)
    * (1.0 - smoothstep(0.02, 0.4, edge.g));
  if (behind > 0.001 && h > 0.0) {
    vec2 du = p / max(r, 1.0);
    float m = noised(du * 6.0 + uOff1.zw).x * 0.6 + noised(du * 15.0 + uOff2.xy).x * 0.4;
    // (a tableland's tops either clear the ring's skyline or stay behind it: a top grazing it stood as a sliver over the
    // ring — gauntlet wave 6, Sirocco's corner-ne "a thin vertical rectangular notch cut into the silhouette")
    float margin = uChar2.z > 0.5 ? mix(-0.03, 0.06, smoothstep(-0.08, 0.08, m)) : mix(-0.015, 0.075, smoothstep(-0.55, 0.55, m));
    float target = min(uFrame.w + r * (edge.a + margin), max(150.0, uChar4.y * 1.25));
    if (uChar2.z > 0.5) {
      // the tablelands scale too (their cliffs and talus keep their profile; lifting the tables to the target stood
      // them as boxes, and on Copper Mesa as one slab overhanging the frame), and by little
      h *= mix(1.0, clamp(target / max(1.0, 0.75 * A), 1.0, 1.6), behind);
    } else if (uChar2.w < 0.0) {
      // the hill countries: ridgelines in layers behind the ring — three, at about 4.6, 6.5 and 8.3 km (each wandering
      // 600 m in distance round the compass), each crest a little higher over the ring's skyline than the one before
      // (from the eye: bands of hills above the ring, each hazier), the country's own hills and valleys riding on them;
      // a single ramp to the target stood the uplands up as tepuis
      float cap = max(150.0, uChar4.y * 1.25), lift = 0.0;
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float rc = 4600.0 + fi * 1850.0 + 600.0 * noised(du * (3.0 + fi) + uOff3.xy + vec2(fi * 7.1, 1.3)).x;
        // broad (a hill country's far slopes are 10-25 degrees, a narrow ridge stood as a wall)
        float wr = 1500.0 + 420.0 * fi;
        float prof = exp(-((r - rc) * (r - rc)) / (wr * wr));
        float cm = mix(-0.012, 0.03 + 0.022 * fi, smoothstep(-0.6, 0.6, noised(du * (5.0 + 2.0 * fi) + uOff1.zw + vec2(fi * 3.3, -2.1)).x));
        // the crest line's own summits and saddles (a kilometre or two apart), so no ridge runs level; under the deck
        // the crest bows down instead of flattening on it
        float und = noised(du * (rc / 1400.0) + vec2(fi * 5.7, 9.1)).x * 0.6 + noised(du * (rc / 520.0) + vec2(-fi * 2.3, 4.4)).x * 0.4;
        // (gauntlet wave 6: the layers read as "a flat, featureless silhouette" — the crest kept within 16 % of its line;
        // now summits and saddles: two-thirds of the line in a saddle, a sixth over it on a summit)
        float crest = (uFrame.w + rc * (edge.a + cm)) * (0.67 + 0.48 * smoothstep(-0.55, 0.75, und));
        crest = crest < cap * 0.8 ? crest : cap * (0.8 + 0.2 * (1.0 - exp(-(crest - cap * 0.8) / (cap * 0.2))));
        lift = max(lift, (crest - 0.6 * A) * prof);
      }
      gPlinth = max(0.0, lift) * behind;
      h += gPlinth;
    } else {
      // (at most 1.8 x: a range scaled three times stood as a monolith — Nordhavn Fjord's far block)
      h *= mix(1.0, clamp(target / max(1.0, 0.8 * A), 1.0, 1.8), behind);
    }
  }
  // the near band stays under the ring's own skyline from the eye: what stands in the first two kilometres past the ring
  // is mapped onto the shell 2.6 km out, and seen from anywhere but the bake eye a tall near form bends with the shell
  // (Copper Mesa's near tables arched across the frame as one slab, Nordhavn Fjord's beside its bay stood as a block);
  // its excess over a line 1.7 degrees under that skyline is compressed to a seventh, released between 3.2 and 4.8 km
  float nearCap = uFrame.w + r * (edge.a - 0.03);
  float nearW = 1.0 - smoothstep(3200.0, 4800.0, r);
  if (h > nearCap) h = mix(h, nearCap + (h - nearCap) * 0.15, nearW);
  // (the jebels stand whole: their near edges keep past the shell, jebelNearM)
  h += hJebel;
  // the first kilometre eases out of the ring's outer heights; the sea sectors sink under their level — to the horizon,
  // or on a channel coast (uShore.x > 0, per map) as far as the far shore: the mainland or the islands across the water
  // (Saltwind, gauntlet wave 4: "behind the end of the road the land collapses into a thin flat strip with a pale blue
  // band under the haze line, so the world seems to end"; from the Dalmatian islands the mainland's ranges stand across
  // the channel). The shore wanders 1.1 km round its distance and rises out of the water over 1.8 km to the far
  // country's own height times the share, with a coastal range along it (the mainland's front ranges: the envelope's
  // share 2.4 km behind the shore, its crest wandering in height), so the far shore stands as a range across the water
  // instead of a low strip where the far country's own relief is low; its low ground stays under the water as bays.
  // (the census, Saltwind's establishing view: sunk along the bearing, the far ranges beside the bay ended in a sheer wall
  // over it) — the sea takes the country from a coastline whose distance falls with the sector's weight round the compass:
  // at the sector's edge the land runs to the annulus's end, toward its middle the coast closes in to the ring, so a bay
  // opens as headlands receding one behind another into the sea
  h = mix(edge.r * 0.8, h, smoothstep(uFrame.x, uFrame.x + 500.0, r));
  // the land falls away within ~12 degrees of a sea sector, the nearest opening counted either side (Nordhavn Fjord's
  // headland between its two openings stood at the mouth as an alpine monolith in the water, its sides cut by the sea)
  float a0 = fract(atan(p.y, p.x) * 0.15915494309);
  float nearSea = max(edge.g, max(
    max(texture2D(uEdge, vec2(fract(a0 + 0.017), 0.5)).g, texture2D(uEdge, vec2(fract(a0 - 0.017), 0.5)).g),
    max(texture2D(uEdge, vec2(fract(a0 + 0.034), 0.5)).g, texture2D(uEdge, vec2(fract(a0 - 0.034), 0.5)).g)));
  float landKeep = 1.0 - smoothstep(0.0, 0.45, nearSea);
  float sink = edge.g * smoothstep(0.0, 0.35, edge.g), seaH = edge.b - 6.0;
  if (sink > 0.0) {
    vec2 su = p / max(r, 1.0);
    float coastR = mix(uFrame.y + 500.0, uFrame.x - 300.0, pow(sink, 0.6)) + 700.0 * noised(su * 9.0 + uOff3.zw).x;
    float water = smoothstep(coastR - 900.0, coastR + 300.0, r);
    float land = h * landKeep;
    if (uShore.x > 0.0) {
      float rs = uShore.y + 1100.0 * noised(su * 5.0 + uOff2.zw).x;
      float rc = rs + 2400.0, crest = 0.7 + 0.3 * noised(su * 23.0 + uOff3.xy).x;
      float range = uShore.z * A * crest * exp(-((r - rc) * (r - rc)) / (1600.0 * 1600.0));
      // the coastal range carries the far country's own relief (gauntlet wave 32, Saltwind's edge-w: "a flat, nearly
      // textureless white cutout"): its summits and saddles from the base field, the erosion octaves down its flanks,
      // a dry coast's scrub in their troughs
      float rangeS = range * 2.0 * abs(r - rc) / (1600.0 * 1600.0);
      vec2 rdir = vec2(su.y, -su.x) * clamp(rangeS * 2.2, 0.4, 2.2);
      float rgs = gullyOctave(p / uChar1.y + uOff3.xy, rdir, 17.0) + 0.5 * gullyOctave(p / (uChar1.y * 0.5) + uOff3.zw, rdir, 48.0);
      range = range * (0.8 + 0.5 * baseField(p)) * (1.0 + 0.15 * rgs * smoothstep(0.05, 0.3, rangeS));
      if (uTrees.z > 0.0) gTree = max(gTree, uTrees.z * smoothstep(0.1, 0.8, -rgs) * smoothstep(0.05, 0.3, rangeS) * smoothstep(rs, rs + 1800.0, r));
      // (well inside the sector only: at its flanks the far shore meets the tapered land, not a wall beside it)
      float back = smoothstep(rs, rs + 1800.0, r) * smoothstep(0.0, 0.6, sink);
      land = mix(land, h * uShore.x + range, back);
      water *= 1.0 - back;
    }
    h = mix(land, seaH, water);
  } else {
    h *= landKeep;
  }
  return h;
}
`}
void main() {
  float a = vUv.x * 6.2831853;
  float r = uFrame.x * pow(uFrame.y / uFrame.x, vUv.y);
  float h = farField(vec2(cos(a), sin(a)) * r);
  gl_FragColor = vec4(h, gPlinth, gTree, gPeak);
}
`,Dr=`
uniform sampler2D uHeight;
uniform vec4 uFrame;
uniform vec2 uGrid; // gridA, gridR
// a world point's grid coordinates and its height (bilinear); -1e9 outside the annulus
vec2 gridUv(vec2 p) {
  float r = length(p);
  float a = atan(p.y, p.x) * 0.15915494309;
  return vec2(fract(a), log(r / uFrame.x) / log(uFrame.y / uFrame.x));
}
float heightAt(vec2 p) {
  vec2 g = gridUv(p);
  if (g.y < 0.0 || g.y > 1.0) return -1e9;
  return texture2D(uHeight, g).r;
}
float rowRadius(float v) { return uFrame.x * pow(uFrame.y / uFrame.x, v); }
// the world normal at grid coordinates (central differences across the column and the row)
vec3 gridNormal(vec2 g) {
  float da = 1.0 / uGrid.x, dv = 1.0 / uGrid.y;
  float hA0 = texture2D(uHeight, g - vec2(da, 0.0)).r, hA1 = texture2D(uHeight, g + vec2(da, 0.0)).r;
  float hR0 = texture2D(uHeight, g - vec2(0.0, dv)).r, hR1 = texture2D(uHeight, g + vec2(0.0, dv)).r;
  float r = rowRadius(g.y), a = g.x * 6.2831853;
  float dr = rowRadius(g.y + dv) - rowRadius(g.y - dv), arc = 6.2831853 * r * 2.0 / uGrid.x;
  float dhdr = (hR1 - hR0) / max(1.0, dr), dhdt = (hA1 - hA0) / max(1.0, arc);
  float ca = cos(a), sa = sin(a);
  vec2 grad = vec2(dhdr * ca - dhdt * sa, dhdr * sa + dhdt * ca);
  return normalize(vec3(-grad.x, 1.0, -grad.y));
}
`,Or=`
precision highp float;
varying vec2 vUv;
uniform vec3 uSun;
${Dr}
void main() {
  float a = vUv.x * 6.2831853, r = rowRadius(vUv.y);
  vec2 p = vec2(cos(a), sin(a)) * r;
  float h0 = texture2D(uHeight, vUv).r;
  vec2 sd = normalize(uSun.xz + vec2(1e-5));
  float tanSun = uSun.y / max(0.05, length(uSun.xz));
  float lit = 1.0, d = 30.0;
  for (int s = 0; s < 34; s++) {
    float hh = heightAt(p + sd * d);
    if (hh < -1e8) break;
    float over = hh - (h0 + 2.0 + d * tanSun);
    lit = min(lit, clamp(0.5 - over / (d * 0.06), 0.0, 1.0));
    if (lit <= 0.0) break;
    d *= 1.16;
  }
  lit = lit * lit * (3.0 - 2.0 * lit);
  float occ = 0.0;
  for (int q = 0; q < 6; q++) {
    float qa = float(q) * 1.0471976 + 0.3;
    vec2 qd = vec2(cos(qa), sin(qa));
    float maxT = 0.0;
    for (float dd = 60.0; dd <= 500.0; dd *= 1.6) {
      float hh = heightAt(p + qd * dd);
      if (hh < -1e8) break;
      maxT = max(maxT, (hh - h0) / dd);
    }
    occ += atan(maxT) / 1.5707963;
  }
  gl_FragColor = vec4(lit, 1.0 - occ / 6.0, 0.0, 1.0);
}
`,kr=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uLight;
uniform vec3 uSun;
uniform vec2 uGains;
uniform vec3 uSunScale, uSkyScale, uBounceScale; // the live light over the day's (relight; 1 by day)
uniform vec3 uBase, uRock, uRock2, uScree, uSnow, uForest, uFog;
uniform vec4 uChar3;   // snowline, treeline, rockSlope, bedM
uniform vec4 uChar4;   // strata, deckM, ampM, farRise
uniform vec2 uElev;
uniform sampler2D uEdge;
uniform vec4 uShore;      // the far shore's height share (0: open sea), the channel's distance (m), its coastal range's share
uniform vec4 uTrees;      // the far field's canopy (m), the forest's slope limit, a dry coast's scrub
uniform vec4 uAir;        // the far path's share of the law's σ, the fill's law (0 / 1), the bare rock's floor (a share of the relief)
uniform float uAirless;   // 1 on an airless map (fogDensity 0, Earthrise Basin): the bake's own air toward the fog tint is off
uniform vec4 uHaze;       // the shared haze law (hazeLaw.ts): σ (1/m), 1 / the layer's scale height, the datum (m), on
uniform vec3 uHazeChroma; // its per-channel extinction
uniform vec3 uHazeAnti, uHazeToward; // its in-scatter target at the horizon away from the sun and toward it
${wr}
${Dr}

float hazeLayerMean( float a0, float a1 ) {
	return abs( a0 - a1 ) < 1e-3 ? exp( -0.5 * ( a0 + a1 ) ) : ( exp( -a1 ) - exp( -a0 ) ) / ( a0 - a1 );
}
vec3 hazeTransmittance( float sigma, float d, float layerMean, vec3 chroma ) {
	return exp( -( sigma * d * layerMean ) * chroma );
}

// the streaks down a hillside's fall line: each 1.2 km cell draws them in its own frame (the grid's gradient over 600 m at
// its centre, about that centre), the four nearest cells blended, so neither a texel's small relief winds them into loops
// nor one global frame slants them across the faces it does not fit
float fallStreak(vec2 xz) {
  vec2 cf = xz / 1200.0 - 0.5, c0 = floor(cf), f = fract(cf);
  float acc = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    vec2 cell = c0 + vec2(float(i), float(j)), centre = (cell + 0.5) * 1200.0;
    vec2 grad = vec2(heightAt(centre + vec2(300.0, 0.0)) - heightAt(centre - vec2(300.0, 0.0)),
      heightAt(centre + vec2(0.0, 300.0)) - heightAt(centre - vec2(0.0, 300.0)));
    vec2 fall = abs(grad.x) + abs(grad.y) > 1.0 && abs(grad.x) + abs(grad.y) < 1e6 ? -normalize(grad) : -normalize(centre + vec2(1e-3));
    vec2 q = xz - centre;
    float s = noised(vec2(dot(q, vec2(-fall.y, fall.x)) / 70.0, dot(q, fall) / 300.0) + 13.0 * vec2(hash12(cell), hash12(cell + 7.3))).x;
    acc += s * (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y);
  }
  return acc;
}
${Tr}
float gJebelW = 0.0; // how much of a jebel's own law this texel's surface takes (0 off the massifs)
vec3 surfaceColour(vec2 g, vec3 wp, vec3 n, float apron, vec4 light) {
  float slope = 1.0 - n.y;
  // the zones (forest, fields, snow, scree) by the height over the upland's plinth where it has one
  float hT = clamp((wp.y - texture2D(uHeight, g).g) / uChar4.z, 0.0, 1.0);
  float n1 = noised(wp.xz / 1900.0 + vec2(5.3, 1.7)).x * 0.7 + noised(wp.xz / 700.0 + vec2(-3.1, 8.2)).x * 0.3;
  // the lower flanks: stands of the map's forest (denser on the slopes, broken by clearings and fields on the gentle
  // lowland), the crowns' mottle; the meadows and fields a patchwork of their own tones
  // a dry coast's scrub (uTrees.z, the maquis; gauntlet wave 32, Saltwind: "dark maquis on the lower slopes, pale bare
  // limestone only on the upper faces"): its edge and the bare rock's floor climb the gullies (the height pass's scrub in
  // their troughs) and the streaks down each hillside's fall line (fallStreak), so no contour runs level across a face
  // (radial streaks slanted across the faces they did not fit; a frame from each texel's own normal wound them into loops)
  float streak = uTrees.z > 0.0 ? smoothstep(-0.2, 0.6, fallStreak(wp.xz)) : 0.0;
  float climb = uTrees.z * (0.3 * texture2D(uHeight, g).b + 0.25 * streak + 0.1 * n1);
  float vegW = uChar3.y > 0.0 ? (1.0 - smoothstep(uChar3.y * 0.75, uChar3.y * 1.05, hT + 0.05 * n1 - climb)) * (1.0 - smoothstep(uTrees.y, uTrees.y + 0.23, slope)) : 0.0;
  float standN = noised(wp.xz / 170.0 + vec2(3.1, -7.7)).x + (1.0 - apron) * (0.45 * noised(wp.xz / 61.0 + vec2(-9.2, 4.4)).x + 0.25 * noised(wp.xz / 23.0).x);
  float stand = mix(smoothstep(-0.15, 0.2, standN + 1.4 * smoothstep(0.03, 0.18, slope) - 0.55), 1.0, 0.85 * uTrees.z);
  float mottle = 0.72 + 0.4 * mix(noised(wp.xz / 29.0 + vec2(11.3, 5.1)).x * 0.5 + 0.5, 0.5, apron);
  // the lowland's fields: parcels on a slightly rotated grid (each its own crop: green, straw, tilled earth), on the
  // gentle ground only — distant farmland reads as bands of colour along the hills' feet
  vec2 fq = mat2(0.92, 0.39, -0.39, 0.92) * wp.xz / vec2(260.0, 170.0);
  vec2 fc = floor(fq + 0.3 * vec2(noised(fq * 0.21).x, noised(fq * 0.19 + 7.1).x));
  float crop = hash12(fc + 17.3);
  vec3 cropC = crop < 0.45 ? uBase * vec3(0.95, 1.08, 0.88) : crop < 0.75 ? uBase * vec3(1.32, 1.18, 0.78) : uBase * vec3(1.05, 0.88, 0.7);
  float fieldW = (1.0 - smoothstep(0.04, 0.1, slope)) * (1.0 - smoothstep(0.25, 0.45, hT)) * step(0.35, uChar3.y) * (1.0 - apron) * (1.0 - uTrees.z);
  float field = noised(floor(wp.xz / 210.0) * 1.7 + vec2(0.5)).x;
  field *= 1.0 - apron;
  vec3 meadow = uBase * (1.0 + 0.16 * field + 0.08 * (1.0 - apron) * noised(wp.xz / 90.0 + vec2(-2.2, 9.4)).x) * vec3(1.0 + 0.06 * field, 1.0, 1.0 - 0.05 * field);
  meadow = mix(meadow, cropC * (0.95 + 0.1 * noised(wp.xz / 37.0).x), fieldW * 0.85);
  vec3 ground = uBase * (0.92 + 0.16 * (noised(wp.xz / 120.0 + vec2(7.7, -1.3)).x * 0.5 + 0.5));
  vec3 col = mix(ground, mix(meadow, uForest * mottle, stand), vegW);
  // the far field's own tree lines and woods (its height pass's tree cover)
  col = mix(col, uForest * mottle * 0.9, uJebel.x > 0.0 ? 0.0 : texture2D(uHeight, g).b);
  // rock on the steep faces, its beds: a tone per bed, the bedding planes darker
  float bt = (wp.y + (wp.x * 0.6 + wp.z * 0.8) * 0.004) / uChar3.w;
  float bi = floor(bt), bf = bt - bi;
  float tone = hash12(vec2(bi * 7.13 + 1.7, 3.9));
  float bedTone = 1.0 + uChar4.x * (tone - 0.5) * 2.0;
  float plane = 1.0 - smoothstep(0.0, 0.08, bf) * smoothstep(0.0, 0.08, 1.0 - bf);
  vec3 rockC = mix(uRock, uRock2, tone > 0.55 ? 0.7 : 0.0) * bedTone * (1.0 - 0.54 * plane * uChar4.x);
  // the rock's own patches: warmer and cooler outcrops over a few hundred metres, weathered paler on the crests
  float rockN = noised(wp.xz / 420.0 + vec2(-6.1, 2.3)).x;
  rockC *= vec3(1.0 + 0.07 * rockN, 1.0 + 0.02 * rockN, 1.0 - 0.06 * rockN) * (1.0 + 0.12 * smoothstep(0.55, 0.95, hT));
  float rockW = smoothstep(uChar3.z, uChar3.z + 0.16, slope + 0.04 * n1) * smoothstep(uAir.z - 0.12, uAir.z + 0.12, hT + 0.05 * n1 - climb);
  // the isolated peaks bare (the ice sheet's nunataks dark rock through the white, the field's cones their scoria): rock
  // on all but their gentlest ground
  float peak = smoothstep(0.08, 0.3, texture2D(uHeight, g).a);
  rockW = max(rockW, peak * smoothstep(0.03, 0.14, slope + 0.03 * n1));
  // (a jebel is bare rock over its whole footprint, its gently domed cap too: Wadi Rum's massifs carry no sand on top)
  if (uJebel.x > 0.0) rockW = max(rockW, smoothstep(0.3, 0.7, texture2D(uHeight, g).a));
  col = mix(col, rockC, rockW);
  // (and in the fissures down the bare faces, fainter: the limestone between them)
  col = mix(col, uForest * mottle * 0.85, uTrees.z * rockW * streak * 0.5);
  // (a jebel's desert varnish, the tree-cover channel of a treeless country: dark streaks down its walls)
  if (uJebel.x > 0.0) col *= 1.0 - texture2D(uHeight, g).b;
  // Wadi Rum's sandstone (v3): the dark red-brown walls (the Umm Ishrin sandstone) under the pale domes (the Disi), the
  // contact wandering round each massif; bedded every ~17 m (each bed its own tone, the bedding planes dark); split by
  // vertical joints whose clefts hold shadow on the walls
  // (v3b, the pair of 8248ca70b: the cap uRock x (1.85, 3, 3.6) over the upper half stood as "pale grey-white castles",
  // the domes brighter than the sky above them. From the plain's own sand now: the walls desert-varnished, about a third
  // of the sand's albedo and redder-brown; the Disi only on the domes and the rim, buff, a touch paler than the sand)
  if (gJebelW > 0.0) {
    float rel = gJebelRel, th = gJebelTh, salt = gJebelSalt;
    float wallW = smoothstep(0.35, 0.75, slope);
    float contact = smoothstep(0.8, 0.9, rel + 0.05 * noised(vec2(th * 5.0, salt)).x);
    vec3 lower = uBase * vec3(0.36, 0.3, 0.38);
    vec3 upper = mix(uBase, vec3(dot(uBase, vec3(0.2126, 0.7152, 0.0722))), 0.25) * 1.15;
    float bt = wp.y / 17.0 + 0.25 * noised(vec2(th * 3.0, wp.y / 70.0) + salt).x;
    float bi = floor(bt), bf = bt - bi;
    float bedT = 0.9 + 0.2 * hash12(vec2(bi, salt));
    float plane = 1.0 - smoothstep(0.0, 0.07, bf) * smoothstep(0.0, 0.07, 1.0 - bf);
    float joints = 30.0 + 24.0 * fract(salt * 0.618);
    float jv = fract(th / 6.2831853 * joints + 0.18 * noised(vec2(rel * 3.0, th * 2.0 + salt)).x + fract(salt * 0.37));
    float cleft = 1.0 - smoothstep(0.0, 0.045, min(jv, 1.0 - jv));
    vec3 stone = mix(lower, upper, contact) * bedT * (1.0 - 0.22 * plane * wallW) * (1.0 - 0.5 * cleft * wallW);
    col = mix(col, stone * (1.0 - texture2D(uHeight, g).b), gJebelW * rockW);
  }
  // scree on the moderate slopes below the rock
  col = mix(col, uScree, smoothstep(0.12, 0.24, slope) * (1.0 - rockW) * (1.0 - vegW) * 0.7);
  // snow above the snowline on the slopes that hold it
  // (no snow holds on a peak's steep faces)
  if (uChar3.x < 1.5) col = mix(col, uSnow, smoothstep(uChar3.x - 0.05, uChar3.x + 0.12, hT + 0.06 * n1) * (1.0 - smoothstep(0.3, 0.5, slope)) * (1.0 - 0.9 * peak * smoothstep(0.03, 0.12, slope)));
  col *= 1.0 + 0.08 * n1;
  // the sun with its cast shadows, the sky with its occlusion
  float ndl = max(0.0, dot(n, uSun));
  float fogL = (uFog.r + uFog.g + uFog.b) / 3.0;
  vec3 skyTint = 0.55 + 0.45 * uFog / max(1e-3, fogL);
  // the sun warm, the shade lit by the sky (cooler), a little light bounced up from the valleys — each term under the
  // live light over the day's it was tuned for (2026-10-08, the nightsky lane: relight; exactly 1 by day)
  vec3 sunC = uGains.y * 1.05 * ndl * light.r * vec3(1.06, 0.98, 0.86) * uSunScale;
  vec3 skyC = uGains.x * (0.62 + 0.38 * n.y) * light.g * skyTint * uSkyScale;
  vec3 bounce = uGains.x * 0.12 * (1.0 - n.y) * vec3(0.9, 0.85, 0.75) * uBounceScale;
  col *= sunC + skyC + bounce;
  return col;
}
void main() {
  float u = vUv.x, a = u * 6.2831853;
  float e = mix(uElev.x, uElev.y, vUv.y);
  float tanE = tan(e);
  // the march: grid rows near to far, the first whose elevation angle reaches e (the rows before it all fell short)
  float prevE = -2.0, prevV = 0.0, hitV = -1.0;
  for (int j = 0; j < 512; j++) {
    if (float(j) >= uGrid.y) break;
    float v = (float(j) + 0.5) / uGrid.y;
    float r = rowRadius(v);
    float h = texture2D(uHeight, vec2(u, v)).r;
    float ej = atan(h - uFrame.w, r);
    if (ej >= e) {
      float t = j == 0 ? 1.0 : clamp((e - prevE) / max(1e-6, ej - prevE), 0.0, 1.0);
      hitV = j == 0 ? v : mix(prevV, v, t);
      break;
    }
    prevE = ej; prevV = v;
  }
  if (hitV < 0.0) { gl_FragColor = vec4(0.0); return; }
  vec2 g = vec2(u, hitV);
  float rr = rowRadius(hitV);
  vec3 wp = vec3(cos(a) * rr, uFrame.w + tanE * rr, sin(a) * rr);
  vec3 n = gridNormal(g);
  // below the first row's elevation: the ground between the ring and the annulus (the shell's apron reads it from
  // below) — the ray's own meeting with that row's level, so the apron carries ground texture, not one streak per column
  float h0 = texture2D(uHeight, vec2(u, 0.5 / uGrid.y)).r;
  float apron = 0.0;
  if (hitV <= 0.5 / uGrid.y + 1e-5 && tanE < -1e-4 && h0 < uFrame.w) {
    // the first row's height smoothed round the compass (it carries the ring's outer heights, column by column)
    float hs = 0.0;
    for (int t = -4; t <= 4; t++) hs += texture2D(uHeight, vec2(u + float(t) * 3.0 / uGrid.x, 0.5 / uGrid.y)).r;
    h0 = hs / 9.0;
    rr = clamp((uFrame.w - h0) / -tanE, 300.0, uFrame.x);
    wp = vec3(cos(a) * rr, h0, sin(a) * rr);
    n = vec3(0.0, 1.0, 0.0);
    // the apron is seen at a grazing angle: one texel row spans hundreds of metres there, so its parcels, stands and
    // fine tones would stand as one streak per column (where a low ring shows it) — it keeps the broad tones only
    apron = 1.0;
  }
  // a jebel's walls (v3, gauntlet wave 50: "flat-coloured, near-rectangular blocks", the walls "one even pale tone with no
  // lit or shaded faces"): the grid's rows lie ~35 m apart at 5 km, and its normal across two of them smoothed a 60 m sheer
  // wall into a slope that took the sun from every side. The massif's own law gives the wall's normal at 4 m, so the face
  // toward the sun is lit and the face away from it in shade.
  gJebelW = 0.0;
  if (uJebel.x > 0.0 && apron < 0.5 && texture2D(uHeight, g).a > 0.01) {
    float e4 = 4.0;
    float hx = jebelField(wp.xz + vec2(e4, 0.0)), hz = jebelField(wp.xz + vec2(0.0, e4));
    float h0 = jebelField(wp.xz); // (last: the massif's globals are this point's own)
    gJebelW = smoothstep(2.0, 14.0, h0);
    n = normalize(mix(n, normalize(vec3(-(hx - h0) / e4, 1.0, -(hz - h0) / e4)), gJebelW));
  }
  // the texel's footprint on the ground along the ray (one strip row is 25/512 degrees): at a grazing angle it spans
  // hundreds of metres, and the parcels and the fine tones would alias into one streak per column (Saltmere's coast
  // where the ring is low) — they fade out over a 40-160 m footprint, the broad tones stay
  vec3 rayD = vec3(cos(e) * cos(a), sin(e), cos(e) * sin(a));
  float footprint = rr * ((uElev.y - uElev.x) / 512.0) / max(0.01, abs(dot(rayD, n)));
  // (the apron: its first row's light is one value per column — the near ridges' shadows across it — so it would streak;
  // it takes the open sky's)
  apron = max(apron, smoothstep(40.0, 160.0, footprint));
  // (a grazing reach's light too: its shadows and occlusion land a column apart as streaks — it takes a mild open sky)
  vec4 light = mix(texture2D(uLight, g), vec4(0.94, 0.9, 0.0, 1.0), apron);
  vec3 col = surfaceColour(g, wp, n, apron, light);
  float n1 = noised(wp.xz / 1900.0 + vec2(5.3, 1.7)).x * 0.7 + noised(wp.xz / 700.0 + vec2(-3.1, 8.2)).x * 0.3;
  float fogL = (uFog.r + uFog.g + uFog.b) / 3.0;
  vec3 skyTint = 0.55 + 0.45 * uFog / max(1e-3, fogL);
  vec4 edge = texture2D(uEdge, vec2(u, 0.5));
  // below the ring's own skyline from the eye the strip is hidden behind the ring — but a camera above the eye or off
  // the square's centre sees a band of it over the ring's outer rows, and there the strip grazes the near country, one
  // ground point per column (a band of vertical streaks over Saltmere's coast): it keeps one lit ground tone instead
  float hiddenW = 1.0 - smoothstep(atan(edge.a) - 0.012, atan(edge.a) - 0.002, e);
  // the law's in-scatter target for the column: the sky at the horizon, warm toward the sun, cool away from it
  vec2 sunH = uSun.xz / max(length(uSun.xz), 1e-4);
  float toward = 0.5 + 0.5 * (cos(a) * sunH.x + sin(a) * sunH.y);
  vec3 lawTarget = mix(uHazeAnti, uHazeToward, toward * toward);
  if (hiddenW > 0.001) {
    // (a re-march from a higher eye was tried — the country behind the shell point seen from 300 m — and banded column
    // by column on the ridges it grazed: the fill stays a lit ground tone, its woods and fields as broad patches round
    // the compass, receding into the air toward the skyline so it reads as land falling away, not a sheet)
    vec2 sp = vec2(cos(a), sin(a)) * uFrame.z;
    float patchN = noised(sp / 900.0 + vec2(2.3, -7.1)).x * 0.6 + noised(sp / 340.0 + vec2(-4.4, 1.9)).x * 0.4;
    // (its ground the character's snow where the far country is white to its lowest swale — an ice sheet, a negative
    // snowline: the fill stood as a band of the battlefield's ground tone over Whiteout's low ring, the follow-up ticket)
    float fillSnow = uChar3.x < 0.0 ? 1.0 : 0.0;
    vec3 flatC = mix(uBase, uSnow, fillSnow) * (uGains.y * 1.05 * max(0.0, uSun.y) * vec3(1.06, 0.98, 0.86) * uSunScale + uGains.x * 0.82 * skyTint * uSkyScale);
    vec3 fill = mix(flatC, flatC * uForest / max(vec3(1e-3), uBase) * 0.95, smoothstep(0.05, 0.45, patchN) * step(0.35, uChar3.y) * (1.0 - fillSnow));
    float recede = smoothstep(atan(edge.a) - 0.06, atan(edge.a), e);
    if (uAir.y > 0.5) {
      // (the fill law, a map's opt-in — Saltwind, gauntlet wave 32: "a second range rests on a uniform bright haze
      // stripe, lighter than the range above it"): the lowland's own cover, its scrub and woods in broad patches round
      // the compass, under the air over its own reach — the ground just behind the ring, under a kilometre past the
      // shell, nearer than the far country above it and no hazier — so the band reads as the country between the ring
      // and the range, never paler than the range (the law's air with the battlefield's sky published, else the bake's own)
      // (a bare country's lowland is its own ground: Redrock's sand plain under the jebels, v3b — the fog-tinted fill
      // stood as a peach band the massifs' feet dissolved into)
      float wooded = uTrees.z > 0.0 || uChar3.y >= 0.35 ? 1.0 : 0.0;
      vec3 cover = mix(flatC, flatC * uForest / max(vec3(1e-3), uBase) * 0.95, max(0.5 + 0.4 * smoothstep(0.05, 0.45, patchN), 0.9 * uTrees.z) * (1.0 - fillSnow) * wooded);
      if (uHaze.w > 0.5) {
        float fillLayer = hazeLayerMean(max(uFrame.w - uHaze.z, 0.0) * uHaze.y, max(60.0 - uHaze.z, 0.0) * uHaze.y);
        vec3 TF = hazeTransmittance(uHaze.x * uAir.x, 800.0 * recede, fillLayer, uHazeChroma);
        fill = cover * TF + lawTarget * (1.0 - TF);
      } else {
        fill = mix(cover, uFog * 0.95, (1.0 - exp(-800.0 * recede / 13000.0)) * (1.0 - uAirless));
      }
    } else {
      fill = mix(fill, uFog * 1.05, (0.25 + 0.35 * recede) * (1.0 - uAirless));
    }
    // (not over a jebel's wall: the march past the ring meets the massif's own lower wall there, not grazing ground —
    // painted with the fill, the near massifs stood on a flat band of it from the elevated views, v3b)
    col = mix(col, fill, hiddenW * 0.95 * (1.0 - gJebelW));
  }
  // the sea sectors: the open water is the game's own (the sea apron, 4 km out, and the sky past it) — the strip leaves
  // it open, as the round-72 far range did (painted, it stood on the shell over the real water as a pale band, a wedge from
  // a camera off the centre); the ground the ring hides in a sea sector too (from the eye the ring there is the water)
  float sea = edge.g * step(wp.y, edge.b + 0.5);
  col = mix(col, uFog * 0.82, sea);
  // a channel coast's far reach (uShore.x > 0): past the sea apron the game draws no water, and the far shore stood over a
  // flat white stripe of open sky from the elevated views (gauntlet wave 24, Saltwind's establishing "a second, taller range
  // of sharp peaks floats above a flat white haze stripe"): the strip paints the channel past the apron as water, so the
  // far ridge sits on it; the near reach stays the game's own sea
  float farWater = uShore.x > 0.0 ? sea * smoothstep(${3946 .toFixed(1)}, ${4146 .toFixed(1)}, rr) : 0.0;
  // (toward the far shore the channel takes the mountains' reflection, darker — wave 32: "the water darker toward the
  // shore rather than haze-bright": the grid 600 m further out along the column is the far shore's land)
  float shoreAhead = smoothstep(0.0, 25.0, texture2D(uHeight, vec2(u, log((rr + 600.0) / uFrame.x) / log(uFrame.y / uFrame.x))).r - edge.b);
  col = mix(col, uFog * vec3(0.55, 0.62, 0.66) * (1.0 - 0.45 * shoreAhead), farWater);
  float open = max(smoothstep(0.02, 0.2, sea) * (1.0 - farWater), hiddenW * smoothstep(0.3, 0.7, edge.g));
  // the air past the shell. With the battlefield's sky published, the shared haze law (hazeLaw.ts; the coordinator,
  // 2026-10-03: "read it from hazeLaw rather than your own constants, so near and far stay consistent"): the aerial pass
  // hazes the shell's own depth, the bake the rest of the path to the far country — the same σ, the layer's density
  // between the eye and the point, the per-channel extinction, the same target. Without it the bake's own air (gauntlet
  // wave 6, "a flat, hazy, nearly featureless silhouette": a 13 km e-fold, a step under the fog's tone).
  if (uHaze.w > 0.5) {
    vec3 target = lawTarget;
    float layer = hazeLayerMean(max(uFrame.w - uHaze.z, 0.0) * uHaze.y, max(wp.y - uHaze.z, 0.0) * uHaze.y);
    vec3 T = hazeTransmittance(uHaze.x * uAir.x, max(0.0, rr - uFrame.z), layer, uHazeChroma);
    col = col * T + target * (1.0 - T);
  } else {
    col = mix(col, uFog * 0.95, (1.0 - exp(-max(0.0, rr - uFrame.z) / 13000.0)) * (1.0 - uAirless));
  }
  // into the cloud: a soft, broken fade over the deck's lowest 140 m
  float alpha = (1.0 - smoothstep(uChar4.y - 140.0, uChar4.y + 20.0, wp.y + 60.0 * noised(wp.xz / 260.0 + vec2(4.4, -2.9)).x)) * (1.0 - open);
  // premultiplied (paired capture d6: the skylines carried a dark dotted outline — the shell's filtered, mipmapped samples
  // at the edge averaged the land with the sky texels' black; the shell divides it back out)
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)) * alpha, alpha);
}
`,Ar=jr(kr);function jr(e){let t=[[`vec3 sunC = uGains.y * 1.05 * ndl * light.r * vec3(1.06, 0.98, 0.86) * uSunScale;`,`vec3 sunC = uGains.y * 1.05 * ndl * light.r * vec3(1.06, 0.98, 0.86) * uSunScale * gSunScale;`],[`(uGains.y * 1.05 * max(0.0, uSun.y) * vec3(1.06, 0.98, 0.86) * uSunScale + uGains.x * 0.82 * skyTint * uSkyScale)`,`(uGains.y * 1.05 * max(0.0, uSun.y) * vec3(1.06, 0.98, 0.86) * uSunScale * gSunScale + uGains.x * 0.82 * skyTint * uSkyScale)`],[`void main() {`,`vec4 stripTexel() {`],[`if (hitV < 0.0) { gl_FragColor = vec4(0.0); return; }`,`if (hitV < 0.0) { gRR = 0.0; return vec4(0.0); }`],[`gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)) * alpha, alpha);`,`gRR = rr; return vec4(clamp(col, 0.0, 1.0), alpha);`]],n=e;for(let[e,r]of t){if(n.split(e).length!==2)return null;n=n.replace(e,r)}let r=n.indexOf("${NOISE_GLSL}")>=0?null:n.indexOf(`float fallStreak(`);return r===null||r<0?null:(n=`${n.slice(0,r)}float gSunScale = 1.0;\nfloat gRR = 0.0;\n${n.slice(r)}`,`${n}
void main() {
  gSunScale = 1.0;
  vec4 full = stripTexel();
  float rr = gRR;
  gSunScale = 0.0;
  vec4 dark = stripTexel();
  float la = dot(full.rgb, vec3(0.2126, 0.7152, 0.0722)), lb = dot(dark.rgb, vec3(0.2126, 0.7152, 0.0722));
  float share = la > 1e-5 ? clamp(1.0 - lb / la, 0.0, 1.0) : 0.0;
  gl_FragColor = vec4(vec3(rr / 10000.0, share, 1.0) * full.a, 1.0);
}
`)}new c,Object.freeze({vertex:`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,height:Er,light:Or,strip:kr,skyline:`
precision highp float;
varying vec2 vUv;
uniform sampler2D uStrip;
uniform float uRows;
void main() {
  vec4 found = vec4(0.0, 0.0, 0.0, -1.0);
  for (int j = 0; j < 4096; j++) {
    if (float(j) >= uRows) break;
    float v = (uRows - float(j) - 0.5) / uRows;
    vec4 c = textureLod(uStrip, vec2(vUv.x, v), 0.0);
    if (c.a >= 0.5) { found = vec4(c.rgb / c.a, v); break; }
  }
  gl_FragColor = found;
}
`,skylineBlur:`
precision highp float;
varying vec2 vUv;
uniform sampler2D uSkyline;
uniform float uColumns;
void main() {
  vec4 own = textureLod(uSkyline, vec2(vUv.x, 0.5), 0.0);
  float stride = vUv.y < 0.5 ? 1.0 : 16.0;
  vec3 sum = vec3(0.0);
  float n = 0.0;
  for (int k = -64; k <= 64; k++) {
    vec4 c = textureLod(uSkyline, vec2(vUv.x + float(k) * stride / uColumns, 0.5), 0.0);
    if (c.a >= 0.0) { sum += c.rgb; n += 1.0; }
  }
  gl_FragColor = vec4(n > 0.0 ? sum / n : own.rgb, own.a);
}
`,stripAux:Ar??``});function Mr(e,t,n,r,i){let a=e.boundary>2.5,o=e.sample(),s=v(e.heading),c=y(e.heading),l=-c,u=s,d=(t+n)*Math.SQRT2+20,f=/* @__PURE__ */ new Set,p=(e,t)=>(Math.floor(e/6)+4096)*8192+(Math.floor(t/6)+4096),m=(e,i)=>{let a=Math.max(Math.abs(e),Math.abs(i))-t;return a>=20&&a<=n&&r(e,i)},h=(t,n)=>(e.at(t,n,o),o.active>0?a?o.edgeM<1:o.hedge>.5:!1),g=(e,t,n,r)=>{let i=NaN,a=NaN;for(let o=-5;o<=5;o+=.5)if(h(e+n*o,t+r*o))Number.isNaN(i)&&(i=o),a=o;else if(!Number.isNaN(i))break;if(Number.isNaN(i))return null;let o=(i+a)*.5;return[e+n*o,t+r*o]},_=[],b=[[s,c,l,u,e.blockV/3]];a&&b.push([l,u,s,c,e.blockU/3]);for(let[e,t,n,r,i]of b){let a=Math.max(10,i);for(let i=-d;i<=d;i+=a){let a=!1;for(let o=-d;o<=d;o+=3){let s=n*i+e*o,c=r*i+t*o;if(!m(s,c)){a=!1;continue}let l=h(s,c);if(l&&!a&&!f.has(p(s,c))){let i=g(s,c,e,t);if(i){let a=x(i,n,r,e,t);a.xs.length>=2&&_.push(a)}}a=l}}}return _;function x(e,t,n,r,a){let o=[],s=[e];for(let i of[1,-1]){let c=i>0?s:o,[l,u]=e;for(let e=0;e<400;e++){let e=g(l+t*8*i,u+n*8*i,r,a);if(!e||!m(e[0],e[1]))break;let o=p(e[0],e[1]);if(f.has(o))break;f.add(o),c.push(e),[l,u]=e}}f.add(p(e[0],e[1]));let c=o.reverse().concat(s);return{xs:c.map(e=>e[0]),zs:c.map(e=>e[1]),w:c.map(e=>i(e[0],e[1]))}}}const Nr=(()=>{let e=40/82,t=e*e*(3-2*e);return t*t})(),Pr={temperate:[.32,.25],steppe:[.13,.1],polder:[.55,.08]},Fr=.42,Ir={a:0,b:0};function Lr(e){let t=y(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}const Rr=Object.freeze({pasture:[.86,1.12,.62,.5],wheat:[3.85,2.78,1.12,1],barley:[3.72,3.13,1.59,1],green:[1.13,1.77,.45,1],plough:[.66,.45,.28,1],stubble:[3.41,2.83,1.76,1],sunflower:[.66,.93,.33,1],rapeseed:[3.2,2.9,.55,1]}),zr=Object.freeze({steppe:[[`pasture`,.16],[`wheat`,.27],[`barley`,.11],[`green`,.14],[`plough`,.15],[`stubble`,.11],[`sunflower`,.06]],temperate:[[`pasture`,.22],[`wheat`,.21],[`barley`,.13],[`green`,.15],[`plough`,.15],[`stubble`,.1],[`sunflower`,.04]],polder:[[`pasture`,.46],[`wheat`,.1],[`barley`,.06],[`green`,.14],[`plough`,.12],[`stubble`,.07],[`rapeseed`,.05]]});function Br(e,t){let n=zr[e]??zr.temperate,r=0;for(let[e,i]of n)if(r+=i,t<r)return Rr[e];return Rr[n[n.length-1][0]]}const Vr={rolling:{enclosure:.42,hillHeight:1.9,reachM:260,rimFloor:.22,wavelengthM:560,ridged:.2,terrace:0,forest:.34,hedgerows:.7,fields:.6,crops:`temperate`,farms:10,buildings:`temperate`,erosion:.3},escarpment:{enclosure:.5,hillHeight:2,reachM:240,rimFloor:.25,wavelengthM:540,ridged:.35,terrace:.25,forest:.3,hedgerows:.45,fields:.45,crops:`temperate`,farms:6,buildings:`temperate`,erosion:.34},alpine:{enclosure:.7,hillHeight:2.3,reachM:220,rimFloor:.35,wavelengthM:520,ridged:.6,terrace:0,forest:.42,hedgerows:.15,fields:.15,crops:`temperate`,farms:4,buildings:`alpine`,erosion:.4},mesa:{enclosure:.55,hillHeight:1.9,reachM:240,rimFloor:.3,wavelengthM:560,ridged:.3,terrace:.85,forest:.06,hedgerows:0,fields:0,crops:`temperate`,farms:2,buildings:`arid`,erosion:.2}},Hr={verdant:{forest:.36,hedgerows:.85,fields:.75,farms:12},desert:{forest:.03,enclosure:.5,hedgerows:0,fields:0,farms:4,buildings:`arid`},winter:{forest:.44,hedgerows:.2,fields:.1,farms:6,buildings:`winter`},urban:{forest:.28,hedgerows:.5,fields:.45,farms:14},coastal:{forest:.24,enclosure:.36,hedgerows:.55,fields:.5,farms:9},autumn:{forest:.42,enclosure:.5,hedgerows:.9,fields:.8,farms:12},steppe:{enclosure:.12,hillHeight:1.25,reachM:340,rimFloor:.18,wavelengthM:760,forest:.07,hedgerows:.55,fields:.85,crops:`steppe`,farms:10,buildings:`steppe`},railyard:{forest:.22,hedgerows:.55,fields:.6,farms:9},frontier:{forest:.36,enclosure:.5,hedgerows:.6,fields:.6,farms:10},fjord:{forest:.42,fields:.1,farms:5,buildings:`nordic`},delta:{enclosure:.08,hillHeight:.6,reachM:360,rimFloor:.15,wavelengthM:700,forest:.26,hedgerows:.35,fields:.55,crops:`polder`,farms:10,buildings:`tropical`,erosion:0},monsoon:{forest:.6,fields:.25,farms:6,buildings:`tropical`},alpine:{forest:.32,fields:.05},caldera:{forest:.06,terrace:.55,ridged:.45,hedgerows:0,fields:0,farms:1,farmBuildings:!1},foundry:{forest:.2,hedgerows:.55,fields:.55,farms:8},ruinspires:{forest:.1,hedgerows:.2,fields:.1,farms:3,farmBuildings:!1},blackglass:{forest:.1,hedgerows:.2,fields:.1,farms:2,buildings:`nordic`,farmBuildings:!1},titan_gorge:{forest:.02,hedgerows:0,farms:1,farmBuildings:!1},skybridge:{forest:.05,hedgerows:0,farms:1,farmBuildings:!1},polders:{enclosure:.04,hillHeight:.35,reachM:420,rimFloor:.12,wavelengthM:820,forest:.12,hedgerows:.55,fields:.8,crops:`polder`,farms:12,buildings:`polder`,erosion:0},copper_mesa:{forest:.03,hedgerows:0,farms:2,farmBuildings:!1},airfield:{enclosure:.18,hillHeight:1.2,reachM:360,rimFloor:.18,wavelengthM:700,forest:.62,hedgerows:.12,fields:.3,crops:`steppe`,farms:5,buildings:`steppe`},oasis:{enclosure:.32,hillHeight:1.3,forest:.02,hedgerows:0,fields:0,farms:4,buildings:`arid`},whiteout:{forest:0,ridged:.4,hedgerows:0,fields:0,farms:0},orchard:{forest:.4,hedgerows:.75,fields:.65,farms:12},longleaf:{forest:.62,hedgerows:.2,fields:.15,farms:6},mangrove:{enclosure:.04,hillHeight:.35,reachM:420,rimFloor:.12,wavelengthM:820,forest:.42,hedgerows:0,fields:0,farms:6,buildings:`tropical`,erosion:0},saltwind:{forest:.14,terrace:.35,hedgerows:.35,fields:.3,crops:`steppe`,farms:7,buildings:`steppe`},reservoir:{forest:.5,fields:.15,farms:6},mars:{forest:0,hedgerows:0,fields:0,farms:0},moon:{forest:0,hillHeight:1.6,hedgerows:0,fields:0,farms:0},cliffbridge:{forest:.36,hedgerows:.7,fields:.65,farms:9}};function Ur(e,t,n){return{...Vr[e??`rolling`]??Vr.rolling,...n?Hr[n]??{}:{},...t??{}}}function Wr(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Gr(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Kr(e,t,n,r=[],i=null){let a=new ze({random:Gr((e^11582949)>>>0)}),{enclosure:o,hillHeight:s,reachM:c,rimFloor:l,wavelengthM:u,ridged:d,terrace:f}=n,m=n.erosion>0&&!n.classic?Ye((e^58381)>>>0,{baseWavelengthM:620,gullyWavelengthM:180,gullyOctaves:2,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.5,concavity:1.1,contrast:n.erosion,smoothM:0},[560,1500]):null,h=1/Math.max(120,u),_=n.openArcs?.length?n.openArcs:null;function b(e,t){if(!_)return 0;let n=(g(e,t)*180/Math.PI+360)%360,r=0;for(let[e,t]of _){let i=((t-e)%360+360)%360,a=((n-e)%360+360)%360,o=a<=i?Math.min(a,i-a):-Math.min(a-i,360-a);r=Math.max(r,Wr(-6,8,o))}return r}let x=(Math.max(0,Math.min(1,o))*2-1)*.75,S=NaN,C=NaN,w=0;function T(e,t){return e===S&&t===C||(S=e,C=t,w=D(e,t)),w}function E(e,t,n,r){let i=r;if(t<e.minX-i||t>e.maxX+i||n<e.minZ-i||n>e.maxZ+i)return i;for(let r=0;r+1<e.xs.length;r++){let a=e.xs[r],o=e.zs[r],s=e.xs[r+1]-a,c=e.zs[r+1]-o,l=Math.max(0,Math.min(1,((t-a)*s+(n-o)*c)/(s*s+c*c))),u=p(t-a-s*l,n-o-c*l);u<i&&(i=u)}return i}function D(e,t){let n=190;for(let i=0;i<r.length;i++)n=E(r[i],e,t,n);return 1-Wr(70,190,n)}let O=r.filter(e=>(e.holdM??0)>0);function k(e,t){let n=0;for(let r=0;r<O.length;r++){let i=O[r],a=E(i,e,t,300);a<300&&(n=Math.max(n,i.holdM*(1-Wr(90,300,a))))}return n}let A=NaN,j=NaN,M=0;function N(e,t){return e===A&&t===j||(A=e,j=t,M=P(e,t)),M}function P(e,t){let n=Wr(-.55,.55,a.noise(e*82e-5+17.3,t*82e-5-41.9)*.8+a.noise(e*.0019-5.1,t*.0019+23.7)*.25+x);return r.length&&(n*=1-.9*T(e,t)),_&&(n*=1-b(e,t)),n}function F(e,t){return Wr(330,450,Math.min(Math.abs(e),Math.abs(t)))}function I(e,t,n){let r=_?l+(Math.min(l,.12)-l)*b(e,t):l,i=r+(1-r)*n;return Nr*i*(1-.55*F(e,t))}let L=NaN,R=NaN,ee=0;function te(e,t){return e===L&&t===R||(L=e,R=t,ee=z(e,t)),ee}function z(e,t){let n=e+a.noise(e*.0024+3.7,t*.0024-8.1)*90,r=t+a.noise(e*.0024-12.2,t*.0024+6.4)*90,i=n*h,o=r*h,s=a.noise(i+51.3,o-7.7),c=a.noise(i*2.07-13.1,o*2.07+29.5),l=a.noise(i*4.31+7.9,o*4.31-61.2),u=Wr(-.55,.85,(s*(1-d)+((1-Math.abs(s))*2-1.15)*d)*.62+c*.27+l*.11);if(f<=0)return u;let p=u*3+l*.18,m=Math.floor(p),g=p-m;return u+(Math.max(0,Math.min(1,(m+Wr(.4,.6,g))/3))-u)*f}function B(e,t,n,i){let o=I(e,t,i),l=te(e,t);r.length&&(l*=1-.65*T(e,t));let u=a.noise(e*.0031+91.1,t*.0031-33.3)*55,d=n-470+u,f=c*(1.3-.7*i),p=1+1.1*Wr(f,f+520,d),h=s*(.12+.88*l)*(.5+.5*i)*p;if(_&&(h*=1-.9*b(e,t)),m){let r=Wr(20,120,n-512);r>0&&(h*=1+(m.multiplier(e,t)-1)*r)}let g=Wr(-25,f,d);return o+(h-o)*g}let V=i?i.sample():{active:0,hedge:0,edgeM:1e9,boundary:0},H=Gr((e^15851989)>>>0),ne=(H()<.5?-1:1)*(.12+.24*H()),re=i?i.heading:ne,ie=v(re),U=y(re),ae=Pr[n.crops]??Pr.temperate,oe=NaN,se=NaN,ce=0,W=0;function le(e,t){if(e!==oe||t!==se){let n=e*ie+t*U,r=t*ie-e*U;ce=(n+22*a.noise(e*.0011+5.1,t*.0011-3.7))/46,W=(r+22*a.noise(e*.0011-8.2,t*.0011+6.6))/46,oe=e,se=t}return Ir.a=ce,Ir.b=W,Ir}let ue=(e,t)=>Lr(e*1.618+t*311.7+.5),de=1024,G=2049,fe=[new Uint8Array(G),new Uint8Array(G)];for(let e=0;e<2;e++)for(let t=0;t<G;t++){let n=ue(t-de,e);fe[e][t]=+(n<ae[e])|(n<ae[e]*Fr?2:0)}let pe=(e,t,n)=>{let r=e+de;return r>=0&&r<G?(fe[t][r]&n)!==0:ue(e,t)<ae[t]*(n===2?Fr:1)},me=(e,t)=>pe(e,t,1),he=(e,t)=>pe(e,t,2);function ge(e,t){let n=Math.floor(e);for(let e=0;e<64&&!me(n,t);e++)n--;return n}function _e(e,t){let{a:n,b:r}=le(e,t),i=0;for(let e=0;e<2;e++){let t=e?r:n,a=Math.round(t);if(!me(a,e))continue;let o=Math.abs(t-a)*46;if(o>=5)continue;let s=ge(e?n:r,1-e);Lr(a*3.7+s*11.3+e*5.9)>.8||(i=Math.max(i,1-Wr(2,5,o)))}return i}function ve(e,t){return a.noise(e*.0024-33.1,t*.0024+57.9)*.62+a.noise(e*.0062+12.4,t*.0062-8.8)*.3+a.noise(e*.019-2.2,t*.019+4.6)*.08+(te(e,t)-.5)*.35}let ye=(()=>{let e=Math.max(0,Math.min(1,n.forest));if(e<=0)return 1/0;if(e>=1)return-1/0;let t=[];for(let e=20;e<=400;e+=40)for(let n=0;n<236;n++){let r=n/236*4,i=Math.floor(r),a=r-i,o=-512-e+a*(1024+2*e),s=512+e,c=i===0?o:i===1?s:i===2?-o:-s,l=i===0?s:i===1?-o:i===2?-s:o;t.push(ve(c,l))}return t.sort((e,t)=>e-t),t[Math.min(t.length-1,Math.floor((1-e)*t.length))]})(),be=NaN,K=NaN,q=0;function xe(e,t){return e===be&&t===K||(q=Ce(e,t),be=e,K=t),q}let Se=/* @__PURE__ */ new Map;function Ce(e,t){if(!Number.isFinite(ye))return+(ye<0);if(n.fields<=0||i){let n=Math.max(Math.abs(e),Math.abs(t))-512,r=ye+.18*(1-Wr(30,160,n))+.08*(1-Wr(160,320,n));return Wr(r-.025,r+.025,ve(e,t))}let{a:r,b:a}=le(e,t),o=ge(r,0),s=ge(a,1),c=(o+4096)*8192+(s+4096),l=Se.get(c);l===void 0&&(l=we(o,s),Se.set(c,l));let u=Math.max(Math.abs(e),Math.abs(t))-512,d=ye+.06+.3*(1-Wr(40,190,u))+.12*(1-Wr(190,380,u));return Math.max(l,Wr(d,d+.05,ve(e,t)))}function we(e,t){let n=e+1,r=t+1;for(let e=0;e<64&&!me(n,0);e++)n++;for(let e=0;e<64&&!me(r,1);e++)r++;let i=(e+n)*.5*46,a=(t+r)*.5*46,o=i*ie-a*U,s=i*U+a*ie,c=(e,t)=>{let n=Math.max(Math.abs(e),Math.abs(t))-512;return .3*(1-Wr(40,190,n))+.12*(1-Wr(190,380,n))},l=1/0;for(let[i,a]of[[e,t],[n,t],[n,r],[e,r]]){let e=i*46,t=a*46;l=Math.min(l,Math.max(Math.abs(e*ie-t*U),Math.abs(e*U+t*ie))-512)}return+(l>70&&ve(o,s)>ye+c(o,s))}if(n.classic){let e=e=>{let n=Wr(430,512,e);return n*n*t};return{settings:n,fieldAngle:0,liftAt:(t,n,r)=>e(r),rimFactorAt:()=>1,handOverAt:(e,t)=>1-Wr(140,460,Math.max(Math.abs(e),Math.abs(t))-512),woodsAt:()=>0,hedgeAt:()=>0,traceHedgeLines:()=>[],parcelTintAt:(e,t,n)=>(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n),trackAt:(e,t,n)=>(n[0]=0,n[1]=0,n[2]=0,n[3]=0,n)}}return{settings:n,fieldAngle:re,hedgeAt(e,t){if(i){let n=Wr(25,110,Math.max(Math.abs(e),Math.abs(t))-512);return n<=0?0:(i.at(e,t,V),V.active>0?V.hedge*n*(1-xe(e,t)):0)}if(n.hedgerows<=0)return 0;let r=Wr(25,110,Math.max(Math.abs(e),Math.abs(t))-512);if(r<=0)return 0;let o=_e(e,t);return o<=0?0:o*Wr(-.3,0,a.noise(e*.017+3.3,t*.017-7.1))*r*n.hedgerows},traceHedgeLines(e,t){if(i)return Mr(i,512,i.boundary>2.5?Math.min(e,260):e,t??(()=>!0),(e,t)=>Wr(25,110,Math.max(Math.abs(e),Math.abs(t))-512)*(1-xe(e,t)));let r=[];if(n.hedgerows<=0)return r;let o=(512+e)*Math.SQRT2+40,s=Math.ceil(o/46)+2;for(let i=0;i<2;i++)for(let c=-s;c<=s;c++){if(!me(c,i))continue;let s=null,l=()=>{s&&s.xs.length>=2&&r.push(s),s=null};for(let r=-o;r<=o;r+=8){let o=c*46,u=0,d=0,f=()=>{i===0?(u=o*ie-r*U,d=o*U+r*ie):(u=r*ie-o*U,d=r*U+o*ie)};f();let p=Math.max(Math.abs(u),Math.abs(d))-512;if(p<-10||p>e+40){l();continue}for(let e=0;e<3;e++){let e=le(u,d);o-=((i?e.b:e.a)-c)*46,f()}let m=Math.max(Math.abs(u),Math.abs(d))-512;if(m<20||m>e||t&&!t(u,d)){l();continue}let h=le(u,d),g=ge(i?h.a:h.b,1-i),_=0;Lr(c*3.7+g*11.3+i*5.9)<=.8&&(_=Wr(-.3,0,a.noise(u*.017+3.3,d*.017-7.1))*Wr(25,110,m)*Math.min(1,n.hedgerows*1.25),_>0&&(_*=1-xe(u,d))),s||={xs:[],zs:[],w:[]},s.xs.push(u),s.zs.push(d),s.w.push(_)}l()}return r},trackAt(e,t,r){if(r[0]=0,r[1]=0,r[2]=0,r[3]=0,n.fields<=0||i)return r;let a=Wr(20,80,Math.max(Math.abs(e),Math.abs(t))-512)*(1-.6*xe(e,t))*Math.min(1,n.fields*1.5);if(a<=.02)return r;let{a:o,b:s}=le(e,t),c=o,l=s,u=le(e+3,t).a,d=Ir.b,f=le(e,t+3).a,m=Ir.b,h=[3/Math.max(1e-6,p(u-c,f-c)),3/Math.max(1e-6,p(d-l,m-l))];for(let e=0;e<2;e++){let t=e?l:c,n=e?c:l,i=Math.round(t),o=NaN;for(let t=0;t<48&&Number.isNaN(o);t++)he(i+t,e)?o=i+t:t>0&&he(i-t,e)&&(o=i-t);let s=999;!Number.isNaN(o)&&Lr(o*2.3+Math.floor(n/7)*17.9+e*3.3)<.7&&(s=Math.max(-999,Math.min(999,((t-o)*h[e]-4)/a))),r[e*2]=s+1e3,r[e*2+1]=Number.isNaN(o)?0:o}return r},parcelTintAt(e,t,r){if(r[0]=0,r[1]=0,r[2]=0,r[3]=1,i)return r[3]=1-(1-xe(e,t))*(1-.7*Wr(.62,.92,te(e,t))),r;if(n.fields<=0)return r;let a=Wr(0,40,Math.max(Math.abs(e),Math.abs(t))-512);if(a<=0)return r;let o=Math.min(1,n.fields*1.25)*a*(1-xe(e,t))*(1-.7*Wr(.62,.92,te(e,t)));if(o<=.002)return r;let{a:s,b:c}=le(e,t),l=ge(s,0)*7919+ge(c,1)*104729,u=Br(n.crops,Lr(l)),d=u[3]<1,f=(d?.78:.9)+(d?.44:.2)*Lr(l+31),p=o*u[3];return r[0]=u[0]*f*p,r[1]=u[1]*f*p,r[2]=u[2]*f*p,r[3]=1-p,r},woodsAt:xe,liftAt(e,n,r){if(r<=430)return 0;let i=N(e,n),a=I(e,n,i)/Nr,o=Wr(430,512,r),s=o*o*a,c=s;if(r>470){let t=Wr(470,510,r);c=s+(B(e,n,r,i)-s)*t}return c*t},rimFactorAt(e,t){return I(e,t,N(e,t))/Nr},handOverAt(e,t){return 1-Wr(330,820,Math.max(Math.abs(e),Math.abs(t))-512+a.noise(e*.0019-71.7,t*.0019+14.9)*110-(O.length?k(e,t):0))}}}`${.12.toFixed(4)}`;var qr=class{pos=[];nor=[];uv=[];poly(e){if(e.length<3)return;let[t,n,r]=e,i=(n[1]-t[1])*(r[2]-t[2])-(n[2]-t[2])*(r[1]-t[1]),a=(n[2]-t[2])*(r[0]-t[0])-(n[0]-t[0])*(r[2]-t[2]),o=(n[0]-t[0])*(r[1]-t[1])-(n[1]-t[1])*(r[0]-t[0]),s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=Math.abs(i),l=Math.abs(a),u=Math.abs(o),d=e=>c>=l&&c>=u?[e[2]+.5,e[1]+.5]:l>=u?[e[0]+.5,e[2]+.5]:[e[0]+.5,e[1]+.5];for(let t=1;t+1<e.length;t++)for(let n of[e[0],e[t],e[t+1]]){this.pos.push(n[0],n[1],n[2]),this.nor.push(i,a,o);let[e,t]=d(n);this.uv.push(e*.5,t*.5)}}hexa(e){let t=t=>this.poly(t.map(t=>e[t]));t([0,3,2,1]),t([4,5,6,7]),t([0,1,5,4]),t([3,7,6,2]),t([0,4,7,3]),t([1,2,6,5])}prism(e,t,n){let r=e.length;this.poly(e.map(([e,t])=>[e,n,t]).reverse()),this.poly(e.map(([e,n])=>[e,t,n]));for(let i=0;i<r;i++){let[a,o]=e[i],[s,c]=e[(i+1)%r];this.poly([[a,t,o],[s,t,c],[s,n,c],[a,n,o]])}}geometry(){let n=new t;return n.setAttribute(`position`,new e(this.pos,3)),n.setAttribute(`normal`,new e(this.nor,3)),n.setAttribute(`uv`,new e(this.uv,2)),n.setAttribute(`color`,new e(Array(this.pos.length).fill(1),3)),n.computeBoundingSphere(),n}};function Jr(e,t){let n=[];for(let r of[-.5,.5])for(let[i,a]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])n.push([i*(1-e()*t),a*(1-e()*t),r*(1-e()*t)]);return n}function Yr(e,t,n){let r=[],i=e()*Math.PI*2;for(let a=0;a<t;a++){let o=i+a/t*Math.PI*2,s=.5*(1-e()*n);r.push([Math.cos(o)*s,Math.sin(o)*s])}return r}function Xr(e,t,n){let r=(e,r,i)=>[e*(1-t()*n),r*(1-t()*n),i*(1-t()*n)],i=r(.5,0,0),a=r(-.5,0,0),o=r(0,.5,0),s=r(0,-.5,0),c=r(0,0,.5),l=r(0,0,-.5);e.poly([i,o,c]),e.poly([o,a,c]),e.poly([a,s,c]),e.poly([s,i,c]),e.poly([o,i,l]),e.poly([a,o,l]),e.poly([s,a,l]),e.poly([i,s,l])}function Zr(e,t,n){let r=new qr;for(let e=0;e<t*7;e++)n();switch(e){case`brick`:case`block`:case`slate`:r.hexa(Jr(n,e===`brick`?.12:e===`slate`?.08:.2));break;case`chunk`:r.hexa(Jr(n,.45));break;case`stone`:case`clod`:Xr(r,n,e===`clod`?.45:.3);break;case`plate`:case`sheet`:r.prism(Yr(n,6,e===`plate`?.4:.15),-.5,.5);break;case`shard`:{let e=Yr(n,3,.3);r.prism(e,-.5,.5);break}case`splinter`:{let e=.5,t=.5,i=[[-.5,0,-.5],[e,0,-.5],[e,0,t],[-.5,0,t]],a=[(n()-.5)*.4,.5,(n()-.5)*.4],o=[(n()-.5)*.4,-.5,(n()-.5)*.4];for(let e=0;e<4;e++){let t=i[e],n=i[(e+1)%4];r.poly([t,n,a]),r.poly([n,t,o])}break}case`beam`:{let e=.5,t=.5;r.poly([[-.5,-.5,t],[.5,-.5,t],[.5,e,t],[-.5,e,t]]),r.poly([[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,e,-.5],[.5,e,-.5]]),r.poly([[-.5,e,t],[.5,e,t],[.5,e,-.5],[-.5,e,-.5]]),r.poly([[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,t],[-.5,-.5,t]]);for(let i of[-1,1]){let a=i*.5,o=[i*(.6+.25*n()),(n()-.5)*.5,(n()-.5)*.5],s=[[a,-.5,-.5],[a,e,-.5],[a,e,t],[a,-.5,t]];for(let e=0;e<4;e++){let t=s[e],n=s[(e+1)%4];r.poly(i>0?[t,n,o]:[n,t,o])}}break}case`tile`:{let e=.5;for(let t=0;t<4;t++){let n=-.5+t/4,i=-.5+(t+1)/4,a=Math.cos(n*Math.PI)*.3-.15,o=Math.cos(i*Math.PI)*.3-.15;r.poly([[n,a+e*.4,-.5],[n,a+e*.4,.5],[i,o+e*.4,.5],[i,o+e*.4,-.5]]),r.poly([[i,o-e*.4,-.5],[i,o-e*.4,.5],[n,a-e*.4,.5],[n,a-e*.4,-.5]])}break}case`straw`:case`rebar`:{let t=e===`straw`?6:5,n=[];for(let e=0;e<t;e++)n.push([Math.cos(e/t*Math.PI*2)*.5,Math.sin(e/t*Math.PI*2)*.5]);r.prism(n,-.5,.5);break}}return r.geometry()}function Qr(e){let t=e.mesh;return{mesh:{begin:(e,n)=>n!==`room`&&t.begin(e,n),vertex:(e,n,r,i,a,o,s,c,l,u,d)=>t.vertex(e,n,r,i,a,o,s,c,l,u,d),triangle:(e,n,r)=>t.triangle(e,n,r),end:()=>t.end(),get vertices(){return t.vertices},get capacity(){return t.capacity}},pieces:e.pieces}}function $r(e){return e.kitPlan?.damage?.ruin??null}function ei(e,t){let n=e.top.length,r=Math.max(0,Math.min(n-1,(t+e.hl)/(2*e.hl)*n-.5)),i=Math.floor(r),a=Math.min(n-1,i+1),o=r-i;return e.top[i]*(1-o)+e.top[a]*o}function ti(e,t){let n=Math.max(...t.top),r=t.c[1],i=e.storeys[0].faces[0].layers.map(n=>({...n,bucket:n.bucket===e.storeys[0].faces[0].bucket?t.bucket:n.bucket,thicknessM:Math.max(.1,Math.min(n.thicknessM,2*t.ht))})),a=e=>[-e[0],-e[1],-e[2]],o=(e,n)=>[t.c[0]+t.out[0]*e*t.ht+t.along[0]*n,r,t.c[2]+t.out[2]*e*t.ht+t.along[2]*n],s=[{name:`front`,u:a(t.along),out:t.out,width:2*t.hl,origin:o(1,0)},{name:`right`,u:a(t.out),out:a(t.along),width:2*t.ht,origin:o(0,-t.hl)},{name:`back`,u:t.along,out:a(t.out),width:2*t.hl,origin:o(-1,0)},{name:`left`,u:t.out,out:t.along,width:2*t.ht,origin:o(0,t.hl)}].map((e,r)=>({name:e.name,section:r,u:e.u,out:e.out,origin:e.origin,width:e.width,height:n,bucket:t.bucket,layers:i.map(e=>({...e})),openings:[],members:[],masonry:null}));return{...e,w:2*t.hl,d:2*t.ht,h:r+n,plinth:null,roof:null,chimneys:[],storeys:[{index:0,y0:r,y1:r+n,jetty:[0,0,0,0],framed:!1,faces:s,floor:null}],interior:{color:e.interior.color,open:!0},kitPlan:void 0}}function ni(e,t,n,r){let i=null,a=r;for(let r of e){let e=t[0]-r.c[0],o=t[2]-r.c[2],s=[[e*r.along[0]+o*r.along[2],n[0]*r.along[0]+n[2]*r.along[2],r.hl,3,1],[e*r.out[0]+o*r.out[2],n[0]*r.out[0]+n[2]*r.out[2],r.ht,2,0]],c=-1/0,l=1/0,u=-1;for(let[e,t,n,r,i]of s){if(Math.abs(t)<1e-9){if(Math.abs(e)>n){c=1/0;break}continue}let a=(-n-e)/t,o=(n-e)/t,s=Math.min(a,o),d=Math.max(a,o);s>c&&(c=s,u=t>0?r:i),l=Math.min(l,d)}if(c>l||l<0||u<0)continue;let d=Math.max(0,c),f=[t[0]+n[0]*d,t[1],t[2]+n[2]*d],p=(f[0]-r.c[0])*r.along[0]+(f[2]-r.c[2])*r.along[2];t[1]<r.c[1]+.1||t[1]>r.c[1]+ei(r,p)-.15||d<a&&(a=d,i={piece:r,side:u,at:f,u:p})}return i}function ri(e,t,n){let r=$r(e),i=e.storeys[t.storey],a=i?.faces.find(e=>e.section===t.section);if(!r||!i||!a)return{cuts:[],hides:[]};let o=ni(r,[a.origin[0]+a.u[0]*t.u+a.out[0]*.3,i.y0+t.y,a.origin[2]+a.u[2]*t.u+a.out[2]*.3],[-a.out[0],0,-a.out[2]],Math.max(e.w,e.d)+1);if(!o||o.side%2==1)return{cuts:[],hides:[]};let s=ti(e,o.piece),c=s.storeys[0].faces[o.side],l=(o.at[0]-c.origin[0])*c.u[0]+(o.at[2]-c.origin[2])*c.u[2],u=ei(o.piece,o.u),d=Math.min(t.radiusM,c.width/2-.2,(u-.3)/2);return d<.15?{cuts:[],hides:[]}:z(s,{...t,section:c.section,storey:0,face:c.name,u:Math.max(-c.width/2+d+.1,Math.min(c.width/2-d-.1,l)),y:Math.max(d+.1,Math.min(u-d-.15,o.at[1]-o.piece.c[1])),radiusM:d},Qr(n))}function ii(e,t,n){let r=[...$r(e)??[]].sort((e,t)=>t.hl-e.hl).slice(0,4),i=j(t),a=[];for(let t=0;t<Math.min(2,r.length);t++)a.push(...V(ti(e,r[Math.floor(i()*r.length)]),Math.floor(i()*2147483647),Qr(n)).cuts);return{cuts:a,hides:[]}}function ai(e,t,n,r){let i=$r(e)??[],a=e.storeys[Math.floor(t/4)],o=a?.faces.find(e=>e.section===t);if(!a||!o)return{cuts:[],hides:[]};let s=j(n),c=[],l=o.origin[0]*o.out[0]+o.origin[2]*o.out[2];for(let t of i){let n=ti(e,t),i=0,u=-1/0;n.storeys[0].faces.forEach((e,t)=>{let n=e.out[0]*o.out[0]+e.out[2]*o.out[2];n>u&&(u=n,i=t)});let d=n.storeys[0].faces[i];if(u<.6||i%2==1||l-(d.origin[0]*o.out[0]+d.origin[2]*o.out[2])>1.5)continue;let f=(s()-.5)*d.width*.3,p=ei(t,-f*(i===0?1:-1));if(t.c[1]+p<a.y0+.6||t.c[1]>a.y1||p<.8)continue;let m=Math.max(.45,Math.min(1.1,d.width/2+.2,p*.45));c.push(...z(n,{section:d.section,storey:0,face:d.name,hole:255,u:f,y:p-m*.35,radiusM:m,dirX:-o.out[0],dirZ:-o.out[2],munition:null,cause:`blast`,seed:Math.floor(s()*2147483647)},Qr(r)).cuts)}return{cuts:c,hides:[]}}const oi=[.11,.09,.08];function si(e,t,n,r){let i=$r(e)??[],a=j(t),o=new se(n.mesh),[s,c]=te(e),l=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))};for(let t of i){let n=ti(e,t),r=Array.from({length:4},()=>[a()*2-1,a()*Math.PI*2]);for(let e of[n.storeys[0].faces[0],n.storeys[0].faces[2]]){let i=e===n.storeys[0].faces[0]?-1:1;S(o,new H(e,G(e)),n,a,n=>{let a=0;for(let e=0;e<r.length;e++)a+=r[e][0]*Math.sin(n*i*(e+1)*1.2+r[e][1])/(e+1);let o=Math.max(0,l(e.origin[0]+e.u[0]*n,e.origin[2]+e.u[2]*n)-e.origin[1]);return Math.min(ei(t,n*i),e.height,Math.max(.25,o+.45+.4*(1+a)))})}}let u=e.rubble.filter(e=>e.share>.005),d=de(o,e,u,l,s,c,a),f=Math.max(.05,r(s,c)),p=Math.max(40,Math.min(320,Math.floor((n.mesh.capacity-n.mesh.vertices)*.6/26)));for(let e of u){let t=Math.round(p*e.share);if(!(t<1||!o.begin(e.bucket,`rubble`)))for(let n=0;n<t;n++){let t=s,n=c;for(let e=0;e<8;e++){let e=a()*Math.PI*2,i=Math.sqrt(a()),o=s+Math.cos(e)*i*d[0],l=c+Math.sin(e)*i*d[1];if(a()*f<r(o,l)){t=o,n=l;break}}let i=.12+a()*.26,u=.08+a()*.18,p=.1+a()*.22;R(o,e,t,l(t,n)+u*.35,n,i,u,p,a()*Math.PI,(a()-.5)*.9,a)}}if(o.begin(`structureWood`,`rubble`)){let t=Math.min(6,2+Math.round((e.w+e.d)/6));for(let n=0;n<t;n++){let t=1.6+a()*2.2,n=a()*Math.PI,r=s+(a()-.5)*e.w*.5,i=c+(a()-.5)*e.d*.5,u=Math.cos(n)*t/2,d=Math.sin(n)*t/2,f=[r-u,l(r-u,i-d)+.05,i-d],p=[r+u,l(r+u,i+d)+.2+a()*.6,i+d];W(o,f,p,.14,.16,[0,1,0],oi)}}return o.end(),{cuts:[],hides:[{section:null,partClass:null}]}}function ci(e,t){let n=/* @__PURE__ */ new Map;for(let r of e){let e=2*r.hl*(r.top.reduce((e,t)=>e+t,0)/r.top.length),i=n.get(r.bucket);i?i.share+=e:n.set(r.bucket,{material:t,bucket:r.bucket,tint:r.tint,thicknessM:.4,share:e})}let r=[...n.values()].reduce((e,t)=>e+t.share,0)||1;return[...n.values()].map(e=>({...e,share:e.share/r}))}function li(e){return e.kitPlan?.damage?.cells??null}const ui=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}];function di(e,t){let n=e.storeys[0].faces[0].layers.map(n=>({...n,bucket:n.bucket===e.storeys[0].faces[0].bucket?t.bucket:n.bucket})),r=t.deck===void 0?t.y1-t.y0:Math.max(1.5,Math.min(t.y1,t.deck-.2)-t.y0),i=ui.map((e,i)=>({name:e.name,section:i,u:e.u,out:e.out,origin:e.name===`front`?[(t.x0+t.x1)/2,t.y0,t.z1]:e.name===`right`?[t.x1,t.y0,(t.z0+t.z1)/2]:e.name===`back`?[(t.x0+t.x1)/2,t.y0,t.z0]:[t.x0,t.y0,(t.z0+t.z1)/2],width:Math.abs(e.out[2])>.5?t.x1-t.x0:t.z1-t.z0,height:r,bucket:t.bucket,layers:n.map(e=>({...e})),openings:[],members:[],masonry:null}));return{...e,w:t.x1-t.x0,d:t.z1-t.z0,h:t.y1,plinth:null,roof:null,chimneys:[],storeys:[{index:0,y0:t.y0,y1:t.y1,jetty:[0,0,0,0],framed:!1,faces:i,floor:null}],kitPlan:void 0}}function fi(e,t,n,r,i,a){let o=t.rubble.filter(e=>e.share>.02);if(!o.length)return;let s=Math.min(1.3,.45*i+.2),c=i*1.05,l=Math.min(2.2,.8+i*.7),u=n.origin[0]+n.u[0]*r,d=n.origin[2]+n.u[2]*r,f=(e,t)=>{let r=e-u,i=t-d,a=(r*n.u[0]+i*n.u[2])/c,o=r*n.out[0]+i*n.out[2],f=o/(o>=0?l:.7),p=a*a+f*f;return p>=1?0:s*(1-p)**.9},p={...t,w:2*c,d:2*l};de(e,p,o,f,u+n.out[0]*.3,d+n.out[2]*.3,a);for(let t of o){let i=Math.round(22*t.share);if(!(i<1||!e.begin(t.bucket,`rubble`)))for(let o=0;o<i;o++){let i=r+(a()-.5)*2*c*.9,o=-.3+a()*a()*(l+.2),s=n.origin[0]+n.u[0]*i+n.out[0]*o,u=n.origin[2]+n.u[2]*i+n.out[2]*o,d=.14+a()*.3,p=.08+a()*.16,m=.12+a()*.28;R(e,t,s,f(s,u)+p*.3,u,d,p,m,a()*Math.PI,(a()-.5)*.6,a)}}}function pi(e,t,n,r){let i=null,a=r;for(let r of e){if(t[1]<r.y0+.1||t[1]>r.y1-.1)continue;let e=-1/0,o=1/0,s=-1;for(let[i,a,c,l,u]of[[0,r.x0,r.x1,3,1],[2,r.z0,r.z1,2,0]]){let r=t[i],d=n[i];if(Math.abs(d)<1e-9){if(r<a||r>c){e=1/0;break}continue}let f=(a-r)/d,p=(c-r)/d,m=Math.min(f,p),h=Math.max(f,p);m>e&&(e=m,s=d>0?l:u),o=Math.min(o,h)}if(e>o||o<0||s<0)continue;let c=Math.max(0,e);c<a&&(a=c,i={cell:r,side:s,at:[t[0]+n[0]*c,t[1],t[2]+n[2]*c]})}return i}function mi(e,t,n){let r=e.storeys[t.storey],i=r?.faces.find(e=>e.section===t.section);if(!r||!i)return null;let a=pi(n,[i.origin[0]+i.u[0]*t.u+i.out[0]*.3,r.y0+t.y,i.origin[2]+i.u[2]*t.u+i.out[2]*.3],[-i.out[0],0,-i.out[2]],Math.max(e.w,e.d)+1);if(!a)return null;let o=di(e,a.cell),s=o.storeys[0].faces[a.side],c=(a.at[0]-s.origin[0])*s.u[0]+(a.at[2]-s.origin[2])*s.u[2],l=a.at[1]-a.cell.y0,u=Math.min(t.radiusM,s.width/2-.2,(a.cell.y1-a.cell.y0)/2-.1);if(u<.15)return null;let d=Math.max(-s.width/2+u+.1,Math.min(s.width/2-u-.1,c)),f=Math.max(u+.1,Math.min(s.height-u-.1,l));return{proxy:o,spec:{...t,section:s.section,storey:0,face:s.name,u:d,y:f,radiusM:u}}}function hi(e,t,n){let r=li(e),i=r&&mi(e,t,r);return i?z(i.proxy,i.spec,n):{cuts:[],hides:[]}}function gi(e,t,n){let r=li(e)??[],i=j(t),a=r.filter(t=>t.y0<=e.storeys[0].y0+.5),o=[];for(let t=0;t<Math.min(2,a.length);t++){let t=a[Math.floor(i()*a.length)];o.push(...V(di(e,t),Math.floor(i()*2147483647),n).cuts)}return{cuts:o,hides:[{section:null,partClass:`glass`}]}}function _i(e,t,n,r){let i=li(e)??[],a=e.storeys[Math.floor(t/4)],o=a?.faces.find(e=>e.section===t);if(!a||!o)return{cuts:[],hides:[]};let s=j(n),c=[],l=o.origin[0]*o.out[0]+o.origin[2]*o.out[2];for(let t of i){let n=ui.findIndex(e=>e.out[0]===o.out[0]&&e.out[2]===o.out[2]),i=di(e,t),u=i.storeys[0].faces[n];if(l-(u.origin[0]*o.out[0]+u.origin[2]*o.out[2])>1||t.y1<a.y0+.5||t.y0>a.y1-.5)continue;let d=Math.max(t.y0,a.y0),f=Math.min(t.y0+u.height,a.y1),p=Math.min(u.width/2-.25,(f-d)*.62);if(p<.5)continue;let m=(s()-.5)*Math.max(0,u.width-2*p-.5),h=z(i,{section:u.section,storey:0,face:u.name,hole:255,u:m,y:d-t.y0+Math.max(.3,p*.55),radiusM:p,dirX:-o.out[0],dirZ:-o.out[2],munition:null,cause:`blast`,seed:Math.floor(s()*2147483647)},r);if(c.push(...h.cuts),d<=e.storeys[0].y0+.5){let t=new se(r.mesh);fi(t,e,u,m,p,s),t.end()}}return{cuts:c,hides:[]}}function vi(e,t,n,r){let i=li(e)??[],a=j(t),o=new se(n.mesh),[s,c]=te(e),l=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},u=e.storeys[0].y0;for(let t of i){if(t.y0>u+.5)continue;let n=di(e,t);for(let e of n.storeys[0].faces){let t=e.width/2,r=Array.from({length:4},()=>[a()*2-1,a()*Math.PI*2]);S(o,new H(e,G(e)),n,a,n=>{let i=0;for(let e=0;e<r.length;e++)i+=r[e][0]*Math.sin(n*(e+1)*1.1+r[e][1])/(e+1);let a=Math.max(0,1-(t-Math.abs(n))/.8)*.6,o=Math.max(0,l(e.origin[0]+e.u[0]*n,e.origin[2]+e.u[2]*n)-(e.origin[1]-u));return Math.min(e.height,Math.max(.3,o+.5+.6*(1+i)+a))})}}let d=e.rubble.filter(e=>e.share>.005),f=e=>[Math.min(1,e[0]*.92+.08),Math.min(1,e[1]*.92+.07),Math.min(1,e[2]*.9+.05)],p=d.map(e=>e.material===`adobe`||e.material===`plaster`?{...e,tint:f(e.tint)}:e),m=de(o,e,p,l,s,c,a),h=Math.max(60,Math.min(360,Math.floor((n.mesh.capacity-n.mesh.vertices)/26)));for(let e of d){let t=Math.round(h*e.share);if(t<1||!o.begin(e.bucket,`rubble`))continue;let n=e.material===`plaster`;for(let r=0;r<t;r++){let t=a()*Math.PI*2,r=Math.sqrt(a()),i=s+Math.cos(t)*r*m[0],u=c+Math.sin(t)*r*m[1],d=n?.15+a()*.25:.12+a()*.3,f=n?.02+a()*.03:.1+a()*.2,p=n?.12+a()*.22:.12+a()*.28;R(o,e,i,l(i,u)+f*.3,u,d,f,p,a()*Math.PI,(a()-.5)*.7,a)}}o.end();let g=Math.max(...i.map(e=>e.y1),u+3);for(let t=0;t<n.pieces.capacity;t++){let t=d[Math.floor(a()*d.length)];if(!t)break;let r=(a()-.5)*e.w,i=(a()-.5)*e.d,o=u+1+a()*(g-u-1),l=Math.hypot(r,i)||1,f=1+a()*2.5,p=a()*Math.PI*2,m=t.material===`adobe`?`clod`:t.material===`plaster`?`plate`:t.material===`timber`?`beam`:`chunk`;if(!n.pieces.push(t.bucket,m,Math.floor(a()*4),s+r,o,c+i,0,Math.sin(p/2),0,Math.cos(p/2),.2+a()*.25,.12+a()*.15,.18+a()*.22,t.tint[0],t.tint[1],t.tint[2],r/l*f,-1-a()*2,i/l*f))break}return{cuts:[],hides:[{section:null,partClass:null}]}}const yi=[.27,.28,.3],bi=[.5,.52,.54];function xi(e){let t=e?.layers[0];return!!t&&t.material===`metal`&&t.thicknessM<=.05}function Si(e){let t=e.storeys[0]?.faces??[];return t.filter(e=>xi(e)).length>=Math.max(1,Math.ceil(t.length/2))}function Ci(e){return{material:`metal`,bucket:e.layers[0]?.bucket??`structureMetal`,tint:yi,thicknessM:.2,share:0}}function wi(e){let t=Math.max(1,Math.round(e.width/5)),n=Array.from({length:t+1},(n,r)=>-e.width/2+e.width*r/t),r=[];for(let t=1.1;t<e.height-.25;t+=1.25)r.push(t);return{columns:n,girts:r}}const Ti=(e,t,n,r)=>[e.x(t,r),e.y(n),e.z(t,r)];function Ei(e,t,n,r,i,a,o){let s=[0,1,0];o?(W(e,Ti(t,n[0],n[1],n[2]),Ti(t,o[0],o[1],o[2]),i,a,s,yi),W(e,Ti(t,o[0],o[1],o[2]),Ti(t,r[0],r[1],r[2]),i,a,s,yi)):W(e,Ti(t,n[0],n[1],n[2]),Ti(t,r[0],r[1],r[2]),i,a,s,yi)}function Di(e,t,n,r,i,a){let o=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],s=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],c=N(ie(s,o));if(!Number.isFinite(c[0]))return;c[1]<-.2&&(c=[-c[0],-c[1],-c[2]]);let l=[-c[0],-c[1],-c[2]],u=.008,d=e=>[e[0]+l[0]*u,e[1]+l[1]*u,e[2]+l[2]*u];e.quadUvAlong(t,n,r,i,c,0,a),e.quadUvAlong(d(n),d(t),d(i),d(r),l,0,bi)}function Oi(e,t,n,r,i,a,o,s,c){let l=N([-r[2],0,r[0]]),u=[];for(let e=0;e<=o;e++){let c=e/o*a,d=(t()-.5)*.25,f=n[0]+r[0]*c,p=n[2]+r[2]*c,m=e===0||e===o?.04+t()*.08:.08+t()*.45,h=f-l[0]*i/2,g=p-l[2]*i/2,_=f+l[0]*i/2,v=p+l[2]*i/2;u.push([[h,s(h,g)+m*(1+d),g],[_,s(_,v)+m*(1-d),v]])}for(let t=0;t<o;t++)Di(e,u[t][0],u[t][1],u[t+1][1],u[t+1][0],c)}function ki(e,t,n,r,i,a,o,s,c,l){let u=t.f,d=Math.sin(s),f=Math.cos(s),p=Ti(t,n,i,a),m=Ti(t,r,i,a),h=e=>{let t=o*(1+e*c);return[u.out[0]*t*d,-t*f,u.out[2]*t*d]},g=h(-1),_=h(1);Di(e,p,m,[m[0]+_[0],m[1]+_[1],m[2]+_[2]],[p[0]+g[0],p[1]+g[1],p[2]+g[2]],l)}function Ai(){return{cuts:[],hides:[]}}function ji(e,t,n){let r=le(e,t);if(!r||!r.layers.length)return Ai();let i=j(t.seed),a=new H(r,I(e)?.surfaces.get(r.section)??G(r)),o=new se(n.mesh),s=r.layers[0],c=t.cause!==`kinetic`,{n:l,inward:u}=re(r),d=t.u,f=t.y,p=Math.max(.15,t.radiusM),m=Math.max(10,Math.min(20,Math.round(10+p*5))),h=Array.from({length:m},()=>p*(.72+i()*.36)*(i()<.2?1.28:1)),g=Array.from({length:m},()=>(c?.08+i()*.3:.02+i()*.07)*p),_=Math.max(...h),v=_*oe,y=v*ee,b=e=>e%m/m*Math.PI*2,x=(e,t,n)=>[d+Math.cos(b(e))*t,f+Math.sin(b(e))*t,n];if(o.begin(s.bucket,`rim`,!0)){c&&(o.soot=w(d,f,_*.9,y));for(let e=0;e<m;e++){let t=e+1,n=e=>h[e%m]+.4*(y-h[e%m]),i=[x(e,y,U),x(t,y,U),x(t,n(t),U),x(e,n(e),U)],c=[x(e,n(e),U),x(t,n(t),U),x(t,h[t%m],-g[t%m]),x(e,h[e],-g[e])];for(let e of[i,c])for(let t of ne(r,e))o.facePoly(a,s.bucket,t,l,s.tint,1),o.facePoly(a,s.bucket,t.map(e=>[e[0],e[1],e[2]-.01]),u,bi,.8)}o.soot=null;let e=c?2+Math.floor(i()*4):Math.floor(i()*2);for(let t=0;t<e;t++){let e=Math.floor(i()*m),t=e+1,n=x(e,h[e],-g[e]),c=x(t,h[t%m],-g[t%m]),d=(.35+i()*.4)*p,f=(.2+i()*.4)*p,_=b(e)+Math.PI/m,v=[(n[0]+c[0])/2-Math.cos(_)*d,(n[1]+c[1])/2-Math.sin(_)*d-f,-g[e]-(.15+i()*.35)*p];Math.abs(v[0])>r.width/2-.05||v[1]<.05||v[1]>r.height-.05||(o.facePoly(a,s.bucket,[n,c,v],l,s.tint,.85),o.facePoly(a,s.bucket,[c,n,v].map(e=>[e[0],e[1],e[2]-.01]),u,bi,.75))}}let{columns:S,girts:C}=wi(r),T=-.12;if(!e.kitPlan?.damage?.frameless&&o.begin(Ci(r).bucket,`rim`)){for(let e of C){if(Math.abs(e-f)>v*.9)continue;let t=Math.sqrt(Math.max(0,y*y-(e-f)**2)),n=Math.max(-r.width/2,d-t),s=Math.min(r.width/2,d+t);if(s-n<.3)continue;let l=c&&i()<.75?[d+(i()-.5)*p*.5,e-i()*.12,T-(.12+i()*.3)]:null;Ei(o,a,[n,e,T],[s,e,T],.07,.14,l)}for(let e of S){if(Math.abs(e-d)>v*.9)continue;let t=Math.sqrt(Math.max(0,y*y-(e-d)**2)),n=Math.max(.02,f-t),s=Math.min(r.height-.02,f+t);if(s-n<.3)continue;let l=c&&i()<.5?[e,f+(i()-.5)*p*.4,T-(.08+i()*.18)]:null;Ei(o,a,[e,n,-.16999999999999998],[e,s,-.16999999999999998],.18,.2,l)}}ue(o,e,a,t.storey,d,f,v,.16),o.end();let E=c?8:5;for(let e=0;e<8&&n.pieces.count<n.pieces.capacity;e++){let e=i()*Math.PI*2,t=i()*_,r=Ti(a,d+Math.cos(e)*t,f+Math.sin(e)*t,-.05);if(!A(n.pieces,i,s.bucket,`sheet`,r,[.35+i()*.5,.012,.3+i()*.4],s.tint,E))break}return{cuts:[{x:a.x(d,0),y:a.y(f),z:a.z(d,0),nx:r.out[0],nz:r.out[2],radiusM:v,depthM:.3,outsideM:.06}],hides:[]}}function Mi(e,t,n){let r=j(t),i=[],a=e.storeys[0];if(!a)return Ai();let o=a.faces.filter(e=>xi(e)&&e.width>2);for(let t=0;t<Math.min(4,o.length*2);t++){let t=o[Math.floor(r()*o.length)],s=.12+r()*.16,c=(r()-.5)*(t.width-1.2),l=.6+r()*Math.max(.2,t.height-1.4);if(t.openings.some(e=>Math.abs(c-e.u)<e.w/2+s*2&&l>e.y0-s*2&&l<e.y0+e.h+s*2))continue;let u=ji(e,{section:t.section,storey:a.index,face:t.name,hole:0,u:c,y:l,radiusM:s,dirX:-t.out[0],dirZ:-t.out[2],munition:null,cause:`kinetic`,seed:Math.floor(r()*2147483647)},n);i.push(...u.cuts)}let s=new se(n.mesh);for(let t=0;t<Math.min(2,o.length);t++){let t=o[Math.floor(r()*o.length)],n=new H(t,I(e)?.surfaces.get(t.section)??G(t)),i=t.layers[0],a=r()<.5?-1:1,c=a*(t.width/2-.05),l=c-a*(.9+r()*.3),u=Math.min(t.height-.2,1.6+r()*1.2);t.openings.some(e=>Math.abs((l+c)/2-e.u)<e.w/2+.6&&e.y0<u)||s.begin(i.bucket,`rim`)&&ki(s,n,Math.min(l,c),Math.max(l,c),u,.03,u-.1,.25+r()*.45,(r()-.5)*.3,i.tint)}return s.end(),{cuts:i,hides:[{section:null,partClass:`glass`}]}}function Ni(e,t,n,r){let i=Math.floor(t/4),a=e.storeys[i],o=a?.faces.find(e=>e.section===t);if(!a||!o||!o.layers.length)return Ai();let s=j(n),c=new H(o,I(e)?.surfaces.get(o.section)??G(o)),l=new se(r.mesh),u=o.layers[0],d=o.width/2,f=o.height,{n:p,inward:m}=re(o),h=i===0?Math.max(0,1-o.origin[1]):0;if(h>.05&&l.begin(u.bucket,`remnant`,!0)){let e=Math.max(4,Math.round(o.width/.45)),t=h+.05+s()*.35;for(let n=0;n<e;n++){let r=-d+o.width*n/e,i=-d+o.width*(n+1)/e,a=h+.05+s()*.35;for(let e of ne(o,[[r,h-.02,U],[i,h-.02,U],[i,a,.02+s()*.08],[r,t,.02]]))l.facePoly(c,u.bucket,e,p,u.tint,1),l.facePoly(c,u.bucket,e.map(e=>[e[0],e[1],e[2]-.01]),m,bi,.8);t=a}}let{columns:g,girts:_}=wi(o),v=-.12;if(l.begin(Ci(o).bucket,`remnant`)){for(let e=0;e<g.length;e++){let t=g[e],n=e>0&&e<g.length-1&&s()<.4?(s()-.3)*.5:0;Ei(l,c,[t,Math.max(0,h-.05),-.16999999999999998],[t,f,-.16999999999999998+n],.18,.2,null)}for(let e of _)if(!(e<h+.1))for(let t=0;t+1<g.length;t++){if(s()<.22)continue;let n=g[t]+.1,r=g[t+1]-.1,i=s()<.4?[(n+r)/2+(s()-.5)*.6,e-.1-s()*.35,v+(s()-.5)*.3]:null;Ei(l,c,[n,e,v],[r,e,v],.07,.14,i)}}if(l.begin(u.bucket,`remnant`)){let e=1+Math.floor(s()*3);for(let t=0;t<e;t++){let e=.9+s()*.25,t=-d+.2+s()*Math.max(.1,o.width-e-.4);ki(l,c,t,t+e,f-.15,.02,Math.min(f-h-.3,1.2+s()*1.6),.12+s()*.5,(s()-.5)*.4,u.tint)}}if(l.begin(u.bucket,`rubble`)){let e=-o.origin[1],t=Math.min(9,3+Math.round(o.width/2.5));for(let n=0;n<t;n++){let t=-d+s()*o.width,n=.4+s()*Math.min(3.5,f*.6),r=(s()-.5)*1.1;Oi(l,s,Ti(c,t,e,n),N([o.u[0]*Math.cos(r)+o.out[0]*Math.sin(r),0,o.u[2]*Math.cos(r)+o.out[2]*Math.sin(r)]),.9+s()*.2,1.6+s()*1.6,2+Math.floor(s()*2),()=>0,u.tint)}}l.end();for(let e=0;e<r.pieces.capacity;e++){let t=Ti(c,(s()-.5)*o.width,h+s()*(f-h),.1),n=e%5==0?`splinter`:`sheet`,i=s()*Math.PI*2;if(!r.pieces.push(u.bucket,n,Math.floor(s()*4),t[0],t[1],t[2],0,Math.sin(i/2),0,Math.cos(i/2),.5+s()*.6,.012,.4+s()*.5,u.tint[0],u.tint[1],u.tint[2],o.out[0]*(.5+s()*2),-.5-s(),o.out[2]*(.5+s()*2))||e>40)break}return{cuts:[],hides:[{section:t,partClass:null}]}}function Pi(e,t,n){let r=e.roof;if(!r)return Ai();let i=j(t),a=new se(n.mesh),o=r.covering,s=e.storeys[0]?.y0??0,[c,l]=te(e),u=r.kind===`flat`?r.slabs.slice(0,1):r.slabs.slice(0,2);if(a.begin(o.bucket===`structureMetal`?o.bucket:`structureMetal`,`remnant`))for(let e of u){let[t,n,o,c]=e.corners,l=Math.hypot(n[0]-t[0],n[2]-t[2]),u=Math.max(1,Math.round(l/5)),d=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],f=e=>[e[0],e[1]-r.thicknessM-.12,e[2]];for(let e=0;e<=u;e++){let r=e/u,l=f(d(t,n,r)),p=f(d(c,o,r));if(i()<.3){let e=d(l,p,.4+i()*.2),t=.3+i()*.9,n=[e[0],Math.max(s+.4,e[1]-t),e[2]];W(a,l,n,.16,.24,[0,1,0],yi),W(a,n,p,.16,.24,[0,1,0],yi)}else W(a,l,p,.16,.24,[0,1,0],yi)}let p=Math.hypot(c[0]-t[0],c[1]-t[1],c[2]-t[2]);for(let e=1.2;e<p-.3;e+=1.4){let r=e/p;for(let e=0;e<u;e++){if(i()<.33)continue;let s=f(d(d(t,n,e/u),d(c,o,e/u),r)),l=f(d(d(t,n,(e+1)/u),d(c,o,(e+1)/u),r));W(a,[s[0],s[1]+.12,s[2]],[l[0],l[1]+.12,l[2]],.07,.12,[0,1,0],yi)}}}if(a.begin(o.bucket,`remnant`))for(let e of u){let[t,n,,c]=e.corners;for(let e=0;e<2+Math.floor(i()*2);e++){let e=i(),l=.2+i()*.6,u=[t[0]+(n[0]-t[0])*e+(c[0]-t[0])*l,t[1]+(n[1]-t[1])*e+(c[1]-t[1])*l-r.thicknessM,t[2]+(n[2]-t[2])*e+(c[2]-t[2])*l],d=N([n[0]-t[0],0,n[2]-t[2]]),f=.9+i()*.2,p=Math.min(2.6,Math.max(.6,u[1]-s-.5))*(.5+i()*.5),m=[u[0]+d[0]*f,u[1],u[2]+d[2]*f],h=(i()-.5)*.8,g=(i()-.5)*.8;Di(a,u,m,[m[0]+h,m[1]-p,m[2]+g],[u[0]+h,u[1]-p,u[2]+g],o.tint)}}if(a.begin(o.bucket,`rubble`)){let t=Math.min(14,4+Math.round(e.w*e.d/25));for(let n=0;n<t;n++){let t=c+(i()-.5)*(e.w-1.5),n=l+(i()-.5)*(e.d-1.5),r=i()*Math.PI;Oi(a,i,[t,s,n],[Math.cos(r),0,Math.sin(r)],.9+i()*.2,1.8+i()*1.8,2+Math.floor(i()*2),()=>s,o.tint)}}a.end();for(let e=0;e<Math.min(40,n.pieces.capacity);e++){let t=u[e%Math.max(1,u.length)];if(!t)break;let[r,a,,s]=t.corners,c=i(),l=i(),d=[r[0]+(a[0]-r[0])*c+(s[0]-r[0])*l,r[1]+(a[1]-r[1])*c+(s[1]-r[1])*l,r[2]+(a[2]-r[2])*c+(s[2]-r[2])*l];if(!A(n.pieces,i,o.bucket,`sheet`,d,[.6+i()*.5,.012,.5+i()*.4],o.tint,2))break}return{cuts:[],hides:[{section:null,partClass:`roof`}]}}function Fi(e,t,n,r){let i=j(t),a=new se(n.mesh),o=e.storeys[0],[s,c]=te(e),l=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},u=o?.faces.find(e=>xi(e))?.layers[0]??e.rubble[0],d=[...e.rubble.filter(e=>e.share>.005)],f=e=>[e[0]*.42,e[1]*.41,e[2]*.4];de(a,e,u?[{...u,material:`plaster`,tint:f(u.tint)},...d]:d,l,s,c,i);let p=[];if(o&&a.begin(Ci(o.faces[0]).bucket,`remnant`))for(let e of o.faces){let t=new H(e,G(e));for(let n of wi(e).columns){let e=Ti(t,n,0,-.17),r=[e[0],-.1,e[2]],o=.8+i()*2.2,s=i()*Math.PI*2,c=.15+i()*.9,l=Math.min(o,.6+i()*.8),u=[r[0],e[1]+l,r[2]],d=[u[0]+Math.cos(s)*c,u[1]+(o-l)*.6,u[2]+Math.sin(s)*c];W(a,r,u,.18,.2,[0,1,0],yi),W(a,u,d,.18,.2,[0,1,0],yi),p.push([u,d])}}let m=e.roof?.covering??u,h=e.w*e.d,g=Math.min(40,12+Math.round(h/9));if(u&&a.begin(u.bucket,`rubble`)){for(let t=0;t<g;t++){let n=t%2==0||!m?u:m,r=s+(i()-.5)*e.w*.9,o=c+(i()-.5)*e.d*.9,d=i()*Math.PI;Oi(a,i,[r,0,o],[Math.cos(d),0,Math.sin(d)],.9+i()*.3,2.6+i()*2.4,2+Math.floor(i()*3),l,n.tint)}for(let[e,t]of p){if(i()<.7)continue;let n=e[0]+(e[0]-t[0])*1.4,r=e[2]+(e[2]-t[2])*1.4,o=[n,l(n,r)+.05,r],s=N(ie([t[0]-o[0],t[1]-o[1],t[2]-o[2]],[0,1,0]));if(!Number.isFinite(s[0]))continue;let c=.5;Di(a,[o[0]-s[0]*c,o[1],o[2]-s[2]*c],[o[0]+s[0]*c,o[1],o[2]+s[2]*c],[t[0]+s[0]*c,t[1],t[2]+s[2]*c],[t[0]-s[0]*c,t[1],t[2]-s[2]*c],u.tint)}}if(a.begin(u?.bucket??`structureMetal`,`rubble`)){let t=Math.min(12,4+Math.round((e.w+e.d)/4));for(let n=0;n<t;n++){let t=2.5+i()*Math.min(5,Math.max(e.w,e.d)*.5),r=i()*Math.PI,o=s+(i()-.5)*e.w*.6,u=c+(i()-.5)*e.d*.6,d=Math.cos(r),f=Math.sin(r),p=e.w/2+.5,m=e.d/2+.5,h=Math.min(t/2,Math.abs(d)>.001?(p-Math.abs(o-s))/Math.abs(d):1/0,Math.abs(f)>.001?(m-Math.abs(u-c))/Math.abs(f):1/0);if(h<.8)continue;let g=[o-d*h,l(o-d*h,u-f*h)+.1,u-f*h],_=[o+d*h,l(o+d*h,u+f*h)+.3+i()*.6,u+f*h];W(a,g,_,n%3==0?.16:.08,n%3==0?.24:.14,[0,1,0],yi)}}a.end();let _=e.roof?.ridgeY??e.h;for(let t=0;t<n.pieces.capacity;t++){let r=t%3==0&&m?m:u;if(!r)break;let a=(i()-.5)*e.w,o=(i()-.5)*e.d,l=.8+i()*Math.max(.5,_-.8),d=Math.hypot(a,o)||1,f=1+i()*2.5,p=i()*Math.PI*2;if(!n.pieces.push(r.bucket,`sheet`,Math.floor(i()*4),s+a,l,c+o,0,Math.sin(p/2),0,Math.cos(p/2),.6+i()*.6,.012,.5+i()*.5,r.tint[0],r.tint[1],r.tint[2],a/d*f,-1-i()*2,o/d*f))break}return{cuts:[],hides:[{section:null,partClass:null}]}}const Ii=[`steel`,`structureMetal`,`baked`],Li=`structureMetal`;function Ri(e){let t=[];for(let n of Ii)for(let r of e[n]??[]){let e=r.getAttribute(`position`),n=r.getAttribute(`normal`);if(!e||!n||e.count<8||e.count>48)continue;let i=0,a=0;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),o=n.getZ(e);if(Math.abs(r)<.2&&Math.hypot(t,o)>.8){i=t,a=o;break}}let o=Math.hypot(i,a);if(o<.5)continue;i/=o,a/=o;let s=1/0,c=-1/0,l=1/0,u=-1/0,d=1/0,f=-1/0;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),o=e.getZ(t),p=n*i+o*a,m=-n*a+o*i;s=Math.min(s,p),c=Math.max(c,p),l=Math.min(l,m),u=Math.max(u,m),d=Math.min(d,r),f=Math.max(f,r)}let p=c-s,m=u-l,h=f-d,g=m>p,_=(g?m:p)/2,v=(g?p:m)/2;if(_*2<5.4||_*2>12.9||v*2<2.1||v*2>2.8||h<2.2||h>3.1)continue;let y=(s+c)/2,b=(l+u)/2,x=r.getAttribute(`color`),S=[.42,.4,.37];if(x&&x.count){let e=0,t=0,n=0;for(let r=0;r<x.count;r++)e+=x.getX(r),t+=x.getY(r),n+=x.getZ(r);S=[e/x.count,t/x.count,n/x.count]}let C=[y*i-b*a,(d+f)/2,y*a+b*i];(!x||Math.max(S[0],S[1],S[2])-Math.min(S[0],S[1],S[2])<.06)&&(S=zi[Bi(C)]),t.push({c:C,a:g?[-a,0,i]:[i,0,a],hl:_,hh:h/2,hw:v,tint:S,up:d>1})}return t.length?t:null}const zi=[[.07,.19,.39],[.25,.045,.024],[.05,.15,.042],[.53,.14,.024],[.11,.15,.17],[.48,.29,.042],[.16,.024,.024],[.13,.17,.11]];function Bi(e){let t=2166136261;for(let n of[Math.round(e[0]*10),Math.round(e[1]*10),Math.round(e[2]*10)])t^=n&65535,t=Math.imul(t,16777619),t^=n>>>16,t=Math.imul(t,16777619);return(t>>>0)%zi.length}function Vi(e){return e.kitPlan?.damage?.containers??null}const Hi=e=>[-e.a[2],0,e.a[0]],Ui=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Wi=e=>[-e[0],-e[1],-e[2]];function Gi(e,t){let n=Hi(t),r=t.c[1]-t.hh,i=2*t.hh,a={material:`metal`,bucket:Li,tint:t.tint,thicknessM:.03,share:1},o=[t.c[0],r,t.c[2]],s=[{name:`front`,u:t.a,out:n,width:2*t.hl,origin:Ui(o,n,t.hw)},{name:`right`,u:Wi(n),out:t.a,width:2*t.hw,origin:Ui(o,t.a,t.hl)},{name:`back`,u:Wi(t.a),out:Wi(n),width:2*t.hl,origin:Ui(o,n,-t.hw)},{name:`left`,u:n,out:Wi(t.a),width:2*t.hw,origin:Ui(o,t.a,-t.hl)}].map((e,t)=>({name:e.name,section:t,u:e.u,out:e.out,origin:e.origin,width:e.width,height:i,bucket:Li,layers:[{...a}],openings:[],members:[],masonry:null}));return{...e,w:2*t.hl,d:2*t.hw,h:r+i,plinth:null,roof:null,chimneys:[],storeys:[{index:0,y0:r,y1:r+i,jetty:[0,0,0,0],framed:!1,faces:s,floor:null}],interior:{color:e.interior.color,open:!1},kitPlan:{damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map,frameless:!0}}}}function Ki(e,t,n,r){let i=null,a=r;for(let r of e){if(t[1]<r.c[1]-r.hh+.1||t[1]>r.c[1]+r.hh-.1)continue;let e=Hi(r),o=t[0]-r.c[0],s=t[2]-r.c[2],c=[[o*r.a[0]+s*r.a[2],n[0]*r.a[0]+n[2]*r.a[2],r.hl,3,1],[o*e[0]+s*e[2],n[0]*e[0]+n[2]*e[2],r.hw,2,0]],l=-1/0,u=1/0,d=-1;for(let[e,t,n,r,i]of c){if(Math.abs(t)<1e-9){if(Math.abs(e)>n){l=1/0;break}continue}let a=(-n-e)/t,o=(n-e)/t,s=Math.min(a,o),c=Math.max(a,o);s>l&&(l=s,d=t>0?r:i),u=Math.min(u,c)}if(l>u||u<0||d<0)continue;let f=Math.max(0,l);f<a&&(a=f,i={box:r,side:d,at:[t[0]+n[0]*f,t[1],t[2]+n[2]*f]})}return i}function qi(e,t,n){let r=e.storeys[t.storey],i=r?.faces.find(e=>e.section===t.section);if(!r||!i)return null;let a=Ki(n,[i.origin[0]+i.u[0]*t.u+i.out[0]*.3,r.y0+t.y,i.origin[2]+i.u[2]*t.u+i.out[2]*.3],[-i.out[0],0,-i.out[2]],Math.max(e.w,e.d)+1);if(!a)return null;let o=Gi(e,a.box),s=o.storeys[0].faces[a.side],c=(a.at[0]-s.origin[0])*s.u[0]+(a.at[2]-s.origin[2])*s.u[2],l=a.at[1]-s.origin[1],u=Math.min(t.radiusM,s.width/2-.2,s.height/2-.12);return u<.12?null:{proxy:o,spec:{...t,section:s.section,storey:0,face:s.name,u:Math.max(-s.width/2+u+.1,Math.min(s.width/2-u-.1,c)),y:Math.max(u+.1,Math.min(s.height-u-.1,l)),radiusM:u}}}function Ji(e,t,n){let r=Vi(e),i=r&&qi(e,t,r);return i?ji(i.proxy,i.spec,n):{cuts:[],hides:[]}}function Yi(e,t,n){let r=Vi(e)??[],i=j(t),a=[];for(let t=0;t<Math.min(2,r.length);t++){let t=Gi(e,r[Math.floor(i()*r.length)]);for(let e=0;e<1+Math.floor(i()*2);e++){let r=t.storeys[0].faces[Math.floor(i()*4)],o=.14+i()*.12;r.width<2*o+.6||a.push(...ji(t,{section:r.section,storey:0,face:r.name,hole:200+e,u:(i()-.5)*(r.width-2*o-.5),y:o+.3+i()*Math.max(0,r.height-2*o-.6),radiusM:o,dirX:-r.out[0],dirZ:-r.out[2],munition:null,cause:`kinetic`,seed:Math.floor(i()*2147483647)},n).cuts)}}return{cuts:a,hides:[]}}function Xi(e,t,n,r){let i=Vi(e)??[],a=e.storeys[Math.floor(t/4)],o=a?.faces.find(e=>e.section===t);if(!a||!o)return{cuts:[],hides:[]};let s=j(n),c=[],l=o.origin[0]*o.out[0]+o.origin[2]*o.out[2];for(let t of i){if(t.c[1]+t.hh<a.y0+.5||t.c[1]-t.hh>a.y1-.5)continue;let n=Gi(e,t),i=0,u=-1/0;n.storeys[0].faces.forEach((e,t)=>{let n=e.out[0]*o.out[0]+e.out[2]*o.out[2];n>u&&(u=n,i=t)});let d=n.storeys[0].faces[i];if(u<.7||l-(d.origin[0]*o.out[0]+d.origin[2]*o.out[2])>1.5)continue;let f=Math.min(d.width/2-.3,d.height/2-.12);f<.4||c.push(...ji(n,{section:d.section,storey:0,face:d.name,hole:255,u:(s()-.5)*Math.max(0,d.width-2*f-.6),y:d.height/2,radiusM:f,dirX:-o.out[0],dirZ:-o.out[2],munition:null,cause:`blast`,seed:Math.floor(s()*2147483647)},r).cuts)}return{cuts:c,hides:[]}}function Zi(e,t,n,r,i,a,o){let s=N(ie([n[0]-t[0],n[1]-t[1],n[2]-t[2]],[i[0]-t[0],i[1]-t[1],i[2]-t[2]]));if(!Number.isFinite(s[0]))return;let c=o*(.78+.22*Math.max(0,s[1]));e.quadUvAlong(t,n,r,i,s,0,[a[0]*c,a[1]*c,a[2]*c])}function Qi(e,t,n,r,i){let a=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],o=e=>[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length,e.reduce((e,t)=>e+t[2],0)/e.length],s=(t,n,r,s,c,l,u)=>{let d=N(ie([n[0]-t[0],n[1]-t[1],n[2]-t[2]],[s[0]-t[0],s[1]-t[1],s[2]-t[2]]));if(!Number.isFinite(d[0]))return;let f=o([t,n,r,s]),p=[f[0]+d[0]*c,f[1]+d[1]*c-l,f[2]+d[2]*c],m=a(t,n),h=a(n,r),g=a(r,s),_=a(s,t);Zi(e,t,m,p,_,i,u),Zi(e,m,n,h,p,i,u),Zi(e,p,h,r,g,i,u),Zi(e,_,p,g,s,i,u)},c=t;s(c(-1,1,0),c(1,1,0),c(1,1,1),c(-1,1,1),n,0,.92),s(c(1,-1,0),c(-1,-1,0),c(-1,-1,1),c(1,-1,1),n*.8,0,.92),s(c(1,1,0),c(1,-1,0),c(1,-1,1),c(1,1,1),n*.4,0,.85),s(c(-1,-1,0),c(-1,1,0),c(-1,1,1),c(-1,-1,1),n*.4,0,.85),s(c(-1,-1,1),c(-1,1,1),c(1,1,1),c(1,-1,1),0,r,1)}function $i(e,t,n,r){let i=Vi(e)??[],a=j(t),o=new se(n.mesh),s=(e,t)=>r(e,t)+.02;if(o.begin(Li,`rubble`))for(let e of i){let t=Hi(e);if(e.up){let n=a()<.55,r=a()<.5?1:-1,i=(a()-.5)*.4,c=Math.cos(i),l=Math.sin(i),u=[e.a[0]*c-t[0]*l,0,e.a[2]*c-t[2]*l],d=[-u[2],0,u[0]],f=-r*(n?Math.PI/2*(.95+a()*.1):.3+a()*.3),p=Math.cos(f),m=Math.sin(f),h=(e,t)=>[e*p-t*m,e*m+t*p],g=[h(-e.hw,0),h(e.hw,0),h(-e.hw,2*e.hh),h(e.hw,2*e.hh)],_=Math.min(...g.map(e=>e[1])),v=r>0?Math.min(...g.map(e=>e[0])):Math.max(...g.map(e=>e[0])),y=r*(e.hw+.15)-v,b=(t,n,r)=>{let[i,a]=h(n*e.hw,r*2*e.hh),o=i+y,c=e.c[0]+u[0]*t*e.hl+d[0]*o,l=e.c[2]+u[2]*t*e.hl+d[2]*o;return[c,s(c,l)+(a-_),l]},x=[e.tint[0]*.7,e.tint[1]*.66,e.tint[2]*.62];Qi(o,b,.22+a()*.2,.3+a()*.3,x)}else{let n=.45+a()*.2,r=.55+a()*.15,i=(a()-.5)*.8,c=(a()-.5)*.7,l=(o,l,u)=>{let d=o*e.hl*(.98+a()*.02),f=l*e.hw,p=e.c[0]+e.a[0]*d+t[0]*f,m=e.c[2]+e.a[2]*d+t[2]*f;if(!u)return[p,s(p,m),m];let h=(o<0?n:r)*2*e.hh;return[p+e.a[0]*i+t[0]*c,s(p,m)+2*e.hh-h,m+e.a[2]*i+t[2]*c]},u=[e.tint[0]*.72,e.tint[1]*.68,e.tint[2]*.64];Qi(o,l,.3+a()*.25,.35+a()*.3,u)}}let c=e=>{let t=a()<.5?1:-1,n=Hi(e),r=e.c[0]+e.a[0]*t*(e.hl+.9+a()*.8)+n[0]*(a()-.5)*1.5,i=e.c[2]+e.a[2]*t*(e.hl+.9+a()*.8)+n[2]*(a()-.5)*1.5,c=a()*Math.PI,l=Math.cos(c),u=Math.sin(c),d=.58,f=1.2,p=a()<.4?.5+a()*.5:0,m=(e,t)=>{let n=r+l*e*d-u*t*f,a=i+u*e*d+l*t*f;return[n,s(n,a)+.03+(t>0?p:0),a]};Zi(o,m(-1,-1),m(-1,1),m(1,1),m(1,-1),e.tint,.9)};if(o.begin(Li,`rubble`))for(let e of i){a()<.45&&c(e);for(let t=0;t<1+Math.floor(a()*2);t++){let t=a()*Math.PI*2,n=Math.max(e.hl,e.hw)+.6+a()*2,r=e.c[0]+Math.cos(t)*n,i=e.c[2]+Math.sin(t)*n,c=t+(a()-.5)*1.2;Oi(o,a,[r,0,i],[Math.cos(c),0,Math.sin(c)],.6+a()*.5,1.2+a()*1.4,3,s,e.tint)}}return o.end(),{cuts:[],hides:[{section:null,partClass:null}]}}function ea(e){return e.kitPlan?.damage?.shaft??null}function ta(e,t,n,r,i,a,o,s,c){if(!e.fits(50))return;let l=N([-n[2],0,n[0]]),u=[0,1,0],d=Math.cos(o),f=Math.sin(o),p=[l[0]*d+u[0]*f,l[1]*d+u[1]*f,l[2]*d+u[2]*f],m=[-l[0]*f+u[0]*d,-l[1]*f+u[1]*d,-l[2]*f+u[2]*d],h=.3*Math.min(i,a),g=[[i-h,a],[i,a-h],[i,-(a-h)],[i-h,-a],[-(i-h),-a],[-i,-(a-h)],[-i,a-h],[-(i-h),a]],_=[g.map(()=>(c()-.5)*.35*Math.min(i,a)),g.map(()=>(c()-.5)*.35*Math.min(i,a))],v=(e,i)=>{let[a,o]=g[i],s=e*r+_[+(e>0)][i];return[t[0]+n[0]*s+p[0]*a+m[0]*o,t[1]+n[1]*s+p[1]*a+m[1]*o,t[2]+n[2]*s+p[2]*a+m[2]*o]};for(let t=0;t<8;t++){let n=(t+1)%8,r=[(g[t][0]+g[n][0])/2,(g[t][1]+g[n][1])/2],i=N([p[0]*r[0]+m[0]*r[1],p[1]*r[0]+m[1]*r[1],p[2]*r[0]+m[2]*r[1]]),a=.7+.3*Math.max(0,i[1]);e.quadUvAlong(v(-1,t),v(1,t),v(1,n),v(-1,n),i,0,[s[0]*a,s[1]*a,s[2]*a])}for(let i of[-1,1]){let a=[n[0]*i,n[1]*i,n[2]*i],o=.62,c=[t[0]+n[0]*i*r,t[1]+n[1]*i*r,t[2]+n[2]*i*r],l=[e.rawVertex(c,a,.5,.5,[s[0]*o*.85,s[1]*o*.85,s[2]*o*.85])],u=[];for(let t=0;t<8;t++){let n=v(i,t);u.push(n),l.push(e.rawVertex(n,a,g[t][0]*.5+.5,g[t][1]*.5+.5,[s[0]*o,s[1]*o,s[2]*o]))}for(let t=0;t<8;t++){let n=(t+1)%8,r=u[t],i=u[n],o=ie([r[0]-c[0],r[1]-c[1],r[2]-c[2]],[i[0]-c[0],i[1]-c[1],i[2]-c[2]]);o[0]*a[0]+o[1]*a[1]+o[2]*a[2]>=0?e.rawTriangle(l[0],l[1+t],l[1+n]):e.rawTriangle(l[0],l[1+n],l[1+t])}}}function na(e,t,n,r){let i=j(t),a=new se(n.mesh),o=e.storeys,s=o[0];if(!s)return{cuts:[],hides:[{section:null,partClass:null}]};let c=I(e),l=ea(e),[u,d]=te(e),f=o[o.length-1].y1-s.y0,p=1.2+i()*Math.min(2.3,f*.15),m=s.y0,h=s.faces.map(e=>{let t=e.width/2,n=Array.from({length:4},()=>[i()*2-1,i()*Math.PI*2]);return i=>{let a=0;for(let e=0;e<n.length;e++)a+=n[e][0]*Math.sin(i*(e+1)*2.1+n[e][1])/(e+1);let o=Math.max(0,1-(t-Math.abs(i))/.5)*.5,s=Math.max(0,r(e.origin[0]+e.u[0]*i,e.origin[2]+e.u[2]*i)+L-(e.origin[1]-m));return Math.max(.4,s+p*(1+.3*a)+o)}});for(let t of o.slice(0,2))t.faces.forEach((t,n)=>{let r=t.origin[1]-m,o=h[n],s=!1;for(let e=-.5;e<=.5&&!s;e+=.125)s=o(e*t.width)>r+.2;s&&S(a,new H(t,c?.surfaces.get(t.section)??G(t)),e,i,e=>Math.min(t.height,Math.max(.15,o(e)-r)))});let g=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},_=e.rubble.filter(e=>e.share>.005);de(a,e,_,g,u,d,i);let v=i()*Math.PI*2,y=n.fallAxis,b=y?Math.hypot(y[0],y[1]):0,x=y&&b>.001?[y[0]/b,0,y[1]/b]:[Math.cos(v),0,Math.sin(v)],C=Math.max(s.faces[0].width,s.faces[1].width)/2+.3+i()*.5,w=s.y0+p+Math.max(0,r(u,d)),T=s.faces[0].layers[s.faces[0].layers.length-1]??e.rubble[0];for(let e=0;e<o.length;e++){let t=o[e],n=Math.max(w,t.y0);if(t.y1-n<.4)continue;let r=(t.faces[0].width+t.faces[2].width)/4,s=(t.faces[1].width+t.faces[3].width)/4,c=t.y1-n>3.5?2:1,l=t.faces[0].layers[t.faces[0].layers.length-1]??T;for(let e=0;e<c;e++){let e=(t.y1-n)/c*(.85+i()*.15),o=(i()-.5)*.35,f=(i()-.5)*.5,p=[x[0]*Math.cos(o)-x[2]*Math.sin(o),0,x[0]*Math.sin(o)+x[2]*Math.cos(o)],m=u+x[0]*(C+e/2),h=d+x[2]*(C+e/2),_=Math.max(r,s)*.85;if(a.begin(t.faces[0].bucket,`rubble`)&&ta(a,[m,g(m,h)+_*.9,h],p,e/2,r,s,f,t.faces[0].layers[0]?.tint??l.tint,i),a.begin(l.bucket,`rubble`))for(let e=0;e<8;e++){let e=u+x[0]*(C-.2+i()*.6)+(i()-.5)*r*2.4,t=d+x[2]*(C-.2+i()*.6)+(i()-.5)*r*2.4,n=.12+i()*.22,o=.08+i()*.14,s=.1+i()*.2;R(a,l,e,g(e,t)+o*.4,t,n,o,s,i()*Math.PI,(i()-.5)*.9,i)}C+=e+.25+i()*.6}w=t.y1}let E=l?.crown;if(E&&a.begin(E.bucket,`rubble`)){let e=(E.x1-E.x0)/2,t=(E.z1-E.z0)/2,n=(E.y1-E.y0)/2,r=u+x[0]*(C+Math.max(e,n)),o=d+x[2]*(C+Math.max(e,n));ta(a,[r,g(r,o)+Math.min(e,t)*.7,o],x,n*.9,e*.92,t*.75,(i()-.5)*.9,E.tint,i)}a.end();let D=C;for(let e=0;e<n.pieces.capacity;e++){let e=i(),t=_[Math.floor(i()*_.length)]??T;if(!t)break;let r=u+x[0]*D*e,a=d+x[2]*D*e,o=y?.4+i()*1.2:.5+(1-e)*.5*f+i()*2,s=i()*Math.PI*2,c=t.material===`brick`?`brick`:t.material===`adobe`?`clod`:t.material===`plaster`?`plate`:`block`;if(!n.pieces.push(t.bucket,c,Math.floor(i()*4),r,o,a,0,Math.sin(s/2),0,Math.cos(s/2),.18+i()*.2,.09+i()*.1,.12+i()*.16,t.tint[0],t.tint[1],t.tint[2],x[0]*(1+i()*2)+(i()-.5),y?.5+i()*2.5:-1-i()*2,x[2]*(1+i()*2)+(i()-.5)))break}return{cuts:[],hides:[{section:null,partClass:null}]}}const ra=/* @__PURE__ */ new Set([`roof`,`regionalRoof`,`straw`,`thatch`,`hay`]),ia=/* @__PURE__ */ new Set([`roof`,`regionalRoof`,`straw`,`thatch`,`hay`]),Y=/* @__PURE__ */ new Float64Array(15),aa=/* @__PURE__ */ new Float64Array(18),oa=/* @__PURE__ */ new Float64Array(18);function sa(e,t,n,r,i){let a=0;for(let o=0;o<t;o++){let s=(o+1)%t,c=e[o*3+1],l=e[s*3+1],u=r>0?c>=n:c<=n,d=r>0?l>=n:l<=n;if(u&&(i[a*3]=e[o*3],i[a*3+1]=c,i[a*3+2]=e[o*3+2],a++),u!==d){let t=(n-c)/(l-c);i[a*3]=e[o*3]+(e[s*3]-e[o*3])*t,i[a*3+1]=n,i[a*3+2]=e[o*3+2]+(e[s*3+2]-e[o*3+2])*t,a++}}return a}function ca(e){let t=e.getAttribute(`position`);return!t||t.normalized?null:t.isInterleavedBufferAttribute?{array:t.data.array,stride:t.data.stride,offset:t.offset??0,count:t.count}:{array:t.array,stride:t.itemSize,offset:0,count:t.count}}function la(e,t,n={}){let r=ua(e,t,n),i=r.next();for(;!i.done;)i=r.next();return i.value}function*ua(e,t,{cover:n=!0}={}){if(!e||!t.storeys.length)return null;let r=(e,t)=>!ra.has(e)&&(!t.userData?.damagePiece||t.userData?.damageStands===!0)&&t.userData?.fine!==!0,i=1/0,a=-1/0,o=1/0,s=-1/0;for(let[t,n]of Object.entries(e))for(let e of n??[]){if(!r(t,e)&&!ia.has(t))continue;let n=ca(e);if(!n)continue;let{array:c,stride:l,offset:u,count:d}=n;for(let e=0,t=u;e<d;e++,t+=l){let e=c[t],n=c[t+2];e<i&&(i=e),e>a&&(a=e),n<o&&(o=n),n>s&&(s=n)}}if(!Number.isFinite(i))return null;let c=Math.max(.35,Math.max(a-i,s-o)/64),l=Math.max(1,Math.ceil(1.5/2/c)),u=l+2,d=i-u*c,f=o-u*c,p=Math.ceil((a-i)/c)+2*u+1,m=Math.ceil((s-o)/c)+2*u+1,h=p*m,g=t.storeys,_=c,v=g.map(e=>({y0:e.y0,y1:e.y1,cells:new Uint8Array(h),setback:e.faces.map(e=>new Float32Array(Math.max(1,Math.ceil(e.width/_))).fill(NaN)),cover:new Float32Array(h),segs:[],maxBack:e.faces.map(t=>{let n=1/0;for(let r of e.faces)t.out[0]*r.out[0]+t.out[2]*r.out[2]>-.9||(n=Math.min(n,Math.abs((t.origin[0]-r.origin[0])*t.out[0]+(t.origin[2]-r.origin[2])*t.out[2])));return Number.isFinite(n)?.55*n:1/0})})),y=new Uint16Array(h),b=new Uint16Array(h),x=new Uint16Array(h),S=e=>Math.max(1,Math.min(65535,Math.round(e*100)+1)),C=1/c,w=(e,t)=>{let n=Math.floor((e-d)*C),r=Math.floor((t-f)*C);return n>=0&&r>=0&&n<p&&r<m?r*p+n:-1},T=c*.5,E=(e,t,n,r)=>{let i=t>n?t:n,a=t<n?t:n;i>b[e]&&(b[e]=i),r&&(i>y[e]&&(y[e]=i),(!x[e]||a<x[e])&&(x[e]=a))},D=(e,t,n,r,i,a,o)=>{let s=(e-d)*C,c=(t-f)*C,l=(r-d)*C,u=(i-f)*C,h=Math.floor(s),g=Math.floor(c),_=Math.floor(l),v=Math.floor(u);if(h===_&&g===v){h>=0&&g>=0&&h<p&&g<m&&E(g*p+h,S(n),S(a),o);return}let y=l-s,b=u-c,x=y>0?1:-1,w=b>0?1:-1,T=y===0?1/0:Math.abs(1/y),D=b===0?1/0:Math.abs(1/b),O=y===0?1/0:(y>0?h+1-s:s-h)*T,k=b===0?1/0:(b>0?g+1-c:c-g)*D,A=0;for(let e=0;e<4096;e++){let e=Math.min(O,k,1);if(h>=0&&g>=0&&h<p&&g<m&&E(g*p+h,S(n+(a-n)*A),S(n+(a-n)*e),o),e>=1||h===_&&g===v)break;O<k?(h+=x,A=O,O+=T):(g+=w,A=k,k+=D)}},O=0;for(let[t,i]of Object.entries(e))for(let e of i??[]){O++&&(yield);let i=r(t,e),a=n&&ia.has(t)&&(!e.userData?.damagePiece||e.userData?.damageStands===!0);if(!i&&!a)continue;let o=ca(e);if(!o)continue;let{array:s,stride:l,offset:u}=o,h=e.getIndex(),g=h?h.array:null,_=g?h.count:o.count;for(let e=0;e+2<_;e+=3){for(let t=0;t<3;t++){let n=u+(g?g[e+t]:e+t)*l;Y[t*3]=s[n],Y[t*3+1]=s[n+1],Y[t*3+2]=s[n+2]}let t=Y[3]-Y[0],r=Y[4]-Y[1],a=Y[5]-Y[2],o=Y[6]-Y[0],h=Y[7]-Y[1],_=Y[8]-Y[2],y=r*_-a*h,x=a*o-t*_,E=t*h-r*o,O=Math.sqrt(y*y+x*x+E*E);if(!(O>1e-9))continue;if(!(Math.abs(x)<=.5*O)){if(!n)continue;let e=w(Y[0],Y[2]);if(e>=0&&e===w(Y[3],Y[5])&&e===w(Y[6],Y[8])){let t=S(Math.max(Y[1],Y[4],Y[7]));t>b[e]&&(b[e]=t);continue}let i=Y[6]-Y[3],s=Y[8]-Y[5],l=Math.sqrt(Math.max(t*t+a*a,o*o+_*_,i*i+s*s)),u=Math.max(1,Math.min(64,Math.ceil(l/c))),g=1/u,v=t*g,y=r*g,x=a*g,T=o*g,E=h*g,D=_*g,O=(Y[0]-d)*C,k=(Y[2]-f)*C,A=Y[1]*100,j=v*C,M=x*C,N=T*C,P=D*C,F=y*100,I=E*100;for(let e=0;e<=u;e++){let t=O+j*e,n=k+M*e,r=A+F*e;for(let i=0;i<=u-e;i++,t+=N,n+=P,r+=I){let e=Math.floor(t),i=Math.floor(n);if(e<0||i<0||e>=p||i>=m)continue;let a=i*p+e,o=Math.max(1,Math.min(65535,Math.round(r)+1));o>b[a]&&(b[a]=o)}}continue}if(n&&(D(Y[0],Y[2],Y[1],Y[3],Y[5],Y[4],i),D(Y[3],Y[5],Y[4],Y[6],Y[8],Y[7],i),D(Y[6],Y[8],Y[7],Y[0],Y[2],Y[1],i)),!i)continue;let k=Math.min(Y[1],Y[4],Y[7]),A=Math.max(Y[1],Y[4],Y[7]);for(let e=0;e<v.length;e++){let t=v[e];if(Math.min(A,t.y1)-Math.max(k,t.y0)<.05)continue;let n;if(k>=t.y0&&A<=t.y1)oa.set(Y.subarray(0,9)),n=3;else if(n=sa(Y,3,t.y0,1,aa),n<2||(n=sa(aa,n,t.y1,-1,oa),n<2))continue;let r=0,i=0,a=-1;for(let e=0;e<n;e++)for(let t=e+1;t<n;t++){let n=(oa[e*3]-oa[t*3])**2+(oa[e*3+2]-oa[t*3+2])**2;n>a&&(a=n,r=e,i=t)}let o=oa[r*3],s=oa[r*3+2],l=oa[i*3],u=oa[i*3+2];t.segs.push(o,s,l,u);let d=0;for(let e=1;e+1<n;e++){let t=oa[e*3]-oa[0],n=oa[e*3+1]-oa[1],r=oa[e*3+2]-oa[2],i=oa[(e+1)*3]-oa[0],a=oa[(e+1)*3+1]-oa[1],o=oa[(e+1)*3+2]-oa[2];{let e=n*o-r*a,s=r*i-t*o,c=t*a-n*i;d+=.5*Math.sqrt(e*e+s*s+c*c)}}let f=Math.sqrt(a),p=Math.max(1,Math.ceil(f/T))+1,m=d/Math.max(f,.001)*(Math.max(f,.02)/p)/c,h=t.cover,g=w(o,s);if(g===w(l,u)){if(g>=0)for(let e=0;e<p;e++)h[g]+=m}else{let e=p-1;for(let t=0;t<=e;t++){let n=t/e,r=w(o+(l-o)*n,s+(u-s)*n);r>=0&&(h[r]+=m)}}}}}for(let e=0;e<v.length;e++){yield;let t=v[e],n=Math.max(.6,.35*(t.y1-t.y0));for(let e=0;e<h;e++)t.cover[e]>=n&&(t.cells[e]=1);let r=g[e].faces,i=t.segs,a=S(t.y0+.7*(t.y1-t.y0)),o=t.cells;for(let e=0;e+3<i.length;e+=4){let n=i[e],s=i[e+1],c=i[e+2],l=i[e+3],u=w(n,s);if(u===w(c,l)&&(u<0||o[u]!==1||y[u]<a))continue;let d=Math.max(1,Math.ceil(Math.sqrt((c-n)*(c-n)+(l-s)*(l-s))/T));for(let e=0;e<=d;e++){let i=e/d,u=n+(c-n)*i,f=s+(l-s)*i,p=w(u,f);if(!(p<0||o[p]!==1||y[p]<a))for(let e=0;e<r.length;e++){let n=r[e],i=u-n.origin[0],a=f-n.origin[2],o=i*n.u[0]+a*n.u[2],s=-(i*n.out[0]+a*n.out[2]);if(s<-.35||s>t.maxBack[e]||Math.abs(o)>n.width/2)continue;let c=t.setback[e],l=Math.min(c.length-1,Math.max(0,Math.floor((o+n.width/2)/_)));c[l]<=s||(c[l]=s)}}}}let k=!1,A=v.map(e=>{da(e.cells,p,m,l);let t=Math.round((e.y0+.75*(e.y1-e.y0))*100)+1;for(let n=0;n<h;n++)e.cells[n]===2&&b[n]>=t&&(e.cells[n]=6);let n=_a(e.cells,p,m),r=[0];for(let e=0;e<h;e++)n[e]&&(r[n[e]]=(r[n[e]]??0)+1);let i=0;for(let e=1;e<r.length;e++)i=Math.max(i,r[e]);let a=Math.max(Math.ceil(2/(c*c)),.1*i),o=0,s=0,u=Float64Array.of(1/0,1/0,-1/0,-1/0),g=Float64Array.of(1/0,1/0,-1/0,-1/0),v=1/0,y=-1/0,x=1/0,S=-1/0;for(let t=0;t<m;t++)for(let i=0;i<p;i++){let l=t*p+i,m=e.cells[l];m&&(m===1?o++:s++,!(m&2&&r[n[l]]<a)&&(m&2&&(u[0]=Math.min(u[0],d+i*c),u[1]=Math.min(u[1],f+t*c),u[2]=Math.max(u[2],d+(i+1)*c),u[3]=Math.max(u[3],f+(t+1)*c)),v=Math.min(v,i),y=Math.max(y,i),x=Math.min(x,t),S=Math.max(S,t)))}o&&(k=!0),Number.isFinite(v)&&(g[0]=d+v*c,g[1]=f+x*c,g[2]=d+(y+1)*c,g[3]=f+(S+1)*c),Number.isFinite(u[0])||u.fill(NaN),Number.isFinite(g[0])||g.fill(NaN);let C=Number.isFinite(v)?(y-v+1)*(S-x+1):0;return{y0:e.y0,y1:e.y1,cells:e.cells,interiorBox:u,solidBox:g,interiorM2:s*c*c,share:s/Math.max(1,C-o),setback:e.setback,bin:_,labels:null}});return k?{x0:d,z0:f,cell:c,nx:p,nz:m,bands:A,top:y,...n?{over:b,base:x}:{}}:null}function da(e,t,n,r){let i=t*n,a=new Uint8Array(i),o=new Uint8Array(i);for(let i=0;i<n;i++){let n=-1/0;for(let o=0;o<t;o++)e[i*t+o]===1&&(n=o),o-n<=r&&(a[i*t+o]=1);n=1/0;for(let o=t-1;o>=0;o--)e[i*t+o]===1&&(n=o),n-o<=r&&(a[i*t+o]=1)}for(let e=0;e<t;e++){let i=-1/0;for(let s=0;s<n;s++)a[s*t+e]&&(i=s),s-i<=r&&(o[s*t+e]=1);i=1/0;for(let s=n-1;s>=0;s--)a[s*t+e]&&(i=s),i-s<=r&&(o[s*t+e]=1)}let s=new Int32Array(i).fill(-1),c=[],l=[];for(let e=0;e<t;e++)l.push(e,(n-1)*t+e);for(let e=0;e<n;e++)l.push(e*t,e*t+t-1);for(;l.length;){let e=l.pop();if(s[e]>=0||o[e])continue;s[e]=0,c.push(e);let r=e%t,i=(e-r)/t;r>0&&l.push(e-1),r<t-1&&l.push(e+1),i>0&&l.push(e-t),i<n-1&&l.push(e+t)}for(let i=1;i<=r&&c.length;i++){let r=[];for(let a of c){let o=a%t,c=(a-o)/t;for(let[a,l]of fa){let u=o+a,d=c+l;if(u<0||d<0||u>=t||d>=n)continue;let f=d*t+u;s[f]>=0||e[f]===1||(s[f]=i,r.push(f))}}c=r}let u=0;for(let t=0;t<i;t++)e[t]!==1&&s[t]<0&&(e[t]=2,u++);return u}const fa=[[1,0],[-1,0],[0,1],[0,-1]],pa=e=>e.enclosure??null;function ma(e,t,n,r){let i=pa(e)?.bands[t],a=i?.setback[n],o=e.storeys[t]?.faces[n];if(!i||!a||!o)return 0;let s=Math.floor((r+o.width/2)/i.bin);if(s<0||s>=a.length)return NaN;let c=a[s];if(Number.isFinite(c))return c;let l=a[s-1],u=a[s+1];return Number.isFinite(l)&&Number.isFinite(u)?Math.min(l,u):NaN}function ha(e,t,n,r=0,i=-1){let a=pa(e);if(!a)return null;let o=Math.max(0,Math.ceil(r/a.cell)),s=Math.floor((t-a.x0)/a.cell),c=Math.floor((n-a.z0)/a.cell);for(let e=-o;e<=o;e++)for(let t=-o;t<=o;t++){let n=s+t,r=c+e;if(n<0||r<0||n>=a.nx||r>=a.nz||t*t+e*e>o*o+1)continue;let l=r*a.nx+n;if(i>=0){if(a.bands[i]?.cells[l])return!0}else for(let e of a.bands)if(e.cells[l])return!0}return!1}function ga(e,t=.35,n=2){let r=pa(e),i=r?.bands[0];if(!r||!i)return!1;for(let e of r.bands)if(!(e.share<t))return!1;let{nx:a,nz:o,cell:s}=r,c=Math.max(1,Math.ceil(n/s)),l=new Uint8Array(a*o),u=[],d=!1;for(let e=0;e<i.cells.length;e++){if(i.cells[e]!==1||l[e])continue;d=!0,u.push(e),l[e]=1;let t=1/0,n=-1/0,r=1/0,s=-1/0;for(;u.length;){let e=u.pop(),d=e%a,f=(e-d)/a;if(d<t&&(t=d),d>n&&(n=d),f<r&&(r=f),f>s&&(s=f),n-t+1>=c||s-r+1>=c)return!1;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=d+t,r=f+e;if(n<0||r<0||n>=a||r>=o)continue;let s=r*a+n;i.cells[s]===1&&!l[s]&&(l[s]=1,u.push(s))}}}return d}function _a(e,t,n){let r=new Int32Array(t*n),i=0,a=[];for(let o=0;o<e.length;o++)if(e[o]&2&&!r[o])for(i++,a.push(o);a.length;){let o=a.pop();if(r[o]||!(e[o]&2))continue;r[o]=i;let s=o%t,c=(o-s)/t;s>0&&a.push(o-1),s<t-1&&a.push(o+1),c>0&&a.push(o-t),c<n-1&&a.push(o+t)}return r}Object.freeze({material:`metal`,bucket:`structureMetal`,tint:[.42,.42,.44],thicknessM:.2,share:1});function va(e,t,n){let r=ha(e,t,n,.75);if(r!==null)return r;let i=e.intact;if(!i||!i.cells||!(i.planFill<.5))return null;let a=i.maxX-i.minX,o=i.maxZ-i.minZ;if(!(a>0&&o>0))return null;let s=Math.floor((t-i.minX)/a*32),c=Math.floor((n-i.minZ)/o*32);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=s+t,r=c+e;if(n>=0&&n<32&&r>=0&&r<32&&i.cells[r*32+n])return!0}return!1}const ya=/* @__PURE__ */ new Set([`brick`,`stone`,`rubble`,`concrete`,`adobe`,`plaster`,`infill`,`earth`]),ba=/watertower|windmill|mill-wheel|mast|pylon|lattice|headframe|gantry|derrick|crane|radar|antenna|aerial|repeater/i;function xa(e){return typeof e==`string`&&ba.test(e)}function Sa(e){let t=e.kitPlan;if(t?.damage?.lattice)return!0;for(let e of t?.bodies??[])if(e.kitPlan?.damage?.lattice)return!0;return!1}function Ca(e,t=null){if(Sa(e)||e.intact?.frame||xa(t)||ga(e))return`frame`;let n=wa(e);return n&&ya.has(n.material)?`masonry`:`skin`}function wa(e){let t=e.storeys[0]?.faces[0]?.layers;return t&&t.length?t[t.length-1]:e.rubble.length?Ta(e.rubble):null}function Ta(e){let t=e[0];for(let n of e)n.share>t.share&&(t=n);return t}let Ea=()=>null;const Da=[.032,.028,.025],Oa=[.36,.27,.19],ka=[1,1,1],Aa=[`front`,`right`,`back`,`left`],ja=/barn|granary|shed|depot|mill|warehouse|hangar|garage|stable|hall|works|factory|foundry|silo/i,Ma=[`regionalStone`,`stone`,`regionalPlaster`,`regionalPlaster2`,`regionalPlaster3`,`plaster`,`plaster2`,`plaster3`,`structureMetal`,`steel`,`wood`,`structureWood`,`baked`,`dark`],Na=/* @__PURE__ */ new Set([`roof`,`regionalRoof`]);function Pa(e){let t=/* @__PURE__ */ new Map;for(let[n,r]of Object.entries(e))for(let e of r??[]){e.boundingBox||e.computeBoundingBox();let r=e.boundingBox;if(!r||r.isEmpty())continue;let i=r.max.x-r.min.x,a=r.max.y-r.min.y,o=r.max.z-r.min.z,s=t.get(n)??{area:0,minY:1/0,maxY:-1/0,tint:[0,0,0],tinted:0};s.area+=2*(i*a+a*o+o*i),s.minY=Math.min(s.minY,r.min.y),s.maxY=Math.max(s.maxY,r.max.y);let c=e.getAttribute(`color`);if(c){let e=Math.max(1,Math.floor(c.count/64));for(let t=0;t<c.count;t+=e)s.tint[0]+=c.getX(t),s.tint[1]+=c.getY(t),s.tint[2]+=c.getZ(t),s.tinted++}t.set(n,s)}return t}const Fa=e=>e&&e.tinted?[e.tint[0]/e.tinted,e.tint[1]/e.tinted,e.tint[2]/e.tinted]:ka;function Ia(e,t,n){if(e===`regionalStone`||e===`stone`){let r=n?.stoneKind;return[{material:r===`brick`?`brick`:r===`block`?`concrete`:r===`rubble`||r===`fieldstone`||r===`greywacke`?`rubble`:`stone`,bucket:e,tint:t,thicknessM:.45,share:1}]}if(e===`wood`||e===`structureWood`||e===`dark`)return[{material:`plank`,bucket:e,tint:t,thicknessM:.1,share:1}];if(e===`structureMetal`||e===`steel`)return[{material:`metal`,bucket:e,tint:t,thicknessM:.02,share:1}];if(e===`baked`||n?.concrete&&/plaster2/i.test(e))return[{material:`concrete`,bucket:e,tint:t,thicknessM:.25,share:1}];let r=n?.earth?`adobe`:n?.stoneKind===`brick`?`brick`:`rubble`;return[{material:`plaster`,bucket:e,tint:t,thicknessM:.03,share:1},{material:r,bucket:r===`adobe`?e:`stone`,tint:r===`adobe`?t:ka,thicknessM:.4,share:1}]}function La(e,t,n){if(e===`straw`)return{material:`thatch`,bucket:e,tint:t,thicknessM:.35,share:1};let r=n?.roofKind,i=r===`slate`?`slate`:r===`sheet`||r===`asbestos`?`metal`:r===`shingle`?`plank`:`tile`;return{material:i,bucket:e,tint:t,thicknessM:i===`metal`?.01:.04,share:1}}function Ra(e,t,n,r,i,a,o,s,c){let l={front:{origin:[n,i,r+t/2],u:[1,0,0],out:[0,0,1],width:e},right:{origin:[n+e/2,i,r],u:[0,0,-1],out:[1,0,0],width:t},back:{origin:[n,i,r-t/2],u:[-1,0,0],out:[0,0,-1],width:e},left:{origin:[n-e/2,i,r],u:[0,0,1],out:[-1,0,0],width:t}};return Aa.map((e,t)=>({name:e,...l[e],height:a,section:o+t,bucket:c,layers:s,openings:[],members:[],masonry:null}))}function za(e,t){for(let n of e.glass??[]){let e=n.boundingBox;if(!e||e.isEmpty())continue;let r=(e.min.x+e.max.x)/2,i=(e.min.y+e.max.y)/2,a=(e.min.z+e.max.z)/2,o=t.find(e=>i>=e.y0&&i<e.y1)??t[t.length-1];if(!o)continue;let s=null,c=1/0;for(let e of o.faces){let t=Math.abs((r-e.origin[0])*e.out[0]+(a-e.origin[2])*e.out[2]);t<c&&(c=t,s=e)}if(!s||c>1.5)continue;let l=(r-s.origin[0])*s.u[0]+(a-s.origin[2])*s.u[2],u=Math.abs(s.u[0])>.5?e.max.x-e.min.x:e.max.z-e.min.z,d={kind:`window`,u:l,w:Math.max(.3,u),y0:e.min.y-o.y0,h:Math.max(.3,e.max.y-e.min.y),reveal:.2};s.openings.push(d)}}const Ba=/* @__PURE__ */ new Set([`glass`,`curtain`,`roof`,`regionalRoof`,`straw`,`thatch`,`hay`]),Va=.5;function Ha(e,t){let n=Math.max(1,Math.ceil(t/Va)),r=new Float64Array(n*4);for(let e=0;e<n;e++)r[e*4]=1/0,r[e*4+1]=1/0,r[e*4+2]=-1/0,r[e*4+3]=-1/0;for(let[t,i]of Object.entries(e))if(!Ba.has(t))for(let e of i??[]){if(e.userData?.damagePiece||e.userData?.fine===!0)continue;let t=e.getAttribute(`position`);if(!t)continue;let i=e.getIndex(),a=i?i.count:t.count,o=ve(t),s=i?me(i):null,c=e=>o?o[e*3]:t.getX(e),l=e=>o?o[e*3+1]:t.getY(e),u=e=>o?o[e*3+2]:t.getZ(e);for(let e=0;e+2<a;e+=3){let t=i?s?s[e]:i.getX(e):e,a=i?s?s[e+1]:i.getX(e+1):e+1,o=i?s?s[e+2]:i.getX(e+2):e+2,d=c(t),f=l(t),p=u(t),m=c(a)-d,h=l(a)-f,g=u(a)-p,_=c(o)-d,v=l(o)-f,y=u(o)-p,b=g*_-m*y,x=Math.hypot(h*y-g*v,b,m*v-h*_);if(!(x>1e-9)||Math.abs(b)>.5*x)continue;let S=Math.max(1,Math.min(48,Math.ceil(Math.max(Math.hypot(m,h,g),Math.hypot(_,v,y))/Va)));for(let e=0;e<=S;e++)for(let t=0;t<=S-e;t++){let i=d+(m*e+_*t)/S,a=f+(h*e+v*t)/S,o=p+(g*e+y*t)/S,s=Math.min(n-1,Math.max(0,Math.floor(a/Va)))*4;i<r[s]&&(r[s]=i),o<r[s+1]&&(r[s+1]=o),i>r[s+2]&&(r[s+2]=i),o>r[s+3]&&(r[s+3]=o)}}}let i=0,a=new Float64Array(n);for(let e=0;e<n;e++)a[e]=r[e*4+2]>r[e*4]?(r[e*4+2]-r[e*4])*Math.max(.1,r[e*4+3]-r[e*4+1]):0,i=Math.max(i,a[e]);if(!(i>0))return t;for(let e=n-1;e>=0;e--)if(a[e]>=.45*i)return Math.min(t,(e+1)*Va);return t}function Ua(e,t){let n=Math.min(.5,t*.2),r=la(e,{storeys:[{index:0,y0:n,y1:Math.max(n+.5,t),jetty:[0,0,0,0],framed:!1,faces:[],floor:null}]},{cover:!1}),i=r?.bands[0];if(!r||!i)return null;let a=r.cell*1.5,o=null;if(i.interiorM2>=4&&Number.isFinite(i.interiorBox[0])){let e=i.solidBox,t=i.interiorBox;o=[Math.max(e[0],t[0]-a),Math.max(e[1],t[1]-a),Math.min(e[2],t[2]+a),Math.min(e[3],t[3]+a)]}else Number.isFinite(i.solidBox[0])&&(o=[i.solidBox[0],i.solidBox[1],i.solidBox[2],i.solidBox[3]]);if(!o)return null;let s=1/0,c=-1/0,l=1/0,u=-1/0;for(let[n,r]of Object.entries(e))if(!Ba.has(n))for(let e of r??[]){if(e.userData?.damagePiece||e.userData?.fine===!0)continue;e.boundingBox||e.computeBoundingBox();let n=e.boundingBox;!n||n.isEmpty()||n.max.y-n.min.y<Math.min(.6*t,2.4)||(s=Math.min(s,n.min.x),c=Math.max(c,n.max.x),l=Math.min(l,n.min.z),u=Math.max(u,n.max.z))}let d=a+r.cell*.01;return Math.abs(o[0]-s)<=d&&(o[0]=s),Math.abs(o[1]-l)<=d&&(o[1]=l),Math.abs(o[2]-c)<=d&&(o[2]=c),Math.abs(o[3]-u)<=d&&(o[3]=u),o}function Wa(e){let t=Ea(e.style),n=Pa(e.parts),r=`stone`,i=-1;for(let e of Ma){let t=n.get(e);t&&t.area>i&&(i=t.area,r=e)}let a=[...n.keys()].find(e=>Na.has(e))??(n.has(`straw`)?`straw`:null),o=a?n.get(a):void 0,s=0;for(let e of n.values())s=Math.max(s,e.maxY);let c=Math.max(1,Number.isFinite(e.h)&&e.h>0?Math.max(e.h,s):s),l=o&&o.minY>1?Math.min(o.minY,c):Math.max(1,Ha(e.parts,c)),u=Math.max(1,Math.min(12,Math.round(l/3))),d=Ua(e.parts,l),f=d?Math.max(1,d[2]-d[0]):e.w,p=d?Math.max(1,d[3]-d[1]):e.d,m=d?(d[0]+d[2])/2:0,h=d?(d[1]+d[3])/2:0,g=l/u,_=Fa(n.get(r)),v=Ia(r,_,t),y=v.some(e=>e.material===`concrete`),b=[];for(let e=0;e<u;e++){let t=e*g;b.push({index:e,y0:t,y1:t+g,jetty:[0,0,0,0],framed:!1,faces:Ra(f,p,m,h,t,g,e*4,v,r),floor:e===0?null:{thicknessM:y?.25:.22,structure:y?{material:`concrete`,bucket:r,tint:_,thicknessM:.25,share:1}:{material:`timber`,bucket:`wood`,tint:Oa,thicknessM:.22,share:1},joistPitchM:y?0:.6}})}za(e.parts,b);let x=null;if(a&&o){let e=Math.max(0,o.maxY-l),n=Math.max(.5,Math.min(f,p)/2);x={kind:e>.6?`gable`:`flat`,section:u*4,pitchDeg:Math.atan2(e,n)*180/Math.PI,eaveY:l,ridgeY:Math.max(l,o.maxY),thicknessM:.2,covering:La(a,Fa(o),t),structure:y?{material:`concrete`,bucket:r,tint:_,thicknessM:.2,share:1}:{material:`timber`,bucket:`wood`,tint:Oa,thicknessM:.16,share:1},battenPitchM:.35,rafterPitchM:.9,slabs:[]}}let S=v.some(e=>e.material===`brick`||e.material===`stone`||e.material===`rubble`||e.material===`concrete`||e.material===`adobe`),C=[];for(let e of v)C.push({...e,share:e.material===`plaster`?.1:.6});return x&&C.push({...x.covering,share:.2}),(n.has(`wood`)||n.has(`structureWood`))&&C.push({material:`timber`,bucket:n.has(`wood`)?`wood`:`structureWood`,tint:Oa,thicknessM:.2,share:.1}),{structureIdx:e.structureIdx,kit:`default`,seed:e.seed,massClass:e.massClass,placement:e.placement,w:f,d:p,h:c,plinth:null,storeys:b,roof:x,chimneys:[],interior:{color:Da,open:ja.test(e.builder)},rubble:C,remnant:{stubHeightM:Math.min(1.4,.3*l),corners:S,chimneys:!1}}}function Ga(e,t,n,r,i,a,o,s,c,l=1){let u=Math.cos(s),d=Math.sin(s),f=(e,s,c)=>{let l=e*i,f=c*o;return[t+l*u+f*d,n+s*a,r-l*d+f*u]},p=[[[0,1,0],[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]],[[0,-1,0],[[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]],[[1,0,0],[[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]],[[-1,0,0],[[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]],[[0,0,1],[[1,-1,1],[-1,-1,1],[-1,1,1],[1,1,1]]],[[0,0,-1],[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]]]],m=c[0]*l,h=c[1]*l,g=c[2]*l;for(let[t,n]of p){let r=t[0]*u+t[2]*d,i=-t[0]*d+t[2]*u,a=n.map(([n,a,o],s)=>{let c=f(n,a,o);return e.vertex(c[0],c[1],c[2],r,t[1],i,+(s===1||s===2),+(s>=2),m,h,g)});e.triangle(a[0],a[1],a[2]),e.triangle(a[0],a[2],a[3])}}const Ka=(e,t)=>e.vertices+t*24<=e.capacity;function qa(e){switch(e){case`brick`:return{shape:`brick`,size:.24};case`stone`:return{shape:`block`,size:.4};case`rubble`:return{shape:`stone`,size:.3};case`concrete`:return{shape:`plate`,size:.45};case`adobe`:return{shape:`clod`,size:.3};case`plaster`:return{shape:`plate`,size:.25};case`timber`:return{shape:`beam`,size:.6};case`plank`:return{shape:`splinter`,size:.5};case`metal`:return{shape:`sheet`,size:.6};case`glass`:return{shape:`shard`,size:.12};case`tile`:return{shape:`tile`,size:.3};case`slate`:return{shape:`slate`,size:.3};case`thatch`:return{shape:`straw`,size:.5};case`earth`:return{shape:`clod`,size:.4};default:return{shape:`chunk`,size:.3}}}function Ja(e,t,n,r,i,a,o,s,c,l=1){let u=qa(t.material),d=u.size*l*(.7+n()*.6),f=n(),p=n()*Math.PI*2,m=n()*Math.PI*2,h=Math.sqrt(1-f),g=Math.sqrt(f),_=u.shape===`plate`||u.shape===`sheet`||u.shape===`tile`||u.shape===`slate`;return e.push(t.bucket,u.shape,Math.floor(n()*4),r,i,a,h*Math.sin(p),h*Math.cos(p),g*Math.sin(m),g*Math.cos(m),d,d*(_?.15:.6),d*.8,t.tint[0],t.tint[1],t.tint[2],o,s,c)}function Ya(e,t,n){let r=e.storeys[Math.max(0,Math.min(e.storeys.length-1,t))],i=r?.faces.find(e=>e.name===n);return r&&i?{storey:r,face:i}:null}const Xa=e=>e.layers.reduce((e,t)=>e+t.thicknessM,0)||.3;function Za(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=Math.atan2(t.out[0],t.out[2]),h=Math.ceil(2*c/u);for(let g=0;g<h&&Ka(e,1);g++){let h=-c+(g+.5)*u;if(a+h-u*.5<.02)continue;let _=Math.sqrt(Math.max(0,c*c-h*h)),v=Math.abs(h)<s?Math.sqrt(s*s-h*h):0,y=v>0?[[-_,-v],[v,_]]:[[-_,_]];for(let[s,g]of y){let _=s-r()*c*.04,v=g+r()*c*.04,y=Math.max(1,Math.round((v-_)/l)),b=(v-_)/y;for(let s=0;s<y&&Ka(e,1);s++){let c=_+(s+.5)*b,l=-(d+(f-d)*(.5+(r()-.5)*.2));Ga(e,i+t.u[0]*c+t.out[0]*l,a+h,o+t.u[2]*c+t.out[2]*l,b*.5*(1+r()*.08),u*.5*(.96+r()*.08),Math.max(.004,(f-d)*.4),m+(r()-.5)*.04,n.tint,p*(.8+r()*.2))}}}}function Qa(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=Math.atan2(t.out[0],t.out[2]),v=0;for(let e=0;e<48;e++)v=Math.max(v,m(e/48*Math.PI*2));let y=c*v,b=Math.ceil(2*y/u),x=Math.ceil(2*y/l)+1,S=e=>{if(!g)return!0;for(let[t,n]of g)if(((e-t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)<=n)return!0;return!1};for(let g=0;g<b&&Ka(e,1);g++){let v=-y+(g+.5)*u;if(a+v-u*.5<.02)continue;let b=(g%2?.5:0)*l+(r()-.5)*l*.2,C=!1,w=!0;for(let g=0;g<x&&Ka(e,1);g++){let x=-y+(g-.5)*l+b,T=Math.hypot(x,v),E=Math.atan2(v,x),D=m(E);if(!(T>=s*D&&T<=c*D&&S(E))){C=!1;continue}if(C||(C=!0,w=r()>=h),!w)continue;let O=-(d+(f-d)*(.5+(r()-.5)*.2));Ga(e,i+t.u[0]*x+t.out[0]*O,a+v,o+t.u[2]*x+t.out[2]*O,l*.5*(.92+r()*.12),u*.5*(.96+r()*.08),Math.max(.004,(f-d)*.4),_+(r()-.5)*.06,n.tint,p*(.8+r()*.2))}}}const $a=/* @__PURE__ */ new Set([`plaster`,`brick`,`stone`,`rubble`,`concrete`,`adobe`]);function eo(e,t,n){let r=j(t),i=n.pieces,a=n.mesh,o=[],s=e.storeys[0],c=s?[...s.faces].filter(e=>e.width>=2.5&&e.layers.length&&$a.has(e.layers[0].material)).sort((e,t)=>t.width-e.width).slice(0,2):[];for(let t of c){let n=t.layers[0],i=t.layers[t.layers.length-1],c=n!==i,l=.3+r()*.2,u=null,d=s.faces.indexOf(t),f=0;for(let n=0;n<6&&!u;n++){let n=(r()-.5)*Math.max(0,t.width-2*l-.6),i=.45+l+r()*Math.max(0,t.height-2*l-.75),a=t.openings.every(e=>Math.abs(n-e.u)>e.w/2+l+.25||i+l+.25<e.y0||i-l-.25>e.y0+e.h),o=ma(e,0,d,n-l),s=ma(e,0,d,n),c=ma(e,0,d,n+l),p=Number.isFinite(o)&&Number.isFinite(s)&&Number.isFinite(c)&&Math.max(o,s,c)-Math.min(o,s,c)<=.15;a&&p&&(u=[n,i],f=s)}if(!u)continue;let p=t.origin[0]+t.u[0]*u[0]-t.out[0]*f,m=t.origin[2]+t.u[2]*u[0]-t.out[2]*f,h=s.y0+u[1],g=qa(i.material).size,_=Math.max(g,l*.7),v=_*.5,y=c?n.thicknessM:0,b=Math.atan2(t.out[0],t.out[2]);a.begin(i.bucket,`rim`)&&(Za(a,t,i,r,p,h,m,0,l,_,v,y+(c?.005:.025),y+.07,.85),Ka(a,1)&&Ga(a,p-t.out[0]*(y+.08),h,m-t.out[2]*(y+.08),l*1.1,l*1.1,.01,b,i.tint,.45),a.end()),c&&a.begin(n.bucket,`rim`)&&(Za(a,t,n,r,p,h,m,l*.95,l*1.12,Math.max(.12,l*.45),Math.max(.06,l*.22),.002,y,1),a.end()),o.push({x:p,y:h,z:m,nx:t.out[0],nz:t.out[2],radiusM:l,depthM:y+.03,outsideM:.01})}for(let t of e.storeys.slice(0,2))for(let e of t.faces){let n=e.layers[0];if(n){for(let a=0;a<3&&i.count<i.capacity;a++){let a=(r()-.5)*e.width*.9,o=t.y0+r()*e.height;Ja(i,n,r,e.origin[0]+e.u[0]*a+e.out[0]*.05,o,e.origin[2]+e.u[2]*a+e.out[2]*.05,e.out[0]*(.5+r()),.5+r(),e.out[2]*(.5+r()),.6)}for(let n of e.openings){let a={material:`glass`,bucket:`glass`,tint:ka,thicknessM:.01,share:1};for(let o=0;o<2&&i.count<i.capacity;o++){let o=n.u+(r()-.5)*n.w,s=t.y0+n.y0+r()*n.h;Ja(i,a,r,e.origin[0]+e.u[0]*o+e.out[0]*.1,s,e.origin[2]+e.u[2]*o+e.out[2]*.1,e.out[0]*(1+r()),r(),e.out[2]*(1+r()))}}}}return{cuts:o,hides:[{section:null,partClass:`glass`}]}}function to(e,t,n){let r=j(t.seed),i=Ya(e,t.storey,t.face);if(!i)return{cuts:[],hides:[]};let{storey:a,face:o}=i,s=Xa(o),c=Number.isFinite(t.setback)?t.setback:0,l=o.origin[0]+o.u[0]*t.u-o.out[0]*c,u=o.origin[2]+o.u[2]*t.u-o.out[2]*c,d=a.y0+t.y,f=Math.max(.15,t.radiusM),p=n.mesh,m=o.layers[o.layers.length-1]??o.layers[0],h=o.layers[0],g=Math.max(qa(m.material).size,f*.4),_=g*.5,v=e=>E(e,t.seed)/.8,y=a.faces.indexOf(o),b=!e.enclosure||[-1.3,1.3].every(n=>{let r=ma(e,a.index,y,t.u+n*f);return Number.isFinite(r)&&Math.abs(r-c)<=.25});b&&p.begin(m.bucket,`rim`)&&(Qa(p,o,m,r,l,d,u,f*.75,f*1.25,g,_,s*.1,s*.9,.95,v,1/3,null),p.end());let x=h!==m&&b?f*1.45:0;if(x>0&&p.begin(m.bucket,`rim`)){let e=Math.max(qa(m.material).size,f*.6),t=[],n=2+ +(r()<.5),i=r()*Math.PI*2;for(let e=0;e<n;e++){let e=(.3+r()*.25)*Math.PI*(3/n);t.push([i,e]),i+=Math.PI*2/n+(r()-.5)*.6}Qa(p,o,m,r,l,d,u,f,x*1.2,e,e*.5,h.thicknessM+.004,h.thicknessM+.07,.85,v,.2,t),p.end()}if(p.begin(`dark`,`room`)){let t=Math.atan2(o.out[0],o.out[2]),n=e.interior.open?-Math.min(e.w,e.d)*.9:-s-.6;Ga(p,l+o.out[0]*n,d,u+o.out[2]*n,f*1.5,f*1.5,.05,t,e.interior.color);for(let n of e.storeys){if(!n.floor||Math.abs(n.y0-d)>f)continue;let e=Math.sqrt(Math.max(0,f*f-(n.y0-d)**2));Ga(p,l+o.out[0]*(-s-.3),n.y0,u+o.out[2]*(-s-.3),e,n.floor.thicknessM/2,.3,t,n.floor.structure.tint,.8)}p.end()}let S=n.pieces,C=Number.isFinite(t.dirX)?t.dirX:-o.out[0],w=Number.isFinite(t.dirZ)?t.dirZ:-o.out[2];for(let e=0;e<24&&S.count<S.capacity;e++){let n=r()*Math.PI*2,i=f*Math.sqrt(r()),a=2+r()*(t.cause===`kinetic`?4:7);Ja(S,e%4==0?h:m,r,l+o.u[0]*Math.cos(n)*i,d+Math.sin(n)*i,u+o.u[2]*Math.cos(n)*i,C*a+(r()-.5)*2,1+r()*3,w*a+(r()-.5)*2)}let T={x:l,y:d,z:u,nx:o.out[0],nz:o.out[2],radiusM:f,depthM:s+.2,outsideM:.3};return{cuts:x>0?[{x:l,y:d,z:u,nx:o.out[0],nz:o.out[2],radiusM:x,depthM:h.thicknessM+.02,outsideM:.01},T]:[T],hides:[]}}function no(e,t,n,r,i){let a=t.index===0?t.y0+Math.min(1,n.height*.5):t.y0,o=t.y0+n.height,s=Xa(n),c=n.layers[0],l=n.layers[n.layers.length-1]??c,u=Math.atan2(n.out[0],n.out[2]),d=(e,t)=>[n.origin[0]+n.u[0]*e-n.out[0]*t,n.origin[2]+n.u[2]*e-n.out[2]*t],f=i.mesh,p=t.faces.indexOf(n);if(f.begin(l.bucket,`remnant`)){let i=Math.max(.2,qa(l.material).size),o=i*.5,c=Math.max(1,Math.round(n.width/i)),m=n.width/c;for(let i=0;i<c&&Ka(f,2);i++){let c=-n.width/2+(i+.5)*m,h=ma(e,t.index,p,c),g=r()<.4?2:1;for(let e=0;e<g;e++){let t=(r()-.5)*m*.1,n=s*(.5+(r()-.5)*.1),i=.88+r()*.1,p=.85+r()*.3,g=(r()-.5)*.06,_=.78+r()*.2;if(!Number.isFinite(h))continue;let[v,y]=d(c+t,h+n);Ga(f,v,a+(e+.5)*o*p-o*.35,y,m*.5*i,o*.5,s*.4,u+g,l.tint,_)}}f.end()}if(f.begin(`dark`,`room`)){let r=Math.abs(n.out[0])>Math.abs(n.out[2])?e.w:e.d,i=e.interior.open?r*.9:Math.max(s+.6,r-s-.1),c=(a+o)/2,l=Math.max(.05,(o-a)/2),[p,m]=d(0,i);Ga(f,p,c,m,n.width/2,l,.05,u,e.interior.color);let[h,g]=d(0,i/2);Ga(f,h,t.y0+.02,g,n.width/2,.02,i/2,u,e.interior.color,1.4),e.storeys[t.index+1]&&Ga(f,h,o-.02,g,n.width/2,.02,i/2,u,e.interior.color,.8),f.end()}let m=i.pieces,h=Math.max(.1,o-a),g=Math.min(160,Math.max(40,Math.round(n.width*h*5)));for(let e=0;e<g&&m.count<m.capacity;e++){let t=(r()-.5)*n.width,i=a+r()*h,[o,s]=d(t,-.05),u=.6+r()*1.6+(i-a)*.25;Ja(m,e%4==0?c:l,r,o,i,s,n.out[0]*u+n.u[0]*(r()-.5)*.6,-r()*.8,n.out[2]*u+n.u[2]*(r()-.5)*.6,e<6?3+r()*2:1)}let _={material:`glass`,bucket:`glass`,tint:ka,thicknessM:.01,share:1};for(let e of n.openings)if(!(t.y0+e.y0+e.h<a))for(let i=0;i<4&&m.count<m.capacity;i++){let i=e.u+(r()-.5)*e.w,a=t.y0+e.y0+r()*e.h,[o,s]=d(i,-.1);Ja(m,_,r,o,a,s,n.out[0]*(1+r()),r(),n.out[2]*(1+r()))}return{cuts:[],hides:[{section:n.section,partClass:null}]}}function ro(e,t,n,r){let i=j(n),a=e.roof;if(!a||a.section!==t){for(let n of e.storeys){let a=n.faces.find(e=>e.section===t);if(a&&a.layers.length)return no(e,n,a,i,r)}return{cuts:[],hides:[]}}let o=r.pieces,[s,c]=O(e);for(let t=0;t<120&&o.count<o.capacity;t++){let t=s+(i()-.5)*e.w,n=c+(i()-.5)*e.d,r=a.eaveY+(a.ridgeY-a.eaveY)*(1-Math.abs(t-s)/Math.max(.5,e.w/2))*i();Ja(o,a.covering,i,t,r,n,(t-s)*.3+(i()-.5),i(),(n-c)*.3+(i()-.5))}return{cuts:[],hides:[{section:null,partClass:`roof`}]}}function io(e,t,n,r){let i=j(n),a=e.storeys[t];if(!a)return{cuts:[],hides:[]};let o=r.pieces,s=e.w/2*.9,c=e.d/2*.9,[l,u]=O(e);if(a.floor){let e=a.floor.structure;for(let t=0;t<90&&o.count<o.capacity;t++)Ja(o,e,i,l+(i()*2-1)*s,a.y0,u+(i()*2-1)*c,(i()-.5)*.8,-.5-i()*1.5,(i()-.5)*.8,t<8?2.5:1)}for(let t=0;t<60&&o.count<o.capacity&&e.rubble.length;t++){let n=e.rubble[t%e.rubble.length];Ja(o,n,i,l+(i()*2-1)*s,a.y0+i()*(a.y1-a.y0),u+(i()*2-1)*c,(i()-.5)*.6,-1-i()*2,(i()-.5)*.6)}return{cuts:[],hides:a.faces.map(e=>({section:e.section,partClass:null}))}}function ao(e,t,n){let r=j(t),i=n.mesh,a=e.storeys[0];if(!a)return{cuts:[],hides:[{section:null,partClass:null}]};let o=e.remnant.stubHeightM;for(let t=0;t<a.faces.length;t++){let n=a.faces[t],s=n.layers[n.layers.length-1]??n.layers[0];if(!i.begin(s.bucket,`remnant`))continue;let c=Math.atan2(n.out[0],n.out[2])+Math.PI/2,l=Xa(n),u=Math.max(2,Math.round(n.width/1.5));for(let a=0;a<u&&Ka(i,1);a++){let d=-n.width/2+a/u*n.width,f=-n.width/2+(a+1)/u*n.width,p=o*(e.remnant.corners&&(a===0||a===u-1)?1.2+r()*.6:.3+r()*.7),m=.85+r()*.15;if(p<.1)continue;let h=(d+f)/2,g=ma(e,0,t,h);Number.isFinite(g)&&Ga(i,n.origin[0]+n.u[0]*h-n.out[0]*(g+l/2),p/2,n.origin[2]+n.u[2]*h-n.out[2]*(g+l/2),(f-d)/2,p/2,l/2,c,s.tint,m)}i.end()}let s=Ca(e)===`frame`?.2:1,c=e.rubble.reduce((e,t)=>e+t.share,0)||1,l={x:e.w/2+2,z:e.d/2+2},[u,d]=O(e);for(let t of e.rubble){if(!i.begin(t.bucket,`rubble`))continue;let n=qa(t.material).size,a=Math.round(t.share/c*Math.min(400,(i.capacity-i.vertices)/24)*s);for(let o=0;o<a&&Ka(i,1);o++){let a=u+(r()*2-1)*l.x,o=d+(r()*2-1)*l.z,s=ha(e,a,o,1.5);if(s===!1||s===null&&va(e,a,o)===!1)continue;let c=k(e,a,o);if(c<.05&&r()<.7)continue;let f=n*(.8+r()*1.6);Ga(i,a,Math.max(f*.3,c-f*.25),o,f*(.6+r()*.6),f*(.25+r()*.35),f*(.5+r()*.5),r()*Math.PI,t.tint,.7+r()*.3)}i.end()}let f=n.pieces,p=e.roof?e.roof.eaveY:e.h;for(let t=0;t<240&&f.count<f.capacity;t++){let n=e.rubble[t%Math.max(1,e.rubble.length)],i=a.faces[t%a.faces.length],o=(r()-.5)*i.width;Ja(f,n,r,i.origin[0]+i.u[0]*o,p*(.4+r()*.6),i.origin[2]+i.u[2]*o,-i.out[0]*r()*2,-r()*2,-i.out[2]*r()*2)}return{cuts:[],hides:[{section:null,partClass:null}]}}const oo=Object.freeze({id:`default`,describe:Wa,damaged:eo,breach:to,sectionDown:ro,storeyDown:io,collapse:ao});D(oo);function so(e,t,n,r,i=null){let a=j(t),o=new se(n.mesh),s=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},c=Math.hypot(e.b[0]-e.a[0],e.b[2]-e.a[2])||1,l=[(e.b[0]-e.a[0])/c,0,(e.b[2]-e.a[2])/c],u=[-l[2],0,l[0]],d=t=>((t.x0+t.x1)/2-e.a[0])*l[0]+((t.z0+t.z1)/2-e.a[2])*l[2];if(o.begin(e.concrete.bucket,`remnant`))for(let t of[...e.blocks,...e.piers]){let n=i??e.concrete.tint,r=.88+a()*.1,s=[n[0]*r,n[1]*r,n[2]*r];W(o,[(t.x0+t.x1)/2,t.y0,(t.z0+t.z1)/2],[(t.x0+t.x1)/2,t.y1,(t.z0+t.z1)/2],Math.max(.1,t.z1-t.z0),Math.max(.1,t.x1-t.x0),[1,0,0],s)}let f=[0,...e.piers.map(d).sort((e,t)=>e-t),c],p=t=>{let n=-1/0;for(let r of e.piers)Math.abs(d(r)-t)<.8&&(n=Math.max(n,r.y1));return n};if(o.begin(`structureMetal`,`rubble`)){for(let t=0;t+1<f.length;t++){let n=f[t]+.15,r=f[t+1]-.15;if(r-n<.6)continue;let i=(a()-.5)*e.r*.8,c=e.r*(.6+a()*.2),d=[e.a[0]+l[0]*n+u[0]*i,0,e.a[2]+l[2]*n+u[2]*i],m=[e.a[0]+l[0]*r+u[0]*i,0,e.a[2]+l[2]*r+u[2]*i],h=t%2==0,g=p(f[t]),_=p(f[t+1]),v=(h&&Number.isFinite(g)?g:s(d[0],d[2]))+c,y=(!h&&Number.isFinite(_)?_:s(m[0],m[2]))+c,b=[(d[0]+m[0])/2,(v+y)/2,(d[2]+m[2])/2],x=Math.hypot(m[0]-d[0],y-v,m[2]-d[2])||1;ta(o,b,[(m[0]-d[0])/x,(y-v)/x,(m[2]-d[2])/x],x/2,e.r,c,(a()-.5)*.5,e.paint,a)}for(let t of e.piers){let n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,i=(a()<.5?-1:1)*(.4+a()*.5);for(let a of[-1,1]){let s=[n+u[0]*a*e.r*.92,t.y1+.1,r+u[2]*a*e.r*.92],c=[s[0]+l[0]*i,t.y1+e.r*.5,s[2]+l[2]*i];W(o,s,c,.22,.3,[0,1,0],e.dark)}}}o.end();for(let t=0;t<n.pieces.capacity;t++){let t=a(),r=[e.a[0]+l[0]*c*t+(a()-.5)*2,.6+a()*e.r,e.a[2]+l[2]*c*t+(a()-.5)*2];if(!A(n.pieces,a,`structureMetal`,a()<.6?`sheet`:`beam`,r,[.3+a()*.4,.03,.3+a()*.5],e.paint,3))break}return{cuts:[],hides:[{section:null,partClass:null}]}}function co(e,t,n,r,i,a,o,s){let c=n[0]-t[0],l=n[1]-t[1],u=n[2]-t[2],d=Math.hypot(c,l,u);if(!(d>1e-6))return;let f=[c/d,l/d,u/d],p=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],m=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},h=p(f,a);Math.hypot(h[0],h[1],h[2])>=.5||(h=p(f,[1,0,0])),h=m(h);let g=m(p(h,f)),_=r/2,v=i/2,y=(e,t)=>[n[0]+h[0]*e+g[0]*t,n[1]+h[1]*e+g[1]*t,n[2]+h[2]*e+g[2]*t];e.quadUvAlong(y(-_,-v),y(_,-v),y(_,v),y(-_,v),f,r,[o[0]*s,o[1]*s,o[2]*s])}function lo(e){return e.kitPlan?.damage?.lattice??null}function uo(){return{cuts:[],hides:[]}}function fo(e){let t=Math.min(...e.legs.map(e=>e.foot[1])),n=Math.max(...e.legs.map(e=>e.head[1]-e.foot[1])),r=e.stand??(e.legs.length===1||n<5?.8:.5),i=t+n*r,a=i;for(let t of e.girts)(Math.abs(t-i)<Math.abs(a-i)||a===i)&&(a=t);return Math.max(t+Math.min(1.5,n*.5),Math.min(a,t+n*Math.max(.55,r+.05)))}function po(e,t,n,r){let i=lo(e);if(!i)return{cuts:[],hides:[{section:null,partClass:null}]};if(i.shed)return ce(e,i.shed,t,n,r);if(i.penstock){let a=e.kitPlan?.regional?.tints;return so(i.penstock,t,n,r,a?.[i.penstock.concrete.tintKey]??null)}let a=j(t),o=new se(n.mesh),s=n.fallAxis,c=s?Math.hypot(s[0],s[1]):0,l=a()*Math.PI*2,u=s&&c>.001?[s[0]/c,0,s[1]/c]:[Math.cos(l),0,Math.sin(l)],d=[-u[2],0,u[0]],f=(e,t)=>r(e,t)+L*Math.max(0,Math.min(1,(r(e,t)-.12)/.5)),p=e.kitPlan?.regional?.tints,m=/^regional(.)(.*)$/.exec(i.bucket),h=m?m[1].toLowerCase()+m[2]:``,g=i.colour??(h?p?.[h]:void 0)??[.6,.6,.6],_=[g[0]*.9,g[1]*.9,g[2]*.9],v=i.size,y=i.legs,b=Math.min(...y.map(e=>e.foot[1])),x=Math.max(...y.map(e=>e.head[1]-e.foot[1])),[S,C]=te(e),w=y.length?y.reduce((e,t)=>e+t.foot[0],0)/y.length:S,T=y.length?y.reduce((e,t)=>e+t.foot[2],0)/y.length:C,E=fo(i),D=(e,t)=>{let n=(t-e.foot[1])/Math.max(1e-6,e.head[1]-e.foot[1]);return[e.foot[0]+(e.head[0]-e.foot[0])*n,t,e.foot[2]+(e.head[2]-e.foot[2])*n]},O=y.map(e=>{let t=D(e,E),n=.15+a()*.2,r=(t[0]-w)*u[0]+(t[2]-T)*u[2]>0?.15+a()*.2:0;return[t[0]+u[0]*n,t[1]-r,t[2]+u[2]*n]}),k=(e,t)=>{let n=y[e].foot,r=O[e],i=(t-n[1])/Math.max(1e-6,r[1]-n[1]);return[n[0]+(r[0]-n[0])*i,t,n[2]+(r[2]-n[2])*i]},A=y.length,M=A===1&&v>1;if(A>=1&&o.begin(i.bucket,`remnant`)){y.forEach((e,t)=>W(o,e.foot,O[t],v,v,[0,1,0],g)),M&&co(o,y[0].foot,O[0],v,v,[0,1,0],g,.9);let e=Math.min(...O.map(e=>e[1]))-.1,t=[b+.3,...i.girts.filter(t=>t>b+.3&&t<e)],n=e=>i.faces?.[e]!==!1;for(let e=1;e<t.length&&A>=2;e++)for(let r=0;r<A;r++)n(r)&&W(o,k(r,t[e]),k((r+1)%A,t[e]),v*.6,v*.6,[0,1,0],g);let r=[...t,e];for(let e=0;e+1<r.length&&A>=2;e++)for(let t=0;t<A;t++){if(!n(t))continue;let i=(t+1)%A;W(o,k(t,r[e]),k(i,r[e+1]),v*.4,v*.4,[0,1,0],_),(e+2<r.length||a()<.5)&&W(o,k(i,r[e]),k(t,r[e+1]),v*.4,v*.4,[0,1,0],_)}}let N=x-(E-b),P=0;if(M&&o.begin(i.bucket,`rubble`)){let e=O[0],t=v/2,n=Math.max(v,N*(.85+a()*.1)),r=(a()-.5)*.3,i=[u[0]*Math.cos(r)-u[2]*Math.sin(r),0,u[0]*Math.sin(r)+u[2]*Math.cos(r)],s=[e[0]+u[0]*(v*.75+.3),0,e[2]+u[2]*(v*.75+.3)],c=[s[0]+u[0]*n*.5,0,s[2]+u[2]*n*.5],l=[c[0]+i[0]*n*.5,0,c[2]+i[2]*n*.5];for(let e of[s,c,l])e[1]=f(e[0],e[2])+t*.9;W(o,s,c,v,v*.9,[0,1,0],g),co(o,c,s,v,v*.9,[0,1,0],_,.75),co(o,s,c,v,v*.9,[0,1,0],_,.75),W(o,c,l,v,v*.9,[0,1,0],g),co(o,l,c,v,v*.9,[0,1,0],_,.75),co(o,c,l,v,v*.9,[0,1,0],_,.75),P=(l[0]-w)*u[0]+(l[2]-T)*u[2]}else if(o.begin(i.bucket,`rubble`)){for(let e of O){let t=e[1]-f(e[0],e[2]),n=Math.sqrt(Math.max(.25,N*N*(.9+a()*.08)-t*t)),r=(a()-.5)*.25,i=[u[0]*Math.cos(r)-u[2]*Math.sin(r),0,u[0]*Math.sin(r)+u[2]*Math.cos(r)],s=(e[0]-w)*d[0]+(e[2]-T)*d[2],c=[e[0]+i[0]*n-d[0]*s*.6,0,e[2]+i[2]*n-d[2]*s*.6];c[1]=f(c[0],c[2])+v/2;let l=[e[0]+(c[0]-e[0])*.45,0,e[2]+(c[2]-e[2])*.45];l[1]=Math.max(f(l[0],l[2])+v/2,e[1]*.55+c[1]*.45-.25-a()*.3),W(o,e,l,v,v,[0,1,0],g),W(o,l,c,v,v,[0,1,0],g),P=Math.max(P,(c[0]-w)*u[0]+(c[2]-T)*u[2])}let e=Math.min(14,4+i.girts.length*2);for(let t=0;t<e;t++){let e=.2+a()*.75,t=(a()-.5)*2.4,n=.8+a()*1.8,r=a()*Math.PI,i=[w+u[0]*P*e+d[0]*t,0,T+u[2]*P*e+d[2]*t],s=(E-b)*Math.max(0,1-e*1.6)*a(),c=[i[0]-Math.cos(r)*n/2,0,i[2]-Math.sin(r)*n/2],l=[i[0]+Math.cos(r)*n/2,0,i[2]+Math.sin(r)*n/2];W(o,[c[0],f(c[0],c[2])+v*.3+s,c[2]],[l[0],f(l[0],l[2])+v*.3,l[2]],v*.45,v*.45,[0,1,0],_)}}let F=i.crown;if(F&&o.begin(F.bucket,`rubble`)){let e=F.x1-F.x0,t=F.z1-F.z0,r=F.y1-F.y0;if(Math.max(e,t)>3*Math.min(e,t)){let s=Math.max(e,t),c=e>t?[1,0,0]:[0,0,1],l=(a()-.5)*.2,d=[c[0]*Math.cos(l)-c[2]*Math.sin(l),0,c[0]*Math.sin(l)+c[2]*Math.cos(l)],p=Math.max(P,N*.9)*.9,m=(F.x0+F.x1)/2+u[0]*p,h=(F.z0+F.z1)/2+u[2]*p,_=(a()-.5)*s*.15,v=Math.min(e,t)/2,y=r*.5,b=[m-d[0]*s/2,0,h-d[2]*s/2],x=[m+d[0]*_+u[0]*.4,0,h+d[2]*_+u[2]*.4],S=[m+d[0]*s/2,0,h+d[2]*s/2];for(let e of[b,x,S])e[1]=f(e[0],e[2])+y;return W(o,b,x,v*2,r,[0,1,0],F.tint),W(o,x,S,v*2,r,[0,1,0],F.tint),o.end(),mo(n,a,i,w,T,u,P,E,g)}let s=Math.max(P,N*.9)+Math.max(e,t)*.4,c=[w+u[0]*s,0,T+u[2]*s],l=Math.max(e,t)*.45,d=l*(.55+a()*.2);ta(o,[c[0],f(c[0],c[2])+d*.9,c[2]],u,r*.5,l,d,(a()-.5)*.6,F.tint,a)}return o.end(),mo(n,a,i,w,T,u,P,E,g)}function mo(e,t,n,r,i,a,o,s,c){for(let l=0;l<e.pieces.capacity;l++){let l=t(),u=[r+a[0]*o*l+(t()-.5)*1.5,.5+(1-l)*s*.5,i+a[2]*o*l+(t()-.5)*1.5];if(!A(e.pieces,t,n.bucket,t()<.7?`beam`:`sheet`,u,[.05+t()*.05,.05,.4+t()*.8],c,3))break}return{cuts:[],hides:[{section:null,partClass:null}]}}function ho(e){D({id:e,describe(t){if(t.kitPlan)return null;let n=be(t.parts);return n?{...Wa(t),kit:e,kitPlan:{damage:{kind:`lattice-frame`,lattice:n}}}:null},damaged:()=>uo(),breach:()=>uo(),collapse:(e,t,n)=>po(e,t,n,e.mound?(t,n)=>k(e,t,n):B(e)),sectionDown:()=>uo(),storeyDown:()=>uo()})}const go=Math.PI/4,_o=[7232068,6245690,8021066].map(d),vo=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function yo(e,t){let n=e.kitPlan;if(n?.kind===`regional-house`&&n.style===`navajo`&&n.builder===`watertower`){let e=(t?.kitPlan)?.damage?.lattice;return t&&e&&e.girts.length>=3&&(t.kitPlan.authored={kind:`windmill`,stand:e.girts[1]}),t}if(!n||n.kind!==`regional-house`||n.style!==`navajo`||n.builder!==`adobe`)return t;let r=Math.min(n.info.w,n.info.d)-.6,i={kind:`hogan`,r:Math.max(2.4,Math.min(3.25,r/(2*Math.cos(go/2))-.12)),foot:.22,pitch:.255,logR:.135,t:.26,tints:n.tints},a=t??bo(e,n,i);return a.kitPlan.authored=i,a}function bo(e,t,n){let r=n.r*Math.cos(go/2),i=2*r*Math.tan(go/2),a=n.foot+8*n.pitch+n.pitch/2,o=t.tints.plaster2??[.85,.85,.85],s=_o[0],c=[{material:`timber`,bucket:`structureWood`,tint:s,thicknessM:n.logR*2,share:.7},{material:`adobe`,bucket:`regionalPlaster2`,tint:o,thicknessM:n.t,share:.3}],l=e.placement?.yaw??Math.PI/2,u=(Math.round(l/go)%8+8)%8,d=[{name:`right`,k:0,origin:[r,n.foot,0],u:[0,0,-1],out:[1,0,0]},{name:`front`,k:2,origin:[0,n.foot,r],u:[1,0,0],out:[0,0,1]},{name:`left`,k:4,origin:[-r,n.foot,0],u:[0,0,1],out:[-1,0,0]},{name:`back`,k:6,origin:[0,n.foot,-r],u:[-1,0,0],out:[0,0,-1]}],f=[`front`,`right`,`back`,`left`].map((e,t)=>{let r=d.find(t=>t.name===e);return{name:e,section:t,origin:r.origin,u:r.u,out:r.out,width:i,height:a-n.foot,bucket:`structureWood`,layers:c.map(e=>({...e})),openings:r.k===u?[{kind:`door`,u:0,w:.88,y0:0,h:1.7,reveal:n.t}]:[],members:[],masonry:null}});return{structureIdx:e.structureIdx,kit:`navajo`,seed:e.seed,massClass:e.massClass,placement:e.placement,w:2*r+.12,d:2*r+.12,h:a+1.3,plinth:null,storeys:[{index:0,y0:n.foot,y1:a,jetty:[0,0,0,0],framed:!1,faces:f,floor:null}],roof:null,chimneys:[],interior:{color:[.032,.028,.025],open:!1},rubble:[{material:`adobe`,bucket:`regionalPlaster2`,tint:o,thicknessM:.3,share:.65},{material:`timber`,bucket:`structureWood`,tint:s,thicknessM:.27,share:.35}],remnant:{stubHeightM:.6,corners:!1,chimneys:!1},kitPlan:{regional:t,damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map}}}}function xo(e,t,n,r){let i=e.kitPlan?.authored;return i?.kind===`hogan`?So(i,t,n,r):i?.kind===`windmill`?Co(e,i,t,n,r):null}function So(e,t,n,r){let i=j(t),a=new se(n.mesh),o=e.r*Math.cos(go/2),s=2*o*Math.tan(go/2),c=(e,t)=>{let n=r(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},l=e.tints.stone??[.85,.85,.85],u=vo(e.tints.plaster2??[.85,.85,.85],.92),d=(e,t,n,r,i,o,s=0)=>{if(!a.fits(24))return;let c=Math.cos(t),l=Math.sin(t),u=Math.cos(s),d=Math.sin(s),f=[c*u,d,l*u],p=[-c*d,u,-l*d],m=[-l,0,c],h=(t,a,o)=>[e[0]+f[0]*t*n+p[0]*a*r+m[0]*o*i,e[1]+f[1]*t*n+p[1]*a*r+m[1]*o*i,e[2]+f[2]*t*n+p[2]*a*r+m[2]*o*i],g=e=>[-e[0],-e[1],-e[2]],_=[[h(-1,1,-1),h(-1,1,1),h(1,1,1),h(1,1,-1),p],[h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1),g(p)],[h(1,-1,-1),h(1,1,-1),h(1,1,1),h(1,-1,1),f],[h(-1,-1,-1),h(-1,-1,1),h(-1,1,1),h(-1,1,-1),g(f)],[h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1),m],[h(-1,-1,-1),h(-1,1,-1),h(1,1,-1),h(1,-1,-1),g(m)]];for(let[e,t,n,r,i]of _)a.quadUv(e,t,n,r,i,.5,vo(o,.62+.38*Math.max(0,i[1])))};if(a.begin(`regionalStone`,`remnant`))for(let t=0;t<8;t++){let n=t*go,r=n+Math.PI/2;d([Math.cos(n)*(o+.03),(e.foot-.3)/2,Math.sin(n)*(o+.03)],r,s/2+.06,(e.foot+.3)/2,e.t/2+.06,vo(l,.9+i()*.15))}let f=[];if(a.begin(`regionalPlaster2`,`remnant`))for(let t=0;t<8;t++){let n=t*go,r=n+Math.PI/2,a=e.foot+.35+i()*1.1;f.push(a);let c=o-e.t/2,l=[Math.cos(n)*c,(e.foot+a)/2,Math.sin(n)*c];d([l[0]-Math.cos(r)*s/4,l[1],l[2]-Math.sin(r)*s/4],r,s/4+.01,(a-e.foot)/2,e.t/2,vo(u,.95+i()*.1));let p=Math.max(e.foot+.2,a-.15-i()*.45);d([l[0]+Math.cos(r)*s/4,(e.foot+p)/2,l[2]+Math.sin(r)*s/4],r,s/4+.01,(p-e.foot)/2,e.t/2,vo(u,.95+i()*.1))}if(a.begin(`structureWood`,`remnant`))for(let t=0;t<8;t++){let n=t*go,r=n+Math.PI/2,c=o+.02,l=Math.max(1,Math.floor((f[t]-e.foot)/e.pitch)),u=Math.cos(r),d=Math.sin(r),p=Math.cos(n)*c,m=Math.sin(n)*c;for(let n=0;n<l;n++){let r=e.foot+e.logR+t%2*e.pitch/2+n*e.pitch;if(r+e.logR>f[t]+.02)break;let o=.16+i()*.12,c=vo(_o[(t+n)%_o.length],.9+i()*.16);W(a,[p-u*(s/2+o),r,m-d*(s/2+o)],[p+u*(s/2+o),r,m+d*(s/2+o)],e.logR*1.9,e.logR*1.9,[0,1,0],c)}}if(a.begin(`structureWood`,`rubble`))for(let t=0;t<9;t++){let n=[(i()-.5)*o*1.4,0,(i()-.5)*o*1.4],r=i()*Math.PI,s=o*(1.1+i()*.7),l=[n[0]+Math.cos(r)*s,0,n[2]+Math.sin(r)*s];n[1]=c(n[0],n[2])+.14;let u=Math.hypot(l[0],l[2]),d=(Math.round(Math.atan2(l[2],l[0])/go)%8+8)%8;l[1]=u>o-.4?Math.max(c(l[0],l[2])+.14,(f[d]??e.foot)+.14):c(l[0],l[2])+.14,W(a,n,l,e.logR*1.8,e.logR*1.8,[0,1,0],vo(_o[t%_o.length],.85+i()*.15))}if(a.begin(`regionalPlaster2`,`rubble`))for(let e=0;e<26;e++){let e=i()*Math.PI*2,t=Math.sqrt(i())*o*.95,n=Math.cos(e)*t,r=Math.sin(e)*t,a=.25+i()*.3;d([n,c(n,r)+a*.4,r],i()*Math.PI,a*1.3,a*.45,a,vo(u,.82+i()*.25),(i()-.5)*.4)}a.end();for(let e=0;e<n.pieces.capacity;e++){let t=i()*Math.PI*2,r=[Math.cos(t)*o*.8,1.2+i(),Math.sin(t)*o*.8],a=i()<.5;if(!A(n.pieces,i,a?`structureWood`:`regionalPlaster2`,a?`beam`:`clod`,r,a?[.12,.12,.8+i()*.8]:[.2,.15,.2],a?_o[e%_o.length]:u,3))break}return{cuts:[],hides:[{section:null,partClass:null}]}}function Co(e,t,n,r,i){let a=e.kitPlan.damage.lattice,o=j(n),s=new se(r.mesh),c=r.fallAxis,l=c?Math.hypot(c[0],c[1]):0,u=o()*Math.PI*2,f=c&&l>.001?[c[0]/l,0,c[1]/l]:[Math.cos(u),0,Math.sin(u)],p=[-f[2],0,f[0]],m=(e,t)=>{let n=i(e,t);return n+L*Math.max(0,Math.min(1,(n-.12)/.5))},h=a.colour??[.6,.6,.6],g=vo(h,.9),_=a.size,v=a.legs,y=Math.min(...v.map(e=>e.foot[1])),b=Math.max(...v.map(e=>e.head[1]-e.foot[1])),x=v.reduce((e,t)=>e+t.foot[0],0)/v.length,S=v.reduce((e,t)=>e+t.foot[2],0)/v.length,C=Math.max(y+1.5,Math.min(t.stand,y+b*.5)),w=(e,t)=>{let n=(t-e.foot[1])/Math.max(1e-6,e.head[1]-e.foot[1]);return[e.foot[0]+(e.head[0]-e.foot[0])*n,t,e.foot[2]+(e.head[2]-e.foot[2])*n]},T=v.map(e=>{let t=w(e,C),n=.15+o()*.2,r=(t[0]-x)*f[0]+(t[2]-S)*f[2]>0?.15+o()*.2:0;return[t[0]+f[0]*n,t[1]-r,t[2]+f[2]*n]}),E=(e,t)=>{let n=v[e].foot,r=T[e],i=(t-n[1])/Math.max(1e-6,r[1]-n[1]);return[n[0]+(r[0]-n[0])*i,t,n[2]+(r[2]-n[2])*i]};if(s.begin(a.bucket,`remnant`)){v.forEach((e,t)=>W(s,e.foot,T[t],_,_,[0,1,0],h));let e=Math.min(...T.map(e=>e[1]))-.1,t=[y+.3,...a.girts.filter(t=>t<e)];for(let e=1;e<t.length;e++)for(let n=0;n<4;n++)W(s,E(n,t[e]),E((n+1)%4,t[e]),_*.5,_*.5,[0,1,0],h);let n=[...t,e];for(let e=0;e+1<n.length;e++)for(let t=0;t<4;t++){let r=(t+1)%4;W(s,E(t,n[e]),E(r,n[e+1]),_*.3,_*.3,[0,1,0],g),(e+2<n.length||o()<.5)&&W(s,E(r,n[e]),E(t,n[e+1]),_*.3,_*.3,[0,1,0],g)}}let D=b-(C-y),O=0;if(s.begin(a.bucket,`rubble`)){for(let e of T){let t=e[1]-m(e[0],e[2]),n=Math.sqrt(Math.max(.25,D*D*(.9+o()*.08)-t*t)),r=(o()-.5)*.25,i=[f[0]*Math.cos(r)-f[2]*Math.sin(r),0,f[0]*Math.sin(r)+f[2]*Math.cos(r)],a=(e[0]-x)*p[0]+(e[2]-S)*p[2],c=[e[0]+i[0]*n-p[0]*a*.6,0,e[2]+i[2]*n-p[2]*a*.6];c[1]=m(c[0],c[2])+_/2;let l=[e[0]+(c[0]-e[0])*.45,0,e[2]+(c[2]-e[2])*.45];l[1]=Math.max(m(l[0],l[2])+_/2,e[1]*.55+c[1]*.45-.25-o()*.3),W(s,e,l,_,_,[0,1,0],h),W(s,l,c,_,_,[0,1,0],h),O=Math.max(O,(c[0]-x)*f[0]+(c[2]-S)*f[2])}for(let e=0;e<12;e++){let e=.2+o()*.75,t=(o()-.5)*2.2,n=.8+o()*1.6,r=o()*Math.PI,i=[x+f[0]*O*e+p[0]*t,0,S+f[2]*O*e+p[2]*t],a=(C-y)*Math.max(0,1-e*1.6)*o(),c=[i[0]-Math.cos(r)*n/2,0,i[2]-Math.sin(r)*n/2],l=[i[0]+Math.cos(r)*n/2,0,i[2]+Math.sin(r)*n/2];W(s,[c[0],m(c[0],c[2])+_*.3+a,c[2]],[l[0],m(l[0],l[2])+_*.3,l[2]],_*.4,_*.4,[0,1,0],g)}}let k=a.crown,M=k?.tint??h;if(s.begin(k?.bucket??a.bucket,`rubble`)){let e=[x+f[0]*(O+.4),0,S+f[2]*(O+.4)],t=m(e[0],e[2]);W(s,[e[0]-p[0]*.3,t+.22,e[2]-p[2]*.3],[e[0]+p[0]*.3,t+.22,e[2]+p[2]*.3],.5,.44,f,vo(M,.8));let n=k?Math.max(1,Math.min(1.7,(k.x1-k.x0)/2*.95)):1.4,r=.45+o()*.3,i=[f[0]*Math.cos(r),Math.sin(r),f[2]*Math.cos(r)],a=[e[0]+f[0]*(n*Math.cos(r)+.2),t+n*Math.sin(r)+.04,e[2]+f[2]*(n*Math.cos(r)+.2)],c=(e,t)=>[a[0]+p[0]*Math.cos(e)*t-i[0]*Math.sin(e)*t,a[1]-i[1]*Math.sin(e)*t,a[2]+p[2]*Math.cos(e)*t-i[2]*Math.sin(e)*t],l=[-f[0]*Math.sin(r),Math.cos(r),-f[2]*Math.sin(r)];for(let e of[n,n*.5])for(let t=0;t<12;t++){let n=t=>e*(1-.12*Math.max(0,Math.sin(t))),r=t/12*Math.PI*2,i=(t+1)/12*Math.PI*2;W(s,c(r,n(r)),c(i,n(i)),.04,.04,l,M)}for(let e=0;e<18;e++){if(o()<.3)continue;let t=e/18*Math.PI*2+(o()-.5)*.1;W(s,c(t,n*.5),c(t,n*(.95-o()*.1)),.17,.012,l,vo(M,.95+e%2*.08))}let u=[e[0]-f[0]*.6+p[0]*1.2,0,e[2]-f[2]*.6+p[2]*1.2],h=m(u[0],u[2])+.02;W(s,[u[0]-f[0]*.5,h,u[2]-f[2]*.5],[u[0]+f[0]*.5,h,u[2]+f[2]*.5],1,.02,[0,1,0],d(14210248))}s.end();for(let e=0;e<r.pieces.capacity;e++){let e=o(),t=[x+f[0]*O*e+(o()-.5)*1.5,.5+(1-e)*C*.5,S+f[2]*O*e+(o()-.5)*1.5];if(!A(r.pieces,o,a.bucket,o()<.7?`beam`:`sheet`,t,[.05+o()*.05,.05,.4+o()*.8],h,3))break}return{cuts:[],hides:[{section:null,partClass:null}]}}const wo=[`front`,`right`,`back`,`left`],To=[1,1,1],Eo=[.36,.27,.19],Do=[.3,.22,.15],Oo=[.032,.028,.025],ko={ksar:{"*":`adobe`},siwa:{"*":`adobe`},navajo:{"*":`adobe`},kolkhoz:{"*":`adobe`},wadirum:{"*":`concrete`,caravanserai:`rubble`,compound:`rubble`,compoundSouk:`rubble`}};function Ao(e,t,n){if(n)return n;let r=ko[e.id];return r?.[t]??r?.[`*`]??(e.surfaces.stone.kind===`brick`?`brick`:`rubble`)}const jo=/* @__PURE__ */ new Set([`barn`,`granary`,`woodshed`,`depot`,`mill`,`warehouse`,`shed`,`boatshed`]);function Mo(e){if(!e)return{point:e=>[e[0],e[1],e[2]],dir:e=>[e[0],e[1],e[2]],turned:!1};let t=Math.cos(e.yaw),n=Math.sin(e.yaw);return{point:r=>[r[0]*t+r[2]*n+e.x,r[1]+e.y,-r[0]*n+r[2]*t+e.z],dir:e=>[e[0]*t+e[2]*n,e[1],-e[0]*n+e[2]*t],turned:Math.abs(n)>.7}}function No(e){return x[e]??e}function Po(e){let t=e.surfaces.stone.kind;return t===`brick`?`brick`:t===`block`?`concrete`:t===`rubble`||t===`fieldstone`||t===`greywacke`?`rubble`:`stone`}function Fo(e,t){return t===`stone`?e.stone:t===`roof`?e.roof:t===`plaster`||t===`plaster2`||t===`plaster3`?e[t]:To}const Io=[.76,.6,.44],Lo=[.74,.73,.7];function Ro(e,t,n,r,i,a,o){if(t===`stone`)return[{material:Po(e),bucket:`regionalStone`,tint:r.stone,thicknessM:.45,share:1}];if(t===`wood`||t===`structureWood`||t===`dark`)return[{material:`plank`,bucket:t,tint:To,thicknessM:.12,share:1}];if(t===`straw`)return[{material:`thatch`,bucket:`straw`,tint:To,thicknessM:.3,share:1}];if(t===`structureMetal`)return[{material:`metal`,bucket:t,tint:To,thicknessM:.02,share:1}];let s=No(t),c=Fo(r,t);return n?[{material:`timber`,bucket:`structureWood`,tint:i??Eo,thicknessM:.16,share:.3},{material:`infill`,bucket:s,tint:c,thicknessM:.14,share:.7}]:t===`plaster2`&&e.surfaces.concrete?[{material:`concrete`,bucket:s,tint:c,thicknessM:.25,share:1}]:[{material:`plaster`,bucket:s,tint:c,thicknessM:.03,share:1},a===`adobe`?{material:`adobe`,bucket:s,tint:ps(c,o??Io),thicknessM:.4,share:1}:a===`concrete`?{material:`concrete`,bucket:s,tint:ps(c,Lo),thicknessM:.25,share:1}:{material:a,bucket:`regionalStone`,tint:r.stone,thicknessM:.4,share:1}]}function zo(e,t,n,r,i){if(t===`straw`)return{material:`thatch`,bucket:`straw`,tint:To,thicknessM:.35,share:1};if(t===`structureMetal`)return{material:`metal`,bucket:t,tint:i??To,thicknessM:.01,share:1};if(t===`wood`)return{material:`plank`,bucket:t,tint:To,thicknessM:.04,share:1};if(t!==`roof`)return{material:n===`flat`?`earth`:`plaster`,bucket:No(t),tint:Fo(r,t),thicknessM:.3,share:1};let a=e.surfaces.roof.kind,o=a===`slate`?`slate`:a===`shingle`?`plank`:a===`sheet`||a===`asbestos`?`metal`:`tile`;return{material:o,bucket:`regionalRoof`,tint:r.roof,thicknessM:o===`metal`?.01:.04,share:1}}function Bo(e,t,n,r,i){let a=fe(e.surfaces.stone.kind,!!e.surfaces.stone.dressed),o=a.size,s=u.stone,[c,l]=i,d=Math.abs(t.out[2])>.5?0:2,f=t.u[d],p=e=>t.origin[d]+t.u[d]*e,m=[...new Set(a.courses.flatMap(e=>[e.y0,e.y1]))].map(e=>1-e/o).sort((e,t)=>e-t),h=[0],g=[],_=n*s+l,v=(n+r)*s+l;for(let e=Math.floor(_)-1;e<=Math.ceil(v);e++)for(let t of m){let i=(e+t-l)/s-n;i>1e-4&&i<r-1e-4&&h.push(i)}h.sort((e,t)=>e-t);for(let e=h.length-1;e>0;e--)h[e]-h[e-1]<1e-4&&h.splice(e,1);for(let e=0;e<h.length;e++){let t=(n+(h[e]+(h[e+1]??r))/2)*s+l,i=(1-(t-Math.floor(t)))*o;g.push(Math.max(0,a.courses.findIndex(e=>i>=e.y0&&i<e.y1)))}let y=t.width/2,b=/* @__PURE__ */ new Map;return{courses:h,joints(e){let n=b.get(e);if(n)return n;let r=a.courses[g[Math.min(g.length-1,Math.max(0,e))]],i=[...new Set(r.blocks.flatMap(e=>[e.x0,e.x1]))].map(e=>e/o),l=[],u=p(-y)*s+c,m=p(y)*s+c;for(let e=Math.floor(Math.min(u,m))-1;e<=Math.ceil(Math.max(u,m));e++)for(let n of i){let r=((e+n-c)/s-t.origin[d])/f;r>-y+1e-4&&r<y-1e-4&&l.push(r)}l.sort((e,t)=>e-t);let h=l.filter((e,t)=>t===0||e-l[t-1]>1e-4);return b.set(e,h),h},uv(e,t,r){r[0]=p(e)*s+c,r[1]=(n+t)*s+l}}}function Vo(e){return e===`halfhip`||e===`hip`||e===`flat`||e===`shed`?e:`gable`}function Ho(e){if(e.shaft)return!0;let t=Math.min(e.spec.w,e.spec.d),n=Math.max(e.spec.w,e.spec.d),r=e.frame.roof.ridgeTopY;return r>=8&&r/Math.max(.5,t)>=2.2&&n/Math.max(.5,t)<=1.8}function Uo(e){return e.kitPlan?.bodies??[]}function Wo(e,t){let n=t.kitPlan;if(!n||n.kind!==`regional-house`||!n.houses.length)return null;let r=n.houses.filter(e=>!e.shaft),i=(r.length?r:n.houses).reduce((e,t)=>t.spec.w*t.spec.d>e.spec.w*e.spec.d?t:e),a=Go(e,t,n,i),o=n.houses.filter(e=>e!==i),s=(n.lattices??[]).map((r,i)=>gs(e,{...t,seed:T(t.seed,26,i)},n,r));if(s.length&&(a.kitPlan.bodies=[...a.kitPlan.bodies??[],...s],a.h=Math.max(a.h,...s.map(e=>e.h))),o.length){let r=o.map((r,i)=>{let a=Go(e,{...t,seed:T(t.seed,94,i)},n,r);if(Ho(r)){let t=Mo(r.place),i=r.frame.roof,o=r.frame.bodies[r.frame.bodies.length-1],s=t.point([o.x0,0,o.z0]),c=t.point([o.x1,0,o.z1]),l=zo(e,r.spec.roof.bucket,r.spec.roof.kind,n.tints,r.spec.roofColour),u=r.place?.y??0;a.kitPlan.damage.shaft={crown:{y0:i.eaveY+u,y1:i.ridgeTopY+u,x0:Math.min(s[0],c[0]),x1:Math.max(s[0],c[0]),z0:Math.min(s[2],c[2]),z1:Math.max(s[2],c[2]),bucket:l.bucket,tint:l.tint}}}return a});a.kitPlan.bodies=[...a.kitPlan.bodies??[],...r],a.h=Math.max(a.h,...r.map(e=>e.h))}return a}function Go(e,t,n,r){let{spec:i,frame:a}=r,o=Mo(r.place),s=n.tints,c=/* @__PURE__ */ new Map,d=e.surfaces.relief?.plasterUv??1,f=e.weather?.damp??.8,[p,m]=r.uvOffset,h=(e,t,n)=>{let r=Math.abs(e.out[2])>.5?0:2;return{colour:n?(e,t,r)=>n.at(e,t,r):void 0,uv(n,i,a,o){let s=n.startsWith(`regionalPlaster`)||n.startsWith(`plaster`),c=s?u.plaster:n===`regionalStone`||n===`stone`?u.stone:u.wood,l=s?d:1;o[0]=((e.origin[r]+e.u[r]*i)*c+p)*l,o[1]=((t+a)*c+m)*l},weather:(e,n)=>e.startsWith(`regional`)&&e!==`regionalRoof`?F(t+n,f):1}},g=i.storeys.some(e=>e.framed),_=i.storeys.map((u,d)=>{let f=a.bodies[d],p=pe(a,d),m=f.y1-f.y0,g=Ro(e,u.wall,!!u.framed,s,r.timber,Ao(e,n.builder,i.core),i.spallTint),_=wo.map((n,s)=>{let _=p[n],v=i.openings.filter(e=>e.storey===d&&e.face===n).map(e=>({kind:e.kind,u:e.u,w:e.w,y0:e.y0,h:e.h,reveal:a.reveal,...e.state?{state:e.state}:{}})),y=r.members.filter(e=>e.storey===d&&e.face===n).map(e=>({role:e.role,u0:e.u0,y0:e.y0,u1:e.u1,y1:e.y1,widthM:e.widthM,depthM:e.depthM}));return c.set(d*4+s,h(_,f.y0,fs(t.parts,No(u.wall),o.point(l(_,0,f.y0)),o.dir(_.u),o.dir(_.out),_.width,m))),{name:n,section:d*4+s,origin:o.point(l(_,0,f.y0)),u:o.dir(_.u),out:o.dir(_.out),width:_.width,height:m,bucket:g[+!!u.framed].bucket,layers:g.map(e=>({...e})),openings:v,members:y,masonry:u.wall===`stone`?Bo(e,_,f.y0,m,r.uvOffset):null}});return{index:d,y0:f.y0+(r.place?.y??0),y1:f.y1+(r.place?.y??0),jetty:u.jetty??[0,0,0,0],framed:!!u.framed,faces:_,floor:d===0?null:{thicknessM:.22,joistPitchM:.62,structure:{material:`timber`,bucket:`structureWood`,tint:Eo,thicknessM:.22,share:1}}}}),v=a.bodies[a.bodies.length-1],y=(v.x0+v.x1)/2,b=(v.z0+v.z1)/2,x=a.roof,S=i.roof,C=zo(e,S.bucket,S.kind,s,i.roofColour),w=[],T=(e,t,n)=>o.point([e+y,t,n+b]),E=Math.cos(Math.atan(x.tanP));if(S.kind===`flat`){let e=S.eave,t=a.eaveY+S.thickness;w.push({corners:[T(-x.s-e,t,x.halfD+e),T(x.s+e,t,x.halfD+e),T(x.s+e,t,-x.halfD-e),T(-x.s-e,t,-x.halfD-e)],bucket:C.bucket})}else if(S.kind===`shed`){let e=S.eave,t=a.eaveY-e*x.tanP+S.thickness/E,n=x.ridgeTopY+e*x.tanP,r=x.halfD+S.verge;w.push({corners:[T(x.s+e,t,r),T(x.s+e,t,-r),T(-x.s-e,n,-r),T(-x.s-e,n,r)],bucket:C.bucket})}else{let e=S.eave,t=x.halfD+S.verge,n=a.eaveY-e*x.tanP+S.thickness/E,r=x.ridgeTopY,i=x.ridgeHalf;for(let a of[1,-1])w.push({corners:[T(a*(x.s+e),n,a*t),T(a*(x.s+e),n,-a*t),T(0,r,-a*i),T(0,r,a*i)],bucket:C.bucket});if(i<t-.001){let a=S.kind===`halfhip`&&x.gable&&x.gable.length===4?x.gable[2]:null;for(let o of[1,-1]){let s=T(0,r,o*i),c=a?[T(-o*a[0],a[1]+S.thickness/E,o*x.halfD),T(o*a[0],a[1]+S.thickness/E,o*x.halfD),s,s]:[T(-o*(x.s+e),n,o*t),T(o*(x.s+e),n,o*t),s,s];w.push({corners:c,bucket:C.bucket})}}}let D=r.open?null:{kind:Vo(S.kind),section:_.length*4,pitchDeg:S.pitchDeg,eaveY:a.eaveY+(r.place?.y??0),ridgeY:x.ridgeTopY+(r.place?.y??0),thicknessM:S.thickness,covering:C,structure:S.kind===`flat`?{material:`timber`,bucket:`structureWood`,tint:Eo,thicknessM:.22,share:1}:{material:`timber`,bucket:`structureWood`,tint:Do,thicknessM:.14,share:1},battenPitchM:C.material===`thatch`?.35:.3,rafterPitchM:.8,slabs:w},O=i.chimneys.map(e=>{let t=x.topAt(e.x-y,e.z-b),n=(t??x.ridgeTopY)+e.above,r=e.inWall?0:Math.max(a.eaveY-.4,(t??a.eaveY)-1.2),i=o.point([e.x,0,e.z]);return{x:i[0],z:i[2],sx:o.turned?e.sz:e.sx,sz:o.turned?e.sx:e.sz,y0:r+i[1],y1:n+i[1],bucket:No(e.bucket)}}),k=i.plinth?{h:i.plinth.h,out:i.plinth.out,slot:{material:i.plinth.bucket===`stone`?Po(e):`plaster`,bucket:No(i.plinth.bucket),tint:Fo(s,i.plinth.bucket),thicknessM:.5,share:1}}:null,A=/* @__PURE__ */ new Map,j=(e,t)=>{let n=`${e.material}|${e.bucket}`,r=A.get(n);r?r.share+=t:A.set(n,{...e,share:t})};for(let e of _)for(let t of e.faces){let n=t.openings.reduce((e,t)=>e+t.w*t.h,0),r=Math.max(0,t.width*t.height-n);for(let e of t.layers)j(e,r*e.thicknessM*(e.material===`timber`?.35:1));e.floor&&j(e.floor.structure,t.width*.05)}if(D){let e=w.reduce((e,t)=>e+ms(t.corners),0);j(D.covering,e*Math.max(.04,D.covering.thicknessM)),j(D.structure,e*.03)}for(let e of O)j({material:`brick`,bucket:e.bucket,tint:e.bucket===`regionalStone`?s.stone:To,thicknessM:.24,share:0},e.sx*e.sz*(e.y1-e.y0)*.6);let M=[...A.values()].reduce((e,t)=>e+t.share,0)||1,N=[...A.values()].map(e=>({...e,share:e.share/M})).sort((e,t)=>t.share-e.share),P=_[0]?.faces[0]?.layers[0]?.material,I=o.turned?i.d:i.w,L=o.turned?i.w:i.d;return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:I+2*Math.max(0,...i.storeys.map(e=>Math.max(e.jetty?.[1]??0,e.jetty?.[3]??0))),d:L+2*Math.max(0,...i.storeys.map(e=>Math.max(e.jetty?.[0]??0,e.jetty?.[2]??0))),h:Math.max(D?.ridgeY??a.eaveY+(r.place?.y??0),...O.map(e=>e.y1)),plinth:k,storeys:_,roof:D,chimneys:O,interior:{color:Oo,open:jo.has(n.builder)},rubble:N,remnant:{stubHeightM:P===`stone`||P===`brick`?1.1:g?.5:.8,corners:P===`stone`||P===`brick`,chimneys:!0},kitPlan:{regional:n,damage:{kind:`house-damage`,surfaces:c},crowns:r.crowns.map(e=>{let t=o.point([e.x0,e.y0,e.z0]),n=o.point([e.x1,e.y1,e.z1]);return{piece:e.piece,kind:e.kind,x0:Math.min(t[0],n[0]),x1:Math.max(t[0],n[0]),z0:Math.min(t[2],n[2]),z1:Math.max(t[2],n[2]),y0:t[1],y1:n[1],bucket:No(e.bucket),tint:e.tint??Fo(s,e.bucket)}})}}}function Ko(e){return e.kitPlan?.crowns??[]}function qo(e,t,n,r){let i=Ko(e);if(!i.length)return;let a=j(T(t,199));for(let e of i){r.hides.push({section:null,partClass:null,piece:e.piece});let t=e.x1-e.x0,i=e.z1-e.z0,o=e.y1-e.y0,s=Math.min(14,Math.max(5,Math.round(t*i*o*1.5)));for(let r=0;r<s;r++){let r=[e.x0+t*(.2+a()*.6),e.y0+o*a()*.7,e.z0+i*(.2+a()*.6)],s=a()<.45;if(!A(n.pieces,a,s?`structureWood`:e.bucket,s?`beam`:`block`,r,s?[.08,.04,.5+a()*.5]:[.16+a()*.16,.12+a()*.12,.16+a()*.16],s?[.4,.3,.2]:e.tint,2.5))break}}}const Jo=/gantry|^market$|ramada|container|ruin|stack|watertower|minaret|tower|needle|arcology|crane|silo|tent/i,Yo={ksar:/* @__PURE__ */ new Set([`marketRow`])},Xo={siwa:/* @__PURE__ */ new Set([`marketRow`]),navajo:/* @__PURE__ */ new Set([`marketRow`])};function Zo(e,t){return!Jo.test(t)&&!Yo[e.id]?.has(t)&&!Xo[e.id]?.has(t)}function Qo(e,t,n,r,i=null,a=Ao(e,``)){let o=i!==null&&i>=.05&&i<=.9?i:null;if(t===`regionalStone`||t===`stone`)return[{material:Po(e),bucket:t,tint:n,thicknessM:o??.45,share:1}];if(t===`structureMetal`||t===`steel`){let e={material:`metal`,bucket:t,tint:n,thicknessM:.02,share:1};return o!==null&&o>.06?[e,{material:`metal`,bucket:t,tint:[.27,.28,.3],thicknessM:o-.02,share:1}]:[e]}if(t===`wood`||t===`structureWood`||t===`dark`)return[{material:`plank`,bucket:t,tint:n,thicknessM:o??.12,share:1}];if(t===`straw`)return[{material:`thatch`,bucket:t,tint:n,thicknessM:o??.3,share:1}];if(t===`baked`||/plaster2/i.test(t)&&e.surfaces.concrete)return[{material:`concrete`,bucket:t,tint:n,thicknessM:o??.25,share:1}];let s=a,c=Math.max(.1,(o??.43)-.03);return[{material:`plaster`,bucket:t,tint:n,thicknessM:.03,share:1},s===`adobe`?{material:`adobe`,bucket:t,tint:ps(n,Io),thicknessM:c,share:1}:s===`concrete`?{material:`concrete`,bucket:t,tint:ps(n,Lo),thicknessM:Math.min(c,.25),share:1}:{material:s,bucket:r,tint:r===t?ps(n,[.8,.74,.68]):To,thicknessM:c,share:1}]}function $o(e,t,n,r,i){let a=e===`brick`?[.3,.56]:e===`stone`?[.42,.74]:e===`rubble`?[.32,.46]:null;if(!a||t<.5)return null;let[o,s]=a,c=Math.max(1,Math.round(t/o)),l=t/c,u=Array.from({length:c},(e,t)=>t*l),d=n/2,f=/* @__PURE__ */ new Map;return{courses:u,joints(e){let t=f.get(e);if(t)return t;let n=e%2*s/2,r=.85+.3*(e*7919%13/13),i=[];for(let e=-d+n+s*r;e<d-.001;e+=s*r)i.push(e);return f.set(e,i),i},uv(e,t,n){i(e,r+t,n)}}}function es(e,t,n,r,i=Ao(e,``)){if(t===`straw`)return{material:`thatch`,bucket:t,tint:n,thicknessM:.35,share:1};if(t===`structureMetal`||t===`steel`)return{material:`metal`,bucket:t,tint:n,thicknessM:.01,share:1};if(t===`wood`||t===`structureWood`)return{material:`plank`,bucket:t,tint:n,thicknessM:.04,share:1};if(t===`baked`||/plaster2/i.test(t)&&e.surfaces.concrete)return{material:`concrete`,bucket:t,tint:n,thicknessM:.22,share:1};if(t!==`roof`&&t!==`regionalRoof`)return r?{material:i===`adobe`?`earth`:`concrete`,bucket:t,tint:n,thicknessM:i===`adobe`?.3:.22,share:1}:{material:`plaster`,bucket:t,tint:n,thicknessM:.3,share:1};let a=e.surfaces.roof.kind,o=a===`slate`?`slate`:a===`shingle`?`plank`:a===`sheet`||a===`asbestos`?`metal`:`tile`;return{material:o,bucket:t,tint:n,thicknessM:o===`metal`?.01:.04,share:1}}function ts(e,t){let n=ns(t.parts);if(!n)return rs(e,t);let r=rs(e,{...t,parts:n.rest});if(!r)return null;let i=ds(e,{...t,parts:n.shaft,seed:T(t.seed,95,0)});return i&&(r.kitPlan.bodies=[i],r.h=Math.max(r.h,i.h)),r}function ns(e){let t=!1,n={},r={};for(let[i,a]of Object.entries(e))for(let e of a??[]){let a=e.userData?.damageBody===`shaft`;t||=a,(a?n[i]??=[]:r[i]??=[]).push(e)}return t?{shaft:n,rest:r}:null}function rs(e,t){if(!Zo(e,t.builder))return null;let n=_e(t.parts);if(!n)return null;let r=n.x1-n.x0,i=n.z1-n.z0,a=n.eave-n.base;if(a>2.2*Math.max(r,i)||n.faces.some(e=>e.bucket===`baked`))return null;let o=jo.has(t.builder)||/hall|works|factory|warehouse|depot|shed|garage|hangar|mill|station|barn|store/i.test(t.builder),s=n.faces.every(e=>e.whole)?1:Math.max(1,Math.min(6,Math.round(a/3.2))),c=a/s,l=e=>!!t.parts[e]?.length,d=l(`regionalStone`)?`regionalStone`:l(`stone`)?`stone`:``,f=/* @__PURE__ */ new Map,p=e.weather?.damp??.8,m=e.surfaces.relief?.plasterUv??1,h=[];for(let r=0;r<s;r++){let i=n.base+r*c,a=i+c,s=n.faces.map((n,a)=>{let o=Qo(e,n.bucket,n.tint,d||n.bucket,n.depth,Ao(e,t.builder)),s=[n.origin[0],i,n.origin[2]],l=n.uv,h=n.bucket.startsWith(`regional`);f.set(r*4+a,{colour:(()=>{let e=fs(t.parts,n.bucket,s,n.u,n.out,n.width,c);return e?(t,n,r)=>e.at(t,n,r):void 0})(),uv(e,t,r,a){if(l&&e===l.bucket){a[0]=l.au*t+l.bu,a[1]=l.av*(i+r)+l.bv;return}let o=e.startsWith(`regionalPlaster`)||e.startsWith(`plaster`),c=o?u.plaster:e===`regionalStone`||e===`stone`?u.stone:u.wood,d=o?m:1,f=Math.abs(n.out[2])>.5?0:2;a[0]=(s[f]+n.u[f]*t)*c*d,a[1]=(i+r)*c*d},weather:(e,t)=>h&&e.startsWith(`regional`)&&e!==`regionalRoof`?F(i+t,p):1});let g=Math.abs(n.out[2])>.5?0:2,_=u.stone,v=n.bucket===`regionalStone`&&l&&Math.abs(l.au-n.u[g]*_)<.01&&Math.abs(l.av-_)<.01?Bo(e,{origin:[n.origin[0],0,n.origin[2]],u:n.u,out:n.out,width:n.width},i,c,[l.bu-n.origin[g]*_,l.bv]):$o(o[0].material,c,n.width,i,(e,t,r)=>{l?(r[0]=l.au*e+l.bu,r[1]=l.av*t+l.bv):(r[0]=(n.origin[g]+n.u[g]*e)*_,r[1]=t*_)});return{name:n.name,section:r*4+a,origin:s,u:n.u,out:n.out,width:n.width,height:c,bucket:o[0].bucket,layers:o.map(e=>({...e})),members:[],masonry:v,openings:n.openings.filter(e=>e.y0+e.h>r*c+.2&&e.y0<(r+1)*c-.2).map(e=>{let t=Math.max(e.y0,r*c)-r*c,n=Math.min(e.y0+e.h,(r+1)*c)-r*c;return{kind:e.kind,u:e.u,w:e.w,y0:t,h:Math.max(.3,n-t),reveal:Math.min(.3,o.reduce((e,t)=>e+t.thicknessM,0))}})}}),g=s[0].layers.some(e=>e.material===`concrete`);h.push({index:r,y0:i,y1:a,jetty:[0,0,0,0],framed:!1,faces:s,floor:r===0||o?null:g?{thicknessM:.25,joistPitchM:0,structure:{material:`concrete`,bucket:s[0].bucket,tint:s[0].layers[0].tint,thicknessM:.25,share:1}}:{thicknessM:.22,joistPitchM:.62,structure:{material:`timber`,bucket:l(`structureWood`)?`structureWood`:`wood`,tint:Eo,thicknessM:.22,share:1}}})}let g=null;if(n.roof){let r=es(e,n.roof.bucket,n.roof.tint,n.roof.kind===`flat`,Ao(e,t.builder)),i=l(`structureWood`)?`structureWood`:`wood`;g={kind:n.roof.kind===`hip`?`hip`:n.roof.kind===`shed`?`shed`:n.roof.kind===`flat`?`flat`:`gable`,section:s*4,pitchDeg:n.roof.pitchDeg,eaveY:n.roof.eaveY,ridgeY:n.roof.ridgeY,thicknessM:n.roof.thicknessM,covering:r,structure:n.roof.kind===`flat`&&r.material!==`metal`?{material:`concrete`,bucket:h[0].faces[0].bucket,tint:h[0].faces[0].layers[0].tint,thicknessM:.22,share:1}:r.material===`metal`?{material:`metal`,bucket:l(`structureMetal`)?`structureMetal`:r.bucket,tint:[.42,.42,.44],thicknessM:.12,share:1}:{material:`timber`,bucket:i,tint:Do,thicknessM:.14,share:1},battenPitchM:r.material===`thatch`?.35:.3,rafterPitchM:r.material===`metal`?1.2:.8,slabs:n.roof.slabs.map(e=>({corners:e,bucket:r.bucket}))}}let _=n.chimneys.map(e=>({...e})),v=n.plinth?{h:n.plinth.h,out:n.plinth.out,slot:{...Qo(e,n.plinth.bucket,n.plinth.tint,d||n.plinth.bucket,null,Ao(e,t.builder)).at(-1),thicknessM:.5,share:1}}:null,y=/* @__PURE__ */ new Map,b=(e,t)=>{let n=`${e.material}|${e.bucket}`,r=y.get(n);r?r.share+=t:y.set(n,{...e,share:t})};for(let e of h)for(let t of e.faces){let n=Math.max(0,t.width*t.height-t.openings.reduce((e,t)=>e+t.w*t.h,0));for(let e of t.layers)b(e,n*e.thicknessM);e.floor&&b(e.floor.structure,t.width*.05)}if(g){let e=g.slabs.reduce((e,t)=>e+ms(t.corners),0);b(g.covering,e*Math.max(.04,g.covering.thicknessM)),b(g.structure,e*.03)}for(let e of _)b({material:`brick`,bucket:e.bucket,tint:To,thicknessM:.24,share:0},e.sx*e.sz*(e.y1-e.y0)*.6);let x=[...y.values()].reduce((e,t)=>e+t.share,0)||1,S=[...y.values()].map(e=>({...e,share:e.share/x})).sort((e,t)=>t.share-e.share),C=h[0].faces[0].layers.at(-1).material,w=C===`stone`||C===`brick`||C===`concrete`;return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:r,d:i,h:Math.max(g?.ridgeY??n.eave,..._.map(e=>e.y1)),plinth:v,storeys:h,roof:g,chimneys:_,interior:{color:Oo,open:o},rubble:S,remnant:{stubHeightM:w?1.1:.8,corners:w,chimneys:!0},kitPlan:{damage:{kind:`house-damage`,surfaces:f}}}}const is=/compound|caravanserai|souk|kasbah|ksar|medina|cluster/i;function as(e,t){if(!is.test(t.builder)&&!Yo[e.id]?.has(t.builder))return null;let n=ye(t.parts);if(!n)return null;let r=Math.min(...n.map(e=>e.x0)),i=Math.max(...n.map(e=>e.x1)),a=Math.min(...n.map(e=>e.z0)),o=Math.max(...n.map(e=>e.z1)),s=Math.min(...n.map(e=>e.y0)),c=Math.max(...n.map(e=>e.y1)),l=/* @__PURE__ */ new Map;for(let e of n)l.set(e.bucket,(l.get(e.bucket)??0)+(e.x1-e.x0)*(e.z1-e.z0));let u=n[0].bucket,d=0;for(let[e,t]of l)t>d&&(d=t,u=e);let f=n.find(e=>e.bucket===u)?.tint??[1,1,1],p=e=>!!t.parts[e]?.length,m=p(`regionalStone`)?`regionalStone`:p(`stone`)?`stone`:``,h=Qo(e,u,f,m||u,null,Ao(e,t.builder)),g=Math.max(1,Math.min(6,Math.round((c-s)/3.2))),_=(c-s)/g,v=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}],y=Array.from({length:g},(e,t)=>{let n=s+t*_,c=v.map((e,s)=>({name:e.name,section:t*4+s,u:e.u,out:e.out,origin:e.name===`front`?[(r+i)/2,n,o]:e.name===`right`?[i,n,(a+o)/2]:e.name===`back`?[(r+i)/2,n,a]:[r,n,(a+o)/2],width:Math.abs(e.out[2])>.5?i-r:o-a,height:_,bucket:u,layers:h.map(e=>({...e})),openings:[],members:[],masonry:null}));return{index:t,y0:n,y1:n+_,jetty:[0,0,0,0],framed:!1,faces:c,floor:null}}),b=/* @__PURE__ */ new Map,x=(e,t)=>{let n=`${e.material}|${e.bucket}`,r=b.get(n);r?r.share+=t:b.set(n,{...e,share:t})};for(let r of n){let n=2*(r.x1-r.x0+(r.z1-r.z0))*(r.y1-r.y0);for(let i of Qo(e,r.bucket,r.tint,m||r.bucket,null,Ao(e,t.builder)))x(i,n*i.thicknessM)}p(`structureWood`)&&x({material:`timber`,bucket:`structureWood`,tint:Eo,thicknessM:.2,share:0},n.length*.4);let S=[...b.values()].reduce((e,t)=>e+t.share,0)||1,C=[...b.values()].map(e=>({...e,share:e.share/S})).sort((e,t)=>t.share-e.share);return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:i-r,d:o-a,h:c,plinth:null,storeys:y,roof:null,chimneys:[],interior:{color:Oo,open:!1},rubble:C,remnant:{stubHeightM:.9,corners:!0,chimneys:!1},kitPlan:{damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map,cells:n.map(({tint:e,...t})=>t)}}}}const os=/container/i;function ss(e,t){if(!os.test(t.builder))return null;let n=Ri(t.parts);if(!n)return null;let r=1/0,i=-1/0,a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e of n){let t=[-e.a[2],0,e.a[0]];for(let n of[-1,1])for(let s of[-1,1]){let c=e.c[0]+e.a[0]*n*e.hl+t[0]*s*e.hw,l=e.c[2]+e.a[2]*n*e.hl+t[2]*s*e.hw;r=Math.min(r,c),i=Math.max(i,c),a=Math.min(a,l),o=Math.max(o,l)}s=Math.min(s,e.c[1]-e.hh),c=Math.max(c,e.c[1]+e.hh)}let l=e=>n.reduce((t,n)=>t+n.tint[e],0)/n.length,u={material:`metal`,bucket:`structureMetal`,tint:[l(0),l(1),l(2)],thicknessM:.03,share:1},d=Math.max(1,Math.min(3,Math.round((c-s)/2.6))),f=(c-s)/d,p=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}],m=Array.from({length:d},(e,t)=>{let n=s+t*f,c=p.map((e,s)=>({name:e.name,section:t*4+s,u:e.u,out:e.out,origin:e.name===`front`?[(r+i)/2,n,o]:e.name===`right`?[i,n,(a+o)/2]:e.name===`back`?[(r+i)/2,n,a]:[r,n,(a+o)/2],width:Math.abs(e.out[2])>.5?i-r:o-a,height:f,bucket:`structureMetal`,layers:[{...u}],openings:[],members:[],masonry:null}));return{index:t,y0:n,y1:n+f,jetty:[0,0,0,0],framed:!1,faces:c,floor:null}});return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:i-r,d:o-a,h:c,plinth:null,storeys:m,roof:null,chimneys:[],interior:{color:Oo,open:!1},rubble:[{...u,share:.85},{material:`metal`,bucket:`structureMetal`,tint:[.26,.26,.27],thicknessM:.1,share:.15}],remnant:{stubHeightM:0,corners:!1,chimneys:!1},kitPlan:{damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map,containers:n}}}}const cs=/ruin/i;function ls(e,t){if(!cs.test(t.builder))return null;let n=t.kitPlan?.ruinWalls,r=n&&n.length>=2?n:he(t.parts);if(!r)return null;let i=1/0,a=-1/0,o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e of r){for(let t of[-1,1])for(let n of[-1,1]){let r=e.c[0]+e.along[0]*t*e.hl+e.out[0]*n*e.ht,c=e.c[2]+e.along[2]*t*e.hl+e.out[2]*n*e.ht;i=Math.min(i,r),a=Math.max(a,r),o=Math.min(o,c),s=Math.max(s,c)}c=Math.min(c,e.c[1]),l=Math.max(l,e.c[1]+Math.max(...e.top))}let u=/* @__PURE__ */ new Map;for(let e of r)u.set(e.bucket,(u.get(e.bucket)??0)+e.hl);let d=r[0].bucket,f=0;for(let[e,t]of u)t>f&&(f=t,d=e);let p=r.find(e=>e.bucket===d)?.tint??[1,1,1],m=e=>!!t.parts[e]?.length,h=m(`regionalStone`)?`regionalStone`:m(`stone`)?`stone`:d,g=2*r.reduce((e,t)=>e+t.ht,0)/r.length,_=Qo(e,d,p,h,g,Ao(e,t.builder)),v=Math.max(1,Math.min(6,Math.round((l-c)/3.2))),y=(l-c)/v,b=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}],x=Array.from({length:v},(e,t)=>{let n=c+t*y,r=b.map((e,r)=>({name:e.name,section:t*4+r,u:e.u,out:e.out,origin:e.name===`front`?[(i+a)/2,n,s]:e.name===`right`?[a,n,(o+s)/2]:e.name===`back`?[(i+a)/2,n,o]:[i,n,(o+s)/2],width:Math.abs(e.out[2])>.5?a-i:s-o,height:y,bucket:d,layers:_.map(e=>({...e})),openings:[],members:[],masonry:null}));return{index:t,y0:n,y1:n+y,jetty:[0,0,0,0],framed:!1,faces:r,floor:null}}),S=ci(r,_[0].material),C=m(`structureWood`)||m(`wood`)?[...S.map(e=>({...e,share:e.share*.92})),{material:`timber`,bucket:`structureWood`,tint:[.11,.09,.08],thicknessM:.2,share:.08}]:S;return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:a-i,d:s-o,h:l,plinth:null,storeys:x,roof:null,chimneys:[],interior:{color:Oo,open:!0},rubble:C,remnant:{stubHeightM:.7,corners:!1,chimneys:!1},kitPlan:{damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map,ruin:r.map(({tint:e,...t})=>t)}}}}const us=/gantry|market|ramada|container|ruin|crane|tent|arcology|needle|megatower|terrace|broadcast/i;function ds(e,t){if(us.test(t.builder))return null;let n=ge(t.parts);if(!n)return null;let r=e=>!!t.parts[e]?.length,i=r(`regionalStone`)?`regionalStone`:r(`stone`)?`stone`:``,a=/* @__PURE__ */ new Map,o=e.weather?.damp??.8,s=e.surfaces.relief?.plasterUv??1,c=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}],l=n.bands.map((n,r)=>{let l=n.y1-n.y0,d=c.map((c,d)=>{let f=c.name===`front`?[(n.x0+n.x1)/2,n.y0,n.z1]:c.name===`right`?[n.x1,n.y0,(n.z0+n.z1)/2]:c.name===`back`?[(n.x0+n.x1)/2,n.y0,n.z0]:[n.x0,n.y0,(n.z0+n.z1)/2],p=Math.abs(c.out[2])>.5?n.x1-n.x0:n.z1-n.z0,m=Qo(e,n.bucket,n.tint,i||n.bucket,null,Ao(e,t.builder)),h=n.uv[d],g=Math.abs(c.out[2])>.5?0:2,_=u.stone,v=n.bucket.startsWith(`regional`);a.set(r*4+d,{colour:(()=>{let e=fs(t.parts,n.bucket,f,c.u,c.out,p,l);return e?(t,n,r)=>e.at(t,n,r):void 0})(),uv(e,t,r,i){if(h&&e===h.bucket){i[0]=h.au*t+h.bu,i[1]=h.av*(n.y0+r)+h.bv;return}let a=e.startsWith(`regionalPlaster`)||e.startsWith(`plaster`),o=a?u.plaster:e===`regionalStone`||e===`stone`?u.stone:u.wood,l=a?s:1;i[0]=(f[g]+c.u[g]*t)*o*l,i[1]=(n.y0+r)*o*l},weather:(e,t)=>v&&e.startsWith(`regional`)&&e!==`regionalRoof`?F(n.y0+t,o):1});let y=n.bucket===`regionalStone`&&h&&Math.abs(h.au-c.u[g]*_)<.01&&Math.abs(h.av-_)<.01?Bo(e,{origin:[f[0],0,f[2]],u:c.u,out:c.out,width:p},n.y0,l,[h.bu-f[g]*_,h.bv]):$o(m[0].material,l,p,n.y0,(e,t,n)=>{h?(n[0]=h.au*e+h.bu,n[1]=h.av*t+h.bv):(n[0]=(f[g]+c.u[g]*e)*_,n[1]=t*_)});return{name:c.name,section:r*4+d,origin:f,u:c.u,out:c.out,width:p,height:l,bucket:m[0].bucket,layers:m.map(e=>({...e})),openings:[],members:[],masonry:y}});return{index:r,y0:n.y0,y1:n.y1,jetty:[0,0,0,0],framed:!1,faces:d,floor:null}}),d=/* @__PURE__ */ new Map,f=(e,t)=>{let n=`${e.material}|${e.bucket}`,r=d.get(n);r?r.share+=t:d.set(n,{...e,share:t})};for(let e of l)for(let t of e.faces)for(let e of t.layers)f(e,t.width*t.height*e.thicknessM);n.crown&&f({material:`metal`,bucket:n.crown.bucket,tint:n.crown.tint,thicknessM:.02,share:0},(n.crown.x1-n.crown.x0)*(n.crown.z1-n.crown.z0)*.05);let p=[...d.values()].reduce((e,t)=>e+t.share,0)||1,m=[...d.values()].map(e=>({...e,share:e.share/p})).sort((e,t)=>t.share-e.share),h=n.bands[0];return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:h.x1-h.x0,d:h.z1-h.z0,h:n.top,plinth:null,storeys:l,roof:null,chimneys:[],interior:{color:Oo,open:!0},rubble:m,remnant:{stubHeightM:1.2,corners:!0,chimneys:!1},kitPlan:{damage:{kind:`house-damage`,surfaces:a,shaft:{crown:n.crown}}}}}function fs(e,t,n,r,i,a,o){let s=e[t];if(!s?.length)return null;let c=[];for(let e of s){let t=e.getAttribute(`position`),a=e.getAttribute(`normal`),o=e.getAttribute(`color`);if(t&&a&&o)for(let e=0;e+2<t.count;e+=3){if(a.getX(e)*i[0]+a.getY(e)*i[1]+a.getZ(e)*i[2]<.97)continue;let s=t.getX(e)-n[0],l=t.getZ(e)-n[2];if(!(Math.abs(s*i[0]+l*i[2])>.02))for(let i=0;i<3;i++){let a=e+i,s=t.getX(a)-n[0],l=t.getZ(a)-n[2];c.push(s*r[0]+l*r[2],t.getY(a)-n[1],o.getX(a),o.getY(a),o.getZ(a))}}}if(!c.length)return null;let l=(/* @__PURE__ */ new Float32Array(27)).fill(NaN);for(let e=0;e<9;e++){let t=Math.min(o-.02,Math.max(.02,o*e/8));for(let n of[0,-.25,.25,-.42,.42]){let r=a*n,i=!1;for(let n=0;n+14<c.length&&!i;n+=15){let a=c[n],o=c[n+1],s=c[n+5],u=c[n+6],d=c[n+10],f=c[n+11],p=(u-f)*(a-d)+(d-s)*(o-f);if(Math.abs(p)<1e-9)continue;let m=((u-f)*(r-d)+(d-s)*(t-f))/p,h=((f-o)*(r-d)+(a-d)*(t-f))/p,g=1-m-h;if(!(m<-1e-4||h<-1e-4||g<-1e-4)){for(let t=0;t<3;t++)l[e*3+t]=m*c[n+2+t]+h*c[n+7+t]+g*c[n+12+t];i=!0}}if(i)break}}for(let e=0;e<9;e++)for(let e=0;e<9;e++){if(!Number.isNaN(l[e*3]))continue;let t=!Number.isNaN(l[(e-1)*3])&&e>0?e-1:e+1<9&&!Number.isNaN(l[(e+1)*3])?e+1:-1;if(t>=0)for(let n=0;n<3;n++)l[e*3+n]=l[t*3+n]}return Number.isNaN(l[0])?null:{at(e,n,r){if(e!==t)return!1;let i=Math.min(8,Math.max(0,n/o*8)),a=Math.floor(i),s=Math.min(8,a+1),c=i-a;for(let e=0;e<3;e++)r[e]=l[a*3+e]*(1-c)+l[s*3+e]*c;return!0}}}function ps(e,t){return[e[0]*t[0],e[1]*t[1],e[2]*t[2]]}function ms(e){let t=(e,t,n)=>{let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2];return Math.hypot(i*c-a*s,a*o-r*c,r*s-i*o)/2};return t(e[0],e[1],e[2])+t(e[0],e[2],e[3])}function hs(e,t){let n=t.kitPlan;return!n||n.houses.length||!n.lattices?.length?null:gs(e,t,n,n.lattices.reduce((e,t)=>Math.max(...t.legs.map(e=>e.head[1]))>Math.max(...e.legs.map(e=>e.head[1]))?t:e))}function gs(e,t,n,r){let i=r.legs.map(e=>e.foot[0]),a=r.legs.map(e=>e.foot[2]),o=Math.min(...i),s=Math.max(...i),c=Math.min(...a),l=Math.max(...a),u=Math.min(...r.legs.map(e=>e.foot[1])),d=Math.max(...r.legs.map(e=>e.head[1]),r.crown?.y1??0),f=r.colour??To,p={material:r.bucket===`structureWood`?`timber`:`metal`,bucket:r.bucket,tint:f,thicknessM:r.size,share:1},m=[{name:`front`,u:[1,0,0],out:[0,0,1]},{name:`right`,u:[0,0,-1],out:[1,0,0]},{name:`back`,u:[-1,0,0],out:[0,0,-1]},{name:`left`,u:[0,0,1],out:[-1,0,0]}].map((e,t)=>{let n=e.name===`front`?[(o+s)/2,u,l]:e.name===`right`?[s,u,(c+l)/2]:e.name===`back`?[(o+s)/2,u,c]:[o,u,(c+l)/2];return{name:e.name,section:t,origin:n,u:e.u,out:e.out,width:Math.abs(e.out[2])>.5?s-o:l-c,height:d-u,bucket:r.bucket,layers:[{...p}],openings:[],members:[],masonry:null}}),h=r.crown?[{...p,share:.6},{material:`metal`,bucket:No(r.crown.bucket),tint:r.crown.tint,thicknessM:.02,share:.4}]:[{...p}];return{structureIdx:t.structureIdx,kit:e.id,seed:t.seed,massClass:t.massClass,placement:t.placement,w:s-o,d:l-c,h:d,plinth:null,storeys:[{index:0,y0:u,y1:d,jetty:[0,0,0,0],framed:!1,faces:m,floor:null}],roof:null,chimneys:[],interior:{color:Oo,open:!0},rubble:h,remnant:{stubHeightM:.4,corners:!1,chimneys:!1},kitPlan:{regional:n,damage:{kind:`house-damage`,surfaces:/* @__PURE__ */ new Map,lattice:r}}}}function _s(e){for(let t of e){let e={id:t.id,describe:e=>yo(e,Wo(t,e)??hs(t,e)??ts(t,e)??ds(t,e)??as(t,e)??ss(t,e)??ls(t,e)),breach:(e,t,n)=>lo(e)?uo():$r(e)?ri(e,t,n):Vi(e)?Ji(e,t,n):li(e)?hi(e,t,n):xi(e.storeys[t.storey]?.faces.find(e=>e.section===t.section))?ji(e,t,n):z(e,t,n),damaged:(e,t,n)=>{if(lo(e))return uo();let r=$r(e)?ii(e,t,n):Vi(e)?Yi(e,t,n):li(e)?gi(e,t,n):Si(e)?Mi(e,t,n):V(e,t,n);return Uo(e).forEach((e,i)=>{if(lo(e))return;let a=Si(e)?Mi(e,T(t,94,i),n):V(e,T(t,94,i),n);r.cuts.push(...a.cuts),r.hides.push(...a.hides)}),r},piece:(e,t,n,r)=>Zr(t,n,r),collapse:(e,t,n)=>{let r=e.mound?(t,n)=>k(e,t,n):B(e),i=xo(e,t,n,r);if(i)return i;if(lo(e))return po(e,t,n,r);let a=$r(e)?si(e,t,n,r):Vi(e)?$i(e,t,n,r):li(e)?vi(e,t,n,r):ea(e)?na(e,t,n,r):Si(e)?Fi(e,t,n,r):ae(e,t,n,r);return Uo(e).forEach((i,o)=>{let s=e.mound?r:B(i),c=T(t,94,o),l=lo(i)?po(i,c,n,s):ea(i)?na(i,c,n,s):Si(i)?Fi(i,c,n,s):ae(i,c,n,s);a.cuts.push(...l.cuts)}),a},sectionDown:(e,t,n,r)=>{if(lo(e))return uo();if($r(e))return ai(e,t,n,r);if(Vi(e))return Xi(e,t,n,r);if(li(e))return _i(e,t,n,r);if(e.roof&&t===e.roof.section){let i={cuts:[],hides:[]};qo(e,n,r,i);let a=e.roof.covering.material===`metal`&&Si(e)?Pi(e,n,r):P(e,t,n,r);return a.hides.push(...i.hides),a}let i=e.storeys[Math.floor(t/4)]?.faces.find(e=>e.section===t);return xi(i)?Ni(e,t,n,r):P(e,t,n,r)},storeyDown:(e,t,n,r)=>lo(e)||li(e)||Vi(e)||$r(e)?{cuts:[],hides:[]}:C(e,t,n,r)};D(e)}}function vs(){let e=globalThis.process;return!!e?.versions?.node&&e.env?.COT_KITS_LAZY!==`1`}const ys=Object.freeze({hessian:{name:`HESSIAN_STYLE`,load:()=>import(`./hessian-ncrgaufz.js`)},savoyard:{name:`SAVOYARD_STYLE`,load:()=>import(`./savoyard-i5oka4yc.js`)},dalmatian:{name:`DALMATIAN_STYLE`,load:()=>import(`./dalmatian-np6duxcb.js`)},breton:{name:`BRETON_STYLE`,load:()=>import(`./breton-bxe1bltm.js`)},kolkhoz:{name:`KOLKHOZ_STYLE`,load:()=>import(`./kolkhoz-8aduyrka.js`)},goral:{name:`GORAL_STYLE`,load:()=>import(`./goral-nb60s3fq.js`)},polder:{name:`POLDER_STYLE`,load:()=>import(`./polder-clxyx052.js`)},eifel:{name:`EIFEL_STYLE`,load:()=>import(`./eifel-l9io7wcu.js`)},mekong:{name:`MEKONG_STYLE`,load:()=>import(`./mekong-mgcl34tv.js`)},nordland:{name:`NORDLAND_STYLE`,load:()=>import(`./nordland-cky0xxyq.js`)},bengal:{name:`BENGAL_STYLE`,load:()=>import(`./bengal-k7zxntto.js`)},franconian:{name:`FRANCONIAN_STYLE`,load:()=>import(`./franconian-n2ib2s21.js`)},ksar:{name:`KSAR_STYLE`,load:()=>import(`./ksar-cnw0jj86.js`)},arctic:{name:`ARCTIC_STYLE`,load:()=>import(`./arctic-jryvz13o.js`)},siwa:{name:`SIWA_STYLE`,load:()=>import(`./ksar-cnw0jj86.js`)},wadirum:{name:`WADIRUM_STYLE`,load:()=>import(`./wadirum-f2g8jtai.js`)},ruhr:{name:`RUHR_STYLE`,load:()=>import(`./ruhr-gemnotwp.js`)},kohima:{name:`KOHIMA_STYLE`,load:()=>import(`./kohima-ih5uvo9v.js`)},hostomel:{name:`HOSTOMEL_STYLE`,load:()=>import(`./hostomel-gh3510js.js`)},kyushu:{name:`KYUSHU_STYLE`,load:()=>import(`./kyushu-mb5nr36u.js`)},queenstown:{name:`QUEENSTOWN_STYLE`,load:()=>import(`./queenstown-gfsfa4lz.js`)},glencanyon:{name:`GLENCANYON_STYLE`,load:()=>import(`./glencanyon-l0k7cbjm.js`)},navajo:{name:`NAVAJO_STYLE`,load:()=>import(`./navajo-d9d9idas.js`)},saar:{name:`SAAR_STYLE`,load:()=>import(`./saar-o85jtrxp.js`)},shanghai:{name:`SHANGHAI_STYLE`,load:()=>import(`./shanghai-fhahuedk.js`)},longleaf:{name:`LONGLEAF_STYLE`,load:()=>import(`./longleaf-lusxfvob.js`)},sarajevo:{name:`SARAJEVO_STYLE`,load:()=>import(`./sarajevo-o6i5hohs.js`)},andalusian:{name:`ANDALUSIAN_STYLE`,load:()=>import(`./andalusian-i2kzgpyw.js`)},chouf:{name:`CHOUF_STYLE`,load:()=>import(`./chouf-1s77aia9.js`)},lorrain:{name:`LORRAIN_STYLE`,load:()=>import(`./lorrain-fire6e2c.js`)},tselina:{name:`TSELINA_STYLE`,load:()=>import(`./tselina-m1zk3odb.js`)},olympus:{name:`OLYMPUS_STYLE`,load:()=>import(`./olympus-l7cew7ob.js`)},littrow:{name:`LITTROW_STYLE`,load:()=>import(`./littrow-dyyj659f.js`)}}),bs=/* @__PURE__ */ new Map,xs=Object.freeze(Object.keys(ys)),Ss=[];function Cs(e,t){if(bs.has(e))return;if(!t||t.id!==e)throw Error(`Architecture style ${e}: its module does not export it`);bs.set(e,t);let n=Ss;n.length=0;for(let e of xs){let t=bs.get(e);t&&n.push(t)}_s([t])}if(vs())for(let e of xs)Cs(e,(await ys[e].load())[ys[e].name]);ho(`gantry`),M(e=>Ts(e));const ws=/* @__PURE__ */ new WeakMap;function Ts(e){return ws.get(e)}new c;function Es(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Ds=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Os(e,t,n,r){let i=n,a=e.length/i,o=e=>Math.hypot(t[e*3],t[e*3+2]),s=(t,n)=>{let i=3.6*Math.max(1,Math.abs(o(t)-o(n)));e[t]>e[n]+i&&(e[t]=e[n]+i,r[t]=1)};for(let n=0;n<3;n++){for(let n=0;n<a;n++)Ze(e,t,n*i,i,r);for(let e=1;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,a=n-i;(r[n]>0||r[a]>0)&&(s(n,a),s(a,n))}}}function ks(e,t,n){let r=n,i=e.length/r,a=t/r|0,o=t%r;e[t]=1,e[a*r+(o+1)%r]=1,e[a*r+(o+r-1)%r]=1,a>0&&(e[t-r]=1),a<i-1&&(e[t+r]=1)}function As(e,t,n,r){let i=e.heights,a=e.positions,o=Es(n),s=[o(),o(),o()].map(e=>e*Math.PI*2),c=t.vary??.15,l=t.stepM??25,u=e=>.6*Math.sin(3*e+s[0])+.3*Math.sin(7*e+s[1])+.1*Math.sin(13*e+s[2]),d=new Float32Array(i.length),f=!1;for(let e=0;e<i.length;e++){let n=a[e*3],o=a[e*3+2],s=Ds(t.fromRadiusM-60,t.fromRadiusM+60,Math.hypot(n,o));if(s<=0)continue;let p=t.levelM*(1+c*u(Math.atan2(o,n)));l>0&&(p=Math.round(p/l)*l),i[e]>p&&(i[e]-=s*(i[e]-p),ks(d,e,r),f=!0)}if(f){Os(i,a,r,d),e.maxHeight=1;for(let t=0;t<i.length;t++)a[t*3+1]=i[t],e.maxHeight=Math.max(e.maxHeight,i[t])}}`${[.2126,.7152,.0722].map(e=>e.toFixed(4)).join(`, `)}${.6.toFixed(3)}${.42.toFixed(3)}`,new c,new o;function js(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ms(e,t,n){return e<t?t:e>n?n:e}function X(e,t,n){let r=Ms((n-e)/(t-e),0,1);return r*r*(3-2*r)}function Ns(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Ps(e=null){let t=e?.treelineLayers;return Ms(typeof t==`number`&&Number.isFinite(t)?Math.round(t):1,1,3)}const Fs={verdant:`rolling`,desert:`mesa`,winter:`alpine`,urban:`escarpment`},Is={rolling(e,t,n){let r=t.noise(Math.cos(e)*n.f0+11,Math.sin(e)*n.f0-7)*.5+.5,i=t.noise(Math.cos(e)*n.f1-3,Math.sin(e)*n.f1+9)*.5+.5,a=r**1.4;return n.base+(a*.75+i*.25)*n.amp},alpine(e,t,n){let r=e+t.noise(Math.cos(e)*1.15+55,Math.sin(e)*1.15-41)*.13,i=t.noise(Math.cos(r)*n.f0*.52+21,Math.sin(r)*n.f0*.52-14)*.5+.5,a=t.noise(Math.cos(r)*n.f0*1.18-37,Math.sin(r)*n.f0*1.18+28)*.5+.5,o=t.noise(Math.cos(e)*n.f0*2.65+83,Math.sin(e)*n.f0*2.65-61)*.5+.5,s=.58+X(.18,.86,t.noise(Math.cos(e)*.58+3.1,Math.sin(e)*.58-8.7)*.5+.5)*.5,c=X(.12,.92,i)*.68+X(.18,.88,a)*.24+(o-.5)*.08;return n.base+Ms(c,.12,1)*s*n.amp},mesa(e,t,n){let r=t.noise(Math.cos(e)*n.f0+41,Math.sin(e)*n.f0-27)*.5+.5,i=t.noise(Math.cos(e)*n.f1*2.3-13,Math.sin(e)*n.f1*2.3+33)*.5+.5,a=r+(t.noise(Math.cos(e)*n.f0*4.6-71,Math.sin(e)*n.f0*4.6+15)*.042+t.noise(Math.cos(e)*n.f0*9.7+133,Math.sin(e)*n.f0*9.7-55)*.018),o=X(.36,.45,a),s=X(.62,.7,a),c=X(.8,.86,i)*(1-s),l=X(.14,.52,a)*.17,u=1+.05*t.noise(Math.cos(e)*9+3,Math.sin(e)*9-8)+.028*t.noise(Math.cos(e)*23-17,Math.sin(e)*23+41);return n.base+(l+o*.45+s*.34+c*.3)*n.amp*u},escarpment(e,t,n){let r=t.noise(Math.cos(e)*n.f0*.7+61,Math.sin(e)*n.f0*.7-47)*.5+.5,i=t.noise(Math.cos(e)*n.f1-9,Math.sin(e)*n.f1+19)*.5+.5,a=X(.3,.62,r);return n.base+(a*.62+i**2.2*.38)*n.amp*.72}};function Ls(e,t,n,r,i,a=8,o=1,s=0){let c=new Float32Array(n);for(let r=0;r<a;r++){for(let r=0;r<n;r++){let i=(r-1+n)%n,a=(r+1)%n;c[r]=e[t+i]*.24+e[t+r]*.52+e[t+a]*.24}for(let r=0;r<n;r++)e[t+r]=c[r]}let l=s>0?s:(1.35+r.amp*i*.035)*o;for(let r=0;r<3;r++){for(let r=0;r<n;r++){let i=(r-1+n)%n;e[t+r]=Ms(e[t+r],e[t+i]-l,e[t+i]+l)}for(let r=n-1;r>=0;r--){let i=(r+1)%n;e[t+r]=Ms(e[t+r],e[t+i]-l,e[t+i]+l)}}}const Rs=[{r:428,base:-22,amp:0,f0:6,f1:11,aer:.1,skirt:!0},{r:470,base:26,amp:14,f0:6,f1:11,aer:.1,skirt:!0},{r:700,base:50,amp:52,f0:3.1,f1:6.2,aer:.12},{r:860,base:62,amp:96,f0:2.1,f1:4.6,aer:.24},{r:1e3,base:84,amp:128,f0:1.5,f1:3.3,aer:.42},{r:1240,base:88,amp:96,f0:1.1,f1:2.4,aer:.6}],zs={default:Rs,mesaCanyon:Rs,rolling:[{r:428,base:-22,amp:0,f0:6,f1:11,aer:.1,skirt:!0},{r:470,base:22,amp:12,f0:6,f1:11,aer:.1,skirt:!0},{r:720,base:32,amp:38,f0:3,f1:6.4,aer:.12},{r:880,base:45,amp:72,f0:2,f1:4.4,aer:.32},{r:1080,base:60,amp:112,f0:1.4,f1:3.1,aer:.54},{r:1330,base:72,amp:120,f0:1,f1:2.2,aer:.72}],escarpment:[{r:428,base:-22,amp:0,f0:6,f1:11,aer:.1,skirt:!0},{r:470,base:24,amp:12,f0:6,f1:11,aer:.1,skirt:!0},{r:720,base:36,amp:44,f0:2.8,f1:6,aer:.14},{r:880,base:50,amp:82,f0:2,f1:4.4,aer:.34},{r:1080,base:66,amp:116,f0:1.4,f1:3.1,aer:.54},{r:1330,base:76,amp:106,f0:1,f1:2.2,aer:.7}],mesa:[{r:428,base:-22,amp:0,f0:6,f1:11,aer:.1,skirt:!0},{r:470,base:26,amp:14,f0:6,f1:11,aer:.1,skirt:!0},{r:700,base:50,amp:44,f0:2.4,f1:6.2,aer:.12},{r:860,base:58,amp:92,f0:2.4,f1:5,aer:.2},{r:960,base:36,amp:28,f0:2.8,f1:5.6,aer:.26},{r:1200,base:94,amp:138,f0:1.6,f1:3.4,aer:.4},{r:1260,base:84,amp:100,f0:1.6,f1:3.4,aer:.48},{r:1320,base:100,amp:150,f0:1.2,f1:2.6,aer:.56},{r:1380,base:88,amp:100,f0:1.2,f1:2.6,aer:.64}],alpine:[{r:428,base:-22,amp:0,f0:6,f1:11,aer:.1,skirt:!0},{r:470,base:26,amp:14,f0:6,f1:11,aer:.1,skirt:!0},{r:700,base:50,amp:52,f0:3.1,f1:6.2,aer:.1},{r:760,base:52,amp:64,f0:2.8,f1:5.7,aer:.14},{r:820,base:56,amp:76,f0:2.6,f1:5.2,aer:.18},{r:900,base:66,amp:102,f0:1.9,f1:4,aer:.3},{r:960,base:74,amp:114,f0:1.7,f1:3.6,aer:.36},{r:1040,base:82,amp:128,f0:1.5,f1:3.3,aer:.44},{r:1240,base:88,amp:100,f0:1.1,f1:2.4,aer:.6}]};function Bs(e,t){return e===`mesa`&&t===`badlands`?zs.mesaCanyon:zs[e]||zs.default}function Vs(e,t,n,r,i){let a=cr(n,r);if(!i?.getOutlandWaterAt)return{weight:a?ir(n,a):0,level:a?.level??0};let o=a?ar(e,t,a):0,s=Math.max(Math.abs(e),Math.abs(t))-512,[c,l]=pr(a?.coastReachM,a?.bankProfile),u=X(c,l,s),d=s>-64?i.getOutlandWaterAt(e,t):null,f=d?.wetness??0,p=o*u;return{weight:Qn(f,p),level:f>=p?d?.level??a?.level??0:a?.level??d?.level??0}}function Hs(e,t,n){if(!n?.getOutlandHeightAt)return;let r=[],i=[],a=[];for(let n=0;n<e.rows.length;n++){let o=1;if(n>0&&n<e.rows.length-1)for(let r=0;r<431;r++){let i=n*431+r,a=i+431,s=e.positions[i*3],c=e.positions[i*3+2],l=sr(Math.atan2(c,s),t,ic)>0,u=Math.max(Math.abs(s),Math.abs(c))-512,d=l?8:u<240?10:u<600?20:40,f=Math.hypot(e.positions[a*3]-s,e.positions[a*3+2]-c);o=Math.max(o,Math.ceil(f/d))}for(let t=0;t<o;t++){let s=t/o;r.push(t===0?e.rows[n]:$s(e.rows[n],e.rows[n+1],s));for(let t=0;t<431;t++){let r=n*431+t,o=Math.min(r+431,e.heights.length-1);for(let t=0;t<3;t++)i.push(e.positions[r*3+t]+(e.positions[o*3+t]-e.positions[r*3+t])*s);a.push(e.heights[r]+(e.heights[o]-e.heights[r])*s)}}}e.rows=r,e.positions=new Float32Array(i),e.heights=new Float32Array(a)}function Us(e,t,n){if(!t?.getOutlandHeightAt)return;let r=we(t),i=-64;for(let t of e.heights)i=Math.min(i,t-64);for(let t=0;t<431;t++)e.heights[t]=i,e.positions[t*3+1]=i;for(let i=431;i<e.heights.length;i++){let a=e.positions[i*3],o=e.positions[i*3+2],s=Math.max(Math.abs(a),Math.abs(o))-512,c=n?1:t.getBorderHandOverAt?t.getBorderHandOverAt(a,o):1-X(140,460,s),l=t.getOutlandSeatWeightAt?.(a,o)??0;if(c<=0)continue;let u=r(a,o);l>0&&s>0&&(u+=(t.getOutlandHeightAt(a,o)-u)*l),e.heights[i]+=(u-e.heights[i])*c,e.positions[i*3+1]=e.heights[i]}e.maxHeight=1;for(let t of e.heights)e.maxHeight=Math.max(e.maxHeight,t)}function Ws(e,t){let n=t?._roadExitAt;if(!t||!n||!t.getOutlandHeightAt)return;let r=e.rows.length,i=[0,0],a=/* @__PURE__ */ new Float32Array(431),o=/* @__PURE__ */ new Float32Array(431),s=new Uint8Array(e.heights.length);for(let c=1;c<r;c++){let r=c*431,l=Math.hypot(e.positions[r*3],e.positions[r*3+2]);if(l<560)continue;let u=!1;for(let t=0;t<431;t++){let s=r+t;n(e.positions[s*3],e.positions[s*3+2],i),a[t]=i[1],o[t]=i[0],i[1]>.02&&(u=!0)}if(!u)continue;let d=2*Math.PI*l/431,f=Math.ceil(220/d);for(let n=0;n<431;n++){if(a[n]<=.02)continue;let i=(n+431-1)%431,c=(n+1)%431;if(a[i]>.02&&Math.abs(o[i])<Math.abs(o[n])||a[c]>.02&&Math.abs(o[c])<=Math.abs(o[n]))continue;let l=r+n,u=e.positions[l*3],p=e.positions[l*3+2];if((t.getOutlandSeatWeightAt?.(u,p)??0)>0)continue;let m=Ce(t,u,p),h=X(0,.35,a[n]);for(let i=-f;i<=f;i++){let a=r+(n+i+431)%431,o=Math.abs(i)*d,c=m+Math.max(0,o-30)*.45;if(e.heights[a]<=c||(t.getOutlandSeatWeightAt?.(e.positions[a*3],e.positions[a*3+2])??0)>0)continue;let l=h*(1-X(154,220,o));l<=0||(e.heights[a]+=(c-e.heights[a])*l,e.positions[a*3+1]=e.heights[a],s[a]=1)}}}e.roadPass=s,e.maxHeight=1;for(let t of e.heights)e.maxHeight=Math.max(e.maxHeight,t)}function Gs(e,t,n,r,i=0){let a=Math.max(Math.abs(e),Math.abs(t))-512;if(a<=0)return n;for(let o of r){let r=or(e,t,o);if(r>380+i)continue;let s=X(0,24,a)*(1-X(160+i,380+i,r)),c=o.level-.04+Math.max(0,r-22-i)*.24;n+=Math.min(0,c-n)*s}return n}function Ks(e,t,n){let r={weight:new Float32Array(e.heights.length),level:new Float32Array(e.heights.length)};if(!t.length)return r;let i=/* @__PURE__ */ new Float32Array(431),a=e.heights.length-431;for(let t=0;t<431;t++)i[t]=Math.hypot(e.positions[(a+t)*3],e.positions[(a+t)*3+2]);for(let n=0;n<e.heights.length;n++){let r=n%431/431*Math.PI*2,a=e.positions[n*3],o=e.positions[n*3+2],s=Math.hypot(a,o),c=i[n%431],l=512/Math.max(Math.abs(Math.cos(r)),Math.abs(Math.sin(r))),u=Math.max(0,4352/c-1),d=1+sr(r,t,ic)*X(l+300,c,s)*u;a*=d,o*=d,e.positions[n*3]=a,e.positions[n*3+2]=o}for(let i=0;i<e.heights.length;i++){let a=i%431/431*Math.PI*2,o=e.positions[i*3],s=e.positions[i*3+2];if(i<431)continue;let c=0,l=Math.max(Math.abs(o),Math.abs(s))-512;if(n?.getOutlandHeightAt&&l>0){let t=Math.floor(i/431),n=i%431;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t+r;if(a<1||a>=e.rows.length)continue;let l=a*431+(n+i+431)%431;c=Math.max(c,Math.hypot(e.positions[l*3]-o,e.positions[l*3+2]-s))}c*=1.5*X(0,24,l)}let{weight:u,level:d}=Vs(o,s,a,t,n);if(n?.getOutlandHeightAt&&l>-32&&l<360){let r=sr(a,t,ic)*(1-X(140,360,l)),c=512/Math.max(Math.abs(o),Math.abs(s)),u=o*c,d=s*c,f=n.getHeightAt(u,d)-n.getOutlandHeightAt(u,d),p=l<0?n.getHeightAt(o,s)-.025:n.getOutlandHeightAt(o,s)+f*(1-X(0,64,l));e.heights[i]+=(p-e.heights[i])*r}if(e.heights[i]=Gs(o,s,e.heights[i],t,c),r.weight[i]=u,r.level[i]=d,e.positions[i*3+1]=e.heights[i],u<=0)continue;let f=e.heights[i]+Math.min(0,d-.04-e.heights[i])*X(0,.12,u);e.heights[i]=f,e.positions[i*3+1]=f}if(n?.getOutlandWaterAt){let r=e.positions,i=(i,a,o)=>{let s=(r[i*3]+r[a*3]+r[o*3])/3,c=(r[i*3+2]+r[a*3+2]+r[o*3+2])/3,l=Math.max(Math.abs(s),Math.abs(c))-512;if(l<12||l>400)return;let u=1/0;for(let[e,s,c]of[[1/3,1/3,1/3],[.6,.2,.2],[.2,.6,.2],[.2,.2,.6]]){let l=r[i*3]*e+r[a*3]*s+r[o*3]*c,d=r[i*3+2]*e+r[a*3+2]*s+r[o*3+2]*c,f=Vs(l,d,Math.atan2(d,l),t,n);f.weight>.08&&(u=Math.min(u,f.level-.04))}if(Number.isFinite(u))for(let t of[i,a,o])e.heights[t]=Math.min(e.heights[t],u),r[t*3+1]=e.heights[t]};for(let t=1;t<e.rows.length-1;t++)for(let e=0;e<431;e++){let n=t*431+e,r=t*431+(e+1)%431;i(n,r,n+431),i(r,r+431,n+431)}}return r}function qs(e,t){return e===9&&t===`mesa`?[-34,22,200,340,420,680,730,770,800]:e===9?[-34,22,200,250,300,380,450,560,800]:e===7?[-34,22,200,260,380,560,800]:[-34,22,200,340,560,800]}function Js(e,t,n,r){return e.skirt?e.base+(n.noise(Math.cos(t)*e.f0,Math.sin(t)*e.f0)*.5+.5)*e.amp:r(t,n,e)}function Ys(e,t,n,r,i,a,o=.3){let s=e.low(t,n);return e.settings.rangeCount===0?r+s*a:i+Math.max(0,r-i)*(1+Ms(s/Math.max(1,e.settings.lowAmpM),-.9,.9)*a*.9)+s*(s>0?o:.3)*a}const Xs=[0,.12,-.09,.14,-.13,.08,-.11];function Zs(e,t,n,r,i,a=null,o=!0){let s=new Float32Array(431*e.length*3),c=new Float32Array(431*e.length),l=new Float32Array(431*e.length),u=new Float32Array(e.length),d=new Float32Array(e.length),f=qs(e.length,t),p=1,m=Ms(i,.15,1.6),h=o&&!!a?.settings.massif&&a.settings.rangeCount>0,g=e=>{if(!a||e<1)return 1;let t=1+(a.settings.rangeBoost-1)*Ms(i,0,1);return e===1?1+(t-1)*.5:t};for(let o=0;o<e.length;o++){let _=e[o],v=e.slice(0,o).filter(e=>!e.skirt).length;for(let p=0;p<431;p++){let y=p/431*Math.PI*2,b=512/Math.max(Math.abs(Math.cos(y)),Math.abs(Math.sin(y))),x=Math.max(_.r,b+(f[o]??300)),S=Math.cos(y),C=Math.sin(y),w=(o-1)*431+p,T=o>0?s[w*3]*S+s[w*3+2]*C:0,E=r.noise(S*4+o*13,C*4-o*7),D=_.skirt?1:g(v),O=Js(_,y+(h&&!_.skirt?Xs[v%Xs.length]:0),r,n)*i*D,k=O;d[o]=_.base*i*D;let A=t===`mesa`&&e.length===9&&(v===1||v===3),j=a&&a.settings.rangeCount>0?1:.6,M=a&&!_.skirt?(v===0?j:A?.25:1)*m:0;u[o]=M,M>0&&(O=Ys(a,S*x,C*x,O,_.base*i*D,M,v===0?.55:.3));let N=t===`mesa`&&e.length===9,P=N&&o>=2?Math.max(12,(_.r-e[o-1].r)*.5):12,F=Math.max(T+P,x*(1+.03*E));if(N&&o>=3){let e=c[w],t=(F-T)*2.5;O=Ms(O,e-t,e+t)}let I=o*431+p;c[I]=O,l[I]=k+(O-k)*0,s[I*3]=Math.cos(y)*F,s[I*3+1]=O,s[I*3+2]=Math.sin(y)*F}let y=o*431;a&&!_.skirt&&a.settings.rangeCount>0?Ls(c,y,431,_,i*g(v),t===`alpine`?3:0,1,.7*(2*Math.PI*_.r/431)):t===`alpine`&&!_.skirt&&Ls(c,y,431,_,i*g(v),8,1);for(let e=0;e<431;e++)s[(y+e)*3+1]=c[y+e],!_.skirt&&c[y+e]>p&&(p=c[y+e])}return{rows:e,positions:s,heights:c,maxHeight:p,profileHeights:l,reliefWeights:u,rowBases:d}}function Qs(e,t,n,r,i){e.push(r.rows[i]);let a=i*431;for(let e=0;e<431;e++){let i=a+e;t.push(r.positions[i*3],r.positions[i*3+1],r.positions[i*3+2]),n.push(r.heights[i])}}function $s(e,t,n){return{r:e.r+(t.r-e.r)*n,base:e.base+(t.base-e.base)*n,amp:e.amp+(t.amp-e.amp)*n,f0:e.f0,f1:e.f1,aer:e.aer+(t.aer-e.aer)*n,interpolated:!0}}function ec(e,t,n,r,i){if(t===0||t===e.rows.length-1)return 0;let a=t*431+n,o=a-431,s=a+431,c=e.positions[a*3]*r+e.positions[a*3+2]*i,l=e.positions[o*3]*r+e.positions[o*3+2]*i,u=e.positions[s*3]*r+e.positions[s*3+2]*i,d=(e.heights[a]-e.heights[o])/(c-l),f=(e.heights[s]-e.heights[a])/(u-c);return d*f>0?2*d*f/(d+f):0}function tc(e,t,n,r,i,a,o,s,c=null){let l=a/o,u=Math.sin(l*Math.PI);for(let d=0;d<431;d++){let f=d/431*Math.PI*2,p=Math.cos(f),m=Math.sin(f),h=i*431+d,g=(i+1)*431+d,_=n.heights[h],v=n.heights[g],y=n.positions[h*3]*p+n.positions[h*3+2]*m,b=n.positions[g*3]*p+n.positions[g*3+2]*m,x=b-y,S=r.noise(p*9+i*5,m*9),C=y+x*l+S*Math.min(8,x*.08)*u,w=p*C,T=m*C,E=e=>1-Math.abs(e),D=!!c&&!!n.profileHeights&&!!n.reliefWeights&&!!n.rowBases,O=D?0:E(r.noise(w*.0038+17.1,T*.0038-11.3))-.5,k=E(r.noise(w*.011-41,T*.011+23))-.5,A=r.noise(w*.031+7.3,T*.031-3.9),j=D?k*.38+A*.22:O*.62+k*.38+A*.22,M=s===`alpine`?11:s===`mesa`?4:7,N=Math.min(x*.11,Math.abs(v-_)*.2+M);Math.abs(v-_)/Math.max(1,x)>1.5&&(N=Math.min(N,.12*x/o));let P=j*N*u,F=(C-y)/x,I=D?n.profileHeights[h]:_,L=D?n.profileHeights[g]:v,R=I+(L-I)*F;if(s===`alpine`){let e=F*F,t=e*F,r=ec(n,i,d,p,m),a=ec(n,i+1,d,p,m);R=I+(L-I)*(3*e-2*t)+x*(r*(t-2*e+F)+a*(t-e))}if(R+=P,D){let r=n.reliefWeights[i],l=n.reliefWeights[i+1],u=n.rowBases[i]+(n.rowBases[i+1]-n.rowBases[i])*F,d=n.rows.findIndex(e=>!e.skirt)===i+1,f=d?F**1.6:F;R=Ys(c,w,T,R,u,r+(l-r)*f,d?.55:.3);let p=Math.min(_,v),m=Math.max(_,v),h=x*.115;if(s===`alpine`)R=Ms(R,p-h,m+h);else{let e=_+(v-_)*F;R=Ms(R,e-h,e+h)}let g=t.length-431,y=Math.abs(v-_)/Math.max(1,x),S=(s===`alpine`?Math.max(3,y*2+.3):Math.max(1.9,y+.3))-.05;if(g>=0){let n=t[g],r=Math.hypot(e[g*3],e[g*3+2]),i=Math.max(1,C-r);R=Ms(R,n-S*i,n+S*i)}if(a===o-1){let e=Math.max(1,b-C);R=Ms(R,v-S*e,v+S*e)}}e.push(w,R,T),t.push(R)}}function nc(e,t,n,r=null){let i=[],a=[],o=[];for(let s=0;s<e.rows.length;s++){Qs(i,a,o,e,s);let c=e.rows[s+1];if(!c||c.skirt)continue;let l=t===`alpine`?e.rows[s].skirt?4:5:4;for(let u=1;u<l;u++)i.push($s(e.rows[s],c,u/l)),tc(a,o,e,n,s,u,l,t,r)}let s=new Float32Array(o),c=e.maxHeight;for(let e=862;e<s.length;e++)s[e]>c&&(c=s[e]);return{rows:i,positions:new Float32Array(a),heights:s,maxHeight:c}}function rc(e,t,n=.64,r=[1/0,1/0]){let{positions:i,heights:a}=e,o=e.rows.map((e,t)=>!e.skirt&&!e.interpolated?t:-1).filter(e=>e>=0);for(let s=0;s<2;s++){let c=s===0?o[0]:o[2],l=s===0?o[1]:o[3],u=l-1,d=e.rows[l],f=(d.base+d.amp*n)*t,p=d.amp*t*.14,m=s===0?80:90,h=r[s],g=h*.96;for(let e=0;e<431;e++){let t=c*431+e,n=u*431+e,r=l*431+e,d=Math.hypot(i[t*3],i[t*3+2]),_=Math.hypot(i[n*3],i[n*3+2]),v=Math.hypot(i[r*3],i[r*3+2]),y=a[r],b=X(f-p,f,y),x=v-m,S=Math.min(y,f,a[t]+(v-d)*h),C=Math.min(x,Math.max(_,d+(S-a[t])/g)),w=(C-d)/(v-d),T=a[t]+(S-a[t])*w,E=Math.max(Math.min(T+(S-T)*b,a[t]+(C-d)*g),S-(v-C)*h),D=C/_;for(let n=c+1;n<u;n++){let r=n*431+e,o=Math.hypot(i[r*3],i[r*3+2]),s=a[t]+(y-a[t])*(o-d)/(v-d),l=(n-c)/(u-c),f=d+(C-d)*l,p=f/o;i[r*3]*=p,i[r*3+2]*=p;let m=Math.min(3,.1*(C-d));a[r]=Ms(a[t]+(E-a[t])*l+Ms(a[r]-s,-m,m),E-(C-f)*h,a[t]+(f-d)*h),i[r*3+1]=a[r]}for(let t=c+1;t<u;t++){let n=t*431+e,r=(t-1)*431+e,o=Math.hypot(i[n*3],i[n*3+2])-Math.hypot(i[r*3],i[r*3+2]);a[n]=Math.min(a[n],a[r]+o*h),i[n*3+1]=a[n]}for(let t=u-1;t>c;t--){let n=t*431+e,r=(t+1)*431+e,o=t+1===u?E:a[r],s=(t+1===u?C:Math.hypot(i[r*3],i[r*3+2]))-Math.hypot(i[n*3],i[n*3+2]);a[n]=Math.max(a[n],o-s*h),i[n*3+1]=a[n]}let O=o[s===0?2:4];if(O!==void 0){let t=O*431+e,n=Math.hypot(i[t*3],i[t*3+2]);for(let r=l+1;r<O;r++){let o=r*431+e,s=(Math.hypot(i[o*3],i[o*3+2])-v)/(n-v),c=y+(a[t]-y)*s,l=Math.min(3,.1*(n-v));a[o]=S+(a[t]-S)*s+Ms(a[o]-c,-l,l),i[o*3+1]=a[o]}}i[n*3]*=D,i[n*3+2]*=D,a[n]=E,i[n*3+1]=a[n],a[r]=S,i[r*3+1]=a[r]}}}const ic=.25;function ac(e,t,n=[]){let r=e.rows,i=r.findIndex(e=>!e.skirt&&!e.interpolated);if(!(i<2))for(let a=0;a<431;a++){let o=a/431*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=511.5/Math.max(Math.abs(s),Math.abs(c)),u=t.getHeightAt(s*l,c*l),d=Ms((u-t.getHeightAt(s*(l-36),c*(l-36)))/36,-.3,.3),f=a,p=t.getHeightAt(e.positions[f*3],e.positions[f*3+2])-10;e.heights[f]=p,e.positions[f*3+1]=p;let m=431+a,h=Math.hypot(e.positions[m*3],e.positions[m*3+2]),g=e.heights[m],_=u+d*(h-l)*.6+(g-r[1].base)*.15;e.heights[m]=_,e.positions[m*3+1]=_;let v=i*431+a,y=Math.hypot(e.positions[v*3],e.positions[v*3+2]);for(let t=2;t<i;t++){let n=t*431+a,r=Ms((Math.hypot(e.positions[n*3],e.positions[n*3+2])-h)/Math.max(1,y-h),0,1),i=e.heights[n]+(_-g)*(1-r);e.heights[n]=i,e.positions[n*3+1]=i}let b=t.getOutlandHeightAt,x=t.getOutlandSeatWeightAt;if(b){let s=n.length?sr(o,n,ic):0,c=s>0?r.length:i;for(let n=1;n<c;n++){let r=n*431+a,o=e.positions[r*3],c=e.positions[r*3+2],l=Math.max(Math.abs(o),Math.abs(c))-511.5;if(l<-40)continue;if(n>=i&&l>=470)break;let f=u+d*Ms(l,0,60),p=f+(b.call(t,o,c)-f)*X(0,90,l),m=0;x&&(m=x.call(t,o,c),m>0&&(p+=(b.call(t,o,c)-p)*m));let h=n<i?t.getBorderHandOverAt?1-t.getBorderHandOverAt(o,c):X(60,380,l):1,g=(s>0?h+(X(200,470,l)-h)*s:h)*(1-m),_=p+(e.heights[r]-p)*g;e.heights[r]=_,e.positions[r*3+1]=_}}}}function oc(e,t,n,r){if(t.settings.rangeCount===0||n===`mesa`||e.maxHeight<60)return;let i=e.rows.length,a=e.rows.findIndex(e=>!e.skirt&&!e.interpolated);if(a<0||a>=i-3)return;let o=new ze({random:js((r^11133)>>>0)}),s=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),{positions:u,heights:d}=e,f=0;for(let t=0;t<431;t++){for(let e=0;e<i;e++){let n=e*431+t;s[e]=Math.hypot(u[n*3],u[n*3+2]),c[e]=d[n]}let r=a*431+t,p=Math.atan2(u[r*3+2],u[r*3]),m=Math.cos(p),h=Math.sin(p),g=s[a],_=s[i-1];for(let e=a+1;e<i;e++){let t=s[e],n=X(0,70,t-g)*(1-X(_-80,_,t)),r=Ms(t+(o.noise3d(m*2.6+4.2,h*2.6-1.7,t*.0045)+.5*o.noise3d(m*5.2-8.8,h*5.2+3.1,t*.009))*38*n,g,_),u=a;for(;u<i-2&&s[u+1]<r;)u++;let d=Ms((r-s[u])/Math.max(.001,s[u+1]-s[u]),0,1);l[e]=c[u]+(c[u+1]-c[u])*d}let v=a;for(let t=a+1;t<i;t++){if(e.rows[t].interpolated)continue;let r=v>a?l[v]:c[v],i=l[t],o=Math.max(1,s[t]-s[v]),u=o*.115;for(let e=v+1;e<t;e++)if(n===`alpine`)l[e]=Ms(l[e],Math.min(r,i)-u,Math.max(r,i)+u);else{let t=r+(i-r)*(s[e]-s[v])/o;l[e]=Ms(l[e],t-u,t+u)}v=t}for(let e=a+1;e<i;e++){let n=e*431+t;d[n]=l[e],u[n*3+1]=l[e]}for(let e=0;e<i;e++)f=Math.max(f,d[e*431+t])}e.maxHeight=f}function sc(e,t,n=[]){let{rows:r,positions:i,heights:a}=e,o=r.map((e,t)=>!e.skirt&&!e.interpolated?t:-1).filter(e=>e>=0),s=[...new Set([...o,...n].filter(e=>e>=1))].sort((e,t)=>e-t),c=e=>Math.hypot(i[e*3],i[e*3+2]);for(let e=1;e<s.length;e++){let n=s[e-1],r=s[e];if(!(r-n<2))for(let e=0;e<431;e++){let o=n*431+e,s=r*431+e,l=Math.abs(a[s]-a[o])/Math.max(1,c(s)-c(o)),u=(t===`alpine`?Math.max(3,l*2+.3):Math.max(1.9,l+.3))-.02;for(let t=n+1;t<r;t++){let n=t*431+e,r=n-431,i=Math.max(1,c(n)-c(r));a[n]=Ms(a[n],a[r]-u*i,a[r]+u*i)}for(let t=r-1;t>n;t--){let n=t*431+e,r=n+431,i=Math.max(1,c(r)-c(n));a[n]=Ms(a[n],a[r]-u*i,a[r]+u*i)}for(let t=n+1;t<r;t++)i[(t*431+e)*3+1]=a[t*431+e]}}}function*cc(e,t,n,r,i,a){let o=n.amp??1,s=t&&t.settings.rangeCount>0&&e.maxHeight>=60?mc(n,t.settings.massif):null,c=!s&&i===`mesa`&&n.escarpment!==!1&&(r!==`badlands`||n.redrockCanyon===!1);if(!s&&!c)return;let l=e.rows,u=l.findIndex(e=>!e.skirt&&!e.interpolated);if(u<0)return;let d=new Float32Array(l.length),f=new Float32Array(l.length),p=l[u].r,m=(a^32273^Ns(r))>>>0;if(s&&t){let n=1+(t.settings.rangeBoost-1)*Ms(o,0,1),r=e=>e<1?1:e===1?1+(n-1)*.5:n,i=[],a=0;l.forEach((e,t)=>{e.skirt||e.interpolated||(i.push({index:t,r:e.r,floor:e.base*o*r(a)}),a++)});for(let e=u;e<l.length;e++){let t=l[e];if(t.skirt)continue;let n=i[0],r=i[i.length-1];for(let t=0;t<i.length-1;t++)if(i[t].index<=e&&i[t+1].index>=e){n=i[t],r=i[t+1];break}let a=r.r>n.r?Ms((t.r-n.r)/(r.r-n.r),0,1):0;d[e]=n.floor+(r.floor-n.floor)*a,f[e]=X(0,140,t.r-p)}let c=Ye(m,s,[p,l[l.length-1].r+60]);yield,yield*Xe({columns:431,rowCount:l.length,positions:e.positions,heights:e.heights,floors:d,weights:f},c)}else{d.fill(fc(l,o));for(let e=u;e<l.length;e++)f[e]=l[e].skirt?0:X(0,140,l[e].r-p);let t=Ye((a^27815^Ns(r))>>>0,uc,[p,l[l.length-1].r+60]);yield,yield*Qe({columns:431,rowCount:l.length,positions:e.positions,heights:e.heights,floors:d,weights:f},t,dc)}let h=1;for(let t=862;t<e.heights.length;t++)e.heights[t]>h&&(h=e.heights[t]);e.maxHeight=h}const lc={bedM:[26,50],cliffShare:[.28,.48],talusRise:.32,talusCurve:2.2,dipPerKm:24,meanderM:48,meanderWavelengthM:300},uc={baseWavelengthM:1e3,gullyWavelengthM:380,gullyOctaves:1,gullyGain:.5,slopeStrength:2.5,branch:2.5,erosion:.3,concavity:1,contrast:.5,smoothM:0},dc=.22;function fc(e,t){let n=1/0;for(let r of e)r.skirt||(n=Math.min(n,r.base*t));return Number.isFinite(n)?n*.8:20}function*pc(e,t,n,r,i){let a=typeof t.escarpment==`object`&&t.escarpment!==null;if(r!==`mesa`&&!a||t.escarpment===!1)return;let o={...lc,...a?t.escarpment:{}},s=e.rows,c=new Float32Array(s.length).fill(fc(s,t.amp??1)),l=new Float32Array(s.length);for(let e=0;e<s.length;e++)l[e]=+!s[e].skirt;let u=vr((i^24156^Ns(n))>>>0,o);yield*yr({columns:431,rowCount:s.length,positions:e.positions,heights:e.heights,floors:c,weights:l,weightAt:(e,t)=>X(70,230,Math.max(Math.abs(e),Math.abs(t))-512)},u,{talusFill:.34,maxSlope:r===`alpine`?3:3.6,tables:t.tableland!==!1&&(n!==`badlands`||t.redrockCanyon===!1)});let d=1;for(let t=0;t<e.heights.length;t++)e.heights[t]>d&&(d=e.heights[t]);e.maxHeight=d}function mc(e,t){return e.massif===!1||!t?null:typeof e.massif==`object`?{...t,...e.massif}:t}function hc(e,t,n){return n===`mesa`&&e.finiteTableCaps!==!1&&(t===`skybridge`||t===`copper_mesa`||t===`titan_gorge`)}function gc(e,t,n){return t===`badlands`&&e.redrockCanyon!==!1?null:at((n^32273^Ns(t))>>>0,tt(et(e,t)))}function _c(e,t,n,r){if(!hc(t,n,r))return[];let i=e.rows.map((e,t)=>!e.skirt&&!e.interpolated?t:-1).filter(e=>e>=0);return[i[1]-1,i[3]-1].filter(e=>e>0)}function vc(e,t,n){let r=new Float32Array(e.length*2);for(let i=0;i<e.length;i++){r[i*2]=i%431/431*10;let a=n.level[i],o=n.weight[i]>0?n.weight[i]*(1-X(a+.04,a+1,e[i])):0;r[i*2+1]=o>0?-o:Ms(e[i]/t,0,1)}return r}function yc(e,t,n){let r=new Float32Array(e);for(let e=0;e<n;e++)for(let e=0;e<t;e++){let t=e*431,n=r.slice(t,t+431);for(let e=0;e<431;e++){let i=(e-1+431)%431,a=(e+1)%431;r[t+e]=n[i]*.27+n[e]*.46+n[a]*.27}}return r}function bc(e,t,n){let r=t.length,i=new Float32Array(r),a=new Float32Array(r),o=new Float32Array(r);for(let r=0;r<e.length;r++)for(let s=0;s<431;s++){let c=r*431+s,l=r*431+(s-1+431)%431,u=r*431+(s+1)%431,d=(t[u]-t[l])/Math.max(1,Math.hypot(n[u*3]-n[l*3],n[u*3+2]-n[l*3+2])),f=r>1?c-431:c,p=r<e.length-1?c+431:c,m=Math.hypot(n[f*3],n[f*3+2]),h=Math.hypot(n[p*3],n[p*3+2]),g=(t[p]-t[f])/(h-m||1);i[c]=Ms(Math.hypot(d,g)*1.6,0,1),a[c]=d,o[c]=g}return{slope:i,tangent:a,radial:o}}function xc(e,t,n){for(let r=0;r<n;r++)for(let n=0;n<t;n++){let t=n*431,r=e.slope.slice(t,t+431),i=e.tangent.slice(t,t+431),a=e.radial.slice(t,t+431);for(let n=0;n<431;n++){let o=(n-1+431)%431,s=(n+1)%431;e.slope[t+n]=r[o]*.27+r[n]*.46+r[s]*.27,e.tangent[t+n]=i[o]*.27+i[n]*.46+i[s]*.27,e.radial[t+n]=a[o]*.27+a[n]*.46+a[s]*.27}}}function Sc(e,t,n){let r=bc(e,yc(t,e.length,3),n);return xc(r,e.length,5),r}function Cc(e,t,n,r,i,a,o,s,c){let l=X(.34,.8,o)*(r.skirt?.25:n.rockAmp);if(n.vista||e.lerp(n.rock,l),n.treeline>0){let t=n.noise.noise(Math.cos(i)*7+3+a*3.1,Math.sin(i)*7+s-a*2.4)*.5+.5,l=(1-X(n.treeline*.55,n.treeline,a))*(1-o*.4)*(.5+.5*t);if(n.vista||e.lerp(n.forest,Ms(l,0,1)*(n.style===`alpine`?.32:.6)),!r.skirt){let t=n.noise.noise(Math.cos(i)*3.4+s*1.9+7.3,Math.sin(i)*3.4-s*2.6)*.5+.5,r=.12+a*.42,l=n.snowline<=1?1-X(n.snowline-.06,n.snowline+.02,a):1,u=X(r,r+.14,t)*(1-X(n.treeline*.8,n.treeline*1.02,a))*(1-X(.55,.85,o))*l;n.forestCover&&(n.forestCover[c]=u),n.vista||e.lerp(n.forest,u*(n.style===`alpine`?.4:.45))}}if(!n.vista){if(n.banding>.001){let n=X(.3,.7,o);t.setRGB(e.r*1.08,e.g*.89,e.b*.75),e.lerp(t,n*.4)}if(n.snowline<=1){let t=X(n.snowline,n.snowline+.16,a+n.noise.noise(Math.cos(i)*6-9,Math.sin(i)*6+4)*.07),r=1-X(.38,.78,o),s=X(.52,.8,a),c=Math.min(1,r+s*.9),l=Ms(t*(n.style===`alpine`?.62:.95)+(1-t)*.38,0,1)*c;e.lerp(n.snow,l)}}}function wc(e,t,n){let r=e.tangent[t]*Math.sin(n)-e.radial[t]*Math.cos(n),i=-e.tangent[t]*Math.cos(n)-e.radial[t]*Math.sin(n);return[r,i,1/Math.hypot(r,1,i)]}function Tc(e,t,n,r,i,a){let[o,s,c]=wc(n.gradients,a,i),[l,u,d]=n.sun,f=(o*l+u+s*d)*c,p=r.skirt?.08:n.style===`alpine`?.1:n.style===`mesa`?.34:.26,m=Math.max(f,0),h=Math.max(-f,0);e.multiplyScalar(1-p*.85+p*1.6*m),e.lerp(t.setRGB(e.r*1.05,e.g,e.b*.92),m*.3),e.lerp(t.setRGB(e.r*.88,e.g*.93,e.b*1.08),h*.35)}function Ec(e,t,n,r,i,a){let o=t.noise.noise(Math.cos(r)*5.5+a*.7+i*2.6,Math.sin(r)*5.5-a*.4-i*1.9);if(e.multiplyScalar(1+o*.045*t.grainAmp),t.vista)return;let s=n.aer*t.haze,c=n.skirt?s:s+(1-i)*.07;e.lerp(t.fog,Ms(c,0,.94))}function Dc(e){let t=new Float32Array(e.heights.length*3),n=new c,r=new c;for(let i=0;i<e.rows.length;i++){let a=e.rows[i];for(let o=0;o<431;o++){let s=o/431*Math.PI*2,c=i*431+o,l=Ms(e.heights[c]/e.maxHeight,0,1),u=e.gradients.slope[c];n.copy(e.base).multiplyScalar(.82+l*.34),Cc(n,r,e,a,s,l,u,i,c),e.redrockCanyon&&bn(n,e.heights[c],u),e.vista||Tc(n,r,e,a,s,c),Ec(n,e,a,s,l,i);let d=e.seaOpenings.length?cr(s,e.seaOpenings):null,f=e.sea?e.sea.weight[c]:d?ir(s,d):0;if((d||f>0)&&f>0){let[t,,o]=e.sun,c=Math.max(0,(Math.cos(s)*t+Math.sin(s)*o)/Math.max(.001,Math.hypot(t,o)))**5,l=e.fog.r*.2126+e.fog.g*.7152+e.fog.b*.0722,u=i/Math.max(1,e.rows.length-1),p=.16+(.44+a.aer*.2)*u*u;r.setHex(d?.colorHex??e.seaOpenings[0]?.colorHex??1921638),r.r+=(l*(.92+c*.16)-r.r)*p,r.g+=(l*(.98+c*.04)-r.g)*p,r.b+=(l*(1.04-c*.14)-r.b)*p,r.multiplyScalar(1/(e.style===`alpine`?1.26:1.61)),n.lerp(r,f)}t[c*3]=n.r,t[c*3+1]=n.g,t[c*3+2]=n.b}}return t}function Oc(e,t){let n=[[1,.4,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1]];for(let r=0;r<t;r++){let t=n[r%n.length];for(let n=0;n<431;n++){let i=r*431+n;e[i*3]=t[0],e[i*3+1]=t[1],e[i*3+2]=t[2]}}}function kc(e){let t=[];for(let n=0;n<e-1;n++)for(let e=0;e<431;e++){let r=n*432+e,i=r+1,a=r+432,o=a+1;t.push(r,a,i,i,a,o)}return t}function Ac(e,t,n){let r=new f(new Float32Array(432*t*3),3);for(let e=0;e<t;e++)for(let t=0;t<=431;t++){let i=t%431,[a,o,s]=wc(n,e*431+i,i/431*Math.PI*2);r.setXYZ(e*432+t,a*s,s,o*s)}e.setAttribute(`normal`,r)}function jc(e){let n=new t;n.setAttribute(`position`,e.getAttribute(`position`)),n.setIndex(e.getIndex()),n.computeVertexNormals();let r=n.getAttribute(`normal`),i=e.getAttribute(`normal`),a=e.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=e%432,n=t===0?e+431:t===431?e-431:-1,o=-r.getX(e),s=-r.getY(e),c=-r.getZ(e);n>=0&&(o-=r.getX(n),s-=r.getY(n),c-=r.getZ(n));let l=Math.hypot(o,s,c);if(l<1e-6)continue;o/=l,s/=l,c/=l;let u=Math.max(Math.abs(a.getX(e)),Math.abs(a.getZ(e)))-512,d=X(.64,.42,s)*X(20,60,u);if(d<=0)continue;let f=i.getX(e)*(1-d)+o*d,p=i.getY(e)*(1-d)+s*d,m=i.getZ(e)*(1-d)+c*d,h=Math.hypot(f,p,m)||1;i.setXYZ(e,f/h,p/h,m/h)}n.dispose()}function Mc(e,t){if(!t?.getOutlandHeightAt)return;let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=128/96,a=we(t);for(let e=432;e<n.count;e++){let t=n.getX(e),o=n.getZ(e),s=1-X(40,140,Math.max(Math.abs(t),Math.abs(o))-512);if(s<=0)continue;let c=a(t-i,o)-a(t+i,o),l=a(t,o-i)-a(t,o+i),u=1/Math.hypot(c,2*i,l),d=r.getX(e)*(1-s)+c*u*s,f=r.getY(e)*(1-s)+2*i*u*s,p=r.getZ(e)*(1-s)+l*u*s,m=Math.hypot(d,f,p);r.setXYZ(e,d/m,f/m,p/m)}}function Nc(e,t,n){let r=new Float32Array(432*n*t);for(let i=0;i<n;i++){let n=i*431*t,a=i*432*t;r.set(e.subarray(n,n+431*t),a),r.set(e.subarray(n,n+t),a+431*t)}return r}function Pc(e,n,r,i){let a=e.rows.length,o=new t;o.setAttribute(`position`,new f(Nc(e.positions,3,a),3)),o.setAttribute(`color`,new f(Nc(n,3,a),3));let s=Nc(r,2,a);for(let e=0;e<a;e++)s[(e*432+431)*2]=10;o.setAttribute(`uv`,new f(s,2)),o.setIndex(kc(a)),Ac(o,a,i);let c=o.getAttribute(`normal`);for(let e=0;e<c.count;e++){let t=-s[e*2+1];if(t<=0)continue;let n=c.getX(e)*(1-t),r=c.getY(e)*(1-t)+t,i=c.getZ(e)*(1-t),a=1/Math.max(1e-6,Math.hypot(n,r,i));c.setXYZ(e,n*a,r*a,i*a)}return o}function Fc(e,t){return e.ringStyle||e.style||Fs[t]||`rolling`}function Ic(e,t){let n=t===`rolling`?.9:t===`escarpment`?.88:0,r=t===`rolling`?.22:t===`escarpment`||t===`alpine`?.3:.78;return{amp:e.amp??1,haze:e.haze??1,grainAmp:e.grain??1,snowline:e.snowline??(t===`alpine`?.42:2),treeline:e.treeline??n,treelineLayers:Ps(e),banding:e.banding??(t===`mesa`?.16:0),rockAmp:r,bareRock:Ms(e.bareRock??0,0,1),outcrops:Ms(e.outcrops??0,0,1)}}function Lc(e,t,n){let r=n===`mesa`?9067064:6709854;return{base:new c(e.baseHex??5991500),fog:new c(t?.fogTintHex??9413565),rock:new c(e.rockHex??r),snow:new c(e.snowHex??15659767),forest:new c(e.forestHex??4415290)}}function Rc(e,t){let n=e?.horizon||{},r=e?.id||`verdant`,i=Fc(n,r),a=Is[i],{amp:o,haze:s,grainAmp:c,snowline:l,treeline:u,treelineLayers:d,banding:f,rockAmp:p,bareRock:m,outcrops:h}=Ic(n,i),{base:g,fog:_,rock:v,snow:y,forest:b}=Lc(n,e?.sky,i),x=new ze({random:js((t^31249^Ns(r))>>>0)}),S=new ze({random:js((t^13255^Ns(r))>>>0)}),C=et(n,r),w=tt(C),T=gc(n,r,t),E=((e&&e.sky&&e.sky.sunAzimuthDeg)??115)*Math.PI/180,D=((e&&e.sky&&e.sky.sunElevationDeg)??32)*Math.PI/180;return{H:n,mapId:r,style:i,profile:a,amp:o,haze:s,grainAmp:c,snowline:l,treeline:u,treelineLayers:d,banding:f,rockAmp:p,bareRock:m,outcrops:h,base:g,fogC:_,rockC:v,snowC:y,forestC:b,noi:x,gnoi:S,reliefCharacter:C,reliefSettings:w,reliefField:T,sunAz:E,sunEl:D,lx:Math.sin(E)*Math.cos(D),ly:Math.sin(D),lz:Math.cos(E)*Math.cos(D)}}function*zc(e,t,n,{vista:r=bt()!==`mobile`,debugColors:i=!1}={},a=Rc(e,t)){let{H:o,mapId:s,style:c,profile:l,amp:u,haze:d,grainAmp:f,snowline:p,treeline:m,banding:h,rockAmp:g,base:_,fogC:v,rockC:y,snowC:b,forestC:x,noi:S,gnoi:C,reliefSettings:w,reliefField:T,lx:E,ly:D,lz:O}=a,k=Zs(Bs(c,s),c,l,S,u,T,o.massif!==!1);yield;let A=nc(k,c,S,T),j=fr(o.seaOpening,n,s);s===`badlands`&&o.redrockCanyon!==!1?yn(A,n):s===`autumn`&&n?vn(A,n):n&&ac(A,n,j),hc(o,s,c)&&rc(A,u,s===`titan_gorge`?.6:.64,[1.25,1.8]),T&&oc(A,T,c,t),yield*cc(A,T,o,s,c,t),T&&sc(A,c,_c(A,o,s,c)),n&&vn(A,n),Hs(A,j,n);let M=s===`badlands`&&o.redrockCanyon!==!1;M||(yield*pc(A,o,s,c,t)),Us(A,n,M),M&&(yield*pc(A,o,s,c,t)),o.roadPasses!==!1&&Ws(A,n),o.summitCap&&As(A,o.summitCap,(t^23629^Ns(s))>>>0,431);let N=Ks(A,j,n),{rows:P,positions:F,heights:I,maxHeight:L}=A,R=vc(I,L,N);yield;let ee=T??at((t^32273^Ns(s))>>>0,w),te=n,z=r?yield*yt({columns:431,rowCount:P.length,positions:F,heights:I,maxHeight:L,marine:N.weight,seed:(t^32273^Ns(s))>>>0,treelineM:m>0?Math.min(m,1.2)*L:0,snowlineM:p<=1?p*L:null,cover:o.reliefCover===!1?null:o.reliefCover?{forest:0,canopy:.5,fields:0,...w.cover,...o.reliefCover}:void 0,woodsAt:te?.getBorderWoodsAt?(e,t)=>te.getBorderWoodsAt(e,t):null,fields:!te?._borderParcelAt},ee,[E,D,O]):null,B=Sc(P,I,F),V=new Float32Array(I.length),H=Dc({style:c,rows:P,heights:I,maxHeight:L,forestCover:V,vista:r,base:_,fog:v,rock:y,snow:b,forest:x,snowline:p,treeline:m,banding:h,rockAmp:g,haze:d,grainAmp:f,noise:C,gradients:B,sun:[E,D,O],seaOpenings:j,sea:N,redrockCanyon:s===`badlands`&&o.redrockCanyon!==!1});yield,i&&Oc(H,P.length);let ne=Pc(A,H,R,B);return Mc(ne,n),jc(ne),{ring:A,seaOpenings:j,sea:N,reliefBake:z,forestCover:V,colors:H,geometry:ne}}function Bc(e,t){let{ground:n,shoreAt:r,foldAt:i,roadExits:a,columns:o,bands:s}=t,c=e.getAttribute(`position`);if(r){let t=new Uint8Array(c.count);for(let e=0;e<c.count;e++){let n=r(c.getX(e),c.getZ(e));t[e]=n>=32?0:255-Math.round(255/32*Math.max(0,n))}e.setAttribute(`shore`,new f(t,1,!0))}if(n._roadExitAt){let t=new Float32Array(c.count*2),r=[0,0],i=a?a.at:n._roadExitAt,o=!1;for(let e=0;e<c.count;e++)i(c.getX(e),c.getZ(e),r),t[e*2]=r[0],t[e*2+1]=r[1],r[1]>0&&(o=!0);o&&e.setAttribute(`roadExit`,new f(t,2))}if(n._borderParcelAt){let t=new Float32Array(c.count*4),r=[0,0,0,1],i=!1;for(let e=0;e<c.count;e++)n._borderParcelAt(c.getX(e),c.getZ(e),r),t.set(r,e*4),r[3]<1&&(i=!0);i&&e.setAttribute(`borderTint`,new f(t,4))}if(n._railExitAt){let t=new Float32Array(c.count*2),r=[0,0],i=!1;for(let e=0;e<c.count;e++)n._railExitAt(c.getX(e),c.getZ(e),r,c.getY(e)),t[e*2]=r[0],t[e*2+1]=r[1],r[1]>0&&(i=!0);i&&e.setAttribute(`railExit`,new f(t,2))}if(n._borderTrackAt){let t=new Float32Array(c.count*4),r=[0,0,0,0],i=!1;for(let e=0;e<c.count;e++)n._borderTrackAt(c.getX(e),c.getZ(e),r),t.set(r,e*4),r[0]>0&&(i=!0);i&&e.setAttribute(`borderTrack`,new f(t,4))}let l=e.index,u=c.count/(o+1);if(!l||!Number.isInteger(u)||u<s+1||l.count!==(u-1)*o*6)throw Error(`Expected the ring topology of `+o+` columns`);n.getOutlandHeightAt&&De(e,o,n),i&&Te(e,i),e.userData.horizonRingFinished=!0}function Vc(e){let t=[];for(let[n,r]of Object.entries(e.attributes)){if(r.isInterleavedBufferAttribute)throw Error(`horizon ring: interleaved ${n}`);let e=r;t.push({name:n,array:e.array,itemSize:e.itemSize,normalized:e.normalized})}if(Object.keys(e.morphAttributes).length)throw Error(`horizon ring: morph attributes do not travel`);let n=e.boundingSphere,r=e.boundingBox;return{name:e.name,attributes:t,index:e.index?e.index.array:null,groups:e.groups.map(({start:e,count:t,materialIndex:n})=>({start:e,count:t,materialIndex:n})),drawRange:{start:e.drawRange.start,count:e.drawRange.count},userData:e.userData,boundingSphere:n?[n.center.x,n.center.y,n.center.z,n.radius]:null,boundingBox:r?[r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z]:null}}function Hc(e,t=/* @__PURE__ */ new Set,n=/* @__PURE__ */ new Set){if(!e||typeof e!=`object`||n.has(e))return t;if(n.add(e),ArrayBuffer.isView(e))return e.buffer instanceof ArrayBuffer&&t.add(e.buffer),t;for(let r of Array.isArray(e)?e:Object.values(e))Hc(r,t,n);return t}function Uc(e){let{geometry:t,...n}=e,r={pipeline:n,geometry:Vc(t)};return{wire:r,transfer:[...Hc(r)]}}function Wc(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+p(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t}function Gc(e,t,n){if(n<=0)return e[0];if(n>=t[t.length-1])return e[e.length-1];let r=0,i=t.length-1;for(;i-r>1;){let e=r+i>>>1;t[e]<n?r=e:i=e}let a=(n-t[r])/(t[i]-t[r]);return e[r]+(e[i]-e[r])*a}function Kc(e,t){for(let n=0;n<e.length;n++){let r=Wc(e[n]),i=t[n];for(let e=0;e<4;e++){let e=i.slice();for(let t=1;t<i.length-1;t++)i[t]=.25*Gc(e,r,r[t]-32)+.5*e[t]+.25*Gc(e,r,r[t]+32)}}}function qc(e,t,n,r,i,a){let o=[];for(let s=1;s<e[i].length;s++)for(let c=1;c<e[a].length;c++){let l=e[i][s-1],u=e[i][s],d=e[a][c-1],f=e[a][c],m=u[0]-l[0],h=u[1]-l[1],g=f[0]-d[0],_=f[1]-d[1],v=m*_-h*g;if(Math.abs(v)<1e-8)continue;let y=d[0]-l[0],b=d[1]-l[1],x=(y*_-b*g)/v,S=(y*h-b*m)/v;if(x<-1e-8||x>1+1e-8||S<-1e-8||S>1+1e-8)continue;let C=l[0]+m*x,w=l[1]+h*x;if(o.some(e=>p(e[0]-C,e[1]-w)<1))continue;o.push([C,w]);let T=n[i][s-1]+p(m,h)*x,E=n[a][c-1]+p(g,_)*S,D=(Gc(t[i],n[i],T)+Gc(t[a],n[a],E))*.5;r[i].push({at:T,level:D}),r[a].push({at:E,level:D})}}function Jc(e,t,n,r){let i=n[r].sort((e,t)=>e.at-t.at);if(i.length)for(let n=0;n<t[r].length;n++){let a=e[r][n],o=i.findIndex(e=>e.at>=a);o<0&&(o=i.length);let s=i[Math.max(0,o-1)],c=i[Math.min(i.length-1,o)],l=Math.abs(a-s.at)<Math.abs(a-c.at)?s:c,u=Math.abs(a-l.at),d=Math.max(0,Math.min(1,(128-u)/96)),f=l.level;if(s!==c&&u>32){let e=Math.max(0,Math.min(1,(a-s.at-32)/Math.max(1,c.at-s.at-64)));f=s.level+(c.level-s.level)*e}t[r][n]+=(f-t[r][n])*d}}function Yc(e,t){let n=e.map(Wc),r=e.map(()=>[]);for(let i=0;i<e.length;i++)for(let a=i+1;a<e.length;a++)qc(e,t,n,r,i,a);for(let i=0;i<e.length;i++)Jc(n,t,r,i)}const Xc=[.25,.55,.85],Zc=Object.freeze({halfLengthM:58,floorHalfWidthM:2.3,wallRunM:1.7,depthM:1.55,endRampM:9,connectorHalfWidthM:2,connectorWallRunM:1.5,connectorDepthM:1.25,minAxisM:60}),Qc=e=>{let t=e<0?0:e>1?1:e;return t*t*(3-2*t)};function $c(e,t){let n=0,r=0;for(let e of t)n+=e.x,r+=e.z;let i=t.length||1;return{alpha:{x:e.x,z:e.z},bravo:{x:n/i,z:r/i}}}function el(e,t){let n=t.x-e.x,r=t.z-e.z,i=p(n,r);if(!(i>=Zc.minAxisM))return{lines:[],connector:null};let a=n/i,o=r/i,s=Xc.map(t=>({x:e.x+a*i*t,z:e.z+o*i*t,ax:a,az:o,lx:-o,lz:a,halfLengthM:Zc.halfLengthM})),c=s[0],l=s[s.length-1];return{lines:s,connector:{x0:c.x,z0:c.z,x1:l.x,z1:l.z}}}const tl=Object.freeze({fractions:[.3,.7],lateralFrac:.22,maxLateralM:150,halfLengthM:26,minAxisM:140,profile:Object.freeze({floorHalfWidthM:2,wallRunM:2.6,depthM:1.15,endRampM:8})});function nl(e,t){let n=t.x-e.x,r=t.z-e.z,i=p(n,r);if(!(i>=tl.minAxisM))return{lines:[],connector:null};let a=n/i,o=r/i,s=-o,c=a,l=Math.min(tl.maxLateralM,i*tl.lateralFrac),u=[];for(let t of tl.fractions)for(let n of[-1,1])u.push({x:e.x+a*i*t+s*l*n,z:e.z+o*i*t+c*l*n,ax:a,az:o,lx:s,lz:c,halfLengthM:tl.halfLengthM});return{lines:u,connector:null,profile:tl.profile}}function rl(e,t,n){let r=Math.abs(e);return r<=t?1:r>=t+n?0:1-Qc((r-t)/n)}function il(e,t,n){let r=0,i=n.profile??Zc;for(let a of n.lines){let n=e-a.x,o=t-a.z,s=n*a.lx+o*a.lz,c=n*a.ax+o*a.az;if(Math.abs(s)>a.halfLengthM||Math.abs(c)>i.floorHalfWidthM+i.wallRunM)continue;let l=Qc((a.halfLengthM-Math.abs(s))/i.endRampM);r=Math.max(r,i.depthM*rl(c,i.floorHalfWidthM,i.wallRunM)*l)}let a=n.connector;if(a){let n=a.x1-a.x0,i=a.z1-a.z0,o=n*n+i*i;if(o>0){let s=((e-a.x0)*n+(t-a.z0)*i)/o;if(s>=0&&s<=1){let o=a.x0+n*s-e,c=a.z0+i*s-t,l=p(o,c);r=Math.max(r,Zc.connectorDepthM*rl(l,Zc.connectorHalfWidthM,Zc.connectorWallRunM))}}}return r}function al(e,t,n,r){return e+r-t-n>1&&Math.max(Math.abs(t-e),Math.abs(n-e),Math.abs(r-t),Math.abs(r-n))>.75}function ol(e,t,n,r,i){return al(e,t,n,r)&&Math.abs(i-(e+r)*.5)+.1<Math.abs(i-(t+n)*.5)}function sl(e,t,n,r,i,a,o){return o?i>=a?e+(t-e)*i+(r-t)*a:e+(n-e)*a+(r-n)*i:i+a<=1?e+(t-e)*i+(n-e)*a:r+(n-r)*(1-i)+(t-r)*(1-a)}const cl=128/96;function ll(e){let t=/* @__PURE__ */ new Float32Array(591361),n=/* @__PURE__ */ new Uint8Array(73921),r=/* @__PURE__ */ new Float32Array(769),i=/* @__PURE__ */ new Float64Array(769);for(let e=0;e<769;e++){let t=Math.min(Math.floor(e/96),7);i[e]=-512+t*128+(e-t*96)*cl,r[e]=i[e]}function a(r,a){let o=a*769+r,s=o>>>3,c=1<<(o&7);return n[s]&c||(t[o]=e(i[r],i[a]),n[s]|=c),t[o]}function o(e){let t=Math.max(0,Math.min(767,Math.floor((e+512)/cl)));return t>0&&e<r[t]?t--:t<767&&e>r[t+1]&&t++,t}let s=/* @__PURE__ */ new Map;function c(t,n,r,a,o,c){if(!al(r,a,o,c))return!1;let l=n*769+t,u=s.get(l);return u===void 0&&(u=ol(r,a,o,c,Math.fround(e(i[t]+cl*.5,i[n]+cl*.5))),s.set(l,u)),u}let l=-1,u=-1,d=0,f=0,m=0,h=0,g=!1,_=NaN,v=NaN,y=((t,n)=>{if(!Number.isFinite(t)||!Number.isFinite(n))return 0;if(t<-512||t>512||n<-512||n>512)return e(t,n);let i=o(t),s=o(n),p=(t-r[i])/(r[i+1]-r[i]),y=(n-r[s])/(r[s+1]-r[s]);return(i!==l||s!==u)&&(d=a(i,s),f=a(i+1,s),m=a(i,s+1),h=a(i+1,s+1),g=c(i,s,d,f,m,h),l=i,u=s),_=t,v=n,sl(d,f,m,h,p,y,g)});y.cellFlippedAt=(e,t)=>{if(e===_&&t===v)return g;if(!Number.isFinite(e)||!Number.isFinite(t)||e<-512||e>512||t<-512||t>512)return!1;let n=o(e),r=o(t);return c(n,r,a(n,r),a(n+1,r),a(n,r+1),a(n+1,r+1))};let b=e=>{let t=Math.round((e+512)/cl);return t>=0&&t<769&&i[t]===e?t:-1};return y.seedGrid=(r,i,a,o,s,c)=>{if(c!==e||!(o>0)||s.length<o*o)return 0;let l=0;for(let e=0;e<o;e++){let c=b(i+(e-1)*a);if(!(c<0))for(let i=0;i<o;i++){let u=b(r+(i-1)*a);if(u<0)continue;let d=c*769+u,f=d>>>3,p=1<<(d&7);n[f]&p||(t[d]=s[e*o+i],n[f]|=p,l++)}}return l},y.normalAt=(e,t,n)=>{if(!Number.isFinite(e)||!Number.isFinite(t)||e<-512||e>512||t<-512||t>512)return n.x=0,n.y=1,n.z=0,n;let i=o(e),s=o(t),l=r[i+1]-r[i],u=r[s+1]-r[s],d=(e-r[i])/l,f=(t-r[s])/u,m=a(i,s),h=a(i+1,s),g=a(i,s+1),_=a(i+1,s+1),v,y;c(i,s,m,h,g,_)?d>=f?(v=(h-m)/l,y=(_-h)/u):(v=(_-g)/l,y=(g-m)/u):d+f<=1?(v=(h-m)/l,y=(g-m)/u):(v=(_-g)/l,y=(_-h)/u);let b=1/p(v,1,y);return n.x=-v*b,n.y=b,n.z=-y*b,n},y}Object.freeze([200,430]);const ul=`/rail-yard-playtest/textures/terrain`,dl=`/rail-yard-playtest/textures/buildings`,fl=(e,t)=>{let n=e===ul?`webp`:`jpg`;return{color:`${e}/${t}_1K-JPG_Color.${n}`,normal:`${e}/${t}_1K-JPG_NormalGL.${n}`,rough:`${e}/${t}_1K-JPG_Roughness.${n}`,ao:`${e}/${t}_1K-JPG_AmbientOcclusion.${n}`}};fl(ul,`Grass004`),fl(ul,`Ground071`),fl(ul,`Ground093C`),fl(ul,`Snow010A`),fl(ul,`Rock058`),fl(ul,`Rock063`),fl(ul,`PavingStones046`),{...fl(dl,`Plaster007`)},fl(dl,`RoofingTiles012A`),fl(dl,`Planks023A`),fl(dl,`Bricks097`);const pl={moon:{G:{set:`sand`,desat:1,tint:[.44,.43,.41],roughMul:1.3},D:{set:`sand`,desat:1,tint:[.37,.36,.35],roughMul:1.3},R:{set:`rock`,desat:1,tint:[.8,.79,.78],roughMul:1.2},M:null},verdant:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.55,tint:[.46,.4,.37],roughMul:1.3},R:`rock`,M:null},orchard:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.4,tint:[.86,.88,.88],roughMul:1.3},R:`rock`,M:null},polders:{G:{set:`grass`,tint:[.86,.91,.8],roughMul:1.25},D:{set:`dirt`,desat:.65,tint:[.74,.78,.745],roughMul:1.3},R:`rock`,M:null},desert:{G:{set:`sand`,tint:[.88,.845,.78],roughMul:1.2},D:{set:`sand`,tint:[.8,.745,.66],roughMul:1.25},R:null,M:null},winter:{G:{set:`snow`,roughMul:1.15},D:{set:`dirt`,tint:[.74,.73,.72],roughMul:1.3},R:{set:`rock`,tint:[1.16,1.18,1.22],desat:.5,roughMul:1.1},M:null},urban:{G:{set:`grass`,tint:[.92,.92,.88],roughMul:1.25},D:{set:`dirt`,tint:[.78,.77,.75],roughMul:1.3},R:{set:`cobble`,tint:[1,.94,.84],roughMul:1.45},M:null},coastal:{G:{set:`grass`,tint:[.9,.92,.76],roughMul:1.25},D:{set:`sand`,tint:[.92,.87,.76],roughMul:1.25},R:{set:`rock`,tint:[1.12,1.05,.95],roughMul:1.15},M:null},autumn:{G:{set:`grass`,tint:[1.22,1.04,.68],roughMul:1.25},D:{set:`dirt`,tint:[.84,.78,.7],roughMul:1.3},R:{set:`rock`,tint:[1.02,1,.94],roughMul:1.15},M:null},steppe:{G:{set:`dryGrass`,tint:[.8,.82,.58],roughMul:1.25},D:{set:`dirt`,tint:[.84,.78,.62],roughMul:1.3},R:{set:`rock`,tint:[1.26,1.12,.9],roughMul:1.15},M:null},railyard:{G:{set:`grass`,tint:[.8,.78,.66],roughMul:1.3},D:{set:`dirt`,tint:[.62,.61,.6],desat:.5,roughMul:1.35},R:{set:`cobble`,tint:[.88,.88,.86],roughMul:1.5},M:null},frontier:{G:{set:`grass`,tint:[.96,.94,.76],roughMul:1.28},D:{set:`dirt`,desat:.35,tint:[.66,.68,.68],roughMul:1.3},R:{set:`rock`,tint:[1.02,1,.92],roughMul:1.15},M:null},longleaf:{G:{set:`grass`,desat:.35,tint:[.82,.8,.62],roughMul:1.28},D:{set:`dirt`,desat:.45,tint:[.62,.58,.52],roughMul:1.3},R:{set:`dirt`,desat:.3,tint:[.62,.5,.4],roughMul:1.3},M:null},fjord:{G:{set:`grass`,tint:[.76,.86,.8],roughMul:1.28},D:{set:`dirt`,tint:[.68,.7,.68],roughMul:1.35},R:{set:`rock`,tint:[.6,.66,.74],roughMul:1.15},M:null},delta:{G:{set:`grass`,tint:[.68,.94,.6],roughMul:1.22},D:{set:`dirt`,tint:[.67,.59,.43],roughMul:1.28},R:{set:`rock`,tint:[.88,.94,.78],roughMul:1.18},M:null},badlands:{G:{set:`sand`,tint:[.9,.68,.52],roughMul:1.24},D:{set:`sand`,tint:[.7,.46,.36],roughMul:1.28},R:null,M:null},mars:{G:{set:`sand`,desat:.35,tint:[.86,.64,.47],roughMul:1.28},D:{set:`sand`,desat:.9,tint:[.33,.29,.27],roughMul:1.3},R:null,M:null},monsoon:{G:{set:`grass`,tint:[.57,.82,.58],roughMul:1.22},D:{set:`dirt`,tint:[.59,.55,.44],roughMul:1.3},R:{set:`grass`,tint:[.4,.5,.3],desat:.15,roughMul:1.3},M:null},alpine:{G:{set:`snow`,roughMul:1.15},D:{set:`dirt`,tint:[.7,.7,.71],roughMul:1.32},R:{set:`rock`,tint:[1.16,1.18,1.22],desat:.5,roughMul:1.1},M:null},caldera:{G:{set:`grass`,desat:.2,tint:[.92,.87,.6],roughMul:1.25},D:{set:`dirt`,desat:.4,tint:[.42,.4,.38],roughMul:1.3},R:{set:`rock`,desat:.6,tint:[.52,.5,.46],lift:.025,roughMul:1.3},M:null},foundry:{G:{set:`grass`,tint:[.66,.65,.56],roughMul:1.32},D:{set:`dirt`,tint:[.52,.51,.48],roughMul:1.38},R:{set:`cobble`,tint:[.76,.77,.76],roughMul:1.52},M:null},titan_gorge:{G:{set:`sand`,tint:[.94,.8,.66],roughMul:1.24},D:{set:`sand`,tint:[.78,.6,.46],roughMul:1.28},R:null,M:null},skybridge:{G:{set:`sand`,tint:[.86,.66,.5],roughMul:1.24},D:{set:`sand`,tint:[.66,.48,.37],roughMul:1.28},R:null,M:null},copper_mesa:{G:{set:`dirt`,desat:.45,tint:[1.46,1.36,1.49],lift:.05,roughMul:1.26},D:{set:`dirt`,desat:.15,tint:[1.43,1.18,.95],lift:.03,roughMul:1.3},R:{set:`rock`,desat:.35,tint:[1.45,1.12,1.1],lift:.04,roughMul:1.2},M:null},ruinspires:{G:{set:`grass`,tint:[1.05,1,1.15],desat:.4,roughMul:1.32},D:{set:`dirt`,tint:[.86,.9,.98],desat:.45,roughMul:1.38},R:{set:`rock`,tint:[1.32,1.28,1.22],lift:.02,roughMul:1.2},M:null},blackglass:{G:{set:`grass`,tint:[.62,.7,.78],desat:.45,lift:.05,roughMul:1.32},D:{set:`dirt`,tint:[.58,.62,.7],desat:.45,lift:.05,roughMul:1.38},R:{set:`rock`,tint:[.92,.98,1.08],lift:.05,roughMul:1.2},M:null}};function ml(e,t={}){return t.sourcedPalette?t.sourcedPalette:Object.hasOwn(pl,e)?e:`verdant`}const hl=e=>e.toFixed(4);`${hl(.6)}${hl(.5)}${hl(.4)}`;const gl=Math.PI*2;function _l(e,t){let n=t/gl,r=(n-Math.floor(n))*16,i=Math.floor(r),a=r-i,o=e[i&15],s=e[i+1&15],c=o-e[i+15&15],l=s-o,u=e[i+2&15]-s,d=c*l>0?2*c*l/(c+l):0,f=l*u>0?2*l*u/(l+u):0,p=a,m=p*p,h=m*p;return(2*h-3*m+1)*o+(h-2*m+p)*d+(-2*h+3*m)*s+(h-m)*f}function vl(e){if(!e.radii)return e.r*.8;let t=1;for(let n of e.radii)t=Math.min(t,n);return e.r*t}function yl(e){return e=Math.imul(e^e>>>16,73244475),e=Math.imul(e^e>>>16,73244475),(e^e>>>16)>>>0}function bl(e){let t=yl(Math.imul(Math.round(e.x*16),73856093)^Math.imul(Math.round(e.z*16),19349663));return[(t&65535)/65536*gl,(t>>>16)/65536*gl]}function xl(e,t){if(e.radii)return e.r*_l(e.radii,t);let[n,r]=bl(e),i=y(t*3+n)*.025,a=Math.max(0,y(t*5-r)),o=Math.abs(y(t*11+n+r))*.04;return e.r*Math.min(1,Math.max(.8,.99+i-a*a*.12-o))}function Sl(e,t,n,r=1.32){let i=t-e.x,a=n-e.z,o=e.r*r;if(Math.abs(i)>=o||Math.abs(a)>=o)return 1/0;let s=i*i+a*a;if(s>=o*o)return 1/0;if(s<1e-12)return 0;let c=xl(e,g(a,i));return Math.sqrt(s)/Math.max(.001,c)}function Cl(e,t,n,r){let i=Sl(e,t,n,1);if(r&&e.shelfM!==void 0&&Number.isFinite(i)){let a=xl(e,g(n-e.z,t-e.x));return wl(i,r,Math.min(.94,1-e.shelfM/Math.max(1,a)))}return wl(i,r)}function wl(e,t,n=.8){let r=t?n:.45,i=t?.96:1,a=Math.max(0,Math.min(1,(e-r)/(i-r)));return 1-a*a*(3-2*a)}function Tl(e,t,n,r){let i=0;for(let e=0;e<t.length;e++)if(i=Math.max(i,Cl(t[e],n,r,!0)),i===1)return 1;for(let t=0;t<e.length;t++)if(i=Math.max(i,Cl(e[t],n,r,!1)),i===1)return 1;return i}const El=.12;function Dl(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ol(e){return .5-y(b(1-2*Math.min(1,Math.max(0,e)))/3)}function kl(e,t,n){return e+(t-e)*Ol(1-n)}function Al(e,t,n){return e-Yn(n,t)+El*(1-n)}function jl(e,t,n){if(!(n<4))return t;let r=Math.min(El,e+El-t);return r>0?t+r*(1-Dl(0,4,Math.max(0,n))):t}function Ml(e,t,n){return Dl(t,n,e)}const Nl=.94;function Pl(e,t,n=Nl){let r=t.x-e.x,i=t.z-e.z,a=p(r,i);if(a>(e.r+t.r)*n)return!1;let o=g(i,r);return a<=(xl(e,o)+xl(t,o+Math.PI))*n}function Fl(e,t=1.5){let n=[],r=new Uint8Array(e.length);for(let i=0;i<e.length;i++){if(r[i])continue;let a=[i];r[i]=1;for(let n=0;n<a.length;n++)for(let i=0;i<e.length;i++)!r[i]&&Pl(e[a[n]],e[i],t)&&(r[i]=1,a.push(i));n.push(a)}return n}function Il(e,t){for(let n of Fl(e,1)){let r=1/0,i;for(let a of n){let n=e[a].level;if(!Number.isFinite(t[a]))throw RangeError(`Liquid lake levels must be finite`);if(r=Math.min(r,t[a]),n!==void 0){if(!Number.isFinite(n))throw RangeError(`Authored liquid lake levels must be finite`);if(i!==void 0&&Math.abs(i-n)>1e-9)throw RangeError(`Overlapping liquid lakes require one authored waterline`);i=n}}let a=i??r;for(let e of n)t[e]=a}}function Ll(e){e.sort((e,t)=>e-t);let t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])*.5}function Rl(e,t,n,r){let i=0,a=0,o=0,s=[],c=[];for(let l of e){let e=t[l];i+=e.x,a+=e.z,o=Math.max(o,e.r),s.push(r(e.x,e.z)),e.level!==void 0&&c.push(e.level);for(let t of n)Pl(e,t)&&c.push(t.level)}if(i/=e.length,a/=e.length,c.length)return[Ll(c),0,0];let l=0,u=0,d=0;for(let n of e){let e=t[n].x-i,r=t[n].z-a;l+=e*e,u+=e*r,d+=r*r}let f=.5*g(2*u,l-d),p=v(f),m=y(f),h=1/0,_=-1/0,b=0,x=0,S=Ll(s.slice());for(let n=0;n<e.length;n++){let r=t[e[n]],o=(r.x-i)*p+(r.z-a)*m;h=Math.min(h,o),_=Math.max(_,o),b+=o*(s[n]-S),x+=o*o}let C=e.length>=3&&_-h>o*3?Math.max(-.01,Math.min(.01,b/Math.max(1,x))):0,w=p*C,T=m*C;if(e.length>1)return[S-w*i-T*a,w,T];let E=t[e[0]],D=S;for(let e=0;e<12;e++){let t=e*Math.PI/6,n=xl(E,t)*Nl;D=Math.min(D,r(E.x+v(t)*n,E.z+y(t)*n))}return[D-Math.min(.25,Math.max(.08,(E.dip??2.6)*.1)),0,0]}function zl(e,t,n,r,i){let a=0;for(let o=0;o<12;o++){let s=o*Math.PI/6,c=xl(e,s);for(let o of[Nl,1.32,1.8]){let l=e.x+v(s)*c*o,u=e.z+y(s)*c*o;a=Math.max(a,Math.abs(i(l,u)-(t+n*l+r*u)))}}let o=a*2/.45;return Math.max(1.32,Nl+o/Math.max(1,vl(e)))}function Bl(e,t){let n=new Float64Array(e.length);for(let r=0;r<e.length;r++)n[r]=e[r].bankBand??zl(e[r],e[r].level,0,0,t);return n}function Vl(e,t,n=[]){let r=new Float64Array(e.length*4);for(let i of Fl(e)){let[a,o,s]=Rl(i,e,n,t);for(let n of i){let i=e[n],c=n*4;r[c]=a,r[c+1]=o,r[c+2]=s,r[c+3]=zl(i,a,o,s,t)}}return r}function Hl(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ul(e,t,n,r){let i=Hl(t,.94,e);if(r&&n>0){let t=Hl(1.32,.94,e);i+=(t-i)*n}return i}function Wl(e,t,n,r,i,a,o,s,c,l=null,u=null){let d=0,f=0,p=0,m=0,h=0,_=0,v=1,y=1/0,b=0,x=r&&n!==null;c.wetness=0;let S=l?l.length:e.length;for(let r=0;r<S;r++){let S=l?l[r]:r,C=n?n[S]:1.32,w=Sl(e[S],i,a,C);if(n&&c.wetness<1&&w<.96&&(c.wetness=Math.max(c.wetness,wl(w,!0))),u&&n&&Number.isFinite(w)){let n=e[S],r=xl(n,g(a-n.z,i-n.x)),o=n.shelfM===void 0?.8:Math.min(.94,1-n.shelfM/Math.max(1,r)),s=Ml(wl(w,!0,o),u.rampStart,u.rampEnd);if(s>h)h=s,_=t[S];else if(s===0){let e=Math.max(0,(w-kl(o,.96,u.rampStart))*r);e<4&&e<y&&(y=e,b=t[S])}}if(!(w<C))continue;let T=Ul(w,C,s,n!==null);if(!x){o+=(t[S]-o)*T,v*=1-T;continue}if(T===1){p+=t[S],m++;continue}if(T===0)continue;let E=T/(1-T);d+=E,f+=t[S]*E}c.height=x?m>0?p/m:(o+f)/(1+d):o,u&&(c.bedLevel=_,c.bedCoverage=h,c.shoreBeyondM=y,c.shoreLevel=b,c.liftWeight=x?m>0?1:d/(1+d):1-v)}function Gl(e,t,n=1.32){if(e.length<9)return null;let r=e.map((e,r)=>e.r*Math.max(n,t?t[r]??0:0)+.5),i=1/0,a=-1/0,o=1/0,s=-1/0;e.forEach((e,t)=>{i=Math.min(i,e.x-r[t]),a=Math.max(a,e.x+r[t]),o=Math.min(o,e.z-r[t]),s=Math.max(s,e.z+r[t])});let c=Math.max(1,Math.ceil((a-i)/16)),l=Math.max(1,Math.ceil((s-o)/16)),u=Array.from({length:c*l},()=>[]);return e.forEach((e,t)=>{let n=Math.max(0,Math.floor((e.x-r[t]-i)/16)),a=Math.min(c-1,Math.floor((e.x+r[t]-i)/16)),s=Math.max(0,Math.floor((e.z-r[t]-o)/16)),d=Math.min(l-1,Math.floor((e.z+r[t]-o)/16));for(let e=s;e<=d;e++)for(let r=n;r<=a;r++)u[e*c+r].push(t)}),{x0:i,z0:o,cell:16,nx:c,nz:l,cells:u.map(e=>Int32Array.from(e)),empty:/* @__PURE__ */ new Int32Array}}function Kl(e,t,n){let r=Math.floor((t-e.x0)/e.cell),i=Math.floor((n-e.z0)/e.cell);return r<0||i<0||r>=e.nx||i>=e.nz?e.empty:e.cells[i*e.nx+r]}function ql(e,t,n,r){let i=16/n,a=n*.5,o=Math.max(0,Math.min(15,(e+a)*i|0));return(Math.max(0,Math.min(15,(t+a)*i|0))*16+o)*r}function Jl(e,t,n,r,i,a){let o=0;for(let s=0;s<r;s++){let r=t[n+s];for(;r;){let t=r&-r,n=s*32+31-Math.clz32(t);if(r^=t,o=Math.max(o,Cl(e[n],i,a,!1)),o===1)return 1}}return o}function Yl(e,t,n){if(e.length<=8)return null;let r=Math.ceil(e.length/32),i=new Uint32Array(256*r),a=n*.5,o=16/n,s=e=>Math.max(0,Math.min(15,Math.floor((e+a)*o)));for(let n=0;n<e.length;n++){let a=e[n],o=a.r*t[n*4+3],c=s(a.x-o),l=s(a.x+o),u=s(a.z-o),d=s(a.z+o);for(let e=u;e<=d;e++)for(let t=c;t<=l;t++)i[(e*16+t)*r+(n>>>5)]|=1<<(n&31)}return i}const Xl=Object.freeze({cover:.75,mottle:.5,ragged:1}),Zl=Object.freeze({cover:.4,mottle:.7,ragged:1}),Ql=10.2;function $l(e){return Math.max(Ql,e.bankM??Ql)}function eu(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function tu(e,t){return e.map(e=>{let n=(e.yawDeg??0)*Math.PI/180,r=v(n),i=y(n),a=e.length*.5,o=typeof e.grade==`number`?e.grade:(t(e.x+i*a,e.z+r*a)-t(e.x-i*a,e.z-r*a))/Math.max(1,e.length),s=e.grade===void 0?.01:.08;return{...e,c:r,s:i,level:e.level??t(e.x,e.z),grade:Math.max(-s,Math.min(s,o))}})}function nu(e,t,n){let r=t-e.x,i=n-e.z,a=Math.abs(r*e.c-i*e.s)-e.width*.5,o=Math.abs(r*e.s+i*e.c)-e.length*.5;return p(Math.max(0,a),Math.max(0,o))+Math.min(0,Math.max(a,o))}function ru(e,t,n,r,i){let a=Math.abs(e.c)*e.width*.5+Math.abs(e.s)*e.length*.5+i,o=Math.abs(e.s)*e.width*.5+Math.abs(e.c)*e.length*.5+i;return[Math.max(0,Math.floor((e.x-a+r)/t)),Math.min(n-1,Math.ceil((e.x+a+r)/t)),Math.max(0,Math.floor((e.z-o+r)/t)),Math.min(n-1,Math.ceil((e.z+o+r)/t))]}function iu(e,t,n,r,i,a){let o=i/(r-1),s=i*.5,c=o*Math.SQRT2;for(let i of tu(e,a)){let e=$l(i),a=Ql/e,l=e+3.8,[u,d,f,p]=ru(i,o,r,s,l+c);for(let e=f;e<=p;e++)for(let f=u;f<=d;f++){let u=f*o-s,d=e*o-s,p=nu(i,u,d)-c;if(p>=l)continue;let m=e*r+f,h=(u-i.x)*i.s+(d-i.z)*i.c,g=i.level+h*i.grade;n[m]+=(g-n[m])*(1-eu(0,l,p)),t[m]=Math.min(t[m],Math.max(0,p*a+3.8))}}}function au(e){if(!e?.length)return null;let t=new Float64Array(e.length*6);for(let n=0;n<e.length;n++){let r=e[n],i=(r.yawDeg??0)*Math.PI/180;t.set([r.x,r.z,v(i),y(i),r.width*.5,r.length*.5],n*6)}return(e,n)=>{for(let r=0;r<t.length;r+=6){let i=e-t[r],a=n-t[r+1],o=Math.max(0,Math.abs(i*t[r+2]-a*t[r+3])-t[r+4]),s=Math.max(0,Math.abs(i*t[r+3]+a*t[r+2])-t[r+5]);if(o*o+s*s<=4)return!0}return!1}}const ou=3.6,su=1.6,cu=ou-3/2;function lu(e,t){return e===0?Math.abs(t):t===0?Math.abs(e):p(e,t)}function uu(e,t,n,r,i,a,o){let s=o>0?((e-n)*i+(t-r)*a)/o:0;s=s<0?0:s>1?1:s;let c=n+i*s-e,l=r+a*s-t;return c*c+l*l}function du(e,t=ou){return pu(e?.filter(e=>e.berth!==`clearance`),t)}function fu(e){let t=e?.filter(e=>e.berth===`clearance`)??[];for(let e of t)if(e.cutting)throw Error(`a clearance rail spur takes no cutting`);let n=pu(t,ou);return n?{_railBerth:n}:{}}function pu(e,t){if(!e?.length)return null;let n=[];for(let t of e){let e=t.path;for(let t=1;t<e.length;t++){let r=e[t-1][0],i=e[t-1][1],a=e[t][0]-r,o=e[t][1]-i;n.push(r,i,a,o,a*a+o*o)}}if(n.length===0)return null;let r=Float64Array.from(n),i=t*t;return(e,t)=>{for(let n=0;n<r.length;n+=5)if(uu(e,t,r[n],r[n+1],r[n+2],r[n+3],r[n+4])<=i)return!0;return!1}}function mu(e,t,n){let r=(n-e)/(t-e),i=r<0?0:r>1?1:r;return i*i*(3-2*i)}function hu(e){if(!e?.length)return null;let t=[];for(let n of e){let e=n.cutting;if(!e)continue;let r=n.path;if(r.length<2)throw Error(`a rail cutting needs a spur path of two or more points`);let[i,a]=r[r.length-2],[o,s]=r[r.length-1],c=o-i,l=s-a,u=lu(c,l);if(!(u>0))throw Error(`a rail cutting needs a last edge with length`);let d=c/u,f=l/u,[p,m]=e.from,h=Math.abs((p-i)*-f+(m-a)*d),g=(o-p)*d+(s-m)*f;if(h>.01||g<0||g>u+.01)throw Error(`rail cutting portal ${p},${m} is not on the spur's last edge`);let _=p+d*g,v=m+f*g;t.push({px:p,pz:m,ux:d,uz:f,endAlong:g,ex:_,ez:v,grade:e.grade??.024,halfFloor:e.halfFloor??4,batter:e.batter??.7})}return t.length?t:null}function gu(e,t,n,r=null){let i=n-e.endAlong;if(i<=0||!r)return t+e.grade*n;let a=Math.min(r.ys.length-1.0001,i/20),o=Math.floor(a),s=a-o;return r.ys[o]+(r.ys[o+1]-r.ys[o])*s}function _u(e,t,n){let r=/* @__PURE__ */ new Float64Array(46),i=/* @__PURE__ */ new Float64Array(46);for(let t=0;t<=45;t++)r[t]=n(e.ex+e.ux*t*20,e.ez+e.uz*t*20);i[0]=t+e.grade*e.endAlong;let a=.3;for(let e=1;e<=45;e++){let t=0,n=0;for(let i=Math.max(1,e-2);i<=Math.min(45,e+2);i++)t+=r[i],n++;i[e]=Math.min(i[e-1]+a,Math.max(i[e-1]-a,t/n))}return{ys:i}}const vu={along:0,lateral:0,halfFloor:0,batter:1};function yu(e,t,n){let r=t-e.px,i=n-e.pz,a=r*e.ux+i*e.uz;if(a<=-12||a>=e.endAlong+900)return null;let o=vu;if(o.along=a,o.lateral=Math.abs(r*-e.uz+i*e.ux),o.halfFloor=e.halfFloor,o.batter=e.batter,a>e.endAlong){let t=mu(0,30,a-e.endAlong);o.halfFloor+=(Math.max(e.halfFloor,12)-e.halfFloor)*t,o.batter+=(Math.max(e.batter,su)-e.batter)*t}return o}function bu(e,t,n,r,i,a=null){for(let o=0;o<e.length;o++){let s=e[o],c=yu(s,n,r);if(c===null)continue;let{along:l,lateral:u,halfFloor:d,batter:f}=c,p=l-s.endAlong,m=mu(-12,0,l);if(p>0&&(m*=1-mu(558,900,p)),m<=0)continue;let h=gu(s,t[o],l,a?.[o]??null),g;if(i<h){let e=i+(h-i)*(1-mu(d,d+2,u));g=p>0?e+(Math.max(i,h-Math.max(0,u-d)/su)-e)*mu(0,20,p):e}else{let e=h+(u>d?(u-d)/f:0);g=i>e?e:i}i+=(g-i)*m}return i}function xu(e,t,n,r,i,a=null){let o=0;for(let s=0;s<e.length;s++){let c=e[s],l=yu(c,n,r);if(l===null||l.along<=0)continue;let{along:u,lateral:d,halfFloor:f,batter:p}=l,m=i(n,r)-gu(c,t[s],u,a?.[s]??null),h=f+(m>0?m*p:u>c.endAlong?-m*su:0);if(d>=h+30)continue;let g=1-mu(h,h+30,d);g>o&&(o=g)}return o}function Su(e,t,n,r,i,a,o=null){for(let s=0;s<e.length;s++){let c=e[s],l=yu(c,n,r);if(l===null)continue;let{along:u,lateral:d,halfFloor:f,batter:p}=l;if(u>0&&d<=f+cu)return!0;if(d>f+2+a*Math.max(p,u>c.endAlong?1.6:0))continue;let m=i(n,r);if(Math.abs(m-bu(e,t,n,r,m,o))>.05)return!0}return!1}function Cu(e,t,n,r,i,a,o=null){let s=0;for(let c=0;c<e.length;c++){let l=e[c],u=yu(l,n,r);if(u===null||u.along<=0)continue;let{along:d,lateral:f,halfFloor:p,batter:m}=u;if(f<=p+cu)return 0;if(f>p+2+a*m)continue;let h=i(n,r)-gu(l,t[c],d,o?.[c]??null);if(h<=.05)continue;let g=(f-p)/m;if(g>=h-.05)continue;let _=g/h;if(_<=.3333333333333333)continue;let v=.45*(_-.3333333333333333)/.6666666666666667;v>s&&(s=v)}return s}new Uint32Array((/* @__PURE__ */ new Float64Array(2)).buffer),Object.freeze({asphalt:1,cobble:2,patched:3,dirt:4,clinker:5,concrete:6,brick:7}),Object.freeze({urban:Object.freeze({street:`patched`,townStreet:`cobble`,square:`cobble`,setts:`fan`,kerbs:!0,gutterM:.36,patches:1,cracks:1,covers:1,puddles:.6,markings:1,tone:.92,squareTone:1.4,squareJoint:.55,squareArc:[3.6,2.4]}),ruinspires:Object.freeze({street:`patched`,square:`cobble`,kerbs:!0,gutterM:.24,patches:1.3,cracks:1.3,covers:1,puddles:.15,markings:1,holeFills:1}),blackglass:Object.freeze({street:`asphalt`,square:`cobble`,kerbs:!0,gutterM:.24,patches:.6,cracks:.8,covers:.6,puddles:.5,tone:.85}),foundry:Object.freeze({street:`cobble`,square:`cobble`,townOnly:!0,tone:.62}),monsoon:Object.freeze({tone:.7,patches:.6,cracks:.3,covers:0}),cliffbridge:Object.freeze({street:`cobble`,square:`cobble`,townOnly:!0,tone:1.1})});const wu=Object.freeze({polders:Object.freeze([`clinker`,`clinker`,`clinker`,`clinker`,`clinker`]),delta:Object.freeze([`brick`,`brick`,null,null,`brick`]),blackglass:Object.freeze([null,null,null,`cobble`,null,null]),monsoon:Object.freeze([null,`asphalt`,null,null,null])}),Tu=Object.freeze({relief:0,stones:0,potholes:0,treads:0,washboard:0,toneFloor:0,laneTone:1,windrow:0});Object.freeze({vegetated:Object.freeze({relief:1,stones:.55,potholes:.8,treads:1,washboard:0,toneFloor:.92,laneTone:.55,windrow:.5}),arid:Object.freeze({relief:1,stones:.9,potholes:.35,treads:1,washboard:.8,toneFloor:.92,laneTone:.5,windrow:1}),snow:Object.freeze({relief:.8,stones:0,potholes:0,treads:1,washboard:0,toneFloor:0,laneTone:.7,windrow:0})}),Object.freeze({...Object.fromEntries([`verdant`,`frontier`,`winter`,`saltwind`,`reservoir`,`railyard`,`coastal`,`desert`,`fjord`].map(e=>[e,Tu])),moon:Object.freeze({potholes:0,washboard:0}),mars:Object.freeze({potholes:0})});function Eu(e){return e===`desert`||e===`badlands`||e===`moon`||e===`copper_mesa`||e===`mars`?`sand`:e===`winter`||e===`alpine`?`snow`:e===`coastal`?`shore`:`earth`}function Du(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ou(e,t,n,r,i){if(e===`earth`||t<14)return 0;if(e===`snow`)return n>0?0:3;let a=Du(r,i,n);return a>.02?0:e===`sand`||Du(.02,r,n)*(1-a)>.5?2:0}function ku(e,t){let n=e?.pavedRoads?1:Math.max(0,Math.min(1,e?.roadTexMix??0)),r=e?.townPaving&&t?t:null;return(e,t,i,a)=>a?1:e<4.3?r&&t>=r.x0&&t<=r.x1&&i>=r.z0&&i<=r.z1?1:n:0}function Au(e){if(e?.id!==`alpine`&&e?.id!==`reservoir`)return e;let t=e.terrain?.roads;if(!t||t===`country`||!t.paths)return e;let n=t.paths.slice();if(e.id===`alpine`)for(let e=0;e<3;e++)n[e]=n[e].slice(1,-1);else n[0]=n[0].slice(1),n[4]=n[4].slice(3,-2);return{...e,terrain:{...e.terrain,roads:{...t,paths:n}}}}const Z=[`boundary`,`boundary`],Q=(e,t)=>[{junction:e},{junction:t}],ju={verdant:[Z,Z],desert:[Z,Z,Q(0,1),Q(0,1)],winter:[Z,[`boundary`,{junction:0}],[{junction:0},`boundary`],Z,Q(0,3),Q(0,1),Q(0,0)],urban:[Z,Z,Z,[`boundary`,{junction:2}],[`boundary`,{junction:2}],Q(3,4),Q(0,1),Q(1,0),Q(0,1),Q(1,0),Q(0,6),Q(0,7),Q(0,8),Q(0,9)],coastal:[Q(7,6),Q(4,5),[{junction:0},`shore`],[{junction:0},`shore`],[`boundary`,{junction:1}],[`boundary`,{junction:1}],[{junction:0},`boundary`],[{junction:0},`boundary`]],autumn:[Z,[{junction:0},`boundary`],[{junction:0},`boundary`],[`boundary`,{junction:0}],Q(0,1)],steppe:[Z,Z,Z,Z,[{junction:1},`shore`]],railyard:[Z,Z,Z,Z,Z,Q(3,2),Q(4,1),Q(0,5),Q(0,6),Q(3,7),Q(4,8),Q(3,7),Q(4,8)],frontier:[Z,Z,[`boundary`,{junction:1}],[`boundary`,{junction:1}],Q(0,1),Q(0,1)],fjord:[Z,Z,Z,Q(0,2),Q(0,2)],delta:[[{junction:2,at:[-466.54,-404]},`boundary`],Z,Z,Z,Q(2,3)],badlands:[Z,Z,Z,Q(0,2),Q(0,2)],monsoon:[Z,Z,Z,Q(0,2),Q(0,2),Q(1,4)],alpine:[Z,Z,Z,Q(0,2),Q(0,2)],caldera:[[`loop`,`loop`],Z,Z,Q(1,0),Q(1,2)],foundry:[...Array.from({length:6},()=>Z),Q(0,2),Q(0,2),Q(0,2)],ruinspires:[Z,[{junction:0},`boundary`],[{junction:0},`boundary`],Q(0,1),Q(1,0),Q(0,2),Q(2,0),Q(0,4),Q(0,6),Q(0,3),Q(0,5)],blackglass:Array.from({length:6},()=>Z),titan_gorge:[Z,Z,Z,Q(0,2),Q(0,1)],skybridge:[Z,Z,Z,Q(0,2),Q(0,1)],polders:[Q(1,3),Z,Z,Z,Q(1,3),Q(4,1)],copper_mesa:[Z,Z,Z,Z,Q(1,3)],airfield:[Z,[`boundary`,{junction:0}],[`boundary`,{junction:0}],Q(0,0),Q(0,0),[{junction:1},{junction:1,at:[5.6,-288.6]}],[{junction:2},{junction:2,at:[-5.6,288.6]}]],oasis:[Z,Z,Z,Q(1,2),Q(1,2)],whiteout:[Q(1,3),Z,Z,Z,Q(1,3)],orchard:[Z,Z,Z,Q(1,2),Q(1,2)],longleaf:[Q(1,3),Z,Z,Z,Q(1,3)],mangrove:[Z,Z,Z,Q(0,2),Q(0,2)],saltwind:[Z,Z,Z,Q(0,2),Q(0,2),Q(0,2)],reservoir:[[`boundary`,{junction:4}],Q(0,4),Q(0,1),Q(0,1),Z],mars:[Z,Z],moon:[Z,Z,Q(1,1),Q(1,1)],cliffbridge:[Z,Q(0,2),Q(1,0),Q(0,4),Q(3,0)]};function Mu(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=r[0]-n[0],s=r[1]-n[1],c=n[0]-e[0],l=n[1]-e[1],u=i*s-a*o;if(Math.abs(u)>1e-9){let e=(c*s-l*o)/u,t=(c*a-l*i)/u;return e>=-1e-8&&e<=1+1e-8&&t>=-1e-8&&t<=1+1e-8?Math.max(0,Math.min(1,e)):null}if(Math.abs(c*a-l*i)>1e-7)return null;let d=i*i+a*a;if(d<1e-12)return null;let f=(c*i+l*a)/d,p=((r[0]-e[0])*i+(r[1]-e[1])*a)/d,m=Math.max(0,Math.min(f,p));return m<=Math.min(1,Math.max(f,p))+1e-8?Math.min(1,m):null}function Nu(e,t){let n=Math.max(1,Math.ceil(p(t[0]-e[0],t[1]-e[1])/32));return Array.from({length:n},(r,i)=>{let a=i/n;return[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a]})}function Pu(e,t){let n=e[0],r=e[1],i=n[0]-r[0],a=n[1]-r[1],o=i===0?1/0:((i>0?t:-t)-n[0])/i,s=a===0?1/0:((a>0?t:-t)-n[1])/a,c=Math.min(o,s);if(!Number.isFinite(c)||c<-1e-8)throw Error(`Road boundary bearing must point out of the map`);return[Math.max(-t,Math.min(t,n[0]+i*c)),Math.max(-t,Math.min(t,n[1]+a*c))]}function Fu(e,t){for(let n=0;n<e.length-1;n++){let r=1/0;for(let i=0;i<t.length-1;i++){let a=Mu(e[n],e[n+1],t[i],t[i+1]);a!==null&&(r=Math.min(r,a))}if(r===1/0)continue;let i=e[n],a=e[n+1],o=[i[0]+(a[0]-i[0])*r,i[1]+(a[1]-i[1])*r];return r===0&&Object.is(o[0],i[0])&&Object.is(o[1],i[1])?e.slice(n):r>1-1e-8?e.slice(n+1):[o,...e.slice(n+1)]}return null}function Iu(e,t,n,r){if(t===`loop`||t===`shore`)return e;if(t===`boundary`)return Math.max(Math.abs(e[0][0]),Math.abs(e[0][1]))>=r-1e-8?e:[...Nu(Pu(e,r),e[0]),...e];let i=n[t.junction];if(!i)throw Error(`Road junction references a missing route`);if(t.at)return[...Nu(t.at,e[0]),...e];let a=Fu(e,i);if(a)return a;let o=Fu([Pu(e,r),...e],i);if(!o)throw Error(`Road bearing does not reach authored junction ${t.junction}`);return[...Nu(o[0],e[0]),...e]}function Lu(e,t,n=512){let r=ju[e];return r?Ru(r,t,n,e):t}function Ru(e,t,n=512,r=`synthetic`){if(t.length!==e.length)throw Error(`${r}: road endpoint intent count does not match routes`);let i=t.map((r,i)=>{let a=e[i][0]===`boundary`?Iu(r,`boundary`,t,n):r;return e[i][1]===`boundary`&&(a=Iu(a.slice().reverse(),`boundary`,t,n).reverse()),a});return i.map((t,a)=>{let o=Iu(t,e[a][0],i,n);if(o=Iu(o.slice().reverse(),e[a][1],i,n).reverse(),o.length<2)throw Error(`${r}: road ${a} has no length after junction completion`);return o})}function zu(e,t,n,r){let i=t.findIndex(e=>e[0]===n[0]&&e[1]===n[1]);if(i<0)return;let a=r?i+1:i-1;if(a<0||a>=t.length)return;let o=t[a],s=p(o[0]-n[0],o[1]-n[1]),c=Math.max(-.12,Math.min(.12,(e[i]-e[a])/s)),l=r?-1:1;for(let r=i+l;r>=0&&r<t.length;r+=l)e[r]=e[i]+c*p(t[r][0]-n[0],t[r][1]-n[1])}function Bu(e,t,n,r,i){let a=ju[e];if(a)for(let e=0;e<r.length;e++){let o=e+i,s=r[e];a[o][0]!==`loop`&&a[o][0]!==`shore`&&zu(n[o],t[o],s[0],!0),a[o][1]!==`loop`&&a[o][1]!==`shore`&&zu(n[o],t[o],s[s.length-1],!1)}}function Vu(e){return e===`blackglass`}function Hu(e,t,n){let r=1/0,i=n[0];for(let a=1;a<t.length;a++){let o=t[a-1],s=t[a],c=s[0]-o[0],l=s[1]-o[1],u=Math.max(0,Math.min(1,((e[0]-o[0])*c+(e[1]-o[1])*l)/(c*c+l*l))),d=(e[0]-o[0]-u*c)**2+(e[1]-o[1]-u*l)**2;d<r&&(r=d,i=n[a-1]+(n[a]-n[a-1])*u)}return i}function Uu(e,t,n){for(let r=0;r<t.length;r++){let i=n[r],a=e[r];n[r]=t[r].map(e=>{let t=a.indexOf(e);return t>=0?i[t]:Hu(e,a,i)})}}function Wu(e,t,n,r){let i=ju[e];i&&Gu(i,t,n,r)}function Gu(e,t,n,r){for(let i=0;i<n.length;i++)for(let a=0;a<2;a++){let o=e[i][a],s=n[i],c=a?s.length-1:0;typeof o!=`object`||t[i].includes(s[c])||(r[i][c]=Hu(s[c],n[o.junction],r[o.junction]))}}function Ku(e,t,n,r,i){let a=t.findIndex(e=>e[0]===r[0]&&e[1]===r[1]),o=i?a-1:a+1;if(a<0||o<0||o>=t.length)return;let s=t[o],c=p(s[0]-r[0],s[1]-r[1]),l=(s[0]-r[0])/c,u=(s[1]-r[1])/c,d=e.sample(r[0],r[1]),f=Math.max(-.12,Math.min(.12,(d-e.sample(r[0]-l*8,r[1]-u*8))/8)),m=e.mapSize/(e.size-1),h=e.mapSize/2;for(let t=0;t<e.elevation.length;t++){if(e.route[t]!==n||(i?e.segment[t]>=a:e.segment[t]<a))continue;let o=t%e.size*m-h,s=Math.floor(t/e.size)*m-h;e.elevation[t]=d+f*((o-r[0])*l+(s-r[1])*u)}}function qu(e,t,n,r){let i=n?t.length-1:0,a=n?-1:1,o=t[i];if(r(o[0],o[1]))return o;if(e!==`reservoir`)return null;let s=t[i+a];if(!s)return null;let c=s[0]-o[0],l=s[1]-o[1],u=0;for(let e=i+a;e>=0&&e<t.length;e+=a){let n=t[e],i=n[0]-o[0],a=n[1]-o[1],s=i*c+a*l;if(i*l!==a*c||s<=u)return null;if(r(n[0],n[1]))return n;u=s}return null}function Ju(e,t,n,r,i,a){let o=ju[e];if(o)for(let s=0;s<n.length;s++){let c=s+r,l=n[s];for(let n=0;n<2;n++){if(o[c][n]!==`boundary`)continue;let r=qu(e,l,n,a);r&&Ku(i,t[c],c,r,!n)}}}function Yu(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Xu(e,t,n){if(e!==`fjord`)return;let r=t[1],i=t[2],a=r.length-1,o=i.length-1;if(r[a][1]!==512||i[o][1]!==512||Math.abs(r[a][0]-i[o][0])>=14)throw Error(`Fjord northern grade ownership changed`);ed(t,n)}function Zu(e,t,n){for(let r of e)if(r[0]===t&&r[1]===n)return!0;return!1}function Qu(e,t,n){if(e!==`copper_mesa`)return;let r=t[1],i=t[2],a=r?.[r.length-1],o=i?.[i.length-1];if(!a||!o||a[1]!==512||o[1]!==512||!Zu(r,-72,462)||!Zu(i,4,458)||Math.abs(a[0]-(-72+4900/178))>1e-9||Math.abs(o[0]-(4+2592/268))>1e-9)throw Error(`Copper northern grade ownership changed`);ed(t,n)}function $u(e,t,n){if(e!==`polders`)return;let r=t[2],i=t[3];if(r?.[r.length-1]?.[1]!==512||i?.[i.length-1]?.[1]!==512||!Zu(r,320,458)||!Zu(i,376,456))throw Error(`Polders northern grade ownership changed`);ed(t,n,2,3)}function ed(e,t,n=1,r=2){let i=e[n],a=e[r],o=t[n],s=t[r],c=i.length-1,l=a.length-1,u=(o[c]-o[c-1])/(i[c][1]-i[c-1][1]),d=(s[l]-s[l-1])/(a[l][1]-a[l-1][1]),f=Math.max(-.12,Math.min(.12,(u+d)*.5)),p=(o[c]+s[l])*.5;for(let i=n;i<=r;i++){let n=e[i],r=t[i];for(let e=0;e<n.length;e++){let t=n[e][1];if(t<=398)continue;let i=p+(t-512)*f;r[e]=t>=430?i:r[e]+(i-r[e])*Yu(398,430,t)}}}function td(e){return e===`alpine`||e===`reservoir`||e===`monsoon`||e===`blackglass`||e===`titan_gorge`||e===`skybridge`||e===`badlands`}function nd(e,t){let n=Math.min(Math.max(Math.abs(e[0]),Math.abs(e[1])),Math.max(Math.abs(t[0]),Math.abs(t[1]))),r=t[0]-e[0],i=t[1]-e[1];for(let t=-1;t<=1;t+=2){let a=(t*e[1]-e[0])/(r-t*i);a>0&&a<1&&(n=Math.min(n,Math.max(Math.abs(e[0]+r*a),Math.abs(e[1]+i*a))))}return n}function rd(e,t,n){return(e[0]!==t[0]||e[1]!==t[1])&&Math.max(Math.abs(e[0]),Math.abs(e[1]))<n}function id(e,t,n){let r=e.findIndex(e=>e[0]===t[0]&&e[1]===t[1]);if(r<0)throw Error(`Added boundary approach lost its authored anchor`);let i=n?1:-1,a=1/0;for(let t=r;t+i>=0&&t+i<e.length;t+=i)a=Math.min(a,nd(e[t],e[t+i]));return a}function ad(e,t,n,r,i){let a=ju[e];if(!a)return null;let o=i/2,s=e===`alpine`||e===`reservoir`,c=null;for(let e=0;e<n.length;e++)for(let i=0;i<2;i++){if(a[e+r][i]!==`boundary`)continue;let l=n[e],u=t[e+r],d=i?l[l.length-1]:l[0];if(!rd(d,i?u[u.length-1]:u[0],o))continue;let f=s?id(u,d,i)-32:o-82;c=Math.min(c??f,f)}return c}function od(e,t,n,r,i,a,o,s){let c=n/2,l=n/(t-1),u=r[0]-i[0],d=r[1]-i[1],f=p(u,d),m=u/f,h=d/f;if(!f)throw Error(`Degenerate road border corridor`);let g=s?0:6;for(let n=0;n<t;n++)for(let i=0;i<t;i++){let s=i*l-c,u=n*l-c,d=Math.max(Math.abs(s),Math.abs(u));if(d<=o+l)continue;let f=(s-r[0])*m+(u-r[1])*h,p=Math.abs((s-r[0])*h-(u-r[1])*m);if(f<=-32||p>=a)continue;let _=Yu(o+l,o+32,d)*Yu(-32,16,f)*(1-Yu(g,a,p)),v=n*t+i;e[v]=Math.max(e[v],_)}}function sd(e,t,n,r,i,a,o,s){let c=ju[e],l=ad(e,t,n,r,s);if(l===null)return null;let u=s/2,d=e===`skybridge`?68:64,f=e===`badlands`?64:Math.min(td(e)?d:1/0,Math.max(32,6+Math.abs(i)*2.4));for(let i=0;i<n.length;i++)for(let d=0;d<2;d++){if(c[i+r][d]!==`boundary`)continue;let p=n[i],m=t[i+r],h=d?p[p.length-1]:p[0];rd(h,d?m[m.length-1]:m[0],u)&&od(a,o,s,h,d?p[p.length-2]:p[1],f,l,e===`skybridge`)}return l}function cd(e,t,n){let r=0,i=-1;for(;r<n&&(i=t.indexOf(e[r]),!(i>=0));r++);let a=r-1;for(;a+1<n&&t[i+a+1-r]===e[a+1];)a++;for(let r=a+1;r<n;r++)if(t.includes(e[r]))throw Error(`Noncontiguous authored road stations`);return r===0&&a===n-1&&i===0&&t.length===n?null:{count:n,first:r,last:a,offset:i-r}}function ld(e,t,n=[]){let r=e.map((e,r)=>cd(e,t[r],n[r]??e.length));return r.some(Boolean)?r:void 0}function ud(e){return e===`saltwind`||e===`whiteout`||e===`polders`||e===`copper_mesa`||e===`orchard`||e===`longleaf`||e===`oasis`||e===`urban`||e===`coastal`||e===`foundry`}function dd(e){if(!e.length)return[];let t=[0],n=0;for(let r=1;r<e.length-1;r++)n+=p(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]),!(n+1e-8<24)&&(t.push(r),n=0);return e.length>1&&t.push(e.length-1),t}function fd(e,t,n,r){return ud(e)?t.map((e,t)=>{let r=dd(e).map(r=>n[t].indexOf(e[r])),i=r.findIndex(e=>e>=0),a=r.length-1;for(;a>=0&&r[a]<0;)a--;return{count:r.length,first:i<0?r.length:i,last:a,offset:0,indices:r}}):r}const pd=Object.freeze({x:-78,z:20,rx:178,rz:214,depth:11,maximumCut:8});function md(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function hd(e,t){return e>-256&&e<40&&t>-194&&t<234}function gd(e){return pd.depth*(.34*md(.28,.39,e)+.33*md(.52,.63,e)+.33*md(.76,.89,e))}function _d(e,t,n,r,i){if(!hd(e,t)||i<=24)return n;let a=p((e-pd.x)/pd.rx,(t-pd.z)/pd.rz);if(a>=1)return n;let o=p(e+66,t-32);if(o<=44)return n;let s=(1-md(.84,1,a))*md(24,44,i)*(1-md(0,40,e))*md(44,60,o),c=1-md(.12,1,a),l=pd.depth*(1-c*c*(3-2*c)),u=Math.max(-.22,Math.min(.22,(n-r-l)*.08));return n+(Math.max(n-pd.maximumCut,Math.min(n,r+gd(a)+u))-n)*s}function vd(e,t,n){return Number.isFinite(e)&&e>=t&&e<=n}function yd(e){if(![`spur`,`glacial`,`terrace`].includes(e.kind))throw Error(`Unknown playable relief profile`);for(let t of[e.startX,e.startZ,e.endX,e.endZ])if(!vd(t,-480,480))throw Error(`Playable relief axis outside authored bounds`);let t=e.endX-e.startX,n=e.endZ-e.startZ,r=p(t,n);if(!vd(r,80,900))throw Error(`Playable relief axis length must be80–900m`);if(!vd(e.leftWidthM,24,180)||!vd(e.rightWidthM,24,180))throw Error(`Playable relief shoulder width must be24–180m`);if(!vd(e.bendM,-r*.15,r*.15))throw Error(`Playable relief bend exceeds axis budget`);if(e.branchSide!==-1&&e.branchSide!==1)throw Error(`Playable relief branch side must be signed`);if(!vd(e.notchAtFraction,.25,.75))throw Error(`Playable relief notch must remain inside its axis`);return{...e,axisX:t/r,axisZ:n/r,inverseLength:1/r,lengthM:r}}function bd(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function xd(e,t,n){let r=1-t*.42,i=(n<0?e.leftWidthM:e.rightWidthM)*r,a=1-bd(.06,1,Math.abs(n)/i),o=e.branchSide<0?e.leftWidthM:e.rightWidthM,s=t+.5-e.notchAtFraction,c=e.branchSide*o*.7*bd(.18,.78,s),l=(1-bd(.08,1,Math.abs(n-c)/(o*.28)))*bd(.14,.38,s)*(1-bd(.7,.94,s));return a+(1-a)*l*.64}function Sd(e,t,n){let r=n<0?e.leftWidthM:e.rightWidthM,i=1-bd(.08,1,Math.abs(n)/r),a=(t-e.notchAtFraction)*e.lengthM-n*e.branchSide*.55,o=1-bd(0,e.lengthM*.13,Math.abs(a));return i*i*(1-o*.46)}function Cd(e,t,n){let r=n<0?e.leftWidthM:e.rightWidthM,i=Math.abs(n)/r,a=(1-bd(.6,1,i))*.38+(1-bd(.12,.32,i))*.62,o=(t-e.notchAtFraction)*e.lengthM-n*e.branchSide*.85;return a*(1-(1-bd(0,e.lengthM*.12,Math.abs(o)))*bd(.02,.64,n*e.branchSide/r)*.76)}function wd(e,t,n){let r=t-e.startX,i=n-e.startZ,a=(r*e.axisX+i*e.axisZ)*e.inverseLength;if(a<=0||a>=1)return 0;let o=-r*e.axisZ+i*e.axisX-e.bendM*4*a*(1-a),s=bd(0,.16,a)*(1-bd(.8,1,a));return e.kind===`spur`?s*xd(e,a,o):e.kind===`glacial`?s*Sd(e,a,o):s*Cd(e,a,o)}function Td(e,t,n,r,i,a){let o=1-i,s=i*i,c=s*i,l=o*o*o/6,u=(3*c-6*s+4)/6,d=(-3*c+3*s+3*i+1)/6,f=c/6;a[0]=l*e[0]+u*t[0]+d*n[0]+f*r[0],a[1]=l*e[1]+u*t[1]+d*n[1]+f*r[1]}function Ed(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}const Dd=/* @__PURE__ */ new WeakMap;function Od(e,t){let n=Dd.get(e)?.get(t);if(n)return n;let r=kd(e,t),i=Dd.get(e);return i||(i=/* @__PURE__ */ new Map,Dd.set(e,i)),i.set(t,r),r}function kd(e,t){if(e.length<2)throw Error(`A landform path needs two control points or more`);for(let t of e)if(!Number.isFinite(t[0])||!Number.isFinite(t[1]))throw Error(`A landform path point is not finite`);let n=[];if(e.length===2)n.push([e[0][0],e[0][1]],[e[1][0],e[1][1]]);else{let t=[e[0],e[0],...e,e[e.length-1],e[e.length-1]],r=[0,0];for(let e=0;e+3<t.length;e++){let i=p(t[e+2][0]-t[e+1][0],t[e+2][1]-t[e+1][1])+1,a=Math.max(2,Math.ceil(i/2));for(let i=e===0?0:1;i<=a;i++){Td(t[e],t[e+1],t[e+2],t[e+3],i/a,r);let o=n[n.length-1];(!o||p(r[0]-o[0],r[1]-o[1])>1e-6)&&n.push([r[0],r[1]])}}}let r=n.length,i=new Float64Array(r),a=new Float64Array(r),o=new Float64Array(r),s=1/0,c=-1/0,l=1/0,u=-1/0;for(let e=0;e<r;e++)i[e]=n[e][0],a[e]=n[e][1],e&&(o[e]=o[e-1]+p(i[e]-i[e-1],a[e]-a[e-1])),s=Math.min(s,i[e]),c=Math.max(c,i[e]),l=Math.min(l,a[e]),u=Math.max(u,a[e]);let d=o[r-1];if(!(d>1))throw Error(`A landform path must be longer than a metre`);let f=1/0;for(let e=2;e+2<r;e++){let t=i[e-2],n=a[e-2],r=i[e],o=a[e],s=i[e+2],c=a[e+2],l=Math.abs((r-t)*(c-n)-(o-n)*(s-t));if(l<1e-9)continue;let u=p(r-t,o-n)*p(s-r,c-o)*p(s-t,c-n)/(2*l);f=Math.min(f,u)}let m=s-t-8,h=l-t-8,g=Math.max(1,Math.ceil((c+t+8-m)/8)),_=Math.max(1,Math.ceil((u+t+8-h)/8)),v=r-1,y=Array.from({length:g*_},()=>[]);for(let e=0;e<v;e++){let n=(e,t)=>Math.max(0,Math.floor((e-t)/8)),r=n(Math.min(i[e],i[e+1])-t-8,m),o=Math.min(g-1,n(Math.max(i[e],i[e+1])+t+8,m)),s=n(Math.min(a[e],a[e+1])-t-8,h),c=Math.min(_-1,n(Math.max(a[e],a[e+1])+t+8,h));for(let t=s;t<=c;t++)for(let n=r;n<=o;n++)y[t*g+n].push(e)}let b=[];for(let e=0;e<_;e++)for(let n=0;n<g;n++){let r=m+n*8,o=h+e*8,s=r+8,c=o+8,l=(r+s)/2,u=(o+c)/2,d=1/0,f=[];for(let p of y[e*g+n]){let e=Math.sqrt(Ed(l,u,i[p],a[p],i[p+1],a[p+1]));if(e-8*Math.SQRT1_2>t)continue;let n=i[p],m=a[p],h=i[p+1],g=a[p+1],_=Math.sqrt(Math.max(Ed(r,o,n,m,h,g),Ed(s,o,n,m,h,g),Ed(r,c,n,m,h,g),Ed(s,c,n,m,h,g)));d=Math.min(d,_),f.push(p,e)}let p=[];for(let e=0;e<f.length;e+=2)f[e+1]-8*Math.SQRT1_2<=d&&p.push(f[e]);b.push(p)}let x=new Int32Array(g*_+1),S=0;for(let e=0;e<b.length;e++)x[e]=S,S+=b[e].length;x[b.length]=S;let C=new Int32Array(S);for(let e=0,t=0;e<b.length;e++)for(let n of b[e])C[t++]=n;return{xs:i,zs:a,s:o,length:d,cx:(s+c)/2,cz:(l+u)/2,halfDiagonal:p(c-s,u-l)/2,reach:t,minRadius:f,gx:m,gz:h,cell:8,nx:g,nz:_,start:x,items:C}}function Ad(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a=0;a<e.xs.length;a++)t=Math.min(t,e.xs[a]),n=Math.max(n,e.xs[a]),r=Math.min(r,e.zs[a]),i=Math.max(i,e.zs[a]);let a=e.reach+1;return[t-a,n+a,r-a,i+a]}function jd(e,t,n,r){let i=Math.floor((t-e.gx)/e.cell),a=Math.floor((n-e.gz)/e.cell);if(i<0||a<0||i>=e.nx||a>=e.nz)return!1;let o=a*e.nx+i,s=e.start[o],c=e.start[o+1];if(s===c)return!1;let{xs:l,zs:u}=e,d=1/0,f=-1,m=0;for(let r=s;r<c;r++){let i=e.items[r],a=l[i],o=u[i],s=l[i+1]-a,c=u[i+1]-o,p=s*s+c*c,h=p>0?((t-a)*s+(n-o)*c)/p:0;h=h<0?0:h>1?1:h;let g=a+s*h-t,_=o+c*h-n,v=g*g+_*_;v<d&&(d=v,f=i,m=h)}if(f<0||d>e.reach*e.reach)return!1;let h=l.length-2,g=l[f],_=u[f],v=l[f+1]-g,y=u[f+1]-_,b=Math.max(1e-9,p(v,y)),x=v/b,S=y/b;if(f===0&&m<=0||f===h&&m>=1){let i=f===0&&m<=0?g:l[f+1],a=f===0&&m<=0?_:u[f+1],o=(t-i)*x+(n-a)*S;return r.lx=(f===0&&m<=0?0:e.length)+o-e.length/2,r.lz=-(t-i)*S+(n-a)*x,!0}let C=g+v*m,w=_+y*m;return r.lx=e.s[f]+m*b-e.length/2,r.lz=(-(t-C)*S+(n-w)*x<0?-1:1)*Math.sqrt(d),!0}const Md=Math.PI*2,Nd=[.45,.62],Pd=[.74,.8],Fd=.16;function Id(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Ld(e,t,n){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,739982445),r=Math.imul(r^r>>>12,695872825),((r^r>>>15)>>>0)/4294967296}function Rd(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=Ld(r,i,n),u=Ld(r+1,i,n),d=Ld(r,i+1,n),f=Ld(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function zd(e){return Math.floor(Ld(Math.round(e.x*8),Math.round(e.z*8),7151)*1e9)}function Bd(e,t){let n=0,r=0;for(let i=2;i<=5;i++){let a=1/(i-1);n+=a*y(i*e+Ld(i,0,t)*Md),r+=a}return n/r}function Vd(e,t,n){return(Rd(e/60,t*3.7,n)*.62+Rd(e/22+9.1,t*5.3,n+1)*.38)*2-1}function Hd(e){let t=1-Id(.12,1,e);return t*t*(3-2*t)}function Ud(e){let t=1-Id(.22,1,e);return t*t*(3-2*t)}function Wd(e,t){let n=Math.max(.05,Math.min(.8,t.crest??.25));if(e<=n)return 1;if(e>=1)return 0;let r=(e-n)/(1-n),i=.125,a=1/.875;if(r<i)return 1-a*r*r/(2*i);if(r>.875){let e=1-r;return a*e*e/(2*i)}return 1-a*(i/2+(r-i))}function Gd(e){if(e>=0){let t=(e-.06)/.86;return t<=0?1:t>=1?0:1-t*t*(3-2*t)}let t=(-e-.06)/.94;if(t<=0)return 1;if(t>=1)return 0;let n=.2,r=1/.8;if(t<n)return 1-r*t*t/(2*n);if(t>.8){let e=1-t;return r*e*e/(2*n)}return 1-r*(n/2+(t-n))}function Kd(e,t){let[n,r]=t.wall??Nd,i=t.apron??.28;if(e>=1)return 0;if(e<=n)return 1-.06*(e/n)**2;if(e<=r){let t=(e-n)/(r-n);return .94-(.94-i)*t*t*(3-2*t)}let a=(e-r)/(1-r);return i*(1-a)*(1-a)}function qd(e,t){let[n,r]=t.wall??Pd,i=Math.max(0,Math.min(.6,t.apron??.3));if(e>=r)return 0;let a=Math.max(.05,n-Fd);if(e<=a)return 1;if(e<=n){let t=(e-a)/(n-a);return 1-i*t*t}let o=(e-n)/Math.max(1e-6,r-n);return(1-i)*(1-o*o*(3-2*o))}function Jd(e,t,n,r,i){let[a,o]=t.wall??Pd,s=Math.max(0,Math.min(.6,t.apron??.3)),c=Math.max(.05,a-Fd);if(s>0&&e<=c)return 1;if(e<=a){if(s<=0)return 1;let t=(e-c)/(a-c);return 1-s*t*t}let l=1-s,u=t.brow?Math.max(0,Math.min(.3,t.brow.drop)):0,d=t.ledge,f=o;if(d){let t=Math.max(10,d.period??70),s=Rd(n/t,7.3,i+41)*(1-r)+Rd(n/t,11.9,i+43)*r,c=Math.max(0,d.share)*Id(.3,.7,s),p=Math.max(u+.05,Math.min(l-.05,d.level)),m=.04*(d.share>0?c/d.share:0),h=(o-a)/2,g=a+h,_=g+c;if(f=_+h,e<=g){let t=(e-a)/h;return l-(l-p)*(1-(1-t)*(1-t))}if(e<=_)return p-m*(e-g)/Math.max(1e-6,c);if(e<=f){let t=(e-_)/h;return p-m-(p-m-u)*t*t}}else if(e<=o){let t=(e-a)/(o-a);return l-(l-u)*t*t*(3-2*t)}let p=t.brow?Math.max(0,t.brow.share):0;if(p<=0||e>=f+p)return 0;let m=(e-f)/p;return u*(1-m)*(1-m)}function Yd(e,t){let[n,r]=t.wall??Pd;return Id(n-.04,n+.01,e)*(1-Id(r+.02,r+.07,e))}function Xd(e,t,n,r,i){let a=0,o=1;for(let s of e.ramps??[]){let c=Math.abs(t-s.bearingDeg*Math.PI/180)%Md;c>Math.PI&&(c=Md-c);let l=Math.max(1,s.halfWidthDeg??9)*Math.PI/180,u=1-Id(l*.6,l,c);if(u<=a)continue;let d=(e.wall??Pd)[1],f=Math.max(1,s.runM??Math.abs(i)*6)/Math.max(1,r);a=u,o=Math.max(0,Math.min(1,(d-n)/f))}return[a,o]}function Zd(e){if(e>=1)return 0;if(e<=.45)return .82;if(e<=.7)return .82+.18*Id(.45,.7,e);if(e<=.78)return 1;if(e<=.9)return 1-.78*Id(.78,.9,e);let t=(e-.9)/.1;return .22*(1-t)*(1-t)}function Qd(e,t,n){if(e>=1)return 0;let r=Math.max(.02,Math.min(.5,t.crater?.rim??.12));if(e<r)return 1-(t.crater?t.crater.depthM/Math.max(1e-6,Math.abs(n)):0)*(1-(e/r)**2);let i=1-(e-r)/(1-r);return i*(1-h(-6*i))/(1-h(-6))}const $d=.08;function ef(e,t,n,r=4,i=0,a=$d,o=0,s=.3,c=0,l=.8){if(e>=1)return 0;if(c>=2){let u=ef(e,t,n,r,i,a,o,s);if(u<=n)return u;let d=(u-n)/(1-n),f=Math.min(.95,Math.max(0,l))/(Math.PI*c);return n+(1-n)*(d-f*.5*(1-v(2*Math.PI*c*d)))}if(i>0){let r=t*i;if(e<=r)return 1-a*(e/r)**2;if(e<=t){let i=(e-r)/(t-r);if(o>=2){let e=Math.round(o),t=Math.min(e-1,Math.floor(i*e)),r=i*e-t,c=r<s?0:(r-s)/(1-s),l=c*c*(3-2*c);return n+(1-a-n)*(1-(t+l)/e)}return n+(1-a-n)*(1-i*i*(3-2*i))}}else if(e<=t)return 1-(1-n)*_(e/t,r);let u=(1-e)/(1-t);return n*u*u}function tf(e,t,n){let r=Math.max(.3,Math.min(.9,e.foot??.68)),i=Math.max(0,Math.min(.3,e.footVary??.12)),a=Math.max(0,Math.min(.5,e.apron??.16)),o=Math.max(.25,Math.min(.92,r*(1+i*Bd(t,n+29)))),s=nf(e);if(s>0&&e.flutes&&e.flutes.count>=1){let r=Math.round(e.flutes.count),i=Math.max(0,Math.min(1,e.flutes.depth??.5));if(e.flutes.joints){let e=(t/Md+1)*r,a=Math.floor(e),c=0;for(let t=a-1;t<=a+1;t++){let i=(t%r+r)%r,a=t+.5+.7*(Ld(i,5,n+37)-.5),o=.12+.15*Ld(i,6,n+37);c=Math.max(c,Math.max(0,1-Math.abs(e-a)/o)*(.45+.55*Ld(i,7,n+37)))}o-=c*i*(1-.4*s)*o}else{let e=t/Md*r+Ld(r,3,n+37),a=Math.max(0,v(e*Md))**2;o-=a*i*(1-s)*o}}return[o,a*(1+.5*Bd(t,n+31))]}function nf(e){return e.profile===`inselberg`&&e.rim?Math.max(.5,Math.min(.95,e.rim)):0}function rf(e,t,n,r,i){let a=e.bosses;if(!a||a.count<1||!(a.heightM>0))return 0;let o=0;for(let e=0;e<Math.round(a.count);e++){let s=Ld(e,1,i+41)*Md,c=Math.sqrt(Ld(e,2,i+41))*r*.62,l=r*(Math.max(.15,Math.min(.6,a.radius??.3))+.16*Ld(e,3,i+41)),u=p(t-v(s)*c,n-y(s)*c)/l;if(u>=1)continue;let d=(1-u*u)**2*(.6+.4*Ld(e,4,i+41));o=Math.max(o,d)}return a.heightM*o}function af(e,t,n,r,i=null){let a=t.profile??`dome`;return a===`inselberg`&&i?ef(e,i[0],i[1],Math.max(1.5,t.crown??4),nf(t),Math.max(0,Math.min(.4,t.capDrop??$d)),t.tiers?.count??0,Math.max(0,Math.min(.6,t.tiers?.ledge??.3)),t.beehive?.bands??0,t.beehive?.strength??.8):a===`butte`?Kd(e,t):a===`dyke`?Wd(e,t):a===`cone`?Qd(e,t,n):a===`flow`?Zd(e):a===`canyon`?qd(e,t):r(e)}function of(e,t,n=null){let r=t.profile??`dome`;if(r===`inselberg`&&n){let r=nf(t);return r>0?Id(n[0]*r-.14,n[0]*r,e)*(1-Id(n[0],n[0]+.12,e)):Id(n[0]*.3,n[0]*.75,e)*(1-Id(n[0],n[0]+.18,e))}if(r===`butte`){let[n,r]=t.wall??Nd;return Id(n*.8,r,e)*(1-Id(.75,1,e))}if(r===`cone`){let n=t.crater?.rim??.12;return Id(n,n+.15,e)*(1-Id(.8,1,e))}return r===`flow`?Id(.72,.8,e)*(1-Id(.88,1,e)):Id(.08,.35,e)*(1-Id(.7,1,e))}function sf(e,t,n,r,i,a=0){let o=e+r,s=Math.floor(o),c=0;for(let e=s;e<=s+1;e++){let r=a>0?(e%a+a)%a:e,s=.14*y(t*7+Ld(r,1,i)*Md)+.06*y(t*17+Ld(r,2,i)*Md),l=Math.abs(o+s-e),u=Math.max(.05,n*(.7+.6*Ld(r,3,i))*.5);if(l>=u)continue;let d=.4+.6*Ld(r,4,i),f=.05+.4*Ld(r,5,i);c=Math.max(c,Id(0,1,1-l/u)*d*Id(f,f+.18,t))}return c}function cf(e,t,n,r,i,a,o,s=.82){if(t<=s||t>=1+o)return 0;let c=e+r,l=Math.floor(c),u=Id(s,Math.min(1,s+.18),t)*(1-Id(1,1+o,t)),d=(t-s)/(1-s+o),f=0;for(let e=l;e<=l+1;e++){let t=a>0?(e%a+a)%a:e,r=.14*y(7+Ld(t,1,i)*Md)+.06*y(17+Ld(t,2,i)*Md),o=Math.abs(c+r-e),s=Math.max(.05,n*(.7+.6*Ld(t,3,i))*.5)*(1+1.6*d);if(o>=s)continue;let l=.5+.5*Ld(t,6,i),p=o/s;f=Math.max(f,(1-p*p)*u*l)}return f}function lf(e,t,n,r,i,a){if(e<=0)return e;let o=Math.max(.5,t.stepM),s=Math.max(.05,Math.min(.95,t.riser??.3)),c=(Rd(r/31+3.3,i/31-8.1,a+21)-.5)*o*.9,l=(e+n+c)/o,u=Math.floor(l),d=l-u,f=.75+.5*Ld(u,7,a),p=(u+Id(1-Math.min(.95,s*f),1,d))*o-n-c,m=.35+.65*Id(.25,.75,Rd(r/23-4.7,i/23+2.9,a+23)),h=Math.max(Id(o*.8,o*.2,e),1-m);return p+(e-p)*h}function uf(e,t,n){return(Rd(e/7+31,t/7-17,n+3)*.65+Rd(e/3+5,t/3+9,n+5)*.35)*2-1}function df(e,t,n){let r=e.geology;if(!r)return null;let i=Math.max(1,e.rx||e.r||70),a=Math.max(1,e.rz||e.r||i),o=e.height||0,s=t/i,c=n/a,l=Math.sqrt(s*s+c*c),u=Math.max(0,Math.min(.35,r.outline??0)),d=r.fans&&r.gullies&&o>0?r.fans:null,f=d?Math.max(.05,Math.min(.6,d.reach??.3)):0;if(l>(1+u)*(1+f)+.01)return 0;let m=zd(e),h=g(c,s);u>0&&(l/=1+u*Bd(h,m));let _=r.profile===`inselberg`?tf(r,h,m):null,b=()=>{if(!d||!r.gullies)return 0;let e=Math.max(1,Math.round(r.gullies.count)),t=(Rd(v(h)*1.6+7,y(h)*1.6-3,m+11)-.5)*.6;return(d.heightM??r.gullies.depthM*.6)*cf((h/Md+1)*e,l,r.gullies.width??.45,t,m+13,e,f,_?_[0]:.82)};if(l>=1)return b();let x=af(l,r,o,Hd,_),S=r.profile===`cone`?r.crater?.breachDeg:void 0;if(S!==void 0){let e=Math.abs(h-S*Math.PI/180)%Md;e>Math.PI&&(e=Md-e);let t=Math.max(.02,Math.min(.5,r.crater?.rim??.12)),n=Id(l<t?0:.75,t,l);x-=Math.max(0,1-e/.45)*n*.35*Math.max(0,x)}let C=r.profile===`canyon`&&o<0,w=0;if(C&&r.ramps?.length){let e=p(v(h)*i,y(h)*a),[t,n]=Xd(r,h,l,e,o);w=t,x+=(Math.min(x,n)-x)*t}let T=o*x,E=_?nf(r):0;if(E>0&&_&&o>0){let e=_[0]*E;T+=rf(r,s,c,e,m)*(1-Id(e*.8,e,l))}if(r.gullies&&o>0){let e=(Rd(v(h)*1.6+7,y(h)*1.6-3,m+11)-.5)*.6,t=Math.max(1,Math.round(r.gullies.count)),n=sf((h/Md+1)*t,l,r.gullies.width??.45,e,m+13,t);T-=r.gullies.depthM*n*of(l,r,_)*Math.min(1,x*3)}if(r.strata&&o>0&&(T=lf(T,r.strata,(s*.6+c*.25)*r.strata.stepM*.5,t,n,m)),C){if(r.gullies){let e=(Rd(v(h)*1.6+7,y(h)*1.6-3,m+11)-.5)*.6,t=Math.max(1,Math.round(r.gullies.count)),n=sf((h/Md+1)*t,l,r.gullies.width??.45,e,m+13,t);T-=r.gullies.depthM*n*Yd(l,r)*(1-w)}if(r.strata){let e=T-o,i=lf(e,r.strata,(s*.6+c*.25)*r.strata.stepM*.5,t,n,m);T=o+i+(e-i)*w}}return r.rough&&(T+=r.rough*uf(t,n,m)*Math.min(1,Math.abs(x)*2.5)*Math.sign(o||1)*(1-w)),T+b()}function ff(e){return e===`nose`?0:e===`nose-start`?-1:e===`nose-end`?1:null}const pf={across:0,at:0,side:0};function mf(e,t,n,r,i){pf.across=Math.abs(n),pf.at=t,pf.side=+(n>=0);let a=ff(e.geology?.cliffEnd);if(a===null)return pf;let o=Math.max(0,Math.max(1,(e.length||100)*.5)-r*(1+i)),s=Math.abs(t)-o;return s<=0||a!==0&&Math.sign(t)!==a||(pf.across=p(n,s),pf.at=Math.sign(t)*o,pf.side=.5+g(n,s)/Math.PI),pf}function hf(e,t,n){return t>=1?Vd(e,1,n):t<=0?Vd(e,-1,n):Vd(e,-1,n)*(1-t)+Vd(e,1,n)*t}function gf(e,t,n,r,i,a){let o=(Rd(e*r*.9,t*2.3,a+11)-.5)*.6;return sf(e*r+t*.37,n,i,o,a+(t>0?13:14))}function _f(e,t,n,r,i,a){return t>=1?gf(e,1,n,r,i,a):t<=0?gf(e,-1,n,r,i,a):gf(e,-1,n,r,i,a)*(1-t)+gf(e,1,n,r,i,a)*t}function vf(e,t,n,r){let i=e.geology;if(!i)return null;let a=xf(e,t),o=e.height||0,s=Math.max(0,Math.min(.35,i.outline??0)),{across:c,at:l,side:u}=mf(e,t,n,a,s),d=ff(i.cliffEnd);if(d===0)r=1;else if(d!==null){let n=Math.max(1,(e.length||100)*.5);r=Math.sign(t)===d||t===0?1:1-Id(.94,1,Math.abs(t)/n)}if(r<=0||c>a*(1+s)+.5)return 0;let f=zd(e),p=c/a;if(s>0&&(p/=1+s*hf(l,u,f)),p>=1)return 0;let m=i.profile===`canyon`&&o<0&&(i.ledge||i.brow)?Jd(p,i,l,u,f):i.profile===`scarp`?Gd(p*(n*(i.face??1)>=0?1:-1)):af(p,i,o,Ud);if(i.front){let n=Math.max(1,(e.length||100)*.5),a=Math.max(-1,Math.min(1,t/n))*i.front;if(r=a>0?1-Id(.92,1,a):1-Id(.5,1,-a),r<=0)return 0}else if(i.cliffEnd&&d===null&&(i.cliffEnd===`both`||t*i.cliffEnd>0)){let n=Math.max(1,(e.length||100)*.5);if(r=1-Id(.94,1,Math.abs(t)/n),r<=0)return 0}let h=1;if(i.taper){let n=Math.max(1,(e.length||100)*.5),r=Math.max(0,Math.min(1,(t/n+1)/2));h=1-Math.min(1,Math.abs(i.taper))*(i.taper>0?r:1-r)}let g=o*r*h*m;if(i.gullies&&o>0){let e=Math.max(.01,i.gullies.count/100),t=_f(l,u,p,e,i.gullies.width??.45,f);g-=i.gullies.depthM*t*of(p,i)*Math.min(1,r*m*3)}return i.strata&&o>0&&(g=lf(g,i.strata,t/Math.max(1,e.length||100)*i.strata.stepM,t,n,f)),i.rough&&(g+=i.rough*uf(t,n,f)*Math.min(1,r*Math.abs(m)*2.5)*Math.sign(o||1)),g}const yf={lx:0,lz:0};function bf(e,t,n){if(e._path)return jd(e._path,t,n,yf);let r=(e.yawDeg??0)*Math.PI/180,i=e._c??v(r),a=e._s??y(r),o=t-e.x,s=n-e.z;return yf.lx=o*i+s*a,yf.lz=-o*a+s*i,!0}function xf(e,t){let n=e._widths;if(!n||n.length<2||!e._path)return Math.max(1,e.width||45);let r=Math.max(0,Math.min(1,(t+e._path.length/2)/e._path.length))*(n.length-1),i=Math.min(n.length-2,Math.floor(r)),a=r-i,o=a*a*(3-2*a);return Math.max(1,n[i]+(n[i+1]-n[i])*o)}function Sf(e,t,n){let r=Math.max(1,e._widths?Math.max(...e._widths):e.width||45)*(1+t)+n;return e._path?e._path.halfDiagonal+r:p(Math.max(1,(e.length||100)*.5)+n,r)}function Cf(e){let t=e.geology;return t?e.kind===`ridge`?t.profile===`flow`:t.profile===`cone`||!!(t.fans&&t.gullies&&(e.height||0)>0):!1}function wf(e,t,n,r){r[0]=0,r[1]=0,r[2]=0;let i=e.geology;if(!i||!bf(e,t,n))return r;let a=yf.lx,o=yf.lz,s=Math.max(0,Math.min(.35,i.outline??0)),c=zd(e);if(e.kind===`ridge`){if(i.profile!==`flow`)return r;let t=xf(e,a),n=Math.max(1,(e.length||100)*.5),l=t*(s>0?1+s*Vd(a,o>=0?1:-1,c):1);return r[0]=(1-Id(0,4,Math.abs(o)-l))*(1-Id(0,4,Math.abs(a)-n)),r}let l=Math.max(1,e.rx||e.r||70),u=Math.max(1,e.rz||e.r||l),d=a/l,f=o/u,m=g(f,d),h=Math.sqrt(d*d+f*f);if(s>0&&(h/=1+s*Bd(m,c)),i.profile===`cone`){let e=p(a,o);r[1]=h>1?1-Id(0,3,(h-1)*e/h):1}let _=i.fans&&i.gullies&&(e.height||0)>0?i.fans:null;if(_&&i.gullies){let e=Math.max(.05,Math.min(.6,_.reach??.3)),t=Math.max(1,Math.round(i.gullies.count)),n=(Rd(v(m)*1.6+7,y(m)*1.6-3,c+11)-.5)*.6,a=i.profile===`inselberg`?tf(i,m,c)[0]:.82;r[2]=cf((m/Md+1)*t,h,i.gullies.width??.45,n,c+13,t,e,a)}return r}function Tf(e){let t=e.geology,n=Math.max(0,Math.min(.35,t.outline??0));if(e.kind===`ridge`)return Sf(e,n,4);let r=Math.max(1,e.rx||e.r||70),i=Math.max(1,e.rz||e.r||r),a=t.fans?Math.max(.05,Math.min(.6,t.fans.reach??.3)):0;return Math.max(r,i)*(1+n)*(1+a)+3}function Ef(e){let t=e.filter(Cf);if(!t.length)return null;let n=t.map(Tf),r=[0,0,0];return(e,i,a)=>{a[0]=0,a[1]=0,a[2]=0;for(let o=0;o<t.length;o++){let s=e-t[o].x,c=i-t[o].z;s*s+c*c>n[o]*n[o]||(wf(t[o],e,i,r),r[0]>a[0]&&(a[0]=r[0]),r[1]>a[1]&&(a[1]=r[1]),r[2]>a[2]&&(a[2]=r[2]))}return a}}function Df(e){let t=e.geology?.profile;return t===`butte`||t===`inselberg`||t===`canyon`||t===`flow`&&e.kind===`ridge`||e.geology?.material===`slag`}function Of(e,t,n){if(!Df(e))return 0;let r=e.geology;if(!bf(e,t,n))return 0;let i=yf.lx,a=yf.lz,o=Math.max(0,Math.min(.35,r.outline??0)),s=zd(e);if(e.kind===`ridge`){let t=xf(e,i),n=Math.max(1,(e.length||100)*.5),{across:c,at:l,side:u}=mf(e,i,a,t,o),d=t*(o>0?1+o*hf(l,u,s):1),f=ff(r.cliffEnd),p=f===0||f!==null&&Math.sign(i)===f?1:1-Id(0,4,Math.abs(i)-n);return(1-Id(0,4,c-d))*p}let c=Math.max(1,e.rx||e.r||70),l=Math.max(1,e.rz||e.r||c),u=i/c,d=a/l,f=Math.sqrt(u*u+d*d);return o>0&&(f/=1+o*Bd(g(d,u),s)),f>1?1-Id(0,4,(f-1)*p(i,a)/f):1}function kf(e){let t=e.filter(Df);if(!t.length)return null;let n=t.map(e=>{let t=Math.max(0,Math.min(.35,e.geology?.outline??0));return e.kind===`ridge`?Sf(e,t,4):Math.max(e.rx||e.r||70,e.rz||e.r||e.rx||70)*(1+t)+4});return(e,r)=>{let i=0;for(let a=0;a<t.length&&i<1;a++){let o=e-t[a].x,s=r-t[a].z;o*o+s*s>n[a]*n[a]||(i=Math.max(i,Of(t[a],e,r)))}return i}}const Af=Math.PI*2,jf=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Mf(e,t){let n=Nf(e),r=y(n*e.x*12.9898+n*e.z*78.233+t*37.719)*43758.5453;return(r-Math.floor(r))*Af}function Nf(e){return e.x<0||e.x===0&&e.z<0?-1:1}function Pf(e,t,n,r){if(r<=0)return 0;let i=Nf(e);t*=i,n*=i;let a=e.dune??{kind:`seif`},o=Math.max(1,e.width||45),s=e.height||0,c=Math.max(20,a.wavelengthM??110),l=a.sinuosity??.16,u=Math.max(.12,a.slip??.3),d=Mf(e,0),f=Mf(e,1),p=Mf(e,2),m=.62*y(Af*t/c+d)+.38*y(Af*t/(c*.41)+f),h=m*l*o,g=n-h,v=g>=0?jf(-.3,.3,m):jf(-.3,.3,-m),b=1+l*Math.abs(m)*(g*m>=0?-1:1),x=o*(b+(u-b)*v),S=Math.abs(g)/Math.max(1,x);if(S>=1)return 0;let C=1.7+-.55*v;return s*(.8+.2*y(Af*t/(c*1.7)+p))*_(1-S,C)*r}function Ff(e,t,n){let r=Nf(e);t*=r,n*=r;let i=e.dune??{kind:`star`},a=Math.max(1,e.rx||e.r||70),o=Math.max(1,e.rz||e.r||a),s=e.height||0,c=t/a,l=n/o,u=p(c,l);if(u>=1)return 0;let d=Math.max(3,Math.min(5,Math.round(i.arms??4))),f=Math.max(.3,Math.min(.95,i.waist??.6)),m=g(l,c),h=Mf(e,3),b=0;for(let e=0;e<d;e++){let t=h+e/d*Af+.35*y(e*1.7+h),n=Math.max(0,v(m-t));b=Math.max(b,_(n,18))}let x=f+(1-f)*b,S=Math.max(0,Math.min(.8,i.base??.5)),C=1-jf(.12,1,u),w=S*C*C*(3-2*C),T=u/x;if(T>=1)return s*w;let E=1+.08*b*y(u*9+h);return s*(w+(1-S)*_(1-T,1.15)*E)}function If(e,t,n,r){return e.dune?e.kind===`ridge`&&e.dune.kind===`seif`?Pf(e,t,n,r):e.kind!==`ridge`&&e.dune.kind===`star`?Ff(e,t,n):null:null}const Lf={bank:1/2.5,ditch:1/1.2};function Rf(e){if(!e?.length)return null;let t=[];for(let n of e){if(!n||n.path.length<2||!(n.widthM>0)||!Number.isFinite(n.level))throw Error(`canal: a path of two points or more, a width and a level`);if(n.ends===`square`&&n.path.length!==2)throw Error(`canal: square ends take a straight two-point path`);let e=n.path.length-1,r=new Float64Array(e),i=new Float64Array(e),a=new Float64Array(e),o=new Float64Array(e),s=new Float64Array(e),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<e;t++){let[e,f]=n.path[t],[p,m]=n.path[t+1];r[t]=e,i[t]=f,a[t]=p-e,o[t]=m-f,s[t]=a[t]*a[t]+o[t]*o[t],c=Math.min(c,e,p),l=Math.max(l,e,p),u=Math.min(u,f,m),d=Math.max(d,f,m)}let f=n.widthM/2,p=n.bankSlope??Lf[n.profile??`bank`],m=n.shelfM??Math.min(2,n.widthM/4),h=f+8/p;t.push({ax:r,az:i,dx:a,dz:o,len2:s,minX:c-h,maxX:l+h,minZ:u-h,maxZ:d+h,half:f,level:n.level,slope:p,shelf:Math.min(m,f),reach:h,squareLen:n.ends===`square`?Math.sqrt(s[0]):0,depth:n.depthM!==void 0&&n.depthM>0?n.depthM:NaN})}return{canals:t}}function zf(e,t,n){if(t<e.minX||t>e.maxX||n<e.minZ||n>e.maxZ)return 1/0;if(e.squareLen>0){let r=t-e.ax[0],i=n-e.az[0],a=e.squareLen,o=(r*e.dx[0]+i*e.dz[0])/a,s=Math.abs(r*e.dz[0]-i*e.dx[0])/a,c=o<0?-o:o>a?o-a:0;return c>0?e.half+p(Math.max(0,s-e.half),c):s<e.half?e.half-Math.min(e.half-s,o,a-o):s}let r=1/0;for(let i=0;i<e.ax.length;i++){let a=t-e.ax[i],o=n-e.az[i],s=e.len2[i]>0?Math.max(0,Math.min(1,(a*e.dx[i]+o*e.dz[i])/e.len2[i])):0,c=a-s*e.dx[i],l=o-s*e.dz[i],u=c*c+l*l;u<r&&(r=u)}return Math.sqrt(r)}function Bf(e,t,n,r,i,a){if(a>=1)return r;let o=r;for(let r of e.canals){let e=zf(r,t,n);if(!(e<r.reach))continue;let a=r.level-(r.depth===r.depth?r.depth:i),s;s=e<=r.half-r.shelf?a:e<=r.half?a+(r.level-a)*((e-(r.half-r.shelf))/Math.max(1e-6,r.shelf)):r.level+(e-r.half)*r.slope,s<o&&(o=s)}return o<r?r+(o-r)*(1-a):r}function Vf(e,t,n){let r=0;for(let i of e.canals){let e=zf(i,t,n);if(!(e<i.half+1))continue;let a=e<=i.half-1?1:1-(e-(i.half-1))/2;if(a>r&&(r=a),r>=1)break}return r}function Hf(e,t,n){let r=1/0,i=NaN;for(let a of e.canals){let e=zf(a,t,n);e<a.half+1&&e<r&&(r=e,i=a.level)}return i}function Uf(e,t,n,r=1.5){for(let i of e.canals)if(zf(i,t,n)<i.half+r)return!0;return!1}const Wf=1.6,Gf=.05,Kf=.25,qf=.5,Jf=.42;function Yf(e){let t=(e.yawDeg??0)*Math.PI/180;return{c:v(t),s:y(t),hw:e.widthM/2,hl:e.lengthM/2}}function Xf(e,t,n,r){let i=n-e.x,a=r-e.z,o=Math.abs(i*t.c-a*t.s)-t.hw,s=Math.abs(i*t.s+a*t.c)-t.hl;return p(Math.max(0,o),Math.max(0,s))+Math.min(0,Math.max(o,s))}function Zf(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Qf(e){if(!e?.length)return null;for(let t of e)if(!t||!(t.widthM>2)||!(t.lengthM>2)||!Number.isFinite(t.x)||!Number.isFinite(t.z))throw Error(`paddy: a position, a width and a length over 2 m`);return{paddies:e,frames:e.map(Yf),floors:null}}function $f(e,t){let n=new Float64Array(e.paddies.length);e.paddies.forEach((r,i)=>{let a=e.frames[i],o=[];for(let e=-a.hl;e<=a.hl+1e-6;e+=2)for(let n=-a.hw;n<=a.hw+1e-6;n+=2)o.push(t(r.x+a.s*e+a.c*n,r.z+a.c*e-a.s*n));o.sort((e,t)=>e-t),n[i]=o[o.length>>1]}),e.floors=n}function ep(e,t,n,r){let i=e.floors;if(i===null)return r;let a=-1/0,o=0,s=0;for(let r=0;r<e.paddies.length;r++){let c=Xf(e.paddies[r],e.frames[r],t,n);if(c>=8.6)continue;if(c<=0)return i[r];if(c<2.3){let e=i[r]+.4*Zf(0,.3*Wf,c)*(1-Zf(Wf,2.3,c));e>a&&(a=e)}let l=1-Zf(Wf,8.6,c);l>o&&(o=l,s=i[r])}let c=o>0?r+(s-r)*o:r;return a>c?a:c}function tp(e){let t=e.floors;if(t===null)throw Error(`paddy: the floors are resolved before the water`);return e.paddies.map((n,r)=>{let i=e.frames[r];return{path:[[n.x-i.s*i.hl,n.z-i.c*i.hl],[n.x+i.s*i.hl,n.z+i.c*i.hl]],widthM:n.widthM,level:t[r]-Gf,ends:`square`,bankSlope:1,shelfM:.8,depthM:Kf,name:`paddy ${r}`}})}function np(e,t,n){let r=e.floors;if(r===null)return NaN;let i=2.3,a=NaN;for(let o=0;o<e.paddies.length;o++){let s=Xf(e.paddies[o],e.frames[o],t,n);s<i&&(i=s,a=r[o]-Gf)}return a}const rp=.6;function ip(e){let t=e.floors;return t===null?[]:e.paddies.map((n,r)=>{let i=e.frames[r];return{x:n.x,z:n.z,c:i.c,s:i.s,hw:i.hw+rp,hl:i.hl+rp,level:t[r]-Gf}})}function ap(e,t,n){for(let r=0;r<e.paddies.length;r++)if(Xf(e.paddies[r],e.frames[r],t,n)<2.1)return!0;return!1}function op(e,t,n){for(let r=0;r<e.paddies.length;r++)if(Xf(e.paddies[r],e.frames[r],t,n)<12.6)return!0;return!1}function sp(e,t,n,r){let i=e.floors;if(i===null)return null;for(let a=0;a<e.paddies.length;a++){let o=e.paddies[a],s=e.frames[a],c=t-o.x,l=n-o.z,u=c*s.c-l*s.s,d=c*s.s+l*s.c;if(Math.abs(u)>s.hw-.9||Math.abs(d)>s.hl-.9)continue;let f=(Math.round(u/qf+.5)-.5)*qf,p=(Math.round(d/Jf+.5)-.5)*Jf;return r.x=o.x+s.c*f+s.s*p,r.z=o.z-s.s*f+s.c*p,r.level=i[a]-Gf,r.depthM=Kf,r}return null}Object.freeze({colourM:25,alphaM:15,shallowAlpha:.35}),Object.freeze({turquoise:.6,deepBlue:.8,deepDarken:.5}),Object.freeze({slope:.08,lengthM:55,classicNormal:.6}),new i(-1,1,1,-1,0,1),Object.freeze({coast:Object.freeze({windSpeed:5,windDirDeg:200,fetchKm:24,swell:.3,swellDirDeg:200,amplitude:1,choppiness:.9,patches:[400,96,12],foam:.5,depthM:40,breakers:.8,caustics:.6,spread:.85}),lake:Object.freeze({windSpeed:3.4,windDirDeg:160,fetchKm:4,swell:0,swellDirDeg:160,amplitude:1,choppiness:.6,patches:[200,48,8],foam:.1,depthM:20,breakers:.25,caustics:.5,spread:.8}),river:Object.freeze({windSpeed:2.6,windDirDeg:120,fetchKm:2,swell:0,swellDirDeg:120,amplitude:1,choppiness:.4,patches:[120,30,6],foam:0,depthM:6,breakers:.1,caustics:.35,spread:.7}),marsh:Object.freeze({windSpeed:2.8,windDirDeg:140,fetchKm:2.5,swell:0,swellDirDeg:140,amplitude:1,choppiness:.4,patches:[140,32,6],foam:0,depthM:5,breakers:.1,caustics:.3,spread:.7})}),Object.freeze({terrainGpuMs:.8,tallGrassGpuMs:1,shorelineGpuMs:.2,cpuMs:.2,drawCalls:6,terrainSamplers:16,terrainDeclaredSamplers:10});const cp=[.052,.078,.03],lp=[.092,.16,.045],up=[.27,.22,.095],dp=(e,t=.85,n={})=>({kind:`meadow`,density:e,heightM:t,heightVar:.35,widthM:.05,base:cp,tip:lp,dry:up,waterBand:0,bank:1,reedMargin:0,windDir:[.8,.6],...n}),fp=(e,t=1.05)=>({kind:`steppe`,density:e,heightM:t,heightVar:.4,widthM:.045,base:[.17,.135,.06],tip:[.33,.27,.12],dry:[.36,.29,.13],waterBand:0,bank:1,reedMargin:0,windDir:[.92,.38]}),pp=(e,t=.95)=>({kind:`savanna`,density:e,heightM:t,heightVar:.45,widthM:.05,base:[.155,.13,.06],tip:[.3,.26,.13],dry:[.33,.27,.12],waterBand:0,bank:1,reedMargin:0,windDir:[.6,.8]}),mp=(e,t=1.6,n=.85,r=0)=>({kind:`reed`,density:e,heightM:t,heightVar:.3,widthM:.06,base:[.08,.095,.035],tip:[.16,.19,.07],dry:[.28,.24,.11],waterBand:n,bank:r,reedMargin:0,windDir:[.3,.95]}),hp=(e,t=.36)=>({kind:`tundra`,density:e,heightM:t,heightVar:.45,widthM:.028,base:[.13,.105,.055],tip:[.25,.2,.105],dry:[.27,.21,.11],waterBand:0,bank:1,reedMargin:0,windDir:[.95,.3]}),gp=(e,t=.38)=>({kind:`verge`,density:e,heightM:t,heightVar:.45,widthM:.06,base:[.055,.082,.025],tip:[.1,.16,.045],dry:[.25,.21,.1],waterBand:0,bank:1,reedMargin:0,windDir:[.7,.7]}),_p=(e,t=.8)=>({kind:`dune`,density:e,heightM:t,heightVar:.4,widthM:.04,base:[.1,.115,.05],tip:[.19,.22,.1],dry:[.3,.27,.14],waterBand:0,bank:1,reedMargin:0,windDir:[-.9,.44]}),vp=[.88,.94,.72],yp=[.7,.9,.58],bp=[1.05,.98,.86],xp=[.9,.93,.96],Sp={heightBlend:.6,midDetail:1,scree:0,glint:0,snowRipple:0,snowMacro:0,foldMoist:.7,foldAO:.5,foldCrest:.5,swashPeriodS:0,swashReachM:2.5,swashStrength:0,swashLines:0,lip:.8,verge:.8,rim:.7,rimTint:vp,midAlbedo:1,driftEdge:0,exposure:.9,climate:`vegetated`,bedIrregularity:1,patchwork:1,windRipple:1},Cp={...Sp,heightBlend:.3,foldMoist:.35,foldAO:.55,foldCrest:.35,lip:.25,verge:.5,rim:.5,rimTint:bp,midAlbedo:.7,exposure:.8,climate:`arid`,patchwork:.7},wp={...Sp,heightBlend:.5,glint:.9,snowRipple:.26,snowMacro:.6,foldMoist:0,foldAO:.6,foldCrest:.3,lip:.4,verge:.3,rim:.5,rimTint:xp,midAlbedo:.6,driftEdge:1,exposure:.7,climate:`snow`,patchwork:.6},Tp=[.9,.94,.86],Ep={...Sp,swashPeriodS:8.5,swashReachM:4.5,swashStrength:1.5,swashLines:1},Dp={...Sp,swashPeriodS:0,swashReachM:2.5,swashStrength:.6,swashLines:.4},Op=Object.freeze({verdant:{...Sp,scree:.25,grass:dp(1)},desert:{...Cp,grass:null},winter:{...wp,scree:.35,grass:hp(.35)},urban:{...Sp,scree:.15,grass:gp(.5)},coastal:{...Ep,swashReachM:6,scree:.2,grass:_p(.55)},autumn:{...Dp,scree:.3,grass:dp(1,.9,{base:[.135,.108,.042],tip:[.26,.21,.08],dry:[.3,.23,.08],reedMargin:.5})},steppe:{...Sp,foldMoist:.5,scree:.2,grass:fp(1.2)},railyard:{...Sp,scree:.15,grass:gp(.55),cinderYard:1},frontier:{...Sp,foldMoist:.55,scree:.3,grass:dp(.9,.85,{strawOnDry:!0})},fjord:{...Ep,swashPeriodS:9.5,swashReachM:4,swashStrength:1,scree:.4,grass:_p(.5)},delta:{...Dp,rimTint:yp,grass:mp(.75,1.6,.85,.5)},badlands:{...Cp,grass:null,foldAO:.68},monsoon:{...Dp,swashStrength:.5,swashReachM:3,scree:.3,rimTint:yp,swardSlope:1,thatch:1,grass:dp(.9,1,{base:[.042,.09,.022],tip:[.08,.18,.04],dry:[.22,.22,.09],reedMargin:.55})},alpine:{...wp,scree:.6,grass:hp(.3)},caldera:{...Sp,rimTint:Tp,scree:.3,windRipple:0,grass:dp(.9,.85,{base:[.03,.04,.014],tip:[.13,.17,.045],dry:[.26,.22,.09]})},foundry:{...Sp,scree:.15,grass:gp(.5)},ruinspires:{...Sp,scree:.2,grass:gp(.5)},blackglass:{...Sp,scree:.2,grass:gp(.4)},titan_gorge:{...Cp,grass:null},skybridge:{...Cp,swashPeriodS:0,swashReachM:2.5,swashStrength:.4,swashLines:.3,grass:null},polders:{...Dp,grass:mp(.7,1.5,.85,.7)},copper_mesa:{...Cp,patchwork:0,windRipple:0,foldMoist:.5,foldAO:.65,scree:.45,grass:null},airfield:{...Sp,grass:gp(.6,.45)},oasis:{...Cp,windRipple:.4,swashPeriodS:0,swashReachM:2.5,swashStrength:.5,swashLines:.3,grass:mp(.5,1.4,.85,.05)},whiteout:{...wp,scree:.3,grass:null},orchard:{...Sp,scree:.2,grass:dp(.9,.8)},longleaf:{...Sp,scree:.2,swardSlope:1,thatch:1,grass:{...pp(.5,.6),widthM:.022,base:[.12,.118,.062],tip:[.25,.24,.13],dry:[.31,.27,.14]}},mangrove:{...Ep,swashPeriodS:6.5,swashReachM:3,swashStrength:.9,rimTint:yp,grass:mp(.7,1.5,.85,.45)},saltwind:{...Ep,swashPeriodS:7.5,swashReachM:4.5,swashStrength:1.6,scree:.2,grass:{..._p(.5,.62),widthM:.032,base:[.125,.115,.062],tip:[.24,.22,.13],dry:[.3,.26,.15]}},reservoir:{...Dp,scree:.3,grass:dp(.8,.85,{reedMargin:.5})},mars:{...Cp,foldMoist:0,exposure:.5,grass:null},moon:{...Cp,foldMoist:0,exposure:0,windRipple:0,grass:null},cliffbridge:{...Sp,scree:.3,grass:dp(1)}}),kp=Object.freeze({...Sp,grass:null});function Ap(e,t){let n=jp((.799*e-.602*t)/2.6,(.602*e+.799*t)/2.6,23581)*.55+jp((.934*e+.358*t)/1.7,(-.358*e+.934*t)/1.7,11134)*.3+jp((.326*e-.946*t)/.9,(.946*e+.326*t)/.9,32049)*.15,r=Math.min(1,Math.max(0,(n-.6)/.12));return r*r*(3-2*r)}function jp(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>{let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^n;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967295},u=l(r,i)+(l(r+1,i)-l(r,i))*s;return u+(l(r,i+1)+(l(r+1,i+1)-l(r,i+1))*s-u)*c}function Mp(e){return Op[e??``]??kp}const Np=Object.freeze({margin:0,ditch:1,bund:2,wall:3}),Pp=Object.freeze({pasture:0,wheat:1,barley:2,green:3,plough:4,stubble:5,sunflower:6,rowCrop:7,paddyWater:8,paddyGreen:9,paddyRipe:10,terraRossa:11,vineyard:12,hay:13,jute:14,slag:15,ballast:16,ruderal:17,hardstanding:18,gravel:19}),Fp=Object.freeze({0:[.092,.16,.045],1:[.3,.22,.075],2:[.33,.28,.12],3:[.085,.148,.04],4:[.05,.042,.034],5:[.3,.25,.13],6:[.045,.1,.025],7:[.05,.105,.03],8:[.04,.046,.04],9:[.085,.165,.036],10:[.26,.22,.085],11:[.16,.1,.075],12:[.06,.115,.035],13:[.17,.2,.085],14:[.045,.12,.032],15:[.075,.072,.07],16:[.16,.155,.15],17:[.2,.19,.1],18:[.095,.094,.092],19:[.15,.14,.122]}),Ip=Object.freeze({0:{sward:!0,height:1,keep:-1},1:{sward:!0,height:1.1,keep:.75},2:{sward:!0,height:1,keep:.75},3:{sward:!0,height:.75,keep:.65},4:{sward:!1,height:0,keep:0},5:{sward:!0,height:.24,keep:.55},6:{sward:!0,height:1.6,keep:.7},7:{sward:!1,height:0,keep:0},8:{sward:!1,height:0,keep:0},9:{sward:!0,height:.6,keep:.8},10:{sward:!0,height:.75,keep:.75},11:{sward:!0,height:.5,keep:.12,weed:!0},12:{sward:!0,height:.35,keep:.35,weed:!0},13:{sward:!0,height:.3,keep:.8},14:{sward:!0,height:1.9,keep:.85},15:{sward:!1,height:0,keep:0},16:{sward:!0,height:.4,keep:.12,weed:!0},17:{sward:!0,height:.85,keep:.6},18:{sward:!0,height:.35,keep:.05,weed:!0},19:{sward:!0,height:.4,keep:.035,weed:!0}}),Lp=Object.freeze({steppe:[[0,.16],[1,.27],[2,.11],[3,.14],[4,.15],[5,.11],[6,.06]],bocage:[[0,.5],[1,.12],[2,.06],[3,.12],[4,.12],[5,.08],[6,0]],temperate:[[0,.3],[1,.19],[2,.12],[3,.14],[4,.13],[5,.08],[6,.04]],polder:[[0,.4],[1,.18],[7,.16],[3,.1],[4,.08],[5,.08],[13,0]],upland:[[0,.5],[13,.2],[3,.08],[1,.07],[4,.07],[5,.08],[2,0]],strip:[[0,.16],[1,.2],[2,.12],[3,.14],[4,.14],[7,.12],[5,.12]],podhale:[[4,.08],[5,.4],[13,.4],[2,.12]],paddy:[[9,.38],[8,.22],[14,.15],[10,.1],[4,.07],[0,.08],[7,0]],terrace:[[9,.44],[8,.2],[10,.1],[7,.1],[0,.16],[4,0],[5,0]],terraceSummer:[[9,.48],[8,.1],[10,.1],[7,.12],[0,.12],[5,.08]],terraceDry:[[9,.52],[10,.12],[7,.14],[0,.14],[5,.08]],bare:[[31,1]],karst:[[11,.2],[12,.18],[0,.46],[5,.08],[1,.08],[13,0],[4,0]],brownfield:[[17,.4],[15,.22],[16,.18],[0,.12],[4,.08],[5,0],[3,0]],coalfield:[[0,.26],[17,.22],[4,.14],[5,.14],[1,.12],[3,.06],[15,.06]],cityfloor:[[18,.62],[16,.16],[17,.22]],citycourt:[[0,.34],[17,.28],[7,.2],[4,.08],[16,.1]],cityslope:[[7,.28],[12,.22],[13,.2],[0,.2],[4,.1]],cemetery:[[13,1]],park:[[0,.75],[13,.25]],worksfloor:[[15,.64],[19,.36]],furnace:[[15,1]],sidings:[[16,.8],[15,.2]],court:[[19,.8],[18,.12],[16,.08]],cinder:[[15,.74],[19,.22],[17,.04]],secano:[[1,.28],[2,.16],[5,.22],[4,.14],[17,.1],[12,.06],[6,.04]],tselina:[[1,.3],[5,.32],[4,.18],[2,.08],[13,.06],[17,.06]]}),Rp=Object.freeze({steppe:`margin`,bocage:`margin`,temperate:`margin`,upland:`margin`,strip:`margin`,podhale:`margin`,polder:`ditch`,paddy:`bund`,terrace:`bund`,karst:`wall`,brownfield:`margin`,coalfield:`margin`,cityfloor:`margin`,citycourt:`margin`,cityslope:`margin`,cemetery:`margin`,park:`margin`,worksfloor:`margin`,furnace:`margin`,sidings:`margin`,court:`margin`,cinder:`margin`,secano:`margin`,terraceDry:`bund`,terraceSummer:`bund`,bare:`margin`,tselina:`margin`});function zp(e){let t=Lp[e],n=0;for(let[,e]of t)n+=e;let r=[],i=0;for(let e=0;e<6;e++)i+=(t[e]?.[1]??0)/n,r.push(i);return r}function Bp(e){let t=Lp[e],n=e=>(t[e]?.[0]??t[t.length-1][0])&31;return[n(0)+32*n(1)+1024*n(2)+32768*n(3),n(4)+32*n(5)+1024*n(6)]}const Vp=Object.freeze({verdant:{strength:1,heading:.32,blockU:230,blockV:150,maxSplit:3,marginM:2.2,trackShare:.55,hedgeShare:.3,warpM:26,region:`steppe`,salt:17},coastal:{strength:1,heading:-.48,blockU:120,blockV:92,maxSplit:2,marginM:2.6,trackShare:.22,hedgeShare:.75,warpM:30,region:`bocage`,salt:29},frontier:{strength:1,heading:.95,blockU:200,blockV:45,maxSplit:4,marginM:2.4,trackShare:.5,hedgeShare:.55,warpM:18,region:`strip`,salt:41,meadow:{ax:-512,az:34,bx:512,bz:-34,halfWidthM:60}},polders:{strength:1,heading:-.25,blockU:260,blockV:64,maxSplit:3,marginM:2,trackShare:.85,hedgeShare:.3,warpM:0,region:`polder`,salt:53},reservoir:{strength:1,heading:.14,blockU:140,blockV:95,maxSplit:2,marginM:2.4,trackShare:.3,hedgeShare:.65,warpM:28,region:`upland`,salt:61},urban:{strength:1,heading:1.62,blockU:200,blockV:84,maxSplit:4,marginM:1.2,trackShare:.5,hedgeShare:.15,warpM:18,region:`strip`,salt:67},delta:{strength:1,heading:1.05,blockU:80,blockV:52,maxSplit:3,marginM:.7,trackShare:.12,hedgeShare:.12,warpM:12,region:`paddy`,salt:71},saltwind:{strength:1,heading:1.19,blockU:64,blockV:46,maxSplit:2,marginM:1.2,trackShare:.15,hedgeShare:.05,warpM:16,region:`karst`,salt:79},caldera:{strength:1,heading:.18,blockU:60,blockV:28,maxSplit:2,marginM:.8,trackShare:.22,hedgeShare:.14,warpM:10,region:`terrace`,salt:103,zones:[...[[-112.5,172,101.3],[-77.8,165,-78.7],[-92.6,181.8,11.3],[-96.5,162.7,101.3],[-43.5,107.5,100.3],[-8.8,101.2,-79.7],[-28.7,91.1,10.3],[-25.2,110.3,-79.7],[37.4,165.7,70.3],[70.7,177.6,-109.7],[49.4,184.3,-19.7],[55.9,166,70.3],[115.7,141.8,72.2],[149.3,152.6,-107.8],[130.5,152.9,-107.8],[-68.6,-109,66.8],[-36.2,-95,-113.2],[-47.2,-114.5,-23.2],[-54.9,-96.5,-113.2],[23.1,-53.8,98.1],[58,-58.8,-81.9],[39.5,-62.2,98.1],[126.9,-133.7,124.8],[155.9,-153.9,-55.2],[133.6,-154.8,34.8],[144.7,-138.8,-55.2],[-120,195,180],[30,105,0],[98,-125,-30],[-365,150,90],[-385,45,90],[-395,150,0],[-40,175,20],[100,-40,-20],[-378,100,0]].map(([e,t,n])=>({region:`bare`,box:{x:e,z:t,w:26,l:26,yawDeg:n},cut:!0})),{region:`terraceDry`,disc:{x:-302,z:-380,r:80}},{region:`terraceDry`,disc:{x:22,z:388,r:80}},{region:`terraceSummer`,rect:{x0:-1e6,x1:1e6,z0:-1e6,z1:1e6}}]},foundry:{strength:1,heading:0,blockU:96,blockV:64,maxSplit:3,marginM:.8,trackShare:.45,hedgeShare:.35,warpM:18,region:`brownfield`,salt:89,urban:!0,works:!0,zones:[...[[-74,-29],[-20.6,58.2],[-20.9,232.9],[-278.2,116.4],[20.2,-202.2],[117,-105]].map(([e,t])=>({region:`furnace`,disc:{x:e,z:t,r:28},cut:!0})),...[[-87.6,-22.7],[-60.4,-35.3]].map(([e,t])=>({region:`furnace`,disc:{x:e,z:t,r:22},cut:!0})),...[[40,-235,235],[49,-235,235],[58,-205,210],[67,-175,185],[76,-150,160],[-66,-235,-85],[-66,15,235],[-57,-190,-80],[-57,10,200]].map(([e,t,n])=>({region:`sidings`,rect:{x0:e-4.5,x1:e+4.5,z0:t-3,z1:n+3},cut:!0})),{region:`sidings`,rect:{x0:81.5,x1:93.5,z0:-55.5,z1:-6.5},cut:!0},{region:`court`,box:{x:0,z:-72,w:74,l:74,yawDeg:56},cut:!0},{region:`court`,box:{x:-258,z:50,w:80,l:80,yawDeg:0},cut:!0},{region:`court`,box:{x:200,z:-176,w:80,l:80,yawDeg:104},cut:!0},{region:`court`,rect:{x0:82,x1:176,z0:-162,z1:-87},cut:!0},{region:`court`,rect:{x0:71,x1:163,z0:-123,z1:-70},cut:!0},...[0,-258,258].map(e=>({region:`cinder`,rect:{x0:e-14,x1:e+14,z0:-290,z1:290},cut:!0})),...[0,-260,262].map(e=>({region:`cinder`,rect:{x0:-290,x1:290,z0:e-14,z1:e+14},cut:!0})),...[[[-258,-225],[-120,-126],[48,-12],[220,112],[258,136]],[[-258,211],[-248,206],[-94,118],[72,26],[232,-86],[258,-108]],[[-258,-189],[-190,-210],[-42,-196],[104,-158],[248,-194],[258,-203]]].map(e=>({region:`cinder`,line:{points:e,w:14},cut:!0})),{region:`worksfloor`,rect:{x0:-290,x1:290,z0:-290,z1:290}},{region:`brownfield`,rect:{x0:-1e6,x1:1e6,z0:-1e6,z1:1e6}}]},railyard:{strength:.65,heading:.066,blockU:84,blockV:52,maxSplit:3,marginM:1.5,trackShare:.3,hedgeShare:.3,warpM:14,region:`coalfield`,salt:97},airfield:{strength:.85,heading:.08,blockU:120,blockV:64,maxSplit:3,marginM:1.8,trackShare:.35,hedgeShare:.12,warpM:14,region:`upland`,salt:211},steppe:{strength:.64,heading:1.457,blockU:620,blockV:104,maxSplit:2,marginM:1.8,trackShare:.35,hedgeShare:.18,warpM:12,region:`tselina`,salt:103},ruinspires:{strength:1,heading:0,blockU:48,blockV:24,maxSplit:3,marginM:1,trackShare:.25,hedgeShare:0,warpM:6,region:`citycourt`,salt:107,urban:!0,zones:[{region:`cemetery`,rect:{x0:-200,x1:-140,z0:-284,z1:-240},mirror:!0,trackShare:.5,hedgeShare:0},{region:`park`,disc:{x:-200,z:230,r:52},mirror:!0,trackShare:.45,hedgeShare:0},{region:`park`,disc:{x:170,z:250,r:46},mirror:!0,trackShare:.45,hedgeShare:0},{region:`cityfloor`,band:{zMin:0,zMax:70,xMin:-330,xMax:330},trackShare:0,hedgeShare:0},{region:`citycourt`,band:{zMin:70,zMax:185,xMin:-360,xMax:360},trackShare:.25,hedgeShare:0},{region:`cityslope`,band:{zMin:185,zMax:300,xMin:-360,xMax:360},trackShare:.4,hedgeShare:0}]},cliffbridge:{strength:1,heading:1.571,blockU:170,blockV:110,maxSplit:3,marginM:2,trackShare:.4,hedgeShare:.05,warpM:20,region:`secano`,salt:103}});function Hp(e){return Vp[e??``]??null}function Up(e){if(!e||!(e.strength>0))return{landA:[0,0,200,150],landB:[1,2,0,0],landC:[0,0,1,1],landD:[1,1,1,1],landE:[0,0,0,0]};let t=zp(e.region),n=Bp(e.region);return{landA:[Math.min(1,e.strength),e.heading,Math.max(40,e.blockU),Math.max(24,e.blockV)],landB:[Math.max(1,Math.min(4,Math.round(e.maxSplit))),Math.max(.5,e.marginM),Math.min(1,Math.max(0,e.trackShare)),Math.min(1,Math.max(0,e.hedgeShare))],landC:[Math.max(0,e.warpM),e.salt>>>0,t[4],t[5]],landD:[t[0],t[1],t[2],t[3]],landE:[n[0],n[1],Np[Rp[e.region]],e.urban?e.works?2:1:0]}}const Wp=e=>e>>>0;function Gp(e){return e=Wp(e^e>>>16),e=Wp(Math.imul(e,2146121005)),e=Wp(e^e>>>15),e=Wp(Math.imul(e,2221713035)),e=Wp(e^e>>>16),e}function Kp(e,t,n){return(Gp(Wp(Math.imul(Wp(e+4096),2654435761)^Gp(Wp(Wp(t+4096)^Wp(Math.imul(n>>>0,2246822507))))))>>>8)/16777216}function qp(){return{active:0,crop:0,edgeM:1e9,endM:1e9,sU:1e9,sV:1e9,split:1,alongU:1,marginM:0,track:0,hedge:0,rowX:1,rowZ:0,jitter:0,id:0,boundary:0,tintR:0,tintG:0,tintB:0,sward:1,cropHeight:1,cropKeep:-1,weed:0,urban:0,works:0}}function Jp(e,t){return y(e*.00523+t*.00311+1.3)+.5*y(e*-.00197+t*.00877+4.1)}function Yp(e,t){return y(e*.00409-t*.00587+2.7)+.5*y(e*.00913+t*.00241+.6)}function Xp(e,t){for(let n=0;n<6;n++)if(t<e[n])return n;return 6}function Zp(e){let t=zp(e),n=Bp(e),r=/* @__PURE__ */ new Float64Array(6);for(let e=0;e<6;e++)r[e]=Math.fround(t[e]);let i=/* @__PURE__ */ new Uint8Array(7);for(let e=0;e<7;e++)i[e]=Math.fround(e<4?n[0]:n[1])>>(e<4?e:e-4)*5&31;return{cum:r,kinds:i}}function Qp(e,t,n){let r=(t,n)=>{if(e.band)return Math.abs(n)>=e.band.zMin&&Math.abs(n)<e.band.zMax&&t>=e.band.xMin&&t<e.band.xMax;if(e.rect)return t>=e.rect.x0&&t<e.rect.x1&&n>=e.rect.z0&&n<e.rect.z1;if(e.disc)return(t-e.disc.x)**2+(n-e.disc.z)**2<e.disc.r*e.disc.r;if(e.box){let r=e.box.yawDeg*Math.PI/180,i=v(r),a=y(r),o=t-e.box.x,s=n-e.box.z;return Math.abs(o*i-s*a)<e.box.w*.5&&Math.abs(o*a+s*i)<e.box.l*.5}if(e.line){let r=e.line.points,i=e.line.w*e.line.w;for(let e=0;e+1<r.length;e++){let[a,o]=r[e],[s,c]=r[e+1],l=s-a,u=c-o,d=Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/(l*l+u*u)));if((t-a-d*l)**2+(n-o-d*u)**2<i)return!0}}return!1};return r(t,n)||!!e.mirror&&r(-t,-n)}const $p=/* @__PURE__ */ new WeakMap;function em(e){let t=$p.get(e);if(t)return t;let n=Up(e),r=/* @__PURE__ */ new Float64Array(6);[...n.landD,n.landC[2],n.landC[3]].forEach((e,t)=>{r[t]=Math.fround(e)});let i=/* @__PURE__ */ new Uint8Array(7);for(let e=0;e<7;e++)i[e]=(e<4?n.landE[0]:n.landE[1])>>(e<4?e:e-4)*5&31;return t={ch:v(n.landA[1]),sh:y(n.landA[1]),blockU:n.landA[2],blockV:n.landA[3],maxSplit:n.landB[0],marginM:n.landB[1],trackShare:n.landB[2],hedgeShare:n.landB[3],warpM:n.landC[0],salt:n.landC[1],cum:r,kinds:i,boundary:n.landE[2],urban:+(n.landE[3]>.5),works:+(n.landE[3]>1.5),zones:e.zones?.length?e.zones.map(t=>({zone:t,...Zp(t.region),trackShare:Math.min(1,Math.max(0,t.trackShare??e.trackShare)),hedgeShare:Math.min(1,Math.max(0,t.hedgeShare??e.hedgeShare))})):null},$p.set(e,t),t}function tm(e,t,n,r){if(r.active=0,r.crop=0,r.edgeM=1e9,r.endM=1e9,r.sU=1e9,r.sV=1e9,r.split=1,r.alongU=1,r.marginM=0,r.track=0,r.hedge=0,r.rowX=1,r.rowZ=0,r.jitter=0,r.id=0,r.boundary=0,r.tintR=0,r.tintG=0,r.tintB=0,r.sward=1,r.cropHeight=1,r.cropKeep=-1,r.weed=0,r.urban=0,r.works=0,r.laneQ=1e9,!e||!(e.strength>0))return r;let{ch:i,sh:a,blockU:o,blockV:s,maxSplit:c,marginM:l,warpM:u,salt:d,boundary:f,urban:m,works:h,zones:g}=em(e),{trackShare:_,hedgeShare:b,cum:x,kinds:S}=em(e),C=t+Jp(t,n)*u,w=n+Yp(t,n)*u,T=i*C+a*w,E=-a*C+i*w,D=Math.floor(E/s),O=Kp(D,7,d)*o,k=T+O,A=Math.floor(k/o),j=k-A*o,M=E-D*s,N=1+Math.min(c-1,Math.floor(Kp(D,A,d+13)*c)),P=Kp(D,A,d+17)<.5,F,I,L,R,ee,te,z,B;if(P){let e=o/N;F=Math.min(N-1,Math.floor(j/e)),I=j-F*e,L=e-I,ee=Math.min(I,L),te=Math.min(M,s-M),z=I<=L?I:-L,B=M<=s-M?M:M-s,R=e>s}else{let e=s/N;F=Math.min(N-1,Math.floor(M/e)),I=M-F*e,L=e-I,te=Math.min(I,L),ee=Math.min(j,o-j),B=I<=L?I:-L,z=j<=o-j?j:j-o,R=o>e}let V=D,H=A*8+F;if(g){let e=(P?o:s)/N,c=P?A*o+(F+.5)*e-O:A*o+o*.5-O,l=P?D*s+s*.5:D*s+(F+.5)*e,u=i*c-a*l,d=a*c+i*l,f=null;for(let e of g)if(e.zone.cut?Qp(e.zone,t,n):Qp(e.zone,u,d)){f=e;break}if(!f)return r;x=f.cum,S=f.kinds,_=f.trackShare,b=f.hedgeShare}let ne=S[Xp(x,Kp(V,H,d+23))];if(ne===31)return r;let re=Wp(Math.imul(V+4096,65537)^H+4096)%1000003;ne===Pp.paddyWater&&e.floodIds&&!e.floodIds.has(re)&&(ne=Pp.paddyGreen);let ie=e.meadow;if(ie){let e=(P?o:s)/N,t=(P?A*o+(F+.5)*e:(A+.5)*o)-O,n=P?(D+.5)*s:D*s+(F+.5)*e,r=i*t-a*n,c=a*t+i*n,l=ie.bx-ie.ax,u=ie.bz-ie.az,f=l*l+u*u,m=f>0?Math.max(0,Math.min(1,((r-ie.ax)*l+(c-ie.az)*u)/f)):0;p(r-ie.ax-l*m,c-ie.az-u*m)<ie.halfWidthM&&(ne=Kp(V,H,d+53)<.6?Pp.hay:Pp.pasture)}let U=Kp(M<s*.5?D:D+1,Math.floor(T/120),d+31)<_,ae=Math.min(M,s-M);if(r.track=U?1-am(1.6,2.6,ae):0,U&&ae<2.6){let e=i*t+a*n,o=B-nm(e),s=o<0?-1:1;r.laneQ=(Math.abs(o)-rm(e,s))/im(e,s)}let oe=Kp(D,A*8+(P?F:7),d+37)<b,se=P?Math.min(ee,Math.min(j,o-j)):Math.min(j,o-j);r.hedge=oe?1-am(1.2,2.4,se):0,r.active=1,r.urban=m,r.works=h,r.crop=ne,r.edgeM=Math.min(ee,te),r.endM=R?ee:te,r.sU=z,r.sV=B,r.split=N,r.alongU=+!!P;let ce=R?i:-a,W=R?a:i,le=(Kp(V,H,d+41)-.5)*.7,ue=v(le),de=y(le);r.rowX=ce*ue-W*de,r.rowZ=ce*de+W*ue,r.jitter=Kp(V,H,d+29),r.marginM=f>2.5?1.2:f>1.5?.7:l*(.7+.6*r.jitter),r.boundary=f;let G=Fp[ne],fe=Ip[ne];return r.tintR=G[0],r.tintG=G[1],r.tintB=G[2],r.sward=+!!fe.sward,r.cropHeight=fe.height,r.cropKeep=fe.keep,r.weed=+!!fe.weed,r.id=re,r}function nm(e){return .3*y(e*.105+.7)+.18*y(e*.043+2.3)}function rm(e,t){return .85+.11*(.5*y(e*.53+t*1.9)+.32*y(e*1.37+t*.7+1.1)+.18*y(e*3.11+t*2.3+.4))+.025*y(e*7.9+t*3.1)}function im(e,t){return .24*(1+.32*y(e*.37+t*2.6+.4)+.16*y(e*1.13+t*1.3+2))}function am(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function om(e,t,n,r=5,i=.35){let a={...e,floodIds:null},o=qp(),s=/* @__PURE__ */ new Map;for(let e=-n+r/2;e<n;e+=r)for(let i=-n+r/2;i<n;i+=r){if(tm(a,i,e,o),!o.active||o.crop!==Pp.paddyWater||o.edgeM<o.marginM+.5)continue;let n=s.get(o.id);n||s.set(o.id,n=[]),n.push(t(i,e))}let c=/* @__PURE__ */ new Set;for(let[e,t]of s)t.length<8||(t.sort((e,t)=>e-t),t[Math.floor(t.length*.9)]-t[Math.floor(t.length*.1)]<=i&&c.add(e));return c}function sm(e){return[e.region,...(e.zones??[]).map(e=>e.region)].some(e=>(Lp[e]??[]).some(([e])=>e===Pp.paddyWater))}function cm(e,t,n){if(!e||!(e.strength>0)||!sm(e))return e;let r=null,i={...e};return Object.defineProperty(i,"floodIds",{enumerable:!0,get:()=>r??=om(e,t,n)}),i}Object.freeze({franconian:Object.freeze({id:`franconian`,kerb:{width:.25,face:.12,unit:[1,1.4],hex:10986910},pavement:{course:.5,length:[.75,1],hex:9866104,tone:.09,joint:5919302},gutter:{rows:3,width:.45,dish:.02,hex:7236710},bands:{granite:9407621,basalt:4868422,sett:9341570,bay:10196879},edging:{kerb:{width:.25,face:.15,hex:10986910},wall:{width:.3,height:.25,hex:10917504,coping:.03},pier:{size:.4,height:.9,hex:10521712},railing:{kind:`fenceiron`,pitch:2.4,scale:.96}},path:{hex:12101768,edgeHex:9078398,worn:10127976},lawn:{bare:8022602,greens:[5204530,6125624,6715964,5599290]},flowers:[12069418,15262940,13119546,15921126],hedge:2902564,grate:{iron:2763304,frame:8354933},steps:12099708}),sarajevo:Object.freeze({id:`sarajevo`,kerb:{width:.18,face:.15,unit:[1,1],hex:10263188},pavement:{course:.4,length:[.4,.4],hex:9341828,tone:.08,joint:5591628,step:2,maxCourses:2},gutter:{rows:1,width:.3,dish:.015,hex:7302504},bands:{granite:9078656,basalt:4999751,sett:8288882,bay:10131086},edging:{kerb:{width:.15,face:.25,hex:10263188},wall:{width:.25,height:.45,hex:9078656,coping:.02},pier:{size:.35,height:.6,hex:9078656},railing:null},path:{hex:8157812,edgeHex:9341828,worn:7236192},lawn:{bare:7234120,greens:[5202480,5793850,6188604,5596730]},flowers:[12077626,10107442,13148224,14735560],hedge:3426346,grate:{iron:2894890,frame:9078656},steps:10131343}),andalusian:Object.freeze({id:`andalusian`,kerb:{width:.2,face:.12,unit:[.8,1.2],hex:11052186},pavement:{course:.2,length:[.2,.2],hex:10130826,tone:.06,joint:6973022,step:1.5,maxCourses:2},gutter:{rows:2,width:.3,dish:.03,hex:9077360},bands:{granite:10131084,basalt:5920076,sett:11905423,bay:13155490},edging:{kerb:{width:.2,face:.18,hex:11576458},wall:{width:.35,height:.45,hex:15262420,coping:.04},pier:{size:.45,height:.9,hex:15262420},railing:null},path:{hex:13153420,edgeHex:11051152,worn:11573872},lawn:{bare:10126432,greens:[6187572,6713402,7371328,6451256]},flowers:[13119568,15231530,15921126,10498154],hedge:3033638,grate:{iron:2500132,frame:11052186},steps:13155490}),shanghai:Object.freeze({id:`shanghai`,kerb:{width:.3,face:.15,unit:[1,1.5],hex:9078655},pavement:{course:.6,length:[.6,.9],hex:10130312,tone:.11,joint:4867648,step:2,maxCourses:2},gutter:{rows:1,width:.35,dish:.02,hex:6973538},bands:{granite:9407621,basalt:4868422,sett:8025710,bay:9341570},edging:{kerb:{width:.25,face:.15,hex:10131343},wall:{width:.3,height:.35,hex:9067080,coping:.03},pier:{size:.4,height:1,hex:9067080},railing:{kind:`fenceiron`,pitch:2.4,scale:.9}},path:{hex:11049080,edgeHex:9078398,worn:9338464},lawn:{bare:6970948,greens:[4874800,5400634,5926458,5269050]},flowers:[14204992,15262940,13119546,15921126],hedge:2769954,grate:{iron:2763304,frame:9407621},steps:10131086}),polder:Object.freeze({id:`polder`,kerb:{width:.12,face:.05,unit:[.21,.21],hex:5913136},pavement:{course:.3,length:[.4,.6],hex:7226936,tone:.12,joint:4075561,step:1,maxCourses:3},gutter:{rows:2,width:.25,dish:.02,hex:4863534},bands:{granite:6974574,basalt:4079164,sett:7358520,bay:9068104},edging:{kerb:{width:.12,face:.08,hex:6185058},wall:{width:.22,height:.3,hex:7226422,coping:.02},pier:{size:.35,height:.8,hex:7226422},railing:null},path:{hex:8016450,edgeHex:5585454,worn:6965820},lawn:{bare:6969920,greens:[5595962,5990717,6385728,5793339]},flowers:[7228034,10505772,12884532,14077372],hedge:2902564,grate:{iron:2763304,frame:6974574},steps:6974574}),lorrain:Object.freeze({id:`lorrain`,kerb:{width:.22,face:.14,unit:[.8,1.2],hex:12099704},pavement:{course:.4,length:[.5,.8],hex:10261124,tone:.07,joint:6182990,step:1,maxCourses:3},gutter:{rows:2,width:.32,dish:.025,hex:7235678},bands:{granite:9735294,basalt:4999750,sett:9208950,bay:10787464},edging:{kerb:{width:.22,face:.15,hex:12099704},wall:{width:.32,height:.38,hex:12362868,coping:.04},pier:{size:.45,height:.95,hex:12362868},railing:{kind:`fenceiron`,pitch:2.4,scale:.88}},path:{hex:12365974,edgeHex:10129536,worn:10391148},lawn:{bare:8022600,greens:[6187572,6713402,7238720,5924916]},flowers:[13122090,15259824,14187050,9058922],hedge:3033638,grate:{iron:2763304,frame:11049594},steps:12625526}),bengal:Object.freeze({id:`bengal`,kerb:{width:.12,face:.08,unit:[.24,.24],hex:10111538},pavement:{course:.115,length:[.24,.24],hex:10113080,tone:.1,joint:6969928,step:1,maxCourses:3},gutter:{rows:1,width:.25,dish:.02,hex:6965816},bands:{granite:9077880,basalt:4868164,sett:10113080,bay:11037258},edging:{kerb:{width:.12,face:.15,hex:10111538},wall:{width:.25,height:.45,hex:15130834,coping:.03},pier:{size:.3,height:.6,hex:15130834},railing:null},path:{hex:9073752,edgeHex:10113080,worn:8021064},lawn:{bare:8022602,greens:[5208622,5932084,6456890,5668918]},flowers:[15235626,14204992,13118010,15921126],hedge:3037734,grate:{iron:2763304,frame:9077880},steps:15130834}),wadirum:Object.freeze({id:`wadirum`,kerb:{width:.15,face:.18,unit:[.5,.5],hex:14209732},pavement:{course:.2,length:[.2,.2],hex:13150338,tone:.06,joint:10126438,step:1,maxCourses:3},gutter:{rows:1,width:.3,dish:.02,hex:11047024},bands:{granite:12629148,basalt:6969930,sett:12098164,bay:13680800},edging:{kerb:{width:.15,face:.2,hex:14209732},wall:{width:.2,height:.5,hex:14207144,coping:.02},pier:{size:.3,height:.6,hex:14207144},railing:null},path:{hex:13936756,edgeHex:13152400,worn:12621928},lawn:{bare:13146730,greens:[9079370,8028736,9342032,8553534]},flowers:[14174858,15259840,13122106,15245360],hedge:4872750,grate:{iron:3815992,frame:13155492},steps:13681834})});const lm={x0:-92.4,x1:-8.7,z0:-40.3,z1:40.2},um={x0:-83.4,x1:-59,z0:9.5,z1:31},dm={x0:-83.4,x1:-59,z0:-31,z1:-9.5},fm={x0:-40,x1:-21.5,z0:11,z1:38.5},pm=-30.75,mm=24.75,hm=-71.2,gm=20.25,_m=-19.8,vm={x:-62.5,z:-19.8},ym=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2);function bm(e,t,n,r=2.2){return e===`n`?[[n-r,t.z1+.25],[n+r,t.z1+.25]]:e===`s`?[[n-r,t.z0-.25],[n+r,t.z0-.25]]:e===`e`?[[t.x1+.25,n-r],[t.x1+.25,n+r]]:[[t.x0-.25,n-r],[t.x0-.25,n+r]]}const xm=[...bm(`n`,um,hm),...bm(`s`,um,hm),...bm(`e`,um,gm),...bm(`w`,um,gm),...bm(`n`,dm,hm),...bm(`s`,dm,hm),...bm(`w`,dm,_m),[dm.x1+.25,-23.400000000000002],[dm.x1+.25,-16.2]].map(([e,t])=>({kind:`poller`,x:+e.toFixed(2),z:+t.toFixed(2),yawDeg:0})),Sm=2.5,Cm=[{x0:-58.5,x1:-54.1,z0:lm.z0-Sm,z1:-4.1},{x0:-45.9,x1:-41.5,z0:lm.z0-Sm,z1:-4.1},{x0:-58.5,x1:-54.1,z0:4.1,z1:lm.z1+Sm},{x0:-45.9,x1:-41.5,z0:4.1,z1:lm.z1+Sm},{x0:lm.x0-Sm,x1:-58.5,z0:-9,z1:-4.1},{x0:lm.x0-Sm,x1:-58.5,z0:4.1,z1:9},{x0:-41.5,x1:lm.x1+Sm,z0:-9,z1:-4.1},{x0:-41.5,x1:lm.x1+Sm,z0:4.1,z1:9}],wm=[-79.9,-67.5],Tm={mapId:`urban`,style:`franconian`,streetParking:[{kind:`sedan`,x:-53.18,z:-52.87,yawDeg:5},{kind:`wagon`,x:-53.71,z:-60.85,yawDeg:3.5},{kind:`wagon`,x:-54.25,z:-68.84,yawDeg:2.9},{kind:`pickup`,x:16.25,z:-12.03,yawDeg:-84.8},{kind:`sedan`,x:18,z:-24.79,yawDeg:4.1},{kind:`sedan`,x:17.35,z:-38,yawDeg:-.8},{kind:`wagon`,x:17.35,z:-46,yawDeg:.9},{kind:`sedan`,x:17.35,z:-54,yawDeg:-.4},{kind:`wagon`,x:-51.89,z:66.57,yawDeg:.7},{kind:`sedan`,x:-7.3,z:66.64,yawDeg:-72.4},{kind:`sedan`,x:-19.52,z:69.99,yawDeg:-80.9}],overlay:{hedgehogsAtApproaches:!0,monumentKind:`memorialcolumn`},pathways:{classes:{0:`main`,1:`main`,6:`gasse`,7:`gasse`,8:`gasse`,9:`gasse`,10:`gasse`,11:`gasse`,12:`gasse`,13:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:3,maxWalkM:3.3,openWalkM:2,cornerDepthM:5,lane:{face:.08,maxWalkM:2.8,openWalkM:1.4},exclude:[lm],gates:[{x:-51.839,z:100.564,halfWidth:4.1,yawDeg:2},{x:-48.339,z:-101.256,halfWidth:4.1,yawDeg:184}],inside:[[[-262,22],[-226,18],[-216,50],[-188,80],[-150,96],[-104,104],[-64,101],[-36,100],[0,94],[34,80],[58,56],[68,22],[68,-26],[58,-64],[34,-90],[-2,-104],[-38,-102],[-66,-100],[-104,-104],[-156,-98],[-196,-76],[-218,-44],[-226,-12],[-262,-14]]],mouths:[[lm.x0,0],[lm.x1,0],[-50,lm.z1],[-50,lm.z0]]},areas:[{id:`friedensplatz`,room:lm,paved:{x0:-96,x1:-6,z0:-47.5,z1:41.5},rinnen:[{from:[lm.x0,-3.8],to:[-59.4,-3.8]},{from:[lm.x0,3.8],to:[-59.4,3.8]},{from:[-40.6,-3.8],to:[lm.x1,-3.8]},{from:[-40.6,3.8],to:[lm.x1,3.8]},{from:[-53.8,lm.z0],to:[-53.8,-9.6]},{from:[-46.2,lm.z0],to:[-46.2,-9.6]},{from:[-53.8,9.6],to:[-53.8,lm.z1]},{from:[-46.2,9.6],to:[-46.2,lm.z1]}],vetoExempt:[`lamp`],keepOuts:[{x0:-116,x1:-92.4,z0:19,z1:48},{x0:-8.7,x1:0,z0:6,z1:36}],clears:[{rect:{x0:-100,x1:0,z0:-56,z1:56},kinds:[`servicegarage`,`checkpointhut`,`drum`,`drumred`,`pallet`,`barrel`,`gasbottle`,`jerrycan`,`cablespool`]},{rect:{x0:-262,x1:72,z0:-104,z1:104},kinds:[`drum`,`drumred`]}],pad:0,arms:[{x0:lm.x0,x1:lm.x1,z0:-9,z1:9},{x0:-58.5,x1:-41.5,z0:-41,z1:41}],corridors:[{from:[-22,0],to:[-22,24],half:5},{from:[-22,24],to:[-36,38],half:4},{from:[-50,0],to:[-39.1,-9.7],half:4},{from:[0,0],to:[-25,25],half:6},{from:[-25,0],to:[-36,37.9],half:5.5},{from:[-24,6],to:[-35.5,14],half:5},{from:[-35.5,14],to:[-35.5,37.9],half:6}],lanes:[{id:`west-walk`,rect:{x0:lm.x0,x1:um.x0,z0:-34,z1:lm.z1},minWidth:9},{id:`north-walk`,rect:{x0:um.x0,x1:um.x1,z0:um.z1,z1:lm.z1},minWidth:9},{id:`south-walk`,rect:{x0:dm.x0,x1:dm.x1,z0:lm.z0,z1:dm.z0},minWidth:9}],holds:[{id:`ac130-extraction`,x:-39.1,z:-9.7,r:8},{id:`frontline-line-2`,x:-36,z:37.9,r:15}],centre:{x:-50,z:0,ringR:[8,9],roseR:0,rays:0,hidden:!0},beds:[{id:`blumenrondell`,rect:um,mouths:[{side:`n`,at:hm,width:3},{side:`s`,at:hm,width:3},{side:`e`,at:gm,width:3},{side:`w`,at:gm,width:3}],paths:[{from:[hm,um.z0],to:[hm,um.z1],width:3},{from:[um.x0,gm],to:[um.x1,gm],width:3}],feature:{kind:`flowerRondell`,x:hm,z:gm,r:2.5,ring:5}},{id:`ehrenhain`,rect:dm,mouths:[{side:`w`,at:_m,width:3},{side:`n`,at:hm,width:3},{side:`s`,at:hm,width:3},{side:`e`,at:_m,width:6,open:6}],paths:[{from:[dm.x0,_m],to:[vm.x-2.9,_m],width:3},{from:[hm,dm.z0],to:[hm,dm.z1],width:3}],feature:{kind:`hedgeArc`,x:vm.x,z:vm.z,r:3.4,height:.55,fromDeg:190,toDeg:350}},{id:`nordgruen`,rect:fm,low:!0,mouths:[{side:`n`,at:pm,width:2.6},{side:`s`,at:pm,width:2.6},{side:`e`,at:mm,width:2.6},{side:`w`,at:mm,width:2.6}],paths:[{from:[pm,fm.z0],to:[pm,fm.z1],width:2.6},{from:[fm.x0,mm],to:[fm.x1,mm],width:2.6}],feature:{kind:`flowerRondell`,x:pm,z:mm,r:2.2,ring:4}}],paving:[{rect:{x0:um.x0,x1:-58.5,z0:9,z1:um.z0},kind:`granite`},{rect:{x0:um.x1,x1:-58.5,z0:um.z0,z1:um.z1},kind:`granite`},{rect:{x0:dm.x0,x1:-58.5,z0:dm.z1,z1:-9},kind:`granite`},{rect:{x0:dm.x1,x1:-58.5,z0:dm.z0,z1:-22.8},kind:`granite`},{rect:{x0:dm.x1,x1:-58.5,z0:-16.8,z1:dm.z1},kind:`granite`},{rect:{x0:vm.x-2.9,x1:-58.5,z0:-22.8,z1:-16.8},kind:`setts`},...Cm.map(e=>({rect:e,kind:`flags`,cell:.5})),{rect:{x0:-72.4,x1:-70,z0:-4.1,z1:4.1},kind:`basalt`},{rect:{x0:-54.1,x1:-45.9,z0:19.05,z1:21.45},kind:`basalt`},{rect:{x0:-54.1,x1:-45.9,z0:-21,z1:-18.6},kind:`basalt`},{rect:{x0:-29.2,x1:-26.8,z0:-4.1,z1:4.1},kind:`basalt`}],covers:[{x:-86,z:1.5},{x:-78,z:-1.5},{x:-22,z:1.5},{x:-14,z:-1.5},{x:-50,z:-29},{x:-48.6,z:26},{x:-51.2,z:-18.5}],litterR:3.2,monument:{kind:`memorialcolumn`,x:vm.x,z:vm.z,faceX:-50,faceZ:0},trees:{species:`oak`,scale:[.95,1.05],stations:[...wm.flatMap(e=>[{x:e,z:27.5},{x:e,z:13}]),...wm.flatMap(e=>[{x:e,z:-13},{x:e,z:-26.5}]),{x:-17.5,z:-11,grate:!0},{x:-40,z:-25,grate:!0},{x:-40,z:-33,grate:!0},{x:-26,z:-30,grate:!0},{x:-19.3,z:-30,grate:!0},{x:-88.5,z:-37.5,grate:!0},{x:-8,z:21,grate:!0},{x:-8,z:28,grate:!0},{x:-104,z:24},{x:-112,z:34},{x:-103,z:44}]},furniture:[...[[-75.58,24.63],[-66.82,24.63],[-75.58,15.87],[-66.82,15.87]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:ym(e,t,hm,gm)})),{kind:`bench`,x:-67,z:-16.6,yawDeg:180},{kind:`bench`,x:-76,z:-16.6,yawDeg:180},{kind:`bench`,x:-67,z:-23,yawDeg:0},{kind:`bench`,x:-76,z:-23,yawDeg:0},{kind:`bench`,x:-19.4,z:35.2,yawDeg:200},{kind:`bench`,x:-17.8,z:29.5,yawDeg:90},{kind:`bench`,x:-69,z:45.5,yawDeg:90},{kind:`bench`,x:-69,z:48.5,yawDeg:90},...xm,{kind:`abfallkorb`,x:-60.2,z:17.6,yawDeg:0},{kind:`abfallkorb`,x:-60.2,z:-27.5,yawDeg:0},{kind:`abfallkorb`,x:-66.5,z:41.2,yawDeg:0},{kind:`abfallkorb`,x:-29,z:-19.5,yawDeg:0},...[[-64,41.5],[-60,41.5],[-29.5,-17],[-23,-17],[-10.8,-9.6]].map(([e,t])=>({kind:`pflanzkuebel`,x:e,z:t,yawDeg:0})),...[24.5,28,31.5].map(e=>({kind:`stall`,x:-12.5,z:e,yawDeg:-90})),...[-34.5,-31].map(e=>({kind:`stall`,x:e,z:-29,yawDeg:0})),{kind:`bench`,x:-27.5,z:-24.6,yawDeg:0},{kind:`crate`,x:-33.6,z:-31.3,yawDeg:17},{kind:`crate`,x:-29.6,z:-31.2,yawDeg:-11},{kind:`bench`,x:-12.5,z:-30,yawDeg:-90},{kind:`pflanzkuebel`,x:-12.5,z:-26.5,yawDeg:0},{kind:`kiosk`,x:-15.5,z:-14.5,yawDeg:-45},{kind:`bench`,x:-20.5,z:-23,yawDeg:0},{kind:`pflanzkuebel`,x:-22.4,z:-37.2,yawDeg:0},{kind:`pflanzkuebel`,x:-16.7,z:-37.2,yawDeg:0},{kind:`litfass`,x:-24,z:-21,yawDeg:0},{kind:`litfass`,x:-17,z:36.5,yawDeg:20},{kind:`telzelle`,x:-11,z:-21,yawDeg:-90},{kind:`telzelle`,x:-10,z:31.5,yawDeg:-90}],parking:[{kind:`wagon`,x:-34,z:-37.2,yawDeg:91.5},{kind:`sedan`,x:-28.3,z:-37.3,yawDeg:88.5},{kind:`sedan`,x:-14.2,z:36.4,yawDeg:.6},{kind:`sedan`,x:-5.5,z:31.5,yawDeg:179.2},{kind:`wagon`,x:-25,z:-43.8,yawDeg:90.8}],bayMarks:[],lamps:[[-61.1,22.45],[-61.5,15],[-61,-26.6],[-53.6,44],[-41,9.9],[-27.5,-11],[-16.5,26],[-34,-21],[-14,-24],[-12,-17.5],[-31.5,-13.8]].map(([e,t])=>({kind:`lamp`,x:e,z:t,yawDeg:0})),fountainRing:{x:-62,z:47,r:5.5},steps:[{x:-75.8,z:39.9,width:6,yawDeg:180,count:2,rise:.12}],lawns:[um,dm,fm],targets:{records:145,benches:10,lawnM2:900,lampsAround:12,openShare:.02,largestDisc:9}}]},Em=e=>({x:-e.x,z:-e.z,yawDeg:((e.yawDeg??0)+180)%360}),Dm=e=>({x0:-e.x1,x1:-e.x0,z0:-e.z1,z1:-e.z0}),Om=e=>e.flatMap(e=>[e,{...e,...Em(e)}]),km={x0:-38,x1:38,z0:-30,z1:30},Am={x0:10,x1:19.5,z0:-27,z1:-13},jm=Dm(Am),Mm=14.75,Nm={id:`planter-se`,rect:Am,mouths:[{side:`n`,at:Mm,width:3},{side:`w`,at:-20,width:3}],paths:[{from:[Mm,Am.z0+.6],to:[Mm,Am.z1],width:3},{from:[Am.x0,-20],to:[Am.x1-.6,-20],width:3}],feature:{kind:`flowerRondell`,x:Mm,z:-20,r:1.8,ring:3.2}},Pm={id:`planter-nw`,rect:jm,mouths:[{side:`s`,at:-14.75,width:3},{side:`e`,at:20,width:3}],paths:[{from:[-14.75,jm.z1-.6],to:[-14.75,jm.z0],width:3},{from:[jm.x1,20],to:[jm.x0+.6,20],width:3}],feature:{kind:`flowerRondell`,x:-14.75,z:20,r:1.8,ring:3.2}},Fm=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2);function Im(e,t,n){let r=(e,t)=>n?[-e,-t]:[e,t],i=e=>n?Dm(e):e,a=e=>n?{...e,...Em(e)}:e,o=i({x0:-263,x1:-187,z0:-30,z1:30}),s={x0:-258,x1:-234,z0:13,z1:27},c={x0:-258,x1:-238,z0:-27,z1:-13},l=(e,t,a)=>{let o=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2,c=i(t),[l,u]=r(o,s);return{id:e,rect:c,mouths:[{side:n?a===`s`?`n`:`s`:a,at:l,width:3},{side:n?`w`:`e`,at:u,width:3}],paths:[{from:[l,c.z0+.6],to:[l,c.z1-.6],width:3},{from:[c.x0+.6,u],to:[c.x1-.6,u],width:3}],feature:{kind:`flowerRondell`,x:l,z:u,r:2,ring:3.8}}},u=[l(`${e}-nw`,s,`s`),l(`${e}-sw`,c,`n`)],d=e=>{let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2;return[[t-3.4,n-3.4],[t+3.4,n-3.4],[t-3.4,n+3.4],[t+3.4,n+3.4]].map(([e,r])=>({kind:`bench`,x:e,z:r,yawDeg:Fm(e,r,t,n)}))},f=[...d(s).filter(e=>p(e.x+225,e.z)>31),...d(c).filter(e=>p(e.x+225,e.z)>31),...[[-258.8,12.2],[-258.8,-12.2]].map(([e,t])=>({kind:`pflanzkuebel`,x:e,z:t,yawDeg:0}))].map(a);return{id:e,room:o,paved:i({x0:-267,x1:-183,z0:-34,z1:34}),rinnen:[],vetoExempt:[`lamp`],holds:[{id:n?`zone-3`:`zone-1`,x:r(-225,0)[0],z:r(-225,0)[1],r:30,planOnly:!0}],keepOuts:[i({x0:-194,x1:-179,z0:-8,z1:8}),i({x0:-271,x1:-256,z0:-8,z1:8}),i({x0:-208,x1:-192,z0:-38,z1:-23})],clears:[],pad:t,arms:[i({x0:-263,x1:-187,z0:-10,z1:10}),i({x0:-207,x1:-193,z0:-30,z1:-10})],corridors:[{from:r(-200,-25),to:r(-225,0),half:5},{from:r(-225,-25),to:r(-225,0),half:5},{from:r(-205,-30),to:r(-225,-25),half:4},{from:r(-200,-25),to:r(-195,-5),half:4},{from:r(-200,0),to:r(-200,30),half:4}],lanes:[],centre:{x:r(-225,0)[0],z:r(-225,0)[1],ringR:[8.5,9],roseR:3,rays:8},beds:u,paving:[{rect:i({x0:s.x0,x1:s.x1,z0:10,z1:s.z0}),kind:`granite`},{rect:i({x0:c.x0,x1:c.x1,z0:c.z1,z1:-10}),kind:`granite`}],monument:null,trees:{species:`oak`,scale:[1.05,1.2],stations:[[-252.5,16],[-252.5,-16],[-252.5,-24]].map(([e,t])=>{let[n,i]=r(e,t);return{x:n,z:i}})},furniture:f,parking:[a({kind:`sedan`,x:-258.5,z:28.6,yawDeg:90}),a({kind:`wagon`,x:-258.5,z:-28.6,yawDeg:90})],bayMarks:[],lamps:[a({kind:`lamp`,x:-256,z:10.5,yawDeg:0})],fountainRing:null,steps:[],lawns:[i(s),i(c)],targets:{records:9,benches:3,lawnM2:500,lampsAround:0,openShare:.15,largestDisc:17}}}const Lm={mapId:`ruinspires`,style:`sarajevo`,streetParking:[{kind:`sedan`,x:-272,z:-3.85,yawDeg:-90},{kind:`sedan`,x:272,z:3.85,yawDeg:90},{kind:`wagon`,x:288,z:3.85,yawDeg:90},{kind:`wagon`,x:-290.4,z:-7,yawDeg:180},{kind:`sedan`,x:296.15,z:-26,yawDeg:0},{kind:`sedan`,x:-296.15,z:29,yawDeg:180},{kind:`van`,x:295.75,z:42.4,yawDeg:-8.5},{kind:`van`,x:-295.75,z:-42.4,yawDeg:171.5},{kind:`wagon`,x:294.38,z:-51.52,yawDeg:8.5},{kind:`wagon`,x:-293.79,z:55.47,yawDeg:-171.5},{kind:`pickup`,x:319.39,z:-.05,yawDeg:78.7},{kind:`pickup`,x:-322.81,z:-.64,yawDeg:78.7},{kind:`sedan`,x:286.79,z:89.16,yawDeg:-18.9},{kind:`sedan`,x:-287.44,z:-87.26,yawDeg:161.1}],streetFurniture:[{kind:`handcart`,x:-270,z:3.85,yawDeg:90},{kind:`handcart`,x:270,z:-3.85,yawDeg:-90},{kind:`haycart`,x:-280,z:-3.85,yawDeg:-90},{kind:`haycart`,x:280,z:3.85,yawDeg:90},{kind:`handcart`,x:-296.15,z:-15,yawDeg:180},{kind:`handcart`,x:296.15,z:15,yawDeg:0}],overlay:{},pathways:{classes:{0:`main`,1:`main`,2:`main`,3:`main`,4:`main`,5:`main`,6:`main`,7:`gasse`,8:`gasse`,9:`gasse`,10:`gasse`},kerbM:5,frontage:[1.2,3.5],returnR:4,maxWalkM:3,openWalkM:2.5,lane:{face:.12,maxWalkM:2,openWalkM:1.5},exclude:[km,{x0:-263,x1:-187,z0:-30,z1:30},{x0:187,x1:263,z0:-30,z1:30}],gates:[],inside:[[[-330,-200],[330,-200],[330,200],[-330,200]]],mouths:[[km.x0,0],[km.x1,0],[-25,km.z0],[25,km.z1],[-263,0],[-187,0],[187,0],[263,0],[-200,-30],[200,30]],openGapM:20},areas:[{id:`trg-republike`,room:km,paved:{x0:-44,x1:44,z0:-36,z1:36},rinnen:[{from:[km.x0,-5.2],to:[-9.4,-5.2]},{from:[km.x0,5.2],to:[-9.4,5.2]},{from:[9.4,-5.2],to:[km.x1,-5.2]},{from:[9.4,5.2],to:[km.x1,5.2]}],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[{x0:km.x0,x1:km.x1,z0:-10,z1:10},{x0:-32,x1:-18,z0:km.z0,z1:-10},{x0:18,x1:32,z0:10,z1:km.z1}],corridors:[{from:[-28,-30],to:[-3,-3],half:5},{from:[28,30],to:[3,3],half:5},{from:[-32,-27],to:[4,-27],half:4},{from:[32,27],to:[-4,27],half:4},{from:[4,-30],to:[4,-9],half:4},{from:[-4,30],to:[-4,9],half:4},{from:[25,36],to:[25,-36],half:5},{from:[-25,-36],to:[-25,36],half:5}],lanes:[],holds:[{id:`ac130-extraction`,x:0,z:.1,r:8},{id:`zone-2`,x:0,z:0,r:30}],centre:{x:0,z:0,ringR:[8.5,9],roseR:3,rays:8},beds:[Nm,Pm],paving:[{rect:{x0:Am.x0,x1:Am.x1,z0:Am.z1,z1:-10},kind:`granite`},{rect:Dm({x0:Am.x0,x1:Am.x1,z0:Am.z1,z1:-10}),kind:`granite`},{rect:{x0:30.5,x1:36.5,z0:-28,z1:-12},kind:`granite`},{rect:Dm({x0:30.5,x1:36.5,z0:-28,z1:-12}),kind:`granite`}],monument:null,trees:{species:`oak`,scale:[1.05,1.2],stations:[]},furniture:Om([{kind:`bench`,x:-34.5,z:33.5,yawDeg:180},{kind:`bench`,x:-40,z:35,yawDeg:Fm(-40,35,0,0)},{kind:`trashcan`,x:-36.5,z:35.6,yawDeg:0},{kind:`pflanzkuebel`,x:-44,z:-34,yawDeg:0}]),parking:[],bayMarks:[],lamps:Om([{kind:`lamp`,x:-38,z:11.5,yawDeg:0}]),fountainRing:null,steps:[],lawns:[Am,jm],targets:{records:2,benches:4,lawnM2:250,lampsAround:0,openShare:.06,largestDisc:10}},Im(`trg-zapad`,1,!1),Im(`trg-istok`,2,!0)]},Rm=e=>({x0:e.x0,x1:e.x1,z0:-e.z1,z1:-e.z0}),zm=e=>({...e,z:-e.z,yawDeg:(540-e.yawDeg)%360}),Bm=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2);function Vm(e,t){let n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return{id:e,rect:t,mouths:[{side:`n`,at:n,width:2.6},{side:`s`,at:n,width:2.6},{side:`e`,at:r,width:2.6},{side:`w`,at:r,width:2.6}],paths:[{from:[n,t.z0],to:[n,t.z1],width:2.6},{from:[t.x0,r],to:[t.x1,r],width:2.6}],feature:{kind:`fountain`,x:n,z:r,r:1.7,ring:3.4}}}function Hm(e,t,n){let r=e=>n?Rm(e):e,i=e=>n?e.map(zm):[...e],a=r({x0:-49.5,x1:38.5,z0:-212,z1:-132}),o=[Vm(`${e}-w1`,r({x0:-32,x1:-13,z0:-205,z1:-178})),Vm(`${e}-w2`,r({x0:-32,x1:-13,z0:-166,z1:-139})),Vm(`${e}-e1`,r({x0:13,x1:32,z0:-205,z1:-178})),Vm(`${e}-e2`,r({x0:13,x1:32,z0:-166,z1:-139}))],s=n?172:-172,c=[[-25.5,-149.5],[-27.25,-145.75],[-11.2,-140.5],[-17.75,-145.75],[17.75,-145.75]],l=(e,t,r)=>p(e,t-s)>30+r&&!c.some(([r,i])=>p(r-e,i-(n?-t:t))<.05),u=[...o.flatMap(e=>{let t=e.rect,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return[[(t.x0+n)/2,(t.z0+r)/2],[(n+t.x1)/2,(t.z0+r)/2],[(t.x0+n)/2,(r+t.z1)/2],[(n+t.x1)/2,(r+t.z1)/2]].map(([e,t])=>({x:+e.toFixed(2),z:+t.toFixed(2)}))}),...[16,22.5,29].flatMap(e=>[{x:e,z:s,grate:!0},{x:-e,z:s,grate:!0}]),...[-170,-163.5,-157,-150.5,-144].map(e=>({x:-45,z:n?-e:e,grate:!0}))].filter(e=>l(e.x,e.z,.6)),d=[...o.flatMap(e=>{let t=e.rect,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2;return[[-3,-3],[3,-3],[-3,3],[3,3]].map(([e,t])=>({kind:`bench`,x:n+e,z:r+t,yawDeg:Bm(n+e,r+t,n,r)}))}),...i([[19.25,-174.4,0],[25.75,-169.6,180],[-19.25,-174.4,0],[-25.75,-169.6,180],[-45,-166.75,90],[-45,-153.75,90],[-45,-147.25,90]].map(([e,t,n])=>({kind:`bench`,x:e,z:t,yawDeg:n})))].filter(e=>l(e.x,e.z,1));return{id:e,room:a,paved:r({x0:-52,x1:43,z0:-216,z1:-128}),rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:t,arms:[r({x0:-9,x1:9,z0:-212,z1:-132})],corridors:[n?{from:[0,132],to:[0,212],half:9}:{from:[0,-212],to:[0,-132],half:9},n?{from:[-36,131],to:[-8,131],half:4}:{from:[-36,-131],to:[-8,-131],half:4}],lanes:[],holds:[{id:n?`zone-2`:`zone-1`,x:0,z:s,r:30,planOnly:!0}],centre:{x:0,z:s,ringR:[8.5,9],roseR:3,rays:8},beds:o,paving:[{rect:r({x0:a.x0,x1:-32,z0:-212,z1:-132}),kind:`tiles`},{rect:r({x0:-13,x1:13,z0:-212,z1:-132}),kind:`tiles`},{rect:r({x0:32,x1:a.x1,z0:-212,z1:-132}),kind:`tiles`},...[[-32,-13],[13,32]].flatMap(([e,t])=>[[-212,-205],[-178,-166],[-139,-132]].map(([n,i])=>({rect:r({x0:e,x1:t,z0:n,z1:i}),kind:`tiles`}))),{rect:r({x0:-40,x1:38.5,z0:-218,z1:-212}),kind:`tiles`},{rect:r({x0:-40,x1:38.5,z0:-132,z1:-127}),kind:`tiles`}],monument:null,trees:{species:`oak`,scale:[.5,.58],stations:u},furniture:d,parking:i([{kind:`sedan`,x:-38.6,z:-199,yawDeg:1.2},{kind:`wagon`,x:-38.5,z:-193.2,yawDeg:-.6},{kind:`sedan`,x:-38.7,z:-150.5,yawDeg:179}]),bayMarks:[],lamps:i([[-11.2,-203.5],[11.2,-203.5],[-11.2,-140.5],[11.2,-140.5],[11.5,-172],[-11.5,-172],[-41.5,-160.25],[-41.5,-147.25]].map(([e,t])=>({kind:`lamp`,x:e,z:t,yawDeg:0}))).filter(e=>l(e.x,e.z,.3)),fountainRing:null,steps:[],lawns:o.map(e=>e.rect),targets:{records:24,benches:6,lawnM2:1500,lampsAround:4,openShare:.08,largestDisc:10}}}const Um=[[-140,-282],[140,-282],[140,-106],[-140,-106]],Wm={mapId:`cliffbridge`,style:`andalusian`,streetParking:[{kind:`sedan`,x:-7,z:-218,yawDeg:.6},{kind:`sedan`,x:-7,z:218,yawDeg:179.4},{kind:`wagon`,x:7,z:-223,yawDeg:179.2},{kind:`wagon`,x:7,z:223,yawDeg:.8},{kind:`sedan`,x:-37.23,z:-251.8,yawDeg:83.2},{kind:`sedan`,x:-37.23,z:251.8,yawDeg:96.8},{kind:`sedan`,x:-21.53,z:-255.25,yawDeg:-95.9},{kind:`sedan`,x:-21.53,z:255.25,yawDeg:-84.1}],overlay:{},pathways:{classes:{0:`main`,1:`gasse`,2:`gasse`,3:`gasse`,4:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:2.5,maxWalkM:1.6,openWalkM:1.2,lane:{face:.06,maxWalkM:1,openWalkM:.8},exclude:[{x0:-49.5,x1:38.5,z0:-212,z1:-132},{x0:-49.5,x1:38.5,z0:132,z1:212}],openGapM:15,gates:[],inside:[Um,Um.map(([e,t])=>[e,-t])],mouths:[[0,-212],[0,-132],[0,132],[0,212]]},areas:[Hm(`plaza-sur`,0,!1),Hm(`plaza-norte`,1,!0)]},Gm={mapId:`blackglass`,style:`shanghai`,overlay:{},streetParking:[{kind:`sedan`,x:-41.8,z:-98.69,yawDeg:95.9},{kind:`wagon`,x:-33.83,z:-99.43,yawDeg:94.4},{kind:`sedan`,x:-12.79,z:-101.4,yawDeg:96.4},{kind:`van`,x:-4.83,z:-102.14,yawDeg:94.9},{kind:`sedan`,x:-27.35,z:-105.36,yawDeg:-83.9},{kind:`sedan`,x:-10.3,z:-106.95,yawDeg:-85.9},{kind:`wagon`,x:107.05,z:-91.76,yawDeg:83.8},{kind:`sedan`,x:114.99,z:-90.83,yawDeg:82.6},{kind:`pickup`,x:135.86,z:-88.39,yawDeg:84.3},{kind:`sedan`,x:-30.22,z:56.21,yawDeg:-41.9},{kind:`wagon`,x:-18.32,z:50.69,yawDeg:139.6},{kind:`sedan`,x:1.12,z:33.35,yawDeg:-133.1},{kind:`sedan`,x:-216.82,z:-47.73,yawDeg:-169.5},{kind:`van`,x:-218.18,z:-55.61,yawDeg:-171},{kind:`wagon`,x:-4.42,z:151.38,yawDeg:-78.5},{kind:`sedan`,x:3.45,z:149.95,yawDeg:-80}],streetFurniture:[{kind:`handcart`,x:-25.87,z:-100.18,yawDeg:95.3},{kind:`handcart`,x:-46.27,z:-103.6,yawDeg:-84.7},{kind:`handcart`,x:3.14,z:-102.88,yawDeg:95.3},{kind:`handcart`,x:-2.33,z:-107.7,yawDeg:-84.7},{kind:`stall`,x:-40.34,z:-107.82,yawDeg:5.3},{kind:`stall`,x:-28.34,z:-108.93,yawDeg:5.3},{kind:`stall`,x:-10.34,z:-110.6,yawDeg:5.3}],pathways:{classes:{0:`main`,1:`main`,2:`main`,3:`gasse`,4:`main`,5:`gasse`},kerbM:3.8,frontage:[1.2,3.5],returnR:3.5,maxWalkM:5,openWalkM:2,walkEase:.35,minRunM:8,lane:{face:.1,maxWalkM:1.6,openWalkM:1.2},exclude:[],gates:[],inside:[[[-294,-288],[304,-288],[304,302],[-294,302]]],mouths:[]},areas:[]},Km={x0:-75,x1:-12,z0:-30,z1:36},qm={x0:-72,x1:-46,z0:-28,z1:-10},Jm={x0:-55,x1:-37,z0:26,z1:35},Ym={x:-59,z:-19},Xm={x:-46.5,z:30.5},Zm=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2),Qm=e=>[{rect:{x0:e.x0-1.2,x1:e.x1+1.2,z0:e.z0-1.2,z1:e.z0},kind:`setts`},{rect:{x0:e.x0-1.2,x1:e.x1+1.2,z0:e.z1,z1:e.z1+1.2},kind:`setts`},{rect:{x0:e.x0-1.2,x1:e.x0,z0:e.z0,z1:e.z1},kind:`setts`},{rect:{x0:e.x1,x1:e.x1+1.2,z0:e.z0,z1:e.z1},kind:`setts`}],$m={mapId:`polders`,style:`polder`,overlay:{},pathways:{classes:{0:`gasse`},kerbM:2.3,frontage:[1.2,6],returnR:2,maxWalkM:1.6,openWalkM:.6,lane:{face:.05,maxWalkM:1.6,openWalkM:.6},openGapM:6,minRunM:6,exclude:[Km],gates:[],inside:[[[-178,-96],[68,-96],[68,122],[-178,122]]],mouths:[]},areas:[{id:`brink`,room:Km,paved:{x0:-46.3,x1:-33.7,z0:-6.3,z1:6.3},rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[],corridors:[{from:[-28,40],to:[-28,10],half:5},{from:[-28,10],to:[-40,0],half:5},{from:[-12,4],to:[-75,4],half:5},{from:[-80,20],to:[-58,4],half:5},{from:[-38,-33],to:[-9.2,5.1],half:6},{from:[-76,22],to:[-24,22],half:3.5},{from:[-60,24],to:[-59,36],half:3}],lanes:[],holds:[{id:`ac130-extraction`,x:-52.7,z:3.8,r:8}],centre:{x:-40,z:0,ringR:[8,9],roseR:3,rays:8,fill:!0},beds:[{id:`brink-south`,rect:qm,mouths:[{side:`n`,at:Ym.x,width:2.6},{side:`e`,at:Ym.z,width:2.6},{side:`s`,at:Ym.x,width:2.6}],paths:[{from:[Ym.x,qm.z0],to:[Ym.x,qm.z1],width:2.6},{from:[qm.x0+.6,Ym.z],to:[qm.x1,Ym.z],width:2.6}],feature:null},{id:`brink-north`,rect:Jm,mouths:[{side:`s`,at:Xm.x,width:2.6},{side:`e`,at:Xm.z,width:2.6}],paths:[{from:[Xm.x,Jm.z0],to:[Xm.x,Jm.z1-.6],width:2.6},{from:[Jm.x0+.6,Xm.z],to:[Jm.x1,Xm.z],width:2.6}],feature:{kind:`flowerRondell`,x:Xm.x,z:Xm.z,r:1.6,ring:2.6}}],paving:[...Qm(qm),...Qm(Jm),{rect:{x0:Xm.x-1.2,x1:Xm.x+1.2,z0:5.6,z1:Jm.z0-1.2},kind:`setts`},{rect:{x0:-41.2,x1:-38.8,z0:qm.z0,z1:-8.6},kind:`setts`},{rect:{x0:qm.x1+1.2,x1:-41.2,z0:Ym.z-1.2,z1:Ym.z+1.2},kind:`setts`},{rect:{x0:-75,x1:-48.6,z0:-1.2,z1:1.2},kind:`setts`},{rect:{x0:-31.4,x1:-15.5,z0:-1.2,z1:1.2},kind:`setts`},{rect:{x0:Jm.x1+1.2,x1:-17.5,z0:Xm.z-1.2,z1:Xm.z+1.2},kind:`setts`},{rect:{x0:-41.5,x1:-35.5,z0:32.6,z1:35.8},kind:`setts`}],monument:null,trees:{species:`oak`,scale:[.78,.88],stations:[...[-63.4,-56.8,-50.2].flatMap(e=>[{x:e,z:-25.5},{x:e,z:-12.5}]),...[-53,-46.5,-40].map(e=>({x:e,z:27})),...[-49.75,-43.25].map(e=>({x:e,z:33.5}))]},furniture:[{kind:`well`,x:Ym.x,z:Ym.z,yawDeg:0},...[[-62,-16],[-56,-16],[-62,-22],[-56,-22]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:Zm(e,t,Ym.x,Ym.z)})),{kind:`bench`,x:-50.5,z:30.5,yawDeg:90},{kind:`bench`,x:-42.5,z:30.5,yawDeg:-90},{kind:`haycart`,x:-38.5,z:34.2,yawDeg:90},{kind:`handcart`,x:-66.5,z:-19,yawDeg:15}],parking:[{kind:`sedan`,x:-18,z:13.5,yawDeg:15}],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[qm,Jm],targets:{records:20,benches:6,lawnM2:600,lampsAround:0,openShare:.3,largestDisc:18}}]},eh={x0:-127,x1:-84,z0:74,z1:119.5},th={x0:-97,x1:-84,z0:82,z1:99},nh={x:-87.5,z:94.6},rh=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2),ih={mapId:`autumn`,style:`lorrain`,overlay:{monumentKind:`monument`},pathways:null,areas:[{id:`la-place`,room:eh,paved:eh,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:-1,arms:[],corridors:[{from:[-124,66],to:[-124,134],half:4.5},{from:[-125,100],to:[-100,100],half:3},{from:[-110,100],to:[-99.3,68],half:5},{from:[-110,100],to:[-116.9,124],half:5},{from:[-110,100],to:[-131,88],half:5},{from:[-110,100],to:[-80,115],half:5}],lanes:[],holds:[],centre:{x:-110,z:100,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[{id:`monument-bed`,rect:th,mouths:[{side:`w`,at:nh.z,width:2.4}],paths:[{from:[th.x0,nh.z],to:[nh.x-2.9,nh.z],width:2.4}],feature:null}],paving:[{rect:{x0:-107.5,x1:-102.5,z0:113,z1:121.2},kind:`setts`},{rect:{x0:-102.5,x1:-98,z0:113,z1:119.5},kind:`setts`},{rect:{x0:-98,x1:-90,z0:116,z1:119.3},kind:`setts`}],monument:{kind:`monument`,x:nh.x,z:nh.z,faceX:-110,faceZ:100},trees:{species:`oak`,scale:[.95,1.08],stations:[{x:-95,z:97},{x:-95,z:90.5},{x:-95,z:84},{x:-88.5,z:84},{x:-116.5,z:78.5}]},furniture:[...[[-90.5,91.6],[-90.5,97.6],[-87.5,90],[-91.5,86.5]].map(([e,t])=>({kind:`bench`,x:e,z:t,yawDeg:rh(e,t,nh.x,nh.z)})),{kind:`bench`,x:-105,z:115.5,yawDeg:160},{kind:`bench`,x:-98.5,z:114,yawDeg:200},{kind:`bench`,x:-85.2,z:101.5,yawDeg:-90},{kind:`well`,x:-113.5,z:87,yawDeg:30},{kind:`stall`,x:-113,z:80.5,yawDeg:rh(-113,80.5,-110,100)},{kind:`stall`,x:-117,z:85.5,yawDeg:rh(-117,85.5,-110,100)},{kind:`handcart`,x:-111,z:76.5,yawDeg:70}],parking:[{kind:`sedan`,x:-90.5,z:78.5,yawDeg:90}],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[th],targets:{records:30,benches:7,lawnM2:150,lampsAround:0,openShare:.1,largestDisc:9}}]},ah=(e,t)=>[+(-8-e).toFixed(2),+(28-t).toFixed(2)],oh=e=>e.flatMap(e=>{let[t,n]=ah(e.x,e.z);return[e,{...e,x:t,z:n,yawDeg:(e.yawDeg+180)%360}]}),sh=(e,t,n)=>[{from:e,to:t,half:n},{from:ah(e[0],e[1]),to:ah(t[0],t[1]),half:n}],ch=(e,t,n,r)=>+(g(n-e,r-t)*180/Math.PI).toFixed(2),lh=25*Math.SQRT2-3*Math.SQRT2,uh=[[-4-lh,14],[-4,14+lh],[-4+lh,14],[-4,14-lh]].map(([e,t])=>[+e.toFixed(2),+t.toFixed(2)]),dh=[[-26.1,30.9,-15.2,42.2],[-15.5,-27.7,-2.9,-14.5]];function fh(e,t,n=1.3){let r=p(t[0]-e[0],t[1]-e[1]),i=Math.ceil(r/.25),a=[],o=n=>[+(e[0]+(t[0]-e[0])*n).toFixed(2),+(e[1]+(t[1]-e[1])*n).toFixed(2)],s=e=>{let[t,r]=o(e);return dh.every(([e,i,a,o])=>p(Math.max(e-t,0,t-a),Math.max(i-r,0,r-o))>n)},c=-1;for(let e=0;e<=i;e++){let t=e/i,n=s(t);if(n&&c<0&&(c=t),(!n||e===i)&&c>=0){let s=n?t:(e-1)/i;(s-c)*r>=2&&a.push([o(c),o(s)]),c=-1}}return a}const ph={mapId:`delta`,style:`bengal`,overlay:{},pathways:null,areas:[{id:`haat`,room:{x0:-29,x1:21,z0:-11,z1:39},roomYawDeg:45,paved:{x0:-21.7,x1:13.7,z0:-3.7,z1:31.7},frontage:!1,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[],pad:0,arms:[],corridors:[...sh([0,50],[-4,14],5),...sh([-25,50],[-4,14],5),...sh([25,50],[-4,14],5),...sh([0,-25],[0,0],5),...sh([0,0],[-4,14],5),...sh([25,0],[-4,14],4),...sh([0,-25],[0,50],4),...sh([-25,50],[-25,25],4),...sh([-25,25],[0,0],4)],lanes:[],holds:[{id:`zone-2`,x:-4,z:14,r:30,planOnly:!0}],centre:{x:-4,z:14,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[],paving:[],strips:[...[[[-4,44],[-4,-16]],[[-37,14],[29,14]]].flatMap(([e,t])=>fh(e,t,1.6).map(([e,t])=>({from:e,to:t,width:2.6,kind:`brick`}))),...uh.flatMap((e,t)=>fh(e,uh[(t+1)%4]).map(([e,t])=>({from:e,to:t,width:2,kind:`brick`})))],platforms:[],monument:null,trees:{species:`acacia`,scale:[1.45,1.6],stations:[]},furniture:oh([{kind:`stall`,x:-41.5,z:4,yawDeg:ch(-41.5,4,-4,14)},{kind:`well`,x:-50,z:16,yawDeg:45},{kind:`rugframe`,x:-38.5,z:6.5,yawDeg:45}]),parking:[],bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[],targets:{records:6,benches:0,lawnM2:0,lampsAround:0,openShare:.08,largestDisc:9}}]},mh=(e,t)=>[+(16-e).toFixed(2),+(0-t).toFixed(2)],hh=e=>e.flatMap(e=>{let[t,n]=mh(e.x,e.z);return[e,{...e,x:t,z:n,yawDeg:(e.yawDeg+180)%360}]}),gh=(e,t,n)=>[{from:e,to:t,half:n},{from:mh(e[0],e[1]),to:mh(t[0],t[1]),half:n}],_h=[[44,9],[37.5,18],[45,26]],vh=[],yh=e=>e.flatMap(([e,t],n)=>{let[r,i]=mh(e,t),a=+(.96+n*37%13/100).toFixed(2),o=[e,t];return[{x:e,z:t,scale:a,noiseAt:o},{x:r,z:i,scale:a,noiseAt:o}]}),bh=yh([..._h,[-17.5,33.5]]),xh=yh(vh),Sh=(e,t,n,r=2.6)=>{let i=r/2;return{id:n,rect:{x0:+(e-i).toFixed(2),x1:+(e+i).toFixed(2),z0:+(t-i).toFixed(2),z1:+(t+i).toFixed(2)},mouths:[],paths:[],feature:null}},Ch={mapId:`badlands`,style:`wadirum`,overlay:{},pathways:null,areas:[{id:`saha`,room:{x0:-24,x1:40,z0:-38,z1:38},paved:{x0:-22,x1:38,z0:-30,z1:30},frontage:!1,rinnen:[],vetoExempt:[`lamp`],keepOuts:[],clears:[{rect:{x0:-24,x1:40,z0:-38,z1:38},kinds:[`checkpointhut`,`drum`,`drumred`]}],pad:0,arms:[],corridors:[...gh([-50,28],[-25,26],5),...gh([-25,26],[8,0],5),...gh([25,50],[25,25],5),...gh([25,25],[8,0],5),...gh([-25,25],[25,25],4),...gh([25,25],[25,-25],4),...gh([25,-25],[-25,25],4),{from:[-28,-150],to:[44,150],half:7}],lanes:[],holds:[{id:`zone-2`,x:8,z:0,r:30,planOnly:!0},{id:`line-2`,x:14.5,z:39.4,r:30,planOnly:!0}],centre:{x:8,z:0,ringR:[8.5,9],roseR:3,rays:8,inlay:!1},beds:[...bh.filter(e=>Math.abs(e.x-8)<=30.7&&Math.abs(e.z)<=36.7).map((e,t)=>Sh(e.x,e.z,`palm-${t}`)),...xh.map((e,t)=>Sh(e.x,e.z,`island-${t}`,2))],paving:[],strips:[{from:[37.6,-14],to:[40.5,-2],width:3.6,kind:`pavers`},{from:mh(37.6,-14),to:mh(40.5,-2),width:3.6,kind:`pavers`}],monument:null,trees:{species:`palm`,scale:[.95,1.1],stations:[...bh,...xh]},furniture:hh([{kind:`bench`,x:44,z:13,yawDeg:-76.5},{kind:`bench`,x:38.5,z:14.5,yawDeg:-76.5},{kind:`bench`,x:-19.5,z:32.5,yawDeg:180}]),parking:hh([{kind:`pickup`,x:40,z:9.5,yawDeg:193.5},{kind:`jeep`,x:40,z:3.5,yawDeg:193.5}]),bayMarks:[],lamps:[],fountainRing:null,steps:[],lawns:[],targets:{records:12,benches:4,lawnM2:0,lampsAround:0,openShare:.3,largestDisc:21}}]},wh=Object.freeze({urban:Tm,ruinspires:Lm,cliffbridge:Wm,blackglass:Gm,polders:$m,autumn:ih,delta:ph,badlands:Ch});Object.freeze(Object.keys(wh));function Th(e){return globalThis.__cotCivicOff===!0?null:e&&wh[e]||null}function Eh(e){return Th(e)?.areas.flatMap(e=>e.lawns)??[]}function Dh(e){return Th(e)?.areas.map(e=>e.paved)??[]}const Oh=[];function kh(e){return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Ah=1024;function jh(e){return(e??[]).filter(e=>e.polygon.length>=3&&e.stepM>0).map(e=>{let t=Float64Array.from(e.polygon.map(e=>e[0])),n=Float64Array.from(e.polygon.map(e=>e[1]));return{xs:t,zs:n,minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n),feather:Math.max(1,e.feather??24),stepM:e.stepM,riserGrade:e.riserGrade??.6,minGrade:e.minGrade??.05,fullGrade:Math.max((e.minGrade??.05)+.01,e.fullGrade??.1),settlement:Ph(e.settlement??0,0,1),ramps:(e.ramps??[]).filter(e=>e.nodes.length>=2).map(e=>{let t=Math.max(.5,e.halfWidth??1.6),n=Math.max(.5,e.feather??2),r=t+n,i=e.nodes.map(e=>e[0]),a=e.nodes.map(e=>e[1]);return{nodes:e.nodes,halfWidth:t,feather:n,minX:Math.min(...i)-r,maxX:Math.max(...i)+r,minZ:Math.min(...a)-r,maxZ:Math.max(...a)+r}})}})}function Mh(e,t,n,r,i){let a=i;for(let i of e){if(n<i.minX||n>i.maxX||r<i.minZ||r>i.maxZ)continue;let{nodes:e,halfWidth:o,feather:s}=i,c=0,l=0,u=0;for(let t=0;t+1<e.length;t++){let i=e[t][0],a=e[t][1],d=e[t][2],f=e[t+1][0]-i,m=e[t+1][1]-a,h=f*f+m*m,g=h>0?Ph(((n-i)*f+(r-a)*m)/h,0,1):0,_=p(n-i-f*g,r-a-m*g);if(_>=o+s)continue;let v=1-$(o,o+s,_);c+=v,l+=v*(d+(e[t+1][2]-d)*g),u=Math.max(u,v)}u>0&&(a+=(l/c-a)*u*t)}return a}function Nh(e,t,n){let r=null;for(let i of e){if(t<i.minX||t>i.maxX||n<i.minZ||n>i.maxZ)continue;let{xs:e,zs:a}=i,o=e.length,s=!1,c=1/0;for(let r=0,i=o-1;r<o;i=r++){let o=e[r],l=a[r],u=e[i],d=a[i];l>n!=d>n&&t<(u-o)*(n-l)/(d-l)+o&&(s=!s);let f=u-o,p=d-l,m=f*f+p*p,h=m>0?Math.max(0,Math.min(1,((t-o)*f+(n-l)*p)/m)):0,g=t-o-f*h,_=n-l-p*h;c=Math.min(c,g*g+_*_)}if(!s)continue;let l=$(0,i.feather,Math.sqrt(c));(!r||l>r.weight)&&(r={zone:i,weight:l})}return r&&r.weight>0?r:null}function $(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ph(e,t,n){return e<t?t:e>n?n:e}function Fh(e,t,n,r,i){let a=e[n]+(e[n+1]-e[n])*r;return a+(e[n+t]+(e[n+t+1]-e[n+t])*r-a)*i}function Ih(e,t,n,r,i,a,o){return e||t?Fh(n,r,i,a,o):1/0}function Lh(e,t,n){return e&&t>0?1-$(18,64,n):1}function Rh(e,t,n,r,i){return e===null||t&&n?1:1-r*i}function zh(e,t,n,r,i,a){if(e===null||i<=0)return 0;let o=$(e,e+32,r);return(t===`alpine`||t===`blackglass`||t===`titan_gorge`||t===`skybridge`||t===`badlands`)&&n?Math.min(o,i,a):o*i*a}function Bh(){let e=[];for(let t=-512;t<=512;t+=32)e.push([10+26*y(t*.0062)+8*y(t*.017+2.1),t]);let t=[];for(let e=-512;e<=512;e+=32)t.push([e,46+34*y(e*.0043+1)+7*y(e*.013-.6)]);return[e,t]}function Vh(e,t,n=!0){let r=[],i=e.jitter??2.5,a=e=>typeof e==`number`?{at:e,lo:-512,hi:512}:{at:e.at,lo:e.lo??-512,hi:e.hi??512};for(let o=0;o<e.xs.length;o++){let{at:s,lo:c,hi:l}=a(e.xs[o]),u=[];for(let e=c;e<=l;e+=32)u.push([s+y(e*.011+o*2.3)*i,e]);t.push(u.length),n&&u.length&&u[u.length-1][1]<l&&u.push([s+y(l*.011+o*2.3)*i,l]),r.push(u)}for(let o=0;o<e.zs.length;o++){let{at:s,lo:c,hi:l}=a(e.zs[o]),u=[];for(let e=c;e<=l;e+=32)u.push([e,s+y(e*.011+o*1.7)*i]);t.push(u.length),n&&u.length&&u[u.length-1][0]<l&&u.push([l,s+y(l*.011+o*1.7)*i]),r.push(u)}return r}function Hh(e){let t=[];for(let n of e||[]){if(!Array.isArray(n)||n.length<2)continue;let e=[];for(let t=0;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1],s=Math.max(1,Math.ceil(p(a-r,o-i)/32));for(let t=0;t<s;t++){let n=t/s;e.push([r+(a-r)*n,i+(o-i)*n])}}let r=n[n.length-1];e.push([r[0],r[1]]),t.push(e)}return t}function Uh(e,t){let n=new ze({random:kh((t^3023317)>>>0)}),r=[],i=[];for(let t=0;t<e.length;t++){let a=e[t];if(!(a.length<2))for(let e of[0,a.length-1]){let[o,s]=a[e];if(Math.max(Math.abs(o),Math.abs(s))<488)continue;let c=a[e===0?Math.min(a.length-1,2):Math.max(0,a.length-3)],l=o-c[0],u=s-c[1],d=p(l,u);if(d<1)continue;l/=d,u/=d;let f=Math.abs(o)>=Math.abs(s),m=f?Math.sign(o):0,h=f?0:Math.sign(s);if(l*m+u*h<.35||i.some(([e,t])=>p(e-o,t-s)<30))continue;i.push([o,s]);let _=/* @__PURE__ */ new Float64Array(19),b=/* @__PURE__ */ new Float64Array(19),x=/* @__PURE__ */ new Float64Array(19);_[0]=o,b[0]=s;let S=g(u,l),C=g(h,m);for(let r=1;r<=18;r++)S+=n.noise(r*.43+t*3.1,e*7.7+.5)*.16,S=C+Ph(g(y(S-C),v(S-C)),-.95,.95),_[r]=_[r-1]+v(S)*40,b[r]=b[r-1]+y(S)*40,x[r]=x[r-1]+40;let w=1/0,T=-1/0,E=1/0,D=-1/0;for(let e=0;e<=18;e++)w=Math.min(w,_[e]),T=Math.max(T,_[e]),E=Math.min(E,b[e]),D=Math.max(D,b[e]);r.push({xs:_,zs:b,ss:x,route:t,minX:w,maxX:T,minZ:E,maxZ:D})}}return r}const Wh={hillScale:1,microScale:1,rimH:24,village:{x0:-60,x1:80,z0:-40,z1:120,cx:10,cz:40,feather:42,flatten:.85},marshes:[{x:220,z:-140,r:38},{x:-190,z:-210,r:48},{x:-330,z:330,r:30}],lakes:[],frozenMarshes:!1,dunes:null,mesas:null,landforms:[],roads:`country`},Gh={player:{x:14,z:-78},enemies:[{x:-30,z:320},{x:140,z:350},{x:265,z:235},{x:-215,z:270},{x:-330,z:140},{x:330,z:130},{x:15,z:430}]};function Kh(e=null,t=!0){let r={...Wh,...e?.terrain??{}};r.landforms=(r.landforms||[]).map(e=>{if(e.path){if(e.kind!==`ridge`)throw Error(`A landform path is for ridges (${e.kind})`);let t=Math.max(0,Math.min(.35,e.geology?.outline??0));if(e.widths&&e.widths.length!==e.path.length)throw Error(`A landform path takes one width per control point`);let n=e.widths?Math.max(...e.widths):e.width||45,r=Od(e.path,Math.max(1,n)*(1+t)+4);return{...e,x:r.cx,z:r.cz,length:r.length,yawDeg:0,_c:1,_s:0,_path:r,_bounds:Ad(r),...e.widths?{_widths:Float64Array.from(e.widths)}:{}}}let t=n.degToRad(e.yawDeg||0),r=e.relief?{...e,_c:v(t),_s:y(t),_relief:yd(e.relief)}:{...e,_c:v(t),_s:y(t)};return r._bounds=Zh(r),r});let i={...Wh.village,...r.village||{}},a=e&&e.spawns||Gh,o={...a.player},s=a.enemies.map(e=>({...e})),c=0,l=0;for(let e of s)c+=e.x,l+=e.z;c/=s.length||1,l/=s.length||1,o.yaw=g(c-o.x,l-o.z);for(let e of s)e.yaw=g(o.x-e.x,o.z-e.z);let u,d=null,f=[];if(r.roads===`country`||!r.roads)u=Bh();else{u=[],r.roads.grid&&u.push(...Vh(r.roads.grid,f,t));let n=u.length;r.roads.paths&&u.push(...Hh(r.roads.paths));let i=e?.id&&wu[e.id]||null;r.roads.paths&&(r.roads.pathStyles?.some(e=>!!e)||i?.some(e=>!!e))&&(d=Array(n).fill(null),r.roads.paths.forEach((e,t)=>{if(!Array.isArray(e)||e.length<2)return;let n=r.roads===`country`?null:r.roads?.pathStyles?.[t]??null,a=i?.[t]??null;d.push(n?n.surface||!a?n:{...n,surface:a,catalogue:!0}:a?{surface:a,catalogue:!0}:null)}))}u.length===0&&(u=Bh());let p=t?Lu(e?.id,u):u,m=fd(e?.id,u,p,ld(u,p,f));return{village:i,marshes:(r.marshes||[]).map(e=>Object.assign({dip:2.6},e)),lakes:(r.lakes||[]).map(e=>({...e})),spawns:{player:o,enemies:s},roads:p,...d&&d.length===p.length?{roadStyles:d}:{},...m?{roadStations:m}:{},...r.railSpurs?.length?{railSpurs:r.railSpurs}:{},...Eh(e?.id).length?{civicGround:{lawns:Eh(e?.id),paved:Dh(e?.id)}}:{},terrain:r}}function qh(e,t){if(!Vu(t))return null;let n=e.roads,r=Lu(t,n);if(r===n)return null;e.roads=r;let i=ld(n,r);return i&&(e.roadStations=i),n}function Jh(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=Ph(l,0,1);let u=n+o*l-e,d=r+s*l-t;return{d:Math.sqrt(u*u+d*d),t:l}}function Yh(e,t,n,r,i){for(let a=0;a<r.length;a++){let o=r[a],s=p(e-o.x,t-o.z);if(s>=o.baseR)continue;let c=s<=o.crestR?0:(s-o.crestR)/Math.max(.01,o.baseR-o.crestR),l=.125,u=1/.875,d=c<l?1-u*c*c/(2*l):c>.875?u*(1-c)*(1-c)/(2*l):1-u*(l/2+(c-l));n+=(i[a]-n)*d}return n}const Xh={lx:0,lz:0};function Zh(e){if(e._relief)return null;let t,n;if(e.kind===`gorge`){let r=e.length||700,i=e.width||90;if(!(r>0)||!(i>0))return null;if(t=r*.5,!e.wall&&!e.meander)n=i;else{let t=e.wall?e.wall[0]:.65,r=e.wall?e.wall[1]:1;if(!(r>t))return null;n=i*r+Math.max(0,-(e.meander||0))}}else if(e.kind===`ridge`){let r=Math.max(1,(e.length||100)*.5),i=Math.max(1,e.width||45);if(t=r,n=i,e.geology){let a=Math.max(0,Math.min(.35,e.geology.outline??0));n=i*(1+a)+.5,e.geology.cliffEnd===`nose`&&(t=Math.max(r,Math.max(0,r-i*(1+a))+n))}}else{let r=Math.max(1,e.rx||e.r||70),i=Math.max(1,e.rz||e.r||r),a=1;if(e.geology){let t=e.geology,n=Math.max(0,Math.min(.35,t.outline??0)),r=t.fans&&t.gullies&&(e.height||0)>0?t.fans:null,i=r?Math.max(.05,Math.min(.6,r.reach??.3)):0;a=(1+n)*(1+i)+.01}t=r*a,n=i*a}let r=Math.abs(e._c??1),i=Math.abs(e._s??0),a=r*t+i*n+1,o=i*t+r*n+1;return!Number.isFinite(a)||!Number.isFinite(o)?null:[e.x-a,e.x+a,e.z-o,e.z+o]}function Qh(e,t,r,i=`authored-relief`){if(i===`authored-relief`&&e._relief)return(e.height||0)*wd(e._relief,t,r);let a=t-e.x,o=r-e.z,s=e._c??v(n.degToRad(e.yawDeg||0)),c=e._s??y(n.degToRad(e.yawDeg||0)),l=a*s+o*c,u=-a*c+o*s;if(e._path){if(!jd(e._path,t,r,Xh))return 0;l=Xh.lx,u=Xh.lz}let d=e.height||0;if(e.kind===`gorge`){let t=1-$((e.length||700)*.36,(e.length||700)*.5,Math.abs(l));if(!e.wall&&!e.meander){let n=1-$((e.width||90)*.65,e.width||90,Math.abs(u));return d*t*n}let n=e.width||90,r=e.wall?e.wall[0]:.65,i=e.wall?e.wall[1]:1,a=.55*y(l/41+.7)+.3*y(l/17.3+2.3)+.15*y(l/7.9+4.1),o=-(e.meander||0)*$(0,30,Math.abs(l))*(.5+.5*a),s=1-$(n*r+o,n*i+o,Math.abs(u));return d*t*s}if(e.kind===`ridge`){let t=Math.max(1,(e.length||100)*.5),n=Math.max(1,e.width||45),r=1-$(t*.72,t,Math.abs(l));if(e.dune)return If(e,l,u,r)??0;if(e.geology)return vf(e,l,u,r)??0;let i=1-$(n*.22,n,Math.abs(u)),a=i*i*(3-2*i);return d*r*a}if(e.dune)return If(e,l,u,1)??0;if(e.geology)return df(e,l,u)??0;let f=Math.max(1,e.rx||e.r||70),p=Math.max(1,e.rz||e.r||f),m=1-$(.12,1,Math.sqrt(l*l/(f*f)+u*u/(p*p)));return d*m*m*(3-2*m)}function $h(e=1337,t=null){let n=eg(e,t),r=n.next();for(;!r.done;)r=n.next();if(!(`size`in r.value))throw Error(`Incomplete live terrain field`);return r.value}function*eg(e=1337,t=null,n=!1){let r=Kh(t,!n&&!Vu(t?.id)),i=n?null:qh(r,t?.id),a=r.terrain,s=t?.id===`badlands`&&a.redrockCanyon===!0,c=au(a.hardstands),l=du(a.railSpurs),u=hu(a.railSpurs),d=new Float64Array(u?u.length:0),f=null,m=!1,_=!1,b=a.mounds??[],x=null,S=Rf(a.canals),C=Qf(a.paddies),w=r.village,T=r.marshes,E=jh(a.terraces),D=.3,O=/* @__PURE__ */ new Map;function k(e){let t=T[e].sorFlat,n=O.get(t);if(n!==void 0)return n;let r=1/0,i=0;for(let e of T){if(e.sorFlat!==t)continue;i=Math.max(i,e.sorSinkM??.35);let n=Math.max(12,Math.ceil(Math.PI*e.r));for(let t=0;t<n;t++){let i=t/n*Math.PI*2,a=xl(e,i),o=e.x+v(i)*a,s=e.z+y(i)*a;if(T.some(t=>t!==e&&t.sorFlat!==void 0&&Sl(t,o,s,1)<.999))continue;let c=be(W,o,s),l=xe(o,s);r=Math.min(r,Xe(o,s,bt(o,s,c,l),c,l,0))}}let a=r-i;return O.set(t,a),a}let A=-1;function j(e,t){let n=0;A=-1;for(let r=0;r<T.length;r++){let i=T[r];if(i.sorFlat===void 0)continue;let a=Sl(i,e,t,1);if(a>=1)continue;let o=Math.min(1,(1-a)/D),s=o*o;s>n&&(n=s,A=r)}return n}let M=T.some(e=>e.sorFlat!==void 0);function N(e,t){let n=j(e,t);if(A<0)return 0;let r=Nt(e,t)-k(A),i=Math.sqrt(n);return r<=.02?.36+.64*i:.26*Math.min(1,i*3)*(1-$(.02,.35,r))}let P=r.lakes,F=r.spawns.player,I=r.spawns.enemies,L,R=()=>{if(L!==void 0)return L;if(!t?.assaultTrenches)return L=null;let{alpha:e,bravo:n}=$c({x:F.x,z:F.z},I.map(e=>({x:e.x,z:e.z}))),r=el(e,n),i=r.lines.map(e=>xe(e.x,e.z)<.4),a=r.lines.filter((e,t)=>i[t]),o=r.lines.map((e,t)=>i[t]?{x:e.x,z:e.z}:null);return L=a.length?{lines:a,connector:r.connector,sectors:o}:null,L},ee,te=()=>{if(ee!==void 0)return ee;if(t?.fieldTrenches===!1)return ee=null;let e=Ee&&!Ne&&T.length>0,{alpha:n,bravo:r}=$c({x:F.x,z:F.z},I.map(e=>({x:e.x,z:e.z}))),i=R(),a=(e,t)=>{let n=0;for(let r=0;r<T.length;r++){let i=Ne?Ne[r*4+3]:1,a=Sl(T[r],e,t,i);a<1&&(n=Math.max(n,1-a)),Ne&&a<i&&(n=Math.max(n,$(i,Nl,a)))}return(1-xe(e,t))*(1-n)},o=nl(n,r).lines.filter(e=>{for(let t=-2;t<=2;t++){let n=t/2*e.halfLengthM,r=e.x+e.lx*n,i=e.z+e.lz*n;if(Math.max(Math.abs(r),Math.abs(i))>455||xe(r,i)>=.4||be(U,r,i)<26||en(r,i)>.02||a(r,i)<.75||P.some(e=>Sl(e,r,i,1.25)<1.25)||T.some(e=>Sl(e,r,i,1.25)<1.25))return!1}return!i||!i.lines.some(t=>p(t.x-e.x,t.z-e.z)<t.halfLengthM+e.halfLengthM+10)}),s=o.length?{lines:o,connector:null,profile:tl.profile}:null;return e||(ee=s),s},z=new ze({random:kh((e^2654435769)>>>0)}),B=Uh(r.roads,e),V=(a.railSpurs??[]).flatMap(e=>{let t=e.path[e.path.length-1],n=e.path[e.path.length-2];if(!t||!n||Math.max(Math.abs(t[0]),Math.abs(t[1]))<508)return[];let r=p(t[0]-n[0],t[1]-n[1])||1,i=(t[0]-n[0])/r,a=(t[1]-n[1])/r,o=[],s=[];for(let e=0;e<=900;e+=40)o.push(t[0]+i*e),s.push(t[1]+a*e);return[{xs:o,zs:s,minX:Math.min(...o),maxX:Math.max(...o),minZ:Math.min(...s),maxZ:Math.max(...s),holdM:320}]}),H=Kr(e,a.rimH,Ur(t?.horizon?.style,a.border,t?.id),[...B,...V]),ne=e=>{let t=$(430,512,e);return t*t*a.rimH},re=!1;function ie(e,t){let n=z.noise(e*.0016+13.7,t*.0016-4.2)*80,r=z.noise(e*.0016-27.1,t*.0016+9.3)*80,i=1-Math.abs(z.noise((e+n)*.0026+51,(t+r)*.0026-33)),a=i*i*6.5,o=z.noise(e*.0038+101,t*.0038-71)*8.5,s=z.noise(e*.0079-11,t*.0079+177)*4.1,c=a+o+s;c+=z.noise(e*.0152+301,t*.0152+41)*1.9,c+=z.noise(e*.0313-222,t*.0313-97)*.85,c+=z.noise(e*.064+77,t*.064+13)*.35,c+=z.noise(e*.131-8,t*.131+259)*.14;let l=a*.5+o+s*.45;return{d:c,s:l}}let U=(/* @__PURE__ */ new Float32Array(66049)).fill(1e9),ae=/* @__PURE__ */ new Float32Array(66049),oe=/* @__PURE__ */ new Int16Array(66049),se=/* @__PURE__ */ new Int16Array(66049),ce=/* @__PURE__ */ new Float32Array(66049),W=/* @__PURE__ */ new Float32Array(66049),le=!n&&r.roadStyles?.some(e=>(e?.crownLiftM??0)>0)?r.roadStyles:null,ue=le?/* @__PURE__ */ new Float32Array(66049):null,de=le?/* @__PURE__ */ new Float32Array(66049):null,G=r.roads,fe=G.reduce((e,t)=>e+Math.max(0,t.length-1),0)+257+1+129,pe=0,me=[F,...I].map(e=>[e.x,e.z,w.cx,w.cz]);function he(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;for(let i=0;i<257;i++){let a=i*4-512;for(let l=0;l<257;l++){let u=l*4-512,d=i*257+l,f=c>0?((u-n)*o+(a-r)*s)/c:0;f=Ph(f,0,1);let p=n+o*f-u,m=r+s*f-a,h=Math.sqrt(p*p+m*m);h<U[d]&&(U[d]=h,oe[d]=e,se[d]=t,ce[d]=f)}}}function*ge(){for(let e=0;e<G.length;e++){let t=G[e];for(let n=0;n<t.length-1;n++)he(e,n,t[n][0],t[n][1],t[n+1][0],t[n+1][1]),yield++pe/fe}for(let e=0;e<257;e++){let t=e*4-512;for(let n=0;n<257;n++){let r=n*4-512,i=e*257+n,a=0;for(let e of me){let{d:n}=Jh(r,t,e[0],e[1],e[2],e[3]);a=Math.max(a,1-$(8,30,n))}W[i]=a}yield++pe/fe}}yield*ge();function _e(){return n||a.roads===`country`||!a.roads.paths?null:sd(t?.id,G,a.roads.paths,a.roads.grid?a.roads.grid.xs.length+a.roads.grid.zs.length:0,a.rimH,W,257,Ah)}let ve=i?null:_e(),ye=ve!==null&&td(t?.id);function be(e,t,n){let r=Ph((t+512)/4,0,255.9999),i=Ph((n+512)/4,0,255.9999),a=r|0,o=i|0,s=r-a,c=i-o,l=o*257+a,u=e[l]+(e[l+1]-e[l])*s;return u+(e[l+257]+(e[l+257+1]-e[l+257])*s-u)*c}function K(e,t){let n=z.noise(e*9e-4+77,t*9e-4-31)*95;return z.noise((e+n)*.0014-310,(t-n*.8)*.0014+208)*.5+.5}let q=ie(w.cx,w.cz).s;function xe(e,t){let n=Math.max(w.x0-e,e-w.x1,0),r=Math.max(w.z0-t,t-w.z1,0);return(1-$(0,w.feather,p(n,r)))*(w.flatten??.85)}let Se=/* @__PURE__ */ new Float64Array(8),we=[F,...I],Te=new Float64Array(Math.max(1,P.length)),Ee=!!t?.splat?.seaLake&&!a.frozenMarshes,De=Ee||!!a.paddies?.length&&!a.frozenMarshes,Oe=De?Jn(t?.id||``).depthM:0,ke=t?.splat?.seaRamp?.[0]??.4,Ae=t?.splat?.seaRamp?.[1]??.78,je=kl(.45,1,ke),Me=null,Ne=null,Pe=null,Fe=P.some(e=>e.radii!==void 0),Ie={height:0,wetness:0},Le={level:0,coverage:0,lift:0,beyondM:1/0,shoreLevel:0},Re=Gl(P,null),Be=(e,t)=>Re?Kl(Re,e,t):null,Ve=(e,t)=>{let n=Be(e,t);if(!n)return Tl(T,P,e,t);let r=0;for(let i=0;i<n.length;i++)if(r=Math.max(r,Cl(P[n[i]],e,t,!0)),r===1)return 1;for(let n=0;n<T.length;n++)if(r=Math.max(r,Cl(T[n],e,t,!1)),r===1)return 1;return r},He=null,Ue=null,We=`legacy-support`,Ge=Math.ceil(T.length/32),Ke=Oh,qe={span:0,approach:0,deckY:0};function Je(e,t){let n=qe;n.span=0,n.approach=0,n.deckY=0;for(let r=0;r<Ke.length;r++){let i=Ke[r],a=e-i.x,o=t-i.z,s=Math.abs(a*i.ux+o*i.uz);if(!(s>=i.halfLength+i.approachM)&&!(Math.abs(a*i.uz-o*i.ux)>18))return n.deckY=i.deckY,s<i.halfLength?(n.span=1-$(i.halfLength-3,i.halfLength,s),n.approach=1):n.approach=1-$(i.halfLength,i.halfLength+i.approachM,s),n}return n}function Ye(e,t){for(let n=0;n<Ke.length;n++){let r=Ke[n],i=e-r.x,a=t-r.z;if(Math.abs(i*r.ux+a*r.uz)<=r.halfLength&&Math.abs(i*r.uz-a*r.ux)<=r.halfWidth)return r}return null}function Xe(e,t,n,r,i,o){let c=1;if(s&&(n+=mn(e,t)),a.dunes||a.mesas||a.landforms.length)for(let n=0;n<we.length;n++){let r=e-we[n].x,i=t-we[n].z;if(r*r+i*i>=8100)continue;let a=p(r,i);a<90&&(c=Math.min(c,$(36,90,a)))}if(a.dunes){let o=1-Math.abs(z.noise(e*.0021+402,t*.0046+91)),s=1-Math.abs(z.noise((e-12.8)*.0021+402,(t-9.6)*.0046+91)),l=z.noise(e*.0064-55,t*.0064+233)*.5+.5,u=o*.62+s*.38,d=s*.65+o*.35,f=u*u*(3-2*u),p=Ph((f-d*d*(3-2*d))*2,-.28,.28),m=f*a.dunes.amp*(.7+l*.5)*(1+p*.55);m+=$(.55,.95,f)*z.noise(e*.041+17,t*.041-63)*.45*a.dunes.amp*.08,n+=m*(1-r*.7)*(1-i)*c}if(a.mesas){let s=K(e,t),l=a.mesas.thr1-a.mesas.thr0,u=a.mesas.wallWidth??.42,d=a.mesas.tierWidth??.045,f=$(a.mesas.thr0,a.mesas.thr0+l*u,s);if(a.mesas.capCliff){let e=a.mesas.capCliff,t=e.share??.3,n=e.from??.84,r=e.to??.92,i=Ph((s-a.mesas.thr0)/(l*u),0,1);f=(1-t)*$(0,n,i)+t*$(n,r,i)}let p=$(a.mesas.thr1+.04,a.mesas.thr1+.04+d,s),m=a.mesas.tierScale??.45,h=.97+.03*z.noise(e*.012+31,t*.012-74),g=1-r*(1-(a.mesas.corridorFloor??0));n+=(f+p*m)*a.mesas.amp*h*g*(1-i)*(1-o)*c}let l=0,u=0;for(let s=0;s<a.landforms.length;s++){let d=a.landforms[s],f=d._bounds;if(f&&(e<f[0]||e>f[1]||t<f[2]||t>f[3]))continue;let p=d.corridorScale??.62,m=d.settlementScale??.45,h=d.wetScale??.3,g=(1-r*(1-p))*(1-i*(1-m))*(1-o*(1-h)),_=Qh(d,e,t,We)*c*g;d.union===`carve`?_<u&&(u=_):d.union?_>l&&(l=_):n+=_}return n+l+u}function Ze(e,t,n,r){let i=$e(e,t);if(i<=0)return n;let a=Qe(e,t,n,r);return i>=1?a:n+(a-n)*i}function Qe(e,t,n,r){let i=Le.level,a=Le.coverage,o=Le.lift,s=Le.beyondM,c=Le.shoreLevel;if(r&&Me!==null){(Ie.bedCoverage??0)>a&&(a=Ie.bedCoverage,i=Ie.bedLevel);let e=Ie.liftWeight??0;o=1-(1-o)*(1-e),(Ie.shoreBeyondM??1/0)<s&&(s=Ie.shoreBeyondM,c=Ie.shoreLevel)}if(a>0){let r=$(ke,Ae,en(e,t)),a=i+Oe;return r>0?Al(a,Oe,r):Math.max(n,a+El)}let l=o>0?n+(Oe+El)*o:n;return s<4?jl(c+Oe,l,s):l}function $e(e,t){return 1-$(480,508,Math.max(Math.abs(e),Math.abs(t)))}function et(e,t,n,r,i,o,s,c,l,u,d,f,m,h=0){let g=0,_=!1;c&&f>0&&r<1&&(g=Fh(ae,257,l,u,d)+h,_=!0,n+=(g-n)*f*(1-r));let v=0;o&&(Wl(P,Te,Pe,Fe,e,t,n,i,Ie,Be(e,t),Me),n=Ie.height,v=Ie.wetness),Oe>0&&(Me!==null||Ne!==null)&&(n=Ze(e,t,n,o));let y=1;if(s){let r=v>0?676:484;for(let i=0;i<we.length;i++){let a=e-we[i].x,o=t-we[i].z;if(a*a+o*o>=r)continue;let s=p(a,o);s<22&&(n+=(Se[i]-n)*(1-$(9,22,s))),v>0&&(y*=$(22,26,s))}}if(!c)return n;if(m<14){if(_||(g=Fh(ae,257,l,u,d)+h),Ke.length){let r=Je(e,t);g+=(r.deckY-g)*r.approach,n+=(g-n)*(1-$(3.8,14,m))*(1-r.span)}else n+=(g-n)*(1-$(3.8,14,m));if(ue){let r=Fh(ue,257,l,u,d)*(1-$(400,430,Math.max(Math.abs(e),Math.abs(t))));if(r>0){let i=Fh(de,257,l,u,d);n+=r*(1-$(i,i+6,m))*(Ke.length?1-Je(e,t).approach:1)}}}let b=tt(e,t,n,m,i,r,v,y),x=a.bridges?.length?Ye(e,t):null;return x?Math.min(b,x.deckY):b}function tt(e,t,n,r,i,a,o,s){if(r>4&&r<22){let c=o>0?1-$(ke,Ae,o*$(14,18,r)*s):1;if(c===0||a===1)return n;let l=.5+.5*z.noise(e*.031+71,t*.031-44),u=h(-(((r-7)/1.9)**2))*.26*l,d=-h(-(((r-11.5)/2.4)**2))*.2*(1-l*.5);n+=(u+d)*(1-i)*(1-a)*c}return n}function nt(e,t){let n=a.coastRimFadeM??0;if(n<=0)return 1;let r=1;for(let i=0;i<P.length;i++){let a=P[i],o=e-a.x,s=t-a.z,c=p(o,s)-xl(a,g(s,o))*.96;r=Math.min(r,$(0,n,c))}return r}function rt(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0;if(Ne)for(let l=0;l<T.length;l++){let u=T[l],d=l*4,f=Ne[d+3],p=Sl(u,e,t,f);if(p<1){let e=1-p;n+=u.dip*e*e*(3-2*e),r=Math.max(r,e)}if(p<f){let n=$(f,Nl,p),r=Ne[d]+Ne[d+1]*e+Ne[d+2]*t;i=Math.max(i,n);let l=n/Math.max(1e-9,1-n);o+=l,a+=r*l,p<=.94&&(s+=r,c++)}}let l;if(c)l=s/c;else{l=bt(e,t,0,0)-n,l=Xe(e,t,l,0,0,r);let s=Math.max(Math.abs(e),Math.abs(t)),c=H.liftAt(e,t,s);l+=c*(1-i)*(c>0?nt(e,t):1),ot||(l-=ct(e,t,l)),i>0&&(l+=(a/o-l)*i)}return Pe!==null&&(Wl(P,Te,Pe,Fe,e,t,l,0,it,Be(e,t)),l=it.height),l}let it={height:0,wetness:0},at=null,ot=!1;function st(){if(at)return at;let e=/* @__PURE__ */ new Float32Array(376);ot=!0;for(let t=0;t<376;t++){let n=t*10,r=Math.floor(n/940),i=n-r*940,a=r===0?-470+i:r===1?470:r===2?470-i:-470,o=r===0?470:r===1?470-i:r===2?-470:-470+i;e[t]=rt(a,o)}ot=!1;let t=/* @__PURE__ */ new Float32Array(376);for(let n=0;n<376;n++){let r=0;for(let t=-4;t<=4;t++)r+=e[(n+t+376)%376];t[n]=r/9}return at=t,t}function ct(e,t,n,r=1/0){if(Math.max(Math.abs(e),Math.abs(t))<=470||H.settings.classic)return 0;let i=Ph(e,-470,470),a=Ph(t,-470,470),o=p(e-i,t-a),s=$(260,540,o);if(s>=1)return 0;let c=st(),l=c.length,u=(a>=470?i+470:i>=470?940+(470-a):a<=-470?1880+(470-i):2820+(a+470))/10,d=Math.floor(u),f=u-d,m=n-(c[(d%l+l)%l]*(1-f)+c[((d+1)%l+l)%l]*f+2+o*.044);if(m<=-4)return 0;let h=m>=4?m:(m+4)**2/16,g=r<95?1-$(18,95,r):0;return h*$(0,40,o)*(1-s)*(1-g)}let lt=null;function ut(){if(lt)return lt;let e=[];lt=e;for(let t of B){let{xs:n,zs:r,ss:i}=t;if(Ee&&($t(n[1],r[1])?.wetness??0)>.2)continue;let a=/* @__PURE__ */ new Float64Array(19),o=/* @__PURE__ */ new Float64Array(19);for(let e=0;e<=18;e++)o[e]=rt(n[e],r[e]);a[0]=_t(Ph(n[0],-512,512),Ph(r[0],-512,512),!0,!0);for(let e=1;e<=18;e++){let t=0,n=0;for(let r=Math.max(1,e-2);r<=Math.min(18,e+2);r++)t+=o[r],n++;let r=40*.07;a[e]=Ph(t/n,a[e-1]-r,a[e-1]+r)}e.push({xs:n,zs:r,ys:a,ss:i,length:i[18],minX:t.minX,maxX:t.maxX,minZ:t.minZ,maxZ:t.maxZ})}return e}let dt={exit:-1,offset:0,y:0,along:0};function ft(e,t,n){let r=ut(),i=dt;i.exit=-1;let a=n;for(let o=0;o<r.length;o++){let s=r[o];if(!(e<s.minX-n||e>s.maxX+n||t<s.minZ-n||t>s.maxZ+n))for(let n=0;n<18;n++){let r=s.xs[n],c=s.zs[n],l=s.xs[n+1]-r,u=s.zs[n+1]-c,d=l*l+u*u,f=Ph(((e-r)*l+(t-c)*u)/d,0,1),m=e-(r+l*f),h=t-(c+u*f),g=p(m,h);g>=a||(a=g,i.exit=o,i.offset=l*h-u*m>=0?g:-g,i.y=s.ys[n]+(s.ys[n+1]-s.ys[n])*f,i.along=s.ss[n]+40*f)}}return i}function pt(e,t){let n=rt(e,t),r=ft(e,t,34);if(r.exit<0)return n;let i=lt[r.exit],a=(1-$(5,30,Math.abs(r.offset)))*(1-$(i.length*.62,i.length,r.along));return n+(r.y-n)*a}function mt(e,t,n){n[0]=0,n[1]=0;let r=Math.max(Math.abs(e),Math.abs(t))-512;if(r<-2)return n;let i=ft(e,t,40);if(i.exit<0)return n;let a=lt[i.exit];return n[0]=i.offset,n[1]=$(-2,6,r)*(1-$(a.length*.55,a.length*.95,i.along))*$(.45,.9,H.handOverAt(e,t)),n}function ht(e){let t=ut(),n={getHeightAt:Nt,getOutlandHeightAt:gn},r=new Float64Array(t.length).fill(1/0);if(t.length)for(let t=0;t<e.heights.length;t++){let i=e.positions[t*3],a=e.positions[t*3+2];if(Math.max(Math.abs(i),Math.abs(a))<514)continue;let o=ft(i,a,12);o.exit<0||o.along>=r[o.exit]||Math.abs(e.heights[t]-Ce(n,i,a))>1.5&&(r[o.exit]=o.along)}return{at(e,t,n){if(mt(e,t,n),n[1]<=0)return n;let i=r[dt.exit];return Number.isFinite(i)&&(n[1]*=1-$(i-100,i,dt.along)),n},lines:t.map((e,t)=>{let n=r[t];if(!Number.isFinite(n))return{xs:e.xs,zs:e.zs,length:e.length};let i=Math.min(18,Math.ceil(n/40))+1;return{xs:e.xs.slice(0,i),zs:e.zs.slice(0,i),length:Math.min(e.length,n)}})}}function gt(e,t,n,r=NaN){if(n[0]=0,n[1]=0,!u||!f)return n;let i=Math.max(Math.abs(e),Math.abs(t))-512;if(i<-40)return n;let a=40;for(let r of u){let o=e-r.ex,s=t-r.ez,c=o*r.ux+s*r.uz;if(c<-40||c>940)continue;let l=o*-r.uz+s*r.ux;Math.abs(l)>=a||(a=Math.abs(l),n[0]=l,n[1]=$(-2,6,i)*(1-$(900*.55,810,c))*$(.45,.9,H.handOverAt(e,t)))}if(n[1]>0&&Number.isFinite(r)){let i=bu(u,d,e,t,pt(e,t),f);n[1]*=1-$(.6,2,Math.abs(r-i))}return n}function _t(e,n,r,i,o=!0){e=Ph(e,-512,512),n=Ph(n,-512,512);let s=Ph((e+512)/4,0,255.9999),c=Ph((n+512)/4,0,255.9999),l=s|0,p=c|0,h=s-l,v=c-p,y=p*257+l,w=Fh(W,257,y,h,v),O=Ih(i,ye,U,257,y,h,v),A=xe(e,n),j=o?Ne:null,M=j?He:null,N=M?ql(e,n,Ah,Ge):0,P=0,F=M?M[N]:0,I=j?0:bt(e,n,w,A),L=0,ee=0,B=0,V=0,ie=-1,ae=0,oe=0,se=0,ce=0,le=0,ue=0;Le.level=0,Le.coverage=0,Le.lift=0,Le.beyondM=1/0,Le.shoreLevel=0;for(let t=0;t<T.length;t++){if(M){for(;!F&&++P<Ge;)F=M[N+P];if(!F)break;let e=F&-F;t=P*32+31-Math.clz32(e),F^=e}let r=T[t],i=t*4,a=j?j[i+3]:1,o=Sl(r,e,n,a);if(r.sorFlat!==void 0){let i=o<1?o:Sl(r,e,n,1.6);if(i<1){let e=Math.min(1,(1-i)/D),n=e*e;ee=Math.max(ee,r.dip*n),(n>B||ie<0)&&(B=n,ie=t)}i<1.6&&(V=Math.max(V,1-$(1,1.6,i)))}else if(o<1){let e=1-o,t=r.dip*e*e*(3-2*e);j?L+=t:I-=t,ae=Math.max(ae,e)}if(j&&o<a){let t=$(a,Nl,o),s=j[i]+j[i+1]*e+j[i+2]*n;oe=Math.max(oe,t);let c=t/Math.max(1e-9,1-t);if(ce+=c,se+=s*c,o<=.94&&(le+=s,ue++),r.sorFlat===void 0&&Oe>0){let t=Ml(wl(o,!1),ke,Ae);if(t>Le.coverage)Le.coverage=t,Le.level=s;else if(t===0){let t=Math.max(0,(o-je)*xl(r,g(n-r.z,e-r.x)));t<4&&t<Le.beyondM&&(Le.beyondM=t,Le.shoreLevel=s)}}}}if(ue)return Le.lift=1,et(e,n,le/ue,1,A,o,r,i,y,h,v,0,O);j&&(I=bt(e,n,w,A)-L),I=Xe(e,n,I,w,A,ae);let de=E.length?Nh(E,e,n):null;{let t=z.noise(e*.0104+610,n*.0104-320),r=z.noise(e*.0233-105,n*.0233+77),i=1-Math.abs(t);i*=i;let o=$(.42,.92,i)*(2.1+r*.8)-$(.55,.92,r)*1.5;o*=(1-w*.55)*(1-A)*(1-Math.max(ae,V))*a.microScale,de&&(o*=1-.85*de.weight),I+=o}{let t=z.noise(e*.143+88,n*.143-141),r=z.noise(e*.317-260,n*.317+33);I+=(t*.16+r*.07)*(1-A)*(1-Math.max(ae*.7,V))*a.microScale}if(de&&(I=vt(de,e,n,I,w,A,ae)),ie>=0){I-=ee;let e=k(ie);I<e&&(I=e)}let G=Math.max(Math.abs(e),Math.abs(n)),fe=i||re?H.liftAt(e,n,G):ne(G),pe=fe>0?nt(e,n):1,me=Lh(ye,w,O);I+=fe*(1-oe)*pe*Rh(ve,i,ye,w,me);let he=i&&G>470?ct(e,n,I,O)*(1-oe):0;I-=he;let ge=-he;if(ge<0&&G>470){let e=G-470;ge=Math.max(ge,-.12*(e<20?e*e/40:e-10))}if(oe>0){let e=se/ce;I+=(e-I)*oe,ae=Math.max(ae,oe),Le.lift=oe}let _e=zh(ve,t?.id,i,G,w,me);I=et(e,n,I,ae,A,o,r,i,y,h,v,_e,O,ge),Ue!==null&&hd(e,n)&&(I=_d(e,n,I,Ue,be(U,e,n)));let K=R();if(K){let t=il(e,n,K);t>0&&(I-=t*(1-A)*(1-ae))}if(i&&r){let t=te();if(t){let r=il(e,n,t);r>0&&(I-=r*(1-A)*(1-ae))}}if(m&&i&&r&&!_&&(I=bu(u,d,e,n,I,f)),C!==null&&i&&r&&(I=ep(C,e,n,I)),S!==null&&i&&r){let t=1-$(6,10,be(U,e,n));I=Bf(S,e,n,I,Oe,Ke.length?t*(1-Je(e,n).span):t)}return x!==null&&i&&r&&(I=Yh(e,n,I,b,x)),I}function vt(e,t,n,r,i,a,o){let s=yt(e,t,n,r,i,a,o);return e.zone.ramps.length?Mh(e.zone.ramps,e.weight,t,n,s):s}function yt(e,t,n,r,i,a,o){let s=e.zone,c=(1-i*.85)*(1-a*(1-s.settlement))*(1-o);if(c<=.001)return r;let l=(e,t)=>Xe(e,t,bt(e,t,i,a),i,a,o),u=l(t,n),d=p(l(t+2,n)-u,l(t,n+2)-u)/2,f=e.weight*c*$(s.minGrade,s.fullGrade,d);if(f<=.001)return r;let m=Ph(d/s.riserGrade,.12,.85),h=r/s.stepM,g=Math.floor(h),_=h-g;return r+((g+$(1-m,1,_))*s.stepM-r)*f}function bt(e,t,n,r){let{d:i,s:o}=ie(e,t),s=(i+(o-i)*(n*.72))*a.hillScale;return r>0&&(s+=(q*a.hillScale+(o-q)*(w.relief??.1)-s)*r),s}function xt(e){if(ud(t?.id))Kc(i??G,e);else for(let t of e)for(let e=0;e<4;e++){let e=t.slice();for(let n=1;n<t.length-1;n++)t[n]=e[n-1]*.25+e[n]*.5+e[n+1]*.25}}let St=[0,0,1e9];function Ct(e,t,n=G){let r=0,i=0,a=1e9;for(let o=0;o<n[e].length;o++)for(let s=0;s<n[t].length;s++){let c=p(n[e][o][0]-n[t][s][0],n[e][o][1]-n[t][s][1]);c<a&&(a=c,r=o,i=s)}return St[0]=r,St[1]=i,St[2]=a,St}function wt(e,n=G){if(ud(t?.id))Yc(n,e);else for(let t=0;t<n.length;t++)for(let r=t+1;r<n.length;r++){let[i,a,o]=Ct(t,r,n);if(o>40)continue;let s=(e[t][i]+e[r][a])*.5;for(let n=-3;n<=3;n++){let o=(1-Math.abs(n)/4)*.85;e[t][i+n]!==void 0&&(e[t][i+n]+=(s-e[t][i+n])*o),e[r][a+n]!==void 0&&(e[r][a+n]+=(s-e[r][a+n])*o)}}}function Tt(e,t){for(let n of a.bridges??[]){let r=e[n.route],i=t[n.route];if(!r||!i)continue;let a=n.yawDeg*Math.PI/180,o=v(a),s=y(a),c=n.spanM/2,l=c+4,u=_t(n.x-o*l,n.z-s*l,!1,!1),d=_t(n.x+o*l,n.z+s*l,!1,!1);for(let e=0;e<r.length;e++){let t=r[e][0]-n.x,a=r[e][1]-n.z,f=t*o+a*s;Math.abs(f)>c||Math.abs(t*s-a*o)>n.widthM/2||(i[e]=u+(d-u)*(f+l)/(2*l))}}}function Et(){let e=i??G,r=e.map(e=>e.map(([e,t])=>_t(e,t,!1,!1)));!n&&a.bridges?.length&&Tt(e,r),re=!n;let o=n?null:e.map(e=>e.map(([e,t])=>_t(e,t,!1,!1)));re=!1,o&&Tt(e,o);let s=(e,t)=>{if(!H.settings.classic){re=!0;for(let n=0;n<t.length;n++){let r=e[n],i=t[n],a=!1;for(let e=0;e<i.length;e++){let[t,n]=i[e];if(Math.max(Math.abs(t),Math.abs(n))<430)continue;let o=_t(t,n,!1,!1)+1.5;r[e]>o&&(r[e]=o,a=!0)}if(a)for(let e=0;e<2;e++)for(let t=1;t<i.length;t++){let n=e?i.length-1-t:t,a=e?n+1:n-1,o=p(i[n][0]-i[a][0],i[n][1]-i[a][1]);r[n]=Math.max(r[n],r[a]-.15*o)}}re=!1}};if(!n&&!i&&a.roads!==`country`&&a.roads.paths){let e=a.roads.grid?a.roads.grid.xs.length+a.roads.grid.zs.length:0;Bu(t?.id,G,r,a.roads.paths,e),o&&(Bu(t?.id,G,o,a.roads.paths,e),s(o,G))}if(xt(r),o&&xt(o),wt(r,e),o&&wt(o,e),i){if(ve=_e(),ye=ve!==null&&td(t?.id),Uu(i,G,r),o&&Uu(i,G,o),a.roads!==`country`&&a.roads.paths){let e=a.roads.grid?a.roads.grid.xs.length+a.roads.grid.zs.length:0;Bu(t?.id,G,r,a.roads.paths,e),o&&(Bu(t?.id,G,o,a.roads.paths,e),s(o,G))}Wu(t?.id,i,G,r),o&&Wu(t?.id,i,G,o)}if(n||(Xu(t?.id,G,r),Qu(t?.id,G,r),$u(t?.id,G,r)),o){Xu(t?.id,G,o),Qu(t?.id,G,o),$u(t?.id,G,o);for(let e=0;e<G.length;e++)for(let t=0;t<G[e].length;t++){let n=$(430,460,Math.max(Math.abs(G[e][t][0]),Math.abs(G[e][t][1])));n>0&&(r[e][t]+=(o[e][t]-r[e][t])*n)}}for(let e=0;e<66049;e++){let t=r[oe[e]],n=se[e];ae[e]=t[n]+(t[n+1]-t[n])*ce[e]}le&&Dt(le,r)}function Dt(e,t){let n=G.map((t,n)=>!((e[n]?.crownLiftM??0)>0)),r=G.map((r,i)=>{let a=e[i]?.crownLiftM??0;if(!(a>0))return r.map(()=>0);let o=e[i]?.crownRampM??40;return r.map(([e,r],s)=>{let c=1/0;for(let t=0;t<G.length;t++){if(!n[t])continue;let i=G[t];for(let t=0;t+1<i.length;t++)c=Math.min(c,Jh(e,r,i[t][0],i[t][1],i[t+1][0],i[t+1][1]).d)}return Ph(a-(t[i][s]-_t(e,r,!1,!1)),0,a)*$(8,8+o,c)})});for(let t=0;t<66049;t++){if(!(U[t]<1e8))continue;let n=oe[t],i=se[t],a=r[n];ue[t]=a[i]+(a[i+1]-a[i])*ce[t],de[t]=(e[n]?.widthM?Ph(e[n].widthM/2,2,9):3.85)+1.2}}Et(),i=null;function Ot(){if(a.hardstands?.length&&(iu(a.hardstands,U,ae,257,Ah,(e,t)=>be(ae,e,t)),!n&&a.roads!==`country`&&a.roads.paths&&c)){let e=a.roads.grid?a.roads.grid.xs.length+a.roads.grid.zs.length:0;Ju(t?.id,G,a.roads.paths,e,{size:257,mapSize:Ah,route:oe,segment:se,elevation:ae,sample:(e,t)=>be(ae,e,t)},c)}}Ot(),oe=null,se=null,ce=null;function kt(){for(let e=0;e<P.length;e++){let t=P[e],n=1/0;for(let e=0;e<12;e++){let r=e*Math.PI/6,i=xl(t,r)*.95,a=_t(t.x+v(r)*i,t.z+y(r)*i,!1,!1,!1);a<n&&(n=a)}Te[e]=t.level??Math.min(n,_t(t.x,t.z,!1,!1,!1))-(t.depth??1.4)}}function At(){for(let e=0;e<we.length;e++)Se[e]=_t(we[e].x,we[e].z,!1,!0)}kt(),At(),Ee&&P.length&&Il(P,Te);let jt=Ee?P.map((e,t)=>({...e,level:Te[t]})):[];Ee&&T.length&&(Ne=Vl(T,(e,t)=>_t(e,t,!1,!1,!1),jt),He=Yl(T,Ne,Ah)),jt.length&&(Oe>0&&(Me={depthM:Oe,rampStart:ke,rampEnd:Ae}),Pe=Bl(jt,(e,t)=>_t(e,t,!1,!1,!1)),Re=Gl(P,Pe));function Mt(){let e=[];for(let t of T){if(t.crossing!==`bridge`)continue;let n=1/0,r=t.x,i=t.z,a=1,o=0,s=-1;for(let e=0;e<G.length;e++){let c=G[e];for(let l=0;l<c.length-1;l++){let{d:u,t:d}=Jh(t.x,t.z,c[l][0],c[l][1],c[l+1][0],c[l+1][1]);if(u>=n)continue;let f=c[l+1][0]-c[l][0],m=c[l+1][1]-c[l][1],h=p(f,m);h<=0||(n=u,s=e,a=f/h,o=m/h,r=c[l][0]+f*d,i=c[l][1]+m*d)}}if(n>t.r)throw Error(`bridge station at ${t.x},${t.z} has no road inside its radius`);let c=0;for(let e of[-1,1])for(let n=0;n<=t.r*2;n+=.25)Tl(T,P,r+a*n*e,i+o*n*e)>ke&&(c=Math.max(c,n));let l=c+3,u=_t(r,i,!1,!1),d=u+Oe,f=Math.max(be(ae,r,i),d+(t.deckClearM??2.4)),m=8;for(let e of[-1,1]){let t=Math.abs(f-be(ae,r+a*l*e,i+o*l*e));m=Math.max(m,Math.min(60,t/.07))}e.push({x:r,z:i,ux:a,uz:o,route:s,halfLength:l,halfWidth:(t.deckWidthM??12.4)/2,deckY:f,bedY:u,waterY:d,approachM:t.approachM??m})}return e.length?Object.freeze(e):Oh}if(De&&Ne&&(Ke=Mt()),a.bridges?.length){let e=a.bridges.map(e=>{let t=e.yawDeg*Math.PI/180,n=v(t),r=y(t),i=e.spanM/2,a=_t(e.x,e.z,!1,!1),o=-1/0;for(let t=-i;t<=i;t+=2)for(let i of[-e.widthM/2,0,e.widthM/2])o=Math.max(o,_t(e.x+n*t-r*i,e.z+r*t+n*i,!0,!1));return o+=.08,{...e,ux:n,uz:r,halfLength:i,halfWidth:e.widthM/2,deckY:o,bedY:a,waterY:a}});Ke=Object.freeze([...Ke,...e])}if(t?.id===`copper_mesa`&&a.quarryBenches&&(Ue=_t(pd.x,pd.z,!0,!0)),u!==null){We=`authored-relief`;for(let e=0;e<u.length;e++)d[e]=_t(u[e].px,u[e].pz,!0,!0);m=!0,f=u.map((e,t)=>_u(e,d[t],pt))}if(b.length){let e=We;We=`authored-relief`,x=Float64Array.from(b,e=>_t(e.x,e.z,!0,!0)+e.height),We=e}if(C!==null){let e=We;We=`authored-relief`,$f(C,(e,t)=>_t(e,t,!0,!0)),S=Rf([...a.canals??[],...tp(C)]),We=e}We=`authored-relief`;let Nt=(e,t)=>_t(e,t,!0,!0),Pt=new o,J=1.2;if(n)return{getHeightAt:Nt,getNormalAt:Gt,getGroundType:Jt,_roadDist:(e,t)=>be(U,e,t)};let Ft=ll(Nt),It=1025,Lt=new Float32Array(It*It),Rt=/* @__PURE__ */ new Uint8Array(4096),zt=/* @__PURE__ */ new Uint8Array(131329);function Bt(e,t){let n=t*It+e,r=n>>>3,i=1<<(n&7);zt[r]&i||(Lt[n]=_t(e-512,t-512,!0,!0),zt[r]|=i)}function Vt(e,t){let n=e*16,r=t*16,i=Math.min(Ah,n+16),a=Math.min(Ah,r+16);for(let e=r;e<=a;e++)for(let t=n;t<=i;t++)Bt(t,e);Rt[t*64+e]=1}function Ht(e,t){let n=Ph(e+512,0,1023.9999),r=Ph(t+512,0,1023.9999),i=n|0,a=r|0,o=i/16|0,s=a/16|0;Rt[s*64+o]||(Bt(i,a),Bt(i+1,a),Bt(i,a+1),Bt(i+1,a+1));let c=n-i,l=r-a,u=a*It+i,d=Lt[u]+(Lt[u+1]-Lt[u])*c;return d+(Lt[u+It]+(Lt[u+It+1]-Lt[u+It])*c-d)*l}function*Ut(e){let t=/* @__PURE__ */ new Set;for(let n of e||[]){if(!n)continue;let e=Math.max(0,Number(n.radiusM)||0),r=Ph(Wt(n.x)+512-e,0,1023.9999),i=Ph(Wt(n.z)+512-e,0,1023.9999),a=Ph(Wt(n.x)+512+e,0,1023.9999),o=Ph(Wt(n.z)+512+e,0,1023.9999),s=(r|0)/16|0,c=(i|0)/16|0,l=(a|0)/16|0,u=(o|0)/16|0;for(let e=c;e<=u;e++)for(let n=s;n<=l;n++)t.add(e*64+n)}for(let e of t){let t=e%64,n=e/64|0;Rt[e]||(Vt(t,n),yield e)}}function Wt(e){return Number.isFinite(e)?e:0}function Gt(e,t){let n=Nt(e-J,t),r=Nt(e+J,t),i=Nt(e,t-J),a=Nt(e,t+J);return Pt.set(n-r,2*J,i-a).normalize()}let Kt=Eu(ml(t?.id??`verdant`,t?.splat));function qt(e,t){if(Kt===`earth`)return 0;let n=be(U,e,t);if(n<14)return 0;let r=De?en(e,t):Ve(e,t);return Ou(Kt,n,r,ke,Ae)}function Jt(e,t){if(be(U,e,t)<4.3||Ke.length&&Ye(e,t)!==null)return`hard`;let n=Be(e,t),r=n?n.length:P.length;for(let i=0;i<r;i++){let r=P[n?n[i]:i];if(Sl(r,e,t,.95)<.95)return a.softLakes?`soft`:`hard`}for(let n of T)if(Sl(n,e,t,.65)<.65)return a.frozenMarshes?`hard`:`soft`;return S!==null&&Vf(S,e,t)>.5?a.softLakes?`soft`:`hard`:`medium`}let Yt=ku(t?.splat,r.village);function Xt(e,t){let n=Jt(e,t);return n===`soft`&&Ee&&Zt(e,t)<=.02?`medium`:n}function Zt(e,t){if(!De)return 0;let n=en(e,t);return $(ke,Ae,n)}function Qt(e,t){if(C!==null&&Oe){let n=np(C,e,t);if(n===n)return Math.min(Kf,Yn(Zt(e,t),Oe))}return Oe?Yn(Zt(e,t),Oe):0}function $t(e,t){let n=0,r=0,i=Be(e,t),a=i?i.length:P.length;for(let o=0;o<a;o++){let a=i?i[o]:o,s=Cl(P[a],e,t,!0);s>n&&(n=s,r=Te[a])}if(Ne)for(let i=0;i<T.length;i++){let a=Cl(T[i],e,t,!1);if(a>n){n=a;let o=i*4;r=Ne[o]+Ne[o+1]*e+Ne[o+2]*t}}return n>0?{wetness:n,level:r}:null}function en(e,t){if(!Ee)return S===null?0:Vf(S,e,t)*$(9.5,10.5,be(U,e,t));let n=He?Jl(T,He,ql(e,t,Ah,Ge),Ge,e,t):Ve(e,t);if(He&&n<1){let r=Be(e,t),i=r?r.length:P.length;for(let a=0;a<i&&(n=Math.max(n,Cl(P[r?r[a]:a],e,t,!0)),n!==1);a++);}let r=S===null?0:Vf(S,e,t)*(Ke.length?Math.max($(9.5,10.5,be(U,e,t)),Je(e,t).span):$(9.5,10.5,be(U,e,t)));if(n<=0)return r;let i=$(14,18,be(U,e,t));if(n*=Ke.length?i+(1-i)*Je(e,t).span:i,n<=0)return r;for(let r of we){let i=e-r.x,a=t-r.z;if(i*i+a*a>=676)continue;let o=p(i,a);o<26&&(n*=$(22,26,o))}return r>n?r:n}function tn(e,t){if(S!==null&&Uf(S,e,t)||C!==null&&ap(C,e,t)||l!==null&&l(e,t)||m&&Su(u,d,e,t,nn,a.rimH+8,f))return!0;let n=Be(e,t),r=n?n.length:P.length;for(let i=0;i<r;i++){let r=P[n?n[i]:i];if(r.radii){if(Sl(r,e,t,1.04)<1.04)return!0;continue}let a=e-r.x,o=t-r.z;if(a*a+o*o<(r.r*1.04)**2)return!0}for(let n of T){if(n.sorFlat!==void 0)continue;let r=e-n.x,i=t-n.z,o=r*r+i*i;if(a.frozenMarshes&&o<n.r*n.r)return!0;let s=n.r*(Ee?1:.55);if((a.clearMarshVeg||Ee)&&o<s*s)return!0}return!!(M&&(j(e,t),A>=0&&Ht(e,t)-k(A)<=.03))}function nn(e,t){_=!0;let n=_t(e,t,!0,!0);return _=!1,n}function*rn(){let e=1/0,t=-1/0;for(let n=0;n<=128;n++){for(let r=0;r<=128;r++){let i=Nt(r*8-512,n*8-512);i<e&&(e=i),i>t&&(t=i)}yield++pe/fe}return[e,t]}yield++pe/fe;let[an,on]=yield*rn(),sn=a.mesas,cn=Ef(a.landforms),ln=cn&&a.landforms.some(e=>e.kind===`ridge`&&e.geology?.profile===`flow`)?cn:null,un=a.landformRock?kf(a.landforms):null;function dn(){if(!sn&&!ln&&!un)return null;let e=[0,0,0];return(t,n)=>{let r=0;if(sn){let e=K(t,n),i=sn.thr1-sn.thr0;r=$(sn.thr0-i*.55,sn.thr0+i*(sn.wallWidth??.42),e)}let i=$(408,468,Math.max(Math.abs(t),Math.abs(n)))*$(.35,.8,H.rimFactorAt(t,n));return un?Math.max(r,i,un(t,n)):ln?Math.max(r,i,ln(t,n,e)[0]):Math.max(r,i)}}let fn=dn(),pn=cm(Hp(t?.id),Nt,Ah/2),hn=typeof location<`u`&&/[?&]ground=legacy(&|$)/.test(location.search??``),gn=u===null?pt:(e,t)=>bu(u,d,e,t,pt(e,t),f);return{getHeightAt:Nt,getHeightAtFast:Ht,getContactHeightAt:Ft,warmFastTilesAround:Ut,getNormalAt:Gt,getGroundType:Jt,getDriveGroundType:Xt,getContactNormalAt:Ft.normalAt,getContactCellFlippedAt:Ft.cellFlippedAt,seedContactGrid:Ft.seedGrid,getOutlandHeightAt:gn,...u===null?{}:{getOutlandSeatWeightAt:(e,t)=>xu(u,d,e,t,pt,f)},getWaterMaskAt:Zt,getWaterDepthAt:Qt,getTrackSurfaceAt:qt,...C===null?{}:{getPaddyWaterLevelAt:(e,t)=>np(C,e,t),getPaddyWaterQuads:()=>ip(C)},getBorderHandOverAt:H.handOverAt,...H.settings.classic?{}:{getBorderWoodsAt:H.woodsAt,getBorderHedgeAt:H.hedgeAt,_borderParcelAt:H.parcelTintAt,_borderTrackAt:H.trackAt,_borderHedgeLines:H.traceHedgeLines,_borderFarmsteads:{count:H.settings.farms,style:H.settings.buildings,fieldAngle:H.fieldAngle,buildings:H.settings.farmBuildings!==!1}},_roadExitAt:mt,_roadExitLines:()=>ut().map(e=>({xs:e.xs,zs:e.zs,length:e.length})),_roadExitOnRing:ht,...u===null?{}:{_railExitAt:gt},...cn?{_geologyZoneAt:cn}:{},...t?.navigationWaterPolicy?{navigationWaterPolicy:t.navigationWaterPolicy}:{},bridgeDecks:Ke,size:Ah,minY:an,maxY:on,_roadDist:(e,t)=>be(U,e,t),getRoadPaveAt:(e,t)=>Yt(be(U,e,t),e,t,Ke.length>0&&Ye(e,t)!==null),_villageMask:xe,...pn&&!hn?{_landUseAt:(e,t,n)=>tm(pn,e,t,n),_landUseProfile:pn}:{},...(Mp(t?.id).cinderYard??0)>0&&!hn?{_yardWeedsAt:Ap}:{},assaultTrenchLines:R(),fieldTrenchLines:te(),_noVeg:c?(e,t)=>c(e,t)||tn(e,t):tn,...C===null?{}:{_treeClearAt:(e,t)=>op(C,e,t),_paddyRiceAt:(e,t,n)=>sp(C,e,t,n)},...(Mp(t?.id).swardSlope??0)>0&&!hn?{_swardSlope:(()=>{let e=tg(t?.sky),n=p(e.x,e.z)||1;return Object.freeze([e.x/n,e.z/n,Math.min(1,Mp(t?.id).swardSlope??0)])})()}:{},...fu(a.railSpurs),...u===null?{}:{_batterSeedAt:(e,t)=>Cu(u,d,e,t,nn,a.rimH+8,f)},_layout:r,...r.roadStations?{_createRoadPlacementSampler:function*(){return yield*eg(e,Au(t),!0)}}:{},_mesaW:fn,...De?{_waterWetnessAt:en,getOutlandWaterAt:$t,getWaterBodySurfaceAt:(e,t)=>{let n=S===null?NaN:Hf(S,e,t);if(n===n)return n;let r=$t(e,t);if(!r)return NaN;let i=$e(e,t),a=r.level+Oe;if(i>=1)return a;let o=Nt(e,t)+Qt(e,t);return o+(a-o)*i}}:{},...M?{_sorWetnessAt:N}:{}}}new c,new c;function tg(e){let t=(e?.sunAzimuthDeg??115)*Math.PI/180,n=(e?.sunElevationDeg??32)*Math.PI/180;return new o(y(t)*v(n),y(n),v(t)*v(n))}function ng(e,t){if(e?.splat?.seaLake&&!t._layout.terrain.frozenMarshes){let n=e.splat.seaRamp?.[0]??.4,r=0,i=1;for(let e=0;e<28;e++){let e=(r+i)/2;1-e*e*(3-2*e)>n?r=e:i=e}let a=(r+i)/2,o=[...(t._layout.lakes??[]).map(e=>({d:e,lake:!0})),...(t._layout.marshes??[]).map(e=>({d:e,lake:!1}))];if(o.length){let e=t._layout.lakes?.length??0,n=Gl(t._layout.lakes??[],null),r=Array.from({length:o.length-e},(t,n)=>e+n);return(e,t)=>{let i=32,s=n?Kl(n,e,t):null,c=s?s.length+r.length:o.length;for(let n=0;n<c;n++){let c=s?n<s.length?s[n]:r[n-s.length]:n,{d:l,lake:u}=o[c],d=Sl(l,e,t,1.32);if(!Number.isFinite(d))continue;let f=xl(l,g(t-l.z,e-l.x)),p=l.shelfM,m=u?p===void 0?.8:Math.min(.94,1-p/Math.max(1,f)):.45,h=(d-(m+a*((u?.96:1)-m)))*f;h<i&&(i=h)}return i<0?0:i}}}return null}function*rg(e){if(typeof e.getHeightAt!=`function`)return null;let t=-536,n=/* @__PURE__ */ new Float32Array(18225);for(let r=0;r<135;r++){for(let i=0;i<135;i++)n[r*135+i]=e.getHeightAt(t+i*8,t+r*8);(r&15)==15&&(yield)}let r=/* @__PURE__ */ new Float32Array(18225),i=(e,t)=>n[Math.max(0,Math.min(134,t))*135+Math.max(0,Math.min(134,e))];for(let e=0;e<135;e++)for(let t=0;t<135;t++){let n=i(t,e),a=(i(t-1,e)+i(t+1,e)+i(t,e-1)+i(t,e+1))*.25-n,o=(i(t-3,e)+i(t+3,e)+i(t,e-3)+i(t,e+3))*.25-n,s=a/1.2+o/3.6;r[e*135+t]=s>1?1:s<-1?-1:s}return{foldAt:(e,n)=>{let i=(e-t)/8,a=(n-t)/8,o=Math.max(0,Math.min(133,Math.floor(i))),s=Math.max(0,Math.min(133,Math.floor(a))),c=Math.max(0,Math.min(1,i-o)),l=Math.max(0,Math.min(1,a-s)),u=r[s*135+o],d=r[s*135+o+1],f=r[(s+1)*135+o],p=r[(s+1)*135+o+1];return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l},heights:n,grid:r,n:135,origin:t,step:8}}const ig=Object.freeze(/* @__PURE__ */ `verdant.desert.winter.urban.coastal.autumn.steppe.railyard.frontier.fjord.delta.badlands.monsoon.alpine.caldera.foundry.ruinspires.blackglass.titan_gorge.skybridge.polders.copper_mesa.airfield.oasis.whiteout.orchard.longleaf.mangrove.saltwind.reservoir.mars.moon.cliffbridge`.split(`.`));Object.freeze(ig.filter(e=>e!==`mars`&&e!==`moon`)),Object.freeze({verdant:`Verdant Fields`,desert:`Sirocco Wadi`,winter:`Frosthollow`,urban:`Steinburg`,coastal:`Saltmere Bay`,autumn:`Amberford`,steppe:`Tarkhan Steppe`,railyard:`Cinder Junction`,frontier:`Frontier Basin`,fjord:`Nordhavn Fjord`,delta:`Jade River Delta`,badlands:`Redrock Divide`,monsoon:`Monsoon Ridge`,alpine:`Glacier Pass`,caldera:`Obsidian Caldera`,foundry:`Ironworks`,ruinspires:`Ruinspires`,blackglass:`Suzhou Creek`,titan_gorge:`Titan Gorge`,skybridge:`Skybridge Chasm`,polders:`Tidegate Polders`,copper_mesa:`Copper Mesa Mine`,airfield:`Kestrel Airfield`,oasis:`Sunscar Oasis`,whiteout:`Whiteout Station`,orchard:`Orchard Valley`,longleaf:`Longleaf Crossing`,mangrove:`Mangrove Reach`,saltwind:`Saltwind Narrows`,reservoir:`Highland Reservoir`,mars:`Olympus Basin`,moon:`Earthrise Basin`,cliffbridge:`Aegis Crossing`});const ag={sunElevationDeg:32,sunAzimuthDeg:115,turbidity:4,rayleigh:1.2,mieCoefficient:.006,mieDirectionalG:.82,fogDensity:74e-5,fogTintHex:8296376,fogMix:.55,envIntensity:.2,cloudOpacity:1,cloudOpacity2:.6,cloudTintHex:16777215,sunIntensity:4.5,sunColorHex:16773596,hemiIntensity:.32},og=e=>e<0?0:e>1?1:e,sg=e=>Math.round(e*.066*10)/10;function cg(e,t,n){let r=[];for(let n=0;n<=352;n+=32)r.push([t*n,sg(t*n)+e]);return r.push([t*384,sg(t*384)+e*.5],[t*416,sg(t*416)]),n&&r.push([t*440,sg(t*440)],[t*512,sg(t*512)]),r}function lg(e){return[[-236,sg(-236)+Math.sign(e)*2.3],[-204,sg(-204)+e*.45],[-172,sg(-172)+e],[172,sg(172)+e],[204,sg(204)+e*.45],[236,sg(236)+Math.sign(e)*2.3]]}const ug={omm:10,g10:9.1,tank:9,v60:10.45};function dg(e,t){let n=0;for(let r=1;r<e.length;r++){let[i,a]=e[r-1],[o,s]=e[r],c=p(o-i,s-a);if(t<=o)return n+c*((t-i)/(o-i));n+=c}return n}const fg=.5,pg=.8;function mg(e,t){let n=lg(e),r=lg(-e),i=dg(r,236),a=t.map(e=>({atM:dg(n,e.fromX),kinds:e.kinds})),o=t.map(e=>{let t=e.kinds.reduce((e,t)=>e+ug[t],0);return{atM:i-dg(n,e.fromX)-t,kinds:[...e.kinds].reverse(),facingBack:!0}});return[{path:n,stock:a,ballastShade:fg},{path:r,stock:o,ballastShade:fg}]}const[hg,gg]=mg(9,[{fromX:72,kinds:[`omm`,`omm`,`omm`]},{fromX:-122,kinds:[`tank`,`tank`]}]),[_g,vg]=mg(15,[{fromX:-166,kinds:[`g10`,`g10`]}]),[yg,bg]=mg(21,[{fromX:122,kinds:[`omm`,`v60`]}]),xg=[{path:cg(2.3,1,!0),cutting:{from:[440,sg(440)]},ballastShade:pg},{path:cg(-2.3,1,!1),ballastShade:pg},{path:cg(-2.3,-1,!0),cutting:{from:[-440,sg(-440)]},ballastShade:pg},{path:cg(2.3,-1,!1),ballastShade:pg},hg,_g,yg,gg,vg,bg,{path:[[64,sg(64)-30],[180,sg(180)-34]],bufferStop:`end`,coalStage:{side:-1,fromM:4,toM:40},ballastShade:fg},{path:[[-64,sg(-64)+30],[-180,sg(-180)+34]],bufferStop:`end`,coalStage:{side:-1,fromM:4,toM:40},ballastShade:fg}],Sg=[],Cg=[{structure:`shed`,x:-248.31,z:-68.03,yawDeg:1.13},{structure:`shed`,x:-226.86,z:-63.53,yawDeg:80.52},{structure:`ruin`,x:-223.1,z:-94.82,yawDeg:81.58},{structure:`containerRow`,x:-175.79,z:-61.36,yawDeg:86.17},{structure:`shed`,x:-125.79,z:-58.33,yawDeg:89.31},{structure:`ruin`,x:-99.24,z:-85.14,yawDeg:88.68},{structure:`containerRow`,x:-74.4,z:-83.98,yawDeg:85.88},{structure:`warehouse`,x:-54.64,z:-107.67,yawDeg:3.76},{structure:`shed`,x:176.54,z:-67.91,yawDeg:82.72},{structure:`warehouse`,x:201.46,z:-64.63,yawDeg:83.61},{structure:`containerRow`,x:223.71,z:-34.64,yawDeg:82.26},{structure:`warehouse`,x:250.71,z:-23.94,yawDeg:177.73},{structure:`shed`,x:251.23,z:-57.3,yawDeg:84}],wg=[[-448,-96],[-400,-96],[-300,-88],[-200,-76],[-100,-70],[0,-66],[100,-60],[200,-50],[300,-40],[400,-30],[448,-27]],Tg=e=>e.map(([e,t])=>[-e,-t]);function Eg(e){let t=wg;for(let n=1;n<t.length;n++)if(e<=t[n][0])return t[n-1][1]+(t[n][1]-t[n-1][1])*(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return t[t.length-1][1]}const Dg=[-39.35,0,100,165.71].map(e=>[e,+(Eg(e)-52).toFixed(2)]),Og=[46,112],kg=e=>Array.from({length:9},(t,n)=>[e,+(Eg(e)-52*n/8).toFixed(2)]);function Ag(e,t,n,r){let i=t,a=e(t),o=n,s=e(n),c=p(o-i,s-a),l=(o-i)/c,u=-((s-a)/c),d=l,f=r*13,m=-r*u,h=-r*d;return{structure:`terrace`,x:+((i+o)/2+u*f).toFixed(2),z:+((a+s)/2+d*f).toFixed(2),yawDeg:+(g(m,h)*180/Math.PI).toFixed(2),plot:{w:+c.toFixed(2),d:11},terrace:!0}}const jg=e=>Eg(e)-52,Mg=[{north:[-26,2.5],south:[-26,2.5]},{north:[7.5,36],south:[7.5,36]},{north:[56,100],south:[56,100]},{north:[120,142],south:[120,152]}],Ng=Mg.flatMap(e=>[Ag(Eg,e.north[0],e.north[1],-1),Ag(jg,e.south[0],e.south[1],1)]),Pg=e=>({...e,x:-e.x,z:-e.z,yawDeg:+(e.yawDeg+180).toFixed(2)}),Fg=[...Ng,...Ng.map(Pg)];function Ig(e){let t=e.yawDeg*Math.PI/180,n=v(t),r=y(t),i=Math.min(8,Math.max(2,Math.round(e.plot.w/5.5))),a=(t,i)=>[+(e.x+t*n+i*r).toFixed(2),+(e.z-t*r+i*n).toFixed(2)],o=[];for(let t=0;t<=i;t++){let n=-e.plot.w/2+t*e.plot.w/i;o.push([...a(n,-e.plot.d/2),...a(n,-e.plot.d/2-7.5)])}return o}const Lg=[...Ng.flatMap(Ig),...Mg.map(e=>{let t=Math.min(e.north[0],e.south[0]),n=Math.max(e.north[1],e.south[1]),r=e=>+(Eg(e)-26).toFixed(2);return[t,r(t),n,r(n)]})],Rg=[...Lg,...Lg.map(([e,t,n,r])=>[-e,-t,-n,-r])],zg=[[-30,jg(-30)-9],[100,jg(100)-9],[158,jg(158)-9]],Bg=[{kind:`quonsethut`,x:100.88,z:52.34,rot:-89.04*Math.PI/180},{kind:`transformershed`,x:50.69,z:50.85,rot:-96.59*Math.PI/180},{kind:`motorpool`,x:-167.03,z:118.65,rot:-91.29*Math.PI/180},{kind:`guardpost`,x:-253.74,z:-95.37,rot:-.02*Math.PI/180}];var Vg={id:`railyard`,name:`Cinder Junction`,blurb:`A coalfield rail junction — a yard of sidings on the main line, level crossings, spoil tips and works`,terrain:{hillScale:.6,microScale:.8,rimH:22,marshes:[],village:{x0:-270,x1:270,z0:-96,z1:96,cx:0,cz:0,feather:46,flatten:.93,relief:.2},railSpurs:xg,roads:{paths:[[[-28,-448],[-30,-420],[-34,-320],[-38,-220],[-40,-130],[-36,-66],[-24,-34],[0,0],[24,34],[36,66],[40,130],[38,220],[34,320],[30,420],[28,448]],[[-288,-448],[-286,-400],[-276,-280],[-266,-150],[-262,-40],[-266,80],[-282,220],[-300,360],[-304,448]],[[288,448],[286,400],[276,280],[266,150],[262,40],[266,-80],[282,-220],[300,-360],[304,-448]],wg.map(([e,t])=>[e,t]),Tg(wg),[[150,-55],[158,-90],[172,-118],[204,-150],[244,-184],[281,-210]],[[-150,55],[-158,90],[-172,118],[-204,150],[-244,184],[-281,210]],Dg,Tg(Dg),...Og.flatMap(e=>[kg(e),Tg(kg(e))])]},hardstands:[{x:0,z:0,width:62,length:62,yawDeg:0,grade:0,paint:Xl},{x:-262,z:sg(-262)-4,width:60,length:60,yawDeg:4,grade:0,paint:Xl},{x:262,z:sg(262)+4,width:60,length:60,yawDeg:4,level:1.6,grade:0,bankM:16,paint:Xl}],landforms:[{kind:`ridge`,x:-372,z:sg(-372),length:300,width:44,height:2.8,yawDeg:3.8,settlementScale:.6},{kind:`ridge`,x:372,z:sg(372),length:300,width:44,height:2.8,yawDeg:3.8,settlementScale:.6},{kind:`knoll`,x:-322,z:-238,rx:70,rz:62,height:15,yawDeg:20,geology:{profile:`cone`,outline:.12,gullies:{count:12,depthM:1.4,width:.42},fans:{reach:.22,heightM:.9},rough:.7}},{kind:`knoll`,x:322,z:238,rx:70,rz:62,height:15,yawDeg:20,geology:{profile:`cone`,outline:.12,gullies:{count:12,depthM:1.4,width:.42},fans:{reach:.22,heightM:.9},rough:.7}},{kind:`ridge`,x:-176,z:-160,length:150,width:40,height:11,yawDeg:84,geology:{outline:.12,gullies:{count:9,depthM:1.1,width:.4},rough:.6}},{kind:`ridge`,x:176,z:160,length:150,width:40,height:11,yawDeg:84,geology:{outline:.12,gullies:{count:9,depthM:1.1,width:.4},rough:.6}},{kind:`basin`,x:60,z:-230,rx:150,rz:60,height:-2.4,yawDeg:6},{kind:`basin`,x:-60,z:230,rx:150,rz:60,height:-2.4,yawDeg:6}]},spawns:{player:{x:-40,z:-400},enemies:[{x:40,z:400},{x:-12,z:388},{x:92,z:388},{x:-58,z:368},{x:138,z:368},{x:14,z:430},{x:66,z:430}]},splat:{grassTone:(e,t,n)=>[.16,og(t*.42),og(n*.88)],dirtTone:(e,t,n)=>[.08,og(t*.3),og(n*.98+.02)],rockTone:(e,t,n)=>[.08,og(t*.25),og(n*.95)],mudTone:(e,t,n)=>[.085,og(t*.5),og(n*.9)],tintA:[1.02,1,.92],tintB:[.82,.84,.8],tintC:[1.04,1.02,.96],roadTint:[.6,.6,.58],roadTexMix:.9,townWear:2.6,microAmp:.7},vegetation:{species:[`poplar`,`birch`,`oak`],clusterMix:[[`poplar`,.42],[`birch`,.33],[`oak`,.25]],loneMix:[[`poplar`,.44],[`birch`,.31],[`oak`,.25]],rimMix:[[`poplar`,.38],[`birch`,.34],[`oak`,.28]],clusterCount:9,rotationalCover:{x:0,z:0},loneCount:34,rimCount:66,grassDensity:.45,bushCount:.7,bushSpecies:`oak`,authoredTrees:[{id:`colony-south-poplars`,species:`poplar`,path:zg,count:18,width:.5},{id:`colony-north-poplars`,species:`poplar`,path:zg.map(([e,t])=>[-e,-t]),count:18,width:.5}],grassTexTone:(e,t,n)=>[.14,og(t*.55),og(n*.95)],tuftTone:(e,t,n)=>[.135,og(t*.6),og(n*.88)],palettes:{oak:{texTone:(e,t,n)=>[og(e*.85),og(t*.6),og(n*.94)],cardHue:.17,cardSat:.22,canopy:{hue:.18,sat:.22,l0:.24,l1:.36}},birch:{texTone:(e,t,n)=>[.12,og(t*.5),og(n*.9+.04)],cardHue:.14,cardSat:.26,cardL0:.36,canopy:{hue:.15,sat:.26,l0:.32,l1:.46},jitterHue:.5}}},props:{architecture:`ruhr`,plan:Sg,town:{x0:-270,x1:270,z0:-128,z1:128,cx:0,cz:0},curbs:!0,gardenFences:{kind:`fenceplank`,lines:Rg},roadBuildingClearance:!0,roadBuildingKeepouts:[{x:252,z:96,r:16},{x:-252,z:-96,r:16}],destructibleBuildings:[`quonsethut`,`transformershed`,`motorpool`,`guardpost`],rotationalCentre:[0,0],townLightPlan:[...Bg,...Bg.map(({kind:e,x:t,z:n,rot:r})=>({kind:e,x:-t,z:-n,rot:r+Math.PI}))],tacticalBeats:[{id:`west-crossing-post`,role:`brawl`,x:-310,z:-66,yawDeg:40,structure:`guardpost`,redoubt:!0,outcrop:{count:5,radius:9}},{id:`east-crossing-post`,role:`brawl`,x:310,z:66,yawDeg:220,structure:`guardpost`,redoubt:!0,outcrop:{count:5,radius:9}},{id:`south-works-gate`,role:`support`,x:198,z:-112,yawDeg:135,structure:`transformershed`,redoubt:!0,outcrop:{count:5,radius:9}},{id:`north-works-gate`,role:`support`,x:-198,z:112,yawDeg:315,structure:`transformershed`,redoubt:!0,outcrop:{count:5,radius:9}},{id:`south-bank-camp`,role:`scout`,x:-200,z:-260,yawDeg:20,structure:`quonsethut`,outcrop:{count:4,radius:8,scaleMax:2.5}},{id:`north-bank-camp`,role:`scout`,x:200,z:260,yawDeg:200,structure:`quonsethut`,outcrop:{count:4,radius:8,scaleMax:2.5}}],plannedSites:[{structure:`depot`,x:-4,z:-44,yawDeg:86.2},{structure:`depot`,x:4,z:44,yawDeg:266.2},{structure:`warehouse`,x:-120,z:38,yawDeg:86.2},{structure:`warehouse`,x:120,z:-38,yawDeg:266.2},{structure:`watertower`,x:-196,z:24,yawDeg:0},{structure:`watertower`,x:196,z:-24,yawDeg:180},{structure:`warehouse`,x:-200,z:-50,yawDeg:86.2},{structure:`warehouse`,x:200,z:50,yawDeg:266.2},{structure:`containerRow`,x:70,z:40,yawDeg:-3.8},{structure:`containerRow`,x:-145,z:29.6,yawDeg:-3.8},{structure:`containerRow`,x:-168,z:29,yawDeg:-3.8},{structure:`containerRow`,x:-70,z:-40,yawDeg:176.2},{structure:`containerRow`,x:145,z:-29.6,yawDeg:176.2},{structure:`containerRow`,x:168,z:-29,yawDeg:176.2},{structure:`warehouse`,x:-130,z:-104,yawDeg:0},{structure:`warehouse`,x:130,z:104,yawDeg:180},{structure:`factory`,x:178,z:-144,yawDeg:135},{structure:`factory`,x:-178,z:144,yawDeg:315},{structure:`stack`,x:196,z:-166,yawDeg:0},{structure:`stack`,x:-196,z:166,yawDeg:180},{structure:`shed`,x:158,z:-132,yawDeg:135},{structure:`shed`,x:-158,z:132,yawDeg:315},{structure:`rowhouse`,x:240,z:-165,yawDeg:130.4},{structure:`rowhouse`,x:-240,z:165,yawDeg:310.4},...Fg,...[...Cg,...Cg.map(Pg)].map(e=>({...e,terrace:!0}))],extraKits:[],blockFill:!1,sideSkip:.08,spacingPad:6,buildingLat:[12,5],maxSpread:2.4,tones:{plaster:(e,t,n)=>[.09,og(t*.3),og(n*.88)],plaster2:(e,t,n)=>[.075,og(t*.35+.06),og(n*.8)],plaster3:(e,t,n)=>[.55,og(t*.15+.03),og(n*.78)],roof:(e,t,n)=>[.58,og(t*.18),og(n*.8+.04)],stone:(e,t,n)=>[.05,og(t*.55+.08),og(n*.98+.03)],wood:(e,t,n)=>[.08,og(t*.55),og(n*.85)],straw:null},rockTone:(e,t,n)=>[.07,.06,og(n*.45+.03)],wallStoneChance:.75,wallRuns:[[-228,-90,-120,-86,2],[228,90,120,86,2],[-130,-300,-70,-304,3],[130,300,70,304,3],[60,-332,124,-322,1],[-60,332,-124,322,1],[-420,-150,-360,-140,2],[420,150,360,140,2]],well:!1,hayCrates:!0,fences:!0,telegraph:!0,carts:!0,logs:!0,haystacks:0,rocks:20,outcrops:4,craters:62,rubblePiles:60,lampposts:!0,hedgehogs:8,tankWrecks:{era:`cold-war`,count:6,debris:!0,ids:[`m48a5_patton`,`centurion5_2`,`m47_patton`]},sandbagLines:10,fieldWorks:0,plannedSiteTwins:{x:0,z:0},wallStyle:`brick`,inhabit:{benches:3,coreClutter:0,drums:16,handcarts:1,carts:1,roadFence:`fencerail`,yardFence:`fencerail`,trucks:4,jeeps:1,drumClusters:4,camps:1,modernClutter:{barrier:9,roadsign:7,cone:10,transformer:7,cablespool:7}},townCraters:!0},scenery:{powerLines:[{towers:[[-445,-140],[-180,-300],[110,-330],[430,-300]],heightM:34,name:`the 220 kV line`}]},horizon:{baseHex:5199178,amp:.6,style:`escarpment`,treeline:.9,panorama:{regional:`upland`,ampM:160,trees:10},forestHex:3489839,rockHex:6448476,haze:1.06,grain:.8},clouds:{regime:`fair-weather-cumulus`,coverage:.45,baseM:1100,thicknessM:800,towers:.15,streets:.3,cirrus:.2,nightGlow:.85,nightGlowHex:16752720},sky:{sunElevationDeg:42,sunAzimuthDeg:115,turbidity:6.5,rayleigh:1.9,mieCoefficient:.004,mieDirectionalG:.78,fogDensity:6e-4,fogTintHex:10133670,fogMix:.62,envIntensity:.24,cloudOpacity:1.05,cloudOpacity2:.6,cloudTintHex:15723492,cloudAltM:620,cloudHazeK:14e-5,cloudUvM:3200,sunIntensity:3.6,sunColorHex:16509392,hemiIntensity:.4,lighting:{groundAlbedoHex:7565161},atmosphere:{horizonTintHex:13419186,horizonTintAmount:.5,horizonBandDeg:11,zenithTintHex:8755120,zenithTintAmount:.3}},minimap:{base:[104,102,92],hard:[96,96,98],soft:[84,88,76],forest:`rgba(52,66,42,0.85)`,forestStroke:`rgba(32,42,26,0.9)`,water:`rgba(70,84,88,0.7)`,waterStroke:`rgba(42,52,56,0.8)`,roadCasing:`rgba(30,30,34,0.9)`,roadFill:`rgba(130,130,132,0.95)`,buildingFill:`#c9c2b2`},shot:{pos:[150,44,-240],look:[-20,4,10]}},Hg={id:`verdant`,name:`Verdant Fields`,blurb:`Rolling grassland, hedgerows and a road-junction village`,terrain:{hillScale:.6,microScale:.75,villageWear:`plots`,rimH:24,marshes:[],railSpurs:[{path:[[96.7,76.8],[105.6,77.6],[114.5,78.3],[123.4,78.9],[132.3,79.3],[141.2,79.6],[150.1,79.7],[159,79.7],[167.8,79.6],[176.7,79.3],[185.6,78.9],[194.5,78.3],[203.4,77.6],[212.3,76.8],[221.2,75.9],[230.1,74.8],[239,73.6],[247,72.4],[254.9,71.2],[262.9,70],[270.8,68.6],[278.8,67.2],[286.8,65.8],[294.7,64.3]],bufferStop:`both`,berth:`clearance`}],hardstands:[{x:-250,z:-126,width:60,length:60,yawDeg:0,level:1,grade:0,bankM:16,paint:Zl},{x:270,z:166,width:60,length:60,yawDeg:0,level:1.5,grade:0,bankM:16,paint:Zl}],landforms:[{kind:`ridge`,x:-190,z:-245,length:330,width:80,height:10,yawDeg:0},{kind:`ridge`,x:150,z:-270,length:200,width:70,height:8,yawDeg:0},{kind:`ridge`,x:210,z:285,length:330,width:80,height:10,yawDeg:0},{kind:`ridge`,x:-130,z:310,length:200,width:70,height:8,yawDeg:0},{kind:`knoll`,x:-75,z:-245,rx:50,rz:40,height:6},{kind:`knoll`,x:95,z:285,rx:50,rz:40,height:6},...[[-260,-90,130,0],[120,-110,120,4]].flatMap(([e,t,n,r])=>[{kind:`ridge`,x:e,z:t,length:n,width:22,height:2.4,yawDeg:r},{kind:`ridge`,x:20-e,z:40-t,length:n,width:22,height:2.4,yawDeg:r}])]},spawns:{player:{x:-170,z:-365},enemies:[{x:130,z:390},{x:190,z:390},{x:250,z:390},{x:160,z:426},{x:220,z:426},{x:90,z:408},{x:290,z:408}]},splat:{fieldPatch:1,tintA:[1.14,1.05,.78],tintB:[.76,.8,.62],tintC:[1.09,1.03,.8],soilTint:[1.04,.98,.9],ploughLift:1.35},vegetation:{species:[`oak`,`poplar`,`willow`,`pine`],clusterMix:[[`oak`,.34],[`poplar`,.28],[`willow`,.2],[`pine`,.18]],loneMix:[[`oak`,.32],[`poplar`,.28],[`willow`,.22],[`pine`,.18]],rimMix:[[`pine`,.32],[`poplar`,.28],[`oak`,.24],[`willow`,.16]],clusterCount:72,loneCount:185,rimCount:102,grassDensity:1,bushCount:1,bushSpecies:`oak`,clusterScrub:1.8},props:{architecture:`kolkhoz`,plan:[`farmhouse`,`barn`,`tavern`,`chapel`,`cottage`,`ruin`,`granary`,`schoolhouse`,`mill`,`cottage`,`farmhouse`,`cottage`],destructibleBuildings:[`fieldhut`,`leanto`,`huntingblind`,`commandtent`],tacticalBeats:[{id:`south-road-observer`,role:`scout`,x:-60,z:-200,yawDeg:8,structure:`huntingblind`,outcrop:{count:4,radius:8,scaleMax:2.6}},{id:`north-road-observer`,role:`scout`,x:80,z:240,yawDeg:188,structure:`huntingblind`,outcrop:{count:4,radius:8,scaleMax:2.6}},{id:`south-assembly-post`,role:`brawl`,x:90,z:-320,yawDeg:0,structure:`fieldhut`,redoubt:!0,outcrop:{count:5,radius:9},wreck:!0,wreckOffsetX:-14},{id:`north-assembly-post`,role:`brawl`,x:-70,z:360,yawDeg:180,structure:`fieldhut`,redoubt:!0,outcrop:{count:5,radius:9},wreck:!0,wreckOffsetX:14},{id:`west-command-fold`,role:`support`,x:-300,z:0,yawDeg:90,structure:`commandtent`,redoubt:!0,outcrop:{count:5,radius:9},wreck:!0,wreckOffsetZ:-14},{id:`east-command-fold`,role:`support`,x:320,z:40,yawDeg:270,structure:`commandtent`,redoubt:!0,outcrop:{count:5,radius:9},wreck:!0,wreckOffsetZ:14}],wallRuns:[[-56,8,-56,64,2],[-56,8,-20,8,3],[74,30,74,96,4],[-8,110,52,110,2],[38,-34,74,-34,1],[-44,108,-10,108,0]],landmarks:[{kind:`church`,x:-30,z:96,yawDeg:-90,name:`the village church`,approaches:[{side:`right`,u:-3.8,width:1.5},{side:`left`,u:-3.8,width:1.5}]},{kind:`churchyard`,x:-51.4,z:96,yawDeg:-90,name:`the churchyard`,params:{width:25,depth:12,graves:12}},{kind:`path`,x:-56.55,z:81.1,yawDeg:-8.8,name:`the path from the churchyard gate to the road`,params:{length:29.4,width:1.6}},{kind:`stationHall`,x:128,z:66.2,yawDeg:-2.57,name:`Prokhorovka station`,approaches:[{side:`back`,width:2,inset:4.9,surface:`gravel`}]},{kind:`waterTower`,x:97.5,z:68,yawDeg:-5.14,params:{style:`railway`},name:`the station water tower`,approaches:[{side:`front`,width:1.3,inset:.95}]},{kind:`granary`,x:-90,z:-29,yawDeg:-3,name:`the kolkhoz grain store`,approaches:[{side:`front`,width:2.6,surface:`gravel`},{side:`front`,u:-10,width:2.6,surface:`gravel`,path:!1},{side:`front`,u:10,width:2.6,surface:`gravel`,path:!1}]},{kind:`waterTower`,x:-65,z:2,yawDeg:0,params:{style:`trestle`,height:15},name:`the kolkhoz water tower`},{kind:`kolkhozArch`,x:-70,z:60.6,yawDeg:83.7,name:`the kolkhoz arch`,params:{wings:6}},{kind:`parkSquare`,x:43,z:55,yawDeg:0,name:`the Civil War memorial`,params:{width:16,depth:14,paths:`cross`,railing:`iron`,benches:2,lamps:0,centre:`obelisk`,centreHeight:5.5,inscription:`БОРЦАМ ЗА|ВЛАСТЬ|СОВЕТОВ|1918 – 1920`}},{kind:`windmill`,x:-231,z:-246,yawDeg:210,params:{style:`post`},name:`the post mill on the southern swell`,approaches:[{side:`back`,width:1.2,inset:3.5}]},{kind:`windmill`,x:267,z:288,yawDeg:225,params:{style:`smock`},name:`the smock mill on the northern swell`,approaches:[{side:`front`,width:1.2,inset:4.9}]}],well:!0,hayCrates:!0,fences:!0,telegraph:!0,carts:!0,logs:!0,haystacks:26,rocks:150,outcrops:18,craters:58,rubblePiles:0,tankWrecks:{era:`ww2`,count:5,debris:!0,ids:[`kv2`]},sandbagLines:12,hedgehogs:6,cropFields:7,cropForm:`grain`,wallStyle:`fieldstone`,tones:{stone:(e,t,n)=>[.075,Math.min(1,t*1.3+.02),n*.76]},inhabit:{stalls:3,benches:2,coreClutter:10,bales:10,stooks:8,troughs:1,churns:1,laundry:1,handcarts:1,carts:3,roadFence:`fenceplank`,yardFence:`fencepicket`,trucks:3,jeeps:2,drumClusters:3,camps:2,modernClutter:{barrier:4,roadsign:4,cone:6,transformer:3,cablespool:3}}},scenery:{landmarks:[{kind:`menhir`,x:-75,z:-245,scale:.8,height:2.6,name:`the standing stone on the south kurgan`},{kind:`menhir`,x:95,z:285,scale:.8,height:2.6,name:`the standing stone on the north kurgan`},{kind:`orthodoxcross`,x:14.4,z:-70,yawDeg:180,name:`the cross at the south village entry`},{kind:`orthodoxcross`,x:13.9,z:150,yawDeg:0,name:`the cross at the north village entry`}],powerLines:[{towers:[[-440,-170],[-150,-180],[140,-190],[440,-200]],heightM:30,name:`the 110 kV line`}]},horizon:{baseHex:5072192,amp:.35,style:`rolling`,treeline:.94,treelineLayers:2,panorama:{regional:`plain`},forestHex:3362862,rockHex:7828063,haze:.95,grain:.7},clouds:{regime:`fair-weather-cumulus`,streets:.45,coverage:.51,contrails:.35,contrailAge:.7},sky:ag,minimap:{base:[70,94,52],hard:[104,96,78],soft:[48,70,54],forest:`rgba(36,64,30,0.82)`,forestStroke:`rgba(22,40,18,0.9)`,water:`rgba(50,84,82,0.7)`,waterStroke:`rgba(28,48,48,0.8)`,roadCasing:`rgba(46,40,28,0.9)`,roadFill:`rgba(196,178,140,0.95)`,buildingFill:`#ccd1d9`},shot:{pos:[-64,34,-148],look:[80,0,156]}};function Ug(e){return e===`railyard`?Vg:Hg}const Wg=[`.E....E....EW`,`B.BBBB.BBBB.W`,`B..SBI.BBBB.W`,`SB.BBISB....B`,`B...F...FB.BB`,`W.BSSBB.BB.IB`,`WFWWBB..X..IB`,`B.BB.B.BSBS.B`,`..F.......F.B`,`BB...B....BBS`,`BBBB..P....BB`,`BBSB.RRRFBSBB`,`BBB..RHR.....`];Wg.length*18/2;const Gg=(Wg.length-1)/2;function Kg(e,t){return{x:(Gg-e)*18,z:(Gg-t)*18}}const qg={alpha:[{...Kg(6,10),yaw:0}],bravo:[1,6,11].map(e=>({...Kg(e,0),yaw:Math.PI}))};Object.freeze(Kg(6,12)),Object.freeze({guardArrival:{...Kg(7,5),yaw:Math.PI},guardPost:{...Kg(6,7),yaw:Math.PI},flankerArrival:{...Kg(11,7),yaw:Math.PI},flankerCorner:Kg(9,8)});const Jg=(e,t,n,r,i,a,o,s=null)=>({name:e,type:t,caliberMm:n,pen100Mm:r,pen1000Mm:i,dmg:a,velocityMps:o,moduleDmg:n,tracer:t,...s||{}});Object.freeze({INTERWAR:`interwar`,WORLD_WAR_II:`ww2`,COLD_WAR:`cold-war`,MODERN:`modern`,NEXT_GENERATION:`next-generation`}),new Map([{id:`rammer`,name:`Gun Rammer`,short:`Rammer`,cat:`fire`,era:`all`,needs:`manualLoader`,desc:`-10% reload time`,effects:{reload:.9}},{id:`vstab`,name:`Vertical Stabilizer`,short:`V-Stab`,cat:`fire`,era:`modern`,desc:`-20% dispersion on the move`,effects:{bloom:.8}},{id:`gld`,name:`Gun Laying Drive`,short:`GLD`,cat:`fire`,era:`all`,desc:`-10% aim time`,effects:{aimTime:.9}},{id:`vents`,name:`Improved Ventilation`,short:`Vents`,cat:`fire`,era:`all`,desc:`+2.5% crew: reload, aim, view, camo`,effects:{reload:.975,aimTime:.975},spot:!0},{id:`ready_rack`,name:`Ready-Rack Stowage`,short:`Ready Rack`,cat:`fire`,era:`all`,needs:`manualLoader`,desc:`-6% reload time, -15% ammo rack durability`,effects:{reload:.94,moduleHp:{ammoRack:.85}}},{id:`fire_control`,name:`Fire-Control Computer`,short:`FCS`,cat:`fire`,era:`modern`,desc:`-6% aim time, -10% dispersion on the move`,effects:{aimTime:.94,bloom:.9}},{id:`loader_kit`,name:`Autoloader Service Kit`,short:`Loader Kit`,cat:`fire`,era:`all`,needs:`autoloader`,desc:`-6% magazine reload, +50% autoloader and feed durability`,effects:{reload:.94,moduleHp:{autoloader:1.5,feedSystem:1.5}}},{id:`rotation`,name:`Improved Rotation`,short:`Rotation`,cat:`mobility`,era:`all`,desc:`+10% hull and turret traverse`,effects:{traverse:1.1,turret:1.1}},{id:`susp`,name:`Enhanced Suspension`,short:`Suspension`,cat:`mobility`,era:`all`,desc:`+50% track durability`,effects:{moduleHp:{trackL:1.5,trackR:1.5}}},{id:`turret_drive`,name:`Powered Turret Drive`,short:`Traverse`,cat:`mobility`,era:`modern`,needs:`turret`,desc:`+20% turret traverse`,effects:{turret:1.2}},{id:`drivetrain`,name:`Reinforced Drivetrain`,short:`Drivetrain`,cat:`mobility`,era:`all`,desc:`+40% engine and +60% transmission durability`,effects:{moduleHp:{engine:1.4,transmission:1.6}}},{id:`spall_liner`,name:`Spall Liner`,short:`Liner`,cat:`protection`,era:`all`,desc:`-25% HE splash damage, -50% crew hits from splash`,effects:{heSplash:.75,crewHe:.5}},{id:`skirts`,name:`Side Skirts`,short:`Skirts`,cat:`protection`,era:`all`,desc:`-12% HE splash damage, +25% track durability`,effects:{heSplash:.88,moduleHp:{trackL:1.25,trackR:1.25}}},{id:`ring_guard`,name:`Turret Ring Guard`,short:`Ring Guard`,cat:`protection`,era:`all`,needs:`turret`,desc:`+60% turret ring and +30% gun mount durability`,effects:{moduleHp:{turretRing:1.6,gunMount:1.3}}},{id:`mantlet_shield`,name:`Mantlet Shield`,short:`Mantlet`,cat:`protection`,era:`all`,desc:`+40% gun and +30% optics durability`,effects:{moduleHp:{gun:1.4,optics:1.3}}},{id:`toolbox`,name:`Toolbox`,short:`Toolbox`,cat:`survival`,era:`all`,desc:`+25% repair speed`,effects:{repair:1.25}},{id:`wet_rack`,name:`Wet Ammo Rack`,short:`Wet Rack`,cat:`survival`,era:`all`,desc:`+50% ammo rack durability`,effects:{moduleHp:{ammoRack:1.5}}},{id:`fuel_safety`,name:`Safety Fuel Tanks`,short:`Safe Fuel`,cat:`survival`,era:`all`,desc:`+50% fuel tank durability, -50% engine fire chance`,effects:{engineFire:.5,moduleHp:{fuelTank:1.5}}},{id:`auto_ext`,name:`Auto Extinguishers`,short:`Auto Ext`,cat:`survival`,era:`modern`,desc:`Fires burn half as long and self-extinguish 2x as often`,effects:{fireTicks:.5,extinguish:2}},{id:`fire_blankets`,name:`Fire Blankets`,short:`Blankets`,cat:`survival`,era:`all`,desc:`Fires burn 25% shorter and self-extinguish 1.5x as often`,effects:{fireTicks:.75,extinguish:1.5}},{id:`optics`,name:`Coated Optics`,short:`Optics`,cat:`recon`,era:`all`,desc:`+10% view range`,effects:{},spot:!0},{id:`binoculars`,name:`Binocular Telescope`,short:`Binocs`,cat:`recon`,era:`all`,desc:`+25% view range while stationary`,effects:{},spot:!0},{id:`camo_net`,name:`Camouflage Net`,short:`Camo Net`,cat:`recon`,era:`all`,desc:`+12% concealment while stationary`,effects:{},spot:!0},{id:`exhaust_baffles`,name:`Exhaust Baffles`,short:`Baffles`,cat:`recon`,era:`all`,desc:`+4% concealment, moving or still`,effects:{},spot:!0},{id:`thermal_sight`,name:`Thermal Sight`,short:`Thermal`,cat:`recon`,era:`modern`,desc:`+15% view range`,effects:{},spot:!0}].map(e=>[e.id,e])),Object.freeze({reload:.85,aimTime:.82,bloom:.7,heSplash:.6,crewHe:.45,engineFire:.4,fireTicks:.4,traverse:1.25,turret:1.35,repair:1.5,extinguish:2.5,moduleHpMax:2});const Yg=Object.freeze({categories:Object.freeze([`recon`])});Object.freeze([Jg(`30 mm Autocannon`,`AP`,30,210,165,120,1150,{reloadS:.18}),Jg(`105 mm Cannon`,`APFSDS`,105,570,520,440,1450,{reloadS:3.5}),Jg(`120 mm Cannon`,`APFSDS`,120,800,750,650,1700,{reloadS:4}),Jg(`152 mm Howitzer`,`HE`,152,100,100,1250,650,{reloadS:5}),Jg(`Guided Missile`,`HEAT`,152,1100,1100,1e3,350,{guided:!0,reloadS:5})]);const Xg=Object.freeze({drone:Object.freeze({launchS:2.4,responseHz:4.5,spotRangeM:350,speedMps:42,turnRadS:2.8,climbMps:20,batteryS:40,cooldownS:25,rangeM:850,launchHeightM:12,hitsToDown:1.1,recall:Object.freeze({feedS:.55,transitS:5,minMps:20,maxMps:60,climbMps:8,sinkMps:12,cruiseAboveDockM:15,maxTransitS:7,approachS:4.1,landingS:4.9,cooldownS:3.8})}),gunship:Object.freeze({altitudeM:240,radiusM:90,orbitRadS:.09})});Object.freeze([Jg(`30 mm Autocannon`,`AP`,30,220,180,160,1300,{reloadS:.14,reloadGroup:`gunship-cannon`,soundProfile:`gunship-autocannon`}),Jg(`152 mm Howitzer`,`HE`,152,110,110,1500,800,{reloadS:3.5,reloadGroup:`gunship-howitzer`,blastRadiusM:22,soundProfile:`gunship-howitzer`}),Jg(`Guided Missile`,`HE`,180,320,320,1600,400,{guided:!0,reloadS:7,reloadGroup:`gunship-missile`,blastRadiusM:18,soundProfile:`gunship-missile`})]),Jg(`FPV shaped charge`,`HEAT`,90,350,350,1400,42,{tracer:`DRONE`,gravityScale:0,maxLifetimeS:Xg.drone.batteryS}),Object.freeze({openingRead:!0,holdBandScale:1,engageRangeScale:1,coverScale:1,fallbackScale:1,hitReactions:`all`,scoutKite:!0,scoot:!0,spearheadGuard:!0,conserveRounds:!0,stalemateSilentS:12,missionSpeed:.85,missionBreakOffHp:.25,missionOwnsRoute:!1,missionLocalReachM:0,zoneSortieM:0,settleShots:!0,jockeyS:0,rush:!1,rollingTurns:!1,rollingEscapes:!1,noRamLane:!1,offensiveJump:!1,searchRouting:`live`,routeRefreshS:null,routeMoveM:null,claimRangeM:null,packFire:0}),Object.freeze({solo:Object.freeze({refreshS:4,moveM:18,fastModes:Object.freeze([`turbo_ball`])}),authority:Object.freeze({refreshS:3,moveM:12,fastModes:Object.freeze([`turbo_ball`,`endless_horde`,`mars`])}),fastRefreshS:1.25});const Zg=Object.freeze({missionOwnsRoute:!0,openingRead:!1,rush:!0,holdBandScale:0,coverScale:0,fallbackScale:0,hitReactions:`none`,scoutKite:!1,scoot:!1,spearheadGuard:!1,conserveRounds:!1,stalemateSilentS:4,missionSpeed:1,missionBreakOffHp:0,searchRouting:`spotted`,routeRefreshS:1.25,routeMoveM:8,claimRangeM:60,rollingTurns:!0,rollingEscapes:!0});Object.freeze({directM:70,orbitInM:28,orbitMinM:16,orbitMaxM:28,noRamM:12,runInSideM:24,orbitStepM:10,orbitRings:3,tangentLeadM:18,closingLeadM:6,laneMarginM:3,lookaheadS:1,brakeGapM:3,backOffGapM:1.5,backOffThrottle:.5,swerveThrottle:.45,laneBackOffGapM:3}),Object.freeze({throttle:.35,standThrottle:.1,ringM:16,leadM:10,legMinS:3,blockedS:.7,blockedMps:.4,leashM:24,legSettleS:1,rollThrottle:.6,rollSteer:.6,reactRollThrottle:.7}),Object.freeze({bearRad:.05,clearM:6,clearBallScale:2.5,contestM:14}),Object.freeze({standoffM:35}),Object.freeze({rangeM:25,minM:4,coneRad:.35}),Object.freeze({lastSeenMaxS:45,assignEveryS:1,crowdPenaltyM:60,laneMinM:15,laneMaxM:45,laneUntilM:90,flankShare:.4,flankDeg:50,sweepRingM:140,intelRefreshS:.5,sweepEpochS:20,sweepStaleS:30,localSweep:Object.freeze({firstM:80,stepM:60,maxM:320}),spreadBeyondM:70,lead:Object.freeze({reachMin:.85,reachMax:1.1,spreadDeg:20,arriveM:30})});const Qg=Object.freeze({mars:Object.freeze({gravityScale:.38,jumpMps:9.5,recoilLaunchScale:3}),moon:Object.freeze({gravityScale:.17,jumpMps:12.5,recoilLaunchScale:4.5}),earth:Object.freeze({gravityScale:1,jumpMps:6,recoilLaunchScale:1.5})});Object.freeze(Object.keys(Qg));const $g=Object.freeze({off:Object.freeze({cacheFirstS:0,cacheIntervalS:0}),standard:Object.freeze({cacheFirstS:12,cacheIntervalS:22}),frequent:Object.freeze({cacheFirstS:8,cacheIntervalS:11})});Object.freeze(Object.keys($g));function e_(e,t){return Object.freeze({gravity:e,caches:t,...$g[t]})}const t_=e_(`mars`,`standard`);Object.freeze([`mono`,`random`]),Object.freeze({rivalBlocWeight:3,mpDistinctBotSpecsPerSide:6,autoEnemyNeedsContemporaries:!0}),Object.freeze({standard:{note:null},capture_the_flag:{note:null},zone_control:{note:null},turbo_ball:{note:null},mars:{note:null},realistic:{note:null},gun_game:{note:null},drone:{note:null},endless_horde:{note:`horde`},frontline_assault:{note:`frontline`},infected:{note:`infected`},juggernaut:{note:`juggernaut`},ac130:{note:`ac130`},proving_ground:{note:null}});const n_=Object.freeze({mapId:`airfield`,firingLine:Object.freeze({x:-350,z:0,bearingDeg:90}),lanes:Object.freeze([Object.freeze({rangeM:100,presentDeg:0,lateralM:-14}),Object.freeze({rangeM:200,presentDeg:30,lateralM:20}),Object.freeze({rangeM:300,presentDeg:90,lateralM:-20}),Object.freeze({rangeM:450,presentDeg:45,lateralM:14}),Object.freeze({rangeM:650,presentDeg:0,lateralM:-14})]),plateAnglesDeg:Object.freeze([0,30,60]),moving:!1,patrol:Object.freeze({halfLengthM:22,throttle:.55,lookaheadM:14,steerGain:2.2}),lateralStepM:6,lateralReachM:60,sightHeightM:2.2,targetHeightM:1.3,targetRadiusM:5,separationDeg:.3,markRelief:2,markNormalY:.94,plateRack:Object.freeze({rangeM:95,lateralM:40,spacingM:3.4,widthM:1.8,heightM:2,liftM:.45,plates:Object.freeze([Object.freeze({mm:50,angleDeg:0}),Object.freeze({mm:100,angleDeg:0}),Object.freeze({mm:200,angleDeg:0}),Object.freeze({mm:300,angleDeg:0}),Object.freeze({mm:500,angleDeg:0}),Object.freeze({mm:100,angleDeg:45}),Object.freeze({mm:100,angleDeg:60}),Object.freeze({mm:60,angleDeg:82,lengthM:4})])}),timeOfDay:`day`,course:Object.freeze({startM:14,lateralM:-40,widthM:10,skirtM:4,gapM:8,features:Object.freeze([Object.freeze({kind:`ramp`,heightM:2.5,upDeg:15,topM:6,downDeg:15}),Object.freeze({kind:`ditch`,depthM:2,wallDeg:35,floorM:3}),Object.freeze({kind:`moguls`,heightM:.7,periodM:6,count:4}),Object.freeze({kind:`ramp`,heightM:3,upDeg:30,topM:5,downDeg:22}),Object.freeze({kind:`sideSlope`,deg:12,lengthM:18})])})});Object.freeze({gameMode:`proving_ground`,mapId:n_.mapId});const r_=Object.freeze({allies:6,enemies:7});Object.freeze({"7v7":r_,"14v14":Object.freeze({allies:13,enemies:14})});const i_=(e,t)=>Object.freeze([e,t]),a_=i_(0,40),o_=i_(1,41),s_=i_(0,6),c_=i_(0,0),l_=i_(n_.lanes.length,n_.lanes.length);Object.freeze({field:42,allies:Object.freeze({standard:a_,capture_the_flag:a_,zone_control:a_,turbo_ball:a_,endless_horde:s_,frontline_assault:s_,mars:a_,juggernaut:a_,infected:a_,realistic:a_,gun_game:a_,drone:a_,ac130:i_(2,8),proving_ground:c_}),enemies:Object.freeze({standard:o_,capture_the_flag:o_,zone_control:o_,turbo_ball:o_,endless_horde:i_(6,20),frontline_assault:i_(4,14),mars:o_,juggernaut:o_,infected:o_,realistic:o_,gun_game:o_,drone:o_,ac130:i_(4,24),proving_ground:l_}),waveSize:i_(2,12)});const u_=.25,d_=Object.freeze({restitution:.15,bounceMinMps:1.2,fallMinMps:6,fallHpPerKj:.25,impactMinMps:4,impactHpPerKj:.16,ramScale:1,ramRestitution:.2}),f_=Object.freeze({restitution:.28,bounceMinMps:1.5,bounceMaxHeightM:u_,airAngularDrag:.9,airAngularSpeedMax:1.4,fallMinMps:15,fallHpPerKj:.12,impactMinMps:9,impactHpPerKj:.05,ramScale:1,ramRestitution:.5}),p_=Object.freeze({restitution:.3,bounceMinMps:1.2,bounceMaxHeightM:u_,airAngularDrag:.8,airAngularSpeedMax:1.2,fallMinMps:10.5,fallHpPerKj:.16,impactMinMps:5,impactHpPerKj:.12,ramScale:1,ramRestitution:.35});Object.freeze({modes:Object.freeze([`standard`,`capture_the_flag`,`zone_control`,`turbo_ball`,`endless_horde`,`frontline_assault`,`mars`,`juggernaut`,`infected`,`realistic`,`gun_game`,`drone`]),takeControl:!0,deathHoldS:1.6,takenDeathS:3.5,revealAll:!0,openAltitudeM:70,openBackM:140,openPitchDeg:-24}),Object.freeze([`assault-trenches`]);const m_=Object.freeze({structures:!0,craters:!0,sections:!0,structureDamageScale:1,craterScale:1,maxCraters:160}),h_=Object.freeze({structures:!1,craters:!1,sections:!1,structureDamageScale:0,craterScale:0,maxCraters:0}),g_=Object.freeze({mode:`standard`,gravityScale:1,physics:d_,speedMultiplier:1,hpScale:1,damageScale:1,reloadScale:1,ammo:`spec`,equipmentSlots:3,consumables:!0,criticalDamage:!0,jumpMps:null,recoilLaunchScale:1,shellKnockScale:.3,respawnS:null,respawnSafeM:75,timeLimitS:900,timeout:`draw`,endingHoldS:8,allies:null,enemies:null,assault:null,horde:null,enemyNation:null,teamNations:`mono`,destruction:m_,terrainVariant:null,records:!0}),__=Object.freeze({missionOwnsRoute:!0,openingRead:!1,conserveRounds:!1,searchRouting:`spotted`,routeRefreshS:1.25,routeMoveM:8,noRamLane:!0}),v_=Object.freeze({...Zg,hitReactions:`angle`,claimRangeM:null,packFire:.5}),y_=Object.freeze({missionOwnsRoute:!0,openingRead:!1,conserveRounds:!1,fallbackScale:.5,hitReactions:`angle`,stalemateSilentS:6,spearheadGuard:!0,scoutKite:!0,holdBandScale:1,searchRouting:`spotted`,routeRefreshS:1.25,routeMoveM:8,noRamLane:!0}),b_=Object.freeze({missionOwnsRoute:!0,openingRead:!1,conserveRounds:!1,missionSpeed:1,missionBreakOffHp:0,missionLocalReachM:60,spearheadGuard:!1,coverScale:.5,fallbackScale:.25,scoot:!1,settleShots:!1,hitReactions:`angle`,stalemateSilentS:6,holdBandScale:.6,searchRouting:`spotted`,routeRefreshS:1.25,routeMoveM:8,jockeyS:.4,rollingTurns:!0,noRamLane:!0}),x_=Object.freeze({missionOwnsRoute:!0,openingRead:!1,conserveRounds:!1,missionSpeed:1,missionBreakOffHp:.15,missionLocalReachM:60,zoneSortieM:80,coverScale:.75,fallbackScale:.25,scoot:!1,settleShots:!1,hitReactions:`angle`,holdBandScale:.7,stalemateSilentS:6,routeRefreshS:1.25,routeMoveM:8,jockeyS:.4,rollingTurns:!0,noRamLane:!0}),S_=Object.freeze({missionOwnsRoute:!0,openingRead:!1,missionSpeed:1,missionBreakOffHp:0,missionLocalReachM:60,fallbackScale:.25,scoot:!1,coverScale:.5,hitReactions:`angle`,stalemateSilentS:8,searchRouting:`spotted`,routeRefreshS:1.25,routeMoveM:8}),C_=Object.freeze({routeRefreshS:1.25,routeMoveM:0}),w_=Object.freeze({...C_,openingRead:!1,conserveRounds:!1,missionSpeed:1,missionBreakOffHp:0,missionLocalReachM:60,noRamLane:!0,missionOwnsRoute:!0,offensiveJump:!0,hitReactions:`angle`}),T_=Object.freeze({standard:g_,capture_the_flag:Object.freeze({...g_,mode:`capture_the_flag`,respawnS:6,bots:Object.freeze({alpha:S_,bravo:S_}),flagBots:Object.freeze({recoverShare:.5,recoverMin:2,huntWhenHomeFlagTaken:!1,escorts:4,carrierGuards:0,escortAheadM:24,escortSideM:22,defendShare:.15,defendMinSquad:6,interceptLeadS:2.5,raidStageM:120,raidHoldInM:25,raidGroupM:70,raidMinGroup:2,raidWaitS:12}),flagPitch:Object.freeze({baseAxisM:320,respawnBackM:100,carrierSpeedScale:1})}),zone_control:Object.freeze({...g_,mode:`zone_control`,respawnS:6}),turbo_ball:Object.freeze({...g_,mode:`turbo_ball`,gravityScale:.6,physics:f_,speedMultiplier:1.85,hpScale:1.5,damageScale:.5,reloadScale:.7,ammo:`unlimited`,equipmentSlots:0,consumables:!1,criticalDamage:!1,jumpMps:13,recoilLaunchScale:12,shellKnockScale:2.5,respawnS:3,timeLimitS:600,destruction:h_,bots:Object.freeze({alpha:w_,bravo:w_}),ballBots:Object.freeze({strikers:3,supportBackM:10,supportSideM:12,strikerHoldS:3,swapM:25,leadMaxS:3,leadIterations:2,screens:2,screenNear:.85,screenFar:.6,screenSideM:28,keepers:1,keeperM:30,crowdCap:3,crowdM:30,crowdMarginM:5,wingM:40,wingStepM:20,lineUpM:7,goRoundM:16,behindM:20,throughM:18,shootBall:Object.freeze({maxRangeM:100,minRangeM:12,coneDeg:30,everyRole:!0,overTanks:!0})}),ball:Object.freeze({goalAxisM:480,idleResetS:30,kickoffM:60,kickoffAtStart:!0,respawnBackM:40})}),endless_horde:Object.freeze({...g_,mode:`endless_horde`,hpScale:2,ammo:`unlimited`,respawnS:null,timeLimitS:null,allies:4,enemies:20,horde:Object.freeze({waveSize:6,waveStep:3,waveCurve:.35,perHumanTotal:.25,maxAlive:16,maxAlivePerHuman:1,maxAliveCap:20,trickleS:1.5,stallTrickles:4,recycleAfterS:6,strandedS:40,strandedGainM:20,strandedContactM:50,strandedRingM:Object.freeze([160,230]),strandedRetireAfter:2,spawnRingM:Object.freeze([320,440]),spawnSectors:3,sectorWidthDeg:60,sectorSpreadDeg:70,spawnMinHumanM:150,spawnOutOfSight:!0,sightRangeM:450,sightStepM:8,sightEyeM:2.4,sightHullM:1.5,sightMarginM:1,sightLeadM:60,spawnCandidates:12,spawnReachS:26,intermissionS:8,waveRepair:.3,hostileHpScale:.15,hpPerWave:.02,hpPerWaveLate:.06,lateFromWave:11,runnerEvery:4,runnerSpeed:1.25,swarmEvery:5,swarmTrickleScale:.5,swarmHull:.1,speedPerWave:.045,speedPerWaveMax:.55,cacheHeal:Object.freeze({first:.62,perWave:.055,floor:.08}),hostileDifficultyStep:1,hostileReloadScale:1,hunt:`spotted`,allyLeashM:120,allyScreenM:40,allyScreenSpreadM:22}),bots:Object.freeze({bravo:Zg,alpha:__})}),frontline_assault:Object.freeze({...g_,mode:`frontline_assault`,hpScale:1.8,ammo:`unlimited`,respawnS:null,timeLimitS:720,timeout:`defeat`,allies:3,enemies:12,terrainVariant:`assault-trenches`,assault:Object.freeze({initialActive:3,extraDefenders:0,hpPerLine:.16,finalLineHp:1.15,difficultyHp:0,holdS:20,captureS:8,defendersStartOnLine:!0,lineBandM:Object.freeze([70,110]),lineGuard:Object.freeze({minAttackM:200,outOfSight:!0,stepBackM:20,tries:4}),counterAttack:Object.freeze({squad:2,afterCaptureS:8,forS:40}),reinforceTrickleS:45,reinforceExtra:0,reinforceRearM:140,contestReachM:60,lineSpacingM:16,lineJitterM:8,allyReviveBackM:40,holdSpreadM:14,regroupMaxS:25,regroupRadiusM:80,regroupHumanM:250,allyReviveS:20,hostileDifficultyStep:1,hostileReloadScale:1,allyBotHull:1}),assaultBots:Object.freeze({pushAfterS:15,pushMinGroup:2,pushGroupM:80,stageM:20,flankShare:.4,flankOffsetM:60,flankConvergeM:80}),bots:Object.freeze({alpha:b_,bravo:x_})}),mars:Object.freeze({...g_,mode:`mars`,mars:t_,gravityScale:.38,physics:p_,speedMultiplier:1.25,hpScale:1.2,damageScale:.9,reloadScale:.9,ammo:`unlimited`,jumpMps:9.5,recoilLaunchScale:3,shellKnockScale:.9,respawnS:6,timeLimitS:720}),juggernaut:Object.freeze({...g_,mode:`juggernaut`,ammo:`unlimited`,allies:0,enemies:12,respawnS:6,timeLimitS:600,juggernaut:Object.freeze({team:`alpha`,hpScale:8,reloadScale:.5,speedScale:.9})}),infected:Object.freeze({...g_,mode:`infected`,ammo:`unlimited`,allies:9,enemies:5,respawnS:5,timeLimitS:180,infection:Object.freeze({infectedSpeed:1.3,survivorHpScale:1.3,infectedHpScale:.2,infectedReloadScale:1,hunt:!0}),bots:Object.freeze({bravo:v_,alpha:y_}),infectionBots:Object.freeze({survivorRallyM:90,packPullM:60,arrival:Object.freeze({spawnRingM:Object.freeze([70,120]),fallbackRingM:Object.freeze([120,200]),spawnSectors:3,sectorWidthDeg:60,sectorSpreadDeg:70,spawnMinHumanM:60,spawnOutOfSight:!0,sightRangeM:450,sightStepM:8,sightEyeM:2.4,sightHullM:1.5,sightMarginM:1,sightLeadM:0,spawnCandidates:12})})}),realistic:Object.freeze({...g_,mode:`realistic`,alwaysVisible:!1,moduleOnlyDamage:!0,consumables:!1}),gun_game:Object.freeze({...g_,mode:`gun_game`,respawnS:4,ammo:`unlimited`,timeLimitS:900,gunGame:Object.freeze({killsPerWeapon:2})}),drone:Object.freeze({...g_,mode:`drone`,aerial:`drone`,counterDrone:!0,respawnS:6,timeLimitS:600,scoreTarget:20}),ac130:Object.freeze({...g_,mode:`ac130`,aerial:`gunship`,allies:4,enemies:12,alwaysVisible:!0,equipmentBan:Yg,ammo:`unlimited`,consumables:!1,timeLimitS:480,timeout:`defeat`,destruction:Object.freeze({...m_,craterScale:1.25})}),proving_ground:Object.freeze({...g_,mode:`proving_ground`,alwaysVisible:!0,equipmentBan:Yg,ammo:`unlimited`,allies:0,enemies:n_.lanes.length,respawnS:3,respawnSafeM:null,timeLimitS:null,records:!1,provingGround:n_})});Object.freeze({capture_the_flag:3,zone_control:750,turbo_ball:5,mars:750,drone:20}),T_.endless_horde.horde.waveRepair;const E_=Object.freeze({role:`patrol`,speed:.78,reloadScale:1}),D_=Object.freeze({role:`runner`,speed:1.45,reloadScale:1}),O_=Object.freeze({role:`gunner`,speed:.88,reloadScale:.8}),k_=Object.freeze({role:`guard`,speed:.7,reloadScale:1.12});Object.freeze([E_,E_,D_,{...E_,supply:`ammo`},{...k_,encounter:`roadblock`},{...D_,encounter:`flanker`},E_,{...E_,supply:`fortify`},O_,O_,E_,D_,{...O_,supply:`ammo`},E_,k_,D_,{...E_,supply:`fortify`},O_,k_,D_]),Object.freeze([`easy`,`normal`,`hard`]),Object.freeze({repair:{cooldownS:35,charges:null},repair_large:{cooldownS:60,charges:2},track_links:{cooldownS:12,charges:3},first_aid:{cooldownS:45,charges:null},rations:{cooldownS:60,charges:2},extinguisher:{cooldownS:25,charges:null},fire_suppression:{cooldownS:60,charges:2},governor_override:{cooldownS:45,charges:2},ammo_restock:{cooldownS:90,charges:1},smoke_reload:{cooldownS:40,charges:2},foliage:{cooldownS:60,charges:2},aps_charge:{cooldownS:45,charges:2},ir_jammer:{cooldownS:40,charges:3}}),Object.freeze({sides:`versus`,minTeamSize:1,maxTeamSize:14,defaultTeamSize:7,maxHumans:null}),Object.freeze({sides:`coop`,minTeamSize:1,maxTeamSize:7,defaultTeamSize:7,maxHumans:7});const A_={...Vg,name:`Brick Assembly Yard`,blurb:`Defend the base through a grid of breakable brick lanes.`,clouds:{...Vg.clouds,coverage:.24},sky:{...Vg.sky,sunElevationDeg:42,sunAzimuthDeg:236,sunIntensity:2.25,sunColorHex:16774632,postExposure:.86,skyIntensity:1.08,skyChroma:.3,rayleigh:.82,turbidity:6.2,envIntensity:.21,fogDensity:0,fogTintHex:12107205,cloudOpacity:.58,cloudOpacity2:.2,cloudTintHex:15527151,shadeHex:12959412,hemiIntensity:.7,fillIntensity:.42,lighting:{...Vg.sky.lighting,groundAlbedoHex:8550770,skyLight:.88},atmosphere:{...Vg.sky.atmosphere,horizonTintHex:13224910,horizonTintAmount:.6,zenithTintHex:10595520,zenithTintAmount:.5}},terrain:{...Vg.terrain,hillScale:0,microScale:0,village:{x0:-256,x1:256,z0:-256,z1:256,cx:0,cz:0,feather:14,flatten:1,relief:0},railSpurs:[],hardstands:[{x:0,z:0,width:512,length:512,yawDeg:0,grade:0,level:0}],landforms:[]},spawns:{player:qg.alpha[0],enemies:[...qg.bravo]},vegetation:{...Vg.vegetation,clusterCount:0,loneCount:0,grassDensity:0,bushCount:0,authoredTrees:[]},props:{...Vg.props,town:{x0:-256,x1:256,z0:-256,z1:256,cx:0,cz:0},plan:[],townPlan:[],townRowPlan:[],townLightPlan:[],plannedSites:[],tacticalBeats:[],gardenFences:void 0,inhabit:void 0,wallRuns:[],plannedSiteTwins:void 0,rotationalCentre:void 0,tankWrecks:void 0,sandbagLines:0,hedgehogs:0,rocks:0,outcrops:0,craters:0,wrecks:0,rubblePiles:0,curbs:!1,fences:!1,telegraph:!1,carts:!1,logs:!1,townCraters:!1,lampposts:!1,hayCrates:!1}};function j_(e,t){return e===`railyard`&&t===`brick-yard`?{...A_,brickYard:!0}:t===`assault-trenches`?{...Ug(e),assaultTrenches:!0}:Ug(e)}function M_(e){let t=j_(e.mapId,e.terrainVariant),n=$h(e.fieldSeed,t),r=zc(t,e.ringSeed,n,{vista:e.vista,debugColors:e.debugColors}),i=r.next();for(;!i.done;)i=r.next();let a=i.value,o=rg(n),s=o.next();for(;!s.done;)s=o.next();let{positions:c,heights:l}=a.ring,u=a.ring.rows.findIndex(e=>!e.skirt&&!e.interpolated);return Bc(a.geometry,{ground:n,shoreAt:ng(t,n),foldAt:s.value?.foldAt??null,roadExits:n._roadExitOnRing?n._roadExitOnRing({positions:c,heights:l}):null,columns:431,bands:Math.max(2,u)}),Uc(a)}typeof window>`u`&&typeof self<`u`&&typeof self.postMessage==`function`&&(self.onmessage=({data:e})=>{let t=performance.now();try{let{wire:n,transfer:r}=M_(e);self.postMessage({id:e.id,ok:!0,wire:n,ms:Math.round(performance.now()-t)},r)}catch(t){self.postMessage({id:e.id,ok:!1,message:t instanceof Error?t.message:`Horizon ring failed`})}});