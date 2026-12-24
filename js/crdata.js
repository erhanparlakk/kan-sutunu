// Yaratıklar: 18 tür, tür tablosu, 300 tür yaratık, yetenekler. Tür ilişkileri 7. nesil tablosundaki gibidir, yaratıkların hepsi bu oyuna özeldir.
// c: ana, ikinci ve vurgu renkleri. s: iki kat vurduğu, w: yarım vurduğu, z: hiç etkilemediği türler.
const TY={
 nor:{n:'Normal',c:['#c9b08a','#f3e6cb','#8a6a48'],s:'',w:'kay cel',z:'hay'},
 ate:{n:'Ateş',c:['#f0652f','#ffd98a','#a32a1c'],s:'cim buz boc cel',w:'ate su kay ejd',z:''},
 su:{n:'Su',c:['#3f97e0','#d5f0ff','#1f5aa8'],s:'ate yer kay',w:'su cim ejd',z:''},
 cim:{n:'Çimen',c:['#62b34a','#e6f5b8','#2f7a3c'],s:'su yer kay',w:'ate cim zeh uca boc ejd cel',z:''},
 ele:{n:'Elektrik',c:['#f7cd35','#fff6c4','#4a4038'],s:'su uca',w:'ele cim ejd',z:'yer'},
 buz:{n:'Buz',c:['#9adcf0','#f4fdff','#4a93c4'],s:'cim yer uca ejd',w:'ate su buz cel',z:''},
 dov:{n:'Dövüş',c:['#c2553f','#f2cfae','#6b2f2a'],s:'nor buz kay kar cel',w:'zeh uca psi boc per',z:'hay'},
 zeh:{n:'Zehir',c:['#a45bc4','#ecc9f5','#5c2d7e'],s:'cim per',w:'zeh yer kay hay',z:'cel'},
 yer:{n:'Yer',c:['#cf9a55','#f2ddb0','#7d5530'],s:'ate ele zeh kay cel',w:'cim boc',z:'uca'},
 uca:{n:'Uçan',c:['#8fb4e8','#ffffff','#5670b8'],s:'cim dov boc',w:'ele kay cel',z:''},
 psi:{n:'Psişik',c:['#f07fae','#ffe3ee','#8a4fc0'],s:'dov zeh',w:'psi cel',z:'kar'},
 boc:{n:'Böcek',c:['#a3bb3a','#eef0b0','#5d6b22'],s:'cim psi kar',w:'ate dov zeh uca hay cel per',z:''},
 kay:{n:'Kaya',c:['#a8977a','#ddd0b4','#665a48'],s:'ate buz uca boc',w:'dov yer cel',z:''},
 hay:{n:'Hayalet',c:['#7468b8','#cfc6f5','#3d3470'],s:'psi hay',w:'kar',z:'nor'},
 ejd:{n:'Ejderha',c:['#5a62d6','#f0c96a','#33307e'],s:'ejd',w:'cel',z:'per'},
 kar:{n:'Karanlık',c:['#4d4658','#a89bb8','#c23b4a'],s:'psi hay',w:'dov kar per',z:''},
 cel:{n:'Çelik',c:['#9fb0bf','#e3ecf2','#566674'],s:'buz kay per',w:'ate su ele cel',z:''},
 per:{n:'Peri',c:['#f3a8c8','#fff0f6','#c25a92'],s:'dov ejd kar',w:'ate zeh cel',z:''},
};
const TYK=Object.keys(TY); for (const t of TYK) for (const k of 'swz') TY[t][k]=TY[t][k]?TY[t][k].split(' ').filter(Boolean):[];
const tMul=(a,ts)=>ts.reduce((m,d)=>m*(TY[a].s.includes(d)?2:TY[a].w.includes(d)?.5:TY[a].z.includes(d)?0:1),1);
const EL2T={ates:'ate',su:'su',toprak:'yer',cimen:'cim',zehir:'zeh',isik:'per',karanlik:'kar',hayalet:'hay',buz:'buz',celik:'cel',hava:'uca',psisik:'psi',ejder:'ejd'};
const T2EL={ate:'ates',su:'su',yer:'toprak',kay:'toprak',cim:'cimen',boc:'cimen',zeh:'zehir',per:'isik',ele:'isik',kar:'karanlik',hay:'hayalet',buz:'buz',cel:'celik',uca:'hava',nor:'hava',psi:'psisik',ejd:'ejder',dov:'ejder'};
// Bölgelerde yaşayan türler (ilk yazılan daha sık).
const HAB={cimen:['cim','boc','nor'],su:['su'],toprak:['yer','kay','dov'],hava:['uca','ele','nor'],ates:['ate','kay'],zehir:['zeh','boc'],buz:['buz','su'],celik:['cel','ele'],hayalet:['hay'],psisik:['psi'],isik:['per','nor'],karanlik:['kar'],ejder:['ejd','dov']};
// Yetenekler. Her tür için üç kademe, kademede iki seçenek: [ad, biçim]. m yakın, s mermi, a alan, b gökten.
const MV={
 nor:[[['Omuz Darbesi','m'],['Pençe Atışı','m']],[['Hızlı Dalış','m'],['Kükreme Dalgası','a']],[['Dağ Deviren','m'],['Yankı Patlaması','a']]],
 ate:[[['Kıvılcım','s'],['Köz Isırığı','m']],[['Alev Topu','s'],['Kor Çemberi','a']],[['Yanardağ Nefesi','a'],['Güneş Yağmuru','b']]],
 su:[[['Su Fişeği','s'],['Köpük Tokadı','m']],[['Girdap','a'],['Basınçlı Akıntı','s']],[['Dev Dalga','a'],['Sağanak Mızrağı','b']]],
 cim:[[['Yaprak Bıçağı','s'],['Sarmaşık Kırbacı','m']],[['Diken Yağmuru','b'],['Tohum Topu','s']],[['Orman Öfkesi','a'],['Güneş Işını','s']]],
 ele:[[['Çıtırtı','s'],['Şok Pençesi','m']],[['Yıldırım Zinciri','b'],['Kıvılcım Topu','s']],[['Gök Gürlemesi','b'],['Fırtına Çekirdeği','a']]],
 buz:[[['Buz İğnesi','s'],['Kırağı Dişi','m']],[['Dolu Yağmuru','b'],['Donuk Soluk','s']],[['Kutup Fırtınası','a'],['Buzul Çöküşü','b']]],
 dov:[[['Seri Yumruk','m'],['Topuk Darbesi','m']],[['Kaya Kıran','m'],['Döner Tekme','a']],[['Yer Titreten Yumruk','a'],['Son Hamle','m']]],
 zeh:[[['Zehirli İğne','s'],['Asit Tükürüğü','s']],[['Çamur Bombası','s'],['Duman Örtüsü','a']],[['Ağu Seli','a'],['Zehir Yağmuru','b']]],
 yer:[[['Kum Fırlatma','s'],['Toprak Pençesi','m']],[['Çukur Tuzağı','a'],['Çamur Mızrağı','s']],[['Deprem','a'],['Kum Hortumu','a']]],
 uca:[[['Kanat Darbesi','m'],['Rüzgâr Kesiği','s']],[['Hava Oku','s'],['Dalış','m']],[['Kasırga','a'],['Gök Yarığı','b']]],
 psi:[[['Zihin Dürtüsü','s'],['Düş Dokunuşu','m']],[['Akıl Işını','s'],['Bükülme','a']],[['Zihin Fırtınası','a'],['Yıldız Düşümü','b']]],
 boc:[[['Çene Kıskacı','m'],['İpek Mermisi','s']],[['Sürü Saldırısı','a'],['Boynuz Hücumu','m']],[['Kovan Öfkesi','a'],['Kanat Çığlığı','s']]],
 kay:[[['Taş Atışı','s'],['Kaya Kafası','m']],[['Kaya Yağmuru','b'],['Sivri Taşlar','a']],[['Çığ','a'],['Dağ Mızrağı','b']]],
 hay:[[['Gölge Pençesi','m'],['Ürperti','s']],[['Gölge Küresi','s'],['Lanet Halkası','a']],[['Ruh Seli','a'],['Gece Yarısı Eli','b']]],
 ejd:[[['Pul Kesiği','m'],['Ejder Soluğu','s']],[['Ejder Pençesi','m'],['Mavi Alev','s']],[['Gök Taşı','b'],['Ejder Kasırgası','a']]],
 kar:[[['Sinsi Isırık','m'],['Kara Fişek','s']],[['Gece Darbesi','m'],['Karanlık Dalga','a']],[['Tutulma','a'],['Kara Mızrak','b']]],
 cel:[[['Metal Pençe','m'],['Çivi Atışı','s']],[['Demir Kuyruk','m'],['Ayna Işını','s']],[['Örs Düşüşü','b'],['Çelik Fırtınası','a']]],
 per:[[['Pırıltı','s'],['Tatlı Tokat','m']],[['Ay Işığı','s'],['Peri Halkası','a']],[['Yıldız Yağmuru','b'],['Şafak Patlaması','a']]],
};
// Aileler: tür/ikinci tür|gövde|Ad:not|Ad:not|Ad:not
const CRFAM=`
cim/|quad|Filizpati:Sırtındaki filiz yağmurdan önce açılır.|Yaprakyele:Yelesindeki yaprakları tek tek sayarak uyur.|Ormanhan:Geçtiği yolda bir hafta içinde ağaç biter.
ate/|quad|Közcük:Kuyruğundaki kıvılcımla kendi yemeğini ısıtır.|Közkuyruk:Kızınca kuyruğu uzar, üşüyünce kısalır.|Yangınyele:Yelesinin ateşi gece üç köyden görünür.
su/|fish|Damlagöz:Gözyaşı tatlı sudur, çölde içilebilir.|Akıntıyüzgeç:Nehrin yönünü değiştirecek kadar hızlı döner.|Derinçene:Dibe indiğinde balıklar göç eder.
ate/kay|turtle|Lavcık:Kabuğu soğudukça uykusu gelir.|Magmakabuk:Kabuğundaki çatlaklardan yaşı okunur.|Volkankaplı:Yüz yılda bir öksürür, o gün dağ patladı sanılır.
ate/uca|bird|Kıvılcıvciv:Yumurtasını kendi ısısıyla çatlatır.|Alazkanat:Uçarken arkasında ince bir duman çizer.|Küldoğan:Külden yuva yapar, her bahar yeniden yakar.
ate/dov|biped|Kibritçik:Avuçlarını sürtüp kıvılcım çıkarmayı oyun sanır.|Meşalbaz:Yumruğu kor gibidir, demiri eğer.|Fırınpençe:Demirciler onun yanında örs kurar.
ate/hay|ghost|Mumcan:Erimiş mumdan doğar, rüzgârdan korkar.|Şamdanruh:Boş evlerin ışığını o yakar.
ate/zeh|blob|Kordamla:Yerdeki izini bir saat boyunca basılmaz hâle getirir.|Ziftalev:Gövdesi zift gibi yapışır, sonra tutuşur.
su/psi|squid|Püskülcük:Mürekkebiyle suya küçük resimler çizer.|Dalgakol:Kolları birbirinden habersiz avlanır.|Girdapbaş:Düşündüğünde çevresindeki su döner.
su/yer|quad|Çamurpati:Yıkanmayı sevmez, kuruyunca kaşınır.|Balçıksırt:Sırtında kurbağalar kışlar.|Selgövde:Bataklığın suyunu bir solukta çeker.
su/cel|crab|Kıskaççık:Kıskacı kendinden büyük, yan yan taşır.|Zırhkıskaç:Batık gemilerin çivilerini kabuğuna çakar.|Çapaavcı:Çapa zincirini tek hamlede koparır.
su/|turtle|Köpükçük:Uyurken burnundan baloncuk çıkar.|Kabarcıkkale:Tehlike anında kendini dev bir baloncuğa kapatır.
su/uca|bird|Martıcık:Balıkçılardan ekmek değil hikâye çalar derler.|Fırtınagaga:Fırtınanın gözünde uyur.
cim/zeh|plant|Mantarcık:Şapkasını yağmurda şemsiye diye ödünç verir.|Sporluk:Hapşırınca bütün tarla uyur.|Ağubahçe:Sırtındaki bahçede yalnızca zehirli çiçek yetişir.
cim/dov|biped|Bambucan:Günde bir karış uzar, akşam geri kısalır.|Sazdövüş:Bambu sopasını dişleriyle yontar.|Korukollu:Kollarıyla devrilen ağacı yerine diker.
cim/per|plant|Tomurcan:Güneş doğana kadar gözünü açmaz.|Yaprakbale:Rüzgâr esince durmadan döner.|Gülsultan:Kokusunu duyan kavga ettiğini unutur.
cim/|snake|Sarmaşa:Dala dolanıp dal taklidi yapar.|Dikensarma:Pulları kuruyunca diken olur.
cim/yer|turtle|Yosuncuk:Üstünde yosun bitince büyüdüğüne inanır.|Tepekabuk:Yolcular onu tepe sanıp üstünde çadır kurar.
ele/|quad|Çıtpati:Tüyleri sürtünce küçük şimşekler çakar.|Voltkulak:Kulaklarıyla yaklaşan fırtınayı dinler.|Şimşekyele:Koştuğunda sesi kendinden sonra gelir.
ele/uca|bird|Telkuşu:Tellerin üstünde şarj olur.|Akımkanat:Kanat çırpınca yakındaki lambalar yanar.|Gökçarpan:Yıldırımı gagasıyla yakalar.
ele/cel|orb|Pilcik:Boşalınca gri, dolunca sarı olur.|Bobinya:Çevresindeki çivileri kendine çeker.|Santralon:Tek başına bir köyü bir kış aydınlatır.
ele/su|fish|Kıvrılcan:Suya değen her şeyi gıdıklar.|Zapbalığı:Karnındaki ışıkla avını çağırır.|Voltderya:Denize indiğinde yüzey mavi mavi yanar.
ele/|biped|Statikcan:Saçları hiç yatmaz.|Elektropençe:El sıkıştığı kişi iki gün titrer.
ele/boc|bug|Ampulcek:Karnı karanlıkta kitap okutacak kadar parlar.|Jeneböcek:Sürüsüyle dönerek elektrik üretir.
buz/|quad|Karpati:Ayak izinde kar tanesi kalır.|Ayazyele:Soluğu havada asılı kalır.|Kutuphan:Yürüdüğü göl ortasından kırılmaz.
buz/uca|bird|Kırağıcık:Tüyleri güneşte bile çözülmez.|Buzgagalı:Gagasıyla buza yüz yıllık çizikler atar.|Tipikanat:Kanat çırpınca kar yatay yağar.
buz/su|fish|Buzgil:Donmuş gölün altında güneş arar.|Buzuldiş:Buzu alttan dişleyip açar.|Kutupbalina:Şarkısı duyulunca avcılar kayığı çeker.
buz/per|ghost|Karcan:İlk karla doğar, adını kimse sormaz.|Ayazperi:Cama çiçek desenini o çizer.|Kışnaz:Dans ettiği yerde kış iki hafta uzar.
buz/kay|golem|Saçakçık:Damdan düşünce ağlamaz, çoğalır.|Buzultaş:İçinde bin yıllık bir yaprak saklar.
buz/dov|biped|Kartopan:Kendi kafasını topmuş gibi yuvarlar.|Çığpençe:Bağırmaz, çünkü çığın nedeni odur.
dov/|biped|Yumrukçuk:Kendi gölgesiyle antrenman yapar.|Tekmebaz:Bir ağacı aynı yerinden bin kez tekmeler.|Pehlivan:Yenildiği gün rakibine kemerini verir.
dov/|quad|Boynuzcan:Oynarken bile kafa atar.|Toslakoç:Duvarın sesinden kalınlığını anlar.|Kalekıran:Kapı onun için bir öneridir.
dov/kar|biped|Çeteci:Çaldığı elmanın yarısını geri bırakır.|Sokakpençe:Kaybettiği dövüşü üç gün anlatmaz.|Gecedöven:Yalnızca kendinden büyüklerle dövüşür.
dov/boc|bug|Selamcık:Saldırmadan önce eğilip selam verir.|Kılıçböcek:Ön kollarını taşta biler.
dov/su|crab|Boksiyengeç:Yan yürür, düz vurur.|Yumrukıskaç:Kıskacını kapatınca suda patlama sesi çıkar.
dov/yer|golem|Kilcan:Kilden yapılmış, güneşte sertleşir.|Güreştaş:Ayağını yere vurunca minder kurulur.
zeh/|blob|Ağudamla:Dokunduğu kaşığı eritir, sonra üzülür.|Balçıkağu:Çöp yığınında kral sayılır.|Zehirsel:Aktığı yerde ot üç yıl bitmez.
zeh/|snake|Tıslacık:Tıslamayı aynada öğrenir.|Ağudiş:Dişinden damlayan şey ilaç da olur.|Engerekhan:Bakışı bile uyuşturur.
zeh/uca|moth|Tozkanat:Kanat tozu hapşırtır.|Kâbuskelebek:Kondukları yatakta kötü rüya görülür.|Ağuperde:Kanatlarındaki gözler gerçekten bakar.
zeh/kar|quad|Kokarcık:Kokusunu utanınca salar.|Leşyele:Yelesi zehre batırılmış diken gibidir.|Vebakurt:Ulumasını duyan süt ekşir.
zeh/yer|bug|Akrepçik:Kuyruğunu kendine batırmamayı zor öğrenir.|Çölkancası:Kumun altında ay sayar.
zeh/su|squid|Denizağu:Şeffaftır, yalnızca iğnesi görünür.|Medusana:Kolları gövdesinden bir gün sonra gelir.
yer/|quad|Köstepati:Gözünü yalnızca toprağın altında açar.|Tünelburun:Bir gecede köyün altını dolaşır.|Yeryaran:Kazdığı tünel sonradan nehir olur.
yer/kay|golem|Tozcan:Rüzgârda biraz eksilir.|Kumyürek:Göğsünde bir kum saati döner.|Çölbekçi:Kervanlar yolunu onun gölgesine göre bulur.
yer/ejd|snake|Kumkıvrık:Kumda yüzer, suda batar.|Çukuryılan:Açtığı çukura kendi düşer.|Dünkıvrım:Uyandığında haritalar yeniden çizilir.
yer/dov|biped|Kangurcan:Kesesinde taş biriktirir.|Zıpyumruk:Düştüğü yerde iz değil çukur bırakır.
yer/ele|bug|Kazböcek:Toprağın altında kablo arar.|Matkapkın:Boynuzu dönerken yerden kıvılcım çıkar.
yer/hay|ghost|Testicik:Kırık bir testinin içinde yaşar.|Kumhayalet:Kurumuş kuyuların başında bekler.
uca/nor|bird|Serçecan:Sabah ilk o öter, sonra geri uyur.|Yelkanat:Rüzgârı arkasına almadan havalanmaz.|Göktuğrul:Kanat açınca tarlanın yarısı gölgede kalır.
uca/|moth|Pamukuçan:Bulut parçası sanılıp ıslanır.|Bulutkanat:Kanadını silkince yağmur yağar.|Göksüzül:Yere hiç inmediği söylenir.
uca/kar|bird|Kargacan:Parlak düğme toplar, sayısını bilir.|Gölgegaga:Taklit ettiği ses sahibini bile kandırır.|Karakuzgun:Üç kez öterse yolunu değiştir.
uca/dov|bird|Horozcuk:Kendi sesinden cesaret alır.|Mahmuzkanat:Mahmuzuyla kayaya adını yazar.
uca/per|moth|Tülkanat:Kanadından bakınca renkler değişir.|Seherböceği:Yalnızca şafakta görünür.
uca/buz|bird|Akpelikan:Gagasında kar taşır.|Zirvekanat:Dağın doruğunda tek ayak uyur.
psi/|biped|Düşçük:Uyurken yerden bir karış yükselir.|Rüyabaz:Başkasının rüyasına kapıyı çalıp girer.|Bilgehan:Soruyu sen sormadan yanıtlar.
psi/per|quad|İncecan:Sevdiği kişinin adını duyunca parlar.|Kristalyele:Boynuzu yalana sararır.|Düşboynuz:Gözlerine bakan çocukluğunu hatırlar.
psi/|orb|Gözcük:Kırpmayı bilmez.|Üçgöz:Üçüncü gözü yarını görür, bugünü kaçırır.|Kâhinküre:İçinde küçük bir gökyüzü döner.
psi/uca|bird|Baykuşçuk:Başını tam tur çevirebildiğini yeni öğrendi.|Kehanetkuş:Tüyünün yönü karar vermeye yardım eder.
psi/su|squid|Beyincik:Kendini suya düşmüş bir fikir sanır.|Zihinkol:Altı kolu altı ayrı kitap okur.
psi/hay|ghost|Fısıltıcık:Söylediğini yalnızca bir kişi duyar.|Akılçalan:Unuttuğun kelimeler onda durur.
boc/|bug|Tırtılcık:Yediği yaprağın rengini alır.|Kozabek:İçinden müzik sesi gelir.|Boynuzbeyi:Kendi ağırlığının yüz katını iter.
boc/uca|moth|Yusufcan:Suyun üstünde dört kanatla durur.|Zarkanat:Kanat sesi uykuyu getirir.|Yelyusuf:Göz açıp kapayana dek üç kez döner.
boc/zeh|bug|Ağcık:Ördüğü ilk ağa kendi takılır.|Ağustası:Ağının titreşiminden kim olduğunu anlar.|Kraliçeağ:Mağaranın tavanını tek ağla kaplar.
boc/cel|bug|Demirböcü:Kabuğu çiviyle çizilmez.|Zırhböcek:Kapandığında kapı kilidi gibi tıklar.
boc/cim|bug|Yapraktaklit:Saklandığı dalda unutulur.|Dalbükücü:Bir korunun bütün dallarını o budar.
boc/per|moth|Uğurcuk:Omzuna konarsa dilek tut.|Şanskanat:Üstündeki benekler her gün yer değiştirir.
kay/|golem|Çakılcan:Dereye düşünce yuvarlak çıkar.|Kayabek:Uyurken üstünde keçiler otlar.|Dağyürek:Kalbi bir günde dört kez atar.
kay/uca|dragon|Taşkanat:Uçamaz ama düşmeyi iyi bilir.|Fosilkuş:Kemikleri kayadan uyandı.|Eskidev:Gölgesi bin yıl öncesine ait.
kay/yer|quad|Tostaş:Başını taşa değil, taşı başına vurur.|Boynuzkaya:Boynuzunda çağların çizgileri okunur.|Kırıkdağ:Koşusu haritada fay hattı diye geçer.
kay/per|orb|Kristalcik:Güneşte tavana gökkuşağı düşürür.|Elmasgöz:Sertliği kadar da naziktir.
kay/su|crab|Mercancık:Sırtında küçük bir resif büyütür.|Resifkale:Balıklar onun üstünde mahalle kurar.
kay/ele|orb|Mıknatuz:Pusulaları şaşırtmayı sever.|Manyakaya:Çevresinde taşlar halka olup döner.
hay/|ghost|Ürkücük:Kendini korkutunca kaybolur.|Perdehay:Rüzgârsız günde oynayan perde odur.|Gecekral:Saat on ikide tacını takar.
hay/zeh|ghost|Dumancan:Kahkahası odada bir gün kalır.|Sisgezen:Sisin içinde yürüyen ayak sesi onundur.|Kâbusbey:Rüyanın en sessiz yerinde bekler.
hay/cel|golem|Zırhçık:İçi boş küçük bir miğfer, ama gururlu.|Paslışövalye:Eski sahibinin yeminini tutar.|Boşlukzırh:Zırhın içine bakan kendini görür.
hay/cim|plant|Kabakcan:Çürümeyen tek kabaktır.|Köklüruh:Mezarlık ağaçlarının köküyle konuşur.
hay/ate|orb|Feneruh:Yolunu kaybedene ışık tutar, bazen yanlış yöne.|Cinfener:Yanında gölgeler iki tanedir.
hay/|quad|Mırıltıcık:Mırıltısı duyulur, kendisi görünmez.|Dokuzcan:Dokuzuncu canını kimseye göstermez.
ejd/|dragon|Pulcuk:Uçmayı yataktan atlayarak dener.|Pulkanat:Pulları her dolunayda yenilenir.|Evrenhan:Kanat sesi gök gürültüsünden önce duyulur.
ejd/su|snake|İnciyılan:Boynunda bir inci taşır, kimseye vermez.|Dereejderi:Şelaleyi tersine çıkar.|Yağmurhan:Ona dua eden köy sel görmüş.
ejd/kar|dragon|Karapul:Isırarak tanışır.|Gecekanat:Ay ışığında tek kanadı görünür.|Zifirhan:Gölgesi kapıdan kendisinden önce girer.
ejd/kay|dragon|Dişçik:Taşa diş biler.|Koçbaşejder:Kafa attığı kayada vadi açılır.
ejd/cim|quad|Salyacan:Ağzının suyu gübre yerine geçer.|Bağejderi:Kuyruğunda her güz elma yetişir.
ejd/per|moth|Tüyejder:Bulut tüyünden yastık olur.|Şarkıkanat:Şarkısını duyan kılıcını indirir.
kar/|quad|Geceyavru:Karanlıkta yalnızca gözleri yürür.|Ayizi:Alnındaki hilal aya göre dolar.|Karakağan:Sürüsü yok, takipçileri var.
kar/uca|bird|Yarasacık:Baş aşağı güler.|Kanatkara:Sessizliği duyarak uçar.|Kangece:Kan Sütunu’nun üstünde döndüğü görülmüş.
kar/dov|biped|Maskecik:Maskesinin altında bir maske daha var.|Pususever:Üç adım sonra nerede olacağını bilir.|Gölgeusta:Vurduğu yer akşama ağrır.
kar/ate|quad|Cehencik:Nefesi kükürt kokar, huyu iyidir.|Zindankurt:Zinciri kendi seçti.
kar/su|fish|Dişbalık:Gülümsemesi yanlış anlaşılır.|Karanyüz:Deniz fenerlerini söndürüp eğlenir.
kar/psi|squid|Tersmürek:Baş aşağı yüzer, doğrusu bu sanır.|Aklıkara:Işıklarıyla uyutur, cebini boşaltır.
cel/|golem|Somuncuk:Bir vidası hep eksiktir.|Zırhbekçi:Nöbetini paslanana kadar bırakmaz.|Demirkale:Ordular onun arkasına sığmış.
cel/uca|bird|Tenekekuş:Sabah öterken paslı kapı sesi çıkarır.|Jiletkanat:Kanadının kenarı saç teli böler.|Çelikkartal:Tüyü düşünce yere saplanır.
cel/kay|turtle|Örscük:Demirciler onu uyurken kullanır.|Cevherkabuk:Kabuğunda altın damarı aranır.|Madenbaba:Yediği cevheri kabuğunda saklar.
cel/psi|orb|Çanlık:Kendi sesinden ürker.|Tunççan:Çalınca yağmur duasına çıkılır.
cel/per|biped|Anahtarcık:Kaybolan anahtarları boynuna asar.|Kilitperi:Açamadığı tek kapı kendi evidir.
cel/ejd|dragon|Zırhpul:Hurdalıkta büyür.|Hurdaejder:Kanadı eski bir köprüden yapılma.|Alaşımhan:Soluğu kaynak ateşi gibi mavidir.
per/|biped|Pırıltıcık:Güldüğünde burnu parlar.|Yıldızbale:Dönerken yıldız tozu saçar.|Ayperi:Dolunayda herkes onu kendine bakıyor sanır.
per/nor|quad|Ponponcuk:Kuyruğunu kovalarken uyuyakalır.|Kurdelepati:Kurdelesiyle senin elini tutar.|Tatlıyele:Yanında kimse sesini yükseltmez.
per/uca|bird|Şekerkuş:Tüyü pamuk şeker tadındadır derler.|Şafakkuğu:Suya değmeden yüzer.|Melekkanat:Tüyünü yastığa koyan iyi uyur.
per/su|fish|Balonbalı:Sevinince iki katına çıkar.|Denizinci:Kabuğunda duyduğu şarkıları saklar.
per/cim|plant|Yoncacan:Dördüncü yaprağını şans getirsin diye saklar.|Baharperi:Uyandığı gün cemre düşer.
nor/|quad|Tostpati:Kulağının arkası hep tarçın kokar.|Fındıkkuyruk:Sakladığı fındıkları unutup orman yetiştirir.|Bozkırhan:Bozkırın bir ucundan öbürünü koklar.
nor/|biped|Uykucan:Günde yirmi saat uyur, dördünde esner.|Göbekbey:Göbeğinde davul çalınır.|Koçaman:Üstünde uyuyan çocukları uyandırmaz.
nor/|quad|Tavşancık:Kulakları birbirine küsebilir.|Uzunkulak:İki vadi öteyi dinler.|Rüzgârkulak:Koşarken kulaklarıyla yön verir.
nor/per|blob|Pofuduk:Sıkınca iç geçirir.|Kocapofuduk:İçine düşen kediyi üç gün sonra bulmuşlar.
nor/dov|biped|Maymuncan:Gördüğü her hareketi bir kez dener.|Kuyrukusta:Kuyruğuyla çay ikram eder.
per/psi|squid|Fenercan:Suyun üstünde yürüyen ışık odur.|Düşfener:Kollarındaki ışıklar dilek sayar.|Ayfener:Gelgiti çağıran dansı bilir.
nor/kay|turtle|Hantalcık:Koşuya hep dünden çıkar.|Yavaşbey:Geç kalır ama mutlaka gelir.
boc/su|crab|Sukoşan:Suyun üstünde batmadan koşar.|Gölbekçi:Nilüferin altından bütün gölü yönetir.
nor/uca|dragon|Tüylükuyruk:Süzülür ama uçtuğunu söyler.|Gökgezer:Sırtında bir çocuk taşıyabilir, iki değil.
`.trim().split('\n');
// Türlerin efsaneleri: evrimleri yok, mührü kırılmış bölgede çok seyrek görünür.
const CRLEG=`
nor/|dragon|Akboz Ata:Dünyanın ilk hayvanı olduğunu söylemez, sorulursa susar.
ate/ejd|dragon|Odhan:İlk ateşi insanlara o verdi, geri istemedi.
su/psi|snake|Derinhan:Denizin dibindeki sessizlik onun nefesidir.
cim/per|quad|Yeşilkut:Bastığı yerde kuruyan tohum uyanır.
ele/ejd|dragon|Yıldırhan:Gökyüzünde bir kez görünür, yarası yıllarca kalır.
buz/hay|bird|Ayazata:Kışın başını ve sonunu o ilan eder.
dov/cel|biped|Alperen:Hiç kaybetmedi, hiç övünmedi.
zeh/ejd|snake|Ağuhan:Dişinin birinde ölüm, öbüründe ilacı durur.
yer/cel|golem|Yerbasan:Kıtaların yerinde durması onun işidir.
uca/ele|bird|Tuğkanat:Kanadının altında dört rüzgâr dinlenir.
psi/cel|orb|Gözelhan:Bütün rüyaların aynı anda açıldığı yerde durur.
boc/dov|bug|Kalkanbey:Ordu geçerken karıncalara yol açtırır.
kay/hay|golem|Balbalhan:Taş ataların nöbetini hiç bırakmadı.
hay/kar|ghost|Körağ:Kan Sütunu’ndan önce burada o vardı.
ejd/uca|dragon|Gökevren:Kuyruğu ufkun bir ucunda, başı öbür ucunda.
kar/ate|quad|Tutulgan:Güneşi bir kez ısırdı, tadını beğenmedi.
cel/ate|golem|Ergenek:Demir dağı eriten ocak onun göğsündedir.
per/psi|moth|Umaykut:Yeni doğanların uykusunu kanadıyla örter.
`.trim().split('\n');
const SP=[], FAMS=[];
{ const R=rng(77), add=(l,leg)=>{ const [ty,plan,...st]=l.split('|'), t=ty.split('/').filter(Boolean), f=FAMS.length, n=st.length, sd=(R()*1e6)|0, ids=[], bias=[R()-.5,R()-.5,R()-.5,R()-.5].map((v,i,a)=>v-a.reduce((x,y)=>x+y)/4);
  st.forEach((q,g)=>{ const k=q.indexOf(':'), i=SP.length, bst=leg?100:(n===3?[50,68,87]:[54,82])[g]+Math.round(R()*6-3), s=bias.map(b=>Math.max(28,Math.round(bst*(1+b*.62))));
    // Yakalama oranı ve evrim seviyesi Ultra Moon ortalamalarından: 3 aşamalı 180/90/45, 2 aşamalı 190/60, efsane çok düşük.
    const cr=leg?10:(n===3?[180,90,45]:[190,60])[g]; SP.push({i,no:String(i+1).padStart(3,'0'),n:q.slice(0,k),d:q.slice(k+1),t,plan,g,of:n,f,sd,leg:!!leg,bst,s,cr,mv:null}); ids.push(i); });
  const a=n===3?12+(sd%8):18+(sd%11); ids.forEach((i,g)=>{ const s=SP[i]; s.from=g?ids[g-1]:-1; s.to=g<n-1?ids[g+1]:-1; s.ev=g<n-1?(g===0?a:a+15+(sd>>3)%7):0; });
  const cov=t[1]||{nor:'yer',ate:'yer',su:'buz',cim:'zeh',ele:'cel',buz:'su',dov:'kay',zeh:'kar',yer:'kay',uca:'dov',psi:'per',boc:'zeh',kay:'yer',hay:'kar',ejd:'ate',kar:'zeh',cel:'kay',per:'psi'}[t[0]];
  ids.forEach(i=>{ const s=SP[i], v=[sd&1,sd>>1&1,sd>>2&1]; s.mv=[[t[0],0,v[0]],[cov,1,v[1]],[t[0],2,v[2]]].map(([ty,k,j],x)=>({ty,k,n:MV[ty][k][j][0],f:MV[ty][k][j][1],pw:[1,1.8,3.1][x],cd:[0,4.5,10][x]})); }); FAMS.push(ids); };
  CRFAM.forEach(l=>add(l)); CRLEG.forEach(l=>add(l,1)); }
const spReg=s=>REG.filter(r=>HAB[r.id].includes(s.t[0]));
