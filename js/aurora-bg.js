(()=>{const c=document.createElement('canvas');c.id='aurora-bg';document.body.prepend(c);
const gl=c.getContext('webgl');if(!gl)return;
const vs=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const fs=`precision highp float;uniform vec2 r;uniform float t;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv;p.x*=r.x/r.y;
vec3 col=vec3(.031,.027,.051);
float bands=0.;
for(int i=0;i<3;i++){float fi=float(i);
 float wave=noise(vec2(p.x*1.4+t*.03+fi*7.,t*.015+fi*3.));
 float center=.78-fi*.16+ (wave-.5)*.22;
 float d=abs(uv.y-center);
 bands+=exp(-d*d*22.)*(.55-fi*.13);}
vec3 aurora=mix(vec3(.35,.22,.85),vec3(.72,.48,1.),uv.x);
aurora=mix(aurora,vec3(.95,.42,.72),smoothstep(.65,1.,uv.x)*.35);
col+=aurora*bands*.15;
float stars=step(.9985,hash(floor(gl_FragCoord.xy/2.)));
col+=stars*.35;
float vig=smoothstep(1.25,.35,length(uv-vec2(.5,.45)));
col*=mix(.72,1.,vig);
gl_FragColor=vec4(col,1.);}`;
function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const uR=gl.getUniformLocation(pr,'r'),uT=gl.getUniformLocation(pr,'t');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Step 6: mobile (<=820px) renders at 0.35 scale and caps at ~30fps; desktop keeps 0.6 scale at full refresh rate. The loop pauses while the tab is hidden. */
const mobile=matchMedia('(max-width:820px)');
let raf=0,last=-1e9;
function draw(ms){gl.uniform2f(uR,c.width,c.height);gl.uniform1f(uT,reduced?8:ms*.001);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function size(){const s=mobile.matches?.35:.6;c.width=innerWidth*s;c.height=innerHeight*s;gl.viewport(0,0,c.width,c.height);if(reduced&&!raf&&!document.hidden)draw(0)}
size();addEventListener('resize',size);if(mobile.addEventListener)mobile.addEventListener('change',size);
function frame(ms){
  raf=0;
  if(document.hidden)return;
  if(reduced){draw(ms);return}
  if(mobile.matches&&ms-last<1000/30-1){raf=requestAnimationFrame(frame);return}
  last=ms;draw(ms);raf=requestAnimationFrame(frame);
}
function start(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;return}
  last=-1e9;
  if(reduced){draw(performance.now())}else start();
});
start();})();