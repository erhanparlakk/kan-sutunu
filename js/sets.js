// Sınıf takımları: her sınıfın kendine özel 30 itemi, 10 takımı vardır; takım 3 parçadır.
// Takım bonusunu yalnızca Efsanevi ve Ölümsüz parçalar taşır, aynı parça iki kez sayılmaz. Üstteki 10 yuvaya 3 tam takım sığar.
const PIECE=['w','h','a','p','e','l','f','m','y0','y1'], SETN=[2,3], SPC=l=>[l,(l+3)%10,(l+7)%10].map(i=>PIECE[i]);
const lnOf=p=>{ const i=PIECE.indexOf(p); return [i,(i+7)%10,(i+3)%10]; }, regSets=ri=>[0,1,2].map(k=>(ri+k)%10); // bölgenin sık düşürdüğü üç takım
const lnFor=(p,ri)=>lnOf(p).find(l=>regSets(ri).includes(l))??lnOf(p)[ri%3];
const PNAME={
  savasci:['Kılıcı','Miğferi','Levha Zırhı','Sancak Pelerini','Demir Eldiveni','Savaş Kemeri','Zırhlı Çizmesi','Madalyonu','Yemin Yüzüğü','Güç Yüzüğü'],
  okcu:['Yayı','Kukuletası','Deri Yeleği','Av Pelerini','Kiriş Eldiveni','Okluk Kemeri','İz Çizmesi','Tüy Kolyesi','Nişan Yüzüğü','Rüzgâr Yüzüğü'],
  makina:['Topu','Vizörü','Çelik Gövdesi','Isı Pelerini','Piston Eldiveni','Güç Kemeri','Mıknatıs Botu','Çekirdek Kolyesi','Dişli Yüzüğü','Devre Yüzüğü'],
  buyucu:['Asası','Külahı','Cübbesi','Yıldız Pelerini','Rün Eldiveni','Tılsım Kuşağı','Sihir Çarığı','Muskası','Mühür Yüzüğü','Kehanet Yüzüğü'],
  ninja:['Hançeri','Maskesi','Gece Giysisi','Sis Pelerini','Pençe Eldiveni','Gizli Kuşağı','Sessiz Çizmesi','Zehir Kolyesi','Gölge Yüzüğü','Suikast Yüzüğü'],
};
const SETS={
  savasci0:{n:'Kağan',c:'#d8402c',w:'Saldırı',b:[{dmg:7},{dmg:9,tr:{on:'kill',ch:1,fx:'boom',v:1.2,icd:1}}]},
  savasci1:{n:'Dağbeyi',c:'#5f86a8',w:'Dayanıklılık',b:[{def:4},{hp:9,tr:{on:'hurt',ch:1,fx:'sh',v:12,icd:8}}]},
  savasci2:{n:'Kurtboğan',c:'#8d1f45',w:'Can çalma',b:[{leech:2.5},{as:6,tr:{on:'low',ch:1,fx:'heal',v:30,icd:30}}]},
  savasci3:{n:'Tulpar',c:'#c9d3da',w:'Hız',b:[{spd:6},{spd:6,tr:{on:'dodge',ch:1,fx:'buf',k:'dmg',v:24,dur:4}}]},
  savasci4:{n:'Alpagu',c:'#e08a2a',w:'Seri vuruş',b:[{as:7},{as:10,crit:4}]},
  savasci5:{n:'Taşyürek',c:'#8a7a64',w:'Can',b:[{hp:9},{hp:12,reg:.5}]},
  savasci6:{n:'Bozkurt',c:'#6c7f9c',w:'Kritik',b:[{crit:5},{cdmg:18,tr:{on:'crit',ch:0.45,fx:'shot',v:0.8}}]},
  savasci7:{n:'Börü',c:'#4a8f7c',w:'Savaş gücü',b:[{shp:8},{shp:10,aoe:8}]},
  savasci8:{n:'Kızılelma',c:'#f0c23a',w:'Yetenek',b:[{cdr:6},{shp:8,tr:{on:'cast',ch:1,fx:'bolt',v:0.9,icd:1}}]},
  savasci9:{n:'Demirpençe',c:'#b0502c',w:'Zırh',b:[{def:5},{def:6,dmg:6}]},
  okcu0:{n:'Alageyik',c:'#4fa05a',w:'Sağ kalma',b:[{hp:8},{spd:6,tr:{on:'dodge',ch:1,fx:'buf',k:'dmg',v:24,dur:4}}]},
  okcu1:{n:'Fırtına',c:'#38b3d6',w:'Seri atış',b:[{as:7},{as:7,tr:{on:'hit',ch:0.18,fx:'shot',v:0.9}}]},
  okcu2:{n:'Kızıl Şahin',c:'#e0562a',w:'Kritik',b:[{crit:5},{cdmg:18,tr:{on:'crit',ch:0.45,fx:'shot',v:0.9}}]},
  okcu3:{n:'Sarmaşık',c:'#7da82e',w:'Zehirli ok',b:[{dmg:6},{leech:2.5,tr:{on:'hit',ch:0.28,fx:'dot',v:0.4}}]},
  okcu4:{n:'Turna',c:'#e6dccb',w:'Çeviklik',b:[{spd:6},{spd:6,crit:5}]},
  okcu5:{n:'Keskin Göz',c:'#f0b62e',w:'Kritik hasarı',b:[{cdmg:14},{cdmg:20,dmg:6}]},
  okcu6:{n:'Orman Bekçisi',c:'#2f7a55',w:'Can yenileme',b:[{reg:.4},{hp:12,def:4}]},
  okcu7:{n:'Gökçe',c:'#6f8fe0',w:'Yetenek',b:[{shp:8},{shp:8,tr:{on:'cast',ch:1,fx:'bolt',v:0.9,icd:1}}]},
  okcu8:{n:'Ayaz',c:'#9fe2ff',w:'Yavaşlatma',b:[{cdr:5},{cdr:6,tr:{on:'hit',ch:0.22,fx:'slow',v:2}}]},
  okcu9:{n:'Av Ateşi',c:'#c93a5c',w:'Hasar',b:[{dmg:7},{dmg:8,tr:{on:'kill',ch:1,fx:'boom',v:1,icd:1}}]},
  makina0:{n:'Demirkalp',c:'#6f93a5',w:'Dayanıklılık',b:[{def:4},{hp:9,tr:{on:'hurt',ch:1,fx:'sh',v:12,icd:8}}]},
  makina1:{n:'Volkan',c:'#ee6a1e',w:'Patlama',b:[{aoe:8},{dmg:6,tr:{on:'hit',ch:0.14,fx:'boom',v:1}}]},
  makina2:{n:'Yıldırım',c:'#e2c62c',w:'Seri ateş',b:[{as:7},{as:7,tr:{on:'cast',ch:1,fx:'bolt',v:0.9,icd:1}}]},
  makina3:{n:'Taret Ustası',c:'#3f9f8f',w:'Taret gücü',b:[{sum:14},{sum:20,hp:6}]},
  makina4:{n:'Çarkıfelek',c:'#c98f4a',w:'Bekleme',b:[{cdr:6},{cdr:7,shp:7}]},
  makina5:{n:'Buharlı',c:'#b9c4c8',w:'Hız',b:[{spd:6},{as:8,spd:6}]},
  makina6:{n:'Çelik Yağmur',c:'#4d6fc4',w:'Mermi',b:[{dmg:6},{dmg:5,tr:{on:'hit',ch:0.18,fx:'shot',v:0.9}}]},
  makina7:{n:'Kor Çekirdek',c:'#e0413a',w:'Yetenek gücü',b:[{shp:8},{shp:9,aoe:8}]},
  makina8:{n:'Zırh Delen',c:'#8a6fb0',w:'Kritik',b:[{crit:5},{cdmg:24,crit:4}]},
  makina9:{n:'Onarım',c:'#5fc27a',w:'Onarım',b:[{reg:.4},{def:5,tr:{on:'low',ch:1,fx:'heal',v:30,icd:30}}]},
  buyucu0:{n:'Ayışığı',c:'#7f9cf0',w:'Can ve bekleme',b:[{cdr:6},{hp:9,tr:{on:'cast',ch:1,fx:'heal',v:4,icd:2}}]},
  buyucu1:{n:'Közgöz',c:'#de3f2b',w:'Ateş alanı',b:[{aoe:9},{shp:7,tr:{on:'kill',ch:1,fx:'boom',v:1.2,icd:1}}]},
  buyucu2:{n:'Düşbozan',c:'#b052e0',w:'Yetenek gücü',b:[{shp:8},{shp:8,tr:{on:'cast',ch:1,fx:'bolt',v:1,icd:1}}]},
  buyucu3:{n:'Buzul',c:'#8fd8f5',w:'Yavaşlatma',b:[{def:4},{aoe:9,tr:{on:'hit',ch:0.22,fx:'slow',v:2}}]},
  buyucu4:{n:'Yıldızname',c:'#f0d060',w:'Kritik',b:[{crit:5},{cdmg:22,shp:6}]},
  buyucu5:{n:'Ozan',c:'#d98a4a',w:'Hız',b:[{spd:6},{as:9,spd:6}]},
  buyucu6:{n:'Kara Kitap',c:'#5a4a86',w:'Can çalma',b:[{leech:2.5},{leech:2.5,dmg:8}]},
  buyucu7:{n:'Umay',c:'#48b89a',w:'Can',b:[{hp:9},{reg:.6,def:4}]},
  buyucu8:{n:'Çağıran',c:'#7a9a3a',w:'Çağrı',b:[{sum:14},{sum:18,cdr:6}]},
  buyucu9:{n:'Gökkuşağı',c:'#ef7fb4',w:'Hasar',b:[{dmg:7},{dmg:8,tr:{on:'kill',ch:1,fx:'cdr',v:1,icd:1}}]},
  ninja0:{n:'Karakuzgun',c:'#4d5690',w:'Kritik',b:[{crit:5},{cdmg:18,tr:{on:'crit',ch:0.45,fx:'shot',v:0.9}}]},
  ninja1:{n:'Engerek',c:'#6cab2c',w:'Zehir',b:[{dmg:6},{as:5,tr:{on:'hit',ch:0.28,fx:'dot',v:0.45}}]},
  ninja2:{n:'Alacakaranlık',c:'#a05cc0',w:'Bekleme',b:[{cdr:6},{spd:6,tr:{on:'kill',ch:1,fx:'cdr',v:1.3,icd:1}}]},
  ninja3:{n:'Sis Yürüyen',c:'#a9bcc4',w:'Kaçış',b:[{spd:6},{spd:6,tr:{on:'dodge',ch:1,fx:'buf',k:'dmg',v:24,dur:4}}]},
  ninja4:{n:'Kan Bıçağı',c:'#b81f35',w:'Can çalma',b:[{leech:2.5},{leech:3,as:6}]},
  ninja5:{n:'Sessiz Ölüm',c:'#38424c',w:'Kritik hasarı',b:[{cdmg:14},{cdmg:20,crit:4}]},
  ninja6:{n:'Yarasa',c:'#7c5a4a',w:'Sağ kalma',b:[{hp:8},{hp:6,tr:{on:'crit',ch:1,fx:'heal',v:3,icd:2}}]},
  ninja7:{n:'Akrep',c:'#d9a02e',w:'Seri vuruş',b:[{as:7},{as:7,tr:{on:'hit',ch:0.16,fx:'shot',v:0.8}}]},
  ninja8:{n:'Ay Tutulması',c:'#5f7fe0',w:'Yetenek gücü',b:[{shp:8},{shp:9,cdr:6}]},
  ninja9:{n:'Gölge Zırh',c:'#4f8a86',w:'Zırh',b:[{def:4},{def:5,tr:{on:'hurt',ch:1,fx:'sh',v:12,icd:8}}]},
};
for (const k in SETS) { SETS[k].cls=k.slice(0,-1); SETS[k].ln=+k.slice(-1); }
const pieceOf=it=>it.t==='y'?'y'+(it.v||0):it.t, pieceName=(c,ln,p)=>SETS[c+ln].n+' '+PNAME[c][PIECE.indexOf(p)];
const setOf=it=>it&&it.rar>=3&&it.cls&&it.ln!=null&&it.t!=='s'&&it.t!=='x'?it.cls+it.ln:null, setCol=id=>css3(shade(SETS[id].c,.4).convertLinearToSRGB());
const countSets=l=>{ const o={}, q=new Set(); for (const it of l) { const id=setOf(it); if (!id||q.has(id+pieceOf(it))) continue; q.add(id+pieceOf(it)); o[id]=(o[id]||0)+1; } return o; };
const setCount=()=>countSets(SLOT.map(([k])=>getEq(k)));
const setLv=n=>SETN.filter(k=>n>=k).length;
const setTxt=b=>[...Object.entries(b).filter(([k])=>k!=='tr').map(([k,v])=>`${TST[k]} +%${nf(v)}`),...(b.tr?[describe({tr:b.tr}).replace(/\.$/,'')]:[])].join(', ');
const setRows=(el,n)=>`<ul class="sets">${SETS[el].b.map((b,i)=>`<li class="${n>=SETN[i]?'on':''}"><b>${SETN[i]}</b>${setTxt(b)}</li>`).join('')}</ul>`;
const setCard=(el,n)=>`<div class="qc" style="--q:${SETS[el].c}"><div><h4>${SETS[el].n} takımı <small>${SETS[el].w}, ${n} / 3 parça</small></h4>${setRows(el,n)}</div></div>`;
const setNote=old=>{ for (const el in D.sets) { const a=setLv(old[el]||0), b=setLv(D.sets[el]); if (b>a) { toast(`${SETS[el].n} takımı: ${SETN[b-1]} parça bonusu açıldı`); snd('rare'); return; } } };

// ---- Kıyaslama: item gerçekten takılmış gibi bütün değerler yeniden hesaplanır ----
function tryOn(it,slot,f) { const k=slot||slotFor(it), w=k==='w', o=w?S.weap[S.cls]:S.eq[k], hp=P&&P.hp; if (w) S.weap[S.cls]=it; else S.eq[k]=it; recalc(); const r=f(); if (w) S.weap[S.cls]=o; else if (o) S.eq[k]=o; else delete S.eq[k]; recalc(); if (P) P.hp=hp; return r; }
const gearPow=()=>Math.sqrt(D.dmg*D.as*(1+D.crit*(D.cdm-1))*(1+.4*(D.shp-1)+.4*(1-D.cdr)+.2*(D.aoe-1)+.2*(D.sum-1)+1.5*D.leech)*D.max/(1-D.red)*(1+15*D.reg)*(1+.3*(D.sp/CLS[S.cls].sp-1)));
const snap=()=>({p:gearPow(),sets:{...D.sets},v:[['Hasar',D.dmg,0],['Can',D.max,0],['Kritik şansı',D.crit*100,1],['Kritik hasarı',D.cdm*100-100,1],['Saldırı hızı',D.as*100-100,1],['Hasar azaltma',D.red*100,1],['Bekleme azaltma',100-D.cdr*100,1],['Can çalma',D.leech*100,1],['Hareket hızı',D.b.spd,1],['Yetenek hasarı',D.shp*100-100,1],['Yetenek alanı',D.aoe*100-100,1],['Çağrılanların hasarı',D.sum*100-100,1],['Saniyede can yenileme',D.reg*100,1]]});
const usable=it=>it.t!=='s'&&it.t!=='x'&&it.cls===S.cls, slotsOf=it=>it.t==='y'?['y1','y2']:[it.t];
// Boş yuvaya öneri: önce giyilen takımı ilerleten parça, sonra başka takım parçası, sonra en güçlü item.
function fitFor(k) {
  const c=S.bag.filter(it=>usable(it)&&slotsOf(it).includes(k)).map(it=>{ const id=setOf(it), a=id&&D.sets[id]||0, b=id?tryOn(it,k,()=>D.sets[id]):0; return {it,id,n:b,t:id?(a&&b>a?2:1):0,p:tryOn(it,k,gearPow)}; });
  return c.sort((x,y)=>y.t-x.t||(x.t===2?y.n-x.n:0)||y.p-x.p);
}
// Çantadaki en kazançlı takas; set bonusları da hesaba girer.
function bestSwap(list=S.bag) { const p0=gearPow(); let r=null; for (const it of list) if (usable(it)) for (const k of slotsOf(it)) { const g=tryOn(it,k,gearPow)/p0; if (g>1.0005&&(!r||g>r.g)) r={it,k,g}; } return r; }
Object.assign(UI,{
  figBind() { const c=$('#fig'); if (!c) return; c.onpointerdown=e=>{ c.setPointerCapture(e.pointerId); c.px=e.clientX; }; c.onpointermove=e=>{ if (c.px!=null) { Fig.yaw+=(e.clientX-c.px)*.012; c.px=e.clientX; } }; c.onpointerup=c.onpointercancel=()=>{ c.px=null; }; Fig.draw(c,performance.now()/1000); },
  // a: {it: yeni item, vs: karşısındaki, box: yerdeki kutu}
  cmp(it,box) { const s=this.sel; this.show('cmp',{n:'Kıyasla',it,box,slot:slotFor(it),vs:wornFor(it)}); this.sel=s; },
  p_cmp(a) {
    const {it,box}=a, on=x=>SLOT.some(([k])=>getEq(k)===x), can=usable(it), all=[...new Set([...(it.t==='w'?[S.weap[it.cls]]:it.cls===S.cls?slotsOf(it).map(k=>S.eq[k]):[]),...S.bag,...(box?box.items:[])])].filter(x=>x&&x!==it&&x.t===it.t&&x.cls===it.cls);
    if (it.t==='y'&&a.vs&&on(a.vs)) a.slot=S.eq.y1===a.vs?'y1':'y2'; const vs=a.vs, slot=on(it)?SLOT.find(([k])=>getEq(k)===it)[0]:a.slot; let h='';
    const col=(x,t)=>`<div class="card"><small>${t}</small>${x?`<div class="ch">${this.tile(x,'tabindex="-1"')}</div>${this.info(x)}`:'<p>Bu yuva boş.</p>'}</div>`, tag=x=>on(x)?'Üstünde':box&&box.items.includes(x)?'Kutuda':'Çantada';
    if (can) { const none=()=>{ const k=slot, o=S.eq[k], hp=P.hp; delete S.eq[k]; recalc(); const r=snap(); if (o) S.eq[k]=o; recalc(); P.hp=hp; return r; }, A=vs?tryOn(vs,slot,snap):none(), B=tryOn(it,slot,snap), g=(B.p/A.p-1)*100, f=(v,q)=>q?'%'+nf(v):nf(Math.round(v));
      const rows=A.v.map(([n,v,q],i)=>[n,v,B.v[i][1],q]).filter(([,x,y,q],i)=>i<2||Math.abs(x-y)>.04), st=Object.keys({...A.sets,...B.sets}).filter(e=>(A.sets[e]||0)!==(B.sets[e]||0)&&Math.max(A.sets[e]||0,B.sets[e]||0)>1);
      h=`<div class="card"><h4>${Math.abs(g)<.05?'İkisi aynı güçte':`${esc(itemName(it))} seni %${nf(Math.abs(g))} ${g>0?'<span class="up">güçlendirir</span>':'<span class="dn">zayıflatır</span>'}`}</h4><table class="ct"><tr><th></th><th>${vs?'Karşıdaki':'Boşken'}</th><th>Bununla</th><th>Fark</th></tr>${rows.map(([n,x,y,q])=>{ const d=y-x, z=Math.abs(d)<(q?.05:.5); return `<tr><td>${n}</td><td>${f(x,q)}</td><td>${f(y,q)}</td><td class="${z?'':d>0?'up':'dn'}">${z?'aynı':(d>0?'+':'-')+f(Math.abs(d),q)}</td></tr>`; }).join('')}</table>
       ${st.map(e=>{ const x=A.sets[e]||0, y=B.sets[e]||0, lx=setLv(x), ly=setLv(y), c=lx===ly?'':SETS[e].b.slice(Math.min(lx,ly),Math.max(lx,ly)).map(setTxt).join('; '); return `<p><b style="color:${setCol(e)}">${SETS[e].n}</b> ${x} parçadan ${y} parçaya. ${c?`<span class="${ly>lx?'up':'dn'}">${ly>lx?'Açılan':'Kapanan'} bonus: ${c}.</span>`:'Bonus değişmez.'}</p>`; }).join('')}</div>`; }
    else h=`<div class="card"><p style="margin:0">Bu item ${CLS[it.cls].n} sınıfının. Şu anki sınıfınla takamazsın, pazarda satabilirsin.</p></div>`;
    Fig.tryIt=can?{slot,it}:null; Fig.dirty=1;
    $('#pb').innerHTML=`<div class="bagw"><div><div class="row">${on(it)?'':can?`<button class="btn go" data-do="wear">${box&&box.items.includes(it)?'Al ve kuşan':'Kuşan'}</button>`:''}<button class="btn" data-do="back">Geri</button></div><div class="cc">${col(vs,vs?tag(vs):'Üstünde')}${col(it,tag(it))}</div></div><div>${h}${can?'<canvas id="fig" class="solo" aria-label="Bu itemle görünüşün, döndürmek için sürükle"></canvas>':''}</div></div>${all.length?`<h3>Başka biriyle kıyasla</h3><div class="grid">${all.map((x,i)=>this.tile(x,`data-c="${i}"`,x===vs)).join('')}</div>`:''}`;
    this.figBind();
    $('#pb').onclick=e=>{ const d=(e.target.closest('button')||{dataset:{}}).dataset; if (d.c) { a.vs=all[d.c]; this.p_cmp(a); $('#pb').scrollTop=0; } else if (d.do) { Fig.tryIt=null; Fig.dirty=1; if (d.do==='wear') { if (box&&box.items.includes(it)) { if (S.bag.length>=BAG) return toast('Çanta dolu'); box.items.splice(box.items.indexOf(it),1); S.bag.push(it); } const o={...D.sets}; wear(it,slot); recalc(); setHero(); snd('take'); setNote(o); } if (box) this.show('loot',box); else { this.show('bag'); this.sel=it; this.p_bag(); } } };
  },
});
