import{aX as Dr,aY as At,y as wr,C as Ke,aZ as nr,a3 as Ht,V as ze,a_ as Ir,a$ as lt,b0 as on,b1 as Vt,aT as tt,aC as Yt,b2 as hn,b3 as It,D as Mt,b4 as mt,aU as $t,b5 as yr,b6 as Nr,av as mn,b7 as Or,b8 as Fr,b9 as Br,o as ft,K as sn,ba as Gr,bb as Sn,bc as Tt,bd as dn,be as Wn,bf as Zt,bg as Qt,bh as ir,bi as Hr,bj as Ft,bk as un,bl as Vr,bm as kr,bn as Xt,bo as zr,bp as Wr,bq as Xr,br as Yr,bs as qr,bt as Kr,bu as $r,bv as Zr,bw as Qr,bx as Jr,by as jr,bz as ea,bA as ta,bB as na,bC as ia,aI as ra,aJ as aa,aH as oa,aE as Mn,a8 as Bt,aD as tn,aF as sa,aG as Kt,bD as ca,bE as la,bF as fa,bG as da,bH as rr,bI as ua,bJ as pa,bK as ha,q as ma,a2 as Fe,bL as _a,bM as va,bN as ga,bO as yt,B as ar,$ as cn,e as xt,P as or,bP as wt,bQ as St,bR as pn,bS as sr,bT as cr,T as lr,a4 as fr,bU as Ea,bV as Sa,bW as Ma,bX as dr,bY as Dt,bZ as Ta,b_ as xa,b$ as Aa,c0 as ur,c1 as Ra,c2 as pr,c3 as hr,c4 as Tn,c5 as xn,c6 as An,c7 as Rn,c8 as Ye,c9 as jn,ca as ei,cb as ti,cc as ni,cd as ii,ce as ri,cf as ai,cg as oi,ch as si,ci,cj as li,ck as fi,cl as di,cm as ui,cn as pi,co as hi,cp as mi,cq as _i,cr as vi,cs as gi,ct as Ei,cu as Cn,cv as Si,cw as Mi,cx as Ca,cy as Ti,cz as xi,cA as Ai,cB as yn,cC as Nn,cD as On,cE as Fn,cF as Bn,cG as Gn,cH as Hn,cI as ba,cJ as Ri,cK as Pa,cL as ln,cM as Ua,cN as Ci,cO as bi,af as Pi,cP as Vn,cQ as kn,cR as La,cS as mr,cT as Da,cU as _n,cV as wa,cW as Ia,cX as _r,l as vr,cY as Ui,E as gr,cZ as Li,c_ as Er,c$ as Jt,d0 as kt,O as ya,m as Na,d1 as Oa,U as Fa,d2 as Ba,d3 as Di,d4 as ct,d5 as Ga,aj as Ha,d6 as Va,d7 as ka,d8 as za,ai as Wa,d9 as Xa,da as Ya,db as qa,dc as Ka,dd as $a,de as Za,df as Qa,dg as Ja,dh as ja,di as eo,dj as to}from"./picking-9cSk5Fb0.js";import{f as bn}from"./world-Crblj53F.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sr(){let e=null,n=!1,t=null,i=null;function s(r,h){t(r,h),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function no(e){const n=new WeakMap;function t(d,A){const v=d.array,b=d.usage,E=v.byteLength,S=e.createBuffer();e.bindBuffer(A,S),e.bufferData(A,v,b),d.onUploadCallback();let R;if(v instanceof Float32Array)R=e.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?R=e.HALF_FLOAT:R=e.UNSIGNED_SHORT;else if(v instanceof Int16Array)R=e.SHORT;else if(v instanceof Uint32Array)R=e.UNSIGNED_INT;else if(v instanceof Int32Array)R=e.INT;else if(v instanceof Int8Array)R=e.BYTE;else if(v instanceof Uint8Array)R=e.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)R=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:S,type:R,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:E}}function i(d,A,v){const b=A.array,E=A.updateRanges;if(e.bindBuffer(v,d),E.length===0)e.bufferSubData(v,0,b);else{E.sort((R,O)=>R.start-O.start);let S=0;for(let R=1;R<E.length;R++){const O=E[S],L=E[R];L.start<=O.start+O.count+1?O.count=Math.max(O.count,L.start+L.count-O.start):(++S,E[S]=L)}E.length=S+1;for(let R=0,O=E.length;R<O;R++){const L=E[R];e.bufferSubData(v,L.start*b.BYTES_PER_ELEMENT,b,L.start,L.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function r(d){d.isInterleavedBufferAttribute&&(d=d.data);const A=n.get(d);A&&(e.deleteBuffer(A.buffer),n.delete(d))}function h(d,A){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const b=n.get(d);(!b||b.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=n.get(d);if(v===void 0)n.set(d,t(d,A));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(v.buffer,d,A),v.version=d.version}}return{get:s,remove:r,update:h}}var io=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ro=`#ifdef USE_ALPHAHASH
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
#endif`,ao=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,so=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,co=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lo=`#ifdef USE_AOMAP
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
#endif`,fo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uo=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,po=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ho=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_o=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vo=`#ifdef USE_IRIDESCENCE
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
#endif`,go=`#ifdef USE_BUMPMAP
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
#endif`,Eo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,So=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,To=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ro=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Co=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bo=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Po=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uo=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Do=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Io=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yo="gl_FragColor = linearToOutputTexel( gl_FragColor );",No=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bo=`#ifdef USE_ENVMAP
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
#endif`,Go=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ho=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ko=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xo=`#ifdef USE_GRADIENTMAP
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
}`,Yo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ko=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$o=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Zo=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,Qo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,es=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ts=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ns=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,is=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,as=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,os=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ss=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cs=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ls=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ds=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,us=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ps=`#if defined( USE_POINTS_UV )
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
#endif`,hs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ms=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_s=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vs=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Es=`#ifdef USE_MORPHTARGETS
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
#endif`,Ss=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ms=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ts=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,As=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cs=`#ifdef USE_NORMALMAP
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
#endif`,bs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ps=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Us=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ls=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ds=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ws=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Is=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ys=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ns=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Os=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fs=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gs=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vs=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,ks=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,zs=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ws=`#ifdef USE_SKINNING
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
#endif`,Xs=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ys=`#ifdef USE_SKINNING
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
#endif`,qs=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ks=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$s=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zs=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qs=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Js=`#ifdef USE_TRANSMISSION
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
#endif`,js=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ic=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rc=`uniform sampler2D t2D;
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
}`,ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lc=`#include <common>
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
}`,fc=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dc=`#define DISTANCE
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
}`,uc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mc=`uniform float scale;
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
}`,_c=`uniform vec3 diffuse;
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
}`,vc=`#include <common>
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
}`,gc=`uniform vec3 diffuse;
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
}`,Ec=`#define LAMBERT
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
}`,Sc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Mc=`#define MATCAP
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
}`,Tc=`#define MATCAP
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
}`,xc=`#define NORMAL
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
}`,Ac=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rc=`#define PHONG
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
}`,Cc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,bc=`#define STANDARD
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
}`,Pc=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Uc=`#define TOON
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
}`,Lc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dc=`uniform float size;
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
}`,wc=`uniform vec3 diffuse;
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
}`,Ic=`#include <common>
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
}`,yc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nc=`uniform float rotation;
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
}`,Oc=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:io,alphahash_pars_fragment:ro,alphamap_fragment:ao,alphamap_pars_fragment:oo,alphatest_fragment:so,alphatest_pars_fragment:co,aomap_fragment:lo,aomap_pars_fragment:fo,batching_pars_vertex:uo,batching_vertex:po,begin_vertex:ho,beginnormal_vertex:mo,bsdfs:_o,iridescence_fragment:vo,bumpmap_pars_fragment:go,clipping_planes_fragment:Eo,clipping_planes_pars_fragment:So,clipping_planes_pars_vertex:Mo,clipping_planes_vertex:To,color_fragment:xo,color_pars_fragment:Ao,color_pars_vertex:Ro,color_vertex:Co,common:bo,cube_uv_reflection_fragment:Po,defaultnormal_vertex:Uo,displacementmap_pars_vertex:Lo,displacementmap_vertex:Do,emissivemap_fragment:wo,emissivemap_pars_fragment:Io,colorspace_fragment:yo,colorspace_pars_fragment:No,envmap_fragment:Oo,envmap_common_pars_fragment:Fo,envmap_pars_fragment:Bo,envmap_pars_vertex:Go,envmap_physical_pars_fragment:Zo,envmap_vertex:Ho,fog_vertex:Vo,fog_pars_vertex:ko,fog_fragment:zo,fog_pars_fragment:Wo,gradientmap_pars_fragment:Xo,lightmap_pars_fragment:Yo,lights_lambert_fragment:qo,lights_lambert_pars_fragment:Ko,lights_pars_begin:$o,lights_toon_fragment:Qo,lights_toon_pars_fragment:Jo,lights_phong_fragment:jo,lights_phong_pars_fragment:es,lights_physical_fragment:ts,lights_physical_pars_fragment:ns,lights_fragment_begin:is,lights_fragment_maps:rs,lights_fragment_end:as,logdepthbuf_fragment:os,logdepthbuf_pars_fragment:ss,logdepthbuf_pars_vertex:cs,logdepthbuf_vertex:ls,map_fragment:fs,map_pars_fragment:ds,map_particle_fragment:us,map_particle_pars_fragment:ps,metalnessmap_fragment:hs,metalnessmap_pars_fragment:ms,morphinstance_vertex:_s,morphcolor_vertex:vs,morphnormal_vertex:gs,morphtarget_pars_vertex:Es,morphtarget_vertex:Ss,normal_fragment_begin:Ms,normal_fragment_maps:Ts,normal_pars_fragment:xs,normal_pars_vertex:As,normal_vertex:Rs,normalmap_pars_fragment:Cs,clearcoat_normal_fragment_begin:bs,clearcoat_normal_fragment_maps:Ps,clearcoat_pars_fragment:Us,iridescence_pars_fragment:Ls,opaque_fragment:Ds,packing:ws,premultiplied_alpha_fragment:Is,project_vertex:ys,dithering_fragment:Ns,dithering_pars_fragment:Os,roughnessmap_fragment:Fs,roughnessmap_pars_fragment:Bs,shadowmap_pars_fragment:Gs,shadowmap_pars_vertex:Hs,shadowmap_vertex:Vs,shadowmask_pars_fragment:ks,skinbase_vertex:zs,skinning_pars_vertex:Ws,skinning_vertex:Xs,skinnormal_vertex:Ys,specularmap_fragment:qs,specularmap_pars_fragment:Ks,tonemapping_fragment:$s,tonemapping_pars_fragment:Zs,transmission_fragment:Qs,transmission_pars_fragment:Js,uv_pars_fragment:js,uv_pars_vertex:ec,uv_vertex:tc,worldpos_vertex:nc,background_vert:ic,background_frag:rc,backgroundCube_vert:ac,backgroundCube_frag:oc,cube_vert:sc,cube_frag:cc,depth_vert:lc,depth_frag:fc,distanceRGBA_vert:dc,distanceRGBA_frag:uc,equirect_vert:pc,equirect_frag:hc,linedashed_vert:mc,linedashed_frag:_c,meshbasic_vert:vc,meshbasic_frag:gc,meshlambert_vert:Ec,meshlambert_frag:Sc,meshmatcap_vert:Mc,meshmatcap_frag:Tc,meshnormal_vert:xc,meshnormal_frag:Ac,meshphong_vert:Rc,meshphong_frag:Cc,meshphysical_vert:bc,meshphysical_frag:Pc,meshtoon_vert:Uc,meshtoon_frag:Lc,points_vert:Dc,points_frag:wc,shadow_vert:Ic,shadow_frag:yc,sprite_vert:Nc,sprite_frag:Oc},ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},gt={basic:{uniforms:ct([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ct([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ct([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ct([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ct([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ct([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ct([ee.points,ee.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ct([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ct([ee.common,ee.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ct([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ct([ee.sprite,ee.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:ct([ee.common,ee.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:ct([ee.lights,ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};gt.physical={uniforms:ct([gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const nn={r:0,b:0,g:0},bt=new gr,Fc=new Ht;function Bc(e,n,t,i,s,r,h){const d=new Ke(0);let A=r===!0?0:1,v,b,E=null,S=0,R=null;function O(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:n).get(_)),_}function L(x){let _=!1;const H=O(x);H===null?a(d,A):H&&H.isColor&&(a(H,1),_=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,h):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,h),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(x,_){const H=O(_);H&&(H.isCubeTexture||H.mapping===_n)?(b===void 0&&(b=new xt(new vr(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Ui(gt.backgroundCube.uniforms),vertexShader:gt.backgroundCube.vertexShader,fragmentShader:gt.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(U,y,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(b)),bt.copy(_.backgroundRotation),bt.x*=-1,bt.y*=-1,bt.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(bt.y*=-1,bt.z*=-1),b.material.uniforms.envMap.value=H,b.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,b.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(Fc.makeRotationFromEuler(bt)),b.material.toneMapped=tt.getTransfer(H.colorSpace)!==Ye,(E!==H||S!==H.version||R!==e.toneMapping)&&(b.material.needsUpdate=!0,E=H,S=H.version,R=e.toneMapping),b.layers.enableAll(),x.unshift(b,b.geometry,b.material,0,0,null)):H&&H.isTexture&&(v===void 0&&(v=new xt(new fr(2,2),new yt({name:"BackgroundMaterial",uniforms:Ui(gt.background.uniforms),vertexShader:gt.background.vertexShader,fragmentShader:gt.background.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(v)),v.material.uniforms.t2D.value=H,v.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,v.material.toneMapped=tt.getTransfer(H.colorSpace)!==Ye,H.matrixAutoUpdate===!0&&H.updateMatrix(),v.material.uniforms.uvTransform.value.copy(H.matrix),(E!==H||S!==H.version||R!==e.toneMapping)&&(v.material.needsUpdate=!0,E=H,S=H.version,R=e.toneMapping),v.layers.enableAll(),x.unshift(v,v.geometry,v.material,0,0,null))}function a(x,_){x.getRGB(nn,_r(e)),i.buffers.color.setClear(nn.r,nn.g,nn.b,_,h)}function D(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return d},setClearColor:function(x,_=1){d.set(x),A=_,a(d,A)},getClearAlpha:function(){return A},setClearAlpha:function(x){A=x,a(d,A)},render:L,addToRenderList:l,dispose:D}}function Gc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=S(null);let r=s,h=!1;function d(f,C,q,V,Y){let Q=!1;const W=E(V,q,C);r!==W&&(r=W,v(r.object)),Q=R(f,V,q,Y),Q&&O(f,V,q,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,_(f,C,q,V),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function A(){return e.createVertexArray()}function v(f){return e.bindVertexArray(f)}function b(f){return e.deleteVertexArray(f)}function E(f,C,q){const V=q.wireframe===!0;let Y=i[f.id];Y===void 0&&(Y={},i[f.id]=Y);let Q=Y[C.id];Q===void 0&&(Q={},Y[C.id]=Q);let W=Q[V];return W===void 0&&(W=S(A()),Q[V]=W),W}function S(f){const C=[],q=[],V=[];for(let Y=0;Y<t;Y++)C[Y]=0,q[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:q,attributeDivisors:V,object:f,attributes:{},index:null}}function R(f,C,q,V){const Y=r.attributes,Q=C.attributes;let W=0;const j=q.getAttributes();for(const F in j)if(j[F].location>=0){const Se=Y[F];let Le=Q[F];if(Le===void 0&&(F==="instanceMatrix"&&f.instanceMatrix&&(Le=f.instanceMatrix),F==="instanceColor"&&f.instanceColor&&(Le=f.instanceColor)),Se===void 0||Se.attribute!==Le||Le&&Se.data!==Le.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function O(f,C,q,V){const Y={},Q=C.attributes;let W=0;const j=q.getAttributes();for(const F in j)if(j[F].location>=0){let Se=Q[F];Se===void 0&&(F==="instanceMatrix"&&f.instanceMatrix&&(Se=f.instanceMatrix),F==="instanceColor"&&f.instanceColor&&(Se=f.instanceColor));const Le={};Le.attribute=Se,Se&&Se.data&&(Le.data=Se.data),Y[F]=Le,W++}r.attributes=Y,r.attributesNum=W,r.index=V}function L(){const f=r.newAttributes;for(let C=0,q=f.length;C<q;C++)f[C]=0}function l(f){a(f,0)}function a(f,C){const q=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;q[f]=1,V[f]===0&&(e.enableVertexAttribArray(f),V[f]=1),Y[f]!==C&&(e.vertexAttribDivisor(f,C),Y[f]=C)}function D(){const f=r.newAttributes,C=r.enabledAttributes;for(let q=0,V=C.length;q<V;q++)C[q]!==f[q]&&(e.disableVertexAttribArray(q),C[q]=0)}function x(f,C,q,V,Y,Q,W){W===!0?e.vertexAttribIPointer(f,C,q,Y,Q):e.vertexAttribPointer(f,C,q,V,Y,Q)}function _(f,C,q,V){L();const Y=V.attributes,Q=q.getAttributes(),W=C.defaultAttributeValues;for(const j in Q){const F=Q[j];if(F.location>=0){let he=Y[j];if(he===void 0&&(j==="instanceMatrix"&&f.instanceMatrix&&(he=f.instanceMatrix),j==="instanceColor"&&f.instanceColor&&(he=f.instanceColor)),he!==void 0){const Se=he.normalized,Le=he.itemSize,Ge=n.get(he);if(Ge===void 0)continue;const Ze=Ge.buffer,z=Ge.type,J=Ge.bytesPerElement,de=z===e.INT||z===e.UNSIGNED_INT||he.gpuType===dr;if(he.isInterleavedBufferAttribute){const ne=he.data,ge=ne.stride,Be=he.offset;if(ne.isInstancedInterleavedBuffer){for(let xe=0;xe<F.locationSize;xe++)a(F.location+xe,ne.meshPerAttribute);f.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<F.locationSize;xe++)l(F.location+xe);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let xe=0;xe<F.locationSize;xe++)x(F.location+xe,Le/F.locationSize,z,Se,ge*J,(Be+Le/F.locationSize*xe)*J,de)}else{if(he.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)a(F.location+ne,he.meshPerAttribute);f.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ne=0;ne<F.locationSize;ne++)l(F.location+ne);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let ne=0;ne<F.locationSize;ne++)x(F.location+ne,Le/F.locationSize,z,Se,Le*J,Le/F.locationSize*ne*J,de)}}else if(W!==void 0){const Se=W[j];if(Se!==void 0)switch(Se.length){case 2:e.vertexAttrib2fv(F.location,Se);break;case 3:e.vertexAttrib3fv(F.location,Se);break;case 4:e.vertexAttrib4fv(F.location,Se);break;default:e.vertexAttrib1fv(F.location,Se)}}}}D()}function H(){G();for(const f in i){const C=i[f];for(const q in C){const V=C[q];for(const Y in V)b(V[Y].object),delete V[Y];delete C[q]}delete i[f]}}function U(f){if(i[f.id]===void 0)return;const C=i[f.id];for(const q in C){const V=C[q];for(const Y in V)b(V[Y].object),delete V[Y];delete C[q]}delete i[f.id]}function y(f){for(const C in i){const q=i[C];if(q[f.id]===void 0)continue;const V=q[f.id];for(const Y in V)b(V[Y].object),delete V[Y];delete q[f.id]}}function G(){p(),h=!0,r!==s&&(r=s,v(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:G,resetDefaultState:p,dispose:H,releaseStatesOfGeometry:U,releaseStatesOfProgram:y,initAttributes:L,enableAttribute:l,disableUnusedAttributes:D}}function Hc(e,n,t){let i;function s(v){i=v}function r(v,b){e.drawArrays(i,v,b),t.update(b,i,1)}function h(v,b,E){E!==0&&(e.drawArraysInstanced(i,v,b,E),t.update(b,i,E))}function d(v,b,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,v,0,b,0,E);let R=0;for(let O=0;O<E;O++)R+=b[O];t.update(R,i,1)}function A(v,b,E,S){if(E===0)return;const R=n.get("WEBGL_multi_draw");if(R===null)for(let O=0;O<v.length;O++)h(v[O],b[O],S[O]);else{R.multiDrawArraysInstancedWEBGL(i,v,0,b,0,S,0,E);let O=0;for(let L=0;L<E;L++)O+=b[L]*S[L];t.update(O,i,1)}}this.setMode=s,this.render=r,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=A}function Vc(e,n,t,i){let s;function r(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const y=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function h(y){return!(y!==Tt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const G=y===hn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(y!==It&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Dt&&!G)}function A(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=t.precision!==void 0?t.precision:"highp";const b=A(v);b!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",b,"instead."),v=b);const E=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),R=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),O=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),a=e.getParameter(e.MAX_VERTEX_ATTRIBS),D=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),H=O>0,U=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:E,reverseDepthBuffer:S,maxTextures:R,maxVertexTextures:O,maxTextureSize:L,maxCubemapSize:l,maxAttributes:a,maxVertexUniforms:D,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:H,maxSamples:U}}function kc(e){const n=this;let t=null,i=0,s=!1,r=!1;const h=new ma,d=new Fe,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(E,S){const R=E.length!==0||S||i!==0||s;return s=S,i=E.length,R},this.beginShadows=function(){r=!0,b(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(E,S){t=b(E,S,0)},this.setState=function(E,S,R){const O=E.clippingPlanes,L=E.clipIntersection,l=E.clipShadows,a=e.get(E);if(!s||O===null||O.length===0||r&&!l)r?b(null):v();else{const D=r?0:i,x=D*4;let _=a.clippingState||null;A.value=_,_=b(O,S,x,R);for(let H=0;H!==x;++H)_[H]=t[H];a.clippingState=_,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=D}};function v(){A.value!==t&&(A.value=t,A.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function b(E,S,R,O){const L=E!==null?E.length:0;let l=null;if(L!==0){if(l=A.value,O!==!0||l===null){const a=R+L*4,D=S.matrixWorldInverse;d.getNormalMatrix(D),(l===null||l.length<a)&&(l=new Float32Array(a));for(let x=0,_=R;x!==L;++x,_+=4)h.copy(E[x]).applyMatrix4(D,d),h.normal.toArray(l,_),l[_+3]=h.constant}A.value=l,A.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,l}}function zc(e){let n=new WeakMap;function t(h,d){return d===Vn?h.mapping=Jt:d===kn&&(h.mapping=kt),h}function i(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vn||d===kn)if(n.has(h)){const A=n.get(h).texture;return t(A,h.mapping)}else{const A=h.image;if(A&&A.height>0){const v=new La(A.height);return v.fromEquirectangularTexture(e,h),n.set(h,v),h.addEventListener("dispose",s),t(v.texture,h.mapping)}else return null}}return h}function s(h){const d=h.target;d.removeEventListener("dispose",s);const A=n.get(d);A!==void 0&&(n.delete(d),A.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Gt=4,wi=[.125,.215,.35,.446,.526,.582],Lt=20,Pn=new ya,Ii=new Ke;let Un=null,Ln=0,Dn=0,wn=!1;const Ut=(1+Math.sqrt(5))/2,Ot=1/Ut,yi=[new ze(-Ut,Ot,0),new ze(Ut,Ot,0),new ze(-Ot,0,Ut),new ze(Ot,0,Ut),new ze(0,Ut,-Ot),new ze(0,Ut,Ot),new ze(-1,1,-1),new ze(1,1,-1),new ze(-1,1,1),new ze(1,1,1)],Wc=new ze;class Ni{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,s=100,r={}){const{size:h=256,position:d=Wc}=r;Un=this._renderer.getRenderTarget(),Ln=this._renderer.getActiveCubeFace(),Dn=this._renderer.getActiveMipmapLevel(),wn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(n,i,s,A,d),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Un,Ln,Dn),this._renderer.xr.enabled=wn,n.scissorTest=!1,rn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Jt||n.mapping===kt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Un=this._renderer.getRenderTarget(),Ln=this._renderer.getActiveCubeFace(),Dn=this._renderer.getActiveMipmapLevel(),wn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:hn,format:Tt,colorSpace:mn,depthBuffer:!1},s=Oi(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oi(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xc(r)),this._blurMaterial=Yc(r,n,t)}return s}_compileMaterial(n){const t=new xt(this._lodPlanes[0],n);this._renderer.compile(t,Pn)}_sceneToCubeUV(n,t,i,s,r){const A=new sn(90,1,t,i),v=[1,-1,1,1,1,1],b=[1,1,1,-1,-1,-1],E=this._renderer,S=E.autoClear,R=E.toneMapping;E.getClearColor(Ii),E.toneMapping=At,E.autoClear=!1;const O=new Na({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),L=new xt(new vr,O);let l=!1;const a=n.background;a?a.isColor&&(O.color.copy(a),n.background=null,l=!0):(O.color.copy(Ii),l=!0);for(let D=0;D<6;D++){const x=D%3;x===0?(A.up.set(0,v[D],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+b[D],r.y,r.z)):x===1?(A.up.set(0,0,v[D]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+b[D],r.z)):(A.up.set(0,v[D],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+b[D]));const _=this._cubeSize;rn(s,x*_,D>2?_:0,_,_),E.setRenderTarget(s),l&&E.render(L,A),E.render(n,A)}L.geometry.dispose(),L.material.dispose(),E.toneMapping=R,E.autoClear=S,n.background=a}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===Jt||n.mapping===kt;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bi()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fi());const r=s?this._cubemapMaterial:this._equirectMaterial,h=new xt(this._lodPlanes[0],r),d=r.uniforms;d.envMap.value=n;const A=this._cubeSize;rn(t,0,0,3*A,2*A),i.setRenderTarget(t),i.render(h,Pn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const h=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),d=yi[(s-r-1)%yi.length];this._blur(n,r-1,r,h,d)}t.autoClear=i}_blur(n,t,i,s,r){const h=this._pingPongRenderTarget;this._halfBlur(n,h,t,i,s,"latitudinal",r),this._halfBlur(h,n,i,i,s,"longitudinal",r)}_halfBlur(n,t,i,s,r,h,d){const A=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const b=3,E=new xt(this._lodPlanes[s],v),S=v.uniforms,R=this._sizeLods[i]-1,O=isFinite(r)?Math.PI/(2*R):2*Math.PI/(2*Lt-1),L=r/O,l=isFinite(r)?1+Math.floor(b*L):Lt;l>Lt&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${Lt}`);const a=[];let D=0;for(let y=0;y<Lt;++y){const G=y/L,p=Math.exp(-G*G/2);a.push(p),y===0?D+=p:y<l&&(D+=2*p)}for(let y=0;y<a.length;y++)a[y]=a[y]/D;S.envMap.value=n.texture,S.samples.value=l,S.weights.value=a,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:x}=this;S.dTheta.value=O,S.mipInt.value=x-i;const _=this._sizeLods[s],H=3*_*(s>x-Gt?s-x+Gt:0),U=4*(this._cubeSize-_);rn(t,H,U,3*_,2*_),A.setRenderTarget(t),A.render(E,Pn)}}function Xc(e){const n=[],t=[],i=[];let s=e;const r=e-Gt+1+wi.length;for(let h=0;h<r;h++){const d=Math.pow(2,s);t.push(d);let A=1/d;h>e-Gt?A=wi[h-e+Gt-1]:h===0&&(A=0),i.push(A);const v=1/(d-2),b=-v,E=1+v,S=[b,b,E,b,E,E,b,b,E,E,b,E],R=6,O=6,L=3,l=2,a=1,D=new Float32Array(L*O*R),x=new Float32Array(l*O*R),_=new Float32Array(a*O*R);for(let U=0;U<R;U++){const y=U%3*2/3-1,G=U>2?0:-1,p=[y,G,0,y+2/3,G,0,y+2/3,G+1,0,y,G,0,y+2/3,G+1,0,y,G+1,0];D.set(p,L*O*U),x.set(S,l*O*U);const f=[U,U,U,U,U,U];_.set(f,a*O*U)}const H=new ar;H.setAttribute("position",new cn(D,L)),H.setAttribute("uv",new cn(x,l)),H.setAttribute("faceIndex",new cn(_,a)),n.push(H),s>Gt&&s--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Oi(e,n,t){const i=new Vt(e,n,t);return i.texture.mapping=_n,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rn(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function Yc(e,n,t){const i=new Float32Array(Lt),s=new ze(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Lt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function Fi(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function Bi(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wt,depthTest:!1,depthWrite:!1})}function Xn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qc(e){let n=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const A=d.mapping,v=A===Vn||A===kn,b=A===Jt||A===kt;if(v||b){let E=n.get(d);const S=E!==void 0?E.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return t===null&&(t=new Ni(e)),E=v?t.fromEquirectangular(d,E):t.fromCubemap(d,E),E.texture.pmremVersion=d.pmremVersion,n.set(d,E),E.texture;if(E!==void 0)return E.texture;{const R=d.image;return v&&R&&R.height>0||b&&R&&s(R)?(t===null&&(t=new Ni(e)),E=v?t.fromEquirectangular(d):t.fromCubemap(d),E.texture.pmremVersion=d.pmremVersion,n.set(d,E),d.addEventListener("dispose",r),E.texture):null}}}return d}function s(d){let A=0;const v=6;for(let b=0;b<v;b++)d[b]!==void 0&&A++;return A===v}function r(d){const A=d.target;A.removeEventListener("dispose",r);const v=n.get(A);v!==void 0&&(n.delete(A),v.dispose())}function h(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:h}}function Kc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&on("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $c(e,n,t,i){const s={},r=new WeakMap;function h(E){const S=E.target;S.index!==null&&n.remove(S.index);for(const O in S.attributes)n.remove(S.attributes[O]);S.removeEventListener("dispose",h),delete s[S.id];const R=r.get(S);R&&(n.remove(R),r.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(E,S){return s[S.id]===!0||(S.addEventListener("dispose",h),s[S.id]=!0,t.memory.geometries++),S}function A(E){const S=E.attributes;for(const R in S)n.update(S[R],e.ARRAY_BUFFER)}function v(E){const S=[],R=E.index,O=E.attributes.position;let L=0;if(R!==null){const D=R.array;L=R.version;for(let x=0,_=D.length;x<_;x+=3){const H=D[x+0],U=D[x+1],y=D[x+2];S.push(H,U,U,y,y,H)}}else if(O!==void 0){const D=O.array;L=O.version;for(let x=0,_=D.length/3-1;x<_;x+=3){const H=x+0,U=x+1,y=x+2;S.push(H,U,U,y,y,H)}}else return;const l=new(Ba(S)?Oa:Fa)(S,1);l.version=L;const a=r.get(E);a&&n.remove(a),r.set(E,l)}function b(E){const S=r.get(E);if(S){const R=E.index;R!==null&&S.version<R.version&&v(E)}else v(E);return r.get(E)}return{get:d,update:A,getWireframeAttribute:b}}function Zc(e,n,t){let i;function s(S){i=S}let r,h;function d(S){r=S.type,h=S.bytesPerElement}function A(S,R){e.drawElements(i,R,r,S*h),t.update(R,i,1)}function v(S,R,O){O!==0&&(e.drawElementsInstanced(i,R,r,S*h,O),t.update(R,i,O))}function b(S,R,O){if(O===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,R,0,r,S,0,O);let l=0;for(let a=0;a<O;a++)l+=R[a];t.update(l,i,1)}function E(S,R,O,L){if(O===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let a=0;a<S.length;a++)v(S[a]/h,R[a],L[a]);else{l.multiDrawElementsInstancedWEBGL(i,R,0,r,S,0,L,0,O);let a=0;for(let D=0;D<O;D++)a+=R[D]*L[D];t.update(a,i,1)}}this.setMode=s,this.setIndex=d,this.render=A,this.renderInstances=v,this.renderMultiDraw=b,this.renderMultiDrawInstances=E}function Qc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,h,d){switch(t.calls++,h){case e.TRIANGLES:t.triangles+=d*(r/3);break;case e.LINES:t.lines+=d*(r/2);break;case e.LINE_STRIP:t.lines+=d*(r-1);break;case e.LINE_LOOP:t.lines+=d*r;break;case e.POINTS:t.points+=d*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jc(e,n,t){const i=new WeakMap,s=new lt;function r(h,d,A){const v=h.morphTargetInfluences,b=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,E=b!==void 0?b.length:0;let S=i.get(d);if(S===void 0||S.count!==E){let p=function(){y.dispose(),i.delete(d),d.removeEventListener("dispose",p)};S!==void 0&&S.texture.dispose();const R=d.morphAttributes.position!==void 0,O=d.morphAttributes.normal!==void 0,L=d.morphAttributes.color!==void 0,l=d.morphAttributes.position||[],a=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let x=0;R===!0&&(x=1),O===!0&&(x=2),L===!0&&(x=3);let _=d.attributes.position.count*x,H=1;_>n.maxTextureSize&&(H=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const U=new Float32Array(_*H*4*E),y=new mr(U,_,H,E);y.type=Dt,y.needsUpdate=!0;const G=x*4;for(let f=0;f<E;f++){const C=l[f],q=a[f],V=D[f],Y=_*H*4*f;for(let Q=0;Q<C.count;Q++){const W=Q*G;R===!0&&(s.fromBufferAttribute(C,Q),U[Y+W+0]=s.x,U[Y+W+1]=s.y,U[Y+W+2]=s.z,U[Y+W+3]=0),O===!0&&(s.fromBufferAttribute(q,Q),U[Y+W+4]=s.x,U[Y+W+5]=s.y,U[Y+W+6]=s.z,U[Y+W+7]=0),L===!0&&(s.fromBufferAttribute(V,Q),U[Y+W+8]=s.x,U[Y+W+9]=s.y,U[Y+W+10]=s.z,U[Y+W+11]=V.itemSize===4?s.w:1)}}S={count:E,texture:y,size:new ft(_,H)},i.set(d,S),d.addEventListener("dispose",p)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)A.getUniforms().setValue(e,"morphTexture",h.morphTexture,t);else{let R=0;for(let L=0;L<v.length;L++)R+=v[L];const O=d.morphTargetsRelative?1:1-R;A.getUniforms().setValue(e,"morphTargetBaseInfluence",O),A.getUniforms().setValue(e,"morphTargetInfluences",v)}A.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),A.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:r}}function jc(e,n,t,i){let s=new WeakMap;function r(A){const v=i.render.frame,b=A.geometry,E=n.get(A,b);if(s.get(E)!==v&&(n.update(E),s.set(E,v)),A.isInstancedMesh&&(A.hasEventListener("dispose",d)===!1&&A.addEventListener("dispose",d),s.get(A)!==v&&(t.update(A.instanceMatrix,e.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,e.ARRAY_BUFFER),s.set(A,v))),A.isSkinnedMesh){const S=A.skeleton;s.get(S)!==v&&(S.update(),s.set(S,v))}return E}function h(){s=new WeakMap}function d(A){const v=A.target;v.removeEventListener("dispose",d),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:r,dispose:h}}const Mr=new lr,Gi=new ir(1,1),Tr=new mr,xr=new $a,Ar=new Ka,Hi=[],Vi=[],ki=new Float32Array(16),zi=new Float32Array(9),Wi=new Float32Array(4);function zt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let r=Hi[s];if(r===void 0&&(r=new Float32Array(s),Hi[s]=r),n!==0){i.toArray(r,0);for(let h=1,d=0;h!==n;++h)d+=t,e[h].toArray(r,d)}return r}function nt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function it(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function vn(e,n){let t=Vi[n];t===void 0&&(t=new Int32Array(n),Vi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function el(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function tl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2fv(this.addr,n),it(t,n)}}function nl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(nt(t,n))return;e.uniform3fv(this.addr,n),it(t,n)}}function il(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4fv(this.addr,n),it(t,n)}}function rl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;Wi.set(i),e.uniformMatrix2fv(this.addr,!1,Wi),it(t,i)}}function al(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;zi.set(i),e.uniformMatrix3fv(this.addr,!1,zi),it(t,i)}}function ol(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;ki.set(i),e.uniformMatrix4fv(this.addr,!1,ki),it(t,i)}}function sl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function cl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2iv(this.addr,n),it(t,n)}}function ll(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(nt(t,n))return;e.uniform3iv(this.addr,n),it(t,n)}}function fl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4iv(this.addr,n),it(t,n)}}function dl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function ul(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2uiv(this.addr,n),it(t,n)}}function pl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(nt(t,n))return;e.uniform3uiv(this.addr,n),it(t,n)}}function hl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4uiv(this.addr,n),it(t,n)}}function ml(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Gi.compareFunction=rr,r=Gi):r=Mr,t.setTexture2D(n||r,s)}function _l(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||xr,s)}function vl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||Ar,s)}function gl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||Tr,s)}function El(e){switch(e){case 5126:return el;case 35664:return tl;case 35665:return nl;case 35666:return il;case 35674:return rl;case 35675:return al;case 35676:return ol;case 5124:case 35670:return sl;case 35667:case 35671:return cl;case 35668:case 35672:return ll;case 35669:case 35673:return fl;case 5125:return dl;case 36294:return ul;case 36295:return pl;case 36296:return hl;case 35678:case 36198:case 36298:case 36306:case 35682:return ml;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return vl;case 36289:case 36303:case 36311:case 36292:return gl}}function Sl(e,n){e.uniform1fv(this.addr,n)}function Ml(e,n){const t=zt(n,this.size,2);e.uniform2fv(this.addr,t)}function Tl(e,n){const t=zt(n,this.size,3);e.uniform3fv(this.addr,t)}function xl(e,n){const t=zt(n,this.size,4);e.uniform4fv(this.addr,t)}function Al(e,n){const t=zt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Rl(e,n){const t=zt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Cl(e,n){const t=zt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function bl(e,n){e.uniform1iv(this.addr,n)}function Pl(e,n){e.uniform2iv(this.addr,n)}function Ul(e,n){e.uniform3iv(this.addr,n)}function Ll(e,n){e.uniform4iv(this.addr,n)}function Dl(e,n){e.uniform1uiv(this.addr,n)}function wl(e,n){e.uniform2uiv(this.addr,n)}function Il(e,n){e.uniform3uiv(this.addr,n)}function yl(e,n){e.uniform4uiv(this.addr,n)}function Nl(e,n,t){const i=this.cache,s=n.length,r=vn(t,s);nt(i,r)||(e.uniform1iv(this.addr,r),it(i,r));for(let h=0;h!==s;++h)t.setTexture2D(n[h]||Mr,r[h])}function Ol(e,n,t){const i=this.cache,s=n.length,r=vn(t,s);nt(i,r)||(e.uniform1iv(this.addr,r),it(i,r));for(let h=0;h!==s;++h)t.setTexture3D(n[h]||xr,r[h])}function Fl(e,n,t){const i=this.cache,s=n.length,r=vn(t,s);nt(i,r)||(e.uniform1iv(this.addr,r),it(i,r));for(let h=0;h!==s;++h)t.setTextureCube(n[h]||Ar,r[h])}function Bl(e,n,t){const i=this.cache,s=n.length,r=vn(t,s);nt(i,r)||(e.uniform1iv(this.addr,r),it(i,r));for(let h=0;h!==s;++h)t.setTexture2DArray(n[h]||Tr,r[h])}function Gl(e){switch(e){case 5126:return Sl;case 35664:return Ml;case 35665:return Tl;case 35666:return xl;case 35674:return Al;case 35675:return Rl;case 35676:return Cl;case 5124:case 35670:return bl;case 35667:case 35671:return Pl;case 35668:case 35672:return Ul;case 35669:case 35673:return Ll;case 5125:return Dl;case 36294:return wl;case 36295:return Il;case 36296:return yl;case 35678:case 36198:case 36298:case 36306:case 35682:return Nl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return Fl;case 36289:case 36303:case 36311:case 36292:return Bl}}class Hl{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=El(t.type)}}class Vl{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gl(t.type)}}class kl{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let r=0,h=s.length;r!==h;++r){const d=s[r];d.setValue(n,t[d.id],i)}}}const In=/(\w+)(\])?(\[|\.)?/g;function Xi(e,n){e.seq.push(n),e.map[n.id]=n}function zl(e,n,t){const i=e.name,s=i.length;for(In.lastIndex=0;;){const r=In.exec(i),h=In.lastIndex;let d=r[1];const A=r[2]==="]",v=r[3];if(A&&(d=d|0),v===void 0||v==="["&&h+2===s){Xi(t,v===void 0?new Hl(d,e,n):new Vl(d,e,n));break}else{let E=t.map[d];E===void 0&&(E=new kl(d),Xi(t,E)),t=E}}}class fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=n.getActiveUniform(t,s),h=n.getUniformLocation(t,r.name);zl(r,h,this)}}setValue(n,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let r=0,h=t.length;r!==h;++r){const d=t[r],A=i[d.id];A.needsUpdate!==!1&&d.setValue(n,A.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,r=n.length;s!==r;++s){const h=n[s];h.id in t&&i.push(h)}return i}}function Yi(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Wl=37297;let Xl=0;function Yl(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let h=s;h<r;h++){const d=h+1;i.push(`${d===n?">":" "} ${d}: ${t[h]}`)}return i.join(`
`)}const qi=new Fe;function ql(e){tt._getMatrix(qi,tt.workingColorSpace,e);const n=`mat3( ${qi.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(e)){case Er:return[n,"LinearTransferOETF"];case Ye:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ki(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=e.getShaderInfoLog(n).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const h=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Yl(e.getShaderSource(n),h)}else return s}function Kl(e,n){const t=ql(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $l(e,n){let t;switch(n){case qa:t="Linear";break;case Ya:t="Reinhard";break;case Xa:t="Cineon";break;case Wa:t="ACESFilmic";break;case za:t="AgX";break;case ka:t="Neutral";break;case Va:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const an=new ze;function Zl(){tt.getLuminanceCoefficients(an);const e=an.x.toFixed(4),n=an.y.toFixed(4),t=an.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ql(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qt).join(`
`)}function Jl(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function jl(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(n,s),h=r.name;let d=1;r.type===e.FLOAT_MAT2&&(d=2),r.type===e.FLOAT_MAT3&&(d=3),r.type===e.FLOAT_MAT4&&(d=4),t[h]={type:r.type,location:e.getAttribLocation(n,h),locationSize:d}}return t}function qt(e){return e!==""}function $i(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Zi(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const ef=/^[ \t]*#include +<([\w\d./]+)>/gm;function zn(e){return e.replace(ef,nf)}const tf=new Map;function nf(e,n){let t=Ue[n];if(t===void 0){const i=tf.get(n);if(i!==void 0)t=Ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return zn(t)}const rf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qi(e){return e.replace(rf,af)}function af(e,n,t,i){let s="";for(let r=parseInt(n);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ji(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function of(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===or?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ha?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===St&&(n="SHADOWMAP_TYPE_VSM"),n}function sf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Jt:case kt:n="ENVMAP_TYPE_CUBE";break;case _n:n="ENVMAP_TYPE_CUBE_UV";break}return n}function cf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case kt:n="ENVMAP_MODE_REFRACTION";break}return n}function lf(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ja:n="ENVMAP_BLENDING_MULTIPLY";break;case Ja:n="ENVMAP_BLENDING_MIX";break;case Qa:n="ENVMAP_BLENDING_ADD";break}return n}function ff(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function df(e,n,t,i){const s=e.getContext(),r=t.defines;let h=t.vertexShader,d=t.fragmentShader;const A=of(t),v=sf(t),b=cf(t),E=lf(t),S=ff(t),R=Ql(t),O=Jl(r),L=s.createProgram();let l,a,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O].filter(qt).join(`
`),l.length>0&&(l+=`
`),a=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O].filter(qt).join(`
`),a.length>0&&(a+=`
`)):(l=[Ji(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qt).join(`
`),a=[Ji(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.envMap?"#define "+b:"",t.envMap?"#define "+E:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==At?"#define TONE_MAPPING":"",t.toneMapping!==At?Ue.tonemapping_pars_fragment:"",t.toneMapping!==At?$l("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Kl("linearToOutputTexel",t.outputColorSpace),Zl(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qt).join(`
`)),h=zn(h),h=$i(h,t),h=Zi(h,t),d=zn(d),d=$i(d,t),d=Zi(d,t),h=Qi(h),d=Qi(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,l=[R,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,a=["#define varying in",t.glslVersion===Di?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Di?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+a);const x=D+l+h,_=D+a+d,H=Yi(s,s.VERTEX_SHADER,x),U=Yi(s,s.FRAGMENT_SHADER,_);s.attachShader(L,H),s.attachShader(L,U),t.index0AttributeName!==void 0?s.bindAttribLocation(L,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(L,0,"position"),s.linkProgram(L);function y(C){if(e.debug.checkShaderErrors){const q=s.getProgramInfoLog(L).trim(),V=s.getShaderInfoLog(H).trim(),Y=s.getShaderInfoLog(U).trim();let Q=!0,W=!0;if(s.getProgramParameter(L,s.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,L,H,U);else{const j=Ki(s,H,"vertex"),F=Ki(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(L,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+j+`
`+F)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||Y==="")&&(W=!1);W&&(C.diagnostics={runnable:Q,programLog:q,vertexShader:{log:V,prefix:l},fragmentShader:{log:Y,prefix:a}})}s.deleteShader(H),s.deleteShader(U),G=new fn(s,L),p=jl(s,L)}let G;this.getUniforms=function(){return G===void 0&&y(this),G};let p;this.getAttributes=function(){return p===void 0&&y(this),p};let f=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return f===!1&&(f=s.getProgramParameter(L,Wl)),f},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xl++,this.cacheKey=n,this.usedTimes=1,this.program=L,this.vertexShader=H,this.fragmentShader=U,this}let uf=0;class pf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),h=this._getShaderCacheForMaterial(n);return h.has(s)===!1&&(h.add(s),s.usedTimes++),h.has(r)===!1&&(h.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new hf(n),t.set(n,i)),i}}class hf{constructor(n){this.id=uf++,this.code=n,this.usedTimes=0}}function mf(e,n,t,i,s,r,h){const d=new Ga,A=new pf,v=new Set,b=[],E=s.logarithmicDepthBuffer,S=s.vertexTextures;let R=s.precision;const O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(p){return v.add(p),p===0?"uv":`uv${p}`}function l(p,f,C,q,V){const Y=q.fog,Q=V.geometry,W=p.isMeshStandardMaterial?q.environment:null,j=(p.isMeshStandardMaterial?t:n).get(p.envMap||W),F=j&&j.mapping===_n?j.image.height:null,he=O[p.type];p.precision!==null&&(R=s.getMaxPrecision(p.precision),R!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",R,"instead."));const Se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Le=Se!==void 0?Se.length:0;let Ge=0;Q.morphAttributes.position!==void 0&&(Ge=1),Q.morphAttributes.normal!==void 0&&(Ge=2),Q.morphAttributes.color!==void 0&&(Ge=3);let Ze,z,J,de;if(he){const ke=gt[he];Ze=ke.vertexShader,z=ke.fragmentShader}else Ze=p.vertexShader,z=p.fragmentShader,A.update(p),J=A.getVertexShaderID(p),de=A.getFragmentShaderID(p);const ne=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),Be=V.isInstancedMesh===!0,xe=V.isBatchedMesh===!0,je=!!p.map,$e=!!p.matcap,De=!!j,m=!!p.aoMap,ut=!!p.lightMap,ye=!!p.bumpMap,we=!!p.normalMap,me=!!p.displacementMap,Xe=!!p.emissiveMap,pe=!!p.metalnessMap,u=!!p.roughnessMap,o=p.anisotropy>0,P=p.clearcoat>0,k=p.dispersion>0,K=p.iridescence>0,B=p.sheen>0,ue=p.transmission>0,ie=o&&!!p.anisotropyMap,Ee=P&&!!p.clearcoatMap,Me=P&&!!p.clearcoatNormalMap,$=P&&!!p.clearcoatRoughnessMap,ce=K&&!!p.iridescenceMap,Te=K&&!!p.iridescenceThicknessMap,Re=B&&!!p.sheenColorMap,le=B&&!!p.sheenRoughnessMap,Ie=!!p.specularMap,Pe=!!p.specularColorMap,We=!!p.specularIntensityMap,g=ue&&!!p.transmissionMap,re=ue&&!!p.thicknessMap,N=!!p.gradientMap,X=!!p.alphaMap,oe=p.alphaTest>0,ae=!!p.alphaHash,be=!!p.extensions;let Qe=At;p.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Qe=e.toneMapping);const at={shaderID:he,shaderType:p.type,shaderName:p.name,vertexShader:Ze,fragmentShader:z,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:R,batching:xe,batchingColor:xe&&V._colorsTexture!==null,instancing:Be,instancingColor:Be&&V.instanceColor!==null,instancingMorph:Be&&V.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mn,alphaToCoverage:!!p.alphaToCoverage,map:je,matcap:$e,envMap:De,envMapMode:De&&j.mapping,envMapCubeUVHeight:F,aoMap:m,lightMap:ut,bumpMap:ye,normalMap:we,displacementMap:S&&me,emissiveMap:Xe,normalMapObjectSpace:we&&p.normalMapType===Ia,normalMapTangentSpace:we&&p.normalMapType===wa,metalnessMap:pe,roughnessMap:u,anisotropy:o,anisotropyMap:ie,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:Me,clearcoatRoughnessMap:$,dispersion:k,iridescence:K,iridescenceMap:ce,iridescenceThicknessMap:Te,sheen:B,sheenColorMap:Re,sheenRoughnessMap:le,specularMap:Ie,specularColorMap:Pe,specularIntensityMap:We,transmission:ue,transmissionMap:g,thicknessMap:re,gradientMap:N,opaque:p.transparent===!1&&p.blending===ln&&p.alphaToCoverage===!1,alphaMap:X,alphaTest:oe,alphaHash:ae,combine:p.combine,mapUv:je&&L(p.map.channel),aoMapUv:m&&L(p.aoMap.channel),lightMapUv:ut&&L(p.lightMap.channel),bumpMapUv:ye&&L(p.bumpMap.channel),normalMapUv:we&&L(p.normalMap.channel),displacementMapUv:me&&L(p.displacementMap.channel),emissiveMapUv:Xe&&L(p.emissiveMap.channel),metalnessMapUv:pe&&L(p.metalnessMap.channel),roughnessMapUv:u&&L(p.roughnessMap.channel),anisotropyMapUv:ie&&L(p.anisotropyMap.channel),clearcoatMapUv:Ee&&L(p.clearcoatMap.channel),clearcoatNormalMapUv:Me&&L(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&L(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&L(p.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&L(p.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&L(p.sheenColorMap.channel),sheenRoughnessMapUv:le&&L(p.sheenRoughnessMap.channel),specularMapUv:Ie&&L(p.specularMap.channel),specularColorMapUv:Pe&&L(p.specularColorMap.channel),specularIntensityMapUv:We&&L(p.specularIntensityMap.channel),transmissionMapUv:g&&L(p.transmissionMap.channel),thicknessMapUv:re&&L(p.thicknessMap.channel),alphaMapUv:X&&L(p.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(we||o),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(je||X),fog:!!Y,useFog:p.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:E,reverseDepthBuffer:ge,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Ge,numDirLights:f.directional.length,numPointLights:f.point.length,numSpotLights:f.spot.length,numSpotLightMaps:f.spotLightMap.length,numRectAreaLights:f.rectArea.length,numHemiLights:f.hemi.length,numDirLightShadows:f.directionalShadowMap.length,numPointLightShadows:f.pointShadowMap.length,numSpotLightShadows:f.spotShadowMap.length,numSpotLightShadowsWithMaps:f.numSpotLightShadowsWithMaps,numLightProbes:f.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qe,decodeVideoTexture:je&&p.map.isVideoTexture===!0&&tt.getTransfer(p.map.colorSpace)===Ye,decodeVideoTextureEmissive:Xe&&p.emissiveMap.isVideoTexture===!0&&tt.getTransfer(p.emissiveMap.colorSpace)===Ye,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Mt,flipSided:p.side===mt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:be&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&p.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return at.vertexUv1s=v.has(1),at.vertexUv2s=v.has(2),at.vertexUv3s=v.has(3),v.clear(),at}function a(p){const f=[];if(p.shaderID?f.push(p.shaderID):(f.push(p.customVertexShaderID),f.push(p.customFragmentShaderID)),p.defines!==void 0)for(const C in p.defines)f.push(C),f.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(D(f,p),x(f,p),f.push(e.outputColorSpace)),f.push(p.customProgramCacheKey),f.join()}function D(p,f){p.push(f.precision),p.push(f.outputColorSpace),p.push(f.envMapMode),p.push(f.envMapCubeUVHeight),p.push(f.mapUv),p.push(f.alphaMapUv),p.push(f.lightMapUv),p.push(f.aoMapUv),p.push(f.bumpMapUv),p.push(f.normalMapUv),p.push(f.displacementMapUv),p.push(f.emissiveMapUv),p.push(f.metalnessMapUv),p.push(f.roughnessMapUv),p.push(f.anisotropyMapUv),p.push(f.clearcoatMapUv),p.push(f.clearcoatNormalMapUv),p.push(f.clearcoatRoughnessMapUv),p.push(f.iridescenceMapUv),p.push(f.iridescenceThicknessMapUv),p.push(f.sheenColorMapUv),p.push(f.sheenRoughnessMapUv),p.push(f.specularMapUv),p.push(f.specularColorMapUv),p.push(f.specularIntensityMapUv),p.push(f.transmissionMapUv),p.push(f.thicknessMapUv),p.push(f.combine),p.push(f.fogExp2),p.push(f.sizeAttenuation),p.push(f.morphTargetsCount),p.push(f.morphAttributeCount),p.push(f.numDirLights),p.push(f.numPointLights),p.push(f.numSpotLights),p.push(f.numSpotLightMaps),p.push(f.numHemiLights),p.push(f.numRectAreaLights),p.push(f.numDirLightShadows),p.push(f.numPointLightShadows),p.push(f.numSpotLightShadows),p.push(f.numSpotLightShadowsWithMaps),p.push(f.numLightProbes),p.push(f.shadowMapType),p.push(f.toneMapping),p.push(f.numClippingPlanes),p.push(f.numClipIntersection),p.push(f.depthPacking)}function x(p,f){d.disableAll(),f.supportsVertexTextures&&d.enable(0),f.instancing&&d.enable(1),f.instancingColor&&d.enable(2),f.instancingMorph&&d.enable(3),f.matcap&&d.enable(4),f.envMap&&d.enable(5),f.normalMapObjectSpace&&d.enable(6),f.normalMapTangentSpace&&d.enable(7),f.clearcoat&&d.enable(8),f.iridescence&&d.enable(9),f.alphaTest&&d.enable(10),f.vertexColors&&d.enable(11),f.vertexAlphas&&d.enable(12),f.vertexUv1s&&d.enable(13),f.vertexUv2s&&d.enable(14),f.vertexUv3s&&d.enable(15),f.vertexTangents&&d.enable(16),f.anisotropy&&d.enable(17),f.alphaHash&&d.enable(18),f.batching&&d.enable(19),f.dispersion&&d.enable(20),f.batchingColor&&d.enable(21),p.push(d.mask),d.disableAll(),f.fog&&d.enable(0),f.useFog&&d.enable(1),f.flatShading&&d.enable(2),f.logarithmicDepthBuffer&&d.enable(3),f.reverseDepthBuffer&&d.enable(4),f.skinning&&d.enable(5),f.morphTargets&&d.enable(6),f.morphNormals&&d.enable(7),f.morphColors&&d.enable(8),f.premultipliedAlpha&&d.enable(9),f.shadowMapEnabled&&d.enable(10),f.doubleSided&&d.enable(11),f.flipSided&&d.enable(12),f.useDepthPacking&&d.enable(13),f.dithering&&d.enable(14),f.transmission&&d.enable(15),f.sheen&&d.enable(16),f.opaque&&d.enable(17),f.pointsUvs&&d.enable(18),f.decodeVideoTexture&&d.enable(19),f.decodeVideoTextureEmissive&&d.enable(20),f.alphaToCoverage&&d.enable(21),p.push(d.mask)}function _(p){const f=O[p.type];let C;if(f){const q=gt[f];C=Da.clone(q.uniforms)}else C=p.uniforms;return C}function H(p,f){let C;for(let q=0,V=b.length;q<V;q++){const Y=b[q];if(Y.cacheKey===f){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new df(e,f,p,r),b.push(C)),C}function U(p){if(--p.usedTimes===0){const f=b.indexOf(p);b[f]=b[b.length-1],b.pop(),p.destroy()}}function y(p){A.remove(p)}function G(){A.dispose()}return{getParameters:l,getProgramCacheKey:a,getUniforms:_,acquireProgram:H,releaseProgram:U,releaseShaderCache:y,programs:b,dispose:G}}function _f(){let e=new WeakMap;function n(h){return e.has(h)}function t(h){let d=e.get(h);return d===void 0&&(d={},e.set(h,d)),d}function i(h){e.delete(h)}function s(h,d,A){e.get(h)[d]=A}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:r}}function vf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function ji(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function er(){const e=[];let n=0;const t=[],i=[],s=[];function r(){n=0,t.length=0,i.length=0,s.length=0}function h(E,S,R,O,L,l){let a=e[n];return a===void 0?(a={id:E.id,object:E,geometry:S,material:R,groupOrder:O,renderOrder:E.renderOrder,z:L,group:l},e[n]=a):(a.id=E.id,a.object=E,a.geometry=S,a.material=R,a.groupOrder=O,a.renderOrder=E.renderOrder,a.z=L,a.group=l),n++,a}function d(E,S,R,O,L,l){const a=h(E,S,R,O,L,l);R.transmission>0?i.push(a):R.transparent===!0?s.push(a):t.push(a)}function A(E,S,R,O,L,l){const a=h(E,S,R,O,L,l);R.transmission>0?i.unshift(a):R.transparent===!0?s.unshift(a):t.unshift(a)}function v(E,S){t.length>1&&t.sort(E||vf),i.length>1&&i.sort(S||ji),s.length>1&&s.sort(S||ji)}function b(){for(let E=n,S=e.length;E<S;E++){const R=e[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:d,unshift:A,finish:b,sort:v}}function gf(){let e=new WeakMap;function n(i,s){const r=e.get(i);let h;return r===void 0?(h=new er,e.set(i,[h])):s>=r.length?(h=new er,r.push(h)):h=r[s],h}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ef(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ze,color:new Ke};break;case"SpotLight":t={position:new ze,direction:new ze,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function Sf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Mf=0;function Tf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function xf(e){const n=new Ef,t=Sf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)i.probe.push(new ze);const s=new ze,r=new Ht,h=new Ht;function d(v){let b=0,E=0,S=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let R=0,O=0,L=0,l=0,a=0,D=0,x=0,_=0,H=0,U=0,y=0;v.sort(Tf);for(let p=0,f=v.length;p<f;p++){const C=v[p],q=C.color,V=C.intensity,Y=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)b+=q.r*V,E+=q.g*V,S+=q.b*V;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],V);y++}else if(C.isDirectionalLight){const W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.directionalShadow[R]=F,i.directionalShadowMap[R]=Q,i.directionalShadowMatrix[R]=C.shadow.matrix,D++}i.directional[R]=W,R++}else if(C.isSpotLight){const W=n.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(q).multiplyScalar(V),W.distance=Y,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[L]=W;const j=C.shadow;if(C.map&&(i.spotLightMap[H]=C.map,H++,j.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[L]=j.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.spotShadow[L]=F,i.spotShadowMap[L]=Q,_++}L++}else if(C.isRectAreaLight){const W=n.get(C);W.color.copy(q).multiplyScalar(V),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[l]=W,l++}else if(C.isPointLight){const W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const j=C.shadow,F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,i.pointShadow[O]=F,i.pointShadowMap[O]=Q,i.pointShadowMatrix[O]=C.shadow.matrix,x++}i.point[O]=W,O++}else if(C.isHemisphereLight){const W=n.get(C);W.skyColor.copy(C.color).multiplyScalar(V),W.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[a]=W,a++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=b,i.ambient[1]=E,i.ambient[2]=S;const G=i.hash;(G.directionalLength!==R||G.pointLength!==O||G.spotLength!==L||G.rectAreaLength!==l||G.hemiLength!==a||G.numDirectionalShadows!==D||G.numPointShadows!==x||G.numSpotShadows!==_||G.numSpotMaps!==H||G.numLightProbes!==y)&&(i.directional.length=R,i.spot.length=L,i.rectArea.length=l,i.point.length=O,i.hemi.length=a,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+H-U,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=y,G.directionalLength=R,G.pointLength=O,G.spotLength=L,G.rectAreaLength=l,G.hemiLength=a,G.numDirectionalShadows=D,G.numPointShadows=x,G.numSpotShadows=_,G.numSpotMaps=H,G.numLightProbes=y,i.version=Mf++)}function A(v,b){let E=0,S=0,R=0,O=0,L=0;const l=b.matrixWorldInverse;for(let a=0,D=v.length;a<D;a++){const x=v[a];if(x.isDirectionalLight){const _=i.directional[E];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(l),E++}else if(x.isSpotLight){const _=i.spot[R];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(l),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(l),R++}else if(x.isRectAreaLight){const _=i.rectArea[O];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(l),h.identity(),r.copy(x.matrixWorld),r.premultiply(l),h.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(h),_.halfHeight.applyMatrix4(h),O++}else if(x.isPointLight){const _=i.point[S];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(l),S++}else if(x.isHemisphereLight){const _=i.hemi[L];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(l),L++}}}return{setup:d,setupView:A,state:i}}function tr(e){const n=new xf(e),t=[],i=[];function s(b){v.camera=b,t.length=0,i.length=0}function r(b){t.push(b)}function h(b){i.push(b)}function d(){n.setup(t)}function A(b){n.setupView(t,b)}const v={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:v,setupLights:d,setupLightsView:A,pushLight:r,pushShadow:h}}function Af(e){let n=new WeakMap;function t(s,r=0){const h=n.get(s);let d;return h===void 0?(d=new tr(e),n.set(s,[d])):r>=h.length?(d=new tr(e),h.push(d)):d=h[r],d}function i(){n=new WeakMap}return{get:t,dispose:i}}const Rf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bf(e,n,t){let i=new nr;const s=new ft,r=new ft,h=new lt,d=new _a({depthPacking:va}),A=new ga,v={},b=t.maxTextureSize,E={[$t]:mt,[mt]:$t,[Mt]:Mt},S=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Rf,fragmentShader:Cf}),R=S.clone();R.defines.HORIZONTAL_PASS=1;const O=new ar;O.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new xt(O,S),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let a=this.type;this.render=function(U,y,G){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||U.length===0)return;const p=e.getRenderTarget(),f=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),q=e.state;q.setBlending(wt),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=a!==St&&this.type===St,Y=a===St&&this.type!==St;for(let Q=0,W=U.length;Q<W;Q++){const j=U[Q],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const he=F.getFrameExtents();if(s.multiply(he),r.copy(F.mapSize),(s.x>b||s.y>b)&&(s.x>b&&(r.x=Math.floor(b/he.x),s.x=r.x*he.x,F.mapSize.x=r.x),s.y>b&&(r.y=Math.floor(b/he.y),s.y=r.y*he.y,F.mapSize.y=r.y)),F.map===null||V===!0||Y===!0){const Le=this.type!==St?{minFilter:Kt,magFilter:Kt}:{};F.map!==null&&F.map.dispose(),F.map=new Vt(s.x,s.y,Le),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const Se=F.getViewportCount();for(let Le=0;Le<Se;Le++){const Ge=F.getViewport(Le);h.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),q.viewport(h),F.updateMatrices(j,Le),i=F.getFrustum(),_(y,G,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===St&&D(F,G),F.needsUpdate=!1}a=this.type,l.needsUpdate=!1,e.setRenderTarget(p,f,C)};function D(U,y){const G=n.update(L);S.defines.VSM_SAMPLES!==U.blurSamples&&(S.defines.VSM_SAMPLES=U.blurSamples,R.defines.VSM_SAMPLES=U.blurSamples,S.needsUpdate=!0,R.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Vt(s.x,s.y)),S.uniforms.shadow_pass.value=U.map.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(y,null,G,S,L,null),R.uniforms.shadow_pass.value=U.mapPass.texture,R.uniforms.resolution.value=U.mapSize,R.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(y,null,G,R,L,null)}function x(U,y,G,p){let f=null;const C=G.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(C!==void 0)f=C;else if(f=G.isPointLight===!0?A:d,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const q=f.uuid,V=y.uuid;let Y=v[q];Y===void 0&&(Y={},v[q]=Y);let Q=Y[V];Q===void 0&&(Q=f.clone(),Y[V]=Q,y.addEventListener("dispose",H)),f=Q}if(f.visible=y.visible,f.wireframe=y.wireframe,p===St?f.side=y.shadowSide!==null?y.shadowSide:y.side:f.side=y.shadowSide!==null?y.shadowSide:E[y.side],f.alphaMap=y.alphaMap,f.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,f.map=y.map,f.clipShadows=y.clipShadows,f.clippingPlanes=y.clippingPlanes,f.clipIntersection=y.clipIntersection,f.displacementMap=y.displacementMap,f.displacementScale=y.displacementScale,f.displacementBias=y.displacementBias,f.wireframeLinewidth=y.wireframeLinewidth,f.linewidth=y.linewidth,G.isPointLight===!0&&f.isMeshDistanceMaterial===!0){const q=e.properties.get(f);q.light=G}return f}function _(U,y,G,p,f){if(U.visible===!1)return;if(U.layers.test(y.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&f===St)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,U.matrixWorld);const V=n.update(U),Y=U.material;if(Array.isArray(Y)){const Q=V.groups;for(let W=0,j=Q.length;W<j;W++){const F=Q[W],he=Y[F.materialIndex];if(he&&he.visible){const Se=x(U,he,p,f);U.onBeforeShadow(e,U,y,G,V,Se,F),e.renderBufferDirect(G,null,V,Se,U,F),U.onAfterShadow(e,U,y,G,V,Se,F)}}}else if(Y.visible){const Q=x(U,Y,p,f);U.onBeforeShadow(e,U,y,G,V,Q,null),e.renderBufferDirect(G,null,V,Q,U,null),U.onAfterShadow(e,U,y,G,V,Q,null)}}const q=U.children;for(let V=0,Y=q.length;V<Y;V++)_(q[V],y,G,p,f)}function H(U){U.target.removeEventListener("dispose",H);for(const G in v){const p=v[G],f=U.target.uuid;f in p&&(p[f].dispose(),delete p[f])}}}const Pf={[Hn]:Gn,[Bn]:Nn,[Fn]:yn,[un]:On,[Gn]:Hn,[Nn]:Bn,[yn]:Fn,[On]:un};function Uf(e,n){function t(){let g=!1;const re=new lt;let N=null;const X=new lt(0,0,0,0);return{setMask:function(oe){N!==oe&&!g&&(e.colorMask(oe,oe,oe,oe),N=oe)},setLocked:function(oe){g=oe},setClear:function(oe,ae,be,Qe,at){at===!0&&(oe*=Qe,ae*=Qe,be*=Qe),re.set(oe,ae,be,Qe),X.equals(re)===!1&&(e.clearColor(oe,ae,be,Qe),X.copy(re))},reset:function(){g=!1,N=null,X.set(-1,0,0,0)}}}function i(){let g=!1,re=!1,N=null,X=null,oe=null;return{setReversed:function(ae){if(re!==ae){const be=n.get("EXT_clip_control");ae?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),re=ae;const Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return re},setTest:function(ae){ae?ne(e.DEPTH_TEST):ge(e.DEPTH_TEST)},setMask:function(ae){N!==ae&&!g&&(e.depthMask(ae),N=ae)},setFunc:function(ae){if(re&&(ae=Pf[ae]),X!==ae){switch(ae){case Hn:e.depthFunc(e.NEVER);break;case Gn:e.depthFunc(e.ALWAYS);break;case Bn:e.depthFunc(e.LESS);break;case un:e.depthFunc(e.LEQUAL);break;case Fn:e.depthFunc(e.EQUAL);break;case On:e.depthFunc(e.GEQUAL);break;case Nn:e.depthFunc(e.GREATER);break;case yn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=ae}},setLocked:function(ae){g=ae},setClear:function(ae){oe!==ae&&(re&&(ae=1-ae),e.clearDepth(ae),oe=ae)},reset:function(){g=!1,N=null,X=null,oe=null,re=!1}}}function s(){let g=!1,re=null,N=null,X=null,oe=null,ae=null,be=null,Qe=null,at=null;return{setTest:function(ke){g||(ke?ne(e.STENCIL_TEST):ge(e.STENCIL_TEST))},setMask:function(ke){re!==ke&&!g&&(e.stencilMask(ke),re=ke)},setFunc:function(ke,_t,Et){(N!==ke||X!==_t||oe!==Et)&&(e.stencilFunc(ke,_t,Et),N=ke,X=_t,oe=Et)},setOp:function(ke,_t,Et){(ae!==ke||be!==_t||Qe!==Et)&&(e.stencilOp(ke,_t,Et),ae=ke,be=_t,Qe=Et)},setLocked:function(ke){g=ke},setClear:function(ke){at!==ke&&(e.clearStencil(ke),at=ke)},reset:function(){g=!1,re=null,N=null,X=null,oe=null,ae=null,be=null,Qe=null,at=null}}}const r=new t,h=new i,d=new s,A=new WeakMap,v=new WeakMap;let b={},E={},S=new WeakMap,R=[],O=null,L=!1,l=null,a=null,D=null,x=null,_=null,H=null,U=null,y=new Ke(0,0,0),G=0,p=!1,f=null,C=null,q=null,V=null,Y=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=j>=2);let he=null,Se={};const Le=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),Ze=new lt().fromArray(Le),z=new lt().fromArray(Ge);function J(g,re,N,X){const oe=new Uint8Array(4),ae=e.createTexture();e.bindTexture(g,ae),e.texParameteri(g,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(g,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<N;be++)g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY?e.texImage3D(re,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,oe):e.texImage2D(re+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ae}const de={};de[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ne(e.DEPTH_TEST),h.setFunc(un),ye(!1),we(Ri),ne(e.CULL_FACE),m(wt);function ne(g){b[g]!==!0&&(e.enable(g),b[g]=!0)}function ge(g){b[g]!==!1&&(e.disable(g),b[g]=!1)}function Be(g,re){return E[g]!==re?(e.bindFramebuffer(g,re),E[g]=re,g===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=re),g===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=re),!0):!1}function xe(g,re){let N=R,X=!1;if(g){N=S.get(re),N===void 0&&(N=[],S.set(re,N));const oe=g.textures;if(N.length!==oe.length||N[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,be=oe.length;ae<be;ae++)N[ae]=e.COLOR_ATTACHMENT0+ae;N.length=oe.length,X=!0}}else N[0]!==e.BACK&&(N[0]=e.BACK,X=!0);X&&e.drawBuffers(N)}function je(g){return O!==g?(e.useProgram(g),O=g,!0):!1}const $e={[Xt]:e.FUNC_ADD,[kr]:e.FUNC_SUBTRACT,[Vr]:e.FUNC_REVERSE_SUBTRACT};$e[eo]=e.MIN,$e[to]=e.MAX;const De={[ia]:e.ZERO,[na]:e.ONE,[ta]:e.SRC_COLOR,[ea]:e.SRC_ALPHA,[jr]:e.SRC_ALPHA_SATURATE,[Jr]:e.DST_COLOR,[Qr]:e.DST_ALPHA,[Zr]:e.ONE_MINUS_SRC_COLOR,[$r]:e.ONE_MINUS_SRC_ALPHA,[Kr]:e.ONE_MINUS_DST_COLOR,[qr]:e.ONE_MINUS_DST_ALPHA,[Yr]:e.CONSTANT_COLOR,[Xr]:e.ONE_MINUS_CONSTANT_COLOR,[Wr]:e.CONSTANT_ALPHA,[zr]:e.ONE_MINUS_CONSTANT_ALPHA};function m(g,re,N,X,oe,ae,be,Qe,at,ke){if(g===wt){L===!0&&(ge(e.BLEND),L=!1);return}if(L===!1&&(ne(e.BLEND),L=!0),g!==Ua){if(g!==l||ke!==p){if((a!==Xt||_!==Xt)&&(e.blendEquation(e.FUNC_ADD),a=Xt,_=Xt),ke)switch(g){case ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pi:e.blendFunc(e.ONE,e.ONE);break;case bi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ci:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case bi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ci:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}D=null,x=null,H=null,U=null,y.set(0,0,0),G=0,l=g,p=ke}return}oe=oe||re,ae=ae||N,be=be||X,(re!==a||oe!==_)&&(e.blendEquationSeparate($e[re],$e[oe]),a=re,_=oe),(N!==D||X!==x||ae!==H||be!==U)&&(e.blendFuncSeparate(De[N],De[X],De[ae],De[be]),D=N,x=X,H=ae,U=be),(Qe.equals(y)===!1||at!==G)&&(e.blendColor(Qe.r,Qe.g,Qe.b,at),y.copy(Qe),G=at),l=g,p=!1}function ut(g,re){g.side===Mt?ge(e.CULL_FACE):ne(e.CULL_FACE);let N=g.side===mt;re&&(N=!N),ye(N),g.blending===ln&&g.transparent===!1?m(wt):m(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),h.setFunc(g.depthFunc),h.setTest(g.depthTest),h.setMask(g.depthWrite),r.setMask(g.colorWrite);const X=g.stencilWrite;d.setTest(X),X&&(d.setMask(g.stencilWriteMask),d.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),d.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),Xe(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(g){f!==g&&(g?e.frontFace(e.CW):e.frontFace(e.CCW),f=g)}function we(g){g!==ba?(ne(e.CULL_FACE),g!==C&&(g===Ri?e.cullFace(e.BACK):g===Pa?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ge(e.CULL_FACE),C=g}function me(g){g!==q&&(W&&e.lineWidth(g),q=g)}function Xe(g,re,N){g?(ne(e.POLYGON_OFFSET_FILL),(V!==re||Y!==N)&&(e.polygonOffset(re,N),V=re,Y=N)):ge(e.POLYGON_OFFSET_FILL)}function pe(g){g?ne(e.SCISSOR_TEST):ge(e.SCISSOR_TEST)}function u(g){g===void 0&&(g=e.TEXTURE0+Q-1),he!==g&&(e.activeTexture(g),he=g)}function o(g,re,N){N===void 0&&(he===null?N=e.TEXTURE0+Q-1:N=he);let X=Se[N];X===void 0&&(X={type:void 0,texture:void 0},Se[N]=X),(X.type!==g||X.texture!==re)&&(he!==N&&(e.activeTexture(N),he=N),e.bindTexture(g,re||de[g]),X.type=g,X.texture=re)}function P(){const g=Se[he];g!==void 0&&g.type!==void 0&&(e.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}function k(){try{e.compressedTexImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function K(){try{e.compressedTexImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function B(){try{e.texSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ue(){try{e.texSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ie(){try{e.compressedTexSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Me(){try{e.texStorage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function $(){try{e.texStorage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ce(){try{e.texImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Te(){try{e.texImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Re(g){Ze.equals(g)===!1&&(e.scissor(g.x,g.y,g.z,g.w),Ze.copy(g))}function le(g){z.equals(g)===!1&&(e.viewport(g.x,g.y,g.z,g.w),z.copy(g))}function Ie(g,re){let N=v.get(re);N===void 0&&(N=new WeakMap,v.set(re,N));let X=N.get(g);X===void 0&&(X=e.getUniformBlockIndex(re,g.name),N.set(g,X))}function Pe(g,re){const X=v.get(re).get(g);A.get(re)!==X&&(e.uniformBlockBinding(re,X,g.__bindingPointIndex),A.set(re,X))}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),h.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),b={},he=null,Se={},E={},S=new WeakMap,R=[],O=null,L=!1,l=null,a=null,D=null,x=null,_=null,H=null,U=null,y=new Ke(0,0,0),G=0,p=!1,f=null,C=null,q=null,V=null,Y=null,Ze.set(0,0,e.canvas.width,e.canvas.height),z.set(0,0,e.canvas.width,e.canvas.height),r.reset(),h.reset(),d.reset()}return{buffers:{color:r,depth:h,stencil:d},enable:ne,disable:ge,bindFramebuffer:Be,drawBuffers:xe,useProgram:je,setBlending:m,setMaterial:ut,setFlipSided:ye,setCullFace:we,setLineWidth:me,setPolygonOffset:Xe,setScissorTest:pe,activeTexture:u,bindTexture:o,unbindTexture:P,compressedTexImage2D:k,compressedTexImage3D:K,texImage2D:ce,texImage3D:Te,updateUBOMapping:Ie,uniformBlockBinding:Pe,texStorage2D:Me,texStorage3D:$,texSubImage2D:B,texSubImage3D:ue,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ee,scissor:Re,viewport:le,reset:We}}function Lf(e,n,t,i,s,r,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new ft,b=new WeakMap;let E;const S=new WeakMap;let R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function O(u,o){return R?new OffscreenCanvas(u,o):Za("canvas")}function L(u,o,P){let k=1;const K=pe(u);if((K.width>P||K.height>P)&&(k=P/Math.max(K.width,K.height)),k<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const B=Math.floor(k*K.width),ue=Math.floor(k*K.height);E===void 0&&(E=O(B,ue));const ie=o?O(B,ue):E;return ie.width=B,ie.height=ue,ie.getContext("2d").drawImage(u,0,0,B,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+B+"x"+ue+")."),ie}else return"data"in u&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),u;return u}function l(u){return u.generateMipmaps}function a(u){e.generateMipmap(u)}function D(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(u,o,P,k,K=!1){if(u!==null){if(e[u]!==void 0)return e[u];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let B=o;if(o===e.RED&&(P===e.FLOAT&&(B=e.R32F),P===e.HALF_FLOAT&&(B=e.R16F),P===e.UNSIGNED_BYTE&&(B=e.R8)),o===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(B=e.R8UI),P===e.UNSIGNED_SHORT&&(B=e.R16UI),P===e.UNSIGNED_INT&&(B=e.R32UI),P===e.BYTE&&(B=e.R8I),P===e.SHORT&&(B=e.R16I),P===e.INT&&(B=e.R32I)),o===e.RG&&(P===e.FLOAT&&(B=e.RG32F),P===e.HALF_FLOAT&&(B=e.RG16F),P===e.UNSIGNED_BYTE&&(B=e.RG8)),o===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(B=e.RG8UI),P===e.UNSIGNED_SHORT&&(B=e.RG16UI),P===e.UNSIGNED_INT&&(B=e.RG32UI),P===e.BYTE&&(B=e.RG8I),P===e.SHORT&&(B=e.RG16I),P===e.INT&&(B=e.RG32I)),o===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(B=e.RGB8UI),P===e.UNSIGNED_SHORT&&(B=e.RGB16UI),P===e.UNSIGNED_INT&&(B=e.RGB32UI),P===e.BYTE&&(B=e.RGB8I),P===e.SHORT&&(B=e.RGB16I),P===e.INT&&(B=e.RGB32I)),o===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),P===e.UNSIGNED_INT&&(B=e.RGBA32UI),P===e.BYTE&&(B=e.RGBA8I),P===e.SHORT&&(B=e.RGBA16I),P===e.INT&&(B=e.RGBA32I)),o===e.RGB&&P===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),o===e.RGBA){const ue=K?Er:tt.getTransfer(k);P===e.FLOAT&&(B=e.RGBA32F),P===e.HALF_FLOAT&&(B=e.RGBA16F),P===e.UNSIGNED_BYTE&&(B=ue===Ye?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function _(u,o){let P;return u?o===null||o===Qt||o===Zt?P=e.DEPTH24_STENCIL8:o===Dt?P=e.DEPTH32F_STENCIL8:o===pn&&(P=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===Qt||o===Zt?P=e.DEPTH_COMPONENT24:o===Dt?P=e.DEPTH_COMPONENT32F:o===pn&&(P=e.DEPTH_COMPONENT16),P}function H(u,o){return l(u)===!0||u.isFramebufferTexture&&u.minFilter!==Kt&&u.minFilter!==Bt?Math.log2(Math.max(o.width,o.height))+1:u.mipmaps!==void 0&&u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?o.mipmaps.length:1}function U(u){const o=u.target;o.removeEventListener("dispose",U),G(o),o.isVideoTexture&&b.delete(o)}function y(u){const o=u.target;o.removeEventListener("dispose",y),f(o)}function G(u){const o=i.get(u);if(o.__webglInit===void 0)return;const P=u.source,k=S.get(P);if(k){const K=k[o.__cacheKey];K.usedTimes--,K.usedTimes===0&&p(u),Object.keys(k).length===0&&S.delete(P)}i.remove(u)}function p(u){const o=i.get(u);e.deleteTexture(o.__webglTexture);const P=u.source,k=S.get(P);delete k[o.__cacheKey],h.memory.textures--}function f(u){const o=i.get(u);if(u.depthTexture&&(u.depthTexture.dispose(),i.remove(u.depthTexture)),u.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(o.__webglFramebuffer[k]))for(let K=0;K<o.__webglFramebuffer[k].length;K++)e.deleteFramebuffer(o.__webglFramebuffer[k][K]);else e.deleteFramebuffer(o.__webglFramebuffer[k]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[k])}else{if(Array.isArray(o.__webglFramebuffer))for(let k=0;k<o.__webglFramebuffer.length;k++)e.deleteFramebuffer(o.__webglFramebuffer[k]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let k=0;k<o.__webglColorRenderbuffer.length;k++)o.__webglColorRenderbuffer[k]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[k]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const P=u.textures;for(let k=0,K=P.length;k<K;k++){const B=i.get(P[k]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),h.memory.textures--),i.remove(P[k])}i.remove(u)}let C=0;function q(){C=0}function V(){const u=C;return u>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+u+" texture units while this GPU supports only "+s.maxTextures),C+=1,u}function Y(u){const o=[];return o.push(u.wrapS),o.push(u.wrapT),o.push(u.wrapR||0),o.push(u.magFilter),o.push(u.minFilter),o.push(u.anisotropy),o.push(u.internalFormat),o.push(u.format),o.push(u.type),o.push(u.generateMipmaps),o.push(u.premultiplyAlpha),o.push(u.flipY),o.push(u.unpackAlignment),o.push(u.colorSpace),o.join()}function Q(u,o){const P=i.get(u);if(u.isVideoTexture&&me(u),u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){const k=u.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(P,u,o);return}}t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+o)}function W(u,o){const P=i.get(u);if(u.version>0&&P.__version!==u.version){z(P,u,o);return}t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+o)}function j(u,o){const P=i.get(u);if(u.version>0&&P.__version!==u.version){z(P,u,o);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+o)}function F(u,o){const P=i.get(u);if(u.version>0&&P.__version!==u.version){J(P,u,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+o)}const he={[oa]:e.REPEAT,[aa]:e.CLAMP_TO_EDGE,[ra]:e.MIRRORED_REPEAT},Se={[Kt]:e.NEAREST,[sa]:e.NEAREST_MIPMAP_NEAREST,[tn]:e.NEAREST_MIPMAP_LINEAR,[Bt]:e.LINEAR,[Mn]:e.LINEAR_MIPMAP_NEAREST,[Yt]:e.LINEAR_MIPMAP_LINEAR},Le={[ha]:e.NEVER,[pa]:e.ALWAYS,[ua]:e.LESS,[rr]:e.LEQUAL,[da]:e.EQUAL,[fa]:e.GEQUAL,[la]:e.GREATER,[ca]:e.NOTEQUAL};function Ge(u,o){if(o.type===Dt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Bt||o.magFilter===Mn||o.magFilter===tn||o.magFilter===Yt||o.minFilter===Bt||o.minFilter===Mn||o.minFilter===tn||o.minFilter===Yt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,he[o.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,he[o.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,he[o.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,Se[o.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,Se[o.minFilter]),o.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Le[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===Kt||o.minFilter!==tn&&o.minFilter!==Yt||o.type===Dt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,s.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Ze(u,o){let P=!1;u.__webglInit===void 0&&(u.__webglInit=!0,o.addEventListener("dispose",U));const k=o.source;let K=S.get(k);K===void 0&&(K={},S.set(k,K));const B=Y(o);if(B!==u.__cacheKey){K[B]===void 0&&(K[B]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,P=!0),K[B].usedTimes++;const ue=K[u.__cacheKey];ue!==void 0&&(K[u.__cacheKey].usedTimes--,ue.usedTimes===0&&p(o)),u.__cacheKey=B,u.__webglTexture=K[B].texture}return P}function z(u,o,P){let k=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(k=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(k=e.TEXTURE_3D);const K=Ze(u,o),B=o.source;t.bindTexture(k,u.__webglTexture,e.TEXTURE0+P);const ue=i.get(B);if(B.version!==ue.__version||K===!0){t.activeTexture(e.TEXTURE0+P);const ie=tt.getPrimaries(tt.workingColorSpace),Ee=o.colorSpace===Ft?null:tt.getPrimaries(o.colorSpace),Me=o.colorSpace===Ft||ie===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let $=L(o.image,!1,s.maxTextureSize);$=Xe(o,$);const ce=r.convert(o.format,o.colorSpace),Te=r.convert(o.type);let Re=x(o.internalFormat,ce,Te,o.colorSpace,o.isVideoTexture);Ge(k,o);let le;const Ie=o.mipmaps,Pe=o.isVideoTexture!==!0,We=ue.__version===void 0||K===!0,g=B.dataReady,re=H(o,$);if(o.isDepthTexture)Re=_(o.format===dn,o.type),We&&(Pe?t.texStorage2D(e.TEXTURE_2D,1,Re,$.width,$.height):t.texImage2D(e.TEXTURE_2D,0,Re,$.width,$.height,0,ce,Te,null));else if(o.isDataTexture)if(Ie.length>0){Pe&&We&&t.texStorage2D(e.TEXTURE_2D,re,Re,Ie[0].width,Ie[0].height);for(let N=0,X=Ie.length;N<X;N++)le=Ie[N],Pe?g&&t.texSubImage2D(e.TEXTURE_2D,N,0,0,le.width,le.height,ce,Te,le.data):t.texImage2D(e.TEXTURE_2D,N,Re,le.width,le.height,0,ce,Te,le.data);o.generateMipmaps=!1}else Pe?(We&&t.texStorage2D(e.TEXTURE_2D,re,Re,$.width,$.height),g&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,$.width,$.height,ce,Te,$.data)):t.texImage2D(e.TEXTURE_2D,0,Re,$.width,$.height,0,ce,Te,$.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){Pe&&We&&t.texStorage3D(e.TEXTURE_2D_ARRAY,re,Re,Ie[0].width,Ie[0].height,$.depth);for(let N=0,X=Ie.length;N<X;N++)if(le=Ie[N],o.format!==Tt)if(ce!==null)if(Pe){if(g)if(o.layerUpdates.size>0){const oe=Li(le.width,le.height,o.format,o.type);for(const ae of o.layerUpdates){const be=le.data.subarray(ae*oe/le.data.BYTES_PER_ELEMENT,(ae+1)*oe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,N,0,0,ae,le.width,le.height,1,ce,be)}o.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,N,0,0,0,le.width,le.height,$.depth,ce,le.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,N,Re,le.width,le.height,$.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?g&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,N,0,0,0,le.width,le.height,$.depth,ce,Te,le.data):t.texImage3D(e.TEXTURE_2D_ARRAY,N,Re,le.width,le.height,$.depth,0,ce,Te,le.data)}else{Pe&&We&&t.texStorage2D(e.TEXTURE_2D,re,Re,Ie[0].width,Ie[0].height);for(let N=0,X=Ie.length;N<X;N++)le=Ie[N],o.format!==Tt?ce!==null?Pe?g&&t.compressedTexSubImage2D(e.TEXTURE_2D,N,0,0,le.width,le.height,ce,le.data):t.compressedTexImage2D(e.TEXTURE_2D,N,Re,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?g&&t.texSubImage2D(e.TEXTURE_2D,N,0,0,le.width,le.height,ce,Te,le.data):t.texImage2D(e.TEXTURE_2D,N,Re,le.width,le.height,0,ce,Te,le.data)}else if(o.isDataArrayTexture)if(Pe){if(We&&t.texStorage3D(e.TEXTURE_2D_ARRAY,re,Re,$.width,$.height,$.depth),g)if(o.layerUpdates.size>0){const N=Li($.width,$.height,o.format,o.type);for(const X of o.layerUpdates){const oe=$.data.subarray(X*N/$.data.BYTES_PER_ELEMENT,(X+1)*N/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,$.width,$.height,1,ce,Te,oe)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Re,$.width,$.height,$.depth,0,ce,Te,$.data);else if(o.isData3DTexture)Pe?(We&&t.texStorage3D(e.TEXTURE_3D,re,Re,$.width,$.height,$.depth),g&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,Te,$.data)):t.texImage3D(e.TEXTURE_3D,0,Re,$.width,$.height,$.depth,0,ce,Te,$.data);else if(o.isFramebufferTexture){if(We)if(Pe)t.texStorage2D(e.TEXTURE_2D,re,Re,$.width,$.height);else{let N=$.width,X=$.height;for(let oe=0;oe<re;oe++)t.texImage2D(e.TEXTURE_2D,oe,Re,N,X,0,ce,Te,null),N>>=1,X>>=1}}else if(Ie.length>0){if(Pe&&We){const N=pe(Ie[0]);t.texStorage2D(e.TEXTURE_2D,re,Re,N.width,N.height)}for(let N=0,X=Ie.length;N<X;N++)le=Ie[N],Pe?g&&t.texSubImage2D(e.TEXTURE_2D,N,0,0,ce,Te,le):t.texImage2D(e.TEXTURE_2D,N,Re,ce,Te,le);o.generateMipmaps=!1}else if(Pe){if(We){const N=pe($);t.texStorage2D(e.TEXTURE_2D,re,Re,N.width,N.height)}g&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Te,$)}else t.texImage2D(e.TEXTURE_2D,0,Re,ce,Te,$);l(o)&&a(k),ue.__version=B.version,o.onUpdate&&o.onUpdate(o)}u.__version=o.version}function J(u,o,P){if(o.image.length!==6)return;const k=Ze(u,o),K=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+P);const B=i.get(K);if(K.version!==B.__version||k===!0){t.activeTexture(e.TEXTURE0+P);const ue=tt.getPrimaries(tt.workingColorSpace),ie=o.colorSpace===Ft?null:tt.getPrimaries(o.colorSpace),Ee=o.colorSpace===Ft||ue===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Me=o.isCompressedTexture||o.image[0].isCompressedTexture,$=o.image[0]&&o.image[0].isDataTexture,ce=[];for(let X=0;X<6;X++)!Me&&!$?ce[X]=L(o.image[X],!0,s.maxCubemapSize):ce[X]=$?o.image[X].image:o.image[X],ce[X]=Xe(o,ce[X]);const Te=ce[0],Re=r.convert(o.format,o.colorSpace),le=r.convert(o.type),Ie=x(o.internalFormat,Re,le,o.colorSpace),Pe=o.isVideoTexture!==!0,We=B.__version===void 0||k===!0,g=K.dataReady;let re=H(o,Te);Ge(e.TEXTURE_CUBE_MAP,o);let N;if(Me){Pe&&We&&t.texStorage2D(e.TEXTURE_CUBE_MAP,re,Ie,Te.width,Te.height);for(let X=0;X<6;X++){N=ce[X].mipmaps;for(let oe=0;oe<N.length;oe++){const ae=N[oe];o.format!==Tt?Re!==null?Pe?g&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ae.width,ae.height,Re,ae.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,Ie,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?g&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ae.width,ae.height,Re,le,ae.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,Ie,ae.width,ae.height,0,Re,le,ae.data)}}}else{if(N=o.mipmaps,Pe&&We){N.length>0&&re++;const X=pe(ce[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,re,Ie,X.width,X.height)}for(let X=0;X<6;X++)if($){Pe?g&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ce[X].width,ce[X].height,Re,le,ce[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ie,ce[X].width,ce[X].height,0,Re,le,ce[X].data);for(let oe=0;oe<N.length;oe++){const be=N[oe].image[X].image;Pe?g&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,be.width,be.height,Re,le,be.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,Ie,be.width,be.height,0,Re,le,be.data)}}else{Pe?g&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Re,le,ce[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ie,Re,le,ce[X]);for(let oe=0;oe<N.length;oe++){const ae=N[oe];Pe?g&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,Re,le,ae.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,Ie,Re,le,ae.image[X])}}}l(o)&&a(e.TEXTURE_CUBE_MAP),B.__version=K.version,o.onUpdate&&o.onUpdate(o)}u.__version=o.version}function de(u,o,P,k,K,B){const ue=r.convert(P.format,P.colorSpace),ie=r.convert(P.type),Ee=x(P.internalFormat,ue,ie,P.colorSpace),Me=i.get(o),$=i.get(P);if($.__renderTarget=o,!Me.__hasExternalTextures){const ce=Math.max(1,o.width>>B),Te=Math.max(1,o.height>>B);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,B,Ee,ce,Te,o.depth,0,ue,ie,null):t.texImage2D(K,B,Ee,ce,Te,0,ue,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),we(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,k,K,$.__webglTexture,0,ye(o)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,k,K,$.__webglTexture,B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(u,o,P){if(e.bindRenderbuffer(e.RENDERBUFFER,u),o.depthBuffer){const k=o.depthTexture,K=k&&k.isDepthTexture?k.type:null,B=_(o.stencilBuffer,K),ue=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=ye(o);we(o)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,B,o.width,o.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,B,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,B,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,u)}else{const k=o.textures;for(let K=0;K<k.length;K++){const B=k[K],ue=r.convert(B.format,B.colorSpace),ie=r.convert(B.type),Ee=x(B.internalFormat,ue,ie,B.colorSpace),Me=ye(o);P&&we(o)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,Ee,o.width,o.height):we(o)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,Ee,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,Ee,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(u,o){if(o&&o.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=i.get(o.depthTexture);k.__renderTarget=o,(!k.__webglTexture||o.depthTexture.image.width!==o.width||o.depthTexture.image.height!==o.height)&&(o.depthTexture.image.width=o.width,o.depthTexture.image.height=o.height,o.depthTexture.needsUpdate=!0),Q(o.depthTexture,0);const K=k.__webglTexture,B=ye(o);if(o.depthTexture.format===Wn)we(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(o.depthTexture.format===dn)we(o)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Be(u){const o=i.get(u),P=u.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==u.depthTexture){const k=u.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),k){const K=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,k.removeEventListener("dispose",K)};k.addEventListener("dispose",K),o.__depthDisposeCallback=K}o.__boundDepthTexture=k}if(u.depthTexture&&!o.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");const k=u.texture.mipmaps;k&&k.length>0?ge(o.__webglFramebuffer[0],u):ge(o.__webglFramebuffer,u)}else if(P){o.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[k]),o.__webglDepthbuffer[k]===void 0)o.__webglDepthbuffer[k]=e.createRenderbuffer(),ne(o.__webglDepthbuffer[k],u,!1);else{const K=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=o.__webglDepthbuffer[k];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}else{const k=u.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),ne(o.__webglDepthbuffer,u,!1);else{const K=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(u,o,P){const k=i.get(u);o!==void 0&&de(k.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Be(u)}function je(u){const o=u.texture,P=i.get(u),k=i.get(o);u.addEventListener("dispose",y);const K=u.textures,B=u.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(k.__webglTexture===void 0&&(k.__webglTexture=e.createTexture()),k.__version=o.version,h.memory.textures++),B){P.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(o.mipmaps&&o.mipmaps.length>0){P.__webglFramebuffer[ie]=[];for(let Ee=0;Ee<o.mipmaps.length;Ee++)P.__webglFramebuffer[ie][Ee]=e.createFramebuffer()}else P.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(o.mipmaps&&o.mipmaps.length>0){P.__webglFramebuffer=[];for(let ie=0;ie<o.mipmaps.length;ie++)P.__webglFramebuffer[ie]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(ue)for(let ie=0,Ee=K.length;ie<Ee;ie++){const Me=i.get(K[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),h.memory.textures++)}if(u.samples>0&&we(u)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){const Ee=K[ie];P.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[ie]);const Me=r.convert(Ee.format,Ee.colorSpace),$=r.convert(Ee.type),ce=x(Ee.internalFormat,Me,$,Ee.colorSpace,u.isXRRenderTarget===!0),Te=ye(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,ce,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,P.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(P.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){t.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,o);for(let ie=0;ie<6;ie++)if(o.mipmaps&&o.mipmaps.length>0)for(let Ee=0;Ee<o.mipmaps.length;Ee++)de(P.__webglFramebuffer[ie][Ee],u,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee);else de(P.__webglFramebuffer[ie],u,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);l(o)&&a(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ie=0,Ee=K.length;ie<Ee;ie++){const Me=K[ie],$=i.get(Me);t.bindTexture(e.TEXTURE_2D,$.__webglTexture),Ge(e.TEXTURE_2D,Me),de(P.__webglFramebuffer,u,Me,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,0),l(Me)&&a(e.TEXTURE_2D)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(ie=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,k.__webglTexture),Ge(ie,o),o.mipmaps&&o.mipmaps.length>0)for(let Ee=0;Ee<o.mipmaps.length;Ee++)de(P.__webglFramebuffer[Ee],u,o,e.COLOR_ATTACHMENT0,ie,Ee);else de(P.__webglFramebuffer,u,o,e.COLOR_ATTACHMENT0,ie,0);l(o)&&a(ie),t.unbindTexture()}u.depthBuffer&&Be(u)}function $e(u){const o=u.textures;for(let P=0,k=o.length;P<k;P++){const K=o[P];if(l(K)){const B=D(u),ue=i.get(K).__webglTexture;t.bindTexture(B,ue),a(B),t.unbindTexture()}}}const De=[],m=[];function ut(u){if(u.samples>0){if(we(u)===!1){const o=u.textures,P=u.width,k=u.height;let K=e.COLOR_BUFFER_BIT;const B=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(u),ie=o.length>1;if(ie)for(let Me=0;Me<o.length;Me++)t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const Ee=u.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Me=0;Me<o.length;Me++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Me]);const $=i.get(o[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,$,0)}e.blitFramebuffer(0,0,P,k,0,0,P,k,K,e.NEAREST),A===!0&&(De.length=0,m.length=0,De.push(e.COLOR_ATTACHMENT0+Me),u.depthBuffer&&u.resolveDepthBuffer===!1&&(De.push(B),m.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,m)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<o.length;Me++){t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Me]);const $=i.get(o[Me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,$,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.resolveDepthBuffer===!1&&A){const o=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function ye(u){return Math.min(s.maxSamples,u.samples)}function we(u){const o=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function me(u){const o=h.render.frame;b.get(u)!==o&&(b.set(u,o),u.update())}function Xe(u,o){const P=u.colorSpace,k=u.format,K=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||P!==mn&&P!==Ft&&(tt.getTransfer(P)===Ye?(k!==Tt||K!==It)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),o}function pe(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(v.width=u.naturalWidth||u.width,v.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(v.width=u.displayWidth,v.height=u.displayHeight):(v.width=u.width,v.height=u.height),v}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=xe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=de,this.useMultisampledRTT=we}function Df(e,n){function t(i,s=Ft){let r;const h=tt.getTransfer(s);if(i===It)return e.UNSIGNED_BYTE;if(i===sr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===cr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ea)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sa)return e.BYTE;if(i===Ma)return e.SHORT;if(i===pn)return e.UNSIGNED_SHORT;if(i===dr)return e.INT;if(i===Qt)return e.UNSIGNED_INT;if(i===Dt)return e.FLOAT;if(i===hn)return e.HALF_FLOAT;if(i===Ta)return e.ALPHA;if(i===xa)return e.RGB;if(i===Tt)return e.RGBA;if(i===Wn)return e.DEPTH_COMPONENT;if(i===dn)return e.DEPTH_STENCIL;if(i===Aa)return e.RED;if(i===ur)return e.RED_INTEGER;if(i===Ra)return e.RG;if(i===pr)return e.RG_INTEGER;if(i===hr)return e.RGBA_INTEGER;if(i===Tn||i===xn||i===An||i===Rn)if(h===Ye)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===An)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===An)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jn||i===ei||i===ti||i===ni)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jn)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ei)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ti)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ni)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ii||i===ri||i===ai)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ii||i===ri)return h===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ai)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oi||i===si||i===ci||i===li||i===fi||i===di||i===ui||i===pi||i===hi||i===mi||i===_i||i===vi||i===gi||i===Ei)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===si)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ci)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===li)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===di)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ui)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_i)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gi)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ei)return h===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cn||i===Si||i===Mi)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Cn)return h===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Si)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ca||i===Ti||i===xi||i===Ai)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cn)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ti)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ai)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const wf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,If=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const s=new lr,r=n.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new yt({vertexShader:wf,fragmentShader:If,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nf extends Br{constructor(n,t){super();const i=this;let s=null,r=1,h=null,d="local-floor",A=1,v=null,b=null,E=null,S=null,R=null,O=null;const L=new yf,l=t.getContextAttributes();let a=null,D=null;const x=[],_=[],H=new ft;let U=null;const y=new sn;y.viewport=new lt;const G=new sn;G.viewport=new lt;const p=[y,G],f=new Gr;let C=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let J=x[z];return J===void 0&&(J=new Sn,x[z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(z){let J=x[z];return J===void 0&&(J=new Sn,x[z]=J),J.getGripSpace()},this.getHand=function(z){let J=x[z];return J===void 0&&(J=new Sn,x[z]=J),J.getHandSpace()};function V(z){const J=_.indexOf(z.inputSource);if(J===-1)return;const de=x[J];de!==void 0&&(de.update(z.inputSource,z.frame,v||h),de.dispatchEvent({type:z.type,data:z.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Q);for(let z=0;z<x.length;z++){const J=_[z];J!==null&&(_[z]=null,x[z].disconnect(J))}C=null,q=null,L.reset(),n.setRenderTarget(a),R=null,S=null,E=null,s=null,D=null,Ze.stop(),i.isPresenting=!1,n.setPixelRatio(U),n.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){d=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(z){v=z},this.getBaseLayer=function(){return S!==null?S:R},this.getBinding=function(){return E},this.getFrame=function(){return O},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(a=n.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Q),l.xrCompatible!==!0&&await t.makeXRCompatible(),U=n.getPixelRatio(),n.getSize(H),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ne=null,ge=null;l.depth&&(ge=l.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=l.stencil?dn:Wn,ne=l.stencil?Zt:Qt);const Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};E=new XRWebGLBinding(s,t),S=E.createProjectionLayer(Be),s.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),D=new Vt(S.textureWidth,S.textureHeight,{format:Tt,type:It,depthTexture:new ir(S.textureWidth,S.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:l.stencil,colorSpace:n.outputColorSpace,samples:l.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const de={antialias:l.antialias,alpha:!0,depth:l.depth,stencil:l.stencil,framebufferScaleFactor:r};R=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:R}),n.setPixelRatio(1),n.setSize(R.framebufferWidth,R.framebufferHeight,!1),D=new Vt(R.framebufferWidth,R.framebufferHeight,{format:Tt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:l.stencil,resolveDepthBuffer:R.ignoreDepthValues===!1,resolveStencilBuffer:R.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(A),v=null,h=await s.requestReferenceSpace(d),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function Q(z){for(let J=0;J<z.removed.length;J++){const de=z.removed[J],ne=_.indexOf(de);ne>=0&&(_[ne]=null,x[ne].disconnect(de))}for(let J=0;J<z.added.length;J++){const de=z.added[J];let ne=_.indexOf(de);if(ne===-1){for(let Be=0;Be<x.length;Be++)if(Be>=_.length){_.push(de),ne=Be;break}else if(_[Be]===null){_[Be]=de,ne=Be;break}if(ne===-1)break}const ge=x[ne];ge&&ge.connect(de)}}const W=new ze,j=new ze;function F(z,J,de){W.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);const ne=W.distanceTo(j),ge=J.projectionMatrix.elements,Be=de.projectionMatrix.elements,xe=ge[14]/(ge[10]-1),je=ge[14]/(ge[10]+1),$e=(ge[9]+1)/ge[5],De=(ge[9]-1)/ge[5],m=(ge[8]-1)/ge[0],ut=(Be[8]+1)/Be[0],ye=xe*m,we=xe*ut,me=ne/(-m+ut),Xe=me*-m;if(J.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Xe),z.translateZ(me),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ge[10]===-1)z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const pe=xe+me,u=je+me,o=ye-Xe,P=we+(ne-Xe),k=$e*je/u*pe,K=De*je/u*pe;z.projectionMatrix.makePerspective(o,P,k,K,pe,u),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function he(z,J){J===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(J.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let J=z.near,de=z.far;L.texture!==null&&(L.depthNear>0&&(J=L.depthNear),L.depthFar>0&&(de=L.depthFar)),f.near=G.near=y.near=J,f.far=G.far=y.far=de,(C!==f.near||q!==f.far)&&(s.updateRenderState({depthNear:f.near,depthFar:f.far}),C=f.near,q=f.far),y.layers.mask=z.layers.mask|2,G.layers.mask=z.layers.mask|4,f.layers.mask=y.layers.mask|G.layers.mask;const ne=z.parent,ge=f.cameras;he(f,ne);for(let Be=0;Be<ge.length;Be++)he(ge[Be],ne);ge.length===2?F(f,y,G):f.projectionMatrix.copy(y.projectionMatrix),Se(z,f,ne)};function Se(z,J,de){de===null?z.matrix.copy(J.matrixWorld):(z.matrix.copy(de.matrixWorld),z.matrix.invert(),z.matrix.multiply(J.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Hr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return f},this.getFoveation=function(){if(!(S===null&&R===null))return A},this.setFoveation=function(z){A=z,S!==null&&(S.fixedFoveation=z),R!==null&&R.fixedFoveation!==void 0&&(R.fixedFoveation=z)},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(f)};let Le=null;function Ge(z,J){if(b=J.getViewerPose(v||h),O=J,b!==null){const de=b.views;R!==null&&(n.setRenderTargetFramebuffer(D,R.framebuffer),n.setRenderTarget(D));let ne=!1;de.length!==f.cameras.length&&(f.cameras.length=0,ne=!0);for(let xe=0;xe<de.length;xe++){const je=de[xe];let $e=null;if(R!==null)$e=R.getViewport(je);else{const m=E.getViewSubImage(S,je);$e=m.viewport,xe===0&&(n.setRenderTargetTextures(D,m.colorTexture,m.depthStencilTexture),n.setRenderTarget(D))}let De=p[xe];De===void 0&&(De=new sn,De.layers.enable(xe),De.viewport=new lt,p[xe]=De),De.matrix.fromArray(je.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(je.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set($e.x,$e.y,$e.width,$e.height),xe===0&&(f.matrix.copy(De.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale)),ne===!0&&f.cameras.push(De)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){const xe=E.getDepthInformation(de[0]);xe&&xe.isValid&&xe.texture&&L.init(n,xe,s.renderState)}}for(let de=0;de<x.length;de++){const ne=_[de],ge=x[de];ne!==null&&ge!==void 0&&ge.update(ne,J,v||h)}Le&&Le(z,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),O=null}const Ze=new Sr;Ze.setAnimationLoop(Ge),this.setAnimationLoop=function(z){Le=z},this.dispose=function(){}}}const Pt=new gr,Of=new Ht;function Ff(e,n){function t(l,a){l.matrixAutoUpdate===!0&&l.updateMatrix(),a.value.copy(l.matrix)}function i(l,a){a.color.getRGB(l.fogColor.value,_r(e)),a.isFog?(l.fogNear.value=a.near,l.fogFar.value=a.far):a.isFogExp2&&(l.fogDensity.value=a.density)}function s(l,a,D,x,_){a.isMeshBasicMaterial||a.isMeshLambertMaterial?r(l,a):a.isMeshToonMaterial?(r(l,a),E(l,a)):a.isMeshPhongMaterial?(r(l,a),b(l,a)):a.isMeshStandardMaterial?(r(l,a),S(l,a),a.isMeshPhysicalMaterial&&R(l,a,_)):a.isMeshMatcapMaterial?(r(l,a),O(l,a)):a.isMeshDepthMaterial?r(l,a):a.isMeshDistanceMaterial?(r(l,a),L(l,a)):a.isMeshNormalMaterial?r(l,a):a.isLineBasicMaterial?(h(l,a),a.isLineDashedMaterial&&d(l,a)):a.isPointsMaterial?A(l,a,D,x):a.isSpriteMaterial?v(l,a):a.isShadowMaterial?(l.color.value.copy(a.color),l.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function r(l,a){l.opacity.value=a.opacity,a.color&&l.diffuse.value.copy(a.color),a.emissive&&l.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(l.map.value=a.map,t(a.map,l.mapTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.bumpMap&&(l.bumpMap.value=a.bumpMap,t(a.bumpMap,l.bumpMapTransform),l.bumpScale.value=a.bumpScale,a.side===mt&&(l.bumpScale.value*=-1)),a.normalMap&&(l.normalMap.value=a.normalMap,t(a.normalMap,l.normalMapTransform),l.normalScale.value.copy(a.normalScale),a.side===mt&&l.normalScale.value.negate()),a.displacementMap&&(l.displacementMap.value=a.displacementMap,t(a.displacementMap,l.displacementMapTransform),l.displacementScale.value=a.displacementScale,l.displacementBias.value=a.displacementBias),a.emissiveMap&&(l.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,l.emissiveMapTransform)),a.specularMap&&(l.specularMap.value=a.specularMap,t(a.specularMap,l.specularMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest);const D=n.get(a),x=D.envMap,_=D.envMapRotation;x&&(l.envMap.value=x,Pt.copy(_),Pt.x*=-1,Pt.y*=-1,Pt.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pt.y*=-1,Pt.z*=-1),l.envMapRotation.value.setFromMatrix4(Of.makeRotationFromEuler(Pt)),l.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=a.reflectivity,l.ior.value=a.ior,l.refractionRatio.value=a.refractionRatio),a.lightMap&&(l.lightMap.value=a.lightMap,l.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,l.lightMapTransform)),a.aoMap&&(l.aoMap.value=a.aoMap,l.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,l.aoMapTransform))}function h(l,a){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,a.map&&(l.map.value=a.map,t(a.map,l.mapTransform))}function d(l,a){l.dashSize.value=a.dashSize,l.totalSize.value=a.dashSize+a.gapSize,l.scale.value=a.scale}function A(l,a,D,x){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,l.size.value=a.size*D,l.scale.value=x*.5,a.map&&(l.map.value=a.map,t(a.map,l.uvTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest)}function v(l,a){l.diffuse.value.copy(a.color),l.opacity.value=a.opacity,l.rotation.value=a.rotation,a.map&&(l.map.value=a.map,t(a.map,l.mapTransform)),a.alphaMap&&(l.alphaMap.value=a.alphaMap,t(a.alphaMap,l.alphaMapTransform)),a.alphaTest>0&&(l.alphaTest.value=a.alphaTest)}function b(l,a){l.specular.value.copy(a.specular),l.shininess.value=Math.max(a.shininess,1e-4)}function E(l,a){a.gradientMap&&(l.gradientMap.value=a.gradientMap)}function S(l,a){l.metalness.value=a.metalness,a.metalnessMap&&(l.metalnessMap.value=a.metalnessMap,t(a.metalnessMap,l.metalnessMapTransform)),l.roughness.value=a.roughness,a.roughnessMap&&(l.roughnessMap.value=a.roughnessMap,t(a.roughnessMap,l.roughnessMapTransform)),a.envMap&&(l.envMapIntensity.value=a.envMapIntensity)}function R(l,a,D){l.ior.value=a.ior,a.sheen>0&&(l.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),l.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(l.sheenColorMap.value=a.sheenColorMap,t(a.sheenColorMap,l.sheenColorMapTransform)),a.sheenRoughnessMap&&(l.sheenRoughnessMap.value=a.sheenRoughnessMap,t(a.sheenRoughnessMap,l.sheenRoughnessMapTransform))),a.clearcoat>0&&(l.clearcoat.value=a.clearcoat,l.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(l.clearcoatMap.value=a.clearcoatMap,t(a.clearcoatMap,l.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,t(a.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(l.clearcoatNormalMap.value=a.clearcoatNormalMap,t(a.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===mt&&l.clearcoatNormalScale.value.negate())),a.dispersion>0&&(l.dispersion.value=a.dispersion),a.iridescence>0&&(l.iridescence.value=a.iridescence,l.iridescenceIOR.value=a.iridescenceIOR,l.iridescenceThicknessMinimum.value=a.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=a.iridescenceThicknessRange[1],a.iridescenceMap&&(l.iridescenceMap.value=a.iridescenceMap,t(a.iridescenceMap,l.iridescenceMapTransform)),a.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=a.iridescenceThicknessMap,t(a.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),a.transmission>0&&(l.transmission.value=a.transmission,l.transmissionSamplerMap.value=D.texture,l.transmissionSamplerSize.value.set(D.width,D.height),a.transmissionMap&&(l.transmissionMap.value=a.transmissionMap,t(a.transmissionMap,l.transmissionMapTransform)),l.thickness.value=a.thickness,a.thicknessMap&&(l.thicknessMap.value=a.thicknessMap,t(a.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=a.attenuationDistance,l.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(l.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(l.anisotropyMap.value=a.anisotropyMap,t(a.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=a.specularIntensity,l.specularColor.value.copy(a.specularColor),a.specularColorMap&&(l.specularColorMap.value=a.specularColorMap,t(a.specularColorMap,l.specularColorMapTransform)),a.specularIntensityMap&&(l.specularIntensityMap.value=a.specularIntensityMap,t(a.specularIntensityMap,l.specularIntensityMapTransform))}function O(l,a){a.matcap&&(l.matcap.value=a.matcap)}function L(l,a){const D=n.get(a).light;l.referencePosition.value.setFromMatrixPosition(D.matrixWorld),l.nearDistance.value=D.shadow.camera.near,l.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bf(e,n,t,i){let s={},r={},h=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function A(D,x){const _=x.program;i.uniformBlockBinding(D,_)}function v(D,x){let _=s[D.id];_===void 0&&(O(D),_=b(D),s[D.id]=_,D.addEventListener("dispose",l));const H=x.program;i.updateUBOMapping(D,H);const U=n.render.frame;r[D.id]!==U&&(S(D),r[D.id]=U)}function b(D){const x=E();D.__bindingPointIndex=x;const _=e.createBuffer(),H=D.__size,U=D.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,H,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,_),_}function E(){for(let D=0;D<d;D++)if(h.indexOf(D)===-1)return h.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(D){const x=s[D.id],_=D.uniforms,H=D.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let U=0,y=_.length;U<y;U++){const G=Array.isArray(_[U])?_[U]:[_[U]];for(let p=0,f=G.length;p<f;p++){const C=G[p];if(R(C,U,p,H)===!0){const q=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let Q=0;Q<V.length;Q++){const W=V[Q],j=L(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,q+Y,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,Y),Y+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function R(D,x,_,H){const U=D.value,y=x+"_"+_;if(H[y]===void 0)return typeof U=="number"||typeof U=="boolean"?H[y]=U:H[y]=U.clone(),!0;{const G=H[y];if(typeof U=="number"||typeof U=="boolean"){if(G!==U)return H[y]=U,!0}else if(G.equals(U)===!1)return G.copy(U),!0}return!1}function O(D){const x=D.uniforms;let _=0;const H=16;for(let y=0,G=x.length;y<G;y++){const p=Array.isArray(x[y])?x[y]:[x[y]];for(let f=0,C=p.length;f<C;f++){const q=p[f],V=Array.isArray(q.value)?q.value:[q.value];for(let Y=0,Q=V.length;Y<Q;Y++){const W=V[Y],j=L(W),F=_%H,he=F%j.boundary,Se=F+he;_+=he,Se!==0&&H-Se<j.storage&&(_+=H-Se),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=j.storage}}}const U=_%H;return U>0&&(_+=H-U),D.__size=_,D.__cache={},this}function L(D){const x={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(x.boundary=4,x.storage=4):D.isVector2?(x.boundary=8,x.storage=8):D.isVector3||D.isColor?(x.boundary=16,x.storage=12):D.isVector4?(x.boundary=16,x.storage=16):D.isMatrix3?(x.boundary=48,x.storage=48):D.isMatrix4?(x.boundary=64,x.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),x}function l(D){const x=D.target;x.removeEventListener("dispose",l);const _=h.indexOf(x.__bindingPointIndex);h.splice(_,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function a(){for(const D in s)e.deleteBuffer(s[D]);h=[],s={},r={}}return{bind:A,update:v,dispose:a}}class Vf{constructor(n={}){const{canvas:t=Dr(),context:i=null,depth:s=!0,stencil:r=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:v=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=h;const O=new Uint32Array(4),L=new Int32Array(4);let l=null,a=null;const D=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=At,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let H=!1;this._outputColorSpace=wr;let U=0,y=0,G=null,p=-1,f=null;const C=new lt,q=new lt;let V=null;const Y=new Ke(0);let Q=0,W=t.width,j=t.height,F=1,he=null,Se=null;const Le=new lt(0,0,W,j),Ge=new lt(0,0,W,j);let Ze=!1;const z=new nr;let J=!1,de=!1;const ne=new Ht,ge=new Ht,Be=new ze,xe=new lt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function De(){return G===null?F:1}let m=i;function ut(c,M){return t.getContext(c,M)}try{const c={alpha:!0,depth:s,stencil:r,antialias:d,premultipliedAlpha:A,preserveDrawingBuffer:v,powerPreference:b,failIfMajorPerformanceCaveat:E};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ir}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),m===null){const M="webgl2";if(m=ut(M,c),m===null)throw ut(M)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let ye,we,me,Xe,pe,u,o,P,k,K,B,ue,ie,Ee,Me,$,ce,Te,Re,le,Ie,Pe,We,g;function re(){ye=new Kc(m),ye.init(),Pe=new Df(m,ye),we=new Vc(m,ye,n,Pe),me=new Uf(m,ye),we.reverseDepthBuffer&&S&&me.buffers.depth.setReversed(!0),Xe=new Qc(m),pe=new _f,u=new Lf(m,ye,me,pe,we,Pe,Xe),o=new zc(_),P=new qc(_),k=new no(m),We=new Gc(m,k),K=new $c(m,k,Xe,We),B=new jc(m,K,k,Xe),Re=new Jc(m,we,u),$=new kc(pe),ue=new mf(_,o,P,ye,we,We,$),ie=new Ff(_,pe),Ee=new gf,Me=new Af(ye),Te=new Bc(_,o,P,me,B,R,A),ce=new bf(_,B,we),g=new Bf(m,Xe,we,me),le=new Hc(m,ye,Xe),Ie=new Zc(m,ye,Xe),Xe.programs=ue.programs,_.capabilities=we,_.extensions=ye,_.properties=pe,_.renderLists=Ee,_.shadowMap=ce,_.state=me,_.info=Xe}re();const N=new Nf(_,m);this.xr=N,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){const c=ye.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=ye.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(c){c!==void 0&&(F=c,this.setSize(W,j,!1))},this.getSize=function(c){return c.set(W,j)},this.setSize=function(c,M,w=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=c,j=M,t.width=Math.floor(c*F),t.height=Math.floor(M*F),w===!0&&(t.style.width=c+"px",t.style.height=M+"px"),this.setViewport(0,0,c,M)},this.getDrawingBufferSize=function(c){return c.set(W*F,j*F).floor()},this.setDrawingBufferSize=function(c,M,w){W=c,j=M,F=w,t.width=Math.floor(c*w),t.height=Math.floor(M*w),this.setViewport(0,0,c,M)},this.getCurrentViewport=function(c){return c.copy(C)},this.getViewport=function(c){return c.copy(Le)},this.setViewport=function(c,M,w,I){c.isVector4?Le.set(c.x,c.y,c.z,c.w):Le.set(c,M,w,I),me.viewport(C.copy(Le).multiplyScalar(F).round())},this.getScissor=function(c){return c.copy(Ge)},this.setScissor=function(c,M,w,I){c.isVector4?Ge.set(c.x,c.y,c.z,c.w):Ge.set(c,M,w,I),me.scissor(q.copy(Ge).multiplyScalar(F).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(c){me.setScissorTest(Ze=c)},this.setOpaqueSort=function(c){he=c},this.setTransparentSort=function(c){Se=c},this.getClearColor=function(c){return c.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(c=!0,M=!0,w=!0){let I=0;if(c){let T=!1;if(G!==null){const Z=G.texture.format;T=Z===hr||Z===pr||Z===ur}if(T){const Z=G.texture.type,te=Z===It||Z===Qt||Z===pn||Z===Zt||Z===sr||Z===cr,se=Te.getClearColor(),fe=Te.getClearAlpha(),Ce=se.r,Ae=se.g,_e=se.b;te?(O[0]=Ce,O[1]=Ae,O[2]=_e,O[3]=fe,m.clearBufferuiv(m.COLOR,0,O)):(L[0]=Ce,L[1]=Ae,L[2]=_e,L[3]=fe,m.clearBufferiv(m.COLOR,0,L))}else I|=m.COLOR_BUFFER_BIT}M&&(I|=m.DEPTH_BUFFER_BIT),w&&(I|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),m.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Te.dispose(),Ee.dispose(),Me.dispose(),pe.dispose(),o.dispose(),P.dispose(),B.dispose(),We.dispose(),g.dispose(),ue.dispose(),N.dispose(),N.removeEventListener("sessionstart",Yn),N.removeEventListener("sessionend",qn),Rt.stop()};function X(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const c=Xe.autoReset,M=ce.enabled,w=ce.autoUpdate,I=ce.needsUpdate,T=ce.type;re(),Xe.autoReset=c,ce.enabled=M,ce.autoUpdate=w,ce.needsUpdate=I,ce.type=T}function ae(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function be(c){const M=c.target;M.removeEventListener("dispose",be),Qe(M)}function Qe(c){at(c),pe.remove(c)}function at(c){const M=pe.get(c).programs;M!==void 0&&(M.forEach(function(w){ue.releaseProgram(w)}),c.isShaderMaterial&&ue.releaseShaderCache(c))}this.renderBufferDirect=function(c,M,w,I,T,Z){M===null&&(M=je);const te=T.isMesh&&T.matrixWorld.determinant()<0,se=Rr(c,M,w,I,T);me.setMaterial(I,te);let fe=w.index,Ce=1;if(I.wireframe===!0){if(fe=K.getWireframeAttribute(w),fe===void 0)return;Ce=2}const Ae=w.drawRange,_e=w.attributes.position;let Ne=Ae.start*Ce,He=(Ae.start+Ae.count)*Ce;Z!==null&&(Ne=Math.max(Ne,Z.start*Ce),He=Math.min(He,(Z.start+Z.count)*Ce)),fe!==null?(Ne=Math.max(Ne,0),He=Math.min(He,fe.count)):_e!=null&&(Ne=Math.max(Ne,0),He=Math.min(He,_e.count));const et=He-Ne;if(et<0||et===1/0)return;We.setup(T,I,se,w,fe);let Je,Oe=le;if(fe!==null&&(Je=k.get(fe),Oe=Ie,Oe.setIndex(Je)),T.isMesh)I.wireframe===!0?(me.setLineWidth(I.wireframeLinewidth*De()),Oe.setMode(m.LINES)):Oe.setMode(m.TRIANGLES);else if(T.isLine){let ve=I.linewidth;ve===void 0&&(ve=1),me.setLineWidth(ve*De()),T.isLineSegments?Oe.setMode(m.LINES):T.isLineLoop?Oe.setMode(m.LINE_LOOP):Oe.setMode(m.LINE_STRIP)}else T.isPoints?Oe.setMode(m.POINTS):T.isSprite&&Oe.setMode(m.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)on("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Oe.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{const ve=T._multiDrawStarts,rt=T._multiDrawCounts,Ve=T._multiDrawCount,vt=fe?k.get(fe).bytesPerElement:1,Nt=pe.get(I).currentProgram.getUniforms();for(let dt=0;dt<Ve;dt++)Nt.setValue(m,"_gl_DrawID",dt),Oe.render(ve[dt]/vt,rt[dt])}else if(T.isInstancedMesh)Oe.renderInstances(Ne,et,T.count);else if(w.isInstancedBufferGeometry){const ve=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,rt=Math.min(w.instanceCount,ve);Oe.renderInstances(Ne,et,rt)}else Oe.render(Ne,et)};function ke(c,M,w){c.transparent===!0&&c.side===Mt&&c.forceSinglePass===!1?(c.side=mt,c.needsUpdate=!0,en(c,M,w),c.side=$t,c.needsUpdate=!0,en(c,M,w),c.side=Mt):en(c,M,w)}this.compile=function(c,M,w=null){w===null&&(w=c),a=Me.get(w),a.init(M),x.push(a),w.traverseVisible(function(T){T.isLight&&T.layers.test(M.layers)&&(a.pushLight(T),T.castShadow&&a.pushShadow(T))}),c!==w&&c.traverseVisible(function(T){T.isLight&&T.layers.test(M.layers)&&(a.pushLight(T),T.castShadow&&a.pushShadow(T))}),a.setupLights();const I=new Set;return c.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;const Z=T.material;if(Z)if(Array.isArray(Z))for(let te=0;te<Z.length;te++){const se=Z[te];ke(se,w,T),I.add(se)}else ke(Z,w,T),I.add(Z)}),a=x.pop(),I},this.compileAsync=function(c,M,w=null){const I=this.compile(c,M,w);return new Promise(T=>{function Z(){if(I.forEach(function(te){pe.get(te).currentProgram.isReady()&&I.delete(te)}),I.size===0){T(c);return}setTimeout(Z,10)}ye.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let _t=null;function Et(c){_t&&_t(c)}function Yn(){Rt.stop()}function qn(){Rt.start()}const Rt=new Sr;Rt.setAnimationLoop(Et),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(c){_t=c,N.setAnimationLoop(c),c===null?Rt.stop():Rt.start()},N.addEventListener("sessionstart",Yn),N.addEventListener("sessionend",qn),this.render=function(c,M){if(M!==void 0&&M.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(M),M=N.getCamera()),c.isScene===!0&&c.onBeforeRender(_,c,M,G),a=Me.get(c,x.length),a.init(M),x.push(a),ge.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),z.setFromProjectionMatrix(ge),de=this.localClippingEnabled,J=$.init(this.clippingPlanes,de),l=Ee.get(c,D.length),l.init(),D.push(l),N.enabled===!0&&N.isPresenting===!0){const Z=_.xr.getDepthSensingMesh();Z!==null&&gn(Z,M,-1/0,_.sortObjects)}gn(c,M,0,_.sortObjects),l.finish(),_.sortObjects===!0&&l.sort(he,Se),$e=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,$e&&Te.addToRenderList(l,c),this.info.render.frame++,J===!0&&$.beginShadows();const w=a.state.shadowsArray;ce.render(w,c,M),J===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const I=l.opaque,T=l.transmissive;if(a.setupLights(),M.isArrayCamera){const Z=M.cameras;if(T.length>0)for(let te=0,se=Z.length;te<se;te++){const fe=Z[te];$n(I,T,c,fe)}$e&&Te.render(c);for(let te=0,se=Z.length;te<se;te++){const fe=Z[te];Kn(l,c,fe,fe.viewport)}}else T.length>0&&$n(I,T,c,M),$e&&Te.render(c),Kn(l,c,M);G!==null&&y===0&&(u.updateMultisampleRenderTarget(G),u.updateRenderTargetMipmap(G)),c.isScene===!0&&c.onAfterRender(_,c,M),We.resetDefaultState(),p=-1,f=null,x.pop(),x.length>0?(a=x[x.length-1],J===!0&&$.setGlobalState(_.clippingPlanes,a.state.camera)):a=null,D.pop(),D.length>0?l=D[D.length-1]:l=null};function gn(c,M,w,I){if(c.visible===!1)return;if(c.layers.test(M.layers)){if(c.isGroup)w=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(M);else if(c.isLight)a.pushLight(c),c.castShadow&&a.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||z.intersectsSprite(c)){I&&xe.setFromMatrixPosition(c.matrixWorld).applyMatrix4(ge);const te=B.update(c),se=c.material;se.visible&&l.push(c,te,se,w,xe.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||z.intersectsObject(c))){const te=B.update(c),se=c.material;if(I&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),xe.copy(c.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),xe.copy(te.boundingSphere.center)),xe.applyMatrix4(c.matrixWorld).applyMatrix4(ge)),Array.isArray(se)){const fe=te.groups;for(let Ce=0,Ae=fe.length;Ce<Ae;Ce++){const _e=fe[Ce],Ne=se[_e.materialIndex];Ne&&Ne.visible&&l.push(c,te,Ne,w,xe.z,_e)}}else se.visible&&l.push(c,te,se,w,xe.z,null)}}const Z=c.children;for(let te=0,se=Z.length;te<se;te++)gn(Z[te],M,w,I)}function Kn(c,M,w,I){const T=c.opaque,Z=c.transmissive,te=c.transparent;a.setupLightsView(w),J===!0&&$.setGlobalState(_.clippingPlanes,w),I&&me.viewport(C.copy(I)),T.length>0&&jt(T,M,w),Z.length>0&&jt(Z,M,w),te.length>0&&jt(te,M,w),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function $n(c,M,w,I){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;a.state.transmissionRenderTarget[I.id]===void 0&&(a.state.transmissionRenderTarget[I.id]=new Vt(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?hn:It,minFilter:Yt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const Z=a.state.transmissionRenderTarget[I.id],te=I.viewport||C;Z.setSize(te.z*_.transmissionResolutionScale,te.w*_.transmissionResolutionScale);const se=_.getRenderTarget();_.setRenderTarget(Z),_.getClearColor(Y),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Te.render(w);const fe=_.toneMapping;_.toneMapping=At;const Ce=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),a.setupLightsView(I),J===!0&&$.setGlobalState(_.clippingPlanes,I),jt(c,w,I),u.updateMultisampleRenderTarget(Z),u.updateRenderTargetMipmap(Z),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let _e=0,Ne=M.length;_e<Ne;_e++){const He=M[_e],et=He.object,Je=He.geometry,Oe=He.material,ve=He.group;if(Oe.side===Mt&&et.layers.test(I.layers)){const rt=Oe.side;Oe.side=mt,Oe.needsUpdate=!0,Zn(et,w,I,Je,Oe,ve),Oe.side=rt,Oe.needsUpdate=!0,Ae=!0}}Ae===!0&&(u.updateMultisampleRenderTarget(Z),u.updateRenderTargetMipmap(Z))}_.setRenderTarget(se),_.setClearColor(Y,Q),Ce!==void 0&&(I.viewport=Ce),_.toneMapping=fe}function jt(c,M,w){const I=M.isScene===!0?M.overrideMaterial:null;for(let T=0,Z=c.length;T<Z;T++){const te=c[T],se=te.object,fe=te.geometry,Ce=te.group;let Ae=te.material;Ae.allowOverride===!0&&I!==null&&(Ae=I),se.layers.test(w.layers)&&Zn(se,M,w,fe,Ae,Ce)}}function Zn(c,M,w,I,T,Z){c.onBeforeRender(_,M,w,I,T,Z),c.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),T.onBeforeRender(_,M,w,I,c,Z),T.transparent===!0&&T.side===Mt&&T.forceSinglePass===!1?(T.side=mt,T.needsUpdate=!0,_.renderBufferDirect(w,M,I,T,c,Z),T.side=$t,T.needsUpdate=!0,_.renderBufferDirect(w,M,I,T,c,Z),T.side=Mt):_.renderBufferDirect(w,M,I,T,c,Z),c.onAfterRender(_,M,w,I,T,Z)}function en(c,M,w){M.isScene!==!0&&(M=je);const I=pe.get(c),T=a.state.lights,Z=a.state.shadowsArray,te=T.state.version,se=ue.getParameters(c,T.state,Z,M,w),fe=ue.getProgramCacheKey(se);let Ce=I.programs;I.environment=c.isMeshStandardMaterial?M.environment:null,I.fog=M.fog,I.envMap=(c.isMeshStandardMaterial?P:o).get(c.envMap||I.environment),I.envMapRotation=I.environment!==null&&c.envMap===null?M.environmentRotation:c.envMapRotation,Ce===void 0&&(c.addEventListener("dispose",be),Ce=new Map,I.programs=Ce);let Ae=Ce.get(fe);if(Ae!==void 0){if(I.currentProgram===Ae&&I.lightsStateVersion===te)return Jn(c,se),Ae}else se.uniforms=ue.getUniforms(c),c.onBeforeCompile(se,_),Ae=ue.acquireProgram(se,fe),Ce.set(fe,Ae),I.uniforms=se.uniforms;const _e=I.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(_e.clippingPlanes=$.uniform),Jn(c,se),I.needsLights=br(c),I.lightsStateVersion=te,I.needsLights&&(_e.ambientLightColor.value=T.state.ambient,_e.lightProbe.value=T.state.probe,_e.directionalLights.value=T.state.directional,_e.directionalLightShadows.value=T.state.directionalShadow,_e.spotLights.value=T.state.spot,_e.spotLightShadows.value=T.state.spotShadow,_e.rectAreaLights.value=T.state.rectArea,_e.ltc_1.value=T.state.rectAreaLTC1,_e.ltc_2.value=T.state.rectAreaLTC2,_e.pointLights.value=T.state.point,_e.pointLightShadows.value=T.state.pointShadow,_e.hemisphereLights.value=T.state.hemi,_e.directionalShadowMap.value=T.state.directionalShadowMap,_e.directionalShadowMatrix.value=T.state.directionalShadowMatrix,_e.spotShadowMap.value=T.state.spotShadowMap,_e.spotLightMatrix.value=T.state.spotLightMatrix,_e.spotLightMap.value=T.state.spotLightMap,_e.pointShadowMap.value=T.state.pointShadowMap,_e.pointShadowMatrix.value=T.state.pointShadowMatrix),I.currentProgram=Ae,I.uniformsList=null,Ae}function Qn(c){if(c.uniformsList===null){const M=c.currentProgram.getUniforms();c.uniformsList=fn.seqWithValue(M.seq,c.uniforms)}return c.uniformsList}function Jn(c,M){const w=pe.get(c);w.outputColorSpace=M.outputColorSpace,w.batching=M.batching,w.batchingColor=M.batchingColor,w.instancing=M.instancing,w.instancingColor=M.instancingColor,w.instancingMorph=M.instancingMorph,w.skinning=M.skinning,w.morphTargets=M.morphTargets,w.morphNormals=M.morphNormals,w.morphColors=M.morphColors,w.morphTargetsCount=M.morphTargetsCount,w.numClippingPlanes=M.numClippingPlanes,w.numIntersection=M.numClipIntersection,w.vertexAlphas=M.vertexAlphas,w.vertexTangents=M.vertexTangents,w.toneMapping=M.toneMapping}function Rr(c,M,w,I,T){M.isScene!==!0&&(M=je),u.resetTextureUnits();const Z=M.fog,te=I.isMeshStandardMaterial?M.environment:null,se=G===null?_.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mn,fe=(I.isMeshStandardMaterial?P:o).get(I.envMap||te),Ce=I.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,Ae=!!w.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),_e=!!w.morphAttributes.position,Ne=!!w.morphAttributes.normal,He=!!w.morphAttributes.color;let et=At;I.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(et=_.toneMapping);const Je=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Oe=Je!==void 0?Je.length:0,ve=pe.get(I),rt=a.state.lights;if(J===!0&&(de===!0||c!==f)){const ot=c===f&&I.id===p;$.setState(I,c,ot)}let Ve=!1;I.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==rt.state.version||ve.outputColorSpace!==se||T.isBatchedMesh&&ve.batching===!1||!T.isBatchedMesh&&ve.batching===!0||T.isBatchedMesh&&ve.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&ve.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&ve.instancing===!1||!T.isInstancedMesh&&ve.instancing===!0||T.isSkinnedMesh&&ve.skinning===!1||!T.isSkinnedMesh&&ve.skinning===!0||T.isInstancedMesh&&ve.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&ve.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&ve.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&ve.instancingMorph===!1&&T.morphTexture!==null||ve.envMap!==fe||I.fog===!0&&ve.fog!==Z||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==$.numPlanes||ve.numIntersection!==$.numIntersection)||ve.vertexAlphas!==Ce||ve.vertexTangents!==Ae||ve.morphTargets!==_e||ve.morphNormals!==Ne||ve.morphColors!==He||ve.toneMapping!==et||ve.morphTargetsCount!==Oe)&&(Ve=!0):(Ve=!0,ve.__version=I.version);let vt=ve.currentProgram;Ve===!0&&(vt=en(I,M,T));let Nt=!1,dt=!1,Wt=!1;const qe=vt.getUniforms(),pt=ve.uniforms;if(me.useProgram(vt.program)&&(Nt=!0,dt=!0,Wt=!0),I.id!==p&&(p=I.id,dt=!0),Nt||f!==c){me.buffers.depth.getReversed()?(ne.copy(c.projectionMatrix),yr(ne),Nr(ne),qe.setValue(m,"projectionMatrix",ne)):qe.setValue(m,"projectionMatrix",c.projectionMatrix),qe.setValue(m,"viewMatrix",c.matrixWorldInverse);const st=qe.map.cameraPosition;st!==void 0&&st.setValue(m,Be.setFromMatrixPosition(c.matrixWorld)),we.logarithmicDepthBuffer&&qe.setValue(m,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&qe.setValue(m,"isOrthographic",c.isOrthographicCamera===!0),f!==c&&(f=c,dt=!0,Wt=!0)}if(T.isSkinnedMesh){qe.setOptional(m,T,"bindMatrix"),qe.setOptional(m,T,"bindMatrixInverse");const ot=T.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),qe.setValue(m,"boneTexture",ot.boneTexture,u))}T.isBatchedMesh&&(qe.setOptional(m,T,"batchingTexture"),qe.setValue(m,"batchingTexture",T._matricesTexture,u),qe.setOptional(m,T,"batchingIdTexture"),qe.setValue(m,"batchingIdTexture",T._indirectTexture,u),qe.setOptional(m,T,"batchingColorTexture"),T._colorsTexture!==null&&qe.setValue(m,"batchingColorTexture",T._colorsTexture,u));const ht=w.morphAttributes;if((ht.position!==void 0||ht.normal!==void 0||ht.color!==void 0)&&Re.update(T,w,vt),(dt||ve.receiveShadow!==T.receiveShadow)&&(ve.receiveShadow=T.receiveShadow,qe.setValue(m,"receiveShadow",T.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(pt.envMap.value=fe,pt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&M.environment!==null&&(pt.envMapIntensity.value=M.environmentIntensity),dt&&(qe.setValue(m,"toneMappingExposure",_.toneMappingExposure),ve.needsLights&&Cr(pt,Wt),Z&&I.fog===!0&&ie.refreshFogUniforms(pt,Z),ie.refreshMaterialUniforms(pt,I,F,j,a.state.transmissionRenderTarget[c.id]),fn.upload(m,Qn(ve),pt,u)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(fn.upload(m,Qn(ve),pt,u),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&qe.setValue(m,"center",T.center),qe.setValue(m,"modelViewMatrix",T.modelViewMatrix),qe.setValue(m,"normalMatrix",T.normalMatrix),qe.setValue(m,"modelMatrix",T.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const ot=I.uniformsGroups;for(let st=0,En=ot.length;st<En;st++){const Ct=ot[st];g.update(Ct,vt),g.bind(Ct,vt)}}return vt}function Cr(c,M){c.ambientLightColor.needsUpdate=M,c.lightProbe.needsUpdate=M,c.directionalLights.needsUpdate=M,c.directionalLightShadows.needsUpdate=M,c.pointLights.needsUpdate=M,c.pointLightShadows.needsUpdate=M,c.spotLights.needsUpdate=M,c.spotLightShadows.needsUpdate=M,c.rectAreaLights.needsUpdate=M,c.hemisphereLights.needsUpdate=M}function br(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(c,M,w){const I=pe.get(c);I.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),pe.get(c.texture).__webglTexture=M,pe.get(c.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:w,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,M){const w=pe.get(c);w.__webglFramebuffer=M,w.__useDefaultFramebuffer=M===void 0};const Pr=m.createFramebuffer();this.setRenderTarget=function(c,M=0,w=0){G=c,U=M,y=w;let I=!0,T=null,Z=!1,te=!1;if(c){const fe=pe.get(c);if(fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(m.FRAMEBUFFER,null),I=!1;else if(fe.__webglFramebuffer===void 0)u.setupRenderTarget(c);else if(fe.__hasExternalTextures)u.rebindTextures(c,pe.get(c.texture).__webglTexture,pe.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const _e=c.depthTexture;if(fe.__boundDepthTexture!==_e){if(_e!==null&&pe.has(_e)&&(c.width!==_e.image.width||c.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");u.setupDepthRenderbuffer(c)}}const Ce=c.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(te=!0);const Ae=pe.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Ae[M])?T=Ae[M][w]:T=Ae[M],Z=!0):c.samples>0&&u.useMultisampledRTT(c)===!1?T=pe.get(c).__webglMultisampledFramebuffer:Array.isArray(Ae)?T=Ae[w]:T=Ae,C.copy(c.viewport),q.copy(c.scissor),V=c.scissorTest}else C.copy(Le).multiplyScalar(F).floor(),q.copy(Ge).multiplyScalar(F).floor(),V=Ze;if(w!==0&&(T=Pr),me.bindFramebuffer(m.FRAMEBUFFER,T)&&I&&me.drawBuffers(c,T),me.viewport(C),me.scissor(q),me.setScissorTest(V),Z){const fe=pe.get(c.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+M,fe.__webglTexture,w)}else if(te){const fe=pe.get(c.texture),Ce=M;m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,fe.__webglTexture,w,Ce)}else if(c!==null&&w!==0){const fe=pe.get(c.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,fe.__webglTexture,w)}p=-1},this.readRenderTargetPixels=function(c,M,w,I,T,Z,te){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&te!==void 0&&(se=se[te]),se){me.bindFramebuffer(m.FRAMEBUFFER,se);try{const fe=c.texture,Ce=fe.format,Ae=fe.type;if(!we.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=c.width-I&&w>=0&&w<=c.height-T&&m.readPixels(M,w,I,T,Pe.convert(Ce),Pe.convert(Ae),Z)}finally{const fe=G!==null?pe.get(G).__webglFramebuffer:null;me.bindFramebuffer(m.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(c,M,w,I,T,Z,te){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&te!==void 0&&(se=se[te]),se)if(M>=0&&M<=c.width-I&&w>=0&&w<=c.height-T){me.bindFramebuffer(m.FRAMEBUFFER,se);const fe=c.texture,Ce=fe.format,Ae=fe.type;if(!we.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,_e),m.bufferData(m.PIXEL_PACK_BUFFER,Z.byteLength,m.STREAM_READ),m.readPixels(M,w,I,T,Pe.convert(Ce),Pe.convert(Ae),0);const Ne=G!==null?pe.get(G).__webglFramebuffer:null;me.bindFramebuffer(m.FRAMEBUFFER,Ne);const He=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await Or(m,He,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,_e),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,Z),m.deleteBuffer(_e),m.deleteSync(He),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,M=null,w=0){const I=Math.pow(2,-w),T=Math.floor(c.image.width*I),Z=Math.floor(c.image.height*I),te=M!==null?M.x:0,se=M!==null?M.y:0;u.setTexture2D(c,0),m.copyTexSubImage2D(m.TEXTURE_2D,w,0,0,te,se,T,Z),me.unbindTexture()};const Ur=m.createFramebuffer(),Lr=m.createFramebuffer();this.copyTextureToTexture=function(c,M,w=null,I=null,T=0,Z=null){Z===null&&(T!==0?(on("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=T,T=0):Z=0);let te,se,fe,Ce,Ae,_e,Ne,He,et;const Je=c.isCompressedTexture?c.mipmaps[Z]:c.image;if(w!==null)te=w.max.x-w.min.x,se=w.max.y-w.min.y,fe=w.isBox3?w.max.z-w.min.z:1,Ce=w.min.x,Ae=w.min.y,_e=w.isBox3?w.min.z:0;else{const ht=Math.pow(2,-T);te=Math.floor(Je.width*ht),se=Math.floor(Je.height*ht),c.isDataArrayTexture?fe=Je.depth:c.isData3DTexture?fe=Math.floor(Je.depth*ht):fe=1,Ce=0,Ae=0,_e=0}I!==null?(Ne=I.x,He=I.y,et=I.z):(Ne=0,He=0,et=0);const Oe=Pe.convert(M.format),ve=Pe.convert(M.type);let rt;M.isData3DTexture?(u.setTexture3D(M,0),rt=m.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(u.setTexture2DArray(M,0),rt=m.TEXTURE_2D_ARRAY):(u.setTexture2D(M,0),rt=m.TEXTURE_2D),m.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,M.flipY),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),m.pixelStorei(m.UNPACK_ALIGNMENT,M.unpackAlignment);const Ve=m.getParameter(m.UNPACK_ROW_LENGTH),vt=m.getParameter(m.UNPACK_IMAGE_HEIGHT),Nt=m.getParameter(m.UNPACK_SKIP_PIXELS),dt=m.getParameter(m.UNPACK_SKIP_ROWS),Wt=m.getParameter(m.UNPACK_SKIP_IMAGES);m.pixelStorei(m.UNPACK_ROW_LENGTH,Je.width),m.pixelStorei(m.UNPACK_IMAGE_HEIGHT,Je.height),m.pixelStorei(m.UNPACK_SKIP_PIXELS,Ce),m.pixelStorei(m.UNPACK_SKIP_ROWS,Ae),m.pixelStorei(m.UNPACK_SKIP_IMAGES,_e);const qe=c.isDataArrayTexture||c.isData3DTexture,pt=M.isDataArrayTexture||M.isData3DTexture;if(c.isDepthTexture){const ht=pe.get(c),ot=pe.get(M),st=pe.get(ht.__renderTarget),En=pe.get(ot.__renderTarget);me.bindFramebuffer(m.READ_FRAMEBUFFER,st.__webglFramebuffer),me.bindFramebuffer(m.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Ct=0;Ct<fe;Ct++)qe&&(m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,pe.get(c).__webglTexture,T,_e+Ct),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,pe.get(M).__webglTexture,Z,et+Ct)),m.blitFramebuffer(Ce,Ae,te,se,Ne,He,te,se,m.DEPTH_BUFFER_BIT,m.NEAREST);me.bindFramebuffer(m.READ_FRAMEBUFFER,null),me.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(T!==0||c.isRenderTargetTexture||pe.has(c)){const ht=pe.get(c),ot=pe.get(M);me.bindFramebuffer(m.READ_FRAMEBUFFER,Ur),me.bindFramebuffer(m.DRAW_FRAMEBUFFER,Lr);for(let st=0;st<fe;st++)qe?m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,ht.__webglTexture,T,_e+st):m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,ht.__webglTexture,T),pt?m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,ot.__webglTexture,Z,et+st):m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,ot.__webglTexture,Z),T!==0?m.blitFramebuffer(Ce,Ae,te,se,Ne,He,te,se,m.COLOR_BUFFER_BIT,m.NEAREST):pt?m.copyTexSubImage3D(rt,Z,Ne,He,et+st,Ce,Ae,te,se):m.copyTexSubImage2D(rt,Z,Ne,He,Ce,Ae,te,se);me.bindFramebuffer(m.READ_FRAMEBUFFER,null),me.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else pt?c.isDataTexture||c.isData3DTexture?m.texSubImage3D(rt,Z,Ne,He,et,te,se,fe,Oe,ve,Je.data):M.isCompressedArrayTexture?m.compressedTexSubImage3D(rt,Z,Ne,He,et,te,se,fe,Oe,Je.data):m.texSubImage3D(rt,Z,Ne,He,et,te,se,fe,Oe,ve,Je):c.isDataTexture?m.texSubImage2D(m.TEXTURE_2D,Z,Ne,He,te,se,Oe,ve,Je.data):c.isCompressedTexture?m.compressedTexSubImage2D(m.TEXTURE_2D,Z,Ne,He,Je.width,Je.height,Oe,Je.data):m.texSubImage2D(m.TEXTURE_2D,Z,Ne,He,te,se,Oe,ve,Je);m.pixelStorei(m.UNPACK_ROW_LENGTH,Ve),m.pixelStorei(m.UNPACK_IMAGE_HEIGHT,vt),m.pixelStorei(m.UNPACK_SKIP_PIXELS,Nt),m.pixelStorei(m.UNPACK_SKIP_ROWS,dt),m.pixelStorei(m.UNPACK_SKIP_IMAGES,Wt),Z===0&&M.generateMipmaps&&m.generateMipmap(rt),me.unbindTexture()},this.copyTextureToTexture3D=function(c,M,w=null,I=null,T=0){return on('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(c,M,w,I,T)},this.initRenderTarget=function(c){pe.get(c).__webglFramebuffer===void 0&&u.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?u.setTextureCube(c,0):c.isData3DTexture?u.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?u.setTexture2DArray(c,0):u.setTexture2D(c,0),me.unbindTexture()},this.resetState=function(){U=0,y=0,G=null,me.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=tt._getUnpackColorSpace()}}class kf{ctx=null;masterGain=null;noiseBuffer=null;samples=new Map;enabled=!0;volume=.7;lastConsumedSeq=0;gestureTarget=null;onGestureBound=()=>{this.unlock()};attachGestureUnlock(n){const t=n??(typeof window<"u"?window:null);!t||this.gestureTarget===t||(this.detachGestureUnlock(),this.gestureTarget=t,t.addEventListener("pointerdown",this.onGestureBound,{passive:!0}),t.addEventListener("keydown",this.onGestureBound,{passive:!0}))}detachGestureUnlock(){this.gestureTarget&&(this.gestureTarget.removeEventListener("pointerdown",this.onGestureBound),this.gestureTarget.removeEventListener("keydown",this.onGestureBound),this.gestureTarget=null)}unlock(){if(typeof window>"u")return!1;const n=window.AudioContext??window.webkitAudioContext;return n?(this.ctx||(this.ctx=new n,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?this.volume:0,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.buildNoiseBuffer(this.ctx)),this.ctx.state==="suspended"&&this.ctx.resume(),!0):!1}isUnlocked(){return this.ctx!==null&&this.ctx.state==="running"}setEnabled(n){this.enabled=n,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(n?this.volume:0,this.ctx.currentTime,.015)}setVolume(n){this.volume=bn(n,0,1),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.015)}getVolume(){return this.volume}isEnabled(){return this.enabled}async registerSample(n,t){if(typeof fetch>"u"||!this.ctx&&!this.unlock()||!this.ctx)return!1;try{const i=await fetch(t);if(!i.ok)return!1;const s=await i.arrayBuffer(),r=await this.ctx.decodeAudioData(s);return this.samples.set(n,r),!0}catch{return!1}}play(n,t={}){if(!this.enabled||this.volume<=.001||!this.ctx||!this.masterGain)return;this.ctx.state==="suspended"&&this.ctx.resume();const i=this.ctx,s=i.currentTime,r=bn(t.gain??1,0,1.5);let h=this.masterGain;if(t.pan!==void 0&&typeof i.createStereoPanner=="function"){const A=i.createStereoPanner();A.pan.value=bn(t.pan,-1,1),A.connect(this.masterGain),h=A}const d=this.samples.get(n);if(d){const A=i.createBufferSource();A.buffer=d,A.playbackRate.value=t.playbackRate??1;const v=i.createGain();v.gain.value=r,A.connect(v),v.connect(h),A.start(s);return}this.playProcedural(i,h,s,n,r)}consumeEvents(n,t={}){for(let i=0;i<n.length;i+=1){const s=n[i];if(s.seq<=this.lastConsumedSeq)continue;this.lastConsumedSeq=s.seq;const r=!!(t.selfHandle&&s.source&&s.source.index===t.selfHandle.index),h=!!(t.selfHandle&&s.target&&s.target.index===t.selfHandle.index);switch(s.kind){case"gold":(!t.selfHandle||h)&&this.play("lasthit_gold",{gain:.75});break;case"deny":this.play("deny_thud",{gain:r?.7:.4});break;case"attack_release":(!t.selfHandle||r)&&this.play("attack_release",{gain:.35});break;case"cast_start":s.label?.includes("shadowraze")&&this.play("raze_cast",{gain:.55});break;case"cast_release":s.label?.includes("shadowraze")?this.play("raze_hit",{gain:.8}):s.label?.includes("requiem")&&this.play("requiem",{gain:.9});break;case"teleport":this.play("blink",{gain:r?.7:.45});break;case"damage":h&&(s.value??0)>=45&&this.play("tower_alert",{gain:.28});break}}}buildNoiseBuffer(n){const t=Math.floor(n.sampleRate*.5),i=n.createBuffer(1,t,n.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r+=1)s[r]=Math.random()*2-1;return i}playTone(n,t,i,s,r,h,d,A){const v=n.createOscillator(),b=n.createGain();v.type=r,v.frequency.setValueAtTime(Math.max(20,h),i),v.frequency.exponentialRampToValueAtTime(Math.max(20,d),i+s),b.gain.setValueAtTime(1e-4,i),b.gain.linearRampToValueAtTime(A,i+Math.min(.015,s*.2)),b.gain.exponentialRampToValueAtTime(1e-4,i+s),v.connect(b),b.connect(t),v.start(i),v.stop(i+s+.02)}playFilteredNoise(n,t,i,s,r,h,d,A){if(!this.noiseBuffer)return;const v=n.createBufferSource();v.buffer=this.noiseBuffer;const b=n.createBiquadFilter();b.type=r,b.frequency.setValueAtTime(h,i),b.frequency.exponentialRampToValueAtTime(Math.max(40,d),i+s);const E=n.createGain();E.gain.setValueAtTime(1e-4,i),E.gain.linearRampToValueAtTime(A,i+.02),E.gain.exponentialRampToValueAtTime(1e-4,i+s),v.connect(b),b.connect(E),E.connect(t),v.start(i),v.stop(i+s+.02)}playProcedural(n,t,i,s,r){switch(s){case"lasthit_gold":this.playTone(n,t,i,.14,"triangle",988,1318,.24*r),this.playTone(n,t,i+.045,.2,"sine",1318,1760,.18*r);break;case"deny_thud":this.playTone(n,t,i,.18,"triangle",195,72,.34*r),this.playFilteredNoise(n,t,i,.09,"lowpass",650,180,.2*r);break;case"raze_cast":this.playTone(n,t,i,.34,"sawtooth",140,290,.14*r),this.playFilteredNoise(n,t,i,.38,"bandpass",380,1100,.2*r);break;case"raze_hit":this.playTone(n,t,i,.32,"sine",135,38,.42*r),this.playTone(n,t,i,.22,"sawtooth",210,58,.2*r),this.playFilteredNoise(n,t,i,.28,"lowpass",1800,240,.32*r);break;case"attack_release":this.playTone(n,t,i,.09,"triangle",460,170,.2*r),this.playFilteredNoise(n,t,i,.06,"bandpass",1400,600,.12*r);break;case"requiem":this.playTone(n,t,i,.85,"sawtooth",82,46,.28*r),this.playTone(n,t,i,.75,"sine",110,55,.32*r),this.playFilteredNoise(n,t,i,.7,"bandpass",1600,220,.28*r);break;case"level_up":this.playTone(n,t,i,.18,"triangle",523,523,.18*r),this.playTone(n,t,i+.06,.18,"triangle",659,659,.18*r),this.playTone(n,t,i+.12,.24,"triangle",784,1046,.22*r);break;case"tower_alert":this.playTone(n,t,i,.11,"sine",880,880,.16*r),this.playTone(n,t,i+.13,.14,"sine",740,740,.14*r);break;case"blink":this.playTone(n,t,i,.18,"sine",1250,260,.25*r),this.playFilteredNoise(n,t,i,.14,"highpass",1200,3200,.18*r);break}}playCueTone(n,t,i,s=.04,r="triangle"){!this.enabled||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.playTone(this.ctx,this.masterGain,this.ctx.currentTime,i,r,n,t,s)}resetEventCursor(){this.lastConsumedSeq=0}dispose(){this.detachGestureUnlock(),this.samples.clear(),this.ctx&&(this.ctx.close(),this.ctx=null,this.masterGain=null,this.noiseBuffer=null)}}export{kf as M,Vf as W};
