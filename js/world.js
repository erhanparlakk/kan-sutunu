// Arazi, bölgeler, bitki örtüsü, köy ve gökyüzü.
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x,y) => { let h = Math.imul(x,374761393) + Math.imul(y,668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x,y) => { const i=Math.floor(x), j=Math.floor(y), f=x-i, g=y-j, u=f*f*(3-2*f), v=g*g*(3-2*g);
  return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v; };
const clamp = (x,a,b) => Math.max(a, Math.min(b, x)), lerp = (a,b,t) => a+(b-a)*t;
const smooth = (a,b,x) => { x = clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); };
const dist = (a,b) => Math.hypot(a.x-b.x, a.z-b.z);

const pvW=new T.Vector3(), psW=new T.Vector3();
const WR = 362, HOME = 42, CELL = 4, N = 200, HALF = N*CELL/2, LIQ = -1.7;
const bossAt = REG.map(r => { const s=(r.a1-r.a0)*.27, R = r.ring?[238,238,322]:[108,112,168];
  return [[-s,R[0]],[s,R[1]],[0,R[2]]].map(([a,d]) => ({x:Math.sin(r.mid+a)*d, z:Math.cos(r.mid+a)*d})); });
const shrineAt = REG.map(r => { const d = r.ring?212:68; return {x:Math.sin(r.mid)*d, z:Math.cos(r.mid)*d}; });
// Zindan ağızları ve uzak köyler: bölge içindeki açı payı ve uzaklık
const inReg=(r,a,d)=>({x:Math.sin(r.mid+a*(r.a1-r.a0))*d,z:Math.cos(r.mid+a*(r.a1-r.a0))*d}), dunAt=REG.map(r=>inReg(r,-.3,r.ring?294:150)), TWR=20;
const townAt=[['buz',.29,302],['psisik',.29,302],['ejder',.29,302]].map(([id,a,d])=>{ const r=REG.find(r=>r.id===id); return {...inReg(r,a,d),r}; });
const flat = [...dunAt.map(p=>({...p,r:7})), ...townAt.map(p=>({x:p.x,z:p.z,r:TWR})), ...bossAt.flat().map(p=>({...p,r:13})), ...shrineAt.map(p=>({...p,r:5})), ...[['su',140],['ates',140],['isik',282],['karanlik',282]].map(([k,d])=>{ const m=REG.find(r=>r.id===k).mid; return {x:Math.sin(m)*d,z:Math.cos(m)*d,r:10}; })];

function regionAt(x, z) {
  if (x>600) return null;
  const r = Math.hypot(x,z) + (noise(x*.05+9, z*.05)-.5)*16;
  if (r < HOME+4) return null;
  const ring = r < 190 ? 0 : 1, n = ring ? 8 : 5;
  let a = Math.atan2(x,z) + (noise(x*.035, z*.035+40)-.5)*(ring?.12:.2); a = (a%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
  return REG[(ring?5:0) + Math.floor(a/(Math.PI*2)*n)%n];
}
const H = new Float32Array((N+1)*(N+1));
for (let j=0;j<=N;j++) for (let i=0;i<=N;i++) {
  const x=i*CELL-HALF, z=j*CELL-HALF, r=Math.hypot(x,z);
  let h = (noise(x*.022+5,z*.022)-.45)*13 + (noise(x*.07,z*.07+3)-.5)*3.2;
  h = Math.max(h, LIQ) * smooth(HOME-4, HOME+34, r);
  for (const f of flat) { const d=Math.hypot(x-f.x,z-f.z); if (d<f.r+12) h = lerp(.4, h, smooth(f.r, f.r+12, d)); }
  h += smooth(WR-2, WR+22, r)*(26+noise(x*.06,z*.06)*22);
  H[j*(N+1)+i] = h;
}
const hAt = (i,j) => H[clamp(j,0,N)*(N+1)+clamp(i,0,N)];
const ARX=900, ARR=21, inAr=x=>x>600; // PvP meydanı haritanın dışında, düz bir zeminde
function groundY(x, z) {
  if (inAr(x)) return 0;
  const u=(x+HALF)/CELL, v=(z+HALF)/CELL, i=Math.floor(u), j=Math.floor(v), f=u-i, g=v-j;
  const a=hAt(i,j), b=hAt(i+1,j), c=hAt(i,j+1), d=hAt(i+1,j+1);
  return f+g<1 ? a+(b-a)*f+(c-a)*g : d+(c-d)*(1-f)+(b-d)*(1-g);
}
const inLiquid = (x,z) => groundY(x,z) < LIQ+.12;

const solids = {}; // çarpışma ızgarası
const sk = (x,z) => Math.floor(x/8)+','+Math.floor(z/8);
function addSolid(x,z,r) { const o={x,z,r}; for (let a=-1;a<2;a++) for (let b=-1;b<2;b++) { const k=sk(x+a*8,z+b*8); (solids[k]=solids[k]||[]).push(o); } }
const inTown=p=>townAt.some(t=>Math.hypot(p.x-t.x,p.z-t.z)<TWR-1), safeAt=p=>Math.hypot(p.x,p.z)<HOME-6||inTown(p);
function collide(p, rad) {
  for (const o of solids[sk(p.x,p.z)]||[]) { const dx=p.x-o.x, dz=p.z-o.z, d=Math.hypot(dx,dz), m=o.r+rad; if (d<m && d>.001) { p.x=o.x+dx/d*m; p.z=o.z+dz/d*m; } }
  if (inAr(p.x)) { if (Dg.on) return Dg.col(p,rad); const d=Math.hypot(p.x-ARX,p.z); if (d>ARR) { p.x=ARX+(p.x-ARX)/d*ARR; p.z*=ARR/d; } return; }
  const r=Math.hypot(p.x,p.z); if (r>WR-4) { p.x*=(WR-4)/r; p.z*=(WR-4)/r; }
}


// Bölge süsleri -> model. [model(ler), ölçek, çarpışma yarıçapı, boya, miktar, kazanç, ışıma]
const PM = {
  tree:r=>r.id==='isik'?[['birch'],.62,.6]:[['tree1','tree2','tree1'],.78,.6], bush:r=>r.id==='psisik'?[['bushf'],1,0,'#ff9fe0',.8,2.4]:[['bushf'],1,0], tuft:r=>[['wispy','fl3','fl4','fern'],.55,0],
  shell:r=>[['rock4','plant7'],.35,0,'#ffd9c2',.6,2.2], reed:r=>[['wheat','plant1'],.95,0], mesa:r=>[['rock1','rock2'],1.5,3.4,'#e08a52',.85,2.4], rock:r=>[['rock1','rock3','rock4'],.55,1.3,...({buz:['#dff1ff',.75,2.6],ates:['#5a4440',.85,2],hava:['#dfe8df',.4,2.2],toprak:['#e08a52',.85,2.4]}[r.id]||[])],
  mill:r=>[['wheat','fl4','bushf'],.95,0], spike:r=>[['rock1'],1.05,2.2,...({ates:['#4a3432',.9,1.9],karanlik:['#6a5aa8',.8,1.8],ejder:['#b04a4c',.85,2]}[r.id])],
  shroom:r=>[['shroom1','shroom2'],3.1,.9,'#c95ae6',.7,2.3,.18], deadtree:r=>[['dead1','dead2'],.62,.5,...(r.id==='karanlik'?['#5c4f86',.6,2]:[])], pine:r=>[['pine1','pine2'],.8,.6,'#e4f4ff',.8,15], ice:r=>[['crystal1','crystal2'],2.4,1,'#9fe2ff',1,2.4,.3],
  orbtree:r=>[['cherry'],.5,.7,'#ff9fdc',.45,2.2], crystal:r=>[['crystal1','crystal2'],2.2,.9,r.id==='isik'?'#ffe07a':'#a78bff',1,2.4,.35], pillar:r=>[['column','columnb'],2.6,1,'#fff0cc',.85,2.6], bones:r=>[['bones','skull'],2.1,0,'#f4e6c8',.6,2.2],
};
const GRASS={cimen:1,su:.25,hava:1,zehir:.8,isik:.8,karanlik:.6,hayalet:.7,psisik:.9,toprak:.12};
const UPV=new T.Vector3(0,1,0);
const World = {
  altar:{x:0,z:0}, npcs:[], shards:[], cells:[],
  build(scene) {
    this.scene = scene; const SUB=2, M=N*SUB, CH=40, step=CELL/SUB;
    const col = new T.Color(), ga = REG.map(r=>[C(r.g[0]),C(r.g[1]),C(r.liq),C(r.g[0]).lerp(C('#6d6259'),.6)]), vil=[C('#6fae48'),C('#5a9a3c')], path=C('#b9a88c');
    const nrm=(x,z)=>{ const e=CELL*.75; return new T.Vector3(groundY(x-e,z)-groundY(x+e,z),2*e,groundY(x,z-e)-groundY(x,z+e)).normalize(); };
    const gm=this.gm=new T.MeshLambertMaterial({vertexColors:true}); gm.onBeforeCompile=s=>{ s.uniforms.uD={value:ART.ground}; s.vertexShader='attribute vec2 aK; varying vec2 vK; varying vec2 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK; vW=position.xz;');
      s.fragmentShader='uniform sampler2D uD; varying vec2 vK; varying vec2 vW;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 da=texture2D(uD,vW*.17).rgb, db=texture2D(uD,vW.yx*.037+.3).rgb; float kk=mix(da.r,da.g*.75+.25*da.r,vK.x); kk=mix(kk,da.b,vK.y); diffuseColor.rgb*=(.5+1.02*kk)*(.76+.5*db.g); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.05,.82),(1.-vK.x)*db.r*.8);'); };
    for (let cj=0;cj<M;cj+=CH) for (let ci=0;ci<M;ci+=CH) {
      const cx=(ci+CH/2)*step-HALF, cz=(cj+CH/2)*step-HALF; if (Math.hypot(cx,cz)>WR+75) continue; const P=[],K=[],Nn=[],A=[],I=[], WP_=[],WC=[],WI=[]; const W=CH+1;
      for (let j=0;j<=CH;j++) for (let i=0;i<=CH;i++) { const x=(ci+i)*step-HALF, z=(cj+j)*step-HALF, y=groundY(x,z), n=nrm(x,z), R=Math.hypot(x,z), r=regionAt(x,z), q=noise(x*.13+7,z*.13); let rock=0, cob=0;
        if (!r) { col.copy(vil[0]).lerp(vil[1],q); const an=Math.atan2(x,z), rd=REG.reduce((m,g)=>g.ring||Math.cos(an-g.mid)<0?m:Math.min(m,Math.abs(Math.sin(an-g.mid)*R)),9), p=Math.max(1-smooth(2.4,4.4,Math.abs(R-15)),1-smooth(9,11,R),R>12?1-smooth(2,3.6,rd):0); col.lerp(path,p*.95); cob=p; }
        else { const g=ga[r.i]; col.copy(g[0]).lerp(g[1],smooth(.35,.65,q)); rock=['cimen','hava','zehir','isik','hayalet','karanlik','psisik'].includes(r.id)?0:1; const st=smooth(.9,.72,n.y); col.lerp(g[3],st*.8); rock=Math.max(rock,st); const lv=1-smooth(LIQ,LIQ+1.1,y); col.lerp(g[2],lv*.45); rock=Math.max(rock,lv); if (y<LIQ+.05) col.multiplyScalar(.6); if (R>WR-4) { col.lerp(C('#7d7a80'),.6); rock=1; }
          for (const b of bossAt[r.i]) { const d=Math.hypot(x-b.x,z-b.z); if (d<13) { const k=1-smooth(9.5,12.5,d); col.lerp(g[2].clone().lerp(C('#8c8478'),.6),k*.75); cob=Math.max(cob,k*.9); } } for (const t of townAt) { const d=Math.hypot(x-t.x,z-t.z); if (d<TWR+4) { const k=Math.max(1-smooth(1.6,3,Math.abs(d-9)),1-smooth(4.5,6.5,d))*(d<13?1:0), a=Math.atan2(-t.x,-t.z), s=Math.abs((x-t.x)*Math.cos(a)-(z-t.z)*Math.sin(a)), f=(x-t.x)*Math.sin(a)+(z-t.z)*Math.cos(a)>0?1-smooth(1.8,3.2,s):0, q=Math.max(k,f*(1-smooth(TWR-2,TWR+4,d))); col.lerp(path,q*.9); cob=Math.max(cob,q); } } }
        P.push(x,y,z); K.push(col.r,col.g,col.b); Nn.push(n.x,n.y,n.z); A.push(rock,cob); const L=r?ga[r.i][2]:vil[0]; WP_.push(x,LIQ+.28,z); WC.push(L.r,L.g,L.b,r&&(r.id==='ates'||r.id==='ejder'||r.id==='zehir')?1:0); }
      for (let j=0;j<CH;j++) for (let i=0;i<CH;i++) { const a=j*W+i,b=a+1,c=a+W,d=c+1; I.push(a,c,b,b,c,d); if (Math.min(P[a*3+1],P[b*3+1],P[c*3+1],P[d*3+1])<LIQ+.28) WI.push(a,c,b,b,c,d); }
      const g=new T.BufferGeometry(); for (const [k,v,q] of [['position',P,3],['color',K,3],['normal',Nn,3],['aK',A,2]]) g.setAttribute(k,new T.Float32BufferAttribute(v,q)); g.setIndex(I); const m=new T.Mesh(g,gm); m.receiveShadow=true; scene.add(m); this.cells.push({x:cx,z:cz,r:62,m});
      if (WI.length) { const w=new T.BufferGeometry(); w.setAttribute('position',new T.Float32BufferAttribute(WP_,3)); w.setAttribute('wc',new T.Float32BufferAttribute(WC,4)); w.setIndex(WI); const q=new T.Mesh(w,this.water()); q.renderOrder=1; scene.add(q); this.cells.push({x:cx,z:cz,r:62,m:q}); }
    }
    this.sky(); this.props(); this.village(); this.shrines(); Tw.build(this); Dg.build(this); Du.build(this); Pc.build(this); this.lawn();
  },
  water() { return this.wm=this.wm||new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT,uD:{value:ART.ground},fc:{value:new T.Color()},sk:{value:new T.Color()},nf:{value:new T.Vector2(40,165)}},
    vertexShader:'attribute vec4 wc; varying vec4 vc; varying vec3 vp; void main(){vc=wc; vp=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float uT; uniform sampler2D uD; uniform vec3 fc,sk; uniform vec2 nf; varying vec4 vc; varying vec3 vp; void main(){ vec2 p=vp.xz*.055; float a=texture2D(uD,p+vec2(uT*.012,uT*.008)).g, b=texture2D(uD,p*1.7-vec2(uT*.014,-uT*.01)).g; float w=a+b; vec3 v=cameraPosition-vp; float d=length(v); v/=d; float fr=pow(1.-max(v.y,0.),3.); vec3 c=vc.rgb*(.55+.45*w); c=mix(c,sk,fr*.65*(1.-vc.a)); c+=smoothstep(1.12,1.22,w)*(1.-vc.a)*.45; c+=vc.rgb*vc.a*smoothstep(.9,1.35,w)*1.6; gl_FragColor=vec4(c,mix(.8,.96,max(fr,vc.a)));\n#include <colorspace_fragment>\n gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,smoothstep(nf.x,nf.y,d)); }'}); },
  inst(k,list,vr) { // list: [x,z,s,a]; 60 birimlik hücrelere bölünür
    const by={}; for (const o of list) (by[Math.floor(o[0]/60)+','+Math.floor(o[1]/60)]=by[Math.floor(o[0]/60)+','+Math.floor(o[1]/60)]||[]).push(o);
    const m4=new T.Matrix4(), q=new T.Quaternion(), e=new T.Euler(), parts=vr.proc?[{g:geo('prop'+k+vr.ri,()=>PROP[k](REG[vr.ri])),m:MAT}]:bake(k).parts.map(p=>({g:p.g,m:natMat(p,p.name.startsWith('Bark')?null:vr.t,vr.a,vr.gn,vr.gl),leaf:p.leaf}));
    for (const [c,l] of Object.entries(by)) { const [ci,cj]=c.split(',').map(Number); for (const p of parts) { const im=new T.InstancedMesh(p.g,p.m,l.length); l.forEach(([x,z,s,a,ty],i)=>{ q.setFromEuler(e.set(0,a,0)); m4.compose(pvW.set(x,groundY(x,z)-.12*s,z),q,psW.set(s,s*(ty||1),s)); im.setMatrixAt(i,m4); }); im.castShadow=!vr.ns; im.receiveShadow=!!vr.proc||!p.leaf; im.computeBoundingSphere(); this.scene.add(im); this.cells.push({x:ci*60+30,z:cj*60+30,r:44,m:im}); } }
  },
  props() {
    const R=rng(77), bins={};
    for (const r of REG) { const area=r.ring?300:200;
      for (let n=0;n<area;n++) {
        const a=lerp(r.a0,r.a1,R()), d=Math.sqrt(lerp(r.r0*r.r0,r.r1*r.r1,R())), x=Math.sin(a)*d, z=Math.cos(a)*d, u=R(), pk=R();
        if (regionAt(x,z)!==r || inLiquid(x,z) || flat.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+3)) continue;
        const k=r.p[u<.45?0:u<.75?1:2], f=PM[k], s=.75+R()*.7, an=R()*6.28;
        if (!f) { const key=k+'|'+r.i; (bins[key]=bins[key]||{v:{proc:1,ri:r.i},k,l:[]}).l.push([x,z,s,an]); const rad={palm:.5,cactus:.5,pipe:.8,gear:1.1,pylon:.8,grave:.7,lantern:.3,eyes:1,egg:.8}[k]; if (rad) addSolid(x,z,rad*s); continue; }
        const [ms,sc,rad,t,am,gn,gl]=f(r), mk=ms[Math.floor(pk*ms.length)], key=mk+'|'+k+'|'+r.i; (bins[key]=bins[key]||{v:{t,a:am,gn,gl,ns:!rad&&k!=='bush'},k:mk,l:[]}).l.push([x,z,sc*s,an,k==='spike'?1.9:1]); if (rad) addSolid(x,z,rad*s);
      }
      // Yer örtüsü: küçük çiçek, taş ve otlar
      const ex={cimen:['fl3','fl4','clov'],hava:['fl4','wispy'],isik:['fl4','wispy'],zehir:['fern','shroom2'],psisik:['fl3','plant7'],karanlik:['fern'],hayalet:['fern','rock3'],toprak:['rock3','plant1'],su:['plant7','rock3'],ates:['rock3'],buz:['rock3'],celik:['rock3'],ejder:['rock3']}[r.id].filter(k=>ART.b[k]);
      for (let n=0;n<(r.ring?170:120);n++) { const a=lerp(r.a0,r.a1,R()), d=Math.sqrt(lerp(r.r0*r.r0,r.r1*r.r1,R())), x=Math.sin(a)*d, z=Math.cos(a)*d; if (regionAt(x,z)!==r||inLiquid(x,z)) { R(); R(); continue; } const k=ex[Math.floor(R()*ex.length)], rk=k==='rock3', key=k+'|z|'+r.i, tn=rk?{buz:'#dff1ff',ates:'#5a4440',ejder:'#b04a4c',toprak:'#e08a52',celik:'#8a8f94',su:'#e8d9b0'}[r.id]:null; (bins[key]=bins[key]||{v:{ns:1,t:tn,a:.8,gn:2.2},k,l:[]}).l.push([x,z,(rk?.22:k==='fern'?.3:.55)*(.7+R()*.7),a*40]); }
    }
    for (const b of Object.values(bins)) this.inst(b.k,b.l,b.v);
  },
  // Oyuncunun çevresinde dolaşan çim halısı
  lawn() {
    const P=[],Nn=[],K=[], R=rng(9); for (let b=0;b<6;b++) { const a=R()*6.28, x=(R()-.5)*.7, z=(R()-.5)*.7, h=.5+R()*.55, w=.055, dx=Math.cos(a)*w, dz=Math.sin(a)*w, lx=(R()-.5)*.5, lz=(R()-.5)*.5, q=[[x-dx,0,z-dz,.42],[x+dx,0,z+dz,.42],[x+dx*.7+lx*.35,h*.55,z+dz*.7+lz*.35,.9],[x-dx*.7+lx*.35,h*.55,z-dz*.7+lz*.35,.9],[x+lx,h,z+lz,1.35]]; for (const i of [0,1,2,0,2,3,3,2,4]) { P.push(q[i][0],q[i][1],q[i][2]); K.push(q[i][3],q[i][3],q[i][3]); Nn.push(0,1,0); } }
    const g=new T.BufferGeometry(); for (const [k,v] of [['position',P],['normal',Nn],['color',K]]) g.setAttribute(k,new T.Float32BufferAttribute(v,3)); const m=natMat({name:'Lawn',leaf:1}), n=opt.lawn===0?0:3000;
    const im=this.gr=new T.InstancedMesh(g,m,n); im.frustumCulled=false; im.receiveShadow=true; im.setColorAt(0,C('#fff')); this.scene.add(im); this.gp={x:1e9,z:0};
  },
  mow(p) {
    if (Math.hypot(p.x-this.gp.x,p.z-this.gp.z)<3) return; this.gp={x:p.x,z:p.z}; const im=this.gr, gk=Gfx.grass(); if (!gk) return; const st=1.12, RR=34, m4=new T.Matrix4(), q=new T.Quaternion(), e=new T.Euler(), c=new T.Color(), max=im.instanceMatrix.count; let n=0; const i0=Math.round(p.x/st), j0=Math.round(p.z/st), k=Math.ceil(RR/st);
    for (let j=j0-k;j<=j0+k&&n<max;j++) for (let i=i0-k;i<=i0+k&&n<max;i++) { const h=hash(i,j), x=(i+hash(i+99,j)*1.2-.6)*st, z=(j+hash(i,j+99)*1.2-.6)*st, d=Math.hypot(x-p.x,z-p.z); if (d>RR) continue; const r=regionAt(x,z), R=Math.hypot(x,z); let den=x>600?0:r?GRASS[r.id]||0:R>18.5&&R<HOME+6?.75:0; if (!r&&den) { const an=Math.atan2(x,z); if (REG.some(g=>!g.ring&&Math.cos(an-g.mid)>0&&Math.abs(Math.sin(an-g.mid)*R)<3.4)) den=0; } if (h>den*.92*gk) continue; const y=groundY(x,z); if (y<LIQ+.6||(r&&flat.some(f=>Math.hypot(x-f.x,z-f.z)<f.r-1))) continue;
      const s=(.75+hash(i+7,j+3)*.75)*Math.min(1,(RR-d)/7); q.setFromEuler(e.set(0,h*40,0)); m4.compose(pvW.set(x,y-.04,z),q,psW.set(1.35*s,s,1.35*s)); im.setMatrixAt(n,m4); const G0=r?r.g:['#6fae48','#5a9a3c']; c.set(G0[0]).lerp(C(G0[1]),noise(x*.13+7,z*.13)).multiplyScalar(1.05+hash(i+5,j)*.35); im.setColorAt(n,c); n++; }
    im.count=n; im.instanceMatrix.needsUpdate=true; im.instanceColor.needsUpdate=true;
  },
  npc(id,n,x,z,o,q) { const m=npcModel(o); m.position.set(x,groundY(x,z),z); m.rotation.y=q&&q.ry!=null?q.ry:Math.atan2(-x,-z); this.scene.add(m); addSolid(x,z,.6); const e={id,n,x,z,m,...q}; this.npcs.push(e); return e; },
  put(key, parts, x, z, ry=0, s=1, rad=0) { const m=new T.Mesh(geo(key,parts),MAT); m.position.set(x,groundY(x,z),z); m.rotation.y=ry; m.scale.setScalar(s); m.castShadow=m.receiveShadow=true; this.scene.add(m); if(rad) addSolid(x,z,rad); return m; },
  set(name,x,z,ry=0,s=1,rad=0,o) { const g=still(name,o); g.position.set(x,groundY(x,z)-.03,z); g.rotation.y=ry; g.scale.setScalar(s); this.scene.add(g); if (rad) addSolid(x,z,rad); this.cells.push({x,z,r:14,m:g}); return g; },
  village() {
    const at=(a,d)=>[Math.sin(a)*d,Math.cos(a)*d], HS=['house1','inn','house2','stable','house1','tower','house2','mill','house3','house2'];
    for (let i=0;i<10;i++) { const a=REG[i>>1].mid+(i%2?.4:-.4), n=HS[i], big=n==='inn'||n==='stable', d=(big?33:31)+(i%3)*1.5, [x,z]=at(a,d); this.set(n,x,z,a+Math.PI,n==='tower'?3.6:big?2.9:3.5,big?6:4.4); }
    const fires=[]; for (let i=0;i<5;i++) { const a=REG[i].mid; for (const s of [-1,1]) { const [x,z]=at(a+s*.2,20.5); this.set('torch',x,z,0,2.5,.3); fires.push([x,z]); this.set('fence',...at(a+s*.115,41),a,4,0); this.set('fence',...at(a+s*.2,40.6),a+s*.1,4,0); } }
    const cl=['barrel','crate','hay','bags','cart','bench']; const R=rng(31); for (let i=0;i<26;i++) { const a=R()*6.28, d=22.5+R()*4, k=cl[i%6], [x,z]=at(a,d); if (REG.some(r=>!r.ring&&Math.abs(Math.sin(a-r.mid)*d)<4&&Math.cos(a-r.mid)>0)) continue; this.set(k,x,z,R()*6.28,k==='cart'?3:3.4,k==='cart'?1.3:.6); }
    this.set('well',...at(REG[2].mid+.62,18.5),1,2.9,1.5); this.set('fire',...at(REG[4].mid+.62,18),0,4,.9,{glow:.5}); this.set('gazebo',...at(REG[0].mid+.62,18.8),REG[0].mid+.62,4,0);
    // Sütun
    this.put('altar',()=>[[G.cyl(4.2,4.7,.35,26),'#8f938f',[0,.17,0]],[G.cyl(3.4,3.7,.4,26),'#a8aca6',[0,.52,0]],[G.cyl(2.2,2.5,.45,26),'#8a8f8c',[0,.92,0]],...REG.map((r,i)=>[G.box(.5,.1,.5),EL[r.id].c,[Math.sin(i/13*6.283)*3.0,.74,Math.cos(i/13*6.283)*3.0],[0,i/13*6.283,0]])],0,0,0,1,3.3);
    this.stone=new T.Group(); this.stone.position.y=5.4; this.pmat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.3,metalness:.1}); this.pc=C('#dfe6ea');
    const col=new T.Mesh(geo('column',()=>[[G.cyl(1.05,1.45,1.2,8),'#d5dad6',[0,1.6,0]],[G.cyl(.8,1.02,7.4,8),'#fff',[0,5.6,0],[0,.39,0]],[G.cyl(1.35,.82,.7,8),'#e8ece8',[0,9.5,0],[0,.39,0]],[G.oct(1),'#fff',[0,11.3,0],[0,0,0],[.75,1.7,.75]],...[-1,1].flatMap(s=>[0,1,2].map(i=>[G.box(.14,1.5,.1),'#a3121f',[s*.62,3.4+i*1.9,.78-i*.05],[0,s*.6,0]])),...[0,1,2,3,4,5,6,7,8,9].map(i=>[G.box(.13,.8,.1),'#7a1f24',[Math.sin(i*.8)*.98,2.7+i*.65,Math.cos(i*.8)*.98],[0,i*.8,.3]])]),this.pmat); col.castShadow=true; this.scene.add(col); this.scene.add(this.stone);
    REG.forEach((r,i)=>{ const m=new T.Mesh(new T.OctahedronGeometry(.42),new T.MeshBasicMaterial({color:EL[r.id].c,transparent:true})); m.position.set(Math.sin(i/13*6.283)*2.5,Math.sin(i*2.4)*.35,Math.cos(i/13*6.283)*2.5); m.scale.set(.7,1.5,.7); this.stone.add(m); this.shards.push(m); });
    const npc=(...a)=>this.npc(...a);
    npc('umay','Umay Nine',...at(REG[0].mid+.55,9),{f:'mage',c:'#1c8f8a',w:'staff'});
    npc('korkut','Demirci Korkut',...at(REG[1].mid+.6,16),{f:'barbarian',hide:/Cape/,w:'hammer'});
    npc('ayla','Tüccar Ayla',...at(REG[3].mid+.6,16),{f:'rogue',c:'#e0912f'});
    npc('alp','Bekçi Alp',...at(REG[4].mid+.3,15.5),{f:'knight',c:'#c8402f',w:'sw1'});
    npc('zehra','Pazarcı Zehra',...at(REG[2].mid+.33,14.5),{f:'mage',c:'#b0452f'}); { const [x,z]=at(REG[2].mid+.33,17); this.set('stand2',x,z,REG[2].mid+.33+Math.PI,3.4,1.7); this.set('bags',...at(REG[2].mid+.2,16.6),1,3,.5); }
    npc('defne','Kapsülcü Defne',...at(REG[3].mid+.24,13.5),{f:'mage',c:'#5a7a2e'});
    npc('bora','Meydancı Tomris',...at(REG[0].mid+.62,15.6),{f:'barbarian',c:'#8e2a2a',w:'sw1'});
    const [kx,kz]=at(REG[1].mid+.6,25.5); this.set('smith',kx,kz,REG[1].mid+.6+Math.PI,2.5,5); const [ox,oz]=at(REG[1].mid+.75,17); this.put('anvil',()=>[[G.cyl(.55,.65,.6,10),'#5b3d24',[0,.3,0]],[G.box(.9,.22,.5),'#4a5058',[0,.72,0]],[G.box(.4,.3,.34),'#3d434a',[0,.95,0]],[G.box(1.35,.28,.55),'#6b747d',[0,1.2,0]],[G.cone(.24,.6,8),'#6b747d',[.95,1.2,0],[0,0,-1.57]],[G.box(.5,.08,.3),'#ff7a2f',[-.1,1.37,0]]],ox,oz,.4,1.1,.8);
    const [ax,az]=at(REG[3].mid+.6,18.8); this.set('stand',ax,az,REG[3].mid+.6+Math.PI/2,3.4,1.9); this.set('stand2',...at(REG[3].mid+.82,20),REG[3].mid+.8+Math.PI,3.2,1.6);
    const tr=[], Q=rng(5); for (let i=0;i<34;i++) { const a=Q()*6.28,d=37.5+Q()*8; if (REG.some(r=>!r.ring&&Math.abs(Math.sin(a-r.mid)*d)<5&&Math.cos(a-r.mid)>0)) continue; const [x,z]=at(a,d); tr.push([x,z,.62+Q()*.4,a*9]); addSolid(x,z,.6); } this.inst('tree1',tr.filter((_,i)=>i%3),{}); this.inst('cherry',tr.filter((_,i)=>i%3===0).map(o=>[o[0],o[1],o[2]*.55,o[3]]),{t:'#ffb3d4',a:.6,gn:2.3});
    this.fires=fires;
  },
  shrines() { this.shr=REG.map((r,i)=>{ const p=shrineAt[i], a=r.mid+Math.PI, cx=Math.cos(a), sz=-Math.sin(a); for (const s of [-1,1]) this.set('column',p.x+cx*s*1.7,p.z+sz*s*1.7,0,3.1,.7,{tint:'#dcdccf',amt:.6,gain:2.2}); const m=this.put('shr'+i,()=>[[G.cyl(2.3,2.6,.3,20),'#9aa09a',[0,.12,0]],[G.box(4.6,.5,.9),'#b9bdb2',[0,3.55,0]],[G.box(3.9,.35,.7),shade(EL[r.id].c,-.25),[0,3.95,0]]],p.x,p.z,a,1,0); const c=still('crystal1',{tint:EL[r.id].c,gain:2.6,glow:.7}); c.scale.setScalar(2); c.position.set(p.x,groundY(p.x,p.z)+1.4,p.z); this.scene.add(c); this.cells.push({x:p.x,z:p.z,r:6,m:c}); return c; }); },
  sky() {
    this.sun=new T.DirectionalLight('#ffedc8',3.1); this.sun.castShadow=true; const c=this.sun.shadow; c.mapSize.set(2048,2048); Object.assign(c.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:150}); c.bias=-.0008; c.normalBias=.08;
    this.hemi=new T.HemisphereLight('#cfe6ff','#7d7358',1.5); this.scene.add(this.sun,this.sun.target,this.hemi);
    this.fog=new T.Fog('#cdeedd',40,165); this.scene.fog=this.fog;
    this.skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uT,a:{value:C('#4fa9e6')},b:{value:C('#cdeedd')},ck:{value:1}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform vec3 a,b; uniform float uT,ck; varying vec3 p; float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec3 d=normalize(p); float s=max(dot(d,normalize(vec3(.5,.5,.35))),0.); vec3 c=mix(b,a,smoothstep(.0,.55,d.y)); c+=vec3(1.,.85,.55)*(smoothstep(.9965,.9985,s)*1.2+pow(s,24.)*.28+pow(s,4.)*.08);
      if(d.y>.02){ vec2 q=d.xz/(d.y+.18)*1.5+uT*.012; float f=n(q)*.5+n(q*2.1)*.3+n(q*4.3)*.2; float k=smoothstep(.5,.78,f)*smoothstep(.02,.22,d.y); c=mix(c,mix(b*.92,vec3(1.),.62+.3*s),k*.8*ck); }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`});
    this.dome=new T.Mesh(new T.SphereGeometry(230,28,16),this.skyMat); this.dome.frustumCulled=false; this.dome.renderOrder=5; /* en son: yalnızca açıkta kalan gök boyanır */ this.scene.add(this.dome);
    const n=130, P=new Float32Array(n*3); for(let i=0;i<n*3;i++) P[i]=Math.random(); this.moteB=P; const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    this.motes=new T.Points(g,new T.PointsMaterial({map:(()=>{ const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'), g=x.createRadialGradient(16,16,0,16,16,16); g.addColorStop(0,'#fff'); g.addColorStop(.35,'#fffb'); g.addColorStop(1,'#fff0'); x.fillStyle=g; x.fillRect(0,0,32,32); return new T.CanvasTexture(c); })(),size:.24,color:'#fff',transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending})); this.motes.frustumCulled=false; this.scene.add(this.motes);
  },
  // Metal ve karakterler için gökyüzünden yansıma
  env(ren) { const s=new T.Scene(), m=new T.Mesh(new T.SphereGeometry(50,24,12),new T.MeshBasicMaterial({side:T.BackSide,vertexColors:true})), p=m.geometry.attributes.position, K=[], c=new T.Color(); for (let i=0;i<p.count;i++) { const y=p.getY(i)/50; c.set('#6b6552'); if (y>-.05) c.set('#f6f3e4').lerp(C('#6fb2e6'),clamp(y*1.6,0,1)); K.push(c.r,c.g,c.b); } m.geometry.setAttribute('color',new T.Float32BufferAttribute(K,3)); s.add(m); const l=new T.Mesh(new T.SphereGeometry(7),new T.MeshBasicMaterial({color:C('#fff4d8').multiplyScalar(9)})); l.position.set(24,28,18); s.add(l); const g=new T.PMREMGenerator(ren); this.scene.environment=g.fromScene(s,.03).texture; g.dispose(); },
  cull(p) { for (const n of this.npcs) if (n.far) n.m.visible=Math.hypot(n.x-p.x,n.z-p.z)<75; for (const c of this.cells) c.m.visible=Math.hypot(c.x-p.x,c.z-p.z)<Gfx.far()-15+c.r; },
  update(dt, t, p, reg) {
    uT.value=t; const s=reg?reg.sky:['#4fa9e6','#d8f0e4'], k=Math.min(1,dt*1.6), dark=reg&&!reg.dun&&(reg.id==='karanlik'||reg.id==='hayalet'||reg.id==='ates'||reg.id==='ejder'), U=this.skyMat.uniforms;
    U.a.value.lerp(C(s[0]),k); U.b.value.lerp(C(s[1]),k); this.fog.color.copy(U.b.value); if (this.wm) { this.wm.uniforms.sk.value.copy(U.b.value); this.wm.uniforms.fc.value.copy(U.b.value).convertLinearToSRGB(); }
    const dn=reg&&reg.dun; this.sun.intensity=lerp(this.sun.intensity,dn?1.5:dark?2:3.1,k); this.hemi.intensity=lerp(this.hemi.intensity,dn?.95:dark?1.35:1.5,k); const ff=Gfx.far(); this.fog.near=dn?13:ff*.24; this.fog.far=dn?44:ff; this.hemi.color.lerp(U.b.value.clone().lerp(C('#fff'),.5),k);
    if ((this.ct=(this.ct||0)-dt)<0) { this.ct=.4; this.cull(p); this.mow(p); }
    this.dome.position.set(p.x,0,p.z); const g=76/2048*8, sx=Math.round(p.x/g)*g, sz=Math.round(p.z/g)*g; this.sun.target.position.set(sx,p.y||0,sz); this.sun.position.set(sx+34,(p.y||0)+52,sz+24);
    const fall={buz:-3,ates:2.4,ejder:2,su:.4,karanlik:.7,hayalet:1,zehir:1.2,psisik:.9,isik:.7}[reg&&reg.id]??-.5, a=this.motes.geometry.attributes.position, B=this.moteB, W=(v,o,w)=>((v-o)%w+w)%w-w/2;
    this.motes.material.color.set(reg?(reg.id==='buz'?'#ffffff':EL[reg.id].c):'#fff3c0').lerp(C('#fff'),.35);
    for(let i=0;i<a.count;i++) a.setXYZ(i,p.x+W(B[i*3]*50+Math.sin(t*.5+i)*1.5+(reg&&reg.id==='hava'?t*9:t*.7),p.x,50),p.y+W(B[i*3+1]*18+t*fall,p.y,18)+6,p.z+W(B[i*3+2]*50+Math.cos(t*.4+i)*1.5,p.z,50)); a.needsUpdate=true;
    this.stone.rotation.y=t*.35; this.pmat.color.lerp(this.pc,Math.min(1,dt*3)); this.pmat.emissive.copy(this.pmat.color).multiplyScalar(.22); this.npcs.forEach((n,i)=>{ if (n.m.visible&&Math.hypot(p.x-n.x,p.z-n.z)<(n.far?45:86)) animate(n.m,t+i,0,0); });
    this.shr.forEach((m,i)=>m.rotation.y=t*.6+i);
  },
  mapCanvas(size) { const c=document.createElement('canvas'); c.width=c.height=size; const x=c.getContext('2d'), im=x.createImageData(size,size), k=(WR+8)*2/size;
    for(let j=0;j<size;j++) for(let i=0;i<size;i++) { const wx=(i-size/2)*k, wz=(j-size/2)*k, d=Math.hypot(wx,wz); if(d>WR+4) continue; const r=regionAt(wx,wz), y=groundY(wx,wz), q=C(r?(y<LIQ+.1?r.liq:r.g[0]):'#c9ab78').convertLinearToSRGB(), s=1+(groundY(wx+3,wz)-y)*.09, o=(j*size+i)*4; im.data[o]=q.r*255*s; im.data[o+1]=q.g*255*s; im.data[o+2]=q.b*255*s; im.data[o+3]=255; }
    x.putImageData(im,0,0); return c; },
};
