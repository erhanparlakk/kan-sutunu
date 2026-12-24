// Yaratık dövüşleri: her bölgenin ustası, dört kişilik ekipler ve turnuva.
const DUX=900, DUZ=300;
const MAS=[
  {n:'Çoban Esen',m:{f:'rogue',c:'#5a9a3c'},a:'Sürüyü böyle öğretiyorum: önce koşarlar, sonra ben.',w:'Çayır seni tanıdı. Artık otlar yolundan çekilir.',l:'Nefesin yetmedi. Çayır geniş, yine gel.'},
  {n:'Dalgıç Naciye',m:{f:'mage',c:'#2f7fd0',hide:/Hat/},a:'Suyun altında kim daha uzun kalırsa haklı odur.',w:'Beni kıyıya kadar sürdün. Kimse bunu yapmamıştı.',l:'Sular çekilince yine dene.'},
  {n:'Kervancı Dursun',m:{f:'barbarian',c:'#b9783a'},a:'Kum her şeyi örter. Yenilgini de.',w:'Kervanın önüne seni yazacağım.',l:'Develer bile senden inatçı.'},
  {n:'Uçurtmacı Yel',m:{f:'rogue',c:'#8fd4bc'},a:'Rüzgâr hangi yandan esiyor, onu bil yeter.',w:'İpimi kestin. Güzel kestin.',l:'Yere bak, orada kal.'},
  {n:'Körükçü Harlı',m:{f:'barbarian',c:'#ff5a1f'},a:'Dağ uyurken bile sıcaktır. Ellerini koru.',w:'Ocağım söndü. Sen yakarsın artık.',l:'Biraz daha piş, sonra gel.'},
  {n:'Şifacı Sarı',m:{f:'mage',c:'#8e44c8'},a:'Ağunun ilacı da ağudur, dozunu bileceksin.',w:'Panzehrini bulmuşsun.',l:'Başın döndüyse otur biraz.'},
  {n:'İzci Kutay',m:{f:'hooded',c:'#8fd4f0'},a:'Karda herkesin izi kalır. Seninkini takip ettim.',w:'İzini kaybettim. Demek ki öndesin.',l:'Parmakların üşümüş, komutların geç geliyor.'},
  {n:'Çarkçı Nejat',m:{f:'knight',c:'#8794a2'},a:'Her yaratık bir makinadır, doğru yerine basarsan.',w:'Hesabım tutmadı. Yıllardır ilk kez.',l:'Bir dişlin eksik.'},
  {n:'Mezar Bekçisi Suna',m:{f:'hooded',c:'#56b8a6'},a:'Buradakiler gürültü sevmez. Sessiz dövüşelim.',w:'Taşların altından alkış geldi, duydun mu?',l:'Seni gömecek yer çok, acele etme.'},
  {n:'Rüyacı Pamuk',m:{f:'mage',c:'#e06fb0'},a:'Bu dövüşü dün gece gördüm. Sonunu söylemem.',w:'Rüyamda kazanan bendim. Yanlış uyanmışım.',l:'Şimdi uyan ve yeniden gel.'},
  {n:'Kandilci Aydın',m:{f:'knight',c:'#ffd23f'},a:'Gözünü kısma. Işık kısılana acımaz.',w:'Kandilimi sana veriyorum, yolun daha uzun.',l:'Gölgen senden önce kaçtı.'},
  {n:'Gececi Rakım',m:{f:'rogue',c:'#4b3d78'},a:'Beni gördüysen ben istedim diye gördün.',w:'Karanlıkta da görüyorsun. İyi.',l:'Fenerini unutmuşsun.'},
  {n:'Ejder Terbiyecisi Alaz',m:{f:'knight',c:'#e0314f'},a:'On ikisini geçtin demek. Ejderler sayı saymaz.',w:'Bu yuva artık adını biliyor. Tomris seni bekliyor.',l:'Pullarım çizilmedi bile.'},
];
const masLv=r=>r.rk[2]*5+2;
// Türe göre ekip: seviyeye uygun evrim, aileler farklı. Tohum sabit olduğu için usta hep aynı ekiple gelir.
function crTeam(types,lv,n,seed,leg) {
  const R=rng(seed), L=SP.filter(s=>(leg||!s.leg)&&(!types||s.t.some(t=>types.includes(t)))&&(s.g?SP[s.from].ev:1)<=lv&&(!s.ev||lv<s.ev)).map(s=>[s,s.bst*(.75+R()*.5)*(types&&types.includes(s.t[0])?1.1:1)]).sort((a,b)=>b[1]-a[1]), o=[], f=new Set(); for (const [s] of L) { if (o.length>=n) break; if (f.has(s.f)) continue; f.add(s.f); o.push({i:s.i,l:lv}); } o.reverse(); o.forEach((c,k)=>c.l=Math.min(CRMAX,lv-(n-1-k))); return o;
}
const masTeam=ri=>crTeam([EL2T[REG[ri].id]],masLv(REG[ri]),[2,2,3,3,3][ri]||4,ri*97+5);
const Pl={r:null}; // haritanın dışındaki yerin gökyüzü
const Du={on:false,fx:[],
  free(q) { let n=inLiquid(q.x,q.z)?50:0; for (const o of solids[sk(q.x,q.z)]||[]) n+=Math.max(0,o.r+2.6-Math.hypot(q.x-o.x,q.z-o.z)); return n; },
  build(w) {
    REG.forEach((r,i)=>{ const p=shrineAt[i], a=r.mid, k=Math.hypot(p.x,p.z), L=[1,-1].flatMap(s=>[0,3,-3,6].map(f=>({x:Math.sin(a)*(k+f)+Math.cos(a)*s*9,z:Math.cos(a)*(k+f)-Math.sin(a)*s*9}))).sort((u,v)=>this.free(u)-this.free(v)), {x,z}=L[0], M=MAS[i]; w.npc('u_'+r.id,M.n,x,z,M.m,{far:1,mas:i}); });
    const g=this.g=new T.Group(), mk=(k,f,o)=>{ const m=new T.Mesh(geo('du'+k,f),o||MAT); m.receiveShadow=true; g.add(m); return m; }, ring=(n,f)=>Array.from({length:n},(_,i)=>f(i/n*6.28318,i)); g.position.set(DUX,0,DUZ);
    this.gm=new T.MeshStandardMaterial({roughness:1}); this.gm2=new T.MeshStandardMaterial({roughness:.9}); this.gm3=new T.MeshStandardMaterial({roughness:.6,flatShading:true});
    mk('g',()=>[[G.cyl(95,95,.3,40),'#fff',[0,-.42,0]]],this.gm); mk('f',()=>[[G.cyl(13,13.6,.4,44),'#fff',[0,-.2,0]]],this.gm2); mk('l',()=>[[G.tor(12.4,.13,4,64),'#f4ead2',[0,.02,0],[QT4,0,0]],[G.tor(3,.1,4,40),'#f4ead2',[0,.02,0],[QT4,0,0]],[G.box(24.6,.05,.16),'#f4ead2',[0,.01,0]]]);
    mk('p',()=>ring(12,(a,i)=>[G.cyl(.38,.5,2.6+(i%2)*1.1,6),'#fff',[Math.sin(a)*14.6,1.2,Math.cos(a)*14.6]]),this.gm3); mk('b',()=>ring(12,(a,i)=>[G.oct(.42),'#ffe9a8',[Math.sin(a)*14.6,3+(i%2)*.55,Math.cos(a)*14.6],[0,0,0],[1,1.4,1]])); g.visible=false; w.scene.add(g);
  },
  deco(r) { // bölgenin kendi ağaçları ve taşları
    const R=rng(r.i*31+7), D2=this.dg=new T.Group(); for (let i=0;i<26;i++) { const a=R()*6.283, d=18+R()*22, x=DUX+Math.sin(a)*d, z=DUZ+Math.cos(a)*d, k=r.p[R()*r.p.length|0], f=PM[k]; if (Math.cos(a)>.72) continue; let m; if (f) { const [ms,sc,,t,am,gn,gl]=f(r); m=still(ms[R()*ms.length|0],{tint:t,amt:am,gain:gn,glow:gl}); m.scale.setScalar(sc*(.8+R()*.6)); } else { m=new T.Mesh(geo('prop'+k+r.i,()=>PROP[k](r)),MAT); m.castShadow=true; } m.position.set(x,-.3,z); m.rotation.y=R()*6; D2.add(m); } scene.add(D2);
  },
  // ---- Başlat ----
  mas(ri) { const M=MAS[ri], r=REG[ri]; this.start({n:M.n,m:M.m,say:M.a,team:masTeam(ri),r,sk:clamp(.25+ri*.055,0,.9),mas:ri}); },
  ready:()=>S.cr.team.map(u=>Cr.rec(u)).filter(Boolean),
  start(o) {
    const t=this.ready(); if (!t.length) return toast('Ekibinde yaratık yok'); if (away()&&!this.next) return; UI.close(); if (!this.next) { this.ret={x:P.x,z:P.z,yaw:P.yaw,cy:camYaw}; this.pre=S.cr.on; Cr.back(1); if (comp) comp.m.visible=false; } this.next=0;
    this.on=true; this.o=o; this.end=0; this.wait=0; this.t=0; this.intro=1.6; shots.forEach(s=>scene.remove(s.m)); shots.length=0; zones.length=0; target=null; input.atk=false; input.x=input.y=0;
    this.ar=o.tur!=null; this.g.visible=!this.ar; Ar.g.visible=this.ar; this.cx=this.ar?ARX:DUX; this.cz=this.ar?0:DUZ; if (!this.ar) { this.gm.color.set(o.r.g[0]); this.gm2.color.set(o.r.g[1]).lerp(C('#d8c8a4'),.55); this.gm3.color.set(EL[o.r.id].c); this.deco(o.r); Pl.r=o.r; } else Pl.r=null;
    const mk=(l,mine)=>({mine,l:l.map(q=>({o:q,s:SP[q.i],h:1,mx:crHp(q),used:0})),k:-1,m:null,sw:0,x:mine?-1.6:1.6,z:mine?4.4:-4.2}); this.sd=[mk(t,1),mk(o.team,0)]; Object.assign(P,{x:this.cx-3.4,z:this.cz+8.6,yaw:Math.PI,y:0,vx:0,vz:0,mv:0,atk:0,inv:9}); P.m.visible=true;
    this.tm=npcModel(o.m); this.tm.position.set(this.cx+4.3,0,this.cz-8.4); scene.add(this.tm); this.send(0,0); this.send(1,0); $('#hud').classList.add('du'); $('#duel').hidden=false; this.html(); World.ct=0; UI.zone(o.n,o.say); snd('rare');
  },
  send(s,k) { const d=this.sd[s]; if (d.m) { scene.remove(d.m); d.m.userData.mat.dispose(); } const c=d.l[k]; d.k=k; c.used=1; d.m=crModel(c.o.i,c.o.p); d.big=clamp(2.6/d.m.userData.h,.82,1.7); scene.add(d.m); Object.assign(d,{cd:[0,2.2,5],g:.9,w:0,at:0,mv:0,gd:0,gc:0,fl:0,t0:this.t,dz:0,ko:0,think:1}); const y=1; burst(this.cx+d.x,y,this.cz+d.z,TY[c.s.t[0]].c[0],16); ringFx(this.cx+d.x,this.cz+d.z,2.2,TY[c.s.t[0]].c[0]); if (this.t) snd('take'); this.hk=0; },
  cur(s) { const d=this.sd[s]; return d.l[d.k]; }, alive(s) { return this.sd[s].l.filter(c=>c.h>0).length; },
  dmg(A,B,i) { const m=A.s.mv[i], e=tMul(m.ty,B.s.t), lv=clamp(Math.pow(1.05,A.o.l-B.o.l),.35,2.8); return .058*m.pw*(A.s.t.includes(m.ty)?1.25:1)*e*A.s.s[1]/70*crDef(B.s)*lv*70/B.s.s[0]*(A.o.p?1.12:1)/(B.o.p?1.12:1); },
  // ---- Hamleler ----
  use(s,i) { const d=this.sd[s], c=this.cur(s); if (this.end||this.intro>0||this.wait||d.ko||d.w>0||d.cd[i]>0||c.h<=0) return false; const m=c.s.mv[i]; d.cd[i]=i?m.cd:0; d.w=d.w0=i?.85:.32; d.mi=i; d.gd=0; if (i) { const y=d.m.userData.h*d.big+.9; floatTxt(this.cx+d.x,y,this.cz+d.z,m.n,css3(shade(TY[m.ty].c[0],.5).convertLinearToSRGB())); if (!s||m.pw>2) ringFx(this.cx+d.x,this.cz+d.z,1.8,TY[m.ty].c[0]); snd('swing'); } return true; },
  guard(s) { const d=this.sd[s]; if (this.end||this.intro>0||this.wait||d.ko||d.gc>0||d.w>0) return false; d.gd=1.15; d.gc=4.2; decal(disc(this.cx+d.x,this.cz+d.z,1.9,1.5),'#7fe9ff',.8,1.15,1); if (!s) snd('take'); return true; },
  swap(k) { const d=this.sd[0], c=d.l[k]; if (this.end||!c||c.h<=0||k===d.k) return; if (this.wait) { this.wait=0; this.send(0,k); return this.html(); } if (this.intro>0||d.sw>0||d.w>0||d.ko) return; d.sw=3.5; this.send(0,k); d.g=1.1; this.html(); },
  land(s) { // hamle hedefe varır
    const d=this.sd[s], t=this.sd[1-s], A=this.cur(s), i=d.mi, m=A.s.mv[i], c=TY[m.ty].c[0], x=this.cx+t.x, z=this.cz+t.z, H=d.m.userData.h*d.big, B=this.cur(1-s), go=()=>{ if (this.end||this.cur(1-s)!==B||t.ko) return; const g=t.gd>0, cr=Math.random()<.07, e=tMul(m.ty,B.s.t), v=this.dmg(A,B,i)*(.92+Math.random()*.16)*(cr?1.5:1)*(g?.3:1); B.h=Math.max(0,B.h-v); t.fl=.2; t.dz=g?.15:.45; const h=t.m.userData.h*t.big; floatTxt(x,h+.4,z,e?'-'+Math.round(v*B.mx)+(cr?'!':''):'Etkisiz',e>1?'#ffd23f':e<1?'#b9c4c2':'#fff',cr||i===2); if (g) floatTxt(x,h+1.2,z,'Savundu','#7fe9ff'); burst(x,h*.5,z,c,6+i*7); snd(i?'boom':'hit'); if (i) P.shake=Math.max(P.shake,.08+.08*i); if (B.h<=0) this.faint(1-s); this.hk=0; };
    d.at=.01; if (m.f==='m') { d.lu=1; later(.16,go); } else if (m.f==='s') { const q=new T.Mesh(shotGeo,bmat(c)); q.scale.setScalar(.2+i*.16); scene.add(q); this.fx.push({q,t:0,T:.3,x0:this.cx+d.x,x1:x,z0:this.cz+d.z,z1:z,y0:H*.6,y1:t.m.userData.h*t.big*.55,f:go}); } else if (m.f==='a') later(.2,()=>{ decal(disc(x,z,2.6+i*.4),c,.5,.45,1); ringFx(x,z,2.6+i*.4,'#fff'); go(); }); else for (let j=0;j<=i;j++) later(.08+j*.12,()=>{ const ox=j?Math.random()*2-1:0; bolt([x+ox+1,13,z],[x+ox,.3,z],c); ringFx(x+ox,z,1.5,c); if (j===i) go(); });
  },
  faint(s) { const d=this.sd[s]; d.ko=.01; d.w=0; snd('dead'); burst(this.cx+d.x,1,this.cz+d.z,'#ffffff',18); toast(`${crN(this.cur(s).o)} yenildi`); this.hk=0; },
  ai(dt) { // rakip: güçlü hamleyi, savunmayı ve değişimi ustalığına göre kullanır
    const d=this.sd[1], p=this.sd[0], sk=this.o.sk, A=this.cur(1), B=this.cur(0); d.think-=dt; if (d.think>0||d.w>0||d.ko||p.ko||this.wait) return; d.think=.35+(1-sk)*.6*Math.random();
    if (p.w>.2&&p.mi&&d.gc<=0&&Math.random()<sk*.75) return this.guard(1);
    if (d.sw<=0&&this.alive(1)>1&&Math.random()<sk*.5) { const now=Math.max(...B.s.t.map(t=>tMul(t,A.s.t))); if (now>=2) { let b=-1,bv=now; d.l.forEach((c,k)=>{ if (c.h<=.2||k===d.k) return; const v=Math.max(...B.s.t.map(t=>tMul(t,c.s.t))); if (v<bv) { bv=v; b=k; } }); if (b>=0) { d.sw=11; this.send(1,b); d.g=1.2; toast(`${this.o.n} ${crN(d.l[b].o)} çıkardı`); return this.html(); } } }
    let b=-1,bv=0; for (const i of [1,2]) if (d.cd[i]<=0) { const v=this.dmg(A,B,i); if (v>bv) { bv=v; b=i; } } if (b>0&&Math.random()<.35+sk*.6) this.use(1,b);
  },
  tick(dt) {
    this.t+=dt; if (this.intro>0) this.intro-=dt; for (let i=this.fx.length-1;i>=0;i--) { const f=this.fx[i]; f.t+=dt; const k=Math.min(1,f.t/f.T); f.q.position.set(lerp(f.x0,f.x1,k),lerp(f.y0,f.y1,k)+Math.sin(k*Math.PI)*.5,lerp(f.z0,f.z1,k)); if (k>=1) { scene.remove(f.q); this.fx.splice(i,1); f.f(); } }
    if (this.ar&&Ar.fan) Ar.fan.forEach((m,k)=>m.position.y=Math.abs(Math.sin(this.t*(3+k*.7)+k))*(this.end?.35:.12));
    if (!this.end&&this.intro<=0&&!this.wait) this.ai(dt);
    this.sd.forEach((d,s)=>{ const c=this.cur(s), u=d.m.userData; d.sw-=dt; if (d.ko) { d.ko+=dt; if (d.ko>1.1&&!this.end) { if (!this.alive(s)) this.finish(s===1); else if (s) { const B=this.cur(0); let b=0,bv=-1; d.l.forEach((q,k)=>{ if (q.h<=0) return; const v=Math.max(...q.s.t.map(t=>tMul(t,B.s.t)))/Math.max(.5,...B.s.t.map(t=>tMul(t,q.s.t))); if (v>bv) { bv=v; b=k; } }); this.send(1,this.o.sk>.4?b:d.l.findIndex(q=>q.h>0)); this.html(); } else if (!this.wait) { const l=d.l.map((q,k)=>q.h>0?k:-1).filter(k=>k>=0); if (l.length===1) { this.send(0,l[0]); this.html(); } else { this.wait=1; this.html(); } } } }
      else if (this.intro<=0&&!this.end&&!this.wait) { for (let i=0;i<3;i++) d.cd[i]-=dt; d.g-=dt; d.gd-=dt; d.gc-=dt; if (d.w>0) { d.w-=dt; if (d.w<=0) { d.w=0; this.land(s); d.g=crSpd(c.s)*(d.mi?.8:1); } } else if (d.g<=0&&!(d.gd>0)&&!this.sd[1-s].ko) this.use(s,0); }
      if (d.at>0) { d.at+=dt*2.8; if (d.at>1) { d.at=0; d.lu=0; } } d.dz=Math.max(0,d.dz-dt*2); const lk=d.lu?Math.sin(Math.min(1,d.at)*Math.PI):0, lunge=lk*5.2*(s?1:-1), k=Math.min(1,(this.t-d.t0)*3.2)*(d.ko?Math.max(.01,1-d.ko*1.3):1); d.m.position.set(this.cx+d.x*(1-lk*1.5),0,this.cz+d.z+lunge+(d.dz*(s?-1:1))); d.m.rotation.y=(s?-.36:Math.PI-.36)+(d.gd>0?.25:0); d.m.scale.setScalar(d.big*k*(d.w>0&&d.mi?1+.09*Math.sin(this.t*26)*(1-d.w/d.w0):1)); animate(d.m,this.t+s*3,lunge?1:0,d.at); d.fl=Math.max(0,d.fl-dt); const e=u.mat.emissive; if (d.fl>0) e.setRGB(.6,.1,.05); else if (d.gd>0) e.setRGB(0,.2,.28); else if (d.w>0&&d.mi) e.copy(C(TY[c.s.mv[d.mi].ty].c[0])).multiplyScalar(.35); else e.setRGB(0,0,0); if (c.o.p&&Math.random()<dt*2) { glint(this.cx+d.x,this.cz+d.z,u.h); } });
    const m=P.m; m.position.set(P.x,0,P.z); m.rotation.y=Math.PI+.25; animate(m,tm,0,0,12); animate(this.tm,tm+2,0,0); this.tm.rotation.y=.2;
    const por=cam.aspect<1; P.shake=Math.max(0,P.shake-dt); const q=opt.ss==='yok'?0:P.shake*.8, j=()=>(Math.random()-.5)*q; if (por) { cam.position.set(this.cx+.6+j(),8.6+j(),this.cz+15.8); cam.lookAt(this.cx+.1,-.6,this.cz+1.2); } else { cam.position.set(this.cx+7.6+j(),5.4+j(),this.cz+12.6); cam.lookAt(this.cx,.6,this.cz+.4); }
    if ((this.ht=(this.ht||0)-dt)<0) { this.ht=.08; this.hud(); }
  },
  // ---- Ekran ----
  html() {
    const el=$('#duel'), A=this.cur(0), B=this.cur(1), team=(d,b)=>d.l.map((c,k)=>b?`<button data-s="${k}" class="${k===d.k?'on':''} ${c.h<=0?'ko':''}" style="--q:${TY[c.s.t[0]].c[0]}" aria-label="${crN(c.o)} çıkar" ${c.h<=0?'disabled':''}><canvas data-th="${c.o.i}${c.o.p?'p':''}" width="96" height="96"></canvas><i><u style="width:${c.h*100}%"></u></i></button>`:`<i class="${c.h<=0?'ko':''}" style="--q:${TY[c.s.t[0]].c[0]}"></i>`).join('');
    const card=(c,k,d)=>`<div class="dh ${k}"><b class="${c.o.p?'shn':''}">${crN(c.o)}<em>Seviye ${c.o.l}</em></b><p>${tbs(c.s)}${k==='en'?`<span class="dots">${team(d)}</span>`:''}</p><i class="hpb"><u style="width:${c.h*100}%"></u></i></div>`;
    el.innerHTML=card(B,'en',this.sd[1])+`<div class="dl">${this.wait?'<p class="dw">Sıradaki yaratığına dokun</p>':''}${card(A,'me',this.sd[0])}<div class="dt">${team(this.sd[0],1)}<button data-q="1" class="dq">Pes et</button></div>
     <div class="dm">${A.s.mv.map((m,i)=>{ const e=tMul(m.ty,B.s.t); return `<button data-m="${i}" style="--q:${TY[m.ty].c[0]}" class="${e>1?'hi':e<1?'lo':''}"><u></u><b>${m.n}</b><small>${e===0?'Etkisiz':e>1?`${e} kat vurur`:e<1?(e===.5?'Yarım vurur':'Çok az vurur'):TY[m.ty].n}</small></button>`; }).join('')}<button data-g="1" style="--q:#2f9fb0"><u></u><b>Savun</b><small>Hasar azalır</small></button></div></div>`;
    Th.scan(el); this.hk=0; el.onpointerdown=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; e.preventDefault(); audio(); const D3=b.dataset; if (D3.m) this.tapM(+D3.m); else if (D3.g) this.guard(0); else if (D3.s) this.swap(+D3.s); else if (D3.q) this.quit(); };
  },
  tapM(i) { if (!i&&this.sd[0].g>0) return; this.use(0,i); },
  hud() { const el=$('#duel'), d=this.sd[0], e=this.sd[1]; const set=(q,v)=>{ if (q&&q._v!==v) { q._v=v; q.style.width=v; } }; set(el.querySelector('.en .hpb u'),this.cur(1).h*100+'%'); set(el.querySelector('.me .hpb u'),this.cur(0).h*100+'%'); el.querySelectorAll('.dt [data-s]').forEach((b,k)=>set(b.querySelector('u'),d.l[k].h*100+'%')); const mv=this.cur(0).s.mv; el.querySelectorAll('.dm button').forEach((b,i)=>{ const v=i<3?(i?d.cd[i]/mv[i].cd:0):d.gc/4.2; set(b.querySelector('u'),clamp(v,0,1)*100+'%'); b.classList.toggle('rdy',v<=0&&i>0); }); el.querySelector('.en').classList.toggle('wn',e.w>0&&e.mi>0); },
  quit() { if (this.end) return; UI.choose('Pes ediyor musun?','Dövüş yenilgi sayılır, bir şey kaybetmezsin.',[{n:'Dövüşe dön',d:'Kaldığın yerden devam eder.',ic:'sword',c:'#22c1b5',f(){}},{n:'Pes et',d:'Geldiğin yere dönersin.',ic:'boot',c:'#e4301c',f:()=>{ this.end=1; this.exit(); }}]); },
  // ---- Sonuç ----
  finish(win) {
    if (this.end) return; this.end=1; snd(win?'level':'dead'); const o=this.o, d=S.du, L=[]; if (win&&o.tur!=null) return later(.8,()=>this.tourWin(o.tur)); if (!win) return later(.8,()=>UI.say(o.n,[o.lose||(o.mas!=null?MAS[o.mas].l:'Bugün benim günümdü.'),'Dövüşü kaybettin. Hiçbir şey kaybetmedin, yaratıkların da yorulmadı. Zayıf düştüğün türe karşı ekibini değiştir.'],()=>this.exit()));
    const ri=o.mas, r=REG[ri], M=MAS[ri], first=!d.m.includes(r.id), rk=r.rk[2], gold=Math.round((first?90:25)*Math.pow(1.32,rk)), xp=Math.round(mobStat(rk).xp*(first?14:4)), cx=(5+rk*5)*(first?16:6); d.w++; S.gold+=gold; for (const c of this.sd[0].l) Cr.gain(c.o,c.used?cx:cx*.5); Dy.ev('duel'); Tw.ev('duel',r);
    L.push(M.w,`+${nf(gold)} altın, +${nf(xp)} deneyim. Dövüşen yaratıkların deneyim kazandı.`); if (first) { d.m.push(r.id); const k=rk>=7?'k3':'k2'; Cr.addCap(k,3); addMt(grade(rk),2); L.push(`Usta nişanı aldın (${d.m.length}/13). Yanında 3 ${KP[k].n} ve 2 ${MT[grade(rk)].n} var.`); if (d.m.length===13) { Cr.addCap('k4',1); L.push('On üç ustanın hepsini yendin. Meydancı Tomris turnuvayı açtı. Bir de Kan kapsülü kazandın.'); } }
    later(.8,()=>UI.say(M.n,L,()=>{ this.exit(); gainXp(xp); save(); },EL[r.id].c));
  },
  exit() {
    this.on=false; this.next=0; for (const d of this.sd||[]) if (d.m) { scene.remove(d.m); d.m.userData.mat.dispose(); d.m=null; } for (const f of this.fx) scene.remove(f.q); this.fx.length=0; if (this.tm) { scene.remove(this.tm); this.tm.userData.mat.dispose(); this.tm=null; } if (this.dg) { scene.remove(this.dg); this.dg=null; } this.g.visible=false; Ar.g.visible=false; Pl.r=null; $('#hud').classList.remove('du'); $('#duel').hidden=true; $('#duel').replaceChildren();
    const q=this.ret; Object.assign(P,{x:q.x,z:q.z,yaw:q.yaw,y:groundY(q.x,q.z),inv:1.5}); camYaw=q.cy; if (comp) { comp.m.visible=true; comp.x=P.x+1; comp.z=P.z+1; } if (this.pre) Cr.call(this.pre,1); World.ct=0; World.gp.x=1e9; for (const e of E) if (e.st==='chase') e.st='back'; save(); UI.hud();
  },
  // ---- Turnuva: dört tur, arada yaratıklar dinlenir ----
  tlv:()=>Math.min(CRMAX,55+S.du.t*5),
  tourO(k) { const l=this.tlv(), R=rng(S.du.t*13+k*7+3), ri=[R()*5|0,5+(R()*4|0),9+(R()*4|0)][k]; if (k<3) return {...MAS[ri],say:`Turnuvanın ${k+1}. turu. ${MAS[ri].a}`,lose:MAS[ri].l,team:crTeam([EL2T[REG[ri].id]],Math.min(CRMAX,l+k*2),4,S.du.t*31+k),r:REG[ri],sk:.7+k*.08,tur:k};
    return {n:'Şampiyon Ayzıt',m:{f:'mage',c:'#f0c23a'},say:'On üç ustayı ben de yendim. Sonra on dördüncü oldum.',lose:'Tribün bugün benim adımı bağırdı.',team:crTeam(null,Math.min(CRMAX,l+7),4,S.du.t*31+9,1),r:REG[10],sk:.95,tur:3}; },
  tour(k) { if (S.du.m.length<13) return; if (k) this.next=1; this.start(this.tourO(k)); },
  tourWin(k) {
    const xp=Math.round(mobStat(10).xp*(k<3?6:20)); for (const c of this.sd[0].l) Cr.gain(c.o,c.used?900:450); if (k<3) return UI.choose(`${k+1}. turu geçtin`,k===2?'Finalde Şampiyon Ayzıt bekliyor. Yaratıkların dinlendi.':'Yaratıkların dinlendi. Sıradaki rakip hazır.',[{n:k===2?'Finale çık':'Sıradaki tur',d:'Aynı ekiple devam edersin.',ic:'sword',c:'#ffcb3d',f:()=>{ this.clean(); this.tour(k+1); gainXp(xp); }},{n:'Turnuvayı bırak',d:'Baştan başlamak gerekir.',ic:'boot',c:'#e4301c',f:()=>{ this.exit(); gainXp(xp); }}]);
    const first=!S.du.t, L=['Tribün ayakta. Kupa senin.']; S.du.t++; S.du.w++; Dy.ev('duel'); S.gold+=first?25000:9000; Cr.addCap('k4',first?2:1); Cr.addCap('k3',5); addMt('kut',2); L.push(`+${nf(first?25000:9000)} altın, ${first?2:1} Kan kapsülü, 5 Usta kapsül, 2 Koruma tılsımı.`);
    if (first) { const c=SP.filter(s=>s.g===0&&!s.leg&&s.of===3&&!S.cr.sh.includes(s.i)&&!S.cr.got.includes(s.i)), s=(c.length?c:SP.filter(s=>s.g===0&&s.of===3))[Math.random()*(c.length||30)|0]; if (!Pc.full()) { const [o]=Cr.own(s.i,10,1); L.push(`Ayzıt sana kendi yuvasından bir yavru verdi: ${crN(o)}. Parlak yaratıklar böyle bulunur, sabırla.`); } } L.push('Turnuva yeniden açık. Rakipler her kupada daha güçlü gelir.'); snd('shard'); UI.say('Şampiyonsun',L,()=>{ this.exit(); gainXp(xp); save(); },'#ffcb3d');
  },
  clean() { for (const d of this.sd) if (d.m) { scene.remove(d.m); d.m.userData.mat.dispose(); d.m=null; } if (this.tm) { scene.remove(this.tm); this.tm.userData.mat.dispose(); this.tm=null; } if (this.dg) { scene.remove(this.dg); this.dg=null; } },
  tourHtml() { const d=S.du, n=d.m.length; return `<p>Kupa: <b>${d.t}</b>, ustalara ve turnuvada kazanılan dövüş: <b>${d.w}</b></p>${n<13?`<p>Turnuva, on üç bölgenin yaratık ustası yenilince açılır. Şimdilik ${n} usta yenildi.</p>`:`<p>Dört tur, dördü de dörder yaratıkla. Turlar arasında yaratıkların dinlenir. Rakipler seviye ${this.tlv()} dolayında.</p><button class="btn sun big" data-tur="1" ${this.ready().length?'':'disabled'}>Turnuvaya gir</button><p>Ödül: ${d.t?'9000 altın, 1 Kan kapsülü, 5 Usta kapsül, 2 Koruma tılsımı':'25000 altın, 2 Kan kapsülü, 5 Usta kapsül, 2 Koruma tılsımı ve parlak bir yavru'}.</p>`}<h3>Ustalar</h3><div class="regs">${REG.map((r,i)=>`<div><i style="background:${EL[r.id].c}"></i>${MAS[i].n}, ${r.n}<span>${d.m.includes(r.id)?'Yenildi':'Seviye '+masLv(r)}</span></div>`).join('')}</div>`; },
};
Object.assign(UI,{
  p_mas(n) {
    const ri=n.mas, r=REG[ri], M=MAS[ri], t=masTeam(ri), mine=Du.ready(), done=S.du.m.includes(r.id), rk=r.rk[2], ty=EL2T[r.id], good=TYK.filter(k=>tMul(k,[ty])>1), pb=$('#pb'), av=mine.length?Math.round(mine.reduce((a,o)=>a+o.l,0)/mine.length):0;
    pb.innerHTML=`<p class="nt">“${M.a}”</p><p>${r.n} ustası. Ekibi çoğunlukla ${TY[ty].n} türü. ${done?'Onu yendin, yine de antrenman için dövüşür.':'Yenersen usta nişanı, altın, kapsül ve basma kağıdı kazanırsın.'} Bugüne kadar ${S.du.m.length}/13 usta yendin.</p>
     <h3>Karşı ekip</h3><div class="mst">${t.map(c=>`<button data-d="${c.i}" style="--q:${TY[SP[c.i].t[0]].c[0]}">${thc(c.i)}<b>${SP[c.i].n}</b><small>Seviye ${c.l}</small></button>`).join('')}</div>
     <h3>Senin ekibin</h3>${mine.length?`<div class="mst">${mine.map(o=>`<button data-d="${o.i}" style="--q:${TY[SP[o.i].t[0]].c[0]}">${thc(o.i,0,o.p)}<b>${crN(o)}</b><small>Seviye ${o.l}</small></button>`).join('')}</div>`:'<p>Ekibinde yaratık yok. Kapsülcü Defne ilk yaratığını verir.</p>'}
     <p><b class="k">${TY[ty].n} türüne iki kat vuranlar</b>${good.map(tb).join('')}</p>${av&&av<masLv(r)-8?`<p class="dn">Ekibinin ortalama seviyesi ${av}. Usta seviye ${masLv(r)}, zorlanabilirsin.</p>`:''}
     <button class="btn sun big" data-go="1" ${mine.length?'':'disabled'}>Dövüş</button><p>Yaratıkların tam canla başlar, dinlenenler de girer. İlk saldırıyı kendileri yapar. Büyük hamleleri, savunmayı ve kimin çıkacağını sen seçersin. Rakip parlamaya başlayınca Savun’a bas.</p>`;
    Th.scan(pb); pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; if (b.dataset.go) return Du.mas(ri); const y=pb.scrollTop; this.crInfo(+b.dataset.d); const q=pb.onclick; pb.onclick=e=>{ const b=e.target.closest('button'); if (b&&b.dataset.b) { this.p_mas(n); pb.scrollTop=y; } else q(e); }; };
  },
});
