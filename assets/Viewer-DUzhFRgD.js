import{r as w,j as m,a as Ge,m as He,t as lt,b as Ye}from"./index-C1sJKdza.js";import{M as ct,b as ht,c as ft,F as We,S as q,U as Q,d as xe,W as Me,H as Se,N as F,T as ut,V as z,D as $e,R as Pe,e as ve,f as dt,A as he,Z as fe,g as Ze,h as qe,i as pt,j as Ke,k as mt,l as vt,m as gt,n as Qe,o as xt,p as Mt,q as St,r as Pt,s as _t,L as Tt,t as Et,v as wt,w as Ct,x as Dt,y as Je,z as yt,C as Rt,P as Nt,u as et,a as tt,B as bt,E as At,G as je,O as Ut,I as It}from"./OrbitControls-BIP3PL_4.js";const ge={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class X{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zt=new ht(-1,1,1,-1,0,1);class Ot extends ft{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const Lt=new Ot;class ke{constructor(e){this._mesh=new ct(Lt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ft extends X{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof q?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Q.clone(e.uniforms),this.material=new q({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ke(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xe extends X{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,n;this.inverse?(o=0,n=1):(o=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class jt extends X{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Vt{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new xe);this._width=s.width,this._height=s.height,t=new Me(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Se}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ft(ge),this.copyPass.material.blending=F,this.timer=new ut}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const n=this.renderer.getContext(),g=this.renderer.state.buffers.stencil;g.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),g.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Xe!==void 0&&(o instanceof Xe?s=!0:o instanceof jt&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ue={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new xe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ve},cameraProjectionMatrixInverse:{value:new ve},cameraWorldMatrix:{value:new ve},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},de={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Fe={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function kt(f=5){const e=Math.floor(f)%2===0?Math.floor(f)+1:Math.floor(f),t=Bt(e),s=t.length,i=new Uint8Array(s*4);for(let o=0;o<s;++o){const n=t[o],g=2*Math.PI*n/s,h=new z(Math.cos(g),Math.sin(g),0).normalize();i[o*4]=(h.x*.5+.5)*255,i[o*4+1]=(h.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}const a=new $e(i,e,e);return a.wrapS=Pe,a.wrapT=Pe,a.needsUpdate=!0,a}function Bt(f){const e=Math.floor(f)%2===0?Math.floor(f)+1:Math.floor(f),t=e*e,s=Array(t).fill(0);let i=Math.floor(e/2),a=e-1;for(let o=1;o<=t;){if(i===-1&&a===e?(a=e-2,i=0):(a===e&&(a=0),i<0&&(i=e-1)),s[i*e+a]!==0){a-=2,i++;continue}else s[i*e+a]=o++;a++,i--}return s}const pe={defines:{SAMPLES:16,SAMPLE_VECTORS:it(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new xe},cameraProjectionMatrixInverse:{value:new ve},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function it(f,e,t){const s=Gt(f,e,t);let i="vec3[SAMPLES](";for(let a=0;a<f;a++){const o=s[a];i+=`vec3(${o.x}, ${o.y}, ${o.z})${a<f-1?",":")"}`}return i}function Gt(f,e,t){const s=[];for(let i=0;i<f;i++){const a=2*Math.PI*e*i/f,o=Math.pow(i/(f-1),t);s.push(new z(Math.cos(a),Math.sin(a),o))}return s}class Ht{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let s,i,a;const o=.5*(Math.sqrt(3)-1),n=(e+t)*o,g=Math.floor(e+n),h=Math.floor(t+n),C=(3-Math.sqrt(3))/6,R=(g+h)*C,y=g-R,v=h-R,S=e-y,D=t-v;let P,d;S>D?(P=1,d=0):(P=0,d=1);const _=S-P+C,T=D-d+C,p=S-1+2*C,u=D-1+2*C,E=g&255,N=h&255,U=this.perm[E+this.perm[N]]%12,x=this.perm[E+P+this.perm[N+d]]%12,l=this.perm[E+1+this.perm[N+1]]%12;let r=.5-S*S-D*D;r<0?s=0:(r*=r,s=r*r*this._dot(this.grad3[U],S,D));let c=.5-_*_-T*T;c<0?i=0:(c*=c,i=c*c*this._dot(this.grad3[x],_,T));let M=.5-p*p-u*u;return M<0?a=0:(M*=M,a=M*M*this._dot(this.grad3[l],p,u)),70*(s+i+a)}noise3d(e,t,s){let i,a,o,n;const h=(e+t+s)*.3333333333333333,C=Math.floor(e+h),R=Math.floor(t+h),y=Math.floor(s+h),v=1/6,S=(C+R+y)*v,D=C-S,P=R-S,d=y-S,_=e-D,T=t-P,p=s-d;let u,E,N,U,x,l;_>=T?T>=p?(u=1,E=0,N=0,U=1,x=1,l=0):_>=p?(u=1,E=0,N=0,U=1,x=0,l=1):(u=0,E=0,N=1,U=1,x=0,l=1):T<p?(u=0,E=0,N=1,U=0,x=1,l=1):_<p?(u=0,E=1,N=0,U=0,x=1,l=1):(u=0,E=1,N=0,U=1,x=1,l=0);const r=_-u+v,c=T-E+v,M=p-N+v,A=_-U+2*v,I=T-x+2*v,L=p-l+2*v,G=_-1+3*v,Y=T-1+3*v,b=p-1+3*v,H=C&255,W=R&255,Z=y&255,ne=this.perm[H+this.perm[W+this.perm[Z]]]%12,re=this.perm[H+u+this.perm[W+E+this.perm[Z+N]]]%12,le=this.perm[H+U+this.perm[W+x+this.perm[Z+l]]]%12,ce=this.perm[H+1+this.perm[W+1+this.perm[Z+1]]]%12;let j=.6-_*_-T*T-p*p;j<0?i=0:(j*=j,i=j*j*this._dot3(this.grad3[ne],_,T,p));let V=.6-r*r-c*c-M*M;V<0?a=0:(V*=V,a=V*V*this._dot3(this.grad3[re],r,c,M));let k=.6-A*A-I*I-L*L;k<0?o=0:(k*=k,o=k*k*this._dot3(this.grad3[le],A,I,L));let B=.6-G*G-Y*Y-b*b;return B<0?n=0:(B*=B,n=B*B*this._dot3(this.grad3[ce],G,Y,b)),32*(i+a+o+n)}noise4d(e,t,s,i){const a=this.grad4,o=this.simplex,n=this.perm,g=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let C,R,y,v,S;const D=(e+t+s+i)*g,P=Math.floor(e+D),d=Math.floor(t+D),_=Math.floor(s+D),T=Math.floor(i+D),p=(P+d+_+T)*h,u=P-p,E=d-p,N=_-p,U=T-p,x=e-u,l=t-E,r=s-N,c=i-U,M=x>l?32:0,A=x>r?16:0,I=l>r?8:0,L=x>c?4:0,G=l>c?2:0,Y=r>c?1:0,b=M+A+I+L+G+Y,H=o[b][0]>=3?1:0,W=o[b][1]>=3?1:0,Z=o[b][2]>=3?1:0,ne=o[b][3]>=3?1:0,re=o[b][0]>=2?1:0,le=o[b][1]>=2?1:0,ce=o[b][2]>=2?1:0,j=o[b][3]>=2?1:0,V=o[b][0]>=1?1:0,k=o[b][1]>=1?1:0,B=o[b][2]>=1?1:0,Be=o[b][3]>=1?1:0,_e=x-H+h,Te=l-W+h,Ee=r-Z+h,we=c-ne+h,Ce=x-re+2*h,De=l-le+2*h,ye=r-ce+2*h,Re=c-j+2*h,Ne=x-V+3*h,be=l-k+3*h,Ae=r-B+3*h,Ue=c-Be+3*h,Ie=x-1+4*h,ze=l-1+4*h,Oe=r-1+4*h,Le=c-1+4*h,$=P&255,K=d&255,J=_&255,ee=T&255,st=n[$+n[K+n[J+n[ee]]]]%32,at=n[$+H+n[K+W+n[J+Z+n[ee+ne]]]]%32,ot=n[$+re+n[K+le+n[J+ce+n[ee+j]]]]%32,nt=n[$+V+n[K+k+n[J+B+n[ee+Be]]]]%32,rt=n[$+1+n[K+1+n[J+1+n[ee+1]]]]%32;let te=.6-x*x-l*l-r*r-c*c;te<0?C=0:(te*=te,C=te*te*this._dot4(a[st],x,l,r,c));let ie=.6-_e*_e-Te*Te-Ee*Ee-we*we;ie<0?R=0:(ie*=ie,R=ie*ie*this._dot4(a[at],_e,Te,Ee,we));let se=.6-Ce*Ce-De*De-ye*ye-Re*Re;se<0?y=0:(se*=se,y=se*se*this._dot4(a[ot],Ce,De,ye,Re));let ae=.6-Ne*Ne-be*be-Ae*Ae-Ue*Ue;ae<0?v=0:(ae*=ae,v=ae*ae*this._dot4(a[nt],Ne,be,Ae,Ue));let oe=.6-Ie*Ie-ze*ze-Oe*Oe-Le*Le;return oe<0?S=0:(oe*=oe,S=oe*oe*this._dot4(a[rt],Ie,ze,Oe,Le)),27*(C+R+y+v+S)}_dot(e,t,s){return e[0]*t+e[1]*s}_dot3(e,t,s,i){return e[0]*t+e[1]*s+e[2]*i}_dot4(e,t,s,i,a){return e[0]*t+e[1]*s+e[2]*i+e[3]*a}}class O extends X{constructor(e,t,s=512,i=512,a,o,n){super(),this.width=s,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=kt(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Me(this.width,this.height,{type:Se,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new q({defines:Object.assign({},ue.defines),uniforms:Q.clone(ue.uniforms),vertexShader:ue.vertexShader,fragmentShader:ue.fragmentShader,blending:F,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new dt,this.normalMaterial.blending=F,this.pdMaterial=new q({defines:Object.assign({},pe.defines),uniforms:Q.clone(pe.uniforms),vertexShader:pe.vertexShader,fragmentShader:pe.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new q({defines:Object.assign({},de.defines),uniforms:Q.clone(de.uniforms),vertexShader:de.vertexShader,fragmentShader:de.fragmentShader,blending:F}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new q({uniforms:Q.clone(ge.uniforms),vertexShader:ge.vertexShader,fragmentShader:ge.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qe,blendDst:fe,blendEquation:he,blendSrcAlpha:Ze,blendDstAlpha:fe,blendEquationAlpha:he}),this.blendMaterial=new q({uniforms:Q.clone(Fe.uniforms),vertexShader:Fe.vertexShader,fragmentShader:Fe.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:pt,blendSrc:qe,blendDst:fe,blendEquation:he,blendSrcAlpha:Ze,blendDstAlpha:fe,blendEquationAlpha:he}),this._fsQuad=new ke(null),this._originalClearColor=new Ke,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),n!==void 0&&this.updatePdMaterial(n)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new mt,this.depthTexture.format=vt,this.depthTexture.type=gt,this.normalRenderTarget=new Me(this.width,this.height,{minFilter:Qe,magFilter:Qe,type:Se,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const s=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=s,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=s,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=it(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,s){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case O.OUTPUT.Off:break;case O.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=s.texture,this.copyMaterial.blending=F,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=F,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=F,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=F,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=s.texture,this.copyMaterial.blending=F,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,s,i,a){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(s),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,s,i,a){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(s),e.autoClear=!1,i=t.clearColor||i,a=t.clearAlpha||a,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(s){(s.isPoints||s.isLine||s.isLine2)&&s.visible&&(s.visible=!1,t.push(s))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Ht,s=e*e*4,i=new Uint8Array(s);for(let o=0;o<e;o++)for(let n=0;n<e;n++){const g=o,h=n;i[(o*e+n)*4]=(t.noise(g,h)*.5+.5)*255,i[(o*e+n)*4+1]=(t.noise(g+e,h)*.5+.5)*255,i[(o*e+n)*4+2]=(t.noise(g,h+e)*.5+.5)*255,i[(o*e+n)*4+3]=(t.noise(g+e,h+e)*.5+.5)*255}const a=new $e(i,e,e,xt,Mt);return a.wrapS=Pe,a.wrapT=Pe,a.needsUpdate=!0,a}}O.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const me={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Wt extends X{constructor(){super(),this.isOutputPass=!0,this.uniforms=Q.clone(me.uniforms),this.material=new St({name:me.name,uniforms:this.uniforms,vertexShader:me.vertexShader,fragmentShader:me.fragmentShader}),this._fsQuad=new ke(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Et?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ct?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Je?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zt extends X{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,t,s){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const qt=1.6,Qt=Number(new URLSearchParams(window.location.search).get("glide"))||1.5,Ve=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Xt=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;function Yt(){const{gl:f,scene:e,camera:t,size:s}=tt(),i=w.useMemo(()=>{const a=new Me(s.width,s.height,{samples:4,type:Se}),o=new Vt(f,a);o.addPass(new Zt(e,t));const n=new O(e,t,s.width,s.height);return n.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:12}),n.blendIntensity=.9,o.addPass(n),o.addPass(new Wt),o},[f,e,t]);return w.useEffect(()=>{i.setPixelRatio(f.getPixelRatio()),i.setSize(s.width,s.height)},[i,f,s]),w.useEffect(()=>()=>i.dispose(),[i]),je(()=>i.render(),1),null}function $t({unit:f,info:e,side:t,room:s,upper:i,leaving:a,onRoom:o,chips:n,onSettled:g}){const h=et(Ye(f.glb)),{camera:C,invalidate:R,size:y}=tt(),v=w.useRef(null),S=w.useRef(null),[D,P]=w.useState(!1),d=s!==null,_=e.levels.length>1,T=w.useMemo(()=>new bt().setFromObject(h.scene),[h.scene]),p=w.useMemo(()=>T.getCenter(new z),[T]),u=w.useMemo(()=>{const l=T.getSize(new z);return Math.max(l.x,l.z,6)},[T]);w.useEffect(()=>{h.scene.traverse(l=>{const r=l;if(!r.isMesh)return;const c=r.name.includes("glass");r.castShadow=!c,r.receiveShadow=!c&&!r.name.includes("ceiling");const M=r.material;c&&(M.transparent=!0,M.depthWrite=!1,M.opacity=.22),M.side=r.name.includes("ceiling")?At:M.side})},[h.scene]),w.useEffect(()=>{h.scene.traverse(l=>{const r=l;if(!r.isMesh)return;const c=r.name.includes("ceiling")||r.name.includes("glass_roof"),M=r.name.startsWith("L1-");r.visible=d||!c&&(i||!M)}),R()},[h.scene,d,i,R]);const E=w.useMemo(()=>{if(s!==null){const A=e.rooms.find(G=>G.index===s),I=new z(A.position[0],A.position[1]+Math.min(qt,A.height-.25),A.position[2]),L=new z(p.x-I.x,0,p.z-I.z);return L.lengthSq()<.5&&L.set(0,0,t==="front"?-1:1),{eye:I,target:I.clone().add(L.normalize().multiplyScalar(.05)),fov:72}}const l=t==="front"?-1:1,r=p.clone();_&&!i&&(r.y=e.levels[0].clear/2);const c=Math.max(1,1.25/(y.width/y.height));return{eye:r.clone().add(new z(l*.62*u,1.42*u,l*1.4*u).multiplyScalar(c)),target:r,fov:32}},[s,e,p,u,t,_,i,y.width,y.height]);w.useEffect(()=>{const l=C,r=S.current?{eye:l.position.clone(),target:v.current?.target.clone()??E.target.clone(),fov:l.fov}:{eye:E.target.clone().add(E.eye.clone().sub(E.target).multiplyScalar(1.9).applyAxisAngle(new z(0,1,0),.5)),target:E.target.clone(),fov:E.fov};D&&r.eye.copy(l.position),S.current={from:r,to:E,t:0},P(!1),R()},[E]),w.useEffect(()=>{if(!a)return;const l=C,r=v.current?.target.clone()??p.clone(),c=r.clone().add(l.position.clone().sub(r).multiplyScalar(1.5));S.current={from:{eye:l.position.clone(),target:r,fov:l.fov},to:{eye:c,target:r,fov:l.fov},t:0},P(!1),R()},[a,C,p,R]),w.useEffect(()=>g(D),[D,g]);const N=w.useMemo(()=>new z,[]);je(()=>{for(const l of e.rooms){const r=n.current?.get(l.index);if(!r)continue;N.set(l.position[0],l.position[1]+(d?1.3:.15),l.position[2]).project(C);const c=N.z>1||l.index===s||!d&&!i&&l.level>0;r.style.display=c?"none":"",r.style.transform=`translate(-50%, -50%) translate(${(N.x+1)/2*y.width}px, ${(1-N.y)/2*y.height}px)`}}),je((l,r)=>{const c=S.current;if(!c||c.t>=1)return;c.t=Math.min(1,c.t+Math.min(r,.1)/Qt);const M=Xt(c.t),A=C;A.position.lerpVectors(c.from.eye,c.to.eye,M);const I=new z().lerpVectors(c.from.target,c.to.target,M);A.fov=It.lerp(c.from.fov,c.to.fov,M),A.updateProjectionMatrix(),A.lookAt(I),v.current&&v.current.target.copy(I),c.t>=1&&(v.current?.update(),P(!0)),R()});const U=l=>{if(l.delta>6)return;const r=l.intersections.find(c=>c.object.visible&&/_room\d+$/.test(c.object.name));r&&(l.stopPropagation(),o(Number(r.object.name.match(/_room(\d+)$/)[1])))},x=t==="front"?-1:1;return m.jsxs(m.Fragment,{children:[m.jsx("primitive",{object:h.scene,onClick:U}),m.jsx("hemisphereLight",{args:["#ffffff","#e3dccf",d?2.3:1.15]}),m.jsx("ambientLight",{intensity:d?1.25:.25}),m.jsx("directionalLight",{position:[p.x+x*.9*u,1.9*u,p.z+x*1.3*u],intensity:d?3.2:2.5,color:"#fff1dd",castShadow:!0,"shadow-mapSize":Ve?[1024,1024]:[2048,2048],"shadow-bias":-5e-4,"shadow-normalBias":.04,"shadow-radius":6,children:m.jsx("orthographicCamera",{attach:"shadow-camera",args:[-u,u,u,-u,.5,5*u]})}),m.jsxs("mesh",{"rotation-x":-Math.PI/2,position:[p.x,T.min.y-.01,p.z],receiveShadow:!0,visible:!d,children:[m.jsx("planeGeometry",{args:[u*6,u*6]}),m.jsx("shadowMaterial",{transparent:!0,opacity:.16})]}),m.jsx(Ut,{ref:v,makeDefault:!0,enabled:D&&!a,enablePan:!1,enableZoom:!d,enableDamping:!0,dampingFactor:.12,rotateSpeed:d?-.35:.7,minDistance:d?0:u*.6,maxDistance:d?.1:u*6,minPolarAngle:d?.5:.15,maxPolarAngle:d?Math.PI-.5:1.35}),!Ve&&m.jsx(Yt,{})]})}function ei({data:f,unit:e,side:t,shown:s,onBack:i}){const a=f.models[e.id],[o,n]=w.useState(null),[g,h]=w.useState(!0),[C,R]=w.useState(!1),y=w.useRef(new Map),v=a.levels.length>1,S=o!==null?e.room_list[o]:null,D=()=>o!==null?n(null):i();return w.useEffect(()=>{const P=d=>d.key==="Escape"&&s&&D();return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)}),m.jsxs("div",{className:`viewer ${s?"shown":""}`,"aria-hidden":!s,children:[m.jsx(Rt,{shadows:{type:Nt},frameloop:"demand",dpr:[1,Ve?1.75:2],camera:{fov:32,near:.08,far:300},gl:{antialias:!0,alpha:!0,toneMapping:Je,toneMappingExposure:1},children:m.jsx(w.Suspense,{fallback:null,children:m.jsx($t,{unit:e,info:a,side:t,room:o,upper:g,leaving:!s,onRoom:n,chips:y,onSettled:R})})}),m.jsx("div",{className:`chips ${C&&s?"on":""}`,children:a.rooms.map(P=>{const d=e.room_list[P.index];return m.jsxs("button",{className:"room-chip",ref:_=>{_?y.current.set(P.index,_):y.current.delete(P.index)},onClick:()=>n(P.index),children:[m.jsx("b",{children:Ge(d.name)}),m.jsx("span",{children:He(d.area_m2)})]},P.index)})}),m.jsxs("div",{className:"viewer-bar",children:[m.jsxs("button",{className:"solid",onClick:D,children:["← ",o!==null?"Zum Modell":"Zurück"]}),m.jsxs("p",{children:[m.jsx("b",{children:lt(e)}),S?` · ${Ge(S.name)} · ${He(S.area_m2)}`:` · ${e.level_label_de}`]}),v&&o===null&&m.jsxs("div",{className:"segment",role:"group","aria-label":"Ebene",children:[m.jsx("button",{className:g?"":"on",onClick:()=>h(!1),children:"1. DG"}),m.jsx("button",{className:g?"on":"",onClick:()=>h(!0),children:"1. + 2. DG"})]})]}),m.jsx("p",{className:"viewer-hint",children:o===null?"Ziehen zum Drehen · Raum antippen, um einzutreten":"Ziehen zum Umsehen · Raum antippen, um weiterzugehen"})]})}const ti=f=>et.preload(Ye(f.glb));export{ei as Viewer,ti as preload};
