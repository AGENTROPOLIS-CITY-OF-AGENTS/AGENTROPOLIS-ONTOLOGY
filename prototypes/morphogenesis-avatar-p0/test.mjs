import {parts,palette,stages,project,mesh,exportGLB} from './humanetics.mjs';
const tests=[];
function check(name,fn){try{if(!fn())throw Error("assertion false");tests.push({name,pass:true});}catch(e){tests.push({name,pass:false,error:String(e)})}}
check("40 unique anatomical components",()=>parts.length===40&&new Set(parts.map(p=>p.id)).size===40);
check("all lifecycle stages deny authority",()=>stages.every((_,i)=>{let s=project(i);return s.authority==="NONE"&&!s.identityIssued&&!s.executionEnabled&&!s.permissions.length}));
check("gestational structures only during gestation and differentiation",()=>stages.every((_,i)=>project(i).parts.find(p=>p.id==="placental_interface").active===(i===1||i===2)));
check("budget cannot exceed 100",()=>{try{project(0,101);return false}catch{return true}});
check("negative stage rejected",()=>{try{project(-1);return false}catch{return true}});
check("invalid budget NaN rejected",()=>{try{project(2,NaN);return false}catch{return true}});
check("resource reduction affects only interpretation",()=>project(2,0).parts.find(p=>p.id==="metabolism").intensity===0&&project(2,0).authority==="NONE");
check("mesh indices bounded",()=>parts.every(p=>{let m=mesh(p);return m.idx.every(i=>i>=0&&i<m.pos.length/3)&&m.pos.every(Number.isFinite)&&m.norm.every(Number.isFinite)}));
check("GLB binary header and JSON nodes",()=>{let b=exportGLB(project(2)),d=new DataView(b.buffer),n=d.getUint32(12,true),s=String.fromCharCode(...b.slice(20,20+n)),g=JSON.parse(s);return d.getUint32(0,true)===0x46546c67&&d.getUint32(4,true)===2&&d.getUint32(8,true)===b.length&&g.nodes.length===40&&g.nodes.every(p=>p.extras.authority==="NONE")&&g.buffers[0].byteLength===d.getUint32(20+n,true)});
check("GLB no gestational-only components after birth",()=>{let b=exportGLB(project(3)),d=new DataView(b.buffer),g=JSON.parse(String.fromCharCode(...b.slice(20,20+d.getUint32(12,true))));return g.nodes.length===38&&!g.nodes.some(p=>p.name==="placental_interface")});
check("GLB rejects authority escalation",()=>{try{exportGLB({...project(1),authority:"ROOT"});return false}catch{return true}});
check("GLB deterministic",()=>{let a=exportGLB(project(2)),b=exportGLB(project(2));return a.length===b.length&&a.every((v,i)=>v===b[i])});
console.log(JSON.stringify(tests,null,2));if(tests.some(t=>!t.pass))process.exitCode=1;
