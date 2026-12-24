// Basma kağıtları, sihirli örs, ganimet tabloları ve köy görevleri.
Object.assign(IC,{scroll:'M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7M9 9h5M9 13h5',dust:'M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6zM18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z',quest:'M12 4v9M12 18v.5'});
const MT={
  k1:{n:'Düşük basma kağıdı',ic:'scroll',rar:0,c:90,d:'Rank 1-3 itemlere + basar.'}, k2:{n:'Orta basma kağıdı',ic:'scroll',rar:1,c:450,d:'Rank 4-6 itemlere + basar.'}, k3:{n:'Yüksek basma kağıdı',ic:'scroll',rar:2,c:1900,d:'Rank 7-10 itemlere + basar.'},
  kut:{n:'Koruma tılsımı',ic:'shield',rar:3,d:'Basarken örse konur. Basma tutmazsa item yok olmaz, seviyesi de düşmez. Tek kullanımlık, tutsa da harcanır.'}, toz:{n:'Umay tozu',ic:'dust',rar:3,d:'Örse eklenir, tutma şansını 10 puan artırır.'},
};
const grade=rk=>rk<=3?'k1':rk<=6?'k2':'k3', mat=(id,q=1)=>({t:'x',id,q,rar:MT[id].rar,el:id==='toz'?'psisik':'isik',rk:1,up:0,af:[]}), addMt=(id,q=1)=>{ S.mt[id]=(S.mt[id]||0)+q; };
// ---- Basma ----
const UPR=[100,100,100,85,70,55,40,28,18,10];
const upChance=(it,dust)=>Math.min(100,UPR[it.up]+(dust?10:0)), upCost=it=>Math.round(16*Math.pow(1.26,it.rk)*(1+it.up*.7)*[1,1.3,1.7,2.4,3.4][it.rar]);
const baseWeapon=c=>({t:'w',cls:c,rk:1,rar:0,el:S.el||'cimen',up:0,af:[],n:'Eski '+CLS[c].w});
function upgrade(it,holy,dust) { // 'ok' | 'safe' | 'burn'
  const id=grade(it.rk); if (it.up>=10||!(S.mt[id]>0)||(holy&&!(S.mt.kut>0))||S.gold<upCost(it)||(dust&&!(S.mt.toz>0))) return null;
  S.mt[id]--; if (holy) S.mt.kut--; if (dust) S.mt.toz--; S.gold-=upCost(it); let r='ok';
  Dy.ev('bas'); if (Math.random()*100<upChance(it,dust)) it.up++; else if (holy) r='safe';
  else { r='burn'; const i=S.bag.indexOf(it); if (i>=0) S.bag.splice(i,1); else for (const c of CORD) if (S.weap[c]===it) S.weap[c]=baseWeapon(c); for (const k in S.eq) if (S.eq[k]===it) delete S.eq[k]; }
  recalc(); setHero(); save(); return r;
}
// ---- Ganimet: her yaratığın sık düşürdüğü bir parça vardır ----
const FAVS='ahelfpmyw', favOf=n=>FAVS[[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%9], fav=e=>favOf(e.n), favName=n=>{ const k=favOf(n); return k==='w'?'Silah':ITN[k]; };
const MR={kg:.16,kut:.005,toz:.02};
function matDrop(e) { const o=[], g=grade(e.rk); if (e.boss) { o.push(mat(g,2+(Math.random()*2|0))); if (Math.random()<(e.boss===3?.25:.12)) o.push(mat('kut')); if (Math.random()<.35) o.push(mat('toz')); } else { if (Math.random()<MR.kg) o.push(mat(g)); if (Math.random()<MR.kut) o.push(mat('kut')); if (Math.random()<MR.toz) o.push(mat('toz')); } return o; }

// ---- Görevler ----
const PARTN={slime:'özü',quad:'postu',spider:'ağ bezi',serpent:'dişi',golem:'taş yüreği',bird:'kanadı',ghost:'külü',human:'mührü',dragon:'pulu'};
const QT={ // alp: av, ayla: toplama, korkut: toplama, umay: büyük yaratık
  cimen:['Yapışkanlar yolun taşlarını yiyor. Köye varmadan durdur.','Kış geliyor, post lazım. Tilkiler ovanın kuzeyinde dolaşıyor.','Diken Böceği’nin bezi kına ip olur. Kopmaz.','Sarmaşık Ana mührün üstüne kök salmış. Kökü kes.'],
  su:['Kıyıdan köpük yürüyor. Balıkçılar ağ atamıyor.','Kıskaçların bezinden denizde çürümeyen halat örerim.','Kıyı yılanının dişi zıpkın ucu olur, bana getir.','Derin Şahmeran suyun altından adını söylüyor. Cevap verme, yen.'],
  toprak:['Kaya çocuklar kervan yolunu her gece kaydırıyor.','Kum akrebinin bezinden panzehir yapacağım.','Kaya koçunun postu körük için tam kalınlıkta.','Kanyon Dedesi kıpırdadıkça köyün kuyusu bulanıyor.'],
  hava:['Esinti kuşları gözcülerin çanını çalıyor.','Toz şeytanının külüyle ipeği parlatırım.','Atmaca kanadı oku düz uçurur.','Fırtına Tuğrul mührü yuvasına taşımış.'],
  ates:['Kor yapışkanları ormana iniyor. Yangın çıkmadan bitir.','Kül köpeğinin postu yanmaz. Fırıncılar iyi para veriyor.','Alev yarasasının kanadı ocağımı bir ay yakar.','Alaz Han seni bekliyor. Annen de o kapıdan geçmişti.'],
  zehir:['Balçık bataklıktan taşıyor, yol kapandı.','Ağulu örümceğin bezi pahalı. Eldivensiz tutma.','Engerek dişiyle hançere ağu verilir.','Ağu Hatun bir zamanlar bu köyün şifacısıydı.'],
  buz:['Kar kurtları vadiye indi. İki gözcü dönmedi.','Buz Kabuk’un yüreği yazın bile erimiyor. Üç müşterim var.','Ayaz baykuşunun kanadıyla çeliği soğuturum.','Ayaz Ata konuşulan her şeyi dondurup saklar. Annenin sesi de onda.'],
  celik:['Hurda tazılar kapıları kemiriyor.','Dişli örümceğin bezinden saat yayı çıkıyor.','Nöbetçi mührünün içinde ustaların çeliği var.','Demir Usta mührü bir makinanın kalbine takmış.'],
  hayalet:['Ağlayan sesler gözcüleri mezarlığa çekiyor.','Fener Taşıyan’ın mührünü alan karanlıkta yolunu bulurmuş.','Kemik kuzgun kanadı kılıca denge verir.','Unutulan’ın adını kimse bilmiyor. Seninkini biliyor.'],
  psisik:['Düş gözleri uyuyan çocukları izliyor.','Pembe kedinin postuna dokunan güzel rüya görür, derler.','Kelebek kanadının tozu metali tüy gibi yapar.','Düş Dokuyan rüyanı örüyor. Bitirmeden ipi kes.'],
  isik:['Kandil ruhları gözcülerin gözünü kör ediyor.','Güneş aslanının postu geceleri de sıcak.','Şafak okçusunun mührü altından ağır.','Gün Hatun mührü gözünün önünde tutuyor. Uzun bakma.'],
  karanlik:['Gölge kurtları ateşin yanına kadar geliyor.','Karabasan külü uykusuzluğa iyi gelir.','Gece Avcısı’nın mührünü getirirsen sana sakladığım işi yaparım.','Erlik’in Eli toprağın altından uzanıyor. Kes.'],
  ejder:['Yavru ejderler büyümeden önünü almalıyız.','Pul Şövalyesi’nin mührüne bir hazine öderler.','Kanatlı yılanın dişi, ustamın son bıçağının ağzı.','Bukrek uyanırsa on üçüncü mührü kimse kıramaz.'],
};
const QS={}, QNPC={alp:'Bekçi Alp',ayla:'Tüccar Ayla',korkut:'Demirci Korkut',umay:'Umay Nine'};
REG.forEach((r,ri)=>[['alp','kill',0,8],['ayla','get',1,6],['korkut','get',2,5],['umay','boss',2,1]].forEach(([npc,k,i,n],j)=>{
  const m=k==='boss'?r.boss[ri?2:1]:r.mob[i], bi=ri?2:1, rk=k==='boss'?Math.min(10,r.rk[2]+(bi===2?1:0)):r.rk[i], xp=Math.round(k==='boss'?mobStat(rk,20).xp*.6:mobStat(rk).xp*n*(k==='get'?2:1.4)), gold=Math.round(9*Math.pow(1.3,rk)*(k==='boss'?16:n*1.2));
  QS[r.id+j]={id:r.id+j,npc,k,r,i:k==='boss'?bi:i,n,rk,xp,gold,lv:Math.max(1,(r.rk[0]-1)*4+(j===3?2:1)),mob:m[0],what:k==='get'?m[0]+' '+PARTN[m[1]]:m[0],t:k==='kill'?m[0]+' avı':k==='get'?m[0]+' '+PARTN[m[1]]:'Mührün bekçisi: '+m[0],d:QT[r.id][j]};
}));
const QMAX=6, qOn=()=>Object.keys(S.q).map(k=>QS[k]), qDone=q=>(S.q[q.id]||0)>=q.n, again=q=>S.qd[q.id]>0;
const qGoal=q=>q.g?q.g:q.k==='kill'?`${q.n} ${q.mob} yen`:q.k==='get'?`${q.n} ${q.what} topla`:`${q.mob} yenilsin`;
const qRewards=q=>{ const a=again(q), k=a?.6:1; return {xp:Math.round(q.xp*k),gold:Math.round(q.gold*k),mt:a?[[grade(q.rk),1]]:{alp:[[grade(q.rk),2]],ayla:[[grade(q.rk),1],['toz',1]],korkut:[[grade(q.rk),3]],umay:[['kut',1]]}[q.npc]||q.mt||[[grade(q.rk),2]],pot:q.npc==='ayla'?3:q.pot||0,item:!a&&(q.npc==='korkut'?1:q.npc==='umay'?2:q.item||0)}; };
const qRewText=q=>{ const r=qRewards(q); return [`${nf(r.xp)} deneyim`,`${nf(r.gold)} altın`,...r.mt.map(([k,n])=>`${n} ${MT[k].n}`),...(r.pot?[r.pot+' '+POT[potTier(q.rk)].n.toLocaleLowerCase('tr')]:[]),...(r.item?['seçtiğin bir '+RAR[r.item].n+' veya daha iyi item']:[])].join(', '); };
const qOpen=npc=>Object.values(QS).filter(q=>q.npc===npc&&!(q.id in S.q)&&S.L>=q.lv&&!((q.k==='boss'||q.one)&&again(q))&&(!q.pre||S.qd[q.pre]>0));
const ROLEN={umay:'Hikâye',korkut:'Sihirli örs, + basar',ayla:'İksir, kağıt ve taş',alp:'Av görevleri',zehra:'Pazar: item al, sat',bora:'PvP arenası'};
const npcTag=id=>{ if (id.startsWith('u_')) return S.du.m.includes(id.slice(2))?['Usta, yenildi','']:['! Yaratık ustası','#ff9d2e']; if (id==='defne') return S.cr&&S.cr.st?['Kapsül satar','']:['! İlk yaratığın burada','#ffd23f']; if (qOn().some(q=>q.npc===id&&qDone(q))) return ['? Ödülün hazır','#ffd23f']; if (qOpen(id).some(q=>!again(q))) return ['! Görev var','#ffd23f']; return [ROLEN[id],'']; };
const questFor=e=>!e.rv&&e.r&&qOn().some(q=>!qDone(q)&&q.r===e.r&&(q.k==='boss'?e.boss===q.i+1:!e.boss&&e.i===q.i&&e.n===q.mob));
function questKill(e) { if (e.rv||!e.r||(e.dg&&e.boss)) return; for (const q of qOn()) { if (qDone(q)||q.r!==e.r||(q.k==='boss'?e.boss!==q.i+1:e.boss||e.n!==q.mob)) continue; if (q.k==='get'&&Math.random()>.7) continue; const n=++S.q[q.id]; if (q.k==='get') floatTxt(P.x,P.y+3.4,P.z,'+1 '+q.what,'#ffd23f'); if (n>=q.n) { toast('Görev tamam. '+QNPC[q.npc]+' seni bekliyor.'); snd('rare'); } } UI.trk(); }
const questTrack=()=>{ const l=qOn(); if (!l.length) return S.L<3&&S.born&&!S.fin?'Köydeki Bekçi Alp ile konuş, ilk görevini al.':''; const s=l.sort((a,b)=>(b.r===reg)-(a.r===reg)||qDone(b)-qDone(a)).slice(0,3); return s.map(q=>`<span class="${qDone(q)?'ok':''}">${qDone(q)?QNPC[q.npc]+': ödülünü al':`${esc(q.what)} ${S.q[q.id]}/${q.n}`}</span>`).join('')+(l.length>3?`<span>+${l.length-3} görev</span>`:''); };
// İzlenen görevin, görev yoksa hikâyenin gidilecek yeri
function goalOf() {
  const l=qOn(), npc=(id,t,w)=>{ const n=World.npcs.find(n=>n.id===id); return {x:n.x,z:n.z,n,t,w}; };
  if (Pc.go) { if (dist(Pc.go,P)<4) Pc.go=null; else return {x:Pc.go.x,z:Pc.go.z,t:'Bilgisayar',w:Pc.go.n==='Köy'?'Köyde':TOWN.some(t=>t.n===Pc.go.n)?Pc.go.n+' içinde':Pc.go.n+' geçidinin yanında'}; }
  if (!l.length&&S.L<3&&S.born&&!S.fin) return npc('alp','İlk görevini al','Bekçi Alp köyde bekliyor');
  const q=l.find(q=>q.id===S.qt)||[...l].sort((a,b)=>(b.r===reg)-(a.r===reg))[0];
  if (q) { if (qDone(q)) return {...npc(q.npc,q.t,`Bitti, ödülünü ${QNPC[q.npc]} verecek`),q}; const w=`${q.what} ${S.q[q.id]||0}/${q.n}, ${q.r.n}`; if (q.at) return {...q.at(),q,t:q.t,w}; if (q.k==='boss') return {...bossAt[q.r.i][q.i],q,t:q.t,w}; const m=E.filter(e=>!e.boss&&!e.rv&&!e.add&&!e.wc&&e.r===q.r&&e.n===q.mob), b=m.filter(e=>!e.dead).sort((a,b)=>dist(a,P)-dist(b,P))[0]||m[0]; return b?{x:b.x,z:b.z,q,t:q.t,w,l:m.map(e=>({x:e.hx,z:e.hz}))}:null; }
  if (S.fin) return null; if (S.shards.length===13) return S.gods.length<4?null:S.met<3?npc('umay','Umay Nine’ye dön','Köyde bekliyor'):{x:0,z:0,t:'Elini sütuna koy','w':'Köyün ortasındaki sütun'};
  const r=reg&&!S.shards.includes(reg.id)?reg:REG.find(r=>!S.shards.includes(r.id)), i=[0,1,2].find(i=>!S.boss[r.id+i])??2; return {...bossAt[r.i][i],t:r.n+' mührü',w:`Sıradaki büyük yaratık: ${r.boss[i][0]}`};
}
// Ekrandaki "kaç adım kaldı" satırı ve hedefin üstündeki işaret
const Way={t:0,g:null,
  tick(dt) { if ((this.t-=dt)<0) { this.t=.25; this.g=Ar.on||Du.on||P.dead||!S.born?null:Dg.on?Dg.goal():goalOf(); const e=$('#way'), g=this.g; let h=''; if (g) { const d=Math.round(dist(g,P)); h=d<8?`Vardın: ${esc(g.t)}`:`<i></i><b>${d} adım</b> ${esc(g.t)}`; } if (e._h!==h) { e._h=h; e.innerHTML=h; e.hidden=!h; } }
    const m=$('#wpin'), g=this.g; if (!g) { m.hidden=true; return; } const d=dist(g,P), i=$('#way i'); if (i) { const a=Math.round((Math.atan2(g.x-P.x,g.z-P.z)-camYaw)*-57.3); if (i._a!==a) { i._a=a; i.style.transform=`rotate(${a}deg)`; } }
    const p=d>10&&prj(g.x,groundY(g.x,g.z)+4.6,g.z); if (!p||p[0]<30||p[0]>innerWidth-85||p[1]>innerHeight*.7) { m.hidden=true; return; } m.hidden=false; p[1]=Math.max(p[1],innerWidth<innerHeight?250:150); const s=Math.round(d)+' adım', f=`translate(${p[0]|0}px,${p[1]|0}px)`; if (m._s!==s) { m._s=s; m.firstChild.textContent=s; } if (m._f!==f) { m._f=f; m.style.transform=f; } },
};
function questDir() { const l=qOn(); if (!l.length) return S.L<3&&S.born?World.npcs.find(n=>n.id==='alp'):null; const q=l.find(q=>q.id===S.qt)||l.sort((a,b)=>(b.r===reg)-(a.r===reg))[0]; if (qDone(q)) { const n=World.npcs.find(n=>n.id===q.npc); return dist(n,P)>8?n:null; } if (q.at) { const b=q.at(); return dist(b,P)>14?b:null; } if (q.k==='boss') { const b=bossAt[q.r.i][q.i]; return dist(b,P)>14?b:null; } let b=null,bd=1e9; for (const e of E) if (!e.dead&&!e.boss&&!e.rv&&!e.add&&e.r===q.r&&e.n===q.mob) { const d=dist(e,P); if (d<bd) { bd=d; b=e; } } return b&&bd>12?b:null; }
function questTurn(q,done) {
  const r=qRewards(q); delete S.q[q.id]; if (S.qt===q.id) delete S.qt; S.qd[q.id]=(S.qd[q.id]||0)+1; S.gold+=r.gold; for (const [k,n] of r.mt) addMt(k,n); if (r.pot) addPot(potTier(q.rk),r.pot); gainXp(r.xp); snd('level'); toast(`+${nf(r.xp)} deneyim, +${nf(r.gold)} altın`);
  const end=()=>{ recalc(); setHero(); save(); UI.hud(); done(); }; if (!r.item) return end();
  const el=S.el||q.r.id, opts=['w','a','mhelfpy'[Math.random()*7|0]].map(t=>{ let it; do it=rollItem(q.rk,true,el,t,null,S.cls); while (it.rar<r.item); return it; });
  UI.close(); UI.choose('Ödülünü seç',QNPC[q.npc]+' üç parça çıkardı. Biri senin.',opts.map(it=>({n:itemName(it),d:`${RAR[it.rar].n}, rank ${it.rk}. `+[itemPow(it)?(it.t==='w'?'Hasar ':'Can ')+Math.round(itemPow(it)):'',...itemMain(it).map(([k,v])=>`${STAT[k]} +%${nf(v)}`),...it.af.map(([k,v])=>`${STAT[k]} +%${v}`)].filter(Boolean).join(', '),ic:itemIcon(it),c:RAR[it.rar].c,f(){ const w=wornFor(it); if (!w||score(it)>score(w)) { wear(it); if (w) S.bag.length<BAG?S.bag.push(w):dropBox(P.x,P.z,[w],0); toast(itemName(it)+' kuşanıldı'); } else if (S.bag.length<BAG) S.bag.push(it); else dropBox(P.x,P.z,[it],0); end(); }})));
}
const qCard=(q,btn)=>{ const on=q.id in S.q, n=S.q[q.id]||0; return `<div class="qc ${on&&qDone(q)?'ok':''}" ${on?`data-go="${q.id}"`:''} style="--q:${EL[q.r.id].c}"><div><h4>${esc(q.t)}</h4><p>${esc(q.d)}</p><p class="goal">${esc(qGoal(q))}${on?` <b>${n} / ${q.n}</b>`:''}, ${q.r.n}, rank ${q.rk}</p>${on?`<u><i style="width:${n/q.n*100}%"></i></u>`:''}<p class="rew">${qRewText(q)}</p></div><div class="qb">${btn}</div></div>`; };
// Sınıf item kitabı: on takım, üçer parça. Dolu işaret en az Efsanevi olarak sende demek.
const setBook=c=>{ const own=new Set([...(c===S.cls?SLOT.map(([k])=>getEq(k)):[S.weap[c],...Object.values(S.eqs[c]||{})]),...S.bag].filter(i=>i&&i.cls===c&&setOf(i)).map(i=>setOf(i)+pieceOf(i)));
  return `<div class="chips">${CORD.map(k=>`<button class="btn ${k===c?'sun':''}" data-sc="${k}">${CLS[k].n}</button>`).join('')}</div><p>Her sınıfın kendine özel 30 itemi var: 10 takım, üçer parça. Üstüne aynı anda 3 tam takım sığar. Bir sınıfın itemini başka sınıf takamaz. Bonusları yalnızca Efsanevi ve Ölümsüz parçalar açar.</p>`+[...Array(10).keys()].map(l=>{ const id=c+l, rg=REG.filter(r=>regSets(r.i).includes(l)).map(r=>r.n).join(', '); return setCard(id,c===S.cls?D.sets[id]||0:0)+`<p class="pcs">${SPC(l).map(p=>`<span class="${own.has(id+p)?'on':''}">${pieceName(c,l,p)}</span>`).join('')}</p><p class="rg">Sık düştüğü yerler: ${rg}.</p>`; }).join(''); };
Object.assign(UI,{
  p_npc(n) {
    const act=qOn().filter(q=>q.npc===n.id).sort((a,b)=>qDone(b)-qDone(a)), all=qOpen(n.id).sort((a,b)=>again(a)-again(b)||b.lv-a.lv), nw=all.filter(q=>!again(q)), rp=all.filter(again), full=qOn().length>=QMAX, nx=Object.values(QS).filter(q=>q.npc===n.id&&S.L<q.lv).sort((a,b)=>a.lv-b.lv)[0];
    $('#pb').innerHTML=`${{korkut:'<button class="btn sun big" data-go="forge">Sihirli örsü aç, + bas</button>',ayla:'<button class="btn sun big" data-go="shop">Dükkânı aç</button>',umay:'<button class="btn big" data-go="talk">Hikâyeyi sor</button>',alp:''}[n.id]??Tw.btns(n)}
     ${act.length?'<h3>Aldığın görevler</h3>'+act.map(q=>qCard(q,qDone(q)?`<button class="btn go" data-turn="${q.id}">Ödülü al</button>`:`<button class="btn" data-drop="${q.id}">Bırak</button>`)).join(''):''}
     <h3>Yeni görevler</h3>${nw.length?nw.map(q=>qCard(q,`<button class="btn go" data-take="${q.id}" ${full?'disabled':''}>Al</button>`)).join(''):`<p>${nx?`Sıradaki görev seviye ${nx.lv} olunca açılır.`:'Şimdilik yeni iş yok.'}</p>`}${full?`<p>Aynı anda en fazla ${QMAX} görev taşıyabilirsin.</p>`:''}
     ${rp.length?'<h3>Tekrar edilebilir</h3>'+rp.map(q=>qCard(q,`<button class="btn" data-take="${q.id}" ${full?'disabled':''}>Yine al</button>`)).join(''):''}`;
    $('#pb').onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset; if (d.go==='talk') { this.close(); return this.say(n.n,n.talk||[TALK.mid[S.kills%3]]); } if (d.go) return this.show(d.go,n);
      if (d.take) { S.q[d.take]=0; S.qt=d.take; snd('take'); toast(qGoal(QS[d.take])); } else if (d.drop) delete S.q[d.drop]; else if (d.turn) return questTurn(QS[d.turn],()=>{ const e=QS[d.turn].e; if (e&&S.qd[d.turn]===1) { this.close(); this.say(n.n,e,()=>this.npc(n)); } else if (this.open) this.p_npc(n); }); this.p_npc(n); this.trk(); };
  },
  p_q() {
    const tab=this.qtab||'q', l=qOn(); if (tab==='y') return Dy.panel(); let h=`<div class="tabs">${[['q','Görevlerim'],['y','Günlük'],['d','Ganimet'],['s','Takımlar']].map(([k,v])=>`<button class="btn ${k===tab?'go':''}" data-tab="${k}">${v}</button>`).join('')}</div>`;
    if (tab==='q') h+=l.length?`<p>Göreve dokun, gideceğin yer haritada açılsın. Küçük haritadaki sarı ok da o görevi gösterir.</p>`+l.map(q=>qCard(q,`<button class="btn ${S.qt===q.id?'sun':'go'}" data-tr="${q.id}">Haritada göster</button><button class="btn" data-drop="${q.id}">Bırak</button>`)).join(''):'<p>Üzerinde görev yok. Köydeki Bekçi Alp, Tüccar Ayla, Demirci Korkut ve Umay Nine görev verir. Başlarında sarı ünlem olur.</p>';
    else if (tab==='s') h+=setBook(this.sc||S.cls);
    else { const r=REG.find(x=>x.id===this.qr)||reg||REG[0]; h+=`<div class="chips">${REG.map(x=>`<button class="btn ${x===r?'sun':''}" data-r="${x.id}">${x.n}</button>`).join('')}</div><p>Her yaratık her itemi düşürebilir, ama düşen parçaların %40’ı kendi listesindeki parçadır. Bu bölgede en sık bu takımların parçaları düşer. Düşenlerin dörtte biri başka sınıflara aittir.</p>${regSets(r.i).map(l=>setCard(S.cls+l,D.sets[S.cls+l]||0)).join('')}${[...r.mob.map((m,i)=>[m,r.rk[i],0]),...r.boss.map((m,i)=>[m,Math.min(10,r.rk[2]+(i===2?1:0)),i+1])].map(([m,rk,b])=>`<div class="qc" style="--q:${b?'#ff3d5e':EL[r.id].c}"><div><h4>${m[0]}</h4><p class="goal">${b?'Büyük yaratık, ':''}rank ${rk} ${CLS[m[2]].n}</p><p class="rew">Sık düşen: ${favName(m[0])}. ${MT[grade(rk)].n} ${b?'2-3 adet':'%'+MR.kg*100}, Koruma tılsımı %${nf(b?(b===3?25:12):MR.kut*100)}, Umay tozu %${b?35:MR.toz*100}. ${b?`Destansı %${RAR[2].bp}, Efsanevi %${RAR[3].bp}, Ölümsüz %${RAR[4].bp}`:`Destansı %${RAR[2].p}, Efsanevi %${RAR[3].p}, Ölümsüz %${RAR[4].p}`}.</p></div></div>`).join('')}`; }
    const pb=$('#pb'); pb.innerHTML=h; pb.onclick=e=>{ const b=e.target.closest('button'), go=e.target.closest('[data-go]'), id=b?b.dataset.tr:go&&go.dataset.go; if (id) { S.qt=id; this.trk(); return this.show('map',{goal:1}); } if (!b) return; const d=b.dataset; if (d.tab) this.qtab=d.tab; else if (d.sc) this.sc=d.sc; else if (d.r) this.qr=d.r; else if (d.drop) delete S.q[d.drop]; this.p_q(); this.trk(); };
  },
  p_forge() {
    const worn=SLOT.map(([k])=>getEq(k)).filter(Boolean), bag=S.bag.filter(it=>it.t!=='s'); let it=this.sel; if (!worn.includes(it)&&!bag.includes(it)) it=this.sel=null; const dust=this.fd&&S.mt.toz>0, holy=this.fh&&S.mt.kut>0&&it&&it.up<10&&upChance(it,dust)<100;
    let c='<p style="margin:0">Basmak istediğin itemi seç.</p>'; const R=this.fr;
    if (it) { const id=grade(it.rk), have=S.mt[id]||0, cost=upCost(it), ch=upChance(it,dust), nx={...it,up:it.up+1}, pw=itemPow(it), rows=[...(pw?[[it.t==='w'?'Hasar':'Can',Math.round(pw),Math.round(itemPow(nx))]]:[]),...itemMain(it).map(([k,v],i)=>[STAT[k],'%'+nf(v),'%'+nf((itemMain(nx)[i]||[0,0])[1])])];
      c=`<h4 style="color:${RAR[it.rar].c}">${esc(itemName(it))}${it.up?' +'+it.up:''}</h4><div>${RAR[it.rar].n}, rank ${it.rk}${worn.includes(it)?', üstünde':''}</div>`+(it.up>=10?'<p>Bu item en üst seviyede.</p>':`<table class="upt">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>→</td><td class="up">${r[2]}</td></tr>`).join('')}</table>
       <div class="odds"><u><i style="width:${ch}%"></i></u><b>+${it.up+1} tutma şansı %${ch}</b></div><p>${ch>=100?'Kesin tutar.':holy?'<b class="up">Tılsım koruyor: tutmazsa itemin sende, aynı seviyede kalır.</b>':'<b class="dn">Tutmazsa item yok olur, geri gelmez.</b>'}</p>
       <button class="btn go big" data-up="1" ${have&&S.gold>=cost?'':'disabled'}>${have?S.gold>=cost?`Bas, ${nf(cost)} altın`:`${nf(cost)} altın gerekiyor`:'Kağıdın yok'}</button>
       <div class="row"><button class="btn ${holy?'sun':''}" data-h="1" aria-pressed="${!!holy}" ${S.mt.kut&&ch<100?'':'disabled'}>${holy?'Tılsım örste':'Koruma tılsımı koy'} (${S.mt.kut||0})</button><button class="btn ${dust?'sun':''}" data-d="1" ${S.mt.toz?'':'disabled'}>Umay tozu +10 (${S.mt.toz||0})</button></div><p>Harcanacak: 1 ${MT[id].n} (${have} var)${holy?', 1 Koruma tılsımı':''}${dust?', 1 Umay tozu':''}.</p>`); }
    $('#pb').innerHTML=`<div class="bagw forge"><div><div class="card anv ${R?'r-'+R[0]:''}" id="anv">${R?`<div class="res">${R[1]}</div>`:''}${c}</div><p>${nf(S.gold)} altın. Kağıtlar yaratıklardan düşer, Tüccar Ayla da satar. Koruma tılsımını Pazarcı Zehra satar.</p></div><div><h3 style="margin-top:0">Üstündekiler</h3><div class="grid">${worn.map((q,i)=>this.tile(q,`data-w="${i}"`,q===it)).join('')}</div><h3>Çanta</h3><div class="grid">${bag.map((q,i)=>this.tile(q,`data-b="${i}"`,q===it)).join('')||'<p>Boş</p>'}</div></div></div>`; if (R) $('#pb').scrollTop=0; this.fr=null;
    $('#pb').onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled||this.fb) return; const d=b.dataset; if (d.w) this.sel=worn[d.w]; else if (d.b) this.sel=bag[d.b]; else if (d.h) this.fh=!holy; else if (d.d) this.fd=!this.fd;
      else if (d.up) { this.fb=1; $('#anv').classList.add('hit'); snd('boom'); setTimeout(()=>snd('crit'),330); setTimeout(()=>{ this.fb=0; const nm=itemName(it), r=upgrade(it,holy,dust); if (!r) return this.open==='forge'&&this.p_forge(); snd(r==='ok'?(it.up>=7?'rare':'level'):r==='burn'?'dead':'hurt'); this.fr=[r,r==='ok'?`Tuttu! ${esc(nm)} +${it.up}`:r==='safe'?`Tutmadı. Tılsım kırıldı, ${esc(nm)} +${it.up} sende kaldı`:`Tutmadı. ${esc(nm)} yok oldu`]; if (this.open==='forge') this.p_forge(); else toast(this.fr[1]); },950); return; }
      this.p_forge(); };
  },
});
