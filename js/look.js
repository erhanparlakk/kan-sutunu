// Kuşanma: takılan her item karakterin üstünde görünür. Ölçüler kollar açık duruşa göredir, parça kemiğe bağlanır.
const TIER=[ // nadirlik: ana, süs, koyu
  {m:'#a7a294',t:'#6f5b43',d:'#4b4238'}, {m:'#4f8ed8',t:'#e4edf5',d:'#24456e'}, {m:'#9250dc',t:'#f0c9ff',d:'#3f2170'}, {m:'#eda12c',t:'#fff1b5',d:'#7a4310'}, {m:'#d4264a',t:'#ffd166',d:'#2c0d18'},
];
const LINEN='#b7a68a';
const inv0={}; // kemiklerin duruş matrisinin tersi
function boneInv(n) { if (!inv0[n]) { const s=ART.g.knight.scene; s.updateMatrixWorld(true); s.traverse(o=>{ if (!o.isMesh) inv0[o.name]=o.matrixWorld.clone().invert(); }); } return inv0[n]; }
const partOf=(file,re)=>{ let r=null; ART.g[file].scene.traverse(o=>{ if (o.isMesh&&re.test(o.name)) r=r||o; }); return r; };
const itemMt=(u,it)=>{ if (!it||it.up<7) return u.mat; const k='_'+it.t+it.up; if (u[k]) return u[k]; const mt=mkMat(C(RAR[Math.min(4,1+(it.up-6))].c).multiplyScalar(1.2),.03+.03*(it.up-6)); mt.emissive=u.mat.emissive; mt.list=u.mat.list; return u[k]=mt; };
// Başka karakter dosyasındaki giysiyi aynı iskelete giydirir.
function graft(m,file,re,mt,o={}) {
  const u=m.userData, src=partOf(file,re); if (!src) return null; const mat=skin(src.material,mt||u.mat,o); let q;
  if (src.isSkinnedMesh) { u.sk=u.sk||{}; const s=u.sk[file]=u.sk[file]||new T.Skeleton(src.skeleton.bones.map(b=>u.B[b.name]),src.skeleton.boneInverses); q=new T.SkinnedMesh(src.geometry,mat); q.bind(s,src.bindMatrix); q.frustumCulled=false; }
  else q=new T.Mesh(src.geometry,mat);
  q.position.copy(src.position); q.quaternion.copy(src.quaternion); q.scale.copy(src.scale); q.castShadow=true; u.B[src.parent.name].add(q); return q;
}
// Kodla kurulan parçayı kemiğe bağlar.
function pin(m,bone,key,f,mt,o={}) {
  const u=m.userData, g=new T.Mesh(geo('lk'+lkS+key,f),skin({color:C('#fff')},mt||u.mat,{metal:.35,rough:.45,...o})); g.material.vertexColors=true; g.material.flatShading=true; if (o.glow) g.material.emissive=C(o.glow).multiplyScalar(.75);
  g.castShadow=!o.glow; g.matrixAutoUpdate=false; g.matrix.copy(boneInv(bone)); u.B[bone].add(g); return g;
}
const both=f=>{ f(1,'l'); f(-1,'r'); };
const QT4=1.5707963;
const FAM={savasci:'hv',makina:'hv',okcu:'lt',ninja:'lt',buyucu:'mg'};
const STIER={}, hexMix=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString(); let lkS='';
function dress(m,cls,L) {
  const u=m.userData, fam=FAM[cls], mk=cls==='makina', K=k=>{ const it=L[k], id=setOf(it); lkS=id||''; if (!it) return null; const t=TIER[it.rar]; if (!id) return t; return STIER[id+it.rar]=STIER[id+it.rar]||{m:hexMix(t.m,SETS[id].c,.8),t:t.t,d:hexMix(t.d,SETS[id].c,.3)}; }, E=k=>EL[L[k].el]?EL[L[k].el].c:'#fff';
  const a=L.a, ta=K('a'), ra=a?a.rar:-1, dye=mk?{c:a?ta.m:'#93a3ab',a:a?.8:.9}:a?{c:ta.m,a:ra?.78:.45}:{c:LINEN,a:.9}, bo={dye,metal:mk?.6:fam==='hv'&&ra>0?.45:.05,rough:mk||fam==='hv'&&ra>0?.42:.75}, am=itemMt(u,a);
  // Gövde zırhı: gövde, kol ve bacak modeli sınıfa ve nadirliğe göre değişir.
  const f=mk?'knight':fam==='hv'?(ra>0?'knight':'barbarian'):fam==='mg'?(a?'mage':'rogue'):'rogue';
  for (const p of [/_Body$/,/ArmLeft$/,/ArmRight$/,/LegLeft$/,/LegRight$/]) graft(m,f,p,am,bo);
  if (ra>0) { const s=fam==='hv'?1:fam==='lt'?.82:.88; both((d,k)=>{ // omuzluk
      const c=[d*.27,1.13,0], P=[[G.sph(1,9,7),ta.m,c,[0,0,0],[.2*s,(.18+.015*ra)*s,.2*s]],[G.tor(.19*s,.03,5,14),ta.t,[d*(.27+.1*s),1.12,0],[0,QT4,0]]];
      if (ra>1) P.push([G.sph(1,9,7),ta.d,[d*.22,1.18,0],[0,0,0],[.2*s,.19*s,.23*s]],[G.tor(.225*s,.025,5,14),ta.t,[d*.25,1.18,0],[0,QT4,0]]);
      if (ra>2) P.push([G.cone(.06,.3,5),ta.t,[d*.2,1.42,0],[0,0,d*.35]],[G.cone(.045,.2,5),ta.t,[d*.27,1.36,.13],[.5,0,d*.1]],[G.cone(.045,.2,5),ta.t,[d*.27,1.36,-.13],[-.5,0,d*.1]]);
      if (ra>3) P.push([G.cone(.06,.42,5),ta.d,[d*.1,1.45,.1],[.3,0,d*.75]],[G.cone(.06,.42,5),ta.d,[d*.1,1.45,-.1],[-.3,0,d*.75]]);
      pin(m,'upperarm'+k,'pa'+ra+k+s,()=>P,am); if (ra>2) pin(m,'upperarm'+k,'pg'+a.el+k,()=>[[G.oct(.07),E('a'),[d*.32,1.32,0]]],am,{glow:E('a')}); }); }
  if (ra>1) { pin(m,'chest','ch'+ra+fam,()=>[[G.sph(1,10,8),ta.m,[0,1,.17],[0,0,0],[.27,.2,.2]],[G.tor(.15,.022,5,16),ta.t,[0,1,.35],[-.1,0,0]],[G.box(.05,.34,.04),ta.t,[0,.82,.355],[.05,0,0]],...(ra>2?[-1,1].map(d=>[G.box(.26,.045,.05),ta.t,[d*.17,1.05,.31],[0,d*.55,d*.55]]):[]),...(ra>3?[-1,0,1].map(d=>[G.cone(.035,.2,4),ta.t,[d*.1,1.15,.35],[.5,0,-d*.4]]):[])],am);
    pin(m,'chest','chg'+a.el,()=>[[G.oct(.08),E('a'),[0,1,.385],[0,0,0],[1,1.2,.6]]],am,{glow:E('a')}); }
  // Başlık
  const h=L.h, th=K('h'), rh=h?h.rar:-1, hm=itemMt(u,h), hd=h&&{dye:{c:th.m,a:.8},metal:.1,rough:.6}, hs={...hd,metal:.6,rough:.36}, gem=(p,s=.08)=>pin(m,'head','hg'+h.el+p,()=>[[G.oct(s),E('h'),p,[0,0,0],[1,1.3,.7]]],hm,{glow:E('h')});
  const crown=(y,r,n,l)=>pin(m,'head','cr'+rh+y+n,()=>[[G.tor(r,.04,5,18),th.t,[0,y,0],[QT4,0,0]],...Array.from({length:n},(_,i)=>{ const q=i/n*6.283; return [G.cone(.05,l*(i%2?.7:1),4),i%2?th.m:th.t,[Math.sin(q)*r,y+l*.4,Math.cos(q)*r],[Math.cos(q)*.18,0,-Math.sin(q)*.18]]; })],hm);
  const horns=(y,x,l)=>pin(m,'head','hn'+rh+y+x+l,()=>[-1,1].flatMap(d=>[[G.cyl(.06,.1,l*.6,6),th.d,[d*x,y,.1],[0,0,-d*1]],[G.cone(.065,l*.8,6),th.t,[d*(x+l*.36),y+l*.5,.1],[0,0,-d*.2]]]),hm);
  const plume=(y,n)=>pin(m,'head','pl'+rh+y,()=>Array.from({length:n},(_,i)=>[G.box(.07,.34-.03*Math.abs(i-1),.17),i%2?th.t:th.m,[0,y-.07*i*i*.45+.05,.22-.17*i],[-.25*i+.1,0,0]]),hm,{metal:0,rough:.8});
  if (mk) { const g=partMesh('robotHead',()=>robotHead,u,{metal:.6,rough:.35}); g.scale.setScalar(.98); u.B.head.add(g);
    if (h) { pin(m,'head','rb'+rh,()=>[[G.box(1.04,.2,.98),th.m,[0,2.18,-.02]],[G.box(1.1,.07,1.04),th.t,[0,2.07,-.02]],...(rh>0?[[G.box(.14,.16,1.04),th.t,[0,2.34,-.02]]]:[]),...(rh>1?[-1,1].map(d=>[G.box(.08,.5,.42),th.m,[d*.62,2.05,-.05],[0,0,-d*.2]]):[]),...(rh>2?[0,1,2].map(i=>[G.box(.07,.34-.07*i,.2),th.t,[0,2.52-.04*i,.28-.27*i],[-.2,0,0]]):[])],hm); if (rh>1) gem([0,2.18,.5]); if (rh>3) horns(2.25,.62,.5); } }
  else if (cls==='savasci') { graft(m,'knight',/_Head$/);
    if (h) { if (!rh) graft(m,'barbarian',/_Hat$/,hm,hd); else graft(m,'knight',/_Helmet$/,hm,hs); if (rh===1) pin(m,'head','kr1',()=>[[G.box(.1,.1,.9),th.t,[0,2.44,-.02]]],hm); if (rh===2) { plume(2.6,5); gem([0,2.12,.62]); } if (rh>2) { horns(2.05,.6,rh>3?.75:.55); gem([0,2.12,.62],.1); } if (rh===3) plume(2.6,5); if (rh>3) crown(2.36,.4,10,.34); } }
  else if (cls==='okcu') { if (!h) graft(m,'rogue',/_Head$/); else { graft(m,'hooded',/_Hooded$/,hm,{dye:{c:th.m,a:.8,s:1},rough:.7}); if (rh>0) pin(m,'head','fe'+rh,()=>Array.from({length:rh},(_,i)=>[G.cone(.08,.62-.06*i,4),i%2?th.t:th.m,[.5+.03*i,2.1+.04*i,-.12-.13*i],[-.55-.2*i,0,-.3],[.45,1,1]]),hm,{metal:0}); if (rh>1) { pin(m,'head','ci'+rh,()=>[[G.tor(.53,.035,5,20),th.t,[0,1.93,.02],[QT4-.15,0,0]]],hm,{metal:.6}); gem([0,2.01,.58]); } if (rh>3) horns(2.2,.36,.8); } }
  else if (cls==='ninja') { if (rh<2) graft(m,'rogue',/_Head$/); else graft(m,'hooded',/_Hooded$/,hm,{dye:{c:C(th.d).lerp(C(th.m),.35).getStyle(),a:.9,s:1},rough:.7});
    if (h) { pin(m,'head','nb'+rh,()=>[[G.cyl(.55,.55,.11,18),rh?th.m:th.t,[0,1.92,0],[.08,0,0]],[G.box(.3,.15,.05),rh?th.t:'#c9ced0',[0,1.9,.54],[.05,0,0]],[G.box(.1,.5,.03),rh?th.m:th.t,[.08,1.68,-.6],[.3,0,.25]],[G.box(.1,.42,.03),rh?th.m:th.t,[-.08,1.7,-.62],[.4,0,-.3]]],hm,{metal:.1,rough:.7});
      if (rh>0) pin(m,'head','nm'+rh,()=>[[G.sph(1,12,8),th.d,[0,1.4,.13],[0,0,0],[.47,.19,.44]],[G.box(.34,.03,.03),th.t,[0,1.43,.57]]],hm,{metal:.1,rough:.7}); if (rh>2) { horns(2.12,.3,rh>3?.7:.45); gem([0,1.92,.6]); } if (rh>3) crown(2.02,.52,8,.22); } }
  else { graft(m,'mage',/_Head$/); if (h) { graft(m,rh?'mage':'skmage',/_Hat$/,hm,hd); if (rh>1) { pin(m,'head','mb'+rh,()=>[[G.tor(.56,.05,5,20),th.t,[0,1.86,0],[QT4,0,0]]],hm,{metal:.6}); gem([0,1.95,.62],.1); } if (rh>2) crown(1.95,.6,8,.26); if (rh>3) { const s=pin(m,'head','ms'+h.el,()=>[[G.tor(.95,.025,5,28),E('h'),[0,2.35,0],[QT4+.25,0,0]],...[0,1,2].map(i=>[G.oct(.09),E('h'),[Math.sin(i*2.09)*.95,2.35-Math.cos(i*2.09)*.24,Math.cos(i*2.09)*.95]])],hm,{glow:E('h')}); s.castShadow=false; } } }
  // Pelerin
  const p=L.p, tp=K('p'), rp=p?p.rar:-1, pm=itemMt(u,p);
  if (p) { const c=graft(m,fam==='hv'?'knight':fam==='mg'?'mage':'rogue',/_Cape$/,pm,{dye:{c:tp.m,a:.92},rough:.8}), w=[.84,.94,1,1.08,1.18][rp]; c.scale.x*=w; c.scale.z*=1.25; c.position.z-=.04; c.material.side=T.DoubleSide;
    pin(m,'chest','cl'+rp,()=>[...[-1,1].map(d=>[G.cyl(.075,.075,.05,8),tp.t,[d*.2,1.17,.22],[QT4,0,0]]),...(rp>0?[[G.tor(.27,.035,5,16),tp.t,[0,1.2,-.05],[QT4+.2,0,0]]]:[]),...(rp>1?Array.from({length:9},(_,i)=>{ const q=1.1+i*.51; return [G.ico(.12+.012*rp),rp>2?'#f4ead6':tp.d,[Math.sin(q)*.34,1.2,Math.cos(q)*.3-.06]]; }):[]),...(rp>2?[-1,1].flatMap(d=>[0,1].map(i=>[G.box(.05,.26,.03),tp.t,[d*(.34-.2*i)*w,.32-.03*i,-.42],[.12,0,d*.1]])):[]),...(rp>3?[-1,1].flatMap(d=>[0,1,2].map(i=>[G.cone(.05,.5-.1*i,4),i%2?tp.t:tp.d,[d*(.34+.09*i),1.32-.13*i,-.3],[-.5,0,-d*(.5+.35*i)]])):[])],pm,{metal:.15,rough:.6}); }
  // Eldiven
  const e=L.e, te=K('e'), re=e?e.rar:-1;
  if (e) both((d,k)=>{ const mt=itemMt(u,e);
    pin(m,'lowerarm'+k,'gc'+re+k,()=>[[G.cyl(.16,.185,.24,10),te.m,[d*.66,1.1,0],[0,0,d*QT4]],[G.tor(.185,.03,5,14),te.t,[d*.55,1.1,0],[0,QT4,0]],...(re>1?[[G.tor(.17,.022,5,14),te.t,[d*.7,1.1,0],[0,QT4,0]]]:[]),...(re>2?[0,1,2].map(i=>[G.cone(.04,.17+.03*re-.03*i,4),te.t,[d*(.58+.09*i),1.31,0],[0,0,d*.5]]):[]),...(re>3?[[G.box(.3,.03,.12),te.d,[d*.62,1.27,0]]]:[])],mt,{metal:re?.5:.05,rough:re?.4:.8});
    pin(m,'hand'+k,'gh'+re+k,()=>[[G.sph(1,9,7),re?te.d:te.t,[d*.88,1.1,0],[0,0,0],[.13,.14,.145]],...(re>0?[[G.box(.13,.04,.18),te.m,[d*.86,1.235,0]]]:[]),...(re>2?[-1,0,1].map(i=>[G.cone(.025,.09,4),te.t,[d*.92,1.26,i*.06]]):[])],mt,{metal:re?.4:.05,rough:.5});
    if (re>1) pin(m,'lowerarm'+k,'gg'+e.el+k,()=>[[G.oct(.055),E('e'),[d*.66,1.27,0]]],mt,{glow:E('e')}); });
  // Ayakkabı
  const b=L.f, tb=K('f'), rb=b?b.rar:-1;
  if (b) both((d,k)=>{ const mt=itemMt(u,b), x=d*.17;
    pin(m,'lowerleg'+k,'bs'+rb+k,()=>[[G.cyl(.165,.145,.2+.03*rb,10),tb.m,[x,.24+.01*rb,0]],[G.tor(.165,.03,5,14),tb.t,[x,.34+.025*rb,0],[QT4,0,0]],...(rb>1?[[G.sph(1,8,6),tb.t,[x,.36,.11],[0,0,0],[.085,.1,.07]]]:[]),...(rb>2?[0,1,2].map(i=>[G.box(.03,.09,.26-.05*i),tb.t,[x+d*(.16+.02*i),.3+.07*i,-.1-.03*i],[.5+.2*i,0,0]]):[]),...(rb>3?[[G.cone(.045,.24,5),tb.t,[x,.44,.16],[.45,0,0]]]:[])],mt,{metal:rb?.45:.05,rough:rb?.42:.8});
    pin(m,'foot'+k,'bf'+rb+k,()=>[[G.sph(1,10,7),tb.m,[x,.07,.09],[0,0,0],[.155,.13,.25]],[G.box(.29,.05,.46),tb.d,[x,.025,.09]],...(rb>0?[[G.box(.2,.045,.1),tb.t,[x,.165,.17],[.35,0,0]]]:[]),...(rb>3?[[G.cone(.05,.18,5),tb.t,[x,.1,.38],[1.4,0,0]]]:[])],mt,{metal:rb?.45:.05,rough:rb?.42:.8});
    if (rb>2) pin(m,'lowerleg'+k,'bg'+b.el+k,()=>[[G.oct(.05),E('f'),[x,.36,.19]]],mt,{glow:E('f')}); });
  // Kemer
  const l=L.l, tl=K('l'), rl=l?l.rar:-1;
  if (l) { const mt=itemMt(u,l); pin(m,'hips','bt'+rl,()=>[[G.cyl(.43,.44,.11,16),rl?tl.d:tl.t,[0,.52,0],[0,0,0],[1,1,.9]],[G.tor(.435,.018,4,20),tl.t,[0,.575,0],[QT4,0,0],[1,.9,1]],[G.box(.2,.17,.06),tl.m,[0,.52,.4]],[G.box(.12,.09,.07),tl.d,[0,.52,.405]],...(rl>0?[-1,1].map(d=>[G.box(.13,.15,.12),tl.m,[d*.36,.45,.2],[0,d*.9,0]]):[]),...(rl>1?[-1,1].map(d=>[G.box(.2,.26,.04),tl.m,[d*.4,.38,-.08],[0,QT4,d*.16]]):[]),...(rl>2?[[G.box(.2,.3,.03),tl.m,[0,.31,.4],[-.06,0,0]],[G.box(.22,.04,.04),tl.t,[0,.17,.41]]]:[]),...(rl>3?[-1,1].flatMap(d=>[[G.cone(.045,.2,4),tl.t,[d*.14,.68,.4],[.2,0,-d*.4]],[G.tor(.1,.02,4,12),tl.t,[d*.3,.42,.32],[0,d*.7,0]]]):[])],mt,{metal:rl?.4:.05,rough:.55}); if (rl>1) pin(m,'hips','bg0'+l.el,()=>[[G.oct(.055),E('l'),[0,.52,.45]]],mt,{glow:E('l')}); }
  // Kolye: ağır göğüslükte öne kayar
  const n=L.m, tn=K('m'), rn=n?n.rar:-1;
  if (n) { const mt=itemMt(u,n), z=ra>1?.1:.02, y=ra>1?.8:.88; pin(m,'chest','nk'+rn+z,()=>[...[-1,1].flatMap(d=>Array.from({length:6},(_,i)=>[G.ico(.024+.003*rn),tn.t,[d*(.24-.04*i),1.17-(1.17-y-.06)*i/5.5,.25+z+.1*Math.sin(i/6*2.2)]])),[G.tor(.07+.012*rn,.02,5,12),rn?tn.t:'#cfd3d0',[0,y-.03,.37+z]],...(rn>2?[0,1,2,3,4].map(i=>[G.cone(.02,.09,4),tn.m,[Math.sin(i*1.256)*(.12+.01*rn),y-.03+Math.cos(i*1.256)*(.12+.01*rn),.37+z],[0,0,-i*1.256]]):[])],mt,{metal:.6,rough:.3}); pin(m,'chest','ng'+rn+n.el+z,()=>[[G.oct(.05+.01*rn),E('m'),[0,y-.03,.385+z]]],mt,{glow:E('m')}); }
  // Yüzükler: biri sağ, biri sol elde
  [['y1',-1,'r'],['y2',1,'l']].forEach(([s,d,k])=>{ const y=L[s]; if (!y) return; const t=TIER[y.rar], mt=itemMt(u,y), r=e?.155:.135; pin(m,'hand'+k,'yr'+y.rar+k+r,()=>[[G.tor(r,.022+.003*y.rar,6,16),y.rar?t.t:'#cfd3d0',[d*.93,1.1,0],[0,QT4,0]]],mt,{metal:.7,rough:.25}); pin(m,'hand'+k,'yg'+y.rar+y.el+k+r,()=>[[G.oct(.045+.012*y.rar),E(s),[d*.93,1.1+r+.03,0]]],mt,{glow:E(s)}); });
}
const normLook=l=>Object.fromEntries(Object.entries(l||{}).filter(([,v])=>v!=null).map(([k,v])=>[k,typeof v==='number'?{t:k[0],rar:v,up:0,el:'isik'}:v]));
const makeHero=(cls,w,az,look)=>{
  // Bir takım tamamlanınca kenar ışığı, üç takım tamamlanınca ayak halkası yanar.
  const N=countSets([w,...Object.values(look||{})]); full=Object.keys(N).filter(k=>N[k]>=3), sc=full[0];
  const m=rig('knight',{atk:ATK[cls],atk2:ATK2[cls],rim:az?'#8d6fe0':sc?C(SETS[sc].c).multiplyScalar(1.1):'#5d7f8a',gl:az?.1:0,part:()=>false}); dress(m,cls,normLook(look));
  if (full.length>=3) { const c=SETS[sc].c, g=partMesh('setr'+sc,()=>[[G.tor(.95,.025,4,36),c,[0,.07,0],[QT4,0,0]],[G.tor(.78,.012,4,36),c,[0,.07,0],[QT4,0,0]],...[0,1,2,3,4,5].map(i=>[G.oct(.07),c,[Math.sin(i*1.047)*.95,.14,Math.cos(i*1.047)*.95]])],m.userData); g.material.emissive=C(c).multiplyScalar(.9); g.castShadow=false; m.userData.body.add(g); }
  arm(m,cls,w||{rar:0,el:'cimen',up:0}); if (az) { m.userData.body.add(partMesh('wings',()=>wings,m.userData)); m.userData.mat.emissive.set('#1a0f33'); }
  return m;
};
const freeHero=m=>{ m.userData.mat.dispose(); for (const k in m.userData.sk||{}) m.userData.sk[k].dispose(); };

// ---- Çantadaki karakter ----
const Fig={yaw:.35,m:null,dirty:1,
  init() { const s=this.s=new T.Scene(); s.background=C('#10383a'); s.environment=scene.environment; s.environmentIntensity=1; const k=new T.DirectionalLight('#fff0d8',2.6); k.position.set(2,4,4); const r=new T.DirectionalLight('#7fd6ff',1.8); r.position.set(-3,2,-3); s.add(k,r,new T.HemisphereLight('#dff4ff','#33423a',.9));
    const d=new T.Mesh(geo('stage',()=>[[G.cyl(1.05,1.2,.16,28),'#2b6a68',[0,-.09,0]],[G.tor(1.05,.03,5,32),'#ffcb3d',[0,0,0],[QT4,0,0]]]),new T.MeshStandardMaterial({vertexColors:true,roughness:.8})); s.add(d); this.c=new T.PerspectiveCamera(26,.5,.1,30); },
  draw(cv,t) { if (!this.s) this.init(); if (this.dirty||!this.m) { if (this.m) { this.s.remove(this.m); freeHero(this.m); } const y=this.tryIt; this.m=makeHero(S.cls,y&&y.slot==='w'?y.it:S.weap[S.cls],false,y&&y.slot!=='w'?{...S.eq,[y.slot]:y.it}:gearLook()); this.s.add(this.m); this.dirty=0; }
    const dom=ren.domElement, pr=ren.getPixelRatio(), w=Math.min(cv.clientWidth,innerWidth), h=Math.min(cv.clientHeight,innerHeight); if (!w||!h) return; const W=Math.round(w*pr), HH=Math.round(h*pr); if (cv.width!==W||cv.height!==HH) { cv.width=W; cv.height=HH; }
    this.c.aspect=w/h; const z=Math.max(7.2,7.2*.62/(w/h)); this.c.position.set(0,1.9,z); this.c.lookAt(0,1.22,0); this.c.updateProjectionMatrix(); this.m.rotation.y=this.yaw; animate(this.m,t,0,0);
    ren.setViewport(0,0,w,h); ren.setScissor(0,0,w,h); ren.setScissorTest(true); ren.render(this.s,this.c); cv.getContext('2d').drawImage(dom,0,dom.height-HH,W,HH,0,0,W,HH); ren.setScissorTest(false); ren.setViewport(0,0,innerWidth,innerHeight); },
};
