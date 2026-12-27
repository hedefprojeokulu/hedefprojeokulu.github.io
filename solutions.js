const solutions={}
function explain(form,start,lines){
 lines.trim().split('\n').forEach((line,i)=>{
 const id=form+'-Q'+String(start+i).padStart(3,'0')
 if(bank.find(q=>q[0]===id)?.[4]!==line[0])throw Error(id)
 solutions[id]=line.slice(2).split('|')
 })
}
explain('F038',3,`
B 4600 söylediğimiz ilk sayı. Sekizinci sayıya ulaşmak için 7 adım atarız.|Her adım 100 olduğuna göre 7 × 100 = 700. Son sayı 4600 + 700 = 5300.
C 5551’in birler basamağı 1. En yakın onluğa yuvarlarken aşağı ineriz.|5551, 5550’ye yalnızca 1 uzaklıkta. C satırında 5560 yazdığı için bu satır hatalı.
D İki uçtaki sayıları sayma. 57 437’den başla ve 57 442’de dur.|Son iki basamakları sayalım. 37, 38, 39, 40, 41, 42. Toplam 6 sayı var.
A 84’ten 80’e geçerken 4, 80’den 70’e geçerken 10 çıkarılmış. Bu iki adım tekrarlanıyor.|56 − 4 = 52. Kontrol edelim. 52 − 10 = 42.
D En alt satırdan başlayalım. Üç eş üçgen 27 ise her biri 27 ÷ 3 = 9.|9 × kare = 45 olduğundan kare 5’tir.|Daireyi 5’e bölünce 3 çıkıyor. O hâlde daire 3 × 5 = 15.
B Dört basamaklı en büyük çift sayı 9998. 101’de 1 iki kez kullanılıyor. Bu yüzden rakamları farklı en küçük üç basamaklı tek sayı 103.|9998 + 100 = 10 098. Bir de 3 ekleyince 10 101 buluruz.
C Kartonu çevirmeden sola kaydır. Üst sıradaki toplamlar 2400 + 1200 = 3600 ve 1600 + 800 = 2400.|Alt sırada 1200 + 500 = 1700 ve 1400 + 700 = 2100 var. 2200 hiçbirinde yok.
B Büyük servisler 8 × 22 = 176 öğrenci taşır.|Geriye 14 − 8 = 6 servis kalır. Bunlar 6 × 18 = 108 öğrenci taşır.|Toplam 176 + 108 = 284 öğrenci.
C Okulu 12 eş grup olarak düşün. 3 grupta 210 öğrenci varsa 1 grupta 210 ÷ 3 = 70 öğrenci vardır.|12 grubun tamamı 12 × 70 = 840 öğrencidir.
C 17.25’e önce 2 saat ekle. Saat 19.25 olur.|25 + 23 = 48 dakika. Film 19.48’de biter.
D Her iki tam sayı arasında 5 eş aralık var. Her küçük adım 1/5.|A, sıfırdan 3 adım ileride, yani 3/5. B, 1’den 4 adım ileride, yani 1 tam 4/5. C ise 3 tam 2/5.
A 100 liranın onda biri 10 liradır. Pazartesi 20, salı 40, çarşamba 30, perşembe 10 lira harcanmış.|40, 30, 20, 10 sırası bize salı, çarşamba, pazartesi ve perşembeyi verir.
A Önce en kısa sütunu bul. 20 zebrayı gösteriyor.|En uzun sütun 60 fili gösteriyor. Soruda önce en az, sonra en fazla istendiği için sıra zebra ve fil.
B Dikey çizgiyi ayna gibi düşün. Üstteki yatay parça yine üstte kalır.|Çizgiye en yakın uzun kol, aynanın sağında da çizginin hemen yanında olmalı. B bu iki koşulu sağlıyor.
C 65 ipin toplam uzunluğu 65 × 15 = 975 cm.|10 metre 1000 cm eder. Eksik uzunluk 1000 − 975 = 25 cm.
A Birler sütununda dört R var. Toplamın son rakamı 4 olmalı. Seçeneklerde yalnızca 4 × 6 = 24 bu koşulu sağlar.|Kontrol edelim. 6666 + 666 + 66 + 6 = 7404.
D Ali, Ayşe’den 8 + 4 = 12 yaş büyük. Büyük olan kişi daha önce doğar.|1990 − 12 = 1978.
B Taksitleri ay sayılarıyla çarpalım. Süpürge 4500 × 9 = 40 500 TL, bilgisayar 7500 × 12 = 90 000 TL, yazıcı 5500 × 8 = 44 000 TL.|Toplam 174 500 TL. B seçeneğinde 175 500 TL yazdığı için yanlış ifade B’dir.
C Önce aynı birimleri topla. 10 ay, 5 hafta ve 32 gün bulursun.|Sorudaki kabule göre 32 gün, 1 ay 2 gündür. 5 hafta ise 1 ay 1 haftadır.|Toplam 12 ay 1 hafta 2 gün, yani 1 yıl 1 hafta 2 gün.
C Grafikte Beşiktaş 16, Trabzonspor 7 şampiyonluk kazanmış. Toplamları 16 + 7 = 23.|Galatasaray’ın sütunu 24’ü gösteriyor. 23, 24’ten küçük olduğu için C doğru.
`)
explain('F042',3,`
C C’deki “her” ve “mutlaka” sözcüklerine dikkat et. Paragraf yaşlanınca hareketlerin yavaşlamasından genel olarak söz ediyor.|Bunun istisnasız herkes için geçerli olduğunu metinden çıkaramayız.
A Görselde su, beslenme, egzersiz, uyku ve stresle ilgili beş öneri var.|En kapsamlı mesaj beşini birden içermeli. Diğer seçenekler önerilerin yalnızca bir bölümüne değiniyor.
B Yıl ile sene, hane ile ev, rüzgâr ile yel aynı anlamda kullanılabilir.|Nehir için “ırmak” diyebiliriz. Dere daha küçük bir akarsudur.
D Harf harf okunan kısaltmalarda ek, son harfin okunuşuna uyar. TTK “te te ke” diye okunur.|Son ses “e” olduğu için TTK’nin yazılır. Diğerleri THY’nin, TBMM’ye ve TDK’nin olmalı.
D “Şu elmaları yemelisin.” dediğinde cümle yine anlamlı. Buradaki “da” elmaların da yenmesini söylüyor ve ayrı yazılıyor.|Diğer cümlelerde doğru yazımlar “ben de”, “Ayten de” ve “yolda” olur.
B İnternette bir sayfaya gitmek için tıkladığın bağlantıya “link” denir. Bu yüzden “link” ile “paylaşım” eşleştirmesi yanlış.
A Sükût, sessizlik demektir. Atasözünde konuşmaya gümüş, susmaya ise daha değerli olan altın denmiş. Böylece bazen sessiz kalmanın değeri anlatılıyor.
C Kişi Begüm, yer park, zaman bir sabah. Begüm yürüyüşe çıkıyor, köpekle karşılaşıyor ve eve dönüyor. Olayları sırayla anlatan bu metin hikâye edici bir metindir.
C Dünya ve Güneş burada gök cismi adları olduğu için büyük harfle başlar. Güneş’e gelen ek kesme işaretiyle ayrılır.|Diğer seçeneklerde “19 Mayıs’ta”, “doğum günü” ve “üçer” yazılmalı.
A “Gözlerim kamaştı” sözü burada kişinin güzellikten çok etkilendiğini anlatıyor. Diğer cümlelerde gözün yaşarması, acıması ya da görmesi gerçek anlamda kullanılmış.
C Begüm sınava çalışmadan girmiş. Öğretmeni, başarı için emek gerektiğini hatırlatıyor. Atasözü böylece Begüm’ün neden başarısız olduğunu açıklıyor.
A Cümlede “cesur” yerine “yürekli” koymayı dene. Anlam değişmiyor. “Güçlü” olmak ise her zaman cesur olmak anlamına gelmez.
A “Monoton” hep aynı biçimde süren, yani tekdüze demektir. “Trend” ise bir dönemde öne çıkan eğilimi anlatır. İki karşılığın birlikte bulunduğu seçenek A.
C “Boş kutu” dediğimizde içinde bir şey olmadığını söyleriz. Burada “boş” sözüyle geçmişteki üzüntülerin gereksiz olduğu anlatılıyor. Bu yüzden III mecaz anlamlı.
C Önce oyuncuların ortadakileri vurmaya çalışması gerekir. Ancak bundan sonra ortada tek bir oyuncu kalabilir.|IV, III’ten önce gelmeli. Doğru sıra I, II, IV, III, V.
C Sözcükleri ayıralım. Sim-siyah, sım-sıcak ve düm-düz sözcüklerinde pekiştirme sesi “m”dir.|Tap-taze sözcüğünde ise “p” kullanılmış.
D “Gözlerimdeki” sözcüğünde “-ki” yaşların nerede olduğunu gösterir ve bitişik yazılır. “Yaşlar da” sözünde “da” bağlaçtır ve ayrı yazılır.|Diğerlerinde “derste de”, “çalışmıyor ki” ve “kalem de” yazılmalı.
D Terim, bir bilim, sanat ya da spor dalında özel anlam taşıyan sözdür. Altı çizili sözler burada kişinin sıkıntılarını ve duygularını anlatıyor. Hiçbiri özel bir alanın terimi olarak kullanılmamış.
C Fotoğrafta kitaplar ve okuyan bir kız görüyoruz. Kitapların türünü ya da kızın en çok hangi türü sevdiğini gösteren bir ipucu yok. Bu yüzden şiiri en çok sevdiğini söyleyemeyiz.
A Öğretmenin öğrencileri dinlediğini, sorunlara çözüm bulduğunu ve hayvanları beslediğini okuyoruz.|Ders başarısını her şeyden üstün tuttuğuna dair bir bilgi verilmemiş. Bu nedenle A’yı seçeriz.
`)
explain('F042',26,`
C Rüzgârın taşıdığı kumlar ve akan su kayaları aşındırır. Isınma ve soğuma da çatlaklara yol açabilir. Soruda aranan bu doğal etkenlerin dışında kalan seçenek elektriktir.
C Günümüzde yaşayan bir çekirgeyi gözlemleyerek nasıl hareket ettiğini ve vücut yapısını inceleyebiliriz. Megalodon, tüylü mamut ve sorudaki dinozorlar içinse geçmişten kalan izlere ihtiyaç duyarız.
B Dünya’nın kendi çevresindeki bir turu yaklaşık bir gün sürer. Güneş çevresindeki bir turu ise bir yıl sürer. B seçeneğinde bu süre bir ay olarak verilmiş.
A Karbonhidratlar enerji verir, proteinler büyümeye ve onarıma yardım eder, vitaminler vücudun çalışmasını düzenler. Böylece eşleşme 1-c, 2-b, 3-a olur.
D Araba yokuştan inerken hızlanır. Düz yolda sürtünme onu yavaşlatır. Bir süre sonra durur. Bu sırayı D’de buluruz.
C İlk mıknatısın sağ ucu S ise diğer ucu I = N olur.|Karşılıklı uçlar birbirini çektiğine göre S’nin karşısındaki II = N olmalı. İkinci mıknatısın öteki ucu da III = S olur.
C Taşı koymadan önce su seviyesi 200 mL, koyduktan sonra 400 mL. Taşın kapladığı yeri bulmak için farkı alırız. 400 − 200 = 200 mL.
B Suyun buza dönüşmesi donma, suyun buhar hâline geçmesi buharlaşma, buzun suya dönüşmesi erimedir. Bu üç olay B’de aynı sıradadır.
A Süzgeç pirinç, kum veya taş gibi çözünmeyen parçaları tutabilir. Çözünmüş tuz ise suyla birlikte süzgeçten geçer. Bu yüzden tuzlu suyu süzerek tuzu ayıramayız.
B Gürültülü iş yerlerini uzaklaştırmak ve gereksiz korna seslerini önlemek gürültüyü azaltır. Yalıtım ve ağaçlandırma da sesin yayılmasını azaltmaya yardım eder. Dört öneri de aynı amaca yöneliktir.
`)
explain('F042',39,`
D Maddelerde tekrarlanan “her çocuk” ifadesine dikkat et. Sağlık ve eğitim hakları bütün çocuklara aittir. Metinde çocukların çalışması ya da para kazanmasıyla ilgili bir madde yok.
C Bilinçli tüketici ihtiyacını, bütçesini ve çevreyi düşünür. Geri dönüştürülmüş malzemeden yapılan ambalajlara dikkat etmek çevreyi gözeten bir davranıştır.
D Soruda “deprem anında” deniyor. Çanta hazırlama ve eşyaları sabitleme önceden yapılır.|Bina içindeyken sarsıntı sırasında merdivenlere koşma. Güvenli bir yerde çök, başını ve enseni koruyarak kapan, sağlam bir yere tutun ve sarsıntının bitmesini bekle.
A Dağlar, doğal göller ve nehirler kendiliğinden oluşabilir. Barajı ise insanlar su biriktirmek için yapar. Bu nedenle baraj beşerî bir unsurdur.
B Önce 1919’da Mustafa Kemal Samsun’a çıktı ve aynı yıl Sivas Kongresi yapıldı. 1920’de TBMM açıldı. Cumhuriyet 1923’te ilan edildi. En son gerçekleşen olay B’dir.
`)
explain('F042',47,`
B Öğüdün içindeki “onlara selam ver” sözü cevabı gösteriyor. Enes’ten ailesinin yanına geldiğinde selam vermesi isteniyor.
D Ayette Allah’a, meleklere, kitaplara ve peygamberlere imandan söz ediliyor. Seçenekler arasında bu ayette adı geçmeyen inanç esası kader ve kazaya imandır.
B İnsanların farklı düşünceleri olabileceğini kabul etmek ve onları rahatsız etmemeye özen göstermek saygıdır. Örneğin farklı düşünen bir arkadaşını sözünü kesmeden dinlersin.
A Şeyma’nın annesi olan ve Hz. Muhammed’e sütannelik yapan kişinin adı Halime’dir. A seçeneğinde bu kişinin adı Fâtıma olarak yazıldığı için hata buradadır.
C Salli ve Bârik dualarında Hz. Muhammed ve ailesi için dua edilir. Soruda aranan salavat duaları bu ikisidir.
`)
function solutionFor(id){
 const steps=solutions[id]
 if(!steps?.length)return ''
 const safe=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 return '<details open class="explain"><summary>Nasıl çözeriz?</summary>'+steps.map((x,i)=>'<div>'+(steps.length>1?'<b>'+(i+1)+'</b>':'')+'<span>'+safe(x)+'</span></div>').join('')+'</details>'
}
explain('F034',3,`
A 127 534 sayısında 7 ile 5 yer değiştirince 125 734 olur.|127 534 − 125 734 = 1800.
D En küçük sayı 4567, en büyük sayı 7654’tür.|4567 en yakın onluğa 4570, 7654 en yakın yüzlüğe 7700 olarak yuvarlanır. 4570 + 7700 = 12 270.
B Rakamları farklı en küçük dört basamaklı tek sayı 1023’tür.|Eksilen sayıyı bulmak için 3246 + 1023 = 4269 işlemini yaparız.
B İlk üç gün toplam 7000 − 3500 = 3500 kişi gelmiştir.|Üçüncü günü en büyük yapmak için ilk iki günü en küçük seçelim: 1000 ve 1001. 3500 − 2001 = 1499.
D Karşılıklı sayıları çarpalım: A’da 4 × 20 = 1 × 80; B’de 60 × 25 = 20 × 75; C’de 55 × 30 = 11 × 150.|D’de 90 × 60 = 5400 ama 30 × 120 = 3600. Eşit değiller.
A Kırmızı parçaları say: 3 + 2 + 3 + 2 = 10.|15 kırmızı parça olması için 15 − 10 = 5 parça daha boyanır.
C 24 + 6 = 30. Kare ÷ 4 = 30 ise kare 120’dir.|20 × 21 = 420. 420 − 120 = 300 ve 300 ÷ 30 = 10, yani üçgen 10’dur.|120 ÷ 10 = 12.
B 08.30 + 1 saat 5 dakika = 09.35.|09.35 + 1 saat 55 dakika = 11.30. Son uçuş 1 saat 30 dakika sürer: 13.00.
C Bilinen üç ay: 324 + 336 + 441 = 1101. İkinci ve dördüncü ay toplamı 2400 − 1101 = 1299.|İkinci ay daha fazla olmalı. En yakın iki farklı sayı 650 ve 649’dur; dördüncü ay en fazla 649 olabilir.
C Dört adet 1 kg ağırlık 4 kg eder. Üç adet 250 g ise 750 g eder.|Toplam 4 kg 750 g.
A OK ışını sağa doğru gidiyor. L noktası O’nun sağ üstündedir; OL ile OK arasındaki açı 90°’den küçüktür. M dik, N geniş, P doğru açı oluşturur.
C 700 mm = 70 cm. Altı kitabın kalınlığı 6 × 15 = 90 mm = 9 cm.|Kalemlik 21 cm yüksekliğinde yerleştirildiğinde toplam 70 + 9 + 21 = 100 cm olur.
C Şeklin kapladığı 10 × 6 dikdörtgen 60 birimkaredir.|İki yandaki beyaz üçgenlerin toplamı 18, üst ve alt çentikler 4, ortadaki boşluk 4 birimkaredir.|60 − 18 − 4 − 4 = 34.
D Mavi ve kırmızı toplar 56 + 48 = 104 tanedir. Yeni sarı top sayısı 104 ÷ 2 = 52 olur.|Son toplam 104 + 52 = 156.
A Verilen açının bir kolu dikey, diğer kolu 3 kare sağa ve 2 kare yukarı gidiyor. A’daki aynı açı ters yönde çizilmiş. Açının yönü değişse de ölçüsü değişmez.
`)
explain('F049',3,`
C Resimde tavşan ile dağ var. Tavşan küskün görünürken dağın bundan haberi yok. Atasözü, birinin küskünlüğünün karşı tarafta fark edilmeyebileceğini anlatır.
C Göz gezdirmek, bir şeye ayrıntısına girmeden hızlıca bakmaktır. Ürünleri iyice incelemek anlamına gelmez.
B Metin, atık kâğıtların yeniden kullanılmasıyla ağaçların korunacağını ve çevreye daha az zarar verileceğini anlatıyor. Ana düşünce geri dönüşümün yararıdır.
A Arıların küçük olmalarına rağmen büyük işler yaptığı, uzun süre çalıştığı ve iş bölümü yaptığı anlatılmış. Polen ve nektarı ne için kullandıkları açıklanmamış.
D Doğa alanlarını 300, tarihî yapıları 250 kişi ziyaret etmiş. 300 sayısı 250’den büyüktür.
D Esra kostüm giymiş ve arkadaşlarıyla birlikte gösteri yapmış. Bu ipuçlarına en uygun etkinlik yöresel halk oyunlarıdır.
C Doğa bize hava, su ve besin sağladığı için onu korumalıyız. Metin bunu neden yapmamız gerektiğini ve saygı göstererek nasıl yapabileceğimizi açıklıyor.
C Araçlar insanlar gibi yatamaz. Burada yatmak sözcüğü kullanılmadan durmak anlamındadır; gerçek anlamından uzaklaşmıştır.
C Resimlerin hepsinde çöpler farklı yerlere saçılmış. Ortak konu çevre kirliliğidir.
B Okunan sayıların toplamını, öğrenci adlarını ve en çok okunan türü bulabiliriz. Kitaplıkta okunmamış kaç kitap olduğu verilmediği için tüm kitapların sayısı bilinemez.
D Aslan ve fare karakterler, orman yer, tuzaktan kurtarma olaydır. Metinde zamanın tam olarak ne zaman olduğu belirtilmemiş; “bir gün” gibi belirsiz ifadeler var. Sorunun beklediği cevap D’dir.
B Afişte okul, 19 Mart 2024 ve saat 13.00 yazıyor. Serginin kimlere yönelik olduğu belirtilmemiş.
C Birinci cümlede diğer kişilerle, üçüncüde sunumlar, dördüncüde bu yıl ile önceki yıl karşılaştırılıyor. İkinci cümlede karşılaştırma yok. Toplam 3.
A Uzun boylu olmak dış görünüşle ilgili fiziksel bir özelliktir. Diğer üçü kişilik ve davranış özellikleridir.
B Yay ayraç içindeki Ağır adımlarla yaklaştı ifadesi, konuşan kişinin sahnede ne yaptığını anlatıyor. Bu, verilen kullanıma uygun örnektir.
`)
explain('F049',21,`
B Madenler doğada bulunan ekonomik değeri olan maddelerdir ve ham madde olarak kullanılır. İlkokul düzeyindeki tanıma göre 1 ve 4 için Evet yazılmalıydı.
B Dünya’nın Güneş çevresinde dolanması ve dönme ekseninin eğik olması mevsimlerin oluşmasını sağlar. Kendi çevresinde dönmesi ise gece ve gündüzü oluşturur.
D Fırıncı hamurun şeklini değiştiriyor. Gazete kâğıdını buruştururken de kuvvet uygulayarak şeklini değiştiririz.
B Aynı kutuplar birbirini iter, farklı kutuplar birbirini çeker. Deney bize mıknatısların birbirine hangi kuvvetleri uyguladığını gösterir.
D II’de kaplumbağalar, III’te kuşlar yapay ışıklardan etkileniyor. I ise gözlemevinin yapısıyla ilgili, doğal hayatın etkilenmesi değil.
D Taşın hacmini bulmak için suyun son seviyesinden 50 ml’yi çıkarırız. Uygun son seviye 60–80 ml arasıdır.|D’de seviye 80 ml’nin üzerinde olduğundan taş 30 ml’den büyüktür.
B Pil ve kapalı bir devre gerekli. K’da anahtar açık, M’de hem anahtar açık hem pil yok. Yalnız L’de ampul yanar.
B Pirinç ile su süzülerek, kum ile çakıl elenerek ayrılır. Demir tozu mıknatısla çekilir, odun talaşı çekilmez. Yalnız Kerem doğru.
C Kolonya sıvı hâlden gaz hâle geçerek havaya karışır. Buna buharlaşma denir.
D Isı, sıcak bilyeden soğuk suya geçmiştir. Su ısı alıp ısınmış, bilye ısı vermiştir. Sudan bilyeye ısı geçtiğini söylemek yanlıştır.
A Floresan, ampul ve LED elektrikle çalışan ışık kaynaklarıdır. Mum ise yanarak ışık verir.
C Gürültülü araçları çok erken veya geç saatte kullanmak çevreyi rahatsız edebilir. Diğer seçenekler gürültüyü azaltmaya yardımcı olur.
B İhtiyacın kadar yemek almak, buzdolabı kapağını uzun süre açık tutmamak ve dolabı güneşten uzak tutmak tasarrufa yardımcı olur. Bunlar 1, 3 ve 6. maddelerdir; toplam 3.
A Anahtar açıkken devre tamamlanmaz ve ampul yanmaz: doğru. Ampul elektrik enerjisini ışığa dönüştürür: doğru. D, D yolunu takip edince 1. çıkışa ulaşırız.
B Basit devre için pil, ampul ve bağlantı kablosu yeterlidir. Bu üçünü getiren Ege’dir. Anahtar ve duy zorunlu değildir.
`)
explain('F049',39,`
A Okuldaki kulüp çalışması, evde yapmamız gereken sorumluluklardan değildir. Diğer görevler evde ailemize yardımcı olmamızı sağlar.
C Emir tenis oynuyor ve bağlama çalıyor. Bunları yapmasından ilgi alanlarını öğreniriz, fakat hangisini daha çok sevdiğini bilemeyiz.
D Kroki, bir yeri kuş bakışı ve kabaca gösterir. Krokide üst tarafın her zaman kuzey olduğunu söyleyemeyiz.
B Çarşambanın dört zaman dilimindeki hava durumları birbirinden farklıdır. Görseller sıcaklık derecesini belirtmez.
C Herkesin aynı düşünmesi gerekmez. Farklılıklara saygı duymak gerekir ve farklı olmak ayrımcılık nedeni değildir. Üç ifade doğrudur.
D Türkiye Cumhuriyeti kimlik kartı, kişinin Türkiye Cumhuriyeti vatandaşı olduğunu gösterir; yabancı uyruklu olduğunu söyleyemeyiz.
A Can, arkadaşlarının gözlükleriyle ilgili farklılıklarını saygıyla karşılamalıdır. İnsanların özellikleriyle alay etmemeliyiz.
A Pusulanın renkli ucu kuzeyi gösterir, doğuyu değil. Kaynak anahtar A’yı seçmiştir.|Ancak B de sorunludur: yosunlu yön kuzey kabul edilirse yüzümüz kuzeye dönükken sol kolumuz batıyı gösterir. Yani soruda iki yanlış ifade vardır. Yosun ayrıca gerçek hayatta güvenilir bir yön göstergesi değildir.
B Beslenme, barınma ve giyinme temel ihtiyaçlarımızdır. Spor sağlığımız için yararlıdır fakat bu grupta yer almaz.
B Türkiye’nin Avrupa’daki topraklarına Trakya, Asya’daki topraklarına Anadolu denir.
`)
explain('F049',52,`
C Besmele bir işe Allah’ın adıyla başlamaktır. İnsanlara güven ve esenlik dilemek için selam veririz; bu, besmele ile aynı şey değildir.
C Anne ve babaya güzel söz söylemek ve onları azarlamamak, onlara saygılı davranmayı öğütler. Diğer ayetler başka konulardadır.
B Namazdan önce abdest alınır. B seçeneğinde yüzün, kolların ve ayakların yıkanması, başın mesh edilmesi anlatılıyor.
A Allah’ın mesajlarını insanlara iletmek için seçtiği elçilere peygamber denir. Kitap değil, peygamber yazılmalıdır. Paragrafta kitaplarla peygamberler karıştırılmıştır.
D Soruda belirtilen beş kişi Hz. Muhammed, Hz. Fatıma, Hz. Ali, Hz. Hasan ve Hz. Hüseyin’dir. Hz. Ömer bu beş kişi arasında değildir.
B İnşallah, Allah izin verirse demektir. Gelecekte yapmayı düşündüğümüz işler için söyleriz.
C Öldükten sonra yeniden dirilmeye ve ölümden sonraki hayata inanmak ahirete imanla ilgilidir.
A Kur’an-ı Kerim’in ilk suresi Fatiha’dır. Yedi ayetten oluşur ve adı açılış anlamına gelir.
C Mekke’de haksızlıklara karşı insanları korumak amacıyla kurulan topluluk Erdemliler Birliği (Hilfü’l-Fudûl) olarak bilinir.
D Müslümanların ilk hicreti Habeşistan’a gerçekleşmiştir. Medine’ye hicret daha sonra olmuştur.
`)
explain('F049',65,`
D Harfleri P-İ-Ş-M-A-N-L-I-K sırasına koyarsak pişmanlık kelimesini elde ederiz. Pişmanlık bir duygudur.
C 30 elma, 10 elmanın üç katıdır. Bunun karşılığı 3 karpuz ve 6 kavundur.|3 kavun 2 karpuz ise 6 kavun 4 karpuz eder. 3 + 4 = 7 karpuz.
D Rakamları toplayıp 2 ile çarpıyoruz: (4 + 3) × 2 = 14, (8 + 2) × 2 = 20.|(1 + 2 + 3) × 2 = 12.
A Boyalı iki dilim her adımda saat yönünde bir dilim ilerliyor. Bir sonraki şeklin sağ alt ve alt dilimleri boyalı olur.
A Soldaki ve sağdaki sayıları çarpıp alttaki sayıya bölüyoruz. 10 × 4 ÷ 8 = 5; 8 × 6 ÷ 12 = 4.|9 × 8 ÷ 6 = 12.
`)
explain('F068',3,`
B 5 gün = 120 saat. 120 ÷ 3 = 40 kez 5 dakika geri kalır.|40 × 5 = 200 dakika = 3 saat 20 dakika. 10.00’dan çıkarınca 06.40 olur.
B Her beş çizgi 5 kişiyi gösterir. Kedi 24, köpek 27, kuzu 18, kuş 21 kişi tarafından seçilmiş.|Bu dört değeri doğru gösteren grafik B’dir.
C Küpü katladığımızda 3 ve 6 numaralı yüzler karşılıklı durur. Karşılıklı yüzlerin ortak kenarı bulunmaz.
D Aynadaki görüntü gibi her kareyi eksenin diğer tarafına aynı uzaklıkta taşımalıyız. Orta sırada eksene en yakın boyalı kare koyu renkli, en uzaktaki beyaz noktalı mor olmalıdır. D bu düzeni korur.
C 2 m 8500 mm = 1050 cm, 540 mm = 54 cm, 35 km 7000 m = 42 km, 5000 mm 2800 cm = 33 m ve 4 km 85 m = 4085 m doğrudur. Toplam 5 eşitlik doğru.
B Onlar basamağı 7 olduğu için yüzler basamağı 6 olmalıdır: 467B yuvarlanınca 4700 olur.|B, 4, 6 veya 7 olamaz. 0 + 1 + 2 + 3 + 5 + 8 + 9 = 28.
A 3115 + 2477 = 5592; tahmini sonuç 3120 + 2480 = 5600. Gerçek sonuç 8 eksik, doğru.|3741 + 885 = 4626; tahmini sonuç 3740 + 890 = 4630. Gerçek sonuç daha küçük, doğru. 1. çıkış.
D İkinci ve beşinci haftaların toplamı 8500 − (2019 + 1547 + 1344) = 3590.|İkinci hafta en çok soru çözüldüğü için en az 2020 soru olmalı. Beşinci hafta en çok 3590 − 2020 = 1570 olur.
C Kısa kenar 76 × 2 ÷ 4 = 38 cm. Dört dikdörtgenin ayrı ayrı çevreleri toplamı 4 × (76 + 38) × 2 = 912 cm.|Birleşen üç kenarın her biri 38 cm ve ikişer kez sayılmış. 912 − 6 × 38 = 684 cm.
B 2 ton = 2000 kg. 2000 ÷ 25 = 80 çuval. Satıştan 80 × 175 = 14 000 TL alınır.|Alış 2 × 6000 = 12 000 TL. Kâr 14 000 − 12 000 = 2000 TL.
A Bir günde 4 × 14 + 6 × 12 = 56 + 72 = 128 litre kullanılır.|İki hafta 14 gün. 128 × 14 = 1792 litre.
C 71 × 100 = 7100 olmalı. III. satırdaki 7010 yanlış olduğu hâlde doğru olarak işaretlenmiş.
A Kamyon 88 × 14 = 1232 km yol gider. Otomobil 1232 ÷ 8 = 154 km/sa hızla gider.|Hız farkı 154 − 88 = 66 km/sa.
A Paydalar eşit olduğu için paylara bakalım. Basit kesirde en büyük pay 46, yani C en çok 27 olur.|A + 13 < 53 − B ise A + B < 40. A ile B’nin toplamı en çok 39 olur. 39 + 27 = 66.
D Yarım depo 8/16’dır. Eklenen 135 litre, 8/16 − 3/16 = 5/16’ya karşılık gelir.|135 ÷ 5 = 27 litre bir parçadır. 27 × 16 = 432 litre.
`)
explain('F062',3,`
A Önce kartal balığı yakalamış ve yuvasına dönmektedir (2). İnsanları görür (5), insanlar taş atar (4), kartal balığı düşürür (1), insanlar balığı alır (3).
D Dil adları büyük harfle başlar: Almanca. A’da Güneş, C’de Ahmet Bey büyük harfle yazılmalı; B’de belirli bir gün bildirmeyen mayıs küçük harfle başlamalıdır.
D Avukatın kısaltması Av. şeklindedir, Avk. değil. TDK’nin son harfi K, ke diye okunur; bu nedenle TDK’nin yazılmalıdır. Ayşe ve Selim hata yapmıştır.
C Biletlerin yanması, biletlerin kullanılamaması anlamında mecazdır. Omurga bir fen bilimleri terimidir. Ayakkabıyla ilgili son cümle gerçek anlamlıdır.
C Seslenme, itiraz ve şaşırma bildiren cümlelerin sonuna ünlem gelir. Bunlar sağ üst, sol orta ve sağ alt kutulardır.
B kg küçük harfli, TDK büyük harfli, Alm. ve İng. noktalı kısaltmalardır. Kelime gibi okunan bir kısaltma örneği verilmemiştir.
D Grafik en çok üretim yapan beş ili gösterir. Başka illerde de fasulye yetişebilir; bütün üretimin bu beş ilde olduğunu çıkaramayız.
D Almak burada sırasıyla kaplamak, içine sığdırmak, temizlemek ve rengini soldurmak anlamlarında kullanılmıştır. Dört ayrı anlam vardır.
C Korkak–cesur, kâr–zarar, dar–geniş zıt anlamlıdır. Taze ve sıcak birbirinin zıttı değildir.
C Galileo’nun gök cisimlerinde Dünya’ya benzer özellikler gördüğü anlatılır; bu özelliklerin neler olduğu açıklanmaz.
D Can elmayı çilek kadar sevmiyor demek, çileği elmadan daha fazla seviyor demektir. Diğer meyveler hakkında bilgi yoktur.
A Sorunun hedeflediği karşılıklar Eda’nın mesaj (ileti) ve Efe’nin defans (savunma) sözcükleridir. Ancak matematik, cevap, kütüphane gibi dilimize yerleşmiş başka alıntı sözcükler de vardır; soru bu açıdan geniş anlamıyla belirsizdir.
B Belirli bir tarih bildirmeyen haziran küçük harfle yazılır. Burada dünya sözcüğü de çok anlamında kullanılmıştır. Diğerlerinde amcam, Antep fıstığı, Ağrı Dağı yazımları düzeltilmelidir.
D Paragrafın asıl konusu insanların üretim, ulaşım ve enerji ihtiyaçlarını karşılarken çevreye zarar verebilmesidir. Diğer seçenekler bunun yalnız bir kısmını anlatır.
C Kabiliyet = yetenek, misafir = konuk, vatan = yurt. C’de bu üç sözcük istenen sırayla kullanılmıştır.
`)
explain('F062',21,`
A Kaynak anahtarı 1 numaralı bölgeyi gösteriyor. Dünya batıdan doğuya döner; aynı enlemde batıdaki yerlerde Güneş daha geç batar.|Şekilde bölgeler farklı enlemlerde ve boylamlarda göründüğünden, dönüş yönü ve konumlar yeterince açık verilmemiş. Çizim tek başına kesin bir sıralama yapmaya elverişli değil.
D Isı sıcak maddeden soğuk maddeye geçer. Elimiz buza ısı verir, buz ısı alarak erir.
A Aynı kutuplar birbirini iter, zıt kutuplar birbirini çeker. Üçüncü sırada N ile N karşı karşıyadır ve birbirini iter.
D Meşale ve gaz lambası elektrikli aydınlatmadan önce kullanılmıştır. LED ampul, klasik akkor ampulden de sonra geliştirilmiştir.
C Güç kaynağı çıkarılırsa ampul yanmaz, ilk ifade yanlış. Kablo kopuksa elektrik devresi tamamlanmaz, ikinci ifade doğru. 3. çıkış.
A Dünya Güneş’in çevresinde dolanır; Güneş Dünya’nın çevresinde dolanmaz. I. satır yanlış olduğu hâlde doğru işaretlenmiştir.
B Parçada çeşitli yiyeceklerin, kuru görünenlerin bile, su içerdiği örneklerle açıklanmıştır.
A Kapı zili, elektrik motoru, bilgisayar, buzdolabı, hoparlör ve pusulada mıknatıs kullanılabilir. Futbol topu, standart ütü ve bisiklet için soruda mıknatıs gerekmiyor.
C Elma 165 − 120 = 45 ml hacme sahiptir. Armut ile portakalın toplam hacmi de 45 ml’dir.|Bu nedenle elma armuttan büyüktür; armut ve portakalın ayrı ayrı hacimlerini bilemeyiz.
D Pirinç-su ve süt-saman süzülür. Çakıl-kum ve nohut-mercimek elenir. Nikel tozu mıknatısla ayrılabilir.
B İyi bir aydınlatma aracı kullanışlı, uzun ömürlü ve az enerjiyle çok ışık veren bir araç olmalıdır. Pahalı olması istenen bir özellik değildir.
D Dikkat dağınıklığı, korku ve işitme kaybı insanlar üzerindeki sağlık etkileridir. Sorunun konusu ses kirliliğinin insan sağlığına etkileridir.
C Sebze ve meyveleri su dolu kapta yıkamak su tasarrufuyla ilgilidir. Diğerleri elektrik tasarrufu önerileridir.
C Elektrik devresinde anahtar açıkken devre tamamlanmaz, lamba yanmaz. İlk ifade yanlış. Düğmeler ve ampuller arasındaki devre kontrol edilebilir, ikinci ifade doğru: 3. çıkış.|Günlük dilde ışığı açmak başka anlamda kullanılır; burada açık anahtar teknik anlamdadır.
B Açık anahtar devreyi keser. Pil, kablo, ampul ve anahtar temel devre elemanlarıdır. Duy ve pil yatağı olmadan da devre kurulabilir. Elektriğin izlediği kapalı yola elektrik devresi denir.
`)
explain('F062',39,`
C Mucitler merak eder, kararlı çalışır ve araştırır. Yeni fikirlere kapalı olmak ise istenmez. İlk üç özellik doğrudur.
A Sütçü İmam, Antep değil Maraş’ın Millî Mücadele kahramanıdır. Antep’te Şahin Bey öne çıkar. Ali Saip Bey Urfa, Hasan Tahsin İzmir ile anılır. Rahmiye Hanım ise Çukurova (bugünkü Osmaniye) yöresinde mücadele etmiştir.
C Soruda yosunlu taraf kuzey kabul edilmiştir. Hasan’ın arkası kuzey, yüzü güney ise sağ kolu batıyı gösterir. Yosun gerçek hayatta tek başına güvenilir bir pusula değildir.
D Çiftçi buğday yetiştirir, fırıncı ekmek yapar ve şoför taşımaya yardımcı olur. Manavın temel işi sebze ve meyve satmaktır.
A Oyuncakları toplamak, okul çantasını hazırlamak ve odayı düzenli tutmak çocukların yapabileceği görevlerdir. Çamaşır yıkama, soruda çocuklara verilen temel sorumluluklar arasında değildir.
A Farklı düşünce ve tercihlere saygı hoşgörü, başkasının duygularını anlamaya çalışma empatidir. Sıra hoşgörü, empati, empati, hoşgörü olur.
D İlk bilgi Yörük Ali Efe, ikinci Şahin Bey, üçüncü Şerife Bacı ile ilgilidir. Genelkurmay Başkanlığı bilgisi bir komutana aittir. Hasan Tahsin hakkında bilgi verilmemiştir.
C Güvenli yaşam, barınma ve ayrımcılığa uğramama hakları anlatılmıştır. Okula gitmek ve eğitim almakla ilgili bilgi yoktur.
D İcat yapmak çalışma ister. İhtiyaçlar ve hayatı kolaylaştırma isteği icatları doğurur. Bir ürün tasarlamak için mutlaka bilim insanı olmak gerekmez. Sıra Y, D, D, Y.
C Bulmacada ham madde, dağıtım, üretim ve tüketim bulunuyor. Aile ihtiyaçları için yapılan harcamaya gider denir. Gider sözcüğü bulmacada yoktur.
`)
explain('F062',52,`
B Maşallah güzel ve sevindirici bir durum karşısında beğenimizi anlatan bir ifadedir. Yeni doğan bebeği görünce söylenebilir. Allah korusun da iyi bir dilektir; soruda beklenen sevinç ve beğeni ifadesi maşallahtır.
D İslam ahlakında dürüst olmak güzel bir davranıştır. Yalan söylemek, insanlara üstünlük taslamak ve onları incitecek lakaplar takmak doğru değildir.
D Hz. Muhammed, Mekkelileri İslam’a davet etmek için Safa tepesinde topladı. Hira, ilk vahyin geldiği mağaranın adıdır.
C Günde beş vakit yapılan ibadet namazdır. Dinî sorumluluk çağına gelmiş ve akıl sağlığı yerinde olan Müslümanlar için namaz yükümlülüğü vardır.
A İslam barış ve güven anlamları taşır. İslam’ın beş şartı vardır, altı değil. Bu şartlar temel ibadetleri içerir; Allah’a iman, iman şartları başlığında sayılır. Sıra D, Y, D, Y.
A Verilen dua Sübhaneke’dir. Allah’ı över, O’nun yüceliğini ve O’ndan başka ilah olmadığını bildirir.
B İhlas suresinden alınan ayetler Allah’ın bir olduğunu ve hiçbir denginin olmadığını anlatır. Bu, Allah’a iman ile ilgilidir.
B Parça, ibadetlerin insanın ahlakını güzelleştirdiğini ve kötü davranışlardan uzaklaşmasına yardımcı olduğunu anlatıyor.
A Hz. Muhammed’in sütannesi Halime, dedesi Abdülmuttalip ve onu daha sonra koruyup gözeten amcası Ebu Talip’tir.
B Hz. Muhammed İslam davetini Mekke dışında duyurmak için Taif’e gitmiştir.
`)
explain('F062',65,`
D İlk ve son kutudaki şekiller ortadaki kutuda birleşiyor, renkleri yer değiştiriyor. Son satırda beyaz üçgen ile mor kare birleşince beyaz karenin içinde mor üçgen oluşur.
A Her adımda şekiller birlikte çeyrek tur dönüyor. Dış çizginin açık yönü sol, üst, sağ şeklinde ilerler. Sonraki adımda alt taraf açık olmalı.
C Alttaki iki sayıyı toplayıp tepedeki sayı ile çarpalım. (2 + 2) × 6 = 24, (3 + 3) × 7 = 42 ve (4 + 4) × 5 = 40.|(5 + 5) × 6 = 60.
B Her satırda ve sütunda 1’den 6’ya kadar sayılar yalnız bir kez bulunmalı. Soru işaretli kutular yukarıdan aşağıya 2, 4, 3 ve 3 olur.|2 + 4 + 3 + 3 = 12.
B Üst satırda 4 × 9 ÷ 3 = 12 olduğu için boş kutu 3’tür. Sol sütunda 4 + 2 × 7 = 18 olduğundan orta sol kutu 2’dir.|2 × 5 + 1 = 11. Soru işaretinin yerine çarpma işareti gelmelidir.
`)

Object.assign(solutions,{
 "P033-T01": [
  "Afişte bağışın konusu kurban. Üstte kurumların adları, altta son bağış tarihleri var.",
  "Bağışın sonucunu nereden öğreneceğimiz yazmıyor. Soruda da afişte bulunmayan bilgi isteniyor."
 ],
 "P033-T02": [
  "Her sütun bir ayın ortalamasını gösteriyor. En uzun sütun kasımda, en kısa sütun ocakta.",
  "Ocak ortalaması 2 derece olsa da her gün 2 derece olmak zorunda değil. Gün gün sıcaklıkları bu grafikten okuyamayız."
 ],
 "P033-T03": [
  "İlk “ocak” yılın ilk ayı, ikinci “ocak” ateş yakılıp yemek pişirilen yer. Yazılışları aynı, anlamları farklı.",
  "“Yüzde yüz” sözünde ise iki “yüz” de aynı sayıyı anlatıyor."
 ],
 "P033-T04": [
  "“2.” ikinci demektir. “Prof.” ve “Dr.” birer unvanın kısaltmasıdır. “Geldik.” sözüyle cümle biter.",
  "11.30’daki nokta saat ve dakikayı ayırır. Bu görev listede yok."
 ],
 "P033-T05": [
  "Öykünün başında kim, nerede, ne zaman sorularını soralım. Bir terzi çırağı, İstanbul’daki bir atölyede, 1700’lerin başında yaşıyor. Böylece kahramanı, yeri ve zamanı birlikte öğreniyoruz."
 ],
 "P033-T06": [
  "“Ses çıkmadı” ile ilk cümle biter (.). “Şöyle dedim”den sonra konuşma başlar (:).",
  "“Herkes beni dinlesin” güçlü bir uyarıdır (!). “Göndermedim mi” bir sorudur (?)."
 ],
 "P033-T08": [
  "“İstanbul’u” ve “1453’te” doğru yazılmış. Şehir adına ve sayıya gelen bu ekler kesmeyle ayrılır.",
  "Diğer cümlelerde “3.üncü” yerine “3.” veya “3’üncü”, “yarın ki” yerine “yarınki”, “Bende” yerine “Ben de” yazmalıyız."
 ],
 "P033-T09": [
  "Afişte bir elde ağaç, diğerinde yanan bir kibrit var. Yangınların çoğuna insanların yol açtığı anlatılıyor.",
  "“Her şey elimizde” sözü, dikkatli davranarak yangınları önleyebileceğimizi hatırlatıyor."
 ],
 "P033-T10": [
  "Arabadaki sorunlar yüzünden kişi arabayı artık sevmiyor. “Soğudum” sözü vücut sıcaklığının düştüğünü anlatmıyor. Burada “hevesim kaçtı” anlamında kullanılmış."
 ],
 "P033-T11": [
  "Metin, desenlerin su üzerinden kâğıda aktarıldığını, 13. yüzyıldaki örnekleri ve kitap süslemesini anlatıyor. Bunlar yapılış, zaman ve kullanım bilgileridir. Ebru türlerinin adları verilmemiş."
 ],
 "P033-T12": [
  "“Gömlek dik” derken kumaşı iğne ve iplikle birleştirmeyi istiyoruz. Diğer örneklerde “dik” sözcüğü yamacın eğimini veya bir şeyin duruşunu anlatıyor."
 ],
 "P033-T13": [
  "“Ben hiç kimseyle tartışmam ki!” derken “ki” söze vurgu katar ve ayrı yazılır. “Belki” ise kalıplaşmış tek bir kelimedir."
 ],
 "P033-T14": [
  "“İşin başında sen oldukça” derken işi yöneten kişiden söz ediliyor. Buradaki “baş” vücudumuzdaki organı anlatmıyor."
 ],
 "P033-T15": [
  "“Dil dökmek”, birini ikna etmek için çok uğraşarak konuşmaktır. İzin almak isteyen kişi de tam bunu yapmış. “Dili tutulmak” ise konuşamaz hâle gelmektir."
 ],
 "F052-Q003": [
  "Peşinatı çıkarıp kalanı taksit sayısına bölelim. İlk bilgisayarda 14 000 − 500 = 13 500 TL ve 13 500 ÷ 20 = 675 TL.",
  "İkincide 12 750 − 1 500 = 11 250 TL ve 11 250 ÷ 9 = 1 250 TL. Fark 1 250 − 675 = 575 TL."
 ],
 "F052-Q004": [
  "Sayıları rakamla yazalım. Otuz altı bin beş, 36 005’tir. Diğer haftalar 23 618 ve 33 338 kişidir.",
  "36 005 + 23 618 = 59 623. Buna 33 338 eklersek 92 961, yani doksan iki bin dokuz yüz altmış bir buluruz."
 ],
 "F052-Q005": [
  "En küçük sayı 16 435, ikinci en küçük sayı 48 736’dır.",
  "48 736’nın onlar basamağındaki 3, 5’ten küçük. En yakın yüzlük 48 700 olur."
 ],
 "F052-Q006": [
  "İlk üç gün 78 + 167 + 103 = 348 soru çözülmüş. Kalan 146 soruyu da ekleyelim. 348 + 146 = 494.",
  "494 sayısında 4 yüzlük, 9 onluk ve 4 birlik var."
 ],
 "F052-Q007": [
  "Çizgiyi dik duran bir ayna gibi düşün. Aynaya en yakın harf M olduğundan sağ tarafta önce M görünür.",
  "Ardından E, L ve E harflerinin sağa sola ters dönmüş görüntüleri gelir. Bu dizilişi C’de görüyoruz."
 ],
 "F052-Q008": [
  "13 kasada 13 × 25 = 325 ekmek var. Bunlar 325 × 2 = 650 TL getirir.",
  "Kalan bir kasadaki 25 ekmek yarı fiyatına, yani tanesi 1 TL’ye satılır. Toplam 650 + 25 = 675 TL."
 ],
 "F052-Q009": [
  "Her görünen üst yüzü bir kulenin tepesi sayalım. En yüksek kule 4 küp, yanındaki iki kule 2 × 3 = 6 küptür.",
  "Üç tane ikişer küplük kule 6 küp daha eder. En alttaki 6 tek küple birlikte 4 + 6 + 6 + 6 = 22 küp olur."
 ],
 "F052-Q010": [
  "3 386 en yakın yüzlüğe yuvarlanınca 3 400 olur. Diğer sayının yuvarlanmış hâli 5 600 − 3 400 = 2 200 olmalı.",
  "2 188, 2 200’e yuvarlanır. 2 251’i seçemeyiz çünkü o 2 300’e yuvarlanır."
 ],
 "F052-Q011": [
  "Bir sayıyı en büyük yapmak için diğer üçünü en küçük seçelim. Dört basamaklı ve farklı olduklarından 1 000, 1 001 ve 1 002’yi kullanabiliriz.",
  "Bu üç sayının toplamı 3 003’tür. 9 203 − 3 003 = 6 200 kalır."
 ],
 "F052-Q012": [
  "Şekiller sadece köşelerde buluşuyor. Bu yüzden bütün kenarları sayarız. Üç karenin 3 × 4 = 12 kenarı toplam 12 × 6 = 72 cm’dir.",
  "Üç eşkenar üçgende 3 × 3 = 9 eşit kenar var. Bir kenar 72 ÷ 9 = 8 cm olur."
 ],
 "F052-Q013": [
  "Kutulara bakalım. 645 − 618 = 27 ve 618 − 591 = 27. Soruda “artan” yazsa da sayılar her adımda 27 azalıyor.",
  "X = 591 − 27 = 564. Y = 564 − 27 = 537. Toplamları 564 + 537 = 1 101."
 ],
 "F052-Q014": [
  "E harfini ortadaki yatay çizgiden katladığını düşün. Üst kol alt kolun üzerine gelir, orta kol da kendi üzerine katlanır. Bu çizginin uçlarında A ve B var."
 ],
 "F052-Q015": [
  "650 km’yi 13 eşit parçaya ayıralım. Bir parça 650 ÷ 13 = 50 km’dir.",
  "Araba 8 parça yol gitmiş. B’ye kadar 13 − 8 = 5 parça kalır. 5 × 50 = 250 km."
 ],
 "F052-Q016": [
  "Açının köşesi B’dir. BC sağa uzanırken BA yukarı ve sola gidiyor. Aradaki açıklık dik açıdan büyük, doğru açıdan küçüktür.",
  "Seçeneklerde 90° ile 180° arasında yalnız 119° var."
 ],
 "F052-Q017": [
  "Üçüncü sete kadar iki set ve iki mola geçer. 34 + 12 + 28 + 14 = 88 dakika.",
  "88 dakika 1 saat 28 dakikadır. 12.30’a 1 saat ekleyince 13.30, 28 dakika daha ekleyince 13.58 olur."
 ],
 "P033-F01": [
  "Akik taşı daha işlenmeden farklı renklerde olabilir. Taş oluşurken içindeki farklı mineraller ona renk verir. Aksesuar yapılması bu renk farkının nedeni değildir."
 ],
 "P033-F02": [
  "Kömür bir fosil yakıttır. Kömür santralinde elektrik üretirken kömür yakılır. Diğer seçeneklerde güneşten, rüzgârdan veya sudan yararlanılır."
 ],
 "P033-F03": [
  "Et, süt ve yumurtanın ortak özelliği protein bakımından zengin olmalarıdır. Vücudumuz büyürken ve dokularını onarırken protein kullanır."
 ],
 "P033-F04": [
  "Bir topu lambanın karşısında döndürdüğünü düşün. Topun farklı yerleri sırayla aydınlanır. Dünya kendi çevresinde dönünce de farklı ülkelerde sabah farklı zamanlarda başlar."
 ],
 "P033-F05": [
  "Çok eskiden yaşamış bir canlının korunmuş kalıntısına ya da izine fosil denir. Fotoğrafta kayacın içindeki iskelet kalıntısını görüyoruz."
 ],
 "P033-F06": [
  "İlk resimde yer çekimi paraşütçünün aşağı doğru hızını artırır. Paraşüt açıldığında hava daha fazla direnç gösterir ve iniş yavaşlar. Sıra hızlanma, sonra yavaşlamadır."
 ],
 "P033-F07": [
  "Mıknatıs demiri çeker. Karışımın üzerine mıknatıs tuttuğunda demir çiviler ona yapışır. Tahta, plastik ve cam yerinde kalır."
 ],
 "P033-F08": [
  "Karışım suya atılınca kum dibe çöker, talaş yüzeyde kalır. Üstteki talaşı toplayabildiğimiz için bu yöntem yüzdürmedir."
 ],
 "P033-F09": [
  "İlk ölçüm 40 mL, taş suya girince ölçüm 80 mL. Taşın hacmi 80 − 40 = 40 mL, yani suyun hacmine eşit.",
  "Suyun sıcaklığı 65 °C’den 45 °C’ye düşmüş. Su taşa ısı verdiği için taş başlangıçta sudan daha soğuktu."
 ],
 "P033-F10": [
  "Metinde kuşların yönlerini şaşırmasına yol açan ipucu “aşırı parlak aydınlatma” sözüdür. Gece gereğinden fazla yapay ışık kullanılmasına ışık kirliliği denir."
 ],
 "P033-S01": [
  "Metne göre yuvanın açık ağzı güneye bakar. İlk yön güney.",
  "Mezarın baş kısmı batıyı gösteriyor. Hatice tersine gittiği için ikinci yön doğudur."
 ],
 "P033-S02": [
  "Burada özellikle AFAD görevlilerinin yaptığı işe bakalım. Enkaz altındaki insanları kurtararak onların hayatta kalmasını sağlıyorlar. Böylece yaşama hakkını koruyorlar."
 ],
 "P033-S03": [
  "Önceden otogardan alınan yolculuk bileti artık internetten alınıp telefona gönderiliyor. Bilet bir yerden başka yere gitmek için kullanıldığına göre örnek ulaşımla ilgili."
 ],
 "P033-S04": [
  "Geri dönüşüm işareti çevreyi korumayla, doğal yiyecekler sağlıklı beslenmeyle, son kullanma tarihi bilinçli alışverişle ilgili. Trafik ve ilk yardıma ilişkin bir etkinlik anlatılmıyor."
 ],
 "P033-S05": [
  "Önce “Ege Denizi kıyısı” ipucunu bulalım. Ege batıda, haritanın solundadır. Batı kıyısındaki III numaralı yer C seçeneğinde."
 ],
 "P033-S06": [
  "Okulun adı bize Kâzım Karabekir’i hatırlatıyor. O, Doğu’da görev yaptı. Seçeneklerde onun kurtarılmasında görev aldığı şehir Erzincan’dır."
 ],
 "P033-S07": [
  "Çiftçi buğday yetiştirmez, fırıncı ekmek yapmazsa satın alacak ekmek bulamayız. Para tek başına yetmez. Mustafa bu örnekle üretimin önemini anlatıyor."
 ],
 "P033-S08": [
  "Samsun’dan sonra kongre yapılan şehirler soruluyor. 1919’da önce Erzurum’da, sonra Sivas’ta kongre toplandı. Gezi bu iki şehirle sürmeli."
 ],
 "P033-S09": [
  "İki ipucunu birleştirelim. Güney Cephesi’nde Fransızlara karşı savaşan ve “Tayyar” lakabıyla anılan kahraman Osmaniyeli Rahmiye Hanım’dır."
 ],
 "P033-S10": [
  "Cepheye birlikte malzeme taşıyan kadınlar vatan sevgisi, fedakârlık ve birlik gösteriyor. Görselde bir hakkın paylaştırılması ya da adil bir karar verilmesi gösterilmiyor."
 ],
 "P033-D01": [
  "Merve “Allah’ın adıyla başlarım” diyor. Bir işe başlarken söylenen bu söz besmeledir. Besmelenin okunuşunu A’da buluyoruz."
 ],
 "P033-D02": [
  "Cebrail bir melektir. Getirdiği vahiyler ilahi kitapları, kıyamet sonrası hesap verilmesi de ahireti hatırlatır. Konuşmada kaderden söz edilmemiştir."
 ],
 "P033-D03": [
  "Solda kişi inandığını ve Hz. Muhammed’in Allah’ın kulu ve elçisi olduğunu bildiriyor. Bu, Kelime-i Şehadet’tir.",
  "Sağdaki kısa ifade Allah’ın birliğini ve Hz. Muhammed’in elçiliğini bildirir. Bu da Kelime-i Tevhid’dir."
 ],
 "P033-D04": [
  "Şiirde varlıklı birinin malından ihtiyaç sahibine pay vermesi anlatılıyor. Seçenekler arasında mal paylaşımıyla yapılan ibadet zekâttır."
 ],
 "P033-D05": [
  "Sırada bekleyenlerin önüne geçmek onların hakkını gözetmemektir. Bu davranış saygısızlıktır. Arkadaşı sıranın sonuna geçerek hatasını düzeltmiş."
 ],
 "P033-D06": [
  "Ayetlerde ekinler, meyveler ve denizden elde edilen nimetler anlatılıyor. Bunları verenin Allah olduğu belirtiliyor ve şükretmek hatırlatılıyor. Düzenin kendiliğinden oluştuğu söylenmiyor."
 ],
 "P033-D07": [
  "Kitaptaki “S.A.V.” kısaltması, Hz. Muhammed’in adı anılınca ona dua etmek için söylenen sözün kısaltmasıdır. Buna salavat denir."
 ],
 "P033-D08": [
  "Kur’an’da 114 sure vardır. Her sure ayetlerden oluşur. Kitap ayrıca 30 cüze ayrılmıştır.",
  "Mushaf, Kur’an’ın kitap hâline verilen addır. Üç boşluktan hiçbirine uymaz."
 ],
 "P033-D09": [
  "“Kardeş olunuz” sözü birlik ve huzura, başkalarının konuşmalarını dinlememe öğüdü özel hayata saygıya işaret ediyor. Düşmana karşı cesaretten söz edilmiyor."
 ],
 "P033-D10": [
  "Soruda putların Allah’a ortak sayıldığı anlatılıyor. Allah’a ortak koşmaya “şirk” denir. İpucumuz “ortak” sözcüğüdür."
 ],
 "P069-M01": [
  "0 ile 1 arasında 19 eşit aralık var. Mavi ok 16 aralık ileri götürüyor, kırmızı ok 6 aralık geri getiriyor.",
  "16 − 6 = 10 aralık kalır. Sonuç 10/19’dur."
 ],
 "P069-M02": [
  "187 − 62 = 125 ve 155 + 60 = 215. Her kutuda küçük iki sayının toplamı büyük sayıya eşit.",
  "A = 224 − 76 = 148 ve B = 187 − 144 = 43. Toplam 148 + 43 = 191."
 ],
 "P069-M03": [
  "Sol taraf 1 284 + 995 = 2 279, sağ taraf 2 290 − 5 = 2 285 eder.",
  "D bu iki sayının arasında olmalı. Uçları alamayız. En küçük 2 280, en büyük 2 284’tür. Fark 4’tür."
 ],
 "P069-M04": [
  "Önce son üç basamağa bakalım. 610 en yakın yüzlüğe yuvarlanınca 600 olur.",
  "390 610’un binler bölüğü 390’dır. 3 + 9 + 0 = 12. İki koşulu da sağlar."
 ],
 "P069-M05": [
  "Soruda yanlış ifade isteniyor. Oy vermeyen 14 kişinin yarısı 7 kişidir. Onları çama eklersek 35 + 7 = 42 oy olur.",
  "Selvi 43 oy aldığı için çam yine kazanamaz."
 ],
 "P069-M06": [
  "Koyun ve keçileri çıkaralım. 3 980 − 1 420 − 1 760 = 800 tavuk ve ördek kalır.",
  "Tavukların fazladan 240 tanesini ayırırsak iki eşit grup olur. 800 − 240 = 560. Ördek sayısı 560 ÷ 2 = 280."
 ],
 "P069-M07": [
  "Kontrol, yürüyüş ve bekleme 6 + 4 + 33 = 43 dakika sürer. Uçak 11.43’te kalkar.",
  "2 saat sonra saat 13.43 olur. 40 dakika eklerken önce 17 dakika ile 14.00’e, sonra 23 dakika ile 14.23’e ulaşırız."
 ],
 "P069-M08": [
  "Yukarıdan bakınca taban L harfi gibidir. İki yüksek kulede ikişer küp, kalan üç yerde birer küp var.",
  "L’nin bir kolunda 1, 2, 2 görürüz. Köşeden aşağı iki tane 1 gelir. Bu, D planıdır."
 ],
 "P069-M09": [
  "Ali’nin sayısı 48 × 3 + 10 = 154. Bilge’nin sayısı 100 × 2 − 30 = 170.",
  "Can’ın sayısı 500 ÷ 5 × 2 = 200. Deniz’in sayısı 199 + 30 = 229. En küçük sayı Ali’nin 154’üdür."
 ],
 "P069-M10": [
  "Her yıldız 3 ürünü gösterir. 9 kalem 9 × 20 = 180 TL, 3 defter 3 × 45 = 135 TL, 18 silgi 18 × 10 = 180 TL tutar.",
  "Toplam 495 TL’dir. Para üstü 500 − 495 = 5 TL."
 ],
 "P069-M11": [
  "Dağıtımdan sonra depoda 9 140 − 6 850 = 2 290 litre kalır. Her bidon 10 litre aldığına göre 2 290 ÷ 10 = 229 bidon gerekir."
 ],
 "P069-M12": [
  "Basit kesirde pay paydadan küçüktür. Pay 2 ise payda 3, 5, 7 veya 9 olabilir. Bu 4 kesir eder.",
  "Pay 3 ise 3, pay 5 ise 2, pay 7 ise 1 seçenek kalır. 9’dan büyük kart yok. Toplam 4 + 3 + 2 + 1 = 10."
 ],
 "P069-M13": [
  "Büyükten küçüğe sıralarken üçüncü sayı 62 310’dan küçük, 45 789’dan büyük olmalı. 46 000 ikisinin arasındadır. Böylece önünde iki, arkasında iki sayı kalır."
 ],
 "P069-M14": [
  "Bilinen üç ayda 1 120 + 1 050 + 1 300 = 3 470 kitap gelmiş. Mart ve nisana 5 700 − 3 470 = 2 230 kitap kalır.",
  "Eşit olsalardı ikisi de 1 115 olurdu. Mart daha az olmalı. Marttan bir kitabı nisana aktarınca mart 1 114, nisan 1 116 olur."
 ],
 "P069-M15": [
  "AB sayısının sonuna iki sıfır koyarsak AB00 olur. Bir AB daha eklersek ABAB elde ederiz.",
  "Yani ABAB içinde 100 + 1 = 101 tane AB vardır. Kalan 0’dır. Bölüm ve kalanın toplamı 101’dir."
 ],
 "P077-M01": [
  "Bir bütünü 16 eş parçaya ayırırsan yarısı 16 ÷ 2 = 8 parça eder. Demek ki 8/16 tam yarımdır. “Yarımdan küçüktür” ifadesi yanlıştır."
 ],
 "P077-M02": [
  "En büyük sayı için rakamları büyükten küçüğe dizeriz. Sayı 7 410 olur.",
  "En küçük sayının başına 0 gelemez. Önce 1, sonra 0, 4 ve 7 yazalım. 7 410 + 1 047 = 8 457."
 ],
 "P077-M03": [
  "5 kutuda 5 × 12 = 60 kalem var. Kalemlerin altıda biri 60 ÷ 6 = 10, altıda beşi 10 × 5 = 50 kalemdir.",
  "Her öğrenci 2 kalem aldığına göre 50 ÷ 2 = 25 öğrenci var."
 ],
 "P077-M04": [
  "8 744’ü 8 700’e, 1 251’i 1 300’e yuvarlarız. Tahminimiz 10 000.",
  "Gerçek toplam 8 744 + 1 251 = 9 995’tir. Fark 10 000 − 9 995 = 5 olur."
 ],
 "P077-M05": [
  "Her adımda sayıyı ikiyle çarpıp 2 ekleyelim. 16 × 2 + 2 = 34 ve 34 × 2 + 2 = 70.",
  "X = 70 × 2 + 2 = 142. Y = 142 × 2 + 2 = 286. İkisinin toplamı 428’dir."
 ],
 "P077-M06": [
  "İlk oturum 80 dakika, yani 1 saat 20 dakika sürer. 10.15’ten 11.35’e geliriz. Aradan sonra saat 12.05 olur.",
  "75 dakika daha eklersek 1 saat sonra 13.05, 15 dakika sonra 13.20 olur."
 ],
 "P077-M07": [
  "Kalan, bölen 16’dan küçük olmalı. En büyük kalan 15’tir.",
  "Bölüneni bulmak için bölen ile bölümü çarpıp kalanı ekleyelim. 16 × 64 + 15 = 1 024 + 15 = 1 039."
 ],
 "P077-M08": [
  "B’de dört kare birleşip 2’ye 2’lik bir bölge yapıyor. Bu dört karenin köşeleri ortada buluşuyor. Küpün bir köşesinde ise sadece üç yüz buluşabilir. Bu şekil küpe kapanmaz."
 ],
 "P077-M09": [
  "Dik açı 90°’dir. Şekilde 90° yazan açının köşesi G, kolları H ve I yönünde. Köşe harfini ortaya koyarsak HGI açısını buluruz."
 ],
 "P077-M10": [
  "Birlerde 5 + 6 = 11 olduğundan X = 5 ve elde 1 var. Onlarda 2 + 5 + 1 = 8, yani Z = 8.",
  "Yüzlerde 5 + 2 = 7 olduğundan Y = 2. En büyük sayıyı yapmak için 8, 5 ve 2’yi bu sırayla yazalım. Sonuç 852."
 ],
 "P077-M11": [
  "Altı günün paralarını iki katına çıkararak yazalım. 7, 14, 28, 56, 112 ve 224 lira.",
  "Toplam 441 lira eklenir. Başlangıçtaki 325 lirayı da saymalıyız. 325 + 441 = 766 lira."
 ],
 "P077-M12": [
  "Her öğrenci bir renk seçtiği için sütunları toplayıp toplamı bulabiliriz. En az seçilen renk mavi, beyazı seçenler 96 kişi.",
  "Grafik renkleri gösteriyor. Öğrencilerin hangi sınıfta olduğunu bilmediğimiz için sınıf mevcutlarını bulamayız."
 ],
 "P077-M13": [
  "Her şekil 3 × 3 = 9 eş kareden oluşur. Bu yüzden bütün paydalar 9 olur.",
  "Boyalı kareleri sırayla sayalım. 4, 3 ve 7 tane var. İşlem 4/9 + 3/9 + 7/9 olur."
 ],
 "P077-M14": [
  "Tabloda B, A, L harfleri 2, 1 ve 15’tir. Yan yana yazınca 2 115 olur. G, E, Z ise 8, 6 ve 29’dur. Bu da 8 629 eder.",
  "2 115 + 8 629 = 10 744."
 ],
 "P077-M15": [
  "İlk şekilde 4 tane üç katlı, 3 tane iki katlı, 2 tane tek katlı sütun var. 4 × 3 + 3 × 2 + 2 = 20 küp.",
  "İkinci şekilde 6 sütun üçer, 4 sütun beşer küp yüksekliğinde. 6 × 3 + 4 × 5 = 38 küp. Fark 38 − 20 = 18 küptür."
 ],
 "P076-M01": [
  "Bir litreliklerden 122 litre, iki litreliklerden 45 × 2 = 90 litre satılmış. Geriye 272 − 122 − 90 = 60 litre kalır.",
  "Bu 60 litreyi beşer litrelik bidonlara böleriz. 60 ÷ 5 = 12 bidon."
 ],
 "P076-M02": [
  "Grafikte 9 + 6 + 7 + 5 = 27 öğrenci var. Maket yapan ve çiçek yetiştirenlerin toplamı 6 + 5 = 11.",
  "11’in iki katı 22’dir ve 27’den küçüktür. Demek ki 11 kişi sınıfın yarısından azdır. “Fazladır” ifadesi yanlış."
 ],
 "P076-M03": [
  "Merve 2 × 9 + 13 + 18 = 49 TL, Cansu 25 + 13 + 23 = 61 TL ödemiş.",
  "Sami 3 × 9 + 18 + 23 = 68 TL, Ahmet 2 × 13 + 2 × 18 = 62 TL ödemiş. En yüksek tutar Sami’nin."
 ],
 "P076-M04": [
  "Altı taksit 6 × 450 = 2 700 TL eder. Başta ödenen 750 TL peşinatı da ekleyelim. 2 700 + 750 = 3 450 TL."
 ],
 "P076-M05": [
  "Her müşteri dört simit alıp üçünün parasını ödüyor. 94 kişi 94 × 3 = 282 simit parası öder.",
  "2 538 ÷ 282 = 9 TL. Sağlaması 282 × 9 = 2 538 TL."
 ],
 "P076-M06": [
  "Pazartesi, perşembe ve cuma toplamı 178 + 156 + 163 = 497 MB. Salı ve çarşambaya 801 − 497 = 304 MB kalır.",
  "Çarşamba en çok kullanıldığı için 178’den fazla, en az 179 MB olmalı. Salı en çok 304 − 179 = 125 MB olabilir."
 ],
 "P076-M07": [
  "İki doğru E noktasında kesişmiş. AED ve CEF karşılıklı duran ters açılardır. Ters açılar eşit olduğundan CEF de 65° olur."
 ],
 "P076-M08": [
  "Plandaki sayı, o karede kaç küpün üst üste duracağını söylüyor. Arka sırada iki yanda üçer küp, ortada boşluk var.",
  "Ön sırada soldan sağa 1, 3 ve 2 küp olmalı. Bu düzeni A’da görüyoruz."
 ],
 "P076-M09": [
  "Çıkarma sonucu 4 568 − 1 265 = 3 303. Toplamın binler basamağına ulaşmak için üçgen 1 olmalı. 3 303 − 1 828 = 1 475.",
  "Yıldız 7, kare 5 olur. Rakamları büyükten küçüğe dizince 751 elde ederiz."
 ],
 "P076-M10": [
  "Önce 700 000 + 2 000 + 100 + 60 = 702 160 buluruz. 7 on binlik 70 000, 9 birlik 9 eder.",
  "702 160 + 70 000 + 9 = 772 169. Okunuşu yedi yüz yetmiş iki bin yüz altmış dokuzdur."
 ],
 "P076-M11": [
  "Son çıkarmada 416’dan ABC çıkarılınca 32 kalmış. Öyleyse ABC = 416 − 32 = 384.",
  "A, B ve C sırasıyla 3, 8 ve 4’tür. 3 + 8 + 4 = 15."
 ],
 "P076-M12": [
  "İki sayıyı çarpalım. 5 × 8 = 40. Aynı sayıların toplamı 5 + 8 = 13 eder.",
  "Son adımda toplamı çarpımdan çıkaralım. 40 − 13 = 27."
 ],
 "P076-M13": [
  "150’nin onda yedisi 150 ÷ 10 × 7 = 105’tir. 120’nin beşte dördü 120 ÷ 5 × 4 = 96’dır.",
  "96’dan büyük ve 105’ten küçük tek seçenek 102’dir."
 ],
 "P076-M14": [
  "Paydalar hep 13. İlk sütundaki payların toplamı 5 + 4 + 3 = 12. Her satır ve sütunda bu toplamı arıyoruz.",
  "Sağ alt köşeye 12 − 3 − 6 = 3 gelir. Sağ sütunda 12 − 2 − 3 = 7 eksik. Aradığımız kesir 7/13."
 ],
 "P076-M15": [
  "Beş ders 5 × 40 = 200 dakika sürer. Dört teneffüsün ilki 20, diğer üçü 15’er dakika. Toplam 20 + 45 = 65 dakika.",
  "200 + 65 = 265 dakika, yani 4 saat 25 dakika. 08.00’de başlayan dersler 12.25’te öğle arasına girer."
 ],
 "P076-T01": [
  "Aralarında dört takım varsa Fransa birinci, Güney Kore altıncıdır. Çin beşinci olunca 2, 3 ve 4. sıralar kalır.",
  "Türkiye ile Amerika art arda ve Hollanda’dan sonra geliyor. İkisine de yer kalması için Hollanda ikinci olmalıdır."
 ],
 "P076-T02": [
  "İlk cümlede birbirimizi üzdüğümüz anlatılıyor. Çözüm için “Ne yapmalıyız?” diye soralım. Dördüncü cümle hakkımızı kibarca istemeyi ve hata yapınca özür dilemeyi öneriyor."
 ],
 "P076-T03": [
  "Yazar çocuğun ailesinde gördüklerini tekrarladığını ve küçükken duyduklarını unutmadığını söylüyor. Bu örneklerle ahlak gelişiminde çocukluk yıllarının önemini vurguluyor."
 ],
 "P076-T04": [
  "Kendi sağlığına kavuştuğu için seviniyor. Hasta arkadaşları içinse kaygılanıyor. Parçayı bu iki duyguyu birlikte anlatan “sevinç ve üzüntü arasında” sözü tamamlar."
 ],
 "P076-T05": [
  "Arkadaşlarının yanında çok övülünce yüzü kızarıyor. Bu durumda “kıpkırmızı kesilmek” çok utanmayı anlatır."
 ],
 "P076-T06": [
  "“İlk kazasını yaşamaya çok yaklaşmıştı” sözüne dikkat et. Daha önce kaza yapmamış, bu defa da kazadan kurtulmuş. Bugünkü yaşını ya da en çok hangi aracı kullandığını bilmiyoruz."
 ],
 "P076-T07": [
  "Ali anlatıcıya dönüp “Mustafa abi” diye sesleniyor. “Bana dönüp” diyen kişi kendisine seslenilen kişi olduğuna göre anlatıcı Mustafa’dır."
 ],
 "P076-T08": [
  "Duyguyu bulalım. Öfke bir duygudur. “Öfkeleri söndü” derken kızgınlıklarının geçtiği anlatılıyor. Yangının sönmesi ise ateşin bitmesidir."
 ],
 "P076-T09": [
  "Kısa ile uzun, giriş ile çıkış, geliş ile gidiş, ilk ile son eşleşir. Geriye sıcak ve temiz kalır. Onların karşıtları olan soğuk ve kirli tabloda yok."
 ],
 "P076-T10": [
  "Paragraf önce hareketsizliğin zararını, sonra hareketin vücudumuza yararını anlatıyor. Yürüyüş ve merdiven örneklerini de kapsayan başlık “Hareketin Sağlığa Etkisi”dir."
 ],
 "P076-T11": [
  "Görselde yan yana duran ampullerden yalnızca biri ışık veriyor. Seçeneklerde ampulün elektrik kullanımıyla ilgili olan mesaj enerji tasarrufudur."
 ],
 "P076-T12": [
  "“Belki” kesin olmayan bir durumu bildirir. Havanın bu kez uygun olması bir ihtimaldir. Bu yüzden “müsait olur da gideriz” ifadesi cümleyi tamamlar."
 ],
 "P076-T13": [
  "Ablasının geleceğini öğrenir öğrenmez koşup kapıyı açmak istiyor. Uzun zamandır özlediği ablasını göreceği için sevinç duyuyor."
 ],
 "P076-T14": [
  "“Sende olan” sözü “sende bulunan” anlamındadır. Buradaki -de bir ektir ve bitişik yazılır.",
  "Diğerleri “ikinciyi”, “İstanbul’dan” ve “Mehmet Akif Ersoy” biçiminde yazılmalıdır."
 ],
 "P076-T15": [
  "İnsanlar resimde beğenmedikleri yerleri işaretliyor ama düzeltmeleri istendiğinde hiç kimse bir şey yapmıyor. Metin, nasıl düzeltileceğini göstermeden yalnızca kusur bulmayı eleştiriyor."
 ],
 "P076-F01": [
  "Su, rüzgâr ve sıcaklık farkları doğada kayaçları aşındırıp parçalayabilir. Telefon gibi iletişim araçları doğal bir etken değildir."
 ],
 "P076-F02": [
  "Meyve ve sebzelerden alınması, vücutta düzenleyici görev yapması ve hastalıklara karşı direnci desteklemesi vitaminlerin özellikleridir."
 ],
 "P076-F03": [
  "İlk resimdeki canlı zamanla toprak katmanlarının altında kalmış. Kalıntısının uzun süre içinde korunup fosil hâline gelmesine fosilleşme denir."
 ],
 "P076-F04": [
  "Oklar hangi gök cisminin döndüğünü ve hangisinin çevresinde dolandığını gösterir. Bir turu ne kadar sürede tamamladıklarını göstermediğinden hızlarının eşit olduğunu söyleyemeyiz."
 ],
 "P076-F05": [
  "Soru, metindeki özel programa uymayan seçeneği soruyor. Süt ürünlerinde protein bulunur. Bu nedenle her öğünde süt ürünü tüketmek metinde anlatılan istekle uyuşmaz. Bu program herkes için bir beslenme önerisi değildir."
 ],
 "P076-F06": [
  "Çok yemek, düzensiz öğünler ve şekerli ya da yağlı yiyecekleri aşırı tüketmek vücutta fazla yağ birikmesine yol açabilir. Soruda tarif edilen durum obezitedir."
 ],
 "P076-F07": [
  "Bisküviyi ikiye ayırınca şekli değişir. Araba ve kova örneklerinde ise eşyanın yeri değişir. Şekil değişikliği yalnız II’de vardır."
 ],
 "P076-F08": [
  "Şehir ışıkları geceleri gökyüzünü gereğinden fazla aydınlatınca yıldızları seçmek zorlaşır. Bu, ışık kirliliğine örnektir."
 ],
 "P076-F09": [
  "Mıknatıs pusulada, elektrik motorunda ve hoparlörde kullanılabilir. Altın ve gümüşü ise demir gibi çekmez. Topraktan bu iki madeni mıknatısla ayıramayız."
 ],
 "P076-F10": [
  "Su 20 °C’den 10 °C’ye soğumuş. Miktarı da 180 − 150 = 30 mL artmış.",
  "Buz suyu soğutur ve eriyince suya karışır. Yalnızca buzdolabına koymak su miktarındaki artışı açıklamaz."
 ],
 "P076-S01": [
  "Haritanın üstü kuzey, sağı doğudur. Çizgiyi sağ üstten izleyelim. Kuşlar kuzeydoğudan girip aşağıya, yani güneye ilerliyor.",
  "Sonra sola, yani batıya dönüyor ve tekrar güneye yönelip ülkeden çıkıyorlar."
 ],
 "P076-S02": [
  "Genç, bitkileri ve bitkilerin hangi hastalıklarla ilgili kullanıldığını merak ediyor. Verilen meslekler içinde ilaçlar ve bunların hazırlanmasıyla ilgilenen alan eczacılıktır."
 ],
 "P076-S03": [
  "Metindeki ipuçları Çukurova ve Fransızlara karşı mücadeledir. Seçeneklerde bu bölgedeki şehir Osmaniye’dir. Tayyar Rahmiye burada mücadele etmiştir."
 ],
 "P076-S04": [
  "Doğal unsur, insan eliyle yapılmadan var olan şeydir. İstanbul Boğazı doğal bir su yoludur. Köprü, cami ve meydan ise insanlar tarafından yapılmıştır."
 ],
 "P076-S05": [
  "Stetoskopla kalp sesi dinlenir, mikroskopla küçük örnekler incelenir, tansiyon aletiyle kan basıncı ölçülür. Bu araçların ortak kullanım alanı sağlıktır."
 ],
 "P076-S06": [
  "Aday az oy aldığı için arkadaşlarına küsüyor. Oysa herkesin oy vereceği kişiyi seçme hakkı var. Arkadaşlarının farklı tercihlerine saygı duymalı."
 ],
 "P076-S07": [
  "İş başvurusunda eğitim, yabancı dil ve iş deneyimi önemlidir. Pikniğe gitmek ve kahvaltıdan sonra yola çıkmak bu becerileri anlatmıyor. Bu yüzden 1 ve 4 çıkarılır."
 ],
 "P076-S08": [
  "Yer kabuğunun kırılması depremi, karın yamaçtan inmesi çığı, verimli toprağın taşınması erozyonu anlatır. Suyun taşarak çevreyi kaplaması, yani sel, bu tanımlarda yok."
 ],
 "P076-S09": [
  "Önce yağmurlu günü bulalım. Cuma yağmurlu. Bir gün öncesi parçalı bulutlu perşembe, bir gün sonrası parçalı bulutlu cumartesidir. Aile perşembe gelip cumartesi ayrılmış."
 ],
 "P076-S10": [
  "Haritada dağları, ovaları ve gölleri bulabiliriz. Şehir adları yazılı olsa da şehirleri birbirinden ayıran sınır çizgileri gösterilmiyor."
 ],
 "P076-D01": [
  "Metin, yasaklanmış bir işi bilerek yapmaktan ve sonra tövbe etmekten söz ediyor. Böyle bir davranış için “günah işlemek” denir."
 ],
 "P076-D02": [
  "Verilen ifade Kelime-i Şehadet’tir. İman esaslarını saydığımız Âmentü’nün sonunda bu ifadeyi okuruz."
 ],
 "P076-D03": [
  "“Fil ordusu” sözü Fil suresini hatırlatır. Surede sürüler hâlinde gelen kuşların orduya taş attığı anlatılır."
 ],
 "P076-D04": [
  "Allah’ın insanlara iletmek istediği bilgileri peygamberlere bildirmesine vahiy denir. Meal, Kur’an’ın başka bir dildeki anlamıdır. Ayet ise sureleri oluşturan bölümlerden biridir."
 ],
 "P076-D05": [
  "Çocuk Allah’ın birliğini ve büyüklüğünü söylüyor, verdiği nimetlere şükrediyor. “Allah dilerse” anlamına gelen “inşallah” sözüne karşılık gelen bir ifade kullanmıyor."
 ],
 "P076-D06": [
  "Allah’ın eksikliklerden uzak olduğunu anlatan ilk cümle “Sübhâneke” sözünün anlamıdır. Sonundaki “Senden başka ilah yoktur” sözü de aynı duaya aittir."
 ],
 "P076-D07": [
  "Birinci söz büyük ve küçüklere güzel davranmayı, ikincisi akrabalarla bağ kurmayı, üçüncüsü komşuyu incitmemeyi öğütlüyor. Üçü de çevremizle iyi geçinmeye yardım eder."
 ],
 "P076-D08": [
  "Soru İslam öncesini soruyor. Bu dönemde kadınların hakları yeterince korunmuyordu. Toplumda çok sayıda Müslüman bulunduğu da söylenemez.",
  "Adaletsizlik gibi sorunların yaygın olduğunu anlatan II kalır."
 ],
 "P076-D09": [
  "Hadis insanlarla dostluk kurabilmenin önemini anlatıyor. İnsanları kırmamak dostluğu kolaylaştırır. Seçenekler arasında bu öğüde en yakın ifade C’dir."
 ],
 "P076-D10": [
  "Allah’ın birliğini ve peygamberini kabul etmek şehadeti, rükû ve secde namazı, ramazanda yemeden içmeden durmak orucu anlatır. Malın bir kısmını ihtiyaç sahiplerine vermek, yani zekât, metinde yoktur."
 ],
 "P069-T01": [
  "Resimde oyun kolları ile çoraplar yerde, dışarısı karanlık ve perdeler açık. C’deki uyarı bu ayrıntılarla örtüşüyor. Yatak ise toplanmış görünüyor."
 ],
 "P069-T02": [
  "Ödev yaparken çokça oflamak günlük hayatta olabilir. Gülmekten ölmek, çantada taş ocağı taşımak ve sevinçten havaya uçmak ise durumu olduğundan büyük gösterir."
 ],
 "P069-T03": [
  "“Çay” hem içecek hem akarsu, “kaz” hem kuş hem kazma emri, “el” hem organ hem yabancı anlamına gelebilir.",
  "Son cümlede ise acı ve tatlı sözcükleri sabrın zorluğunu ve sonucunun güzelliğini anlatmak için kullanılmış."
 ],
 "P069-T04": [
  "Önce okumanın yararı söyleniyor (I). “Ancak” ile herkesin aynı derinlikte anlamadığı ekleniyor (II).",
  "“Çünkü” ile nedeni açıklanıyor (III). “Bu yüzden” ile sonuca varılıyor (IV)."
 ],
 "P069-T05": [
  "Yazar, okurla bağ kuramayan güçlü metinlerin bile unutulduğunu söylüyor. Öyleyse bir yazının akılda kalmasına yardımcı olan şey okuyucuyla bağ kurmasıdır."
 ],
 "P069-T06": [
  "Grafikte günler ve çözülen soru sayıları var. Sütunları toplayabilir, karşılaştırabilir ve en yüksek olanı bulabiliriz. Ama hiçbir sütun ders adı vermiyor."
 ],
 "P069-T07": [
  "“Ben değilim ki!” diyen kişi, arkadaşının arkasından konuştuğu iddiasını reddediyor. C’de ise kişi istemediği bir durumdan söz ediyor ama bir iddiayı reddetmiyor."
 ],
 "P069-T08": [
  "Sinan emek verdiği ödevin parçalandığını görüyor. Böyle bir durumda çok öfkelenebilir. “Ateş püskürmek” çok öfkelenmek demektir."
 ],
 "P069-T09": [
  "Kurum adında her kelime büyük harfle başlar. “Türk Dil kurumu” yazılırken son sözcüğün başı küçük bırakılmış. Doğru yazımı “Türk Dil Kurumu”dur."
 ],
 "P069-T10": [
  "Caminin Kastamonu’da olduğu, Osmanlı döneminden kaldığı ve bugün ibadet ve turizm için kullanıldığı yazıyor. “Birçok kez” ifadesi onarımın tam sayısını vermiyor."
 ],
 "P069-T11": [
  "Kahraman Ahmet Amca, yer köyün girişindeki çınarın altı, olay misafirleri beklemesidir. Bekleyişin hangi gün veya saatte olduğu açıkça belirtilmemiş."
 ],
 "P069-T12": [
  "“Kültür nedir?” diye soralım. İlk cümle kültürü toplumun tarih boyunca oluşturduğu maddi ve manevi değerlerin bütünü olarak açıklıyor. İkinci cümle ise örnek veriyor."
 ],
 "P069-T13": [
  "Toprağa dikilmiş küçük bir fidan ve yeşil bir yaprak görüyoruz. “Yeşil Vatan Seferberliği” sözüyle birlikte bunlar insanları fidan dikmeye çağırıyor."
 ],
 "P069-T14": [
  "Parçada eğitim, sağlık ve iletişimdeki kolaylıklarla birlikte bilinçsiz kullanımın sorunları da anlatılıyor. Bütün bunları kapsayan başlık “Teknolojinin Hayatımıza Etkileri”dir."
 ],
 "P069-T15": [
  "“Gözümde tütüyor” ve “hasret” sözleri, şairin uzakta kalanları özlediğini gösteriyor. Mektup beklemesinin nedeni de bu özlemi biraz olsun gidermek."
 ],
 "P069-F01": [
  "Iğdır daha doğuda olduğu için Güneş orada önce doğar. Boylam farkı 44 − 31 = 13’tür. Sorudaki kuralla 13 × 4 = 52 dakika buluruz.",
  "Düzce’de Güneş doğduğunda Iğdır’da çoktan doğmuştur. B’de bunun tersi söylenmiş."
 ],
 "P069-F02": [
  "Üstten başlayalım. Şişede yağ var. Altında protein içeren süt, et ve yumurta, ardından vitamin sağlayan meyve ve sebzeler geliyor. En alttaki ekmek ve tahıllar karbonhidrat bakımından zengin."
 ],
 "P069-F03": [
  "Ayşe “yalnızca” diyerek yanılıyor. Sebze ve meyve başka yerlerden de alınabilir. Ceylin de yanılıyor. Donmuş ürünleri çözülmeye başlamamaları için en son alırız."
 ],
 "P069-F04": [
  "Aynı kutuplar birbirini iter. Mıknatıs demir, nikel ve kobaltı çeker. Mıknatısı ikiye bölersek her parça yine iki kutuplu olur. Bu yüzden yalnız II doğru."
 ],
 "P069-F05": [
  "Kalıntının hızla kum ve çamur gibi tortularla örtülmesi onu dış etkilerden korur. Böylece uzun süre içinde fosilleşme olasılığı artar."
 ],
 "P069-F06": [
  "Marangoz tahtayı keserek şeklini değiştirir. Çamuru yoğurup vazo yaparken de şekli değiştiririz. Diğer örnekler hareketi başlatma, yön değiştirme veya durdurmayla ilgilidir."
 ],
 "P069-F07": [
  "Akciğerlerin yeşil ve canlı gösterilmesine, bir de “bugün bir karar ver” çağrısına bakalım. Bu iki ipucu birlikte sigarayı bırakma kararını düşündürüyor."
 ],
 "P069-F08": [
  "Yumuşak bir süngeri sıktığında şekli değişir. Bıraktığında eski şeklini alır. Bu, soruda tarif edilen esnekliktir."
 ],
 "P069-F09": [
  "Sorudaki ipuçları Türkiye’de bol bulunması ve hem deterjan hem de ısıya dayanıklı cam yapımında kullanılmasıdır. Bu özellikler boru işaret eder."
 ],
 "P069-F10": [
  "X suyun dibine batmış. Cam bilye, metal kaşık ve kum taneleri batar. Mantar tıpa ise suda yüzer. Bu yüzden X mantar tıpa olamaz."
 ],
 "P069-S01": [
  "Arka arkaya iki yağmurlu gün pazartesi ve salı. Yola çıkmadan önceki gün de yağmurlu olduğundan salı yola çıkmışlar.",
  "Ertesi gün çarşamba bulutlu. Dönüşteki güneşli gün cuma. Aradığımız ikili salı ve cuma."
 ],
 "P069-S02": [
  "İki olay da Millî Mücadele sırasında bağımsızlığı koruma ve işgale karşı mücadeleyle ilgili. Azınlıklara ayrıcalık tanınması bu iki olayın ortak amacı değildir."
 ],
 "P069-S03": [
  "Ebru geleneksel bir sanattır. Öğretmen öğrencilerine ebru yapmayı öğrettiğinde bu sanatı yeni kuşağa aktarır. Böylece kültürel miras korunur."
 ],
 "P069-S04": [
  "Kimlik numarasını, adı, soyadı ve doğum tarihini kartın üzerinde okuyabiliriz. Parmak izi bilgisi ise kartın dış yüzüne yazılmaz."
 ],
 "P069-S05": [
  "Öğrenci şiir ve hikâye yazmaktan hoşlanıyor. Bu ilgisini gösterir. Yazılarının beğenilip dergilerde yayımlanması da bu alanda yetenekli olduğunu gösterir."
 ],
 "P069-S06": [
  "Fransızlara karşı şehir savunmaları Güney Cephesi’nde yapıldı. Haritada Antep ve Maraş’ın bulunduğu yer II ile gösterilmiş. Bu da B seçeneğidir."
 ],
 "P069-S07": [
  "Kuzey oku yukarıyı gösteriyor. Ali önce doğudaki veya batıdaki geçide yürüyüp kuzeye geçebilir. Sonra eczanenin karşısına gelip yeniden kuzeye geçer. Güneye dönmesine gerek yok."
 ],
 "P069-S08": [
  "Bitki kökleri toprağı tutar. Yamaçları basamaklandırmak eğimi azaltır. Gereksiz ışıkları azaltmak ise ışık kirliliğiyle ilgilidir. Toprağın kaymasını önlemez."
 ],
 "P069-S09": [
  "Numaralı kutularda seksek, ağacın yanında saklambaç, gözü bağlı çocukla körebe oynanıyor. Bu üç resimde dokuz taş oyunu bulunmuyor."
 ],
 "P069-S10": [
  "At arabası da otomobil de insanları ve eşyaları bir yerden başka yere taşır. At gücünden motor gücüne geçiş ulaşım alanında bir gelişmedir."
 ],
 "P069-D01": [
  "Metin, duada samimiyetin, davranışların ve Allah’ın kişiyi duyduğuna inanmanın önemini anlatıyor. Dua tek başına da yapılabilir. Her zaman topluca yapılması gerekmez."
 ],
 "P069-D02": [
  "Metin Allah’ın yaratmasını, insanın seçim yapabilmesini ve seçiminden sorumlu olmasını birlikte anlatıyor. Bu kavramların birlikte ele alındığı iman esası kaza ve kadere imandır."
 ],
 "P069-D03": [
  "Metne göre insan yaptıklarının karşılığını göreceğine inandığı için davranışlarına dikkat eder. Burada asıl anlatılan, ahiret inancının kişiye sorumluluk kazandırmasıdır."
 ],
 "P069-D04": [
  "Metinde hac zamanı, kardeşlik ve Allah’a bağlılık var. Ekonomik güçten söz edilmiyor. Soru yalnızca paragrafta anlatılanları soruyor."
 ],
 "P069-D05": [
  "İyi davranış ve ibadetler karşılığında elde edilen manevi kazanca sevap, yapılması kesin olarak yasaklanmış davranışa haram denir. Önce sevap, sonra haram gelir."
 ],
 "P069-D06": [
  "Sabırlı olmak, kötü sözlerden kaçınmak ve insanlara özenli davranmak güzel ahlakla ilgilidir. Paragraf orucun davranışlarımıza etkisini vurguluyor."
 ],
 "P069-D07": [
  "Hadiste önce anne, baba ve kardeşler sayılıyor. Sonra diğer yakınlardan söz ediliyor. Buradan, yardıma ihtiyacı olan yakınlara öncelik verilmesi gerektiğini anlarız."
 ],
 "P069-D08": [
  "Yemeğe başlarken “Bismillah”, bitirince şükretmek için “Elhamdülillah” deriz. Yemeği hazırlayan kişiye ise “Eline sağlık” diyerek teşekkür ederiz."
 ],
 "P069-D09": [
  "“İnşallah” Allah dilerse, “Estağfirullah” Allah’tan bağışlanma dilerim, “Elhamdülillah” hamd Allah’a aittir demektir.",
  "“Sübhanallah” Allah’ın eksikliklerden uzak olduğunu bildirir. “Allah’tan başka ilah yoktur” ifadesinin karşılığı tabloda yoktur."
 ],
 "P069-D10": [
  "Güvenilir anlamındaki lakap “Emin”dir. Haksızlığa uğrayanları korumak için kurulan topluluk ise Erdemliler Topluluğu’dur. İki boşluğu bu sırayla doldururuz."
 ],
 "F010-Q003": [
  "Resimde nehrin iki yakasında evler ve yakaları birleştiren köprüler görülüyor. A seçeneği bu ayrıntıları anlatıyor. Fotoğraftan iş imkânlarını ya da hava kirliliğini anlayamayız."
 ],
 "F010-Q004": [
  "“Bulamadım” ve “düşündüm” ile biten iki cümle birer bildirimdir. İkisine de nokta gelir. “Neden böyle oluyor?” sorusuna soru işareti, yarım bırakılan son söze üç nokta gelir."
 ],
 "F010-Q005": [
  "Zor durumdaki kişiye “biraz daha sık dişini” diyen biri, zorluğa biraz daha dayanmasını istiyor. Aynı öğüdü “sabret” diyerek verebiliriz."
 ],
 "F010-Q006": [
  "Zafer kazanmak bir hedeftir. “Kahraman” sözcüğü kahramanlığı, “koşana gider” sözü çabayı anlatıyor. Öfkeden söz edilmiyor."
 ],
 "F010-Q007": [
  "Arkadaşının her koşulda yanında olacağını vurgulamak için “dünyanın öbür ucuna bile” denmiş. Anlatımı güçlendirmek için mesafe abartılıyor."
 ],
 "F010-Q008": [
  "İftiraya uğrayan kişinin ağırlığı gerçekten değişmiyor. Gerçek ortaya çıkınca rahatlıyor. “Hafiflemişti” sözü bu rahatlamayı anlattığı için mecazdır."
 ],
 "F010-Q009": [
  "“Yüzünden düşen bin parça” sözü, kişinin üzüntüsünün ve küskünlüğünün yüzünden anlaşıldığını anlatır. “Ağzı bir karış açık kalmak” ise şaşırmaktır."
 ],
 "F010-Q010": [
  "Metin önce hayvanların kışa nasıl hazırlandığından söz ediyor. Ardından kış uykusunun ne olduğunu ve bu sırada vücutta neler değiştiğini açıklıyor. Asıl konu kış uykusudur."
 ],
 "F010-Q011": [
  "Sadi farklı ülkelerden gelen ziyaretçileri anlatıyor. Kışın bile az sayıda turist var. Nüfusun tam kaç kat arttığına ve tarihî yerlere ilişkin bilgi verilmiyor."
 ],
 "F010-Q012": [
  "Mehmet Akif İstanbul’da doğmuş. Buhara’dan gelenler annesinin ailesidir. Mehmet Akif’in böyle bir göç yaptığı anlatılmamış."
 ],
 "F010-Q014": [
  "“Huzur” sözcüğüne -lu ekleyince “huzuru olan” anlamında yeni bir sözcük, “huzurlu” oluşur. Bu yüzden türemiştir."
 ],
 "F010-Q015": [
  "İlk cümlede “tertemiz”, ikincide “kupkuru”, dördüncüde “sımsıcak” kelimeleri anlamı güçlendirir. Üçüncü cümlede böyle bir pekiştirme yoktur."
 ],
 "F010-Q016": [
  "“Hiçbir” bitişik yazılır. Diğer cümlelerde doğru biçimler “dinlemedik ki”, “2. Mehmet” ve “gemide” olmalı."
 ],
 "F010-Q017": [
  "Ressam hem dağları hem denizleri çizmiş. İki varlığı aynı görevde birbirine bağlamak için “yüksek dağları ve engin denizleri” deriz."
 ],
 "F029-Q003": [
  "Yerin altındaki sıcak ve akışkan kaya karışımı magmadır. Aynı madde yüzeye çıkınca lav adını alır. Parçadaki en belirgin ipucu bu ad değişikliğidir."
 ],
 "F029-Q004": [
  "Taze balık sıcak ortamda hızla bozulabilir. Verilenler içinde soğukta korunması en acil olan balıktır."
 ],
 "F029-Q005": [
  "Japonya Türkiye’nin doğusundadır. Dünya batıdan doğuya döndüğü için Japonya’da gün daha erken başlar. Bu yüzden orada saat daha ileridedir."
 ],
 "F029-Q006": [
  "Resimleri sırayla izleyelim. Kalıntılar toprağın altında kalıyor, zamanla fosilleşiyor, sonra kazıyla bulunuyor. Minerallerin yok olup kayaca dönüştüğü anlatılmıyor."
 ],
 "F029-Q007": [
  "Süngeri sıkıp bıraktığında eski şeklini alır. Oyun hamurunu top yapıp bastırdığında ise yassı kalır. Kuvvet kalkınca kendiliğinden eski şekline dönmez."
 ],
 "F029-Q008": [
  "İlk iki bilgi sigaranın vücuda verdiği zararları anlatıyor. Üçüncü bilgi ise sönmeden atılan izmaritin yangına yol açabilmesiyle ilgili. Hem insanlar hem çevre zarar görebildiği için üçü de doğrudur."
 ],
 "F029-Q009": [
  "Sebze çorbası ve salata sebze, tavuk ise protein sağlar. Bu menüde farklı besin grupları bir aradadır. Diğerlerinde kızartma, şekerleme veya cips gibi yiyecekler bulunuyor."
 ],
 "F029-Q010": [
  "Su 45 °C’den 55 °C’ye yükseldiğine göre metal suya ısı vermiş. Metalin başlangıçta 55 °C’den sıcak olması gerekir. Seçeneklerde bu koşulu yalnız 65 °C sağlar."
 ],
 "F029-Q012": [
  "Katı balmumu ısıtılınca eriyip akıyor. Mühür basıldıktan sonra soğuyup katılaşıyor. Önce erime, sonra donma var."
 ],
 "F029-Q016": [
  "Tarih ipucuna bakalım. 30 Ağustos zaferinden sonra Türk ordusu 9 Eylül 1922’de İzmir’e girdi. Bu yüzden İzmir’in kurtuluş günü 9 Eylül’dür."
 ],
 "F029-Q017": [
  "Kayık, arabalı vapur, köprü ve tünel insanların bir kıyıdan diğerine geçmesini sağlıyor. Aynı yolculuk için farklı araç ve yollar geliştirilmesi ulaşıma örnektir."
 ],
 "F029-Q018": [
  "Öz geçmişte kişinin eğitimini ve iş deneyimini ararız. Hukuk eğitimi, avukatlık ve yüksek lisans buna uygundur. Ev tadilatı mesleki deneyimi anlatmıyor."
 ],
 "F029-Q019": [
  "Resme bakarak çocuğun dış görünüşünü görebiliriz. Hangi dersi sevdiğini, ne kadar başarılı olduğunu ya da yeteneklerini tek bir resimden öğrenemeyiz."
 ],
 "F029-Q020": [
  "Arkadaşları evin tam ters yönüne gitmiş. Krokide kuzey gibi bir yönü gösteren ok olsaydı çizimi doğru tarafa çevirip yollarını bulabilirlerdi."
 ],
 "F029-Q021": [
  "Manyas Kuş Cenneti doğal bir yaşam alanıdır. Köprüyü, sarayı ve fabrikayı insanlar yapmıştır."
 ],
 "F029-Q022": [
  "Yükseklik arttıkça renk yeşilden kahverengiye dönüyor. Yeryüzü şekillerinin yükseltilerini renklerle gösteren harita fiziki haritadır."
 ],
 "F029-Q023": [
  "Sütçü İmam’ın direnişi Maraş’ta başlamıştı. Maraş’ı o sırada işgal eden ordu Fransız ordusuydu."
 ],
 "F029-Q024": [
  "Mendil kapmacada iki takımdan birer oyuncu ortadaki mendili almaya koşar. Nesilden nesle aktarılan geleneksel çocuk oyunlarımızdan biridir."
 ],
 "F029-Q025": [
  "Pazartesi yağmurlu, perşembe rüzgârlı. Cumartesi 5 derece olduğu için fazla soğuk. Salı ise parçalı bulutlu ve 14 derece. İstenen koşulların hepsini sağlıyor."
 ],
 "F029-Q029": [
  "Ayetteki ipucu “Allah’a sığın” sözüdür. “Eûzü billâhi” ifadesi “Allah’a sığınırım” demektir. Bu yüzden okumaya eûzü ile başlanır."
 ],
 "F029-Q030": [
  "Sofraya besmeleyle oturmak doğrudur. D okundan sola gidelim. Su içtikten sonra şükür için “Elhamdülillah” denir. İkinci kutuda Y okunu izleyince 2. çıkışa ulaşırız."
 ],
 "F029-Q031": [
  "Altı çizili bölümde kişinin yemeyi ve içmeyi bırakması anlatılıyor. İmsaktan iftara kadar yemeden içmeden yapılan ibadet oruçtur."
 ],
 "F029-Q032": [
  "Teravih namazı ramazan gecelerinde yatsıdan sonra kılınır. Ramazan aynı zamanda farz olan orucun tutulduğu aydır."
 ],
 "F029-Q033": [
  "Komşuya iyilik yapmanın defalarca tavsiye edilmesi komşuluk hakkının önemini gösterir. “Mirasçı kılacak sandım” sözü gerçekten mirasçı yapıldıkları anlamına gelmez."
 ],
 "F029-Q034": [
  "Ayetler en küçük iyilik ve kötülüğün bile karşılığının görüleceğini anlatır. Yapılanların hesabının verileceğine inanmak ahirete imanla ilgilidir."
 ],
 "F029-Q035": [
  "Dedesi Abdülmuttalip’ten sonra Hz. Muhammed’in bakımını üstlenen amcası Ebu Talip’tir. Soruda istenen, onu büyütme görevini alan amcanın adıdır."
 ],
 "F029-Q036": [
  "“Allahu ekber” Allah’ın büyüklüğünü, “La ilahe illallah” birliğini, “ve lillahil hamd” övgünün Allah’a ait olduğunu anlatır. Teşrik tekbirinde “Subhanallah” bulunmaz."
 ],
 "F029-Q037": [
  "Duada imanın altı esası sıralanıyor. Ardından yeniden diriliş ve Kelime-i Şehadet geliyor. Bu sıralama Âmentü duasına aittir."
 ],
 "F029-Q038": [
  "I’deki “yalnız o dönemde” düşüncesi yanlıştır. II’de vahiy ile peygamberimizin sözleri karıştırılmış. Peygamberimizin sözleri hadis olarak adlandırılır.",
  "Kur’an’ın aslını koruduğunu anlatan III doğru olduğu için yalnız III’ü seçeriz."
 ],
 "F010-Q013": [
  "Sivas kitapçığı yanlış ifadeyi soruyor. Basketbol 1 685 sporcu ve 35 takımla bu iki sütunda ikinci sırada.",
  "Yaş ortalamaları ise 21,9 ardından 20,7 ve 19,7 olarak sıralanır. Basketbol yaşta üçüncüdür. Her sütunda ikinci olduğunu söyleyen C yanlıştır."
 ]
});
// Verification ledger
const pendingReview=[
 "P047-F02",
 "F029-Q011",
 "F022-Q013",
 "F028-Q011",
 "F019-Q029",
 "F036-Q008",
 "F036-Q010",
 "F039-Q013",
 "P060-T10",
 "P062-T15",
 "F061-Q007",
 "P030-M09",
 "P047-M16",
 "P063-M07",
 "P047-F11",
 "P063-F15",
 "P067-F24",
 "P067-F26",
 "F044-Q023",
 "F060-Q029",
 "P035-D09",
 "P053-D01",
 "F062-Q021",
 "P047-S02",
 "P047-S06",
 "P060-S02",
 "P063-S10",
 "P067-S38",
 "F049-Q046",
 "F062-Q014",
 "F060-Q031"
]
const reviewNotes={
 "P047-F02": "Dünya kendi çevresinde döner, Güneş çevresinde dolanır. Mevsimler için eksen eğikliği de gereklidir. Hem A hem C eksik bilgi olarak okunabilir.",
 "F029-Q011": "Gümüş levha sabit mıknatısların çekimini kesmez.",
 "F022-Q013": "Katı madde kapta yer kapladığı için seviye 400 mL’den 600 mL’ye çıkar. Su miktarı değişmez. D seçeneği toplam kütleyi mi yoksa her birinin kütlesini mi soruyor, açık değil.",
 "F028-Q011": "Süngerin ıslaklığı ve anahtarın malzemesi belirtilmemiş.",
 "F019-Q029": "Mühim önemli, delil kanıt, ikaz uyarı demektir. “Doğru insan” yerine de “dürüst insan” denebilir. Bu yüzden tek cevap belirlemek güç.",
 "F036-Q008": "A’da adla kullanılan meslek ve saygı sözü büyük yazılmış. C’de belli bir gün verilmediği için “haziran” küçük yazılabilir. İki seçenek de doğru görünüyor.",
 "F036-Q010": "İlk sözde üç nokta, ardından nokta ve virgül gelir. “Kim etkilenmez ki” soru olarak okunursa D, hayranlık bildiren bir ünlem olarak okunursa B düşünülebilir.",
 "F039-Q013": "“Her pazartesi” belli bir tarihi anlatmadığından küçük yazılır. “2022’nin mart ayında” sözünde de gün belirtilmediğinden iki seçenek tartışmaya açıktır.",
 "P060-T10": "Düzenli ile düzensiz, yüksek ile alçak, geniş ile dar, gülmek ile ağlamak karşıttır. Her seçenekte bir karşıtlık olduğu için tek yanıt görünmüyor.",
 "P062-T15": "Okurun bu kitabı akıcı ve sürükleyici bulduğunu biliyoruz. Başka kitapları beğendiği veya bu türün tümünü sevdiği kesin olarak söylenemez.",
 "F061-Q007": "Pistin 2/5’i 800 ÷ 5 × 2 = 320 cm’dir. Bitişten 320 cm gerideki nokta başlangıçtan 800 − 320 = 480 cm uzaktadır. Bu değer seçeneklerde yoktur.",
 "P030-M09": "Sütü 72 eş parçaya ayıralım. 5/8’i 45 parça, 3/18’i 12 parçadır. 72 − 45 − 12 = 15 parça kalır. 15/72 yani 5/24 seçeneklerde yoktur.",
 "P047-M16": "A + 5 en az 8 olmalı, dolayısıyla A en az 3’tür. 12’den büyük bir payda için B en az 17’dir. 18, 19 ve daha büyükleri de olur. En büyük B olmadığı için soru tek sonuç vermez.",
 "P063-M07": "Üst kol 230 eder. Alt kolda 20 ile 40 için çıkarma sırası net değil. Büyükten küçüğü çıkarınca 250 elde edilir ve 300’e yuvarlanır. Anahtar 200 diyor.",
 "P047-F11": "Mıknatıs nikel ve demiri çeker. İkinci görseldeki yöntem süzmedir. Tuz ve pul biber ya da talaş ve kum yeterince farklı büyüklükteyse elekle ayrılabilir. Bu durumda 1 ve 3 doğru.",
 "P063-F15": "Çivi büküldüğünde eski biçimine kendiliğinden dönmez. Oyun hamuru da kendiliğinden düzelmez. Yalnız çivinin işareti sağa taşınmalı. İki işareti değiştirerek tabloyu düzelten seçenek yok.",
 "P067-F24": "Dünya yuvarlaktır. Bu çizimde sağa doğru gitmek her noktada doğuya gitmek demek değildir. Merkezlerin konumları ve tarih belirtilmemiş.",
 "P067-F26": "Sağ tarafa hareket tek başına iki taraftaki kuvvetleri ayrı ayrı belirlemez. Solda itme, sağda çekme varsayılırsa B ve C aynı, D ve E zıt olur. Bu durumda hem F ile C aynı hem B ile D zıttır.",
 "F044-Q023": "Arada olmak tam ortada olmak demek değildir. Uzaklıkların eşitliği, aynı caddede bulunma ve karşı karşıya olma bilgileri verilmediği için birden fazla seçenek kesin değildir.",
 "F060-Q029": "Karadeniz’de haritada az göl görülüyor ve doğuya doğru yükselti artıyor. Üçgen ve yıldızın birlikte bulunduğu B ve C seçenekleri aynıdır.",
 "P035-D09": "Gece yenen yemek sahuru ve orucu, son dizedeki teravih ise namazı hatırlatıyor. İki ibadete de işaret var.",
 "P053-D01": "Kendi istediğimiz iyiliği başkası için de istemek hem onu kendimizle eşit görmeyi hem de sevip önemsemeyi düşündürür. A ve D arasında kesin ayrım yapılamıyor.",
 "F062-Q021": "Şekilde noktaların konumları kesin bir sıralama yapmak için yeterince açık değil.",
 "P047-S02": "İpek işlemeli yelek hem sanat hem de kıyafet olabilir. Bayramda el öpme ise dinî bir uygulama olmak zorunda değildir. Eşleştirme tek anlamlı değil.",
 "P047-S06": "GPS ve pusula ayrı sayılırsa beş, aynı satır tek örnek sayılırsa dört yöntem bulunur. Listede aralarında noktalama yok.",
 "P060-S02": "Dört sütunun altında da 2014 yazıyor. Üretim önce artıp sonra azalıyor ama hangi sütunun hangi yılı gösterdiği belirlenemediği için yıllara göre seçenekler doğrulanamaz.",
 "P063-S10": "D’deki 869 kodu barkodun kayıt kuruluşuyla ilgilidir. Ürünün hangi ülkede üretildiğini tek başına kanıtlamaz. Üretim yeri bilgisi eksiktir.",
 "P067-S38": "İçindekiler bölümü katkıları gösterir. Ancak barkod numarası tek başına üretim ülkesini göstermez. Üretim yeri veya menşe bilgisi seçeneklerde verilmemiş.",
 "F049-Q046": "Yosunla yön bulma ifadesi birden fazla yoruma açık.",
 "F062-Q014": "Türkçeye yerleşmiş alıntı sözcüklerin nasıl sayılacağı belirsiz.",
 "F060-Q031": "Ev işlerine yardım etmek sorumluluktur. Yardım eden kişi aynı zamanda ailesinin yorgunluğunu da anlamış olabilir. Seçeneklerdeki davranışların nedenleri verilmemiş."
}
function graded(id){return !pendingReview.includes(id)}
Object.assign(solutions,{
 "F002-Q003": [
  "Duman ve çöpler çevre kirliliğini gösteriyor. Teknolojinin nasıl geliştiğini göremiyoruz."
 ],
 "F002-Q004": [
  "İki el birlikte ses çıkarır. İnsanlar da güçlerini birleştirince işleri kolaylaşır."
 ],
 "F002-Q005": [
  "Dondurmaya bayılan kişi onu çok seviyor. Burada bilincini kaybetmiyor."
 ],
 "F002-Q006": [
  "Nasıl avlandığını, boyunu ve mürekkeple nasıl korunduğunu öğreniyoruz. Yaşadığı denizlerin adı geçmiyor."
 ],
 "F002-Q007": [
  "Gül sevdiğimiz şeyi, dikeni ise onunla gelen zorlukları temsil eder."
 ],
 "F002-Q008": [
  "Metindeki yaz bir mevsimdir. Şiir yazmakta ise aynı sesler bir işi anlatır."
 ],
 "F002-Q009": [
  "Elif’in sabah kalkıp okula gittiğini biliyoruz. Gösterinin nasıl duyurulduğu anlatılmıyor."
 ],
 "F002-Q010": [
  "Güneş parlaklığı bakımından altına benzetilmiş. “Gibi” sözü bu benzerliğe işaret ediyor."
 ],
 "F002-Q011": [
  "Acıyı da neşeyi de paylaşmak insanları iyi ve kötü günlerde birbirine bağlar."
 ],
 "F002-Q012": [
  "Öğretmen her çocuğu ayrı bir renge benzetiyor. Bu renkler bir araya gelince hayat güzelleşiyor."
 ],
 "F002-Q013": [
  "Üçüncü cümle sıradan bir olayı haber veriyor. Sonundaki nokta doğru."
 ],
 "F002-Q014": [
  "“En büyük” sözü bu elmayı daha önce görülen elmalarla karşılaştırıyor."
 ],
 "F002-Q015": [
  "Evin güneş görmemesi, güneş alan bir yöne bakmadığını anlatıyor."
 ],
 "F002-Q016": [
  "Şair vatanı için canını verenleri överek vatan sevgisini dile getiriyor."
 ],
 "F002-Q017": [
  "Afişte tarih, saat ve herkesin davetli olduğu yazıyor. Düzenleyenin adı yok."
 ],
 "F002-Q021": [
  "Kitap bizi bekleyen ve bize darılmayan bir arkadaş gibi anlatılmış."
 ],
 "F002-Q022": [
  "Konuklara şeker tutmak onlara şeker ikram etmek, yani sunmaktır."
 ],
 "F002-Q023": [
  "Düşüncenin derinliği metreyle ölçülmez. Burada kişinin yoğun biçimde düşündüğü anlatılıyor."
 ],
 "F002-Q024": [
  "Nota, müzikte sesleri gösteren işaretin adıdır. Bu yüzden müzik terimidir."
 ],
 "F002-Q025": [
  "Ağacın dalları gibi olaylar da çoğalıp karışınca “dallanıp budaklanmak” deriz."
 ],
 "F002-Q026": [
  "“Harika!” sevinç bildirir. “Renkli, güzel” arasına virgül, iki bildirimin sonuna nokta, sorunun sonuna soru işareti gelir."
 ],
 "F002-Q027": [
  "Diğer şiirlerde doğanın güzelliği hissediliyor. Bu şiirde okumanın önemi vurgulanıyor."
 ],
 "F002-Q028": [
  "Balığın boyu, nerede yaşadığı ve nasıl yumurta bıraktığı anlatılmış. Kaç yıl yaşadığı söylenmemiş."
 ],
 "F002-Q029": [
  "Neden unuttu? Bavulunu son dakikada hazırladığı için. Böylece unutmanın nedenini bulduk."
 ],
 "F002-Q030": [
  "Huzur duymak insanlara özgüdür. Doğanın huzur duyması hayal ürünüdür."
 ],
 "F002-Q031": [
  "Kumsalda bir adamla balıkçı yengeçler hakkında konuşuyor. Bunun ne zaman olduğu belirtilmiyor."
 ],
 "F002-Q032": [
  "Önce karışımı hazırla, sonra buzlu poşete koy, tuz ekleyip çalkala ve kâseye boşalt. Sıra 3, 2, 4, 1 olur."
 ],
 "F002-Q033": [
  "“Evdeki” bitişik yazılır. Öteki cümlelerde doğru yazımlar “bitir de”, “ye ki” ve “arkadaşlarıma da” olmalı."
 ],
 "F002-Q034": [
  "Gül yağının yapımı, kullanım alanları ve yararları anlatılmış. Kullanırken alınacak önlemler verilmemiş."
 ],
 "F002-Q035": [
  "Kişi onu dinleyenler olsa bile anlaşılmadığını hissederse konuşmayı bırakabilir."
 ],
 "F005-Q003": [
  "Güneş’in çevresinde dönen gezegenin adı Dünya’dır. Bu anlamda büyük harfle başlar."
 ],
 "F005-Q004": [
  "Kendini kaybetmek, kendine hâkim olamamak demektir. Tek başına sevinç bildirmez."
 ],
 "F005-Q005": [
  "“Yurdumu çok severiz” dizesi şairin vatanına duyduğu sevgiyi açıkça gösteriyor."
 ],
 "F005-Q006": [
  "“Çiçek kokar yaylaları” dizesi aradığımız kokuyu söylüyor."
 ],
 "F005-Q007": [
  "Edison binlerce deneme yapmış ve birçok cihaz geliştirmiş. Başka araştırmacılarla da çalıştığı için III yanlış."
 ],
 "F005-Q008": [
  "Aynı yolu kaç adımda koştuklarını biliyoruz. Koşucuların ne kadar antrenman yaptığı ise açıklanmamış."
 ],
 "F005-Q009": [
  "Afişte tarihler ve resim teknikleri var. Dereceye girenlere hangi ödüllerin verileceği yazmıyor."
 ],
 "F005-Q010": [
  "Işık kaynakları doğal ve yapay diye ayrılır. Yıldız doğal ve cansız, el feneri elektrikle çalışan yapay kaynaktır."
 ],
 "F005-Q011": [
  "Konuşmaya katılmadan dinlemek kulak misafiri olmak, üzülüp dalmak kara kara düşünmek, sürekli düşünmek kafaya takmak, değer yitirmek gözden düşmektir. Sıra 1-d, 2-c, 3-a, 4-b."
 ],
 "F005-Q012": [
  "“Hangi amaçla spor yapıyor?” sorusunun cevabı “kilo vermek için” olur."
 ],
 "F005-Q013": [
  "“Ya istiklal ya ölüm!” sözü Atatürk’ün bağımsızlıktan asla vazgeçmeyeceğini gösterir."
 ],
 "F005-Q014": [
  "“En fazla konuşulan yazarlardan biri” sözü burada konuşanın izlenimi olarak kullanılmış. Bir ölçüm verilseydi bu yargı denetlenebilirdi."
 ],
 "F005-Q015": [
  "Üçgen matematikte üç kenarlı şeklin adıdır. Bu özel anlamıyla bir terimdir."
 ],
 "F005-Q016": [
  "Bir kış gününün soğukluğunu termometreyle ölçebiliriz. Sözcük gerçek anlamındadır."
 ],
 "F005-Q017": [
  "Ellerini cebinden çıkarmamak burada çaba göstermemeyi anlatır. Başarı emek ister."
 ],
 "F005-Q018": [
  "Hareket güçlükleri ve günlük işlerin nasıl etkilendiği anlatılıyor. Hangi yaşta daha sık görüldüğü belirtilmiyor."
 ],
 "F005-Q019": [
  "Bir işin kokusunun çıkması gizli bir şeyin duyulmasıdır. Güzel koku veren esansla ilgisi yoktur."
 ],
 "F005-Q020": [
  "Parçadaki anahtar sözcükleri eşleştirelim. Uyku yulaf ezmesiyle, boğaz kekikle, karaciğer çörek otuyla, kepek turpla birlikte geçiyor."
 ],
 "F005-Q021": [
  "Selin 15, Emre 5 yaşında. Aradaki 10 yaş fark değişmediği için Emre doğduğunda Selin 10 yaşındaydı."
 ],
 "F005-Q022": [
  "Sema’nın puanı Hakan’dan, Hakan’ınki Osman’dan, Osman’ınki Sena’dan yüksek. Beyza’dan sonra bu sırayla gelirler."
 ],
 "F010-Q021": [
  "Birinin izinden yürümek onu örnek almak ve başladığı işi aynı anlayışla sürdürmektir."
 ],
 "F010-Q022": [
  "Geleneklerin oturması insanların onları benimsemesi ve geleneklerin yerleşmesi demektir."
 ],
 "F010-Q023": [
  "Ülkeyi tanıtmanın “en önemli” yolu kişiden kişiye değişebilir. Bu bir görüştür."
 ],
 "F010-Q024": [
  "7 sayısı “yedi” diye okunur ve ünlüyle biter. “Yedinci” için 7’nci yazılır."
 ],
 "F010-Q025": [
  "Metin, teknolojiye bağımlı olmanın insanları nasıl olumsuz etkilediğini anlatıyor."
 ],
 "F010-Q026": [
  "İlk üç cümlede mutluluk hayallerinden söz edilir. IV. cümlede “ancak” ile çaba göstermediğimize geçilir."
 ],
 "F010-Q027": [
  "Faruk’un yanında Banu, Nurcan, Mesut ve Mehmet görünüyor. Geriye kalan Sefa karşı yüzdedir."
 ],
 "F010-Q028": [
  "“İhtiyar, satıcıya…” yazınca soruyu soranın yaşlı kişi olduğu anlaşılır. Virgül olmadan satıcı yaşlı sanılabilir."
 ],
 "F010-Q029": [
  "Ülke ve aranan özellik açıkça verilmiş. Mısır’daki en uzun ırmağın adı tek bir cevapla söylenebilir."
 ],
 "F010-Q030": [
  "Gelenlerin sayısı 2016’da azalmış, sonra artmış. Demek ki her yıl düzenli artış olmamış."
 ],
 "F011-Q003": [
  "Karınca değersiz bir şeyi bile paylaşmamış. Bu söz onun çok cimri olduğunu vurgular."
 ],
 "F011-Q004": [
  "Sel ve sonrasında yapılan yardımlar anlatılmış. Dünyadaki iklim değişimlerinden söz edilmemiş."
 ],
 "F011-Q005": [
  "Atatürk’ün kitap sevgisini öğreniyoruz. Okul yıllarında geleceğiyle ilgili hangi ipuçlarının görüldüğü anlatılmıyor."
 ],
 "F011-Q006": [
  "“Var” bir şeyin bulunduğunu, “yok” bulunmadığını söyler. Anlamları zıttır."
 ],
 "F011-Q007": [
  "“Yüzüne gözüne bulaştırmak” işi becerememektir. Cümlede bu açıklama ayrıca verilmemiş."
 ],
 "F011-Q008": [
  "Öğretmenin sözleri aynen aktarılıyor. “Duygularını çok güzel ifade etmişsin.” sözü tırnak içine alınır."
 ],
 "F011-Q009": [
  "Eser adında sözcükleri bağlayan “ve” küçük yazılır. Doğru yazım “Ece ve Yüce” olur."
 ],
 "F011-Q010": [
  "Kalbin kırılması üzülmektir. Diğerlerindeki perde tiyatro, gol spor, akort müzik terimidir."
 ],
 "F011-Q011": [
  "Bulut ve lekede kara renk bildirir. Kara gün üzücü, kara kalp kötü anlamındadır. Sıra G, M, G, M olur."
 ],
 "F011-Q012": [
  "“Hangi hesap?” sorusuna “evdeki” yanıtını veririz. Buradaki -ki ek olduğu için bitişik yazılır."
 ],
 "F011-Q013": [
  "Afiş açık alandayken binalardan uzak durmayı gösteriyor. Kapalı bir yere girme önerisi yok."
 ],
 "F011-Q014": [
  "Sıra sayısını ya noktayla ya da ekle gösteririz. “3.” veya “3’üncü” yazılır."
 ],
 "F011-Q015": [
  "Dumanın ateşten çıkması gibi söylentinin de bir nedene dayanabileceği anlatılır."
 ],
 "F011-Q016": [
  "Diğer cümleler Buz Çağı’ndaki sıcaklık ve buz değişimlerini anlatıyor. Kültürümüzden söz eden III konuyu değiştiriyor."
 ],
 "F011-Q017": [
  "Hayvanlara iyi davranma öğüdü veriliyor. Bir kavramın ne olduğu açıklanmıyor."
 ],
 "F011-Q018": [
  "“İnsanda” sözcüğündeki -da bulunma ekidir. İnsan sözcüğünden yeni bir sözcük türetmemiştir."
 ],
 "F011-Q019": [
  "Türkçeyi nasıl kullanmamız gerektiği konusunda konuşan kişi kendi düşüncesini söylüyor."
 ],
 "F011-Q020": [
  "Şair çocukluğunu satın aldığını hayal edip eski oyuncaklarını anlatıyor. Çocukluk günlerini özlüyor."
 ],
 "F011-Q021": [
  "İzcilikteki simgeler ve yararlar açıklanmış. Türkiye’de izciliğin ne zaman başladığı yazmıyor."
 ],
 "F011-Q022": [
  "Anne kunduz önce için için öfkeleniyor, ardından komşusuna çıkışıyor. “İçerlemek” bu içten kızgınlığı anlatır."
 ],
 "F014-Q003": [
  "“Yumuşak başlı” sözü öğrencinin uysal ve uyumlu olduğunu anlatıyor."
 ],
 "F014-Q004": [
  "İyilikleri okuyan kişinin içine sevinç dolması, ruhunda güneş açmasına benzetilmiş."
 ],
 "F014-Q005": [
  "“Cahil” ve “kültürsüz” sözlerinden şairin bilgisizliği eleştirdiğini anlıyoruz."
 ],
 "F014-Q006": [
  "Bülbüller ötebilir ama insanlar gibi sohbet etmeleri hayal ürünüdür."
 ],
 "F014-Q007": [
  "Çatıdan sarkan buzlar uzun ve sivri oldukları için mızrağa benzetilmiş."
 ],
 "F014-Q008": [
  "Alfabede 10. harf H, 21. harf R’dir. HASAR bu harflerle başlar ve biter."
 ],
 "F014-Q009": [
  "Tavşan yavaş bulduğu kaplumbağayı küçümsediği için uyur ve yarışı kaybeder."
 ],
 "F014-Q010": [
  "Satır sonunda bölünen sözcükte kısa çizgi kullanılır. Kesme işareti bazı ekleri ayırır."
 ],
 "F014-Q011": [
  "Büyükannenin sürekli kolonya kullanmasının nedeni kolonyaya çok düşkün olmasıdır."
 ],
 "F014-Q012": [
  "Önce bitkilerin işleyişi tanıtılır, sonra sorular sorulur. “Bu soruları” diye başlayan çözümü yöntemin açıklaması izler. Sıra II, IV, I, III olur."
 ],
 "F014-Q013": [
  "Mesut birinci, Caner üçüncü. Anlatıcı sekizinci, Merve yedinci ve Uğur beşinci. Caner ile Uğur arasındaki Tülay dördüncü olur."
 ],
 "F014-Q014": [
  "“İnci’ye göre” burada “İnci’nin düşüncesine göre” demektir. İki şey kıyaslanmıyor."
 ],
 "F014-Q015": [
  "Öğretmenler merak uyandırıp öğrencileri merak ettiklerinin peşinden gitmeye, yani araştırmaya yöneltiyor."
 ],
 "F014-Q016": [
  "Bilgenin öğle vakti gölet başında köpeği izlediğini biliyoruz. Kullanılan araç ve miktar belirtilmiyor."
 ],
 "F014-Q017": [
  "Arkadaşını görünce çok sevinen birinin genişçe gülümsemesini “ağzım kulaklarıma vardı” sözü anlatır."
 ],
 "F014-Q018": [
  "Cuma gününün en düşük sıcaklığı 3 derece. Salı ve çarşamba 0 dereceyle daha soğuk."
 ],
 "F014-Q019": [
  "Görselde yıkım ve sağlık sorunları anlatılmış. Bütün dünyanın nasıl tepki verdiği gösterilmemiş."
 ],
 "F014-Q020": [
  "III hayatımızın düşüncelerimizi yansıttığını, IV düşündüğümüze dönüştüğümüzü söylüyor. İkisi de düşünceyle yaşamı ilişkilendiriyor."
 ],
 "F014-Q021": [
  "En yüksek sütun 30 kitapla Gizem’e ait. Can 25 kitap okumuş."
 ],
 "F014-Q022": [
  "Kitabın adı açıklanacağı için “var” sözcüğünden sonra iki nokta gerekir. Diğer boşluklara virgül gelir."
 ],
 "F019-Q003": [
  "İnsanlar değişen ihtiyaçları için yeni çözümler buluyor. Bu çözümler kültürü de değiştiriyor."
 ],
 "F019-Q004": [
  "Zerdali ağacının konuşup çocukluk anılarını anlatması gerçek hayatta mümkün değildir."
 ],
 "F019-Q005": [
  "“Çünkü”den sonra telaşlanmanın nedeni açıklanıyor. Cümlede bir amaç belirtilmiyor."
 ],
 "F019-Q006": [
  "Açıklanacak üç şeyden önce iki nokta, aralarına virgül konur. Liste tamamlanınca nokta gelir."
 ],
 "F019-Q007": [
  "Tek taşla duvar yapılmaz. Birçok taş bir araya gelince nasıl duvar olursa insanlar da birleşince güçlenir."
 ],
 "F019-Q008": [
  "Metinde yalnızca zeytin ağacının boyu, yetiştiği iklim ve ürün verdiği dönem anlatılıyor."
 ],
 "F019-Q009": [
  "Dünyanın bir yarısı kirli, diğer yarısı yeşil ve canlı. Çevremizi koruyarak yaşamı da koruruz."
 ],
 "F019-Q010": [
  "2 Temmuz belli bir tarih olduğu için gün adı da büyük harfle başlamalı. Doğrusu “2 Temmuz Cuma”dır."
 ],
 "F019-Q011": [
  "Bebek gülüşüyle eve neşe ve canlılık katıyor. Evi doldurmak burada bu anlamdadır."
 ],
 "F019-Q012": [
  "Geçmişi elinin tersiyle itmeyen şair, kendisinden önce şiir alanında yapılanları önemser."
 ],
 "F019-Q013": [
  "Atasözündeki “el” başkası demektir. Aynı sözcük parmaklarımızın bulunduğu organın da adıdır."
 ],
 "F019-Q014": [
  "Özgür düşünmek üretmeyi, üretmek de mutluluğu getiriyor. Düşüncenin önündeki engeller kalkınca bu yol açılır."
 ],
 "F019-Q015": [
  "İlk üç şiir yurda duyulan sevgi ve dilekleri anlatıyor. Sonuncu şiirde çoban çeşmesi ve doğa öne çıkıyor."
 ],
 "F019-Q016": [
  "“Kendimizi kaptırmak” duyguların etkisinde kalmaktır. Gerçekte bir şeyi birine vermiyoruz."
 ],
 "F019-Q017": [
  "Keman kursuna 15 kişi katılmış. Grafikte bunun nedeni verilmediği için kemanın zor olduğu sonucuna varamayız."
 ],
 "F019-Q021": [
  "İki atasözü de sık görüştüğümüz kişilerin davranışlarını zamanla öğrenebileceğimizi anlatır."
 ],
 "F019-Q022": [
  "Yürek ışık saçmaz. Yüreğin aydınlığı burada iyilik yapınca duyulan iç rahatlığını anlatır."
 ],
 "F019-Q023": [
  "Keşfetmek merakı, yılmamak azmi, ezber bozmak özgünlüğü gösterir. Önlem almaktan söz edilmemiş."
 ],
 "F019-Q024": [
  "Çiçeklerle karşılıklı dertleşmek onlara insan özelliği kazandıran hayalî bir anlatımdır."
 ],
 "F019-Q025": [
  "Dizeler zamanın değerini, çalışmayı ve geleceği güzelleştirmeyi anlatır. Plan yapmaktan söz edilmez."
 ],
 "F019-Q026": [
  "“Anladım ki” sözündeki ki iki cümleyi bağlar. Ayrı yazılmalıdır."
 ],
 "F019-Q027": [
  "Her kişi yapbozun bir parçasını getiriyor. Birlikte çalışınca bütünü tamamlayabilirler."
 ],
 "F019-Q028": [
  "İlkinde gecikmenin nedeni, ikincide deniz benzetmesi, üçüncüde “en komik” karşılaştırması var. Örnek verilmiyor."
 ],
 "F019-Q030": [
  "Hem araştırma hem gözlem için “derin” yerine “ayrıntılı” diyebiliriz. Oyukta ölçü, duyguda yoğunluk anlatılır."
 ],
 "F019-Q031": [
  "Örneklerden önce iki nokta, örneklerin arasına virgül gelir. Başka etkinlikler de sayılabileceğini üç noktayla gösteririz."
 ],
 "F019-Q032": [
  "Palmer’ın Türkiye’den geçtiğini biliyoruz. Burada insanların tura ne kadar ilgi gösterdiği anlatılmıyor."
 ],
 "F019-Q033": [
  "Nerede yaşadıkları, görünüşleri ve yedikleri anlatılıyor. Birbirleriyle nasıl haberleştiklerini öğrenemiyoruz."
 ],
 "F019-Q034": [
  "Satrançta 30 + 25 = 55, basketbolda 20 + 35 = 55 öğrenci var. Satrançtaki sayı daha az değil."
 ],
 "F019-Q035": [
  "“Meydan okumak” bir deyimdir. Küfenin ağırlığı da gerçek anlamdadır. İki kez doğru yolunu izleyince 1’e ulaşırız."
 ],
 "F020-Q003": [
  "İlk söz çalışmayı, ikincisi tutumlu olmayı, üçüncüsü gerçeğin gizlenemeyeceğini anlatır. Birlikte hareket etmekten söz edilmez."
 ],
 "F020-Q004": [
  "Aynı ağacın yeşil yerde yapraklı, kurak yerde çıplak olduğunu görüyoruz. İhtiyaçları karşılanan doğa canlı görünür."
 ],
 "F020-Q005": [
  "Güler yüzlü biri dinleyince konuşmayı sürdürmek istiyoruz. Bu da böyle kişilerle sohbet etmenin mutluluk verdiğini gösterir."
 ],
 "F020-Q006": [
  "Çilekle ilgili cümle konuyu doğrudan tanıtır. Diğer cümleleri anlamak için öncesinde ne söylendiğini bilmeliyiz."
 ],
 "F020-Q007": [
  "Ağaç, gölge ve oturmak bildiğimiz anlamlarında kullanılmış. Hayallerin renkli, tavırların soğuk olması ise mecazdır."
 ],
 "F020-Q008": [
  "“Hangi yemek?” sorusunu yanıtlayan “akşamki” sözcüğünde -ki ektir ve bitişik yazılır."
 ],
 "F020-Q009": [
  "Dal tomurcuğa sesleniyor. İnsan dışındaki bir varlığa söz verildiği için konuşturma yapılmış."
 ],
 "F020-Q010": [
  "I ve III genel bir ders veren atasözleridir. II ve IV birer durumu anlatan deyimlerdir."
 ],
 "F020-Q011": [
  "Soruda özel yer adı olarak düşünülen “Peri Bacaları” büyük harfle, “Gaziantep” ise bitişik yazılır."
 ],
 "F020-Q012": [
  "“Sevgi insanın kalbinde tomurcuklanan nadide bir çiçektir.” cümlesinin sırası III, V, I, IV, II olur."
 ],
 "F020-Q013": [
  "Fikir ve görüşün kime ait olduğu belli. Diğerlerinde ilk sözcük işi yapanı da ardından gelen ismin özelliğini de anlatabilir."
 ],
 "F020-Q014": [
  "Ordu’ya giden kişi doğaya, Bursa’ya giden kişi tarihî güzelliklere hayran kalmış. İkisi de şehirden etkilenmiş."
 ],
 "F020-Q015": [
  "Grafik kaç kitap okunduğunu gösteriyor. Enes’in en sevdiği türü göstermiyor."
 ],
 "F020-Q016": [
  "Atasözlerindeki sözleri tamamlayalım. Bakarsan bağ olur, karga gözünü oysun, büyük söz söyleme, denize düşen yılana sarılır."
 ],
 "F020-Q017": [
  "Sağ yön veya canlı, bağ üzüm yetişen yer veya ip, ocak ay veya pişirme yeri olabilir. “Büyük” için böyle bir sesteş yoktur."
 ],
 "F026-Q003": [
  "“Bu sene”, “çocukluğa duyulan hasret” ve “yurt sevgisi” dersek cümlelerin anlamı değişmez."
 ],
 "F026-Q004": [
  "Okuldan çıkmak ve işten çıkmak burada bulunulan yerden ayrılmaktır."
 ],
 "F026-Q005": [
  "Çalışan kişinin becerileri gelişir. Bu durum kullanıldıkça parlayan demire benzetilir."
 ],
 "F026-Q006": [
  "“Ben de” sözü başkalarına katılmayı bildirir. Bağlaç olan de ayrı yazılır."
 ],
 "F026-Q007": [
  "Birine göz kulak olmak onu gözetmek, zarar görmemesi için korumaktır."
 ],
 "F026-Q008": [
  "Cansız eşyaların sinirlenmesi gerçek hayatta mümkün değildir."
 ],
 "F026-Q009": [
  "“Çok sevindim” sözü resmin sergilenmesinin kişide uyandırdığı duyguyu gösteriyor."
 ],
 "F026-Q010": [
  "Yeni alınan perde ev eşyasıdır. Nota, kıta ve penaltı kendi alanlarında özel anlam taşır."
 ],
 "F026-Q011": [
  "“Diğerlerine hiç benzemiyordu” sözü bir soruyu öbür sorularla karşılaştırıyor."
 ],
 "F026-Q012": [
  "Kara, gözlerin rengini bildiriyor. Diğerlerinde üzüntü veya sıkıntıyla ilgili anlamlarda kullanılmış."
 ],
 "F026-Q013": [
  "Toplantıya gelmediğini biliyoruz fakat neden gelmediği söylenmiyor."
 ],
 "F026-Q014": [
  "Ahmet ile Yusuf bahçede sohbet ediyorlar. Bu olayın ne zaman geçtiği belirtilmemiş."
 ],
 "F026-Q015": [
  "Metin cihazların yanlış kullanımının çocukların dikkatine, dinlenmesine ve ilişkilerine verdiği zararları anlatıyor."
 ],
 "F026-Q016": [
  "Güzel hava, ağaçlar ve kuş sesleri şaire huzur veriyor. Bu dizelerde yaşama sevinci hissediliyor."
 ],
 "F026-Q017": [
  "“İyi” sözcüğü nasıl konuşulduğunu belirtir. “Ama”, “fakat” ve “ancak” gibi düşüncenin yönünü değiştirmez."
 ],
 "F026-Q018": [
  "Yazar Türkçenin zengin olduğunu hatırlatıyor ve gereksiz yere yabancı kelime kullanmaktan vazgeçmemizi istiyor."
 ],
 "F026-Q019": [
  "“Sakarya Türküsü” bir şiir adıdır. Adındaki iki sözcük de büyük harfle başlamış."
 ],
 "F026-Q020": [
  "Seslenişe ünlem, Ankara’ya gelen eki ayırmak için kesme işareti, sorunun sonuna soru işareti gelir."
 ],
 "F026-Q021": [
  "Eve çıkıp salona giriyor. Orada bekleyen kardeşi onu görünce ayağa kalkıyor. Sıra 3, 4, 2, 1 olur."
 ],
 "F026-Q022": [
  "Basketbola 14, tenise 8 öğrenci katılmış. Toplam 22 kişi, futbola katılan 32 kişiden azdır."
 ],
 "F035-Q003": [
  "II’de şiddetli yağış sele, IV’te su baskınları maddi hasara neden olmuş."
 ],
 "F035-Q004": [
  "Metinler çeşitleri, malzemeleri, yararları ve geçmişi anlatıyor. Dondurmanın zararlarına değinilmiyor."
 ],
 "F035-Q005": [
  "A hem dondurmada hem pastada kullanılıyor. B’nin de dondurma dışında kullanım alanı var. “Sadece” sözü bu yüzden yanlış."
 ],
 "F035-Q006": [
  "Eser adındaki iki sözcük de büyük harfle başlar. “Kaplumbağa Terbiyecisi” yazılmalı."
 ],
 "F035-Q007": [
  "Ayşe 12 yaşında olduğu için ilk kanaldaki 13+ ve üçüncü kanaldaki 18+ yaş sınırlarının altında kalır."
 ],
 "F035-Q008": [
  "Tarçın hayvan adı, Nemrut Dağı yer adı, Öğretmen unvandır. Burada güneşin doğuşu günlük anlamda kullanılmış, büyük yazılan bir gök cismi adı yok."
 ],
 "F035-Q009": [
  "“Nerede?” sorusunun cevabı “o bölgede” olur. Bulunma eki -de sözcüğe bitişik yazılır."
 ],
 "F035-Q010": [
  "Sibel kimseyi tanımadığı için yeni arkadaşlar edinmenin zaman alacağını düşünmesi metne uygun düşer."
 ],
 "F035-Q011": [
  "Dişe yapılan köprü bir diş tedavisiyle ilgilidir. Ötekiler karşıya geçmemizi sağlayan yapılardır."
 ],
 "F035-Q012": [
  "Şair Anadolu’ya “dünya cennetimsin” diyerek yurduna olan sevgisini dile getiriyor."
 ],
 "F035-Q013": [
  "Sağdan başlayarak işaretleri tablodaki harflerle eşleştirince T, E, V, F, İ, K sırasını buluruz."
 ],
 "F035-Q014": [
  "Raketi görebilir ve tutabiliriz. Kızgınlık, sevgi ve hasret ise duygudur."
 ],
 "F035-Q015": [
  "Masal tekerlemesinden sonra çiftçi tanıtılır. Önce evi, sonra evi kimlerle paylaştığı söylenir. Sıra 4, 2, 3, 1."
 ],
 "F035-Q016": [
  "Altın yere düşünce değerini kaybetmez. Bilgin de saraydan uzaklaştırılınca bilgisini ve değerini kaybetmez."
 ],
 "F035-Q017": [
  "Ayşe, Aysel ve Duygu art arda gelir. Duygu ile Mine arasına Figen’i, sona Başak’ı koyunca dördüncü Figen olur."
 ],
 "F035-Q018": [
  "Deyimler sırayla sezmek, hareketli olmak, büyütmek, söylemekten usanmak ve bahane bulmak anlamında. Harfleri birleştirince KALEM çıkar."
 ],
 "F035-Q019": [
  "Misafir yerine konuk, beyaz yerine ak, yemek yerine aş diyebiliriz."
 ],
 "F035-Q020": [
  "“Ne zaman okudu?” sorusunu “şimdi”, “Nasıl okudu?” sorusunu “yüksek sesle” yanıtlar."
 ],
 "F035-Q021": [
  "En az altın Kazakistan’ın 143 madalyasıdır. En az bronz ise 128 ile Tacikistan’a aittir."
 ],
 "F035-Q022": [
  "Sağdaki cümle matematiğin zorluğunu Türkçe dersinin zorluğuyla karşılaştırıyor."
 ],
 "F036-Q003": [
  "V biçiminde uçan kuşlar daha az enerji harcar. Böylece uzun yolu birlikte tamamlayabilirler."
 ],
 "F036-Q004": [
  "“Korkutucu” sözü azalmayı gören kişinin hislerini yansıtır. Herkes aynı duyguyu yaşamayabilir."
 ],
 "F036-Q005": [
  "Z’yi sağ alttan ters yönde çizelim. Önce 9, 8, 7 sonra çaprazda 5, 3 ve üst sırada 2, 1 gelir."
 ],
 "F036-Q006": [
  "İnsanlar serinlemek için gidince sokaklar boşalmış. “İn cin top oynamak” ortalıkta kimse olmamasıdır."
 ],
 "F036-Q007": [
  "Yazıya başlamadan giriş ve örnekleri planlamak, düşünceleri düzenli anlatmaya yardım eder."
 ],
 "F036-Q009": [
  "Parça tuzun gerekli olduğunu, ancak fazlasının sağlığa zarar verebildiğini vurguluyor."
 ],
 "F036-Q011": [
  "Mavi deseni ortadan hem yatay hem dikey katladığını düşün. Her iki yönde şekiller ve renkler üst üste gelir."
 ],
 "F036-Q012": [
  "Bir çalışmanın temelini atmak sonradan yapılacak işler için başlangıç oluşturmaktır."
 ],
 "F036-Q016": [
  "Özgürlük hürriyet, öfke kızgınlık, savaş harp demektir. Arka bahçe ile yan bahçe aynı yeri göstermez."
 ],
 "F036-Q017": [
  "“Veda etti.” sözünden sonraki nokta cümleyi bitirir. Bu görev listede verilmemiş."
 ],
 "F036-Q018": [
  "Kurum adındaki sözcükler büyük harfle başlar. Bu nedenle “Sivas Valiliği” yazılmalı."
 ],
 "F036-Q019": [
  "Yurt dışına gitmenin amacı eğitim almak. II. cümle neden bildiren bir olay yerine bir hedefi anlatıyor."
 ],
 "F036-Q020": [
  "Çarkları birlikte hareket ettiren kişiler, yardımlaşarak bir işi başarmayı gösteriyor."
 ],
 "F036-Q021": [
  "Metin hem iklimin değişmesini hem bunun buzullar, denizler ve canlılar üzerindeki etkilerini anlatıyor."
 ],
 "F036-Q022": [
  "Okulda öğretmen ve öğrenciler bir nesnenin rengini tartışıyor. Olayın zamanı belirtilmiyor."
 ],
 "F036-Q023": [
  "Kitap okumak beyni yeni bilgilerle besliyor, düşünmeye ve doğru karar vermeye yardımcı oluyor."
 ],
 "F036-Q024": [
  "Taha’nın yeşil sütununa bakalım. Eylülde 4, aralıkta 5 kitap okumuş. Bu sayılar eşit değil."
 ],
 "F036-Q025": [
  "a82Tg beş farklı karakterden oluşuyor. İçinde küçük harf, büyük harf ve rakam var."
 ],
 "F039-Q003": [
  "“Ben” kişi veya ciltteki iz, “dil” organ veya lisan, “dal” ağaç parçası veya dalma emri, “kar” yağış veya karıştırma emridir. Dört doğru seçim 20 puan eder."
 ],
 "F039-Q004": [
  "Sırayla başka odaya gitmek, güneşten etkilenmek, bulaşmak ve boyca aşmak anlatılıyor. Dört ayrı anlam var."
 ],
 "F039-Q005": [
  "Uzaktan cazip görünen yurt dışı yaşamı yakından tanıyınca zor gelmiş. Davulun sesinin uzaktan hoş gelmesi de bunu anlatır."
 ],
 "F039-Q006": [
  "Hatice Hanım ve anlatıcı kapı önünde karşılaşıyor. “Bir müddet sonra” olay sırasını veriyor ama olayın ne zaman yaşandığı belli değil."
 ],
 "F039-Q007": [
  "Soruda “barış” kök olarak alınmış. “Hasta” sözcüğüne -lık eklenince hastalık türemiş, sivri ve sinek birleşince sivrisinek oluşmuş."
 ],
 "F039-Q008": [
  "Yılda bir kez ağaçların yapraklanması ve toprağın canlanması baharın gelişine duyulan sevinci gösteriyor."
 ],
 "F039-Q009": [
  "Haritada bir konak işareti görülüyor. Turistlerin kalabileceği çok sayıda konak olduğu sonucuna varamayız."
 ],
 "F039-Q010": [
  "Saat ve dakika arasına nokta konur. Doğru yazım “12.30’da” olur."
 ],
 "F039-Q011": [
  "Afiş meyve suyu içmeyi önermiyor. Meyve suyu yerine meyvenin kendisini yemeyi öneriyor."
 ],
 "F039-Q012": [
  "“Kendini affettirmek için elinden geleni yaptı ama başaramadı.” cümlesinin üçüncü sözcüğü “için”dir."
 ],
 "F039-Q014": [
  "“Acı” sözü kahvenin tadını bildirir. Bu tadı dilimizle algılayabiliriz."
 ],
 "F039-Q015": [
  "Banu 3’teyse karşısındaki Nuray 5’te, sağındaki Tarık 4’tedir. Karşılıklı oturan Sercan ve Cihat 2 ile 6’yı alınca Yasin’e 1 kalır."
 ],
 "F039-Q016": [
  "Koruyucu giysi kullanılmasının nedeni bazı malzemelerin tehlikeli olabilmesidir. “Olabildiğinden” sözü bu ilişkiyi kurar."
 ],
 "F039-Q017": [
  "Yaşam alanının bir kısmını kaybetmekle bir türün yok olması farklı şeylerdir. Metindeki yüzde 90 yaşam alanı kaybı riskiyle ilgilidir."
 ],
 "F039-Q018": [
  "“Herkes” sözcüğü dinleyen kişilerin adlarının yerini tutar. “O kalemi” sözündeki o ise kalemi gösterir."
 ],
 "F039-Q019": [
  "Atatürk’ün okuduğu kitapların konularını öğreniyoruz ama en çok hangi türü okuduğu anlatılmamış."
 ],
 "F039-Q020": [
  "Günaşırı bir gün ara vererek demektir. Pazartesi ve çarşamba sulamak buna örnektir."
 ],
 "F039-Q021": [
  "Metne göre iyi eğitim hem gelirle hem de uzun yaşamla ilişkili. İkisini birden kapsayan yargıyı arıyoruz."
 ],
 "F039-Q022": [
  "“Ahmet de” derken bağlaç ayrı, “okuldaki” derken ek bitişik yazılır."
 ],
 "F045-Q004": [
  "Alfabede m, u’dan önce gelir. Aynı şekilde s, t’den ve a, f’den önce gelir. k ise e’den sonradır."
 ],
 "F045-Q005": [
  "Ormandaki kampta arkadaşların müzik dinlediğini biliyoruz. Havanın soğuk olması olayın zamanını kesinleştirmez."
 ],
 "F045-Q006": [
  "Elektronik ve yazılım arasına virgül, tamamlanan iki cümlenin sonuna nokta, sorunun sonuna soru işareti gelir."
 ],
 "F045-Q007": [
  "Çekirgenin kamyona binmesi ve yol boyunca gördükleri anlatıldığı için konu onun yolculuğudur."
 ],
 "F045-Q008": [
  "Cem ve Ceren’in bugün elektrik devresi yaptığını biliyoruz. Hangi amaçla yaptıkları söylenmemiş."
 ],
 "F045-Q009": [
  "“Onu” yerine ziyaret edilecek kişinin adını koyabiliriz. Bu sözcük bir ismin yerini tutuyor."
 ],
 "F045-Q010": [
  "“Kanıtlanmıştır” sözü delille gösterilen bir bilgiyi bildirir. Diğerleri kişisel görüş veya tahmin anlatır."
 ],
 "F045-Q011": [
  "Boya dökülen çocuğun koşarak çıkması yalnızca bir olaydır. “En az”, “özellikle”, “başlıca” gibi vurgulayıcı bir söz kullanılmamış."
 ],
 "F045-Q012": [
  "“Fakat” sözcüğünden sonra beklediğimizin tersi oluyor. Tayini çıkan kişi gitmekten vazgeçmiş."
 ],
 "F045-Q013": [
  "IV. cümlede ördekler sevgilerini insan gibi anlatıyor. Sorudaki hayalî anlatım bu özelliktir."
 ],
 "F045-Q014": [
  "“Dersleri neden çok zordu?” sorusunu “Tıp fakültesinde okuduğu için” diye yanıtlayabiliriz."
 ],
 "F045-Q015": [
  "Baba “belki” gibi belirsiz sözler kullanırken anne olumlu veya olumsuz net yanıt veriyor."
 ],
 "F045-Q016": [
  "Yasin çok soru sorsa da öğretmeni hepsini sabırla yanıtlıyor. Bu davranış sabırlı olduğunu gösterir."
 ],
 "F045-Q017": [
  "Anlatıcı artık çekirdek olmadığını ve kökleriyle gövdesinin bulunduğunu söylüyor. Genç bir fidandır."
 ],
 "F045-Q018": [
  "Gaye ve amaç aynı anlama gelir. Antrenörün gayesi takımı yarışmaya hazırlamaktır."
 ],
 "F045-Q019": [
  "Karanlığın karşıtı aydınlık, tenhanın kalabalık, açığın kapalı, yokun ise vardır."
 ],
 "F045-Q020": [
  "Yatağın, sütün ve arabanın sıcaklığı ölçülebilir. Sıcak gülümseme ise içten bir gülümsemedir."
 ],
 "F045-Q021": [
  "“Sevgi” bir duygunun adıdır. Beş duyu organımızla algılanamadığından soyuttur."
 ],
 "F045-Q022": [
  "“Annem sabah erken uyanır ve bize kahvaltı hazırlardı.” Sondan sayarsak hazırlardı, kahvaltı, bize sırasını buluruz."
 ],
 "F048-Q003": [
  "Helikopterin çölden kutuplara kadar farklı yerlerde ve her türlü hava koşulunda uçabildiği söyleniyor."
 ],
 "F048-Q004": [
  "Zayıf not aldığını duyunca yıkılmak, büyük üzüntü duymak anlamındadır."
 ],
 "F048-Q005": [
  "Bir taşla iki kuş vurmak birden fazla sonuç almaktır. İnce eleyip sık dokumak ayrıntılı incelemek, üstüne su içmek umudu kesmektir. Eşleşme 1-C, 2-A, 3-B."
 ],
 "F048-Q006": [
  "Biçim yerine şekil, çeşit yerine tür, fayda yerine yarar diyebiliriz. Semboller de bu sırayı izliyor."
 ],
 "F048-Q007": [
  "A birinci, Y yirmi sekizinci, Ş yirmi üçüncü, E altıncı harftir. Bu harfleri gösteren toplar 4, 6, 5, 2 olur."
 ],
 "F048-Q008": [
  "Tenis yüzde 15, hentbol yüzde 10. Toplamları yüzde 25 ile voleybola eşittir."
 ],
 "F048-Q009": [
  "Büyükten küçüğe Hande, Güliz, Hakan, Emre ve Funda sıralanır. En küçük Funda’dır."
 ],
 "F048-Q010": [
  "Parça akıllı gözlüklerin özelliklerini ve nerelerde kullanıldığını anlatıyor."
 ],
 "F048-Q011": [
  "İlkinde “yaşamını da” ayrı yazılır çünkü da bağlaçtır. Üçüncüde “dönemlerinde” bitişik yazılır çünkü -de ektir."
 ],
 "F048-Q012": [
  "Zeytinleri suda bekletip ez, yumurtayla çırp, un ekle, tavayı hazırla ve pişir. Sıra 3, 2, 1, 4, 6, 5 olur."
 ],
 "F048-Q013": [
  "Dünya gemiye benzetilmiş, insanların ortak ve farklı yanları karşılaştırılmış, ortak yönlere örnek verilmiş. Bir olayın nedeni açıklanmamış."
 ],
 "F048-Q014": [
  "Bir kişinin bulamadığı çözümü başkası bulabilir. “Akıl akıldan üstündür” sözü başkasının fikrinden yararlanmayı anlatır."
 ],
 "F048-Q015": [
  "Afişte konu, başvuru tarihleri ve ödüller var. Sonuçların ne zaman duyurulacağı yazmıyor."
 ],
 "F048-Q016": [
  "İki kardeşin odanın penceresindeki kuşa yaklaşma çabasını okuyoruz. Bunun ne zaman yaşandığı belirtilmemiş."
 ],
 "F048-Q017": [
  "İlk sayma yarım kaldığı için üç nokta, soruya soru işareti, bildirime nokta ve “Hey” ile başlayan seslenişe ünlem gelir."
 ],
 "F048-Q019": [
  "Bozkırlar neden kısmen kurak? Daha az yağış aldıkları için. Bu neden II. cümlede açıklanıyor."
 ],
 "F048-Q020": [
  "Spor daha çok enerji gerektirir. Bu enerjiyi besinlerden aldığımız için metin doğru beslenmenin önemini vurguluyor."
 ],
 "F048-Q021": [
  "“Kazanmak istiyorum” ve “kazanayım” bir isteği dile getirir. Diğerleri gereklilik veya gelecek bildirir."
 ],
 "F048-Q022": [
  "Dillere destan olmak, ünü yayıldığı için herkesçe konuşulur olmak demektir."
 ],
 "F048-Q023": [
  "İlk iki harf aynı. Üçüncü harflere bakınca n’den sonra ve y’den önce r gelir. Bu yüzden araya “kardeş” girer."
 ],
 "F048-Q024": [
  "Koca Yusuf’a gelen ek kesmeyle ayrılır. Açıklamaya iki nokta ile başlanır, iki sır virgülle ayrılır ve cümle noktayla biter."
 ],
 "F048-Q025": [
  "“Doğru biri” derken o kişinin dürüst ve güvenilir olduğunu anlatıyoruz."
 ],
 "F048-Q026": [
  "“Birkaç” bitişik yazılır. Öteki sözlerin doğru yazımları “bir gün”, “pek çok” ve “herhangi bir”dir."
 ],
 "F048-Q027": [
  "Zeynep kazak ve pantolon, Aslı ise etek almış. İkisinin aldığı ürünler farklı."
 ],
 "F048-Q028": [
  "Yeşile benzemek, dersle ilgilenmek, limana dönük olmak ve aileyi geçindirmek olmak üzere dört anlam var."
 ],
 "F048-Q029": [
  "Boy uzunluk veya topluluk, al renk veya emir, yazma başörtüsü veya yazma işi olabilir. Selvi bir ağacın adıdır."
 ],
 "F048-Q030": [
  "“Yavru keklik gibi” sözü birinci dizede sevilen kişiyi yavru kekliğe benzetiyor."
 ],
 "F048-Q031": [
  "IV. cümlede “sıkı” sözcüğü “sımsıkı” biçimini almış. Bu pekiştirme çok sıkı sarılmayı anlatır."
 ],
 "F048-Q032": [
  "Metin uykunun gelişmeye, öğrenmeye ve bedene etkilerini birlikte ele alıyor. Bunların hepsini uykunun sağlık için önemi kapsar."
 ],
 "F048-Q033": [
  "Afişte 81 ilde 199 temsil yazıyor. Temsillerin sayısı verilmiş ama hangi oyunların sahnelendiği belirtilmemiş."
 ],
 "F054-Q003": [
  "Dumanlar yukarı çıkıyor, köylüler bakışlarını oraya çeviriyor. “On dönüme yakın” ise yaklaşık on dönüm demek."
 ],
 "F054-Q004": [
  "Okurun zihninde yeni kapılar açmak ona daha önce düşünmediği fikirleri düşündürmektir."
 ],
 "F054-Q005": [
  "Oscar’a aday olmak ödülü kazanmak anlamına gelmez. Afişte filmin kazandığı bir ödül belirtilmemiş."
 ],
 "F054-Q006": [
  "I ile 09.45’te Meydan’a varır. III ile 09.50’de çıkıp 10.10’da garaja ulaşır. IV ile 10.20’de Aksu’ya hareket eder."
 ],
 "F054-Q007": [
  "“Dünyanın sayılı kayak yerlerinden” sözü Ayder’i diğer yerlerle karşılaştırır. “Tadını çıkarmalısınız” bir öneridir."
 ],
 "F054-Q008": [
  "Grafikte kalkış yapan uçak 120 desibelle en yüksek sütuna sahip. Bu değer metinde belirtilen 65 desibelin çok üzerindedir."
 ],
 "F054-Q009": [
  "Doktor, çalışan motor örneğiyle kalp çalışırken müdahale etmenin ne kadar hassas bir iş olduğunu anlatıyor."
 ],
 "F054-Q010": [
  "Tamirci kazancından yakınıyor ve işini doktorlukla karşılaştırıyor. Meslek seçimini yanlış bulduğunu söylemiyor."
 ],
 "F054-Q011": [
  "Sarayın ihtişamının “özenle” gösterildiği yazarın değerlendirmesidir. Başka bir okur farklı düşünebilir."
 ],
 "F054-Q012": [
  "Bağımlılığın insan ilişkilerine ve sağlığa zarar verecek kadar tehlikeli hâle geldiği anlatılıyor."
 ],
 "F054-Q013": [
  "B okulunun kış sütunu yaz sütunundan yüksek. Bu yüzden bütün okullar yazın daha çok su tüketmiş olamaz."
 ],
 "F054-Q014": [
  "Tatlı dil bir şeker tadı anlatmaz. Hoş ve gönül alıcı konuşmayı anlatır."
 ],
 "F054-Q015": [
  "Metin planlı kesimin ormanı korurken ahşap ihtiyacını da karşılayabileceğini anlatıyor."
 ],
 "F054-Q016": [
  "TBMM’nin son harfi “me” diye okunur. Bu nedenle “TBMM’de” yazılır."
 ],
 "F054-Q017": [
  "Besteci eserinde değişiklik yapıyor, öykücü de öykülerine eklemeler yapıyor. İkisi de üretmeyi tamamlanmış saymıyor."
 ],
 "F054-Q018": [
  "Konuşmaları başlatan iki ifadeden sonra iki nokta gelir. Şebnem’in sorusuna soru işareti, öğretmenin yanıtına nokta konur."
 ],
 "F054-Q019": [
  "İp tekrar tekrar sürtünerek taşı aşındırmış. İbni Sina da çalışmayı sürdürürse zor konuları öğrenebileceğini anlamış."
 ],
 "F054-Q020": [
  "Şair tarlaları, yaylaları ve “damarlarımda dolaşan memleketim” sözüyle yurduna bağlılığını anlatıyor."
 ],
 "F054-Q021": [
  "“Öyle insanlar var ki” sözünde ki iki bölümü bağlar. Ayrı yazılmalıdır."
 ],
 "F054-Q022": [
  "Orçun 5, Belkıs 4, Sibel 2, Yağmur 3, Kağan 1 olunca Defne’ye 6 kalır. Defne’nin uyumu İ yani iyi, Ç yani çok iyi değil."
 ],
 "F056-Q003": [
  "“Ben” kendimizden söz ederken kullanılır. Derideki küçük koyu renkli lekeye de ben denir."
 ],
 "F056-Q004": [
  "“Acı duyuyorum” yerine “acı hissediyorum” diyebiliriz. Diğerlerinde ses işitmek anlatılıyor."
 ],
 "F056-Q005": [
  "Bilgileri sakladığımız hafızaya bellek, konuk ağırlamayı seven kişiye misafirperver de denir."
 ],
 "F056-Q006": [
  "Kabul bir isteğe evet, ret ise hayır demektir. Başvurunun reddedilmesi kabulün karşıtıdır."
 ],
 "F056-Q007": [
  "“Küresel ısınma canlıların yaşam alanlarını değiştiriyor.” Sondan ikinci sözcük 6 numaralı “alanlarını”dır."
 ],
 "F056-Q008": [
  "Önce “ka” ile başlayanlar gelir. Kale, kalemden kısa olduğu için önce yazılır. Ardından kalın ve kelem gelir."
 ],
 "F056-Q009": [
  "Düşmanca davranan biri bile güzel söz duyunca yumuşayabilir. Tatlı dilin yılanı bile deliğinden çıkarması bu etkiyi anlatır."
 ],
 "F056-Q010": [
  "Fosillerin eski canlılar ve Dünya’nın geçmişi hakkında bilgi verdiği anlatılıyor. Başlık bu önemi kapsamalı."
 ],
 "F056-Q011": [
  "“Ben” kişiyi, “sen aradığında” zamanı, “hızlıca” nasıl yapıldığını belirtir. Ödevin yapıldığı yer yok."
 ],
 "F056-Q012": [
  "Sinekler insan gibi “Günaydın!” diyemez. IV. cümlede bu hayal edilmiş."
 ],
 "F056-Q013": [
  "Metin kavunun vitaminlerini, mevsimini ve istediği havayı söylüyor. Herhangi bir hastalık adı vermiyor."
 ],
 "F056-Q014": [
  "Arıların ekinler ve beslenmemiz üzerindeki etkisi anlatılıyor. Konu arıların insanlar için önemidir."
 ],
 "F056-Q015": [
  "Denize atılan atık miktarı salyanın oluşumunu etkileyen nedenlerden biri olarak verilmiş."
 ],
 "F056-Q016": [
  "“Mete nerede doğruldu?” sorusunun cevabı “yatağının üzerinde”dir. Bu söz yeri gösterir."
 ],
 "F056-Q017": [
  "Şair kitabının her sayfasını okuyor ve onu yanından ayırmıyor. Bu, kitabına duyduğu sevgiyi gösterir."
 ],
 "F056-Q018": [
  "Arkadaşlıkla ilgili cümle tek başına konuyu başlatır. “Ardından”, “bu yüzden” ve “bunu” sözleri önceki bilgileri gerektirir."
 ],
 "F056-Q019": [
  "“Önce hayalini kurun” sözü açıkça hedefe ulaşmadan önce onu hayal etmeyi öneriyor."
 ],
 "F056-Q020": [
  "Bebek neden ağlıyordu? Karnı acıktığı için. Açlık neden, ağlama sonuçtur."
 ],
 "F056-Q021": [
  "Dört yanlışın doğrusu problem, eczane, İstanbul ve laboratuvardır. Sekiz balondan bu dördü patlayınca geriye dört balon kalır."
 ],
 "F056-Q022": [
  "“Hey! Sesimi duyuyor musun?” ifadesinde nokta yoktur. Sorudan sonraki cümle büyük harfle başlar. Y ve D yoluyla kareye varırız."
 ],
 "F058-Q003": [
  "Sözcük aralarını saymadan dizelerdeki harfleri toplayalım. 18 + 17 + 16 + 20 = 71 harf."
 ],
 "F058-Q004": [
  "İki ünlü arasındaki tek ünsüz sonraki heceye katılır. Doğru ayrım “A-cı-pa-yam” olur."
 ],
 "F058-Q005": [
  "Dolabın gözü bir bölmedir. Diğer cümlelerde göz, görme organı anlamında kullanılmış."
 ],
 "F058-Q006": [
  "Biberin acısı dilimizle hissettiğimiz gerçek bir tattır."
 ],
 "F058-Q007": [
  "Ağacın yetiştiği toprak, çiçeğinin rengi ve yaprak döktüğü mevsim verilmiş. Yetiştirme amacı belirtilmemiş."
 ],
 "F058-Q008": [
  "“Her şey Türkiye için” afişin üzerindeki yazıdır. Afişin neden hazırlandığı açıklanmıyor."
 ],
 "F058-Q009": [
  "“Sebzeden daha çok” sözü abur cubur ile sebzeyi ne kadar sevildiği bakımından karşılaştırır."
 ],
 "F058-Q010": [
  "Metin önce yürümek istiyor, sonra vazgeçiyor. Düşüncenin yönü değiştiği için “fakat” uygundur."
 ],
 "F058-Q011": [
  "“Bence” sözcüğü şiirin sonunu duygusal bulmanın okurun kişisel görüşü olduğunu gösterir."
 ],
 "F058-Q012": [
  "Son cümle ağaçkakanın çıkardığı sesleri anlatıyor. “Bu seslerle” diye başlayan cümle aynı düşünceyi tamamlar."
 ],
 "F058-Q013": [
  "Önce Mustafa’nın okula başlaması anlatılmalı. Ardından okul değişikliği, babasının kaybı ve okulu bitirmesi gelir."
 ],
 "F058-Q014": [
  "İklim ve tarım ürünleri, insanların beslenme alışkanlıklarının neden değiştiğini açıklamak için verilmiş."
 ],
 "F058-Q015": [
  "İlk cümleler herkesin hata yapabileceğini anlatıyor. Son cümle asıl öğüdü veriyor. Birini incittiğimizde özür dilemeliyiz."
 ],
 "F058-Q016": [
  "Parçada atasözlerinin bilgi ve öğüt verdiği yazıyor. Öğüt vermek ders verme özelliği taşıdığını gösterir."
 ],
 "F058-Q017": [
  "İlk cümle soru, ikincisi bildirimdir. Kayalar ve ağaçlar arasına virgül, şaşkınlığa ünlem, son cümleye nokta gelir."
 ],
 "F058-Q018": [
  "Hamza bir kişi adı olduğu için ek kesmeyle ayrılır. “Okuldan”, “ona” ve “ablamın” kesmesiz yazılır."
 ],
 "F058-Q019": [
  "Okul adının her sözcüğü büyük harfle başlar. Doğrusu “Kavaklıdere İlkokulu”dur."
 ],
 "F058-Q020": [
  "Başka bir şeyin yanında ekmek de alınacak. Katma anlamındaki de ayrı yazılır. Doğrusu “Ekmek de alalım mı?” olur."
 ],
 "F058-Q021": [
  "İki dizedeki her sözcüğün yalnızca ilk harfi kırmızı, diğer harfleri siyah olmalı."
 ],
 "F058-Q022": [
  "Haritadaki adlar Akyurt, Altındağ, Ayaş, Bala, Beypazarı, Çamlıdere ve Çankaya diye sıralanır. Yedinci Çankaya’dır."
 ],
 "F059-Q003": [
  "Dram tiyatro terimi, kara kalp mecaz, hayaller ise gerçek anlamındadır. Sıra T, M, G olur."
 ],
 "F059-Q004": [
  "Hemşireler hastaların yaralarına gerçekten sargı uyguluyor. Diğerlerinde duygusal acıyı azaltmak anlatılıyor."
 ],
 "F059-Q005": [
  "“Kendi içine kapanmak” insanlarla konuşmaktan ve ilişki kurmaktan uzak durmaktır."
 ],
 "F059-Q006": [
  "A okulunda iki grup da 600 kişi. C’deki 600 erkek B’deki 750’den az. Kızların toplamı 1800, erkeklerin 1950 olduğu için III de doğru."
 ],
 "F059-Q007": [
  "“İkinci” sözcüğünü 2. veya 2’nci biçiminde yazabiliriz. Noktayla eki birlikte kullanmayız."
 ],
 "F059-Q008": [
  "İlk metin arıların doğaya katkılarını anlatıyor. Diğer üçü arıcılık için uygun çevre koşullarından söz ediyor."
 ],
 "F059-Q009": [
  "Yemek seçmek, temiz yemek ve lokmayı çok çiğnemek sağlıklı beslenmeye yönelik öğütlerdir."
 ],
 "F059-Q010": [
  "Film hakkında yazılanlar, seyircinin ilgisi ve mesajı var. Filmde Almanların yer alması çekim yerini göstermez."
 ],
 "F059-Q011": [
  "II’de “yollar da”, IV’te “süt de”, V’te “dil de” yazılmalı. Üçünde de ekleme anlamı veren bağlaç kullanılıyor."
 ],
 "F059-Q012": [
  "Gül ve zambak iki orta notadır. Oysa bir orta nota ve iki alt nota gerekli. Bu şişede alt nota yalnızca sedir."
 ],
 "F059-Q013": [
  "İlk söz tamamlanmamış, ardından iki bildirim bitiyor. “Susuyorum” ile “devam ediyorum” virgülle ayrılır, sona nokta gelir."
 ],
 "F059-Q014": [
  "Murat birinci, Derya ikinci. Zahide’nin ardından Esra, Esra’dan sonra Cemil gelmeli. Son iki kişi Esra ve Cemil yarışmaya katılamaz."
 ],
 "F059-Q015": [
  "Yarışma Türkiye genelinde olsa da afişte “ortaokullar arası” yazıyor. Herkes katılamaz."
 ],
 "F059-Q016": [
  "Karıncaların tür sayısı, yaşadıkları bölgeler ve vücut özellikleri verilmiş. Ne yedikleri anlatılmıyor."
 ],
 "F059-Q017": [
  "Sanatçı aldığı ödüllerin kendisi için ne anlama geldiğini ve ona yüklediği sorumluluğu anlatıyor."
 ],
 "F059-Q018": [
  "Eller birleşerek dayanışmayı gösteriyor. Taşıma suyla değirmen dönmemesi ise geçici çözümlerin yetersizliğini anlatır."
 ],
 "F059-Q019": [
  "Metinde şişmanlığın ölçülmesi ve yaygınlığı anlatılıyor. Yanlış beslenmeden kaynaklandığına ilişkin açıklama yok."
 ],
 "F059-Q020": [
  "Metin ülkeleri ve artışı ele alıyor. Hangi zayıflama yönteminin uygun olduğunu ve Türkiye’deki artışın nedenini açıklamıyor."
 ],
 "F059-Q021": [
  "II. cümle yıldızların büyüklüğü ile yakıt tüketimi ve ömrü arasındaki ilişkiyi anlatıyor. Bu ilişki araştırmayla sınanabilir. IV. cümlede ise gelecekle ilgili bir tahmin verilmiş."
 ],
 "F059-Q022": [
  "Metne göre yetenek, zekâ ve eğitim tek başına yetmez. Azimli kişi zorluklarla karşılaştığında vazgeçmez."
 ],
 "P030-T01": [
  "İlk paragrafta sarnıcın MS 542 yılında Bizans İmparatoru tarafından yaptırıldığı yazıyor."
 ],
 "P030-T02": [
  "Tavus gözü, dal ve gözyaşı şekilleriyle süslenen farklı sütunun adı Gözyaşı Sütunu’dur."
 ],
 "P030-T03": [
  "Osmanlıların akan suyu tercih ettiğini okuyoruz. Sarnıçta ise durgun su bulunduğu için onu kullanmayı bırakmışlar."
 ],
 "P030-T04": [
  "Saat ve dakika noktayla ayrılır. “08.10’da” doğru yazılmıştır. Diğerlerinde “iki yüz”, “on beş gün” ve “dokuza on kala” denmelidir."
 ],
 "P030-T05": [
  "Olay piknik için uygun bir ağaç aramaktır. Yer, ormanda derenin yanıdır."
 ],
 "P030-T06": [
  "Mehmetçik “Vatanı canımdan çok, çok severim” diyerek vatan sevgisini doğrudan dile getiriyor."
 ],
 "P030-T07": [
  "Adapte uyumla, dublaj seslendirmeyle, full time tam günle, bariyer engelle eşleşir. Sıra 1-c, 2-d, 3-a, 4-b."
 ],
 "P030-T08": [
  "“Halam da bizde kaldı.” cümlesinde da başkalarının yanında halanın da kaldığını anlatan bağlaçtır."
 ],
 "P030-T09": [
  "Çıkarcı kişi, bulanık havada rahat hareket eden kurt gibi karışıklıktan yararlanmak ister."
 ],
 "P030-T10": [
  "İlkinde koşma hızları karşılaştırılır. İkincide samimi olmamanın nedeni verilir. Üçüncüde meyvelere örnekler sıralanır."
 ],
 "P030-T11": [
  "TDK “te de ke” diye okunur. Son harfin okunuşuna uygun ek getirilince “TDK’den” olur."
 ],
 "P030-T12": [
  "Yarışmayı kazanmak olumlu bir sonuçtur. Yardımı anlatmak için “fikir sayesinde” demek uygundur."
 ],
 "P030-T13": [
  "I heyecan, III üzüntü, IV mutluluk bildiriyor. II’de üşüyen ellerin buz kesmesi abartılı anlatılmış."
 ],
 "P030-T14": [
  "Kaplumbağa kendine güvenip yarışa katılıyor. Kendini herkesten üstün gördüğü söylenmiyor."
 ],
 "P030-T15": [
  "İlk cümlede “uçtu” sonda. Ötekilerde “haksızmışsın”, “devrildi” ve “yedi” sonda bulunmuyor. Sıra K, D, D, D."
 ],
 "P031-T01": [
  "Çocukların masalı hatırladığı ve aynı biçimde dinlemek istediği anlatılıyor. Hayvan kahramanları daha çok sevdikleri söylenmemiş."
 ],
 "P031-T02": [
  "Çocuklar sevdikleri masalı tekrar tekrar dinliyor ve tek kelimesi değişince bile rahatsız oluyor. Alıştıkları anlatımı istiyorlar."
 ],
 "P031-T03": [
  "Edison çocuğun kendini sürekli beceriksiz sanmasını önlemek için ona yeniden fırsat veriyor."
 ],
 "P031-T04": [
  "Kişiler virgülle ayrılır, karşılama cümlesi noktayla biter. Özleme ünlem, son cümleye nokta gelir."
 ],
 "P031-T05": [
  "Önce ayakkabıların kaçırılması, sonra Hoca’nın önlemi, adamın sorusu ve Hoca’nın cevabı gelir. Sıra III, II, I, IV."
 ],
 "P031-T06": [
  "Pankartta “herkesin” yerine “herkezin” yazılmış. Benzer biçimde “süpriz” yanlış, “sürpriz” doğru yazımdır."
 ],
 "P031-T07": [
  "Verilen sözcüklerin hepsinde ünlü harfler ikinci ve beşinci sıradadır. Kimya sözcüğünde de i ve a aynı yerlerdedir."
 ],
 "P031-T08": [
  "Hazırlıklar için müdürü görmek, yanına gidip onunla konuşmak anlamındadır."
 ],
 "P031-T09": [
  "“Babaanne” baba ve anne sözcüklerinin birleşimidir. “Gözlükçü” ise göz sözcüğüne ekler getirilerek türetilmiştir."
 ],
 "P031-T10": [
  "İkinci cümlede gece ve gündüz, dördüncüde ileri ve geri zıt anlamlıdır."
 ],
 "P031-T11": [
  "Önce ayağı takılmalı, ardından canı yanmalı. 2 ve 3 yer değiştirince olaylar doğru sıraya girer."
 ],
 "P031-T12": [
  "Şiirde yelken, deniz, beyaz bulut ve yaz geçiyor. Sararmış yapraklarla dolu sonbahar yolu anlatılmıyor."
 ],
 "P031-T13": [
  "At, arı ve kaz sözcüklerinin başka anlamları da vardır. At ve kaz emir, arı ise temiz anlamına gelebilir. Tavuk için böyle bir eş sesli yoktur."
 ],
 "P031-T14": [
  "Yapraklar gerçekten su kaybederek kurur. Diğerlerindeki cömert toprak, derin düşünce ve dar görüş mecazdır."
 ],
 "P031-T15": [
  "“Hiçbir fikrim yok” derken “hiçbir düşüncem yok” da diyebiliriz. Fikir ve düşünce eş anlamlıdır."
 ],
 "P032-T01": [
  "8-A’da Türkçe 3, sosyal bilgiler 4 kişi tarafından seçilmiş. Demek ki bu sınıfta en az seçilen ders Türkçedir."
 ],
 "P032-T02": [
  "Sütunlar dersleri kaç kişinin seçtiğini gösteriyor. Öğrencilerin notları verilmediği için not ortalamasını bulamayız."
 ],
 "P032-T03": [
  "Yan yana duran üzümlerin birbirine benzemesi gibi yakın arkadaşlar da zamanla birbirinden etkilenir."
 ],
 "P032-T04": [
  "Şiirde kitap okuyanın saklanabildiği, can sıkıntısının onu bulamadığı söyleniyor. Demek ki okumak sıkıntıyı gideriyor."
 ],
 "P032-T05": [
  "Tarihte gün, ay ve yılı ayıran noktalar var. Açıklamada noktanın bu görevinden söz edilmemiş."
 ],
 "P032-T06": [
  "“İçine kurt düşmek” gerçekten bir kurdun içine girmesi değil, kuşkulanmak demektir."
 ],
 "P032-T07": [
  "“Hava takınmak” bir tavır sergilemektir. Burada sürücü kendini deneyimli gibi gösteriyor."
 ],
 "P032-T08": [
  "“İnsanlar da kuşlar gibi olsa” derken yardımlaşma bakımından insanlar kuşlara benzetiliyor."
 ],
 "P032-T09": [
  "Pillerde bulunan zararlı maddelerin toprağa karışabileceği söyleniyor. Bu, pillerin niçin çöpe atılmaması gerektiğini açıklar."
 ],
 "P032-T10": [
  "“Otuz, otuz beş metre kadar tutar” sözü uzunluğu bildirir. Burada destekleme anlamı yoktur."
 ],
 "P032-T11": [
  "Sıra kaza, kazak, kazı, kazık, kızak olur. İkinci sözcük kazaktır."
 ],
 "P032-T12": [
  "Yardım alan seviniyor, yardım eden de huzur duyuyor. Metin yardımlaşmanın kişilere etkisini anlatıyor."
 ],
 "P032-T13": [
  "Evde hazırlanır, eşyalarını alıp çıkar, durağa varır ve yenilendiğini fark eder. Doğru sıra 3, 4, 1, 2."
 ],
 "P032-T14": [
  "Denize yakın yaşayanların daha şanslı olduğunu herkes kabul etmeyebilir. Bu ifade kişisel görüştür."
 ],
 "P032-T15": [
  "Öykü hikâye, uzak ırak, fikir düşünce demektir. Altı çizili sözcüklerden hiçbiri uslu anlamına gelmez."
 ],
 "P034-T01": [
  "Afişte Süleyman Demirel Üniversitesinin adı ve başvuru adresi var. Altı kişi mansiyon alacak ama katılımcı sınırı belirtilmemiş."
 ],
 "P034-T02": [
  "Tamirci ve dükkânının bulunduğu yer ilk kez tanıtılıyor. Önceki bir olayı bilmeye gerek yok."
 ],
 "P034-T03": [
  "“Kapı”ya -cı eklenince bir meslek adı olan “kapıcı” ortaya çıkar. Yeni anlam kazandığı için türemiştir."
 ],
 "P034-T04": [
  "Bulutlu ve karlı havayı sevenler 34 + 45 = 79 kişi. Yalnız güneşli havayı sevenler bile 85 kişiyle daha fazla."
 ],
 "P034-T05": [
  "Metinde internet sitesi üzerinden de randevu alınabileceği yazıyor. Bu yüzden telefon zorunlu değildir."
 ],
 "P034-T06": [
  "En az 35 bin kişilik olanlar Olimpiyat Stadı ve Büyükşehir Arena. En çok ulaşım seçeneği olan şehir seçilmediği için Olimpiyat Stadı elenir. Büyükşehir Arena da en yeni stat değildir."
 ],
 "P034-T07": [
  "“Biliyorum ki” ifadesinde ki iki bölümü bağladığı için ayrı yazılmış. Bu kullanım doğrudur."
 ],
 "P034-T08": [
  "Caminin yapım tarihleri, yeri ve mavi adının nedeni belirtilmiş. Kaç para harcandığı söylenmemiş."
 ],
 "P034-T09": [
  "Selamlaşmanın sevgiyi ve saygıyı artırması, neden önemli olduğunu gösterir."
 ],
 "P034-T10": [
  "“İyi” ve “kötü” birbirinin karşıtıdır. Aynı cümlede yılın iki farklı yönünü anlatıyorlar."
 ],
 "P034-T11": [
  "Yumurtayı herkesin sevdiğini söylemek bir genellemedir. Kişilerin yiyecek zevkleri değişebilir."
 ],
 "P034-T12": [
  "“Soğuk karşıladı” sözü sıcaklıkla ilgili değildir. Karşısındaki kişiye ilgisiz ve uzak davrandığını anlatır."
 ],
 "P034-T13": [
  "Rk.29394 sekiz karakterdir. Büyük harf, rakam ve nokta içerir. Harflerinin ikisi de Türk alfabesindedir."
 ],
 "P034-T14": [
  "Uçak havaalanında, tren istasyonda, gemi ise limanda yolcu alıp indirir."
 ],
 "P034-T15": [
  "“Sen mi bildin yoksa o mu bildi?” sözü doğrudan yanıt isteyen bir sorudur."
 ],
 "P035-T01": [
  "İlanda oyunun başlama saati yazıyor. Tek perdeli olması kaç dakika süreceğini göstermez."
 ],
 "P035-T02": [
  "“Coşmak” fiilinin kökü coş- üzerine -ku eki gelmiş ve bir duygu adı olan coşku türemiş."
 ],
 "P035-T03": [
  "Adın yanındaki saygı sözü büyük harfle başlar. “Doktor Mehmet Bey” yazılmalı."
 ],
 "P035-T04": [
  "Büyükten küçüğe sıralarsak İzmir nüfusta İstanbul ve Ankara’dan, alanda Konya ve Ankara’dan, ilçede İstanbul ve Konya’dan sonra üçüncü."
 ],
 "P035-T05": [
  "Metne göre helikopterler gün doğumu ile gün batımı arasında hizmet veriyor. Her saat çalıştıkları söylenemez."
 ],
 "P035-T06": [
  "Ormanların havayı temizlemesi, toprağı tutması ve doğal dengeye katkısı onları niçin korumamız gerektiğini açıklıyor."
 ],
 "P035-T07": [
  "Metin boş zamanda yapılan etkinliklerin bizi rahatlattığını anlatıyor. Bu, boş zamanın neden önemli olduğunu gösteriyor."
 ],
 "P035-T08": [
  "“Yaşlı,” diye ayırınca derdini anlatamayan kişinin yaşlı olduğu anlaşılır. Virgül olmazsa “yaşlı kimseye” birlikte okunabilir."
 ],
 "P035-T09": [
  "“Renk vermemek” düşüncesini belli etmemektir. Bu deyim üçüncü cümlede geçiyor."
 ],
 "P035-T10": [
  "Dostların zor zamanda yanımızda olması her arkadaşlığın geçici olduğunu göstermez."
 ],
 "P035-T11": [
  "Karadeniz’in dünyadaki en yeşil bölge olduğu burada bir değerlendirmedir. Diğer cümleler sayı veya ölçüm bildiriyor."
 ],
 "P035-T12": [
  "“Köyden yeni mi gelmiş?” doğrudan cevap bekleyen bir sorudur. Öteki cümleler bir durumu bildiriyor."
 ],
 "P035-T13": [
  "Sıcak ve soğuk birbirine karşıt anlamlıdır. İkisi de suyun özelliğini anlatıyor."
 ],
 "P035-T14": [
  "Birine ısınmak onu sevmeye başlamaktır. Isı bilim terimi, sobayla ısınmak ise gerçek anlamlıdır."
 ],
 "P035-T15": [
  "Önce kapıya yönelir, sonra gördüğüne şaşırır. Şaşkınlığının nedeni açıklanır ve en son dedesini hatırlar. Sıra 3, 2, 1, 4."
 ],
 "P047-T01": [
  "Afişin sağ alt köşesindeki amblem ve bakanlığın adı çalışmayı hangi kurumun yürüttüğünü gösterir."
 ],
 "P047-T02": [
  "Karanlık çökmesi gün ışığının kaybolmasıdır. Bu cümlede gerçekten havanın kararması anlatılıyor."
 ],
 "P047-T03": [
  "Hocanın eski yazmalara kendini adadığını biliyoruz. Hayatı boyunca yalnızca bu işle ilgilendiği söylenmiyor."
 ],
 "P047-T04": [
  "Metinde Göbeklitepe bilinen en eski kült yapıları topluluğu diye tanıtılıyor. Buna göre daha eski bir örnek bilinmiyor."
 ],
 "P047-T05": [
  "Haritadaki mavi çizgi bir yolu işaretliyor. Yolların gerçek genişlikleri hakkında bilgi verilmiyor."
 ],
 "P047-T06": [
  "Caminin özel adındaki “Mahmutbey” bitişik yazılmış. Diğerlerinde “18 km”, “Liva Paşa Konağı’nda” ve “15 Nisan’da” yazılmalı."
 ],
 "P047-T07": [
  "Filmin ne zaman gösterileceği, konusu ve kahramanları verilmiş. Salon sayısı yazsa da salonların isimleri yok."
 ],
 "P047-T08": [
  "“O, hemşirenin…” ifadesindeki virgül işi yapan kişiyi ayırarak anlam karışıklığını önler. Bu görev listede yok."
 ],
 "P047-T09": [
  "Boşluklar göl oluşmasını, terzinin kendi söküğünü ve birlikte olanların birbirine benzemesini anlatıyor. Komşuluk sözü açıkta kalıyor."
 ],
 "P047-T10": [
  "Çocuklarda olumsuzlukların nedeni uzun süre ekrana bakmaktır. “Sebep oluyor” sözü neden ile sonucu bağlıyor."
 ],
 "P047-T11": [
  "İbibik, kızılgerdan ve flamingo tarif edilmiş. D’deki parlak renkli küçük kuş bu tariflerden hiçbirine uymuyor."
 ],
 "P047-T12": [
  "Elibelinde, koçboynuzu ve el ya da tarak biçimlerini diğer sıralarda görebiliriz. İlk sıradaki geometrik desenler bu üç gruba uymuyor."
 ],
 "P047-T13": [
  "Un kavrulup pembeleşince önce su eklenir. Karışım koyulaşınca peynir konur. Bu yüzden 2 ve 3 yer değiştirir."
 ],
 "P047-T14": [
  "“Mademki” kalıplaşmış bir bağlaçtır ve bitişik yazılır."
 ],
 "P047-T15": [
  "“Bilmem” diyen kişi derdinin ne zaman geçeceğini bilmediğini söylüyor. Karşısındakinden cevap istemiyor."
 ],
 "P047-T16": [
  "İnternete bağlı olarak yapılan ders için “çevrim içi ders” diyebiliriz."
 ],
 "P047-T17": [
  "Diğer cümleler sporun kalp ve dolaşım sistemine etkilerini anlatıyor. Cildin güzelleşmesi bu konudan uzaklaşıyor."
 ],
 "P047-T18": [
  "Pekiştirme bildiren “paramparça” bitişik yazılır."
 ],
 "P047-T19": [
  "Zelha Nine’nin kaygılı köylüleri görüp yanlarına gitmesi bir olaydır. Kişiler ve olay anlatıldığı için metin hikâye edicidir."
 ],
 "P047-T20": [
  "İnsanlar başaklara benzer. İçleri boşken başları dik, içleri doluyken başları eğik olur. Sıra V, III, VI, IV, II, I."
 ],
 "P048-T01": [
  "Kedi Çirkin evin balkonundan bahçeye bu sabah atlamış. Yer ev, zaman sabah, karakter kedidir."
 ],
 "P048-T02": [
  "Değerli bir insanın yeri değişse bile değeri kalır. Altın da yere düşünce değersiz olmaz."
 ],
 "P048-T03": [
  "Zurna ve davulun ortak yanı ikisinin de halayda vazgeçilmez olmasıdır."
 ],
 "P048-T04": [
  "Canan kitap okurken hayal kurmanın onu daha çok mutlu ettiğini ve bu yüzden çok okuduğunu söylüyor."
 ],
 "P048-T05": [
  "Üçgenli cümle dili ağaca benzerliği bakımından başka şeylerle kıyaslıyor. Kareli cümle dil ile ağacın ortak yönünü gösteriyor."
 ],
 "P048-T06": [
  "Çalışma, disiplin ve emek kişinin başarı için gösterdiği çabayla ilgilidir. Şans bu ortak özelliği taşımaz."
 ],
 "P048-T07": [
  "“El birliği yaptığımız için” sözü zaferin nedenini açıklar. “İçin” mavi kutudadır."
 ],
 "P048-T08": [
  "Ayrıntı ve detay aynı anlama gelir. Bu ikisi 2 numaralı tabelada yazıyor."
 ],
 "P048-T09": [
  "“Ağır ağır” yürüyüşün nasıl yapıldığını anlatır. “Ne kadar?” yerine “Nasıl?” sorulmalı."
 ],
 "P048-T10": [
  "Önce kitapçıya gidip gitmediği sorulur, sonra ne aldığı öğrenilir. İki soru ve yanıtın sırası 2, 3, 4, 1 olur."
 ],
 "P048-T11": [
  "Kişi kendisine ne sorulduğunu haber veriyor. “Derslerime çalışıp çalışmadığımı sordu bana.” cümlesinin sonuna nokta gelir."
 ],
 "P048-T12": [
  "Sert eriği ısırırken sertliğini hissedebiliriz. Bakış, söz ve davranışta sertlik mecazdır."
 ],
 "P048-T13": [
  "Hoca yabancı sözcüklerle dolu tabelaları görünce Londra’da olduğunu sanıyor. Tabelalarda yabancı kelimelere özenilmesi eleştiriliyor."
 ],
 "P048-T14": [
  "“Sınıf başkanı” burada görev bildirir. “Başkanı” sözcüğü özel ad olmadığı için küçük harfle başlamalı."
 ],
 "P048-T15": [
  "Kulağına küpe olmak yaşadığı olaydan unutmayacağı bir ders almaktır. Bu deyim yeşil simgeyle gösterilmiş."
 ],
 "P051-T01": [
  "Üzgüne yakın anlamlı sözcük mutsuz, yoksulun eş anlamlısı fakir, yararın karşıtı zarardır."
 ],
 "P051-T02": [
  "Alman atlet önündeki ABD’liyi geçip üçüncü olur. Senegal de bir sıra gerileyip üçüncülüğe düştüğünden Alman atlet ikinci sıraya geçer."
 ],
 "P051-T03": [
  "Önce piknik ve börek tanıtılıyor. Çocuk diğer börekleri düşünüyor, ardından servise biniliyor ve öğretmen anlatılıyor. Sıra IV, III, I, II."
 ],
 "P051-T04": [
  "Emre için sessiz, sesli, sesli, sessiz sırası gerekli. “Klas” sözcüğünün ikinci harfi l olduğu için bu sıraya uymuyor."
 ],
 "P051-T05": [
  "Kavşaktan güneye yani aşağıya, sonra batıya yani sola ilerleyince sol alttaki tamirciye ulaşır."
 ],
 "P051-T06": [
  "Kardeşler az imkânla paylaşıp mutlu olabiliyor. Mutluluk sahip olduklarının değerini bilmekle başlıyor."
 ],
 "P051-T07": [
  "Elektronik posta kullanılan yöntemlerden yalnızca biri. Metinde hangisinin en büyük paya sahip olduğu söylenmiyor."
 ],
 "P051-T08": [
  "Şaire göre sözcükler ve uyak yetmez. Şiirde yazanın sevinci, hüznü ve iç dünyası hissedilmelidir."
 ],
 "P051-T09": [
  "Burak 1, Ömer 2 ve Duygu 4. Serra 3’te olmalı ki son üç yerde Ela ve Elif’in arasına Eymen girebilsin. Böylece Eymen 6. olur."
 ],
 "P051-T10": [
  "Kulak kabartmak bir şeyi belli etmeden duymaya çalışmaktır. Dikkatle dinleme anlamı daha çok “kulak kesilmek” deyimine uyar."
 ],
 "P051-T11": [
  "B’de çok kubbeli Bursa Ulu Camii, C’de tek minareli Zağnos Paşa Camii, D’de farklı yükseklikte minareleri olan Üç Şerefeli Camii görülür. A açıkta kalır."
 ],
 "P051-T12": [
  "Görsele göre ilk ihracat 1975’te Mısır’a yapılmış. Seçenekte 1976 denmesi bilgiyi yanlış yapıyor."
 ],
 "P052-T01": [
  "Dizelerde gelmenin amacı söyleniyor. İlk seçenekte ise özrü kabul etmenin koşulu zamanında dilenmesidir."
 ],
 "P052-T02": [
  "Her gecenin sabahı olduğunu bilmek sıkıntıların geçeceğine umutla bakmaktır. Mutlu kişinin bakışına en uygun söz budur."
 ],
 "P052-T03": [
  "“Ağır ağır, sinsice” sözleri alışkanlıkların farkına varmadan yavaş yavaş yerleştiğini gösterir."
 ],
 "P052-T04": [
  "Zamanın kasırgalarında süpürülüp gitmek, yıllar geçtikçe kalıcılığını yitirmek yani zamana yenik düşmektir."
 ],
 "P052-T05": [
  "Yün gerçek bir malzeme, evin yükü sorumluluk, buzul coğrafya terimi, ağrı ise gerçekten hissedilen acıdır."
 ],
 "P052-T06": [
  "Önce hastanede sırasını bekler, ardından yanına bir adam gelir. Üçüncü adımda konuşmaya karar verir. Sıra I, IV, V, II, III."
 ],
 "P052-T07": [
  "Kadınlar birlikte temizlik yapınca işleri kolaylaşıyor. İki elin beraber ses çıkarabilmesi de iş birliğinin gücünü gösterir."
 ],
 "P052-T08": [
  "Ali’nin üç kişilik sınıfına Hasan ve Ayşe birlikte yerleşir. Tek kişilik sınıfta Yiğit olamaz, orada Selim kalır. Fatma’nın yanına Yiğit düşer."
 ],
 "P052-T09": [
  "“Babam”dan sonra virgül, üç davranış açıklanacağı için iki nokta, aralarına virgül ve sona nokta gelir."
 ],
 "P052-T10": [
  "Görsel hem taze hem bayat balığı tarif ediyor. Baş kısmında solungaç, ağız ve gözlere bakarak tazelik anlaşılabilir. 2 ve 3 doğru."
 ],
 "P052-T11": [
  "Liderin bilgili kişilere danışması ve kararları uygulaması anlatılıyor. Liderliğin doğuştan geldiği söylenmiyor."
 ],
 "P052-T12": [
  "Sarı şapka olumlu yanlara bakar. Televizyonun eğlendirmesini ve bilgi vermesini öven kişi bu bakış açısını kullanıyor."
 ],
 "P053-T01": [
  "Küçük davranışlarımız uzaktaki canlıları bile etkileyebilir. Bu yüzden çevreye zarar vermeden, sorumlulukla davranmalıyız."
 ],
 "P053-T02": [
  "Önce Süheyla’nın oturduğu yer, sonra Ayşe’nin ayakta duruşu anlatılır. Üçüncü olarak Ayşe’nin cevap beklediğini okuruz. Sıra 3, 2, 4, 1."
 ],
 "P053-T03": [
  "İnsanlarla sıcak ilişkiler kuran ve benimsenen sanatçının birden yalnızlaşmaya başlaması düşüncenin akışına uymaz."
 ],
 "P053-T04": [
  "Paylaştırma sayıları yazıyla gösterilir. “25’er” yerine “yirmi beşer” yazılmalı."
 ],
 "P053-T05": [
  "“Tanınayım diye” paylaşım yapmanın hedefini bildiriyor. Bu bir amaç cümlesidir."
 ],
 "P053-T06": [
  "Metne göre herkes her konuda iyi olamaz. Ailenin görevi çocuğun kendi yeteneklerini keşfetmesine yardım etmektir."
 ],
 "P053-T07": [
  "Çok sinirlenmek, çok sevinmek ve çok üzülmek duyguları yoğun yaşamanın örnekleridir."
 ],
 "P053-T08": [
  "İki atasözü de çocuklukta edinilen huyların ilerleyen yaşlarda kolay değişmediğini anlatıyor."
 ],
 "P053-T09": [
  "Açıklamalar yol, düş, kan ve atmak sözcüklerini karşılıyor. “Kasmak” ile aynı sesleri taşıyan kas için tanım verilmemiş."
 ],
 "P053-T10": [
  "Albay kısaltmasının sonunda nokta olmalı. Doğru yazım “Alb.” olur."
 ],
 "P053-T11": [
  "3698741 sağ üstten başlayıp U çizer. Zeynep ise sol üstten başlamış. Diğer diziler kare çevresini, G ve Z harflerini izler."
 ],
 "P053-T12": [
  "Çarşamba fark 140 − 80 = 60, cuma da 100 − 40 = 60 kişidir. En büyük fark yalnızca çarşamba görülmez."
 ],
 "P060-T01": [
  "“Koşturuyoruz da” ifadesinde da iki düşünceyi bağlar. Ayrı yazılması doğru. Diğerlerinde “montumu da”, “gel de” ve “okulda” yazılmalı."
 ],
 "P060-T02": [
  "Üçüncü şampuanın açıklamasında saçı yıkayıp kurutunca düzleştiği yazıyor. Böylece ayrıca düzleştirme gerekmez."
 ],
 "P060-T03": [
  "Ağzı açık kalmak şaşırmak, yüzünden kan damlamak sağlıklı görünmek, bir deri bir kemik kalmak zayıflamaktır. Burada silip süpürmek yemekleri bitirmek demek."
 ],
 "P060-T04": [
  "“İstanbul Boğazı” bir yer adıdır. Bu adın iki sözcüğü de büyük harfle başlamalı."
 ],
 "P060-T05": [
  "Yazar zamanın geçtiğini hatıralar sayesinde anladığımızı söylüyor. Yaşadığımız anlardan iz bırakan anılar biriktirmeyi önemsiyor."
 ],
 "P060-T06": [
  "Çocuk görevlerini bitirmeden oyuna gidince içi rahat etmiyor. Sonunda işlerini tamamlamaya dönmesi sorumluluğun önemini gösteriyor."
 ],
 "P060-T07": [
  "Ailenin kökleri geçmişteki atalarını anlatıyor. Burada toprağın içindeki bitki kökünden söz edilmiyor."
 ],
 "P060-T08": [
  "“Neden böyle davranıyor?” sorusunun cevabı “Beni çok sevdiğinden” olur. Bu ilişki III. cümlede."
 ],
 "P060-T09": [
  "“4’üncü” sıra sayısı ekle yazılmış. Nokta örneği olması için “4.” yazılması gerekirdi."
 ],
 "P060-T11": [
  "Kuşlarla sohbet etmek, bulutlarda yürümek ve devlere binmek masallarda görülen olağanüstü olaylardır."
 ],
 "P060-T12": [
  "Güç işleri birlikte yapınca kolaylaştırabiliriz. İki elin ses çıkarması da iş birliğinin yararını anlatır."
 ],
 "P060-T13": [
  "Üst sırada misafir ve konuk, talebe ve öğrenci eş anlamlıdır. Alt sırada beden ve vücut, duru ve berrak eş anlamlıdır."
 ],
 "P060-T14": [
  "İlk olarak pazara gelen Nasreddin Hoca ve çevresindeki çocuklar tanıtılır. Diğer cümleler bu tanıtımdan sonra anlaşılır."
 ],
 "P060-T15": [
  "İlk görselde saatler gerçek biçimlerinden uzaklaşıp eriyor gibi çizilmiş. Seçenekler içinde gerçeği en çok dönüştüren resim budur."
 ],
 "P062-T01": [
  "Tahtadaki kurala göre kişi adları eş sesli örneği sayılmıyor. Kerem ilk cümlede “Demet”i bir kişinin adı olarak kullanmış."
 ],
 "P062-T02": [
  "Metin önce aileyi tanımlıyor, ardından çekirdek ve geniş aileye kimlerin girdiğini açıklıyor. “Aile kime denir?” sorusu bu tanımları kapsar."
 ],
 "P062-T03": [
  "En yüksek sütun 2018’i gösterir. Ancak “nereye” sorusu grafikten yanıtlanamaz çünkü yer adı verilmemiş. Öteki üç bilgi sütunlarla uyuşuyor."
 ],
 "P062-T04": [
  "İlk cümlede “en hayırlısı” karşılaştırma yapıyor. Sağda kahvaltı yiyeceklerine örnekler veriliyor. K ve Ö yolunu izleyince 3. çıkışa ulaşırız."
 ],
 "P062-T05": [
  "Dört katı yukarıdan aşağıya Neriman, Ersin, Nimet ve Nihal diye sıralarız. Nihal birinci katta, ikinci katta ise Nimet oturur."
 ],
 "P062-T06": [
  "“Sen de” sözü başkalarıyla birlikte seni de anlatıyor. Bağlaç olan de doğru biçimde ayrı yazılmış."
 ],
 "P062-T07": [
  "Detay ile ayrıntı, yaşlı ile ihtiyar eş anlamlıdır. Üstte ilk iki, altta ikinci ve dördüncü kutular boyanır."
 ],
 "P062-T08": [
  "Peşinden koşmak hızla gitmek, yarışta koşmak koşuya çıkmak, atları arabaya koşmak bağlamak demektir. Sıra M, K, L."
 ],
 "P062-T09": [
  "Manisa’nın yeni görünüşünü beğendiğini öğreniyoruz. Şehri diğer bütün şehirlerden daha çok sevdiği sonucuna varamayız."
 ],
 "P062-T10": [
  "Parça önce hapşırmayı açıklıyor, ardından göz kapaklarımızın da kaslar yardımıyla kapandığını söylüyor. Bu açıklama gözlerimizi neden kapattığımızı yanıtlıyor."
 ],
 "P062-T11": [
  "Ham madde karıştırılır, renklendirilir, kalıba dökülüp kurutulur, test edilir ve paketlenir. Sıra III, V, IV, I, II."
 ],
 "P062-T12": [
  "Öğrenciler günlüklerinde duygularını, öğrendiklerini ve hayallerini yazıyorlar. İçerik yalnızca dinî bilgiyle sınırlı değil."
 ],
 "P062-T13": [
  "Ağustos ayı, bahçe, Ali ve Hakan verilmiş. Metin ortamı betimliyor, bir olayın gelişimini anlatmıyor."
 ],
 "P062-T14": [
  "TBMM büyük harflerle kurulan bir kısaltmadır. Harflerin arasına nokta konmadan “TBMM’nin” yazılır."
 ],
 "P063-T01": [
  "Hoca fıkralarda kadı, sıradan vatandaş veya bilge kişi olarak geçiyor. Öğretmen rolünden söz edilmiyor."
 ],
 "P063-T02": [
  "Metinde fıkralarda kabalık ve çirkinliklere yer verilmediği özellikle söylenmiş."
 ],
 "P063-T03": [
  "Ali’nin notası müziğe, Mustafa’nın perdesi tiyatroya, Musa’nın üçgeni matematiğe, Kazım’ın golü spora ait birer terimdir."
 ],
 "P063-T04": [
  "Ayla 1, Tuğba 5, Feride 6. Aradaki katlara aşağıdan yukarı Merve, Betül ve Kübra yerleşir. Betül 3. kattadır."
 ],
 "P063-T05": [
  "Din, dil, ırk ve ülke adları büyük harfle başlar. Küçük harfle başladığını söyleyen açıklama yanlış."
 ],
 "P063-T06": [
  "“Sana bu konuda katılıyorum” derken karşımızdaki kişinin düşüncesine hak veririz."
 ],
 "P063-T07": [
  "“İçim içime sığmıyordu” sözü kişinin yolculuğu düşününce yerinde duramayacak kadar heyecanlandığını gösterir."
 ],
 "P063-T08": [
  "Ahmet kim, koyunlarını neyi, her akşam ne zaman sorusunu yanıtlıyor. Nasıl yemlediği belirtilmemiş."
 ],
 "P063-T09": [
  "“Kendini bırakmak” kişinin gevşemesi, kendine özen göstermeyi bırakması demektir. Bu mecazlı bir anlatımdır."
 ],
 "P063-T10": [
  "“Korudaki fidanlar gibi” sözleriyle çocuklar genç ağaçlara benzetilmiş. Fidan ilk resimde."
 ],
 "P063-T11": [
  "Parçada okumaktan zevk alanlar ve almayanlar karşılaştırılmış. Okumanın kelime hazinesini geliştirdiği söylenmemiş."
 ],
 "P063-T12": [
  "Şehirleri sıralamadan önce iki nokta gelir. Liste üç noktayla açık bırakılır. “Gitsin”den sonra virgül ve cümlenin sonuna nokta konur."
 ],
 "P063-T13": [
  "“Güzel mi güzel” sözünde mi anlamı güçlendirir ve ayrı yazılır. Öteki yazımlar “Ahmet mi”, “anladın mı” ve “köpeğimi” olmalı."
 ],
 "P063-T14": [
  "Yüzde 14, okunan kitaplar içinde romanların payıdır. Kaç öğrencinin hiç roman okumadığını buradan bulamayız."
 ],
 "P063-T15": [
  "Avcı oduncuyla karşılaşır, izleri sorar, aslanı gösterme teklifini duyunca korkar ve yalnızca iz aradığını söyler. Sıra IV, II, I, III."
 ],
 "P067-T01": [
  "“İnce ince” aynı sözcüğün tekrarıdır. Az çok, aşağı yukarı ve uzak yakın karşıt anlamlı sözcüklerle kurulmuş."
 ],
 "P067-T02": [
  "Sözlükte önce abdal ve arma gelir. “Ka” ile başlayanlarda n, s’den önce geldiği için üçüncü sözcük kanaattir."
 ],
 "P067-T03": [
  "“Yaptığı iyiliklerde” sözü “neyde?” sorusuna cevap verir. Bulunma eki -de bitişik yazılır. B’deki “Teyze” özel bir lakap olarak düşünülmezse o da küçük yazılmalıdır."
 ],
 "P067-T04": [
  "Dördüncü cümlede fare kızlara geminin battığını haber veriyor. Farenin böyle bir haberi iletmesi hayal ürünüdür."
 ],
 "P067-T05": [
  "Annenin vereceği yanıtı tanıtan “şu cevabı aldım” ifadesinden sonra noktalı virgül yerine iki nokta gelir."
 ],
 "P067-T06": [
  "Köye giderken toprak bir yola girmek gerçek bir durumu anlatıyor. Öteki cümlelerde mecaz veya abartı var."
 ],
 "P067-T07": [
  "Yazar yabancı sözcüklerin günlük hayatımızda yayılmasına dikkat çekerek Türkçeye sahip çıkmamızı istiyor."
 ],
 "P067-T08": [
  "Kafa dinlemek sakin bir ortamda dinlenmektir. Gece gündüz çalışıp çok yorulmak bu anlama uymuyor."
 ],
 "P067-T09": [
  "“Kulak” sözcüğüne -lık eklenince bir araç adı olan kulaklık oluşur. Yeni anlam kazanan bu sözcük türemiştir."
 ],
 "P067-T10": [
  "Şairin özleminden söz edilmiş ama örnek verilmemiş. Bu yüzden örneklendirme eşleştirmesi yanlış."
 ],
 "F001-Q003": [
  "Kısadan uzuna sıralayınca 165 238 oluşur. Basamak değerleri 100 000 + 60 000 + 5 000 + 200 + 30 + 8 olur."
 ],
 "F001-Q004": [
  "Yüzlüğe yuvarlayıp toplayalım. A 8 100, B 5 500 + 3 800 = 9 300, C 9 100, D 8 000 puan alır. En çok puan B’dedir."
 ],
 "F001-Q005": [
  "K yarım turda karşıdaki 8 372’ye gelir. L tam turda yine 1 563’ü gösterir. Toplam 9 935’tir."
 ],
 "F001-Q006": [
  "57 − 12 = 45 kişi var. Öğrenci sayısı 45 − 24 − 6 = 15’tir.",
  "24 × 225 + 15 × 146 = 5 400 + 2 190 = 7 590 TL."
 ],
 "F001-Q007": [
  "Bölen 57, kalan en küçük iki basamaklı tek sayı olan 11’dir. Bölünen 57 × 15 + 11 = 866’dır."
 ],
 "F001-Q008": [
  "Eşit kutulardan yedi parçaya ayrılanın bir parçası en küçüktür. Elif en az sütü içtiği için en çok süt onda kalır."
 ],
 "F001-Q009": [
  "4 tam kare ve 10 yarım kare, 9 boyalı kare eder. 24 − 9 = 15 kare boştur. Fark 15/24 − 9/24 = 6/24’tür."
 ],
 "F001-Q010": [
  "İlk tramvay 12.47’de teleferikte, 13.25’te rıhtımdadır. Aradan 13 + 25 = 38 dakika geçer. 22 dakika bilgisi yanlıştır."
 ],
 "F001-Q011": [
  "28 − 12 = 16 kız var. 16 − 7 = 9 kız çay içmiş. Çay içen erkek sayısı 13 − 9 = 4, limonata içen erkek sayısı 12 − 4 = 8’dir."
 ],
 "F001-Q012": [
  "Katlayınca K ile N, M ile O ve L ile P karşı karşıya gelir. K üstte, M önde olursa P sağda kalır."
 ],
 "F001-Q013": [
  "Askılıkta 2, çerçevenin askısında 1, sandalyede 3 dar açı vardır. Çerçevedeki 4 ve masadaki 2 dik açı da toplam 6 eder."
 ],
 "F001-Q014": [
  "Hastane ile eczane arasındaki 3 parça 900 m ise her parça 300 m’dir. Market ile eczane arasındaki 5 parça 5 × 300 = 1 500 m eder."
 ],
 "F001-Q015": [
  "Üst kenar 55 + 60 + 40 = 155 m’dir. Çevre 2 × (155 + 75 + 30) = 520 m olur. Kapalı turda başlangıca dönüldüğü için 520 ÷ 4 = 130 ağaç yeter."
 ],
 "F001-Q016": [
  "Alttan üste katları sayalım. Birinci yapıda 6 + 4 + 2 = 12, ikincide 15, üçüncüde 10, dördüncüde 13 küp vardır. Üstteki küplerin altındaki gizli küpleri de sayarız."
 ],
 "F001-Q017": [
  "Dikey aynaya en yakın harf yine Z olur. Sağdan sola Z, E, K, Â harflerini ters çevrilmiş görmeliyiz."
 ],
 "F009-Q003": [
  "İlk adım 4, ikinci 7, üçüncü 10 kürdan ister. İlk 6 adımda 4 + 7 + 10 + 13 + 16 + 19 = 69 kürdan kullanılır. 7. adım için 22 daha kullanınca 100 − 91 = 9 kalır."
 ],
 "F009-Q004": [
  "İlk dört günde iki tek ve iki çift gün var. 2 × (1 245 + 1 324) = 2 × 2 569 = 5 138 ürün teslim edilir."
 ],
 "F009-Q005": [
  "İlk sayıda harfler dışındaki rakamların toplamı 20, ikincide 26’dır. İlkinde bir A fazladan olduğu için A = 26 − 20 = 6 olur. 465 836 sayısında 836 − 465 = 371’dir."
 ],
 "F009-Q006": [
  "Kare köşesiyle karşılaştıralım. Sol üst ve sol alt dik, alt orta geniş, kalan üç açı dardır. Sırasıyla 3, 2, 1 buluruz."
 ],
 "F009-Q007": [
  "44 sınıfa 44 × 16 = 704 öğrenci sığar. Kalan 8 öğrenci için bir sınıf daha açılır. 45 × 2 = 90 gözetmen gerekir."
 ],
 "F009-Q008": [
  "Yusuf’un 1 000 + 250 + 150 = 1 400, İkra’nın 800 + 600 + 100 = 1 500 kuruşu var. İkra 50 kuruş verirse ikisinin de 1 450 kuruşu olur."
 ],
 "F009-Q009": [
  "Onluğa yukarı yuvarlamak için a en az 5 olmalıdır. Yüzlüğe aşağı yuvarlanan en büyük son iki basamak 49’dur. 5 + 49 = 54."
 ],
 "F009-Q010": [
  "7/2, yedi yarım yani üç buçuk bütündür. Bu yüzden L’nin bir bütünden küçük olduğu söylenemez."
 ],
 "F009-Q011": [
  "Cihan 130 ÷ 13 × 2 = 20 kg, Lütfü 120 ÷ 8 = 15 kg vermiştir. Kalan kütleleri toplamı 110 + 105 = 215 kg’dır."
 ],
 "F009-Q012": [
  "İbre başlangıçta sekiz eşit aralığın ilkini gösteriyor. 1 + 3 + 2 = 6 aralık eder. Altıncı çizgide D harfi var."
 ],
 "F009-Q013": [
  "L’den M’ye 2 kare sağa ve 2 yukarı, R’ye 2 kare sağa ve 2 aşağı gideriz. LM ile LR eşit olduğu için üçgen ikizkenardır."
 ],
 "F009-Q014": [
  "8 ile 9 karşılıklıdır. Ortak çarpım 8 × 9 = 72’dir. Beşgen 72 ÷ 3 = 24, üçgen 72 ÷ 12 = 6 eder. Toplamları 30’dur."
 ],
 "F009-Q015": [
  "Rabia 100 almış. Yarısı 50’dir. Diğer notların en küçüğü 60 olduğu için 50 en düşük not olurdu."
 ],
 "F009-Q016": [
  "Boncuklar 29 × 7 = 203 mm yer tutar. Aralarda 28, uçlarda 2 boşluk var. 30 cm = 300 mm olduğundan ip 503 mm’dir."
 ],
 "F009-Q017": [
  "Çevre 4 × 18 = 72 cm’dir. Bir kısa ve bir uzun kenar 36 cm eder. Dört eşit paydan biri 9 cm, uzun kenar 27 cm’dir. 27 − 9 = 18 cm."
 ],
 "F009-Q018": [
  "Mavi ve kırmızı şişelerde 25 × 10 + 50 × 15 = 1 000 mL var. 2 000 − 1 000 = 1 000 mL kalır. 1 000 ÷ 25 = 40 sarı şişe gerekir."
 ],
 "F009-Q019": [
  "Ayrı karelerin çevreleri toplamı 4 × (3 + 4 + 5) = 48 cm’dir. Birleşen 3 ve 4 cm’lik kenarlar iki kez sayıldı. 48 − 2 × 7 = 34 cm."
 ],
 "F009-Q020": [
  "Dikey aynada sıra ters döner, 2 ve 5 birbirine dönüşür. İlk sayı 251 olur. Yatay aynada sıra değişmez, 832 sayısı 835 olur. 251 + 835 = 1 086."
 ],
 "F009-Q021": [
  "9 ilaç arasında 8 bekleme süresi vardır. 8 × 6 = 48 saat yani 2 gün geçer. Son ilaç 9 Haziran’da alınır. Bir gün sonra 10 Haziran’dır."
 ],
 "F009-Q022": [
  "Bir kutuda 20 × 30 = 600 g çikolata var. 9 kg = 9 000 g olduğuna göre 9 000 ÷ 600 = 15 kutu gerekir."
 ],
 "F013-Q003": [
  "Çubukları soldan sağa okuyalım. 7 234 + 2 278 = 9 512 eder. Son abaküste sırasıyla 9, 5, 1, 2 boncuk olmalıdır."
 ],
 "F013-Q004": [
  "Turunculardan 200, mavilerden 230 TL çıkarınca fiyatlar sırayla 785, 765, 795 ve 760 TL olur. 795 − 760 = 35 TL."
 ],
 "F013-Q005": [
  "Tek sayılar 1 veya 7, çiftler 0 veya 4 ile biter. M = 1 047, K = 7 401, Y = 1 074, Z = 7 410 olur. 1 047 + 7 401 + 1 074 − 7 410 = 2 112."
 ],
 "F013-Q006": [
  "30 × 5 = 150 kg domates 150 × 15 = 2 250 TL getirir. Fide ve diğer masrafları çıkaralım. 2 250 − 30 × 3 − 750 = 1 410 TL."
 ],
 "F013-Q007": [
  "Her iki satırda da 4 işaret var. Haftada 4 × 100 + 4 × 75 = 700 soru, 4 haftada 4 × 700 = 2 800 soru çözülür."
 ],
 "F013-Q008": [
  "Toplam 225 × 10 = 2 250 fide vardır. 4 bahçeye 562’şer fide dikince 2 250 − 2 248 = 2 fide saksıya kalır."
 ],
 "F013-Q009": [
  "İlk dolapta 3 × 60 = 180, ikincide 4 × 50 = 200 tabak var. 380 ÷ 5 = 76 tabak her rafa sığar."
 ],
 "F013-Q010": [
  "Basit kesirde pay en çok 15 olur. Kare 15 + 4 = 19’dur. Bileşik kesirde pay en az 12 olur. Daire 12 − 2 = 10’dur. 19/10 için bir tam ve onda dokuz boyanır."
 ],
 "F013-Q011": [
  "İki yandaki üçgenleri sayınca 24 turuncu, 20 mavi, 36 yeşil buluruz. 24 ÷ 8 × 5 = 15, 20 ÷ 5 × 3 = 12, 36 ÷ 18 × 7 = 14 olur. Toplam 41 çinidir."
 ],
 "F013-Q012": [
  "18 eş parçanın yarısı 9 parçadır. 7 parça doluysa 9 − 7 = 2 parça, yani 2/18 daha gerekir."
 ],
 "F013-Q013": [
  "1 tam 3/7, 10/7 eder. 10/7, 9/7’den büyük olduğu için bu ikisinin yerini değiştirmeliyiz."
 ],
 "F013-Q014": [
  "Çin’de saat gece 03.00 olabilir. Dört saat geri gidersek gece yarısından bir saat öncesine, yani 23.00’e geliriz."
 ],
 "F013-Q015": [
  "Eşkenar üçgende AC = 7 cm’dir. İkizkenar üçgende AD, ya AC’ye ya da CD’ye eşittir. İki olasılığın toplamı 7 + 8 = 15 cm’dir."
 ],
 "F013-Q016": [
  "Her yılın iki sütununu toplayalım. 150 + 250 = 400, 200 + 250 = 450, 250 + 300 = 550, 150 + 300 = 450 öğrenci buluruz."
 ],
 "F013-Q017": [
  "Üstteki iki yolun birleştiği köprüyle sol alttaki ilk köprüyü kapatırsak geçiş kesilir. Tek köprü yetmez çünkü en üst ve en alt yollar ayrı köprülerden geçer."
 ],
 "F013-Q018": [
  "Küçük karenin bir kenarı 20 ÷ 4 = 5 m olur. Fasulye bölümü 10 m uzunluğunda ve 5 m genişliğindedir. Çevresi 2 × 15 = 30 m’dir."
 ],
 "F013-Q019": [
  "Ortadaki 4 × 4 = 16 kareyi 32 üçgen kaplar. Dıştaki dört çıkıntı ikişer üçgenle kaplanır. Toplam 40 mozaik için 40 × (45 + 8) = 2 120 TL ödenir."
 ],
 "F013-Q020": [
  "Çubuğun yarısı 126 cm’dir. Uzun parça 126 ÷ 2 = 63 cm, kısa parça 126 ÷ 3 = 42 cm olur. (63 + 42 + 42) ÷ 7 = 21 cm’dir. 252 ÷ 21 = 12 katıdır."
 ],
 "F013-Q021": [
  "3 bardakta 2 000 − 1 625 = 375 mL ayran içilir. Bir bardak 125 mL, iki bardak 250 mL eder. 2 000 ÷ 250 = 8 kişi içebilir."
 ],
 "F013-Q022": [
  "Ağırlıklar toplamı 1 000 + 500 + 250 + 100 = 1 850 g’dır. Çanta tarafı aşağıda olduğu için çanta 1 850 gramdan ağırdır."
 ],
 "F016-Q003": [
  "En küçük sayı için başa 1, sonra 0, 2, 3 ve 4 yazalım. Kullanılmamış en küçük çift rakam 6’dır. 102 346 için 1 + 0 + 2 + 3 + 4 + 6 = 16 boncuk gerekir."
 ],
 "F016-Q004": [
  "Her vagonda sayı 11 artıyor. Dördüncü vagonda 69 + 11 = 80, altıncı vagonda 91 + 11 = 102 yazar."
 ],
 "F016-Q005": [
  "6’ların değeri 600 000 + 60 = 600 060, 8’lerin değeri 800 + 8 = 808’dir. 600 060 − 808 = 599 252."
 ],
 "F016-Q006": [
  "Birlerde 6 + 4 = 10 olduğundan K = 6’dır. Onlardan gelen eldeyle M + 4 + 1 = 10, yani M = 5 olur. Binlerde 4 + 2 + 1 = 7 olduğundan Y = 2’dir. Toplam 13’tür."
 ],
 "F016-Q007": [
  "Tek rakamı başta, ikinci, üçüncü veya son parçada bırakalım. En büyük toplam son rakamı ayırınca çıkar. 731 + 906 + 438 + 5 = 2 080."
 ],
 "F016-Q008": [
  "İndirimli biletlerden 260 × 10 = 2 600 TL, tam biletlerden 320 × 20 = 6 400 TL gelir. Toplam 9 000 TL’dir."
 ],
 "F016-Q009": [
  "İkinci sayı 3 323 × 2 = 6 646’dır. Toplam 3 323 + 6 646 = 9 969 eder."
 ],
 "F016-Q010": [
  "Üç sırada beşer kutu var. 3 × 5 = 15 kutuda 15 × 640 = 9 600 toplu iğne olur."
 ],
 "F016-Q011": [
  "1 860 ÷ 5 = 372 olduğundan üçgen 2’dir. 372 × 2 = 744 ve 372 × 52 = 19 344 olduğundan kare ve yıldız 4’tür. 2 + 4 + 4 = 10."
 ],
 "F016-Q012": [
  "İlk iki basamağı bölenle karşılaştıralım. Yalnız 53, 54’ten küçük kalır. Bu yüzden 532 ÷ 54 işleminin bölümü tek basamaklıdır."
 ],
 "F016-Q013": [
  "Küpü katlarken Ğ’yi ön yüz yapalım. S üstte, A solda, I altta kalır. Karşılıklı olan S ve I ortak kenar paylaşmaz."
 ],
 "F016-Q014": [
  "Dikey aynada en yakındaki Z yine çizgiye en yakın kalır. Z ve G’nin yönleri ters döner, O ile A aynı görünür."
 ],
 "F016-Q015": [
  "İlk dikdörtgenin çevresi 2 × (6 + 2) = 16 birimdir. D’de 2 × (2 + 5) = 14 birim çıkar. Diğerlerinde kenar toplamı yine 8’dir."
 ],
 "F016-Q016": [
  "B marka için iki ilin sayılarını toplayalım. 2 314 + 1 985 = 4 299 araç satılmıştır."
 ],
 "F016-Q017": [
  "İlk çubukta 10 parçanın 8’i mavi. 4 mavi parça çıkarılınca 4 kalır. 8/10 − 4/10 = 4/10."
 ],
 "F016-Q018": [
  "Yedi ders arasında altı teneffüs var. 7 × 30 + 6 × 10 = 270 dakika, yani 4 saat 30 dakika geçer. 08.15’e eklersek 12.45 olur."
 ],
 "F016-Q019": [
  "İki yarım kareyi birleştirip bir tam kare sayalım. Üstten alta sıralarda 5, 7, 7 ve 5 birimkare vardır. Toplam 24 birimkaredir."
 ],
 "F016-Q020": [
  "İki sırada yedişer kare var. Üstte 4, altta 2 kare mavi. 14 eş parçanın 6’sı boyalı olduğundan kesir 6/14’tür."
 ],
 "F016-Q021": [
  "İlk açıda eğik kol, dikeyden 3 kare yana ve 2 kare yukarı gider. C’de 2 kare yana ve 3 kare yukarı gider. Dikey kola daha yakın olduğu için açı daha küçüktür."
 ],
 "F016-Q022": [
  "İlk yapıda 3 katlı sütun ve 6 tek küp, ikincide 4 katlı sütun ve 7 tek küp var. Basamaklarda 12 + 6 + 3 = 21 küp bulunur. 9 + 11 + 21 = 41."
 ],
 "F027-Q003": [
  "Soldan sağa turuncu, yeşil, kırmızı, mavi ve sarı balon sayılarını yazalım. 1, 2, 3, 3, 4 ile oluşan 12 334 sayısı on iki bin üç yüz otuz dört okunur."
 ],
 "F027-Q004": [
  "İlk terimden sekizinciye 7 adım vardır. 34 + 7 × 6 = 76 olur. Bir kez daha 6 ekleyince 82 bulunur."
 ],
 "F027-Q005": [
  "Rakamları büyükten küçüğe dizersek 5 320 olur. Üç basamaklı en küçük sayı için başa 2, sonra 0 ve 3 yazarız. 5 320 − 203 = 5 117."
 ],
 "F027-Q006": [
  "Hazirandaki pembe sütunlarda komedi 40, aksiyon 20 filmdir. En yüksek sütun komediye ait olduğu için aksiyon bilgisi yanlıştır."
 ],
 "F027-Q007": [
  "Üstte 456 ve 185, sırasıyla 460 ve 190’a yuvarlanır. Altta 324 ve 612, 320 ve 610 olur. Renkler üstte kahverengi ve turuncu, altta gri ve mavidir."
 ],
 "F027-Q008": [
  "Kırmızıda 135 − 67 = 68, sarıda 135 − 83 = 52 eksiktir. 68 + 52 = 120."
 ],
 "F027-Q009": [
  "Gerçek fark 946 − 273 = 673’tür. Onluğa yuvarlarsak 950 − 270 = 680 olur. Aradaki fark 680 − 673 = 7’dir."
 ],
 "F027-Q010": [
  "8 ile çarpınca sonu 6 olan 72 ve 77’yi düşünelim. 77 × 8 = 616 olduğundan uymaz. 72 × 8 = 576, 72 × 5 = 360 ve 72 × 58 = 4 176. Rakamların çarpımı 2 × 7 × 6 × 1 = 84."
 ],
 "F027-Q011": [
  "Kolileri sayalım. 1 800 ÷ 18 = 100, 720 ÷ 6 = 120, 300 ÷ 5 = 60 olur. Toplam 280 koli için 280 ÷ 40 = 7 sefer gerekir."
 ],
 "F027-Q012": [
  "10 muzun beşte biri 10 ÷ 5 = 2 muz eder. Resimde 3 muz tarandığı için gösterim yanlıştır."
 ],
 "F027-Q013": [
  "Paydalar aynı kalır. 15 − 9 = 6 olduğundan A = 9, B = 27’dir. 27 ÷ 9 + 9 × 27 = 3 + 243 = 246."
 ],
 "F027-Q014": [
  "Bahçenin çevresi 4 × 180 = 720 adımdır. Tam turda ilk ağaca döneriz. 720 ÷ 15 = 48 ağaç vardır."
 ],
 "F027-Q015": [
  "Şişelere 76 × 750 = 57 000 mL yani 57 L sirke dolmuştur. Dökülen miktar 65 − 57 = 8 L’dir."
 ],
 "F027-Q016": [
  "19.30’da yelkovan 6’da, akrep 7 ile 8’in ortasındadır. Aralarındaki açı dardır. Verilen şehirlerde dar açı yoktur."
 ],
 "F027-Q017": [
  "Mavi ve sarı kabloların toplamı 3 462 + 3 257 = 6 719 cm’dir. Diğer üç toplam 7 073, 7 004 ve 7 358 cm’dir."
 ],
 "F030-Q003": [
  "İlk anahtar 3 kilidi açmazsa dördüncüye aittir. Kalanlarda da son kilidi denemeden biliriz. 3 + 2 + 1 = 6 deneme yeter."
 ],
 "F030-Q004": [
  "6 + 7 = 13 işleminden 1 elde gelir. Yüzlerde 4 olabilmesi için 3 + A + 1 en az 10 olmalı. A’nın değerleri 6, 7, 8, 9’dur. Toplamları 30’dur."
 ],
 "F030-Q005": [
  "İlk çarpım 14 × 9 = 126’dır. Yeni çarpım (14 − 4) × (9 + 6) = 150 olur. Sonuç 150 − 126 = 24 artar."
 ],
 "F030-Q006": [
  "Üç katta dokuzar küp vardır. Küpün 8 köşesinden birer küp çıkarırsak 3 × 9 − 8 = 19 küp kalır."
 ],
 "F030-Q007": [
  "Altı bin yedi yüz sekiz, 6 708 diye yazılır. Onlar çubuğu boş kalır. 6 + 7 + 0 + 8 = 21 boncuk kullanılır."
 ],
 "F030-Q008": [
  "İlk çuval 3 680 + 1 408 = 5 088 g, ikinci 2 764 − 1 408 = 1 356 g olur. Üçüncü 1 408 g kalır. En ağırla en hafif arasındaki fark 5 088 − 1 356 = 3 732 g’dır."
 ],
 "F030-Q009": [
  "Binler bölüklerini sıralarsak 932 < 946 < 947 < 988 olur. Sırasıyla Keçiören, Şahinbey, Çankaya ve Esenyurt gelir."
 ],
 "F030-Q010": [
  "Dokuzar ekleyerek devam edelim. 79, 88, 97, 106, 115, 124, 133, 142 olur. 133 örüntüde bulunduğu için C yanlıştır."
 ],
 "F030-Q011": [
  "648 + 49 = 697’dir. Bir küçüğü 696’da iki tane 6 var. Rakamları farklı en büyük uygun sayı 695’tir. 6 + 9 + 5 = 20."
 ],
 "F030-Q012": [
  "8 × 50 = 400 TL, 7 × 20 = 140 TL, 5 × 10 = 50 TL eder. Toplam 400 + 140 + 50 = 590 TL’dir."
 ],
 "F030-Q013": [
  "Küçük karenin kenarı 20 ÷ 4 = 5 cm’dir. Büyük karenin kenarı 5 × 5 = 25 cm olur. Turuncu kısmın yüksekliği 25 − 5 = 20 cm, çevresi 2 × (25 + 20) = 90 cm’dir."
 ],
 "F030-Q014": [
  "Sarı kareleri satır satır sayalım. 3 + 3 + 3 + 4 + 2 + 1 = 16 kare var. Yarısı 8 karedir. D’de 2 + 3 + 3 = 8 kare boyalıdır."
 ],
 "F030-Q015": [
  "Çetelede sırayla 13, 8, 6 ve 9 içecek var. Ücretleri 13 × 10 = 130, 8 × 20 = 160, 6 × 20 = 120 ve 9 × 10 = 90 TL’dir."
 ],
 "F030-Q016": [
  "Harfler aynı sütunda kalıp baş aşağı döner. Çizgiye Y bir, K iki, M üç aralık uzakta olmalıdır. K ile Y arasındaki yatay boşluk da korunur."
 ],
 "F030-Q017": [
  "4 m = 400 cm’dir. Kesilen 7 parça 7 × 45 = 315 cm eder. 400 − 315 = 85 cm kalır."
 ],
 "F030-Q018": [
  "22 Temmuz ile 1 Temmuz arasında 21 gün, yani tam 3 hafta vardır. Üç hafta geri gidince yine pazartesi olur."
 ],
 "F030-Q019": [
  "E’nin soldaki iki dış köşesi dik açıdır. Sağdaki üç kolun uçlarında da ikişer dik açı var. 2 + 3 × 2 = 8."
 ],
 "F030-Q020": [
  "6 tam 1/5 yerine 5 tam 6/5 yazabiliriz. 2 tam 3/5 çıkarırsak 3 tam 3/5 litre çorba kalır."
 ],
 "F030-Q021": [
  "Helvaya 10 ÷ 5 × 2 = 4 kg gider. Kalan 6 kg’ın 6 ÷ 3 × 2 = 4 kg’ı kurabiyeye gider. Geriye 2 kg kalır."
 ],
 "F030-Q022": [
  "256 ÷ 8 = 32 eder. 65’ten 32 kalması için 65 − 32 = 33 çıkarmalıyız."
 ],
 "F031-Q003": [
  "Aynı miktardaki harçlık en çok parçaya ayrılınca bir parça en küçük olur. Harun 12 parçadan birini harcamıştır."
 ],
 "F031-Q004": [
  "Eklenen hikâye sayısı 120 ÷ 8 × 3 = 45, roman sayısı 150 ÷ 5 × 2 = 60’tır. 120 + 150 + 45 + 60 = 375 kitap olur."
 ],
 "F031-Q005": [
  "Ece günde 120 + 15 = 135 dakika, Zeynep 135 − 30 = 105 dakika çalışır. 7 × (135 + 105) = 1 680 dakika."
 ],
 "F031-Q006": [
  "Her sütunda kişi sayısıyla sayfa sayısını çarpalım. 3 × 25 + 4 × 20 + 5 × 15 + 6 × 25 = 75 + 80 + 75 + 150 = 380 sayfa."
 ],
 "F031-Q007": [
  "Karenin çevresi 4 × 10 = 40 m’dir. Dikdörtgenin kısa ve uzun kenarının toplamı 40 ÷ 2 = 20 m’dir. Uzun kenar 20 − 6 = 14 m olur."
 ],
 "F031-Q008": [
  "Yatay aynada harf sırası aynı kalır. O ve K değişmez, U baş aşağı döner ve açıklığı alta bakar."
 ],
 "F031-Q009": [
  "Sağdaki dört ışından herhangi ikisi dar açı oluşturur. A ile 3, B ile 2, C ile 1 yeni açı sayarız. 3 + 2 + 1 = 6."
 ],
 "F031-Q010": [
  "3 100 mm = 310 cm’dir. Alp’in alabileceği en kısa parça 160 cm’dir. Ayşe’ye en çok 310 − 160 = 150 cm yani 15 dm kalır."
 ],
 "F031-Q011": [
  "Dairelerde 4 × 4 = 16 ve 7 × 7 = 49 bulunur. Karelerde 100 ile çarparız. Üçgende 1 600 + 4 900 = 6 500 olur."
 ],
 "F031-Q012": [
  "Binler bölüğü için ikinci sütunu kullanırız. 852 ile rakam tekrarı yapmayan en büyük uygun son bölüm 731, 138 ile en küçüğü 652’dir. 852 731 − 138 652 = 714 079."
 ],
 "F031-Q013": [
  "1’den 9’a toplam 45’tir. Her satır ve sütun 15 eder. İlk satırda boş iki yere 5 ve 1, ilk sütunda 2 ve 4 kalır.",
  "Ortadaki sütunda 3’e 5 ve 7 eklenir. Böylece A = 7, C = 2, B = 4 olur. 7 × 4 ÷ 2 = 14."
 ],
 "F031-Q014": [
  "Sarıların en büyüğü 4 538 onluğa yuvarlanınca 4 540, mavilerin en küçüğü 3 096 yüzlüğe yuvarlanınca 3 100 olur. 4 540 − 3 100 = 1 440."
 ],
 "F031-Q015": [
  "İlk dizide 14’ten sonra 19, 24, 29 gelir. İkincide 20’den sonra 29 gelir. Üçüncüde 37’den sonra 33, 29 gelir. Ortak sayı 29’dur."
 ],
 "F031-Q016": [
  "Yüz binler 8, binler 1, onlar 6 olur. En büyük sayı için on binlere 9, yüzlere 7 yazalım. 8 + 9 + 1 = 18 olduğundan birler 18 − 7 − 6 = 5 olur. Sayı 891 765’tir."
 ],
 "F031-Q017": [
  "12 ve 6 parça için 11 + 5 = 16 kesim yapılır. Ücret 16 × 25 = 400 TL’dir. 4 ahşap ve 2 demir grubundan 4 × 150 + 2 × 125 = 850 TL gelir. Kazanç 450 TL’dir."
 ],
 "F043-Q003": [
  "Kalemler 72 × 8 = 576 TL, silgiler 45 × 6 = 270 TL, defterler 12 × 17 = 204 TL tutar. Toplam 1 050 TL’dir."
 ],
 "F043-Q004": [
  "6 984 − 3 215 = 3 769. Soru işareti bu sayıdan küçük olmalı. En büyük uygun sayı 3 768’dir."
 ],
 "F043-Q005": [
  "256 ÷ 2 = 128, 128 ÷ 2 = 64 olur. Her adımda sayı yarıya inerek 32 ve 16 diye devam eder."
 ],
 "F043-Q006": [
  "T harfinin tam ortasından geçen dikey BF çizgisi boyunca katlarsak sağ ve sol yarılar üst üste gelir."
 ],
 "F043-Q007": [
  "En küçük dört basamaklı, rakamları farklı tek sayı 1 023’tür. Verilen sayıyı bulmak için 1 023 − 325 = 698 işlemini yaparız."
 ],
 "F043-Q008": [
  "Büyük küpte 3 × 3 × 3 = 27 küçük küp bulunur. İlk yapıda altta 6, üstte 2 küp vardır. 27 − 8 = 19 küp gerekir."
 ],
 "F043-Q009": [
  "İlk dört günde 55 + 87 + 101 + 65 = 308 poğaça satılmış. Cuma 354 − 308 = 46 satılmış. En az ve en çok satışın toplamı 46 + 101 = 147’dir."
 ],
 "F043-Q010": [
  "5 600 ÷ 80 = 70’tir. 70 ve 80’e yuvarlanan en küçük sayılar 65 ile 75’tir. En küçük çarpım 65 × 75 = 4 875 olur."
 ],
 "F043-Q011": [
  "235 + 452 + 545 = 1 232 mesajdır. Bu sayıda 1 binlik, 2 yüzlük, 3 onluk ve 2 birlik vardır."
 ],
 "F043-Q012": [
  "Birlerden onluk alınca 10 − 6 = 4, yani yıldız 0’dır. Onlarda 7 − 6 = 1, yüzlerde 1 − 1 = 0 olur. Şekillerin toplamı 0 + 1 + 1 = 2."
 ],
 "F043-Q013": [
  "7 × 7 = 49 kutu var. Boyalı kutuları satır satır sayarsak 2 + 3 + 4 + 4 + 2 = 15 eder. Boyalı bölüm 15/49’dur."
 ],
 "F043-Q014": [
  "Çıkan kesri sonuca ekleyelim. 20/37 + 14/37 = 34/37 olur. Pay ile payda toplamı 34 + 37 = 71 olabilir."
 ],
 "F043-Q015": [
  "8 900’e yuvarlanan en büyük sayı 8 949’dur. 8 950 artık 9 000’e yuvarlanır. 8 + 9 + 4 + 9 = 30 boncuk gerekir."
 ],
 "F043-Q016": [
  "Dört yüzücünün sürelerindeki dakikalar toplamı 8’dir. 23 + 28 + 33 + 16 = 100 saniye, yani 1 dakika 40 saniye daha eklersek 9 dakika 40 saniye olur."
 ],
 "F043-Q017": [
  "Yıllık artışlar sırasıyla 50, 60, 120 ve 10 bin metrekaredir. En büyük artış 460 − 340 = 120 ile 2007–2008 arasındadır."
 ],
 "F043-Q018": [
  "3 × 15 = 45 öğrenci vardır. İkişer kap yemek 90 kap eder. 45 ÷ 3 = 15 öğrenci tatlı, kalan 30 öğrenci elma alır."
 ],
 "F043-Q019": [
  "İçteki eşkenar üçgenin kenarı 12 − 2 − 2 = 8 cm’dir. Sınırı dolaşırsak 12 + 12 + 2 + 8 + 8 + 2 = 44 cm buluruz."
 ],
 "F043-Q020": [
  "15 ördek varsa 15 + 13 = 28 koyun, 28 − 25 = 3 inek, 3 + 45 = 48 tavuk vardır. 15 + 28 + 3 + 48 = 94."
 ],
 "F043-Q021": [
  "20 000 + 7 000 = 27 000 ve 200 + 80 + 9 = 289 eder. 27 289 sayısı yirmi yedi bin iki yüz seksen dokuz okunur."
 ],
 "F043-Q022": [
  "A’dan B’ye yatay gidip B’den E’ye dikey çıkınca kare köşesi gibi bir açı oluşur. ABE açısı 90 derecedir."
 ],
 "F050-Q003": [
  "Üç bank ve bir lamba dört yer kaplar. Lambalar 4, 8, 12 diye gider. 64 = 4 × 16 olduğu için 64. yerde lamba vardır."
 ],
 "F050-Q004": [
  "7 245 ve 7 216 en yakın yüzlüğe 7 200 diye yuvarlanır. Bunlar ayna ile yataktır. Diğer ikisi 7 300 olur."
 ],
 "F050-Q005": [
  "Aslı 70 + 450 = 520, Mustafa 55 + 520 = 575, Hasan 50, Sevgi 45 + 250 + 50 = 345 adım atar. Toplam 1 490 adımdır."
 ],
 "F050-Q006": [
  "Kırmızı kapılardan geçemeyiz. Önce 534’ten yukarı, 375’ten aşağı gideriz. 732’den sağa, 483’ten yukarı çıkarız. 534 + 375 + 732 + 483 = 2 124."
 ],
 "F050-Q007": [
  "95 + 25 + 40 + 75 = 235 dakika, yani 3 saat 55 dakika geçer. 16.30’a eklersek 20.25 olur."
 ],
 "F050-Q008": [
  "Mavi kumaş 120 ÷ 5 × 3 = 72 cm, kırmızı kumaş 72 ÷ 4 × 3 = 54 cm’dir. Toplam 120 + 72 + 54 = 246 cm olur."
 ],
 "F050-Q009": [
  "K’de yıldız ile beşgen, L’de daire ile üçgen, M’de yıldız ile beşgen karşı karşıyadır. K’de ayrıca daire ile üçgen de karşılıklıdır. Bu yüzden K 1’e, L 3’e, M 2’ye uyar."
 ],
 "F050-Q010": [
  "Tam biletlerden 180 × 32 = 5 760 TL gelir. Öğrenci sayısı (7 560 − 5 760) ÷ 120 = 15’tir. 32 + 15 + 3 = 50 koltuk vardır."
 ],
 "F050-Q011": [
  "İlk bölüm 4 × 45 = 180 cm, ikinci bölüm 180 ÷ 9 × 2 = 40 cm’dir. Ayaklarla birlikte 180 + 40 + 15 = 235 cm, yani 2 m 35 cm olur."
 ],
 "F050-Q012": [
  "1 litre için 750 mL’ye 250 mL daha eklenir. Bu miktar 750’nin üçte biridir ve 48 ÷ 3 = 16 TL tutar. Bir litre 48 + 16 = 64 TL eder."
 ],
 "F050-Q013": [
  "1 kg = 1 000 g, 1 g = 1 000 mg’dır. Un 2 125 g, şeker 1 035 g, kabartma tozu 3 075 mg ve vanilya 1 005 mg olur."
 ],
 "F050-Q014": [
  "K’de 6 × 300 + 6 × 650 = 5 700 TL ödenir. L’de 6 200, M’de 6 300, N’de 6 000 TL ödenir. En düşük tutar K’dedir."
 ],
 "F050-Q015": [
  "Sinem 10 gül alırsa Arzu 10 + 15 = 25, Çiğdem 25 + 10 = 35, Hakan 35 − 15 = 20 gül alır. C’de sütunlar bu sıradadır."
 ],
 "F050-Q016": [
  "Yarım kareleri ikişer birleştirelim. İlk şekilde gövde 30, üst kısım 9 birimkaredir. İkinci şekil 38, üçüncü 37 birimkaredir. 37 < 38 < 39 olduğundan sıra 3, 2, 1’dir."
 ],
 "F050-Q017": [
  "Erzincan’da iki basamakta da 2 vardır. Eskişehir’de 600 − 6 = 594’tür. Gümüşhane’de 1 + 4 + 4 < 5 + 4 + 4 olur. Düzce’de 1 + 3 + 1 = 5 en küçük toplamdır."
 ],
 "F051-Q003": [
  "Yüzler basamağındaki rakamlar sırasıyla 8, 1, 6 ve 1’dir. En büyük basamak değeri 800 ile haziran ayındadır."
 ],
 "F051-Q004": [
  "Yolun üçte ikisi gidilince üçte biri kalır. 42 ÷ 3 = 14 km, yani 14 000 m kalmıştır."
 ],
 "F051-Q005": [
  "Nevşehir’in nüfusu 308 003, yani üç yüz sekiz bin üçtür. A’daki üç yüz sekiz bin yüz üç ise 308 103’tür."
 ],
 "F051-Q006": [
  "Kira 752 + 270 = 1 022 TL, fatura 1 022 + 468 = 1 490 TL’dir. Market ve taksit için yalnız toplam verildiğinden market payı bilinemez."
 ],
 "F051-Q007": [
  "Sarı kutu 360 − 175 = 185, pembe kutu 248 + 127 = 375 fındık içerir. Yeşil kutuda 360 + 375 = 735 fındık olur."
 ],
 "F051-Q008": [
  "Hayvanların yerine üstlerindeki rakamları yazalım. İlk sıra 7 835, ikinci sıra 3 583 olur. 7 835 − 3 583 = 4 252."
 ],
 "F051-Q009": [
  "Katlayınca iki yarısı çakışan görselleri sayalım. Top, uğur böceği, arı, kulaklık, vazo, kelebek ve çanta ile toplam 7 tane buluruz."
 ],
 "F051-Q010": [
  "İlk sayı 154’tür. Yüzler ile birler yer değiştirince 451 olur. Toplamları 154 + 451 = 605’tir. 605 × 15 = 9 075."
 ],
 "F051-Q011": [
  "Radyo dikdörtgen biçimindedir. Karşılıklı kenarları eşittir ama uzun kenarı kısa kenarından büyüktür. Dört kenarı eşit değildir."
 ],
 "F051-Q012": [
  "19.30’dan 22.30’a 180 dakika vardır. Başlangıç öncesindeki reklam bu süreye girmez. 420 saniye = 7 dakika olduğundan 180 − 25 − 7 = 148 dakika şarkı söylenir."
 ],
 "F051-Q013": [
  "Birim kesirlerde payda büyüdükçe parça küçülür. 1/K daha küçükse K daha büyük olmalı. 6 > 4 olduğundan 1/6 < 1/4 olur."
 ],
 "F051-Q014": [
  "12 küçük kutu 3 L, 4 yarım litrelik kutu 2 L, 8 tane 750 mL’lik kutu 6 L, son 3 kutu 3 L eder. Toplam 14 L’dir."
 ],
 "F051-Q015": [
  "İkinci tartıdan birinciyi çıkarınca bebek 986 − 754 = 232 g olur. Top 986 − 475 = 511 g’dır. İkisi 232 + 511 = 743 g eder."
 ],
 "F051-Q016": [
  "Bir resim 6 malzemeyse 30 ÷ 6 = 5 çanta, 48 ÷ 6 = 8 kalem, 60 ÷ 6 = 10 silgi ve 18 ÷ 6 = 3 kalemlik resmi gerekir."
 ],
 "F051-Q017": [
  "Kilogramları 1 000 ile çarpıp gramları ekleyelim. Sırayla 5 076, 3 005, 6 145, 4 062 ve 8 254 gram buluruz."
 ],
 "F053-Q003": [
  "999 999’un rakamları toplamı 54, 98 765’in rakamları toplamı 35’tir. (54 + 35) × (54 − 35) = 89 × 19 = 1 691."
 ],
 "F053-Q004": [
  "Üstteki ikiliyle alttaki ikiliyi ayrı ayrı çarpıp toplarız. 6 × 7 + 5 × 4 = 62 olur. Son karede 74 − 9 × 2 = 56, dolayısıyla A = 56 ÷ 7 = 8’dir."
 ],
 "F053-Q005": [
  "Kırmızının A’ya uzaklığı 1 996 − 1 186 = 810 m’dir. Mavinin B’ye uzaklığı 1 996 − 1 125 = 871 m’dir. Kırmızı solda, mavi sağda kalır."
 ],
 "F053-Q006": [
  "Aralarındaki fark 2 900 − 900 = 2 000’dir. Her adımda fark 200 azalır. 10 adım sonra 900 + 1 000 = 1 900’de buluşurlar."
 ],
 "F053-Q007": [
  "Tur 4 × 70 = 280 m’dir. L turu 280 ÷ 14 = 20 dakikada bitirir. K bu sürede 20 × 18 = 360 m gider. Bir turdan sonra 80 m daha gidince B’yi 10 m geçer."
 ],
 "F053-Q008": [
  "A’dan büyükten küçüğe 5, 4, 3 seçilir. B’den küçükten büyüğe 6 ve 7 seçilir. 543 × 67 = 32 580 + 3 801 = 36 381."
 ],
 "F053-Q009": [
  "Haftanın müşteri sayısı 14 + 10 + 12 + 4 + 8 = 48’dir. 48 × 60 = 2 880 TL harcanmıştır."
 ],
 "F053-Q010": [
  "5 000 mL = 5 L ve 2 000 mL = 2 L’dir. 4 + 2 = 6 L süt, 5 + 3 = 8 L yağ vardır. Toplam 14 L."
 ],
 "F053-Q011": [
  "Önce içteki kare için 5’i dört kez toplayıp 20 buluruz. Dıştaki üçgen için 20 + 20 + 20 = 60 olur."
 ],
 "F053-Q012": [
  "4 × 8 = 32 küçük kare var. Bunlarla yapılabilecek bir sonraki tam kare 6 × 6 = 36 parçalıdır. 36 − 32 = 4 parça eklenir."
 ],
 "F053-Q013": [
  "Her sayının altına onu kalansız bölen rakamlar boyanmıştır. 18’i 1, 2, 3, 6 ve 9 kalansız böler."
 ],
 "F053-Q014": [
  "Paydalar aynı olduğu için 3 < A < 14 olmalıdır. A bir rakam olduğundan 4, 5, 6, 7, 8, 9 olabilir. Toplam 6 rakam vardır."
 ],
 "F053-Q015": [
  "Yarım yol 512 km’dir. Kamyon 512 ÷ 64 = 8 saatte gelir. Otomobilin 8 − 3 = 5 saati vardır.",
  "Yol 512 ÷ 128 = 4 saat sürer. Kalan 60 dakika iki molaya bölünür. Her mola 30 dakikadır."
 ],
 "F053-Q016": [
  "5 624 ÷ 4 = 1 406 TL düşer. Yüzlerde 4, onlarda 0 var. Çarpımları 4 × 0 = 0’dır."
 ],
 "F053-Q017": [
  "124 344’ten a = 1, c = 4, e = 4 bulunur. 601 017’den l = 0, n = 0, r = 7 olur. Böylece alcner, 104 047 yani yüz dört bin kırk yedidir."
 ],
 "F053-Q018": [
  "Y = 1 olursa sol taraf 4 + 1 = 5’tir. Z = 6 olursa sağ taraf 24 ÷ 6 = 4’tür. 5 ile 4 eşit değildir."
 ],
 "F053-Q019": [
  "En küçük sayı 19, 21, 23 kartlarıyla 192 123’tür. En büyük sayı 47, 30, 23 kartlarıyla 473 023’tür. İstenen rakamlar 3 + 3 = 6 eder."
 ],
 "F053-Q020": [
  "İlk çarkta karşılıklı sayıların çarpımı 12’dir. A × 4 = 12 ise A = 3’tür. İkincide karşılıklı sayıların toplamı 13’tür. B + 7 = 13 ise B = 6’dır. 6 ÷ 3 = 2."
 ],
 "F053-Q021": [
  "ABC = 24 × 11 + 19 = 283 olur. AC sayısı 23’tür. 283 ÷ 23 işleminde bölüm 12, kalan 7’dir. K + L = 19."
 ],
 "F053-Q022": [
  "İlk kutu (5 + 2) × (5 − 2) = 21, ikinci kutu (6 + 1) × (6 − 1) = 35 eder. Toplam 21 + 35 = 56’dır."
 ],
 "F055-Q003": [
  "Binler bölüğü 362, birler bölüğü 158 olduğundan 362 158 yazılır. Üç yüz altmış iki bin yüz elli sekiz diye okunur."
 ],
 "F055-Q004": [
  "B en fazla 6 olabilir. İlk iki rakam eşit olunca A en az 4 olmalıdır. 65 474 > 65 473 olduğundan 4 yeter. 4 + 6 = 10."
 ],
 "F055-Q005": [
  "Her adımda bir mavi ve bir mor misket eklenir. 7. adımda 7 mavi, 7 mor olmak üzere 14 misket vardır."
 ],
 "F055-Q006": [
  "Sol taraf 96 ÷ 3 = 32, sağ taraf 18 + 20 = 38’dir. Küçük olan sol tarafa 38 − 32 = 6 eklersek eşitlik sağlanır."
 ],
 "F055-Q007": [
  "Rakamları farklı en büyük dört basamaklı sayı 9 876’dır. 9 876 − 413 = 9 463 kalır."
 ],
 "F055-Q008": [
  "En büyük sayı 6 520, en küçük sayı 2 056’dır. Yüzlüğe yuvarlayınca 6 500 + 2 100 = 8 600 olur."
 ],
 "F055-Q009": [
  "Çarpanların grupları değişse de sayılar aynı kalır. Mavi üçgen 25, pembe üçgen 102 olur. 25 × 102 = 2 550."
 ],
 "F055-Q010": [
  "İlk iki gün 1 119 + 1 219 = 2 338 gömlek üretilir. Üçüncü günle birlikte 2 338 + 1 599 = 3 937 gömlek olur."
 ],
 "F055-Q011": [
  "Birler için 9 + 1 = 10, onlar için 2 + 8 + 1 = 11’dir. Yıldız 3 + 3 + 1 = 7 olur. Kare 9 − 6 = 3’tür. 9 + 7 + 3 = 19."
 ],
 "F055-Q012": [
  "En büyük kartı toplama işlemine, ikinci en büyüğü de yanına koyalım. 1 923 ile 3 071 yer değiştirirse toplam 5 959, fark 470 olur. Aralarındaki fark 5 489’dur."
 ],
 "F055-Q013": [
  "İlk iki günden sonra 9 998 − 2 347 − 3 436 = 4 215 kişi kalır. Son güne en az 1 000 kişi ayırırsak üçüncü güne en çok 3 215 kişi kalır."
 ],
 "F055-Q014": [
  "Toplam 5 + 5 + 5 + 3 = 18 boncuk var. Yüzlere 1 koyunca kalan 17 boncuğun 9’u onlara, 8’i birlere gider. 5 553 − 198 = 5 355."
 ],
 "F055-Q015": [
  "Küçük ayranlar 47 × 7 = 329 TL, büyükler 65 × 10 = 650 TL getirir. 329 + 650 = 979 TL."
 ],
 "F055-Q016": [
  "Bir deste 10 kalemdir. 118 × 10 = 1 180 kalemden 768’i satılırsa 1 180 − 768 = 412 kalem kalır."
 ],
 "F055-Q017": [
  "3 333 sonuçtan küçüktür. 5 555’ten 999 bile çıksa 3 778’den büyük kalır. 4 444 − 666 = 3 778 olduğundan kare 4’tür."
 ],
 "F055-Q018": [
  "Bölen 96 ÷ 4 = 24 olduğundan A = 4’tür. İkinci adımda 24 bir kez var, B = 1’dir. Bölünen 24 × 41 + 11 = 995’tir. 9 + 9 + 5 + 4 + 1 = 28."
 ],
 "F055-Q019": [
  "Kuşbaşılı pide sayısı 200 ÷ 5 × 3 = 120’dir. Toplam 200 + 150 + 120 = 470 pide pişirilir."
 ],
 "F055-Q020": [
  "Doğum yıllarını bulmak için yaşı yıldan çıkaralım. Sırasıyla 1 977, 1 956, 1 968 ve 1 958 bulunur. En geç doğan, 1977 doğumlu kişidir."
 ],
 "F055-Q021": [
  "Üst parçada 2 + 5 = 7, ortadaki dikey şeritte 4, alttaki bölümde 3 + 3 + 3 = 9 kare var. 7 + 4 + 9 = 20 birimkare."
 ],
 "F055-Q022": [
  "Her sırada sağdaki ikili, soldaki ikilinin renk sırasını tersine çevirir. Solda dikey yeşil ve pembe varsa sağda dikey pembe ve yeşil olur."
 ],
 "F061-Q003": [
  "234 042 için 2 + 3 + 4 + 0 + 4 + 2 = 15 boncuk gerekir. 73 014 için 7 + 3 + 0 + 1 + 4 = 15, 512 143 için 16, 470 400 için 15 gerekir. 16 boncuk isteyen sayı yapılamaz."
 ],
 "F061-Q004": [
  "Başlangıç da sayılacağı için 840 ÷ 12 + 1 = 71 ağaç, 840 ÷ 20 + 1 = 43 lamba vardır. 71 − 43 = 28."
 ],
 "F061-Q005": [
  "Üst üste gelen 1 376 mm ilk ölçümde bir kez sayılmıştır. Uç uca getirince bu uzunluğu tekrar ekleriz. 2 547 + 1 376 = 3 923 mm."
 ],
 "F061-Q006": [
  "Her satır ve sütunda eksik şekli tamamlayalım. A yıldız, B kare, C daire, D üçgen, E kare olur. 7 355 − 5 437 = 1 918."
 ],
 "F061-Q008": [
  "Jüpiter ve Satürn’den sonra 160 590 km ile Uranüs gelir. Binler basamağı 0, on binler basamağı 6’dır. Bu iki rakam aynı değildir."
 ],
 "F061-Q009": [
  "En küçük kenar 24 ÷ 4 = 6 cm, diğerleri 12 ve 24 cm’dir. Masa 40 + 6 + 12 + 24 + 30 = 112 cm uzunluğunda, 20 + 24 + 10 = 54 cm genişliğindedir. Çevre 332 cm’dir."
 ],
 "F061-Q010": [
  "6 × 7 = 42 tuğla için 42 × 15 = 630 saniye, yani 10 dakika 30 saniye gerekir. Beş mola da 5 dakika sürer. 12.55.20’ye 15 dakika 30 saniye ekleyince 13.10.50 olur."
 ],
 "F061-Q011": [
  "Paydalar eşittir. Payları 3, 5, 7, 9 diye sıralarız. 7/12 üçüncü karttır. OKUL’un üçüncü harfi U’dur."
 ],
 "F061-Q012": [
  "Aynı ölçekten okuyalım. L ile R arasındaki açı 160 − 60 = 100 derece, K ile P arasındaki açı 150 − 50 = 100 derecedir."
 ],
 "F061-Q013": [
  "Aynadaki plakayı sağdan sola okuyup her işaretin yönünü düzeltelim. Mavi şeritten sonra 52, YKT ve 137 gelir."
 ],
 "F061-Q014": [
  "Üstten bakınca aynı sütundaki küpler tek kare görünür. Artı biçiminde beş kare ve sağ altta köşeden değen bir kare vardır. A’nın tabanı buna uyar."
 ],
 "F061-Q015": [
  "İki fazla bardak 96 − 80 = 16 cm, yani 160 mm farkı kapatır. Her ek bardak 80 mm yükseltir. İlk bardaktan sonra (600 − 120) ÷ 80 = 6 bardak eklenir. Toplam 7 bardak."
 ],
 "F061-Q016": [
  "Bitişten başlangıcı çıkarınca Türkçe 25, matematik 35, fen 30, İngilizce 15 dakika sürer. Bu sıradaki sütunlar C’dedir."
 ],
 "F061-Q017": [
  "Her marka (360 − 200) × 45 = 7 200 g süt satmıştır. Üçgen 7 200 ÷ 30 + 110 = 350, yıldız 180 − 7 200 ÷ 60 = 60 olur. 350 × 60 = 21 000."
 ],
 "F063-Q003": [
  "404 142 sayısını ikişer rakama ayıralım. 40, 41 ve 42 birer artan üç ardışık sayıdır."
 ],
 "F063-Q004": [
  "Her adımda 13 çıkarılır. 74’ten sonra 61, 48, 35, 22, 9 gelir. 50’den küçük doğal sayıların toplamı 48 + 35 + 22 + 9 = 114."
 ],
 "F063-Q005": [
  "2 000 m = 2 km ve 300 000 cm = 3 000 m = 3 km’dir. Toplam yol 2 + 4 + 3 = 9 km’dir."
 ],
 "F063-Q006": [
  "F harfinde sağa uzanan çizgilerin solda eşi yoktur. Üstteki çizginin de altta eşi yoktur. İki yönde de katlayınca çakışmaz."
 ],
 "F063-Q007": [
  "Katlayınca 4 ile 5, 6 ile 8 ve 7 ile 9 karşılıklıdır. 4 × 5 + 6 × 8 + 7 × 9 = 20 + 48 + 63 = 131."
 ],
 "F063-Q008": [
  "4 saat 240 dakika, 3 600 saniye 60 dakikadır. 240 + 180 + 60 = 480 dakika."
 ],
 "F063-Q009": [
  "Alınan sebzeler 13/15 + 4/15 + 7/15 = 24/15 kg eder. Artan 2/15 kg çıkarılırsa 22/15 kg kullanılmıştır."
 ],
 "F063-Q010": [
  "Bir saati en çok parçaya böldüğümüzde en kısa süreyi buluruz. 1/6 saat 60 ÷ 6 = 10 dakikadır. Yasin en kısa sürede bitirir."
 ],
 "F063-Q011": [
  "13 düzine 156 mavi, 11 deste 110 kırmızı kalem eder. İki renk eşit ve beşin katı olmalı. 160’a tamamlamak için 4 mavi ve 50 kırmızı gerekir."
 ],
 "F063-Q012": [
  "Kare (188 + 8) ÷ 4 = 49’dur. Üçgen (224 − 14) × 3 = 630’dur. 49 + 630 = 679."
 ],
 "F063-Q013": [
  "Pembe sütunu 3, mavi sütunu 8 kişiyi gösterir. Pembeyi sevenler maviyi sevenlerden 8 − 3 = 5 kişi daha azdır."
 ],
 "F063-Q014": [
  "7 × 3 = 21’dir. Kalan 0 ile 6 arasında olabilir. Bölünenler 21, 22, 23, 24, 25, 26, 27 olur. Toplamları 168’dir."
 ],
 "F063-Q015": [
  "Üç ileri bir geri adımla 4 adımda 2 adım ilerler. 26 kez tekrarlarsa 104 adımda 52 adım ilerler. Son 3 adımda eve varır. 104 + 3 = 107."
 ],
 "F063-Q016": [
  "Sağa bir sıfır eklemek 10 ile çarpmaktır. Gülay 10 ÷ 2 = 5 katını bulur. Bülent iki sıfır eklediği için 100 ÷ 4 = 25 katını bulur."
 ],
 "F063-Q017": [
  "ABC, ABD ve CBE kare köşesinden küçük, yani dardır. ABE dik, GBD ve FBA geniştir. Böylece 3 dar ve 2 geniş açı vardır."
 ],
 "F064-Q003": [
  "Çubuklarda sırasıyla 1, 2, 5, 3, 0, 2 boncuk vardır. 125 302 sayısı yüz yirmi beş bin üç yüz iki okunur."
 ],
 "F064-Q004": [
  "Kare 1 256 + 2 015 = 3 271, daire 2 075 + 3 145 = 5 220 olur. 3 271 + 5 220 = 8 491."
 ],
 "F064-Q005": [
  "8 624 − 4 865 = 3 759’dur. Rakamları büyükten küçüğe 9, 7, 5, 3 dizince 9 753 oluşur."
 ],
 "F064-Q006": [
  "Fazla olan 1 008 koyunu çıkarınca iki eşit grup kalır. 3 736 − 1 008 = 2 728 olur. Keçi sayısı 2 728 ÷ 2 = 1 364’tür."
 ],
 "F064-Q007": [
  "Gerçek sonuç 2 053 − 1 675 = 378’dir. Can 2 100 − 1 700 = 400, Sibel 2 050 − 1 680 = 370 bulur. İki tahminin farkı 30’dur, bu yüzden 70 bilgisi yanlıştır."
 ],
 "F064-Q008": [
  "M = 5 × 8 = 40, K = 40 × 4 = 160, Y = 160 × 40 = 6 400 olur. Toplam 40 + 160 + 6 400 = 6 600."
 ],
 "F064-Q009": [
  "20 sırada 15’er koltuk varsa 20 × 15 = 300 bilet satılır. 300 × 24 = 7 200 TL gelir elde edilir."
 ],
 "F064-Q010": [
  "Öğleye kadar 540 ÷ 2 = 270 yumurta kalır. Kalanın yarısı da satılınca 270 ÷ 2 = 135 yumurta kalır."
 ],
 "F064-Q011": [
  "Beyazlar bir kez bölünür ve 3 × 2 = 6 parça olur. Siyahlar bir kez bölünüp 4, griler iki kez bölünüp 8 parça olur. 6 + 4 + 8 = 18."
 ],
 "F064-Q012": [
  "Basit kesirde pay paydadan küçüktür, A en çok 8’dir. Bileşik kesirde pay paydaya eşit olabilir, B en az 12’dir. 8 × 12 = 96."
 ],
 "F064-Q013": [
  "3 tam 7/10 − 1 tam 4/10 = 2 tam 3/10 eder. Nokta bundan büyük olmalıdır. 2 tam 7/10 uygundur."
 ],
 "F064-Q014": [
  "Karenin kenarı 64 ÷ 4 = 16 cm’dir. Katlayınca kısa kenar 8 cm’ye iner. Çevre 2 × (16 + 8) = 48 cm olur."
 ],
 "F064-Q015": [
  "15.30 öğleden sonra üç buçuktur. Yelkovan 6’yı gösterirken akrep 3 ile 4’ün ortasında olmalıdır."
 ],
 "F064-Q016": [
  "1’den 10’a kadar toplam 55 boncuk takılır. Kalan 6 boncuk üçüncü çubuğa gider. Çubuklarda 15, 18, 16 ve 12 boncuk olur. En çok 2 + 6 + 10 = 18’dir."
 ],
 "F064-Q017": [
  "İki yarım kareyi bir tam sayalım. Yukarıdan aşağıya 1 + 2 + 2 + 3 + 4 + 3 + 3 + 5 + 5 + 3 = 31 birimkare buluruz."
 ],
 "F064-Q018": [
  "AYVA’daki A, Y ve V harflerinin ortasından dikey çizgi geçirirsek sağ ve sol yarıları çakışır."
 ],
 "F064-Q019": [
  "Günlük soru sayılarını toplayalım. 15 + 25 + 35 + 30 + 20 = 125 soru eder. 140 soru bilgisi yanlıştır."
 ],
 "F064-Q020": [
  "İki kartın sarı karelerini birleştirince ilk sütun tamamen dolar. Sağda üst, orta ve alt çizgilerle iki yan da dolduğu için 8 oluşur. Sayı 18’dir."
 ],
 "F064-Q021": [
  "H, O ve P aynı yatay çizgidedir. Bu üç noktayı birleştirince kapalı bir üçgen elde edilemez."
 ],
 "F064-Q022": [
  "Başta sıra mavi, turuncu, yeşil, mordur. İlk değişimde mavi üçüncü sıraya gelir. Sonra mavi ile mor yer değiştirir. Üçüncü top mor olur."
 ],
 "F065-Q003": [
  "4 525 − 2 201 = 2 324 kg portakal kalır. 2 324 ÷ 4 = 581 poşet gerekir."
 ],
 "F065-Q004": [
  "Yeni sayı 203 060’tır. 200 355 < 203 060 < 203 512 olduğundan I ile II arasına girer."
 ],
 "F065-Q005": [
  "3 341 + 2 546 = 5 887’dir. Sağ taraf en az 5 888 olmalıdır. X en fazla 10 546 − 5 888 = 4 658 olur."
 ],
 "F065-Q006": [
  "Sayı 14 × 12 + 7 = 175’tir. 6 × 29 = 174 olduğundan 175’i 6’ya bölünce 1 kalır."
 ],
 "F065-Q007": [
  "L doğru açı olduğu için 180 derece, R dik açı olduğu için 90 derecedir. P’yi sağdaki sıfırdan okuyunca 120 derece buluruz. Toplam 390 derecedir."
 ],
 "F065-Q008": [
  "Sütunlardan martın en çok satış yapılan ay olduğunu ve dört aylık toplamı bulabiliriz. Şubatın neden düşük olduğu ve mayıstaki satış sayısı görünmez. İki bilgi bulunur."
 ],
 "F065-Q009": [
  "Alttaki sayıları çarpıp 5 ekleyelim. 5 × 3 + 5 = 20, 6 × 4 + 5 = 29, 7 × 5 + 5 = 40 olur. Son kutu 2 × 2 + 5 = 9’dur."
 ],
 "F065-Q010": [
  "Harcamalar 3 × 250 + 2 × 350 + 950 = 2 400 TL’dir. Kalan 600 TL’yi eklersek başlangıçta 3 000 TL vardır."
 ],
 "F065-Q011": [
  "Alt sıradaki ortanca şekilde soldaki iki ayrı kanat, sağdaki şekilde sağa çıkan iki kanat katlanınca üst üste gelir. Bu iki açınım küp oluşturmaz."
 ],
 "F065-Q012": [
  "7 ile 8’in yerlerini değiştirirsek 647 815 sayısı 648 715 olur. Binlikler 1 000 artıp yüzlükler 100 azalır. Artış 900’dür."
 ],
 "F065-Q013": [
  "En küçük sayı 1 068 onluğa yuvarlanınca 1 070 olur. En büyük sayı 8 610 yüzlüğe yuvarlanınca 8 600 olur. Toplam 9 670’tir."
 ],
 "F065-Q014": [
  "Her bütün 6 eş parçalıdır. İlkinde 6, ikincide 5 parça boyalıdır. 6/6 + 5/6 = 11/6."
 ],
 "F065-Q015": [
  "İlk otobüs 07.45’ten 1 saat 55 dakika sonra 09.40’ta gelir. İkinci otobüsün yola çıkışını bulmak için 2 saat 15 dakika geri gideriz. Saat 07.25 olur."
 ],
 "F065-Q016": [
  "Kilidin sağ ve sol yarılarını çakıştıran dikey çizgi, anahtar deliğinin ortasından ve D ile H noktalarından geçer."
 ],
 "F065-Q017": [
  "20 Nisan 571’den 20 Nisan 632’ye 61 yıl geçer. 20 Mayıs’a kadar 1 ay, oradan 8 Haziran’a kadar 10 + 8 = 18 gün geçer."
 ],
 "F065-Q018": [
  "İlk üç haftanın en azı 1 114’tür. Son hafta en çok 1 113 olabilir. 1 252 + 1 114 + 1 175 + 1 113 = 4 654."
 ],
 "F065-Q019": [
  "Salı ve cuma 2 594 − 628 − 330 − 408 = 1 228 bilet satılmış. Cuma en az satılan gün olduğundan en çok 329 bilet satılır. Salı en az 1 228 − 329 = 899 olur."
 ],
 "F065-Q020": [
  "Şişelerde 222 × 1 + 65 × 2 + 39 × 5 = 547 L vardır. Kalanı eklersek 547 + 32 = 579 L buluruz."
 ],
 "F065-Q021": [
  "İlk fiyat 2 500 + 10 × 1 250 = 15 000 TL’dir. İkinci fiyat 14 000 TL’dir. Peşinattan sonra (14 000 − 4 000) ÷ 8 = 1 250 TL taksit düşer."
 ],
 "F065-Q022": [
  "Enes’te 275 − 125 = 150 TL kalır. Kardeşinde de 150 TL olduğuna göre toplam 300 TL’leri vardır."
 ],
 "F066-Q003": [
  "Küçük çuvallarda 89 × 2 + 17 × 3 = 229 kg satılır. Kalan 394 − 229 = 165 kg için 165 ÷ 5 = 33 müşteri gerekir."
 ],
 "F066-Q004": [
  "Futbolcular 24 ÷ 8 × 3 = 9, basketbolcular 24 ÷ 6 = 4 kişidir. Voleybolcu sayısı 24 − 9 − 4 = 11’dir."
 ],
 "F066-Q005": [
  "Saat 3’te akrep 3’e, yelkovan 12’ye bakar. Biri yatay, diğeri dikey olduğu için aralarında dik açı oluşur."
 ],
 "F066-Q006": [
  "Ulaşım 2 000 TL, eğitim 4 000 TL’dir. Eğitim gideri ulaşım giderinin iki katıdır. Eşit oldukları bilgisi yanlıştır."
 ],
 "F066-Q007": [
  "52 içinde 25 iki kez vardır. Altına 2 × 25 = 50 yazılır. Bölüm 21, kalan 0’dır. Kutulara 50, 21 ve 0 yazılır, 2 tek başına yazılmaz."
 ],
 "F066-Q008": [
  "1 252 + 1 785 = 3 037’dir. X bu toplamdan büyük olmalı. En küçük değer 3 038’dir."
 ],
 "F066-Q009": [
  "Dalgalı şeklin sol üst kenarı aşağı kıvrılırken sağ üst kenarı yukarı kıvrılır. Çizgiden katlayınca iki taraf çakışmaz."
 ],
 "F066-Q010": [
  "En büyük sayı 8 642, en küçük sayı 1 458 olur. 8 642 − 1 458 = 7 184."
 ],
 "F066-Q011": [
  "589 ÷ 8 işleminde 8 × 73 = 584, kalan 589 − 584 = 5’tir. Bölümle kalanın çarpımı 73 × 5 = 365’tir."
 ],
 "F066-Q012": [
  "Doğru açı 180 derecedir. Dörtte biri 180 ÷ 4 = 45 derece olur. 45 + 32 = 77 derece buluruz."
 ],
 "F066-Q013": [
  "En yüksek sütun 3 küplüktür. Ondan sağ alta doğru ilerleyince 2 küplük sütun ve tek küp gelir. Planda bu sıra 3, 2, 1 diye görünür."
 ],
 "F066-Q014": [
  "45 m = 4 500 cm, 11 750 mm = 1 175 cm’dir. 4 500 − 550 − 1 175 = 2 775 cm kumaş kalır."
 ],
 "F066-Q015": [
  "İlk sütundaki paylar 12 + 11 + 4 = 27 eder. Üst orta 27 − 12 − 7 = 8, sağ alt 27 − 4 − 16 = 7, sağ orta 27 − 7 − 7 = 13 olur. Taralı yerlerde 3/37 yoktur."
 ],
 "F066-Q016": [
  "En küçük dört basamaklı tek sayı 1 001’dir. Eksilen miktarı ekleyelim. 1 001 + 354 = 1 355."
 ],
 "F066-Q017": [
  "Dakikalar 5, saniyeler toplamı 42 + 41 + 55 + 11 = 149’dur. Bu süre 7 dakika 29 saniye eder. Kazanan 4 saniye önce, 7 dakika 25 saniyede bitirmiştir."
 ],
 "F066-Q018": [
  "Bölükleri değiştirince 257 451, her bölüğü kendi içinde sıralayınca 257 145 elde edilir. On binlerdeki 5’in değeri 50 000’dir."
 ],
 "F066-Q019": [
  "A’daki artış 38 546 − 15 452 = 23 094, B’deki artış 33 254 − 22 545 = 10 709’dur. Fark 23 094 − 10 709 = 12 385’tir."
 ],
 "F066-Q020": [
  "En büyük sayı 6 210’dur. En küçük sayının ilk rakamı 0 olamayacağı için 1 026 yazılır. 6 210 − 1 026 = 5 184."
 ],
 "F066-Q021": [
  "Kutulara 3 250 − 500 = 2 750 kalem girmiştir. Her kutuda 25 kalem varsa 2 750 ÷ 25 = 110 kutu kullanılır."
 ],
 "F066-Q022": [
  "Salı 168 ÷ 2 + 34 = 118 soru çözülür. Çarşamba (168 + 118) ÷ 2 + 15 = 158 soru çözülür. Üç günün toplamı 168 + 118 + 158 = 444’tür."
 ],
 "P030-M01": [
  "Noktaları kullanarak kenarları karşılaştıralım. 1, 2 ve 4’te iki kenar eşit uzunluktadır. 3’te üç kenar da farklıdır."
 ],
 "P030-M02": [
  "Futbol sahası, dolap yüzeyi, gökyüzü, tangram parçaları ve yol düz yüzey modeli olarak düşünülür. Kurşun kalemi ayırınca 5 örnek kalır."
 ],
 "P030-M03": [
  "Karenin çevresi 4 × 12 = 48 cm’dir. Dikdörtgende uzun ve kısa kenarın toplamı 48 ÷ 2 = 24 cm olur. Kısa kenar 24 − 15 = 9 cm’dir."
 ],
 "P030-M04": [
  "Cemil 48 − 15 = 33, Hasan 48 + 23 = 71 misket alır. Ali’nin dağıttığı toplam 48 + 33 + 71 = 152 miskettir."
 ],
 "P030-M05": [
  "Aynada sağdaki dik çizgi sola geçer. Küçük kare yine altta kalır. Üstteki kısa çizgi sağa uzanır."
 ],
 "P030-M06": [
  "5 + a = 12’den a = 7 bulunur. b + c zaten 7 olduğundan a + b + c = 7 + 7 = 14’tür."
 ],
 "P030-M07": [
  "İki tişört 2 × 45 = 90 TL tutar. Gömleklere 384 − 90 = 294 TL kalır. Bir gömlek 294 ÷ 3 = 98 TL’dir."
 ],
 "P030-M08": [
  "Açının köşesi L’dir. Tek harfle L, üç harfle ortada L olacak biçimde KLM veya MLK yazılır. Bunlar 2, 4 ve 5’tir."
 ],
 "P030-M10": [
  "Etiketler toplamı 185 + 347 = 532 TL’dir. Üç taksit 3 × 129 = 387 TL eder. Peşinat 532 − 387 = 145 TL’dir."
 ],
 "P030-M11": [
  "En yüksek sütun 90 kitapla romana, en düşük sütun 30 kitapla şiire aittir. Masal 80 kitapla romandan azdır."
 ],
 "P030-M12": [
  "Sol üstteki açı 90 dereceden küçük, sağ alttaki 90 dereceden büyüktür. Geniş ve dar adları yer değiştirmelidir. Ayrıca sol altta 12 ile 6 arasındaki doğru açı da yanlışlıkla dik diye yazılmıştır."
 ],
 "P030-M13": [
  "36 × 20 = 720 kg, 36 × 21 = 756 kg’dır. Bu yüzden tahmin 21 çuvaldır. Kalan 3 kg da paketlenirse gerçekte 22 çuval gerekir."
 ],
 "P030-M14": [
  "Önde iki tek küp, arkalarında ikişer katlı iki sütun var. En yüksek sütun solda ve tek başına, sağdaki sıra iki katlı olarak arkaya uzanıyor. D buna uyar."
 ],
 "P030-M15": [
  "136 dakika = 2 saat 16 dakika. 11.15’e 2 saat eklersek 13.15, 16 dakika daha eklersek 13.31 olur."
 ],
 "P031-M01": [
  "1 rakamı yüz binler, binler ve onlar basamaklarında bulunur. Basamak değerleri toplamı 100 000 + 1 000 + 10 = 101 010’dur."
 ],
 "P031-M02": [
  "Birler 5 + 6 + 6 = 17, onlar eldeyle 4 + 2 + 5 + 1 = 12’dir. Yüzlerde 4 + 3 + 4 + 1 = 12 olur. Yıldız 4, kalp 2, baklava 6’dır."
 ],
 "P031-M03": [
  "En yakın yüzlükler 5 300, 2 400 ve 200’dür. Kalan patates 5 300 − 2 400 − 200 = 2 700 kg’dır."
 ],
 "P031-M04": [
  "Eksilenden çıkanı çıkardığımızda 150 kalır. Yani eksilen sayıyı bulmak için çıkana 150 eklemek gerekir."
 ],
 "P031-M05": [
  "Zehra 999, Eyüp rakamları farklı en küçük dört basamaklı çift sayı olan 1 024, Zeynep 101 oy alır. 999 + 1 024 + 101 = 2 124."
 ],
 "P031-M06": [
  "Tahmin 40 × 20 = 800, gerçek sonuç 42 × 16 = 672’dir. Aralarındaki fark 800 − 672 = 128’dir."
 ],
 "P031-M07": [
  "Çarpanlar sırayla 2, 3 ve 4 oluyor. Şimdi 5 ile çarparız. 96 × 5 = 480."
 ],
 "P031-M08": [
  "Zıt yönlerde gittikleri için her saat araları 94 + 81 = 175 km açılır. Dört saatte 175 × 4 = 700 km olur."
 ],
 "P031-M09": [
  "Aynı sayıdan 50 daha fazla çıkarırsak 50 daha az kalır. Fark 426’dan 376’ya düşer."
 ],
 "P031-M10": [
  "Kalan 6’dan küçük olmalıdır. Olası kalanların toplamı 0 + 1 + 2 + 3 + 4 + 5 = 15’tir."
 ],
 "P031-M11": [
  "İlk gün 320 ÷ 8 × 2 = 80, ikinci gün 320 ÷ 4 = 80 sayfa okur. Üçüncü gün 320 ÷ 16 × 5 = 100 sayfa okuduğu için 80 bilgisi yanlıştır."
 ],
 "P031-M12": [
  "99 ÷ 9 = 11 ve 44 ÷ 4 = 11 olduğundan kare 4’tür. 5 × 9 = 45 ve 15 × 3 = 45 olduğundan yıldız 3’tür. 4 + 3 = 7."
 ],
 "P031-M13": [
  "Birim kesirlerde en küçük payda en büyük parçayı verir. Paydaları 4, 7, 9, 11, 16 diye sıralayınca harfler K, E, S, İ, R olur."
 ],
 "P031-M14": [
  "İlk ara sonuç 952 olduğu için ilk çarpan 952 ÷ 4 = 238’dir. 238 × 34 = 7 140 + 952 = 8 092."
 ],
 "P031-M15": [
  "Önce 3’e gidelim. 3 ile 4 arasını beş eşit aralığa bölelim. 3’ten sonraki üçüncü işaret 3 tam 3/5’i gösterir."
 ],
 "P032-M01": [
  "Peşinattan sonra 9 250 − 1 750 = 7 500 TL kalır. 7 500 ÷ 750 = 10 taksit gerekir. Ödemesiz 3 ayla birlikte süre 13 aydır."
 ],
 "P032-M02": [
  "Toplantı ve aralar 35 + 40 + 44 + 15 + 17 = 151 dakika sürer. 09.15’e 2 saat 31 dakika eklenirse 11.46 olur."
 ],
 "P032-M03": [
  "Bölünen, 16’nın katından 5 fazla olmalıdır. 16 × 3 + 5 = 53 olduğundan kalan 5’tir."
 ],
 "P032-M04": [
  "Dik üçgende açılardan biri 90 derece olmalıdır. 43 + 47 = 90 ve 90 + 90 = 180 olduğundan B uygundur."
 ],
 "P032-M05": [
  "Şeftalilerden 9 × 18 = 162 fidanın 27’si, elmalardan 3 × 18 = 54 fidanın 6’sı kurur. Kalanlar 135 + 48 = 183 fidandır."
 ],
 "P032-M06": [
  "Tabloda 3 × 6 = 18 bölüm bulunur. Yarısı 9’dur. Şimdiden 3 + 2 + 2 = 7 bölüm boyalıdır. 9 − 7 = 2 bölüm daha boyanır."
 ],
 "P032-M07": [
  "En yüksek sütun 110 soruyla perşembeye aittir. Salı ve cumartesi toplamı da 33 + 77 = 110’dur, perşembeyi geçmez."
 ],
 "P032-M08": [
  "Yukarı bakan 9 mavi yüz sayarız. En yüksek küpün altında üst yüzünü göremediğimiz 1 küp daha vardır. 9 + 1 = 10."
 ],
 "P032-M09": [
  "Basit kesirde pay 10’dan küçük olmalıdır. En büyük pay 9’dur. X − 7 = 9 ise X = 16 olur."
 ],
 "P032-M10": [
  "MUHTEMEL’den E = 5, L = 8, M = 2 olduğunu görürüz. 5 852 − 4 000 = 1 852 olmalı. ALEM’in ilk rakamı 1’dir."
 ],
 "P032-M11": [
  "İlk abaküs 4 442, ikincisi 4 354 sayısını gösterir. Fark 4 442 − 4 354 = 88’dir."
 ],
 "P032-M12": [
  "1 296 ÷ 6 = 216 olur. Her adımda 6’ya bölersek 216 ÷ 6 = 36, sonra 36 ÷ 6 = 6 buluruz."
 ],
 "P032-M13": [
  "26 + 37 = 63’tür. Toplam en çok 142 olabilir. 142 − 63 = 79 olduğundan X en çok 79’dur."
 ],
 "P032-M14": [
  "İkinci ve beşinci güne 312 − 47 − 77 − 69 = 119 ekmek kalır. İkinci gün en az 78 satılır. Son gün en çok 119 − 78 = 41 satılabilir."
 ],
 "P032-M15": [
  "Araçlar 4 saatte 80 × 4 = 320 ve 90 × 4 = 360 km gider. Aradaki 18 km ile toplam 320 + 360 + 18 = 698 km’dir."
 ],
 "P034-M01": [
  "Bir ve on litrelik kaplarda 214 + 42 × 10 = 634 L su satılmıştır. Kalan 1 059 − 634 = 425 L için 425 ÷ 5 = 85 kap gerekir."
 ],
 "P034-M02": [
  "5 244 − 1 899 = 3 345’tir. Bu sayıdan küçük en büyük doğal sayı 3 344’tür."
 ],
 "P034-M03": [
  "96 ÷ 2 + 16 = 64, 64 ÷ 2 + 16 = 48 olur. Her adımda önce yarısını alıp sonra 16 ekleriz."
 ],
 "P034-M04": [
  "Ö’nün iki noktası da ortadaki dikey çizgiye eşit uzaklıktadır. BF boyunca katlayınca iki yarısı çakışır."
 ],
 "P034-M05": [
  "İlk yapıda 4 katlı bir, 3 katlı iki, 2 katlı üç ve tek katlı altı sütun vardır. 4 + 6 + 6 + 6 = 22 küp eder. Büyük küp 4 × 4 × 4 = 64 küptür. 64 − 22 = 42."
 ],
 "P034-M06": [
  "Cuma günü 952 − 214 − 202 − 258 − 187 = 91 km gidilmiştir. En çok 258 ve en az 91 km’nin toplamı 349 km’dir."
 ],
 "P034-M07": [
  "6 000 ÷ 100 = 60’tır. 60’a yuvarlanan en küçük sayı 55, 100’e yuvarlanan en küçük sayı 95’tir. 55 × 95 = 5 225."
 ],
 "P034-M08": [
  "650 + 541 + 564 = 1 755 simittir. Bu sayı 1 binlik, 7 yüzlük, 5 onluk ve 5 birlikten oluşur."
 ],
 "P034-M09": [
  "Birlerde 15 − 7 = 8 olduğundan yıldız 5’tir. Onlarda 15 − 8 = 7, yüzlerde 7 − 4 = 3 olur. 5 + 4 + 7 = 16."
 ],
 "P034-M10": [
  "Tabloda 7 × 7 = 49 hücre var. Boyalı hücreler 2 + 6 + 7 + 4 + 2 + 2 = 23’tür. Kesir 23/49 olur."
 ],
 "P034-M11": [
  "Eksik kesir 20/41 − 3/41 = 17/41’dir. Payla paydanın toplamı 17 + 41 = 58 olabilir."
 ],
 "P034-M12": [
  "6 200’e yuvarlanan en küçük sayı 6 195’tir. 6 194 bir önceki onluğa iner. 6 + 1 + 9 + 5 = 21 boncuk gerekir."
 ],
 "P034-M13": [
  "08.45’e 3 saat 58 dakika ekleyince 12.43 olur. 25 dakika moladan sonra saat 13.08’dir. 15.50’ye kadar 2 saat 42 dakika geçer."
 ],
 "P034-M14": [
  "Yıllık artışlar 50, 250, 100, 75 bin tondur. En büyük fark 750 − 500 = 250 ile 2006–2007 arasında görülür."
 ],
 "P034-M15": [
  "En küçük dört basamaklı, rakamları farklı tek sayı 1 023’tür. Aradığımız sayı 1 023 + 763 = 1 786’dır."
 ],
 "P047-M01": [
  "En büyük üç basamaklı 8 katı 8 × 124 = 992’dir. Böylece sayı 992 124 olur. En küçük altı basamaklı tek sayıyı çıkaralım. 992 124 − 100 001 = 892 123."
 ],
 "P047-M02": [
  "Her yanda 850 metrede 18 tam 45 m’lik ve 24 tam 35 m’lik aralık vardır. Başlangıçtakilerle 19 direk ve 25 ışık olur. İki yanda 2 × 44 = 88 tane vardır."
 ],
 "P047-M03": [
  "17 çadıra 68 kişi sığar, 18 çadır gerekir. Çadırlar 18 × 280 = 5 040, uyku tulumları 70 × 80 = 5 600, yemek 70 × 30 × 2 = 4 200 TL tutar. Toplam 14 840 TL."
 ],
 "P047-M04": [
  "A için en büyük farklı rakamlı iki basamaklı tek sayı 97, B için en büyük çift rakam 8’dir. Yedi C bloğu 97 + 8 = 105 m’dir. Bir blok 105 ÷ 7 = 15 m."
 ],
 "P047-M05": [
  "Büyük ve küçük çocuğun yaşları toplamı 50 + 50 − 75 = 25’tir. Ortanca 37 − 25 = 12, büyük 15, küçük 10 yaşındadır. Baba 50 − 10 = 40 yaşındadır."
 ],
 "P047-M06": [
  "1’den 9’a sayıların toplamı 45’tir. Üç sütunun her biri 45 ÷ 3 = 15 eder. Orta sütunda A + B + 3 = 15 ise A + B = 12."
 ],
 "P047-M07": [
  "Tahmini taksit 1 700 ÷ 10 = 170 TL’dir. Gerçek taksit 1 680 ÷ 14 = 120 TL’dir. Fark 50 TL olur."
 ],
 "P047-M08": [
  "2 ton 150 kg = 2 150 kg’dır. Satılan miktar 2 150 − 350 − 70 − 100 = 1 630 kg’dır. Gelir 1 630 × 35 = 57 050 TL’dir."
 ],
 "P047-M09": [
  "Paketlenecek miktar 300 ÷ 3 × 5 = 500 L’dir. 500 L = 500 000 mL olduğundan 500 000 ÷ 100 = 5 000 paket olur."
 ],
 "P047-M10": [
  "Birim karelerle en ince dikdörtgeni 1’e 24 yapabiliriz. Böylece kenarlar toplamı en büyük olur. Çevre 2 × (1 + 24) = 50 birimdir."
 ],
 "P047-M11": [
  "Karenin sol kenarı aynadan 3 birim uzaktadır. Şeklin 3 birimden uzakta kalan kısmında 2 tam ve 2 yarım kare vardır. Yansıyınca 3 birimkare içeride kalır."
 ],
 "P047-M12": [
  "Dokuz kartonu 3 sıra ve 3 sütuna dizeriz. Büyük karenin kenarı 3 × 29 = 87 cm, çevresi 4 × 87 = 348 cm’dir."
 ],
 "P047-M13": [
  "Üçüncü kaptaki su dörtte birden fazla ama yarımdan azdır. Birim kesirlerde paydası 2 ile 4 arasında olan 1/3 buna uyar."
 ],
 "P047-M14": [
  "Yol 52 − 48 = 4 km yani 4 000 m’dir. İlk gün 4 000 ÷ 8 × 3 = 1 500 m, ikinci gün 2 500 ÷ 5 × 2 = 1 000 m onarılır. Son güne 1 500 m kalır."
 ],
 "P047-M15": [
  "Bir yıl 12 aydır. 83 × 12 = 996 ay eder. 1 000 − 996 = 4 ay kaldığı için süre 83 yıl 4 aydır."
 ],
 "P047-M17": [
  "21.30’dan gece yarısına 2 saat 30 dakika geçer. Sabah 07.15’e kadar 7 saat 15 dakika daha geçer. Toplam 9 saat 45 dakika."
 ],
 "P047-M18": [
  "Dar açıların her biri 90 dereceden küçüktür. İkisini toplarsak 180 dereceden küçük bir sonuç çıkar. Doğru açıdan büyük olamaz."
 ],
 "P047-M19": [
  "İşlemleri sondan başa alalım. Babası para vermeden önce 600 − 250 = 350 TL, kardeşine vermeden önce 350 + 50 = 400 TL vardı. Bu yarısı olduğundan başta 800 TL vardı."
 ],
 "P047-M20": [
  "Haftada 5 × 300 + 2 × 550 = 2 600 müşteri gelir. Dört haftada 2 600 × 4 = 10 400 müşteri olur."
 ],
 "P048-M01": [
  "Eriyen bölümleri bütünden çıkaralım. Sarıdan 1/6, maviden 5/6, kırmızıdan 3/6, yeşilden 2/6 kalır. Mavi en uzun, sarı en kısa olur."
 ],
 "P048-M02": [
  "Üçgen 44 000 ÷ 1 000 = 44, kare 8 000 ÷ 100 = 80, daire 72 000 ÷ 10 = 7 200’dür. Toplam 7 324’tür."
 ],
 "P048-M03": [
  "Kâğıt paralar 250 TL’dir. Madeni paralar 2 TL 75 kuruş eder. 252 TL 75 kuruştan 100 TL harcanınca 152 TL 75 kuruş kalır."
 ],
 "P048-M04": [
  "Eklenen sayılar 1, 2, 3, 4 diye büyür. Sırada 5 eklemek vardır. R = 17 + 5 = 22."
 ],
 "P048-M05": [
  "3 litre 3 000 mL’dir. Bir bardak 200 mL alır. 3 000 ÷ 200 = 15 bardak gerekir."
 ],
 "P048-M06": [
  "İkizkenar üçgende iki kenar eşittir. Üçüncü kenar 6 veya 8 cm olabilir. Seçeneklerde bunlardan yalnız 8 vardır."
 ],
 "P048-M07": [
  "Bir tavuk yumurtası 1 gramdan ağır, yarım kilogramdan çok daha hafiftir. Yaklaşık 50 gram uygun bir tahmindir."
 ],
 "P048-M08": [
  "Satır toplamları 1, 2, 4, 8 diye iki katına çıkıyor. Son satır 1 + 4 + 6 + 4 + 1 = 16 eder."
 ],
 "P048-M09": [
  "Binlere 1, yüzlere 0 ve 2, onlara 3 ve 4, birlere 5 ve 7 koyarız. Örneğin 1 045 + 237 = 1 282 en küçük toplamı verir."
 ],
 "P048-M10": [
  "Tavşan 65 saniyede 65 m, yani saniyede 1 m gider. 3 dakika 40 saniye 220 saniyedir. Üç geçişte 195 saniyede portakala varır. Geri döndüğü 25 saniyede 25 m uzaklaşır."
 ],
 "P048-M11": [
  "Gofret sayısı 420 × 40 = 16 800, çikolata sayısı 360 × 25 = 9 000’dir. Toplam 25 800’dür."
 ],
 "P048-M12": [
  "0’dan 2’ye kadar iki tam boyanmış. Sonraki birim beş eş aralığa ayrılmış ve ikisi boyanmış. Sayı 2 tam 2/5’tir."
 ],
 "P048-M13": [
  "Tabloda süt 60, su 15, meyve suyu 10 ve çorba 40 derecedir. A’daki sütunlar bu sırayla aynı yükseklikleri gösterir."
 ],
 "P048-M14": [
  "Sayılar en yakın yüzlüğe yuvarlanmış. 1 576’nın onlar basamağı 7 olduğundan yukarı yuvarlarız ve 1 600 buluruz."
 ],
 "P048-M15": [
  "Mavi 3 540 − 2 920 = 620, yeşil 620 + 2 521 = 3 141, turuncu 3 141 − 1 001 = 2 140 olur."
 ],
 "P051-M01": [
  "3 ve 7 kişilik gruplara tam ayrılan sayılar 21’in katıdır. 100’den küçük en büyük kat 84’tür. 84 ÷ 5 işleminde de 4 kalır."
 ],
 "P051-M02": [
  "Sayı 6, 4 ve 5’e tam bölünmelidir. 50 ile 75 arasında 60 uygundur. 60 ÷ 6 = 10, 60 ÷ 4 = 15, 60 ÷ 5 = 12."
 ],
 "P051-M03": [
  "180 ÷ 15 = 12 parça gerekir. Son kesimde iki parça birden ayrıldığından 11 kesim yeter. 11 × 8 = 88 saniye."
 ],
 "P051-M04": [
  "Olcay’ın 10 bilyesi olduğunu düşünelim. Mustafa’nın 12, Fatih’in 9, Hakan’ın 10 bilyesi olur. Artış ve azalışlar birbirini götürür. Olcay ile Hakan eşittir."
 ],
 "P051-M05": [
  "54 × 10 + 8 = 548 olduğunda bölme şekle uyar. Üçgen 5, kare 8 ve yıldız 0’dır. Toplam 5 + 8 + 0 = 13."
 ],
 "P051-M06": [
  "70–79 arasında onlar basamağında 10 kez 7 vardır. 7’den 87’ye birler basamağında da 9 kez 7 gelir. 97’de yeni bir 7 geleceği için son sayfa en fazla 96’dır."
 ],
 "P051-M07": [
  "1’den 9’a kadar rakamların toplamı 45’tir. Üç satıra eşit dağılırsa her satır 45 ÷ 3 = 15 eder. Son satır A + B + C’dir."
 ],
 "P051-M08": [
  "Satılmayanlar tişörtlerde 400 ÷ 10 × 2 = 80, gömleklerde 250 ÷ 50 × 15 = 75, pantolonlarda 200 ÷ 4 = 50 ve ayakkabılarda 500 ÷ 25 × 6 = 120’dir. Toplam 325."
 ],
 "P051-M09": [
  "Çevrenin yarısı 26 ÷ 2 = 13’tür. Kenarlar 1 ve 12, 2 ve 11, 3 ve 10, 4 ve 9, 5 ve 8, 6 ve 7 olabilir. Altı farklı dikdörtgen vardır."
 ],
 "P051-M10": [
  "İlk tahta en çok 29 cm, ikinci en az 31 cm olabilir. 31 − 29 = 2 cm, yani 20 mm fark vardır."
 ],
 "P051-M11": [
  "Araçlar ters yönlere gittiği için bir saatte 87 + 94 = 181 km uzaklaşır. 3 × 181 = 543 km."
 ],
 "P051-M12": [
  "Büyük sayı 9 876’dır. Kalan kartlarla 2 000’den büyük en küçük sayı 2 013 olur. 9 876 − 2 013 = 7 863."
 ],
 "P052-M01": [
  "Ali için 2 250’den büyük en küçük kart 2 372, Burcu için yüzler basamağı 3 olan en küçük kart 1 396’dır. Toplam 3 768’dir."
 ],
 "P052-M02": [
  "Bir fayansın kenarı 60 ÷ 4 = 15 cm’dir. Uzun kenara 150 ÷ 15 = 10, kısa kenara 90 ÷ 15 = 6 fayans sığar. 10 × 6 = 60."
 ],
 "P052-M03": [
  "Eksilen azalınca da çıkan artınca da fark küçülür. 465 − 165 − 210 = 90."
 ],
 "P052-M04": [
  "Uzun parçanın 24 cm fazlasını ayırırsak iki kısa parça kadar uzunluk kalır. (168 − 24) ÷ 2 = 72 cm. Üçe bölünce 72 ÷ 3 = 24 cm olur."
 ],
 "P052-M05": [
  "İlk satıştan 85 × 220 = 18 700 TL gelir. İndirimli satıştan 27 700 − 18 700 = 9 000 TL gelir. Bir top 9 000 ÷ 60 = 150 TL’dir."
 ],
 "P052-M06": [
  "Kalanı 1 artırınca toplam 20 olur. Böylece bölen, iki katı ve kendisi toplam 4 pay eder. Bölen 20 ÷ 4 = 5, bölüm 10, kalan 4’tür. Bölünen 5 × 10 + 4 = 54."
 ],
 "P052-M07": [
  "Eşit pizzalarda dilim sayısı arttıkça bir dilim küçülür. 1/8 < 1/6 < 1/4 olduğundan G < F < E’dir."
 ],
 "P052-M08": [
  "Depodaki miktar Mustafa’ya göre 45, Ayşe’ye göre 25, Bahar’a göre 24, Cengiz’e göre 40 litredir. 15 ile 30 arasına yalnız 25 ve 24 girer."
 ],
 "P052-M09": [
  "0 ile 1 arasında 7 eşit aralık var. A üçüncü, B altıncı işarettedir. 3/7 + 6/7 = 9/7."
 ],
 "P052-M10": [
  "67 gün, 9 tam hafta ve 4 gündür. Tam haftalarda 9 cuma olur. Kalan dört günde bir cuma daha olursa en çok 10 cuma bulunur."
 ],
 "P052-M11": [
  "Sekiz pencere bölmesinde 8 × 4 = 32 dik açı var. Evin gövdesinde 4, kapı ve taban birleşimlerinde toplam 6, çatının orta çizgisinde 4, bacada 5 açı sayılır. Toplam 51."
 ],
 "P052-M12": [
  "Tenis 50 ÷ 2 − 10 = 15 öğrencidir. Futbolla tenis arasındaki fark 50 − 15 = 35 olduğundan 25 fazla bilgisi yanlıştır."
 ],
 "P053-M01": [
  "Sütunlar 2, 5, 2 ve 4 eşit yükseklik biriminden oluşur. Toplam 13 birim 260 ürünse bir birim 20 üründür. Tavuk pilav 4 × 20 = 80 adettir."
 ],
 "P053-M02": [
  "5 ile üçgenin toplamı 11’den küçük olmalıdır. Üçgen yerine 0, 1, 2, 3, 4, 5 yazılabilir. Altı olasılık vardır."
 ],
 "P053-M03": [
  "Soldaki uzun kenar, sağdaki üç kısa kenara eşittir. 3/5 + 3/5 + 3/5 = 9/5 cm olur."
 ],
 "P053-M04": [
  "Onluğa 20 diye yuvarlanan en büyük sayı 24, yüzlüğe 300 diye yuvarlanan en büyük sayı 349’dur. 24 + 349 = 373."
 ],
 "P053-M05": [
  "Dikey aynada şekil sağa geçer, yüksekliği değişmez. Aynaya bir kare uzaktaki sağ uç, yansımada bir kare uzakta sola bakar."
 ],
 "P053-M06": [
  "Aradaki farkı toplamdan çıkaralım. 12 900 − 2 300 = 10 600 TL iki sandalye fiyatıdır. Sandalye 5 300 TL, kitaplık 5 300 + 2 300 = 7 600 TL’dir."
 ],
 "P053-M07": [
  "Bir gün ve gecede 4 − 2 = 2 m ilerler. 18 gece sonra 36 m’dedir. 19. gün 4 m daha çıkınca kuyu biter, geri kaymaz."
 ],
 "P053-M08": [
  "08.45’e 2 saat 35 dakika ekleyince 11.20 olur. Merkezden 13.10’da çıkarlar. 2 saat 20 dakika sonra 15.30’da okuldadırlar."
 ],
 "P053-M09": [
  "Kare kenarı 40 ÷ 4 = 10 cm’dir. 12 kareyi 1’e 12, 2’ye 6 veya 3’e 4 dizelim. En küçük çevre 3’e 4 dizilimde 2 × (30 + 40) = 140 cm olur."
 ],
 "P053-M10": [
  "Her üçlü grupta bir mavi var. 97 = 32 × 3 + 1 olduğundan 32 grup ve bir mavi daha vardır. Toplam 33 mavi karton."
 ],
 "P053-M11": [
  "4. torbada 1 top varsa 2. torbada 4, 5. torbada 6 top olur. Diğer olasılıklarda bir torbanın top sayısı kendi numarasına eşit olur. Toplam 4 + 1 + 6 = 11."
 ],
 "P053-M12": [
  "Asım’a 210 − 84 = 126 m, Anıl’a 210 − 70 = 140 m, Akın’a 210 − 120 = 90 m kalır. Sıra Anıl, Asım, Akın’dır."
 ],
 "P060-M01": [
  "3/2 bir buçuktur. 13/5 ise 2 tam 3/5’tir. Bu iki uzunluk arasındaki tek doğal sayı 2’dir."
 ],
 "P060-M02": [
  "353 469 sayısında binler bölüğü 353, birler bölüğü 469’dur. Üç yüz elli üç bin dört yüz altmış dokuz diye okunur."
 ],
 "P060-M03": [
  "Zeynep 140 + 8 = 148 cm, Sıla 148 + 10 = 158 cm’dir. Kerem daha uzun olacağı için 159 cm olabilir."
 ],
 "P060-M04": [
  "İkinci gün 80 + 25 = 105, üçüncü gün 80 + 105 − 15 = 170 sayfa okur. Kalanı da ekleyince 80 + 105 + 170 + 43 = 398 sayfa olur."
 ],
 "P060-M05": [
  "Beş basamaklı en büyük çift sayı 99 998’dir. Farklı rakamlı en büyük dört basamaklı tek sayı 9 875’tir. Toplam 109 873 olur."
 ],
 "P060-M06": [
  "İlk adımda 4 kare var. Her adımda 4 kare daha ekleniyor. 7. adımda 7 × 4 = 28 kare olur."
 ],
 "P060-M08": [
  "Koliler için 630 − 80 = 550 kg yer kalır. 23 koli 529 kg, 24 koli 552 kg eder. Bu yüzden en çok 23 koli taşınır."
 ],
 "P060-M09": [
  "A’dan B’ye 80 × 5 = 400 km, B’den C’ye 100 × 3 = 300 km gidilir. Toplam 700 km’dir."
 ],
 "P060-M10": [
  "İlk işlemde en büyük kalan 6’dır. A en çok 7 × 15 + 6 = 111 olur. İkinci işlemde kalan 17 ise B en az 18’dir. 111 + 18 = 129."
 ],
 "P060-M11": [
  "A = 87 + 164 = 251, B = 27 × 3 + 15 = 96 olur. 251 + 96 = 347."
 ],
 "P060-M12": [
  "Sağ kefe 6/8 + 1/8 = 7/8 gramdır. Soldaki 1/2 ise 4/8 eder. Eksik ağırlık 7/8 − 4/8 = 3/8 gramdır."
 ],
 "P060-M13": [
  "Yetişkin sayısı 420 ÷ 4 = 105, çocuk sayısı 420 ÷ 10 × 3 = 126’dır. Gelir 105 × 20 + 126 × 12 = 2 100 + 1 512 = 3 612 TL."
 ],
 "P060-M14": [
  "9 karenin 4’ü pembe olduğundan kesir 4/9’dur. Sıfırdan sağa doğru dört eşit aralık ilerleyince C’ye geliriz."
 ],
 "P060-M15": [
  "Grafik her sınıf düzeyinin toplamını veriyor. 7. sınıflarda 200 kişi olduğunu biliyoruz ama 7/A gibi şubelerin ayrı öğrenci sayıları görünmüyor."
 ],
 "P062-M01": [
  "Arka yüzleri 10’a tamamlayalım. 7, 8, 5, 2, 9, 3 ile en büyük sayı 987 532 olur. Onlar basamağı 3’tür. Birler bölüğünün toplamı 5 + 3 + 2 = 10’dur. Son rakam 2 olduğundan sayı çifttir."
 ],
 "P062-M02": [
  "Elmalar 2 × 107 = 214 TL, muz 68 TL, portakal 45 TL tutar. Toplam 327 TL’dir. 73 TL para üstü aldığına göre 327 + 73 = 400 TL vermiştir."
 ],
 "P062-M03": [
  "Üçüncü sıradaki S harfinin iki yarısı katlayınca çakışmaz. D ve C yatay, H hem yatay hem dikey olarak iki eş yarıya ayrılabilir."
 ],
 "P062-M04": [
  "70 dm = 7 m’dir. AD = 7 − 5 = 2 m olur. CB de 2 m olduğundan AB = 5 − 2 = 3 m kalır."
 ],
 "P062-M05": [
  "B’de 103 yüzlüğe 100 olur. 57 ters yazılınca 75, onluğa yuvarlanınca 80’dir. Fark 20’dir. A’da fark 40, C’de 1 500’den fazla, D’de sonuç 100 olur."
 ],
 "P062-M06": [
  "EDK açısının köşesi D olmalıdır. Şekilde D’den E’ye uzanan bir kol çizilmemiştir. Gösterilen açılar K’de birleşir."
 ],
 "P062-M07": [
  "3/11 + 4/11 = 7/11’dir. 2/11 kalması için 7/11 − 2/11 = 5/11 çıkarmalıyız."
 ],
 "P062-M08": [
  "Kitabın 4/7’si 36 sayfadır. Bir pay 36 ÷ 4 = 9 sayfa eder. Tamamı 9 × 7 = 63 sayfadır."
 ],
 "P062-M09": [
  "Beyaz sütun 5 eş parçadır. Her parça 80 ÷ 5 = 16 otomobil gösterir. Siyah sütunda 2 parça olduğundan 2 × 16 = 32 otomobil vardır."
 ],
 "P062-M10": [
  "22’den yedişer ilerleyince 64’ten sonra 71, 78, 85, 92, 99 gelir. Tek sayılar 71, 85 ve 99 olmak üzere üç tanedir."
 ],
 "P062-M11": [
  "Dikdörtgenin alanı 9 × 16 = 144 cm² olur. Karenin kenarları eşit olduğundan kendisiyle çarpınca 144 eden sayıyı ararız. 12 × 12 = 144. Bir kenar 12 cm’dir."
 ],
 "P062-M12": [
  "Kalan 5 olduğundan bölen en az 6’dır. İkinci işlemde de bölen 6, bölüm 7 olur. En büyük kalan 5’tir. Bölünen en çok 6 × 7 + 5 = 47 olur."
 ],
 "P062-M13": [
  "Rakamları birer kez kullanarak en büyük tek sayıyı yazalım. Büyük rakamları başa, en küçük tek rakam olan 5’i sona koyarız. 976 205 olur.",
  "En küçük çift sayı için başa 2, sonra 0, sona 6 gelir. Araya 5 ve 7 yazılır. Fark 976 205 − 20 576 = 955 629 olur."
 ],
 "P062-M14": [
  "Zeynep’in parasının 13 katı 125 × 13 = 1 625 liradır. Ablasında bundan 9 lira fazla var. 1 625 + 9 = 1 634 lira."
 ],
 "P062-M15": [
  "Paranın yarısı 12 eş parçanın 6’sıdır. Ahmet 5 parçasını harcamış. Yarıya ulaşmak için gereken tek parça 20 TL’dir. Başlangıçta 12 × 20 = 240 TL vardı."
 ],
 "P063-M01": [
  "Bilinen kısımların toplamı 20 000 + 300 + 40 + 5 = 20 345. Buna 4 000 eklenirse 24 345 olur. Bu sayı 25 000’i geçmez. 5 000 ekleseydik bile 25 345’e ulaşırdık."
 ],
 "P063-M02": [
  "Birler basamağındaki 7 ile on binler basamağındaki 4 yer değiştirir. Yeni sayı 371 504 olur. İlk sayıyı da ekleyelim. 341 507 + 371 504 = 713 011."
 ],
 "P063-M03": [
  "Tabelada 27 889 kişi yazıyor. Yazın nüfus arttığı için 12 304 kişiyi ekleriz. Önce 27 889 + 12 000 = 39 889, sonra 39 889 + 304 = 40 193 kişi."
 ],
 "P063-M04": [
  "Farklı rakamlarla en büyük dört basamaklı tek sayı 9 875’tir. Sonuna 6 koyamayız çünkü 6 çifttir. Eksiltilen miktarı geri ekleyelim. 9 875 + 1 765 = 11 640."
 ],
 "P063-M05": [
  "Önce 6 aile eşit ödeyecekti. Aile başına 1 200 ÷ 6 = 200 TL düşerdi. İki aile ödemeyince 4 aile kaldı. Her biri 1 200 ÷ 4 = 300 TL ödedi. Fark 300 − 200 = 100 TL’dir."
 ],
 "P063-M06": [
  "İlk iki rakam aynı. Yüzler basamağına 7 koyarsak 34 769, soldaki 34 751’den büyüktür. 8 ve 9 da uygundur. Daha küçük rakamlar olmaz. Toplam 7 + 8 + 9 = 24."
 ],
 "P063-M08": [
  "Elif beş yıl sonra 17 olacak. Şimdi 17 − 5 = 12 yaşında. Annesinin bugünkü yaşı bunun üç katı, yani 3 × 12 = 36’dır."
 ],
 "P063-M09": [
  "İkinci gün 120 + 85 = 205 sayfa okur. Üçüncü gün 205 − 63 = 142 sayfa okur. Toplam 120 + 205 + 142 = 467 sayfadır. Geriye 520 − 467 = 53 sayfa kalır."
 ],
 "P063-M10": [
  "7 × 8 = 56. Kalan en fazla 6 olabileceği için M en çok 56 + 6 = 62 olur. 63’ü 7’ye bölersek bölüm 9 çıkar. Oysa şekilde bölüm 8’dir."
 ],
 "P063-M11": [
  "Tolga 12, Ozan 14, Uğur 8 kare boyamış. Ozan’ın 12’den az olması için en çok 11 karesi boyalı kalabilir. 14 − 11 = 3 kare siler.",
  "Uğur en az 13 kareye ulaşmalı. 13 − 8 = 5 kare boyar. Toplam 3 + 5 = 8 değişiklik yeterlidir."
 ],
 "P063-M12": [
  "Her sütunun tepesinden sola doğru bakalım. A 150, B 250, C 100, D 50 satış gösteriyor. İlk ikisi 400, son ikisi 150 eder. Toplam 400 + 150 = 550 otomobil satılmış."
 ],
 "P063-M13": [
  "Beş metrelik tahta beş eş parçaya ayrılmış. Her parça 1 metredir. A üçüncü parçada olduğu için Tahir’in atışı 2 metreyi geçmiş. 9/5 metre, 1 tam 4/5 metredir ve 2 metreden azdır. Diğer atışlar 3 metreyi bile geçerdi."
 ],
 "P063-M14": [
  "Köpek fareden 10 kg, kedi fareden 5 kg ağır. Demek ki köpek kediden 10 − 5 = 5 kg ağırdır. Köpeğin yanına 10 kg daha konunca kedinin yanına 5 + 10 = 15 kg koymalıyız."
 ],
 "P063-M15": [
  "Aynı yaylarda daha ağır cisim yayı daha çok uzatır. Uzamaları yirmide birlerle karşılaştıralım. A 12/20, B 5/20, C 6/20 cm’dir. Küçükten büyüğe 5, 6, 12 sırası B, C, A olur."
 ],
 "P067-M11": [
  "Bölen 13 olduğu için en büyük kalan 12’dir. Bölüneni bulmak için 13 × 24 = 312’ye kalanı ekleriz. En fazla 312 + 12 = 324 olur."
 ],
 "P067-M12": [
  "Sayılar arasındaki artışlar 3, 6, 12 ve 24. Her artış bir öncekinin iki katı. Sıradaki artış 48, yeni sayı 49 + 48 = 97’dir. Soruda rakamların toplamı isteniyor. 9 + 7 = 16."
 ],
 "P067-M13": [
  "2 397’nin birler basamağı 7 olduğu için yukarı yuvarlarız. 2 400’e yalnızca 3 kalmış. 2 407 ise 2 410’a daha yakındır."
 ],
 "P067-M14": [
  "Basit kesirde üstteki sayı alttakinden küçük olmalı. 15’ten küçük en büyük doğal sayı 14’tür. Hangi sayıdan 3 çıkarsa 14 kalır? 14 + 3 = 17."
 ],
 "P067-M15": [
  "OLASILIK kelimesindeki harfleri altlarındaki rakamlarla eşleştir. K 6, A 3, S 4 ve L 2 olur. KAS 634, AL 32’dir. 634 × 30 = 19 020 ve 634 × 2 = 1 268. Toplam 20 288 olur."
 ],
 "P067-M16": [
  "Zeynep’e 11 pay, Halime’ye 5 pay verilmiş. Aradaki fark 11 − 5 = 6 pay. Bir pay 90 ÷ 18 = 5 TL olduğundan fark 6 × 5 = 30 TL’dir."
 ],
 "P067-M17": [
  "Aynı yolu en kısa sürede bitiren kazanır. Bir saati ne kadar çok eş parçaya bölersek tek parça o kadar kısa olur. 15 en büyük payda olduğu için 1/15 saat en kısa süredir. Bu da Ahmet’in süresidir."
 ],
 "P067-M19": [
  "22.42’den 6 saat sonrasını bulalım. Gece yarısını geçerek ertesi gün 04.42’ye geliriz. 25 dakikanın 18’i bizi 05.00’e getirir. Kalan 7 dakika ile varış 05.07 olur."
 ],
 "P067-M20": [
  "İki küçük üçgen bir kare eder. Yarım kareleri eşleştirip üstten alta doğru her sıradaki boyalı alanı sayalım. 2 + 7 + 8 + 7 + 5 + 8 + 7 + 2 = 46 kare. Her kare iki üçgen olduğundan 46 × 2 = 92 üçgen gerekir."
 ],
 "F003-Q003": [
  "Mıknatısın iki kutbu vardır. Pusulada kullanılır ve nikeli çeker. Kırılan parçalar da mıknatıs olur. Sıra Y, D, Y, D."
 ],
 "F003-Q004": [
  "Karşılıklı uçlara bak. I ve IV’te farklı kutuplar birbirini çeker. II ve III’te aynı kutuplar birbirini iter."
 ],
 "F003-Q005": [
  "Kuzeyi gösteren mıknatıslı iğne pusulada bulunur. C’deki yuvarlak araç pusuladır."
 ],
 "F003-Q006": [
  "İki takım da ipi kendi tarafına çekmeye çalışıyor. Bu yüzden ikisi de çekme kuvveti uyguluyor."
 ],
 "F003-Q007": [
  "Akciğerlere zarar veren sigara yolunu izle. Trafik kazasına yol açabilen alkolü seçince 2’ye ulaşırsın."
 ],
 "F003-Q008": [
  "Yol aynı olduğundan en kısa süreyi ara. Yeşil araç 59 dakikayla en hızlısıdır."
 ],
 "F003-Q009": [
  "Yeşilay, sigara ve alkol gibi bağımlılık yapan maddelerin zararlarıyla mücadele eder."
 ],
 "F003-Q010": [
  "Çarpan araba ezilebilir, hamur çiçeğe dönüşür ve ceviz kırılır. Üçünde de şekil değişir."
 ],
 "F003-Q011": [
  "Geç saatte yemek yemeyi önermek, sorudaki düzenli beslenme hedefiyle uyuşmaz."
 ],
 "F003-Q012": [
  "Buğday, ayçiçeği ve pirinç bitkidir. Bunlar 1, 4 ve 6’dır. Balı da arılar ürettiği için hayvansal gruba koyarız."
 ],
 "F003-Q013": [
  "Cips genellikle çok tuzlu, kola ise çok şekerlidir. Bu ikili I ve IV’tür."
 ],
 "F003-Q014": [
  "Sağlığı korumak için sık sık ilaç alınmaz. İlaç gerektiğinde doktorun önerisiyle kullanılır."
 ],
 "F003-Q015": [
  "Süt iyi bir kalsiyum kaynağıdır. Balıktan da fosfor alırız."
 ],
 "F003-Q016": [
  "Et, yumurta ve süt ürünlerinin ortak özelliği büyümeye yardımcı olan proteince zengin olmalarıdır."
 ],
 "F003-Q017": [
  "Yağ miktarının fazla olması karbonhidratın da fazla olduğunu göstermez. Patates ve buğday karbonhidrat kaynaklarıdır."
 ],
 "F003-Q018": [
  "En yüksek sütun karbonhidrata ait. Buğdaydan yapılan makarnada bol karbonhidrat bulunur."
 ],
 "F003-Q020": [
  "Çok eski zamanlardan kalan kemik ve diş gibi korunmuş canlı kalıntılarına fosil denir."
 ],
 "F003-Q021": [
  "Dünya kendi etrafında döndüğü için gece ve gündüz sürer. Güneş çevresinde dolanmadığında mevsimler değişmez."
 ],
 "F003-Q022": [
  "Kayaçlar minerallerden oluşur ve mineralleri farklı olabilir. Ufalanınca toprak oluşumuna katılırlar. Kayaçları çıkarmak her zaman kolay değildir."
 ],
 "F004-Q003": [
  "Gaz lambasının fitili yanarak ışık verir. Elektrikle çalışan floresan daha sonra icat edilmiştir. Floresan da biraz ısınır, bu yüzden I ve III doğrudur."
 ],
 "F004-Q004": [
  "Yeni etikette A’dan G’ye kadar harfler var. Aynı dolabın eski A+++ sınıfı yeni etikette D olmuş. En verimli sınıf A’dır."
 ],
 "F004-Q005": [
  "L karanlık tarafa geçmek üzere, M ise zaten karanlıkta. K bir tam dönüşten sonra yine aydınlıkta olur. I ve III doğru."
 ],
 "F004-Q006": [
  "LED en az enerji harcayıp en uzun süre çalışıyor. Akkor lamba ise en çok enerjiyi harcayıp en kısa süre çalışıyor."
 ],
 "F004-Q007": [
  "Sedat karbonhidrat için patates ve tatlıyı, Elif vitamin için sebze ve salatayı, Zeynep protein için tavuğu seçer. Sıra 2, 3, 1."
 ],
 "F004-Q008": [
  "Elekte küçük taneler geçer, büyükler kalır. Un ve pirinç, toz şeker ve nohut, çakıl ve kum bu yolla ayrılır."
 ],
 "F004-Q009": [
  "Elektrik üretiminde kullanılan kömürün sütunu, heykelde kullanılan mermerinkinden yüksek. Bu yüzden kömür için “daha az” denemez."
 ],
 "F004-Q010": [
  "Taşın kütlesini bulmak için su dolu kabın kütlesini çıkar. 340 − 240 = 100 g eder. 220 g su ve taşın toplamıdır."
 ],
 "F004-Q011": [
  "Anahtar kapalı ve kablo sağlam. Tellerden biri ampulün metal yanına, diğeri altına değdiği için devre tamamlanır."
 ],
 "F004-Q012": [
  "Arabalara soldan sağa N ve S yerleştir. İlkinde soldaki S çeker, sağdaki S iter. İkincide çekmeler dengelenir. Üçüncüde soldaki N iter, sağdaki N çeker."
 ],
 "F006-Q003": [
  "Üst üste biriken katmanlarda önce alttaki oluşur. Bu yüzden alt katmandaki fosiller genellikle daha eskidir."
 ],
 "F006-Q004": [
  "1 numaralı ok Dünya’nın kendi çevresinde dönüşünü gösterir. Bu dönüşle gece ve gündüz birbirini izler."
 ],
 "F006-Q005": [
  "Yapıcı ve onarıcı besinler proteinlerdir. Örneğin saf şeker protein içermez. Bu nedenle her besinde protein bulunduğunu söyleyemeyiz."
 ],
 "F006-Q006": [
  "Tereyağı yağlar grubundadır. Az tüketilmesi gereken yağlar besin piramidinin en üstünde yer alır."
 ],
 "F006-Q007": [
  "Peyniri tuzlayabilir, üzümü kurutabilir, bezelyeyi dondurabiliriz. Üçü de besinleri saklama yöntemidir."
 ],
 "F006-Q008": [
  "Mıknatıs pusulada yön bulmaya, maglev trenini rayın üzerinde tutmaya ve elektrik motorunu döndürmeye yarar."
 ],
 "F006-Q009": [
  "Bir topa vurunca yönünü değiştirebilirsin ama topa madde eklemiş olmazsın. Kuvvet kütleyi artırmaz."
 ],
 "F006-Q010": [
  "Mıknatıs bölününce her parça iki kutuplu olur. Dış uçlar aynı kaldığı için iki parça da soldan sağa S ve N olur."
 ],
 "F006-Q011": [
  "Boş kap 50 g, dolu kap 150 g gelir. Meyve suyunun net kütlesi 150 − 50 = 100 g olur. Yalnız I doğru."
 ],
 "F006-Q012": [
  "Sıvının belirli hacmi vardır. Gaz bulunduğu kabı doldurduğu için belirli hacmi yoktur. b ile c yer değiştirmeli."
 ],
 "F006-Q013": [
  "2 numaralı ok sıvıdan katıya geçişi yani donmayı gösterir. Bulut oluşurken su buharı küçük damlacıklara dönüşür."
 ],
 "F006-Q014": [
  "Kumla çakılı elekle ayırırız. Unun içinden demiri mıknatısla alırız. Pirinci sudan süzerek ayırırız. Bağlantı sırası 3, 1, 2 olur."
 ],
 "F006-Q015": [
  "Uçak gürültüsü ve açık hava sinemasından gelen yüksek ses çevreyi rahatsız edebilir. Yalıtım ise sesi azaltır."
 ],
 "F006-Q016": [
  "Fazla ışık göçmen kuşları ve yavru kaplumbağaları yanlış yöne götürebilir. Gece avlanan hayvanların da işini zorlaştırabilir."
 ],
 "F006-Q017": [
  "Kapalı anahtar elektriğin geçmesine izin verir. Bu yüzden ampulün yanmamasını açıklayamaz."
 ],
 "F007-Q003": [
  "1 dönme, 2 dolanmadır. Dönme gece ve gündüzü, ayrıca gün içinde gölge boyunun değişmesini sağlar. Dolanma ve eksen eğikliği mevsimleri oluşturur. Sıra Y, D, D."
 ],
 "F007-Q004": [
  "Fosiller geçmişte yaşayan canlıları tanıtır. Gelecekte hangi türlerin yok olacağını kesin olarak gösteremez."
 ],
 "F007-Q005": [
  "Yalnız protein almak diğer besin ihtiyaçlarını karşılamaz. Dengeli beslenmek için farklı gruplardan yemeliyiz. Yalnız 2 yanlıştır."
 ],
 "F007-Q006": [
  "Enerjiyi pil sağlar, parçaları kablo bağlar, akımı anahtar kontrol eder. Ampulün ışık verme görevi listede yok."
 ],
 "F007-Q007": [
  "Kablolar kesintisiz bir yol oluşturuyorsa anahtar olmadan da ampul yanabilir."
 ],
 "F007-Q008": [
  "Cam şişeler, metaller ve atık piller ayrı ayrı toplanıp uygun tesislerde geri dönüştürülebilir."
 ],
 "F007-Q009": [
  "Ali topu hızlandırıyor. Mehmet yönünü değiştiriyor. Sonra yerle sürtünme topu yavaşlatıp durduruyor."
 ],
 "F007-Q010": [
  "1 suyu, 6 karbonhidratı gösterir. Su düzenleyici, karbonhidrat enerji vericidir. Büyüme ve gelişmede temel yapıcı görev proteinlerindir."
 ],
 "F007-Q011": [
  "İki kuzey kutbunu yaklaştırırsan birbirlerini iterler. Çekme farklı kutuplar arasında olur."
 ],
 "F007-Q012": [
  "Tahta kaşık da can simidi gibi suyun yüzeyinde kalır."
 ],
 "F007-Q013": [
  "Sütün litresini dereceli kapla, un ve şekerin gramını mutfak tartısıyla ölçeriz. Yumurta ve portakalı sayabiliriz."
 ],
 "F007-Q014": [
  "Dondurma katıdan sıvıya geçerek erir. Diğer örneklerde sıvı buharlaşarak gaza dönüşür."
 ],
 "F007-Q015": [
  "Ekran göz alacak kadar parlak olmamalı ve Güneş’e doğrudan bakılmamalı. Elin gölgesi yazıya düşmesin diye ışık karşı taraftan gelmeli. 1 ve 3 doğru."
 ],
 "F007-Q016": [
  "İş makinelerinin gürültüsü ses kirliliğine yol açar. Öteki örnekler ışıkla ilgilidir."
 ],
 "F007-Q017": [
  "Bulaşıkları makineye koymadan önce akan suyla durulamak fazladan su harcatır."
 ],
 "F008-Q002": [
  "Fosilleri paleontologlar inceler ve geçmişteki canlıları tanır. Bazen yalnız bir diş kalır. Bu yüzden II yanlış, I ve III doğrudur."
 ],
 "F008-Q003": [
  "Güneş’in doğuda daha erken batması Dünya’nın kendi ekseninde dönmesiyle ilgilidir. Gece ve gündüzü de bu dönme oluşturur."
 ],
 "F008-Q004": [
  "Mercimek ve fasulye bitkilerden elde edilir. İkisinde de protein olması bitkisel besinlerde protein bulunabildiğini gösterir."
 ],
 "F008-Q005": [
  "Sigara dumanı çevredeki insanların da soluduğu havaya karışır. Bu yüzden yalnız içene zarar verdiği söylenemez."
 ],
 "F008-Q006": [
  "Raket topun yönünü değiştirir, aşağı inen kaya hızlanır, fren yapan araba yavaşlar."
 ],
 "F008-Q007": [
  "Mıknatıs demir tozunu çeker. Bakır, plastik ve camı çekmez. Yalnız Ömer’in gözlemi doğru."
 ],
 "F008-Q008": [
  "Isı sıcak olandan soğuk olana geçer. Sıcak şerbet ısı verir ve soğuk su ısı alır."
 ],
 "F008-Q009": [
  "Süzgeç pirinci tutar, elek taşları topraktan ayırır, mıknatıs demir tozunu tuzun içinden çeker."
 ],
 "F008-Q010": [
  "Suyu boşa akıtmamak su tasarrufuyla ilgilidir. Diğer üç slogan atıkları yeniden değerlendirmeyi anlatır."
 ],
 "F008-Q011": [
  "Baca filtresi dumanın içindeki kirleticileri tutar. Kamyon, tren ve fabrika gürültüsünü azaltmaz."
 ],
 "F008-Q012": [
  "Görseldeki anahtar, devreyi açıp kapatarak elektriğin geçişini kontrol eder."
 ],
 "F008-Q013": [
  "İğneler ancak mıknatıs N’ye kadar yaklaşınca hareket ediyor. Demek ki mıknatıs belirli bir uzaklıktan etkili olabiliyor."
 ],
 "F008-Q014": [
  "Son iki kap arasında iki yeni küp var. Su seviyesi 850 − 650 = 200 mL yükselmiş. Bir küp 200 ÷ 2 = 100 mL yer kaplar."
 ],
 "F008-Q015": [
  "İki tel de pilin aynı ucuna bağlanmış. Bir teli artı, diğerini eksi kutba bağlayarak devreyi tamamlamalıyız."
 ],
 "F008-Q016": [
  "K, 20 °C ile sudan daha soğuktur. Sıcaklığı artarken sudan ısı alır. Bu yüzden K için “ısı veren” denemez."
 ],
 "F012-Q003": [
  "Kurşun bazı zararlı ışınların geçişini azaltır. Bu nedenle radyasyondan korunmak için kullanılır."
 ],
 "F012-Q004": [
  "Güneş’in gün içinde yer değiştiriyor gibi görünmesi Dünya’nın kendi ekseninde dönmesinden kaynaklanır."
 ],
 "F012-Q005": [
  "Her canlı fosilleşmez, bu yüzden I yanlış olmalı. Fosil oluşması uzun sürdüğünden IV doğru olmalı. İkisi ters işaretlenmiş."
 ],
 "F012-Q006": [
  "Yumurtanın kabuğu kırılınca şekli değişir. Serbest bırakılan top ise yere doğru düşerken hızlanır."
 ],
 "F012-Q007": [
  "Mıknatıs A’yı çektiği için A demir ataş olabilir. B çekilmediği için kumaş olabilir."
 ],
 "F012-Q008": [
  "Panoları sürekli aydınlatmak gereksiz ışık oluşturur. Zaman ayarlı lambalar ve ışığı gereken yere yöneltmek ise kirliliği azaltır."
 ],
 "F012-Q009": [
  "B’de karşılıklı uçların ikisi de S’dir. Birbirlerini ittikleri için araba sağa, yani doğuya gider."
 ],
 "F012-Q010": [
  "Yoğurda dışarıdan su eklemek içinde önceden su bulunduğunu göstermez. Diğer örneklerde besinin kendi suyu ayrılıyor."
 ],
 "F012-Q011": [
  "Çay bardakta bardağın şeklini alır, dökülünce masaya yayılır. Sıvıların kendilerine ait sabit bir şekli yoktur."
 ],
 "F012-Q012": [
  "Reçel ve üzüm şeker içerir. Su ve mineraller düzenleyicidir, proteinler yaraların iyileşmesine yardım eder. Sıra Y, D, D olur."
 ],
 "F012-Q013": [
  "Tüm meyveler 1500 g, iki elma 600 g geliyor. İki armut 1500 − 600 = 900 g gelir."
 ],
 "F012-Q014": [
  "Sıcak su eklenince sıcaklık 40 °C’nin üzerine çıkmalıdır. Seçeneklerde bunu sağlayan tek değer 45 °C."
 ],
 "F012-Q015": [
  "Kolonya ve gazoz sıvı, hava gazdır. Un ve tuz küçük taneli olsalar da katıdır. Katı olmayanlar 2, 5 ve 6’dır."
 ],
 "F012-Q016": [
  "Kar odadan ısı alıp katı hâlden sıvı hâle geçer. Bu değişime erime denir."
 ],
 "F012-Q017": [
  "Un deliklerden geçerken nohutlar üstte kalır. İki farklı boydaki katıyı böyle ayırmaya eleme denir."
 ],
 "F012-Q018": [
  "A’daki lamba ışığı doğrudan aşağıya, yola gönderiyor. Diğerlerinde ışık yana ya da gökyüzüne gidiyor."
 ],
 "F012-Q019": [
  "B’de pilin iki kutbu devreye bağlı ve kablolar sağlam. Anahtar kapanınca elektrik ampulden geçebilir."
 ],
 "F012-Q020": [
  "Sebze ve meyveleri mevsiminde taze tüketmek sağlıklı bir seçimdir. Öğünlerde çeşitlilik de önemlidir."
 ],
 "F012-Q021": [
  "Giysileri çöpe atınca yeniden kullanamayız. Diğer seçeneklerde suya, ekmeğe ve kavanoza yeniden kullanım alanı bulunmuş."
 ],
 "F012-Q022": [
  "Aziz Sancar, hücrelerin hasar gören DNA’yı nasıl onardığını araştırarak Nobel Kimya Ödülü kazandı."
 ],
 "F017-Q003": [
  "Üçgen karpuzda bol bulunan suyu gösteriyor. Kurutma su miktarını azaltır ama besindeki suyun tümünü yok etmez."
 ],
 "F017-Q004": [
  "Proteinler yaralanan dokularımızın onarımına ve mikroplara karşı bizi koruyan antikorların yapımına katılır."
 ],
 "F017-Q005": [
  "A kuzeyse B güneydir. B ile C çekiştiğinden C kuzey, D güney olur. D ile E itiştiğinden E güney, F kuzeydir. B ile E iter, C ile F de iter. I ve III doğru."
 ],
 "F017-Q006": [
  "Boşluğa kapalı anahtar, kablo ya da sağlam bir lamba bağlanırsa devrede kesinti kalmaz. Üç durumda da A yanar."
 ],
 "F017-Q007": [
  "Kütle ve hacmi olan maddeye gölge örnek olmaz. Kütle litreyle ölçülmez. Brüt kütle için net kütleye dara eklenir. Düzensiz katının hacmini suyla ölçebiliriz. Sıra D, Y, D, Y, D."
 ],
 "F017-Q008": [
  "Sol elle yazarken ışık sağdan gelmeli. III’te ekranlara karanlıkta bakılması önerilmiş, bu da yanlış. Yalnız I ve IV uygun aydınlatmayı anlatıyor."
 ],
 "F017-Q009": [
  "Plak ses kaydı taşır, bu yüzden mavi olur. Hoparlör, stetoskop ve işitme cihazı sesi daha güçlü duymamızı sağlar, bunlar kırmızı olur."
 ],
 "F017-Q010": [
  "Pınar dışarıdan kapıyı kendine çeker, binince içeriden yine kendine çeker. I yanlış. Futbolcu topun yönünü, Mehmet hamurun şeklini değiştirir. II ve III doğru."
 ],
 "F017-Q011": [
  "Bir bilye 400 − 300 = 100 mL yer kaplar. Üç bilye ile seviye 200 + 300 = 500 mL’ye çıkardı. Boru 400 mL’de başladığından 100 mL taşar."
 ],
 "F017-Q012": [
  "Güneş doğuda önce doğar. Haritada Şanlıurfa en doğuda olduğundan 05.02, Kastamonu ortada olduğundan 05.10, İzmir en batıda olduğundan 05.45 ile eşleşir."
 ],
 "F018-Q003": [
  "Dünya rezervinin büyük bölümü Türkiye’de bulunan maden bordur."
 ],
 "F018-Q004": [
  "Hayvanlar ormandaki doğal yaşamın bir parçasıdır. Ormanda yaşamalarını engellemek ormanı korumaz."
 ],
 "F018-Q005": [
  "Dünya eğik ekseniyle Güneş çevresinde dolanırken bölgelerin aldığı ışık değişir. Böylece mevsimler oluşur."
 ],
 "F018-Q006": [
  "İki renk iki kutbu gösteriyor. Aynı renkli uçlar itiyor, farklı renkli uçlar çekiyor. Mıknatısın iki kutuplu olduğunu anlayabiliriz."
 ],
 "F018-Q007": [
  "Hamura biçim verirken şekli değişir. Düz ipi yuvarlak yaparken de kuvvet aynı etkiyi gösterir."
 ],
 "F018-Q008": [
  "Ekmek su kaybedince kurur. Karpuzdan ve portakaldan da su çıkar. Üç gözlem besinlerde su bulunduğunu gösterir."
 ],
 "F018-Q009": [
  "Gaz lambası yakıtla çalışır ve elektrikli akkor, floresan ve LED lambalardan önce kullanılmaya başlanmıştır."
 ],
 "F018-Q010": [
  "Kayaç ve toprak taş küreyi, görünmez örtü hava küreyi, denizler ve yer altı suları su küreyi anlatır."
 ],
 "F018-Q011": [
  "İnce ve ses geçiren camlar trafik gürültüsünün eve kolayca girmesine yol açar. Bu yüzden gürültüye karşı önlem sayılmaz."
 ],
 "F018-Q012": [
  "Parlak reklam tabelaları ve gündüz açık kalan sokak lambaları gereksiz ışık yayar. Bunlar L ve N panolarıdır."
 ],
 "F018-Q013": [
  "A’da teller hem pilin iki ucuna hem ampulün gerekli bağlantı noktalarına ulaşır. Böylece elektrik kesintisiz dolaşabilir."
 ],
 "F018-Q014": [
  "Enerjiyi sağlayan pil, elektrik enerjisini ışığa dönüştüren ampuldür. Bu iki ad yer değiştirirse tablo düzelir."
 ],
 "F018-Q015": [
  "Buz eriyebilmek için çevresinden ısı alır. Bu nedenle dışarıya ısı verdiğini söyleyemeyiz."
 ],
 "F018-Q016": [
  "Un için boş tepsiyi çıkar. 900 − 300 = 600 g. Şeker eklenince tartı 1500 − 900 = 600 g artmış. İkisi de 600 g."
 ],
 "F018-Q017": [
  "Kolonya buharlaşarak havaya karışmış. Buharlaşma sıvıdan gaz hâline geçiştir."
 ],
 "F018-Q018": [
  "Mıknatıs demir tozunu çekerken odun talaşını çekmez. Böylece bu iki maddeyi ayırırız."
 ],
 "F018-Q019": [
  "Sadece sevdiğimiz yemeği seçmek diğer yemeklerin artmasını engellemez. İsrafı önlemek için ihtiyacımız kadar alırız."
 ],
 "F018-Q020": [
  "Kutular farklı atıkları ayrı toplamak içindir. Atık miktarını artırmak geri dönüşümün amacına aykırıdır."
 ],
 "F018-Q021": [
  "Dengeli beslenmek için farklı besinlerden düzenli olarak ihtiyacımız kadar tüketiriz."
 ],
 "F018-Q022": [
  "Deri altında biriken yağ tabakası ısı kaybını azaltır ve kutup ayısının sıcak kalmasına yardım eder."
 ],
 "F021-Q002": [
  "Daha çok özel araç yolda daha çok motor ve korna sesi demektir. Bu uygulama gürültüyü artırabilir."
 ],
 "F021-Q003": [
  "Gereksiz ışık kaplumbağaları şaşırtır, yıldızların görülmesini zorlaştırır ve insanları yorabilir. Üçü de olumsuz etkidir."
 ],
 "F021-Q004": [
  "Katı görünen et ve patateste bile su vardır. Listedeki altı besinin tümü su içerir."
 ],
 "F021-Q005": [
  "Afiş fosilin tanımını, oluşumunu ve verdiği bilgileri anlatıyor. En sık bulunan fosil türü hakkında bilgi yok."
 ],
 "F021-Q006": [
  "Muslukları onarmak ve kullanılmadığında kapatmak su kazandırır. Tasarruflu ampul ise elektrik tasarrufu sağlar. I ve II doğru."
 ],
 "F021-Q007": [
  "III. yay kısalmış, yani M sola itilmiş. Karşı karşıya gelen aynı kutuplar itiştiği için M bir mıknatıs olabilir."
 ],
 "F021-Q008": [
  "Atıkları işleyerek üretime katmak geri dönüşümdür. Kaynakları yalnız ihtiyaç kadar kullanmak bilinçli tüketimdir."
 ],
 "F021-Q009": [
  "2’de su buhara dönüşüyor. Su buharlaşırken çevresinden ısı alır. Isı verdiği bilgisi yanlıştır."
 ],
 "F021-Q010": [
  "I’de anahtar açık, III’te pil yok. II ve IV’te pil var ve elektrik yolu kesintisiz olduğu için ampuller yanar."
 ],
 "F021-Q011": [
  "Karbonhidrat enerji verir, protein büyümeye yardım eder, su düzenleyicidir. Yapım ve onarım yağın temel görevi değildir. Sıra D, Y, D, D."
 ],
 "F021-Q012": [
  "1 günlük dönmedir, gece ve gündüzle günlük sıcaklık farklarını oluşturur. 2 ise bir yılda tamamlanır. I ve III doğru."
 ],
 "F021-Q013": [
  "Soldaki S’nin arabayı çekmesi için I kuzey, II güney olmalı. Sağdaki mıknatıs da arabayı itsin diye yakın ucu güney, uzak ucu III kuzey olmalı."
 ],
 "F021-Q014": [
  "Bakır suya batar, suyu emmez ve mıknatıs tarafından çekilmez. Mantar yüzer, kâğıt su emer, iğneyi mıknatıs çeker."
 ],
 "F021-Q015": [
  "Hareketle aynı yönde uygulanan kuvvet hızlandırır. Bu yüzden önce Y yoluna gir. Kuvvet şekli değiştirebildiği için D yolundan 3’e ulaş."
 ],
 "F021-Q016": [
  "Boş kap 150 g gelir. Su başlangıçta 400 mL’dir. Taş suyu 500 − 400 = 100 mL yükseltmiş. I ve IV doğru."
 ],
 "F022-Q003": [
  "Kayaçların içindeki mineraller renk, sertlik ve parlaklık bakımından farklıdır. Bu farklar kayaçlara da yansır."
 ],
 "F022-Q004": [
  "Demir dayanıklı olduğu için inşaatlarda ve parmaklıklarda kullanılır."
 ],
 "F022-Q005": [
  "Bir tam dönüş bir gündür. Bu günün içinde bir gece ve bir gündüz yaşanır. “Bir gece ve bir gün” ifadesinde gündüz yerine gün yazılmış."
 ],
 "F022-Q006": [
  "Vücudumuzun büyük bölümünü oluşturan ve düzenleyici görev yapan madde sudur."
 ],
 "F022-Q007": [
  "Tazeliğe önem veren Elif’in mısır alırken tazesini tercih etmesi beklenir. Konserve seçmesi bu ipucuna uymaz."
 ],
 "F022-Q008": [
  "Her besinden bol bol almak yiyeceklerin artmasına ve bozulmasına yol açabilir."
 ],
 "F022-Q009": [
  "Yay oku hızlandırır, düşen saksı giderek hızlanır, kürekçi de kayığı hızlandırabilir. Ortak etki hızlanmadır."
 ],
 "F022-Q010": [
  "I ve III’te farklı kutuplar karşılıklı olduğundan yaklaşırlar. II’de iki S kutbu birbirini ittiğinden uzaklaşırlar. Üç ok çifti de doğru."
 ],
 "F022-Q011": [
  "Demir ve nikel mıknatıs tarafından çekilir. Demir zımba teli 1, nikel çatal 5 ve demir tozu 6’dır."
 ],
 "F022-Q012": [
  "Kulak çubuğu su yüzeyinde kalabilir. Cam misket, metal ataş ve madeni para suya bırakıldıklarında batar."
 ],
 "F022-Q014": [
  "Su donarken çevresine ısı verir. Elimizin ısınması, ekmeğin kızarması ve yağın erimesi için ısı almaları gerekir."
 ],
 "F022-Q015": [
  "Önce süzerek suyu ayır. Süzgeçteki kum ve demir tozuna mıknatıs yaklaştırınca yalnız demir çekilir."
 ],
 "F022-Q017": [
  "Yalnız ihtiyaç duyulan yeri yeterince aydınlatmak ve binaların dış ışıklarını azaltmak kirliliği önler. Uygun iki öneri var."
 ],
 "F022-Q018": [
  "Ağaçlar ve yalıtım gürültüyü azaltır. Gereksiz korna ve sirenden kaçınmak da yardımcı olur. Yüksek sesle müzik ise gürültüyü artırır. I, II ve IV doğru."
 ],
 "F022-Q019": [
  "Kablo, duy ve anahtar görünüyor. Ampule enerji verecek pil çizilmemiş."
 ],
 "F022-Q020": [
  "Güneşte kayısının içindeki su buharlaşır. Kayısının kuruyup küçülmesi içinde su olduğunu gösterir."
 ],
 "F022-Q021": [
  "Dengeli beslenmek için tek besin türüyle yetinmeyiz. Farklı gruplardan yeterli miktarda tüketiriz."
 ],
 "F022-Q022": [
  "Daha soğuk su eklenince sıcaklık 23 °C’nin altına iner. Seçeneklerde yalnız 20 °C buna uygundur."
 ],
 "F023-Q002": [
  "Havayla uzun süre temas çürümeyi kolaylaştırır. Kalıntının hızla örtülmesi fosilleşme şansını artırır."
 ],
 "F023-Q003": [
  "Limana yanaşan gemi durmak için yavaşlar. Limana yaklaşması tek başına yön değiştirdiğini göstermez."
 ],
 "F023-Q004": [
  "X ekmekteki karbonhidrat, Y düzenleyici vitamin, Z yapıcı proteindir. Vitamin enerji vermez. Et ve yumurtadan protein alırız. I ve III doğru."
 ],
 "F023-Q005": [
  "Una sonradan eklenen su, unun kendi içinde su bulunduğunu kanıtlamaz."
 ],
 "F023-Q006": [
  "Aşırı ve yanlış yerde aydınlatma ışık kirliliğini oluşturur. Soruda kirliliğin sonucu olmayan, yani nedenini anlatan cümleyi arıyoruz."
 ],
 "F023-Q007": [
  "Megafon konuşan kişinin sesini güçlendirir. Böylece uzaktakiler de onu duyabilir."
 ],
 "F023-Q008": [
  "Şeker, su ve gümüşü çıkar. Karışım olan ayran üst ortada, çorba sol altta ve salata sağ altta kalır."
 ],
 "F023-Q009": [
  "Kolonya elimizden ısı alarak buharlaşır. Sıvı gaz hâline geçtiği için elimiz kurur."
 ],
 "F023-Q010": [
  "Havanın sabit şekli yoktur, akabilir ve sıkıştırılabilir. Süt ve zeytinyağı ise kolayca sıkıştırılamaz."
 ],
 "F023-Q011": [
  "Tuz suda çözündüğü için suyla birlikte süzgeçten geçer. Bu karışımı süzerek ayıramayız."
 ],
 "F023-Q012": [
  "Boş kap 40 g, su 120 − 40 = 80 g. Bilye 150 − 120 = 30 g gelir ve 100 − 80 = 20 mL yer kaplar. II, III ve IV doğru."
 ],
 "F023-Q013": [
  "X 100, Z 80 derecedir. Sıcak olan X, Z’ye ısı verdiği için X’in sıcaklığı düşer."
 ],
 "F023-Q014": [
  "1’de N ile S birbirini çeker, aralık azalır. 2’de iki N birbirini iter, aralık artar."
 ],
 "F023-Q015": [
  "İlk üç işaret doğru. Mıknatıs dokunmadan da çektiği için son işaret D olmalıydı. Murat 3 × 25 − 5 = 70 puan alır."
 ],
 "F023-Q016": [
  "1 dönmedir ve geceyle gündüzü oluşturur. 2 dolanmadır, eksen eğikliğiyle birlikte kışın gecelerin uzamasında etkilidir. Güneş ışınlarının geliş açısı değişir. I ve II doğru."
 ],
 "F024-Q003": [
  "İlk iki bilgi doğru. Dünya kendi ekseninde bir günde döner ve geceyle gündüz bu dönüşten oluşur. Son iki bilgi yanlış. Sıra sarı, sarı, mavi, mavi."
 ],
 "F024-Q004": [
  "Işık doğrudan gözümüze gelmemeli. Uygun güneş gözlüğü de gözümüzü korur. Az ya da fazla ışığın gözü yorduğunu belirten II doğrudur."
 ],
 "F024-Q005": [
  "Et, süt ve yumurta protein bakımından zengindir. Limon ise C vitaminiyle öne çıkar."
 ],
 "F024-Q006": [
  "İlk resimde araba ileri itiliyor, ikincide çocuk arkadaşının giysisini çekiyor, üçüncüde dolap itiliyor."
 ],
 "F024-Q007": [
  "Diş fırçalarken suyu açık bırakmak ve çamaşır makinesini dolmadan çalıştırmak israftır. Orta soldaki ve sağ alttaki kutuları çıkar."
 ],
 "F024-Q008": [
  "Pusulada ve elektronik araçlarda mıknatıs bulunabilir. Plastik mıknatısa yapışmaz. Sıra D, Y, D."
 ],
 "F024-Q009": [
  "Gürültü işitmeye ve uykuya zarar verebilir, kalp ve solunum hızını etkileyebilir. Karaciğer rahatsızlığı bu örneklerden farklıdır."
 ],
 "F024-Q010": [
  "1 numaralı pil enerji sağlar. 5 numaralı kablo ise devredeki parçaları birbirine bağlar. Bu iki görev yer değiştirmeli."
 ],
 "F024-Q011": [
  "Cam şişe, gazete kâğıdı ve plastik kutu geri dönüşüm kutularına ayrılabilir. Üçü bu gruptadır. Yapraklar ise kompost yapılabilir."
 ],
 "F024-Q012": [
  "Demir tozunu mıknatıs çeker, kum ve çakıl elekle ayrılır, kumlu su süzülür. Sıra 1-c, 2-a, 3-b."
 ],
 "F024-Q013": [
  "Yalnız II’de anahtar açık olduğu için elektrik yolu kesiliyor. III’te anahtar olmasa da yol tamamlanmış."
 ],
 "F024-Q014": [
  "Dengeli beslenme tanımı doğru. Sigara ve alkol bağımlılık yapabilir. Sadece bir besin grubu yeterli olmaz. D, D, Y yoluyla 2’ye ulaşırız."
 ],
 "F024-Q015": [
  "Toprak katı, kolonya sıvı, oksijen gazdır. Böylece her biri doğru dala yerleşir."
 ],
 "F024-Q016": [
  "Çınar geceleri aydınlatmanın azaltılmasını öneriyor. Ada gereğinden fazla ışığın kirlilik oluşturduğunu söylüyor. İkisi de doğru."
 ],
 "F024-Q017": [
  "Demir binalarda, alüminyum uçaklarda, bakır kablolarda, altın mücevherlerde kullanılır. Eşleşme 1-b, 2-d, 3-c, 4-a."
 ],
 "F025-Q003": [
  "Üçüncü basamakta protein ağırlıklı yapıcı ve onarıcı besinler var. Düzenleyici sebze ve meyveler ikinci basamakta."
 ],
 "F025-Q004": [
  "Sağlam ambalaj, ürünün tarihleri ve gerekli izinler kontrol edilir. En pahalı ürünün en sağlıklı olacağı söylenemez. I, III ve IV seçilir."
 ],
 "F025-Q005": [
  "Dördüncü menüde balık, salata ve su birlikte bulunuyor. Bu menü kızartma ve şekerli içeceklerin fazla olduğu menülerden daha dengeli."
 ],
 "F025-Q006": [
  "Kâğıt suyu emip batabilir, demir bilye su emmeden batar. III ve IV bu özelliklere uyar. Ancak Kerem bilyeyi suya koymadığından IV’ü deneyde doğrudan gözlemlememiştir."
 ],
 "F025-Q007": [
  "Yağın brüt kütlesi 200 + 800 = 1000 g. Pekmez 1250 − 150 = 1100 g. Su kabı 1650 − 1100 = 550 g."
 ],
 "F025-Q008": [
  "Araba sağa gidiyor. Arkadaki K’den çekmek yavaşlatır, itmek hızlandırır. Öndeki L’den itmek hareketin tersine olur. I ve III doğru."
 ],
 "F025-Q009": [
  "Basit pilli devrede ampul, kablo ve anahtar kullanılabilir. Prize gerek yoktur."
 ],
 "F025-Q010": [
  "Metin denizlere karışan plastik miktarını ve gelecekte ne kadar artabileceğini anlatıyor. Ana konu okyanus kirliliğinin tehlikeli boyutlara ulaşmasıdır."
 ],
 "F025-Q011": [
  "Karalar kayaçlardan oluşur. Kayaçların özellikleri farklıdır. Fosiller geçmişi anlatır ve eski canlıların kalıntıları fosil olabilir. Sıra D, Y, Y, D."
 ],
 "F025-Q012": [
  "Aynı aydınlığı sağlamak için floresan lamba klasik akkor ampulden daha az elektrik harcar. Daha çok harcadığı sözü yanlıştır."
 ],
 "F025-Q013": [
  "Kömür yakıt olarak kullanılır. Uçak gövdesinde ise hafif ve dayanıklı alüminyum gibi metaller kullanılır."
 ],
 "F025-Q014": [
  "Pil yatağı ve duy olmadan da bağlantı yapılabilir. Kopuk kablo devreyi keser, duvar düğmesi anahtardır. Ampulde tellerden biri alta değmelidir. I, II ve IV doğru."
 ],
 "F025-Q015": [
  "Yüksek ses sağlığa zarar verebilir. Kirlilik hayvanları da etkiler. Meşale kandilden önce kullanılmıştır. Yalnız Emel doğru söylüyor."
 ],
 "F025-Q016": [
  "Bulaşık süngerini sıkıp bıraktığında eski biçimine döner. Bu özellik esnekliktir."
 ],
 "F025-Q017": [
  "Su, bakır, tuz ve altın saf maddelerdir. Numaraları 2, 3, 5 ve 6’dır. Hava ise birden çok gaz içerir."
 ],
 "F025-Q018": [
  "Katılar teraziyle tartılır. Sıvıların hacmi litre veya mililitreyle belirtilir. Düzensiz katının hacmi dereceli kapta su seviyesiyle bulunur. Üçü doğru."
 ],
 "F025-Q019": [
  "Bulmacada bilinçli tüketici, yeniden kullanım ve geri dönüşüm var. D’de anlatılan “atık” sözcüğü yok."
 ],
 "F025-Q020": [
  "Mustafa’nın kolu için en çok protein 2’de, Asya’ya enerji verecek en çok karbonhidrat 1’de, Beril için en çok vitamin 3’te bulunuyor."
 ],
 "F025-Q021": [
  "Sema’nın anlattığı gaz kabın tamamına yayılır. Hülya katıyı, Yüksel sıvıyı anlatıyor. Su buharı, kalem ve sirke bu sıraya uyar."
 ],
 "F025-Q022": [
  "Farklı sıcaklıktaki maddeler arasında ısı alışverişi olur. Sıcaklık arttıkça termometredeki sıvı yükselir. Isı sıcaktan soğuğa geçer. Sıra D, Y, Y."
 ],
 "F028-Q003": [
  "Önce alttaki katmanlar birikir. Bu yüzden alttaki fosiller daha eskidir. Metin fosillerin sadece kayaçlarda oluştuğunu söylemiyor. Ekonomik değeri olan kayaçlara maden denir."
 ],
 "F028-Q004": [
  "Dünya kendi ekseninde dönerken her yer aynı anda Güneş’e dönük olmaz. Bu yüzden Türkiye’de öğlenken İngiltere’de sabah olabilir."
 ],
 "F028-Q005": [
  "Dünya kendi ekseninde 24 saatte döner. İki hareketin yönü de batıdan doğuyadır. Aynı anda her yerde gündüz olmaz ve dolanma bir yıl sürer. I ve III doğru."
 ],
 "F028-Q006": [
  "Çamaşırdaki su gibi eldeki kolonya da çevresinden ısı alıp buharlaşır."
 ],
 "F028-Q007": [
  "K’de 79 g karbonhidrat, L’de 56 g protein, M’de 59 g yağ en yüksek değerlerdir. Bu sıraya bisküvi, kaşar peyniri ve yer fıstığı uyar."
 ],
 "F028-Q008": [
  "Su ısınırken sıvı kalmış. Sadece sıcaklığı değişmiş. Diğer örneklerde erime veya donma olduğu için hâl değişmiş."
 ],
 "F028-Q009": [
  "K büyümeyi sağlayan protein, L düzenleyici su veya mineral, M vitamin, N yağdır. M’ye yağ diyen III yanlış. I, II ve IV doğru."
 ],
 "F028-Q010": [
  "Mıknatıs tabağın altındayken bile ataşı oynatabiliyor. Böylece çekim için dokunmanın gerekmediğini anlarız."
 ],
 "F028-Q012": [
  "Sağa giden arabaya sola doğru kuvvet uygulanırsa yavaşlayabilir. A’dan ileri doğru çekilirse hızlanabilir. II ve III doğru."
 ],
 "F028-Q013": [
  "Kaplumbağaların deniz yerine şehir ışıklarına gitmesi ışık kirliliğinin zararıdır. Diğerleri aydınlatmanın yararlarını anlatır."
 ],
 "F028-Q014": [
  "Süngerimsi kaplama elin terini emer. Böylece raketin sapının elden kaymasını önlemeye yardım eder."
 ],
 "F028-Q015": [
  "Pil enerjiyi sağlar, kablolar taşır ve ampul ışık verir. Bağlantılar tam olunca anahtarsız da yanar. I ve II doğru."
 ],
 "F028-Q016": [
  "Her küp 100 ÷ 4 = 25 g gelir. Kapta 800 − 500 = 300 mL boşluk vardı. Taşan 100 mL’yi de ekleyince dört küp 400 mL, biri 100 mL olur."
 ],
 "F028-Q017": [
  "Plastik, kâğıt, cam ve metal geri dönüştürülebilir. Kırmızı kutu metale ayrıldığı için salça kutusu buraya atılır. a ve d doğru."
 ],
 "F028-Q018": [
  "Işığı en düşük düzeye indirmek görmeyi zorlaştırabilir. Gereken yeri yeterli ışıkla aydınlatmak daha uygundur."
 ],
 "F028-Q019": [
  "Reçineli odun meşale, yağla çalışan kap kandil, uzun ömürlü lamba LED, yağla kaplı fitil mumdur. Sıra d, b, c, a."
 ],
 "F028-Q020": [
  "Tarhana bir karışımdır. Makarnayı sudan süzgeçle, nikel tozunu kumdan mıknatısla ayırırız."
 ],
 "F028-Q021": [
  "Kuvvet kalkınca eski biçimine dönmeyen cisim esnek değildir. Hareket yönündeki kuvvet hızlandırır. Her cismi hareket ettirebileceğimiz sonucu çıkmaz. Yalnız I doğru."
 ],
 "F028-Q022": [
  "Otomobil sesi grafikte 70 dB. Bu değer metindeki 85 dB sınırının altında olduğundan günlük yolculuğun işitme kaybına yol açacağı çıkarılamaz."
 ],
 "F032-Q002": [
  "Bitkiler de fosilleşir. Fosil araştıran bilim insanına paleontolog denir. Alttaki dinozor fosili daha eskidir. İlk üç ifade yanlış, IV doğru."
 ],
 "F032-Q003": [
  "N’de devre kapalıdır. K’de anahtarı kapatınca ampul yanar. M’de pil yoktur. L’de anahtar olmasa da devre tamamdır. I ve III doğru."
 ],
 "F032-Q004": [
  "Dünya’nın kendi eksenindeki dönüşü de Güneş çevresindeki dolanması da batıdan doğuyadır. II için yazılan yön ters."
 ],
 "F032-Q005": [
  "Fren bisikleti yavaşlatır, buruşturma kâğıdın şeklini değiştirir, raket topun yönünü değiştirir."
 ],
 "F032-Q006": [
  "İkiye bölünen parçaların ikisi de N ve S kutupludur. Zıt kutuplar çeker, S’nin daha güçlü olduğu gösterilmemiştir ve plastik düğme itilmemiştir. I, III ve IV çıkarılamaz."
 ],
 "F032-Q007": [
  "Bilye 1000 − 600 + 50 = 450 mL yer kaplar. Suyun 600 mL’lik hacmi daha büyük. Terazi bilyeyi 250 g gösterir. II ve III doğru."
 ],
 "F032-Q008": [
  "Bulunduğu yerin tamamını kaplayan akışkan gazdır. Seçenekler arasında gaz hâlinde olan su buharıdır."
 ],
 "F032-Q009": [
  "Daha az araç kullanmak, ses geçirmeyen cam takmak ve havaalanını uzağa yapmak gürültüyü önleme yollarıdır."
 ],
 "F032-Q010": [
  "Kaynakları tasarruflu kullanmak, geri dönüşüm ve yıkama suyunu değerlendirmek çevreyi korur. Piller özel kutulara atılmalı. I, II ve IV doğru."
 ],
 "F032-Q011": [
  "Enerji için öncelikle karbonhidrat kullanılır. Yaraların onarımında ise protein görev alır. D ve Y yolundan kiraza ulaşan Seda iki soruyu da doğru yanıtlamış."
 ],
 "F033-Q002": [
  "Dünya kendi çevresinde döndükçe Güneş’i gökyüzünün farklı yerlerinde görürüz. Sabah doğuda, akşam batıda görünmesinin nedeni bu dönüştür."
 ],
 "F033-Q003": [
  "Hindi proteinle büyümeyi, yoğurt kalsiyumla kemikleri, salata vitaminlerle direnci destekler. İrmik helvası ise daha çok enerji verir. Mavi yüzü çıkar."
 ],
 "F033-Q004": [
  "Beklenen sıra Y, D, D, Y, D. Soğuktan korumada yağlar öne çıkar. C’de sadece ilk bilgi yanlış işaretlenmiştir."
 ],
 "F033-Q005": [
  "Hamur şekil değiştirir, kaleci topun yönünü değiştirir, uçak hızlanır. Fren ve kırmızı ışık yavaşlamayı, viraj yön değiştirmeyi gösterir. Alt sıra yeşil, yeşil, mavi."
 ],
 "F033-Q006": [
  "N’nin diğer ucu olan kare S’dir. Çekim için ikinci mıknatıs N ile başlar. İtiş için üçüncü S, dördüncü N ile başlar. Son uçtaki üçgen S olur."
 ],
 "F033-Q007": [
  "Mıknatıs altın yüzüğü çekmez ama mıknatısa duyarlı çeliği çeker. Yüzükle çelik çaydanlık yer değiştirmeli."
 ],
 "F033-Q008": [
  "İlk araç meşale, katılaşan yağla yapılan mum, yağ konan kap kandildir. Ardından floresan ve halojen gelir. Sıra a, d, c, b, f."
 ],
 "F033-Q009": [
  "Siren sürücülerin ambulansı fark edip yol vermesini sağlar. Diğer örnekler gürültünün zararlarıdır."
 ],
 "F033-Q010": [
  "I’de buz ısı alarak erir. III’te su donarak belirli şekil kazanır. Sıvı zaten akışkandır ve belirli hacmi vardır. 1 ve 3 doğru."
 ],
 "F033-Q011": [
  "Boş kavanozun darası 500 g, dolu kavanozun brüt kütlesi 1300 g. Suyun net kütlesi 1300 − 500 = 800 g."
 ],
 "F033-Q012": [
  "Betül eleme yapacağı için farklı tane büyüklüğüne sahip katıları kullanmalıdır. Örneğin elekten kum geçerken çakıl kalır."
 ],
 "F033-Q013": [
  "Diş fosilleri beslenme, iskeletler boy, fosilleşmiş bir yuvadaki yavrular da yavru sayısı hakkında ipucu verir. Kayaç, buz ve reçine kalıntıları koruyabilir. Soyu tükenen türleri de böyle tanırız. Dört ifade de doğru."
 ],
 "F033-Q014": [
  "Çivinin batması ve çekilmesi, havlunun su emmesi ve tabağın batması doğru işaretlenmiş. Dört doğru için 4 × 5 = 20 puan."
 ],
 "F033-Q015": [
  "Sokak lambalarını yere çevirmek ve yalnız gereken yerleri gereken saatlerde aydınlatmak gereksiz ışığı azaltır."
 ],
 "F033-Q016": [
  "İki terazi de dengede olduğundan üç kütle eşit. Eşit kollu terazi kütleyi ölçer. Başlangıçtaki su miktarları bilinmediği için hacim sırası kesin değildir. I ve III doğru."
 ],
 "F037-Q003": [
  "Kırmızı balondaki öneri gereksiz su harcatır. Diş fırçalarken musluğu kapatmalıyız."
 ],
 "F037-Q004": [
  "Fosilden yaşadığı çevre ve yediği besinler hakkında ipucu bulunabilir. Göz rengi ise sıradan bir fosilde korunmaz."
 ],
 "F037-Q005": [
  "Trabzon Edirne’den doğudadır. Dünya batıdan doğuya döndüğü için Trabzon Güneş’i daha erken görür."
 ],
 "F037-Q006": [
  "Ekmekte protein de bulunabilir ama ekmek karbonhidrat bakımından zengin besinler grubundadır."
 ],
 "F037-Q007": [
  "Birbirini izleyen üç yeşil ok geri dönüşüm simgesidir. Ambalajın geri dönüştürülebileceğini gösterir."
 ],
 "F037-Q008": [
  "Televizyonun ve müziğin sesini yükseltmek gürültüyü artırır. Sesi uygun düzeyde tutmalıyız."
 ],
 "F037-Q009": [
  "Solunan sigara dumanı doğrudan akciğerlere ulaşır. Bu nedenle boşluğa akciğer yazılır."
 ],
 "F037-Q010": [
  "Aynı kutuplar iter, zıt kutuplar çeker. Mıknatıs dokunmadan da etki eder ve parçaları mıknatıs olarak kalır. I, II ve IV doğru."
 ],
 "F037-Q011": [
  "Yer çekimi aşağıya doğrudur. Top I’de yukarı çıkarken yavaşlar, II’de aşağı inerken hızlanır."
 ],
 "F037-Q012": [
  "Küp şekeri doğrudan teraziye koyabiliriz. Sıvılar için kap gerektiğinden kabın kütlesini hesaba katmalıyız."
 ],
 "F037-Q013": [
  "Taş 60 mL yer kaplar. Başlangıçtaki suyun hacmi 170 − 60 = 110 mL’dir."
 ],
 "F037-Q014": [
  "Isı 50 °C’deki sudan 16 °C’deki suya geçer. Sıcak su soğur, soğuk su ısınır. C’de ters yazılmış."
 ],
 "F037-Q015": [
  "Tuz saf maddedir. Kola ve kek birden fazla madde içerdiği için karışımdır. İlk işaret solda, diğer ikisi sağda olmalı."
 ],
 "F037-Q016": [
  "1879’da uzun süre ışık verebilen bir akkor ampul geliştirmesiyle tanınan bilim insanı Thomas Edison’dır."
 ],
 "F037-Q017": [
  "Çok sayıda lamba kullanmak göz kamaştırabilir. Çalışılan yeri yeterince aydınlatmak gerekir."
 ],
 "F037-Q018": [
  "Gereksiz ışıkları kullananları uyarmak fazla aydınlatmayı azaltır. Diğer öneriler ışık kullanımını artırır."
 ],
 "F037-Q019": [
  "Karton, plastik şişe ve teneke kutu geri dönüştürülebilir. Üç satırda da “Evet” işaretlenmeli."
 ],
 "F037-Q020": [
  "Farklı işaretler Türkiye’nin hangi bölgelerinde hangi madenlerin bulunduğunu gösterir. Bu bir maden haritasıdır."
 ],
 "F037-Q021": [
  "Enerji kaynağı pil, ışık ve ısı veren ampul, enerjiyi taşıyan kablodur. Çizgiler sırasıyla orta, alt ve üst noktaya gider."
 ],
 "F037-Q022": [
  "B’de anahtar kapalı ve teller pilin farklı kutuplarından ampulün iki bağlantısına gidiyor. Diğerlerinde yanlış bağlantı ya da açık anahtar var."
 ],
 "F040-Q003": [
  "Güneş doğudaki şehirlerde daha erken doğar. Haritanın en batısındaki İzmir’de en geç doğar."
 ],
 "F040-Q004": [
  "Koşmak için enerji gerekir. Vücudun enerji elde ederken ilk başvurduğu besin grubu karbonhidratlardır."
 ],
 "F040-Q005": [
  "Dördüncü menüde ayran çorbası, dolma, salata ve meyve suyu var. Farklı besin gruplarını bir araya getirdiği için en dengeli seçimdir."
 ],
 "F040-Q006": [
  "Eren kapıyı çeker, anahtarı döndürür, düğmeyi iter. Hareket eden bir cismin yönünü değiştirdiği anlatılmamış."
 ],
 "F040-Q007": [
  "Şirin pilleri çöpe atmış. Çevreyi korumak için kullanılmış pilleri atık pil kutusuna bırakmalıyız."
 ],
 "F040-Q008": [
  "Üç bilye 640 − 400 = 240 mL, bir bilye 240 ÷ 3 = 80 mL yer kaplar. İki bilyeyle seviye 400 + 160 = 560 mL olur."
 ],
 "F040-Q009": [
  "Karşılıklı uçlar 1’de N ve N, 2’de S ve N, 3’te S ve S’dir. Aynı kutuplar iter, farklı olanlar çeker. Sıra itme, çekme, itme."
 ],
 "F040-Q010": [
  "Kaynayınca buharlaşan N sudur. Elekte kalan büyük parça M fındık, mıknatısa tutunan L demir tozudur. Geriye K için tuz kalır."
 ],
 "F040-Q011": [
  "Sesi en güçlü duyan Cenk 60 dB ile en yakındır. Sonra 50 dB ile Buse ve 30 dB ile Ali gelir."
 ],
 "F040-Q012": [
  "Devrenin açılıp kapanmasını anahtar sağlar. Ampul duya yerleştirilir. 2 ve 4 yer değiştirince eşleşmeler düzelir."
 ],
 "F041-Q003": [
  "Her yeni küple seviye 20 mL yükselir. İlk küpü koymadan önce 200 − 20 = 180 mL su vardır."
 ],
 "F041-Q004": [
  "G sınıfı araçlar enerji verimliliği düşük olanlardır. Elektrik tasarrufu için verimliliği yüksek araçları seçmeliyiz."
 ],
 "F041-Q005": [
  "2’de anahtar açık, 4’te pil eksik, 5’te kablo kopuk. Bu üç devrede ampul yanmaz."
 ],
 "F041-Q006": [
  "Kartopu elden ısı alarak erir. Buzluktaki su donar, alındaki ıslak bez ısı alır ve suyu buharlaşır. Ahmet ile Zeynep doğru söylüyor."
 ],
 "F041-Q007": [
  "1 ve 3’te çekme yayı uzatır, 2 ve 4’te itme kısaltır. 2 cm’de etki daha güçlüdür. Bu yüzden uzunluklar sırasıyla 14, 11, 13 ve 10 cm olabilir."
 ],
 "F041-Q008": [
  "Hem reçel hem ekmek karbonhidrat bakımından zengindir. Bu nedenle sadece bir tane olduğu söylenemez."
 ],
 "F041-Q009": [
  "Kandil ve mum gaz lambasından önce kullanılmıştır. Gaz lambasını bu ikisinin önüne koyan sıra yanlıştır."
 ],
 "F041-Q010": [
  "Kalbi stetoskopla dinleriz. Ultrasonla organları görüntüleriz. Sesin kaydedildiği araç plaktır. Megafonun görevi anlatılmamış."
 ],
 "F041-Q011": [
  "Saatin kolları ve türbin kanatları kendi eksenleri etrafında döner. Uydular Dünya’nın, araçlar kavşağın çevresinde dolanır. Dönme 1 ve 4, dolanma 2 ve 3."
 ],
 "F041-Q012": [
  "Tuz ve nohudu eleyebiliriz. Pirinci sudan süzeriz. Demir tozunu şekerden mıknatısla ayırırız."
 ],
 "F044-Q003": [
  "Simit karbonhidrat, yeşil mercimek protein, ceviz yağ, havuç sebze grubundadır. Yalnız ortadaki iki çizgi çapraz olur."
 ],
 "F044-Q004": [
  "Plastik ördeğin ortalama yoğunluğu sudan az olduğu için yüzer. Metal kaşık sudan daha yoğun olduğu için batar."
 ],
 "F044-Q005": [
  "Altın mıknatıs tarafından çekilmez. Diğer örneklerde demir veya demir içeren çelik bulunabilir."
 ],
 "F044-Q006": [
  "Ataşı mıknatısla alır, çakılı kumdan eler, mercimeği sudan süzeriz. Sıra 1-a, 2-b, 3-c."
 ],
 "F044-Q007": [
  "Katının sıvıya, sıvının gaza ve katının doğrudan gaza geçmesi için ısı gerekir. Bunlar erime, buharlaşma ve süblimleşmedir."
 ],
 "F044-Q008": [
  "Bilinçli tüketici ürünün fiyatıyla birlikte niteliğine ve ihtiyacına uygunluğuna bakar. Her zaman en ucuzu seçmez."
 ],
 "F044-Q009": [
  "Haber kırkayağın boyunu, beslenmesini ve yaşadığı iklimi anlatıyor. Aynı dönemde yaşayan diğer canlıların özellikleri verilmemiş."
 ],
 "F044-Q010": [
  "2 numara soldakini çeker, sağdakini iter. K uzarken L sıkışır. İki mıknatısın da çekildiğini ve iki yayın da uzadığını söyleyen kare ile daire yanlış."
 ],
 "F044-Q011": [
  "Yalıtım ve gürültülü yerleri konutlardan uzaklaştırmak sesi azaltır. Güneş ışığı alan konutlar aydınlatmayla ilgilidir. 1 ve 2 doğru."
 ],
 "F044-Q012": [
  "Demir raylarda kullanılır, sarıyla eşleşir. Bakır kablolarda kullanılır, yeşille eşleşir. Altın kuyumculukta kullanılır, maviyle eşleşir."
 ],
 "F044-Q013": [
  "1 ışık aldığı için gündüz, 2 karanlıkta olduğu için gecedir. Yalnız aydınlık ve karanlığa bakarak mevsimi bilemeyiz."
 ],
 "F044-Q014": [
  "Geri dönüşüm malzemeleri yeniden üretime kazandırır, enerji tasarrufu sağlar ve çevreye atılan çöpü azaltır. Üçü de yarardır."
 ],
 "F044-Q015": [
  "İnişe geçen uçak ve yokuş çıkan araba yavaşlayabilir. İstasyonda durmak üzere olan tren de yavaşlar."
 ],
 "F044-Q016": [
  "Bağımlılık oluşabilir, ekonomik kayıp olmadığı sözü yanlıştır ve alkol alan kişi araba kullanmamalıdır. D, Y, D yolundan 3’e ulaşırız."
 ],
 "F044-Q017": [
  "Taşın kütlesi 175 − 100 = 75 g. Sudaki yükselme 90 − 70 = 20 mL olduğundan taşın hacmi 20 mL’dir."
 ],
 "F046-Q003": [
  "Güneş çevresinde bir tur yaklaşık 365 gün 6 saat sürer. Eksen eğikliğiyle birlikte mevsimleri oluşturur. Yalnız üstteki iki kutu boyanır."
 ],
 "F046-Q004": [
  "Büyüme, gelişme ve yaraların onarılması proteinlerin görevleridir."
 ],
 "F046-Q005": [
  "Piramidin tepesindeki yağ ve tatlılar en az tüketilmesi gereken gruptur. Soruda bunlara ağırlık vermemek vurgulanıyor. Az miktarda tüketmek dengeli beslenmeye uyabilir."
 ],
 "F046-Q006": [
  "Alkol organlara zarar verir. Sigara dumanı çevredekileri de etkiler ve zararlı maddeler içerir. Sıra D, Y, Y olur."
 ],
 "F046-Q007": [
  "Arkadaşımızı geçebilmek için hızımızı artırıyoruz. Diğer örneklerde bir hareket yavaşlatılıyor veya durduruluyor."
 ],
 "F046-Q008": [
  "1’de karşılıklı uçlar farklı renkte, birbirlerini çeker. 2 ve 3’te aynı renkte oldukları için birbirlerini iterler."
 ],
 "F046-Q009": [
  "Kirazların net kütlesi 3160 − 610 = 2550 g’dır. 2,5 kg tam 2500 g olduğundan kirazlar bundan 50 g daha ağır."
 ],
 "F046-Q010": [
  "Tereyağı ocakta ısı alıp katıdan sıvıya geçer. Bu değişimin adı erimedir."
 ],
 "F046-Q011": [
  "Hoparlör sesi güçlendirdiği için en arkadaki izleyiciler de konuşmaları duyabilir."
 ],
 "F046-Q012": [
  "Atıkları ayrı biriktiririz, türüne göre ayırırız, fabrikada işleriz ve yeni ürünü kullanıma sunarız. Sıra 4, 2, 1, 3."
 ],
 "F046-Q013": [
  "Bir veya birkaç mineralden oluşan kütleye kayaç denir. İlayda’nın listesinde kayaç sorusu yok."
 ],
 "F046-Q014": [
  "Su ısı alarak kaynar ve buharlaşır. Buhar kapağa değince ısı verip damlaya dönüşür. I ve II doğru, III yanlış."
 ],
 "F046-Q015": [
  "Kâğıt yapımında ağaçlardan yararlanılır. Eski kâğıtları geri dönüştürürsek daha az ağaca ihtiyaç duyarız."
 ],
 "F046-Q016": [
  "Sütte 44 g protein, 32 g yağ ve 24 g karbonhidrat var. En az olan karbonhidrattır. Bu yüzden yalnız II’ye ulaşılamaz."
 ],
 "F046-Q017": [
  "Y daha uzun yolu en kısa sürede aldığı için en hızlıdır. Aynı uzaklıktaki M, K’den önce gelmiştir. Yavaştan hızlıya K, M, Y."
 ],
 "F046-Q018": [
  "Mantar tıpa ve buz suda yüzer. İkisi de batar sütununa konduğu için iki hata vardır."
 ],
 "F046-Q019": [
  "Sıcak ve nemli soluk soğuk cama ısı verir, cam biraz ısınır. Su buharı camda yoğunlaşır. I ve II doğru."
 ],
 "F046-Q020": [
  "Sebze yıkama suyunu yeniden kullanmak, musluğu kapatmak ve tesisatta kaçak aramak su kaybını azaltır. Üçü de faturayı düşürebilir."
 ],
 "F046-Q021": [
  "Pilleri art arda dizerken birinin artı kutbu diğerinin eksi kutbuna değmeli. A’da iki birleşme de bu kurala uyuyor."
 ],
 "F046-Q022": [
  "I’de pilin aynı kutbuna bağlantı yapılmış, II’de kablo ampule ulaşmıyor. Yalnız III’te devre tamamlanmış. I ve II yanmaz."
 ],
 "F057-Q003": [
  "Gün içinde gölge yönünün değişmesi I’deki dönmeyle ilgilidir. Yıl içindeki gölge boyu değişimi II’deki dolanmayla ilgilidir. D’de ters verilmiş."
 ],
 "F057-Q004": [
  "Önce kalıntılar örtülür, sonra sertleşip fosilleşir. Kayalar aşındıkça fosiller açığa çıkar. Sıra 2, 3, 1, 4."
 ],
 "F057-Q005": [
  "Proteinler yapım ve onarıma, saç ve tırnakların uzamasına yardım eder. Beynin tek enerji kaynağı değildir. I ve II doğru."
 ],
 "F057-Q006": [
  "Taş çıkarılınca su seviyesi 420 mL’den 250 mL’ye düşmüş. Aradaki 420 − 250 = 170 mL taşın hacmidir."
 ],
 "F057-Q007": [
  "Su, hava ve pamuğun kütlesi vardır ve yer kaplarlar. Işık ve gölge madde değildir. I, II ve IV seçilir."
 ],
 "F057-Q008": [
  "X’in sağındaki S, Y’nin solundaki S’yi iter. Y’nin sağındaki N, Z’nin solundaki S’yi çeker. Z’nin sağındaki N, T’nin solundaki N’yi iter. Y soldan S-N, T ise N-S olur."
 ],
 "F057-Q009": [
  "Dünya kendi ekseninde döndükçe bulunduğumuz yerin Güneş’e göre yönü değişir. Bu yüzden Güneş gökyüzünde ilerliyormuş gibi görünür."
 ],
 "F057-Q010": [
  "Zeytinyağı az tüketilen yağlar grubundadır. Bu grup piramitte balık, sebze ve tahıllardan daha yukarıdadır."
 ],
 "F057-Q011": [
  "Floresan LED’den önce geliştirilmiştir. Bu iki aracın sırası ters verilmiş. Tarihsel olarak halojen lamba da LED aydınlatmadan öncedir."
 ],
 "F057-Q012": [
  "Paket lastiğini hafifçe gerip bıraktığında eski biçimine döner. Bu, esneklik özelliğidir."
 ],
 "F057-Q013": [
  "Kuşlar yıldızları izlemek yerine güçlü yapay ışıklara yönelince yollarını kaybediyor. Bu, ışık kirliliğinin bir sonucudur."
 ],
 "F057-Q014": [
  "Kuruyan besinlerdeki su buharlaşarak havaya karışır. Su kaybeden besin hafifler."
 ],
 "F057-Q015": [
  "I’de buz suya dönüşür, erir. II’de su buharlaşır. III’te katının doğrudan gaza geçmesine süblimleşme denir."
 ],
 "F057-Q016": [
  "Isı alışverişi farklı sıcaklıklarda olur. Sıcaklık arttıkça termometrede sıvı yükselir. Isı sıcaktan soğuğa geçer. D, Y, Y."
 ],
 "F057-Q017": [
  "Çay yaprakları süzgeçte kalır. Mıknatıs demir tozunu kumdan ayırır. Un elekten geçerken pirinç kalır."
 ],
 "F060-Q003": [
  "Pil yatağı ve duy bağlantıyı kolaylaştırır. Teller uygun yerlere doğrudan bağlanırsa bunlar olmadan da devre çalışabilir."
 ],
 "F060-Q004": [
  "B’de pilin iki ucundan çıkan teller ampul ve kapalı anahtarla kesintisiz bir yol oluşturuyor."
 ],
 "F060-Q005": [
  "Isınma ve elektrik üretimi ipuçlarını birlikte düşün. Seçenekler arasında bu iki amaçla yakıt olarak kullanılan madde kömürdür."
 ],
 "F060-Q006": [
  "Görselde iskelet gibi sert bölümlerin korunduğu görülür. Fosiller çok uzun sürede oluşur ve bitkilere de ait olabilir. Fosilleri inceleyenler paleontologlardır. Yalnız I doğru."
 ],
 "F060-Q007": [
  "Verilen bilgiye göre proteince zengin besinleri arıyoruz. Tavuk ve yoğurt protein, patates ve pilav karbonhidrat bakımından zengindir."
 ],
 "F060-Q008": [
  "2’de öncelikle yağlar kullanılmalıydı. 6’da bir besin birden çok içerik taşıyabilir. 7’de bitkisel proteinler unutulmuş. 1, 3, 4, 5 ve 8 doğru işaretlendiğinden sonuç 5."
 ],
 "F060-Q009": [
  "Sarı basamak sebze ve meyveleri, yeşil basamak proteinli besinleri, mavi basamak yağ ve tatlıları gösterir. Mor basamak enerji veren tahıllardır. a, c ve d doğru."
 ],
 "F060-Q010": [
  "Yer kabuğu suların altında da sürer. Magma soğuyunca kayaç oluşabilir. Yüksek dağların altında kabuk daha kalındır. I ve III doğru."
 ],
 "F060-Q011": [
  "Eski kâğıdı işleyip yeni kâğıt üretmek geri dönüşümdür. Diğer örneklerde eşyalar başka işlerde yeniden kullanılıyor."
 ],
 "F060-Q012": [
  "Masaüstü bilgisayar şehir elektriğiyle çalışır. Pil de basit devrenin enerji kaynağıdır. İzlenen yol devredir, ışığı veren ampuldür. I ve IV doğru."
 ],
 "F060-Q013": [
  "Plastik askı, şampuan şişesi ve PET şişe 1, 4, 7’dir. Metal kutular 5, 6 ve kâğıt ürünler 2, 3’tür."
 ],
 "F060-Q014": [
  "Sesin duyulmasını sağlayan özellik ses şiddetidir. Manyetik bant kasette bulunur. Edison fonografı geliştirmiştir. Eşleşme 2, 1, 3 olur."
 ],
 "F060-Q015": [
  "Sahildeki kuvvetli yapay ışıklar yavruların denizin yönünü şaşırmasına neden oluyor. Bu aşırı ışık kirliliğidir."
 ],
 "F060-Q016": [
  "Metinde alkolün solunumda görev alan organlara zarar verdiği açıkça belirtiliyor."
 ],
 "F060-Q017": [
  "Hareket yönündeki kuvvet hızlandırır. Bu yüzden araba yavaşlar diyen sol üst kutu boş kalır. Yüzücü, bisiklet ve hızlanmayla ilgili diğer üç kutu boyanır."
 ],
 "F060-Q018": [
  "I’de S ile S, II’de N ile N birbirini iter. Yalnız III’te N ve S karşılıklı olduğu için arabalar yaklaşır."
 ],
 "F060-Q019": [
  "Buz erirken çevresinden ısı alır. Isıyı veren daha sıcak olan çeşme suyudur."
 ],
 "F060-Q020": [
  "Demir tozunu mıknatıs çeker. Un elekten geçer, pirinç kalır. Çay yapraklarını sudan süzerek ayırırız."
 ],
 "F060-Q021": [
  "Kaan her cismi koymadan önceki ve sonraki seviyeleri karşılaştırıyor. Tamamen suya batırılan cismin hacmi iki seviye arasındaki farktır."
 ],
 "F060-Q022": [
  "Pembe sütun mavi sütundan daha kısadır. Bu nedenle pembe kaynağın bulunduğu ortamda ses daha az şiddetlidir."
 ],
 "F067-Q003": [
  "A yüzeye yakın, D ise daha derindedir. İki farklı katmandaki fosili karşılaştırmak derine indikçe yaşın artıp artmadığını araştırmaya yarar."
 ],
 "F067-Q004": [
  "Mevsimleri anlatmak için Dünya’nın eğik ekseniyle Güneş çevresinde dolanmasını göstermeliyiz. A’da Dünya Güneş çevresindeki yörüngededir."
 ],
 "F067-Q005": [
  "İhtiyaçtan fazla yağ tüketmeyi öneren ilk bilgi yanlış. Enerji, kas gelişimi ve minerallerle ilgili üç doğru bilgi 3 × 3 = 9 puan getirir."
 ],
 "F067-Q006": [
  "1 numara ampuldür. Ampul elektrik enerjisini ışığa dönüştürür. 2 pil, 3 kablo, 4 anahtardır."
 ],
 "F067-Q007": [
  "PET şişe ezilince biçimi kalıcı olarak değişebilir. Rüzgâr yelkeni iter. Arabanın hareket yönünde kuvvet uygulamak onu hızlandırır. I ve III doğru."
 ],
 "F067-Q008": [
  "Saat ve kumanda gibi araçlar pille çalışabilir. Duy ve pil yatağı olmadan da devre kurulabilir. Duvar düğmesi anahtardır. Sol sütundaki iki kutu boyanır."
 ],
 "F067-Q009": [
  "Gevşek ampul, kopuk kablo ve açık anahtar elektrik yolunu kesebilir. Efe üç devrenin de çalışmama nedenini doğru açıklamış."
 ],
 "F067-Q010": [
  "Atık kâğıt, karton ve tahtayı yakmak duman oluşturur ve malzemeyi yeniden değerlendirme fırsatını yok eder."
 ],
 "F067-Q011": [
  "Parçalara ayrılan mıknatısın her parçasında N ve S uçları var. Demek ki kırıldığında mıknatıslık özelliği sürer."
 ],
 "F067-Q012": [
  "Soruda nefes darlığının doğrudan kansere neden olduğu söylenmiş. Bu bağlantı doğru değildir. Alkolün kendisi bazı kanserlerin riskini artırabilir."
 ],
 "F067-Q013": [
  "Buzlar tamamen erimişti. Hafta sonu boyunca açık bardaktaki suyun bir bölümü buharlaşır. Dönüşte daha az sıvı su görülür."
 ],
 "F067-Q014": [
  "B Ekvator’a yakın olduğu için yıl boyu sıcaktır. Dünya’nın eksen eğikliği ve Güneş çevresinde dolanması nedeniyle A’da mevsimlere göre sıcaklık daha çok değişir."
 ],
 "F067-Q015": [
  "Ağaç, çocuklar ve köpek beslenir, solunum ve boşaltım yapar. Ağaç yürüyemediği için yürüme ortak özellik değildir."
 ],
 "F067-Q016": [
  "B kumaşının kabında başlangıçtaki 500 mL suyun tamamı kalmış. Su emmediği için dalgıç giysisine en uygun kumaş B’dir."
 ],
 "F067-Q017": [
  "Metin geri dönüşümün geleceğini, nasıl teşvik edileceğini ve evdeki ayrıştırmayı anlatıyor. Eşyaları yeniden kullanmaya örnek vermiyor."
 ],
 "F067-Q018": [
  "Mıknatıs yalnız nikel iğneyi ve demir kaşığı çeker. Üst soldaki iki kutu mavi, kalan dört kutu kırmızı olur."
 ],
 "F067-Q019": [
  "Buzdolabındaki limon taze kalırken tezgahtaki bozulmuş. Bu gözlem soğukta saklamanın limonun bozulmasını geciktirdiğini gösterir."
 ],
 "F067-Q020": [
  "Toz şeker küçük katı taneleri sayesinde dökülebilir. Buzun belirli şekli vardır. Doğal gaz ise kabın tamamına yayılır."
 ],
 "F067-Q021": [
  "Sıcak çorba soğuk kaşığa ısı verir. Kaşık da ısındığı için sıcaklıkları 15 °C’den daha yüksek bir değerde eşitlenir."
 ],
 "F067-Q022": [
  "Enerji verimliliği yüksek beyaz eşyalar aynı işi daha az elektrikle yapar. Bu da elektrik tasarrufu sağlar."
 ],
 "P030-F01": [
  "Karbonhidratlar vücudun öncelikli enerji kaynağıdır. Yağlar da enerji verir ve uzun açlıkta vücut farklı kaynakları kullanır."
 ],
 "P030-F02": [
  "Mineralleri besinlerden alırız. Toprak, kayaç ve denizlerde de bulunurlar. Soruda mikroplara karşı direnç için vitaminler öne çıkarılmış. Sevil ve Faruk seçilir."
 ],
 "P030-F03": [
  "İlkinde A’yı soldaki N iter, sağdaki S çeker. İkincide soldaki S çeker, sağdaki S iter. A önce sağa, ikinci durumda sola hareket eder."
 ],
 "P030-F04": [
  "Başta 200 mL su var. Kapta 500 − 200 = 300 mL boşluk varmış. Taşan 100 mL’yi ekleyince dört bilye 400 mL, biri 100 mL eder."
 ],
 "P030-F05": [
  "Sensör kullanmak, lambaları yere yöneltmek ve panoları fazla aydınlatmamak ışık kirliliğini azaltacak önlemlerdir."
 ],
 "P030-F06": [
  "Megafon, uyarı kornası, alarm ve siren yarar sağlar. Yüksek sesli kulaklık ise işitmeye zarar verebilir. Dört olumlu örnek var."
 ],
 "P030-F07": [
  "Fonografı Edison geliştirdi. İlk cümle yanlış. Ultrason ses dalgalarıyla görüntü oluşturur, listedeki tüm araçlar sesi güçlendirmez. Y, Y yolundan 4’e ulaşılır."
 ],
 "P030-F08": [
  "Fazla ışık bazı bitkilerin çoğalmasını ve kuşlarla kaplumbağaların yön bulmasını zorlaştırır. Gökyüzünü gözlemlemeyi de güçleştirir. Üçgen, daire ve baklava işareti sonuçları gösterir."
 ],
 "P030-F09": [
  "Sol elle yazarken ışık sağdan gelmeli. Lamba doğrudan gözümüze tutulmamalı. Bu yüzden sağ üst ve sol alt kutuları boya."
 ],
 "P030-F10": [
  "LED uzun ömürlüdür. Klasik ampul floresandan daha çok enerji harcar. Eski araçlar daha parlak değildi. Günümüz araçları daha kullanışlıdır. D, Y, Y, D harfleri SERT yapar."
 ],
 "P031-F01": [
  "Su küre ve taş küre dışarıdan gözlemlenebilir. İçteki ağır küre ve ateş küre için sağ üst ve sol alt kutuları boya."
 ],
 "P031-F02": [
  "Dünya kendi etrafında 24 saatte döner. 365 gün 6 saat Güneş çevresinde bir dolanmanın süresidir. 1. kartta süreler karışmış."
 ],
 "P031-F03": [
  "Yapım ve onarım proteinlerin, hızlı enerji sağlamak karbonhidratların, düzenleme minerallerin görevidir."
 ],
 "P031-F04": [
  "Yaraların onarımı, büyüme, saç ve tırnakların uzaması proteinlerle ilgilidir. Deri altında ısı kaybını azaltan ise yağdır."
 ],
 "P031-F05": [
  "Çok ağır bir dolabı itip yerinden oynatamayabilirsin. Kuvvet uygulamak her cismin mutlaka hareket edeceği anlamına gelmez."
 ],
 "P031-F06": [
  "1 güneyse 2 kuzeydir. Çekim olması için 3 güney, dolayısıyla 4 kuzey olmalı. 1 ve 4 aynı kutup olamaz."
 ],
 "P031-F07": [
  "Mıknatıs hem demir tozunu hem nikel parçalarını çeker. İkisini birlikte çektiği için birbirinden ayıramaz."
 ],
 "P031-F08": [
  "Şemsiye kumaşı, naylon leğen ve cam şişe su emmez. Kâğıt havlu ve karton su emer. I, II ve IV seçilir."
 ],
 "P031-F09": [
  "Sünger suyu çeker. Doğru yolundan ilerle. Taş da suda battığı için tekrar doğru yolunu izleyince I’e ulaşırsın."
 ],
 "P031-F10": [
  "Sağ kefede 1000 + 500 + 100 + 50 + 20 = 1670 g var. B ve C eşit olduğundan B, 1670 ÷ 2 = 835 g’dır."
 ],
 "P031-F11": [
  "Beş bilye 5 × 4 = 20 mL yer kaplar. Su miktarı değişmez ama silindirde okunan seviye 50 + 20 = 70 mL olur."
 ],
 "P031-F12": [
  "Kars İzmir’den daha doğudadır. Dünya batıdan doğuya dönerken Kars Güneş’i daha önce görür."
 ],
 "P031-F13": [
  "İnsan, kuş ve kaplumbağa kaslarıyla hareket edebilir. 4’teki bisikletin harekete başlaması için dışarıdan kuvvet uygulanmalıdır."
 ],
 "P031-F14": [
  "Ceren hamura bastırarak şekil veriyor. Hamurdan oyuncak yapabilmesi kuvvetin şekil değiştirme etkisini gösterir."
 ],
 "P031-F15": [
  "İlk şekilde iki S karşılıklı olduğu için iter. İkinci şekilde S ve N karşılıklı olduğu için çeker."
 ],
 "P032-F01": [
  "Çölde gündüz ve gece sıcaklıkları çok farklı olabilir. Sürekli ısınıp soğuyan kayaçlar zamanla çatlayıp küçük tanelere ayrılır."
 ],
 "P032-F02": [
  "Vücut hareket için gereken enerjiyi öncelikle karbonhidratlardan alır. Ekmek ve makarna bu gruba örnektir."
 ],
 "P032-F03": [
  "Mermerin vişne rengi içindeki minerallerden kaynaklanır. Farklı mineraller kayaçlara farklı renkler verebilir."
 ],
 "P032-F04": [
  "Dünya’nın Güneş çevresindeki bir turu yaklaşık 365 gündür. Her gün bir dönüş kabul edildiğinde sonuç yaklaşık 365 olur."
 ],
 "P032-F05": [
  "Kurşun suda batar ve oltanın ucunu dibe doğru çeker. Diğer malzemeler su üzerinde kalabilir."
 ],
 "P032-F06": [
  "Listedeki cam, plastik, tahta ve tebeşir mıknatısa yapışmaz. Yalnız metal toplu iğneler çekilir."
 ],
 "P032-F07": [
  "Yarışçılar beklerken hızları sıfırdır. Pedala kuvvet uyguladıklarında hızları artar."
 ],
 "P032-F08": [
  "Buz erirken ısı alır, su donarken ısı verir, kaynayıp buharlaşırken yine ısı alır. Sıra alır, verir, alır."
 ],
 "P032-F09": [
  "Şelalede akan su sıvıdır. Donduğunda katı buz olur. Bu değişim sıvıdan katıya geçiştir."
 ],
 "P032-F10": [
  "Mum, pille ya da elektrikle çalışan aydınlatma araçlarından çok önce kullanılmıştır."
 ],
 "P032-F11": [
  "Grafit, altın ve tungsten ekonomik değeri olan madenlere örnektir. Fosil oluşturan kemik ise bir canlı kalıntısıdır."
 ],
 "P032-F12": [
  "Balık büyüme ve onarımda görev alan proteinler bakımından zengindir. Bal şeker, portakal ise vitaminleriyle öne çıkar."
 ],
 "P032-F13": [
  "Ambalajı açılmış ürünleri almamalıyız. Çözülmüş gıdayı doğrudan tekrar dondurmak da önerilmez. I ve IV yanlış."
 ],
 "P032-F14": [
  "Kömür, petrol ve doğal gaz çok eski canlıların kalıntılarından oluşur. Bu yüzden bunlara fosil yakıt denir."
 ],
 "P032-F15": [
  "Bir günlük program 24 saatliktir. Bunun nedeni Dünya’nın kendi çevresindeki dönüşünü 24 saatte tamamlamasıdır."
 ],
 "P034-F01": [
  "Kalıntı yüzeyde uzun süre kalsaydı kolayca parçalanabilirdi. Hızla örtülüp havayla temasının azalması korunmasını kolaylaştırır."
 ],
 "P034-F02": [
  "Su kayaları aşındırır, gece ve gündüz arasındaki sıcaklık farkı çatlama yapabilir. Bu fiziksel parçalanmada minerallerin yapısı değişmek zorunda değildir. Yalnız III dışarıda kalır."
 ],
 "P034-F03": [
  "Çeliğin ana maddesi demirdir. Sivas’ın Divriği ilçesi de demir yataklarıyla bilinir."
 ],
 "P034-F04": [
  "Dünya batıdan doğuya döner. Bu yüzden doğudaki Türkiye’de Güneş batmışken daha batıdaki İtalya aydınlık olabilir."
 ],
 "P034-F05": [
  "Süt, yoğurt ve peynir protein içerir. Proteinler büyümeye ve dokuların gelişmesine yardım eder."
 ],
 "P034-F06": [
  "Çarpışınca araçların ön kısımları ezilmiş ve hızları azalmış. Kuvvet hem şekil değiştirmiş hem yavaşlatmıştır."
 ],
 "P034-F07": [
  "Su kaynayıp buhar hâlinde ayrılırken tuz geride kalır. Bu ayırma yöntemine buharlaştırma denir."
 ],
 "P034-F08": [
  "Çamaşırdaki sıvı su ısı alır ve su buharı olarak havaya karışır. Yani sıvıdan gaza geçer."
 ],
 "P034-F09": [
  "Buzun erimesi için ısı alması gerekir. Su da buharlaşırken ısı alır. İki olayda da madde ısı alır."
 ],
 "P034-F10": [
  "Yavru kaplumbağalar yapay aydınlatmayı denizin aydınlığıyla karıştırır. Yollarını şaşırmalarına ışık kirliliği neden olur."
 ],
 "P035-F01": [
  "Kalıntının havayla temasının kesilmesi korunmasını kolaylaştırır. Fosilleri inceleyen bilim dalına paleontoloji denir."
 ],
 "P035-F02": [
  "Stetoskop kalp sesini daha iyi duymamızı sağlar. Megafon konuşma sesini güçlendirir. Kaset ise ses kaydını saklar. I ve II seçilir."
 ],
 "P035-F03": [
  "Pusulada, demir atıkları ayırmada ve dolap kapağında mıknatıs kullanılır. Sıradan bir hava termometresinin sıcaklığı ölçmesi için mıknatıs gerekmez."
 ],
 "P035-F04": [
  "Sporcu enerji için önce karbonhidrattan yararlanır. Ekmek ve makarna gibi tahıl ürünlerinde bol karbonhidrat vardır."
 ],
 "P035-F05": [
  "Araç geçmeyince ışığı kısmak hem elektrik tasarrufu sağlar hem ışık kirliliğini azaltır. Sesin azaldığına dair bilgi verilmemiş."
 ],
 "P035-F06": [
  "Metne göre az bulunan mineraller daha değerlidir. Seçeneklerde bu özelliğiyle öne çıkan elmastır."
 ],
 "P035-F07": [
  "Taş konunca seviye 400 mL’den 700 mL’ye çıkmış. 700 − 400 = 300 mL taşın hacmidir."
 ],
 "P035-F08": [
  "Seher süt ve yumurta, Mustafa hem sebze hem et tüketiyor. Bu iki örnekte vücuda yararlı farklı besinlere yer verilmiş."
 ],
 "P035-F09": [
  "Türk Standardları Enstitüsü ürünlerin belirlenen standartlara uygunluğunu değerlendirir. Kısaltması TSE’dir."
 ],
 "P035-F10": [
  "Kâğıdı buruşturmak da teneke kutuyu eğmek de kuvvetle cismin şeklini değiştirir."
 ],
 "P047-F01": [
  "Türkiye’deki büyük rezervi, temizlik malzemelerinde ve yüksek teknoloji ürünlerinde kullanılması boru işaret ediyor."
 ],
 "P047-F03": [
  "Ekmek ve patates karbonhidrat içerir. Balık, mısır ve zeytinde yağ da bulunur. Su ve mineraller de vücut için gereklidir. I ve II doğru."
 ],
 "P047-F04": [
  "Sigara dumanı solunum organlarına zarar verir. Bu nedenle onları daha sağlıklı yaptığı ifadesi yanlıştır."
 ],
 "P047-F05": [
  "Günün çoğunu bilgisayar başında geçirmek hareketi azaltır. Obeziteyi önlemeye yardımcı olan davranış düzenli hareket etmektir."
 ],
 "P047-F06": [
  "Aynı mesafeyi en kısa sürede tamamlayan en hızlıdır. Melek 3 dakika ile en kısa süreye sahip."
 ],
 "P047-F07": [
  "Nisa çekmeceyi kapatmak için kendinden uzağa, dolabın içine doğru itiyor."
 ],
 "P047-F08": [
  "I’de N ile S, II’de S ile N karşı karşıya. Farklı kutuplar birbirini çeker. III’te iki S birbirini iter."
 ],
 "P047-F09": [
  "Demir para suya batar ve tahta talaşı yüzer. Bu ikisi ters işaretlenmiş. Pinpon topunun yüzmesi ise doğru."
 ],
 "P047-F10": [
  "Katılar yeterince ısı aldıklarında eriyebilir. Isı sıcak olandan soğuğa geçer. Madde ısı alarak veya vererek hâl değiştirebilir. Üçü doğru."
 ],
 "P047-F12": [
  "Sesin ilerlemesi için titreşimi aktaracak madde gerekir. Uzay boşluğunda ses yayılamaz."
 ],
 "P047-F13": [
  "Sebze ve meyve artıkları organik atıktır. Bunlardan kompost yapılabilir. Diğerleri kâğıt, plastik ve pil toplama kutularına ayrılır."
 ],
 "P047-F14": [
  "Elde bulaşık yıkarken özellikle musluk açık kalırsa çok su harcanabilir. Diğer üç davranış su kullanımını azaltır."
 ],
 "P047-F15": [
  "Pilin sembolündeki uzun çizgi artı, kısa çizgi eksi kutbu gösterir. Yalnız D’de araç, isim ve simge uyuşuyor."
 ],
 "P048-F01": [
  "Taşın kütlesi 260 − 200 = 60 g, hacmi 120 − 100 = 20 mL. İlk tartı suyla kabın toplamıdır. II ve III doğru."
 ],
 "P048-F02": [
  "Akışkan olup belirli hacmi olan madde sıvıdır. Gaz da akar ama sabit hacmi yoktur. İkinci soru hacimle ilgili olmalı."
 ],
 "P048-F03": [
  "Metin mıknatısın ulaşımda da kullanıldığını söylüyor ama kullanım sıklıklarını karşılaştırmıyor. En çok ulaşımda kullanıldığı söylenemez."
 ],
 "P048-F04": [
  "Ormana yerleşim kurmak ve su kenarına fabrika yapmak canlıların yaşam alanlarına zarar verebilir. Mavi ve yeşil işaretler seçilir."
 ],
 "P048-F05": [
  "Yer kabuğu kayaçlardan oluşur ve kayaçlarda mineraller bulunur. Magmanın soğumasıyla da kayaçlar oluşabilir. D yollarını izleyince 1’e varırız."
 ],
 "P048-F06": [
  "A’da Güneş 06.00’da, B’de 06.45’te doğuyor. Daha erken Güneş gören A, B’nin doğusundadır."
 ],
 "P048-F07": [
  "Isı alışverişi bittiğinde sıcaklıklar eşit olmalı. İkisinin de 52 °C olduğu seçenek tek uygun sonuçtur."
 ],
 "P048-F08": [
  "Dolanma bir yıl sürer ve mevsimlerin oluşumunda etkilidir. Dönme bir gün sürer ve geceyle gündüzü oluşturur."
 ],
 "P048-F09": [
  "Şemada en büyük dilim ekmek, tahıl ürünleri ve patatese ayrılmış. Bu grubun payı diğerlerinden daha çoktur."
 ],
 "P048-F10": [
  "Metin yapay ışıkların yavru kaplumbağaların hayatını tehlikeye attığını söylüyor. İnsan sağlığı ve uzay araştırmalarından söz etmiyor. Yalnız III çıkarılır."
 ],
 "P048-F11": [
  "Kanser verileri paylaşmak, zararları afişle anlatmak ve bir uzmana danışmak amaca uygundur. Sigara içmenin keyfini öne çıkarmak uygun olmaz. I, III ve IV."
 ],
 "P048-F12": [
  "Alarm aynı kalırken sadece saati saran malzeme değişir. En az ses duyulan malzeme sesi en iyi yalıtandır."
 ],
 "P048-F13": [
  "Yağlar enerji verir. Vitaminler düzenleyicidir. Mineraller ve proteinlerin görevleri doğru yazılmış. 1 ve 2 yanlış."
 ],
 "P048-F14": [
  "Yavuz aynı pili yeniden doldurarak Fatih’ten daha az para ödemiş. Bu örnekte şarjlı pil daha ekonomiktir."
 ],
 "P048-F15": [
  "Mıknatıs toplu iğneyi dokunmadan çeker. Rüzgâr uçurtmaya, ayak topa temas eder. Yalnız I temassızdır."
 ],
 "P051-F01": [
  "Uras kutuları işleyip yeni bir malzeme üretmeden saksı olarak değerlendirecek. Bu yeniden kullanımdır."
 ],
 "P051-F02": [
  "Yeşilay bağımlılıklarla mücadele eder ve toplumu zararlı alışkanlıklar konusunda bilgilendirir."
 ],
 "P051-F03": [
  "A ile B farklı, A ile C aynı kutup olmalı. N-S-N ve S-N-S bu koşulu karşılar. I ve III seçilir."
 ],
 "P051-F04": [
  "Tuzlu su buharlaştırılır, demir mıknatısla alınır, talaş yüzer. Pirinçle su ise süzülerek ayrılır. Üç yöntem doğru verilmiş."
 ],
 "P051-F05": [
  "X sağa giderken yavaşlamak için sola, Y sola giderken yavaşlamak için sağa kuvvet alır. Z sola hızlandığı için kuvvet sola yönelir."
 ],
 "P051-F06": [
  "İki ayranda malzemelerin miktarları farklı. Karışımlarda oran değişebilir ve maddeler özelliklerini korur. Ayran saf madde değildir. Yalnız II doğru."
 ],
 "P051-F07": [
  "Dolanma yaklaşık 365 gün 6 saat sürer. Kendi ekseninde dönme gece ve gündüzü oluşturur. Dönüş yönü batıdan doğuyadır."
 ],
 "P051-F08": [
  "Sesin kaydedilip yeniden dinlenmesini sağlayan ilk araç fonograftır. Yüksek ses kulağa zarar verir. Gereksiz korna ses kirliliği yapar."
 ],
 "P051-F09": [
  "K tablodaki katı maddedir. Katılar sıvı ve gazlar gibi akışkan değildir. Bu yüzden K akışkandır sözü yanlış."
 ],
 "P051-F10": [
  "Eski canlı kalıntısı fosil, ekonomik değeri olan taş maden, minerallerden oluşan yapı kayaçtır. Mineralin tanımı eksik."
 ],
 "P051-F11": [
  "Basit elektrik devresine enerji sağlayan parça pildir. Kablo enerjiyi taşır, anahtar geçişi kontrol eder, ampul ışık verir."
 ],
 "P051-F12": [
  "Ekmek enerji verir, balık proteinle yapım ve onarıma yardımcı olur, portakal vitaminleriyle düzenleyicidir."
 ],
 "P052-F01": [
  "Dünya’nın ekseninin eğik olması, Güneş çevresinde dolanırken ışınların yıl boyunca farklı açılarla gelmesini sağlar. Mevsimler böyle oluşur."
 ],
 "P052-F02": [
  "Mıknatıs nikeli, demiri ve kobaltı çeker. Kurşunu çekmez. Seçilecek numaralar 1, 2 ve 4."
 ],
 "P052-F03": [
  "Yumurtadaki protein onarıma yardım eder. Ekmekteki karbonhidrat enerji verir. Kavundaki su ve vitaminler düzenleyicidir."
 ],
 "P052-F04": [
  "Vuruş duran topu hızlandırır, direk topun yönünü değiştirir ve sonunda top durur. Hikâyede topun sıkıştırıldığı anlatılmıyor."
 ],
 "P052-F05": [
  "Çikolataların toplamı 12 × 125 = 1500 g. Boş kutu 1750 − 1500 = 250 g gelir."
 ],
 "P052-F06": [
  "Altın saf maddedir, D yolundan git. Makarnayı sudan süzerek ayırırız. Eleme denildiği için Y yolundan 2’ye varırız."
 ],
 "P052-F07": [
  "L’nin sütunu en yüksek. Aynı ortamda L daha şiddetli ses verdiğinden diğer ikisine göre daha uzaktan duyulabilir."
 ],
 "P052-F08": [
  "Ay’dan yansıyan ışık doğaldır. Ev, reklam ve far ışıkları yanlış kullanıldığında ışık kirliliği yaratabilir."
 ],
 "P052-F09": [
  "Atık cam işlenip yeni ürüne dönüşüyor. Atık kâğıdı işleyerek defter ve peçete yapmak da aynı şekilde geri dönüşümdür."
 ],
 "P052-F10": [
  "Yaklaşık 365 gün 6 saatte Güneş’in çevresinde dolanan Dünya’dır. D’de bu iki gök cisminin yeri değiştirilmiş."
 ],
 "P052-F11": [
  "Islak çamaşırdaki su buharlaşıp havaya karışır. Çamaşır böyle kurur."
 ],
 "P052-F12": [
  "Duvardaki düğme elektrik yolunu açar veya kapatır. Basit devrede aynı işi anahtar yapar."
 ],
 "P053-F01": [
  "İskelet dinozorun türü ve boyutu, dişler beslenmesi hakkında ipucu verir. Tek fosil bütün dinozorların yok oluş nedenini açıklayamaz."
 ],
 "P053-F02": [
  "Cam macunu biçimini bir süre korur ama bastırınca kolayca şekil değiştirir. Bu nedenle hem katı hem sıvıya benzeyen özellikler gösterir."
 ],
 "P053-F03": [
  "Masayı silerken bezi ileri iter, sonra kendimize doğru çekeriz. Aynı işte iki kuvveti de kullanırız."
 ],
 "P053-F04": [
  "Dünya’nın kendi ekseninde dönmesi gece ve gündüzü oluşturur. Bir dönüş iki kat uzun sürse gece ve gündüz süreleri değişirdi."
 ],
 "P053-F05": [
  "Bu deneyde sadece demir içeren çivi ve ataş çekildi. Sonuç denenen nesneler için geçerlidir. Başka deneylerde nikel ve kobaltın da çekildiğini görebiliriz."
 ],
 "P053-F06": [
  "Ampul ve pil değiştiğinde ışık yanmıyor. Kopuk kablo yenilenince devre tamamlanıyor. Sorunun kabloda olduğunu anlarız."
 ],
 "P053-F07": [
  "4 numaralı lambanın başlığı ışığı yere yönlendirir. Böylece ışık boş yere gökyüzüne yayılmaz."
 ],
 "P053-F08": [
  "Kutular eşit yer kaplıyor ama demir dolu kutu daha ağır. Farklı maddeler eşit hacimde farklı kütlelere sahip olabilir."
 ],
 "P053-F09": [
  "Suyu ve elektriği tasarruflu kullanmak, ürünleri yeniden değerlendirmek daha az doğal kaynak tüketmemizi sağlar."
 ],
 "P053-F10": [
  "X’te mıknatıs demiri kükürtten ayırır. Y’de un ve kepek için eleme gerekir. Z’de saf altını verilen yöntemlerle farklı maddelere ayıramayız."
 ],
 "P053-F11": [
  "Proteinler yapıcı ve onarıcı, karbonhidratlar enerji verici, su ve mineraller düzenleyicidir."
 ],
 "P053-F12": [
  "Origamide düz kâğıt katlanarak bir hayvan ya da eşya biçimi alır. Burada kuvvet şekli değiştirir."
 ],
 "P060-F01": [
  "Yer kabuğu Dünya’nın katmanıdır. Canlılar dış katmanda yaşar. Bazı kayaçların ekonomik değeri vardır ve kayaçlar kara katmanını oluşturur. Sıra D, Y, Y, D."
 ],
 "P060-F02": [
  "Altın ve gümüş takı yapımında kullanılan madenlerdir. Evleri ısıtmak için yakıt olarak kullanılmazlar."
 ],
 "P060-F03": [
  "Taş kömürü yandığında daha çok ısı verir. Linyit de ısı verir ve ikisi de elektrik üretiminde kullanılır. 1 ve 3 doğru."
 ],
 "P060-F04": [
  "Her canlı fosilleşemez. Uygun koşullarda örtülüp korunması gerekir. Bu nedenle farklı yanıt üçüncü sorudaki “Hayır”dır."
 ],
 "P060-F05": [
  "Canlı kalıntısının taşlaşması çok uzun zaman alır. Kısa sürede oluştuğunu söylemek görseldeki fosili açıklamaz."
 ],
 "P060-F06": [
  "Dünya bir günde döner. Güneş’e bakan yüzü aydınlıktır. Güneş çevresindeki dolanması bir yıl sürer."
 ],
 "P060-F07": [
  "Dünya döner ve dolanır. Dolanma 24 saat değil, bir yıl sürer ve batıdan doğuyadır. Evet, hayır, evet sırası üçünde de doğru."
 ],
 "P060-F08": [
  "Bir dolanma yaklaşık 365 gündür. Dünya her gün kendi ekseninde bir dönüş yaptığı için yaklaşık 365 tur bulunur."
 ],
 "P060-F09": [
  "Dengeli beslenme sağlığı destekler. Karbonhidratlar enerji verir ve yağlar darbelerden korur. İlk dört bilgi doğru. İstediğimiz kadar değil, ihtiyacımız kadar yemeliyiz."
 ],
 "P060-F10": [
  "Alkol bilinç kaybı, kalp sorunları, organ hasarı ve para israfına neden olabilir. Kanseri önlediği ve hafızayı güçlendirdiği sözleri yanlış. Dört doğru bilgi var."
 ],
 "P060-F11": [
  "Makarna ve ekmek karbonhidrat kaynağıdır. Proteinler büyümeyi destekler. Yapım ve onarımda başlıca görev proteinlerindir. Selim ile Hilal doğru söylüyor."
 ],
 "P060-F12": [
  "Pedal çevirmek bisikleti hızlandırır, hamura bastırmak şeklini değiştirir, raket topun yönünü değiştirir. Sıra 1-b, 2-c, 3-a."
 ],
 "P060-F13": [
  "Sandalyeyi kendimize çekeriz. Hareket yönündeki kuvvet hızlanma sağlar. Sünger ve lastik esnektir. Geriye yavaşlama kalır."
 ],
 "P060-F14": [
  "Mıknatısın çekimi uçlarında en güçlüdür. Bu kutuplara kuzey için N ve güney için S denir. İkisi de doğru."
 ],
 "P060-F15": [
  "Mıknatıs bölününce küçük parçaların her biri iki kutuplu bir mıknatıs olur. Yeşil karttaki bilgi yanlıştır."
 ],
 "P062-F01": [
  "Ay Dünya çevresinde bir tur atarken Dünya kendi çevresinde yaklaşık bir ay boyunca döner. İlk ifadede D yolunu seç. Türkiye’de en uzun gece 21 Aralık’ta olduğundan Y ile daireye ulaş."
 ],
 "P062-F02": [
  "Yağışlar atmosferde oluşur. En sıcak katman çekirdektir. Manto en dışta değildir. Cevaplar evet, evet, hayır."
 ],
 "P062-F03": [
  "Sigara nefes darlığına iyi gelmez. Yeşilay zararlı alışkanlıklarla mücadele eder. 2’nin yanıtı Y, 3’ün D olmalı. İki yanıt yer değiştirmeli."
 ],
 "P062-F04": [
  "Son tüketim tarihi, TSE damgası ve ambalajın sağlamlığı kontrol edilmelidir. Reklamı belirleyici saymayız. Sol alt kutu boş kalır."
 ],
 "P062-F05": [
  "Demir çivinin satırına bak. Hem suda batıyor hem mıknatıs tarafından çekiliyor. Cam bilye ise batmasına rağmen çekilmiyor."
 ],
 "P062-F06": [
  "İlk iki düzende farklı kutuplar birbirini çeker. Üçüncüde N ile N karşılıklı olduğundan iter. Sıra çeker, çeker, iter."
 ],
 "P062-F07": [
  "Kabuklu mandalina G, boş PET şişe E, şişirilmiş balon M ve tahta kaşık İ suda yüzebilir. Bu harflerle GEMİ yazılır."
 ],
 "P062-F08": [
  "Unla pirinç elenir. İğne mıknatısla alınır. Şekerli su buharlaştırılır. Taş sudan süzülür. Çizgiler 3, 1, 4, 2’ye gider."
 ],
 "P062-F09": [
  "10 ÷ 5 = 2 doğru boyama gerekiyor. A’da kum ve gazoz karışım olduğu için iki doğru var. Demir saf madde olduğundan puan getirmez."
 ],
 "P062-F10": [
  "Güneş’in gün içindeki görünümü ve gölgeler Dünya’nın dönmesiyle değişir. Gece ve gündüzün nedeni de bu dönüştür. Can dolanma dediği için yanılıyor."
 ],
 "P062-F11": [
  "Rüzgâr duran yaprağı hareket ettirir. Raket topun yönünü değiştirir. Kırmızı ışığa yaklaşan otomobil yavaşlar."
 ],
 "P062-F12": [
  "Elma ve salatada düzenleyici vitamin ve mineraller bulunur. Bu yüzden hiç düzenleyici besin bulunmadığını söyleyen Bora yanılıyor."
 ],
 "P062-F13": [
  "Sıradaki son araç LED lambadır. LED daha yeni bir aydınlatma teknolojisidir ve az elektrikle ışık verir."
 ],
 "P062-F14": [
  "Baran’ın hastane çevresinde korna çalma, Kerem’in çok yüksek sesle müzik dinleme önerileri gürültüyü artırır."
 ],
 "P062-F15": [
  "Yıldız’ın örneklerinden toplu iğneyi mıknatıs çeker, silgiyi çekmez. İki örneğin de yanlış olduğu söylenemez."
 ],
 "P063-F01": [
  "Dünya’nın Güneş ışığı almayan tarafında gece yaşanır. Ankara bu taraftaysa Feyza için vakit gecedir."
 ],
 "P063-F02": [
  "Dünya kendi ekseni etrafında döner ve Güneş çevresinde dolanır. Hareketlerin adları dönme ve dolanmadır."
 ],
 "P063-F03": [
  "Fosilleşme çoğunlukla çok uzun bir süreçtir. Bir yıl gibi kısa sürede tamamlandığını söyleyemeyiz."
 ],
 "P063-F04": [
  "Aşırı yağlı yiyeceklerden kaçınmak ve hareket etmek yararlı önerilerdir. Her istediğinden sınırsız yemek uygun değildir. a ve c doğru."
 ],
 "P063-F05": [
  "Büyümeye, yaraların iyileşmesine ve vücudun savunmasına yardım eden yapıcı ve onarıcı besinler proteinlerdir."
 ],
 "P063-F06": [
  "C’deki akciğerler solunan sigara dumanıyla doğrudan karşılaşır. Bu yüzden en çok zarar gören organlar arasındadır."
 ],
 "P063-F07": [
  "Koşma ve oyun sırasında gereken enerjiyi vücudumuz öncelikle karbonhidratlardan alır."
 ],
 "P063-F08": [
  "Tren istasyona yaklaşırken yavaşlar, yolcu indirmek için durur ve ayrılırken hızlanır."
 ],
 "P063-F09": [
  "Karışımların bileşenleri özelliklerini korur ve uygun yöntemlerle ayrılabilir. Karışım için sabit oran gerekmez. I ve III doğru."
 ],
 "P063-F10": [
  "Gereksiz lambaları söndürmek, LED kullanmak ve odaya uygun lamba seçmek enerji tasarrufu sağlar. Gökyüzüne yönelen mavi öneri elenir. Mor, sarı ve yeşil kalır."
 ],
 "P063-F11": [
  "I’de öndeki N arabanın S ucunu sağa çeker. III’te arkadaki N arabanın N ucunu sağa iter. İkisi de 2 yönünde hareket sağlar."
 ],
 "P063-F12": [
  "İlk iki bilgi doğru. Pusulada mıknatıs kullanıldığı için üçüncü işaret yanlış. Dördüncü doğru. Üç doğru 3 × 10 = 30 puan getirir."
 ],
 "P063-F13": [
  "Mıknatıs raptiyeleri ve metal ataşı çeker. Bunların üzerinde daire ve kalp var. Silgi ve balon çekilmez."
 ],
 "P063-F14": [
  "Uras’ın saf madde tanımı doğru. Tuz suda çözünse de özelliğini korur. Suyu buharlaştırarak tuzu yeniden elde edebiliriz. Aras yanılıyor."
 ],
 "P067-F21": [
  "Kemik, yaprak ve hayvan artıkları canlılara aittir. Kayaçlar fosil barındırabilir ama kendileri canlı kalıntısı değildir."
 ],
 "P067-F22": [
  "Ahmet örneklerine sıradan taş ve toprağı da eklemiş. Her taş ve toprak ekonomik değeri olan bir maden sayılmaz. Örneklerinin bir kısmını değiştirmeli."
 ],
 "P067-F23": [
  "Vitaminler vücudu düzenler ve hastalıklara karşı direnci destekler. Enerji vermezler. I ve II doğru."
 ],
 "P067-F25": [
  "İyot nişastayla mavi mor renk verir. Makarna gibi pirinç pilavı da nişastaca zengindir."
 ],
 "P067-F27": [
  "Kapta 750 − 500 = 250 mL boşluk var. Bilye bu boşluğu dolduracak kadar suyu yükseltiyor ve ayrıca 100 mL su taşıyor. Bilyenin hacmi 250 + 100 = 350 mL’dir. Yalnız taşan suyu saymak hatalıdır."
 ],
 "P067-F28": [
  "A’nın sıcaklığı artıyorsa X, 50 °C’den sıcaktır. Y’nin sıcaklığı azalıyorsa Y de X’ten sıcaktır. X için 55, Y için 65 seçince 50 < 55 < 65 sırası sağlanır."
 ],
 "P067-F29": [
  "En kısa sütun I, en uzun sütun II’dir. Kütüphane sessiz, marangoz atölyesi ise makinelerden dolayı gürültülüdür. Okulun sesi bu ikisinin arasında kalabilir."
 ],
 "P067-F30": [
  "Nohut ve unu elekle ayırırız (H). Demir tozunu mıknatıs çeker (A). Naneli ayranı ve talaşlı suyu süzeriz (F ve I). Metal raptiyeleri mıknatısla toplarız (Z). Harfler HAFIZ olur."
 ],
 "F003-Q026": [
  "İkisinin de saçları ve gözleri siyah. Bunlar dışarıdan görülen fiziksel özelliklerdir."
 ],
 "F003-Q027": [
  "Arkadaşımızı korumak için alay edenlere bu davranışın yanlış olduğunu söylemeliyiz."
 ],
 "F003-Q028": [
  "En eski yıl 2007’dir. Şubat mayıstan önce geldiği için ilk doğan 17 Şubat doğumlu çocuktur."
 ],
 "F003-Q029": [
  "Önce doğar, sonra yürümeyi öğreniriz. Anaokulundan sonra ilkokula başlarız. Sıra 3-1-4-2 olur."
 ],
 "F003-Q030": [
  "Önce kişi seçilip randevu alınır. Hazırlık ve görüşmeden sonra bilgiler düzenlenir. Sıra III-II-IV-I olur."
 ],
 "F003-Q031": [
  "Yağlı güreş gibi güreş türleri atalarımızdan günümüze ulaşmıştır."
 ],
 "F003-Q032": [
  "Yunus Dede sokak oyunlarının yerini evde oynanan bilgisayar oyunlarının aldığını anlatıyor."
 ],
 "F003-Q033": [
  "Batı’da Yunanlılarla, Güney’de Fransızlarla, Doğu’da Ermenilerle savaşıldı. Eşleşme 1-F, 2-E, 3-D olur."
 ],
 "F003-Q034": [
  "Halk oyunları, el sanatları ve gelenekler kültürümüzü yaşatır. Alışveriş merkezleri ticaret yapılan yerlerdir."
 ],
 "F003-Q035": [
  "Amasya Genelgesi’ni Erzurum ve Sivas kongreleri izledi. Sonra TBMM açıldı ve Sakarya Savaşı yapıldı."
 ],
 "F003-Q036": [
  "Güneş doğudan doğar. Doğuya bakarken sol kolumuz kuzeyi gösterir."
 ],
 "F003-Q037": [
  "Okul evin batısında, cami doğusundadır. Bu yüzden okul caminin batısında kalır."
 ],
 "F003-Q038": [
  "Krokide okulun hemen önünden Tevfik İleri Caddesi geçiyor."
 ],
 "F003-Q039": [
  "İlk gün yağmur damlaları, ikinci gün güneş, üçüncü gün bulut simgesi olmalı."
 ],
 "F003-Q040": [
  "Evren’in araştırma sevgisi ilgi, Hülya’nın para kazanma gereği ihtiyaç, Sezin’in voleybol becerisi yetenektir."
 ],
 "F003-Q041": [
  "Öğrenci kartı hangi okulda okuduğumuzu gösterir. Genel kimlik belgesi yerine geçmez."
 ],
 "F003-Q042": [
  "Tekâlif-i Milliye Emirleri ile halktan ordu için yiyecek, giyecek ve taşıt gibi yardımlar istendi."
 ],
 "F003-Q043": [
  "Traverten ve dağ doğada oluşur. Baraj ve köprüyü insanlar yapar."
 ],
 "F003-Q044": [
  "Aynı ailede olsalar bile her bireyin T.C. kimlik numarası farklıdır."
 ],
 "F003-Q045": [
  "Anafartalar, Çanakkale Cephesi’ndedir. Mustafa Kemal buradaki başarılarıyla bu unvanı aldı."
 ],
 "F004-Q016": [
  "Bazı parçalar çalışmadığı için Yiğit ve ailesi satıcıdan seti değiştirmesini isteyebilir."
 ],
 "F004-Q017": [
  "Telefonla bilet almak işleri kolaylaştırır. Bu örnek hem telefonun yararını hem teknolojinin değiştiğini gösterir."
 ],
 "F004-Q018": [
  "Aynı gün doğan veya babalarının adı aynı olan kişiler olabilir. T.C. kimlik numarası ise kişiye özeldir."
 ],
 "F004-Q019": [
  "Kimlik numarası vatandaşlıkla, okul kaydı eğitimle, aşı sağlıkla ilgilidir. Beslenmeye örnek verilmemiştir."
 ],
 "F004-Q020": [
  "Sivas, Zonguldak’ın sağında ve aşağısındadır. Yani güneydoğusundadır."
 ],
 "F004-Q021": [
  "Kilim ve dokuma tezgâhı insanların yaşamını ve el sanatlarını tanıtır. Dinozor fosili doğa tarihine aittir."
 ],
 "F004-Q022": [
  "Pazartesi ve perşembe güneşlidir. Salı ve cuma 9 derece olduğu hâlde hava olayları farklıdır."
 ],
 "F004-Q023": [
  "Ökkeş’in yurdu ve milleti için tehlikeyi göze alması vatanseverliğini gösterir."
 ],
 "F004-Q024": [
  "Saltanatın kaldırılması ve kadınların seçimlere katılabilmesi halkın yönetimde söz sahibi olmasını sağladı."
 ],
 "F004-Q025": [
  "Çadır barınma, kuru gıda beslenme ihtiyacını karşılar."
 ],
 "F006-Q021": [
  "Cinsiyet, kimlik numarası ve çipte saklanan bilgiler anlatılmış. Kartın hangi gün verildiği belirtilmemiş."
 ],
 "F006-Q022": [
  "Her toplumun kendine özgü kültürü vardır. Resim ve müzik gibi sanatlar toplumlar arasındaki farklılıkları yansıtabilir."
 ],
 "F006-Q023": [
  "I batıda Yunanlıları, II güneyde Fransızları, III doğuda Ermenileri gösteriyor."
 ],
 "F006-Q024": [
  "TBMM’nin açılmasıyla halk seçtiği temsilciler aracılığıyla ülke yönetiminde söz sahibi oldu."
 ],
 "F006-Q025": [
  "Taşan sular sel, kayan kar çığ, kayan toprak heyelan, toprağın aşınıp taşınması erozyondur."
 ],
 "F006-Q026": [
  "Sağlık, adalet ve eğitim temel ihtiyaçlardır. Turizm gezi ve dinlenme gibi sosyal ihtiyaçlarla ilgilidir."
 ],
 "F006-Q027": [
  "Ürünleri kullandıktan sonra ambalajlarını geri dönüşüme ayırırız. Bu işlem alışverişten sonra yapılır."
 ],
 "F006-Q028": [
  "Sofya Bulgaristan’ın, Şam Suriye’nin başkentidir. Haritada Bulgaristan 1, Suriye 8 ile gösterilmiş."
 ],
 "F006-Q029": [
  "Kerem’in kartında sosyal etkinliklere katılma hakkı yazıyor. Eğitim hakkına örnek olarak okula gitmeyi verebiliriz."
 ],
 "F006-Q030": [
  "Metne göre elektronik atıklardaki tehlikeli maddeler insanlara ve doğaya zarar verebilir."
 ],
 "F007-Q021": [
  "Sarı kutularda sırasıyla anne adı, T.C. kimlik numarası, baba adı ve doğum tarihi bulunmalı."
 ],
 "F007-Q022": [
  "İlk bilgi Amasya Genelgesi’ni, ikincisi Erzurum Kongresi’ni, üçüncüsü Sivas Kongresi’ni anlatır. Havza Genelgesi’ne yer verilmemiştir."
 ],
 "F007-Q023": [
  "Annemizin erkek kardeşi dayımız, babamızın kız kardeşi halamızdır. Bu iki sözcük yer değiştirmeli."
 ],
 "F007-Q024": [
  "Okul parkla aynı hizada ve parkın sağındadır. Parktan okula giderken doğuya ilerleriz."
 ],
 "F007-Q025": [
  "Yarasa geri dönen seslerle cisimlerin yerini bulur. Radar da benzer biçimde yansıyan radyo dalgalarını kullanır."
 ],
 "F007-Q026": [
  "Sırf aydınlığı sevdiği için ışıkları açık bırakmak kişinin tercihidir. Gereksiz yere elektrik harcanır."
 ],
 "F007-Q027": [
  "TBMM 23 Nisan 1920’de açıldı, Cumhuriyet 29 Ekim 1923’te ilan edildi. Demokrasi ve Millî Birlik Günü 15 Temmuz’dur."
 ],
 "F007-Q028": [
  "Her çocuğun fikirlerini özgürce ifade etme hakkı vardır."
 ],
 "F007-Q029": [
  "Seçilen ülkeler arasında Avrupa’dan örnek yok. Almanya Avrupa’dadır."
 ],
 "F007-Q030": [
  "Türkiye’nin batısında Bulgaristan, güneyinde Irak, doğusunda Azerbaycan’a bağlı Nahçıvan bulunur."
 ],
 "F012-Q026": [
  "Kartın çipinde önceki soyadı, din bilgisi ve kartın veriliş nedeni gibi bilgiler saklanabilir."
 ],
 "F012-Q027": [
  "Bir kişiyi kilosu yüzünden arkadaş grubundan dışlamak bireysel farklılıklara saygısızlıktır."
 ],
 "F012-Q028": [
  "Boş zamanlarımızda severek yaptığımız etkinliklere hobi denir."
 ],
 "F012-Q029": [
  "Olayları yaşanma sırasına göre anlatırsak dinleyenler neyin ne zaman olduğunu anlayabilir."
 ],
 "F012-Q030": [
  "Matematik, tarih, edebiyat ve güzel konuşma gibi farklı alanlarla ilgilenmesi çok yönlülüğünü gösterir."
 ],
 "F012-Q031": [
  "Akşam ebesi, yakantop ve aşık geleneksel çocuk oyunlarıdır. Futbol bir takım sporudur."
 ],
 "F012-Q032": [
  "Farklı bölgelerde savaşsalar da hepsinin ortak amacı yurdu işgalden kurtarmaktı."
 ],
 "F012-Q033": [
  "Haritada Giresun Trabzon’un solunda, yani batısında yer alır. Doğusunda Rize vardır."
 ],
 "F012-Q034": [
  "Çay, göl, dağ ve peri bacaları doğal oldukları için kırmızıya boyanır. İnsanların yaptığı diğer beş yer sarı olur."
 ],
 "F012-Q035": [
  "Fiziki haritalarda koyu kahverengi çok yüksek yerleri gösterir. Alçak yerler genellikle yeşildir."
 ],
 "F012-Q036": [
  "Giyim gideri 10.000 TL, market gideri 15.000 TL’dir. Giyime 5.000 TL daha az harcanmış."
 ],
 "F012-Q037": [
  "Bakır çıkarmak madencilik, çay toplamak tarım, koyun yetiştirmek hayvancılıktır."
 ],
 "F012-Q038": [
  "Zeytin dallarıyla çevrili dünya haritası Birleşmiş Milletlerin simgesidir."
 ],
 "F012-Q039": [
  "Kırgızistan, Özbekistan ve Kazakistan bağımsız Türk devletleri arasında sayılır. Pakistan bu grupta yer almaz."
 ],
 "F012-Q040": [
  "Türkiye’de deprem, sel ve orman yangınları tsunamiye göre daha sık görülür."
 ],
 "F012-Q041": [
  "Son görseldeki işlemeli cepken, kuşak ve şalvar yöresel kıyafetlerimizdendir."
 ],
 "F012-Q042": [
  "Türkiye’nin Avrupa’daki topraklarına Trakya, Asya’daki topraklarına Anadolu denir."
 ],
 "F012-Q043": [
  "Yasemin’in okula devam etmesinin engellenmesi eğitim hakkını ihlal eder."
 ],
 "F012-Q044": [
  "Paket üzerinde ürünün hangi tarihe kadar tüketilebileceğini gösteren bilgi son kullanma tarihidir."
 ],
 "F012-Q045": [
  "Logonun ortasındaki yuvarlak tepeli kule Ankara’nın simgelerinden Atakule’dir."
 ],
 "F015-Q003": [
  "Eski telefonlarda görüntülü görüşme yoktu. Teknoloji işleri kolaylaştırsa da yanlış kullanım doğaya zarar verebilir. Yalnız II doğrudur."
 ],
 "F015-Q004": [
  "Önce kişi, yer ve zaman belirlenir. Sorular ve araçlar hazırlanıp görüşmeye gidilir. Sıra 3-5-4-1-2 olur."
 ],
 "F015-Q005": [
  "Parmak izinin kişiye özgü ve taklit edilmesinin güç olması kimliği doğrulamayı kolaylaştırır."
 ],
 "F015-Q006": [
  "Haritada Suriye Türkiye’nin hemen altında yer alır. Bu yön güneydir."
 ],
 "F015-Q007": [
  "Liman ticareti İstanbul’da, deniz turizmi Antalya’da, taş kömürü madenciliği Zonguldak’ta yaygındır."
 ],
 "F015-Q008": [
  "Görselde birden fazla ilin adı, can kayıpları ve hasarlı binalar var. Diğer afetlerle karşılaştırma yapılmamış."
 ],
 "F015-Q009": [
  "Aytaç 2011’de, kardeşi 2018’de doğmuş. Yıllar arasındaki fark 2018 − 2011 = 7’dir."
 ],
 "F015-Q010": [
  "I ve III doğru, IV yanlış olarak doğru işaretlenmiş. II ve V de doğru olmalıydı. Öğrenci 3 × 10 = 30 puan alır."
 ],
 "F015-Q011": [
  "Odayı düzenlemek aileye, ders ve ödevler okula karşı sorumluluktur. Evin geçimini sağlamak yetişkinlerin görevidir."
 ],
 "F015-Q012": [
  "Haritanın açıklamasında yeşil 0-200 metre arasındaki yükseltiyi gösteriyor. Bitki örtüsüyle ilgili bilgi verilmiyor."
 ],
 "F015-Q014": [
  "Öğretmenin çizimleri beğenip yarışmaya göndermesi resim yapma yeteneğini gösterir. III. satırda yetenek işaretlenmeliydi."
 ],
 "F015-Q015": [
  "Tatbikatta öğrenciler deprem anında ne yapacaklarını uygulayarak öğrenirler."
 ],
 "F015-Q016": [
  "Çocuklar geleneksel oyunları büyüklerinden öğrenip sonraki kuşaklara aktarır."
 ],
 "F015-Q017": [
  "Kroki kuş bakışı ve kabataslak çizilir. Belirli bir ölçek kullanılmaz, yer şekilleri ayrıntılı gösterilmez. II ve III yanlıştır."
 ],
 "F015-Q018": [
  "Renkler yükseltiyi ve derinliği gösterir. Doğuya doğru kahverenginin artması yükseltinin arttığını anlatır. İki bilgi doğrudur."
 ],
 "F015-Q019": [
  "ENIAC basit bir hesap için 15 saniye harcıyordu. Günümüz bilgisayarları aynı işlemi çok daha hızlı yapar."
 ],
 "F015-Q020": [
  "Metinde boşanma, iş kaybı ve iletişim sorunları anlatılmış. Bilgiye erişimin engellendiği söylenmemiş."
 ],
 "F015-Q021": [
  "Rize’de yağışın ormancılıkla, Erzurum’da otlakların hayvancılıkla ilişkisi görülüyor. Yalnız II çıkarılabilir."
 ],
 "F015-Q022": [
  "Kâğıt ve camı geri dönüştürmek enerji ve ham madde tasarrufu sağlar. Tarımsal üretimi doğrudan artırmaz."
 ],
 "F015-Q023": [
  "İki ülkede de şadırvanlar, kahve kültürü ve çeşmelerle ilgili benzer inanışlar vardır. Bu örnekler ortak kültür değerlerini gösterir."
 ],
 "F017-Q016": [
  "Rana odasından, okulundan ve fikirlerini söyleyebilmesinden söz ediyor. Oyun oynamaktan bahsetmiyor."
 ],
 "F017-Q017": [
  "Millî cemiyetlerin birleştirilmesi kararı Sivas Kongresi’nde alındı."
 ],
 "F017-Q018": [
  "Sağlam zemin seçimi özellikle deprem zararlarını azaltmak için vurgulanır. Görsellerde erozyon, sel, heyelan ve orman yangını var."
 ],
 "F017-Q019": [
  "Sağ kolu doğuyu gösteren Zehra kuzeye bakar. Karınca yuvalarının girişleri ise genellikle güneye bakar."
 ],
 "F017-Q020": [
  "Yaralansa ve malzemesi azalsa da mücadeleyi sürdürmesi kararlılığını ve vatan sevgisini gösterir."
 ],
 "F017-Q021": [
  "Ekmek temel beslenme ihtiyacıdır. Derya’nın cümlesinde bir ihtiyaç anlatılıyor."
 ],
 "F017-Q022": [
  "Fotoğraf ve imza kartın ön yüzünde görülebilir. Parmak izi ve ayrıntılı nüfus kayıt bilgileri çipte saklanır."
 ],
 "F017-Q023": [
  "Bilinçli tüketici yalnızca reklama bakarak karar vermez. Ürünün kalitesini ve fiyatını araştırır."
 ],
 "F017-Q024": [
  "Çanakkale Savaşı’nı Samsun’a hareket, TBMM’nin açılması ve Cumhuriyet’in ilanı izledi. Sıra II-IV-I-III olur."
 ],
 "F017-Q025": [
  "Bulgaristan Türkiye’nin Avrupa’daki topraklarına, Gürcistan ise Asya’daki topraklarına komşudur."
 ],
 "F018-Q026": [
  "Doktorlar stetoskopla hastaların kalp ve akciğer seslerini dinler."
 ],
 "F018-Q027": [
  "Görselde bir televizyon var. John Logie Baird ilk çalışan televizyon sistemlerinden birini geliştirdi."
 ],
 "F018-Q028": [
  "Televizyon haberleri iletir, telsiz ve telefon insanların haberleşmesini sağlar. Üçü de iletişim aracıdır."
 ],
 "F018-Q029": [
  "Buse önce konuşmayı öğrenmiş, sonra okula başlamış, üçüncü sınıfta yarışmayı kazanmış. Sıra I-II-III olur."
 ],
 "F018-Q030": [
  "Çelik çomakta uzun sopayla kısa sopaya vurulur ve kısa sopa olabildiğince uzağa gönderilir."
 ],
 "F018-Q031": [
  "Okhan hem basketbolu hem yüzmeyi seviyor. Hangisini daha çok sevdiğini söylemiyor."
 ],
 "F018-Q032": [
  "Amasya Genelgesi ile Erzurum ve Sivas kongrelerini hatırlayalım. Bu hazırlık toplantıları arasında Konya yoktur."
 ],
 "F018-Q033": [
  "İnönü Savaşları Batı Cephesi’nde Yunan ordusuna karşı yapıldı."
 ],
 "F018-Q034": [
  "Ekmek ve süt beslenme, pantolon giyinme ihtiyacını karşılar. Paten eğlence ve spor için kullanılır."
 ],
 "F018-Q035": [
  "Bilinçli tüketici tarihi geçmiş ürün almamak için paketteki son kullanma tarihini kontrol eder."
 ],
 "F018-Q036": [
  "Başkentimiz Ankara, İstiklâl Marşımız ve bayrağımız bağımsızlığımızı simgeler."
 ],
 "F018-Q037": [
  "İlçede devleti kaymakam temsil eder. İlde bu görevi vali üstlenir."
 ],
 "F018-Q038": [
  "Anayasa düşünce, seyahat ve mülkiyet haklarını korur. Tartışma özgürlüğü ayrı bir hak başlığı olarak sayılmaz."
 ],
 "F018-Q039": [
  "Volkanik patlamalar ve depremler yerin içindeki hareketlerden kaynaklanır. İkisinin de oluşması için yağış veya rüzgâr gerekmez."
 ],
 "F018-Q040": [
  "Kahverengi yüksek yerleri gösterir. Seçenekler içinde yüksek bir dağ olan Nemrut Dağı bu renkle gösterilir."
 ],
 "F018-Q041": [
  "Şair, uğruna can verilen yurdun hiçbir karşılık için bırakılmamasını isteyerek vatan sevgisini anlatır."
 ],
 "F018-Q042": [
  "Bilim insanı tarafsız olmalı ve sonuca ulaşırken kanıtları dikkate almalıdır."
 ],
 "F018-Q043": [
  "Gözde bilgiyi birkaç güvenilir kaynaktan araştırıp sonuçları karşılaştırmalıdır."
 ],
 "F018-Q044": [
  "Çocukların zorla çalıştırılmaya karşı korunma hakkı vardır."
 ],
 "F018-Q045": [
  "Domates işlenerek yeni bir ürün olan salçaya dönüştürülür. Bu işlem üretimdir."
 ],
 "F022-Q026": [
  "Kartın arkasında anne adı, baba adı ve veren makam yazılıdır. Nüfusa kayıtlı olunan il burada yazmaz."
 ],
 "F022-Q027": [
  "1919’da Samsun’a çıkış, 1923’te Cumhuriyet’in ilanından önce gelir. II ve III yer değiştirmeli."
 ],
 "F022-Q028": [
  "Müzik alanında başarı için ilgi, yetenek ve çalışma önemlidir. Televizyona çıkmak tek başına müzik becerisi kazandırmaz."
 ],
 "F022-Q029": [
  "Mirasın tutarı özel bir bilgidir. Aile tarihini öğrenmek için büyüklerin anılarını sormak daha uygundur."
 ],
 "F022-Q030": [
  "Haritada Erzurum, Sivas ve Ankara da var. Bu şehirler Karadeniz Bölgesi’nin dışındadır."
 ],
 "F022-Q031": [
  "Şahin Bey, Antep’i Fransızlara karşı savunurken şehit oldu."
 ],
 "F022-Q032": [
  "Yunanistan haritanın solunda, yani Türkiye’nin batısında yer alır."
 ],
 "F022-Q033": [
  "Eğimli yamaçlarda toprak kayarsa heyelan, büyük kar kütleleri kayarsa çığ oluşur."
 ],
 "F022-Q034": [
  "Sanatçının hem sesini duymamızı hem görüntüsünü görmemizi sağlayan araç televizyondur."
 ],
 "F022-Q035": [
  "Daha önce yapılmamış bir şey üretme isteği Google’ın kurucularının yenilikçi olduğunu gösterir."
 ],
 "F022-Q036": [
  "Telefonun yanlış kullanımından doğan işitme kaybı, teknolojinin verebileceği zararlara örnektir."
 ],
 "F022-Q037": [
  "Fatma eskiyen çantasını yenilemiş ve karnını doyurmuş. Bunlar ihtiyaçlarını da karşıladığını gösterir."
 ],
 "F022-Q038": [
  "Önce 2023’te eylül ve ekim, ardından 2024’te 22 ve 26 Mart gelir. Sıra Ermenistan, Letonya, Macaristan, Avusturya olur."
 ],
 "F022-Q040": [
  "TSE damgası ürünün ilgili Türk standardına uygun olduğunu gösterir."
 ],
 "F022-Q041": [
  "Ayağını yorganına göre uzatmak gelirine göre harcamak demektir. Diğer sözler küçük birikimlerin önemini anlatır."
 ],
 "F022-Q042": [
  "Ülkemizde çocuk haklarının korunmasıyla görevli bakanlığın bugünkü adı Aile ve Sosyal Hizmetler Bakanlığıdır."
 ],
 "F022-Q043": [
  "Piramitler ve İskenderiye Feneri, Kuzey Afrika’daki Mısır’ı tanıtan ipuçlarıdır."
 ],
 "F022-Q044": [
  "Okul 1, doğusundaki market 2’dir. Kitabevi iş yerinin batısında olduğuna göre 3 kitabevi, 4 iş yeridir."
 ],
 "F022-Q045": [
  "Bombardıman yüzünden okula gidememe ve güvenli bir yer arama ipuçları Gazze’yi düşündürür."
 ],
 "F024-Q021": [
  "Saygı, yetenek, sevgi ve ihtiyaç sözcüklerini yerleştirelim. Yeteneğin ikinci harfi E, ihtiyacın ilk harfi İ’dir."
 ],
 "F024-Q022": [
  "Doğu Cephesi Kâzım Karabekir, Güney Cephesi Sütçü İmam, Batı Cephesi İsmet İnönü ile eşleşir. İki ok yukarı, bir ok aşağı eğilir."
 ],
 "F024-Q023": [
  "Kare güney ile batı arasındadır. Altıgen ise sağda, yani doğudadır."
 ],
 "F024-Q024": [
  "Elektrik doğada vardır. Hezarfen uçuş denemesiyle tanınır. Bilgisayarı aşırı kullanmak zararlıdır. Tıpta da görüntü yansıtılabilir."
 ],
 "F024-Q025": [
  "Harcama yaparken önce ihtiyaçlarımızı karşılamalıyız. Ayşe bu sırayı ters söylemiş."
 ],
 "F024-Q026": [
  "Yavru Vatan sözü ve Lefkoşa, Kıbrıs Adası’ndaki Kuzey Kıbrıs Türk Cumhuriyeti’ni anlatır."
 ],
 "F024-Q027": [
  "Tutumlu olmak sorumluluk, eğlenmek ise haktır. 2 ile b yer değiştirmelidir."
 ],
 "F024-Q028": [
  "Okulumuzun yazılı olduğu sağ alt kutuyu çıkarınca üstte iki, sol altta bir kutu kalır."
 ],
 "F024-Q029": [
  "Kapıkule Bulgaristan’a, İpsala Yunanistan’a, Habur Irak’a, Gürbulak İran’a açılır. Suriye dışarıda kalır."
 ],
 "F024-Q030": [
  "Animatör turizm alanında, gıda mühendisi beslenme alanında çalışır. Bu iki alan yer değiştirmeli."
 ],
 "F025-Q026": [
  "Metinde Erzurum’da vatanın bütünlüğünün vurgulandığı, Sivas’ta ise cemiyetlerin birleştirildiği yazıyor. Yalnız II doğrudan destekleniyor."
 ],
 "F025-Q027": [
  "Pınar’ın İngilizce kursuna gitmesi kendi eğitimiyle ilgilidir. Başkasının duygularını anlamaya çalıştığını göstermez."
 ],
 "F025-Q028": [
  "Saklambaç hâlâ oynanırken yeni teknolojilerle bilgisayar oyunları da ortaya çıkmış. Kültür devam ederken değişebilir."
 ],
 "F025-Q029": [
  "Metin geri dönüşümün ham madde ihtiyacını, ithalatı ve kirliliği azalttığını anlatır. Ülkenin enerji ihtiyacını karşıladığı söylenmemiş."
 ],
 "F025-Q030": [
  "Öğrencilerin önerileri dinleyip okuyacakları kitabı kendilerinin seçmesi özgürce karar verebildiklerini gösterir."
 ],
 "F025-Q031": [
  "Batıda Yunanistan vardır ve en uzun kara sınırımız Suriye iledir. İran’ın başkenti Tahran’dır. I ve III doğrudur."
 ],
 "F025-Q032": [
  "Ali Saip Bey, Urfa’da halkı örgütleyerek Fransız işgaline karşı direnişe öncülük etti."
 ],
 "F025-Q033": [
  "Verilen haritada Sinop sarı, Karaman beyaz, Artvin sarı ve turuncu bölgededir. Mardin ikinci derece renginde olmadığı için III elenir."
 ],
 "F025-Q034": [
  "Boğaz Köprüsü’nü insanlar inşa etti. Göl, travertenler ve peri bacaları doğada oluştu."
 ],
 "F025-Q035": [
  "Pazartesi gününün karşısında yağmur simgesi var. Esra o gün şemsiyesini almalı."
 ],
 "F028-Q026": [
  "Bir işi yapabilme becerisi yetenek, kendini başkasının yerine koyma empatidir. Kimlik işlemlerini nüfus müdürlükleri yürütür."
 ],
 "F028-Q027": [
  "Akraba ziyareti, düğün yemeği ve büyüklerin elini öpmek geleneklerimizdendir. Okul kurallarına uymak öğrencinin sorumluluğudur."
 ],
 "F028-Q028": [
  "Önce kiminle görüşeceğimizi seçeriz. Sonra o kişiyle görüşmenin yerini ve zamanını belirleriz."
 ],
 "F028-Q029": [
  "Çocukların savaş ve şiddetten uzak, güven içinde büyümesi yaşama hakkıyla ilgilidir."
 ],
 "F028-Q030": [
  "Harita tek bir günün hava durumunu gösterir. Bir bölgede kaç gün bulutlu hava yaşandığını buradan öğrenemeyiz."
 ],
 "F028-Q031": [
  "Halide Edip’in halka seslenmesi ve gazeteciliği anlatılmış. Ekonomiyle ilgili bir çalışmasından söz edilmemiş."
 ],
 "F028-Q032": [
  "Yunanistan’a İpsala ve Pazarkule’den geçilir. Kapıkule Bulgaristan’a, Dilucu Nahçıvan’a açılır."
 ],
 "F028-Q033": [
  "Furkan’ın söylediğinin aksine krokide küçültme kabataslak yapılır. Belirli bir ölçek kullanılmaz."
 ],
 "F028-Q034": [
  "2012’de nisan hazirandan, 2016’da mart temmuzdan önce gelir. Doğumdan okula başlama gününe sıra e, a, f, ç, c, b, d olur."
 ],
 "F028-Q035": [
  "Mustafa Kemal geçmiş savaşları inceleyerek Almanya’nın yenilebileceğini önceden sezmiş. Bu ileri görüşlülüktür."
 ],
 "F037-Q026": [
  "T.C. kimlik kartının ön yüzünde kişiye özel 11 rakamlı kimlik numarası bulunur."
 ],
 "F037-Q027": [
  "2 ve 4 yer değiştirince yıllar 2007, 2008, 2011, 2013 ve 2017 olarak sıralanır."
 ],
 "F037-Q028": [
  "Biniş rampası tekerlekli sandalye kullanan kişilerin toplu taşıma araçlarına binmesini kolaylaştırır."
 ],
 "F037-Q029": [
  "Trabzon’da horon, Diyarbakır’da halay oynanması kültürün yöreden yöreye değişebildiğini gösterir."
 ],
 "F037-Q030": [
  "Türkiye’nin kuzeyinde Karadeniz, güneyinde Akdeniz yer alır."
 ],
 "F037-Q031": [
  "Metnin başında üç cephede mücadele edildiği belirtilmiş. Güney Cephesi bu üç cepheden biridir."
 ],
 "F037-Q032": [
  "1919’da önce Erzurum, sonra Sivas Kongresi yapıldı. 1920’de TBMM açıldı, 1923’te Cumhuriyet ilan edildi."
 ],
 "F037-Q033": [
  "İzmir’de Yunan işgaline karşı ilk kurşunu atan kişi gazeteci Hasan Tahsin’dir."
 ],
 "F037-Q034": [
  "Aile büyükleri, eski eşyalar ve fotoğraflar aile geçmişini aydınlatır. Sınıf arkadaşı bu konuda doğrudan bilgi kaynağı sayılmaz."
 ],
 "F037-Q035": [
  "Ayın 17 günü kar yağmış. Çorum’da bu kadar çok kar yağışlı gün kış mevsimini düşündürür."
 ],
 "F037-Q036": [
  "Sokak ve parkı herkes kullanır. Buraları temiz tutmak topluma karşı sorumluluğumuzdur."
 ],
 "F037-Q037": [
  "Fotoğrafta sel suları görülüyor. Akarsu yataklarından uzağa ev yapmak taşkından zarar görme riskini azaltır."
 ],
 "F037-Q038": [
  "Park okulun solundadır. Yön okuna göre sol taraf batıyı gösterir."
 ],
 "F037-Q039": [
  "Mum ve ampul aydınlatma sağlar. Benzer biçimde abaküs ve hesap makinesi de aynı amaçla, hesap yapmak için kullanılır."
 ],
 "F037-Q040": [
  "Radyo ve televizyon yayınlarını Radyo ve Televizyon Üst Kurulu, kısaca RTÜK, denetler."
 ],
 "F037-Q041": [
  "Sürücü araç kullanırken telefonla konuşuyor. Bu davranış dikkatini dağıtır ve kaza riskini artırır."
 ],
 "F037-Q042": [
  "Peynirin güvenle tüketilebilmesi için ambalajdaki son kullanma tarihinin geçmediğini kontrol etmeliyiz."
 ],
 "F037-Q043": [
  "Sorumlu satıcı hatalı ürünle ilgili şikâyeti dinleyip müşteriye çözüm sunar."
 ],
 "F037-Q044": [
  "Ayağını yorganına göre uzat sözü, harcamalarımızı gelirimize göre ayarlamamızı öğütler."
 ],
 "F037-Q045": [
  "Bulgaristan Türkiye’ye kara sınırıyla komşudur. İki ülke arasında kara yoluyla geçiş yapılabilir."
 ],
 "F040-Q016": [
  "Yeni kimliklerde kadınlar ve erkekler için aynı turkuaz renk kullanılıyor. Renge göre ayrım kaldırılmıştır."
 ],
 "F040-Q017": [
  "Empati, bireysel farklılıklar ve kronolojiyle ilgili 1, 2 ve 6 doğrudur. Kimliği muhtar vermez, yetenek fiziksel özellik değildir ve ikizlerin parmak izleri farklıdır. Üç doğru, üç yanlış vardır."
 ],
 "F040-Q018": [
  "4 numaralı yer koyu kahverengiyle gösterilmiş. Bu renk diğer işaretli yerlere göre daha fazla yükseltiyi belirtir."
 ],
 "F040-Q019": [
  "Okulun hemen yukarısında hastane var. Krokinin üst tarafı kuzeyi gösterir."
 ],
 "F040-Q020": [
  "LED lambaların geliştirilmesi teknolojinin ilerlediğini gösterir. Bundan sonra yeni bir gelişme olmayacağını söyleyemeyiz."
 ],
 "F040-Q021": [
  "Metin farklı yüzyıllardan uçuş denemeleri anlatıyor. Bu çalışmaların belirli dönemlerle sınırlı kaldığı sonucuna varamayız."
 ],
 "F040-Q022": [
  "Samsun’dan sonra sırasıyla Amasya, Erzurum, Sivas ve Ankara’ya gidildi."
 ],
 "F040-Q023": [
  "İki devlet, bir millet sözü Türkiye ve Azerbaycan arasındaki tarihî ve kültürel yakınlığı anlatır."
 ],
 "F040-Q024": [
  "Sivas’ın denize kıyısı yoktur. Verilen bilgilerde tarım, ulaşım ve madencilik için iş imkânları vardır."
 ],
 "F040-Q025": [
  "Sütçü İmam Maraş’la, Ali Saip Bey Urfa’yla, Şahin Bey Antep’le, Şerife Bacı Kastamonu’yla eşleşir."
 ],
 "F041-Q016": [
  "Traktör gibi araçlar yaygınlaştıkça toprağı sabanla süren çiftçi sayısının azalması beklenir."
 ],
 "F041-Q017": [
  "Telefon Graham Bell ile, telgraf Samuel Mors ile eşleşir. Bu iki isim yer değiştirmeli."
 ],
 "F041-Q018": [
  "Toprağın yamaçtan kayması heyelan, aşınıp taşınması erozyon, su baskını ise seldir."
 ],
 "F041-Q019": [
  "Şahin Bey Antep’te, Hasan Tahsin İzmir’de direndi. İnebolu’dan Ankara’ya uzanan yol İstiklâl Yolu’dur. Kurtuluş Yolu açıkta kalır."
 ],
 "F041-Q020": [
  "İpuçları sırasıyla Azerbaycan, KKTC, Japonya ve Bulgaristan’ı anlatıyor. Yunanistan’a ait ipucu yok."
 ],
 "F041-Q021": [
  "Ayşe’nin kullanabileceği çantaları var. Bütçe hazırlarken gereksiz harcamalardan kaçınmalıyız."
 ],
 "F041-Q022": [
  "Kimlik kartı kişiye aittir. Kartta kişinin kaç kardeşi olduğu yazmaz."
 ],
 "F041-Q023": [
  "Haritada sıfırın altındaki sıcaklıklar görülüyor. Ancak yükselti gösterilmediği için sıcaklık düşüşünün nedeni bu haritadan belirlenemez."
 ],
 "F041-Q024": [
  "Çocukların oyun oynama hakkı vardır. Bu hak ailelerinin telefonunu kullanabilmeyi şart koşmaz."
 ],
 "F041-Q025": [
  "Deniz Apartmanı’ndan batıya gidip parkla acil toplanma alanının arasından kuzeye dönerse okula ulaşır."
 ],
 "F044-Q021": [
  "Can nelerden hoşlandığını henüz bilmiyor. Farklı etkinlikleri denemesi ilgilerini ve yeteneklerini keşfetmesine yardımcı olabilir."
 ],
 "F044-Q022": [
  "Arkadaşımıza zaman tanıyıp yazı veya işaret gibi farklı iletişim yolları deneyebiliriz."
 ],
 "F044-Q024": [
  "Selda eski oyunların hâlâ oynandığını, günümüzde ise sanal oyunların daha çok tercih edildiğini söylüyor."
 ],
 "F044-Q025": [
  "Sütçü İmam’ın halkı harekete geçirmesi, halkın da bağımsızlık mücadelesine katıldığını gösterir."
 ],
 "F044-Q026": [
  "Mektuptan anlık mesaja geçiş iletişimi hızlandırmıştır. Bu örnekte duyguların zarar gördüğünü gösteren bilgi yoktur."
 ],
 "F044-Q027": [
  "Sude’ye artık uyan bir mont gerekiyor. Önce bu ihtiyacını karşılayıp oyuncak isteğini erteleyebilir."
 ],
 "F044-Q028": [
  "Akdeniz’i Kızıldeniz’e bağlayan Süveyş Kanalı, hem Afrika’da hem Asya’da toprağı bulunan Mısır’dadır."
 ],
 "F044-Q029": [
  "İndirimli sütün son kullanma tarihi geçmiş. Ali sağlığını korumak için tarihi geçmemiş sütü seçmelidir."
 ],
 "F044-Q030": [
  "Elif kendi haklarını öğrenmiş ve diğer insanların da haklarına saygı göstermeye başlamış."
 ],
 "F046-Q026": [
  "Sağlığını korumak herkes için bir ihtiyaç ve sorumluluktur. Yaprak toplamak gibi bir ilgi alanı sayılmaz."
 ],
 "F046-Q027": [
  "4-A’ya en yakın çıkış müdür odasıyla 4-C arasındadır. Arda önce doğuya ilerleyip sonra güneye dönmelidir."
 ],
 "F046-Q028": [
  "Horon, kaşık oyunu ve zeybek yöresel oyunlarımızdır. Salsa Latin Amerika kökenlidir."
 ],
 "F046-Q029": [
  "Görseller trenlerin zamanla geliştiğini gösteriyor. Bilet fiyatları hakkında bilgi vermiyor."
 ],
 "F046-Q030": [
  "Grafikte iki güneşli, iki bulutlu, iki yağmurlu ve bir karlı gün var. Toplam yedi gün eder."
 ],
 "F046-Q031": [
  "Şiddet veya istismar çocuğun güvenliğini tehlikeye sokar. Devlet böyle durumlarda çocuğu koruma altına alabilir."
 ],
 "F046-Q032": [
  "Başka bir ülkenin kuklası olmak, kendi kararlarını veremeyip o ülkenin emirleriyle yönetilmek anlamına gelir."
 ],
 "F046-Q033": [
  "Çiftçi buğday ve sebze gibi ürünler yetiştirir. Öğretmen, doktor ve itfaiyeci hizmet sunar."
 ],
 "F046-Q034": [
  "Millî egemenlik halkın yönetimde söz sahibi olmasıdır. TBMM’nin açılmasıyla milletin temsilcileri yönetime katıldı."
 ],
 "F046-Q035": [
  "İki devlet, tek millet sözü ve petrol boru hatları Azerbaycan’ı işaret eder."
 ],
 "F046-Q036": [
  "Aşık oyununda küçük kemiklere vurularak bunlar çizilen dairenin dışına çıkarılmaya çalışılır."
 ],
 "F046-Q037": [
  "Siyasi harita ülke ve il sınırlarını gösterir. Dağları incelemek için fiziki haritadan yararlanılır."
 ],
 "F046-Q038": [
  "Sel, çığ ve heyelanı yağışlar tetikleyebilir. Depremlerin başlıca nedeni yer kabuğundaki hareketlerdir."
 ],
 "F046-Q039": [
  "Manisa’nın verimli ovaları ve elverişli iklimi üzüm gibi birçok tarım ürününün yetişmesini sağlar."
 ],
 "F046-Q040": [
  "Yöresel kıyafetler ve oyunlar toplumların geleneklerine göre biçimlenir. Kültürler değiştikçe bunlar da farklılaşır."
 ],
 "F046-Q041": [
  "Eyfel Kulesi Fransa’da, Ayasofya Türkiye’de, piramitler Mısır’dadır."
 ],
 "F046-Q042": [
  "Konya, seçeneklerdeki diğer şehirlere göre büyük ve etkin fay kuşaklarından daha uzaktadır. Yine de deprem olabilir."
 ],
 "F046-Q043": [
  "Haritada Polatlı gibi geniş ilçeler görülüyor. Yenimahalle bunlardan daha küçük bir alan kaplıyor."
 ],
 "F046-Q044": [
  "Erdem zamanını planlayarak hem misafirlerle ilgilenebilir hem ödevini uyku saatinden önce tamamlayabilirdi."
 ],
 "F046-Q045": [
  "Doğumdan sonra ilk öğrenim, ardından Paris’te eğitim ve son olarak okulun kurulması gelir. II ile IV yer değiştirmeli."
 ],
 "F047-Q003": [
  "Tam dolmadan çalıştırılan makine daha sık kullanılır. Bu da aynı miktarda bulaşık için elektrik tüketimini artırır."
 ],
 "F047-Q004": [
  "Yarasalar kendi çıkardıkları seslerin yankısını kullanır. Radarın geliştirilmesine bu özellik örnek olmuştur."
 ],
 "F047-Q005": [
  "Arkadaşımıza acıyarak sürekli yardım önermek onu rahatsız edebilir. Yardıma ihtiyacı olup olmadığını kendisine sormalıyız."
 ],
 "F047-Q006": [
  "Çanta hazırlama afet öncesine, pencereden uzak durma afet anına, yaralanmaları kontrol etme afet sonrasına örnektir."
 ],
 "F047-Q007": [
  "Robot ve resim atölyeleri Ali’nin boş zamanlarını değerlendirip sanata katılmasını sağlar. Bu etkinliklerde sağlık hizmeti sunulmaz."
 ],
 "F047-Q008": [
  "Halkın birlik kurup Fransızları geri çekilmeye zorlaması II ve III’ü destekler. Metinde illerin aldığı unvanlar yoktur."
 ],
 "F047-Q009": [
  "Üçüncü günün simgesinde yağmur damlaları var. Ahmet o gün yanına şemsiye almalıdır."
 ],
 "F047-Q010": [
  "Mustafa Kemal’in Çanakkale’deki başarıları halk tarafından tanınmasını sağladı."
 ],
 "F047-Q011": [
  "Haritayı okuyup çevreyle karşılaştırmak dikkat ve düşünme gerektirir. Oryantiringde yalnızca hızlı koşmak yetmez."
 ],
 "F047-Q012": [
  "1 numaralı yüksek ve dağlık yerde yerleşmek güçtür. 2 numaralı Marmara çevresinde ulaşım ve iş olanakları nüfusu artırır."
 ],
 "F047-Q014": [
  "Savaş çocukların can güvenliğini tehlikeye atar. Diğer haklardan yararlanabilmek için önce yaşama hakkı korunmalıdır."
 ],
 "F047-Q015": [
  "Bulak Mağarası doğal, Safranbolu evleri beşerî unsurdur. İki örnek de aynı çevrede bulunur."
 ],
 "F047-Q016": [
  "Haritalar nüfusun her yere eşit dağılmadığını ve dağlık yerlerde genellikle seyrek olduğunu gösterir. I ve III doğrudur."
 ],
 "F047-Q017": [
  "İhtiyacını belirleyip fiyat ve kalite karşılaştırması yapmak bilinçli tüketici davranışıdır."
 ],
 "F047-Q018": [
  "Metne göre kentleşme sonucunda bahçeler ve boş alanlar azalmış. Bu değişim çocukların oyunlarını etkilemiş."
 ],
 "F047-Q019": [
  "Farklılıklar arkadaşlığı engellemez ve herkesin kendine özgü özellikleri vardır. Herkes aynı düşünmez. Empati yardımlaşmayı kolaylaştırır. Sıra D-D-Y-D olur."
 ],
 "F047-Q020": [
  "Braille alfabesindeki kabartmalar parmaklarla okunabilir. Böylece görme engelliler kitaplardan yararlanabilir."
 ],
 "F047-Q021": [
  "Cumartesi sütunu rüzgâr simgesine, pazar sütunu güneş simgesine kadar yükselmiş."
 ],
 "F047-Q022": [
  "Görselde en çok ekmek israf edildiği belirtilmiş. Ülkelerin sıralaması ve açlık yaşayanların kıtası verilmemiş."
 ],
 "F047-Q023": [
  "Sakarya Zaferi’nden sonra da savaş sürdü. Büyük Taarruz daha sonra gerçekleşti."
 ],
 "F057-Q021": [
  "İkizlerin doğum tarihleri ve anne baba adları aynı olabilir. Her kimlik kartına ayrı bir seri numarası verilir."
 ],
 "F057-Q022": [
  "Güney’de Fransızlarla, Batı’da Yunanlılarla, Doğu’da Kâzım Karabekir komutasında Ermenilerle savaşıldı. Ankara işgal edilmedi."
 ],
 "F057-Q023": [
  "Damlataş Mağarası doğada oluştu. Saray, kule ve barajı insanlar inşa etti."
 ],
 "F057-Q024": [
  "Doktorlar stetoskopla vücuttaki sesleri dinler, röntgen ve MR ile vücudun içini görüntüler. Numaralar 1, 5 ve 6’dır."
 ],
 "F057-Q025": [
  "Arkadaşlarla geziye çıkmak birlikte vakit geçirme ve paylaşma gibi sosyal ihtiyaçları karşılar."
 ],
 "F057-Q026": [
  "Buzdolabı, cep telefonu ve bilgisayar için garanti belgesi alınır. Bunlar 1, 2 ve 5 numaralı kartlardır."
 ],
 "F057-Q027": [
  "Atıkları ayırmayı öğretmek ve güneş enerjisinden yararlanmak kaynakları korur. İnternet kullanımını artırmak tek başına tasarruf sağlamaz."
 ],
 "F057-Q028": [
  "Ağaçlandırma toprağın aşınmasını önlemeye yardımcı olur. Depreme hazırlık için ise eşyaları sabitler, çanta ve plan hazırlarız."
 ],
 "F057-Q029": [
  "Çocuklar alışverişe yardım edebilir. Ancak evin bütün alışverişini yapmak bir ilkokul öğrencisinin tek başına üstleneceği bir sorumluluk değildir."
 ],
 "F057-Q030": [
  "Her çocuğa eşit fırsat tanımak ve ihtiyaçlarına uygun eğitim vermek eğitim hakkını destekler."
 ],
 "F060-Q026": [
  "Ahmet izinsiz eşya karıştırılmamasından ve fotoğraf paylaşılmamasından söz ediyor. Bunlar özel hayatın korunmasıyla ilgilidir."
 ],
 "F060-Q027": [
  "Pasaport kimlik belgesidir ve çip karta akıllı kart özelliği kazandırır. Kimlik numaraları farklıdır ve doğum kaydı nüfus müdürlüğünde yapılır. Sıra mavi, kırmızı, mavi, kırmızıdır."
 ],
 "F060-Q028": [
  "Rahmiye Hanım Osmaniye’de, Gördesli Makbule Batı’da savaşmış. Şerife Bacı cepheye cephane taşımış. Yalnız I desteklenir."
 ],
 "F060-Q030": [
  "Kiremitlerle oynanan oyun dalye, kemikle oynanan aşık, ebenin saydığı oyun saklambaçtır. Topaç çevirme anlatılmamış."
 ],
 "F060-Q032": [
  "Dilucu Azerbaycan’a bağlı Nahçıvan’a açılır. Sofya Bulgaristan’ın, Şam Suriye’nin başkentidir. Gürcistan hakkında bilgi yoktur."
 ],
 "F060-Q033": [
  "Satıcı arızalı tabletle ilgili talebi reddettiğinde aile uyuşmazlığın çözümü için Tüketici Hakem Heyetine başvurabilir."
 ],
 "F060-Q034": [
  "Metinde teknolojik araçların aşırı kullanımının bağımlılığa ve sağlık sorunlarına yol açabildiği anlatılıyor."
 ],
 "F060-Q035": [
  "Farklı cemiyetleri ve çeşitli mesleklerden insanları ortak bir amaçla bir araya getirmesi birleştirici yönünü gösterir."
 ],
 "F067-Q026": [
  "Sınır kapıları Bulgaristan’ı, Taç Mahal Hindistan’ı, Taşkent Özbekistan’ı gösterir. Azerbaycan dışarıda kalır."
 ],
 "F067-Q027": [
  "Metinde Kuvâ-yı Milliye’nin ne olduğu, nerede başladığı ve kahramanları var. İhtiyaçların nasıl karşılandığı anlatılmıyor."
 ],
 "F067-Q028": [
  "Gemiyle yük taşınması dağıtım, süt sağılması üretim, ballı ekmeğin yenmesi tüketimdir."
 ],
 "F067-Q029": [
  "Temel haklarımız doğuştan gelir ve katılacağımız etkinlikleri kendimiz seçebiliriz. Davranışlarımız sorumluluk getirir, etkinlikler becerilerimizi geliştirir. Sıra Y-Y-D-D olur."
 ],
 "F067-Q030": [
  "Kemal’in evde yiyebileceği yemek var. Dışarıdan başka bir yemek sipariş etmek bir istektir."
 ],
 "F067-Q031": [
  "Metin teknolojinin gelişmesiyle doğal kaynaklara talebin arttığını ve çevre sorunlarının dünyaya yayıldığını açıklıyor."
 ],
 "F067-Q032": [
  "Deprem büyük kayıplara yol açabilir. Her bölgenin riski aynı değildir. Karlı yamaçlarda çığ görülür ve gürültüden kaçınılır. Sıra D-Y-Y-D olur."
 ],
 "F067-Q033": [
  "Miting ve protesto çağrıları halkı bilinçlendirmeyi ve mücadeleye katmayı amaçlar. Metinde yeni devlet kurmaktan söz edilmiyor."
 ],
 "F067-Q034": [
  "CE işareti ürünün Avrupa Birliği’nin ilgili kurallarına uygun olduğunun üretici tarafından bildirildiğini gösterir."
 ],
 "F067-Q035": [
  "Trakya Avrupa’dadır. Mısır Kuzey Afrika’dadır. İran Türkiye’ye komşudur. Sıra D-Y-D olur."
 ],
 "P030-S01": [
  "Ülkemizde öğle gölgesi ve pusulanın renkli ucu kuzeyi gösterir. Yosun genellikle kuzeyde, karınca yuvasının girişi ise güneyde aranır."
 ],
 "P030-S02": [
  "TSE damgasını ve ambalajın sağlamlığını kontrol etmek bilinçli tüketici davranışıdır. Bu davranışlar 1 ve 4’tedir."
 ],
 "P030-S03": [
  "Çöküp başı korumak sarsıntı sırasında yapılır. Binaları sağlam yapmak ve dolapları sabitlemek deprem öncesi önlemlerdir."
 ],
 "P030-S04": [
  "Millî Mücadele’nin başlangıcı Mustafa Kemal’in 19 Mayıs 1919’da Samsun’a çıkışıdır. Haritada Samsun kareyle gösterilmiş."
 ],
 "P030-S05": [
  "İhtiyaçlarımız için yaptığımız harcamalara gider denir. Para bu harcamalarda kullandığımız araçtır."
 ],
 "P030-S06": [
  "İlk iki yanıt doğru. Ürünler kılavuza uygun kullanılmalıdır ve fazla televizyon izlemek hayal gücünü sınırlayabilir. Duygu 2 × 10 = 20 puan alır."
 ],
 "P030-S07": [
  "En beğendiğimiz ürün ihtiyaç olmayabilir. Beslenme ve barınma gibi temel ihtiyaçlar ortaktır. Sağ üst ve sol alt kutular kalır."
 ],
 "P030-S08": [
  "Pekmez yapılırken üretim gerçekleşir. Hazır pekmezin pazardan alınması satın alma işlemidir."
 ],
 "P030-S09": [
  "Sıla sudan, Engin elektrikten tasarruf ediyor. Buse’nin annesi giysilerin ömrünü uzatıyor. Zaman tasarrufu örneği verilmemiş."
 ],
 "P030-S10": [
  "Samsun Ankara’nın sağ üstünde, yani kuzeydoğusundadır. Artvin ise Samsun’un doğusundadır."
 ],
 "P031-S01": [
  "Kurslarla gelişebiliriz. Empati kendini başkasının yerine koymaktır. İlgi ve yeteneklerimiz farklıdır. Sığınan insanlara yardım etmeliyiz. Sıra D-Y-Y-D olur."
 ],
 "F004-Q029": [
  "İlk ayet şükürle, ikincisi bağışlanma dilemekle, üçüncüsü salavatla ilgili. Allah’ın kusursuzluğunu anlatan “Sübhanallah” açıkta kalır."
 ],
 "F004-Q030": [
  "I Salli ve Barik, II Amentü, III Sübhaneke duasını tanıtıyor. Rabbena duaları açıklanmamış."
 ],
 "F004-Q031": [
  "Kur’an’ın son kitap olduğu, parça parça indirildiği ve iyiliği öğütlediği yazıyor. Nasıl korunduğu anlatılmıyor."
 ],
 "F004-Q032": [
  "Parça Kur’an’ı ve Hz. Muhammed’i güzel ahlak için rehber gösteriyor. İbadetlerin etkisinden söz etmiyor."
 ],
 "F004-Q033": [
  "Kâbe’ye yolculuk haccı, malını paylaşmak zekâtı, aç ve susuz kalmak orucu anlatır. Namaza değinilmemiş."
 ],
 "F004-Q034": [
  "Okul tuvaleti herkesin kullandığı ortak bir alandır. Onu temiz tutmak çevre temizliğidir."
 ],
 "F004-Q035": [
  "Hadis kıskanmamayı ve başkalarının özel durumlarını araştırmamayı öğütlüyor. Gizlice dinlememek ile konuştuğumuz kişiyi dikkatle dinlemek farklı konulardır."
 ],
 "F004-Q036": [
  "Erdemliler Birliği adaletle, Suffe eğitimle, kardeşlik ve anlaşmalar barışla ilgilidir. İslam’a davetindeki cesarete örnek verilmemiş."
 ],
 "F004-Q037": [
  "Hz. Muhammed’in bakımını üstlenen amcası Ebu Talip, sütannesi Halime, altı çocuğunun annesi Hz. Hatice’dir."
 ],
 "F004-Q038": [
  "Ayetlerde ahiret yurdu, uyarıcı peygamberler ve indirilen kitaplar geçiyor. Kader ve kazadan söz edilmiyor."
 ],
 "F005-Q026": [
  "Oruç imsakla başlar ve iftarla sona erer. Sahur ise imsaktan önce yenilen öğündür."
 ],
 "F005-Q027": [
  "İlk açıklama Samed, ikincisi Sübhanallah, üçüncüsü besmeledir. Allah’ı övmeyi anlatan hamd için açıklama yok."
 ],
 "F005-Q028": [
  "Kur’an’ın 114 bölümünün her biri suredir. İlk sure Fâtiha’dır. Kur’an 30 cüze ayrılır."
 ],
 "F005-Q029": [
  "“Allahu ekber” demek tekbir getirmektir. Şehadet ve ahiret inancıyla ilgili açıklamalar doğrudur. Sıra Y, D, D olur."
 ],
 "F005-Q030": [
  "Malın belli bir payını ihtiyaç sahipleriyle paylaşmayı gerektiren farz ibadet zekâttır."
 ],
 "F005-Q031": [
  "“Sizi ve ulaştığı herkesi” sözleri Kur’an’ın uyarılarının bütün insanlara yönelik olduğunu gösterir."
 ],
 "F005-Q032": [
  "Derslerde doğum tarihi 20 Nisan 571 olarak verilir. Doğumu Mevlit Kandili’nde anılır. Abdülmuttalip dedesi, Abdullah babasıdır. I ve III doğru."
 ],
 "F005-Q033": [
  "O dönemde putlara tapma yaygındı. Tek Allah inancı toplumun genel özelliği değildi."
 ],
 "F005-Q034": [
  "Bir yaprağın bile Allah’ın bilgisi dışında düşmemesi O’nun her şeyi bildiğini anlatır. Diğer ayetlerde denge ve ölçü öne çıkar."
 ],
 "F005-Q035": [
  "Hayvanları beslemek onlara yardım etmektir. Diğerleri beden veya yaşadığımız yerin temizliğiyle ilgilidir."
 ],
 "F006-Q034": [
  "Yemekten önce “Bismillah”, yemekten sonra şükretmek için “Elhamdülillah” denir. Cihat bu sırayı karıştırmış."
 ],
 "F006-Q035": [
  "Amentü’de iman esasları ve şehadet yer alır. Namaz, oruç ve hac gibi İslam’ın şartları sıralanmaz."
 ],
 "F006-Q036": [
  "Allah’ın kesin olarak yasakladığı davranış haramdır. Yasağı çiğneyen kişi günah işler. İki başlık yer değiştirmeli."
 ],
 "F006-Q037": [
  "Emin, güvenilir demektir. Hz. Muhammed’in doğru sözlü ve dürüst oluşu bu adla anılmasını sağlamıştır."
 ],
 "F006-Q038": [
  "İnanç esasları imanı, Allah’a karşı görevler ibadeti, iyi davranışlar ahlakı anlatır. Üçü de var."
 ],
 "F006-Q039": [
  "Besmeleden sonra Elhamdü, Errahmân, Mâliki, İyyâke, İhdina ve Sırâtallezîne gelir. Sıra E, D, A, G, F, C, B."
 ],
 "F006-Q040": [
  "Başkalarının birinin elinden ve dilinden emin olması ondan zarar görmeyeceklerine güvenmeleri demektir."
 ],
 "F006-Q041": [
  "Ehl-i Beyt, Peygamberimizin ailesidir. İlk vahyi 40 yaşında almıştır. Veda Hutbesi bütün insanlara seslenir. Yalnız I doğrudur."
 ],
 "F006-Q042": [
  "Kötü duygu ve düşüncelerden arınmaya manevi temizlik denir. Yalan ve kinden uzak durmak buna örnektir."
 ],
 "F006-Q043": [
  "Yüzü yıkadıktan sonra kollar dirseklerle birlikte yıkanır. Metin bu adımı atlayıp başı mesh etmeye geçiyor."
 ],
 "F007-Q034": [
  "İlk söz kelime-i şehadet, ikinci kelime-i tevhid, üçüncü eûzü besmeledir. Peygamberimize dua olan salavat verilmemiş."
 ],
 "F007-Q035": [
  "Çocukların kırda büyümeleri için sütanneye verilmesi, şehir havasının küçük çocuklar için uygun görülmediğine işaret eder."
 ],
 "F007-Q036": [
  "Allah’a ortak koşmamak, yalnızca Allah’ı ilah kabul etmektir. Lokman oğluna bunu öğütlüyor."
 ],
 "F007-Q037": [
  "Kur’an 30 cüzdür. Her cüz yaklaşık 20 sayfadır. Cüz sayısıyla sayfa sayısı karıştırılmış."
 ],
 "F007-Q038": [
  "Ehl-i Beyt ailesini, salavat onun için yapılan duayı anlatır. Veda Hutbesi’ni de son haccında okumuştur. Üçü doğru."
 ],
 "F007-Q039": [
  "Ayette Allah’a, meleklere, kitaplara ve elçilere iman açıkça geçiyor. Kader ve kazaya değinilmiyor."
 ],
 "F007-Q040": [
  "Hilfü’l-Fudûl haksızlığa uğrayanların hakkını korumayı amaçlıyordu. Şehri saldırılardan korumak için kurulmamıştı."
 ],
 "F007-Q041": [
  "Dönemin yaygın özellikleri putlara tapma, Allah’a ortak koşma ve köleliktir. Hanifler ise az sayıdaki tek Allah inancına sahip kişilerdi."
 ],
 "F007-Q042": [
  "Enes bebek için iyi dilekte bulunuyor, Sinem şaşkınlığını ifade ediyor. Şükrederken “Elhamdülillah”, yolcu uğurlarken “Allah’a emanet ol” denebilir."
 ],
 "F007-Q043": [
  "“Küçüklükte beni şefkatle yetiştirdiler” sözü anne babayı düşündürüyor. Ayet onlara iyi davranmayı ve dua etmeyi öğütlüyor."
 ],
 "F011-Q026": [
  "Yakını vefat eden kişiye “Başın sağ olsun” denir. “Allah bağışlasın” çocuklar için söylenen bir iyi dilektir."
 ],
 "F011-Q027": [
  "Tanımlar sırasıyla sevap, haram ve helali anlatıyor. Allah’ın peygamberlere bildirdiği mesajlara vahiy denir."
 ],
 "F011-Q028": [
  "Fâtiha’da Allah’a hamt eder, yalnız ona kulluk ettiğimizi söyler ve doğru yolu dileriz. İlk ifade Sübhaneke duasındandır."
 ],
 "F011-Q029": [
  "Allah’ın her şeyi bilip takdir etmesi kader, bunların zamanı gelince gerçekleşmesi kazadır."
 ],
 "F011-Q030": [
  "Güneşin doğması, ağaçların yeşermesi ve kuşların ötmesi Allah’ın gücüne örnek veriliyor."
 ],
 "F011-Q031": [
  "Tüccarın hakkını almasına yardımcı olması, Hz. Muhammed’in adaletli olduğunu gösterir."
 ],
 "F011-Q032": [
  "Ortak alanlardaki kirleri gidermek maddi temizliktir. Diğer davranışlar güzel ahlakla ilgilidir."
 ],
 "F011-Q033": [
  "Ayette yaratılıştaki uyum anlatılıyor. İnsanın zaman ve yeteneklerinin sınırlı olması bu uyuma örnek değildir."
 ],
 "F011-Q034": [
  "Hadiste komşuya, misafire ve konuşmaya dair öğütler var. Yardımın gizli yapılmasına değinilmiyor."
 ],
 "F011-Q035": [
  "Mekke’den Medine’ye hicret 622 yılında gerçekleşti. 632, Peygamberimizin vefat yılıdır."
 ],
 "F014-Q026": [
  "Hadis iman, sevgi ve selamlaşma arasındaki bağı anlatıyor. Şükretmeye değinmiyor."
 ],
 "F014-Q027": [
  "Allah’ı verdiği nimetler için övmeye hamt denir. “Elhamdülillah” diyerek hamdederiz."
 ],
 "F014-Q028": [
  "Ezan “Allahu ekber” sözüyle başlar. Bu söz Allah’ın en büyük olduğunu ifade eder."
 ],
 "F014-Q029": [
  "Cenaze namazında Sübhaneke okunurken “Ve teâlâ ceddük” sözünden sonra “Ve celle senâük” eklenir."
 ],
 "F014-Q030": [
  "Gelecekte olmasını istediğimiz bir iş için “Allah dilerse” anlamında “İnşallah” deriz."
 ],
 "F014-Q031": [
  "Allah’a, meleklerine, kitaplarına, peygamberlerine, ahirete ve kadere iman olmak üzere altı şart vardır."
 ],
 "F014-Q032": [
  "Mikâil dört büyük melekten biridir. Diğer üçü Cebrâil, İsrâfil ve Azrâil’dir."
 ],
 "F014-Q033": [
  "Yaşlılık veya sürekli hastalık nedeniyle tutulamayan her oruç için verilen bu yardıma fidye denir."
 ],
 "F014-Q034": [
  "Kur’an’ın anlamını başka bir dile aktaran çeviriye meal denir. Tefsir ise ayetleri ayrıntılı açıklar."
 ],
 "F014-Q035": [
  "Kur’an’ın indirilişi Peygamberimiz hayattayken tamamlandı. Vefatından sonra vahiy gelmedi."
 ],
 "F014-Q036": [
  "İlk vahiy, Alak suresinin “Oku” emriyle başlayan ilk beş ayetidir."
 ],
 "F014-Q037": [
  "Akrabalarımızı ziyaret eder, sevinç ve üzüntülerini paylaşırız. Birlikte yaşama zorunluluğumuz yoktur."
 ],
 "F014-Q038": [
  "Birlikte vakit geçiren arkadaşlar birbirlerinin huy ve davranışlarından etkilenir. Atasözü bunu üzümlerin renk değiştirmesine benzetiyor."
 ],
 "F014-Q039": [
  "Peygamberimizin doğduğu dönemde Mekke’de okuma yazma bilenlerin sayısı azdı."
 ],
 "F014-Q040": [
  "Metin doğadaki olayları Allah’ın varlığına ve birliğine delil gösteriyor. Olayların hangi bilimsel sebeplerle gerçekleştiğini açıklamıyor."
 ],
 "F014-Q041": [
  "Yardım alanla verenin birbirini görmemesi ihtiyaç sahiplerinin incinmesini önler. Bu uygulama dayanışmayı güçlendirir, ayrışmayı amaçlamaz."
 ],
 "F014-Q042": [
  "Kendisine zarar verenlerin bile iyiliğini istemesi, Peygamberimizin merhametini gösterir."
 ],
 "F014-Q043": [
  "Yüzü, kolları ve ayakları yıkamak, başı mesh etmek abdestin alınışını anlatır."
 ],
 "F014-Q044": [
  "Dürüstlük ve yardımseverlik manevi temizlikle ilgilidir. Diş fırçalamak ve el yıkamak beden temizliğidir."
 ],
 "F014-Q045": [
  "Ayetteki uyarıcılar, Allah’ın mesajlarını insanlara ulaştıran peygamberlerdir."
 ],
 "F017-Q029": [
  "Metinde Peygamberimizin topluluğa katıldığı belirtiliyor. Kuruluşuna öncülük ettiği söylenmiyor."
 ],
 "F017-Q030": [
  "Hacca gitmek İslam’ın şartıdır. Peygamberlere ve meleklere inanmak imanın şartlarındandır. Böylece 3, 4 ve 5 doğru işaretlenmiştir."
 ],
 "F017-Q031": [
  "Baba işe besmeleyle başlıyor. Anne dileğini “İnşallah” diyerek belirtiyor. Fatma “Elhamdülillah” diyerek şükrediyor."
 ],
 "F017-Q032": [
  "Şiir dedikodu yapmamayı, kusurları örtmeyi ve dürüst olmayı öğütlüyor. Zorluklara karşı sabırdan söz etmiyor."
 ],
 "F017-Q033": [
  "“Âmentü billâhi” sözünü melekler, kitaplar ve peygamberler (4), ahiret ve kader (1), hayır ve şer (2), yeniden diriliş (3) izler."
 ],
 "F017-Q034": [
  "Peygamberimiz Mekke’de doğdu. İlk vahiy Alak suresindendir. Göç edenlere muhacir denir. Medine’de Mescid-i Nebi yapıldı."
 ],
 "F017-Q035": [
  "İlk iki tanım Kâbe ve mevlidi anlatır. Mekke’den Kudüs’e gece yolculuğu İsrâ’dır. Miraç ise göğe yükseliştir."
 ],
 "F017-Q036": [
  "Elif’in örnekleri olan banyo yapmak ve tırnak kesmek beden temizliğidir. İkisi de maddi temizliğe girer."
 ],
 "F017-Q037": [
  "Kur’an son ilahi kitaptır. 112 değil 114 suresi vardır. Nâs suresiyle biter. Doğru, yanlış, doğru yolu 3. çıkışa götürür."
 ],
 "F017-Q038": [
  "Metne göre dini veya akrabalık bağı ne olursa olsun her komşunun komşuluk hakkı vardır."
 ],
 "F024-Q034": [
  "Dükkâna girince selam verilir. Para alınca bereket dilenir. Yemeğe besmeleyle başlanır, yemekten sonra hamdedilir."
 ],
 "F024-Q035": [
  "Metinde Allah’a kulluk etmek ve zekâtı gönülden vermek öğütleniyor. Zekâtın önce kime verileceği belirtilmiyor."
 ],
 "F024-Q036": [
  "Sure, ayet ve cüz Kur’an’ın bölümleridir. Hatim, Kur’an’ı baştan sona okumaktır."
 ],
 "F024-Q037": [
  "Doğru söylemek, emaneti geri vermek ve kötülükten kaçınmak metinde geçiyor. Yardım etmek bu listede sayılmıyor."
 ],
 "F024-Q038": [
  "Zebur Hz. Davud’a gönderilmiştir. Hz. İlyas ile eşleştirilmesi yanlıştır."
 ],
 "F024-Q039": [
  "Ayetlerde anne babaya iyi davranmak öğütleniyor. Son seçenek genel olarak akrabalık bağlarıyla ilgilidir."
 ],
 "F024-Q040": [
  "Peygamberimiz kendisine kötü davrananlar için bile dua ediyor. Bu, onun merhametli ve affedici olduğunu gösterir."
 ],
 "F024-Q041": [
  "Kardeşlik kurmak, düşmanları barıştırmak ve farklı topluluklarla anlaşmak barışa verilen önemi gösterir."
 ],
 "F024-Q042": [
  "Dikilen ağacın insanlara ve hayvanlara yararı anlatılarak doğayı yeşillendirmeye teşvik ediliyor."
 ],
 "F024-Q043": [
  "Şehadet, namaz, oruç, zekât ve hac birlikte İslam’ın beş şartını oluşturur."
 ],
 "F026-Q026": [
  "Kibir ve cimrilik kötü huylardır. Cömertlik ve selamlaşmak ise güzel davranışlardır. Bu yüzden 1 ve 3 seçilir."
 ],
 "F026-Q027": [
  "Ayette Kur’an’ı Allah’ın indirdiği ve koruduğu vurgulanıyor. Bu, onun değişmeden günümüze ulaşmasıyla ilgilidir."
 ],
 "F026-Q028": [
  "Farklı uzunluktaki bölümler sure, bunları oluşturan ifadeler ayet, otuz bölümün her biri cüzdür. Hadis tanımlanmıyor."
 ],
 "F026-Q029": [
  "“Estağfirullah” diyerek Allah’tan bizi bağışlamasını isteriz. Bu yüzden tövbe ederken kullanılır."
 ],
 "F026-Q030": [
  "Namaz için zengin olmak gerekmez. Hastalar da güçlerinin yettiği şekilde namaz kılabilir."
 ],
 "F026-Q031": [
  "Ayette “Arapça bir Kur’an” ifadesi geçiyor. Bu ifade Kur’an’ın dilini bildiriyor."
 ],
 "F026-Q032": [
  "Diğer ayetler Allah’ın birliğini anlatır. Bu ayet ise nasıl dua edileceğini öğütler."
 ],
 "F026-Q033": [
  "“Ve melâiketihî ve kütübihî” sözü Âmentü’de geçer. Meleklere ve kitaplara imanı anlatır."
 ],
 "F026-Q034": [
  "Kur’an’da 114 sure vardır. En uzun sure Bakara, en kısa sure Kevser’dir. Yalnızca son surenin Nâs olduğu bilgisi doğrudur."
 ],
 "F026-Q035": [
  "“Allahu ekber” demeye tekbir denir. Ezan bu sözle başlar, namaza da tekbirle başlanır."
 ],
 "F026-Q036": [
  "Allah’ın izin verdiklerine helal, kesin olarak yasakladıklarına haram denir."
 ],
 "F026-Q037": [
  "“Maşallah” beğeniyi belirtir. Sabah karşılaştığımız birine selam vermek için diğer üç ifadeyi kullanabiliriz."
 ],
 "F026-Q038": [
  "“Allah şifalar versin” hasta olan birine söylenir. Diğer sözler yeni doğan bir bebek için iyi dileklerdir."
 ],
 "F026-Q039": [
  "Sahurda yemek yenir, imsakla oruç başlar ve iftarda oruç açılır."
 ],
 "F026-Q040": [
  "Kur’an’ı ilk suresi Fâtiha’dan son suresi Nâs’a kadar okumaya hatim denir."
 ],
 "F026-Q041": [
  "İslam inancına göre Kur’an değişmeden günümüze ulaşmıştır. Bütün insanlara gönderilmiş ve bölümler hâlinde indirilmiştir."
 ],
 "F026-Q042": [
  "Gelecek için plan yaparken “Allah dilerse” anlamındaki “İnşallah” ifadesini kullanırız."
 ],
 "F026-Q043": [
  "Ayette dünya hayatıyla ahiret yurdu karşılaştırılıyor. Bu, ölümden sonraki hayata yani ahirete imanla ilgilidir."
 ],
 "F026-Q044": [
  "Kelime-i şehadet getirmek İslam’ın beş şartından biridir. Allah’a ve meleklere inanmak ise imanın şartlarındandır."
 ],
 "F026-Q045": [
  "İlk bölüm Allah’tan başka ilah olmadığını, “Muhammedün resûlullah” ise Hz. Muhammed’in Allah’ın elçisi olduğunu bildirir."
 ],
 "F035-Q026": [
  "Dinimizin kesin olarak yasakladığı şeylere haram denir. Helal ise izin verilen şeylerdir."
 ],
 "F035-Q027": [
  "Besmele çektiğimizde işe Allah’ın adını söyleyerek başlarız. Böylece Allah’ı anmış oluruz."
 ],
 "F035-Q028": [
  "İslam inancına göre Kur’an indirildiği biçimiyle korunmuştur. Zamanla değiştiği bilgisi yanlıştır."
 ],
 "F035-Q029": [
  "Bu seçenek Allah’ın birliğini ve Hz. Muhammed’in elçiliğini birlikte anlatıyor. “Kulu” sözü ise kelime-i şehadette ayrıca geçer."
 ],
 "F035-Q030": [
  "Soruda beklenen sıra cüz, sure ve ayettir. Sureler ayetlerden oluşur. Bazı uzun sureler birden fazla cüze yayılabilir."
 ],
 "F035-Q031": [
  "Peygamberimiz 571 yılında Mekke’de doğdu. Medine ise sonradan göç ettiği şehirdir."
 ],
 "F035-Q032": [
  "Şaka yaparken bile yalandan kaçınmak dürüstlüktür. Dürüstlük güzel ahlakın bir parçasıdır."
 ],
 "F035-Q033": [
  "Anne babalar çocuklarını zarardan korumak ister. Bu yüzden güzel ahlaklı arkadaşlar seçmek paragraftaki öğütle uyumludur."
 ],
 "F035-Q034": [
  "O dönemde Mekke’de okuma yazma yaygın değildi. Putlara tapma, kölelik ve kan davaları görülüyordu."
 ],
 "F035-Q035": [
  "Müslümanların namazda yöneldikleri Kâbe, Mekke şehrindedir."
 ],
 "F035-Q036": [
  "Mevlid doğum anlamına gelir. Peygamberimizin doğumunu andığımız gece Mevlid Kandili’dir."
 ],
 "F035-Q037": [
  "Öğrenciler kimse onları denetlemese de doğru ücreti ödüyorlar. Böylece güvenilir olduklarını gösteriyorlar."
 ],
 "F035-Q038": [
  "Arkadaşların arkasından kötü konuşmak onların kalbini kırabilir. Güzel ahlaklı biri dedikodudan kaçınır."
 ],
 "F035-Q039": [
  "Şişenin dışını yıkamak içini temizlemez. Bu örnek bedenimizin yanında duygu ve düşüncelerimizi de temiz tutmamız gerektiğini anlatır."
 ],
 "F035-Q040": [
  "Kıskançlık, kin ve düşmanlıktan uzak durmak iç temizliğidir. Çöpleri kutuya atmak ise çevre temizliğidir."
 ],
 "F035-Q041": [
  "Yoldan zararlı şeyleri kaldırmak ve çevreyi kirletmemek günlük davranışlardır. Metin İslam’ın bunlara önem verdiğini gösterir."
 ],
 "F035-Q042": [
  "Ebu Zer’in başkalarının malını zorla almaktan vazgeçmesi, dinin kişinin ahlakını güzelleştirmesine örnektir."
 ],
 "F035-Q043": [
  "Duada Allah’ın kusursuzluğu ve yüceliği anlatılıyor. Bu ifadelerle Allah övülüyor."
 ],
 "F035-Q044": [
  "Zekât sayesinde ihtiyaç sahiplerine destek olunur. Böylece farklı gelir düzeyindeki insanlar arasındaki bağ güçlenir."
 ],
 "F035-Q045": [
  "Hastaya şifa, sınava girene yardım dilenir. Ayrılırken “Allah’a ısmarladık” denir. Vefat edenler için söylenen “Allah rahmet eylesin” açıkta kalır."
 ],
 "F040-Q029": [
  "Furkan besmele çekiyor, şükrediyor, selam veriyor ve salavat getiriyor. Bağışlanma dilemek için kullanılan “Estağfirullah” geçmiyor."
 ],
 "F040-Q030": [
  "Arkadaşının arkasından hoşlanmayacağı sözler söylemek dedikodudur. Bu davranış sevap kazandırmaz."
 ],
 "F040-Q031": [
  "Hacca gitmek (2) ve kelime-i şehadet getirmek (4) İslam’ın şartlarındandır. Ahmet yalnızca imanın şartlarını işaretliyor."
 ],
 "F040-Q032": [
  "İlk yanıt sureyi, ikincisi cüzü, üçüncüsü ayeti tanımlıyor. Durakla ilgili bir yanıt yok."
 ],
 "F040-Q033": [
  "İsraftan kaçınmak tutumlu olmak, cimrilikten kaçınıp paylaşmak ise cömert olmaktır."
 ],
 "F040-Q034": [
  "Fâtiha Kur’an’ın ilk suresidir ve namazın her rekâtında okunur. Diğer bilgiler salavat ve Âmentü ile ilgilidir."
 ],
 "F040-Q035": [
  "Metinde tokalaşma, selamlaşma ve hediyeleşmenin yararları anlatılıyor. Besmeleden söz edilmiyor."
 ],
 "F040-Q036": [
  "Farklı inançların bulunması I’i, Haniflerin tek Allah’a inanması III’ü doğrular. Bu örnek II’deki genellemeyi çürütür."
 ],
 "F040-Q037": [
  "Eliyle ve diliyle başkalarına zarar vermemek manevi temizliktir. Diğer örnekler çevre ve beden temizliğini anlatır."
 ],
 "F040-Q038": [
  "Soruda esas alınan abdest kurallarına göre ağza ve burna su vermek sünnettir. Diğer üç işlem farzdır."
 ],
 "F041-Q029": [
  "Fâtiha “Elhamdü lillâhi” ile başlar. Ardından “Errahmânirrahîm” ve “Mâliki yevmiddîn” gelir. Tam sıra 4, 5, 3, 1, 2, 6’dır."
 ],
 "F041-Q030": [
  "Başkasının arkasından kötü konuşmamak manevi temizliktir. Diğer davranışlar görülebilen kirlerle ilgilidir."
 ],
 "F041-Q031": [
  "Paragrafın ana konusu akrabalara iyilik yapmaktır. Akrabasına iyilik etmeyi öğütleyen söz bu konuyu doğrudan anlatır."
 ],
 "F041-Q032": [
  "Hicret 622’dedir ve o dönemde Haniflik vardır. Hatice Peygamberimizin eşidir. Bakımını üstlenen amcası Ebu Talib’dir. Sıra D, Y, D, Y olur."
 ],
 "F041-Q033": [
  "İlk kutuya güzel bir davranış olan adaletli olmak, ikinciye kötü bir davranış olan iftira atmak gelmelidir."
 ],
 "F041-Q034": [
  "Akrabaları ziyaret etmek, onlarla ilgilenmek ve bağları sürdürmek sıla-i rahim olarak adlandırılır."
 ],
 "F041-Q035": [
  "Başkasının hakkını yememek ve haksızlığa karşı çıkmak adaletli olmanın göstergeleridir."
 ],
 "F041-Q036": [
  "Gözle görülmeyen, Allah’ın emirlerine uyan ve günah işlemeyen varlıklar meleklerdir."
 ],
 "F041-Q037": [
  "Müşrikler Peygamberimizin teslimini istiyor. Ebu Talib ise onu koruyacağını söylüyor. Metne göre II ve III doğru, I yanlıştır."
 ],
 "F041-Q038": [
  "Ölçü ve denge kaderle, toplumlara gönderilen uyarıcılar ise peygamberlerle ilgilidir."
 ],
 "F044-Q034": [
  "Allah’ın doğru yolu göstermek için seçip görevlendirdiği insanlara peygamber denir."
 ],
 "F044-Q035": [
  "İnsanların birbirini sevmesi için selamlaşmanın yaygınlaştırılması öğütleniyor."
 ],
 "F044-Q036": [
  "Başarı uğruna her şeyi yapmak haksızlığa da yol açabilir. Ahirete inanan kişi davranışlarından sorumlu olduğunu bilir."
 ],
 "F044-Q037": [
  "“Sübhanallah” Allah’ın kusurlardan uzak olduğunu bildirir. “Estağfirullah” bağışlanma dileğidir. Tabloda bu iki anlam yer değiştirmiş."
 ],
 "F044-Q038": [
  "İlk üç söz anne babaya davranışla ilgilidir. Son ayet genel olarak adaleti, iyiliği ve akrabaya yardımı öğütler."
 ],
 "F044-Q039": [
  "Ayette Kur’an’ın Allah tarafından indirildiği belirtiliyor. Peygamberin kendi sözlerini içerdiği sonucu çıkarılamaz."
 ],
 "F044-Q040": [
  "Hac, namaz, zekât, oruç ve kelime-i şehadet birlikte İslam’ın beş şartıdır."
 ],
 "F044-Q041": [
  "Mekke’deki Müslümanlar baskılardan kurtulmak ve inançlarını özgürce yaşamak için göç ettiler. Medinelileri korumak göçün sebebi değildir."
 ],
 "F044-Q042": [
  "Parçada Peygamberimizin güzel davranışları sıralanıyor. Onun insanlar için güzel bir örnek olduğunu bildiren ayet bu anlatıma uyar."
 ],
 "F044-Q043": [
  "Kan davalarını önlemek ve kadınların haklarını korumak, toplum içinde insanların nasıl davranacağını düzenler."
 ],
 "F045-Q026": [
  "Asım’ın babası bu sözleri Allah’ı hatırlamak için söylediğini açıklıyor. Allah’ı hatırlamak onu anmaktır."
 ],
 "F045-Q027": [
  "Yalan söylemek günah, oruç tutmak ise sevaptır. Bu iki davranışın sütunları ters yazılmış."
 ],
 "F045-Q028": [
  "Elmaların parasını ödemeden tadına bakmışlar. Baba, satıcının hakkı geçmesin diye ondan helallik istiyor."
 ],
 "F045-Q029": [
  "Hz. Muhammed ve ailesi için okunan “Allahümme salli…” duası bir salavat örneğidir."
 ],
 "F045-Q030": [
  "Hoşumuza giden bir şey gördüğümüzde “Maşallah” deriz. Bu söz Allah’ın dilediğinin olduğunu anlatır."
 ],
 "F045-Q031": [
  "Görsellerde yemek ve dua eden insanlar var. Sofradaki nimetler için Allah’a şükretmek bu görsellere uygundur."
 ],
 "F045-Q032": [
  "Sübhaneke namazın başında, ilk tekbirden sonra ve Fâtiha’dan önce okunur."
 ],
 "F045-Q033": [
  "Allah’ın kusursuzluğunu ve yüceliğini anlatan sözler ona yöneltilen övgülerdir."
 ],
 "F045-Q034": [
  "Kur’an’ın tamamını Fâtiha’dan Nâs’a kadar okumaya hatim denir. Hafız ise Kur’an’ı ezberleyen kişidir."
 ],
 "F045-Q035": [
  "Metinde ölümün ardından hesap ve sonsuz bir hayat olduğu anlatılıyor. Bu nedenle ölüm ahiret hayatının başlangıcıdır."
 ],
 "F045-Q036": [
  "Evsizlere çorba dağıtmak ihtiyaç sahiplerini doyurmaktır. Bu davranış metindeki yardımlaşma öğüdüne uygundur."
 ],
 "F045-Q037": [
  "İbadeti ve iyiliği gösterişten uzak, yalnız Allah’ın rızası için yapmaya ihlas denir."
 ],
 "F045-Q038": [
  "Kendi beğenmediğimiz kötü malları başkasına vermemek, zekâtın nasıl verileceğiyle ilgilidir."
 ],
 "F045-Q039": [
  "Kur’an’da 114 sure vardır ve en uzunları Bakara’dır. İsim ve sayı bilgileri sureyi gösterir."
 ],
 "F045-Q040": [
  "Peygamberimiz adama sevdiği kişiye bunu söylemesini öğütlüyor. Buradan sevgimizi belli etmemiz gerektiğini anlarız."
 ],
 "F045-Q041": [
  "Besmelede geçen Rahmân ve Rahîm isimleri Fâtiha suresinde de yer alır."
 ],
 "F045-Q042": [
  "Müslümanların Mekke’den ilk hicreti Habeşistan’a oldu. Medine’ye hicret daha sonra gerçekleşti."
 ],
 "F045-Q043": [
  "Peygamberimiz doğmadan babasını, altı yaşında annesini kaybetti. Ardından ona önce dedesi, sonra amcası baktı."
 ],
 "F045-Q044": [
  "Mevlit doğum anlamına gelir. Peygamberimizin doğduğu günü ifade etmek için de kullanılır."
 ],
 "F045-Q045": [
  "Verilen işlemlerin sırası eller, ağız, kollar, baş ve ayaklardır. Numaralarla II, IV, I, III, V olur."
 ],
 "F054-Q026": [
  "Ramazan orucu yükümlü Müslümanlara farzdır. Metinde hastalık ve yolculuk gibi durumlarda sağlanan kolaylıklar anlatılıyor."
 ],
 "F054-Q027": [
  "Allah’ın büyüklüğünü “Allahu ekber” sözüyle dile getirmeye tekbir denir."
 ],
 "F054-Q028": [
  "Doğru yol gösterildikten sonra şükretmekle nankörlük etmek arasında seçim yapılabilmesi, insanın iradesini gösterir."
 ],
 "F054-Q029": [
  "Allah’ın eksikliklerden uzak olduğunu anlatan ifade Sübhaneke’dendir. Diğer üç anlam Fâtiha’da yer alır."
 ],
 "F054-Q030": [
  "Güzel davranışlara verilen ödül sevaptır. Allah’ın izin verdiği davranışlar ise helaldir."
 ],
 "F054-Q031": [
  "I’de kötülükten kaçınma, III’te kalp ve davranışlar anlatılır. II’deki çevre temizliği maddi temizliktir."
 ],
 "F054-Q032": [
  "Adaletli olmak, dedikodudan kaçınmak ve doğru konuşmak güzel ahlakla ilgili öğütlerdir."
 ],
 "F054-Q033": [
  "Miraç yükseliş, Hudeybiye antlaşma, muhacir göç eden kişi, İsrâ gece yolculuğudur. Açıklamaların sırası 3, 1, 2, 4 olur."
 ],
 "F054-Q034": [
  "İlk ayette zekât, ikincide eldeki nimetlerden paylaşmak öğütleniyor. İkisinde de bu iyiliklerin ahirette karşılık bulacağı anlatılıyor."
 ],
 "F054-Q035": [
  "Allah’a iman, her şeyi yaratan ve eşi benzeri olmayan Allah’ın varlığını kabul etmektir."
 ],
 "F056-Q026": [
  "Yemekten önce Allah’ın adını anmanın önemi anlatılıyor. Bunun için besmele çekilir."
 ],
 "F056-Q027": [
  "Hasta ziyaretinde kişinin iyileşmesini dileriz. “Allah şifa versin” sözü bu dileği anlatır."
 ],
 "F056-Q028": [
  "“Elhamdülillah” diyerek nimetleri için Allah’a hamt eder ve şükrümüzü bildiririz."
 ],
 "F056-Q029": [
  "Kopya vermek sınavda haksızlığa yol açar. Arkadaşımıza sınavdan önce ders çalışırken yardım edebiliriz."
 ],
 "F056-Q030": [
  "Sabah, öğle, ikindi, akşam ve yatsı olmak üzere günde beş vakit namaz kılınır."
 ],
 "F056-Q031": [
  "Kur’an son ilahi kitaptır, Hz. Muhammed’e indirilmiş ve yol göstermek için gönderilmiştir. Tek seferde indirildiği bilgisi yanlıştır. Üç bilgi doğrudur."
 ],
 "F056-Q032": [
  "Ayette Allah’a, meleklere, kitaplara ve peygamberlere iman geçiyor. Ahirete iman bu bölümde sayılmıyor."
 ],
 "F056-Q033": [
  "İlk tanım ayeti, 114 bölümden her biri sureyi, yaklaşık 20 sayfalık bölüm ise cüzü anlatır."
 ],
 "F056-Q034": [
  "Kaba ve kırıcı davranmak akrabalarımızı incitir. Yardımlaşmak, paylaşmak ve ziyaret etmek bağlarımızı güçlendirir."
 ],
 "F056-Q035": [
  "Arkadaşımızın hatasını affetmek kırgınlığı gidermeye yardımcı olur. Kıskançlık, kibir ve yalan ise dostluğu zedeler."
 ],
 "F056-Q036": [
  "Sözde bize bir harf bile öğreten kişinin emeği vurgulanıyor. Arda bu yüzden öğretmenini hatırlıyor."
 ],
 "F056-Q037": [
  "Metinde kölelerin alınıp satıldığı ve haklarının olmadığı belirtiliyor. Birçok hakları olduğu sonucu çıkarılamaz."
 ],
 "F056-Q038": [
  "Peygamberimiz doğmadan önce babası vefat etti. Dedesi Abdülmuttalip ise o sekiz yaşındayken vefat etti."
 ],
 "F056-Q039": [
  "İnsanların neye taptıkları dinî hayatla ilgilidir. Diğer seçenekler geçim ve toplum düzenini anlatır."
 ],
 "F056-Q040": [
  "Birlik, kim olursa olsun haksızlığa uğrayanın yanında yer alıyordu. Yardımı Mekkelilerle sınırlı değildi."
 ],
 "F056-Q041": [
  "Kur’an’ın ilk ayetleri ramazan ayındaki Kadir Gecesi’nde indirilmeye başlandı."
 ],
 "F056-Q042": [
  "Abdest alırken önce eller yıkanır. Ayaklar en son yıkanır."
 ],
 "F056-Q043": [
  "Kalp temizliği manevi, çevre temizliği maddidir. Tabloda bu iki kavram yer değiştirmelidir."
 ],
 "F056-Q044": [
  "El yıkamak beden temizliğidir. Paragrafta ise yaşadığımız çevreyi temiz tutmak anlatılıyor."
 ],
 "F056-Q045": [
  "Elbiseyi temiz tutmak maddi temizliktir. Güzel konuşma, tövbe ve sözünde durma manevi temizlikle ilgilidir."
 ],
 "F057-Q034": [
  "İnsanları kendi istekleriyle iyiliğe yönelten ilahi kurallar dinî kurallardır."
 ],
 "F057-Q035": [
  "Uyarıcılar peygamberleri, ilahi mesajlar kitapları, Allah’a dönüş ise ahireti anlatır. Kadere imanla ilgili bir ifade yoktur."
 ],
 "F057-Q036": [
  "Yakınlarımızın aleyhine bile olsa tarafsız şahitlik etmek adaletle, dosdoğru olmak dürüstlükle ilgilidir. Bu iki başlık yer değiştirmelidir."
 ],
 "F057-Q037": [
  "Allah’ın birliğini ve Hz. Muhammed’in elçiliğini bildiren bu söz kelime-i tevhittir."
 ],
 "F057-Q038": [
  "Yılın belirli günlerinde Kâbe ve çevresindeki kutsal yerlerde yapılan bu ibadet hacdır."
 ],
 "F057-Q039": [
  "Cenaze namazında Sübhaneke duasına “Ve celle senâük” ifadesi eklenir."
 ],
 "F057-Q040": [
  "Alışverişte bereket, yakını ölene sabır, yeni eşya alana hayır dilenir. Beğeniyi anlatan “Maşallah” listede yok."
 ],
 "F057-Q041": [
  "Kâbe kutsal sayılıyor, haksızlıklar ve putperestlik yaygın görülüyordu. Kadınlara ve kız çocuklarına çok değer verildiğini söyleyen III yanlıştır. Üç bilgi doğrudur."
 ],
 "F057-Q042": [
  "Kur’an tek seferde kitap hâlinde gelmedi. Ayetler yaklaşık 23 yılda bölümler hâlinde indirildi."
 ],
 "F057-Q043": [
  "Haksızlığa uğrayan herkesin hakkını savunan birliğe katılması, Peygamberimizin adalete verdiği önemi gösterir."
 ],
 "F058-Q026": [
  "“Allah razı olsun” sözü, iyilik yapan kişiye hem teşekkür hem dua anlamı taşır."
 ],
 "F058-Q027": [
  "Bir işe Allah’ın adıyla başlamak için besmele çekeriz."
 ],
 "F058-Q028": [
  "“İnşallah” Allah dilerse anlamına gelir. “Maşallah” ise beğendiğimiz bir şeyin nazardan korunmasını dilerken kullanılır."
 ],
 "F058-Q029": [
  "Namaz kılmak bir ibadettir ve İslam’ın şartıdır. Diğer üçü inanç esaslarıdır."
 ],
 "F058-Q030": [
  "Direk benzetmesi namazın dindeki önemini anlatır. Boşluğa namaz gelmelidir."
 ],
 "F058-Q031": [
  "Allah’ın vahyini peygamberlere ulaştırmakla görevli melek Cebrâil’dir."
 ],
 "F058-Q032": [
  "Kur’an’ın sıralamasında ilk sure Fâtiha, son sure Nâs’tır. Felak ise Nâs’tan hemen önce gelir."
 ],
 "F058-Q033": [
  "Kibir, kendini başkalarından üstün görmektir. Güzel ahlaklı insan alçak gönüllü olur."
 ],
 "F058-Q034": [
  "İnsanları küçümsememek ve kendini öne çıkarmamak tevazuyu anlatır. Şiirde başkasının sahip olduklarını kıskanmak anlamındaki haset yoktur."
 ],
 "F058-Q035": [
  "Kin tutmak kırgınlığı sürdürür. İslam insanlara iyi davranmayı ve onlarla iyi geçinmeyi öğütler."
 ],
 "F058-Q036": [
  "Peygamberimiz 571 yılında Mekke’de doğdu. Medine daha sonra hicret ettiği şehirdir."
 ],
 "F058-Q037": [
  "Hz. Hatice, Hz. Zeyd ve Hz. Ali ilk Müslümanlardandır. Hz. Ömer daha sonra Müslüman olmuştur."
 ],
 "F058-Q038": [
  "İnsanların eşyalarını ona emanet etmeleri ve sözüne inanmaları güvenilir olduğunu gösterir."
 ],
 "F058-Q039": [
  "Dürüst tüccarların ödüllendirileceği anlatılıyor. Buradan yalnızca tüccarların cennete gireceği sonucu çıkmaz."
 ],
 "F058-Q040": [
  "İnsanları küçümsemek kibir belirtisidir. Manevi temizlik ise kalbi kibir gibi kötü huylardan arındırır."
 ],
 "F058-Q041": [
  "Misvak dişleri temizlemeye yarar. Kullanılması ağız temizliğine verilen önemi gösterir."
 ],
 "F058-Q042": [
  "Kalbi kötü duygu ve düşüncelerden arındırmaya manevi temizlik denir."
 ],
 "F058-Q043": [
  "Yollar ve gölgelikler herkesin kullandığı yerlerdir. Buraları kirletmemek çevre temizliğidir."
 ],
 "F058-Q044": [
  "Mescid-i Aksa Kudüs’tedir. Mekke’de Mescid-i Haram, Medine’de Mescid-i Nebi bulunur."
 ],
 "F058-Q045": [
  "Ehl-i Beyt ev halkı anlamına gelir. Peygamberimizin ailesi ve yakınları için kullanılır."
 ],
 "F059-Q026": [
  "Güneş ve Ay’ın hareketleri, ölçü ve göklerdeki uyum aynı düşünceyi destekler. Allah evrendeki her şeyi bir düzene göre yaratmıştır."
 ],
 "F059-Q027": [
  "İnsanların kökenlerine göre birbirinden üstün sayılmaması, Peygamberimizin bütün insanlara değer verdiğini gösterir."
 ],
 "F059-Q028": [
  "Yetimlere, yoksullara ve yolda kalmışlara iyilik etmek yardımlaşmadır. Bu seçenekteki söz Nisâ suresinin 36. ayetinden alınmıştır."
 ],
 "F059-Q029": [
  "Kur’an 114 suredir. En kısa sure Kevser, en uzun sure Bakara’dır. Başında besmele bulunmayan sure Tevbe’dir."
 ],
 "F059-Q030": [
  "Zekât vermek ve sahip olduklarımızı paylaşmak iki ayetin ortak konusudur. Bu iyiliklerin ahirette karşılığı vardır."
 ],
 "F059-Q031": [
  "Çelişki bulunmaması bilgilerin uyumunu, bütün âlemlere seslenmesi evrenselliği gösterir. I ve III doğrudur."
 ],
 "F059-Q032": [
  "Tanımlar sırasıyla günah, Elhamdülillah ve Estağfirullah’a aittir. Allah’ın kusursuzluğunu bildiren Sübhanallah açıklanmamış."
 ],
 "F059-Q033": [
  "Öğrenciler uzun kaşıklarla birbirlerine çorba içirebilirdi. Bu örnek, birbirimize yardım etmenin hayatı kolaylaştırdığını gösterir."
 ],
 "F059-Q034": [
  "Paragraf beden ve giysi gibi maddi temizlik örneklerini anlatıyor. Günah ve kötülüklerden arınmak ise manevi temizliktir."
 ],
 "F059-Q035": [
  "Fâtiha’da Allah’a kulluk, hesap günü ve doğru yol anlatılır. Peygamberimize ve ailesine dua etmek salavatın konusudur."
 ],
 "P031-D01": [
  "Allah’ın mesajlarını insanlara iletmek ve açıklamak için seçtiği kişilere peygamber denir."
 ],
 "P031-D02": [
  "Tarık yolcuya “Hayırlı yolculuklar” demeliydi. Ahmet’in söylediği “Allah’a ısmarladık” ise ayrılırken kullanılır."
 ],
 "P031-D03": [
  "İnsanların iyiliklerini ve kötülüklerini kaydeden meleklere Kirâmen Kâtibîn denir."
 ],
 "P031-D04": [
  "Besmelede Allah’ın Rahmân ve Rahîm isimleri anılır. Anlamı “Rahmân ve Rahîm olan Allah’ın adıyla”dır."
 ],
 "P031-D05": [
  "Allah’ın birliğini ve Hz. Muhammed’in elçiliğini bildiren bu cümle kelime-i tevhidin anlamıdır."
 ],
 "P031-D06": [
  "Zeynep Allah’a, meleklere, kitaplara, peygamberlere, kadere ve ahirete imanı eksiksiz saymıştır."
 ],
 "P031-D07": [
  "Tanımlar sırasıyla ayet, Fâtiha, cüz, 114 ve ramazanla eşleşir. 4 numaradaki sayı ile 6 numaradaki Bakara suresi açıkta kalır."
 ],
 "P032-D01": [
  "“Vira Bismillah” sözündeki “Bismillah” Allah’ın adıyla demektir. Balıkçılar bu sözle işe başlıyorlar."
 ],
 "P032-D02": [
  "Allah’tan af ve bağışlanma dilemek için “Estağfirullah” denir."
 ],
 "P032-D03": [
  "Her şeyin Allah’ın bilgisi ve dilemesiyle bir ölçüye göre gerçekleştiğine inanmak kadere imandır."
 ],
 "P032-D04": [
  "Metinde kelime-i şehadet getirildiği söyleniyor. Tanıklık ederim anlamındaki “Eşhedü” ile başlayan ifade kelime-i şehadettir."
 ],
 "P032-D05": [
  "Her yıl gelen ay ramazandır. Aç ve susuz kalmak bu ayda tutulan orucu anlatır."
 ],
 "P032-D06": [
  "Hafız Kur’an’ı ezberleyen kişi, muhafız koruyucu demektir. Cümle Kur’an’ın kendisini ezberleyeni koruduğunu anlatır."
 ],
 "P032-D07": [
  "Ayette namazın insanı kötülüklerden uzaklaştırdığı belirtiliyor. Namaz bir ibadettir."
 ],
 "P034-D01": [
  "Yemeğe başlarken besmele çekerek Allah’ın adını anarız. Metinde unutursak hatırladığımızda söylememiz öğütleniyor."
 ],
 "P034-D02": [
  "Tehlikede korunma, sınavda zihin açıklığı, hastalıkta şifa dilenir. “Allah rahmet eylesin” vefat edenler için kullanılır."
 ],
 "P034-D03": [
  "Allah’ın birliğine ve Hz. Muhammed’in elçiliğine tanıklık etmeye kelime-i şehadet getirmek denir."
 ],
 "P034-D04": [
  "İmanın altı şartını, yeniden dirilişi ve sonunda kelime-i şehadeti içeren dua Âmentü’dür."
 ],
 "P034-D05": [
  "Kâbe’ye yolculuk haccı, aç ve susuz kalmak orucu, maldan fakire vermek zekâtı anlatır. Namazdan söz edilmez."
 ],
 "P034-D06": [
  "Allah’ın dünyada bütün canlılara merhamet etmesini anlatan isim Rahmân’dır. Bu isim Rahîm ile birlikte geçiyor."
 ],
 "P034-D07": [
  "Metinde hafız, sure ve ayet kavramları geçiyor. Yaklaşık yirmi sayfalık bölüm olan cüzden söz edilmiyor."
 ],
 "P034-D08": [
  "Küslüğü uzatmamak dostluğu ve birliği korur. Metinde yoksulların ihtiyaçlarını karşılamaktan söz edilmiyor."
 ],
 "P034-D09": [
  "Ayette Allah’a kulluk, çevredekilere iyilik ve kibirden kaçınma vardır. Malın nasıl kazanılacağına değinilmemiş."
 ],
 "P034-D10": [
  "Haniflik, Hz. İbrahim’in tek Allah’a inanma ve putlardan uzak durma yoludur."
 ],
 "P035-D01": [
  "Salli ve Bârik dualarında Peygamberimiz ve ailesi için dua ederiz. Böylece ona salavat getiririz."
 ],
 "P035-D02": [
  "Çocuk savaşların sona ermesini diliyor. “Allah isterse” anlamındaki “İnşallah” bu dileğe uygundur."
 ],
 "P035-D03": [
  "Konuşmada hamt, Allah’ın birliği ve salavat var. Allah’ın büyüklüğünü bildiren tekbirden söz edilmiyor."
 ],
 "P035-D04": [
  "Kâbe’yi yıkmaya gelen ordunun başına gelenler Fil Olayı olarak bilinir ve Fil suresinde anlatılır."
 ],
 "P035-D05": [
  "Vefat eden için rahmet, alışverişte bereket dilenir. I ve IV’teki dualar yer değiştirmelidir."
 ],
 "P035-D06": [
  "Metin Mekkelilerin Hz. İbrahim’in soyundan geldiklerine inandığını söylüyor. Onun peygamberliğini inkâr ettiklerine dair bilgi yok."
 ],
 "P035-D07": [
  "Fâtiha’da doğru yola iletilmeyi, sapmışların ve gazaba uğramışların yolundan uzak tutulmayı dileriz. Bol rızık isteği geçmez."
 ],
 "P035-D08": [
  "Hac için Mekke’deki Kâbe’ye gidilir. Kâbe, Mescid-i Haram’ın içindedir."
 ],
 "P035-D10": [
  "Dinin kesin olarak yasakladığı şeylere haram denir. İlk cümlede “haramsa” sözü bu anlamda kullanılmış."
 ],
 "P047-D01": [
  "Kesin olarak yasaklanan davranış haramdır. Yasağı çiğnemek günahtır. Bu iki başlık yer değiştirmelidir."
 ],
 "P047-D02": [
  "Yaklaşık 20 sayfalık bölüm cüz, 114 bölümden biri sure, sureyi oluşturan ifade ayettir. İlk sure Fâtiha, en uzun sure Bakara’dır."
 ],
 "P047-D03": [
  "Namaz altıgen, şehadet yıldız, oruç üçgen, hac damla ve zekât dikdörtgenle gösterilmiş. Bu beş şekil İslam’ın şartlarını verir."
 ],
 "P047-D04": [
  "Göç edenler muhacir, antlaşma Hudeybiye, ilk göç yeri Habeşistan, yardım edenler ensardır. Soruda Peygamberimizin kabrinin bulunduğu yer için Ravza-i Mutahhara adı kullanılmış."
 ],
 "P047-D05": [
  "Güven vermek, başkalarının hakkına saygı duymak ve sorumluluklarını yerine getirmek güzel ahlak örnekleridir."
 ],
 "P048-D01": [
  "Allah’a içtenlikle yönelip isteklerimizi söylemek ve ondan yardım dilemek dua etmektir."
 ],
 "P048-D02": [
  "Sözünde durmak dürüstlükle ilgili olduğundan manevi temizliktir. Diğer örneklerde beden veya giysi temizlenir."
 ],
 "P048-D03": [
  "Meleklere (II) ve peygamberlere (V) inanmak imanın şartlarıdır. Namaz, oruç ve hac ise ibadettir."
 ],
 "P048-D04": [
  "İnanç, ibadet ve güzel ahlakı birlikte benimseyen insanlar yetiştirmek dinin temel amacını kapsamlı biçimde anlatır."
 ],
 "P048-D05": [
  "Âmentü’de peygamberlere imandan sonra ahiret gününe, ardından kadere iman belirtilir."
 ],
 "P051-D01": [
  "Kenardaki işaret cüz numarasını, çerçeve ayeti, küçük işaret ayet numarasını, üstteki sayı sayfa numarasını gösterir."
 ],
 "P051-D02": [
  "Salli duasında Peygamberimiz ve ailesi için dua edilir, Hz. İbrahim anılır ve Allah övülür. Peygamberler arasında üstünlük karşılaştırması yapılmaz."
 ],
 "P051-D03": [
  "Ömer’in anlattığı, yapılması kesin olarak istenen davranış farzdır. Helal ise izin verilen davranıştır."
 ],
 "P051-D04": [
  "Sınava hazırlanan kişiye “Allah zihin açıklığı versin” denir. Bereket dileği genellikle alışverişte kullanılır."
 ],
 "P051-D05": [
  "Güzel terbiye çocuğa doğru davranışlar kazandırır. Bu nedenle metinde en değerli armağan güzel ahlak olarak gösteriliyor."
 ],
 "P051-D06": [
  "Hz. Ali, Hz. Hüseyin ve Hz. Fatıma Ehl-i Beyt içinde sayılır. Hz. Ömer bu özel grupta yer almaz."
 ],
 "P051-D07": [
  "Altı yaşında annesini kaybedince dedesi Abdülmuttalip ona baktı. Sekiz yaşında dedesi de vefat edince amcası Ebu Talib’in yanında kaldı."
 ],
 "P051-D08": [
  "İhlâs suresi Allah’ın birliğini, hiçbir şeye ihtiyaç duymadığını ve eşsiz olduğunu anlatır. Konu Allah’a imandır."
 ],
 "P052-D01": [
  "Ahmet, Yusuf ve Betül doğru bilgi veriyor. Kur’an’ı ezberleyene hafız denir ve Kur’an Nâs suresiyle biter. Üç doğru vardır."
 ],
 "P052-D02": [
  "Tanımlar din, Müslüman ve peygamber kavramlarına aittir. Peygamberimizin ailesini ifade eden Ehl-i Beyt açıkta kalır."
 ],
 "P052-D03": [
  "Metinde özgür insanlarla aynı haklara sahip olmayan kölelerden söz ediliyor. Bu durum insanlar arasında eşitlik olmadığını gösterir."
 ],
 "P052-D04": [
  "“Allah kabul etsin” ibadet eden birine söylenir. Yolculuğa çıkana “Hayırlı yolculuklar” denebilir."
 ],
 "P052-D05": [
  "Doğumumuz ve doğadaki olayların Allah’ın belirlemesiyle gerçekleşmesi kader ve kazayla ilgilidir."
 ],
 "P052-D06": [
  "İftar ve sahur oruçla, Kâbe ve Mekke hacla ilgilidir. Hac ve oruç başlıkları yer değiştirmelidir."
 ],
 "P052-D07": [
  "Peygamberimizin annesi Âmine, dedesi Abdülmuttalip, sütannesi Halime, amcası Ebu Talib’dir."
 ],
 "P052-D08": [
  "Hilal’in okuduğu bölüm Allah’ın her şeyi bildiğini anlatır. Diğerleri insanlara nasıl davranacağımızla ilgili ahlak öğütleri verir."
 ],
 "P053-D02": [
  "Besmele bir işe başlarken söylenir. Merhaba, selamünaleyküm ve günaydın karşılaştığımız kişiyi selamlamak için kullanılır."
 ],
 "P053-D03": [
  "Ölümden sonra dünyada yaptıklarımızın değerlendirileceği hayat ahirettir. Öğretmen ahiret gününe imanı anlatacak."
 ],
 "P053-D04": [
  "Hatasından pişman olan kişi “Estağfirullah” diyerek Allah’tan kendisini bağışlamasını ister."
 ],
 "P053-D05": [
  "Tanımlar sırasıyla Cahiliye, Hilfü’l-Fudûl ve Hanifliği anlatır. Güvenilir kişi anlamındaki el-Emin açıkta kalır."
 ],
 "P053-D06": [
  "Yalnız 3 yanlıştır. Hac için sağlıklı olmanın yanında maddi imkân da gerekir. Dört doğru ve bir yanlış sayan Merve haklıdır."
 ],
 "P053-D07": [
  "Ev almadan önce komşuyu düşünmek, komşuya gülmemek ve hakkını gözetmek komşulukla ilgili öğütlerdir."
 ],
 "P053-D08": [
  "İlk ok surenin adını, ikinci ok cüz numarasını, üçüncü ok ayet numarasını ve son ok ayetin kendisini gösterir."
 ],
 "P060-D01": [
  "Kesin olarak yasaklanan söz ve davranışlar haramdır. Bunları yapmak günahtır. Tabloda günah ve haram yer değiştirmelidir."
 ],
 "P060-D02": [
  "Aile bireylerinin yanına girerken selam verilmesi öğütleniyor. “Selamün aleyküm” bir selamlaşma sözüdür."
 ],
 "P060-D03": [
  "Namaza başlarken alınan tekbirin ardından Sübhaneke duası okunur. Bu duada Allah’ın yüceliği anlatılır."
 ],
 "P060-D04": [
  "Yemeğe Allah’ın adıyla başlamak besmele çekmektir. Veysel ağabeyine bunu hatırlatıyor."
 ],
 "P060-D05": [
  "Peygamberimizin adı anıldığında ona dua edip selam göndermeye salatüselam denir."
 ],
 "P060-D06": [
  "Allah’ın en büyük olduğunu “Allahu ekber” diyerek ifade ederiz. Buna tekbir denir."
 ],
 "P060-D07": [
  "Arkadaşımızla karşılaştığımızda selam veririz. Besmeleyi ise yemek veya ders çalışmak gibi bir işe başlarken söyleriz."
 ],
 "P060-D08": [
  "Namaz her gün sabah, öğle, ikindi, akşam ve yatsı vakitlerinde kılınır."
 ],
 "P060-D09": [
  "Âmentü’de önce Allah’a, meleklere, kitaplara ve peygamberlere iman gelir. Bunları ahirete ve kadere iman izler."
 ],
 "P060-D10": [
  "Kâbe ve çevresindeki kutsal yerlerin yılın belirli günlerinde ibadet amacıyla ziyaret edilmesine hac denir."
 ],
 "P062-D01": [
  "Bir işin gerçekleşmesini dilerken “Allah izin verirse” anlamında “İnşallah” deriz."
 ],
 "P062-D02": [
  "İsrâ, Mekke’den Kudüs’e gece yolculuğudur. Miraç ise Allah’ın huzuruna yükseliştir."
 ],
 "P062-D03": [
  "Dinen zengin sayılan Müslümanların mallarının belli bir kısmını ihtiyaç sahiplerine vermesine zekât denir."
 ],
 "P062-D04": [
  "Kur’an’ın yaklaşık yirmi sayfadan oluşan otuz bölümünün her birine cüz denir."
 ],
 "P062-D05": [
  "Hilfü’l-Fudûl, zulme uğrayanları korumak için kurulmuştur. Birliğe katılanların ortak amacı haksızlığı önlemektir."
 ],
 "P062-D06": [
  "Güzel ahlak, insanlara ve diğer canlılara iyi ve nazik davranmayı da kapsar."
 ],
 "P062-D07": [
  "Metin ilk emrin “Oku” olduğunu ve vahyin Cebrâil aracılığıyla Hz. Muhammed’e geldiğini anlatıyor. Kur’an’ın gönderiliş amacı belirtilmemiş."
 ],
 "P062-D08": [
  "Elif, Peygamberimizin haksız olanı da desteklediğini söylüyor. Oysa Peygamberimiz kimin haklı olduğuna bakar ve adaletli davranırdı."
 ],
 "P062-D09": [
  "Suyu israf etmek doğal kaynakları tüketir. Çevreye karşı görevimiz suyu ihtiyacımız kadar kullanmaktır."
 ],
 "P062-D10": [
  "Rica etmek, teşekkür etmek ve özür dilemek karşımızdakine saygı gösteren nazik davranışlardır."
 ],
 "P063-D01": [
  "Tekbir “Allahu ekber” şeklinde söylenir. Anlamı “Allah en büyüktür”dür."
 ],
 "P063-D02": [
  "Metinde “İnşallah” dedikten sonra işi başarmak için çaba göstermek gerektiği söyleniyor. Dua ve gayret birlikte olmalıdır."
 ],
 "P063-D03": [
  "Kelime-i şehadetle Allah’tan başka ilah olmadığına ve Hz. Muhammed’in onun kulu ve elçisi olduğuna tanıklık ederiz."
 ],
 "P063-D04": [
  "Kur’an’daki ifadeler ayet olarak adlandırılır. Cüz ise Kur’an’ın yaklaşık yirmi sayfalık bölümlerinden biridir."
 ],
 "P063-D05": [
  "Dürüstlük, adalet, yardımseverlik ve alçak gönüllülük güzel ahlakın örnekleridir."
 ],
 "P063-D06": [
  "Mevlit doğum demektir. Peygamberimizin doğumunu andığımız geceye de Mevlit Kandili denir."
 ],
 "P063-D07": [
  "Doğru sözlü olması ve emanetleri koruması nedeniyle Peygamberimize güvenilir kişi anlamında el-Emin denmiştir."
 ],
 "P063-D08": [
  "Peygamberimiz gençlik yıllarında ticaretle uğraşmıştır. Geçimini tarımla sağladığı bilgisi yanlıştır."
 ],
 "P063-D09": [
  "Namazdan önce beden, giysi ve namaz kılınacak yerin temiz olmasına dikkat edilir. Abdest de namaza hazırlıktır."
 ],
 "P063-D10": [
  "Ömer ellerini, kollarını ve ayaklarını yıkamış, başını mesh etmiş. Yüzünü yıkamayı unutmuş."
 ],
 "P067-D01": [
  "Altı çizili kelimenin “hâ” hecesinde üstünlü harften sonra elif gelir. Bu ses doğal olarak uzatılır ve buna medd-i tabii denir."
 ],
 "P067-D02": [
  "Son seçenekte “in” kelimesinin sonundaki sakin nundan sonra kef harfi geliyor. Kef, ihfa harflerinden biridir."
 ],
 "P067-D03": [
  "Alak suresinde üçüncü ayet “İkra’ ve rabbükel ekrem”, dördüncü ayet “Ellezî alleme bil kalem”dir. Tabloda 3 ve 4 yer değiştirmelidir."
 ],
 "P067-D04": [
  "Sağ üstteki “Mâ ağnâ” ve sağ alttaki “Seyaslâ” ile başlayan ayetler Leheb suresindendir. Sağdaki iki kutu boyanır."
 ],
 "P067-D05": [
  "İlk bölüm Nâs suresinde vesvese verenin kötülüğünü anlatır. Diğer üç bölüm Nasr suresindendir."
 ],
 "P067-D06": [
  "Hayır ve şerrin Allah’tan olduğuna inanmayı anlatan bu ifade Âmentü duasında kadere imandan sonra gelir."
 ],
 "P067-D07": [
  "Fil suresinin son ayetinde “Fecealehüm” sözünü “keasfin” ve “me’kûl” izler. Bu yolu takip edince gülen yüze ulaşırız."
 ],
 "P067-D08": [
  "Fâtiha’da “Mâliki yevmiddîn” ayetinden hemen önce “Errahmânirrahîm” okunur."
 ],
 "P067-D09": [
  "Tîn suresinde üçüncü ayet güvenli şehri, beşinci ayet en aşağıya döndürülmeyi anlatır. Bu yüzden 3 ve 5 yer değiştirir."
 ],
 "P067-D10": [
  "1’de Kâbe’nin Rabbine kulluk etmek emredilir. Bu Kureyş suresindendir. 3’te namazı önemsemeyenler anlatılır. Bu da Mâûn suresindendir."
 ],
 "P067-D11": [
  "Doğurmamayı ve eşsizliği anlatan 1 ve 4 İhlâs’tandır. Namaz ve kurbanla ilgili 2 ve onu izleyen 3 Kevser’dendir."
 ],
 "P067-D12": [
  "Birinci Kunut duasında “ve nüsnî aleykel hayra” sözünden sonra “küllehû neşkürük” okunur."
 ],
 "P067-D13": [
  "İlk seçenekteki “Fîhâ kütübün kayyimeh” Beyyine suresindendir. Diğer üç ifade Tekâsür suresinde geçer."
 ],
 "P067-D14": [
  "İlk üç ayet sırasıyla Fil, Mâûn ve Kureyş surelerindendir. Son ayet ise tabloda bulunmayan Leheb suresine aittir."
 ],
 "P067-D15": [
  "Şemada Tahiyyat’tan selam, Salli ve Bârik’ten Hz. İbrahim’in adı, Sübhaneke’den “ve lâ ilâhe gayrük” var. Âmentü’den bölüm yok."
 ],
 "P067-D16": [
  "Felak suresinde yaratılanların şerrinden sonra çöken karanlığın şerrinden Allah’a sığınırız. Üçüncü ayet “Ve min şerri gâsikın izâ vekab”dır."
 ],
 "P067-D17": [
  "İnşirah suresinde önce sırtı ağırlaştıran yük (3), sonra şanın yükseltilmesi (5) anlatılır. Kolaylıkla ilgili 4 ve 1’i, 2 izler."
 ],
 "P067-D18": [
  "Tabloda Fâtiha, Nâs ve Nasr surelerinden bölümler var. “Elem yec’al” ile başlayan ayet Fil suresindendir."
 ],
 "P067-D19": [
  "“Termîhim bihicâratin” ifadesinde ilk kelimenin sonundaki sakin mimden sonra harekeli be gelir. Bu, dudak ihfasıdır."
 ],
 "P067-D20": [
  "Ayetü’l-Kürsi’de verilen bölümlerin sırası A, C, B, D’dir. Allah’ın insanların önlerindekini ve arkalarındakini bildiğini anlatan bölüm en son gelir."
 ],
 "P067-D21": [
  "Karşılaştığımız kişiye esenlik ve güven dilediğimiz söz selamdır. O da selamımıza karşılık verir."
 ],
 "P067-D22": [
  "Yalnız Allah’a kulluk ettiğimizi ve yalnız ondan yardım istediğimizi Fâtiha suresinde söyleriz."
 ],
 "P067-D23": [
  "Âmentü’de önce Allah’a, ardından meleklere, kitaplara ve peygamberlere iman gelir. Verilenler arasında en son peygamberler anılır."
 ],
 "P067-D24": [
  "Salli ve Bârik’te Hz. Muhammed, Hz. İbrahim ve aileleri anılır, Allah övülür. Ahirete iman konusu geçmez."
 ],
 "P067-D25": [
  "Allah’ın eksikliklerden uzak olduğunu ve adının kutlu olduğunu söyleyerek onu övdüğümüz dua Sübhaneke’dir."
 ],
 "P067-D26": [
  "Ezan “Allahu ekber” sözleriyle başlar. Bu sözleri söylemeye tekbir getirmek denir."
 ],
 "P067-D27": [
  "Allah’ın tek oluşu ve hiçbir şeye muhtaç olmayışı onun özellikleridir. Bu yüzden ayetler Allah’a imanla ilgilidir."
 ],
 "P067-D28": [
  "“Lâ ilâhe illallah” Allah’ın birliğini, “Muhammedün resûlullah” Hz. Muhammed’in elçiliğini bildirir. Bu söz kelime-i tevhittir."
 ],
 "P067-D29": [
  "En uzun sure Bakara, son sure Nâs, en kısa sure Kevser’dir. İlk sure olan Fâtiha hakkında bilgi verilmemiş."
 ],
 "P067-D30": [
  "Akrabalık bağlarını korumanın yararları anlatılarak akrabalarla iletişimi sürdürmek öğütleniyor."
 ],
 "P067-D31": [
  "Peygamberimizin doğumundan önce vefat eden babası Abdullah’tır. Abdülmuttalip ise dedesidir."
 ],
 "P067-D32": [
  "“Enne mâlehû” A’da, “yevmeizin” B’de, “hayrun min elfi” D’de geçer. C’de Kadir suresinin son ayeti vardır."
 ],
 "P067-D33": [
  "Verilen ifadeler sırasıyla A, B ve C’de bulunur. Son seçenekte “ehlil kitâb” geçiyor. Bu ifade “ûtül kitâbe”den farklıdır."
 ],
 "P067-D34": [
  "Zilzâl suresindeki “Bi enne rabbeke evhâ lehâ” ayetinin son iki kelimesi istenen okunuşu verir."
 ],
 "P067-D35": [
  "İkinci Kunut duası “Allahümme iyyâke na’büdü” diye başlar. Bu söz yalnız Allah’a kulluk ettiğimizi bildirir."
 ],
 "P067-D36": [
  "Ebu Leheb’e malının ve kazancının fayda vermediğini anlatan ayetler Leheb suresindendir."
 ],
 "P067-D37": [
  "İnsanların kalbine vesvese verenin kötülüğünden Nâs suresinde Allah’a sığınırız. Diğer üç durum Felak suresinde geçer."
 ],
 "P067-D38": [
  "Allah’ın hiçbir denginin olmadığını anlatan ifade İhlâs suresinin son ayetidir. Diğer ifadeler Ayetü’l-Kürsi’de geçer."
 ],
 "P067-D39": [
  "Mâûn suresinde yetimi itip kakmak, yoksulu doyurmaya teşvik etmemek ve namazı önemsememek eleştirilir. Doğru sözlü olmamak burada sayılmamıştır."
 ],
 "P067-D40": [
  "Kuşların gönderilmesi Fil suresinin üçüncü ayetinde anlatılır. Hemen önceki ikinci ayet ordunun tuzaklarının boşa çıkarıldığını bildirir."
 ],
 "P047-I01": [
  "Cem daha uzun, Ali daha kısa görünüyor. “Tall” uzun boylu, “short” kısa boylu demektir. İsimlerin sırasına dikkat et."
 ],
 "P047-I02": [
  "Sırayı bozan ayları arıyoruz. Mayıstan (May) sonra haziran (June), ardından temmuz (July) gelir. Listede bu ikisi yer değiştirmiş."
 ],
 "P047-I03": [
  "“Where is the pencil?” kalemin nerede olduğunu soruyor. Kalem kutunun yanında. “Near” yanında, “in” içinde, “under” altında, “on” üstünde demektir."
 ],
 "P047-I04": [
  "“Read a book” kitap okumak, “swim” yüzmek, “ride a bike” bisiklete binmektir. A’daki ağırlık kaldırma hiçbir cümlede anlatılmıyor."
 ],
 "P047-I05": [
  "“It is cold” hava soğuk demektir. Bu cevabı almak için “How is the weather?” yani “Hava nasıl?” diye sorarız."
 ],
 "P048-I01": [
  "“How many” ile öğrenci sayısı soruluyor. “Eighty” seksen, “five” beştir. “Eighty-five” 80 + 5 = 85 demektir."
 ],
 "P048-I02": [
  "“May I” izin istemek için kullanılır. Cezmi “I’m cold” yani “Üşüyorum” diyor. Bu nedenle Taner’in “Pencereyi açabilir miyim?” isteğini geri çeviriyor."
 ],
 "P048-I03": [
  "Okula gitmek, öğle yemeği yemek ve dersleri bitirmek bir okul gününü anlatıyor. “I don’t think so” ise “Öyle düşünmüyorum” demek. Bu söz sıralamayı bozuyor."
 ],
 "P048-I04": [
  "“Can you play the piano?” piyano çalıp çalamadığını sorar. “But” sözü zıtlık kuruyor. “Evet, çalabilirim ama keman çalamam” anlamı için “Yes, I can” gerekir."
 ],
 "P048-I05": [
  "Brad çocuğun Japonya’dan olup olmadığını soruyor. Bob Amerika’dan olduğunu düşündüğüne göre “I don’t think so” yani “Öyle sanmıyorum” der."
 ],
 "P051-I01": [
  "“NOT correct” yanlış eşleştirmeyi bulmamızı istiyor. “I wash my face” yüzümü yıkarım demek. Oysa resimde çocuk masada ders çalışıyor."
 ],
 "P051-I02": [
  "A aynı cetveli ikinci kez istiyor. Demek ki B, “Say that again, please” yani “Lütfen tekrar söyler misin?” demiş."
 ],
 "P051-I03": [
  "Kitapların bulunduğu yere bakalım. “Shelf” raf, “on” üzerinde demektir. “The books are on the shelf” kitaplar rafın üzerinde anlamına gelir."
 ],
 "P051-I04": [
  "Mesleği “Are you a singer?” diye sorarız. “Nurse” hemşire demektir.",
  "“Where do you work?” nerede çalıştığını sorar. Hemşire “I work at a hospital” yani “Hastanede çalışıyorum” diyebilir."
 ],
 "P051-I05": [
  "“Do you have breakfast?” kahvaltı yapıp yapmadığını soruyor. Susan “I have breakfast” dediği için kısa cevap “Yes, I do” olur."
 ],
 "P051-I06": [
  "Metinde Susan “I do my homework in the evening” diyor. “In the evening” akşam, “do my homework” ödevimi yapmak demektir. Soru akşam yaptığı işi soruyor."
 ],
 "P051-I07": [
  "“False” yanlış demektir. C’de çocuk top oynuyor. “Drive a car” ise araba kullanmak anlamına gelir. Diğer resimler altlarındaki eylemlere uyuyor."
 ],
 "P051-I08": [
  "Çocuk ışık düğmesine uzanıyor. “Turn on” açmak, “light” ışık demektir. “Turn on the light” ışığı aç anlamına gelir."
 ],
 "P052-I01": [
  "Tabloda Ahmed’in milliyeti “English”, yaşadığı şehir “London” olarak verilmiş. D’de İngiltere’den olduğu ve Londra’da yaşadığı söyleniyor."
 ],
 "P052-I02": [
  "Onay işareti uçurtmada, çarpı bisiklette. “Can” yapabilir, “can’t” yapamaz demektir. Sam uçurtma uçurabiliyor (fly a kite) ama bisiklete binemiyor (ride a bike)."
 ],
 "P052-I03": [
  "Mariam ailesiyle balığa gittiğini söylüyor. Ama saat vermiyor. “What time” saat kaçta demektir. Satranç oynadığını ve televizyon izlemeyi sevmediğini ise metinden öğreniyoruz."
 ],
 "P052-I04": [
  "“In the evening” akşam demektir. “I have dinner at home” evde akşam yemeği yerim anlamına gelir. Kahvaltı sabah, öğle yemeği öğlen yenir."
 ],
 "P052-I05": [
  "“Behind the box” kutunun arkasında demektir. Yanıt bir yer bildiriyor. Topun nerede olduğunu “Where is the ball?” diye sorarız."
 ],
 "P052-I06": [
  "Resimlerde sırayla bir hemşire (nurse), kediyi tutan veteriner (vet), tahtada işlem yapan öğretmen (teacher) ve aşçı (chef) var. Bu sırayı bozmadan seçeneklerle eşleştirelim."
 ],
 "P052-I07": [
  "Ağaçların üzerinde ve yerde kar var. “Snow” kar, “snowy” karlı demektir. Hava durumunu “It’s snowy.” diyerek anlatırız."
 ],
 "P052-I08": [
  "Saçlarının uçları kıvrım kıvrım. “Curly hair” kıvırcık saç, “straight hair” düz saç demek. Bu yüzden “She has curly hair.” deriz."
 ],
 "P053-I01": [
  "Kedi twenty-two (22), balık thirty (30), kurbağa forty-six (46), köpek fifty-one (51).",
  "“>” işaretinin açık tarafına büyük sayı gelir. 51 > 46 > 30 > 22 olduğundan önce köpek, sonra kurbağa, balık ve kedi gelir."
 ],
 "P053-I02": [
  "“Can” yapabilir demek. “Do puzzles” yani yapboz yapma satırında iki yeşil işaret var. Demek ki hem Alice hem Mike yapboz yapabiliyor. Uçurtma satırında ise iki kırmızı çarpı var."
 ],
 "P053-I03": [
  "“I’m from Spain” nereli olduğunu, “Yes, I am” İspanyol olup olmadığını, “I’m eleven years old” yaşını soran soruya karşılık gelir.",
  "“What is your nationality?” sorusuna “I’m Spanish.” gibi bir cevap bekleriz. Konuşmada böyle bir cevap yok."
 ],
 "P053-I04": [
  "Mary “I have dinner with my family” diyerek akşam yemeğini ailesiyle yediğini anlatıyor. Saat yedide uyandığını sanma. Yedide giyiniyor, altı buçukta uyanıyor."
 ],
 "P053-I05": [
  "“Doesn’t like” sevmeyen kişiyi bulmamızı istiyor. Fatih ve kız kardeşi resim yapmayı seviyor. Tom ise “I dislike running and drawing” diyerek koşmayı ve resim yapmayı sevmediğini söylüyor."
 ],
 "P053-I06": [
  "Saatlerden önce “at” kullanırız. Bu yüzden “at half past eight” ve “at eleven o’clock” deriz.",
  "Sabah için “in the morning”, gece için “at night” deriz. Sıra at, in, at, at olur."
 ],
 "P053-I07": [
  "Defne’nin boynunda bir stetoskop var. Seçeneklerde sağlığa uygun meslek hemşire (nurse). Hemşire hastanede (hospital) çalışır ve insanlara yardım eder (helping people)."
 ],
 "P053-I08": [
  "Camila uzun boylu ve sarı saçları dalgalı. “Tall” uzun boylu, “wavy” dalgalı, “blonde hair” sarı saç demektir. Üç özellik de resme uyuyor."
 ],
 "P060-I01": [
  "3’ten 6’ya ve 6’dan 9’a geçerken 3 ekleniyor. 9 + 3 = 12 olur. Kontrol edelim, 12 + 3 = 15. On iki İngilizcede “twelve” diye yazılır."
 ],
 "P060-I02": [
  "“Marbles” misketler demektir. Ferhat misket oynamayı sevdiğini söylüyor. Yerdeki küçük renkli toplarla oynayan çocukları bulalım. Satranç oynayan çocukların önünde ise kareli bir tahta var."
 ],
 "P060-I03": [
  "Cemre’nin kalemliğinde bir cetvel (ruler), iki silgi (erasers), iki kurşun kalem (pencils) ve bir kalemtıraş (sharpener) var. “I haven’t got a pen” dediği için mürekkepli kalem bulunan resimleri eleyelim."
 ],
 "P060-I04": [
  "Bayrak Britanya’yı gösteriyor. “From”dan sonra ülke adı Britain gelir. İkinci cümle kişinin Britanyalı olduğunu söylüyor. Bu kez British kullanırız."
 ],
 "P060-I05": [
  "Serpil adını, Türkiye’den olduğunu ve Mersin’de yaşadığını söylüyor. “How old is she?” kaç yaşında olduğunu soruyor. Öğrenci olduğunu biliyoruz ama yaşını söylemiyor."
 ],
 "P060-I06": [
  "İlk çocuk yüzüyor (swim), ikinci çocuk ata biniyor (ride a horse). “Can” yapabilirim, “can’t” yapamam anlamı verir. Cümle “Yüzebilirim ama ata binemem.” olur."
 ],
 "P060-I07": [
  "“In the morning” sabah demek. Sabah ne yaptığın sorulunca “I have breakfast.” yani “Kahvaltı yaparım.” diyebilirsin. “Lunch” öğle, “dinner” akşam yemeğidir."
 ],
 "P060-I08": [
  "Kedi masanın ayakları arasında, masanın üst yüzeyinden aşağıda duruyor. “Under the table” masanın altında demek. Masanın üstünde olsaydı “on” kullanırdık."
 ],
 "P060-I09": [
  "Soruda anlatılmayan etkinliği arıyoruz. “Brush my teeth” dişlerimi fırçalarım, “watch TV” televizyon izlerim, “do my homework” ödevimi yaparım demek. Karda oynamaktan söz edilmemiş."
 ],
 "P060-I10": [
  "Hastane (hospital) ile doktoru, okul (school) ile öğretmeni, çiftlik (farm) ile çiftçiyi eşleştirelim. Polis resmi açıkta kalır. Soru da eşleşmeyen resmi istiyor."
 ],
 "P062-I01": [
  "Öğrenci sınıfta elini kaldırmış. Söz almak için “May I speak, please?” yani “Konuşabilir miyim, lütfen?” der. Diğer cümleler izin istemiyor, birine ne yapacağını söylüyor."
 ],
 "P062-I02": [
  "Çocuklar sınıfta yemek yiyor. “Eat” yemek yemek, “classroom” sınıf demektir. “Don’t” başa gelince yapılmaması gerekeni anlatır. Kural “Sınıfta yemek yemeyin.” olur."
 ],
 "P062-I03": [
  "Kızın elinde Türk bayrağı var. “She is from Turkey” Türkiye’den olduğunu anlatır. “From”dan sonra ülke adı gelir. Milliyet söylerken ise “She is Turkish.” deriz."
 ],
 "P062-I04": [
  "Bayraktaki dikey renkler soldan sağa yeşil, beyaz ve kırmızı. Bu İtalya bayrağı. “He is Italian.” cümlesi “O İtalyan.” anlamına gelir."
 ],
 "P062-I05": [
  "Çocuğun kısa saçlarını (short hair) ve gözlüğünü (glasses) görebiliyoruz. “He has got” bu özelliklere sahip olduğunu anlatır. Futbolu sevip sevmediğini resimden bilemeyiz."
 ],
 "P062-I06": [
  "“What does she look like?” dış görünüşü sorar. Resimdeki kişi uzun boylu (tall) ve ince (thin). Nereli olduğunu söylemek bu soruyu yanıtlamaz."
 ],
 "P062-I07": [
  "Bisiklet sürmek “ride a bike” demektir. “He” ile “likes” kullanırız. Sevdiği etkinliği anlatmak için “riding a bike” ekleriz. Böylece “Bisiklet sürmeyi sever.” deriz."
 ],
 "P062-I08": [
  "Kareli tahta ve taşlardan oyunun satranç olduğunu anlıyoruz. “Chess” satranç, “playing chess” satranç oynamak demek. “She likes playing chess.” satranç oynamayı sevdiğini anlatır."
 ],
 "P062-I09": [
  "Çocuk lavabonun başında diş fırçası kullanıyor. “Brush” fırçalamak, “teeth” dişler demektir. “He brushes his teeth.” cümlesi bu işi anlatır."
 ],
 "P062-I10": [
  "Birden fazla çocuk var. “Onlar” demek için “they” kullanırız. “They” ile “are” yan yana gelir. “They are my friends.” demek “Onlar benim arkadaşlarım.” demektir."
 ],
 "P063-I01": [
  "Bayrak Filistin’i gösteriyor. Ülke adı Palestine, milliyet Palestinian, dil Arabic olur. “French” Fransızca ya da Fransız demektir. Bu eşleştirmede dışarıda kalır."
 ],
 "P063-I02": [
  "Çizgi filmde kuş çok hızlı koşabiliyor (can run). Çakal onu yakalayamıyor (can’t catch). İlk iki boşluğa uyan tek sıra A’da. Son cümlede “can fly” uçabilir demek."
 ],
 "P063-I03": [
  "İlk çocuk tahtayı temizliyor. “Clean the board” yeşil oktur. İkinci çocuk sessiz ol diyor. “Be quiet” mavi oktur. Son resimde pencereyi kapatma, “Close the window” da mavidir. Sıra yeşil, mavi, mavi olur."
 ],
 "P063-I04": [
  "Yatayda “dancing” yani dans etme, dikeyde “singing” yani şarkı söyleme yazmalı. “Dancin” sonuna g ekleyelim. Dikeyde de “sin” ile “ing” arasına g gelir."
 ],
 "P063-I05": [
  "“Six a.m.” sabah 06.00 demektir. Wafee o saatte uyanıyor. “Half past six” altı buçuk, yani 06.30’da duş alıyor. Yedide kahvaltı ediyor. 06.00, 06.30 ve 07.00 sırası III. satırda."
 ],
 "P063-I06": [
  "Dudakların önüne konan parmak sessiz olmamızı istiyor. “Quiet” sessiz demektir. “Be quiet!” sözünü “Sessiz ol!” diye çevirebiliriz."
 ],
 "P063-I07": [
  "Ali “I’m from Türkiye.” diyerek hangi ülkeden olduğunu söylüyor. Bunu öğrenmek için “Where are you from?” yani “Nerelisin?” diye sorarız. Milliyeti sorulsaydı “I’m Turkish.” diyebilirdi."
 ],
 "P063-I08": [
  "Çocuğun önünde satranç tahtası ve taşları var. “Playing chess” satranç oynamaktır. Gülümseyen çocuk için “I like playing chess.” uygundur. “Don’t like” sevmediğini anlatırdı."
 ],
 "P063-I09": [
  "İlk kişi yaşlı (old). İkinci kişi kaslarını gösteriyor, güçlü (strong). Son resimde koşan çocuğun arkasındaki çizgiler hızını anlatıyor (fast). Bu üç kelimeyi sırayla okuyalım."
 ],
 "P063-I10": [
  "Uzun ibre 12’yi gösterdiği için saat tamdır. Kısa ibre 11’de. On bir “eleven” demektir. Tam saatlerde sayıdan sonra “o’clock” deriz."
 ],
 "P031-S02": [
  "Seyit Onbaşı, Birinci Dünya Savaşı sırasında Çanakkale’deki kahramanlığıyla tanınır. Kara Fatma, Sütçü İmam ve Yörük Ali Efe ise Millî Mücadele’de öne çıkmıştır."
 ],
 "P031-S03": [
  "Saç rengi dışarıdan görüldüğü için fizikseldir. Bir dersi sevmek duyguyla ilgilidir. Basketbol takımında yer almak başkalarıyla birlikte yapılan sosyal bir etkinliktir."
 ],
 "P031-S04": [
  "Sözlü tarih çalışmasında konuyu araştırır, soruları hazırlar, olayları bilen kişilerle konuşur ve kayıtları düzenleriz. Konuyla ilgisi olmayan kişilere soru sormak bilgi toplamamıza yardım etmez."
 ],
 "P031-S05": [
  "Eskiden sokakta oynanan bazı oyunlar bugün ekranda da oynanıyor. Demek ki teknoloji oyunları değiştirmiş. I ve III doğru. Geçmişte bilgisayar oyunlarının en yaygın oyun olduğunu söyleyemeyiz."
 ],
 "P031-S06": [
  "Önce haziranda Amasya Genelgesi yayımlandı. Ardından temmuzda Erzurum, eylülde Sivas Kongresi toplandı. Aylar bize doğru sırayı gösteriyor."
 ],
 "P031-S07": [
  "Soru yanlış bilgiyi istiyor. Yeni kimlik kartında anne ve baba adları arka yüzde yazılıdır. Ön yüzde kişinin kendi adı ve soyadı bulunur."
 ],
 "P031-S08": [
  "Sabah Güneş’in doğduğu yöne bakınca yüzümüz doğuya, sırtımız batıya döner. Bu durumda sol kolumuz kuzeyi, sağ kolumuz güneyi gösterir."
 ],
 "P032-S01": [
  "Olayları eskiden yeniye sıralayalım. Önce iki buçuk yaşında yemek yeme, sonra anaokulu, ardından ilkokulda okuma yazma ve en son 4. sınıftaki tiyatro gösterisi gelir. Sıra II, IV, I, III olur."
 ],
 "P032-S02": [
  "Ebe duvara dönüp sayarken diğerleri saklanır. Bulduğu oyuncuyu “sobe” diyerek bildirir. Bu iki ipucu saklambaç oyununu gösterir."
 ],
 "P032-S03": [
  "Son cümle başka bir kültürden gelip ülkemizde sevilen bir yemek örneği istiyor. Pizza İtalyan mutfağıyla tanınır. Mantı ve baklava ise geleneksel mutfağımızda yer alır."
 ],
 "P032-S04": [
  "Afişteki dizinin konusu Çanakkale Savaşları. Çanakkale, Birinci Dünya Savaşı’nın cephelerinden biridir. Dizinin yayımlandığı yıl ile olayın geçtiği zamanı karıştırmayalım."
 ],
 "P032-S05": [
  "“Maraş” en önemli ipucumuz. Sütçü İmam, Maraş’ta işgale karşı direnişin simgelerindendir. Şahin Bey Antep, Ali Saip Bey ise Urfa ile anılır."
 ],
 "P032-S06": [
  "Ağaçların kökleri toprağı tutar. Ormanlar sel, heyelan ve çığ tehlikesini azaltabilir. Deprem ise yer kabuğundaki hareketlerden kaynaklanır. Ağaç dikmek bu hareketleri önlemez."
 ],
 "P032-S07": [
  "Barajın duvarını insanlar yapmış. Bu nedenle baraj beşerî bir unsurdur. Diğer resimlerdeki traverten, kıyı ve göl doğal yollarla oluşur."
 ],
 "P032-S08": [
  "Fındık uzmanı, ürünün yetiştirildiği yerde daha çok iş bulabilir. Karadeniz kıyılarının yağışlı iklimi fındık yetiştirmeye uygundur."
 ],
 "P034-S01": [
  "Birinci Dünya Savaşı’nın sonunda Osmanlı Devleti’nin ordusunu büyük ölçüde dağıtmasını isteyen ve işgallere zemin hazırlayan anlaşma Mondros Ateşkes Antlaşması’dır."
 ],
 "P034-S02": [
  "Hatice hesap makinesine ilgi duymuş, radyoların içini incelemiş. Devrelerin nasıl çalıştığını araştırabileceği Bilim ve Teknoloji Kulübü bu merakına uygundur."
 ],
 "P034-S03": [
  "Misafire kolonya, şeker ve içecek sunmak kuşaktan kuşağa aktarılan bir alışkanlıktır. Bu tür davranışlara gelenek ve görenek deriz."
 ],
 "P034-S04": [
  "Metin farklılıklarımızı kabul etmemizi istiyor. Erhan, Ali başka türlü düşündüğü için ondan uzaklaşıyor. Bu davranış metnin öğüdüyle çelişiyor."
 ],
 "P034-S05": [
  "Tabloda H dört nokta, A bir nokta ve bir çizgi, N bir çizgi ve bir noktadır. N iki kez yan yana gelmeli. Son harf E tek noktadır. D satırı bu sıraya uyar."
 ],
 "P034-S06": [
  "Mustafa Kemal 1915’te Çanakkale’de görev yaptı. Şeritte 1914 ile 1916 arasındaki 1915 kutusuna alttan gelen okun numarası III’tür."
 ],
 "P034-S07": [
  "Buğday yetiştirmek üretim, ekmeği yemek tüketimdir. Ürünün alıcıya nasıl taşındığı anlatılmıyor. Bu yüzden söz edilmeyen aşama dağıtım, yani II’dir."
 ],
 "P034-S08": [
  "Ramazan uykuya kadar kalan bir saati fark edip kitap okumuş. Boş vaktini verimli kullanarak zaman israfından kaçınmış."
 ],
 "P034-S09": [
  "Krokide ev ile okulun birbirine göre yerini görebiliriz. Uzaklıklar göz kararı çizilir. Haritadaki gibi belirli bir ölçek kullanıldığını söylemek yanlıştır."
 ],
 "P034-S10": [
  "Sarsıntı sonrasında hasarlı duvarlardan uzak durma, asansör kullanmama ve artçı sarsıntılara karşı dikkatli olma uyarıları depremle ilgilidir."
 ],
 "P035-S01": [
  "Yarışta ilk üçe girmek koşudaki başarısını, matematikte kendine güvenmek ise bu alanda kendini güçlü bulduğunu anlatır. Okumayı sevmek ilgi, ilaç kullanmak ihtiyaçtır. II ve IV seçilir."
 ],
 "P035-S02": [
  "İstanbul’daki meclis kapanınca milletvekilleri Ankara’da bir araya geliyor. Bu gelişme Ankara’da Türkiye Büyük Millet Meclisinin açılmasına giden yolu anlatıyor."
 ],
 "P035-S03": [
  "Sütçü İmam ve Çakmakçı Sait, Maraş’taki direnişle tanınır. Maraş’taki mücadele Fransız işgaline karşı verildiği için oyundaki işgal askerleri Fransa’yı temsil eder."
 ],
 "P035-S04": [
  "Birinin neler hissettiğini anlamak için kendimizi onun yerine koymaya empati deriz. Aynı olayı yaşamış birinin karşısındakini kolay anlaması buna örnektir."
 ],
 "P035-S05": [
  "Merve halk oyunlarını seviyor, Ceren fotoğrafçılıkla ilgileniyor. Bu, ilgi alanlarının farklı olduğunu gösterir. Hangisinin daha yetenekli olduğunu metinden çıkaramayız."
 ],
 "P035-S06": [
  "Çarşamba ve perşembe günleri sıcaklık 8 °C. Ama çarşamba parçalı bulutlu, perşembe güneşli. Aynı sıcaklıkta farklı hava olayları olabilir."
 ],
 "P035-S07": [
  "Gözlük ve göze yerleştirilen mercekler görmeye yardımcı olur. Bunların zaman içinde gelişmesi sağlık alanında bir ilerlemedir."
 ],
 "P035-S08": [
  "Mehmet 19.10’dan 19.43’e kadar 33 dakika bilgisayar kullanmış. Bu süre 40 dakikalık sınırı geçmiyor. Yunus ise 35 dakika oynayarak yarım saati aşmış."
 ],
 "P035-S09": [
  "Haritada Tunceli’nin güneyine, yani aşağısına bak. Malatya’nın doğusunda, yani sağında kalan ve ikisine de komşu olan il Elazığ’dır."
 ],
 "P035-S10": [
  "Rize ve Artvin kıyılarına bol yağış düşüyor. Şiddetli yağmurda akarsular taşabilir, alçak yerler su altında kalabilir. Bu yüzden sel tehlikesine hazırlıklı olmalıyız."
 ],
 "P047-S01": [
  "Kimlik kartının üzerinde geçerlilik tarihi bulunur. Süresi dolunca yenilenir. Bu yüzden aynı kartın ömür boyu kullanılacağı söylenemez."
 ],
 "P047-S03": [
  "Kültürümüz geçmişten gelen özellikler taşır ama zamanla değişebilir. Örneğin eskiden bayram kartı gönderilirken bugün görüntülü arama da yapılıyor. “Değişim yaşanmamıştır” sözü bu yüzden yanlış."
 ],
 "P047-S04": [
  "Bulgaristan, Suriye ve İran’a ülkemizden kara yoluyla sınır geçerek ulaşabiliriz. Kuzey Kıbrıs Türk Cumhuriyeti ise bir adadadır. Aramızda Akdeniz vardır."
 ],
 "P047-S05": [
  "Metinde halkın işgalcilere karşı çıktığı yazıyor. “Tepki göstermemiştir” sözü bunun tam tersidir. Kongreler ve düzenli ordu ise mücadeleye katkı sağlamıştır."
 ],
 "P047-S07": [
  "Hayvanlar, toprak ve akarsu doğada bulunur. Bunlar 3, 5 ve 6’dır. Baraj, tünel ve köprüyü insanlar yapar. Bunlar da 1, 2 ve 4’tür."
 ],
 "P047-S08": [
  "Soruda tehlikeyi azaltmayan davranışı arıyoruz. Fay hattına yakın ev yapmak deprem riskini azaltmaz. Sağlam bina yapmak ve evde devrilebilecek eşyaları belirlemek ise önlemdir."
 ],
 "P047-S09": [
  "Soru olumsuz olmayan, yani yararlı etkiyi soruyor. Günlük işlerimizin kolaylaşması yararlıdır. Sağlık sorunları ve şiddet eğilimi ise zarar verir."
 ],
 "P047-S10": [
  "Fındık en çok nemli Karadeniz kıyılarında yetiştirilir. Ankara’nın daha kurak iklimiyle eşleştirilmesi uygun değildir. Zonguldak kömürü, Antalya turizmiyle tanınır."
 ],
 "P048-S01": [
  "Çantada yiyecek, giysi, ışık ve temizlik malzemeleri var. Bunlar yardım gelene kadar temel ihtiyaçlarımızı karşılayabilmemiz için hazırlanır."
 ],
 "P048-S02": [
  "İlk tekerleklerle bugünkü lastiği karşılaştıralım. Yapısı değişmiş, farklı yollarda daha kullanışlı hâle gelmiş. Araçların gelişmesine de katkı sağlamış. Üçü de bu gelişimi anlatır."
 ],
 "P048-S03": [
  "Kazanmamızda halkın birlik olması, vatan sevgisi ve Atatürk’ün önderliği etkiliydi. Ordumuzun silah sıkıntısı vardı. Silah üstünlüğünü başarı nedenleri arasına yazamayız."
 ],
 "P048-S04": [
  "Mert ve Elif’in altındaki çizgiler çocukları Serpil ile Cem’e gidiyor. Serpil, Mert’in kızıdır. Serpil’in kardeşi Cem’dir."
 ],
 "P048-S05": [
  "Bilinçli tüketici fiyat ve kaliteyi karşılaştırır. Bir oyuncağın en pahalı olması en uygun seçim olduğunu göstermez. Liste hazırlamak ve tarih kontrol etmek yararlıdır."
 ],
 "P048-S06": [
  "Karşımızdakini dinlemeli ve anlamaya çalışmalıyız. Saygı duymak onun düşüncesini kendi düşüncemizden üstün tutmak anlamına gelmez. İki tarafın da fikri değerlidir."
 ],
 "P048-S07": [
  "Okul kermesinden elde edilen gelir öğrencilerin ya da okulun ihtiyaçları için kullanılabilir. Bir kişinin kendi tatilini ödemesi ortak yardımlaşma amacına uymaz."
 ],
 "P048-S08": [
  "Uras’ın arkadaşları evine ilk kez gelecek. Krokide evin çevresindeki müze, yol ve dükkânları görerek evi bulabilirler. Asıl amaç yol göstermek."
 ],
 "P048-S09": [
  "Önce görüşülecek kişiden randevu alırız (4). Araç gereçleri hazırlarız (2). Görüşmede kayıt ve not alırız (1). Sonra bilgileri düzenleriz (3)."
 ],
 "P048-S10": [
  "Bir kartta elmalı turta, diğerinde çüçpara yazıyor. En sevdikleri yemekler farklı. Bu nedenle beslenme eğilimlerinin aynı olduğu bilgisi kartlardan çıkarılamaz."
 ],
 "P051-S01": [
  "Önce Harp Akademisine gitti, ardından kurmay yüzbaşı oldu. 1919’da Samsun’a çıktı. 1923’te cumhurbaşkanı oldu. Eskiden yeniye sıra II, I, III, IV’tür."
 ],
 "P051-S02": [
  "“Hataları örtmede gece gibi ol” dizesi insanların hatalarını yüzlerine vurmamayı öğütlüyor. İnsanları anlayışla karşılamaya hoşgörü deriz."
 ],
 "P051-S03": [
  "Soru yanlış bilgiyi istiyor. Herkesin farklı yetenekleri olabilir. Bu farklılıklar birbirimizden öğrenmemize yardım eder. Onları azaltmaya çalışmak yerine saygıyla karşılarız."
 ],
 "P051-S04": [
  "“Türk milleti adına” sözüne dikkat edelim. Yönetme yetkisini milletin temsilcileri kullanıyorsa egemenlik millete aittir. Başka devletler ya da tek kişi yönetmez."
 ],
 "P051-S05": [
  "Aynı kalitede daha ucuz ürün almak bütçeyi korur. Meyvelerin tazeliğine, paketli gıdaların da tarihine bakmak gerekir. Bu yüzden üçüne de dikkat etmeli."
 ],
 "P051-S06": [
  "Ağaçlar toprağın taşınmasını azaltır. Dere kenarına ev yapmamak sel, karlı yamaçlarla ilgili uyarı ise çığ için verilmiş. Deprem için bir önlem sayılmamış."
 ],
 "P051-S07": [
  "Metin apartmanların artmasıyla oyun alanlarının azalmasını ve çocukların ekran başında zaman geçirmesini anlatıyor. Okul sayısı ile oyunların azalması arasında bağ kurulmuyor."
 ],
 "P051-S08": [
  "İcatlar bir ihtiyacı karşılar ya da bir sorunu çözer. Örneğin çamaşır makinesi elde yıkamayı kolaylaştırır. Bütün icatların ortak amacı ünlü olmak veya para kazanmak değildir."
 ],
 "P052-S01": [
  "Kimlik numarası kişiye özeldir. Kartın rengi ise kişiden kişiye değişmez. Soru yanlış olan bilgiyi istediği için renkle ilgili cümleyi işaretleriz."
 ],
 "P052-S02": [
  "İki ipucu var. Bahar başlıyor ve tarih 21 Mart. Bu gün Nevruz kutlanır. Hıdırellez de baharla ilgilidir ama mayıs ayında kutlanır."
 ],
 "P052-S03": [
  "Soru zararlı etkiyi soruyor. İletişim kurmak ve bilgiye ulaşmak yararlıdır. Telefonu gereksiz yere kullanmak ise diğer işlerimize ayıracağımız zamanı azaltır."
 ],
 "P052-S04": [
  "İhtiyacımız olan ürünü fiyatına ve kalitesine bakarak seçeriz. Ambalajın güzel olması ürüne ihtiyacımız olduğunu göstermez. Liste ve fiş ise alışverişimizi kontrol etmemizi sağlar."
 ],
 "P052-S05": [
  "Haritanın alt tarafı güneyi gösteriyor. Türkiye’nin alt sınırını izleyince Suriye ve Irak adlarını görüyoruz. İran daha doğuda kalıyor."
 ],
 "P052-S06": [
  "Köprü, havuz ve hastane insanlar tarafından yapılır. Şelale ise suyun yüksekten akmasıyla doğada oluşur. Bu yüzden beşerî unsurlar arasına girmez."
 ],
 "P052-S07": [
  "Metinde Kâzım Karabekir’in eğitimi, Doğu Cephesi’ndeki görevi ve Meclis başkanlığı yazıyor. Cumhuriyet’in ilanında görev alıp almadığına dair bilgi verilmiyor."
 ],
 "P052-S08": [
  "Fiziki haritada renkler yükseltiyi gösterir. Denizleri ve yüksek dağları görebiliriz. İl sınırları gösterilmediği için illeri sayamayız. Bunun için siyasi harita kullanırız."
 ],
 "P053-S01": [
  "Son geçerlilik tarihi 17.08.2024 yazıyor. Ortadaki 08, yılın sekizinci ayı olan ağustostur. Temmuz olsaydı 07 yazardı."
 ],
 "P053-S02": [
  "Sapanca Gölü’nün bir bölümü Kocaeli’nde, bir bölümü Sakarya’dadır. Pamukkale ise Denizli’dedir. Bir gölün iki ilin kıyısında da bulunabileceğini unutma."
 ],
 "P053-S03": [
  "1919’da önce Samsun’a çıkış, sonra Amasya Genelgesi gelir. Sakarya Meydan Muharebesi 1921’de, Cumhuriyet’in ilanı 1923’tedir. Sıra II, III, I, IV olur."
 ],
 "P053-S04": [
  "Bilgisayarla ödev yapmak, telefonla konuşmak ve süpürgeyle temizlik yapmak işlerimizi kolaylaştırır. Günün büyük bölümünü televizyon karşısında geçirmek ise hareket ve oyun için az zaman bırakır."
 ],
 "P053-S05": [
  "İsraf, bir kaynağı gereksiz yere tüketmektir. Kullanılabilecek defter sayfalarını koparırsak kâğıdı boşa harcarız. Işığı söndürmek ve musluğu kapatmak ise tasarruftur."
 ],
 "P053-S06": [
  "Ebenin gözleri bağlanıyor. Ebe diğer oyuncuları görmeden yakalamaya veya dokunarak tanımaya çalışıyor. Bu, körebe oyununun ayırt edici özelliğidir."
 ],
 "P053-S07": [
  "Soru bilinçli tüketicinin yapmak zorunda olmadığı şeyi soruyor. En sevdiğimiz ürüne ihtiyacımız olmayabilir. Önce ihtiyaca, sonra fiyata ve ürünün özelliklerine bakmalıyız."
 ],
 "P053-S08": [
  "Hatice okuluna zamanında geliyor ve öğretmenini sessizce bekliyor. Bunlar kurallara uyduğunu gösterir. Bu yüzden “okul kurallarına uygun davranmayan” sözü ona uymaz."
 ],
 "P060-S01": [
  "Atatürk Barajı ve balıkçılık ipuçlarına bakalım. Atatürk Barajı Fırat Nehri üzerindedir. Seçeneklerde bu barajın kıyısında bulunan il Şanlıurfa’dır."
 ],
 "P060-S03": [
  "Su gibi temel bir ihtiyacımız karşılanmazsa hayatımız doğrudan etkilenir. Yeni bir oyuncak almak ise istek olabilir. Almasak da yaşamımızı sürdürebiliriz."
 ],
 "P060-S04": [
  "Televizyonu ekrana çok yaklaşmadan izlemek doğru kullanıma örnektir. Işığın gözümüzü alması, pilleri doğaya atmak ve telefonu sınırsız kullanmak uygun değildir."
 ],
 "P060-S05": [
  "Kuşun kanadı uçak, pıtrak otu cırt cırt bant, yusufçuk helikopter için örnek olmuş. Üçünde de insanlar doğadaki bir özelliği gözleyip yeni bir araç tasarlamışlar."
 ],
 "P060-S06": [
  "Üç öneri de suyun çevreye zarar vermesini azaltmaya yöneliktir. Dere yatağından uzak durmak, suyu kanallarla yönlendirmek ve bitki örtüsünü korumak sel tehlikesini azaltır."
 ],
 "P060-S07": [
  "Çiftçinin ürünleri açık alanda büyür. Dolu ekinlere zarar verebilir, yağış azlığı ürünün büyümesini zorlaştırabilir. Bu yüzden hava koşulları çiftçiyi doğrudan etkiler."
 ],
 "P060-S08": [
  "Yön yıldızında 4 sağda, yani doğuda. 6 aşağıda, yani güneyde. 5 bu iki yönün arasında olduğu için güneydoğuyu gösterir."
 ],
 "P060-S09": [
  "İnebolu’dan Kastamonu’ya kağnıyla cephane taşırken soğukta şehit olan kahraman Şerife Bacı’dır. Soruda hem yolun adı hem de kağnı bize ipucu veriyor."
 ],
 "P060-S10": [
  "Karşılıklı altışar küçük kuyu, iki büyük hazine ve 48 taş mangalayı anlatır. Kontrol edelim. 12 küçük kuyuya dörder taş koyarsak 12 × 4 = 48 taş eder."
 ],
 "P062-S01": [
  "Ayrımcılık, bir insanı bir özelliği yüzünden dışlamak ya da haklarından yoksun bırakmaktır. Toplulukların gelişmesine yardım etmek ise bir destek örneğidir. Bu yüzden tanıma uymaz."
 ],
 "P062-S02": [
  "Kimlikte kişinin anne adı, doğum tarihi ve kimlik numarası yazılıdır. Kardeş sayısı için bir bölüm yoktur. Bu bilgiyi karttan öğrenemeyiz."
 ],
 "P062-S03": [
  "Şiirde başkalarının hatalarını örtmek, sevgi ve dostluk öğütleniyor. Kusurları anlayışla karşılamak hoşgörüdür. Ayrımcılık ise insanların arasında haksız yere fark gözetmektir."
 ],
 "P062-S04": [
  "Göl, dağ ve kuşların yaşadığı göl alanı doğada oluşmuş. Bunlar 1, 2 ve 4’tür. İshak Paşa Sarayı’nı ise insanlar yaptığı için onu doğal varlık sayamayız."
 ],
 "P062-S05": [
  "Karedeki viyadük, tünel ve gökdeleni insanlar yapmıştır. Üçgendeki mağara, plato ve vadi doğaldır. Dairede de doğal bir nehir bulunduğu için yalnız kareyi seçeriz."
 ],
 "P062-S06": [
  "Yurdunu savunması vatan sevgisini, bağımsızlığı önemsemesi özgür yaşama isteğini gösterir. İşgalcilere açıkça karşı çıkması da cesarettir. Üç özellik de sözlerinde var."
 ],
 "P062-S07": [
  "Ağaçların ve kayaların daha az güneş alan nemli yüzünde yosun yetişebilir. Bu, ülkemizde kuzeyi tahmin etmeye yardımcı olabilir. Ancak tek başına kesin yön göstermez."
 ],
 "P062-S08": [
  "İnebolu’dan Kastamonu’ya cephane taşıyan ve battaniyesiyle cephaneyi koruyan kahraman Şerife Bacı’dır. Metindeki kağnı ve kar ayrıntıları bu olayı hatırlatıyor."
 ],
 "P062-S09": [
  "Antalya üzerinde güneş resmi var. Bu yüzden yoğun kar yağışı için zincir takma önerisi haritayla uyuşmuyor. Karlı ve soğuk gösterilen yer Kars."
 ],
 "P062-S10": [
  "Akarsuyun yatağında akması kendiliğinden gerçekleşir. Tarla sürmek, maden işlemek ve park yapmak ise insan emeği ister."
 ],
 "P063-S01": [
  "Sütunlar ailenin harcamalarını gösteriyor. Kira ile fatura sütunları aynı yükseklikte, ulaşım en düşük, gıda en yüksek. Gelir grafikte verilmediğinden kaç lira kazandıklarını söyleyemeyiz."
 ],
 "P063-S02": [
  "Millî Mücadele’de Doğu Cephesi’ndeki ordumuzun komutanı Kâzım Karabekir’di. İsmet Paşa’yı ise Batı Cephesi’ndeki İnönü savaşlarından hatırlayabiliriz."
 ],
 "P063-S03": [
  "Eskiden ip sarılarak döndürülen ahşap topaçlar vardı. Bugün farklı malzemelerden yapılan ve bir fırlatıcıyla dönen topaçlar da var. Dönme özelliği kalmış, kullanılan araç değişmiş."
 ],
 "P063-S04": [
  "Haritanın altındaki renk açıklamasına bakalım. Çukurova’nın rengi Fransız işgalini gösteriyor. Ermeni işgalini gösteren bölge doğuda. A’daki yer ve renk eşleşmiyor."
 ],
 "P063-S05": [
  "Yanlış ifadeyi arıyoruz. IV. bölüm pencere önlerini ve balkonu güvenli sayıyor. Sarsıntıda cam kırılabilir. Pencerelerden uzak durup güvenli bir yerde Çök, Kapan, Tutun hareketini yapmalıyız."
 ],
 "P063-S06": [
  "Buzdolabı besinleri saklar, elektrikli süpürge temizlik yapar, televizyon haber almamızı sağlar. Örneklerde ders öğrenmek için kullanılan bir araç anlatılmıyor."
 ],
 "P063-S07": [
  "Çocuklar aileyi ilgilendiren konularda kendi fikirlerinin de sorulmasını istiyor. Düşündüğünü söyleyebilmek düşünceyi ifade etme özgürlüğüyle ilgilidir."
 ],
 "P063-S08": [
  "Haberde motor sesiyle ürken alageyiklerin zarar gördüğü anlatılıyor. Alageyikler doğal yaşamın bir parçasıdır. Bu nedenle yarışın doğaya etkisi üzerinde durulmuş."
 ],
 "P063-S09": [
  "Kışın donun az görülmesi ve güneşli günlerin çok olması seralarda sebze yetiştirmeyi kolaylaştırır. Seçeneklerden Antalya, Akdeniz kıyısındaki ılıman kışlarıyla bu anlatıma uyar."
 ],
 "P067-S31": [
  "Hayrunnisa üzgün olduğunu nazikçe söylemiş. Tuğba kendini arkadaşının yerine koysaydı üzgünken oyun oynamak istemeyebileceğini anlayabilirdi. Eksik kalan beceri empatidir."
 ],
 "P067-S32": [
  "Dalye, taşları devirerek oynanan geleneksel bir oyundur. Topaç çevirme de geleneksel oyunlarımızdandır. Bu iki oyunun numaraları I ve IV’tür."
 ],
 "P067-S33": [
  "Şerife Bacı kendisi üşürken yorganını mermilerin üzerine örtmüş. Kendi rahatından vazgeçmesi fedakârlıktır. Bu davranışa bencillik diyemeyiz."
 ],
 "P067-S34": [
  "“Geldikleri gibi giderler” derken işgalcilerin burada kalıcı olamayacağını anlatıyor. Bu söz umutsuzluğu değil, yurdumuzun kurtulacağına inandığını gösteriyor."
 ],
 "P067-S35": [
  "Önce gündüz sütununda 17 derece ve parçalı bulut simgesini ara. Sonra aynı satırın gece bölümünü kontrol et. 3 derece ve yağmur işareti C’de birlikte yer alıyor."
 ],
 "P067-S36": [
  "Konya’da öğle vakti Güneş güney tarafındadır. Çubuğun gölgesi bunun tersine, kuzeye düşer. Arkadaşlar gölgenin tersine yürüdüğüne göre güneye giderler."
 ],
 "P067-S37": [
  "Taş kömürü çıkarmak madencilik, zeytin yetiştirmek tarımdır. Fabrikada meyveyi işleyerek meyve suyu elde etmek sanayidir. Bu sırayı D satırında buluruz."
 ],
 "P067-S39": [
  "Fiziki haritalarda kahverengi tonları yükseltiyi anlatır. Renk koyulaştıkça yüksekliğin arttığını anlarız. Bu renk tek başına orman miktarını veya deprem sıklığını göstermez."
 ],
 "P067-S40": [
  "“Açlık” beslenme, “hastalıklar” sağlık, “okullarına gidememek” eğitim hakkıyla ilgilidir. Çocukların dinlenemediğini anlatan bir ifade yoktur."
 ],
 "P070-T01": [
  "Teşekkür etmeyi düşünmek sözünde kelimeler gerçek anlamında. Öteki cümlelerde kimsenin içinde fırtına kopmuyor, kimse yere girmiyor ya da uçmuyor. Bunlar güçlü duyguları anlatıyor."
 ],
 "P070-T02": [
  "Önce ikinci harflere bakalım. Türk alfabesinde u, ü harfinden önce gelir. Dündar en sona kalır. “Dur” ile başlayanlarda a, g ve u sırasını izleriz. Durağan, Durgun, Durum, Duygu, Dündar sıralamasında üçüncü sözcük Durum olur."
 ],
 "P070-T03": [
  "Çoğu ile azı, sevinç ile üzüntüyü, iyi ile kötüyü eşleştirelim. Son cümlede “sonra” var ama zıddı olan “önce” yok."
 ],
 "P070-T04": [
  "“Elli” sayısını el ve -li diye ayırmayız. Bilgili, bilgisi olan kişidir. Konyalı, Konya’dan olan kişidir. Pahalı da fiyatı yüksek demektir."
 ],
 "P070-T05": [
  "İlk iki cümlede “mi” ile soru sorulmuş. İkisinin sonuna da soru işareti koyalım. “Çok çalışmaktan” sözünden sonra kısa bir durak için virgül, tamamlanan cümlenin sonuna nokta gelir."
 ],
 "P070-T06": [
  "“Acı da söylese” derken “bile” anlamı var. Bu yüzden “da” ayrı yazılır. “Sokakta” ve “bende” ise nerede ya da kimde sorusuna cevap verir."
 ],
 "P070-T07": [
  "Metin geçmişimizi öğrenmeyi, dilimize ve değerlerimize sahip çıkmayı anlatıyor. Yabancılara yardım etmenin yanlış olduğu söylenmiyor. Kendi kültürünü sevmek başkalarına yardım etmeye engel olmaz."
 ],
 "P070-T08": [
  "“Verip veriştirmek” çok ağır sözler söylemek, birini sertçe eleştirmektir. “Bir çırpıda” ise işi çabucak yapmak anlamına gelir."
 ],
 "P070-T09": [
  "Sıcaklığı ölçebilir, karın başladığını gözleyebiliriz. Ama manzaranın güzelliği kişiden kişiye değişebilir. Bu nedenle yalnız III özneldir."
 ],
 "P070-T10": [
  "Kime? İnsanlara. Ne zaman? Her zaman. Neyi? Doğru yolu. “Doğru” sözü burada yolu anlatıyor. Nasıl gösterdiği belirtilmemiş."
 ],
 "P070-M01": [
  "Önce 2 ile 3 arasındaki boşlukları sayalım. Üç eşit aralık var. A, 2’nin bir aralık sağında. Demek ki 2 tam ve 1 bölü 3 noktasında."
 ],
 "P070-M02": [
  "Sayıları yazalım. A 700 007, B 757 077, C 707 077, D 777 007. Binler bölükleri 700, 707, 757, 777 diye sıralanır. İkinci sayı 707 077 olur."
 ],
 "P070-M03": [
  "Köşegen kareyi aynı büyüklükte iki üçgene böler. Karenin dört dik açısı toplam 4 × 90 = 360 derecedir. Bunun yarısı bir üçgene düşer. 360 ÷ 2 = 180 derecedir."
 ],
 "P070-M04": [
  "Şekli bir çizgi boyunca katladığını düşün. İlk üç şeklin sol ve sağ yarıları dikey bir çizgi boyunca çakışır. Eğik paralelkenarın iki yarısını böyle üst üste getiremeyiz."
 ],
 "P070-M05": [
  "72 098’i geçmek için en büyük basamağa bakalım. 1 ile 8 yer değiştirince 87 103 olur. 1 ile 7 değişseydi 71 803 olurdu. Bu da 72 098’den küçüktür."
 ],
 "P070-M06": [
  "En üst ve en alt köşeyi dikey bir çizgiyle birleştir. Soldaki üçgen 4 × 1 ÷ 2 = 2 birimkaredir. Sağdaki bir sütunda iki tam ve iki yarım kare, yani 3 kare var. En sağdaki üçgen 2 × 2 ÷ 2 = 2 kare. Toplam 2 + 3 + 2 = 7 birimkare."
 ],
 "P070-M07": [
  "Pazartesi 240 ÷ 12 × 5 = 100 kg, salı 240 ÷ 10 × 3 = 72 kg, çarşamba 240 ÷ 8 = 30 kg satılmış.",
  "Toplam 100 + 72 + 30 = 202 kg satılır. Geriye 240 − 202 = 38 kg kalır."
 ],
 "P070-M08": [
  "20.45’ten 20.53’e 8 dakika geçer. 21.00’e kadar 15 dakika vardır. Buna 2 ve 27 dakika eklersek 17 ve 42’yi buluruz. Goller 8, 17 ve 42. dakikalarda atılmış. 28 aralarında yok."
 ],
 "P070-M09": [
  "Paydalar aynı olduğu için her parça aynı büyüklükte. Payları küçükten büyüğe dizelim. 4, 6, 9 ve 13. Bunların sütunları IV, II, I ve III olur."
 ],
 "P070-M10": [
  "Bölümün ilk rakamı 2. İlk çıkarılan sayı 26 olduğuna göre bölen 26 ÷ 2 = 13’tür. Bölüneni bulmak için bölenle bölümü çarpıp kalanı ekleriz. 13 × 26 = 338 ve 338 + 8 = 346."
 ],
 "P070-F01": [
  "Kemikleri birleştiren yer eklem, dik durmaya yardımcı olan yapı omurga, kalbi ve akciğerleri koruyan bölüm göğüs kafesidir. Beyni koruyan kafatası anlatılmamış."
 ],
 "P070-F03": [
  "Yerden bir şey alırken dizleri bükmek belimize binen yükü azaltır. D seçeneği dizleri bükmeden belden eğilmeyi önerdiği için sağlığımızı koruyan kurallar arasına giremez."
 ],
 "P070-F04": [
  "Korktuğumuzda kalbimiz hızlanabilir. Koşarken kaslarımız daha fazla oksijene ihtiyaç duyar, nefesimiz de hızlanır. Uyuyakalan Ceren ise dinleniyor. I ve II’yi seçeriz."
 ],
 "P070-F05": [
  "İpucu “kalp tarafından pompalanır” sözü. Kalp kanı pompalar. Kan da oksijeni ve besinleri vücudun farklı yerlerine taşır."
 ],
 "P070-F06": [
  "Kuvvetin şekli değiştirdiği örneği arıyoruz. Portakalı sıktığımızda biçimi değişir. Topa vurmak, arabayı durdurmak ve pervaneyi döndürmek ise hareketle ilgili örneklerdir."
 ],
 "P070-F07": [
  "Resimde mıknatısa tutunan çiviler var. Demir çiviler mıknatıs tarafından çekilir. Nikel ve kobalt da mıknatısın çekebildiği metallerdendir."
 ],
 "P070-F08": [
  "Gazlar bulundukları kabın şeklini alır. Soluduğumuz oksijen bir gazdır. Balonun zamanla küçülmesi de gazın çok küçük açıklıklardan kaçabilmesine örnektir. Üç ifade de doğru."
 ],
 "P070-F09": [
  "Önce çivi satırına bakalım. Demir çivi suda batar ve suyu içine çekmez. Bu iki işaret yalnız A’da doğru yerde. Tahta parçası suyu emebilir, plastik oyuncak ise suyu emmez."
 ],
 "P070-F10": [
  "İki lambanın da ışık verebilmesi için elektrik enerjisi gerekir. Aynı süre dayanmaları ya da eşit miktarda elektrik tüketmeleri gerekmez."
 ],
 "P070-S02": [
  "Mehmet insanların farklı fikirleri olmasını doğal karşılıyor. A seçeneği farklı düşünmeyi hoş bulmuyor. Bu söz Mehmet’in düşüncesinin tam tersidir."
 ],
 "P070-S03": [
  "İki oyuncunun altışar küçük kuyusu var. Taşlar bu kuyulara dağıtılıyor ve büyük kuyularda toplanıyor. Bunlar mangala oyununun özellikleridir."
 ],
 "P070-S04": [
  "İki ipucu var. Birinci Dünya Savaşı bitmiş ve ardından işgaller başlamış. Osmanlı Devleti’nin imzaladığı bu ateşkesin adı Mondros Ateşkes Antlaşması’dır."
 ],
 "P070-S05": [
  "Ali Saip Bey Urfa’da, Şahin Bey Antep’te, Sütçü İmam Maraş’ta direnişle tanınır. Bu şehirler Güney Cephesi ile ilgilidir. Kâzım Karabekir’in mücadele ettiği Doğu Cephesi farklıdır."
 ],
 "P070-S06": [
  "“22 gün 22 gece” ipucunu arayalım. Sakarya Meydan Savaşı bu kadar sürmüştür. Ordumuz bu savaşta düşmanın ilerleyişini durdurmuştur."
 ],
 "P070-S07": [
  "Eskiden telefon etmek için sıra bekleniyordu. Şimdi insanlar cep telefonlarıyla kolayca haberleşiyor. Metin insanların yalnızlaşıp yalnızlaşmadığını anlatmıyor."
 ],
 "P070-S08": [
  "Bilinçli tüketici ihtiyacını düşünür, tarihleri kontrol eder ve fişini alır. Toplu taşımadan uzak durmak tüketici olmanın bir kuralı değildir."
 ],
 "P070-S09": [
  "Metin ulaşımı tanımlıyor, uçak ve tren kullanımının arttığını, deniz yolunun da geliştirilmesi gerektiğini anlatıyor. Kara yolunun önemsiz olduğunu söylemiyor."
 ],
 "P070-S10": [
  "23 Nisan 1920’de Türkiye Büyük Millet Meclisi açıldı. Böylece milletin seçtiği temsilciler ülke için karar almak üzere bir araya geldi. Bu günü Ulusal Egemenlik ve Çocuk Bayramı olarak kutluyoruz."
 ],
 "P070-D01": [
  "Allah adının yazılışını arayalım. A’da besmelenin içinde, B’de ilk satırda, D’de en başta bulunur. C’de bu ad geçmez."
 ],
 "P070-D02": [
  "İlk bölümden sonra Allah’ı uyuklama ve uykunun tutmadığını anlatan 4. satır gelir. Doğru sıra 1-4-3-2-5 olduğundan 2 ile 4 yer değiştirir."
 ],
 "P070-D03": [
  "Sağ alttaki “ve ileyke nes‘â ve nahfid” ikinci Kunut duasındandır. Diğer üç kutu Ayetel Kürsi’ye ait olduğu için yalnız sağ alt kutu boş kalır."
 ],
 "P070-D04": [
  "“Elem yec‘al keydehüm fî tadlîl” Fil suresinin ikinci ayetidir. Diğer üç ayet Kadir suresinde geçer."
 ],
 "P070-D05": [
  "Tahiyyat duasında kendimize ve Allah’ın iyi kullarına selam dileriz. Sorudaki “ve alâ ibâdillâhis sâlihîn” bu bölümde geçer."
 ],
 "P070-D06": [
  "Sübhaneke duası “Sübhânekellâhümme ve bihamdik” diye başlar. Önce sağdaki kutuya, sonra sol oka gidince gülen yüze ulaşırız."
 ],
 "P070-D07": [
  "Ekranda okunan son ayet Maun suresinin dördüncü ayetidir. “Ellezîne hüm an salâtihim sâhûn” diye başlayan beşinci ayet henüz okunmamıştır."
 ],
 "P070-D08": [
  "İkinci Kunut duasında “ve nescüd” sözünden sonra “ve ileyke nes‘â” gelir. “Nercû rahmetek” ise “ve nahfid”den sonra okunur. 3 ile 5 yer değiştirir."
 ],
 "P070-D09": [
  "İnşirah suresinde “Ve refa‘nâ leke zikrek” ayetinden hemen sonra “Fe inne meal usri yüsrâ” gelir. Bunlar tablodaki 2 ve 3’tür."
 ],
 "P070-D10": [
  "İnsanların bölük bölük dine girmesi ve bağışlanma dilemek Nasr suresinde anlatılır. Ortadaki iki ifade Nas suresindendir. Sıra Nasr, Nas, Nas, Nasr olur."
 ],
 "P070-D11": [
  "Tahiyyat duasında Peygamberimize selam verdikten sonra Allah’ın rahmetini ve bereketini dileriz. “Eyyühen nebiyyü” sözünü “ve rahmetullâhi ve berekâtüh” izler."
 ],
 "P070-D12": [
  "“Zâlikel kitâbü lâ raybe fîh” Bakara suresinde geçer. Diğer ifadeler Kureyş suresinin ilk üç ayetidir."
 ],
 "P070-D13": [
  "“İnne şânieke hüvel ebter” Kevser suresinin son ayetidir. Tabloda ise İhlas, Kureyş ve Nasr sureleri var."
 ],
 "P070-D14": [
  "Şemada ahiret günü, kader, hayır ve şer ile ölümden sonraki dirilişe ait ifadeler var. Bunlar Amentü’de sayılan inanç esaslarıyla ilgilidir."
 ],
 "P070-D15": [
  "“İlâhin nâs” Nas suresinin üçüncü ayetidir. Ardından “Min şerril vesvâsil hannâs” diye başlayan dördüncü ayet gelir."
 ],
 "P070-D16": [
  "Felak suresi 5. satırla başlar. Ardından yaratılanların, karanlığın, düğümlere üfleyenlerin ve kıskananın kötülüğünden Allah’a sığınılır. Sıra 5-1-2-4-3 olur."
 ],
 "P070-D17": [
  "Fil suresinin 2, 3 ve 4. ayetleri sırasıyla “Elem yec‘al”, “Ve ersele” ve “Termîhim” diye başlar. “Fecealehüm” ise 5. ayetin başıdır."
 ],
 "P070-D18": [
  "“Sürurun merfûa” ifadesinde ilk kelimenin sonundaki tenvinden sonra mim harfi gelir. Bu yüzden iki kelime birleştirilerek genizden sesle okunur."
 ],
 "P070-D19": [
  "“Mâ ağnâ anhü” malıyla, “seyaslâ nâran” alevli ateşle, “vemraetühû” odun taşıyan eşiyle ilgili ifadeye bağlanır. Eşler silindir-ay, gülen yüz-küp ve bulut-kalptir."
 ],
 "P070-D20": [
  "Yerin ağırlıklarını dışarı çıkarmasını anlatan ayet Zilzal suresindendir. Diğer seçenekler Alak suresinin 2, 3 ve 4. ayetleridir."
 ],
 "P070-D21": [
  "A’da “beledil emîn”, B’de “ahsen-i takvîm”, C’de “esfele sâfilîn” okunur. D’de bu üç ifadeden hiçbiri yoktur."
 ],
 "P070-D22": [
  "Fatiha suresinde Allah’a hamd eder, ardından bizi doğru yola iletmesini dileriz."
 ],
 "P070-D23": [
  "Kâbe’ye saldıran fil ordusunun üzerine sürüler hâlinde kuşlar gönderilmesi Fil suresinde anlatılır."
 ],
 "P070-D24": [
  "Besmele “Allah’ın adıyla” anlamını taşır. Yemeğe başlarken unutursak hatırladığımızda besmele çekeriz."
 ],
 "P070-D25": [
  "“Sizin dininiz size, benim dinim bana” sözü Kâfirun suresinin son ayetidir."
 ],
 "P070-D26": [
  "A’da “Âmennâ billâhi”, B’de “lâ raybe fîh”, D’de “alâ hüden min rabbihim” geçer. C’de meleklerin ve Ruh’un inişi anlatılır."
 ],
 "P070-D27": [
  "Yalnız Allah’a ibadet edip yalnız ondan yardım dilediğimizi söyleyen ayet Fatiha suresindedir. Diğer üç anlam Ayetel Kürsi’de yer alır."
 ],
 "P070-D28": [
  "Dünya ve ahirette iyilik isteyip ateşten korunmayı dilediğimiz dua Rabbenâ Âtinâ’dır. Bu dua Bakara suresinin 201. ayetinde geçer."
 ],
 "P070-D29": [
  "İnsanların Rabbine sığınarak başlayan sure Nas’tır. Düğümlere üfleyenlerin kötülüğünden Allah’a sığınma ise Felak suresinde geçer."
 ],
 "P070-D30": [
  "Ayette Allah’a kulluk etmek, namaz kılmak ve zekât vermek anlatılır. “Cehennem ateşinde” anlamındaki “fî nâri cehenneme” ifadesi bu ayette yoktur."
 ],
 "P070-D31": [
  "Maun suresinin ikinci ayetinde yetimi itip kakandan söz edilir. Üçüncü ayet aynı kişinin yoksulu doyurmaya teşvik etmediğini anlatır."
 ],
 "P070-D32": [
  "Kelime-i Tevhid “Lâ ilâhe illallah, Muhammedün resûlullah” şeklinde söylenir. “Eşhedü” ile başlayan ifade Kelime-i Şehadet’tir."
 ],
 "P070-D33": [
  "Ayette iman etmek, iyi davranışlarda bulunmak ve Allah’a gönülden bağlanmak sayılıyor. Bütün malı sadaka vermek şartı geçmiyor."
 ],
 "P070-D34": [
  "Mal biriktirip saymak ve insanları çekiştirmek Hümeze suresinde anlatılır. Diğer seçenekler Kevser suresinin üç ayetinin anlamıdır."
 ],
 "P070-D35": [
  "Fatiha suresinde yalnız Allah’a kulluk ettiğimizi ve yalnız ondan yardım istediğimizi söyleriz. Altı çizili iki ifade bu ayetin anlamıyla örtüşür."
 ],
 "P070-D36": [
  "Kur’an’da 114 sure vardır. Sureler ayetlerden oluşur. Yaklaşık yirmi sayfalık bölümlere cüz denir. Bu üç boşluğa durak sözcüğü gelmez."
 ],
 "P070-D37": [
  "Felak suresinde bastıran karanlığın ve kıskanç kişinin kötülüğünden Allah’a sığınırız."
 ],
 "P070-D38": [
  "Allah’ın yardımı ve fetihten söz eden sure Nasr’dır. İlk ayeti “İzâ câe nasrullâhi vel feth” diye okunur."
 ],
 "P070-D39": [
  "Kureyş’in güvenliği Kureyş suresinin konusudur. İhlas suresi Allah’ın bir olduğunu ve hiçbir şeye muhtaç olmadığını anlatır."
 ],
 "P070-D40": [
  "Arapça sağdan sola okunur. C’de satırın en solundaki “بِالنَّاصِيَةِ” kelimesi ayet sonunda durunca “bin nâsiyeh” diye okunur."
 ],
 "P061-T01": [
  "Öfkelenip kendine zarar veren Gökçe B’ye, daha dikkatli olan Kürşat A’ya, zor günler için para ayıran Seçil Hanım D’ye uyar. Küçük birikimlerin büyümesini anlatan C açıkta kalır."
 ],
 "P061-T02": [
  "Dil kursu 18.00’de biter. İbrahim 18.30’daki Zindan Adası’na gidebilir. Film 20.04’te bittiği için 12 dakikalık yoldan sonra 20.16’da evde olur."
 ],
 "P061-T03": [
  "Abide ve anıt, lisan ve dil, vazife ve görev, öğretmen ve muallim eş anlamlıdır. Üstte ilk iki, altta son iki kutuyu boyarız."
 ],
 "P061-T04": [
  "Ersin Bey’de unvan büyük harfle başlar ve Kahramanmaraş’tan yazımı doğrudur. Diğer cümlelerde 10 Kasım, bu sene de ve her şey yazılmalıdır."
 ],
 "P061-T05": [
  "Ordu tekil biçimiyle bile bir grup askeri anlatır. Ordular sözcüğünde bu topluluk adına -lar çoğul eki gelmiştir."
 ],
 "P061-T06": [
  "Yazar, tatlı dilli birini saatlerce zevkle dinleyebileceğimizi söylüyor. Ana düşünce, tatlı dilli kişilerin kendilerini dinletmesidir."
 ],
 "P061-T07": [
  "Güneşin sevecen bir yüzü olamaz. Yazar güneşe insana özgü bir özellik vererek hayal gücünden yararlanmış."
 ],
 "P061-T08": [
  "Tatlı dil hediyeye benzetildiği için B yoluna gireriz. En yüksek sözü dağları karşılaştırır. K yolunu izleyince bebeğe ulaşırız."
 ],
 "P061-T09": [
  "Ağızda acı duymak M, tatile gidemeyeceği için üzülmek K, odanın sıcaklığının artması L ile anlatılır. Sıra M, K, L olur."
 ],
 "P061-T10": [
  "Bağlaç olan de’den hemen sonra virgül konmaz. Cümleyi “Köy biberinden de iki kilo verebilir misin?” biçiminde yazarız."
 ],
 "P061-T11": [
  "Gülden Hanım saçını düzleştirmeye vakit ayırmak istemiyor. Üçüncü ürünün etiketinde yıkama ve kurutmanın yeterli olduğu yazıyor."
 ],
 "P061-T12": [
  "Çabanın amacı yarışmada dereceye girmektir. Diğer üç cümlede ise bir olayın hangi nedenle gerçekleştiği anlatılır."
 ],
 "P061-T13": [
  "Gönülde açılan yara, insanın yaşadığı üzüntüdür. Burada onarmak sözü üzüntüyü gidermek anlamında kullanılmıştır."
 ],
 "P061-T14": [
  "İğnenin gözü ve anahtar gözü birer deliktir. Diğer iki örnekte göz, görme organı ve oda anlamlarında kullanılmıştır. Toplam üç anlam vardır."
 ],
 "P061-T15": [
  "Parça çevreyi kirleten etkenleri ve sonuçlarını anlatıyor. Geri dönüşüm ve yenilenebilir enerji gibi çözümler de sunuyor. A seçeneği iki bölümü de kapsar."
 ],
 "P061-S01": [
  "Mustafa Kemal’in 19 Mayıs 1919’da Samsun’a çıkışı Millî Mücadele’nin başlangıcı kabul edilir. Erzurum ve Sivas kongreleri daha sonra yapıldı."
 ],
 "P061-S02": [
  "Şelale, akarsuyun yüksek bir yerden dökülmesiyle oluşur. Baraj, köprü ve tren yolu ise insanlar tarafından yapılır."
 ],
 "P061-S03": [
  "Aspendos Tiyatrosu Antalya’nın Serik ilçesindedir. Diğer üç tarihî yer Tarsus’tadır."
 ],
 "P061-S04": [
  "Kuzey, doğu ve batı ana yöndür. Güneybatı ile kuzeydoğu ara yön olduğundan listede üç ana yön vardır."
 ],
 "P061-S05": [
  "Sel, erozyon ve heyelan doğadaki süreçlerle oluşabilir. Trafik kazası ise ulaşım sırasında meydana gelen bir kazadır."
 ],
 "P061-S06": [
  "Gökalp telefonu yalnızca gerektiği kadar kullanıyor. Teknolojik araçları kullanırken zamanı iyi yönetmek bilinçli davranmaktır."
 ],
 "P061-S08": [
  "1919’da Samsun’a çıkış, 1920’de Meclisin açılışı gelir. 1923’te ise önce temmuzda Lozan imzalanır, sonra ekimde Cumhuriyet ilan edilir. Sıra II, I, IV, III olur."
 ],
 "P061-S09": [
  "Daha önce bulunmayan bir ürün ortaya çıkarmaya icat denir. Tanımdaki “yeni ürünler” ifadesi bu kavramı gösteriyor."
 ],
 "P061-S10": [
  "Polis güvenlik alanında görev yapar. Eğitim alanıyla eşleştirilebilecek mesleğe öğretmenlik örnek verilebilir."
 ],
 "P061-D01": [
  "İyiliğin karşılığı sevaptır. Sağ alttaki sevabın sol üste gelmesi için iki çeyrek tur gerekir. Böylece haram, helal ve günah da doğru açıklamalarla eşleşir."
 ],
 "P061-D02": [
  "Ayette Allah’tan bağışlanma dilemek isteniyor. Estağfirullah sözü “Allah’tan bağışlanma dilerim” anlamına gelir."
 ],
 "P061-D03": [
  "Namaza başlarken ilk tekbirden sonra Sübhaneke duası okunur. Bu duada Allah’ın yüceliği dile getirilir."
 ],
 "P061-D04": [
  "Bir ay boyunca oruç tutulması emredilen ay ramazandır. Ramazan ayı sona erince Ramazan Bayramı kutlanır."
 ],
 "P061-D05": [
  "Kadere ve ahirete inanmak iman esaslarındandır. Bu nedenle sağ üst ve sol alt kutu boyanır. Namaz ve oruç ise ibadettir."
 ],
 "P061-D06": [
  "Ölümden sonra sürecek hayata inanmak ahirete imandır. Kitaplara iman, Allah’ın gönderdiği ilahi kitapların doğruluğuna inanmaktır."
 ],
 "P061-D07": [
  "İslam inancına göre ilk peygamber Hz. Âdem, son peygamber Hz. Muhammed’dir. Aranan ikili bu sırayla D seçeneğinde yer alır."
 ],
 "P061-D08": [
  "Başkalarının haklarını gözetmek, güven vermek ve hayvanları korumak güzel ahlakı günlük yaşamda gösteren davranışlardır."
 ],
 "P061-D09": [
  "Hz. Muhammed ilk vahyi kırk yaşında aldı. Fatma bu yaşı yirmi beş olarak söylediği için yanılmıştır."
 ],
 "P061-D10": [
  "Hz. Peygamber daha önce kendisine kötülük yapan insanları cezalandırmadan serbest bırakıyor. Onları bağışlaması merhametini gösterir."
 ],
 "P061-I01": [
  "“Raise your hand” elini kaldır demektir. Resimde ise iki el birbirine vuruluyor. Alkışlamak için “clap your hands” denir."
 ],
 "P061-I02": [
  "31 ile 24’ün toplamı 55’tir. İngilizcede 50 “fifty”, 5 “five” olarak söylenir. Birlikte “fifty-five” olur."
 ],
 "P061-I03": [
  "China, France, Spain ve Russia ülke adlarıdır. Italian, German ve Turkish milliyet veya dil bildirir. Üçü de ülke adı değildir."
 ],
 "P061-I04": [
  "Jane bisiklete biniyor. “Ride a bike” bisiklete binmek demektir. “I can ride a bike” cümlesiyle bunu yapabildiğini anlatır."
 ],
 "P061-I05": [
  "Serpil’in satırında yüzme için onay işareti, uçurtma için çarpı var. Serpil yüzmeyi seviyor ama uçurtma uçurmayı sevmiyor."
 ],
 "P061-I06": [
  "“Cut the paper” kâğıdı kesmek demektir. Alper’in görselinde ise bir mikroskop var. Diğer çocukların yaptıkları söyledikleriyle uyumludur."
 ],
 "P061-I07": [
  "“Eight o’clock” saat sekiz demektir. Tam saat olduğu için yelkovan 12’yi, akrep 8’i göstermelidir."
 ],
 "P061-I08": [
  "Öğrencileri olan kişi öğretmen, hastanede çalışan doktor, uçak kullanan pilot, hayvanları tedavi eden veterinerdir. İngilizce sıralama teacher, doctor, pilot, vet olur."
 ],
 "P061-I09": [
  "Yağmurluk, şemsiye ve çizmeler yağmurlu havayı gösteriyor. “Rainy” yağmurlu demektir. Bu sözcük sonbahar anlamındaki “autumn” ile birlikte C’de yer alıyor."
 ],
 "P061-M01": [
  "Her sayı kendinden öncekinin dört katıdır. Eksik sayılar 12 × 4 = 48 ve 192 × 4 = 768 olur. Toplamları 48 + 768 = 816’dır."
 ],
 "P061-M02": [
  "325’in birler basamağında 5 var. En yakın onluğa yuvarlarken bir üst onluğa çıkarız. Sonuç 330 olur."
 ],
 "P061-M03": [
  "125 746 sayısında on binler basamağındaki rakam 2, yüzler basamağındaki rakam 7’dir. Sayı değerleri toplamı 2 + 7 = 9 olur."
 ],
 "P061-M04": [
  "Çıkan ile farkın toplamı eksilene eşittir. Üç sayıyı topladığımızda eksilenin iki katını buluruz. Eksilen 438 ÷ 2 = 219’dur."
 ],
 "P061-M05": [
  "Bölen 15 olduğu için en büyük kalan 14’tür. Bölüneni bulmak için 15 ile 18’i çarpıp kalanı ekleriz. 270 + 14 = 284 olur."
 ],
 "P061-M06": [
  "Ezgi’nin 4 lirası olduğunu düşünelim. İlk harcamadan sonra 2 lirası, ikinci harcamadan sonra 1 lirası kalır. Bu, başlangıçtaki paranın dörtte biridir."
 ],
 "P061-M07": [
  "Üç bütün, sekizer parçadan 24 parça eder. Son dairenin de üç parçası boyalıdır. Toplam 27 tane sekizde bir, yani 27/8 olur."
 ],
 "P061-M08": [
  "136’yı binle çarparken sağına üç sıfır yazarız. Sonuç 136 000 olur. A seçeneğinde bir sıfır eksiktir."
 ],
 "P061-M09": [
  "Yedi yüz bin 700 000, otuz 30 olarak yazılır. İkisini toplayınca 700 030 elde ederiz."
 ],
 "P061-M10": [
  "Dikdörtgende karşılıklı kenarlar eşittir. KL ile ML ise L köşesinde birleşen komşu kenarlardır. Bu kenarların uzunlukları her zaman eşit olmaz."
 ],
 "P061-M11": [
  "Saat 07.00’de geniş, 18.00’de doğru, 21.00’de dik açı oluşur. Saat 10.00’da iki saat çizgisi arasında 60 derecelik dar açı vardır. Bu açı programda yoktur."
 ],
 "P061-M12": [
  "Bir günün çeyreği 24 ÷ 4 = 6 saattir. İkinci araç saatte 75 − 60 = 15 km fazla yol alır. Otuz günde fark 15 × 6 × 30 = 2700 km olur."
 ],
 "P061-M13": [
  "Her tavşanın 4 ayağı olduğundan 144 ÷ 4 = 36 tavşan vardır. Kalan 55 − 36 = 19 tavukta 38 ayak bulunur. Toplam 144 + 38 = 182 ayaktır."
 ],
 "P061-M14": [
  "Onlar basamağını 3 azaltmak sayıyı 30 küçültür. On binler basamağını 1 artırmak sayıyı 10 000 büyütür. Aradaki fark 10 000 − 30 = 9970 olur."
 ],
 "P061-M15": [
  "Martta 15, nisanda 25 kitap okunmuş. Mayıs için en küçük değer 16, en büyük değer 24’tür. İkisini toplayınca 40 buluruz."
 ],
 "P061-F01": [
  "Magmanın soğuyup katılaşmasıyla kayaçlar oluşur. Kayaçlar kara tabakasını oluşturur. Boşluklar dolduğunda “taşların” sözcüğü dışarıda kalır."
 ],
 "P061-F02": [
  "Meşale, mum, ateş ve gaz lambası eski aydınlatma araçlarıdır. Numaraları 1, 4, 5 ve 6’dır. Diğer dört araç elektrikle çalışır."
 ],
 "P061-F03": [
  "Demir çivi sudan daha yoğun olduğu için dibe çöker. Hava dolu balon, tahta parçası ve su almayan gemi su üstünde kalabilir."
 ],
 "P061-F04": [
  "Fosiller eski canlıların iz ve kalıntılarıdır. Oluşmaları binlerce yıl sürebilir. Fosilleri paleontologlar inceler. Deniz diplerinde de fosil bulunabilir. Doğru, doğru, yanlış, yanlış yolları HAVA’yı verir."
 ],
 "P061-F05": [
  "Dünya’nın Güneş çevresindeki hareketine dolanma denir. Dünya bu yolculuğun bir turunu bir yılda tamamlar."
 ],
 "P061-F07": [
  "Tahta suda yüzer, pamuk suyu emer ve demir çivi mıknatısa çekilir. Bu yüzden üçgen tahta, daire pamuk, kare demir çividir."
 ],
 "P061-F08": [
  "Ekmekteki karbonhidrat enerji sağlar. Yağlar soğuğa ve darbelere karşı korur. Et ve balıktaki proteinler büyüme ve onarıma yardımcı olur. İlk iki çizgi çapraz, son çizgi düz gider."
 ],
 "P061-F09": [
  "Etin yanında salata, çorba ve ayran olduğunda menüde sebze ve süt ürünü de bulunur. Bu seçenek öğüne çeşitlilik katar."
 ],
 "P061-F10": [
  "Hamza bağımlılığa, Pınar sağlık sorunlarına ve para kaybına dikkat çekiyor. Taha dumandan etkilenenleri göz ardı ediyor. Seçil’in önerdiği sert dil de uygun değildir."
 ],
 "P061-F12": [
  "Kek kokusunun kapıya kadar ulaşması, kokuyu taşıyan gazların havada yayıldığını gösterir. Bu olayda gazı sıkıştırma deneyi yapılmamıştır. Gazlar sıkıştırılabilir."
 ],
 "P061-F13": [
  "Işığın yanlış kullanımı ışık kirliliğine yol açar. Bu durum yıldızları görmeyi zorlaştırır ve bazı hayvanların yönünü şaşırmasına neden olur. Sıra doğru, yanlış, doğrudur."
 ],
 "P061-F14": [
  "Tren raylara dokunmadan ilerleyebiliyor. Bu örnek mıknatısların arada boşluk olsa da kuvvet uygulayabildiğini gösterir."
 ],
 "P061-F15": [
  "Isı alan bir maddenin sıcaklığı genellikle artar. Erime gibi bir hâl değişimi sırasında sabit de kalabilir. Isı almanın sıcaklığı azalttığını söylemek yanlıştır."
 ],
 "P068-M29": [
  "580 ÷ 29 = 20 TL bir paydır. Kazak ve ayakkabı toplam 4 + 7 = 11 pay, yani 220 TL tutar. Marketten sonra 580 − 220 − 160 = 200 TL kalır."
 ],
 "P068-M30": [
  "Bir çubuk 300 cm’dir. 300 ÷ 75 = 4 parça çıkar. 80 dakikada 8 × 12 = 96 çubuk kesilir. Toplam 96 × 4 = 384 parça olur."
 ],
 "P068-S49": [
  "EBA destek noktaları öğrencilerin uzaktan derslere katılmasına yardımcı olur. Böylece eğitim hakkı korunur."
 ],
 "P068-S50": [
  "Açlık, çocukların yaşamlarını sürdürebilmelerini tehlikeye atar. Bu nedenle yaşama hakkıyla ilgilidir."
 ],
 "P068-D58": [
  "Küsleri barıştırmak ve selamlaşmak aradaki kırgınlığı giderir. İki öğüdün ortak amacı arkadaşların arasını düzeltmektir."
 ],
 "P068-D59": [
  "Hz. Muhammed’in soyu Hz. İsmail aracılığıyla Hz. İbrahim’e dayanır. Bu nedenle soruda anlatılan kişi Hz. İbrahim’dir."
 ],
 "P068-D60": [
  "Mevlit doğum anlamına gelir. Peygamberimizin doğumunu andığımız geceye Mevlit Kandili denir."
 ],
 "P068-D61": [
  "Taharet temizlik demektir. Örneğin namaz kılmadan önce bedenimizi, giysimizi ve namaz kılacağımız yeri temiz tutarız."
 ],
 "P068-D62": [
  "Metin Kur’an’ın en başındaki besmeleyi soruyor. Kur’an’ın ilk suresi Fâtiha’dır."
 ],
 "P068-D63": [
  "Sübhaneke duası Allah’ın eksikliklerden uzak olduğunu bildirerek başlar. Ardından Allah’ı över ve adının kutlu olduğunu söyleriz."
 ],
 "P068-D64": [
  "Herkesin kendisine muhtaç olduğu, kendisi hiçbir şeye ihtiyaç duymayan anlamındaki Samed ismi İhlâs suresinde geçer."
 ],
 "P068-D65": [
  "Adam yaratılmışların kötülüğünden Allah’a sığınıyor. Bu dilek Felak suresinin ikinci ayetinde yer alır."
 ],
 "P068-D66": [
  "Salli ve Bârik dualarında Hz. Muhammed ve ailesi için dua ederiz. Böylece Peygamberimize salavat getiririz."
 ],
 "P068-D67": [
  "Mâûn suresinde namazlarını önemsemeyen, gösteriş yapan ve yardımı esirgeyen kişiler eleştirilir."
 ],
 "P068-D68": [
  "Namazı ciddiye almamak Mâûn suresinde geçer. Kureyş suresinde yolculuk, beslenme, güvenlik ve Kâbe’nin Rabbine kulluk anlatılır."
 ],
 "P068-D69": [
  "Kâfirûn suresinin son ayetinde insanların farklı dinlere bağlı olduğu bu sözlerle ifade edilir."
 ],
 "P068-D70": [
  "İkinci Kunut duası yalnız Allah’a kulluk ettiğimizi, onun için namaz kılıp secde ettiğimizi bildirerek başlar."
 ],
 "P068-D71": [
  "Peygamberimizin amcası Ebu Leheb’in yaptıklarını anlatan sureye Tebbet veya Leheb denir."
 ],
 "P068-D72": [
  "Altı çizili kelimenin sonundaki “hâ” sesi elifle uzatılır. Ardından hemze veya harekesiz harf gelmediği için medd-i tabii yapılır."
 ],
 "P068-D73": [
  "“Minel ûlâ” B’de, “feterzâ” C’de, “yetîmen” D’de geçer. İlk satırda bu üç ifadeden hiçbiri yoktur."
 ],
 "P068-D74": [
  "İnşirah suresinin dördüncü ayeti “zikrake” sözüyle biter. Ayet sonunda durulduğunda son hareke okunmaz ve “zikrak” denir."
 ],
 "P068-D75": [
  "İkinci satırda namaz kılmayı ve kurban kesmeyi öğütleyen Kevser suresinin ikinci ayeti var. Diğerleri Felak suresindendir."
 ],
 "P068-D76": [
  "Fâtiha’da hamdin ardından “Errahmânirrahîm” gelir. “İyyâke na’büdü” ise “Mâliki yevmiddîn”den sonra okunur. 2 ve 4 yer değiştirmelidir."
 ],
 "P068-D77": [
  "“Mâ halak” ifadesi Felak suresinin ikinci ayetinde geçer. Bu ayette yaratılmışların kötülüğünden Allah’a sığınırız."
 ],
 "P068-D78": [
  "Allah’a inandığımızı ve ona tövbe ettiğimizi bildiren “ve nü’minü bike ve netûbü ileyk” birinci Kunut duasındandır."
 ],
 "P068-D79": [
  "Tahiyyat duasında önce “ves-salavâtü vet-tayyibât” okunur. Soruda verilen bölüm Peygamberimize selamın ardından gelir."
 ],
 "P068-D80": [
  "Sübhaneke “Sübhânekellâhümme ve bihamdik” ile başlar. “Ve teâlâ ceddük” üçüncü sıradadır. Bu nedenle 1 ve 3 yer değiştirir."
 ]
})
