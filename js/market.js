// Pazarcı Zehra: sınıfına özel item satar, çantandakileri alır, koruma tılsımını da o satar.
const MKN=8, MKT=15*60e3;
const buyPrice=it=>Math.round(40*Math.pow(1.3,it.rk-1)*[1,3,12,90,320][it.rar]), sellMk=it=>Math.round(sellPrice(it)*1.5*(1+it.up*.25)), kutPrice=()=>2500+S.L*250, refPrice=()=>200+S.L*40;
function mkStock(force) {
  const m=S.mk; if (!force&&m&&m.c===S.cls&&Date.now()-m.t<MKT&&m.t<=Date.now()) return m;
  const top=Math.min(10,1+Math.ceil(S.L/5)), l=[0,1,1,1,2,2,2,3].map((rar,i)=>{ const it=rollItem(Math.max(1,top-(Math.random()*2|0)),false,REG[Math.random()*13|0].id,'whaelfpmy'[Math.random()*9|0],null,S.cls), base={dmg:4,hp:4,crit:2.5,cdr:2.5,spd:2,as:3,def:2,cdmg:7}; it.rar=rar; it.af=Object.keys(base).sort(()=>Math.random()-.5).slice(0,rar).map(k=>[k,Math.max(1,Math.round(base[k]*(.75+Math.random()*.5)*(1+it.rk*.05)))]); return it; });
  return S.mk={t:Date.now(),c:S.cls,l};
}
Object.assign(UI,{
  p_market(n) {
    const tab=this.mt2||'al', h0=`<div class="tabs">${[['al','Satın al'],['sat','Sat']].map(([k,v])=>`<button class="btn ${k===tab?'go':''}" data-tab="${k}">${v}</button>`).join('')}</div><p><b>${nf(S.gold)}</b> altının var. Çanta ${S.bag.length} / ${BAG}.</p>`, pb=$('#pb');
    if (tab==='al') {
      const m=mkStock(), sel=m.l.includes(this.sel)?this.sel:null, kp=kutPrice(), left=Math.max(1,Math.ceil((MKT-(Date.now()-m.t))/60e3)), pr=sel&&buyPrice(sel);
      pb.innerHTML=h0+`<div class="qc" style="--q:${RAR[3].c}"><div><h4>${MT.kut.n}</h4><p>${MT.kut.d}</p><p class="goal">Sende ${S.mt.kut||0} tane var.</p></div><div class="qb"><button class="btn sun" data-kut="1" ${S.gold<kp?'disabled':''}>${nf(kp)} altın</button></div></div>
       <h3>${CLS[S.cls].n} itemleri</h3><div class="grid mk">${m.l.map((it,i)=>`<div>${this.tile(it,`data-i="${i}"`,it===sel)}<small class="${S.gold<buyPrice(it)?'dn':''}">${nf(buyPrice(it))}</small></div>`).join('')}</div>
       <div class="card">${sel?this.info(sel,1)+`<div class="row"><button class="btn go" data-buy="1" ${S.gold<pr||S.bag.length>=BAG?'disabled':''}>${S.bag.length>=BAG?'Çanta dolu':S.gold<pr?`${nf(pr)} altın gerekiyor`:`Satın al, ${nf(pr)} altın`}</button></div>`:`<p style="margin:0">${m.l.length?'Bilgisini görmek için bir iteme dokun.':'Tezgâh boşaldı.'}</p>`}</div>
       <div class="row"><button class="btn" data-ref="1" ${S.gold<refPrice()?'disabled':''}>Tezgâhı yenile, ${nf(refPrice())} altın</button><span>${left} dakika sonra kendiliğinden yenilenir.</span></div>`;
      pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset; if (d.tab) { this.mt2=d.tab; this.sel=null; } else if (d.i) this.sel=m.l[d.i];
        else if (d.kut) { S.gold-=kp; addMt('kut'); snd('take'); toast('Koruma tılsımı alındı'); save(); } else if (d.ref) { S.gold-=refPrice(); mkStock(1); this.sel=null; snd('take'); save(); }
        else if (d.buy) { S.gold-=pr; m.l.splice(m.l.indexOf(sel),1); S.bag.push(sel); this.sel=null; snd('level'); toast(itemName(sel)+' çantanda'); save(); } this.p_market(n); };
      return;
    }
    const q=this.sq=this.sq||new Set(); for (const it of [...q]) if (!S.bag.includes(it)) q.delete(it); const tot=[...q].reduce((a,i)=>a+sellMk(i),0), last=q.size===1?[...q][0]:null, bk=this.bk;
    const pick={r0:['Sıradanlar',i=>i.rar===0&&!i.up],r1:['Nadir ve altı',i=>i.rar<=1&&!i.up],ot:['Başka sınıfların',i=>i.cls&&i.cls!==S.cls&&!i.up]};
    pb.innerHTML=h0+`<p>Satacaklarını seç. Zehra, çantadan satışın bir buçuk katını öder.</p><div class="row">${Object.entries(pick).map(([k,[t,f]])=>`<button class="btn" data-pk="${k}" ${S.bag.some(f)?'':'disabled'}>${t} (${S.bag.filter(f).length})</button>`).join('')}<button class="btn" data-pk="x" ${q.size?'':'disabled'}>Seçimi kaldır</button></div>
     <div class="grid mk" style="margin:12px 0">${S.bag.map((it,i)=>`<div>${this.tile(it,`data-i="${i}" aria-pressed="${q.has(it)}"`,q.has(it))}<small>${nf(sellMk(it))}</small></div>`).join('')}</div>${S.bag.length?'':'<p>Çantan boş.</p>'}${last?`<div class="card">${this.info(last,1)}</div>`:''}
     <div class="row bar2"><button class="btn go big" data-sell="1" ${q.size?'':'disabled'}>${q.size?`${q.size} itemi sat, +${nf(tot)} altın`:'Satmak için item seç'}</button>${bk?`<button class="btn" data-bk="1" ${S.gold<bk.g||S.bag.length+bk.l.length>BAG?'disabled':''}>Son satışı geri al, ${nf(bk.g)} altın</button>`:''}</div>`;
    pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset; if (d.tab) { this.mt2=d.tab; q.clear(); } else if (d.i) { const it=S.bag[d.i]; q.has(it)?q.delete(it):q.add(it); } else if (d.pk) { if (d.pk==='x') q.clear(); else S.bag.filter(pick[d.pk][1]).forEach(i=>q.add(i)); }
      else if (d.sell) { this.bk={g:tot,l:[...q]}; S.bag=S.bag.filter(i=>!q.has(i)); S.gold+=tot; q.clear(); snd('take'); toast('+'+nf(tot)+' altın'); save(); } else if (d.bk) { S.gold-=bk.g; S.bag.push(...bk.l); this.bk=null; snd('take'); save(); } this.p_market(n); };
  },
});
