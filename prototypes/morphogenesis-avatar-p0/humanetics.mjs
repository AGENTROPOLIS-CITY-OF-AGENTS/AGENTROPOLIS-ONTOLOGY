const parts=[
  {
    "id": "head",
    "owner": "CONNECTOME",
    "meaning": "Cognition and salience routing",
    "color": "obsidian",
    "center": [
      0,
      1.66,
      0
    ],
    "radii": [
      0.27,
      0.33,
      0.23
    ]
  },
  {
    "id": "brain",
    "owner": "CONNECTOME / HERMES",
    "meaning": "Bounded routing and reasoning, not consciousness",
    "color": "cyan",
    "center": [
      0,
      1.78,
      0.08
    ],
    "radii": [
      0.21,
      0.17,
      0.19
    ]
  },
  {
    "id": "pituitary",
    "owner": "Regulatory policy",
    "meaning": "Proposed endocrine timing and resource regulation",
    "color": "lime",
    "center": [
      0,
      1.57,
      0.24
    ],
    "radii": [
      0.047,
      0.045,
      0.045
    ]
  },
  {
    "id": "mouth",
    "owner": "ATG / ATRALITH",
    "meaning": "Semantic expression and dialects, not authority",
    "color": "cyan",
    "center": [
      0,
      1.49,
      0.21
    ],
    "radii": [
      0.11,
      0.035,
      0.035
    ]
  },
  {
    "id": "neck",
    "owner": "ONTOLOGY54",
    "meaning": "Structural relationships",
    "color": "obsidian",
    "center": [
      0,
      1.29,
      0
    ],
    "radii": [
      0.12,
      0.16,
      0.12
    ]
  },
  {
    "id": "torso",
    "owner": "ONTOLOGY54 / ATG / Registry",
    "meaning": "Organism scaffold and inherited blueprint",
    "color": "obsidian",
    "center": [
      0,
      0.83,
      0
    ],
    "radii": [
      0.43,
      0.53,
      0.23
    ]
  },
  {
    "id": "pelvis",
    "owner": "MORPH54",
    "meaning": "Developmental morphology",
    "color": "obsidian",
    "center": [
      0,
      0.24,
      0
    ],
    "radii": [
      0.43,
      0.28,
      0.25
    ]
  },
  {
    "id": "spine",
    "owner": "ONTOLOGY54",
    "meaning": "Constitutional constraints; no permission inheritance",
    "color": "cyan",
    "center": [
      0,
      0.81,
      0.25
    ],
    "radii": [
      0.045,
      0.58,
      0.04
    ]
  },
  {
    "id": "heart",
    "owner": "PAYRAIL / Work Exchange",
    "meaning": "Circulation of resources; no financial execution",
    "color": "red",
    "center": [
      -0.09,
      0.99,
      0.25
    ],
    "radii": [
      0.13,
      0.15,
      0.07
    ]
  },
  {
    "id": "lung_left",
    "owner": "API / MCP / Network gates",
    "meaning": "Scoped ingress and egress",
    "color": "cyan",
    "center": [
      -0.21,
      0.85,
      0.21
    ],
    "radii": [
      0.11,
      0.21,
      0.07
    ]
  },
  {
    "id": "lung_right",
    "owner": "API / MCP / Network gates",
    "meaning": "Scoped ingress and egress",
    "color": "cyan",
    "center": [
      0.21,
      0.85,
      0.21
    ],
    "radii": [
      0.11,
      0.21,
      0.07
    ]
  },
  {
    "id": "mammary_left",
    "owner": "Nurture / resource support",
    "meaning": "Proposed bounded post-admission support",
    "color": "red",
    "center": [
      -0.24,
      1.04,
      0.24
    ],
    "radii": [
      0.16,
      0.13,
      0.08
    ]
  },
  {
    "id": "mammary_right",
    "owner": "Nurture / resource support",
    "meaning": "Proposed bounded post-admission support",
    "color": "red",
    "center": [
      0.24,
      1.04,
      0.24
    ],
    "radii": [
      0.16,
      0.13,
      0.08
    ]
  },
  {
    "id": "metabolism",
    "owner": "DM54 / COMPUTE54",
    "meaning": "Resource budgets and homeostasis",
    "color": "lime",
    "center": [
      0,
      0.65,
      0.25
    ],
    "radii": [
      0.19,
      0.12,
      0.07
    ]
  },
  {
    "id": "uterus",
    "owner": "MORPH54 / isolated development",
    "meaning": "Protected candidate development; no real entity creation",
    "color": "red",
    "center": [
      0,
      0.32,
      0.28
    ],
    "radii": [
      0.17,
      0.16,
      0.1
    ]
  },
  {
    "id": "endometrium",
    "owner": "Adaptive developmental substrate",
    "meaning": "Proposed bounded growth environment",
    "color": "lime",
    "center": [
      0,
      0.34,
      0.37
    ],
    "radii": [
      0.105,
      0.1,
      0.035
    ]
  },
  {
    "id": "ovary_left",
    "owner": "ENTITY54 candidate seed formation",
    "meaning": "Proposed lineage seed; not identity issuance",
    "color": "red",
    "center": [
      -0.32,
      0.36,
      0.26
    ],
    "radii": [
      0.1,
      0.07,
      0.065
    ]
  },
  {
    "id": "ovary_right",
    "owner": "ENTITY54 candidate seed formation",
    "meaning": "Proposed lineage seed; not identity issuance",
    "color": "red",
    "center": [
      0.32,
      0.36,
      0.26
    ],
    "radii": [
      0.1,
      0.07,
      0.065
    ]
  },
  {
    "id": "tube_left",
    "owner": "ATG / governed integration",
    "meaning": "Proposed approved inputs; no compulsory external provider",
    "color": "red",
    "center": [
      -0.19,
      0.46,
      0.28
    ],
    "radii": [
      0.16,
      0.035,
      0.045
    ]
  },
  {
    "id": "tube_right",
    "owner": "ATG / governed integration",
    "meaning": "Proposed approved inputs; no compulsory external provider",
    "color": "red",
    "center": [
      0.19,
      0.46,
      0.28
    ],
    "radii": [
      0.16,
      0.035,
      0.045
    ]
  },
  {
    "id": "cervix",
    "owner": "54-T / VERITY / APEX54",
    "meaning": "Independent validation and release boundary",
    "color": "lime",
    "center": [
      0,
      0.14,
      0.29
    ],
    "radii": [
      0.055,
      0.07,
      0.05
    ]
  },
  {
    "id": "birth_canal",
    "owner": "DOCKING / ENTITY54 admission",
    "meaning": "Proposed admission interface; never automatic deployment",
    "color": "cyan",
    "center": [
      0,
      0.035,
      0.26
    ],
    "radii": [
      0.055,
      0.1,
      0.04
    ]
  },
  {
    "id": "placental_interface",
    "owner": "Resource exchange boundary",
    "meaning": "Temporary gestation-only metaphor; bounded resource exchange",
    "color": "lime",
    "center": [
      0,
      0.39,
      0.41
    ],
    "radii": [
      0.07,
      0.055,
      0.025
    ]
  },
  {
    "id": "umbilical_interface",
    "owner": "Resource exchange / lineage reference",
    "meaning": "Temporary gestation-only metaphor, no credential inheritance",
    "color": "cyan",
    "center": [
      0,
      0.3,
      0.43
    ],
    "radii": [
      0.025,
      0.075,
      0.025
    ]
  },
  {
    "id": "left_upper_arm",
    "owner": "AGENT-ENTITY specialization",
    "meaning": "Embodied capabilities",
    "color": "obsidian",
    "center": [
      -0.54,
      0.83,
      0
    ],
    "radii": [
      0.125,
      0.32,
      0.13
    ]
  },
  {
    "id": "right_upper_arm",
    "owner": "AGENT-ENTITY specialization",
    "meaning": "Embodied capabilities",
    "color": "obsidian",
    "center": [
      0.54,
      0.83,
      0
    ],
    "radii": [
      0.125,
      0.32,
      0.13
    ]
  },
  {
    "id": "left_forearm",
    "owner": "AGENT-ENTITY specialization",
    "meaning": "Embodied capabilities",
    "color": "obsidian",
    "center": [
      -0.68,
      0.32,
      0
    ],
    "radii": [
      0.11,
      0.25,
      0.11
    ]
  },
  {
    "id": "right_forearm",
    "owner": "AGENT-ENTITY specialization",
    "meaning": "Embodied capabilities",
    "color": "obsidian",
    "center": [
      0.68,
      0.32,
      0
    ],
    "radii": [
      0.11,
      0.25,
      0.11
    ]
  },
  {
    "id": "left_hand",
    "owner": "Approved adapters",
    "meaning": "Bounded interaction",
    "color": "cyan",
    "center": [
      -0.7,
      0.035,
      0
    ],
    "radii": [
      0.1,
      0.12,
      0.065
    ]
  },
  {
    "id": "right_hand",
    "owner": "Approved adapters",
    "meaning": "Bounded interaction",
    "color": "cyan",
    "center": [
      0.7,
      0.035,
      0
    ],
    "radii": [
      0.1,
      0.12,
      0.065
    ]
  },
  {
    "id": "left_thigh",
    "owner": "MORPH54",
    "meaning": "Structural growth",
    "color": "obsidian",
    "center": [
      -0.22,
      -0.25,
      0
    ],
    "radii": [
      0.18,
      0.42,
      0.18
    ]
  },
  {
    "id": "right_thigh",
    "owner": "MORPH54",
    "meaning": "Structural growth",
    "color": "obsidian",
    "center": [
      0.22,
      -0.25,
      0
    ],
    "radii": [
      0.18,
      0.42,
      0.18
    ]
  },
  {
    "id": "left_shin",
    "owner": "MORPH54",
    "meaning": "Structural growth",
    "color": "obsidian",
    "center": [
      -0.23,
      -0.91,
      0
    ],
    "radii": [
      0.125,
      0.35,
      0.12
    ]
  },
  {
    "id": "right_shin",
    "owner": "MORPH54",
    "meaning": "Structural growth",
    "color": "obsidian",
    "center": [
      0.23,
      -0.91,
      0
    ],
    "radii": [
      0.125,
      0.35,
      0.12
    ]
  },
  {
    "id": "left_foot",
    "owner": "WORLD / PARALLAX",
    "meaning": "Spatial representation",
    "color": "obsidian",
    "center": [
      -0.23,
      -1.25,
      0.09
    ],
    "radii": [
      0.15,
      0.085,
      0.22
    ]
  },
  {
    "id": "right_foot",
    "owner": "WORLD / PARALLAX",
    "meaning": "Spatial representation",
    "color": "obsidian",
    "center": [
      0.23,
      -1.25,
      0.09
    ],
    "radii": [
      0.15,
      0.085,
      0.22
    ]
  },
  {
    "id": "immune_left",
    "owner": "54-T / AEGIS",
    "meaning": "Protective containment",
    "color": "red",
    "center": [
      -0.48,
      1.07,
      0.06
    ],
    "radii": [
      0.09,
      0.09,
      0.09
    ]
  },
  {
    "id": "immune_right",
    "owner": "54-T / AEGIS",
    "meaning": "Protective containment",
    "color": "red",
    "center": [
      0.48,
      1.07,
      0.06
    ],
    "radii": [
      0.09,
      0.09,
      0.09
    ]
  },
  {
    "id": "crown_left",
    "owner": "WikiVault / memory",
    "meaning": "Ancestral evidence, not inherited credentials",
    "color": "cyan",
    "center": [
      -0.19,
      1.94,
      0
    ],
    "radii": [
      0.15,
      0.12,
      0.15
    ]
  },
  {
    "id": "crown_right",
    "owner": "WikiVault / memory",
    "meaning": "Ancestral evidence, not inherited credentials",
    "color": "cyan",
    "center": [
      0.19,
      1.94,
      0
    ],
    "radii": [
      0.15,
      0.12,
      0.15
    ]
  }
];
const palette={"obsidian":[0.11,0.16,0.22],"cyan":[0.05,0.88,1],"red":[0.95,0.1,0.23],"lime":[0.68,0.95,0.22]};
const stages=["GENESIS","GESTATION","DIFFERENTIATION","BIRTH_CANDIDATE","MATURATION","GENERATION_PROPOSAL","REGENERATION"];
function project(stage,budget=100){if(!Number.isInteger(stage)||stage<0||stage>6||!Number.isFinite(budget)||budget<0||budget>100)throw Error("invalid synthetic state");return Object.freeze({stage:stages[stage],stageIndex:stage,budget,simulation:true,authority:"NONE",identityIssued:false,permissions:[],executionEnabled:false,parts:parts.map(p=>({...p,active:!["placental_interface","umbilical_interface"].includes(p.id)||stage===1||stage===2,growth:Math.min(1,.23+stage*.15),intensity:p.id==="metabolism"?budget/100:1}))});}
function mesh(p){let pos=[],norm=[],idx=[];const n=14,m=20;for(let i=0;i<=n;i++){let a=i*Math.PI/n;for(let j=0;j<=m;j++){let b=j*2*Math.PI/m,u=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];pos.push(...u.map((v,k)=>v*p.radii[k]));let q=u.map((v,k)=>v/p.radii[k]),l=Math.hypot(...q);norm.push(...q.map(v=>v/l));}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;idx.push(a,a+1,b,b,a+1,b+1);}return {pos,norm,idx};}
function exportGLB(state){if(!state||state.authority!=="NONE"||state.simulation!==true||state.identityIssued||state.executionEnabled)throw Error("not a bounded exhibit");const chunks=[],views=[],accessors=[],meshes=[],nodes=[],materials=[];let offset=0;function append(arr,type,kind,target){const v=type===5126?new Float32Array(arr):new Uint16Array(arr);const bytes=new Uint8Array(v.buffer),pad=(4-bytes.length%4)%4;const vi=views.length;views.push({buffer:0,byteOffset:offset,byteLength:bytes.length,target});chunks.push(bytes,new Uint8Array(pad));offset+=bytes.length+pad;const a={bufferView:vi,componentType:type,count:arr.length/(kind==="VEC3"?3:1),type:kind};if(kind==="VEC3"&&target===34962){a.min=[0,1,2].map(k=>Math.min(...arr.filter((_,i)=>i%3===k)));a.max=[0,1,2].map(k=>Math.max(...arr.filter((_,i)=>i%3===k)));}accessors.push(a);return accessors.length-1;}for(const p of state.parts.filter(x=>x.active)){let g=mesh(p);const mat=materials.length;materials.push({name:p.color,pbrMetallicRoughness:{baseColorFactor:[...palette[p.color],1],metallicFactor:.25,roughnessFactor:.5},doubleSided:true});let mi=meshes.length;meshes.push({name:p.id,primitives:[{attributes:{POSITION:append(g.pos,5126,"VEC3",34962),NORMAL:append(g.norm,5126,"VEC3",34962)},indices:append(g.idx,5123,"SCALAR",34963),material:mat}]});nodes.push({name:p.id,mesh:mi,translation:p.center,scale:[p.growth,p.growth,p.growth],extras:{ontologyOwner:p.owner,interpretation:p.meaning,simulation:true,authority:"NONE"}});}const json=JSON.stringify({asset:{version:"2.0",generator:"AGENTROPOLIS HUMANETICS exhibit P0",extras:{classification:"UNRIGGED_ANATOMICAL_EXHIBIT",authority:"NONE"}},scene:0,scenes:[{nodes:nodes.map((_,i)=>i)}],nodes,meshes,materials,accessors,bufferViews:views,buffers:[{byteLength:offset}]});const jlen=(json.length+3)&~3,binlen=offset,total=28+jlen+binlen,bytes=new Uint8Array(total),d=new DataView(bytes.buffer);d.setUint32(0,0x46546c67,true);d.setUint32(4,2,true);d.setUint32(8,total,true);d.setUint32(12,jlen,true);d.setUint32(16,0x4e4f534a,true);bytes.fill(32,20,20+jlen);for(let i=0;i<json.length;i++){if(json.charCodeAt(i)>127)throw Error("non ASCII metadata");bytes[20+i]=json.charCodeAt(i);}d.setUint32(20+jlen,binlen,true);d.setUint32(24+jlen,0x004e4942,true);let at=28+jlen;for(const c of chunks){bytes.set(c,at);at+=c.length;}return bytes;}
export {parts,palette,stages,project,mesh,exportGLB};
