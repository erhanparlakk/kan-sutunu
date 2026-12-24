// Oyuncu, yaratıklar, dövüş, ganimet.
const newSave = cls => ({v:1, ts:0, cls, L:1, xp:0, gold:60, pots:{p1:3,p2:0,p3:0,p4:0}, psel:'p1', pts:2, sk:{[cls+'_0']:1}, slots:[null,null,null,null,null], weap:Object.fromEntries(CORD.map(c=>[c,{t:'w',cls:c,rk:1,rar:0,el:'cimen',up:0,af:[],n:'Eski '+CLS[c].w}])), eq:{}, eqs:{}, tv:3, bag:[], boss:{}, shards:[], seen:[], shr:[], met:0, fin:0, kills:0, x:0, z:24});
let S = null, scene, cam, ren, P = null, tm = 0, target = null, reg = null, running = false, godlight;
const E = [], shots = [], zones = [], boxes = [], pets = [], decals = [];
const D = {}; // hesaplanmış değerler
const xpNeed = L => Math.round((14+1.5*L+.03*L*L)*12*Math.pow(1.42,Math.min(9,(L-1)*.2))); // seviyene denk kaç yaratık
const LMAX = 99;

function rollRar(boss) { let u=Math.random()*100; for (let i=0;i<5;i++) { u -= boss?RAR[i].bp:RAR[i].p; if (u<0) return i; } return 0; }
// ---- Yaratıklar ----
const MH=66, MD=14.5, lvK=rk=>1+.012*Math.max(0,S.L-rk*8); // sen güçlendikçe onlar da biraz güçlenir
const hpK=rk=>1+1.1*(rk-1)+Math.min(1,(rk-1)/2), dmK=rk=>1+.14*(rk-1); // takımın gücü rankla katlanır, düşmanınki de
const mobStat = (rk,b) => ({hp:MH*hpK(rk)*Math.pow(1.41,rk-1)*(b?b*1.15:1), dmg:MD*dmK(rk)*Math.pow(1.34,rk-1)*(b?1.6:1), xp:12*Math.pow(1.42,rk-1)*(b?b*.45:1)});
const ranged = c => c==='okcu'||c==='buyucu'||c==='makina';
function spawnAll() {
  const R = rng(1234);
  for (const r of REG) {
    let n = r.ring?20:15;
    for (let g=0; n>0 && g<300; g++) {
      const d=Math.sqrt(lerp((r.r0+8)**2,(r.r1-14)**2,R())), a=lerp(r.a0+.05,r.a1-.05,R()), x=Math.sin(a)*d, z=Math.cos(a)*d;
      if (regionAt(x,z)!==r || inLiquid(x,z) || flat.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+7) || E.some(e=>Math.hypot(e.hx-x,e.hz-z)<11)) continue;
      const f=clamp((d-r.r0)/(r.r1-r.r0)*3+R()-.5,0,2.99)|0, m=r.mob[f]; // zorlar merkezden uzakta
      mkEnemy({n:m[0],plan:m[1],cls:m[2],el:r.id,rk:r.rk[f],i:f,r,x,z}); n--;
    }
    r.boss.forEach((m,i)=>mkEnemy({n:m[0],plan:m[1],cls:m[2],el:r.id,rk:Math.min(10,r.rk[2]+(i===2?1:0)),i,r,boss:i+1,...bossAt[r.i][i]}));
  }
}
function mkEnemy(o) {
  const s = mobStat(o.rk, o.boss?[0,13,13,20,24][o.boss]:0);
  if (o.final) { s.hp*=34; s.dmg*=1.8; s.xp*=60; }
  const e = {...o, hx:o.x, hz:o.z, max:s.hp, hp:s.hp, dmg:s.dmg, xp:s.xp, yaw:Math.random()*6, st:'idle', tw:Math.random()*4, cd:1, atk:0, stun:0, slow:0, kx:0, kz:0, mv:0, ph:Math.random()*9,
    sc:o.final?4.2:o.boss?(o.boss===3?2.5:2.05):[.8,.95,1.08][o.i]*(1+o.rk*.012), sp:o.boss?5.2:4.6+o.rk*.16, m:null, dead:0};
  e.rad = e.sc*.8; E.push(e); return e;
}
function showMesh(e, on) {
  if (on && !e.m) { if (!e.rv&&!e.wc&&!e.final) { e.b0=e.b0||[e.max,e.dmg]; const k=lvK(e.rk), f=e.hp/e.max; e.max=e.b0[0]*k; e.dmg=e.b0[1]*k; e.hp=e.max*f; } e.m=e.wc?Cr.mesh(e):e.rv?rivalModel(e.rv):makeMob(e.plan,e.el,e.i,e.boss||e.final,e); e.m.scale.setScalar(e.sc); scene.add(e.m); }
  if (!on && e.m) { scene.remove(e.m); e.m.userData.mat.dispose(); e.m=null; }
}
function updEnemy(e, dt) {
  if (e.wc) return Cr.wild(e,dt);
  const d = dist(e,P);
  if (e.dead) { e.dead-=dt; if (e.m) { const a=e.dt0-e.dead, k=clamp(1-(a-1.3)/.4,0,1); if (e.m.userData.die==null) { e.m.userData.die=0; e.m.userData.mat.emissive.setRGB(0,0,0); if (!e.m.userData.A.death) e.m.userData.fall=1; } if (e.m.userData.fall) e.m.rotation.z=Math.min(1.4,a*3.5); animate(e.m,tm+e.ph,0,0); e.m.scale.setScalar(e.sc*k); if (!k) showMesh(e,false); }
    if (e.dead<=0 && !e.gone) { if (d<28) { e.dead=2; return; } Object.assign(e,{dead:0,hp:e.max,x:e.hx,z:e.hz,st:'idle',stun:0,slow:0,phase:0}); } return; }
  if (d>98) { showMesh(e,false); if (e.st!=='idle') { e.st='idle'; e.x=e.hx; e.z=e.hz; e.hp=e.max; } return; }
  showMesh(e,true);
  if (e.dot>0) { e.dot-=dt; e.hp-=e.dps*dt; if (Math.random()<dt*5) burst(e.x,groundY(e.x,e.z)+1,e.z,'#8fe05a',1); if (e.hp<=0) return kill(e); if (e.dot<=0) e.dps=0; }
  e.cd-=dt; e.flash=Math.max(0,(e.flash||0)-dt*6); e.slow=Math.max(0,e.slow-dt);
  let mv=0, sp=e.sp*(e.slow?.45:1);
  e.x+=e.kx*dt; e.z+=e.kz*dt; const fr=Math.pow(.002,dt); e.kx*=fr; e.kz*=fr;
  if (e.stun>0) { e.stun-=dt; e.atk=0; if (e.wind) { e.wind=0; } }
  else {
    const home=Math.hypot(e.x-e.hx,e.z-e.hz), aggro=e.boss?17:e.final?99:11+e.rk*.3, go=(x,z,k=1)=>{ if (e.dg&&e.st==='chase'&&!Dg.see(e)) [x,z]=Dg.next(e); const a=Math.atan2(x-e.x,z-e.z); turn(e,a,dt*7); e.x+=Math.sin(a)*sp*k*dt; e.z+=Math.cos(a)*sp*k*dt; mv=k; };
    if (e.st==='idle') {
      if (e.hp<e.max) e.hp=Math.min(e.max,e.hp+e.max*dt*.2);
      if (e.rv&&!e.rv.god) { if (!rivalIdle(e,dt,go)) { e.tw-=dt; if (e.tw<0) { e.tw=4+Math.random()*4; e.wx=e.hx+Math.random()*24-12; e.wz=e.hz+Math.random()*24-12; } if (e.wx!=null&&Math.hypot(e.wx-e.x,e.wz-e.z)>1) go(e.wx,e.wz,.45); } }
      else {
      e.tw-=dt; if (e.tw<0) { e.tw=3+Math.random()*5; const a=Math.random()*6.28, q=e.boss?5:9; e.wx=e.hx+Math.sin(a)*q; e.wz=e.hz+Math.cos(a)*q; }
      if (e.wx!=null && Math.hypot(e.wx-e.x,e.wz-e.z)>.6) go(e.wx,e.wz,.38); else e.wx=null;
      if (d<aggro && (!e.dg||Dg.see(e)) && !P.dead && !P.hide && !safeAt(P)) { e.st='chase'; if (e.rv) { e.rv.met=1; if (!S.metg.includes(e.rv.b)) { S.metg.push(e.rv.b); UI.say(e.n+', '+GOD[e.rv.b].n,GOD[e.rv.b].say,null,GOD[e.rv.b].c); } } }
      }
    } else if (e.st==='chase') {
      if ((home>(e.boss?38:34) && !e.final) || P.dead || (safeAt(P) && !e.final)) { e.st='back'; return; }
      const Q=Cr.tgt(e), dq=e.dg&&!Dg.see(e)?40:Q===P?d:dist(e,Q), rg=ranged(e.cls), rr=e.boss?e.rad+P.rad+2.2:rg?11:e.rad+1.9;
      if (e.charge>0) { e.charge-=dt; e.x+=Math.sin(e.yaw)*22*dt; e.z+=Math.cos(e.yaw)*22*dt; mv=1; if (d<e.rad+1.4&&!e.chit) { e.chit=1; hurt(e.dmg*1.3,e); } if (Q!==P&&dq<e.rad+1.4&&!e.chia) { e.chia=1; Cr.hurt(e.dmg*.8,e); } }
      else if (e.wind>0) { e.wind-=dt; turn(e,Math.atan2(Q.x-e.x,Q.z-e.z),dt*(e.boss?3:5)); e.atk=clamp(1-e.wind/e.w0,0,1)*.5; if (e.wind<=0) { e.wind=0; e.act(e); e.act=null; e.rec=.35; } }
      else if (e.rec>0) { e.rec-=dt; e.atk=.5+.5*(1-e.rec/.35); if (e.rec<=0) e.atk=0; }
      else if (e.rv&&!e.boss&&Q===P&&rvMove(e,d,dt)) {}
      else if (e.boss||e.final) { if (e.cd<0 && d<26 && (!e.dg||Dg.see(e))) bossMove(e,d); else if (dq>rr) go(Q.x,Q.z); else { turn(e,Math.atan2(Q.x-e.x,Q.z-e.z),dt*6); if (!e.mcd||tm>e.mcd) { e.mcd=tm+1.5; wind(e,.5,()=>{ if(dist(e,Q)<rr+1) Cr.at(Q,e.dmg,e); }); } } }
      else if (dq>rr) go(Q.x,Q.z); else { turn(e,Math.atan2(Q.x-e.x,Q.z-e.z),dt*8);
        if (rg && dq<5) { const a=Math.atan2(e.x-Q.x,e.z-Q.z); e.x+=Math.sin(a)*sp*.5*dt; e.z+=Math.cos(a)*sp*.5*dt; mv=.5; }
        if (e.cd<0) { e.cd=(rg?1.8:1.25)+Math.random()*.6; wind(e,rg?.5:.42,()=>rg?enemyShot(e,Math.atan2(Q.x-e.x,Q.z-e.z)):dist(e,Q)<rr+.9&&Cr.at(Q,e.dmg,e)); } }
    } else { go(e.hx,e.hz,1.5); e.hp=Math.min(e.max,e.hp+e.max*dt*.4); if (home<2) e.st='idle'; }
  }
  // birbirinin içine girmesinler
  for (const o of E) if (o!==e && o.m && !o.dead) { const dx=e.x-o.x, dz=e.z-o.z, q=Math.hypot(dx,dz), m=(e.rad+o.rad)*.9; if (q<m&&q>.01) { const k=(m-q)/q*.5*(e.boss&&!o.boss?.1:1); e.x+=dx*k; e.z+=dz*k; } }
  if (e.dg||(!e.boss&&!e.final)) collide(e,e.rad*.6);
  e.mv=lerp(e.mv,mv,Math.min(1,dt*9)); const y=groundY(e.x,e.z);
  e.m.position.set(e.x,y,e.z); e.m.rotation.y=e.yaw; if (d<30||(e.sk=!e.sk)) animate(e.m,tm+e.ph,Math.min(1,e.mv),e.atk);
  const mt=e.m.userData.mat; mt.emissive.setRGB(e.flash*.9,e.flash*.8,e.flash*.7); if (e.slow&&!e.flash) mt.emissive.setRGB(0,.1,.25); if (e.wind&&!e.flash) mt.emissive.setRGB(.28*(1-e.wind/e.w0),0,0);
}
const turn = (o,a,k) => { let d=(a-o.yaw+Math.PI)%(Math.PI*2); if (d<0) d+=Math.PI*2; o.yaw+=(d-Math.PI)*Math.min(1,k); };
const wind = (e,t,f) => { e.wind=e.w0=t; e.act=f; };
function bossMove(e,d) {
  const f=e.hp/e.max<.5?.7:1; e.cd=(3.4+Math.random()*1.2)*f; const lord=e.boss===3||e.final, u=Math.random(), w=.95*f+.15;
  if (!e.phase && f<1) { e.phase=1; toast(e.n+' öfkelendi!'); burst(e.x,groundY(e.x,e.z)+2,e.z,EL[e.el].c,24); }
  if (e.rv&&Math.random()<.45) return godMove(e,f);
  if (d<8.5 && u<.42) { const r=e.rad+4.6; warn(e.x,e.z,r,w); wind(e,w,()=>{ quake(e.x,e.z,r,e.el); Cr.area(e.x,e.z,r,e.dmg*1.45,e); if (dist(e,P)<r) hurt(e.dmg*1.45,e); }); }
  else if (u<.62) { for (let i=0;i<(lord?4:3);i++) { const x=P.x+P.vx*.6+(i?Math.random()*10-5:0), z=P.z+P.vz*.6+(i?Math.random()*10-5:0); later(i*.22,()=>{ warn(x,z,3.2,1); later(1,()=>{ quake(x,z,3.2,e.el); Cr.area(x,z,3.2,e.dmg*1.2,e); if (Math.hypot(P.x-x,P.z-z)<3.2) hurt(e.dmg*1.2,e); }); }); } wind(e,.6,()=>{}); }
  else if (u<.82) { wind(e,.7,()=>{ const n=lord?18:12, o=Math.random(); for (let i=0;i<n;i++) enemyShot(e,(i+o)/n*6.283,.8); }); }
  else if (lord && u>.92 && E.filter(o=>o.add&&!o.dead).length<3) { wind(e,.8,()=>{ for (const s of [-1,1]) { const r=e.r||REG[11], m=r.mob[0], a=mkEnemy({n:m[0],plan:m[1],cls:m[2],el:r.id,rk:r.rk[0],i:0,r,x:e.x+s*5,z:e.z+3}); a.add=a.gone0=1; a.st='chase'; a.xp*=.3; } }); }
  else { wind(e,.75*f+.1,()=>{ e.charge=.62; e.chit=e.chia=0; }); }
}

// ---- Hasar ----
function hit(e, mult, o={}) {
  if (e.dead||e.hp<=0||(e.wc&&(neutral(e)||(o.pet&&e.daze>0)))||(e.rv&&!e.boss&&(e.ar||e.st==='chase')&&Ar.dodge(e))) return 0;
  const hel=o.el||D.el, em=elMult(hel,e.el), cm=e.wc?1:clsMult(S.cls,e.cls); let cr=Math.random()<D.crit+(o.crit||0)+bsum('crit')/100;
  const v=Math.max(1,D.dmg*(1+bsum('dmg')/100)*(o.sk?D.shp:1)*mult*em*cm*bloodMult(e,o)*(cr?D.cdm:1)*condMult(e,o)*(.9+Math.random()*.2));
  e.hp-=v; e.flash=1; if (e.st==='idle'||e.st==='back') e.st='chase'; e.ang=tm+7;
  if (o.stun) e.stun=Math.max(e.stun,o.stun*(e.boss||e.final||e.ar?.35:1)); if (o.slow) e.slow=Math.max(e.slow,o.slow);
  if (o.kb&&!e.boss&&!e.final) { const a=Math.atan2(e.x-P.x,e.z-P.z); e.kx+=Math.sin(a)*o.kb; e.kz+=Math.cos(a)*o.kb; }
  heal(v*(D.leech+bsum('leech')/100+(o.leech||0)/100),1);
  const y=groundY(e.x,e.z)+(e.m?e.m.userData.h:2)*e.sc; floatTxt(e.x,y,e.z,Math.round(v)+(cr?'!':''),em>1?'#ffd23f':em<1?'#b9c4c2':'#fff',cr);
  burst(e.x,y*.5+groundY(e.x,e.z)*.5,e.z,EL[hel].c,cr?7:4); snd(cr?'crit':'hit');
  const w=S.weap[S.cls]; if (w.rar===4&&!o.echo&&Math.random()<.2) { quake(e.x,e.z,3.5,w.el); near(e.x,e.z,3.5,q=>q!==e&&hit(q,.6,{echo:1})); }
  if (!o.pet) target=e; bloodHit(e,v,cr,o); if (e.hp<=0&&!e.dead) kill(e); return v;
}
function near(x,z,r,f) { for (const e of [...E]) if (!e.dead && e.m && !neutral(e) && Math.hypot(e.x-x,e.z-z)<r+e.rad) f(e); }
function kill(e) {
  if (e.wc) return e.daze>0?Cr.slay(e):Cr.daze(e);
  e.hp=0; e.dot=0; bloodKill(e); if (e.ar) { Ar.win(e); return UI.hud(); } if (e.rv) { e.dt0=e.dead=1.9; if (target===e) target=null; snd('rare'); rivalDown(e); return UI.hud(); }
  e.dt0=e.dead=e.final?1e9:e.boss?150:26+Math.random()*12; questKill(e); if (e.add||e.dg) e.gone=1; if (target===e) target=null; S.kills++; if (!e.add) { Dy.ev('av',1,e.r); if (e.boss) Dy.ev('bos'); } if (e.key) Dg.gotKey(e);
  gainXp(e.xp); Cr.xp(e); Cr.drop(e); const y=groundY(e.x,e.z)+1; burst(e.x,y,e.z,EL[e.el].c,e.boss?40:14); snd('die');
  if (e.final) return UI.ending(e);
  const g=Math.round((4+Math.random()*5)*Math.pow(1.3,e.rk)*(e.boss?9:1)*(hasB('karga')?1.4:1)*(comp&&comp.p.role==='top'?1.25:1)); S.gold+=g; floatTxt(e.x,y+1.5,e.z,'+'+g+' altın','#ffc93d');
  if (!e.add) { const n=e.boss?(e.boss===3?4:3):1+(hasB('sincap')&&Math.random()<.3?1:0), it=[]; for(let i=0;i<n;i++) it.push(rollItem(e.rk,!!e.boss,e.el,null,fav(e))); it.push(...matDrop(e)); dropBox(e.x,e.z,it,Math.random()<(e.boss?1:.22)?(e.boss?2:1):0); }
  if (e.dg&&e.boss) Dg.win(e); else if (e.boss) { const k=e.r.id+(e.boss-1), first=!S.boss[k]; S.boss[k]=(S.boss[k]||0)+1; if (first) { S.pts++; toast(e.n+' yenildi. +1 yetenek puanı'); }
    if (e.boss===3&&!S.pets['r_'+e.r.id]) { S.pets['r_'+e.r.id]={l:1,x:0}; later(.5,()=>toast(PET['r_'+e.r.id].n+' peşine takıldı. Kan ekranından seç.')); }
    const seal=()=>{ if (S.shards.includes(e.r.id)||![0,1,2].every(i=>S.boss[e.r.id+i])) return; S.shards.push(e.r.id); if (S.shards.length===13) { S.em.em_azrail=1; S.slots[4]='em_azrail'; } refreshShards(); recalc(); snd('shard'); save(); UI.memory(e.r,S.shards.length); };
    later(1.2,()=>UI.absorb(e,seal)); save(); }
  UI.hud();
}
function gainXp(x) { if (S.L>=LMAX) return; if (hasB('karga')) x*=1.15; S.xp+=x; while (S.L<LMAX && S.xp>=xpNeed(S.L)) { S.xp-=xpNeed(S.L); S.L++; const n=S.L>50?1:2; S.pts+=n; recalc(); P.hp=D.max; toast('Seviye '+S.L+'! +'+n+' yetenek puanı'); snd('level'); ringFx(P.x,P.z,5,'#ffe27a'); } }
const away=()=>Ar.on||Dg.on||Du.on;
function heal(v,q) { if (v<=0||P.dead) return; if (Ar.on) v*=.5; P.hp=Math.min(D.max,P.hp+v); if (!q) floatTxt(P.x,P.y+3,P.z,'+'+Math.round(v),'#6ff09a'); }
function hurt(v, e) {
  if (P.dead||P.inv>0) return; v*=(D.def?elMult(e.el,D.def):1)*(e.wc?1:clsMult(e.cls,S.cls))*(.9+Math.random()*.2)*(e.el===S.el?.85:1); v=bloodHurt(v)*(1-D.red)*(1-Math.min(70,bsum('def'))/100); if (!v) { P.inv=.3; return; } fire('hurt',e);
  if (P.sh>0) { const a=Math.min(P.sh,v); P.sh-=a; v-=a; } P.hp-=v; P.inv=.18; P.flash=1; P.shake=.25; snd('hurt'); if (v>=1) floatTxt(P.x,P.y+3,P.z,'-'+Math.round(v),'#ff6b6b');
  if (P.hp>0&&P.hp<D.max*.3) fire('low',e);
  if (P.hp<=0&&!lastBreath()) { P.hp=0; P.dead=1; P.leap=null; P.ly=0; P.m.userData.die=0; const l=Ar.on?0:Math.round(S.gold*.1); S.gold-=l; snd('dead'); UI.death(e,l); }
}
function enemyShot(e,a,m=1) { shoot({x:e.x,z:e.z,y:groundY(e.x,e.z)+1.3*Math.min(2,e.sc),a,sp:e.boss||e.final?11:13,life:2.4,foe:e,dmg:e.dmg*.85*m,c:EL[e.el].c,s:e.boss?.5:.32}); }

// ---- Mermi, alan, efekt ----
const shotGeo=new T.IcosahedronGeometry(1,1), arrowGeo=new T.ConeGeometry(.35,3.4,4).rotateX(Math.PI/2), mats={};
const bmat=(c,o=1)=>mats[c+o]||(mats[c+o]=new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o===1,side:T.DoubleSide}));
function shoot(o) { const m=new T.Mesh(o.arrow?arrowGeo:shotGeo,bmat(o.c)); m.scale.setScalar(o.s); m.position.set(o.x,o.y,o.z); m.rotation.y=o.a; scene.add(m); shots.push({hitS:new Set(),...o,m}); }
// Hızlı mermi iki kare arasında hedefin içinden geçmesin: yolun tamamına bakılır
function segD(e,x0,z0,x1,z1) { const dx=x1-x0, dz=z1-z0, k=clamp(((e.x-x0)*dx+(e.z-z0)*dz)/(dx*dx+dz*dz||1),0,1); return Math.hypot(e.x-x0-dx*k,e.z-z0-dz*k); }
function updShots(dt) {
  for (let i=shots.length-1;i>=0;i--) { const s=shots[i]; s.life-=dt; let end=s.life<=0;
    if (s.homing && (!s.t||s.t.dead)) s.t=nearest(s.x,s.z,18);
    if (s.homing && s.t) { let d=(Math.atan2(s.t.x-s.x,s.t.z-s.z)-s.a+Math.PI)%(Math.PI*2); if (d<0) d+=Math.PI*2; s.a+=clamp(d-Math.PI,-dt*7,dt*7); }
    const x0=s.x-(s.go?0:Math.sin(s.a)*.9), z0=s.z-(s.go?0:Math.cos(s.a)*.9); s.go=1; s.x+=Math.sin(s.a)*s.sp*dt; s.z+=Math.cos(s.a)*s.sp*dt; const gy=groundY(s.x,s.z); s.y=lerp(s.y,Math.max(gy+1.2,s.ty??gy+1.3),Math.min(1,dt*6)); s.m.position.set(s.x,s.y,s.z); s.m.rotation.y=s.a; if(!s.arrow) s.m.rotation.x+=dt*9;
    if (s.foe&&Cr.a&&Cr.shot(s)) end=1; else if (s.foe) { if (Math.hypot(P.x-s.x,P.z-s.z)<.75+s.s && !P.dead) { hurt(s.dmg,s.foe); end=1; } }
    else for (const e of E) if (!e.dead&&e.m&&!neutral(e)&&!s.hitS.has(e)&&segD(e,x0,z0,s.x,s.z)<e.rad+.35+s.s*.5) { s.hitS.add(e);
      if (s.pull&&!e.boss) { const a=Math.atan2(P.x-e.x,P.z-e.z), k=dist(P,e)*4.5; e.kx+=Math.sin(a)*k; e.kz+=Math.cos(a)*k; }
      if (s.aoe) { quake(s.x,s.z,s.aoe,(s.o&&s.o.el)||D.el,1); near(s.x,s.z,s.aoe,q=>{ if(q===e||!s.hitS.has(q)) { s.hitS.add(q); hit(q,s.mult,s.o); } }); } else hit(e,s.mult,s.o);
      if (!s.pierce) { end=1; break; } }
    if (!end&&Dg.on&&Dg.wall(s.x,s.z)) { end=1; burst(s.x,s.y,s.z,s.c,2); } if (end) { scene.remove(s.m); shots.splice(i,1); } }
}
function nearest(x,z,r,skip) { let b=null,bd=r; for (const e of E) if (!e.dead&&e.m&&!neutral(e)&&!(skip&&skip.has(e))) { const d=Math.hypot(e.x-x,e.z-z)-e.rad; if (d<bd) { bd=d; b=e; } } return b; }
const timers=[]; const later=(t,f)=>timers.push([t,f]);
function disc(x,z,r,ri=0) { const n=30,k=ri?1:3,P0=[],I=[]; for(let j=0;j<=k;j++) for(let i=0;i<=n;i++){ const q=ri+(r-ri)*j/k,a=i/n*6.283,px=x+Math.sin(a)*q,pz=z+Math.cos(a)*q; P0.push(px,groundY(px,pz)+.16,pz); } for(let j=0;j<k;j++) for(let i=0;i<n;i++){ const a=j*(n+1)+i,b=a+n+1; I.push(a,b,a+1,a+1,b,b+1); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P0,3)); g.setIndex(I); return g; }
function decal(g,c,o,life,fade) { const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})); scene.add(m); decals.push({m,life,l0:life,o,fade}); return m; }
const warn=(x,z,r,t)=>{ decal(disc(x,z,r),'#ff2b2b',.3,t); decal(disc(x,z,r,r-.25),'#ff4a3a',.9,t); };
const ringFx=(x,z,r,c)=>decal(disc(x,z,r,r*.72),c,.85,.4,1);
function quake(x,z,r,el,q) { decal(disc(x,z,r),EL[el].c,.5,.35,1); ringFx(x,z,r,'#fff'); burst(x,groundY(x,z)+.5,z,EL[el].c,q?8:18); if(!q){ P.shake=.35; snd('boom'); } }
let pim, parts=[]; const pm=new T.Matrix4(), pq=new T.Quaternion(), pv=new T.Vector3(), pS=new T.Vector3();
function burst(x,y,z,c,n) { const cc=C(c); n=Math.ceil(n*Gfx.fx()); for(let i=0;i<n;i++) { if (parts.length>=280) parts.shift(); const a=Math.random()*6.28, s=2+Math.random()*5; parts.push({x,y,z,vx:Math.sin(a)*s,vy:2+Math.random()*6,vz:Math.cos(a)*s,l:.5+Math.random()*.4,s:.1+Math.random()*.16,c:cc}); } }
function updFx(dt) {
  parts=parts.filter(p=>(p.l-=dt)>0); parts.forEach((p,i)=>{ p.vy-=16*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt; const s=p.s*Math.min(1,p.l*3); pq.setFromAxisAngle(pv.set(0,1,0),p.l*9); pm.compose(pv.set(p.x,p.y,p.z),pq,pS.set(s,s,s)); pim.setMatrixAt(i,pm); pim.setColorAt(i,p.c); });
  pim.count=parts.length; pim.instanceMatrix.needsUpdate=true; if (pim.instanceColor) pim.instanceColor.needsUpdate=true;
  for (let i=decals.length-1;i>=0;i--) { const d=decals[i]; d.life-=dt; if (d.fade) d.m.material.opacity=d.o*d.life/d.l0; if (d.life<=0) { scene.remove(d.m); d.m.geometry.dispose(); d.m.material.dispose(); decals.splice(i,1); } }
  for (let i=timers.length-1;i>=0;i--) if ((timers[i][0]-=dt)<=0) timers.splice(i,1)[0][1]();
  for (let i=zones.length-1;i>=0;i--) { const z=zones[i]; z.l-=dt; z.n-=dt; if (z.n<=0) { z.n=z.ev; z.f(z); } if (z.l<=0) { zones.splice(i,1); z.end&&z.end(); } }
}

// ---- Kutular ----
function dropBox(x,z,items,pot) {
  const rar=Math.max(...items.map(i=>i.rar)), c=RAR[rar].c, g=new T.Group();
  { const b=still('chest',{tint:c,amt:rar?.55:.15,gain:2.3,glow:rar>1?.18:0}), q=bake('chest').s; b.scale.setScalar(1.25/Math.max(q.x,q.z)); g.add(b); }
  const beam=new T.Mesh(new T.CylinderGeometry(.12+.08*rar,.3+.1*rar,3+rar*2.4,8,1,true),bmat(c,.38)); beam.position.y=1.5+rar*1.2; g.add(beam);
  collideFree(g.position.set(x+Math.random()-.5,0,z+Math.random()-.5)); g.position.y=groundY(g.position.x,g.position.z); g.rotation.y=Math.random()*6; scene.add(g);
  boxes.push({g,pk:potTier(Math.max(1,...items.map(i=>i.rk||1))),x:g.position.x,z:g.position.z,items,pot,rar,l:300,t0:tm}); if (rar>2) { snd('rare'); toast(RAR[rar].n+' kutu düştü!'); }
  if (boxes.length>24) rmBox(boxes[0]);
}
const collideFree=p=>collide(p,.6);
const rmBox=b=>{ scene.remove(b.g); const i=boxes.indexOf(b); if(i>=0) boxes.splice(i,1); };

// ---- Oyuncu ----
function setHero() { const old=P.m; if (old) { scene.remove(old); freeHero(old); } Fig.dirty=1; P.m=makeHero(S.cls,S.weap[S.cls],P.form>0,gearLook()); scene.add(P.m); if (P.dead) P.m.userData.die=9; }
function initPlayer() { P={x:S.x,z:S.z,y:0,yaw:Math.PI,vx:0,vz:0,rad:.6,hp:1,sh:0,inv:0,cd:{},acd:0,atk:0,mv:0,bf:[],roll:0,rcd:0,pcd:0,shake:0,flash:0,dead:0,m:null}; recalc(); P.hp=D.max; setHero(); }
function transform(cls) { if (!S.sk[cls+'_0']||cls===S.cls) return; if (Mo.on) Mo.off(); if (Ar.on) return toast('Arenada sınıf değiştiremezsin'); const f=P.hp/D.max; S.eqs[S.cls]=S.eq; S.eq=S.eqs[cls]||{}; delete S.eqs[cls]; S.cls=cls; recalc(); P.hp=D.max*f; setHero(); ringFx(P.x,P.z,4,CLS[cls].c); burst(P.x,P.y+1,P.z,CLS[cls].c,20); snd('level'); UI.hud(); }
const input={x:0,y:0,atk:false};
let camYaw=0, camPitch=.34, camDist=11.5;
function pick(r) { return P.aim=pickOne(r); }
function pickOne(r) { if (target&&!target.dead&&target.m&&!calm(target)&&!neutral(target)&&dist(target,P)-target.rad<r) return target; let b=null,bs=1e9; for (const e of E) if (!e.dead&&e.m&&(e.wc?aimable(e):!neutral(e))) { const d=dist(e,P)-e.rad; if (d>r) continue; let a=Math.abs(((Math.atan2(e.x-P.x,e.z-P.z)-P.yaw+Math.PI*5)%(Math.PI*2))-Math.PI), s=d+a*2.5+(calm(e)?3:e.st==='chase'?-40:0); if (s<bs) { bs=s; b=e; } } return b; }
const face=t=>{ if (t) P.yaw=Math.atan2(t.x-P.x,t.z-P.z); };
const near1=()=>Math.sin(P.yaw);
function shotFrom(o) { const c=EL[o.el||D.el].c; shoot({x:P.x+near1()*.8,z:P.z+Math.cos(P.yaw)*.8,y:P.y+1.4,a:P.yaw,sp:o.slowp?12:30,life:o.slowp?2:.95,c,s:.3*(o.big||1),mult:o.m,o:{stun:o.stun,crit:o.crit,leech:o.leech,kb:2,el:o.el,sk:o.kind!==undefined||o.sk},...o,big:undefined}); }
function attack() { if (Mo.on) { Mo.off(); P.acd=Math.max(P.acd,.12); }
  const c=CLS[S.cls].atk; if (P.acd>0||P.roll>0||P.dead) return; const as=D.as*(1+bsum('as')/100); P.acd=c.t/as; P.atk=.01; P.asp=as/Math.min(.42,c.t);
  if (c.melee) { const t=pick(c.r+3.2); face(t); if (t) { const d=dist(t,P)-t.rad; if (d>1.6) { const k=Math.min(d-1.4,1.6); P.x+=near1()*k; P.z+=Math.cos(P.yaw)*k; } }
    later(.09,()=>{ const x=P.x+near1()*1.5, z=P.z+Math.cos(P.yaw)*1.5; slash(S.cls==='savasci'?1:.75); near(x,z,c.r*.62,e=>{ let back=0; if (S.cls==='ninja') { const a=Math.atan2(P.x-e.x,P.z-e.z)-e.yaw; back=Math.cos(a)<-.2?.35:0; } hit(e,c.m,{kb:S.cls==='savasci'?6:2,crit:back}); }); }); snd('swing'); }
  else { const t=pick(c.r); face(t); shotFrom({m:c.m,arrow:S.cls==='okcu',s:S.cls==='okcu'?.42:S.cls==='makina'?.17:.34,aoe:c.aoe,sp:S.cls==='buyucu'?21:34,life:c.r/(S.cls==='buyucu'?21:34)+.05,homing:S.cls==='buyucu',ty:t&&t.sc>1.5?P.y+1.8:undefined}); snd(S.cls==='makina'?'gun':'shot'); }
}
function slash(k) { const g=new T.RingGeometry(1.5*k,3*k,14,1,.35,2.4).rotateX(-Math.PI/2).rotateY(P.yaw+Math.PI); const m=decal(g,EL[D.el].c,.85,.16,1); m.position.set(P.x,P.y+1.3,P.z); }
function cast(i) { if (Mo.on) Mo.off();
  const id=S.slots[i], s0=SK[id], s=s0&&{...s0,r:s0.r&&s0.r*D.aoe}; if (!s||P.dead||P.roll>0||(P.cd[id]||0)>0) return;
  const lv=S.em[id]||S.sk[id]||1, m=(s.m||0)*(1+.25*(lv-1))*(s.kind==='summon'?D.sum:1), t=pick(s.kind==='blink'?16:s.kind==='cuts'?s.r:20);
  if (['blink','cuts','chain'].includes(s.kind)&&!t) { toast('Yakında hedef yok'); return; }
  P.cd[id]=P.cdm=s.cd*D.cdr; P.cdmx=P.cdmx||{}; P.cdmx[id]=P.cd[id]; P.atk=.01; P.asp=2.6; if (t&&s.kind!=='spin') face(t); snd('skill');
  const el=s.el||D.el, o={sk:1,crit:s.crit,el:s.el,stun:s.stun,slow:s.slow,leech:s.leech,kb:5}; fire('cast',t);
  switch (s.kind) {
    case 'form': P.form=s.dur; setHero(); quake(P.x,P.z,8,'karanlik'); near(P.x,P.z,8,e=>hit(e,3,{stun:1})); break;
    case 'spin': P.spin=.45; ringFx(P.x,P.z,s.r,EL[el].c); [0,.2].forEach(q=>later(q,()=>{ ringFx(P.x,P.z,s.r*.8,'#fff'); near(P.x,P.z,s.r,e=>hit(e,m/2,o)); })); break;
    case 'dash': P.dash=.28; P.inv=Math.max(P.inv,.35); P.dhit=new Set(); P.dm=[m,o]; break;
    case 'buff': addBuf(id,Object.fromEntries(Object.entries(s.buf).map(([k,v])=>[k,v*(1+.2*(lv-1))])),s.dur); if (s.sh) { P.sh=Math.max(P.sh,D.max*s.sh*(1+.2*(lv-1))); P.sht=s.dur; } ringFx(P.x,P.z,4,'#ffe27a'); break;
    case 'nova': quake(P.x,P.z,s.r,el); near(P.x,P.z,s.r,e=>hit(e,m,o)); break;
    case 'proj': for (let k=0;k<s.num;k++) { const a=P.yaw+(k-(s.num-1)/2)*s.spread; shotFrom({...s,m,a:s.num===1?P.yaw:a,arrow:s.cls==='okcu',s:(s.cls==='okcu'?.42:.3)*(s.big||1),sp:s.slowp?11:s.homing?19:30,life:s.slowp?2:s.homing?1.5:.95,kind:undefined,sk:1,n:undefined,t:undefined}); } break;
    case 'zone': { const c=t||{x:P.x+near1()*9,z:P.z+Math.cos(P.yaw)*9}, x=c.x, z=c.z; decal(disc(x,z,s.r,s.r-.3),EL[el].c,.9,s.dur); zones.push({l:s.dur,n:0,ev:.3,f(){ for(let q=0;q<5;q++){ const a=Math.random()*6.28,d=Math.random()*s.r; fall(x+Math.sin(a)*d,z+Math.cos(a)*d,.35,9,.18); } near(x,z,s.r,e=>hit(e,m,{sk:1,el:s.el,slow:s.slow,stun:s.stun})); }}); break; }
    case 'meteor': { const c=t||{x:P.x+near1()*9,z:P.z+Math.cos(P.yaw)*9}, x=c.x, z=c.z; decal(disc(x,z,s.r,s.r-.35),EL[el].c,.9,.8); fall(x,z,2.4,34,.8); later(.8,()=>{ quake(x,z,s.r,el); near(x,z,s.r,e=>hit(e,m,{sk:1,stun:s.stun||1,el:s.el})); }); break; }
    case 'chain': { const seen=new Set(); let c=t, px=P.x, py=P.y+1.5, pz=P.z; for (let k=0;k<s.num&&c;k++) { seen.add(c); const e=c, a=[px,py,pz]; const y=groundY(e.x,e.z)+1.3*e.sc; later(k*.09,()=>{ bolt(a,[e.x,y,e.z],EL[el].c); hit(e,m,{sk:1,slow:.6,stun:s.stun,el:s.el}); }); px=e.x;py=y;pz=e.z; c=nearest(e.x,e.z,11,seen); } break; }
    case 'blink': burst(P.x,P.y+1,P.z,'#3a3f52',14); P.x=t.x-Math.sin(t.yaw)*(t.rad+1.3); P.z=t.z-Math.cos(t.yaw)*(t.rad+1.3); collide(P,.6); face(t); P.inv=Math.max(P.inv,.4); slash(1); hit(t,m,{sk:1,crit:.35,stun:.5,el:s.el}); if (s.away) { P.yaw+=Math.PI; P.dash=.22; P.dhit=new Set(E); P.dm=[0,{}]; } break;
    case 'smoke': P.hide=s.dur; P.inv=Math.max(P.inv,s.dur+.5*(lv-1)); quake(P.x,P.z,s.r,'celik'); near(P.x,P.z,s.r,e=>hit(e,m,o)); break;
    case 'cuts': P.inv=Math.max(P.inv,1.3); for (let k=0;k<s.num;k++) later(k*.09,()=>{ const l=E.filter(e=>!e.dead&&e.m&&!neutral(e)&&dist(e,P)<s.r+3); if (!l.length) return; const e=l[Math.random()*l.length|0], a=Math.random()*6.28; P.x=e.x+Math.sin(a)*(e.rad+1.2); P.z=e.z+Math.cos(a)*(e.rad+1.2); face(e); slash(1); hit(e,m,{sk:1,crit:s.crit}); }); break;
    case 'beam': P.beam={t:s.dur,n:0,m,r:s.r,el:s.el}; P.bm=new T.Mesh(new T.CylinderGeometry(.35,.35,s.r,8,1,true).rotateX(Math.PI/2).translate(0,0,s.r/2),bmat(EL[el].c,.8)); scene.add(P.bm); break;
    default: castNew(s,m,o,t,lv); break;
    case 'summon': for (let k=0;k<s.num;k++) { const a=P.yaw+(k?1.6:-1.6)*(s.num>1?1:.6), x=P.x+Math.sin(a)*2, z=P.z+Math.cos(a)*2; let g;
        if (s.what==='clone') { g=makeHero(S.cls,S.weap[S.cls],false,gearLook()); g.userData.mat.opacity=.55; g.userData.mat.emissive.set('#3b2a6e'); }
        else if (s.what==='golem') { g=makeMob('golem',el,0,false); g.scale.setScalar(.75); }
        else { g=new T.Group(); g.add(new T.Mesh(geo('turret',()=>[[G.cyl(.7,.9,.4,8),'#4c5a63',[0,.2,0]],[G.cyl(.2,.3,.8,6),'#6d7d88',[0,.7,0]],[G.box(.8,.55,.9),'#c7d2d9',[0,1.25,0]],[G.cyl(.13,.13,.9,6),'#39444c',[.2,1.3,.75],[1.57,0,0]],[G.cyl(.13,.13,.9,6),'#39444c',[-.2,1.3,.75],[1.57,0,0]],[G.box(.3,.12,.06),'#39e0d0',[0,1.4,.47]]]),MAT)); g.children[0].castShadow=true; }
        scene.add(g); pets.push({x,z,g,what:s.what,l:s.dur,m,cd:.2,yaw:P.yaw,atk:0}); burst(x,groundY(x,z)+1,z,EL[el].c,10); } break;
  }
}
function fall(x,z,s,h,t) { const m=new T.Mesh(shotGeo,bmat(EL[D.el].c)), y=groundY(x,z); m.scale.setScalar(s); scene.add(m); let l=t; zones.push({l:t+.02,n:0,ev:0,f(q){ m.position.set(x+(q.l/t)*h*.3,y+q.l/t*h,z); if (q.l<=.02) scene.remove(m); }}); later(t+.05,()=>scene.remove(m)); }
function bolt(a,b,c) { const d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]), m=decal(new T.CylinderGeometry(.09,.09,d,5).rotateX(Math.PI/2),c,1,.22,1); m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); m.lookAt(...b); }
function updPets(dt) { for (let i=pets.length-1;i>=0;i--) { const p=pets[i]; p.l-=dt; p.cd-=dt; if (p.l<=0) { scene.remove(p.g); burst(p.x,groundY(p.x,p.z)+1,p.z,'#8a93a0',8); pets.splice(i,1); continue; }
  const t=nearest(p.x,p.z,18); let mv=0; if (t) { turn(p,Math.atan2(t.x-p.x,t.z-p.z),dt*10); const d=dist(t,p)-t.rad, cl=p.what!=='turret', rg=cl?2.2:18;
    if (cl&&d>rg) { p.x+=Math.sin(p.yaw)*11*dt; p.z+=Math.cos(p.yaw)*11*dt; mv=1; } else if (p.cd<0) { p.cd=cl?.4:.32; p.atk=.01; p.k=hasB('kurt')?1.5:1; if (cl) hit(t,p.m*p.k,{echo:1}); else shoot({x:p.x,z:p.z,y:groundY(p.x,p.z)+1.3,a:p.yaw,sp:32,life:.7,c:EL[D.el].c,s:.18,mult:p.m*p.k,o:{echo:1}}); } }
  p.g.position.set(p.x,groundY(p.x,p.z),p.z); p.g.rotation.y=p.yaw; if (p.atk>0) { p.atk+=dt*3; if (p.atk>1) p.atk=0; } if (p.what!=='turret') animate(p.g,tm+i,mv,p.atk,13); } }
function dodge() { if (P.rcd>0||P.dead) return; if (Mo.on) Mo.off(); P.roll=.34; P.rcd=1.1; fire('dodge'); P.inv=Math.max(P.inv,.42); if (input.x||input.y) P.yaw=moveYaw(); snd('swing'); }
// Can iksirleri: h dolum oranı, a+b*seviye fiyat. Oran büyüdükçe yüzde başına fiyat da artar.
const POT={p1:{n:'Küçük can iksiri',k:'Küçük',h:.2,c:'#ff9aa2',a:8,b:2},p2:{n:'Orta can iksiri',k:'Orta',h:.4,c:'#ff5f6d',a:20,b:4.5},p3:{n:'Büyük can iksiri',k:'Büyük',h:.65,c:'#e0243f',a:40,b:9},p4:{n:'Devasa can iksiri',k:'Devasa',h:1,c:'#c23bd6',a:80,b:18}}, POTK=Object.keys(POT);
const potPrice=k=>Math.round(POT[k].a+POT[k].b*S.L), addPot=(k,n=1)=>{ S.pots[k]+=n; if (!S.pots[S.psel]) S.psel=k; };
const potTier=rk=>POTK[rk<4?0:rk<7?1:2];
function potion() { if (P.pcd>0||P.dead) return; if (Ar.on) return toast('Meydanda iksir yasak'); if (!S.pots[S.psel]) { const k=POTK.find(k=>S.pots[k]); if (!k) return toast('Can iksirin kalmadı. Köydeki Tüccar Ayla satıyor.'); S.psel=k; } if (P.hp>=D.max) return toast('Canın dolu'); const k=S.psel, q=POT[k]; S.pots[k]--; P.pcd=7; heal(D.max*q.h); Cr.heal(q.h*.8); ringFx(P.x,P.z,1.6+q.h*1.6,q.c); snd('level'); if (!S.pots[k]) { const i=POTK.indexOf(k), o=[...POTK.slice(0,i).reverse(),...POTK.slice(i+1)].find(k=>S.pots[k]); if (o) { S.psel=o; toast(`${q.n} bitti, sırada ${POT[o].k.toLocaleLowerCase('tr')} var`); } } UI.hud(); }
function potSwap() { const own=POTK.filter(k=>S.pots[k]); if (!own.length) return toast('Can iksirin yok. Köydeki Tüccar Ayla satıyor.'); if (own.length<2) { S.psel=own[0]; toast('Yalnızca '+POT[own[0]].n.toLocaleLowerCase('tr')+' var'); } else { let i=POTK.indexOf(S.psel); do i=(i+1)%4; while (!S.pots[POTK[i]]); S.psel=POTK[i]; snd('take'); } UI.hud(); }
// Kamera hep arkadan bakar. Yana yürüyünce yavaşça arkaya geçer, geri çekince döner; parmakla çevrilince bekler.
const angW=a=>Math.atan2(Math.sin(a),Math.cos(a));
const Cm={hold:0, lk:null, ft:0, fg:false,
  th() { return -Math.atan2(input.x,-input.y); },
  yaw() { return this.lk?this.lk.h+angW(this.th()-this.lk.t):camYaw+this.th(); },
  // karakterle kamera arasında kaya ya da ev varsa kaç adımda başlıyor
  clear(cd,p,hy) { if (Dg.on||Ar.on) return cd; const sx=-Math.sin(camYaw), sz=-Math.cos(camYaw), c=Math.cos(p), s=Math.sin(p);
    for (let t=1;t<cd+.6;t+=.6) { const x=P.x+sx*c*t, z=P.z+sz*c*t, y=hy-P.y+s*t; for (const o of solids[sk(x,z)]||[]) if (o.r>.75&&y<o.r*2.4+.6&&Math.hypot(x-o.x,z-o.z)<o.r+.25) return Math.max(3.6,t-.5); } return cd; },
  tick(dt,mv) {
    this.hold-=dt; if ((this.ft-=dt)<=0) { this.ft=.25; this.fg=E.some(e=>e.st==='chase'&&e.m&&!e.dead&&dist(e,P)<15); }
    if (opt.cam==='el'||P.dead||mv<.12) { this.lk=null; return; }
    const t=this.th(), a=Math.abs(t), at=input.atk||P.atk>0||!!P.beam;
    if (this.lk&&a<2) this.lk=null; if (!this.lk&&a>2.5&&!this.fg&&!at&&this.hold<=0) this.lk={h:camYaw+t,t};
    if (this.hold>0||at) return;
    if (this.lk) camYaw+=angW(this.yaw()-camYaw)*Math.min(1,dt*3.2); else if (a>.14) camYaw+=Math.sin(t)*mv*dt*(this.fg?.8:1.7);
  } };
const moveYaw=()=>Cm.yaw();
function updPlayer(dt) {
  for (const k in P.cd) P.cd[k]-=dt; P.acd-=dt; P.inv-=dt; P.rcd-=dt; P.pcd-=dt; for (let i=P.bf.length-1;i>=0;i--) if ((P.bf[i].t-=dt)<=0) P.bf.splice(i,1); bloodTick(dt); if (P.hide>0) { P.hide-=dt; if (P.hide<=0) P.hide=0; } if (P.sh>0&&(P.sht-=dt)<=0) P.sh=0;
  const l=Math.min(1,Math.hypot(input.x,input.y)); let mv=0, sp=0, a=P.yaw;
  if (!P.dead) {
    if (P.leap) { const q=P.leap; q.t-=dt; const k=clamp(1-q.t/.42,0,1); P.x=lerp(q.x0,q.x1,k); P.z=lerp(q.z0,q.z1,k); P.ly=Math.sin(k*Math.PI)*3.2; if (q.t<=0) { P.leap=null; P.ly=0; } }
    else if (P.dash>0) { P.dash-=dt; sp=40; near(P.x,P.z,1.8,e=>{ if (!P.dhit.has(e)) { P.dhit.add(e); hit(e,...P.dm); } }); burst(P.x,P.y+.6,P.z,EL[D.el].c,1); }
    else if (P.roll>0) { P.roll-=dt; sp=20; }
    else if (l>.12) { a=moveYaw(); sp=D.sp*(1+bsum('spd')/100)*(P.form>0?1.25:1)*l*(Mo.on?Mo.k:inLiquid(P.x,P.z)?.72:1)*(P.beam?.4:1); mv=l; if (!P.beam&&!(P.atk>0&&P.atk<.6)) turn(P,a,dt*13); }
    P.vx=Math.sin(a)*sp; P.vz=Math.cos(a)*sp; P.x+=P.vx*dt; P.z+=P.vz*dt; collide(P,.55);
    for (const e of E) if (!e.dead&&e.m&&!(P.roll>0||P.dash>0)) { const dx=P.x-e.x, dz=P.z-e.z, d=Math.hypot(dx,dz), m=e.rad*.85+.45; if (d<m&&d>.01) { P.x=e.x+dx/d*m; P.z=e.z+dz/d*m; } }
    if (input.atk) attack();
    if (tm-(P.lastH||0)>1 && !E.some(e=>e.m&&!e.dead&&e.st==='chase')) { P.lastH=tm; P.hp=Math.min(D.max,P.hp+D.max*.04); }
    if (P.beam) { const b=P.beam; b.t-=dt; b.n-=dt; const t=pick(b.r); if (t) turn(P,Math.atan2(t.x-P.x,t.z-P.z),dt*6); P.bm.position.set(P.x,P.y+1.4,P.z); P.bm.rotation.y=P.yaw; const w=1+Math.sin(tm*50)*.25; P.bm.scale.set(w,w,1);
      if (b.n<=0) { b.n=.2; for (const e of [...E]) if (!e.dead&&e.m&&!neutral(e)) { const dx=e.x-P.x,dz=e.z-P.z,f=dx*Math.sin(P.yaw)+dz*Math.cos(P.yaw),s=Math.abs(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw)); if (f>0&&f<b.r&&s<e.rad+.9) hit(e,b.m,{sk:1,el:b.el}); } } }
  }
  if (P.beam&&(P.beam.t<=0||P.dead)) { scene.remove(P.bm); P.bm.geometry.dispose(); P.beam=null; }
  if (P.atk>0) { P.atk+=dt*(P.asp||2.6); if (P.atk>=1) P.atk=0; }
  P.y=lerp(P.y,groundY(P.x,P.z),Math.min(1,dt*18)); P.mv=lerp(P.mv,mv,Math.min(1,dt*12)); const m=P.m, b=m.userData.body;
  m.position.set(P.x,P.y+(P.ly||0)+(Mo.on?Mo.h:0),P.z); if (P.spin>0) P.spin-=dt; m.rotation.y=P.yaw+(P.spin>0?P.spin*28:0); animate(m,tm,P.mv,P.atk,12); if (Mo.on||m.userData.sit) Mo.pose(m); if (P.roll>0) { b.rotation.x=(1-P.roll/.34)*6.283; b.position.y=.7*Math.sin(P.roll/.34*3.14); b.position.y+=1.2*(1-Math.cos(b.rotation.x))*.5; }
  P.flash=Math.max(0,P.flash-dt*5); const mt=m.userData.mat; mt.emissive.setRGB(P.flash*.8,0,0); if (P.sh>0&&!P.flash) mt.emissive.setRGB(0,.16,.18); if (P.bf.some(b=>SK[b.id]&&SK[b.id].t==='act')&&!P.flash) mt.emissive.setRGB(.22,.12,0); mt.opacity=P.hide>0?.35:1;
  // kamera
  Cm.tick(dt,l); let cp=Dg.on?Math.max(.52,camPitch):camPitch;
  const bn=E.some(e=>(e.boss||e.final)&&e.m&&!e.dead&&e.st==='chase'); P.zm=lerp(P.zm||1,bn?1.4:1,Math.min(1,dt*2));
  const por=cam.aspect<1, cd0=camDist*P.zm*(por?1.12:1)*(Mo.on?1.25:1), hy=P.y+(por?2.2:2)+(Mo.on?Mo.h*.7:0), fr=Cm.clear(cd0,cp,hy)/cd0; Cm.fr=lerp(Cm.fr||1,fr,Math.min(1,dt*(fr<(Cm.fr||1)?9:2.5))); const cd=cd0*Cm.fr; cp+=(1-Cm.fr)*.45; const ov=E.some(e=>{ if (!e.m||e.dead||e.rad<1.1) return false; const dx=e.x-P.x, dz=e.z-P.z, b=-dx*Math.sin(camYaw)-dz*Math.cos(camYaw); return b>.5&&b<cd0&&Math.abs(dx*Math.cos(camYaw)-dz*Math.sin(camYaw))<e.rad+.5; }); Cm.up=lerp(Cm.up||0,ov?1:0,Math.min(1,dt*3)); cp+=Cm.up*.42; const cx=P.x-Math.sin(camYaw)*Math.cos(cp)*cd, cz=P.z-Math.cos(camYaw)*Math.cos(cp)*cd; P.shake=Math.max(0,P.shake-dt); const q=opt.ss==='yok'?0:P.shake*.8;
  cam.position.set(cx+(Math.random()-.5)*q,Math.max(groundY(cx,cz)+1,hy+Math.sin(cp)*cd)+(Math.random()-.5)*q,cz); cam.lookAt(P.x+Math.sin(camYaw)*3,hy+(por?.55:.3),P.z+Math.cos(camYaw)*3);
}
const refreshShards=()=>World.shards.forEach((m,i)=>{ const on=S.shards.includes(REG[i].id)&&!0; m.visible=!on; });
function startFinal() { const e=mkEnemy({...FINAL,i:0,final:1,x:0,z:-14}); e.st='chase'; e.cd=2; World.npcs.forEach(n=>n.m.visible=false); toast('Kan İçen sütunun altından çıktı!'); World.pc=C('#5a0d18'); quake(0,-14,9,'karanlik'); snd('dead'); return e; }
function endFinal() { for (let i=E.length-1;i>=0;i--) if (E[i].final) { showMesh(E[i],false); E.splice(i,1); } World.npcs.forEach(n=>n.m.visible=true); World.pc=C('#dfe6ea'); }
function respawn(village) { if (Dg.on) Dg.exit(1); let p={x:0,z:22}; if (!village&&S.shr.length) { p=S.shr.map(i=>shrineAt[i]).concat([p]).sort((a,b)=>dist(a,P)-dist(b,P))[0]; } endFinal(); Object.assign(P,{x:p.x+(p.x?3:0),z:p.z+(p.x?3:0),hp:D.max,dead:0,inv:2.5,sh:0}); setHero(); for (const e of E) if (e.st==='chase') e.st='back'; }
const travel=i=>{ if (away()) return; const p=i<0?{x:0,z:22}:i>=100?Tw.gate(i-100):shrineAt[i]; P.x=p.x+(i<0||i>=100?0:3); P.z=p.z+(i<0||i>=100?0:3); P.y=groundY(P.x,P.z); for (const e of E) if (e.st==='chase') e.st='back'; };

function godMove(e,f) {
  const b=e.rv.b, c=GOD[b].c;
  if (b==='talay') { e.hp=Math.min(e.max,e.hp+e.max*.02); for (let k=0;k<2;k++) later(.7+k*.45,()=>{ if (!e.dead) for (let i=0;i<14;i++) enemyShot(e,(i+k/2)/14*6.283,.75); }); ringFx(e.x,e.z,6,c); wind(e,.7,()=>{}); }
  else if (b==='kizagan') { wind(e,.6*f+.1,()=>{ e.charge=.55; e.chit=0; e.cd=Math.min(e.cd,1.1); }); }
  else if (b==='ulgen') { for (let i=0;i<6;i++) later(i*.2,()=>{ const x=P.x+P.vx*.4+Math.random()*7-3.5, z=P.z+P.vz*.4+Math.random()*7-3.5; warn(x,z,2.4,.8); later(.8,()=>{ const y=groundY(x,z); bolt([x+1,y+15,z],[x,y,z],c); quake(x,z,2.4,'isik',1); if (Math.hypot(P.x-x,P.z-z)<2.4) hurt(e.dmg*1.1,e); }); }); wind(e,1,()=>{}); }
  else { if (E.filter(o=>o.add&&!o.dead).length<4) wind(e,.8,()=>{ for (const s of [-1,1]) { const m=e.r.mob[1], a=mkEnemy({n:m[0],plan:m[1],cls:m[2],el:'karanlik',rk:7,i:0,r:e.r,x:e.x+s*4,z:e.z+3}); a.add=1; a.st='chase'; a.xp*=.3; } }); else { const x=P.x-Math.sin(P.yaw)*3, z=P.z-Math.cos(P.yaw)*3; burst(e.x,2,e.z,c,16); e.x=x; e.z=z; warn(x,z,4,.7); wind(e,.7,()=>{ quake(x,z,4,'karanlik'); if (dist(e,P)<4) hurt(e.dmg*1.3,e); }); } }
}
