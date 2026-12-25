// The light. Every material in the game is built from the pieces in HEAD, so sun, sky, fog, shadows and lamps match everywhere.
import * as THREE from 'three';
export const LAMPS = 10;
export const U = Object.fromEntries(Object.entries({
  uCam: new THREE.Vector3(), uSun: new THREE.Vector3(0, 1, 0), uSunC: new THREE.Color(3, 2.8, 2.4), uSkyT: new THREE.Color(.25, .45, .85), uSkyH: new THREE.Color(.7, .8, .95), uGnd: new THREE.Color(.2, .2, .15), uFog: new THREE.Vector4(.0004, 120, .5, 1), uFogC: new THREE.Color(.6, .75, .95), uFogS: new THREE.Color(1, .8, .5),
  uTime: 0, uWet: 0, uNight: 0, uRain: 0, uSnow: 0, uCan: 0, uWave: .5, uGrassC: new THREE.Color(1, 1, 1), tSky: null, tCol: null, tNrm: null, tN: null, tW: null, tH: null, tLand: null, tReg: null, tShade: null, tS: null, uS0: new THREE.Matrix4(), uS1: new THREE.Matrix4(), tPrev: null, uPVP: new THREE.Matrix4(), tFoam: null, uFoam: new THREE.Vector3(0, 0, 1),
  uLp: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -999, 0, 1)), uLc: Array.from({ length: LAMPS }, () => new THREE.Vector3()), uHp: new THREE.Vector4(0, -999, 0, 0), uHd: new THREE.Vector3(0, 0, 1) }).map(([k, value]) => [k, { value }]));
export const HEAD = /* glsl */`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform vec3 uCam,uSun,uSunC,uSkyT,uSkyH,uGnd,uFogC,uFogS,uGrassC,uHd,uFoam; uniform vec4 uFog,uHp; uniform float uTime,uWet,uNight,uRain,uSnow,uCan,uWave; uniform samplerCube tSky; uniform sampler2DArray tCol,tNrm; uniform sampler2D tN,tW,tLand,tReg,tShade,tPrev,tFoam; uniform highp sampler2D tH; uniform highp sampler2DShadow tS; uniform mat4 uS0,uS1,uPVP; uniform vec4 uLp[${LAMPS}]; uniform vec3 uLc[${LAMPS}];
const float PI=3.14159265; float sq(float x){ return x*x; } float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } vec2 hash2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec2 landUV(vec2 p){ return (p+2560.)/5120.*(1024./1025.)+.5/1025.; }
float landH(vec2 p){ vec2 g=clamp((p+2560.)/5.,vec2(0.),vec2(1023.99)); ivec2 i=ivec2(g); vec2 f=fract(g); float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r; return f.x+f.y<1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y); }
float roadD(vec2 p){ return texture(tLand,landUV(p)).b*64.-10.; }`;
export const LIT = /* glsl */`
float shadow(vec3 p,vec3 n){ float far=texture(tShade,landUV(p.xz)).r; if(abs(p.x)>2550.||abs(p.z)>2550.||p.y>620.) far=1.; vec3 q=p+n*.06; vec4 a=uS0*vec4(q,1.); vec3 c=a.xyz; float o=0.; vec2 e=abs(c.xy*2.-1.); float m=max(e.x,e.y); if(m>.97||c.z>1.){ q=p+n*.35; c=(uS1*vec4(q,1.)).xyz; e=abs(c.xy*2.-1.); m=max(e.x,e.y); if(m>.98||c.z>1.) return far; o=.5; c.z-=.0006; } else c.z-=.0004; c.x=c.x*.5+o; vec2 t=vec2(1./float(SHAD*2),1./float(SHAD)); float s=0.; float r=hash(gl_FragCoord.xy+fract(uTime)*17.)*6.283; vec2 d=vec2(cos(r),sin(r))*t*1.35; s=texture(tS,vec3(c.xy+d,c.z))+texture(tS,vec3(c.xy-d,c.z))+texture(tS,vec3(c.xy+vec2(-d.y*.5,d.x*2.),c.z))+texture(tS,vec3(c.xy-vec2(-d.y*.5,d.x*2.),c.z)); s*=.25; if(o>0.) s=mix(s,1.,smoothstep(.8,.98,m)); return min(s,far); }
vec3 skyAt(vec3 d,float r){ vec3 c=textureLod(tSky,d,r*6.5).rgb; float h=uCan*.55+.02; vec3 g=mix(uGnd*.8,uFogC*.35,uCan); return mix(g*(1.-.6*uCan),c,smoothstep(h-.10-r*.5,h+.05+r*.5,d.y+(texture(tN,vec2(atan(d.x,d.z)*.6,.3)).r-.5)*.5*uCan)); }
vec3 amb(vec3 n){ float u=n.y*.5+.5; return mix(uGnd,mix(uSkyH,uSkyT,smoothstep(.45,1.,u)),smoothstep(0.,.75,u)); }
float ggx(float nh,float a){ float d=(nh*a*a-nh)*nh+1.; return a*a/(PI*d*d+1e-6); }
vec3 spec(vec3 n,vec3 V,vec3 L,vec3 f0,float r){ vec3 H=normalize(L+V); float nl=max(dot(n,L),0.),nv=max(dot(n,V),.02),nh=max(dot(n,H),0.),a=max(r*r,.004); float k=(r+1.)*(r+1.)/8.; float g=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.); return (f0+(1.-f0)*pow(1.-max(dot(H,V),0.),5.))*min(ggx(nh,a),900.)*g*nl; }
vec3 envF(vec3 f0,float r,float nv){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; vec2 ab=vec2(-1.04,1.04)*a+q.zw; return f0*ab.x+ab.y; }
vec3 lamps(vec3 p,vec3 n,vec3 V,vec3 dif,vec3 f0,float r,float tr){ vec3 o=vec3(0.); if(uNight<.02) return o; for(int i=0;i<${LAMPS};i++){ vec3 d=uLp[i].xyz-p; float l2=dot(d,d),R=uLp[i].w; if(l2>R*R) continue; float l=sqrt(l2); d/=l; float a=sq(max(0.,1.-l2/(R*R)))/(l2+4.); vec3 c=uLc[i]*a; o+=c*(dif*mix(max(dot(n,d),0.),.4,tr)/PI+(r<.9?min(spec(n,V,d,f0,max(r,.12)),vec3(30.)):vec3(0.))); }
 if(uHp.w>0.){ vec3 d=uHp.xyz-p; float l2=dot(d,d); d/=sqrt(l2); float c=dot(-d,uHd); if(c>.7){ float a=smoothstep(.80,.97,c)*uHp.w/(l2*.35+25.); o+=vec3(1.,.95,.85)*a*(dif*mix(max(dot(n,d),0.),.5,tr)/PI+min(spec(n,V,d,f0,max(r,.15)),vec3(20.))); } } return o; }
/* tr: how much light passes through (leaves).  ao: how open the point is to the sky */
vec3 lit(vec3 p,vec3 n,vec3 V,vec3 dif,vec3 f0,float r,float ao,float tr,out float sh){ float nl=dot(n,uSun); sh=(nl>0.||tr>0.)?shadow(p,n):0.; vec3 c=dif/PI*uSunC*sh*(max(nl,0.)*(1.-tr*.35)+tr*.55*sq(max(dot(-V,uSun),0.))+tr*.28); c+=dif*amb(n)*ao; if(r<.95){ c+=uSunC*sh*min(spec(n,V,uSun,f0,max(r,.05)),vec3(60.)); vec3 R=reflect(-V,n); c+=skyAt(R,r)*envF(f0,r,max(dot(n,V),0.))*ao; } return c+lamps(p,n,V,dif,f0,r,tr); }
float fogT(vec3 a,vec3 v,float t){ float k=uFog.y, y0=max(a.y,0.), dy=v.y*t; float e=exp(-y0/k); float q=abs(dy)>.01?(1.-exp(-dy/k))/(dy/k):1.; return exp(-uFog.x*t*e*clamp(q,0.,40.)); }
vec3 fogged(vec3 c,vec3 p){ vec3 v=p-uCam; float t=length(v); v/=t; float T=fogT(uCam,v,t); T=max(T,1.-uFog.w); float m=max(dot(v,uSun),0.); vec3 f=mix(uFogC,uFogS,min(1.,uFog.z*(pow(m,4.)*.5+pow(m,30.)*.5))); return c*T+f*(1.-T); }
vec3 nmap(vec3 n,vec3 t,vec3 T){ vec3 B=normalize(cross(n,T)); T=cross(B,n); return normalize(T*t.x+B*t.y+n*t.z); }
/* wet ground looks into last frame's picture for its mirror image */
vec4 mirror(vec3 p,vec3 R){ float st=.5+length(p-uCam)*.05,t=st*(.35+hash(gl_FragCoord.xy+uTime)); for(int i=0;i<12;i++){ vec4 c=uPVP*vec4(p+R*t,1.); if(c.w<.1) break; vec2 u=c.xy/c.w*.5+.5; if(u.x<0.||u.x>1.||u.y<0.||u.y>1.) break; float d=texture(tPrev,u).a; float q=c.w-d; if(q>0.&&q<st*1.8+c.w*.04){ vec2 e=smoothstep(vec2(0.),vec2(.1),u)*smoothstep(vec2(0.),vec2(.1),1.-u); return vec4(min(texture(tPrev,u).rgb,vec3(12.)),e.x*e.y); } t+=st; st*=1.32; } return vec4(0.); }
float puddle(vec2 p){ float a=texture(tN,p*.021).r*.65+texture(tN,p*.073).g*.35; return smoothstep(.60-.16*uWet,.66-.13*uWet,a)*step(.02,uWet); }
vec2 ripple(vec2 p){ vec2 o=vec2(0.); if(uRain<.01) return o; for(int i=0;i<2;i++){ vec2 q=p*(1.6+float(i)*.9)+float(i)*7.3,c=floor(q),f=fract(q)-.5; vec2 h=hash2(c+float(i)*31.); float t=fract(uTime*1.3+h.x); vec2 d=f-(h-.5)*.6; float l=length(d); o+=d/(l+.01)*sin(clamp((l-t*.5)*38.,-6.28,6.28))*(1.-t)*smoothstep(.09,.0,abs(l-t*.5)); } return o*uRain; }`;
export const Q = { shad: 1536 };
export function mat(vs, fs, o = {}) { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: HEAD + (o.lit === false ? '' : '') + vs, fragmentShader: HEAD + `\n#define SHAD ${Q.shad}\n` + LIT + 'layout(location=0) out highp vec4 pc;\n' + fs, uniforms: { ...U, ...(o.u || {}) }, defines: o.d || {}, side: o.side ?? THREE.FrontSide, transparent: !!o.blend, depthWrite: o.write ?? !o.blend }); if (o.a2c) m.alphaToCoverage = true; if (o.off) { m.polygonOffset = true; m.polygonOffsetFactor = o.off[0]; m.polygonOffsetUnits = o.off[1]; }
  if (o.blend) { m.blending = THREE.CustomBlending; m.blendSrc = o.add ? THREE.OneFactor : THREE.SrcAlphaFactor; m.blendDst = o.add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; } return m; }
// depth only, for the shadow picture
export const caster = (vs, cut = '', o = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: HEAD + vs, fragmentShader: HEAD + `out highp vec4 pc; ${cut}`, uniforms: { ...U, ...(o.u || {}) }, side: THREE.DoubleSide, defines: { CASTER: 1, ...(o.d || {}) } });
export const VOID = 'void main(){ pc=vec4(1.); }';
// Simple solid things: colour, roughness, metal and glow are stored in the points themselves
export const SOLID_V = /* glsl */`in vec4 aM; in vec3 aC; out vec3 vP,vN,vC; out vec4 vM; 
#ifdef INST
in vec4 iA; in vec4 iB; 
#endif
void main(){ vec3 p=position,n=normal; vC=aC; vM=aM;
#ifdef INST
 float c=cos(iA.w),s=sin(iA.w); p*=iB.x; p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); if(aM.w<-.5) vC=vC*iB.yzw; vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#else
 vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*w;
#endif
}`;
export const SOLID_F = /* glsl */`in vec3 vP,vN,vC; in vec4 vM; uniform float uMask; void main(){ vec3 n=normalize(vN),V=normalize(uCam-vP); if(dot(n,V)<0.&&!gl_FrontFacing) n=-n; float r=vM.x,m=vM.y,sh; vec3 a=vC; float g=texture(tN,vP.xz*.21+vP.y*.17).r; if(uMask>.5){ a*=.82+.36*g; } r=mix(r,r*.45,uWet*smoothstep(.2,.9,n.y)); vec3 c=lit(vP,n,V,a*(1.-m),mix(vec3(.04),a,m),r,1.,0.,sh)+a*max(vM.z,0.)*(vM.w>.5?mix(.12,1.,uNight):1.); pc=vec4(fogged(c,vP),uMask); }`;
export const solid = (o = {}) => mat(SOLID_V, SOLID_F, { ...o, u: { uMask: { value: o.vehicle ? 0 : 1 } } });
