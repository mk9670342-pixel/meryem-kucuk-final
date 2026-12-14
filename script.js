// ===================================================================
//  DİLDEN DİLE TÜRK MASALLARI — script.js
// ===================================================================

// ----- AYAR: Çeviri API'si (MyMemory) -----
// MyMemory ücretsizdir ve anahtar istemez. E-postasız kullanımda günde yaklaşık 5.000 karakter
// çevrilebilir (2-3 masal). Tırnakların arasına kendi e-posta adresinizi yazarsanız bu sınır
// günde 50.000 karaktere çıkar. Örnek: const CEVIRI_EPOSTA = "adiniz@gmail.com";
const CEVIRI_EPOSTA = "";

// ----- Masal İçerikleri Veri Tabanı -----
// Her masalın başlığı, türü, kart simgesi, kart rengi, kısa açıklaması ve paragrafları
const masallar = [
    {
        "baslik": "İbikli Horoz",
        "tur": "Hayvan Masalı",
        "ikon": "🐓",
        "renk": "#C0583B",
        "aciklama": "Kurnaz tilkiye karşı aklını kullanan cesur bir horozun hikâyesi.",
        "metin": [
            "Evvel zaman içinde, kalbur saman içinde, develer tellal iken, pireler berber iken, küçük bir köyde parlak ibikli, kırmızı tüylü güzel bir horoz yaşarmış. Bu horozun ibiği güneş gibi parlar, sesi dağlara taşlara yayılırmış. Köyün herkesi onu çok severmiş.",
            "İbikli Horoz her sabah güneş doğmadan çitin en yüksek direğine çıkar, kanatlarını çırpıp öyle bir öterdi ki köylüler onun sesiyle uyanırmış. Çiftçiler tarlaya, çobanlar sürüye, çocuklar kuyu başına onun sesiyle koşarmış. Horoz da gün boyu bahçede eşelenir, rızkını arar, tavuklara göz kulak olurmuş.",
            "Bir gün ormandan aç ve kurnaz bir tilki köyün yakınına gelmiş. Tilki çitin dibine sokulmuş, horozu görünce ağzı sulanmış. Ama horoz çok yüksekte olduğu için ona ulaşamamış. Bunun üzerine tatlı dilini kullanmaya karar vermiş. 'İbikli dostum, sesin ne güzel! Ormanda bile senin şarkını konuşuyorlar. Aşağı in de birlikte şarkı söyleyelim, hem de dostluğumuzu kutlayalım' demiş.",
            "İbikli Horoz tilkinin gözlerindeki açlığı hemen fark etmiş. Telaşa kapılmamış, bir an düşünmüş ve boynunu uzatıp uzaklara bakar gibi yapmış. 'Ne güzel bir fikir tilki kardeş! Bak, köyün köpekleri de bize katılmak için koşa koşa geliyor. Hep birlikte şarkı söyleriz' demiş.",
            "Köpek sözünü duyan tilkinin tüyleri diken diken olmuş. 'Benim acele bir işim vardı, şarkıyı başka bir güne bırakalım' diyerek kuyruğunu kıstırıp ormana doğru var gücüyle kaçmış. Horoz arkasından gülmüş, kanatlarını çırpıp en güzel ötüşünü ötmüş.",
            "O günden sonra köyde herkes İbikli Horoz'un zekâsını anlatır olmuş. Tilki de bir daha o köyün yakınından bile geçmemiş. Masal da bize, tatlı sözlere hemen kanmamayı ve zor anda aklımızı kullanmayı öğretir."
        ]
    },
    {
        "baslik": "Tembel Kız",
        "tur": "Türk Halk Masalı",
        "ikon": "🪞",
        "renk": "#2A8C8C",
        "aciklama": "Sihirli bir aynanın, tembel bir kıza emeğin değerini öğretmesi.",
        "metin": [
            "Bir varmış bir yokmuş, eski zamanlarda bir köyde gün boyu oturan, elini hiçbir işe sürmeyen tembel bir kız yaşarmış. Sabahları güneş tepeye çıkmadan yatağından kalkmaz, kalkınca da pencerenin önüne oturup gelen geçeni seyredermiş.",
            "Annesi sabahtan akşama kadar çalışırmış. Ekmeği o yoğurur, suyu o taşır, yünü o eğirirmiş. 'Kızım, gel bir elinden tut, iş öğren, yarın kendi evin olacak' dese de kız hep bir bahane bulurmuş. Bir gün başı ağrırmış, bir gün eli üşürmüş, bir gün de canı istemezmiş.",
            "Bir sabah annesi hastalanmış ve yataktan kalkamamış. Evde su kalmayınca kız mecburen testiyi alıp kuyu başına gitmiş. Kuyunun yanında nur yüzlü, beyaz örtülü yaşlı bir kadın oturuyormuş. Kadın, 'Kızım, çok susadım, bana bir tas su verir misin?' demiş. Kız istemeye istemeye kovayı kuyudan çekmiş ve kadına su vermiş.",
            "Yaşlı kadın suyu içince gülümsemiş ve kızın eline gümüş çerçeveli küçük bir ayna vermiş. 'Bu ayna sana gerçeği gösterir. Her akşam içine bak' demiş ve gözden kaybolmuş. Kız o akşam aynaya bakmış ve şaşırmış. Aynada solgun yüzlü, çevresinde örümcek ağları olan, yalnız bir kız görünüyormuş.",
            "Ertesi gün kız biraz ekmek yoğurmuş, annesine çorba pişirmiş. Akşam aynaya baktığında yüzü biraz daha canlı görünmüş. Sonraki günlerde bahçeyi sulamış, yün eğirmiş, komşuların işine yardım etmiş. Her akşam aynadaki yüzü daha da güzelleşmiş, çevresi çiçeklerle dolmuş.",
            "Kız sonunda anlamış ki emek vermeden hiçbir güzellik yeşermezmiş. O günden sonra tembelliği bırakmış, çalışkan ve çevresine faydalı bir insan olmuş. Annesi iyileşince kızının değiştiğini görüp çok sevinmiş. Köyde de herkes onun ellerinin hünerini konuşur olmuş."
        ]
    },
    {
        "baslik": "Keloğlan ile Yılan",
        "tur": "Keloğlan Masalı",
        "ikon": "🐍",
        "renk": "#3F7D3A",
        "aciklama": "Keloğlan'ın merhametinin ona sihirli bir yüzük kazandırması.",
        "metin": [
            "Keloğlan keleş oğlan, kel kafası neşeli oğlan... Bir zamanlar köyün birinde annesiyle yaşayan Keloğlan, yoksul ama yüreği geniş bir delikanlıymış. Her sabah sırtına ipini alır, ormana odun toplamaya gidermiş.",
            "Bir gün ormanın derinliklerinde odun toplarken bir inilti duymuş. Sesin geldiği yere gidince iki büyük kayanın arasına sıkışmış, pulları altın gibi parlayan bir yılan görmüş. Yılan, 'Ey yolcu, kurtar beni, karşılığını fazlasıyla veririm' diye yalvarıyormuş.",
            "Keloğlan bir an korkmuş ama yılanın gözlerindeki çaresizliği görünce dayanamamış. Kalın bir dal bulmuş, onu kaldıraç gibi kullanıp bütün gücüyle kayayı itmiş. Kaya yerinden oynamış ve yılan kurtulmuş. Keloğlan yorgunluktan yere oturmuş.",
            "Meğer bu yılan, Periler Ülkesi Padişahı'nın oğluymuş! Yılan Keloğlan'a teşekkür etmiş ve onu babasının sarayına götürmüş. Saray altınlarla, kristal havuzlarla, rengârenk çiçeklerle doluymuş. Peri Padişahı oğlunu kurtaran Keloğlan'a ne isterse vereceğini söylemiş.",
            "Keloğlan hiçbir şey istememiş. Yalnızca annesinin rahat etmesini dilemiş. Padişah onun bu alçakgönüllülüğüne çok sevinmiş ve parmağına sihirli bir yüzük takmış. 'Bu yüzüğü üç kez ovarsan darda kaldığında dileğin gerçekleşir. Ama onu yalnızca iyilik için kullan' demiş.",
            "Keloğlan köyüne döndüğünde yüzüğü hep iyilik için kullanmış. Kuraklıkta köye yağmur yağdırmış, hasta komşusuna şifa bulmuş, yoksul çocuklara ekmek getirmiş. Annesiyle birlikte mutlu yaşamış. Köylüler de iyiliğin karşılıksız kalmadığını Keloğlan'dan öğrenmiş."
        ]
    },
    {
        "baslik": "Kabak Gelin",
        "tur": "Türk Halk Masalı",
        "ikon": "🎃",
        "renk": "#D4A24C",
        "aciklama": "Yalnız bir teyzenin bahçesinde büyüyen sihirli kabaktan çıkan kızın hikâyesi.",
        "metin": [
            "Anadolu'nun şirin bir köyünde, çocuğu olmayan yaşlı bir teyze tek başına yaşarmış. Teyzenin en büyük mutluluğu küçük bahçesiymiş. Sabah akşam bahçesini sular, çiçekleriyle sebzeleriyle konuşurmuş.",
            "Bir bahar teyze bahçesine birkaç kabak tohumu ekmiş. Kabaklardan biri diğerlerine hiç benzemiyormuş. Gün geçtikçe büyümüş, büyümüş ve sonunda pırıl pırıl, altın rengi, devasa bir kabağa dönüşmüş. Teyze ona kıyamamış, kabağı evin içine taşımış.",
            "Ertesi sabah teyze uyandığında şaşkınlıktan donup kalmış. Ev tertemiz süpürülmüş, bulaşıklar yıkanmış, sofrada sıcacık ekmek ve çorba duruyormuş. Bu durum günlerce böyle devam etmiş. Teyze kimin yaptığını bir türlü anlayamamış.",
            "Bir gece teyze uyur gibi yapıp beklemiş. Gece yarısı olunca kabağın kapağı yavaşça açılmış ve içinden ay yüzlü, güzel bir kız çıkmış. Kız sessizce evin bütün işlerini yapmış, şafak sökerken de kabağın içine geri dönmüş.",
            "Teyze ertesi gece kızın önüne çıkmış ve ona sevgiyle sarılmış. 'Korkma güzel kızım, sen bu evin bereketisin' demiş. Kız ağlayarak, bir büyü yüzünden kabağın içinde yaşamak zorunda kaldığını anlatmış. Büyü ancak biri onu yürekten sevip kızı bellerse bozulacakmış.",
            "Teyze kızı kendi kızı gibi sevmiş, büyü de o anda bozulmuş. Kabak toz olup uçmuş, kız da bir daha kabağa dönmemiş. Köylüler ona 'Kabak Gelin' adını vermiş. Teyze ile kızı ömürleri boyunca mutlu mesut yaşamışlar. Bu masal da sevginin her büyüden güçlü olduğunu anlatır."
        ]
    },
    {
        "baslik": "Üç Haylaz Masalı",
        "tur": "Türk Halk Masalı",
        "ikon": "📦",
        "renk": "#7A4E9E",
        "aciklama": "Bilge bir ihtiyarın kutusuyla emeğin değerini öğrenen üç haylaz.",
        "metin": [
            "Bir zamanlar bir köyde her gün bir haylazlık peşinde koşan üç kafadar yaşarmış. Biri ağaçlardan meyve çalar, biri köyün kedilerini kovalar, öteki de çeşme başında kızların testilerini devirirmiş. Ne köylülerin öğütlerini dinler ne de iş güç yaparlarmış.",
            "Köylüler bu üç haylazdan bıkıp usanmış. Sonunda köyün bilge ihtiyarına gidip dert yanmışlar. İhtiyar gülümsemiş, 'Siz onları bana gönderin, gerisini ben hallederim' demiş.",
            "Üç haylaz ihtiyarın kapısına gelince ihtiyar onlara bakır işlemeli, kilitli bir kutu göstermiş. 'Bu kutunun içinde büyük bir hazine var. Ama onu açmanın sırrı çalışmaktır. Şu tarlayı sürer, ekip biçerseniz hasat günü kutunun anahtarı sizin olur' demiş.",
            "Hazine sözünü duyan haylazlar hemen işe koyulmuş. Sabah erkenden kalkıp tarlayı sürmüşler, tohum ekmişler, yağmur yağmayınca dereden su taşımışlar. Elleri nasır tutmuş, alınlarından ter damlamış. Bazen vazgeçmek istemişler ama hazineyi düşünüp devam etmişler.",
            "Hasat günü geldiğinde tarla altın sarısı buğdaylarla dolmuş. Köylüler de onlara yardıma gelmiş, hep birlikte harman yapmışlar. İhtiyar anahtarı vermiş, haylazlar heyecanla kutuyu açmış. Kutunun içinde yalnızca bir avuç buğday ve küçük bir not varmış. Notta 'Gerçek hazine emek ve helal kazançtır' yazıyormuş.",
            "Üç haylaz önce şaşırmış, sonra ambarı dolduran buğdaylara bakıp gülümsemiş. Gerçek hazinenin kendi alın terleri olduğunu anlamışlar. O günden sonra köyün en çalışkan gençleri onlar olmuş ve doğru yolu bulmuşlar."
        ]
    },
    {
        "baslik": "Kerem ile Aslı",
        "tur": "Halk Hikâyesi",
        "ikon": "🪕",
        "renk": "#9E2A3A",
        "aciklama": "Sazıyla diyar diyar dolaşan Kerem'in Aslı'ya olan büyük sevdası.",
        "metin": [
            "Zamanın birinde İsfahan Şahı'nın Mahmut adında bir oğlu varmış. Mahmut bir gün sarayın bahçesinde dolaşırken Keşiş'in kızı Aslı'yı görmüş ve ona ilk görüşte sevdalanmış. Aslı da ona gönlünü vermiş. Mahmut'a sonradan 'Kerem' adı verilmiş.",
            "Ancak iki gencin kavuşması hiç kolay olmamış. Aslı'nın babası Keşiş, kızını Kerem'e vermek istemiyormuş. Düğün için söz verir gibi yapmış ama bir gece ailesini alıp gizlice şehirden göç etmiş.",
            "Aslı'nın gittiğini öğrenen Kerem, eline sazını, yanına da sadık arkadaşı Sofu'yu almış ve yollara düşmüş. Diyar diyar, dağ taş demeden Aslı'yı aramış. Her durduğu yerde sazını çalıp türküler söylemiş, rastladığı herkese Aslı'yı sormuş.",
            "Kerem'in söylediği türküler dilden dile yayılmış. Dağlara, ırmaklara, turnalara seslenmiş, onlardan sevdiğinin haberini istemiş. Yıllar boyu süren bu yolculukta pek çok zorlukla karşılaşmış ama sevdasından hiç vazgeçmemiş.",
            "Sonunda Kerem, Aslı'yı bulmuş. Keşiş bu sefer düğüne razı olmuş gibi görünmüş ama Aslı'ya büyülü bir gelinlik hazırlatmış. Kerem gelinliğin düğmelerini çözmeye çalıştıkça düğmeler yeniden kapanmış. Kerem içindeki ateşi dile getirdikçe sevdasının alevi onu sarmış.",
            "Bu büyük sevdadan geriye halk edebiyatımızın en samimi ve unutulmaz hikâyelerinden biri kalmış. Kerem'in türküleri bugün bile âşıklar tarafından sazla söylenir. Kerem ile Aslı'nın hikâyesi de gerçek sevginin sabrı ve fedakârlığı anlatılırken hep hatırlanır."
        ]
    },
    {
        "baslik": "Kalyanam Kara Papam Kara",
        "tur": "Bozkır Anlatısı",
        "ikon": "🦪",
        "renk": "#1F5F8B",
        "aciklama": "İyi kalpli Kalyanam'ın halkı için şifalı inciler arayışı.",
        "metin": [
            "Eski bozkır masallarında anlatılır ki geniş ovaların ortasında bir ülke varmış. Bu ülkede iki kardeş yaşarmış. Büyüğü Kalyanam iyi kalpli, dürüst ve cesur bir delikanlıymış. Küçüğü Kara Papam ise kıskanç ve kötü niyetliymiş.",
            "Bir yıl ülkede bilinmeyen bir hastalık baş göstermiş. Halk günden güne zayıflıyor, hekimler çare bulamıyormuş. Ülkenin bilge kadını, deniz aşırı bir ülkede bulunan şifalı incilerin bu hastalığı iyileştirebileceğini söylemiş.",
            "Kalyanam hiç düşünmeden yola çıkmaya karar vermiş. Gemisini hazırlamış, fırtınalı denizlere açılmış. Kara Papam ise ağabeyi incileri bulursa halkın onu daha çok seveceğini düşünüp kıskançlıktan çıldırmış ve gizlice onu takip etmiş.",
            "Kalyanam uzun bir yolculuktan sonra incilerin bulunduğu adaya ulaşmış. Denizin dibine dalıp şifalı incileri tek tek toplamış. Dönüş yolunda Kara Papam onun gemisine gizlice girip incileri çalmaya, hatta gemisini batırmaya çalışmış.",
            "Ama fırtına koptuğunda Kara Papam'ın kendi kayığı devrilmiş. Kalyanam kardeşinin ona kötülük yapmak istediğini bildiği hâlde denize atlayıp onu kurtarmış. Kara Papam ağabeyinin bu iyiliği karşısında utanmış ve yaptıklarından pişman olmuş.",
            "İki kardeş ülkelerine birlikte dönmüş. İnciler hastalara şifa olmuş, ülkeye yeniden huzur gelmiş. Kalyanam halkına adaletle hizmet etmiş, Kara Papam da ömrünün geri kalanını iyilik yaparak geçirmiş. Dürüstlük ve iyilik her zaman olduğu gibi yine galip gelmiş."
        ]
    },
    {
        "baslik": "Gökten Düşen Üç Elma",
        "tur": "Masal Kapanışı",
        "ikon": "🍎",
        "renk": "#B8434F",
        "aciklama": "Masalların bitişinde gökten düşen üç elmanın anlamı.",
        "metin": [
            "Uzun bir kış gecesiymiş. Dışarıda kar lapa lapa yağarken köy evinin sobası çıtır çıtır yanıyor, çocuklar da ninelerinin çevresine toplanmış masal dinliyorlarmış. Nine bütün gece onlara padişahları, devleri, perileri ve Keloğlan'ı anlatmış.",
            "Masal bitince en küçük torun sormuş: 'Nine, masallar bitince neden hep gökten üç elma düştü diyorsun?' Nine gülümsemiş, torununu kucağına almış ve anlatmaya başlamış.",
            "Eskiler der ki her masal bittiğinde gökten üç elma düşermiş. Elmaların biri bu güzel anlatıyı yüzyıllar boyunca dilden dile taşıyıp aktarana düşermiş. Çünkü masalı yaşatan, onu unutmayıp anlatan kişidir.",
            "İkinci elma, gecesini sabırla masal dinlemeye ayıran sevgili dinleyicilere düşermiş. Çünkü dinleyen olmazsa masal da olmaz. Masal, anlatan ile dinleyen arasında kurulan bir köprüdür.",
            "Üçüncü elma ise dünyadaki bütün dürüst, iyi kalpli insanlara düşermiş. Çünkü masalların hepsi iyiliği, dürüstlüğü ve sevgiyi anlatır. Bu elma, masalların öğrettiğini hayatında yaşayanların hakkıdır.",
            "Nine sözünü bitirince çocuklar bir süre sessizce sobanın ateşini seyretmiş. Sonra hep bir ağızdan masalların bilinen sonunu söylemişler: 'Onlar ermiş muradına, biz çıkalım kerevetine!' Ve gökten üç elma düşmüş."
        ]
    }
];

// ----- Sayfadaki elemanlar -----
const masalGrid = document.getElementById("masalGrid");
const modal = document.getElementById("masalModal");
const modalIcerik = document.getElementById("modalIcerik");
const modalIkon = document.getElementById("modalIkon");
const modalTur = document.getElementById("modalTur");
const modalBaslik = document.getElementById("modalBaslik");
const modalBilgi = document.getElementById("modalBilgi");
const anahtarKelimeler = document.getElementById("anahtarKelimeler");
const modalMetin = document.getElementById("modalMetin");
const bulutKutusu = document.getElementById("bulutKutusu");
const modalBulut = document.getElementById("modalBulut");
const dilSecimi = document.getElementById("dilSecimi");
const ceviriBtn = document.getElementById("ceviriBtn");
const ceviriAlani = document.getElementById("ceviriAlani");
const masalSayaci = document.getElementById("masalSayaci");
const oncekiBtn = document.getElementById("oncekiBtn");
const sonrakiBtn = document.getElementById("sonrakiBtn");
const kapatBtn = document.getElementById("kapatBtn");

let aktifMasal = 0;
let oncekiOdak = null;

// Colab'dan gelen analiz verisini masal başlığına göre bulur.
// analiz-verisi.js yüklenmediyse site yine çalışır, sadece bu bilgiler görünmez.
function analizBul(baslik) {
    if (typeof analizVerisi === "undefined") return null;
    return analizVerisi.find(a => a.baslik === baslik) || null;
}

// ----- Masal kartlarını oluşturur -----
function masallariListele() {
    masallar.forEach((masal, index) => {
        const kart = document.createElement("article");
        kart.className = "masal-kart";
        kart.style.setProperty("--kart-renk", masal.renk);
        kart.tabIndex = 0;
        kart.setAttribute("role", "button");
        kart.setAttribute("aria-label", masal.baslik + " masalını oku");

        const analiz = analizBul(masal.baslik);
        kart.innerHTML = `
            <div class="kart-ikon">${masal.ikon}</div>
            <h3 class="masal-baslik"></h3>
            <span class="tur-rozet"></span>
            <p class="kart-aciklama"></p>
            ${analiz ? `<div class="kart-sure">⏱ ${analiz.okumaSaniye} saniyelik okuma</div>` : ""}
            <span class="oku-link">Masalı Oku &rarr;</span>`;
        kart.querySelector(".masal-baslik").textContent = masal.baslik;
        kart.querySelector(".tur-rozet").textContent = masal.tur;
        kart.querySelector(".kart-aciklama").textContent = masal.aciklama;

        kart.addEventListener("click", () => masalAc(index));
        kart.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); masalAc(index); }
        });
        masalGrid.appendChild(kart);
    });
}

// ----- Masal Açma Fonksiyonu -----
function masalAc(index) {
    aktifMasal = index;
    oncekiOdak = document.activeElement;
    masaliGoster();
    modal.classList.add("aktif");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    kapatBtn.focus();
}

// Aktif masalı pencerede gösterir
function masaliGoster() {
    const masal = masallar[aktifMasal];

    modalIcerik.style.setProperty("--kart-renk", masal.renk);
    modalIcerik.scrollTop = 0;
    modalIkon.textContent = masal.ikon;
    modalTur.textContent = masal.tur;
    modalBaslik.textContent = masal.baslik;

    modalMetin.replaceChildren();
    masal.metin.forEach(paragraf => {
        const p = document.createElement("p");
        p.textContent = paragraf;
        modalMetin.appendChild(p);
    });

    // Colab analizinden gelen bilgiler
    const analiz = analizBul(masal.baslik);
    anahtarKelimeler.replaceChildren();
    if (analiz) {
        modalBilgi.textContent = `⏱ Yaklaşık ${analiz.okumaSaniye} saniyelik okuma · ${analiz.kelimeSayisi} kelime`;
        const yazi = document.createElement("span");
        yazi.textContent = "Anahtar kelimeler:";
        anahtarKelimeler.appendChild(yazi);
        analiz.anahtarKelimeler.forEach(kelime => {
            const etiket = document.createElement("span");
            etiket.className = "etiket";
            etiket.textContent = kelime;
            anahtarKelimeler.appendChild(etiket);
        });
        modalBulut.src = analiz.bulut;
        modalBulut.alt = masal.baslik + " kelime bulutu";
        bulutKutusu.style.display = "";
    } else {
        modalBilgi.textContent = "";
        bulutKutusu.style.display = "none";
    }

    // Çeviri kutusunu sıfırla
    ceviriAlani.replaceChildren();
    ceviriBtn.disabled = false;
    ceviriBtn.textContent = "Çevir";

    masalSayaci.textContent = `${aktifMasal + 1} / ${masallar.length}`;
    oncekiBtn.disabled = aktifMasal === 0;
    sonrakiBtn.disabled = aktifMasal === masallar.length - 1;
}

// ----- Masal Kapatma Fonksiyonu -----
function masalKapat() {
    modal.classList.remove("aktif");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (oncekiOdak && typeof oncekiOdak.focus === "function") oncekiOdak.focus();
}

function oncekiMasal() {
    if (aktifMasal > 0) { aktifMasal--; masaliGoster(); }
}

function sonrakiMasal() {
    if (aktifMasal < masallar.length - 1) { aktifMasal++; masaliGoster(); }
}

// ===================================================================
//  ÇEVİRİ API'Sİ — MyMemory (https://mymemory.translated.net)
//  Adres örneği: https://api.mymemory.translated.net/get?q=Merhaba&langpair=tr|en
//  Cevap: { responseData: { translatedText: "Hello" }, responseStatus: 200 }
// ===================================================================

// MyMemory bir seferde en fazla 500 bayt kabul ettiği için uzun paragrafları cümle cümle parçalara bölüyoruz.
function parcala(paragraf, sinir = 450) {
    const bayt = metin => new TextEncoder().encode(metin).length;
    if (bayt(paragraf) <= sinir) return [paragraf];

    const cumleler = paragraf.match(/[^.!?]+[.!?]+['"’]?\s*|[^.!?]+$/g) || [paragraf];
    const parcalar = [];
    let parca = "";
    cumleler.forEach(cumle => {
        if (parca && bayt(parca + cumle) > sinir) {
            parcalar.push(parca.trim());
            parca = "";
        }
        parca += cumle;
    });
    if (parca.trim()) parcalar.push(parca.trim());
    return parcalar;
}

// Aynı masalı aynı dile ikinci kez çevirirken API'yi tekrar çağırmamak için hafıza
const ceviriHafizasi = {};

async function parcaCevir(metin, dil) {
    let adres = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(metin) +
        "&langpair=" + encodeURIComponent("tr|" + dil);
    if (CEVIRI_EPOSTA) adres += "&de=" + encodeURIComponent(CEVIRI_EPOSTA);

    const cevap = await fetch(adres);
    const veri = await cevap.json();
    const ceviri = veri.responseData && veri.responseData.translatedText;

    if (Number(veri.responseStatus) === 429 || (ceviri && ceviri.includes("MYMEMORY WARNING"))) {
        throw new Error("SINIR");
    }
    if (Number(veri.responseStatus) !== 200 || !ceviri) {
        throw new Error("HATA");
    }
    return ceviri;
}

async function masaliCevir() {
    const masal = masallar[aktifMasal];
    const istenenMasal = aktifMasal;
    const dil = dilSecimi.value;
    const dilAdi = dilSecimi.options[dilSecimi.selectedIndex].text;
    const anahtar = istenenMasal + "-" + dil;

    ceviriBtn.disabled = true;
    ceviriAlani.replaceChildren();

    try {
        let paragraflar = ceviriHafizasi[anahtar];

        if (!paragraflar) {
            const parcalar = masal.metin.map(p => parcala(p));
            const toplam = parcalar.flat().length;
            let biten = 0;
            paragraflar = [];

            // Parçaları sırayla çeviriyoruz, böylece ilerlemeyi gösterebiliyoruz
            for (const paragrafParcalari of parcalar) {
                const cevrilmis = [];
                for (const parca of paragrafParcalari) {
                    ceviriBtn.textContent = `Çevriliyor… ${biten + 1}/${toplam}`;
                    cevrilmis.push(await parcaCevir(parca, dil));
                    biten++;
                    if (istenenMasal !== aktifMasal) return;   // kullanıcı başka masala geçtiyse dur
                }
                paragraflar.push(cevrilmis.join(" "));
            }
            ceviriHafizasi[anahtar] = paragraflar;
        }

        const sonuc = document.createElement("div");
        sonuc.className = "ceviri-sonuc";
        sonuc.lang = dil;
        sonuc.dir = dil === "ar" ? "rtl" : "ltr";
        paragraflar.forEach(metin => {
            const p = document.createElement("p");
            p.textContent = metin;
            sonuc.appendChild(p);
        });
        const kaynak = document.createElement("p");
        kaynak.className = "kaynak";
        kaynak.dir = "ltr";
        kaynak.textContent = `${dilAdi} çeviri · MyMemory Çeviri API'si ile otomatik çevrilmiştir.`;
        sonuc.appendChild(kaynak);

        ceviriAlani.appendChild(sonuc);
        ceviriBtn.textContent = "Çevrildi ✓";
        setTimeout(() => { ceviriBtn.disabled = false; ceviriBtn.textContent = "Çevir"; }, 1500);
    } catch (hata) {
        if (istenenMasal !== aktifMasal) return;
        const mesaj = document.createElement("p");
        mesaj.className = "ceviri-mesaj";
        mesaj.textContent = hata.message === "SINIR"
            ? "Bugünlük ücretsiz çeviri sınırı doldu. Yarın tekrar deneyin ya da script.js dosyasındaki CEVIRI_EPOSTA ayarına e-posta adresinizi yazın."
            : "Çeviri servisine ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.";
        ceviriAlani.appendChild(mesaj);
        ceviriBtn.disabled = false;
        ceviriBtn.textContent = "Tekrar dene";
    }
}

// ===================================================================
//  MASALLARIN DİLİ BÖLÜMÜ
// ===================================================================

// Grafik resmi bulunamazsa boş kalmak yerine nedenini yazan bir uyarı gösterir
function grafikleriHazirla() {
    document.querySelectorAll(".grafik-karti img").forEach(resim => {
        resim.addEventListener("click", () => window.open(resim.src, "_blank"));
        function uyariGoster() {
            const uyari = document.createElement("div");
            uyari.className = "resim-uyari";
            uyari.textContent = "Grafik bulunamadı: " + resim.getAttribute("src") +
                " — grafikler klasörünün index.html ile aynı klasörde olduğundan ve içinde bu dosyanın bulunduğundan emin olun.";
            resim.replaceWith(uyari);
        }
        if (resim.complete && resim.naturalWidth === 0) uyariGoster();
        else resim.addEventListener("error", uyariGoster);
    });
}

// Etkileşimli tema grafiği (sayılar Colab'daki tema haritasından)
function temaGrafigiCiz() {
    const alan = document.getElementById("temaGrafik");
    if (typeof Plotly === "undefined") {
        alan.innerHTML = '<div class="resim-uyari">Etkileşimli grafik yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.</div>';
        return;
    }

    const masalAdlari = ["İbikli Horoz", "Tembel Kız", "Keloğlan ile Yılan", "Kabak Gelin", "Üç Haylaz Masalı", "Kerem ile Aslı", "Kalyanam Kara Papam Kara", "Gökten Düşen Üç Elma"];
    const temalar = {
        "Akıl ve Kurnazlık": [
            4,
            0,
            0,
            0,
            2,
            0,
            3,
            0
        ],
        "Çalışkanlık ve Emek": [
            2,
            9,
            0,
            1,
            13,
            1,
            1,
            0
        ],
        "İyilik ve Yardım": [
            0,
            2,
            6,
            0,
            1,
            0,
            11,
            4
        ],
        "Sevgi ve Aşk": [
            1,
            1,
            1,
            4,
            0,
            8,
            1,
            2
        ],
        "Sihir ve Olağanüstü": [
            0,
            6,
            4,
            3,
            0,
            1,
            6,
            1
        ]
    };
    const renkler = ["#14325C", "#5C4033", "#2A8C8C", "#9E2A3A", "#D4A24C"];

    const cubuklar = Object.keys(temalar).map((tema, i) => ({
        type: "bar",
        name: tema,
        x: masalAdlari,
        y: temalar[tema],
        marker: { color: renkler[i] },
        hovertemplate: "<b>%{x}</b><br>" + tema + ": %{y} kelime<extra></extra>"
    }));

    Plotly.newPlot(alan, cubuklar, {
        barmode: "group",
        paper_bgcolor: "#F9F6F0",
        plot_bgcolor: "#F9F6F0",
        font: { family: "-apple-system, Segoe UI, Arial, sans-serif", color: "#14325C" },
        margin: { t: 20, r: 10, b: 110, l: 50 },
        yaxis: { title: "Tema kelimesi sayısı", gridcolor: "#e6dccb" },
        legend: { orientation: "h", y: -0.32 },
        height: 480
    }, { responsive: true, displayModeBar: false });
}

// ----- Olaylar -----
kapatBtn.addEventListener("click", masalKapat);
oncekiBtn.addEventListener("click", oncekiMasal);
sonrakiBtn.addEventListener("click", sonrakiMasal);
ceviriBtn.addEventListener("click", masaliCevir);

// Dışarı tıklandığında kapatma
modal.addEventListener("click", event => {
    if (event.target === modal) masalKapat();
});

// Klavye: Esc kapatır, oklar masallar arasında gezdirir
document.addEventListener("keydown", event => {
    if (!modal.classList.contains("aktif")) return;
    if (event.target === dilSecimi) return;
    if (event.key === "Escape") masalKapat();
    if (event.key === "ArrowLeft") oncekiMasal();
    if (event.key === "ArrowRight") sonrakiMasal();
});

// Sayfa açıldığında
masallariListele();
grafikleriHazirla();
temaGrafigiCiz();
