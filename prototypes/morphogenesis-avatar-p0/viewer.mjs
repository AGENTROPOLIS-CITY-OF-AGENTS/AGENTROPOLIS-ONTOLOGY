import {parts,palette,stages,project,mesh,exportGLB} from './humanetics.mjs';
const $=s=>document.querySelector(s),c=$('canvas'),stage=$('#stage'),budget=$('#budget'),part=$('#part'),status=$('#status');
for(const [i,s] of stages.entries())stage.add(new Option(s,i));stage.value=2;
for(const p of parts)part.add(new Option(p.id.replaceAll('_',' '),p.id));
let angle=.25,tilt=.05,zoom=1,drag=null,play=false,raf=0,gl=c.getContext('webgl',{alpha:false,antialias:true});
function current(){return project(Number(stage.value),Number(budget.value))}
function inspect(){const s=current(),p=s.parts.find(x=>x.id===part.value);$('#info').textContent=p.owner+' | '+p.meaning+(p.active?'':' | inactive in this stage');status.textContent=s.stage+' · synthetic · authority NONE · budget '+s.budget+'%';}
let draw=()=>{};
if(gl){
try{
function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
const v=shader(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec3 n;uniform vec3 center;uniform vec3 color;uniform vec3 view;uniform vec2 aspect;uniform float growth;uniform float intensity;varying vec3 col;void main(){vec3 q=p*growth+center;float a=view.x,b=view.y;vec3 r=vec3(cos(a)*q.x+sin(a)*q.z,q.y,-sin(a)*q.x+cos(a)*q.z);r=vec3(r.x,cos(b)*r.y-sin(b)*r.z,sin(b)*r.y+cos(b)*r.z);vec3 nn=vec3(cos(a)*n.x+sin(a)*n.z,n.y,-sin(a)*n.x+cos(a)*n.z);float l=.45+.55*abs(dot(normalize(nn),normalize(vec3(.5,.8,1.))));col=color*l*intensity;gl_Position=vec4(r.x*view.z*aspect.x,(r.y-.33)*view.z*aspect.y,-r.z*.15,1.);}');
const f=shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}');const program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const loc=k=>gl.getUniformLocation(program,k),ap=gl.getAttribLocation(program,'p'),an=gl.getAttribLocation(program,'n');
function buffer(target,data){let b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);return b}
const geometry=new Map(parts.map(p=>{const m=mesh(p);return [p.id,{p:buffer(gl.ARRAY_BUFFER,new Float32Array(m.pos)),n:buffer(gl.ARRAY_BUFFER,new Float32Array(m.norm)),i:buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(m.idx)),count:m.idx.length}]}));
gl.enable(gl.DEPTH_TEST);gl.clearColor(.02,.035,.05,1);
draw=()=>{const d=Math.min(1.5,devicePixelRatio||1),w=Math.max(1,Math.round(c.clientWidth*d)),h=Math.max(1,Math.round(c.clientHeight*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3f(loc('view'),angle,tilt,.52*zoom);gl.uniform2f(loc('aspect'),Math.min(1,h/w),Math.min(1,w/h));for(const p of current().parts){if(!p.active)continue;const g=geometry.get(p.id);gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(ap);gl.bindBuffer(gl.ARRAY_BUFFER,g.n);gl.vertexAttribPointer(an,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(an);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.i);gl.uniform3fv(loc('center'),p.center);gl.uniform3fv(loc('color'),p.id===part.value?[1,.75,.3]:palette[p.color]);gl.uniform1f(loc('growth'),p.growth);gl.uniform1f(loc('intensity'),.35+.65*p.intensity);gl.drawElements(gl.TRIANGLES,g.count,gl.UNSIGNED_SHORT,0);}};
c.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!drag)return;angle+=(e.clientX-drag[0])*.012;tilt=Math.max(-.9,Math.min(.9,tilt+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];draw()});
for(const e of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(e,()=>drag=null);
c.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.65,Math.min(1.8,zoom-e.deltaY*.001));draw()},{passive:false});
c.addEventListener('webglcontextlost',e=>{e.preventDefault();play=false;cancelAnimationFrame(raf);$('#fallback').hidden=false;$('#fallback').textContent='WebGL context lost. Reload to restore; anatomy list and export remain available.';draw=()=>{}});
new ResizeObserver(()=>draw()).observe(c);
}catch(e){gl=null;$('#fallback').hidden=false;}}
else $('#fallback').hidden=false;
function update(){inspect();draw()}
for(const e of [stage,budget,part])e.addEventListener('input',update);
$('#reset').onclick=()=>{angle=.25;tilt=.05;zoom=1;update()};
$('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([exportGLB(current())],{type:'model/gltf-binary'}));const a=document.createElement('a');a.href=url;a.download='humanetics-exhibit.glb';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
function tick(t){if(!play)return;if(!last)last=t;if(t-last>=1300){stage.value=(Number(stage.value)+1)%stages.length;last=t;update()}if(!reduced){angle+=.003;draw()}raf=requestAnimationFrame(tick)}
$('#play').onclick=()=>{play=!play;$('#play').textContent=play?'Pause development':'Play development';if(play){last=0;raf=requestAnimationFrame(tick)}else cancelAnimationFrame(raf)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&play){play=false;cancelAnimationFrame(raf);$('#play').textContent='Play development'}});
update();
