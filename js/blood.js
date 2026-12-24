// Kanlar, Azrail'in emme gücü, rakip kan taşıyıcıları, pet ve sütun töreni.
Object.assign(IC, {
 scythe:'M6 21L16 4M16 4c-5-2-10 0-13 5 5-2 9-2 12-1', paw:'M12 12c-3 0-5 3-5 5s2 3 5 2c3 1 5 0 5-2s-2-5-5-5M6 8v2M10 5v2M14 5v2M18 8v2', crown:'M4 18h16M4 15L3 7l5 4 4-6 4 6 5-4-1 8z', wing:'M12 20V8M12 9C9 3 4 4 2 5c0 6 4 9 10 10M12 9c3-6 8-5 10-4 0 6-4 9-10 10',
});
// Sıradan kanlar. st: düz bonus, sp: game.js'teki özel etki anahtarı kanın kendi adı.
const BL = {
  kurt:{n:'Kurt Kanı',c:'#8fa3b5',p:'Sürü',d:'Petin ve çağırdıkların %50 fazla vurur. Hasar +%6.',st:{dmg:6}},
  ayi:{n:'Ayı Kanı',c:'#a06a3c',p:'Kış Yağı',d:'Can +%22.',st:{hp:22}},
  sincap:{n:'Sincap Kanı',c:'#e08a3a',p:'Zula',d:'Kutulardan %30 şansla bir item fazla çıkar.',st:{spd:4}},
  aslan:{n:'Aslan Kanı',c:'#e8b83a',p:'Taht Kavgası',d:'Bosslara ve tanrısal kanlara %18 fazla hasar.'},
  ejder:{n:'Ejder Kanı',c:'#d8324a',p:'İçteki Alev',d:'Vuruşların %12 şansla patlar.'},
  kartal:{n:'Kartal Kanı',c:'#c9a56a',p:'Yüksekten Bakış',d:'Kritik şansı +%12.',st:{crit:12}},
  yilan:{n:'Yılan Kanı',c:'#5fae4a',p:'Ağu',d:'Vurduğun düşman 3 saniye zehirlenir.'},
  kaplan:{n:'Kaplan Kanı',c:'#f07a2a',p:'Pusu',d:'Canı dolu düşmana ilk vuruş %60 fazla hasar verir.'},
  boga:{n:'Boğa Kanı',c:'#8c3b30',p:'Kızgınlık',d:'Canın yarının altındayken hasar +%30.'},
  at:{n:'At Kanı',c:'#b98a5c',p:'Rüzgâr Ayak',d:'Hareket hızı +%15.',st:{spd:15}},
  tilki:{n:'Tilki Kanı',c:'#f0662f',p:'Kurnaz',d:'Gelen vuruşların %14’ünden sıyrılırsın.'},
  baykus:{n:'Baykuş Kanı',c:'#8b7bb0',p:'Gece Aklı',d:'Bekleme süreleri -%14.',st:{cdr:14}},
  kaplumbaga:{n:'Kaplumbağa Kanı',c:'#4e9a78',p:'Kabuk',d:'Aldığın hasar %16 azalır.'},
  geyik:{n:'Geyik Kanı',c:'#c89b6b',p:'Orman Soluğu',d:'Dövüşürken de saniyede canının %1,2’si dolar.'},
  akrep:{n:'Akrep Kanı',c:'#7a4a8c',p:'İğne',d:'Kritik vuruşların kısa süre sersemletir.'},
  karga:{n:'Karga Kanı',c:'#5a5f73',p:'Parıltı Gözü',d:'Altın +%40, deneyim +%15.'},
};
// Beş tanrısal kan. Her biri Efsanevi ve Ölümsüz itemlerin gücünü %25 artırır.
const GOD = {
  talay:{n:'Talay Kanı',c:'#2f8fff',who:'Derya',cls:'buyucu',el:'su',reg:'su',rk:4,p:'Gelgit Zırhı',d:'Her 10 saniyede canının %15’i kadar kalkan.',say:['Deniz bana senin kokunu getirdi. Ölüm kokuyorsun.','Beş kan birbirini duyar. Ben duydum, ötekiler de duyacak.'],w:'Dipsiz'},
  kizagan:{n:'Kızagan Kanı',c:'#ff5a1f',who:'Tuğrul Kağan',cls:'savasci',el:'ates',reg:'ates',rk:6,p:'Savaş Sarhoşluğu',d:'Her öldürdüğün 8 saniye hasarını %5 artırır, 5 kez birikir.',say:['Köyde sana karga demişler. Ben kargadan korkmam.','Kılıcımı bin savaşta aradım. Seninki bin birinci olsun.'],w:'Bin Savaş'},
  ulgen:{n:'Ülgen Kanı',c:'#ffd94a',who:'Aybike',cls:'okcu',el:'isik',reg:'isik',rk:9,p:'Gök Hükmü',d:'Her beşinci vuruşun üç düşmana yıldırım düşürür.',say:['Gökten bakınca küçük bir karanlık görüyordum. O senmişsin.','Seni öldürürsem sütun bana gökyüzünü verecek. Öyle söz verdi.'],w:'Gök Direği'},
  erlik:{n:'Erlik Kanı',c:'#7c5bd0',who:'Karaca',cls:'ninja',el:'karanlik',reg:'karanlik',rk:10,p:'Yeraltı Kapısı',d:'Öldürdüklerin %25 şansla 8 saniye yanında dövüşen bir gölge olur.',say:['Ben ölüleri çağırırım, sen canlıları gönderirsin. Akraba sayılırız.','Yine de sütunun altında tek kişilik yer var.'],w:'Yedi Kat Dip'},
};
// Azrail kanı, kırılan mühür sayısıyla açılır.
const AZ = [
  [0,'Can Emme','Yendiğin bosstan seçtiğin bir özelliği alırsın. Yendiğin kan taşıyıcısının kanını da taşıyabilirsin.'],
  [1,'Ölüm Kokusu','Canı %25’in altındaki düşmana %35 fazla hasar.'],
  [4,'Son Nefes','Öldürücü darbede ölmezsin, canın %35’e döner. 90 saniyede bir.'],
  [8,'Hasat','Her öldürüşün canının %6’sını doldurur, beklemeleri 1 saniye kısaltır.'],
  [13,'Azrail Hâli','12 saniye kanatlanırsın: hasar +%60, hız +%25, aldığın hasar yarıya iner.'],
];
const bloodSlots = () => 1+(S.shards.length>=4)+(S.shards.length>=9);
const em = (id,x) => SK['em_'+id] = {t:'act',em:1,max:3,req:[],...x};
const ELP = {
  ates:{n:'Kor Soluğu',ic:'rocket',d:'Beş ateş topu saçar, çarpınca patlar.',kind:'proj',m:1.1,num:5,spread:.16,aoe:2.2,cd:9},
  su:{n:'Gelgit',ic:'ring',d:'Geniş bir dalga. Vurur ve yavaşlatır.',kind:'nova',m:2.4,r:10,slow:3,cd:11},
  toprak:{n:'Kaya Düşüşü',ic:'meteor',d:'Hedefe dev bir kaya düşürür.',kind:'meteor',m:6,r:7,cd:18},
  cimen:{n:'Kök Tuzağı',ic:'tree',d:'Kökler 4 saniye alanı tutar.',kind:'zone',m:.6,r:7,dur:4,slow:1,cd:13},
  zehir:{n:'Ağu Bulutu',ic:'smoke',d:'5 saniye zehirli bulut.',kind:'zone',m:.6,r:8,dur:5,cd:15},
  isik:{n:'Şafak Işını',ic:'beam',d:'2 saniye ışık huzmesi.',kind:'beam',m:.95,r:24,dur:2,cd:18},
  karanlik:{n:'Gece Pençesi',ic:'step',d:'Hedefin arkasında belirip vurur.',kind:'blink',m:3.6,cd:8},
  hayalet:{n:'Beden Dışı',ic:'clone',d:'4 saniye hasar almazsın.',kind:'smoke',m:.8,r:6,slow:3,dur:4,cd:20},
  buz:{n:'Ayaz',ic:'shur',d:'Çevreni 2 saniye dondurur.',kind:'nova',m:1.8,r:9,stun:2,cd:15},
  celik:{n:'Çelik Kabuk',ic:'shield',d:'Canının %60’ı kadar kalkan.',kind:'buff',buf:{},sh:.6,dur:10,cd:18},
  hava:{n:'Hortum',ic:'storm',d:'Düşmanları sana çeken hortum.',kind:'proj',m:2.2,num:1,pierce:1,pull:1,big:3,slowp:1,cd:11},
  psisik:{n:'Zihin Kırbacı',ic:'chain',d:'Yedi düşman arasında sıçrar.',kind:'chain',m:1.7,num:7,cd:10},
  ejder:{n:'Ejder Nefesi',ic:'spin',d:'Önündeki herkesi yakan geniş alev.',kind:'proj',m:.9,num:9,spread:.11,pierce:1,cd:13},
};
const PLP = {
  slime:{n:'Bölünme',ic:'clone',d:'İki kopyan 9 saniye dövüşür.',kind:'summon',what:'clone',num:2,m:.6,dur:9,cd:20},
  quad:{n:'Boynuz Hücumu',ic:'dash',d:'Uzun bir hücum, çarptığını sersemletir.',kind:'dash',m:3,r:12,stun:1,cd:8},
  bird:{n:'Tüy Fırtınası',ic:'rain',d:'Çevrene 16 keskin tüy saçar.',kind:'proj',m:1,num:16,spread:.393,cd:13},
  serpent:{n:'Güdümlü Diş',ic:'arrow',d:'Hedefini bulan üç diş.',kind:'proj',m:1.6,num:3,spread:.4,homing:1,cd:8},
  golem:{n:'Taş Yumruk',ic:'quake',d:'Yere vurur, çevreni sersemletir.',kind:'nova',m:4,r:7.5,stun:1.4,cd:15},
  ghost:{n:'Ürküntü',ic:'eye',d:'Zincirleme korku, vurup yavaşlatır.',kind:'chain',m:1.9,num:5,cd:9},
  spider:{n:'Ağ',ic:'ring',d:'Yakındakileri 6 saniye yavaşlatır.',kind:'nova',m:1.7,r:10,slow:6,cd:12},
  human:{n:'Usta Ruhu',ic:'shout',d:'8 saniye hasar +%50.',kind:'buff',buf:{dmg:50},sh:.1,dur:8,cd:20},
  dragon:{n:'Kuyruk Savurma',ic:'spin',d:'Geniş ve ağır bir dönüş.',kind:'spin',m:4,r:8,cd:12},
};
for (const k in ELP) em(k,{...ELP[k],el:k}); for (const k in PLP) em('p_'+k,PLP[k]);
em('azrail',{n:'Azrail Hâli',ic:'wing',d:AZ[4][2],kind:'form',dur:12,cd:55});
const ESS = {savasci:['hp',4],okcu:['crit',3],makina:['cdr',3],buyucu:['dmg',4],ninja:['spd',3]}, ESSMAX = 20;

// ---- Rakipler: herkes kendi kanıyla dolaşır, avlanır, item dizer ----
const RV = [['boran','Boran','kurt','savasci','erkek'],['selin','Selin','sincap','okcu'],['dogan','Doğan','ayi','makina'],['asli','Aslı','aslan','savasci'],['yaman','Yaman','ejder','buyucu'],['ceren','Ceren','kartal','okcu'],['sarp','Sarp','yilan','ninja'],['pars','Pars','kaplan','ninja'],['timur','Timur','boga','savasci'],['yelda','Yelda','at','okcu'],['kizil','Kızıl','tilki','ninja'],['bilge','Bilge','baykus','buyucu'],['kaya','Kaya','kaplumbaga','makina'],['ceylan','Ceylan','geyik','buyucu'],['efe','Efe','akrep','ninja'],['tan','Tan','karga','makina']];
const bloodOf = id => BL[id]||GOD[id]||{n:'Azrail Kanı',c:'#1f1a2b'};
const RSL=['w','h','a','p','e','l','f','m','y1','y2'];
const gear = (rk,min=0) => { const o={}; for (const k of RSL) { let i; do i=rollItem(rk,false,REG[Math.random()*13|0].id,k[0]); while(i.rar<min); if (min||k==='w'||k==='a'||Math.random()<.5) o[k]=i; } return o; };
const power = (g,rk,god) => { let v=rk*8; for (const q of RSL) { const i=g[q]; if (i) v+=(q==='w'?itemPow(i)*3:itemPow(i)||itemMain(i).reduce((a,x)=>a+x[1],0)*2)*(god&&i.rar>=3?1.25:1); } return Math.round(v); };
const myPower = () => power({...S.eq,w:S.weap[S.cls]},S.L/5,1);
function newRivals() {
  return [...RV.map(([id,n,b,cls],i)=>{ const rk=1+(i%5), g=gear(rk); g.w.cls=cls; return {id,b,cls,rk,...g,k:0}; }), ...Object.entries(GOD).map(([b,q])=>{ const g=gear(q.rk,3); g.w.cls=q.cls; g.w.el=q.el; g.w.rar=4; g.w.n=EL[q.el].adj+' '+CLS[q.cls].w+' «'+q.w+'»'; return {id:b,b,cls:q.cls,rk:q.rk,god:1,...g,k:9}; })];
}
const rvName = r => r.god?GOD[r.b].who:RV.find(x=>x[0]===r.id)[1];
const RBODY={savasci:['barbarian','knight'],okcu:['hooded','rogue'],buyucu:['mage'],ninja:['rogue','hooded'],makina:['knight']};
function rivalModel(r) {
  const b=bloodOf(r.b), l=RBODY[r.cls], god=!!r.god, i=[...r.id].reduce((a,c)=>a+c.charCodeAt(0),0), f=god?BODY[r.cls]:l[i%l.length], steel=r.cls==='makina';
  const m=rig(f,{atk:ATK[r.cls],atk2:ATK2[r.cls],rim:C(b.c).multiplyScalar(god?1.6:.6),gl:god?.1:0,part:n=>/Cape/.test(n)?{c:b.c,a:.9}:/Helmet|Hat/.test(n)?(god||i%3?{c:b.c,a:.4}:false):/_Head/.test(n)?null:steel?{c:'#8fa9b4',a:.7,metal:.7,rough:.4}:{c:b.c,a:god?.6:/Body/.test(n)?.5:.2,metal:god?.3:0}}); arm(m,r.cls,r.w);
  if (god) m.userData.body.add(partMesh('god'+r.b,()=>[[G.tor(.62,.06,4,18),b.c,[0,2.75,-.38]],...[-1,1].flatMap(s=>[0,1,2].map(k=>[G.box(1.35-.25*k,.3,.06),shade(b.c,.15*k),[s*(.95-.1*k),2.15-.34*k,-.45],[0,s*.3,s*(.6-.28*k)]]))],m.userData)); return m;
}
function spotIn(r) { for (let g=0;g<60;g++) { const d=lerp(r.r0+12,r.r1-18,Math.random()), a=lerp(r.a0+.08,r.a1-.08,Math.random()), x=Math.sin(a)*d, z=Math.cos(a)*d; if (regionAt(x,z)===r&&!inLiquid(x,z)&&!flat.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+8)) return {x,z}; } return shrineAt[r.i]; }
const homeFor = rk => { const l=REG.filter(r=>r.rk[0]<=rk&&r.rk[2]>=rk-1); return l[Math.random()*l.length|0]||REG[0]; };
// Sakin yabani yaratığa yalnızca doğrudan ona saldırırsan zarar verirsin, yandan gelen hasar onu kızdırmaz
const calm = e => !!e.wc&&(e.daze>0||e.st!=='chase'), aimable = e => !e.cap&&!e.gone&&(!(e.daze>0)||!!e.open);
const neutral = e => e.dg?!Dg.see(e):e.wc?!aimable(e)||(calm(e)&&P.aim!==e):e.ar?Ar.cd>0:!!e.rv&&!e.rv.god&&e.st!=='chase';
function rivalStats(e) { const r=e.rv, s=mobStat(r.rk), b=r.b, q=1+.12*(r.w.rar+r.a.rar); e.rk=r.rk; e.heal=1; e.max=s.hp*(r.god?28:9)*q*(b==='ayi'?1.3:1)*lvK(r.rk); e.dmg=s.dmg*(r.god?1.6:1.35)*lvK(r.rk)*(1+.06*r.w.rar)*(b==='boga'||b==='kurt'?1.15:1); e.xp=s.xp*(r.god?14:4); e.el=r.w.el; e.cls=r.cls; e.sp=(r.god?6:5.6)*(b==='at'?1.3:1); }
function spawnRivals() {
  for (const r of S.rv) { if (r.god&&S.gods.includes(r.b)) continue; const g=GOD[r.b], reg=r.god?REG.find(q=>q.id===g.reg):homeFor(r.rk), p=r.god?godAt[r.b]:spotIn(reg);
    const e=mkEnemy({n:rvName(r),plan:'human',cls:r.cls,el:r.w.el,rk:r.rk,i:2,r:reg,x:p.x,z:p.z,boss:r.god?4:0,rv:r}); e.sc=r.god?1.45:1; e.rad=e.sc*.75; rivalStats(e); e.hp=e.max; }
}
// Yanında oyuncu olmasa da rakipler güçlenir.
let rvT=0;
function growRivals(dt) {
  if ((rvT+=dt)<45) return; rvT=0; const cap=Math.min(10,2+Math.ceil(S.L/5));
  for (const e of E) if (e.rv&&!e.dead&&!e.ar) { const r=e.rv; if (Math.random()<.5) equipRival(e,rollItem(r.rk,Math.random()<.2,REG[Math.random()*13|0].id)); if (!r.god&&r.rk<cap&&Math.random()<.18) { r.rk++; if (!e.m) { const g=homeFor(r.rk), p=spotIn(g); Object.assign(e,{r:g,hx:p.x,hz:p.z,x:p.x,z:p.z}); } } if (!e.m) { rivalStats(e); e.hp=e.max; } }
}
function equipRival(e,it) { const r=e.rv; if (it.t==='s'||it.rar>=3&&!r.god&&Math.random()<.5) return; const k=it.t==='y'?(!r.y1||r.y2&&score(r.y1)<score(r.y2)?'y1':'y2'):it.t; if (r[k]&&score(it)<=score(r[k])) return; if (r.god&&k==='w') { it.el=r.w.el; } it.cls=r.cls; it.n=''; r[k]=it; if (e.m&&k==='w') { showMesh(e,false); showMesh(e,true); e.m.position.set(e.x,groundY(e.x,e.z),e.z); } }
function rivalIdle(e,dt,go) {
  if (e.atk>0) { e.atk+=dt*2.6; if (e.atk>=1) e.atk=0; }
  if (!e.prey||e.prey.dead||!e.prey.m||dist(e.prey,e)>34) { let b=null,bd=28; for (const m of E) if (m.m&&!m.dead&&!m.boss&&!m.rv&&!m.final&&m.st!=='chase') { const d=dist(m,e); if (d<bd&&Math.hypot(m.x-e.hx,m.z-e.hz)<34) { bd=d; b=m; } } e.prey=b; }
  const m=e.prey; if (!m) return false; const d=dist(m,e), rr=ranged(e.cls)?10:m.rad+1.8;
  if (d>rr) { go(m.x,m.z,.85); return true; } turn(e,Math.atan2(m.x-e.x,m.z-e.z),dt*8);
  if (e.cd<0) { e.cd=.75; e.atk=.01; m.stun=1; m.flash=1; m.hp-=m.max*.24; const y=groundY(m.x,m.z)+1; burst(m.x,y,m.z,EL[e.el].c,5); if (ranged(e.cls)) bolt([e.x,groundY(e.x,e.z)+1.5,e.z],[m.x,y,m.z],EL[e.el].c);
    if (m.hp<=0) { m.hp=0; m.dt0=m.dead=30; if (m.add) m.gone=1; e.rv.k++; e.prey=null; if (Math.random()<.4) equipRival(e,rollItem(m.rk,false,m.el)); } }
  return true;
}
function rivalDown(e) {
  const r=e.rv; burst(e.x,groundY(e.x,e.z)+1.5,e.z,bloodOf(r.b).c,34); gainXp(e.xp); S.kills++;
  if (r.god) {
    e.gone=1; S.gods.push(r.b); S.pts+=3; const w={...r.w,rk:Math.min(10,r.rk+1),cls:S.cls,n:EL[r.w.el].adj+' '+CLS[S.cls].w+' «'+GOD[r.b].w+'»'}; if (w.af.length<4) w.af=Object.keys(STAT).slice(0,4).map(k=>[k,k==='dmg'||k==='hp'?10:6]);
    const rest=RSL.slice(1).filter(k=>r[k]).sort(()=>Math.random()-.5).slice(0,4).map(k=>({...r[k],cls:S.cls,n:''})); dropBox(e.x,e.z,[w,...rest],3); recalc(); refreshShards(); save(); later(1.5,()=>UI.say(GOD[r.b].n,[GOD[r.b].who+' yere çöktü. Kanı toprağa değil, sana doğru aktı.',GOD[r.b].p+': '+GOD[r.b].d,'Bu güç kalıcı. +3 yetenek puanı aldın.'],()=>UI.hud(),GOD[r.b].c)); return;
  }
  e.dt0=e.dead=240; const ks=RSL.filter(k=>r[k]), k=ks[Math.random()*ks.length|0], it={...r[k]}; if (Math.random()<.7) it.cls=S.cls, it.n=''; dropBox(e.x,e.z,[it],1); if (k==='w') { r.w=rollItem(Math.max(1,r.rk-1),false,r.w.el,'w'); r.w.cls=r.cls; } else if (k==='a') r.a=rollItem(Math.max(1,r.rk-1),false,r.w.el,'a',null,r.cls); else delete r[k]; e.st='idle';
  if (!S.bl.includes(r.b)) { S.bl.push(r.b); const b=BL[r.b]; if (S.blOn.length<bloodSlots()) { S.blOn.push(r.b); toast(b.n+' damarlarında'); } else toast(b.n+' emildi. Kan ekranından takabilirsin.'); recalc(); snd('shard'); }
  save();
}
const godAt = {}; for (const k in GOD) { const r=REG.find(q=>q.id===GOD[k].reg), d=r.ring?282:140; godAt[k]={x:Math.sin(r.mid)*d,z:Math.cos(r.mid)*d}; }

// ---- Pet ----
const ROLE = {vur:['Dövüşçü','Hedefine saldırır.'],at:['Nişancı','Uzaktan vurur.'],iyi:['Şifacı','Her 8 saniyede canını doldurur.'],kal:['Koruyucu','Her 12 saniyede kalkan verir.'],top:['Toplayıcı','Kutuları savaş sürerken de, daha uzaktan toplar. Altını %25 artırır.']};
const PET = {
  kurt:{n:'Bozkurt yavrusu',kind:'kurt',c:'#8fa3b5',role:'vur',el:'hava'}, sincap:{n:'Sincap',kind:'sincap',c:'#d9782f',role:'top',el:'cimen'}, geyik:{n:'Geyik yavrusu',kind:'geyik',c:'#c08a55',role:'iyi',el:'isik'},
};
REG.forEach((r,i)=>PET['r_'+r.id]={n:r.mob[2][0]+' yavrusu',reg:r,role:['kal','iyi','vur','at','vur','at','iyi','kal','top','iyi','at','vur','vur'][i],el:r.id});
const petModel = id => { const p=PET[id]; if (p.reg) return makeMob(p.reg.mob[2][1],p.el,1,false,{n:p.reg.mob[2][0],cls:p.reg.mob[2][2]}); return rig({kurt:'wolf',sincap:'fox',geyik:'stag'}[p.kind],{h:{kurt:1.7,sincap:1.3,geyik:2.4}[p.kind],tint:p.c,amt:.35,rim:C(p.c).multiplyScalar(.5)}); };
let comp=null; const petNeed=l=>Math.round((8+1.5*l+.12*l*l)*(4+3*Math.min(10,1+l*.2))), petLv=l=>l<=30?l:30+(l-30)*.35;
function setPet(id) { if (comp) { scene.remove(comp.m); comp=null; } S.pet=id; if (!id) return; if (Cr.a) { S.pets[id]=S.pets[id]||{l:1,x:0}; return; } if (!S.pets[id]) S.pets[id]={l:1,x:0}; const m=petModel(id); scene.add(m); comp={id,x:P.x+1.5,z:P.z+1.5,yaw:0,m,cd:1,t:4,atk:0,mv:0,p:PET[id]}; }
function petXp(v) { const p=comp&&S.pets[S.pet]; if (!p||p.l>=99) return; p.x+=v; while (p.l<99&&p.x>=petNeed(p.l)) { p.x-=petNeed(p.l); p.l++; toast(PET[S.pet].n+' seviye '+p.l); } }
// Yanındaki pet ya da yaratık yerdeki kutuya gider, içindekileri çantana koyar.
const Gt={full:0, box:null,
  // Ayar açıksa Sıradan itemler yerde satılır; taşlar ve üstündekinden iyi olanlar kalır
  junk(it) { if (opt.os!=='evet'||it.t==='x'||it.t==='s'||it.rar||it.up||it.uq) return false; const p=gearPow(); return !(usable(it)&&slotsOf(it).some(k=>tryOn(it,k,gearPow)>p*1.0005)); },
  // çanta doluysa yalnızca kağıt ya da iksir olan kutuya gider
  can(b) { return !!b.pot||S.bag.length<BAG||b.items.some(i=>i.t==='x'||this.junk(i)); },
  find(c,foe,top) { if (opt.gt==='yok'||P.dead||Ar.on) return null; const R=top?30:24; let o=null, bd=1e9; for (const b of boxes) { const a=tm-b.t0, d=dist(b,c); if (a<(foe&&!top?6:1)||dist(b,P)>R||d>=bd||!this.can(b)||(Dg.on&&!(b===this.box)&&!Dg.los(c.x,c.z,b.x,b.z))) continue; o=b; bd=d; } if (o!==this.box) { this.box=o; this.t0=tm; }
    if (S.bag.length>=BAG&&tm>this.full&&boxes.some(b=>dist(b,P)<R&&b.items.length)) { this.full=tm+60; toast('Çanta dolu, kutular yerde bekliyor'); } return o; },
  late() { return tm-this.t0>6; },
  take(b,c) { const y=groundY(c.x,c.z)+1.6; let n=0, sn=0, sg=0; const say=(t,q)=>floatTxt(c.x,y+n++*.55,c.z,t,q); if (!b.op) { b.op=1; Dy.ev('kutu'); }
    if (b.pot) { const k=b.pk||'p1'; addPot(k,b.pot); say(`+${b.pot} ${POT[k].n}`,'#ff8fa3'); b.pot=0; }
    for (const it of [...b.items]) { if (it.t==='x') S.mt[it.id]=(S.mt[it.id]||0)+it.q; else if (this.junk(it)) { const g=sellPrice(it); S.gold+=g; b.items.splice(b.items.indexOf(it),1); sn++; sg+=g; continue; } else if (S.bag.length<BAG) { S.bag.push(it); if (it.rar>2) toast(`${RAR[it.rar].n} item çantanda: ${itemName(it)}`); } else continue; b.items.splice(b.items.indexOf(it),1); say(itemName(it)+(it.t==='x'&&it.q>1?' x'+it.q:''),RAR[it.rar].c); }
    if (sn) say(`${sn} item satıldı, +${nf(sg)} altın`,'#ffc93d'); if (!b.items.length) rmBox(b); this.box=null; snd('take'); UI.hud(); },
  ride() { if (opt.gt==='yok') return; for (const b of [...boxes]) if (tm-b.t0>1&&dist(b,P)<5&&this.can(b)) return this.take(b,P); },
};
function updComp(dt) {
  const c=comp; if (!c) return; const lv=petLv(S.pets[c.id].l), k=1+lv*.07, role=c.p.role; c.cd-=dt; c.t-=dt; let tx=P.x-Math.sin(P.yaw-.9)*2.4, tz=P.z-Math.cos(P.yaw-.9)*2.4, stop=.4, sp=D.sp*1.15, box=null;
  const foe=!P.dead&&target&&!target.dead&&target.m&&!neutral(target)&&dist(target,P)<18?target:E.find(e=>e.m&&!e.dead&&e.st==='chase'&&dist(e,P)<14);
  box=Gt.find(c,foe,role==='top');
  if (box) { tx=box.x; tz=box.z; stop=.8; } else if (foe) { tx=foe.x; tz=foe.z; stop=role==='at'?8:foe.rad+1; }
  const d=Math.hypot(tx-c.x,tz-c.z); let mv=0;
  if (Math.hypot(P.x-c.x,P.z-c.z)>32) { c.x=P.x+1; c.z=P.z+1; } else if (d>stop&&!(box&&Gt.late())) { turn(c,Math.atan2(tx-c.x,tz-c.z),dt*10); const s=Math.min(sp,d*4)*dt; c.x+=Math.sin(c.yaw)*s; c.z+=Math.cos(c.yaw)*s; mv=Math.min(1,d); }
  else if (box) Gt.take(box,c);
  else if (foe) { turn(c,Math.atan2(tx-c.x,tz-c.z),dt*10); if (c.cd<0) { c.cd=role==='at'?.9:.8; c.atk=.01; const m=(role==='vur'?.42:role==='at'?.4:.18)*k*(hasB('kurt')?1.5:1); if (role==='at') shoot({x:c.x,z:c.z,y:groundY(c.x,c.z)+1,a:c.yaw,sp:26,life:.6,c:EL[c.p.el].c,s:.2,mult:m,o:{echo:1,pet:1,el:c.p.el}}); else hit(foe,m,{echo:1,pet:1,el:c.p.el}); } }
  if (role==='iyi'&&c.t<0&&P.hp<D.max&&!P.dead) { c.t=8; heal(D.max*(.05+lv*.002)); ringFx(c.x,c.z,2,'#6ff09a'); }
  if (role==='kal'&&c.t<0&&foe) { c.t=12; P.sh=Math.max(P.sh,D.max*(.1+lv*.004)); P.sht=8; ringFx(P.x,P.z,2.5,'#5fe9ff'); }
  if (c.atk>0) { c.atk+=dt*3; if (c.atk>1) c.atk=0; } c.mv=lerp(c.mv,mv,Math.min(1,dt*10)); const y=groundY(c.x,c.z); c.m.position.set(c.x,y,c.z); c.m.rotation.y=c.yaw; c.m.scale.setScalar((c.p.reg?.55:.8)*(1+lv*.012)); animate(c.m,tm,c.mv,c.atk,15);
}

// ---- Azrail kancaları (game.js çağırır) ----
const hasB = k => D.bl&&D.bl.has(k);
const seals = () => S.shards.length;
function bloodMult(e,o) {
  let m=1; if (o.pet||o.pt) m*=D.sum; if (hasB('aslan')&&(e.boss||e.final)) m*=1.18; if (hasB('kaplan')&&e.hp>=e.max*.99) m*=1.6; if (hasB('boga')&&P.hp<D.max*.5) m*=1.3;
  if (seals()>=1&&e.hp<e.max*.25) m*=1.35; if (P.kz>0) m*=1+P.kzn*.05; if (P.form>0) m*=1.6; if ((o.el||D.el)===S.el) m*=1.12; return m;
}
function bloodHit(e,v,cr,o) {
  if (o.echo||e.hp<=0) return; fire('hit',e); if (cr) fire('crit',e); if (e.hp<=0||e.dead) return; if (hasB('yilan')) { e.dot=3; e.dps=Math.max(e.dps||0,D.dmg*.16); } if (cr&&hasB('akrep')&&!e.boss&&!e.final) e.stun=Math.max(e.stun,.6);
  if (hasB('ejder')&&Math.random()<.12) { quake(e.x,e.z,3.5,'ejder',1); near(e.x,e.z,3.5,q=>q!==e&&hit(q,.7,{echo:1})); }
  if (S.gods.includes('ulgen')&&(P.uc=(P.uc||0)+1)%5===0) { const seen=new Set(); for (let i=0;i<3;i++) { const q=nearest(e.x,e.z,12,seen); if (!q) break; seen.add(q); const y=groundY(q.x,q.z); bolt([q.x+1,y+13,q.z],[q.x,y+.5,q.z],'#ffe96a'); hit(q,.7,{echo:1,el:'isik'}); } }
}
function bloodKill(e) {
  fire('kill',e); petXp(4+e.rk*3*(e.boss?6:1)); if (seals()>=8) { heal(D.max*.06,1); for (const k in P.cd) P.cd[k]-=1; }
  if (S.gods.includes('kizagan')) { P.kzn=Math.min(5,(P.kz>0?P.kzn:0)+1); P.kz=8; }
  if (S.gods.includes('erlik')&&!e.boss&&Math.random()<.25&&pets.length<5) { const g=makeMob('ghost','karanlik',0,false); g.userData.mat.transparent=true; g.userData.mat.opacity=.7; scene.add(g); pets.push({x:e.x,z:e.z,g,what:'clone',l:8,m:.5,cd:.2,yaw:0,atk:0}); }
}
function bloodTick(dt) {
  P.kz-=dt; if (D.reg&&!P.dead) P.hp=Math.min(D.max,P.hp+D.max*D.reg*dt); P.sn=(P.sn||0)-dt; if (P.form>0&&(P.form-=dt)<=0) { P.form=0; setHero(); } if (hasB('geyik')&&!P.dead) P.hp=Math.min(D.max,P.hp+D.max*.012*dt);
  if (S.gods.includes('talay')&&(P.tl=(P.tl||0)-dt)<0) { P.tl=10; if (P.sh<D.max*.15) { P.sh=D.max*.15; P.sht=9; } } growRivals(dt);
}
const bloodHurt = v => { if (hasB('tilki')&&Math.random()<.14) { floatTxt(P.x,P.y+3,P.z,'Sıyrıldın','#ffb27a'); return 0; } return v*(hasB('kaplumbaga')?.84:1)*(P.form>0?.5:1); };
const lastBreath = () => { if (seals()<4||P.sn>0) return false; P.sn=90; P.hp=D.max*.35; P.inv=2; quake(P.x,P.z,7,'karanlik'); near(P.x,P.z,7,e=>hit(e,2,{echo:1,stun:1})); toast('Son Nefes'); return true; };

function absorbChoices(e) {
  const [k,v]=ESS[e.cls], a='em_'+e.el, b='em_p_'+e.plan, o=[]; for (const id of [a,b]) { const s=SK[id], l=S.em[id]||0; o.push({n:s.n,d:l>=3?'En üst seviyede.':(l?'Seviye '+(l+1)+'. ':'')+s.d+' Bekleme '+s.cd+' sn.',ic:s.ic,c:s.el?EL[s.el].c:'#8d7bd0',off:l>=3,f(){ S.em[id]=l+1; if (!l) { if (!S.slots[4]) S.slots[4]=id; else { const i=S.slots.indexOf(null); if (i>=0) S.slots[i]=id; } } toast(s.n+' emildi'); }}); }
  const c=S.ess[k]||0; o.push({n:STAT[k]+' özü',d:c>=ESSMAX?'Bu özden daha fazlası sığmıyor.':`Kalıcı ${STAT[k].toLocaleLowerCase('tr')} +%${v}. Şu an +%${c}.`,ic:'blood',c:'#e4482d',off:c>=ESSMAX,f(){ S.ess[k]=Math.min(ESSMAX,c+v); toast(STAT[k]+' +%'+v); }}); return o;
}

// ---- Tören ----
const MEM=[
 'Bir bebek ağlıyor. Sütun kapkara. Kalabalıktan biri “Bunu yaşatmayın,” diyor.',
 'Umay Nine bebeği kucağına alıp kaçıyor. Arkasında on üç mum yanıyor.',
 'Mumların her birini başka bir bölgeye gömüyor. Her birine senden bir damla kan akıtıyor.',
 'Sütunun altında bir boşluk var. İçinden yutkunma sesi geliyor.',
 'Köyde her törende bir damla kan alınır. Damlalar yere değil, aşağı akıyor.',
 'Eski bir duvar resmi: beş kişi, beş kan. Dördü diz çökmüş. Beşincisinin elinde tırpan var.',
 'Dört tanrısal kan aynı rüyayı görüyor. Rüyada sütun onlara senin yüzünü gösteriyor.',
 'Ses diyor ki: “Beşini de içersem sütuna sığmam artık.”',
 'Anneni görüyorsun. Onun kanı da karaydı. Sütuna tek başına yürüyor.',
 'Annen altındaki şeyi yaralıyor ama bitiremiyor. Çünkü tek kan yetmiyor.',
 'Umay Nine annenin tokasını yerden alıyor. O tokayı yıllardır saçında taşıyor.',
 'Azrail kanı ölümü getirmez. Ölmeyi unutmuş olana ölümü hatırlatır.',
 'Son mühür kırılıyor. Köyün altındaki şey ilk kez yutkunmayı bırakıyor. Seni dinliyor.'];
const TALK={
 mid:['Yendiğin her büyük yaratıktan bir şey al. Senin kanın toplamak için var.','Boran, Selin ve ötekiler de dışarıda güçleniyor. İstersen meydan oku, ama önce Rakipler listesine bak.','Tanrısal kanlar seni duyar. Talay’ın kızı Derya kıyıda, en yakını o.'],
 need:['Mühürlerin hepsi kırıldı ama dört kanın hepsi sende değil. Annen de böyle gitmişti. Sen gitme.'],
 end:['On üç mühür, beş kan. Annende olmayan her şey sende var.','Sütunun altındakine Kan İçen derler. Törenlerde aldığımız her damlayı o içti. Bunu bile bile sustum.','Sütuna git, elini koy. Bu kez o senden içmesin, sen ondan al.'],
 done:['Sütun artık sadece bir taş. Çocuklar kanlarını kendileri bulacak.','Tokayı sakla. Annenin saçında da böyle dururdu.']};
Object.assign(FINAL,{n:'Kan İçen',plan:'dragon',cls:'savasci',el:'karanlik',rk:10});
const Cer={on:false,ms:[],
  begin() { this.on=true; $('#hud').hidden=true; this.t=0; this.spot={x:0,z:5.2}; World.pc=C('#dfe6ea');
    this.ms=['boran','selin','dogan','asli'].map((id,i)=>{ const r=S.rv.find(q=>q.id===id), m=rivalModel(r); scene.add(m); return {id,m,x:-3.4-i*1.7,z:9.5+i*.5,hx:-3.4-i*1.7,hz:9.5+i*.5,mv:0}; });
    this.me={m:P.m,x:3.2,z:10.5,hx:3.2,hz:10.5,mv:0}; $('#skip').hidden=false; $('#skip').onclick=()=>{ if (!this.on||this.night) return; UI.shut(); this.element(); };
    const u='Umay Nine', b=BL, st=[[u,'Bu sabah on sekizine basanlar sütuna elini koyacak. Kanınız ne ise yolunuz o olur.'],
      [u,'Boran, gel.','boran'],['Kan Sütunu',b.kurt.n+'! '+b.kurt.p+': '+b.kurt.d,0,b.kurt.c],[u,'Selin, sıra sende.','selin'],['Kan Sütunu',b.sincap.n+'! '+b.sincap.p+': '+b.sincap.d,0,b.sincap.c],
      [u,'Doğan. Korkma, taş ısırmaz.','dogan'],['Kan Sütunu',b.ayi.n+'! '+b.ayi.p+': '+b.ayi.d,0,b.ayi.c],[u,'Aslı.','asli'],['Kan Sütunu',b.aslan.n+'! Kalabalık alkışlıyor. Yüz yıldır aslan çıkmamıştı.',0,b.aslan.c],[u,'Ve sen. Elini koy evladım.','me']];
    let i=0; const nx=()=>{ if (i>=st.length) return this.element(); const s=st[i++]; if (s[2]) { this.who=s[2]; World.pc=C('#dfe6ea'); } if (s[3]) { World.pc=C(s[3]); ringFx(0,0,9,s[3]); burst(0,6,0,s[3],30); snd('level'); } UI.say(s[0],[s[1]],nx,s[3]); }; nx(); },
  element() { this.who='me'; this.night=1; $('#skip').hidden=true; UI.choose('Sütun önce türünü soruyor','Hangi elementle doğdun? Kendi elementinle %12 fazla hasar verir, o elementten %15 az hasar alırsın.',Object.entries(EL).map(([k,e])=>({n:e.n,d:'Üstün: '+e.strong.map(q=>EL[q].n).join(', '),ic:'stone',c:e.c,f:()=>{ S.el=k; S.weap[S.cls].el=k; World.pc=C(e.c); ringFx(0,0,8,e.c); this.black(); }}))); },
  black() { UI.say('Kan Sütunu',[EL[S.el].n+' türü. Şimdi kan…'],()=>{ World.pc=C('#07060c'); quake(0,0,10,'karanlik'); snd('dead'); UI.say('Kan Sütunu',['Taş karardı. Hiçbir isim söylemedi. Meydandaki mumlar söndü.'],()=>UI.say('Umay Nine',['Karga! Karga kanı bu, zayıf doğmuş, sütun zor okudu. Dağılın hadi.'],()=>{ $('#fade').classList.add('on'); setTimeout(()=>{ World.pc=C('#dfe6ea'); UI.say('O gece, Umay Nine',['Yalan söyledim. Sendeki karga değil, Azrail kanı. Beş tanrısal kandan biri.','Doğduğun gece on üç mühürle bastırdım. Her bölgede üç büyük yaratık bir mührü tutuyor.','Üçünü de yenersen mühür kırılır, kanın biraz daha uyanır. Yendiğin her büyük yaratıktan bir özelliği emip kendine alabilirsin.','Öteki dört kan da dünyada dolaşıyor. Bugün seni duydular. Peşine düşerler.','Yalnız gitme. Ahırda üç yavru var, biri seni seçsin.'],()=>this.pet(),'#8d7bd0'); },700); })); },EL[S.el].c); },
  pet() { UI.choose('Yanına kim geliyor?','Pet seninle gezer, dövüşür ve seviye atlar. Bölgelerin üçüncü bossları başka yavrular bırakır.',['kurt','sincap','geyik'].map(k=>({n:PET[k].n,d:ROLE[PET[k].role][0]+'. '+ROLE[PET[k].role][1],ic:'paw',c:PET[k].c,f:()=>{ setPet(k); this.end(); }}))); },
  end() { this.on=false; this.night=0; $('#fade').classList.remove('on'); for (const q of this.ms) { scene.remove(q.m); q.m.userData.mat.dispose(); } this.ms=[]; Object.assign(P,{x:0,z:14,yaw:0}); if (comp) { comp.x=1.5; comp.z=15; } camYaw=0; S.born=1; S.met=1; S.pts++; $('#hud').hidden=false; recalc(); setHero(); save(); UI.hud(); toast('+1 yetenek puanı'); },
  frame(dt) { this.t+=dt; const all=[...this.ms,this.me]; for (const q of all) { const on=q.id===this.who||(q===this.me&&this.who==='me'), tx=on?this.spot.x:q.hx, tz=on?this.spot.z:q.hz, dx=tx-q.x, dz=tz-q.z, d=Math.hypot(dx,dz), g=Math.min(d,5*dt); if (d>.05) { q.x+=dx/d*g; q.z+=dz/d*g; } const mv=d>.1?1:0; q.mv=lerp(q.mv,mv,Math.min(1,dt*8)); q.m=q===this.me?P.m:q.m; q.m.position.set(q.x,groundY(q.x,q.z),q.z); q.m.rotation.y=mv?Math.atan2(dx,dz):Math.PI+(on?0:.25*Math.sign(-q.x)); animate(q.m,this.t+q.hx,q.mv,on&&!mv?.35:0); }
    P.x=this.me.x; P.z=this.me.z; const por=cam.aspect<1, a=Math.sin(this.t*.15)*.12; cam.position.set((por?1:4)+a*8,por?6.5:5,por?23:18.5); cam.lookAt(0,por?1.6:2.6,3); updFx(dt); },
};

// ---- Arayüz ekleri ----
Object.assign(UI,{
  shut() { $('#say').hidden=true; $('#pick').hidden=true; },
  choose(h,p,list) { const el=$('#pick'); el.hidden=false; input.atk=false; el.querySelector('h2').textContent=h; el.querySelector('p').textContent=p; el.querySelector(':scope>div>div').innerHTML=list.map((o,i)=>`<button data-o="${i}" ${o.off?'disabled':''} style="--q:${o.c}"><i>${icon(o.ic,28)}</i><span><b>${esc(o.n)}</b>${esc(o.d)}</span></button>`).join(''); el.classList.toggle('many',list.length>4); el.onclick=e=>{ const b=e.target.closest('[data-o]'); if (!b||b.disabled) return; el.hidden=true; snd('shard'); list[b.dataset.o].f(); }; },
  absorb(e,done) { const l=absorbChoices(e); if (l.every(o=>o.off)) return done(); l.forEach(o=>{ const f=o.f; o.f=()=>{ f(); recalc(); save(); this.hud(); done(); }; }); this.choose(e.n+' yenildi',' Azrail kanın bir özelliği içine çekebilir. Hangisini?',l); },
  p_blood() {
    const tab=this.bt||'kan', n=seals(), tabs={kan:'Kanım',pet:'Petler',rv:'Rakipler'}; let h=`<div class="tabs">${Object.entries(tabs).map(([k,v])=>`<button class="btn ${k===tab?'go':''}" data-tab="${k}">${v}</button>`).join('')}</div>`;
    if (tab==='kan') {
      const ems=Object.keys(S.em).filter(k=>S.em[k]), sl=bloodSlots();
      h+=`<div class="bagw"><div><h3>Azrail Kanı, ${EL[S.el].n} türü</h3><p>Köy seni karga kanı sanıyor. ${n} / 13 mühür kırık. Kuşandığın Efsanevi ve Ölümsüz itemler %25 daha güçlü.</p>${AZ.map(([q,a,d])=>`<div class="pc ${n>=q?'':'off'}"><i>${icon(q===13?'wing':'scythe',22)}</i><span><b>${a}</b>${n>=q?d:q+' mühür kırılınca açılır. '+d}</span></div>`).join('')}
       <h3>Tanrısal kanlar</h3>${Object.entries(GOD).map(([k,g])=>`<div class="pc ${S.gods.includes(k)?'':'off'}" style="--q:${g.c}"><i>${icon('crown',22)}</i><span><b>${g.n}, ${g.p}</b>${S.gods.includes(k)?g.d:g.who+' taşıyor. '+REG.find(r=>r.id===g.reg).n+', rank '+g.rk+'.'}</span></div>`).join('')}</div>
      <div><h3>Bosslardan emdiklerin</h3>${ems.length?`<p>Dokun, kan tuşuna takılsın. Sayılarla diğer tuşlara da takabilirsin.</p>`+ems.map(id=>{ const s=SK[id]; return `<div class="pc ${S.slots[4]===id?'on':''}" style="--q:${s.el?EL[s.el].c:'#8d7bd0'}"><button data-em="${id}" aria-label="${s.n} kan tuşuna tak"><i>${icon(s.ic,24)}</i></button><span><b>${s.n} ${id==='em_azrail'?'':S.em[id]+'/3'}</b>${s.d}<span class="row nums">${[0,1,2,3].map(i=>`<button class="btn ${S.slots[i]===id?'sun':''}" data-em="${id}" data-i="${i}">${i+1}</button>`).join('')}</span></span></div>`; }).join(''):'<p>Henüz yok. İlk boss Yeşil Ova’da.</p>'}${Object.keys(S.ess).length?`<p>Özler: ${Object.entries(S.ess).map(([k,v])=>STAT[k]+' +%'+v).join(', ')}</p>`:''}
       <h3>Taşıdığın kanlar, ${S.blOn.length} / ${sl}</h3><p>${sl<3?`${sl===1?4:9} mühürde bir yer daha açılır. `:''}Kanı, taşıyıcısını yenince alırsın.</p>${S.bl.map(k=>`<button class="pc ${S.blOn.includes(k)?'on':''}" data-bl="${k}" style="--q:${BL[k].c}"><i>${icon('blood',22)}</i><span><b>${BL[k].n}, ${BL[k].p}</b>${BL[k].d}</span></button>`).join('')}</div></div>`;
    } else if (tab==='pet') h+=`<div class="regs wide">${Object.entries(PET).map(([k,p])=>{ const q=S.pets[k]; return `<button class="pc ${S.pet===k?'on':''} ${q?'':'off'}" ${q?`data-pet="${k}"`:'disabled'} style="--q:${EL[p.el].c}"><i>${icon('paw',24)}</i><span><b>${p.n}${q?', seviye '+q.l:''}</b>${ROLE[p.role][0]}. ${q?ROLE[p.role][1]:p.reg?p.reg.boss[2][0]+' yenilince gelir.':'Başka bir oyunda seçilebilir.'}</span></button>`; }).join('')}</div>`;
    else { const l=[...S.rv.map(r=>({n:rvName(r),r,b:bloodOf(r.b),pw:power(r,r.rk,r.god),out:r.god&&S.gods.includes(r.b)})),{n:'Sen',b:bloodOf(),pw:myPower(),me:1}].sort((a,b)=>b.pw-a.pw), mx=l[0].pw;
      h+=`<p>Herkes avlanıyor ve item diziyor. Tanrısal kanlar düşman, diğerleri sen meydan okumadıkça saldırmaz. Yenersen bir itemini ve kanını alırsın. Kareler kuşandıkları on itemin nadirliği.</p>${l.map((x,i)=>`<div class="rv ${x.me?'me':''} ${x.out?'off':''}" style="--q:${x.b.c}"><em>${i+1}</em><span><b>${x.n}</b> ${x.me?'Azrail Kanı':x.b.n+(x.out?', yenildi':', rank '+x.r.rk)}<u><i style="width:${x.pw/mx*100}%"></i></u></span><span class="row">${RSL.map(k=>x.me?getEq(k):x.r[k]).map(it=>it?`<i class="q" style="background:${RAR[it.rar].c}"></i>`:'<i class="q"></i>').join('')}</span><strong>${x.pw}</strong></div>`).join('')}`; }
    const pb=$('#pb'); pb.innerHTML=h; pb.onclick=e=>{ const b=e.target.closest('button'); if (!b) return; const d=b.dataset;
      if (d.tab) { this.bt=d.tab; pb.scrollTop=0; } else if (d.em) { const i=d.i?+d.i:4, j=S.slots.indexOf(d.em); if (j>=0) S.slots[j]=(i===4||j===4)&&S.slots[i]&&!SK[S.slots[i]].em?null:S.slots[i]; S.slots[i]=d.em; }
      else if (d.bl) { const i=S.blOn.indexOf(d.bl); if (i>=0) S.blOn.splice(i,1); else { if (S.blOn.length>=bloodSlots()) S.blOn.shift(); S.blOn.push(d.bl); } recalc(); } else if (d.pet) setPet(S.pet===d.pet?null:d.pet); snd('take'); this.p_blood(); };
  },
});
// Eski kayıtlar: seviye, item, yetenek ve boss ilerlemesi kalır; hikâye törenden başlar.
function migrate(s) { s.mt=s.mt||{}; s.q=s.q||{}; s.qd=s.qd||{}; if (!s.rv) Object.assign(s,{rv:newRivals(),gods:[],bl:[],blOn:[],em:{},ess:{},pets:{},pet:null,born:0,met:0,fin:0,el:null}); while (s.slots.length<5) s.slots.push(null);
  if (!(s.tv>=3)) { // yeni ağaç ve dokuz yuva: puanlar iade, eşyalar yerinde
    s.eq=Object.assign({},s.armor&&{a:s.armor},s.amulet&&{m:s.amulet}); delete s.armor; delete s.amulet; for (const r of s.rv) { const g=gear(r.rk,r.god?3:0); for (const k of RSL) if (!r[k]&&g[k]) r[k]=g[k]; }
    let p=s.L-1; const keep={}; for (const [k,l] of Object.entries(s.sk)) { if (k.endsWith('_0')) keep[k]=1; else p+=l; } keep[s.cls+'_0']=1; s.sk=keep; s.pts+=p; s.slots=s.slots.map(q=>q&&SK[q]&&SK[q].em?q:null); s.tv=3; s.told=1; } if (s.shards.length>=13&&!s.em.em_azrail) s.em.em_azrail=1;
  if (!s.cr) { s.cr=newCr(); if (s.L>1) s.told5=1; }
  if (!s.pots) { const n=s.pot||0; s.pots={p1:0,p2:0,p3:n,p4:0}; s.psel=n?'p3':'p1'; delete s.pot; } // eski iksir canın yarısını dolduruyordu
  if (!s.dep) { s.dep=[]; if (s.L>1) s.told7=1; } while (s.dep.length<PCI) s.dep.push([]); Pc.fix(s);
  if (!s.zor) { s.zor=1; if (s.L>1) s.told6=1; }
  if (!s.dg) { Object.assign(s,{dg:{},du:{m:[],w:0,t:0},vl:[],dy:null}); if (s.L>1) s.told8=1; } s.cr.sh=s.cr.sh||[];
  s.eqs=s.eqs||{}; s.ar=s.ar||{i:0,c:0,w:0,l:0,s:0,b:0};
  if (s.tv<4) { // itemler sınıflara ayrıldı: eldekilerin hepsi şu anki sınıfa geçer, elementi aynı olanlar aynı takıma düşer
    const fix=(it,c,v)=>{ if (!it||it.t==='s'||it.t==='x') return; if (it.t!=='w'||!it.cls) it.cls=c; if (it.t==='y'&&it.v==null) it.v=v??(Math.random()*2|0); if (it.ln==null&&!/^Eski /.test(it.n)) it.ln=lnFor(pieceOf(it),Math.max(0,REG.findIndex(r=>r.id===it.el))); if (!/^Eski /.test(it.n)&&!Object.values(GOD).some(g=>(it.n||'').includes('«'+g.w+'»'))) it.n=''; };
    for (const k in s.eq) fix(s.eq[k],s.cls,k==='y2'?1:0); for (const c of CORD) fix(s.weap[c],c); for (const it of s.bag) fix(it,s.cls); for (const r of s.rv) for (const k of RSL) if (r[k]) { if (k!=='w') r[k].cls=null; fix(r[k],r.cls,k==='y2'?1:0); } s.tv=4; if (s.L>1) s.told4=1; }
  return s; }
