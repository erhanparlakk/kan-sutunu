// Her ailenin hikâyesi, ailenin ilk biçiminin adıyla
const CRST=Object.fromEntries(`
Filizpati:Kuraklık yılında bir çocuk, son suyunu yolda bulduğu yavruya içirdi. Sabah olduğunda yavrunun sırtında bir filiz, köyün ortasında bir pınar vardı.
Közcük:Bir demirci sönmek üzere olan ocağına üflerken külün içinden iki göz açıldı. O günden beri aile, kendisini uyandıran ocağın yanından uzaklaşmaz.
Damlagöz:Suyu kesilen bir vadi için üç gün ağladığı anlatılır. Gözyaşları birikip dere oldu, dere de hâlâ onun adıyla çağrılır.
Lavcık:Yanardağ patlamadan önce köylüleri yamaçtan aşağı sürdü, herkes ona kızdı. Ertesi gün dönecek ev kalmamıştı ama eksik olan kimse de yoktu.
Kıvılcıvciv:Bir yolcu soğuktan ölmek üzereyken cebindeki yumurta çatladı. İçinden çıkan yavru sabaha kadar göğsünde yanmadan parladı.
Kibritçik:Dövüşmeyi bir demircinin çekicini izleyerek öğrendi. Aile bugün bile yumruk atmadan önce örse vurur gibi üç kez sayar.
Mumcan:Yaşlı bir kadın, denizden dönmeyen oğlu için her gece mum yaktı. Kadın öldükten sonra mum yanmaya devam etti ve pencereden inip yürüdü.
Kordamla:Bir simyacı sönmeyen ateş ararken kazanını devirdi. Yere dökülen şey simyacıdan önce kapıya vardı.
Püskülcük:Batan bir geminin kaptanı seyir defterini ona emanet etti. Sayfalardaki haritaları hâlâ kumun üstüne mürekkebiyle çizer.
Çamurpati:Sel geldiğinde bir ahırın hayvanlarını sırtında taşıdı. Çamur üstünde kurudu, o da nişan gibi taşımayı seçti.
Kıskaççık:Ganimet peşindeki dalgıçlar batık gemilerde hep onun izine rastlar. Söktüğü her çivi için denize bir inci bıraktığı söylenir.
Köpükçük:İki balıkçı köyü onun gölü için savaşa hazırlanıyordu. Gölü tek bir baloncukla kapatıp barışana kadar açmadı.
Martıcık:Fenercinin anlattığı masalları dinleyip limandan limana taşır. Bir masalın sonu değişmişse suçlusu bu ailedir.
Mantarcık:Bir ordu geceyi onların ormanında geçirdi ve üç gün uyudu. Uyandıklarında savaş bitmişti, kimse neden geldiğini hatırlamadı.
Bambucan:Yaşlı bir usta öğrencisi kalmayınca bambulara ders verdi. Rüzgârda sallanıyor sandığı filizler ondan iyi dövüşür oldu.
Tomurcan:Küs iki kardeşin arasındaki duvarın dibinde açtı. Kokusu iki tarafa da ulaşınca duvarı birlikte yıktılar.
Sarmaşa:Terk edilmiş bir kaleyi yüz yıl boyunca tek başına tuttu. Kapıyı açmaya gelenler onu hep sarmaşık sanıp budamaya kalktı.
Yosuncuk:Bir kervan akşam kurduğu çadırı sabah başka bir vadide buldu. O gün bugündür kervancılar tepelere selam vermeden konaklamaz.
Çıtpati:Bir çoban fırtınada kaybolan köpeğini ararken onu buldu. Tüyleri diken diken, dört bir yanı kıvılcım içindeydi ama kuyruğunu sallıyordu.
Telkuşu:Eskiler ilk telleri onların tüneyip durduğu yollara çekti. Haberin nereye gittiğini bilmek isteyen, sürünün uçtuğu yöne bakar.
Pilcik:Kan Sütunu’nun ışığı azaldığı gece gökten düştü. Köylüler sönen fenerlerinin yerine onu astı, o da ses etmedi.
Kıvrılcan:Karanlık sularda yolunu yitiren balıkçılar onun ışığını izledi. Kimi eve vardı, kimi ise onun karnını doyurdu.
Statikcan:Yıldırım düşen bir ağacın kovuğunda bulundu, elleri ağacı bırakmıyordu. Ağaç o bahar her zamankinden erken çiçek açtı.
Ampulcek:Bir öğrenci geceleri onun ışığında okudu ve bilge oldu. İlk kitabını kavanozdan salıverdiği böceğe adadı.
Karpati:Tipide donmak üzere olan bir kızın çevresinde sabaha dek döndü. Kar dört yanı doldurdu, bir tek onun çizdiği halkaya düşmedi.
Kırağıcık:Kış, ülkenin üstünden geçerken bir tüyünü düşürdü. Tüy erimedi, yuva yaptı.
Buzgil:Donmuş gölün altında bir ömür güneş aradı. Bir gün bir çocuk buza delik açtı ve ışık ilk kez ona değdi.
Karcan:Adını soran ilk kişiye bütün kışı anlatacağını söyler. Şimdiye kadar herkes korkup kaçtığı için hikâye yarım kaldı.
Saçakçık:Buzulun içindeki yaprağın hangi ağaçtan düştüğünü öğrenmek ister. Bu yüzden her ormanın kıyısında bir gece durur.
Kartopan:Bir köy her kış çığ altında kalırdı. Aile yamaca yerleştiğinden beri kar oraya sormadan inmez.
Yumrukçuk:Kendi gölgesini bir türlü yenemeyince dünyayı dolaşıp usta aradı. Döndüğünde gölgesi onu selamladı.
Boynuzcan:Bir kuşatmada kapıyı kıramayan komutan ona yalvardı. Kapıyı kırdı, sonra içeridekilere sığınacak yer açtı.
Çeteci:Zenginin elmasını çalıp yarısını yoksulun eşiğine bırakır. Yakalandığında tek söylediği, yarısının zaten geri döndüğüdür.
Selamcık:Bir düelloda selam vermeyi unutan ustasını terk etti. O günden beri önce eğilir, sonra saldırır.
Boksiyengeç:Kıyıya vuran dalgalara yumruk ata ata kabuğu sertleşti. Denizciler dalga sesinin arasında onun çalıştığını duyar.
Kilcan:Bir çömlekçi oğluna oyuncak diye yaptı, fırına koymayı unuttu. Güneş onu pişirdi, çocuk da ona yenilmeyi öğretti.
Ağudamla:Temiz bir pınara dokunduğu için sürüldü ve bataklığa saklandı. Orada zehri yuttukça su duruldu ama kimse gelip bakmadı.
Tıslacık:Bir hekim ondan aldığı tek damlayla bütün köyü iyileştirdi. İkinci damlayı isteyen kral ise geri dönmedi.
Tozkanat:Kötü rüyaları insanlar unutsun diye toplar. Topladıkları kanatlarına yazıldığı için uzun bakanın içi ürperir.
Kokarcık:Kokusu yüzünden her sürüden kovuldu. Avcılar geldiğinde, onu kovan sürüyü o kokuyla sakladı.
Akrepçik:Çölde ölmek üzere olan bir gezgine gölgesini verdi. Gezgin suya kavuşunca haritaya onun adını yazdı.
Denizağu:Ay tutulduğu gece deniz bir an ışıksız kaldı. Kaptanlar o karanlıkta suyun içinde parlayan ilk Denizağu’yu yıldız sandı.
Köstepati:Çöken bir madende kalan on iki kişiyi gün ışığına çıkardı. Kendisi güneşi görünce gözünü kapatıp geri döndü.
Tozcan:Çölün altında bir şehir uyur ve kapısını yalnızca bu aile bilir. Göğsündeki kum saati dolunca kapının açılacağı söylenir.
Kumkıvrık:Eski haritalarda çölün ortasında kıvrılan bir ırmak vardır. Irmak hiç olmadı, çizen kişi onun izini görmüştü.
Kangurcan:Kesesinde taş taşımaya yuvası yıkıldığı gün başladı. Her taş eski yuvasından bir parça ve sonuncusunu hâlâ arıyor.
Kazböcek:Yerin altında kalan eski dünyanın kablolarını izler. Ucunda ne olduğunu bulursa ışıkların geri geleceğine inanır.
Testicik:Kuruyan kuyunun başında su bekleyenlerin son testisinde doğdu. Yanına su bırakan yolcunun matarası o gün hiç boşalmaz.
Serçecan:Bir hanın çatısından ordunun yaklaştığını ilk o gördü. Ötüşüyle köyü kaldırdı, sonra dönüp uykusuna devam etti.
Pamukuçan:Yere inerse bulut olduğunu unutacağından korkar. Annesinin inip taşa döndüğü yeri ise her sonbahar yukarıdan ziyaret eder.
Kargacan:Topladığı her düğme, birinin kaybettiği bir günü tutar. Hepsini ezbere bilir ve doğru soruyu sorana bir tanesini verir.
Horozcuk:Güneşi kendisinin doğurduğuna inanırdı, bir sabah uyuyakaldı. Güneş yine doğunca utanmadı, daha yüksek öttü.
Tülkanat:Şafağın ilk ışığını kanadına sarıp körlere götürdü. Kimisi bir anlığına renkleri gördüğüne yemin eder.
Akpelikan:Dağın tepesindeki köye suyu gagasında kar olarak taşıdı. Yol hâlâ kapalıdır ama köy hâlâ yaşar.
Düşçük:Uykusunda konuşan bir çocuğa rüyasında cevap verdi. İkisi yıllarca yalnızca uykuda arkadaş oldu.
İncecan:Yalan söyleyen bir krala boynuzunu uzattı, boynuz sapsarı kesildi. Kral tacını o gün bıraktı.
Gözcük:Yarını gördüğü için bugünün taşına takılıp düştü. İçindeki gökyüzünde henüz doğmamış yıldızlar vardır.
Baykuşçuk:Yol ayrımında kalan bir gelin ona sordu, o da bir tüyünü bıraktı. Tüyün gösterdiği yolda bugün koca bir kasaba var.
Beyincik:Batık bir kütüphanenin raflarında büyüdü. Altı kitabı birden okur ve sonlarını kimseye söylemez.
Fısıltıcık:İnsanların dilinin ucuna gelip kaçan kelimeleri toplar. Kapısını çalıp nazikçe isteyene bir tanesini geri verir.
Tırtılcık:Kozasından gelen müziği duyan bir kemancı baharı yanında bekledi. Çıkan böcek müziği unutmuştu, kemancı ona yeniden öğretti.
Yusufcan:Rüzgârla yarışa girip ilk turda yenildi. İkinci turda rüzgâr onu göremedi bile.
Ağcık:Mağarada kaybolan çocuklar bir ipi izleyip çıktı. İpi ören, çocuklar korkmasın diye görünmedi.
Demirböcü:Savaş alanında kalan zırhların içine yuva yaptı. Kabuğu, kimsenin adını hatırlamadığı askerlerin demirindendir.
Yapraktaklit:O kadar iyi saklanırdı ki arkadaşları onu aramayı bıraktı. Şimdi bulunmak isteyen ağaçların dallarını o düzeltir.
Uğurcuk:Dilek tutulsun diye değil, yorulduğu için omza konar. Yine de dileklerin çoğu gerçekleşince alışkanlık oldu.
Çakılcan:Bir çocuk onu taş sanıp suda sektirdi, yedinci sekişte güldü. Dağa dönüşenleri bile o oyunu hatırlar.
Taşkanat:Kayanın içinde bin yıl uçtuğunu düşledi. Uyandığında kanatları taştı ama düşü bırakmadı.
Tostaş:Annesini aramaya çıkıp önüne gelen her dağa kafa attı. Açtığı geçitlerden bugün kervanlar geçer.
Kristalcik:Karanlık bir zindanın tek penceresine kondu. Mahkûmlar gökkuşağını orada gördü ve gün saymayı bıraktı.
Mercancık:Yuvası dağılan balıkları sırtına aldı, bir daha da indirmedi. Yürüdüğünde koca bir mahalle birlikte taşınır.
Mıknatuz:Kaybolmak isteyen bir gezginin pusulasını bozdu. Gezgin, aradığından güzel bir yerde uyandı.
Ürkücük:İlk gecesinde aynadaki kendinden korktu. Tacını takana kadar kimseye yaklaşamadı, taktıktan sonra da yalnız kaldı.
Dumancan:Yanıp kül olmuş bir tiyatronun son kahkahasından doğdu. Perde her gece onun için yeniden açılır.
Zırhçık:Şövalye ölürken zırhına köprüyü beklemesini söyledi. Köprü yıkıldı, ırmak kurudu, zırh hâlâ orada.
Kabakcan:Hasat gecesi oyulan kabak sabah tarladaki yerine döndü. Kökleri eski mezarlara uzanır ve selamları iki yana taşır.
Feneruh:Bataklıkta kaybolan kardeşini aramak için feneri yaktı. İkisi birbirini buldu ama eve dönen yolu unuttular.
Mırıltıcık:Sekiz canını sekiz ayrı evde bıraktı. Dokuzuncusunu nerede sakladığını soran herkese başka bir köy adı verir.
Pulcuk:Ejderlerin sonuncusu diye bilinen yumurta yüz yıl açılmadı. Bir çocuk ona masal okuyunca sonunu duymak için çatladı.
İnciyılan:Boynundaki inci, kuruyan bir denizin son damlasıdır. Şelaleleri onu geri götürebileceği bir yer bulmak için çıkar.
Karapul:Isırdığı ilk el onu tuzaktan kurtaran eldi. O günden beri dostlarını ısırarak tanır, düşmanını ise uyarmaz.
Dişçik:Dağ, içine girmesine izin vermeyince kafa atmaya başladı. Vadiyi açtığında arkasında aradığı çiçek vardı.
Salyacan:Çorak bir bahçede uyuyakaldı, sabah her yer yeşildi. Bahçenin sahibi ona elmanın ilkini hâlâ ayırır.
Tüyejder:Savaşan iki ordunun arasına inip şarkı söyledi. Kılıçlar o gece toprağa gömüldü, yerinde şimdi buğday biter.
Geceyavru:Ay bir gece doğmadı, sürüler yolunu yitirdi. Alnındaki hilal o gece yandı ve sürüler ona uydu.
Yarasacık:Kan Sütunu’nun çatladığı gece en yakındaki mağarada uyuyordu. O gürültüden sonra yalnızca sessizliği dinler oldu.
Maskecik:Yüzünü soran herkese başka bir maske gösterdi. Bir gün maskesiz dolaştı ve kimse onu tanımadı.
Cehencik:Yeraltındaki bir kapıya bekçi diye bağlandı. Zincirini çözdüler, kapıyı bırakmamak için geri takındı.
Dişbalık:Gülümsediği herkes kaçınca fenerleri söndürmeye başladı. Karanlıkta en azından kaçmadan önce konuşuyorlar.
Tersmürek:Herkesin ters gördüğü dünyayı düz görmeye çalıştı ve baş aşağı döndü. Cebinden aldıklarını o yüzden havaya düşürür.
Somuncuk:Onu yapan usta son vidayı takamadan öldü. Aile hâlâ o vidayı arar ve bu arada her kapıda nöbet tutar.
Tenekekuş:Bir çocuk uçmayı bilmeyen babasına konserve kutusundan bir kuş yaptı. Kuş uçtu, baba da ardından koşup güldü.
Örscük:Köyün son demircisi onu örs sanıp yıllarca üstünde demir dövdü. Aile vuruşların ezgisini hâlâ ezbere bilir.
Çanlık:Yıkılan bir kulenin çanı, sustuğu için utandı. Kendi başına çalmayı öğrendiği gün yağmur başladı.
Anahtarcık:Kaybedilen her anahtarı sahibine götürür. Kendi evinin anahtarını yolda bir başkasına verdiği için geceyi dışarıda geçirir.
Zırhpul:Hurdalığa atılan bir köprünün parçaları arasında doğdu. Köprüyü özleyen insanları sırtında karşıya geçirir.
Pırıltıcık:Işığı kısılmış bir yıldız, güldürülünce yeniden parlayacağını duydu. Aile o yıldızı güldürmek için dans etmeyi öğrendi.
Ponponcuk:Bağrışan bir evin ortasına oturup uyudu. Onu uyandırmamak için herkes fısıldadı, sonra neye kızdıklarını unuttular.
Şekerkuş:Hasta bir çocuğun yastığına bir tüy bıraktı. Çocuk sabah ayağa kalktı ve pencereyi bütün ömrü boyunca açık tuttu.
Balonbalı:Fırtınada batan sandalın altına girip şişti. Balıkçılar kıyıya vardığında ona dünyanın en iyi haberini vermiş gibi teşekkür etti.
Yoncacan:Dördüncü yaprağını hiç şansı olmayan birine sakladı. Yıllar geçti, saklamaya devam ediyor çünkü herkes biraz şanslı çıktı.
Tostpati:Unuttuğu fındıklardan koca bir orman büyüdü. Ormanı kimin diktiğini soranlara o da merakla katılır.
Uykucan:Bir kış, kar altında kalan altı çocuk onun üstünde uyudu. Bahara kadar dönmedi, çünkü uyanırlarsa üşürlerdi.
Tavşancık:Düşmanın ayak sesini iki vadi öteden duydu ama kimse ona inanmadı. Artık haber vermez, koşar ve herkes peşine takılır.
Pofuduk:Bir yorgancı en iyi yorganını dikti, yorgan gece kalkıp gitti. Üşüyen birini görünce hâlâ durup iç geçirir.
Maymuncan:Tapınaktaki ustaları izleyip bütün hareketleri öğrendi. Sonuncusunu yanlış öğrendi, şimdi ustalar onu taklit ediyor.
Fenercan:Denizcilerin tuttuğu dilekler suya düşünce ışık olur. Aile onları toplar ve ay dolunca göğe geri bırakır.
Hantalcık:Bir yarışa üç yüz yıl önce başladı, hâlâ koşuyor. Rakiplerinin torunları bitiş çizgisinde onu bekler.
Sukoşan:Gölün altındaki köy, üstünden geçen ayak izlerini yıldız sanır. O da onları hayal kırıklığına uğratmamak için her gece koşar.
Tüylükuyruk:Uçurumun kenarında ağlayan çocuğa uçabildiğini söyledi. İkisi birlikte süzüldü ve ikisi de buna uçmak dedi.
Akboz Ata:Dünya yeniyken ilk izi onun toynağı bıraktı. Sonradan doğan her hayvan yürümeyi o izin üstünde öğrendi.
Odhan:İnsanlar karanlıkta birbirini tanıyamıyordu, onlara soluğundan bir parça verdi. Ateşle ne yaptıklarını yüzyıllardır uzaktan izler.
Derinhan:Deniz ilk kez konuştuğunda onu duyan tek canlıydı. Duyduğunu kimseye söylememek için dibe indi.
Yeşilkut:Yangından sonra geriye tek bir tohum kalmıştı. Tohumu ağzında taşıdı ve bugünkü bütün ormanlar o yürüyüşten doğdu.
Yıldırhan:Gök ile yerin kavgasında haberciydi. Haber hâlâ yarım, bu yüzden her fırtınada bir kez daha iner.
Ayazata:Mevsimler sırasını şaşırınca araya girip kışı omuzladı. Tüylerinin arasında başlamamış yüz kış uyur.
Alperen:Bütün rakipleri yaşlanıp öldü, o her birinin mezarına kendi kemerini bıraktı. Yenecek birini değil, birlikte oturacak birini arar.
Ağuhan:Ölümcül bir yaranın başında iki dişini birden gösterdi ve seçmelerini istedi. İnsanlar tartışırken yara kapandı.
Yerbasan:Kıtalar birbirinden ayrılmak istediğinde ikisinin arasına yattı. Kıpırdarsa ne olacağını o da bilmek istemez.
Tuğkanat:Dört rüzgâr kavga edince kanatlarını açıp hepsini altına aldı. Kanadını kaldırdığı gün yön kalmayacak derler.
Gözelhan:Uyuyan herkesin rüyası onun içinden geçer. Bir gece kimse rüya görmedi ve o ilk kez kendi rüyasını gördü.
Kalkanbey:Bir imparatorun ordusunu bir karınca yuvası için durdurdu. İmparator güldü, sonra yolunu değiştirdi.
Balbalhan:Taş ataların sonuncusu yerinden kalkınca nöbeti ona bıraktı. Önünden geçen herkesin adını ve ne zaman döndüğünü bilir.
Körağ:Kan Sütunu dikilmeden önce toprak ona aitti. Sütun çatladığından beri gözünü açıp eski yerine bakıyor.
Gökevren:Kendi kuyruğunu görmek için yola çıktı ve gökyüzünü çizdi. Yıldızların arasındaki boşluk onun pullarının gölgesidir.
Tutulgan:Güneşi ısırdığı gün dünya bir saat karanlık kaldı. O bir saatte doğan herkes gözlerini hâlâ gece açar.
Ergenek:Halkı demir dağların arasında kalınca göğsündeki ocağı yaktı. Dağ eridi, halk çıktı, kendisi kapıyı kollamak için kaldı.
Umaykut:Doğan her çocuğun başında bir gece bekler. İlk gülümsemenin ona yapıldığını Umay Nine anlatır.
`.trim().split('\n').map(l=>{ const k=l.indexOf(':'); return [l.slice(0,k),l.slice(k+1)]; }));
const storyOf=s=>CRST[SP[FAMS[s.f][0]].n]||'';
