// Kan Meydanı: kan taşıyanlarla teke tek dövüş. Yalnızca takım itemleriyle (Efsanevi ve Ölümsüz) girilir.
const arOk=it=>!!setOf(it), arBad=()=>SLOT.map(([k])=>[k,getEq(k)]).filter(([,it])=>it&&!arOk(it));
const arList=()=>[...S.rv.filter(r=>!r.god).sort((a,b)=>RV.findIndex(x=>x[0]===a.id)-RV.findIndex(x=>x[0]===b.id)),...S.rv.filter(r=>r.god).sort((a,b)=>a.rk-b.rk)];
const arRk=i=>Math.min(10,1+(i>>1)), arRew=i=>{ const rk=arRk(i), nw=i>=S.ar.i; return {gold:Math.round((nw?130:45)*Math.pow(1.3,rk)), coin:nw?4+(i>>2):1+(i>>3), xp:Math.round(mobStat(rk).xp*(nw?8:3))}; };
const Ar={on:false,cd:0,
  build() { // köyden uzakta, haritanın dışında ayrı bir meydan
    const w=World, g=this.g=new T.Group(), add=(k,f,o={})=>{ const m=new T.Mesh(geo('ar'+k,f),MAT); m.position.set(ARX,0,0); m.receiveShadow=true; m.castShadow=!!o.sh; g.add(m); return m; }, ring=(n,f)=>Array.from({length:n},(_,i)=>f(i/n*6.28318,i));
    add('fl',()=>[[G.cyl(70,70,.3,40),'#5d5148',[0,-.45,0]],[G.cyl(23,23,.4,48),'#d3b588',[0,-.2,0]],[G.tor(ARR,.12,4,64),'#8e2a2a',[0,.02,0],[QT4,0,0]],[G.tor(9,.1,4,48),'#8e2a2a',[0,.02,0],[QT4,0,0]],[G.tor(3.2,.14,4,32),'#5a0d18',[0,.02,0],[QT4,0,0]],...ring(5,a=>[G.box(.16,.05,11.6),'#a8443a',[Math.sin(a)*3,.01,Math.cos(a)*3],[0,a+.63,0]])]);
    add('wl',()=>[...ring(40,(a,i)=>[G.box(3.75,1.7+(i%2)*.25,.8),i%2?'#8b7b6b':'#a08d79',[Math.sin(a)*23.4,.8,Math.cos(a)*23.4],[0,a,0]]),...[0,1,2,3].flatMap(t=>ring(36,a=>[G.box(4.9+t*.45,1.2+t*1.1,2),t%2?'#74665a':'#857566',[Math.sin(a)*(25.4+t*2),.6+t*.55,Math.cos(a)*(25.4+t*2)],[0,a,0]]))],{sh:1});
    add('pl',()=>REG.flatMap((r,i)=>{ const a=i/13*6.28318, x=Math.sin(a)*24, z=Math.cos(a)*24, c=EL[r.id].c; return [[G.cyl(.55,.7,6,8),'#c9bda6',[x,3,z]],[G.box(1.6,.4,1.6),'#8e7f6c',[x,6.1,z],[0,a,0]],[G.box(1.5,3,.08),c,[x-Math.sin(a)*.72,4,z-Math.cos(a)*.72],[0,a,0]],[G.oct(.55),c,[x,6.9,z],[0,0,0],[1,1.4,1]]]; }),{sh:1});
    const R=rng(77); this.fan=[0,1].map(k=>{ const n=150, m=new T.InstancedMesh(geo('fan',()=>[[G.cyl(.26,.42,.95,7),'#ffffff',[0,.48,0]],[G.sph(.27,8,6),'#ffe2c6',[0,1.15,0]]]),MAT,n), M=new T.Matrix4(), q=new T.Quaternion(), s=new T.Vector3(), c=['#d8402c','#3f8fd8','#e2c62c','#4fa05a','#a05cc0','#e6dccb'];
      for (let i=0;i<n;i++) { const a=R()*6.283, t=R()*4|0, d=25.2+t*2; q.setFromAxisAngle(UPV,a+Math.PI); M.compose(pvW.set(ARX+Math.sin(a)*d,1.2+t*1.1,Math.cos(a)*d),q,s.setScalar(.9+R()*.3)); m.setMatrixAt(i,M); m.setColorAt(i,C(c[R()*6|0])); } m.frustumCulled=false; g.add(m); return m; });
    for (let i=0;i<6;i++) { const a=i*1.0472+.2; w.set('torch',ARX+Math.sin(a)*22,Math.cos(a)*22,0,2.5,.5); } g.visible=false; w.scene.add(g);
  },
  enter(i) {
    const r0=arList()[i], rk=arRk(i); if (!r0||arBad().length||this.on) return; UI.close(); this.i=i; this.on=true; this.cd=3; this.t=0; this.g.visible=true; const gr=gear(rk,3), r={...r0,...gr,rk,god:r0.god}; for (const k of RSL) if (r[k]) { r[k].cls=r.cls; r[k].n=''; } r.w.el=r0.w.el;
    shots.forEach(s=>scene.remove(s.m)); shots.length=0; zones.length=0; Object.assign(P,{x:ARX,z:13,yaw:Math.PI,hp:D.max,sh:0,inv:3,beam:P.beam?(P.beam.t=0,P.beam):null,cd:{}}); P.y=0; camYaw=Math.PI; if (comp) { comp.x=ARX+2; comp.z=15; }
    const e=this.e=mkEnemy({n:rvName(r),plan:'human',cls:r.cls,el:r.w.el,rk,i:2,r:REG[0],x:ARX,z:-10,boss:0,rv:r,ar:1}), s=mobStat(rk); e.sc=r.god?1.25:1.08; e.rad=e.sc*.75; e.max=e.hp=s.hp*(r.god?125:98)*(1+.07*rk)*lvK(rk)/hpK(rk); e.dmg=s.dmg/dmK(rk)*(r.god?3.7:3.1)*lvK(rk); e.xp=0; e.sp=(r.god?6.6:6.2)*(r.b==='at'?1.2:1); e.yaw=0; e.hx=ARX; e.hz=0; e.scd=3.5; e.heal=1; target=e;
    snd('rare'); UI.zone('Kan Meydanı',`${e.n}, rank ${rk} ${CLS[e.cls].n}`); UI.hud();
  },
  tick(dt) {
    if (!this.on) return; this.t+=dt; this.fan.forEach((m,k)=>m.position.y=Math.abs(Math.sin(this.t*(3+k*.7)+k))*(this.cd>0||this.end?.35:.14)); const e=this.e;
    if (this.cd>0) { const a=Math.ceil(this.cd); this.cd-=dt; const b=Math.ceil(this.cd); if (a!==b||!this.said) { this.said=1; toast(b>0?String(b):'Dövüş!'); snd(b>0?'hit':'boom'); } P.x=ARX; P.z=13; P.y=0; e.stun=.1; if (this.cd<=0) { P.inv=0; e.st='chase'; e.cd=.8; } }
    else if (e&&!e.dead) { e.st=P.dead?'idle':'chase'; e.scd-=dt; e.dcd=(e.dcd||0)-dt; const d=Math.hypot(e.x-ARX,e.z); if (d>ARR) { e.x=ARX+(e.x-ARX)/d*ARR; e.z*=ARR/d; } }
  },
  live(e) { return this.on||!e.ar; },
  // Rakibin özel hareketleri. true dönerse o an normal saldırı yapılmaz.
  move(e,d) {
    if (this.cd>0||P.dead) return true;
    if (e.heal&&e.hp<e.max*.35) { e.heal=0; const v=e.max*.18; e.hp+=v; floatTxt(e.x,3.4,e.z,'+'+Math.round(v),'#6ff09a'); ringFx(e.x,e.z,2.4,'#6ff09a'); }
    if (e.scd>0||d>20) return false; const f=e.hp/e.max<.5?.75:1; e.scd=(3.2+Math.random()*1.4)*f; if (e.rv.god&&Math.random()<.5) { godMove(e,f); return true; }
    const aim=()=>Math.atan2(P.x-e.x,P.z-e.z), hitP=(x,z,r,m)=>{ if (Math.hypot(P.x-x,P.z-z)<r) hurt(e.dmg*m,e); };
    if (e.cls==='savasci') { if (d<5.5) { warn(e.x,e.z,5.4,.75); wind(e,.75,()=>{ quake(e.x,e.z,5.4,e.el); hitP(e.x,e.z,5.4,1.6); }); } else wind(e,.5,()=>{ e.charge=.5; e.chit=0; }); }
    else if (e.cls==='okcu') { wind(e,.6,()=>{ for (let k=0;k<2;k++) later(k*.35,()=>{ if (!e.dead&&this.live(e)) for (let i=-2;i<3;i++) enemyShot(e,aim()+i*.17,.9); }); }); }
    else if (e.cls==='makina') { wind(e,.5,()=>{ for (let k=0;k<9;k++) later(k*.13,()=>{ if (!e.dead&&this.live(e)) enemyShot(e,aim()+(Math.random()-.5)*.22,.55); }); }); }
    else if (e.cls==='buyucu') { for (let i=0;i<4;i++) later(i*.25,()=>{ if (e.dead||!this.live(e)) return; const x=P.x+P.vx*.45+(i?Math.random()*6-3:0), z=P.z+P.vz*.45+(i?Math.random()*6-3:0); warn(x,z,3,.9); later(.9,()=>{ if (!this.live(e)) return; quake(x,z,3,e.el); hitP(x,z,3,1.35); }); }); wind(e,.7,()=>{}); }
    else { burst(e.x,groundY(e.x,e.z)+1.4,e.z,EL[e.el].c,16); const a=P.yaw; e.x=P.x-Math.sin(a)*2.1; e.z=P.z-Math.cos(a)*2.1; e.yaw=aim(); burst(e.x,1.4,e.z,EL[e.el].c,16); wind(e,.45,()=>hitP(e.x,e.z,3.2,1.5)); }
    return true;
  },
  dodge(e) { if (this.cd>0) return true; if (e.stun>0||e.wind>0||e.dcd>0||Math.random()>.16) return false; e.dcd=1.6; const a=Math.atan2(P.x-e.x,P.z-e.z)+(Math.random()<.5?1.4:-1.4); e.kx+=Math.sin(a)*13; e.kz+=Math.cos(a)*13; floatTxt(e.x,3.2,e.z,'Kaçtı','#cfe8ff'); return true; },
  win(e) {
    if (this.end) return; this.end=1; e.dt0=e.dead=1.9; e.gone=1; P.inv=99; if (target===e) target=null; burst(e.x,1.5,e.z,bloodOf(e.rv.b).c,40); snd('level');
    const i=this.i, w=arRew(i), first=i>=S.ar.i; if (first) S.ar.i=i+1; S.ar.w++; S.ar.s++; S.ar.b=Math.max(S.ar.b,S.ar.s); S.ar.c+=w.coin; S.gold+=w.gold; gainXp(w.xp); save();
    later(1.7,()=>UI.say('Kan Meydanı',[`${e.n} yenildi. +${w.coin} meydan parası, +${nf(w.gold)} altın, +${nf(w.xp)} deneyim.`,...(first?[i+1<arList().length?`Sıralamada ${i+1}. basamağı geçtin. Sıradaki rakip: ${rvName(arList()[i+1])}.`:'Meydanda yenmediğin kimse kalmadı. Tribün adını bağırıyor.']:[])],()=>this.exit(),'#ffcb3d'));
  },
  lose(e) { if (this.end) return; this.end=1; S.ar.l++; S.ar.s=0; setTimeout(()=>{ UI.close(); UI.say('Kan Meydanı',[`${this.e.n} kazandı. Meydanda altın ya da eşya kaybetmezsin.`],()=>this.exit()); },900); },
  quit() { if (Ar.end||Ar.cd>0) return; UI.choose('Pes ediyor musun?','Dövüş yenilgi sayılır. Altın ya da eşya kaybetmezsin.',[{n:'Dövüşe dön',d:'Kaldığın yerden devam eder.',ic:'sword',c:'#22c1b5',f(){}},{n:'Pes et',d:'Köye dönersin.',ic:'boot',c:'#e4301c',f(){ if (!Ar.end) { Ar.end=1; S.ar.l++; S.ar.s=0; Ar.exit(); } }}]); },
  exit() {
    this.on=false; this.end=0; this.said=0; this.cd=0; for (let i=E.length-1;i>=0;i--) if (E[i].ar) { showMesh(E[i],false); E.splice(i,1); } shots.forEach(s=>scene.remove(s.m)); shots.length=0; zones.length=0; for (const p of pets) scene.remove(p.g); pets.length=0; this.e=null; target=null; this.g.visible=false;
    const n=World.npcs.find(n=>n.id==='bora'), k=1-2.4/Math.hypot(n.x,n.z); Object.assign(P,{x:n.x*k,z:n.z*k,hp:D.max,dead:0,inv:1.5,sh:0,cd:{}}); P.y=groundY(P.x,P.z); setHero(); if (comp) { comp.x=P.x+1; comp.z=P.z+1; } World.ct=0; save(); UI.hud(); UI.zone('Son Kapı Köyü');
  },
};
const ARC={kut:10,3:30,4:140};
const rvMove=(e,d,dt)=>{ if (!e.ar) { e.scd=(e.scd??2.5)-dt; e.dcd=(e.dcd||0)-dt; } return Ar.move(e,d); };
Object.assign(UI,{
  p_arena(n) {
    const tab=this.at||'d', a=S.ar, l=arList(), pb=$('#pb'); let h=`<div class="tabs">${[['d','Dövüş'],['o','Ödüller'],['t','Turnuva']].map(([k,v])=>`<button class="btn ${k===tab?'go':''}" data-tab="${k}">${v}</button>`).join('')}</div>`;
    if (tab==='t') h+=Du.tourHtml(); else if (tab==='d') { const bad=arBad(), w=S.weap[S.cls], wb=!arOk(w), sw=S.bag.find(i=>i.t==='w'&&i.cls===S.cls&&arOk(i));
      h+=`<p>${a.w} galibiyet, ${a.l} yenilgi, en uzun seri ${a.b}. Meydan paran: <b>${a.c}</b></p>`+(bad.length?`<div class="card"><h4 class="dn">Meydana bu itemlerle girilmez</h4><p>Burada yalnızca Efsanevi ve Ölümsüz takım itemleri geçer. Boş yuva sorun olmaz.</p><div class="grid">${bad.map(([k,it])=>this.tile(it,'disabled')).join('')}</div><div class="row">${wb&&!sw?`<span>Önce Efsanevi ya da Ölümsüz bir silah bulmalısın.</span>`:`<button class="btn go" data-fix="1">Uygun olmayanları çıkar</button>`}</div></div>`:'<p>Takımların uygun. Meydanda iksir yok, çanta kapalı, can doldurma yarıya iner. Kaybedersen bir şey düşürmezsin.</p>')
      +l.map((r,i)=>{ const st=i<a.i?'ok':i===a.i?'':'lk', w=arRew(i), b=bloodOf(r.b); return `<div class="qc ${st}" style="--q:${b.c}"><div><h4>${i+1}. ${rvName(r)}</h4><p class="goal">${b.n}, rank ${arRk(i)} ${CLS[r.cls].n}, ${EL[r.w.el].n}</p>${i>a.i?'':`<p class="rew">${w.coin} meydan parası, ${nf(w.gold)} altın, ${nf(w.xp)} deneyim</p>`}</div><div class="qb">${i>a.i?'<span>Kilitli</span>':`<button class="btn ${i===a.i?'go':''}" data-f="${i}" ${bad.length?'disabled':''}>${i<a.i?'Tekrar':'Dövüş'}</button>`}</div></div>`; }).join('');
    } else { const c=S.cls, ln=this.al||0, id=c+ln, rk=arRk(Math.max(0,a.i-1)), full=S.bag.length>=BAG, own=new Set([...SLOT.map(([k])=>getEq(k)),...S.bag].filter(setOf).map(i=>setOf(i)+pieceOf(i)));
      h+=`<p>Meydan paran: <b>${a.c}</b>. Aldığın itemler rank ${rk} olur, sıralamada yükseldikçe artar.</p><div class="qc" style="--q:${RAR[3].c}"><div><h4>${MT.kut.n}</h4><p class="goal">Sende ${S.mt.kut||0} tane var.</p></div><div class="qb"><button class="btn sun" data-kut="1" ${a.c<ARC.kut?'disabled':''}>${ARC.kut} para</button></div></div>
       <div class="chips">${[...Array(10).keys()].map(k=>`<button class="btn ${k===ln?'sun':''}" data-ln="${k}">${SETS[c+k].n}</button>`).join('')}</div>${setCard(id,D.sets[id]||0)}${full?'<p class="dn">Çantan dolu, önce yer aç.</p>':''}
       ${SPC(ln).map(p=>`<div class="qc" style="--q:${SETS[id].c}"><div><h4>${pieceName(c,ln,p)}</h4><p class="goal">${own.has(id+p)?'Sende var':'Sende yok'}</p></div><div class="qb">${[3,4].map(r=>`<button class="btn ${r===4?'':'go'}" data-by="${p}" data-r="${r}" ${a.c<ARC[r]||full?'disabled':''}>${RAR[r].n}, ${ARC[r]}</button>`).join('')}</div></div>`).join('')}`;
    }
    pb.innerHTML=h; pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset;
      if (d.tab) { this.at=d.tab; pb.scrollTop=0; } else if (d.ln) this.al=+d.ln; else if (d.tur) return Du.tour(0); else if (d.f) return Ar.enter(+d.f); else if (d.kut) { a.c-=ARC.kut; addMt('kut'); snd('take'); toast('Koruma tılsımı alındı'); save(); }
      else if (d.by) { const p=d.by, r=+d.r, rk=arRk(Math.max(0,a.i-1)); a.c-=ARC[r]; let it; do it=rollItem(rk,true,S.el||'cimen',p[0],null,S.cls); while (it.rar!==r); it.ln=this.al||0; if (p[0]==='y') it.v=+p[1]; it.el=S.el||it.el; S.bag.push(it); snd('rare'); toast(itemName(it)+' çantanda'); save(); }
      else if (d.fix) { const ex=arBad().filter(([k])=>k!=='w').map(([,it])=>it); if (S.bag.length+ex.length>BAG) return toast('Çantada yer yok, önce item sat'); const w=S.bag.filter(i=>i.t==='w'&&i.cls===S.cls&&arOk(i)).sort((x,y)=>score(y)-score(x))[0]; if (!arOk(S.weap[S.cls])&&w) wear(w); for (const k in S.eq) if (ex.includes(S.eq[k])) { S.bag.push(S.eq[k]); delete S.eq[k]; } recalc(); setHero(); snd('take'); save(); }
      this.p_arena(n); };
  },
});
