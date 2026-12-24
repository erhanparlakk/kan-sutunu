// Modeller: hazır GLB paketleri + kodla kurulan küçük parçalar. Her model +z yönüne bakar.
const T = THREE;
const C = c => new T.Color(c);
const shade = (c, k) => { const o = C(c); return k < 0 ? o.lerp(C('#000'), -k) : o.lerp(C('#fff'), k); };
const G = {
  box:(x,y,z)=>new T.BoxGeometry(x,y,z), cyl:(a,b,h,n=6)=>new T.CylinderGeometry(a,b,h,n), cone:(r,h,n=5)=>new T.ConeGeometry(r,h,n),
  ico:(r,d=0)=>new T.IcosahedronGeometry(r,d), sph:(r,a=8,b=6)=>new T.SphereGeometry(r,a,b), oct:r=>new T.OctahedronGeometry(r), tor:(r,t,a=5,b=12)=>new T.TorusGeometry(r,t,a,b),
};
// [geo, renk, [x,y,z], [rx,ry,rz], [sx,sy,sz]]
function merge(parts) {
  const P = [], N = [], K = [], m = new T.Matrix4(), q = new T.Quaternion(), v = new T.Vector3(), nm = new T.Matrix3();
  for (const [geo, col, p=[0,0,0], r=[0,0,0], s=[1,1,1]] of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position, n = g.attributes.normal, c = C(col);
    q.setFromEuler(new T.Euler(...r)); m.compose(new T.Vector3(...p), q, new T.Vector3(...s)); nm.getNormalMatrix(m);
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, dy = g.boundingBox.max.y - y0 || 1;
    for (let i = 0; i < a.count; i++) {
      const k = .78 + .22 * (a.getY(i) - y0) / dy;
      v.fromBufferAttribute(a, i).applyMatrix4(m); P.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
      K.push(c.r*k, c.g*k, c.b*k);
    }
  }
  const o = new T.BufferGeometry();
  o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(K, 3));
  return o;
}

const uT={value:0};
const MAT = new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.75,metalness:.05});
const GLOW = new T.MeshBasicMaterial({vertexColors:true});
const cache = {};
const geo = (k, f) => cache[k] || (cache[k] = merge(f()));

// ---- İndirme ----
const ART={g:{},b:{},an:{},sz:{}};
const FILES={anim:671,knight:261,barbarian:243,mage:238,rogue:232,hooded:214,skwar:356,skmage:255,skrogue:320,skmin:307,weapon:635,village:2955,nature:1400,wolf:232,fox:226,stag:268,bull:247,bat:112,dragon:138,slime:100,spider:243,snake:127,wasp:249,trex:198,trice:185};
async function loadArt(on) {
  const L=new T.GLTFLoader(); L.register(p=>{ p.textureLoader=new T.TextureLoader(p.options.manager); return {name:'img'}; });
  const tot=Object.values(FILES).reduce((a,b)=>a+b)*1024, got={}; const tick=()=>on(Math.min(.99,Object.values(got).reduce((a,b)=>a+b,0)/tot));
  const one=async n=>{ for (let k=0;;k++) try { const r=await fetch('m/'+n+'.glb'); if (!r.ok) throw Error(n+' '+r.status); let buf; if (r.body&&r.body.getReader) { const rd=r.body.getReader(), cs=[]; let l=0; for (;;) { const {done,value}=await rd.read(); if (done) break; cs.push(value); l+=value.length; got[n]=l; tick(); } buf=new Uint8Array(l); let o=0; for (const c of cs) { buf.set(c,o); o+=c.length; } buf=buf.buffer; } else buf=await r.arrayBuffer(); got[n]=FILES[n]*1024; tick(); ART.g[n]=await L.parseAsync(buf,''); return; } catch(e) { if (k>1) throw e; await new Promise(r=>setTimeout(r,900)); } };
  const q=Object.keys(FILES); await Promise.all(Array.from({length:6},async()=>{ while (q.length) await one(q.shift()); }));
  ART.ground=await new T.TextureLoader().loadAsync('m/ground.webp'); Object.assign(ART.ground,{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,anisotropy:4}); ART.ground.needsUpdate=true;
  for (const b of ['weapon','village','nature']) ART.g[b].scene.traverse(o=>{ if (o.name[0]==='@'||/^@/.test(o.userData.name||'')) ART.b[(o.userData.name||o.name).slice(1)]=o; });
  for (const c of ART.g.anim.animations) { c.tracks=c.tracks.filter(t=>!t.name.endsWith('.scale')&&!/IK|control/.test(t.name)); ART.an[c.name]=c; const u=c.clone(); u.name=c.name+'_u'; u.tracks=u.tracks.filter(t=>/^(spine|chest|head|upperarm|lowerarm|wrist|hand)/.test(t.name)); ART.an[u.name]=u; }
  for (const n of Object.keys(FILES)) if (!['anim','weapon','village','nature'].includes(n)) prep(n);
}
// Bir düğümün altındaki parçaları tek tek geometriye pişirir. Dokusuz malzemeler köşe rengine döner.
const BAKED={};
function bake(name) {
  if (BAKED[name]) return BAKED[name]; const node=ART.b[name]; node.updateWorldMatrix(true,true); const inv=node.matrixWorld.clone().invert(), by=new Map(), v=new T.Vector3(), box=new T.Box3();
  node.traverse(o=>{ if (!o.isMesh) return; const m=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld), nm=new T.Matrix3().getNormalMatrix(m), {position:p,normal:n,uv:u}=o.geometry.attributes, map=o.material.map, key=map?o.material.name:'', e=by.get(key)||{P:[],N:[],U:[],K:[],I:[],map,name:o.material.name}; by.set(key,e); const b=e.P.length/3, c=map?C('#fff'):o.material.color;
    for (let i=0;i<p.count;i++) { v.fromBufferAttribute(p,i).applyMatrix4(m); box.expandByPoint(v); e.P.push(v.x,v.y,v.z); v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize(); e.N.push(v.x,v.y,v.z); e.U.push(u?u.getX(i):0,u?u.getY(i):0); e.K.push(c.r,c.g,c.b); }
    const ix=o.geometry.index; for (let i=0;i<ix.count;i++) e.I.push(b+ix.getX(i)); });
  const c=box.getCenter(new T.Vector3()), s=box.getSize(new T.Vector3()), parts=[...by.values()].map(e=>{ const leaf=/^Leaves_|^Flowers/.test(e.name), k=e.P.length/3; let y0=1e9,y1=-1e9; for (let i=0;i<k;i++) { y0=Math.min(y0,e.P[i*3+1]); y1=Math.max(y1,e.P[i*3+1]); }
    for (let i=0;i<k;i++) { e.P[i*3]-=c.x; e.P[i*3+1]-=box.min.y; e.P[i*3+2]-=c.z; }
    // Yapraklar küre gibi ışık alsın, içeriden ve alttan kararsın.
    if (leaf) for (let i=0;i<k;i++) { const h=(e.P[i*3+1]+box.min.y-y0)/(y1-y0||1), r=Math.min(1,Math.hypot(e.P[i*3]/s.x,e.P[i*3+2]/s.z)*2), a=.42+.5*h+.18*r; e.K[i*3]=e.K[i*3+1]=e.K[i*3+2]=a; v.set(e.P[i*3]/s.x*2,h*1.7-.45,e.P[i*3+2]/s.z*2).normalize(); e.N[i*3]=v.x; e.N[i*3+1]=v.y; e.N[i*3+2]=v.z; }
    else if (e.name==='Grass'||e.name==='Leaves') for (let i=0;i<k;i++) { const h=e.P[i*3+1]/s.y; e.K[i*3]=e.K[i*3+1]=e.K[i*3+2]=.35+.75*h; e.N[i*3]*=.3; e.N[i*3+1]=1; e.N[i*3+2]*=.3; }
    const g=new T.BufferGeometry(); for (const [n,a,z] of [['position',e.P,3],['normal',e.N,3],['uv',e.U,2],['color',e.K,3]]) g.setAttribute(n,new T.Float32BufferAttribute(a,z)); g.setIndex(e.I); g.computeBoundingSphere(); return {g,map:e.map,name:e.name,leaf:leaf||e.name==='Grass'||e.name==='Leaves'}; });
  return BAKED[name]={parts,s};
}
// Doğa malzemesi: tint rengi dokunun aydınlığını koruyarak boyar; yapraklar rüzgârda sallanır.
const nm={};
function natMat(p,tint,amt=1,gain=2.2,glow=0) {
  const k=(p.name||'flat')+(tint||'')+amt+gain+glow; if (nm[k]) return nm[k]; const m=new T.MeshLambertMaterial({vertexColors:true,map:p.map||null,side:p.leaf?T.DoubleSide:T.FrontSide,alphaTest:p.leaf?.5:0}); const sw=p.leaf;
  m.onBeforeCompile=s=>{ s.uniforms.uT=uT; s.uniforms.tn={value:tint?C(tint):C('#fff')}; s.uniforms.ta={value:tint?new T.Vector3(amt,gain,glow):new T.Vector3(0,1,glow)};
    s.vertexShader='uniform float uT;\n'+s.vertexShader; if (sw) s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat wy=max(0.,position.y)*.12; transformed.xz+=vec2(sin(uT*1.6+instanceMatrix[3].x*.35+position.y*.5),cos(uT*1.3+instanceMatrix[3].z*.35+position.x*.7))*min(.35,wy*wy+wy*.12);\n#endif');
    s.fragmentShader='uniform vec3 tn,ta;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat lu=dot(diffuseColor.rgb,vec3(.3,.55,.15))*ta.y; diffuseColor.rgb=mix(diffuseColor.rgb,tn*lu,ta.x);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*ta.z;'); if (sw) s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); };
  m.customProgramCacheKey=()=>'nat'+(sw?1:0); return nm[k]=m;
}
function still(name,o={}) { const g=new T.Group(); for (const p of bake(name).parts) { const m=new T.Mesh(p.g,natMat(p,o.tint,o.amt,o.gain,o.glow)); m.castShadow=!o.ns; m.receiveShadow=true; g.add(m); } return g; }

// ---- Canlı modeller ----
// KayKit gövdeleri tek iskelete indirilir; şapka, pelerin gibi kemiğe bağlı parçalar ayrı kalır.
const KAY=['knight','barbarian','mage','rogue','hooded','skwar','skmage','skrogue','skmin'];
function prep(n) {
  const g=ART.g[n], s=g.scene; s.traverse(o=>{ if (o.isMesh) { o.castShadow=true; o.receiveShadow=false; } });
  if (KAY.includes(n)) { const sk=[]; s.traverse(o=>{ if (o.isSkinnedMesh) sk.push(o); }); g.parts=sk.map(o=>o.name); ART.sz[n]=1; return; }
  s.updateMatrixWorld(true); const b=new T.Box3(); s.traverse(o=>{ if (o.isSkinnedMesh) { o.skeleton.update(); o.computeBoundingBox(); b.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld)); } }); ART.sz[n]=b.max.y-Math.min(0,b.min.y); g.box=b;
}
// Kenar ışığı: karakterin elementi veya nadirliği silüette parlar.
function skin(src,mat,o) {
  const m=new T.MeshStandardMaterial({map:src.map||null,color:src.color.clone(),roughness:o.rough??.62,metalness:o.metal||0}); m.emissive=mat.emissive; const dy=o.dye?{value:new T.Vector4(...C(o.dye.c).toArray(),o.dye.a)}:{value:new T.Vector4(1,1,1,0)}, sk={value:o.dye&&o.dye.s?1:0};
  m.onBeforeCompile=s=>{ s.uniforms.dye=dy; s.uniforms.dsk=sk; s.uniforms.rim=mat.rim; s.uniforms.gl=mat.gl; s.fragmentShader='uniform vec3 rim; uniform float gl; uniform vec4 dye; uniform float dsk;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{ vec3 o=diffuseColor.rgb; float l=dot(o,vec3(.3,.55,.15)); float sk=smoothstep(.42,.6,o.r)*smoothstep(.02,.1,o.g-o.b)*smoothstep(.1,.25,o.r-o.g); float keep=max(sk,dsk*smoothstep(.75,.9,l)); keep=max(keep,dsk*(1.-smoothstep(.004,.012,l))); diffuseColor.rgb=mix(o,dye.rgb*(.18+l*2.1),dye.a*(1.-keep)); }').replace('#include <opaque_fragment>','float rf=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6); outgoingLight+=rim*(rf*.9+gl);\n#include <opaque_fragment>'); }; m.customProgramCacheKey=()=>'rim'; mat.list.push(m); return m;
}
const mkMat=(rim,gl=0)=>{ let op=1; const m={emissive:new T.Color(0,0,0),rim:{value:rim?C(rim):new T.Color(0,0,0)},gl:{value:gl},list:[],transparent:false,dispose(){ for (const q of this.list) q.dispose(); }}; Object.defineProperty(m,'opacity',{get:()=>op,set(v){ if (v===op) return; op=v; for (const q of m.list) { q.opacity=v; const t=v<1; if (q.transparent!==t) { q.transparent=t; q.needsUpdate=true; } } }}); return m; };
const lum=c=>.3*c.r+.55*c.g+.15*c.b;
function rig(file,o={}) {
  const src=ART.g[file], root=new T.Group(), body=new T.Group(), sc=T.skclone(src.scene), kay=KAY.includes(file), mat=mkMat(o.rim,o.gl||0), K=(o.h||(kay?2.6:2))/(kay?2.45:ART.sz[file]), M=new Map(), B={}; sc.scale.multiplyScalar(K); body.add(sc); root.add(body);
  const tint=o.tint&&C(o.tint), L=[];
  sc.traverse(q=>{ if (q.isBone||!q.isMesh) B[q.name]=q; if (!q.isMesh) return; const pn=q.name; if (o.hide&&o.hide.test(pn)) { q.visible=false; return; } const pt=o.part&&o.part(pn); if (pt===false) { q.visible=false; return; } const key=q.material.uuid+(pt?JSON.stringify(pt):''); let m=M.get(key);
    if (!m) { m=skin(q.material,mat,{...o,...pt}); const nm=q.material.name; if (tint&&!kay&&!/Eye|Black|Teeth|Nose|Hoov|Claw|Horn|Red$/.test(nm)) { const l=lum(m.color), t=tint.clone().multiplyScalar(clamp(.45+l*2.2,.5,1.5)); m.color.lerp(t,o.amt??.7); } else if (tint&&kay) m.color.lerp(tint,o.amt??.5); if (pt&&pt.c) m.color.lerp(C(pt.c),pt.a??.6); M.set(key,m); }
    q.material=m; q.castShadow=true; L.push(q); });
  if (kay&&B.head) B.head.scale.setScalar(o.head||.8);
  const mix=new T.AnimationMixer(sc), A={}, clip=(k,c)=>{ if (!c) return; const a=mix.clipAction(c); a.play(); a.setEffectiveWeight(0); A[k]=a; };
  if (kay) { const atk=o.atk||'chop'; for (const k of ['idle','run','walk','death',atk,atk+'_u']) clip(k===atk?'atk':k===atk+'_u'?'atku':k,ART.an[k]); if (o.atk2) { clip('atk2',ART.an[o.atk2]); clip('atk2u',ART.an[o.atk2+'_u']); } }
  else { const by=Object.fromEntries(src.animations.map(c=>[c.name,c])); clip('idle',by.idle||by.fly||by.walk); if (by.run||by.walk||by.fly) clip('run',(by.run||by.walk||by.fly).clone()); if (by.walk&&by.run) clip('walk',by.walk); clip('atk',(by.attack||by.idle).clone()); clip('death',by.death); }
  for (const k of ['atk','atku','atk2','atk2u','death']) if (A[k]) { A[k].paused=true; A[k].clampWhenFinished=true; }
  if (A.idle) A.idle.time=Math.random()*A.idle.getClip().duration;
  if (o.fly!=null) sc.position.y=o.fly-(kay?0:(src.box?src.box.min.y:0)*K);
  root.userData={body,B,sc,mat,h:o.h||(kay?2.6:2),fly:o.fly||0,mix,A,file,kay,K,sp:o.sp||1};
  return root;
}
// Silahı ele takar. Boy oyun biriminde, tutma noktası sapın yüzdesi.
const WP={sw0:[1.75,.1],sw1:[1.8,.1],sw2:[2.1,.09],sw3:[2,.1],sw4:[2.2,.1],bw0:[2,.5],bw1:[2.05,.5],bw3:[2.1,.5],bw4:[2.2,.5],dg0:[.95,.17],dg1:[1.05,.17],katana:[1.5,.14],scythe:[2.3,.45],staff:[2.2,.42],axe:[1.7,.2],hammer:[1.7,.2],shield:[1.1,.5],xbow:[1.1,.5]};
function hold(m,name,o={}) {
  const u=m.userData, b=u.B[o.left?'handslot.l':'handslot.r']||u.B[o.left?'handslotl':'handslotr']; if (!b) return; const k=bake(name), [len,gr]=WP[name], s=len/Math.max(k.s.y,k.s.x)/u.K, g=new T.Group(), mt=mkMat(o.rim,o.gl||0); mt.emissive=u.mat.emissive; mt.list=u.mat.list;
  for (const p of k.parts) { const q=new T.Mesh(p.g,skin({map:p.map,color:C('#fff')},mt,{metal:.55,rough:.35})); q.material.vertexColors=true; if (o.tint) q.material.color.lerp(C(o.tint).multiplyScalar(1.3),o.amt??.45); q.castShadow=true; q.position.y=-k.s.y*gr; g.add(q); } const th=/^(sw|dg|kat)/.test(name)?1.55:1; g.scale.set(s*th*(o.k||1),s*(o.k||1),s*th*(o.k||1)); if (name==='staff') g.rotation.z=1.42; if (/^bw|xbow/.test(name)) (u.aim=u.aim||[]).push([g,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI/2)]); if (o.rot) g.rotation.set(...o.rot); if (o.pos) g.position.set(...o.pos); b.add(g); (u.wm=u.wm||[]).push(mt); return g;
}
const partMesh=(key,f,u,o={})=>{ const m=new T.Mesh(geo(key,f),skin({color:C('#fff')},u.mat,o)); m.material.vertexColors=true; m.material.flatShading=true; m.castShadow=true; return m; };
// Azrail Hâli kanatları
const wings=['#17131f','#2c2440'].flatMap((c,j)=>[-1,1].flatMap(s=>[[G.box(1.7-.4*j,.5,.07),c,[s*(1.1-.1*j),2.3-.45*j,-.4],[0,s*.35,s*(.6-.35*j)]],[G.cone(.18,1.1,4),c,[s*(1.85-.3*j),2.2-.6*j,-.65],[0,0,s*2.7]]])).concat([[G.tor(.55,.05,4,14),'#b9a4ff',[0,3.1,-.1],[1.3,0,0]]]);
// Makinanın çelik başı ve kol topu
const robotHead=[[G.box(.82,.66,.78),'#b9c7cf',[0,.36,0]],[G.box(.62,.2,.1),'#39e0d0',[0,.4,.38]],[G.box(.9,.16,.5),'#6c7c86',[0,.72,-.05]],[G.cyl(.09,.09,.98,8),'#5b6a73',[0,.36,0],[0,0,1.57]],[G.cyl(.03,.03,.4,5),'#5b6a73',[.26,.92,-.1]],[G.ico(.09,1),'#ff5a3c',[.26,1.15,-.1]]];
const cannon=c=>[[G.cyl(.2,.24,1.1,10),'#8d9aa3',[0,0,.45],[1.57,0,0]],[G.cyl(.27,.27,.18,10),c,[0,0,.95],[1.57,0,0]],[G.cyl(.25,.25,.14,10),c,[0,0,.1],[1.57,0,0]],[G.box(.16,.3,.34),'#3a444c',[0,-.16,0]],[G.cyl(.09,.09,.5,8),'#ffb03a',[0,.24,.3],[1.57,0,0]]];
const WSET={savasci:['sw0','sw1','sw2','sw3','sw4'],okcu:['bw0','bw1','bw1','bw3','bw4'],ninja:['dg0','dg0','dg1','dg1','katana'],buyucu:['staff','staff','staff','staff','staff']};
const BODY={savasci:'knight',okcu:'hooded',buyucu:'mage',ninja:'rogue',makina:'knight'}, ATK={savasci:'slash',okcu:'shoot',buyucu:'cast',ninja:'dual',makina:'shoot'}, ATK2={savasci:'chop'};
function arm(m,cls,w,o={}) {
  const c=w?RAR[w.rar].c:'#dfe6ea', plus=w?w.up:0, e=w?EL[w.el].c:'#ffffff', rim=C(plus>=7?RAR[Math.min(4,1+(plus-6))].c:e).multiplyScalar(plus>=7?1.5:.55), gl=plus>=7?.12+.07*(plus-6):0, u=m.userData, q={tint:c,amt:w&&w.rar?.5:0,rim,gl,...o};
  if (cls==='makina') { const b=u.B['handslotr']||u.B['handslot.r'], g=partMesh('cannon'+c,()=>cannon(c),u,{metal:.7,rough:.35}); g.scale.setScalar(1/u.K); b.add(g); (u.aim=u.aim||[]).push([g,new T.Quaternion()]); }
  else if (cls==='okcu') hold(m,WSET.okcu[w?w.rar:0],{...q,left:1});
  else { hold(m,WSET[cls][w?w.rar:0],{...q,k:cls==='savasci'?1.12:1}); if (cls==='ninja') hold(m,WSET.ninja[Math.min(3,w?w.rar:0)],{...q,left:1}); }
}
// Taş golem: KayKit iskeletine kemik kemik kaya bağlanır.
function golem(o) {
  const m=rig('skmin',{atk:'slash2',h:2.9,rim:o.rim,part:()=>false}), u=m.userData, put=(b,n,s,p=[0,0,0],r=[0,0,0])=>{ const bn=u.B[b]||u.B[b.replace('.','')]; if (!bn) return; for (const q of bake(n).parts) { const sz=bake(n).s, g=new T.Mesh(q.g,skin({map:q.map,color:C('#fff')},u.mat,{rough:.85})); if (o.tint) g.material.color.copy(C(o.tint)).multiplyScalar(1.9).lerp(C('#fff'),.3); const k=1/Math.max(sz.x,sz.y,sz.z); g.scale.set(s[0]*k,s[1]*k,s[2]*k); const w=new T.Group(); g.position.y=-sz.y*k*s[1]/2; w.add(g); w.position.set(...p); w.rotation.set(...r); g.castShadow=true; bn.add(w); } };
  u.B.head.scale.setScalar(1); put('chest','rock1',[1.5,1.25,1.15],[0,.2,0]); put('hips','rock4',[1.1,.8,.9]); put('head','rock3',[.72,.72,.72],[0,.3,.05]); for (const s of ['.l','.r']) { put('upperarm'+s,'rock4',[.55,.62,.55],[0,.1,0]); put('lowerarm'+s,'rock3',[.62,.75,.62],[0,.15,0]); put('hand'+s,'rock2',[.8,.7,.8],[0,.1,0]); put('upperleg'+s,'rock3',[.5,.6,.5],[0,.12,0]); put('lowerleg'+s,'rock4',[.58,.7,.58],[0,.14,0]); }
  const e=partMesh('goleye'+o.rim,()=>[[G.box(.12,.07,.06),shade(o.rim,.3),[-.13,.34,.4]],[G.box(.12,.07,.06),shade(o.rim,.3),[.13,.34,.4]]],u); e.material.emissiveIntensity=1; e.material.emissive=C(o.rim); u.B.head.add(e); const cr=partMesh('golcr'+o.rim,()=>[[G.oct(.2),o.rim,[0,.25,.55],[0,0,0],[.8,1.3,.6]]],u); cr.material.emissive=C(o.rim).multiplyScalar(.8); u.B.chest.add(cr); return m;
}
const HUM={savasci:['skwar','slash','axe'],okcu:['skrogue','shoot','bw0'],buyucu:['skmage','cast','staff'],ninja:['skrogue','dual','dg0'],makina:['skwar','chop','hammer']};
const HUM2={savasci:['knight','slash','sw2'],okcu:['hooded','shoot','bw3'],buyucu:['mage','cast','staff'],ninja:['rogue','dual','dg1'],makina:['barbarian','chop','hammer']};
const BASE={ates:'#c2502c',su:'#3f86c4',toprak:'#b0713c',cimen:'#5fa345',zehir:'#7d4fa3',isik:'#e8c25a',karanlik:'#4b3d78',hayalet:'#8fd0c4',buz:'#a9d8ee',celik:'#8896a3',hava:'#c4dcd6',psisik:'#dd7fb8',ejder:'#b03a44'};
// İsme özel gövdeler
const LOOKS={'Yaprak Tilki':['fox',1.5,.25],'Pembe Kedi':['fox',1.6,.85],'Kaya Koçu':['bull',1.9],'Yeşil Boynuz':['stag',3.1,.35],'Güneş Aslanı':['wolf',1.9,.85],'Altın Aslan':['wolf',2.2,.9],'Kıskaç':['spider',1.3,.8],'Kelebek':['wasp',1.8,.8],'Esinti Kuşu':['wasp',1.7,.6],'Fırtına Tuğrul':['dragon',2.6,.75],'Çelik Kartal':['dragon',2.6,.8],'Kanyon Dedesi':['trice',3,.55],'Bukrek':['trex',3.4,.55],'Yamaç':['trice',2.8,.6]};
const FLY={bat:1.1,wasp:1,dragon:.5};
function makeMob(plan,el,i,boss,o={}) {
  const tint='#'+shade(BASE[el],boss?-.05:[0,.14,-.14][i]||0).getHexString(), rim=C(EL[el].c).multiplyScalar(boss?1.1:.6), lk=LOOKS[o.lk||o.n]; let m;
  const beast=(f,h,amt=.65)=>rig(f,{h,tint,amt,rim,fly:FLY[f],rough:.7});
  if (lk) m=beast(lk[0],lk[1],lk[2]);
  else if (plan==='golem') m=golem({tint,rim:EL[el].c});
  else if (plan==='human') { const k=(el==='isik'||el==='ejder'||el==='psisik'?HUM2:HUM)[o.cls||'savasci']; m=rig(k[0],{h:2.6,atk:k[1],tint,amt:.38,rim}); hold(m,k[2],{left:k[1]==='shoot',tint:EL[el].c,amt:.4,rim}); if (k[1]==='dual') hold(m,k[2],{left:1,tint:EL[el].c,amt:.4,rim}); }
  else if (plan==='ghost') { m=rig('skmage',{h:2.5,atk:'cast',tint,amt:.8,rim:C(EL[el].c).multiplyScalar(1.3),gl:.1,fly:.55,hide:/Leg|Hat/}); m.userData.gh=1; m.userData.mat.opacity=.78; }
  else m=beast(({slime:'slime',quad:'wolf',bird:'bat',serpent:'snake',spider:'spider',dragon:'dragon'})[plan],({slime:1.5,quad:1.55,bird:2.1,serpent:2.2,spider:1.35,dragon:2.7})[plan],({slime:.95,quad:.5,serpent:.7,spider:.6})[plan]);
  return m;
}
const npcModel=o=>{ const m=rig(o.f,{h:2.6,atk:'act',rim:'#5d7f8a',tint:o.tint,amt:.35,hide:o.hide,part:n=>o.c&&/Body|Arm|Cape/.test(n)?{c:o.c,a:.55}:null}); if (o.w) hold(m,o.w,{}); return m; };
// ---- Pozlar. mv 0..1, atk 0..1 ----
const q1=new T.Quaternion(), q2=new T.Quaternion();
function animate(m,t,mv,atk) {
  const u=m.userData, A=u.A; if (u.cr) return crAnim(m,t,mv,atk); if (!A) return; const dt=clamp(t-(u.t??t),0,.1); u.t=t;
  if (u.die!=null) { u.die+=dt; if (A.death) { for (const k in A) A[k].setEffectiveWeight(k==='death'?1:0); A.death.time=Math.min(A.death.getClip().duration*.98,u.die*1.25); } u.mix.update(0); if (u.fly) u.body.position.y=Math.max(-u.fly,-u.die*u.fly*1.6); return; }
  if (atk>0&&!(u.pa>0)) u.n=(u.n||0)+1; u.pa=atk; const w=atk>0?Math.min(1,atk*9,(1-atk)*7):0, W=w/(1.03-w), up=u.kay&&mv>.3, two=A.atk2&&u.n%2;
  const run=clamp(mv,0,1), wk=A.walk?clamp(1-Math.abs(run-.45)*3.2,0,1):0; if (A.idle) A.idle.setEffectiveWeight(Math.max(0,1-run*2.2)*(1-wk)+.001); if (A.run) A.run.setEffectiveWeight(run*(1-wk)); if (A.walk) A.walk.setEffectiveWeight(wk);
  const ts=u.sp*(u.kay?1.25:1.2); if (A.run) A.run.setEffectiveTimeScale(ts*(.6+.5*run)); if (A.walk) A.walk.setEffectiveTimeScale(ts);
  for (const k of ['atk','atku','atk2','atk2u']) if (A[k]) { const on=(k.endsWith('u')===!!up||!u.kay)&&(k.includes('2')===!!two), a=A[k]; a.setEffectiveWeight(on?W:0); if (on&&w) a.time=a.getClip().duration*(u.kay?.08+.78*atk:atk*.96); }
  if (A.death) A.death.setEffectiveWeight(0); u.mix.update(dt); if (u.aim) for (const [g,q] of u.aim) { g.parent.updateWorldMatrix(true,false); g.parent.getWorldQuaternion(q1); u.sc.getWorldQuaternion(q2); g.quaternion.copy(q1.invert().multiply(q2).multiply(q)); }
  const b=u.body; b.position.z=u.kay?0:Math.sin(Math.min(1,atk)*Math.PI)*.35; b.position.y=u.fly?Math.sin(t*2.4)*.14:0; b.rotation.x=u.gh?.12*mv:0;
}
// ---- Kodla kurulan bölge süsleri ----
const PROP = {
  palm: r=>[[G.cyl(.18,.32,1.8),'#9a6b3c',[0,.9,0],[0,0,.12]],[G.cyl(.15,.2,1.8),'#ab7a47',[-.25,2.5,0],[0,0,.2]],...[0,1,2,3,4,5].map(i=>[G.box(.45,.08,2),'#3fa04e',[Math.sin(i*1.047)*.9-.45,3.3,Math.cos(i*1.047)*.9],[.45,i*1.047,0]]),[G.ico(.2),'#6b4526',[-.3,3.1,.25]]],
  cactus: r=>[[G.cyl(.3,.34,2.6,7),'#4f8f4b',[0,1.3,0]],[G.cyl(.18,.18,.8,6),'#4f8f4b',[.55,1.3,0],[0,0,1.57]],[G.cyl(.18,.18,.9,6),'#5ea257',[.85,1.7,0]],[G.ico(.18),'#ff6f7d',[0,2.7,0]]],
  ember: r=>[[G.ico(.6),'#2c2223',[0,.2,0]],[G.ico(.35),'#ff7a1f',[.1,.55,.1]],[G.cone(.2,.7,4),'#ffc13d',[.1,.95,.1]]],
  pipe: r=>[[G.cyl(.55,.55,3,9),'#8b5a3c',[0,1.5,0]],[G.cyl(.7,.7,.35,9),'#a46c48',[0,3,0]],[G.cyl(.35,.35,2.4,8),'#707a80',[1.1,.4,0],[1.57,0,0]],[G.cyl(.45,.45,.25,8),'#8d989f',[1.1,.4,1.2],[1.57,0,0]]],
  gear: r=>[[G.tor(1.1,.3,5,10),'#96765a',[0,.8,0],[.2,.3,0]],...[0,1,2,3,4,5].map(i=>[G.box(.4,.5,.4),'#7d6350',[Math.cos(i*1.047)*1.45,.8+Math.sin(i*1.047)*1.45,0],[0,0,i*1.047]])],
  pylon: r=>[[G.box(.5,5.4,.5),'#5d666d',[0,2.7,0]],[G.box(2.4,.3,.3),'#6f7a82',[0,4.6,0]],[G.box(.5,.5,.5),'#ffb03a',[0,5.5,0]],[G.box(1.2,.5,1.2),'#4c5359',[0,.25,0]]],
  grave: r=>[[G.box(1,1.3,.28),'#9bb0ab',[0,.65,0],[.06,0,.08]],[G.cyl(.5,.5,.28,10),'#a9beb8',[-.06,1.3,.03],[1.57+.06,0,0]],[G.box(1.4,.25,1.9),'#3f5550',[0,.05,1]]],
  lantern: r=>[[G.cyl(.08,.12,2.4,5),'#2c3b3c',[0,1.2,0]],[G.box(.5,.6,.5),'#a8fff0',[0,2.6,0]],[G.cone(.5,.4,4),'#2c3b3c',[0,3.1,0],[0,.78,0]]],
  eyes: r=>[[G.ico(1),'#1a1629',[0,.6,0],[0,0,0],[1.2,1,1]],[G.oct(.16),'#ffe25a',[-.28,.9,.9]],[G.oct(.16),'#ffe25a',[.28,.9,.9]]],
  egg: r=>[[G.sph(.8,8,6),'#e8573f',[0,.8,0],[0,0,.1],[.85,1.2,.85]],[G.ico(.2),'#ffc24a',[.3,1.2,.5]],[G.ico(.18),'#ffc24a',[-.4,.7,.5]],[G.tor(.9,.25,4,8),'#4c2226',[0,.12,0],[1.57,0,0]]],
};
