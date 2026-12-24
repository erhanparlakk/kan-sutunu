// Günlük görevler: her gün üç iş, üçü bitince bir sandık.
const DYK={
  yur:{n:1500,t:n=>`${n} adım yol al`},  av:{n:25,t:n=>`${n} yaratık yen`}, ra:{n:12,t:(n,q)=>`${REG[q.r].n} bölgesinde ${n} yaratık yen`}, bos:{n:1,t:()=>'Bir büyük yaratığı yen',ok:()=>S.L>=5}, kutu:{n:8,t:n=>`${n} kutu aç`}, bas:{n:3,t:n=>`Örste ${n} kez + bas`,ok:()=>S.L>=4},
  tut:{n:2,t:n=>`${n} yaratık yakala`,ok:()=>S.cr.st}, yen:{n:4,t:n=>`${n} yabani yaratığı alt et`,ok:()=>S.cr.st}, kat:{n:2,t:n=>`Zindanda ${n} kat temizle`,ok:()=>S.L>=4}, duel:{n:1,t:()=>'Bir yaratık ustasını yen',ok:()=>S.cr.own.length>1}, bin:{n:900,t:n=>`Bineğinle ${n} adım git`,ok:()=>Mo.can()},
};
const dyKey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const Dy={
  roll() {
    if (!S) return; const now=new Date(), k=dyKey(now), o=S.dy; if (o&&o.d===k) return; if (o&&o.ts>Date.now()+36e5) return; const y=new Date(now); y.setDate(y.getDate()-1); const R=rng([...k].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,17)), L=Object.keys(DYK).filter(k=>!DYK[k].ok||DYK[k].ok()).map(k=>[R(),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]), q=[]; 
    for (const k of L) { if (q.length>2) break; if ((k==='ra'&&q.some(x=>x.k==='av'))||(k==='av'&&q.some(x=>x.k==='ra'))) continue; const c={k,n:DYK[k].n,c:0}; if (k==='ra') { const s=S.seen.length?S.seen:['cimen'], id=s[R()*s.length|0]; c.r=REG.findIndex(r=>r.id===id); } q.push(c); }
    S.dy={d:k,ts:Date.now(),q,g:0,s:o&&o.g&&o.d===dyKey(y)?o.s:0}; if (UI.open==='q'&&UI.qtab==='y') this.panel();
  },
  ev(k,n=1,r) { if (!S||!S.dy) return; for (const q of S.dy.q) if ((q.k===k||(q.k==='ra'&&k==='av'&&r&&r.i===q.r))&&q.c<q.n) { q.c=Math.min(q.n,q.c+n); if (q.c>=q.n) { toast('Günlük görev bitti: '+this.txt(q)); if (this.done()===3) { snd('rare'); toast('Günlük sandığın açıldı. Görevler ekranından al.'); } } } },
  txt:q=>DYK[q.k].t(q.n,q), done:()=>S.dy.q.filter(q=>q.c>=q.n).length,
  tick(now) { if (!S||now-(this.t||0)<600) return; this.t=now; if (S.born&&!P.dead) { const m=this.p?Math.hypot(P.x-this.p.x,P.z-this.p.z):0; if (m>.5&&m<40) this.ev('yur',m); this.p={x:P.x,z:P.z}; } this.roll(); const b=$('#dyb'), n=this.done(), h=S.dy.g||away()||!S.born?'':n>2?'Günlük sandık hazır':`Günlük ${n}/3`; if (b._h!==h) { b._h=h; b.textContent=h; b.hidden=!h; b.classList.toggle('sun',n>2); } if (!b.onclick) b.onclick=()=>{ UI.qtab='y'; UI.show('q'); }; },
  rw() { const rk=clamp(Math.round(S.L/8)+1,1,10); return {rk,gold:Math.round(55*Math.pow(1.3,rk)),xp:Math.round(mobStat(rk).xp*14),big:(S.dy.s+1)%7===0}; },
  claim() { const d=S.dy; if (d.g||this.done()<3) return; const w=this.rw(); d.g=1; d.s++; S.gold+=w.gold; Cr.addCap(w.rk>=7?'k3':w.rk>=4?'k2':'k1',3); addPot(potTier(w.rk),3); addMt(grade(w.rk),2); if (w.big) { Cr.addCap('k4',1); addMt('kut',1); } let it; do it=rollItem(w.rk,true,S.el||'cimen',null,null,S.cls); while (it.t==='s'||it.rar<(w.big?3:2)); UI.close(); dropBox(P.x+Math.sin(P.yaw)*2,P.z+Math.cos(P.yaw)*2,[it],0); const b=boxes[boxes.length-1]; snd('level'); gainXp(w.xp); save(1); UI.hud(); if (b) UI.show('loot',b); },
  panel() {
    const d=S.dy, w=this.rw(), n=this.done(), m=new Date(), left=Math.ceil((new Date(m.getFullYear(),m.getMonth(),m.getDate()+1)-m)/6e4), cap=KP[w.rk>=7?'k3':w.rk>=4?'k2':'k1'].n, pb=$('#pb'), wk=d.s%7||(d.g&&d.s?7:0);
    pb.innerHTML=`<div class="tabs">${[['q','Görevlerim'],['y','Günlük'],['d','Ganimet'],['s','Takımlar']].map(([k,v])=>`<button class="btn ${k==='y'?'go':''}" data-tab="${k}">${v}</button>`).join('')}</div><p>Üç iş her gece yarısı yenilenir. Yenisine ${left>=60?`${left/60|0} saat ${left%60} dakika`:left+' dakika'} var.</p>
      ${d.q.map(q=>`<div class="qc ${q.c>=q.n?'ok':''}" style="--q:${q.c>=q.n?'#35c26a':'#ffcb3d'}"><div><h4>${this.txt(q)}</h4><u><i style="width:${q.c/q.n*100}%"></i></u></div><div class="qb"><b>${q.c>=q.n?'Bitti':`${Math.floor(q.c)} / ${q.n}`}</b></div></div>`).join('')}
      <div class="card"><h3 style="margin-top:0">Günün sandığı</h3><p>${nf(w.gold)} altın, ${nf(w.xp)} deneyim, 3 ${cap}, 3 iksir, 2 ${MT[grade(w.rk)].n} ve en az ${RAR[w.big?3:2].n} bir item.${w.big?' Yedinci gün olduğu için bir Kan kapsülü ve bir Koruma tılsımı da var.':''}</p><button class="btn sun big" data-cl="1" ${n<3||d.g?'disabled':''}>${d.g?'Bugünkü sandığı aldın':n<3?`${n} / 3 iş bitti`:'Sandığı aç'}</button>
      <div class="wk" role="img" aria-label="Üst üste ${wk} gün">${[1,2,3,4,5,6,7].map(i=>`<i class="${i<=wk?'on':''}">${i===7?icon('gift',18):i}</i>`).join('')}</div><p>Sandığı yedi gün üst üste alırsan yedincide Kan kapsülü çıkar. Bir gün atlarsan sayı baştan başlar.</p></div>`;
    pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; if (b.dataset.cl) return this.claim(); if (b.dataset.tab) { UI.qtab=b.dataset.tab; UI.p_q(); } };
  },
};
