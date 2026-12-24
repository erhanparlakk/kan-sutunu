// Oyunun bütün içeriği: elementler, sınıflar, bölgeler, yetenekler, itemler, hikâye.
const EL = {
  ates:   {n:'Ateş',    c:'#ff5a1f', adj:'Közlü',      strong:['cimen','buz','celik']},
  su:     {n:'Su',      c:'#2f8fff', adj:'Dalgalı',    strong:['ates','toprak']},
  toprak: {n:'Toprak',  c:'#b9783a', adj:'Kayalı',     strong:['ates','zehir','celik']},
  cimen:  {n:'Çimen',   c:'#4fc23c', adj:'Filizli',    strong:['su','toprak']},
  zehir:  {n:'Zehir',   c:'#a644e0', adj:'Ağulu',      strong:['cimen','su']},
  isik:   {n:'Işık',    c:'#ffd94a', adj:'Şafaklı',    strong:['karanlik','hayalet']},
  karanlik:{n:'Karanlık',c:'#5b4a8f',adj:'Gölgeli',    strong:['isik','psisik']},
  hayalet:{n:'Hayalet', c:'#7fe3d0', adj:'Tekinsiz',   strong:['psisik','karanlik']},
  buz:    {n:'Buz',     c:'#9be4ff', adj:'Ayazlı',     strong:['ejder','cimen','hava']},
  celik:  {n:'Çelik',   c:'#a9b6c4', adj:'Örslü',      strong:['buz','ejder']},
  hava:   {n:'Hava',    c:'#c9f0e4', adj:'Rüzgârlı',   strong:['zehir','hayalet']},
  psisik: {n:'Psişik',  c:'#ff6fb5', adj:'Düşlü',      strong:['zehir','hava']},
  ejder:  {n:'Ejder',   c:'#e0314f', adj:'Pullu',      strong:['ates','su']},
};
const elMult = (a, d) => EL[a].strong.includes(d) ? 1.5 : EL[d].strong.includes(a) ? 0.67 : 1;

// Halka: her sınıf bir sonrakine üstündür.
const CLS = {
  savasci: {n:'Savaşçı', beats:'ninja',   w:'Kılıç',   ic:'sword',  c:'#c8402f', d:'Yakın dövüş, yüksek can. Kalabalığın ortasına girer.',
            hp:1.25, sp:8.4, atk:{t:.5,  m:1.15, r:3.6, melee:1}},
  okcu:    {n:'Okçu',    beats:'savasci', w:'Yay',     ic:'bow',    c:'#3f8f4a', d:'Uzaktan tek hedefe ağır hasar verir.',
            hp:1,    sp:9,   atk:{t:.55, m:1,    r:24}},
  makina:  {n:'Makina',  beats:'okcu',    w:'Top',     ic:'cannon', c:'#4d7f95', d:'Seri ateş eder, taret ve füze kullanır.',
            hp:1.1,  sp:8.2, atk:{t:.22, m:.4,   r:18}},
  buyucu:  {n:'Büyücü',  beats:'makina',  w:'Asa',     ic:'staff',  c:'#7a4fc4', d:'Alan hasarı verir, düşmanı yavaşlatır.',
            hp:.9,   sp:8.4, atk:{t:.68, m:1.1,  r:19, aoe:2.2}},
  ninja:   {n:'Ninja',   beats:'buyucu',  w:'Hançer',  ic:'dagger', c:'#3a3f52', d:'Çok hızlıdır, arkadan vurunca kritik atar.',
            hp:.95,  sp:9.8, atk:{t:.28, m:.62,  r:3.1, melee:1}},
};
const CORD = ['savasci','okcu','makina','buyucu','ninja'];
const clsMult = (a, d) => CLS[a].beats === d ? 1.25 : CLS[d].beats === a ? 0.85 : 1;

const RAR = [
  {n:'Sıradan',  c:'#b8c0bd', m:1,    p:40, bp:0},
  {n:'Nadir',    c:'#3fa7ff', m:1.3,  p:32, bp:45},
  {n:'Destansı', c:'#b45cff', m:1.7,  p:22, bp:49},
  {n:'Efsanevi', c:'#ff9d2e', m:2.3,  p:5,  bp:5},
  {n:'Ölümsüz',  c:'#ff3d5e', m:3.2,  p:1,  bp:1},
];

const STAT = {dmg:'Hasar', hp:'Can', crit:'Kritik şansı', cdr:'Bekleme azaltma', leech:'Can çalma', spd:'Hareket hızı'};

// Yetenekler skills.js ve blood.js içinde doldurulur. m: hasar çarpanı, cd: bekleme.
const SK = {};

// ring: 0 iç halka, 1 dış halka. rk: yaratık rankları.
// plan: models.js gövde tipi
const REG = [
 {id:'cimen', n:'Yeşil Ova', ring:0, rk:[1,1,2], g:['#6fbf4a','#5aa83d'], liq:'#4aa8d8', sky:['#4fa9e6','#cdeedd'], p:['tree','bush','tuft'],
  intro:'Otlar diz boyu, ama toprağın altından bir uğultu geliyor.',
  mob:[['Çiy Yapışkanı','slime','savasci'],['Yaprak Tilki','quad','ninja'],['Diken Böceği','spider','okcu']],
  boss:[['Kök Baba','golem','savasci'],['Sarmaşık Ana','serpent','buyucu'],['Yeşil Boynuz','quad','savasci']]},
 {id:'su', n:'Durgun Kıyı', ring:0, rk:[2,2,3], g:['#e0cd8f','#c9b679'], liq:'#1f86d6', sky:['#2f8ad8','#d5f1f7'], p:['palm','shell','reed'],
  intro:'Deniz çekilmiş, balıklar kumda yürümeyi öğrenmiş.',
  mob:[['Köpük','slime','buyucu'],['Kıskaç','spider','savasci'],['Kıyı Yılanı','serpent','ninja']],
  boss:[['Med Muhafızı','golem','savasci'],['Cezir Yılanı','serpent','ninja'],['Derin Şahmeran','serpent','buyucu']]},
 {id:'toprak', n:'Kızıl Kanyon', ring:0, rk:[2,3,3], g:['#c07a45','#a86338'], liq:'#8a5a34', sky:['#e09a5a','#f7dfb8'], p:['mesa','rock','cactus'],
  intro:'Kayalar geceleri yer değiştiriyor. Sabah kimse aynı yolu bulamıyor.',
  mob:[['Çakıl Çocuk','golem','savasci'],['Kum Akrebi','spider','ninja'],['Kaya Koçu','quad','savasci']],
  boss:[['Yamaç','golem','savasci'],['Akrep Bey','spider','ninja'],['Kanyon Dedesi','golem','makina']]},
 {id:'hava', n:'Yel Yaylası', ring:0, rk:[3,4,4], g:['#a9d6a6','#8fc79a'], liq:'#d9f5f2', sky:['#7cc4f0','#ffffff'], p:['mill','rock','tuft'],
  intro:'Rüzgâr burada bir şey fısıldıyor. Durup dinleyenler geri dönmedi.',
  mob:[['Esinti Kuşu','bird','okcu'],['Toz Şeytanı','ghost','buyucu'],['Yayla Atmacası','bird','ninja']],
  boss:[['Lodos','bird','okcu'],['Poyraz','bird','ninja'],['Fırtına Tuğrul','bird','buyucu']]},
 {id:'ates', n:'Kül Dağı', ring:0, rk:[4,4,5], g:['#4d3a38','#63433a'], liq:'#ff6a1a', sky:['#5a1f1c','#ff9a4d'], p:['spike','rock','ember'],
  intro:'Dağ yüz yıldır patlamamıştı. Sen doğduğun gece uyandı.',
  mob:[['Kor Yapışkanı','slime','buyucu'],['Kül Köpeği','quad','savasci'],['Alev Yarasası','bird','ninja']],
  boss:[['Ocakçı','golem','makina'],['Kızıl Tazı','quad','ninja'],['Alaz Han','human','savasci']]},
 {id:'zehir', n:'Ağu Bataklığı', ring:1, rk:[4,5,5], g:['#5d6b3a','#4b5a35'], liq:'#9a3fd0', sky:['#4d3a66','#b9c97a'], p:['shroom','deadtree','reed'],
  intro:'Suya dokunma. Dokunduysan da kimseye söyleme.',
  mob:[['Balçık','slime','buyucu'],['Ağulu Örümcek','spider','ninja'],['Bataklık Engereği','serpent','okcu']],
  boss:[['Mantar Kral','golem','buyucu'],['Sekiz Göz','spider','ninja'],['Ağu Hatun','human','buyucu']]},
 {id:'buz', n:'Ayaz Doruk', ring:1, rk:[5,6,6], g:['#eaf5fb','#cfe6f2'], liq:'#8fd8f7', sky:['#6fb0e0','#f3fbff'], p:['pine','ice','rock'],
  intro:'Soğuk, sesleri de donduruyor. Konuşulanlar baharda duyulacak.',
  mob:[['Kar Kurdu','quad','ninja'],['Buz Kabuk','golem','savasci'],['Ayaz Baykuşu','bird','okcu']],
  boss:[['Çığ','golem','savasci'],['Ak Kurt','quad','ninja'],['Ayaz Ata','human','buyucu']]},
 {id:'celik', n:'Paslı Şehir', ring:1, rk:[5,6,7], g:['#7c8288','#6b6660'], liq:'#3d4a3f', sky:['#5c6a76','#d8c7ab'], p:['pipe','gear','pylon'],
  intro:'Makinalar ustalarını bekliyor. Ustalar üç yüz yıl önce gitmiş.',
  mob:[['Hurda Tazı','quad','makina'],['Dişli Örümcek','spider','makina'],['Nöbetçi','human','okcu']],
  boss:[['Pres','golem','makina'],['Çelik Kartal','bird','okcu'],['Demir Usta','human','makina']]},
 {id:'hayalet', n:'Sessiz Mezarlık', ring:1, rk:[6,7,7], g:['#56706b','#48605f'], liq:'#7fe3d0', sky:['#27434a','#8fc7bd'], p:['grave','deadtree','lantern'],
  intro:'Taşların üstündeki isimler her gün değişiyor. Bugün birinde seninki yazıyor.',
  mob:[['Ağlayan','ghost','buyucu'],['Fener Taşıyan','human','okcu'],['Kemik Kuzgun','bird','ninja']],
  boss:[['Mezarcı','human','savasci'],['Beyaz Gelin','ghost','buyucu'],['Unutulan','ghost','ninja']]},
 {id:'psisik', n:'Düş Bahçesi', ring:1, rk:[7,7,8], g:['#e79ac4','#d07fb6'], liq:'#7a5cff', sky:['#8a5ad6','#ffd3ea'], p:['orbtree','crystal','bush'],
  intro:'Buraya uyumadan girmek imkânsız. Demek ki uyuyorsun.',
  mob:[['Düş Gözü','ghost','buyucu'],['Pembe Kedi','quad','ninja'],['Kelebek','bird','buyucu']],
  boss:[['Uykucu','golem','buyucu'],['Ayna İkizi','human','ninja'],['Düş Dokuyan','spider','buyucu']]},
 {id:'isik', n:'Şafak Tapınağı', ring:1, rk:[7,8,8], g:['#f3e3b0','#e3cd8b'], liq:'#fff3b8', sky:['#ffc861','#fffbe6'], p:['pillar','crystal','tree'],
  intro:'Güneş burada hiç batmıyor. Rahipler uykusuzluktan delirmiş.',
  mob:[['Kandil Ruhu','ghost','buyucu'],['Güneş Aslanı','quad','savasci'],['Şafak Okçusu','human','okcu']],
  boss:[['Altın Aslan','quad','savasci'],['Uykusuz Rahip','human','buyucu'],['Gün Hatun','human','okcu']]},
 {id:'karanlik', n:'Gece Ormanı', ring:1, rk:[8,9,9], g:['#2f2b45','#262338'], liq:'#120f1f', sky:['#0f0c1f','#4a3a70'], p:['deadtree','spike','eyes'],
  intro:'Fenerini söndür. Işık onları kızdırıyor.',
  mob:[['Gölge Kurdu','quad','ninja'],['Karabasan','ghost','buyucu'],['Gece Avcısı','human','ninja']],
  boss:[['Karakoncolos','golem','savasci'],['Al Karısı','ghost','buyucu'],['Erlik’in Eli','human','ninja']]},
 {id:'ejder', n:'Evren Yuvası', ring:1, rk:[9,10,10], g:['#7a3038','#5e2630'], liq:'#ffb02e', sky:['#4a1024','#ff7a5a'], p:['bones','spike','egg'],
  intro:'Dünyayı sırtında döndüren ejderin uyuduğu yer. Artık uyumuyor.',
  mob:[['Yavru Ejder','dragon','buyucu'],['Pul Şövalyesi','human','savasci'],['Kanatlı Yılan','serpent','okcu']],
  boss:[['Yedi Başın Biri','dragon','savasci'],['Altın Pul','dragon','buyucu'],['Bukrek','dragon','okcu']]},
];
REG.forEach((r,i)=>{ r.i=i; const n=r.ring?8:5, k=r.ring?i-5:i;
  r.a0=k/n*Math.PI*2; r.a1=(k+1)/n*Math.PI*2; r.mid=(r.a0+r.a1)/2; r.r0=r.ring?190:45; r.r1=r.ring?360:190; });

const FINAL = {n:'Taşyutan Evren', plan:'dragon', cls:'savasci', el:'karanlik', rk:10};

// 24x24 çizgi ikonlar
const IC = {
 sword:'M5 19l3-3M4 15l5 5M8 16L19 5V3h-2L6 14', bow:'M6 3c10 2 13 8 15 15M6 3l15 15M3 21L14 10M3 21h4M3 21v-4', staff:'M5 21L15 9M17 3a4 4 0 100 8 4 4 0 000-8',
 dagger:'M4 20l5-5M7 12l5 5M9.500 14.500L20 4l-4 9-4 4M20 4l-9 4-4 4', cannon:'M3 9h12l6-2v8l-6-2H3zM7 13v5M5 18h6', heart:'M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z',
 blood:'M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z', spin:'M12 4a8 8 0 108 8M12 8a4 4 0 104 4M20 4v8h-8', dash:'M3 8h8M3 12h5M3 16h8M12 5l7 7-7 7', shout:'M4 10v4h4l6 5V5L8 10zM17 9c1 2 1 4 0 6M20 7c2 3 2 7 0 10',
 quake:'M3 18h18M12 18l-3-5 4-3-2-6M7 18l-2-4M17 18l2-5', eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6', boot:'M7 3h6v9l7 4v4H5v-8z', arrow:'M4 20L19 5M12 5h7v7M4 16v4h4',
 tri:'M12 21V4M9 7l3-4 3 4M10 21L4 8M4 12V7l4 2M14 21l6-13M20 12V7l-4 2', rain:'M6 3v9M4 9l2 4 2-4M12 7v9M10 13l2 4 2-4M18 3v9M16 9l2 4 2-4M4 21h16', storm:'M4 6h16M6 10h12M8 14h9M10 18h5M12 21h1',
 clock:'M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l4 2', turret:'M7 20l2-7h6l2 7M8 13V8h8v5M16 10h5M5 20h14', rocket:'M12 3c4 3 5 7 4 12H8C7 10 8 6 12 3zM8 12l-3 4 3-1M16 12l3 4-3-1M10 18l2 3 2-3', shield:'M12 3l8 3c0 7-3 12-8 15-5-3-8-8-8-15z',
 beam:'M3 12h18M3 8h10M3 16h10M17 8l4 4-4 4', orb:'M12 5a7 7 0 100 14 7 7 0 000-14M9 10c1-2 3-2 4-2M3 5l2 2M21 5l-2 2', chain:'M13 2L6 13h5l-2 9 9-13h-6z', ring:'M12 4a8 8 0 100 16 8 8 0 000-16M12 9v6M9 10.500l6 3M15 10.500l-6 3',
 meteor:'M14 10a5 5 0 11-4 9 5 5 0 014-9M12 8L20 2M17 10l4-4M9 8l5-5', step:'M8 4a2 2 0 100 4 2 2 0 000-4M8 9v6l-3 5M8 15l4 5M8 11l5 2M16 5h5M17 9h4M18 13h3', shur:'M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z', smoke:'M7 18a4 4 0 010-8 5 5 0 0110-1 4 4 0 010 9z',
 cuts:'M4 20L20 4M3 12l9-9M12 21l9-9', hook:'M4 4l11 11M15 9v6H9M18 12a5 5 0 11-6 6', clone:'M9 5a2.500 2.500 0 100 5 2.500 2.500 0 000-5M4 20c0-5 2-8 5-8s5 3 5 8M16 4a2.500 2.500 0 010 5M16 11c3 0 4 4 4 9',
 armor:'M8 3l4 2 4-2 5 4-3 4v10H6V11L3 7z', amulet:'M5 3c0 6 3 9 7 9s7-3 7-9M12 12l4 4-4 5-4-5z', stone:'M12 3l7 6-3 11H8L5 9zM5 9h14M12 3l-3 6 3 11 3-11z', potion:'M9 3h6M10 3v6l-5 8c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-8V3M7 15h10',
 bag:'M5 9h14l1 12H4zM8 9c0-8 8-8 8 0M9 13h6', tree:'M12 21v-6M12 15L6 10M12 15l6-5M6 7a2 2 0 100 4 2 2 0 000-4M18 7a2 2 0 100 4 2 2 0 000-4M12 13V7M12 3a2 2 0 100 4 2 2 0 000-4', map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', gear:'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
 roll:'M4 14a7 7 0 0113-4M18 5v6h-6M4 19h15',
};
const icon = (k,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]||IC.orb}"/></svg>`;
