/**
 * shaders.js — GLSL for the morphing particles and the background.
 */

// Simplex 3D noise (Ashima Arts / Stefan Gustavson, MIT).
const noise3 = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

export const particlesVertex = /* glsl */ `
${noise3}
attribute vec3 aP0; attribute vec3 aP1; attribute vec3 aP2;
attribute vec3 aP3; attribute vec3 aP4; attribute vec3 aP5;
attribute vec4 aRand;

uniform float uTime;
uniform float uStage;      // 0..5, continuous, scrubbed by ScrollTrigger
uniform float uIntro;      // 0..1, particles assemble after the preloader
uniform float uSize;
uniform float uPixelRatio;
uniform float uVelocity;
uniform vec2  uMouse;      // pointer in NDC
uniform float uAspect;

varying float vAlpha;
varying float vMix;

vec3 shapeAt(float i){
  if(i < 0.5) return aP0;
  if(i < 1.5) return aP1;
  if(i < 2.5) return aP2;
  if(i < 3.5) return aP3;
  if(i < 4.5) return aP4;
  return aP5;
}

void main(){
  float s  = clamp(uStage, 0.0, 5.0);
  float i0 = floor(s);
  // hold each shape for a while, then morph; each particle starts at a slightly different moment
  float f  = smoothstep(0.05 + aRand.x * 0.25, 0.7 + aRand.x * 0.25, fract(s));
  if(s >= 5.0){ i0 = 5.0; f = 0.0; }
  vec3 pos = mix(shapeAt(i0), shapeAt(min(i0 + 1.0, 5.0)), f);

  // explode mid-morph along a random direction, then reassemble
  float burst = sin(f * 3.14159) ;
  vec3 dir = normalize(aRand.yzw * 2.0 - 1.0 + 0.0001);
  pos += dir * burst * (0.6 + aRand.x * 1.6);

  // living surface: slow noise drift
  float n = snoise(pos * 0.55 + uTime * 0.12);
  pos += dir * n * (0.06 + 0.25 * burst);

  // intro: fly in from a wide scatter
  float intro = smoothstep(aRand.x * 0.45, 0.55 + aRand.x * 0.45, uIntro);
  pos = mix(dir * (7.0 + aRand.y * 6.0), pos, intro);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // pointer repulsion in screen space
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
  float push = 1.0 - smoothstep(0.0, 0.32, length(d));
  mv.xy += normalize(d + 0.0001) * push * 0.45;

  gl_Position = projectionMatrix * mv;
  float size = uSize * (0.55 + aRand.y * 0.9) * (1.0 + push * 0.8 + abs(uVelocity) * 0.01);
  gl_PointSize = size * uPixelRatio / -mv.z;

  vAlpha = (0.55 + 0.45 * aRand.z) * intro;
  vMix = step(0.84, aRand.w) + push * 0.6;
}
`

export const particlesFragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying float vAlpha;
varying float vMix;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if(d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d);
  vec3 col = mix(uColorA, uColorB, clamp(vMix, 0.0, 1.0));
  gl_FragColor = vec4(col, a * vAlpha * uOpacity);
}
`

export const bgVertex = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position.xy, 0.999, 1.0); // full-screen quad, behind everything
}
`

export const bgFragment = /* glsl */ `
${noise3}
uniform float uTime;
uniform float uStage;
uniform vec2  uMouse;
uniform vec2  uRes;
uniform vec3  uBase;
uniform vec3  uColorA;
uniform vec3  uColorB;
uniform float uIntensity;
varying vec2 vUv;

void main(){
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);

  // two soft gradient blobs that drift with time, pointer and scroll
  vec2 ca = vec2(0.55 - 0.25 * sin(uStage * 1.1), 0.1 + 0.15 * cos(uStage * 0.7)) + uMouse * 0.06;
  vec2 cb = vec2(-0.6 + 0.2 * cos(uStage * 0.9), -0.25 + 0.1 * sin(uStage)) - uMouse * 0.04;
  float wob = snoise(vec3(p * 1.4, uTime * 0.06)) * 0.18;
  float ba = smoothstep(0.75, 0.0, length(p - ca) + wob);
  float bb = smoothstep(0.7, 0.0, length(p - cb) - wob);

  vec3 col = uBase;
  col += uColorA * ba * 0.16 * uIntensity;
  col += uColorB * bb * 0.11 * uIntensity;

  // HUD grid, fading toward the edges
  vec2 g = abs(fract(uv * uRes / 64.0) - 0.5);
  float line = 1.0 - smoothstep(0.0, 0.03, min(g.x, g.y));
  col += uColorA * line * 0.022 * uIntensity * (1.0 - length(p));

  // film grain and vignette
  float grain = fract(sin(dot(uv * uRes + uTime, vec2(12.9898, 78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.025;
  col *= mix(1.0, 1.0 - smoothstep(0.4, 1.2, length(p)), 0.6 * uIntensity);

  gl_FragColor = vec4(col, 1.0);
}
`
