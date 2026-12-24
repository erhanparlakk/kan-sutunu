// Kuşanma: silah + 9 yuva. Item üretimi, ana özellikler, çanta ve demirci ekranları.
const SLOT=[['w','Silah'],['h','Başlık'],['a','Gövde zırhı'],['p','Pelerin'],['e','Eldiven'],['l','Kemer'],['f','Ayakkabı'],['m','Kolye'],['y1','Yüzük'],['y2','Yüzük']];
const ITN={a:'Zırh',h:'Başlık',e:'Eldiven',f:'Ayakkabı',l:'Kemer',m:'Kolye',p:'Pelerin',y:'Yüzük'}, ITI={a:'armor',h:'helm',e:'glove',f:'boot',l:'belt',m:'amulet',p:'cape',y:'finger',s:'stone'};
Object.assign(STAT,{as:'Saldırı hızı',def:'Hasar azaltma',cdmg:'Kritik hasarı'}); Object.assign(TST,STAT);
const getEq=k=>k==='w'?S.weap[S.cls]:S.eq[k];
const POWB={w:11,a:18,h:9,l:7,f:5};
// + seviyelerinin toplam bonusu: sonlara doğru hızla artar.
const UPB=[0,.07,.14,.22,.31,.42,.56,.76,1.02,1.34,1.75], upm=it=>1+UPB[it.up];
// Silahta hasar, can veren parçalarda can. Diğerlerinde 0.
const itemPow=it=>POWB[it.t]?POWB[it.t]*Math.pow(1.33,it.rk-1)*RAR[it.rar].m*upm(it):0;
const pct=(it,b)=>Math.round(b*RAR[it.rar].m*(.7+it.rk*.06)*upm(it)*10)/10;
const itemMain=it=>({e:[['as',pct(it,2)],['dmg',pct(it,2)]],f:[['spd',pct(it,2.2)]],l:[['def',pct(it,1.2)]],p:[['def',pct(it,1.8)],['cdr',pct(it,1.2)]],m:[['dmg',pct(it,5)]],y:[['dmg',pct(it,1.8)],['crit',pct(it,1.4)]],h:[['crit',pct(it,1)]]}[it.t]||[]);
const score=it=>(itemPow(it)||itemMain(it).reduce((a,x)=>a+x[1],0)*4)*(1+.02*it.af.reduce((a,x)=>a+x[1],0));
const sellPrice=it=>Math.round((it.t==='s'?25:7*Math.pow(1.3,it.rk-1)*[1,2,5,12,30][it.rar]));
function rollItem(rk,boss,el,force,fav,c) {
  const rar=rollRar(boss), u=Math.random(); if (!force&&rar<2&&u<.1) return {t:'s',el:Math.random()<.6?el:REG[Math.random()*13|0].id,rar,rk:1,up:0,af:[],n:''};
  // Her item bir sınıfa ve o sınıfın on takımından birine aittir (ln). Bölge, hangi takımın daha sık düştüğünü belirler.
  const t=force||(fav&&Math.random()<.4?fav:Math.random()<.2?'w':'aahelfmpyy'[Math.random()*10|0]), cls=c||(Math.random()<.75?S.cls:CORD[Math.random()*5|0]), ri=REG.findIndex(r=>r.id===el), v=t==='y'?Math.random()*2|0:0, pc=t==='y'?'y'+v:t, ln=ri>=0&&Math.random()<.6?lnFor(pc,ri):lnOf(pc)[Math.random()*3|0], base={dmg:4,hp:4,crit:2.5,cdr:2.5,leech:1.5,spd:2,as:3,def:2,cdmg:7};
  const pool=Object.keys(STAT).filter(k=>k!=='leech'||rar>1).sort(()=>Math.random()-.5);
  return {t,cls,ln,...(t==='y'?{v}:{}),rk,rar,el,up:0,af:pool.slice(0,rar).map(k=>[k,Math.max(1,Math.round(base[k]*(.75+Math.random()*.5)*(1+rk*.05)))]),n:''};
}
const itemName=it=>it.t==='x'?MT[it.id].n:it.n||(it.t==='s'?EL[it.el].n+' Taşı':pieceName(it.cls,it.ln||0,it.t==='y'?'y'+(it.v||0):it.t));
const itemIcon=it=>it.t==='x'?MT[it.id].ic:it.t==='w'?CLS[it.cls].ic:ITI[it.t];
// Bir itemin gideceği yuva: yüzükte boş olan, ikisi de doluysa zayıf olan.
const slotFor=it=>it.t!=='y'?it.t:!S.eq.y1?'y1':!S.eq.y2?'y2':score(S.eq.y1)<=score(S.eq.y2)?'y1':'y2';
const wornFor=it=>it.t==='s'||it.t==='x'?null:it.t==='w'?S.weap[it.cls]:it.cls!==S.cls?null:S.eq[slotFor(it)];
function wear(it,slot) { if (it.cls!==S.cls) return; const i=S.bag.indexOf(it), k=slot||slotFor(it), old=it.t==='w'?S.weap[it.cls]:S.eq[k]; if (it.t==='w') S.weap[it.cls]=it; else S.eq[k]=it; if (i>=0) S.bag.splice(i,1,...(old?[old]:[])); }

function recalc() {
  const b={dmg:0,hp:0,crit:8,cdr:0,leech:0,spd:0,as:0,def:0,cdmg:0,aoe:0,shp:0,sum:0,reg:0}, add=(o,k=1)=>{ for (const q in o) b[q]+=o[q]*k; };
  D.tr=[]; D.cn=[]; for (const [id,l] of Object.entries(S.sk)) { const s=SK[id]; if (!s) continue; if (s.st) add(s.st,l); if (s.tr) D.tr.push({...s.tr,l,id}); if (s.cn) D.cn.push([s.cn[0],s.cn[1]*l]); }
  D.bl=new Set(S.blOn); for (const k of S.blOn) add(BL[k].st||{}); add(S.ess); b.dmg+=S.shards.length*3;
  const c=CLS[S.cls], w=S.weap[S.cls], af=Math.min(60,affinity().a[S.cls]); b.dmg+=af*.4; b.hp+=af*.3; let hp=0;
  for (const [k] of SLOT) { const it=getEq(k); if (!it) continue; const g=it.rar>=3?1.25:1; if (it.t!=='w') hp+=itemPow(it)*g; for (const [q,v] of itemMain(it)) b[q]+=v*g; for (const [q,v] of it.af) b[q]+=v; }
  for (const [k] of SLOT) { const it=getEq(k), u=it&&it.uq&&UQ[it.uq]; if (u) { add(u.st||{}); if (u.tr) D.tr.push({...u.tr,l:1,id:'uq_'+it.uq}); } }
  D.sets=setCount(); for (const e in D.sets) SETS[e].b.forEach((q,i)=>{ if (D.sets[e]<SETN[i]) return; const {tr,...st}=q; if (tr) D.tr.push({...tr,l:1,id:'set_'+e}); add(st); });
  D.wd=itemPow(w)*(w.rar>=3?1.25:1); D.dmg=D.wd*(1+.03*(S.L-1))*(1+b.dmg/100); D.max=Math.round((110+14*(S.L-1)+hp)*c.hp*(1+b.hp/100));
  D.crit=Math.min(75,b.crit)/100; D.cdr=1-Math.min(50,b.cdr)/100; D.leech=Math.min(20,b.leech)/100; D.sp=c.sp*(1+Math.min(45,b.spd)/100); D.as=1+Math.min(80,b.as)/100; D.red=Math.min(50,b.def)/100; D.cdm=1.8+b.cdmg/100; D.aoe=1+b.aoe/100; D.shp=1+b.shp/100; D.sum=1+b.sum/100; D.reg=b.reg/100;
  D.el=w.el; D.def=S.eq.a?S.eq.a.el:null; D.b=b; if (P) P.hp=Math.min(P.hp,D.max);
}
// Kuşanılan parçaların karakterde görünen renkleri
const gearLook=()=>S.eq;

Object.assign(UI,{
  worn:wornFor,
  info(it,cmp) {
    if (it.t==='x') return `<h4 style="color:${RAR[it.rar].c}">${MT[it.id].n}${it.q>1?' x'+it.q:''}</h4><div>${MT[it.id].d}</div>`;
    cmp=cmp&&(it.t==='s'||it.cls===S.cls); const r=RAR[it.rar], o=cmp?wornFor(it):null, L=[], df=(a,b)=>{ if (!cmp||it===o||Object.values(S.eq).includes(it)) return ''; const d=Math.round((a-(b||0))*10)/10; return d?` <span class="${d>0?'up':'dn'}">(${d>0?'+':''}${nf(d)})</span>`:''; };
    if (it.t==='s') L.push('Kullandığın silahın elementini '+EL[it.el].n+' yapar.','Üstün olduğu: '+EL[it.el].strong.map(k=>EL[k].n).join(', '));
    else { const v=Math.round(itemPow(it)), om=o?Object.fromEntries(itemMain(o)):{}; if (v) L.push((it.t==='w'?'Hasar ':'Can ')+v+df(v,o?Math.round(itemPow(o)):0)); for (const [k,q] of itemMain(it)) L.push(`${STAT[k]} +%${nf(q)}${df(q,om[k])}`); it.af.forEach(([k,q])=>L.push(`<em>${STAT[k]} +%${q}</em>`)); if (it.rar===4&&it.t==='w') L.push('Vuruşların %20’si patlar.'); if (it.uq) L.push(`<span style="color:#d9b3ff">Zindan yadigârı: ${UQ[it.uq].d}</span>`); if (it.rar>=3) L.push('Azrail kanı: ana gücü %25 daha fazla.'); if (setOf(it)) L.push(`<span style="color:${setCol(setOf(it))}">${SETS[setOf(it)].n} takımı${it.cls===S.cls?`, üstünde ${(D.sets||{})[setOf(it)]||0} parça`:''}</span>`); else if (it.ln!=null) L.push('<span class="dim">Takım bonusu Efsanevi ve Ölümsüz itemlerde olur.</span>'); if (it.cls!==S.cls) L.push(`<span class="dn">Yalnızca ${CLS[it.cls].n} takabilir.</span>`); }
    return `<h4 style="color:${r.c}">${esc(itemName(it))}${it.up?' +'+it.up:''}</h4><div>${r.n}${it.t==='s'?'':', rank '+it.rk}, ${EL[it.el].n}${it.cls?', '+CLS[it.cls].n:''}</div><ul>${L.map(l=>`<li>${l}</li>`).join('')}</ul>`;
  },
  // Nadirliğe göre toplu seçim: + basılmışlar girmez, taşlar ayrı durur
  rarIn(k) { return S.bag.filter(i=>!i.up&&(k==='h'||(k==='s'?i.t==='s':i.t!=='s'&&i.rar===+k))); },
  rarBar(q) { return `<div class="chs wr rr">${[...RAR.map((r,i)=>[i,r.n,r.c]),['s','Taşlar','#5fb7a8'],['h','Hepsi','#4a6a6a']].map(([k,n,c])=>{ const l=this.rarIn(k), on=l.length>0&&l.every(i=>q.has(i)); return `<button class="${on?'on':''}" aria-pressed="${on}" style="--q:${c}" data-rr="${k}" ${l.length?'':'disabled'}>${n} (${l.length})</button>`; }).join('')}</div>${S.bag.some(i=>i.up)?'<p class="hint">+ basılmış itemler toplu seçime girmez, istersen tek tek dokun.</p>':''}`; },
  rarPick(q,k) { const l=this.rarIn(k), on=l.every(i=>q.has(i)); for (const i of l) on?q.delete(i):q.add(i); },
  sold(q,f) { const l=[...q], g=l.reduce((a,i)=>a+f(i),0); if (!l.length) return; this.bk={g,l}; S.bag=S.bag.filter(i=>!l.includes(i)); S.gold+=g; q.clear(); this.sel=null; snd('take'); toast(`${l.length} item satıldı, +${nf(g)} altın`); save(); },
  unsell() { const b=this.bk; if (!b||S.gold<b.g||S.bag.length+b.l.length>BAG) return; S.gold-=b.g; S.bag.push(...b.l); this.bk=null; snd('take'); save(); },
  bkBtn() { const b=this.bk; return b?`<button class="btn" data-bk="1" ${S.gold<b.g||S.bag.length+b.l.length>BAG?'disabled':''}>Son satışı geri al, ${nf(b.g)} altın</button>`:''; },
  bagSel() {
    const pb=$('#pb'), q=this.bs; for (const it of [...q]) if (!S.bag.includes(it)) q.delete(it); const l=[...q], tot=l.reduce((a,i)=>a+sellPrice(i),0), big=l.filter(i=>i.rar>2).length, last=l.length===1?l[0]:null;
    pb.innerHTML=`<div class="row"><b>Satacaklarını seç</b><span>${nf(S.gold)} altının var</span><button class="btn" data-do="x" style="margin-left:auto">Bitti</button></div>${this.rarBar(q)}<div class="grid" style="margin:12px 0">${S.bag.map((it,i)=>this.tile(it,`data-i="${i}" aria-pressed="${q.has(it)}"`,q.has(it))).join('')}</div>${S.bag.length?'':'<p>Çantan boş.</p>'}${last?`<div class="card">${this.info(last,1)}</div>`:''}${big?`<p class="hint" style="color:var(--sun)">Seçtiklerinin ${big} tanesi Efsanevi ya da Ölümsüz.</p>`:''}<p class="hint">Pazarcı Zehra aynı itemlere bir buçuk katını öder.</p>
     <div class="row bar2"><button class="btn go big" data-do="sell" ${l.length?'':'disabled'}>${l.length?`${l.length} itemi sat, +${nf(tot)} altın`:'Satmak için item seç'}</button>${this.bkBtn()}</div>`;
    pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset, y=pb.scrollTop; if (d.i) { const it=S.bag[d.i]; q.has(it)?q.delete(it):q.add(it); } else if (d.rr) this.rarPick(q,d.rr); else if (d.bk) this.unsell(); else if (d.do==='sell') this.sold(q,sellPrice); else if (d.do==='x') { this.bs=null; this.p_bag(); pb.scrollTop=0; return; } this.bagSel(); pb.scrollTop=y; };
  },
  p_bag() {
    if (this.bs) return this.bagSel();
    if (this.es&&(getEq(this.es)||(this.sel&&!(usable(this.sel)&&slotsOf(this.sel).includes(this.es))))) this.es=null; const fit=this.es?fitFor(this.es):[]; if (this.es&&!this.sel&&fit.length) this.sel=fit[0].it;
    const sel=this.sel, b=D.b, on=it=>SLOT.some(([k])=>getEq(k)===it), p0=gearPow(), better=S.bag.filter(it=>usable(it)&&slotsOf(it).some(k=>tryOn(it,k,gearPow)>p0*1.0005)).length, sets=Object.entries(D.sets).filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]);
    let es='', alt=''; if (this.es) { const nm=SLOT.find(s=>s[0]===this.es)[1], f=fit.find(o=>o.it===sel); es=f?`<p class="fit"><b>${f===fit[0]?`${nm} için önerilen`:`${nm} için seçtiğin`}</b> ${f.t===2?`${SETS[f.id].n} takımını ${f.n} / 3 parçaya çıkarır.`:f.t?`${SETS[f.id].n} takımından bir parça.`:f===fit[0]?'Çantandaki en güçlü uygun item.':'Takım parçası değil.'}</p>`:`<p style="margin:0">Çantanda bu yuvaya takabileceğin item yok (${nm}). Yaratıklardan düşer, Pazarcı Zehra da satar.</p>`;
      if (fit.length>1) alt=`<h4 style="margin-top:14px">Bu yuvaya uyan diğerleri</h4><div class="grid" style="margin-top:8px">${fit.slice(0,10).map(o=>this.tile(o.it,`data-i="${S.bag.indexOf(o.it)}" data-k="1"`,o.it===sel)).join('')}</div>`; }
    $('#pb').innerHTML=`<div class="bagw"><div><div class="eq fig"><canvas id="fig" aria-label="Karakterin, döndürmek için sürükle"></canvas>${['h','w','a','l','p','f','e','y1','m','y2'].map(k=>SLOT.find(s=>s[0]===k)).map(([k,n])=>{ const it=getEq(k); return `<div>${it?this.tile(it,`data-e="${k}"`,it===sel):`<button class="it no${this.es===k?' sel':''}" data-es="${k}" aria-label="${n} yuvası boş, uygun item göster">${icon(k==='w'?CLS[S.cls].ic:ITI[k[0]],26)}${S.bag.some(q=>usable(q)&&slotsOf(q).includes(k))?'<b>+</b>':''}</button>`}<span>${n}</span></div>`; }).join('')}</div>
      <p class="stt">Hasar <b>${Math.round(D.dmg)}</b>, can <b>${D.max}</b>, kritik <b>%${Math.round(D.crit*100)}</b>, saldırı hızı <b>%${Math.round(D.as*100)}</b>, hasar azaltma <b>%${Math.round(D.red*100)}</b>, bekleme <b>-%${Math.round((1-D.cdr)*100)}</b>${b.leech?`, can çalma <b>%${Math.round(D.leech*100)}</b>`:''}. ${S.gold} altın.</p>
      <div class="card" id="bcard">${es}${sel?this.info(sel,1)+`<div class="row">${on(sel)?'<span>Üstünde takılı</span>':`${sel.t==='s'||usable(sel)?`<button class="btn go" data-do="use">${sel.t==='s'?'Silaha tak':'Kuşan'}</button>`:''}<button class="btn" data-do="sell">${sellPrice(sel)} altına sat</button>`}${sel.t==='s'?'':'<button class="btn sun" data-do="cmp">Kıyasla</button>'}</div>${setOf(sel)?`<h4 style="margin-top:12px">${SETS[setOf(sel)].n} takımı</h4>${setRows(setOf(sel),D.sets[setOf(sel)]||0)}`:''}`:es?'':'<p style="margin:0">Bilgisini görmek için bir iteme, öneri için boş bir yuvaya dokun.</p>'}${alt}</div></div>
      <div><div class="row" style="margin-bottom:10px"><button class="btn ${better?'go':''}" data-do="best" ${better?'':'disabled'}>En iyileri kuşan${better?` (${better})`:''}</button><button class="btn sun" data-do="pick" ${S.bag.length?'':'disabled'}>Seç ve sat</button><b style="margin-left:auto">${S.bag.length} / ${BAG}</b></div>${opt.gt==='yok'?'':`<div class="row" style="margin-bottom:10px"><button class="btn ${opt.os==='evet'?'go':''}" data-do="os" aria-pressed="${opt.os==='evet'}">Pet Sıradan itemleri satsın: ${opt.os==='evet'?'evet':'hayır'}</button></div>${opt.os==='evet'?'<p class="hint">Üstündekinden iyi olanlar ve taşlar satılmaz, çantana gelir.</p>':''}`}<div class="grid">${S.bag.map((it,i)=>this.tile(it,`data-i="${i}"`,it===sel)).join('')}</div>${S.bag.length?'':'<p>Çantan boş. Yaratıkların düşürdüğü kutuları aç.</p>'}<h3>Takım bonusları</h3><div class="row"><button class="btn" data-do="cat">Sınıfımın 30 itemi</button></div>${sets.length?sets.map(([e,n])=>setCard(e,n)).join(''):'<p>Aynı takımdan en az 2 parça Efsanevi ya da Ölümsüz item takınca bonus açılır, 3 parçada takım tamamlanır. Üstüne 3 tam takım sığar.</p>'}</div></div>`;
    this.figBind();
    $('#pb').onclick=e=>{ const t=e.target.closest('button'); if (!t||t.disabled) return; const d=t.dataset; if (d.es) { this.es=d.es; this.sel=null; this.p_bag(); $('#bcard').scrollIntoView({block:'nearest'}); return; } if (d.i) { if (!d.k) this.es=null; this.sel=S.bag[d.i]; } else if (d.e) { this.es=null; this.sel=getEq(d.e); }
      else if (d.do==='cmp') return this.cmp(this.sel); else if (d.do==='cat') { this.qtab='s'; return this.show('q'); }
      else if (d.do==='use') { const it=this.sel, o={...D.sets}; if (it.t==='s') { S.bag.splice(S.bag.indexOf(it),1); S.weap[S.cls].el=it.el; toast(EL[it.el].n+' taşı takıldı'); this.sel=S.weap[S.cls]; } else { wear(it,this.es); this.es=null; } recalc(); setHero(); snd('take'); setNote(o); }
      else if (d.do==='best') { const o={...D.sets}; for (let g=0;g<30;g++) { const q=bestSwap(); if (!q) break; wear(q.it,q.k); recalc(); } this.sel=null; recalc(); setHero(); snd('level'); setNote(o); }
      else if (d.do==='sell') { S.gold+=sellPrice(this.sel); S.bag.splice(S.bag.indexOf(this.sel),1); this.sel=null; snd('take'); }
      else if (d.do==='os') { opt.os=opt.os==='evet'?'':'evet'; saveOpt(); } else if (d.do==='pick') { this.bs=new Set(); this.sel=null; this.es=null; $('#pb').scrollTop=0; } this.p_bag(); };
  },
});
const BAG=60;
