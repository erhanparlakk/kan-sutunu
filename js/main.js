// Başlangıç, kayıt, girdi ve ana döngü.
const KEY='denge-tasi', opt={sh:true,mu:false,...(()=>{ try { return JSON.parse(localStorage.getItem(KEY+'-opt'))||{}; } catch { return {}; } })()}; muted=opt.mu;
const saveOpt=()=>{ try { localStorage.setItem(KEY+'-opt',JSON.stringify(opt)); } catch {} };
const readLocal=()=>{ try { const s=JSON.parse(localStorage.getItem(KEY)); return s&&s.v===1?s:null; } catch { return null; } };
let cloud=null, cloudOk=false, cloudData=null, localOk=true, found=readLocal(), writing=false, dirty=false, lastCloud=0;
// Kayıt kodu: kaydı başka bir yere taşımak için sıkıştırılmış metin.
const b64=u=>{ let s=''; for (let i=0;i<u.length;i+=8192) s+=String.fromCharCode(...u.subarray(i,i+8192)); return btoa(s); }, unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,s)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(s)).arrayBuffer());
async function saveCode() { const u=new TextEncoder().encode(JSON.stringify(S)); return window.CompressionStream?'KS1.'+b64(await pipe(u,new CompressionStream('gzip'))):'KS0.'+b64(u); }
async function readCode(t) { t=t.replace(/\s+/g,''); const k=t.slice(0,4); if (k!=='KS1.'&&k!=='KS0.') throw 0; let u=unb64(t.slice(4)); if (k==='KS1.') u=await pipe(u,new DecompressionStream('gzip')); const s=JSON.parse(new TextDecoder().decode(u)); if (!s||s.v!==1||!CLS[s.cls]||!s.weap||!s.weap[s.cls]||!Array.isArray(s.shards)) throw 0; return s; }
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch { const a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;opacity:0'; document.body.append(a); a.select(); a.setSelectionRange(0,t.length); let k=false; try { k=document.execCommand('copy'); } catch {} a.remove(); return k; } }
const APP=!!window.KSAPP;
function saveState() { if (APP) return localOk?'Oyun kendini bu telefona kaydediyor. Simgeyi silersen kayıt da silinir, arada kayıt kodunu bir yere sakla.':'Kayıt yazılamıyor. Telefonda yer kalmamış olabilir.'; return cloudOk?'Oyun kendini kaydediyor. Kayıt Claude hesabında, başka cihazda da açılır.':localOk?'Oyun kendini bu tarayıcıya kaydediyor.':'Bu tarayıcı kayıt tutmuyor. Sayfayı kapatırsan ilerleme gider.'; }
function save(now) {
  if (!S||!running) return; if (!inAr(P.x)) { S.x=P.x; S.z=P.z; } S.ts=Date.now(); try { localStorage.setItem(KEY,JSON.stringify(S)); } catch { localOk=false; }
  if (cloudOk&&(now||Date.now()-lastCloud>15000)) push();
}
function push() { if (writing) { dirty=true; return; } writing=true; lastCloud=Date.now(); cloud.set({json:JSON.stringify(S),ts:S.ts,gid:S.gid}).catch(()=>{}).finally(()=>{ writing=false; if (dirty) { dirty=false; push(); } }); }
async function findCloud() {
  if (!window.claude||!claude.use) return; const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]); if (!db||!user) return; const id=await user.id(); if (!id) return;
  const ref=db.doc('data/users/'+id+'/save'), s=await ref.get(); if (!s.exists&&s.metadata&&s.metadata.fromCache) return;
  cloud=ref; if (s.exists) { cloudData=JSON.parse(s.data().json); if (!found||cloudData.ts>found.ts) found=cloudData; }
  // Oyun, buluttaki başka bir kayıt görülmeden başladıysa üstüne yazma.
  if (!running||!cloudData||cloudData.gid===S.gid) cloudOk=true; else toast('Hesabında başka bir kayıt var. Bu oyun yalnızca bu tarayıcıya kaydediliyor.');
}

function setShadows(on,user) { opt.sh=on; ren.shadowMap.enabled=on; World.sun.castShadow=on; ren.shadowMap.needsUpdate=true; scene.traverse(o=>{ if (o.material) o.material.needsUpdate=true; }); if (user) saveOpt(); }
function resize() { const w=innerWidth,h=innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio||1,opt.pr||2)); ren.setSize(w,h,false); cam.aspect=w/h; cam.fov=w<h?66:52; cam.updateProjectionMatrix(); Pw.fz=0; if (ren.shadowMap) ren.shadowMap.needsUpdate=true; }

function bindInput() {
  const look=$('#look'), st=$('#stick'), kn=st.firstElementChild, pts={}; let stick=null;
  const home=()=>{ st.style.left=st.style.top=''; st.style.bottom=''; kn.style.transform=''; input.x=input.y=0; };
  look.addEventListener('pointerdown',e=>{ audio(); try { look.setPointerCapture(e.pointerId); } catch {} if (e.pointerType!=='mouse'&&e.clientX<innerWidth*.46&&stick===null) { stick=e.pointerId; pts[e.pointerId]=[e.clientX,e.clientY]; st.style.left=e.clientX-59+'px'; st.style.top=e.clientY-59+'px'; st.style.bottom='auto'; } else pts[e.pointerId]=[e.clientX,e.clientY]; });
  look.addEventListener('pointermove',e=>{ const p=pts[e.pointerId]; if (!p) return; let dx=e.clientX-p[0], dy=e.clientY-p[1]; if (e.pointerId===stick) { const l=Math.hypot(dx,dy), k=l>50?50/l:1; dx*=k; dy*=k; kn.style.transform=`translate(${dx}px,${dy}px)`; input.x=dx/50; input.y=dy/50; } else { camYaw-=dx*.0065; camPitch=clamp(camPitch+dy*.004,.16,1.15); pts[e.pointerId]=[e.clientX,e.clientY]; } });
  const up=e=>{ delete pts[e.pointerId]; if (e.pointerId===stick) { stick=null; home(); } }; for (const t of ['pointerup','pointercancel','lostpointercapture']) look.addEventListener(t,up);
  look.addEventListener('wheel',e=>{ camDist=clamp(camDist+e.deltaY*.01,7,18); },{passive:true});
  const fire={roll:dodge,pot:potion,psw:potSwap,s0:()=>cast(0),s1:()=>cast(1),s2:()=>cast(2),s3:()=>cast(3),s4:()=>cast(4)};
  const empty=k=>k[0]==='s'&&!S.slots[+k[1]]&&(UI.show(k==='s4'?'blood':'tree'),true);
  for (const b of document.querySelectorAll('#act button')) { const k=b.dataset.a; b.addEventListener('pointerdown',e=>{ e.preventDefault(); audio(); b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch {} if (k==='atk') input.atk=true; else if (!empty(k)) fire[k](); }); const off=()=>{ b.classList.remove('down'); if (k==='atk') input.atk=false; }; for (const t of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(t,off); }
  const K={}, mv=()=>{ if (stick!==null) return; input.x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0); input.y=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0); const l=Math.hypot(input.x,input.y); if (l>1) { input.x/=l; input.y/=l; } };
  addEventListener('keydown',e=>{ if (!running||e.repeat||e.ctrlKey||e.metaKey) return; const c=e.code; if (c==='Escape') return UI.close(); if (UI.busy()) return; audio(); K[c]=1; mv();
    if (c==='KeyJ'||c==='Space') { input.atk=true; e.preventDefault(); } const f={ShiftLeft:dodge,KeyQ:potion,KeyE:()=>UI.act&&UI.act(),KeyI:()=>UI.show('bag'),KeyK:()=>UI.show('tree'),KeyM:()=>UI.show('map'),KeyB:()=>UI.show('blood'),KeyL:()=>UI.show('q')}[c]||(/^Digit[1-5]$/.test(c)?fire['s'+(c[5]-1)]:0); if (f) f(); });
  addEventListener('keyup',e=>{ K[e.code]=0; mv(); if (e.code==='KeyJ'||e.code==='Space') input.atk=false; }); addEventListener('blur',()=>{ for (const k in K) K[k]=0; mv(); input.atk=false; });
  for (const t of ['gesturestart','contextmenu','dblclick']) document.addEventListener(t,e=>e.preventDefault()); addEventListener('resize',resize);
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) { save(1); if (actx&&actx.state==='running') { slept=1; actx.suspend().catch(()=>{}); } } }); addEventListener('pagehide',()=>save(1));
}
const audio=()=>{ try { actx=actx||new (window.AudioContext||webkitAudioContext)(); if (actx.state!=='running'&&(!slept||want)) { slept=want=0; actx.resume(); } } catch {} };

// ---- Pil: görüntü aynı kalır, boşuna çizim yapılmaz ----
// Menü açıkken dünya donmuş resim olarak durur, hareketsizken saniyede 30, oynarken en çok 60 kare çizilir.
const Pw={at:0, ct:0, ch:false, fz:0, n:0,
  busy(now) { if (now-this.ct>200) { this.ct=now; this.ch=!!(S&&P&&!P.dead)&&(Ar.on||Du.on||E.some(e=>e.st==='chase'&&e.m&&!e.dead)); } return this.ch||now-this.at<1500||!!input.x||!!input.y||input.atk||!!Cr.th; },
  fps(now) { return Cer.on&&opt.fp!=='pil'?60:opt.fp==='pil'||!running||UI.busy()?30:opt.fp==='tam'||this.busy(now)?60:30; },
  frozen() { return running&&!!UI.open&&$('#say').hidden&&!Cer.on; },
  snap() { const g=ren.domElement, f=$('#frz'); if (f.width!==g.width||f.height!==g.height) { f.width=g.width; f.height=g.height; } f.getContext('2d').drawImage(g,0,0); f.hidden=false; this.fz=1; },
  thaw() { if (this.fz) { this.fz=0; $('#frz').hidden=true; } },
};
for (const t of ['pointerdown','pointermove','keydown','wheel']) addEventListener(t,()=>Pw.at=performance.now(),{passive:true,capture:true});
let last=0, slow=0, frames=0, sv=0, hero=null, sel='savasci';
function step(dt) {
  tm+=dt; if (Du.on) { Du.tick(dt); updFx(dt); return; } updPlayer(dt); for (let i=E.length-1;i>=0;i--) { updEnemy(E[i],dt); if (E[i]&&E[i].gone&&!E[i].m) E.splice(i,1); } updShots(dt); updPets(dt); updComp(dt); Cr.tick(dt); Ar.tick(dt); Dg.tick(dt); Tw.tick(dt); updFx(dt);
  for (let i=boxes.length-1;i>=0;i--) { const b=boxes[i]; b.l-=dt; const a=Math.min(1,(tm-b.t0)*2.5); b.g.scale.setScalar(.3+.7*a); b.g.position.y=groundY(b.x,b.z)+Math.sin(a*Math.PI)*2; if (b.l<0) rmBox(b); }
  const r=regionAt(P.x,P.z); if (r!==reg&&(tm-(reg_t||0)>1.2)) { reg_t=tm; reg=r; if (r) { const nw=!S.seen.includes(r.id); if (nw) S.seen.push(r.id); UI.zone(r.n,nw?r.intro:''); } else if (!inAr(P.x)) UI.zone('Son Kapı Köyü'); UI.trk(); }
  if ((sv+=dt)>8) { sv=0; save(); }
}
let reg_t=0;
function loop(now) {
  requestAnimationFrame(loop); const lim=1000/Pw.fps(now); if (now-last<lim-5) return; if (actx&&actx.state==='running'&&now-sndAt>8000) { slept=1; actx.suspend().catch(()=>{}); }
  if (Pw.frozen()&&Pw.fz) { last=now; if (UI.open==='bag'||UI.open==='cmp') { const c=$('#fig'); if (c) Fig.draw(c,now/1000); } Th.tick(now/1000); return; }
  const dt=Math.min(.05,(now-last)/1000||0), raw=now-last; last=now;
  if (running) { if (Cer.on) Cer.frame(dt); else if (!UI.busy()) step(dt); UI.frame(dt); World.update(dt,now/1000,P,Pl.r||reg);
    if (!document.hidden&&raw<400) { frames++; if (raw>42) slow++; if (frames>150) { if (slow>90) { if (opt.sh) setShadows(false); else if (World.gr.instanceMatrix.count>900) { World.gr.instanceMatrix.count=900; World.gp.x=1e9; } else if ((opt.pr||2)>1) { opt.pr=Math.max(1,(opt.pr||2)-.5); resize(); } } frames=slow=0; } }
  } else if (hero) { const t=now/1000, por=cam.aspect<1; animate(hero,t,0,0); hero.rotation.y=.35+Math.sin(t*.5)*.25; const hz=17; cam.position.set(por?0:-2.9,2.6,hz+(por?8:5.6)); cam.lookAt(por?0:-2.9,por?.6:1.5,hz-1); World.update(dt,t,{x:0,y:0,z:14},null); }
  if (running) Dy.tick(now); if (running&&(UI.open==='bag'||UI.open==='cmp')) { const c=$('#fig'); if (c) Fig.draw(c,now/1000); }
  if (running) Th.tick(now/1000);
  if (lim>30||(Pw.n^=1)) ren.shadowMap.needsUpdate=true; // gölge haritası saniyede 30 kez
  ren.render(scene,cam); if (Pw.frozen()) Pw.snap(); else Pw.thaw();
}
function showHero() { if (hero) scene.remove(hero); hero=makeHero(sel,{rar:3,up:8,el:{savasci:'ates',okcu:'cimen',makina:'su',buyucu:'psisik',ninja:'karanlik'}[sel]},0,{h:2,a:2,p:3,e:2,f:2,l:2,m:2}); hero.position.set(0,groundY(0,17),17); scene.add(hero); }
function start(s) {
  S=s; migrate(S); Dy.roll(); S.metg=S.metg||[]; if (!S.gid) S.gid=Math.random().toString(36).slice(2); scene.remove(hero); hero=null; $('#title').hidden=true; $('#hud').hidden=false; running=true; if (!P) { initPlayer(); spawnAll(); spawnRivals(); if (S.pet) setPet(S.pet); Cr.start(); } camYaw=Math.PI; refreshShards(); UI.hud(); UI.zone('Son Kapı Köyü'); if (cloud&&(!cloudData||cloudData.gid===S.gid||S.fresh)) cloudOk=true; delete S.fresh; save(); if (!S.born) Cer.begin(); if (S.told5&&!S.told4&&!S.told) { delete S.told5; later(1,()=>UI.say('Yaratıklar uyandı',['Bölgelerde başında ünlem olan 300 çeşit yaratık dolaşıyor. Zayıflat, kapsül at, yanına al.','İlk yaratığını köydeki Kapsülcü Defne verir. Dört yaratık taşırsın, biri yanında dövüşür. Seviye atladıkça evrim geçirirler.','Hepsinin bilgisi sağdaki defterde.'],()=>UI.hud())); } if (S.told8&&!S.told7&&!S.told6&&!S.told5&&!S.told4&&!S.told) { delete S.told8; later(1,()=>UI.say('Dünya büyüdü',['Her bölgenin geçidinde bir yaratık ustası bekliyor. Dört kişilik ekibinle karşısına çık. On üçünü de yenersen Meydancı Tomris turnuvayı açar.','Her bölgede bir zindan ağzı var. Üç kat inersin, dördüncü katta baş yaratık bekler. Yadigârlar yalnızca orada düşer.','Ayaz Doruk, Düş Bahçesi ve Evren Yuvası’nda üç yeni köy kuruldu. Yolunu haritadan bulabilirsin.','Solda her gün yenilenen üç günlük görev var. Üçü bitince sandık açılır.','Büyük yaratıklarına binebilirsin: ekibin altındaki Bin tuşu. Çok seyrek de olsa parlak yaratıklar çıkar, gözünü aç.'],()=>UI.hud())); } if (S.told7&&!S.told6&&!S.told5&&!S.told4&&!S.told) { delete S.told7; later(1,()=>UI.say('Bilgisayar',['Ekipte dört yaratık olur. Beşinci ve sonrakiler bilgisayara kaydedilir: 30 oda, her odada 30 yer.','Köyde ve her bölgenin geçidinde bir bilgisayar var. Haritada mavi kareyle görünür. Ekibini orada değiştirir, itemlerini de oraya koyarsın.','Can iksirleri dört boy oldu: küçük, orta, büyük, devasa. Tüccar Ayla satıyor. Elindeki iksirler büyük boya çevrildi.','Yakalanabilen yaratıklar artık sen saldırmadıkça sana dokunmaz. Bitkin düşene kapsül at, yakala; ya da yeniden vur, yen. Yenilen deneyim, altın ve item bırakır.'],()=>UI.hud())); } if (S.told6&&!S.told5&&!S.told4&&!S.told) { delete S.told6; later(1,()=>UI.say('Dünya sertleşti',['Seviye sınırı 99 oldu, seviye atlamak artık daha uzun sürüyor. Yaratıklar ve kan taşıyan rakipler daha dayanıklı, daha sert vuruyor.','Efsanevi item şansı %5, Ölümsüz %1. Nadir ve Destansı daha sık düşüyor.','Ekranın solunda görevine kaç adım kaldığı yazıyor.'],()=>UI.hud())); } if (S.told4) { delete S.told4; delete S.told; later(1,()=>UI.say('Yeni item düzeni',['Artık her itemin bir sınıfı var. Her sınıfın 30 özel itemi ve 10 takımı bulunur, takımlar 3 parçadır. Elindeki itemler şu anki sınıfına yazıldı.','Takım bonusunu yalnızca Efsanevi ve Ölümsüz itemler verir.','Basma tutmazsa item yok olur. Koruma tılsımı bunu bir kez önler, köydeki Pazarcı Zehra satar. Zehra çantandaki itemleri de alır.','Efsanevi bir silah bulunca Meydancı Tomris ile konuş. Kan Meydanı açıldı.'],()=>UI.hud())); } if (S.told) { delete S.told; later(1,()=>UI.say('Yeni yetenek ağacı',['Ağaç baştan kuruldu: her sınıfın 5 kolu, 50 yeteneği var. Bütün puanların geri verildi, artık seviye başına 2 puan alıyorsun.','Çantaya dokuz yeni yuva geldi. Eski itemlerin yerinde.','Köyde artık görevler var. Başında sarı ünlem olanlarla konuş. Korkut’un örsünde kağıtla + basılıyor.'],()=>UI.show('tree'))); }
}
function titleMenu(mode) {
  const tb=$('#tb'); $('#ts').textContent='Köy seni karga kanı sanıyor. Sütun ne gördüğünü biliyor.';
  if (found&&mode!=='new') { sel=found.cls; showHero(); tb.innerHTML=`<p>${CLS[found.cls].n}, seviye ${found.L}. ${found.shards.length} / 13 mühür.</p><div class="row"><button class="btn go" data-t="go">Devam et</button><button class="btn" data-t="new">Yeni oyun</button><button class="btn" data-t="code">Kayıt kodu gir</button></div>`; }
  else { showHero(); tb.innerHTML=`<div class="cl">${CORD.map(c=>`<button data-c="${c}" class="${c===sel?'on':''}" style="--k:${CLS[c].c};background-color:${c===sel?CLS[c].c:'#0e2b2bdd'}">${icon(CLS[c].ic,28)}${CLS[c].n}</button>`).join('')}</div><p>${CLS[sel].d} Diğer sınıfları oyunda açabilirsin.${found?' Yeni oyun eski kaydının üstüne yazar.':''}</p><div class="row"><button class="btn go" data-t="start">${CLS[sel].n} olarak başla</button>${found?'<button class="btn" data-t="back">Geri</button>':'<button class="btn" data-t="code">Kayıt kodu gir</button>'}</div>`; }
  tb.onclick=e=>{ const b=e.target.closest('button'); if (!b) return; audio(); const d=b.dataset; if (d.c) { sel=d.c; titleMenu('new'); } else if (d.t==='go') start(found); else if (d.t==='new') titleMenu('new'); else if (d.t==='code') { tb.innerHTML=`<label for="kc">Kayıt kodunu yapıştır${found?'. Bu cihazdaki kaydın yerine geçer':''}</label><textarea id="kc" rows="3" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p id="ke" role="alert"></p><div class="row"><button class="btn go" data-t="load">Kaydı yükle</button><button class="btn" data-t="back">Geri</button></div>`; } else if (d.t==='load') readCode($('#kc').value).then(s=>{ s.ts=Date.now(); found=s; try { localStorage.setItem(KEY,JSON.stringify(s)); } catch {} titleMenu(); }).catch(()=>{ $('#ke').textContent='Kod okunamadı. Tamamını kopyaladığından emin ol.'; }); else if (d.t==='back') titleMenu(); else if (d.t==='start') { const s=newSave(sel); s.fresh=1; start(s); } };
}
async function boot(d) {
  await new Promise(r=>setTimeout(r,30));
  try { ren=new T.WebGLRenderer({canvas:$('#gl'),antialias:true,powerPreference:'high-performance'}); } catch { $('#ts').textContent='Bu tarayıcıda WebGL kapalı, oyun açılamıyor.'; return; }
  try { await loadArt(k=>{ $('#ts').textContent='Dünya yükleniyor, %'+Math.round(k*100); $('#ldb').style.width=k*100+'%'; }); } catch(e) { console.warn(e); $('#ts').textContent='Modeller inmedi. Bağlantını kontrol edip sayfayı yenile.'; return; } $('#ld').hidden=true;
  ren.shadowMap.enabled=opt.sh; ren.shadowMap.type=T.PCFSoftShadowMap; ren.shadowMap.autoUpdate=false; ren.toneMapping=T.ACESFilmicToneMapping; ren.toneMappingExposure=1.12; scene=new T.Scene(); cam=new T.PerspectiveCamera(52,1,.2,260); World.build(scene); World.env(ren); Ar.build(); World.sun.castShadow=opt.sh;
  pim=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),280); pim.frustumCulled=false; pim.count=0; pim.setColorAt(0,C('#fff')); scene.add(pim);
  UI.init(); bindInput(); resize(); showHero(); requestAnimationFrame(loop);
  if (d&&d.s) { findCloud().catch(()=>{}); return start(d.s); }
  $('#ts').textContent='Kaydın aranıyor…'; await Promise.race([findCloud().catch(()=>{}),new Promise(r=>setTimeout(r,7000))]); if (!running) titleMenu();
}
{ const h=window.claude&&claude.hot; h&&h.snapshot&&h.snapshot(()=>running?{s:(save(),S)}:{}); h&&h.ready?h.ready(boot):boot((h&&h.data)||{}); }
