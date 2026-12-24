// Ayarlar: ses, grafik ve oynanış. Hepsi bu telefonda saklanır (opt).
IC.gear=(()=>{ let d=''; const n=8, p=(r,a)=>`${(12+Math.sin(a)*r).toFixed(2)} ${(12-Math.cos(a)*r).toFixed(2)}`; for (let i=0;i<n;i++) { const a=i*Math.PI*2/n; d+=(i?'L':'M')+[[7.2,-.24],[10.2,-.15],[10.2,.15],[7.2,.24]].map(([r,o])=>p(r,a+o)).join('L'); } return d+'ZM12 8.6a3.4 3.4 0 100 6.8 3.4 3.4 0 000-6.8'; })();
const GQ=[['Düşük',{pr:1,ci:0,go:0,gm:0,ef:0}],['Orta',{pr:1.5,ci:1,go:1,gm:1,ef:1}],['Yüksek',{pr:2,ci:2,go:2,gm:2,ef:2}],['En yüksek',{pr:3,ci:2,go:2,gm:3,ef:2}]];
const GO=[['pr','Çözünürlük',[[1,'Düşük'],[1.5,'Orta'],[2,'Yüksek'],[3,'En net']]],['go','Gölgeler',[[0,'Kapalı'],[1,'Basit'],[2,'Net']]],['ci','Çimen',[[0,'Yok'],[1,'Seyrek'],[2,'Sık']]],['gm','Görüş mesafesi',[[0,'Kısa'],[1,'Orta'],[2,'Uzak'],[3,'En uzak']]],['ef','Efektler',[[0,'Az'],[1,'Orta'],[2,'Çok']]]];
const Gfx={
  get q() { return opt.gq=opt.gq||{pr:clamp(opt.pr||2,1,3),ci:2,go:opt.sh===false?0:2,gm:2,ef:2}; },
  level() { const q=this.q; return GQ.findIndex(([,g])=>Object.keys(g).every(k=>g[k]===q[k])); },
  // özel ayarda en yakın alt ya da üst basamak
  near() { const q=this.q, f=o=>o.pr+o.ci*.5+o.go*.6+o.gm*.5+o.ef*.4; const v=f(q); let b=0; GQ.forEach(([,g],i)=>{ if (Math.abs(f(g)-v)<Math.abs(f(GQ[b][1])-v)) b=i; }); return b; },
  set(i) { opt.gq={...GQ[clamp(i,0,3)][1]}; this.apply(); },
  step(d) { const l=this.level(); this.set((l<0?this.near():l)+d); },
  far() { return [85,125,165,205][this.q.gm]; },
  grass() { return [0,.45,1][this.q.ci]; },
  fx() { return [.35,.7,1][this.q.ef]; },
  apply() { const q=this.q; opt.pr=q.pr; const s=World.sun.shadow, z=q.go===1?1024:2048; if (s.mapSize.x!==z) { s.mapSize.set(z,z); if (s.map) { s.map.dispose(); s.map=null; } } if (ren.shadowMap.enabled!==q.go>0) setShadows(q.go>0); opt.sh=q.go>0;
    World.gr.visible=q.ci>0; World.motes.geometry.setDrawRange(0,Math.round(130*this.fx())); World.gp.x=1e9; World.ct=0; resize(); if (ren.shadowMap) ren.shadowMap.needsUpdate=true; Pw.fz=0; },
  // uzun süre takılırsa bir basamak iner
  slow() { if (opt.au==='yok') return; const l=this.level()<0?this.near():this.level(), q=this.q; if (l>0) { this.set(l-1); saveOpt(); toast(`Oyun takıldı, grafik ${GQ[l-1][0]} yapıldı`); } else if (this.level()<0) { this.set(0); saveOpt(); toast('Oyun takıldı, grafik Düşük yapıldı'); } },
};
// ---- Ses düzeyi: genel, savaş, ödül ----
const SNW=new Set(['hit','crit','swing','shot','gun','skill','boom','hurt','die']);
const vol=k=>muted?0:clamp((opt.va??100)/100,0,1)*clamp((SNW.has(k)?opt.vs??100:opt.vo??100)/100,0,1);
// ---- Ekran ----
const setCam=()=>{ camDist=clamp(opt.cd||11.5,8,16); };
Object.assign(UI,{
  p_gear() {
    const pb=$('#pb'), q=Gfx.q, l=Gfx.level(), sw=(g,t,on,s,dis)=>`<button class="sw" role="switch" aria-checked="${!!on}" data-g="${g}" ${dis?'disabled':''}><span>${t}${s?`<small>${s}</small>`:''}</span><i></i></button>`, rg=(k,t,v,a,b,st,f)=>`<label class="rg"><span>${t}</span><output>${f(v)}</output><input type="range" data-r="${k}" min="${a}" max="${b}" step="${st}" value="${v}" style="--p:${(v-a)/(b-a)*100}%"></label>`, sg=(k,t,L,v)=>`<div class="sg"><span>${t}</span><div role="group" aria-label="${t}">${L.map(([x,n])=>`<button data-s="${k}" data-v="${x}" aria-pressed="${x===v}">${n}</button>`).join('')}</div></div>`;
    const y=pb.scrollTop; pb.innerHTML=`<div class="sts"><section><h3>Ses</h3>${sw('snd','Ses',!muted)}<div class="${muted?'off':''}">${rg('va','Genel ses',opt.va??100,0,100,5,this.rf.va)}${rg('vs','Savaş sesleri',opt.vs??100,0,100,5,this.rf.vs)}${rg('vo','Ödül ve uyarı sesleri',opt.vo??100,0,100,5,this.rf.vo)}</div></section>
     <section><h3>Grafik</h3><div class="gst"><button data-gs="-1" aria-label="Grafiği azalt" ${l===0?'disabled':''}>−</button><div><b>${l<0?'Özel':GQ[l][0]}</b><u>${GQ.map((_,i)=>`<i class="${i<=(l<0?Gfx.near():l)?'on':''}"></i>`).join('')}</u></div><button data-gs="1" aria-label="Grafiği artır" ${l===3?'disabled':''}>+</button></div><p class="hint">Azaltınca oyun daha akıcı olur, telefon daha az ısınır ve şarj daha geç biter.</p>
      ${GO.map(([k,t,L])=>sg(k,t,L,q[k])).join('')}${sg('fp','Akıcılık',[['pil','30 kare'],['','Akıllı'],['tam','60 kare']],['pil','tam'].includes(opt.fp)?opt.fp:'')}${sw('au','Takılırsa grafiği düşür',opt.au!=='yok')}</section>
     <section><h3>Oyun</h3>${sw('cam','Kamera arkandan gelsin',opt.cam!=='el','Kapalıyken yalnızca elle döner')}${rg('cd','Kamera uzaklığı',opt.cd||11.5,8,16,.5,this.rf.cd)}${rg('cs','Kamera dönüş hızı',opt.cs||100,40,200,10,this.rf.cs)}${sw('ss','Ekran sarsıntısı',opt.ss!=='yok')}${sw('hy','Hasar sayıları',opt.hy!=='yok')}${sw('gt','Kutuları pet toplasın',opt.gt!=='yok')}${sw('os','Pet Sıradan itemleri satsın',opt.os==='evet','Üstündekinden iyi olanlar ve taşlar satılmaz',opt.gt==='yok')}</section>
     <section><h3>Kayıt</h3><p id="svs">${esc(saveState())}</p><div class="row"><button class="btn go" data-g="save">Kaydet</button><button class="btn" data-g="code">Kayıt kodunu kopyala</button>${APP?'':'<button class="btn" data-g="fs">Tam ekran</button>'}<button class="btn" data-g="def">Ayarları başa döndür</button></div><div id="kcb"></div></section></div>
     <h3>Kontroller</h3><p>Telefon: sol tarafta parmağını sürükle, yürürsün. Kamera arkandan gelir ve önünü gösterir. Sağdaki boş alanı sağa sola sürükle, kamera döner. Kırmızı tuşa basılı tut, sürekli saldırır.</p><p>Bilgisayar: WASD yürü, J ya da boşluk saldır, 1-4 yetenek, 5 kan tuşu, Shift yuvarlan, Q iksir, E etkileşim, fareyi sürükle kamera.</p><h3>Item bulma şansı</h3><div class="regs">${RAR.map(r=>`<div><i style="background:${r.c}"></i>${r.n}<span>%${r.p}, büyük yaratık %${r.bp}</span></div>`).join('')}</div>`; pb.scrollTop=y;
    pb.oninput=e=>{ const r=e.target.dataset.r; if (!r) return; const v=+e.target.value, i=e.target; opt[r]=v; i.style.setProperty('--p',(v-i.min)/(i.max-i.min)*100+'%'); i.previousElementSibling.textContent=this.rf[r](v); if (r==='cd') setCam(); };
    pb.onchange=e=>{ const r=e.target.dataset.r; if (!r) return; saveOpt(); if (r==='va'||r==='vo') snd('take'); else if (r==='vs') snd('crit'); };
    pb.onclick=e=>{ const b=e.target.closest('button'); if (!b||b.disabled) return; const d=b.dataset, g=d.g, tg=(k,a)=>{ opt[k]=opt[k]===a?'':a; };
      if (d.gs) Gfx.step(+d.gs); else if (d.s==='fp') opt.fp=d.v; else if (d.s) { Gfx.q[d.s]=+d.v; Gfx.apply(); }
      else if (g==='code') { save(1); saveCode().then(async t=>{ const k=await copyText(t); toast(k?'Kayıt kodu kopyalandı':'Kodu elle seçip kopyala'); const b=$('#kcb'); if (b) { b.innerHTML='<textarea rows="3" readonly aria-label="Kayıt kodu"></textarea>'; b.firstChild.value=t; if (!k) b.firstChild.select(); } }); return; }
      else if (g==='snd') { muted=!muted; opt.mu=muted; if (!muted) snd('take'); } else if (g==='cam') { tg('cam','el'); Cm.lk=null; } else if (g==='os') tg('os','evet'); else if (['au','ss','hy','gt'].includes(g)) tg(g,'yok');
      else if (g==='fs') { const o=document; (o.fullscreenElement?o.exitFullscreen():o.documentElement.requestFullscreen?o.documentElement.requestFullscreen():Promise.reject()).catch(()=>toast('Bu tarayıcı tam ekrana izin vermiyor')); }
      else if (g==='def') { for (const k of ['va','vs','vo','fp','au','cam','cd','cs','ss','hy','gt','os']) delete opt[k]; muted=opt.mu=false; Gfx.set(2); setCam(); toast('Ayarlar ilk haline döndü'); } else if (g==='save') { save(1); toast('Kaydedildi'); } else return;
      saveOpt(); this.p_gear(); };
  },
  rf:{va:v=>'%'+v,vs:v=>'%'+v,vo:v=>'%'+v,cd:v=>v<10?'Yakın':v<13?'Orta':'Uzak',cs:v=>'%'+v},
});
