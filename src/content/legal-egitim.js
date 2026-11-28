const tr = {
  netliqPrivacy: {
    eyebrow: 'Netliq',
    title: 'Gizlilik Politikası',
    updated: 'Son güncelleme: 28 Kasım 2026',
    intro: 'Netliq, YKS, LGS ve KPSS’ye hazırlananlar için bir deneme takip ve sınav koçu uygulamasıdır. Kerem Üstüner tarafından Üstüner Software adıyla geliştirilir (Ankara, Türkiye). Bu metin; Netliq’in Android uygulaması ve [ustunersoftware.com.tr/netliq](https://ustunersoftware.com.tr/netliq/) adresindeki web sürümü için geçerlidir ve hangi bilgilerin neden kullanıldığını, nerede saklandığını ve nasıl silebileceğinizi anlatır.',
    sections: [
      { h: 'Kısaca', blocks: [
        { ul: [
          'Netliq’i hesap açmadan kullanabilirsiniz. Bu durumda denemeleriniz yalnızca cihazınızda kalır, bize hiçbir bilgi gelmez.',
          'Üstüner Hesabı ile giriş yaparsanız denemeleriniz, cihazlarınız arasında eşitlenmek için sunucumuzda saklanır.',
          'Reklam, analiz ya da takip aracı kullanmıyoruz. Verilerinizi satmıyoruz, reklam veya profil çıkarma için kullanmıyoruz.',
          'Verilerinizi istediğiniz an uygulamanın içinden silebilirsiniz.',
        ] },
      ] },
      { h: '1. Hesapsız kullanım', blocks: [
        'Seçtiğiniz sınav, girdiğiniz denemeler (deneme adı, tarihi, derslere göre doğru, yanlış ve boş sayıları, hesaplanan netler) ve hedef netleriniz yalnızca cihazınızda saklanır: Android uygulamasında uygulamanın kendi depolama alanında, web sürümünde tarayıcınızın yerel depolamasında. Bu bilgiler hiçbir sunucuya gönderilmez. Uygulamayı kaldırdığınızda ya da tarayıcı verilerini temizlediğinizde silinir.',
      ] },
      { h: '2. Üstüner Hesabı ile eşitleme (isteğe bağlı)', blocks: [
        'Denemelerinizi telefonda, tablette ve web’de birlikte görmek için Üstüner Hesabı ile giriş yapabilirsiniz. Üstüner Hesabı; HÜMA, Defteria ve Dersliq ile ortak kullanılan hesaptır. Giriş yaptığınızda işlenen bilgiler:',
        { table: { head: ['Bilgi', 'Neden', 'Nerede'], rows: [
          ['E-posta adresi, ad soyad, hesap kimliği, şifre', 'Giriş yapmak ve hesabınızı korumak. Şifreniz bizim tarafımızda saklanmaz; Google Firebase Authentication tarafından güvenli biçimde tutulur.', 'Google Firebase'],
          ['Sınav seçiminiz, denemeleriniz, hedef netleriniz', 'Cihazlarınız arasında eşitlemek ve yedeklemek', 'Netliq sunucusu (Cloudflare)'],
          ['Son değişiklik zamanları ve eşitleme sırası', 'Hangi kaydın daha yeni olduğunu bilmek', 'Netliq sunucusu (Cloudflare)'],
        ] } },
        'Ad, soyad, okul, sınıf, telefon numarası ya da konum gibi bilgileri Netliq istemez. Deneme adına kendi isteğinizle yazdıklarınız dışında kişisel bilgi girmenize gerek yoktur.',
      ] },
      { h: '3. Bilgileri nasıl kullanırız', blocks: [
        { ul: [
          'Netinizi hesaplamak, gelişiminizi ve zayıf derslerinizi göstermek, hedefinize ne kadar kaldığını hesaplamak. Bu hesaplar cihazınızda yapılır.',
          'Giriş yaptıysanız kayıtlarınızı cihazlarınız arasında eşitlemek.',
          'Hizmetin güvenliğini sağlamak ve kötüye kullanımı önlemek.',
        ] },
        'Verilerinizi yapay zekâ modeli eğitmek için kullanmayız. Netliq’in şu anki sürümünde yapay zekâ özelliği yoktur. İleride yapay zekâ koç gibi bir özellik eklenirse hangi verinin nereye gönderildiğini bu sayfada açıkça yazar ve özelliği isteğe bağlı tutarız.',
      ] },
      { h: '4. Hizmet sağlayıcılar ve yurt dışına aktarım', blocks: [
        { ul: [
          '**Google Firebase Authentication:** Üstüner Hesabı girişi ve şifre güvenliği',
          '**Cloudflare:** Netliq sunucusu, veritabanı (D1) ve web sitesinin barındırılması',
        ] },
        'Bu sağlayıcılar verileri yalnızca Netliq’in çalışması için işler. Sunucuları Türkiye dışında olabilir; bu nedenle verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu’na (KVKK) uygun şekilde yurt dışına aktarılabilir. Cloudflare, hizmetin güvenliği için bağlantı sırasında IP adresinizi kısa süreliğine işleyebilir. Verilerinizi bunların dışında kimseyle paylaşmayız; yalnızca yasal bir zorunluluk olduğunda yetkili kamu kurumlarına verebiliriz.',
      ] },
      { h: '5. Uygulama izinleri', blocks: [
        'Netliq Android uygulaması yalnızca **internet** iznini kullanır; bu izin de sadece giriş yaptığınızda eşitleme için gereklidir. Kamera, mikrofon, konum, rehber ya da dosya izni istemez.',
      ] },
      { h: '6. Güvenlik', blocks: [
        'Uygulama ile sunucu arasındaki bütün bağlantılar şifrelidir (HTTPS). Sunucu, her isteği Üstüner Hesabı oturum anahtarınızla doğrular; her hesap yalnızca kendi kayıtlarına erişebilir. Veriler sunucuda uçtan uca şifreli değildir; bu verilere yalnızca hizmeti işletmek, bir hatayı gidermek ya da yasal bir zorunluluğu yerine getirmek için gerektiği kadar erişilir.',
      ] },
      { h: '7. Saklama süresi', blocks: [
        'Eşitlenen kayıtlar, siz silene kadar ya da hesabınız açık olduğu sürece saklanır. Uygulamada bir denemeyi sildiğinizde içeriği sunucudan da silinir; diğer cihazlarınızdan da silinebilmesi için yalnızca kaydın kimliği ve silinme zamanı kalır. Verilerinizi ya da hesabınızı sildiğinizde bunlar da kalmaz.',
      ] },
      { h: '8. Verilerinizi ve hesabınızı silme', blocks: [
        'Netliq’te üstteki sınav adına dokunun, **Üstüner Hesabı** → **Verileri ve hesabı silme** bölümünden seçin:',
        { ul: [
          '**Netliq verilerimi sil:** denemeleriniz, hedefleriniz ve sınav seçiminiz sunucudan ve o cihazdan hemen silinir. Üstüner Hesabınız kalır.',
          '**Üstüner Hesabımı sil:** Netliq, Dersliq ve Defteria verilerinizle birlikte hesabınız kalıcı olarak silinir. Hesabınız HÜMA’da da kullanılıyorsa hesabın kendisini HÜMA’dan kapatmanız gerekir.',
        ] },
        'Uygulamaya giremiyorsanız [hesap silme sayfasındaki](/hesap-silme/netliq) adımları izleyin.',
      ] },
      { h: '9. Çocuklar', blocks: [
        'Netliq, 13 yaş ve üzerindeki öğrenciler ve sınava hazırlanan yetişkinler içindir. 13 yaşından küçük çocukların Üstüner Hesabı açmaması gerekir; bu yaştaki çocuklardan bilerek kişisel veri toplamayız. Böyle bir hesap fark edersek silinir. 18 yaşından küçükseniz hesap açmadan önce velinizle konuşmanızı öneririz.',
      ] },
      { h: '10. Haklarınız', blocks: [
        'KVKK’nın 11. maddesi kapsamında kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, işlenme amacını öğrenme, eksik ya da yanlış verilerin düzeltilmesini, silinmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz. Başvurunuzu {email} adresine gönderebilirsiniz; en geç 30 gün içinde yanıtlarız.',
      ] },
      { h: '11. Değişiklikler', blocks: [
        'Bu politika değişirse güncel hâlini bu sayfada tarihiyle birlikte yayınlarız. Önemli değişiklikleri uygulama içinden de duyururuz.',
      ] },
      { h: 'İletişim', blocks: ['Üstüner Software · Ankara, Türkiye · {email}'] },
    ],
  },
  netliqDeletion: {
    eyebrow: 'Netliq',
    title: 'Hesap ve veri silme',
    updated: 'Netliq verilerinizi ve Üstüner Hesabınızı nasıl silersiniz',
    intro: 'Bu sayfa, Üstüner Software tarafından geliştirilen Netliq uygulamasında sunucuda saklanan verilerinizi ya da Üstüner Hesabınızın tamamını nasıl silebileceğinizi anlatır. Hesap açmadan kullandıysanız sunucuda hiçbir veriniz yoktur; uygulamayı kaldırmanız yeterlidir.',
    sections: [
      { h: 'Uygulamadan silme (hemen)', blocks: [
        { ol: [
          'Netliq’i açın ve ana ekranın üstündeki sınav adına (örneğin “TYT”) dokunun.',
          '**Üstüner Hesabı**’na dokunun.',
          '**Verileri ve hesabı silme** bölümünden birini seçin: **Netliq verilerimi sil** (denemeleriniz ve hedefleriniz silinir, hesabınız kalır) ya da **Üstüner Hesabımı sil** (hesabınız ve Netliq, Dersliq, Defteria verileriniz silinir).',
          '**Kalıcı olarak sil** ile onaylayın. Silme hemen yapılır ve geri alınamaz.',
        ] },
        'Aynı adımlar [ustunersoftware.com.tr/netliq](https://ustunersoftware.com.tr/netliq/) adresindeki web sürümünde de geçerlidir. Hesabınız HÜMA’da da kullanılıyorsa verileriniz silinir; hesabın kendisini HÜMA’dan ya da [HÜMA hesap silme sayfasından](/huma/hesap-silme) kapatabilirsiniz.',
      ] },
      { h: 'Uygulamaya giremiyorsanız', blocks: [
        'Hesabınızın e-posta adresinden {email} adresine **“Netliq hesap silme”** konulu bir e-posta gönderin. Yalnızca verilerinizin mi yoksa hesabınızın tamamının mı silinmesini istediğinizi yazın. Kimliğinizi doğruladıktan sonra talebinizi en geç 30 gün içinde yerine getiririz.',
      ] },
      { h: 'Neler silinir', blocks: [
        { ul: [
          'Sunucuda eşitlenen bütün denemeler, hedef netler ve sınav seçimi',
          'Tam silme seçildiğinde: Üstüner Hesabınız (e-posta, ad, hesap kimliği) ve Dersliq ile Defteria’daki verileriniz',
        ] },
        'Silme işleminden sonra sunucuda bu verilerin kopyası tutulmaz. Cihazınızdaki kayıtlar silme sırasında o cihazdan da kaldırılır; başka cihazlarda kalan kopyalar, o cihazlarda uygulamayı kaldırdığınızda silinir.',
      ] },
    ],
  },
  dersliqPrivacy: {
    eyebrow: 'Dersliq',
    title: 'Gizlilik Politikası',
    updated: 'Son güncelleme: 28 Kasım 2026',
    intro: 'Dersliq; öğretmenlerin, dershanelerin ve yayınevlerinin soru bankası oluşturduğu, sınav ve kitapçık hazırladığı, optik form okuduğu ve sınıflarını yönettiği bir programdır. Kerem Üstüner tarafından Üstüner Software adıyla geliştirilir (Ankara, Türkiye). Bu metin; [ustunersoftware.com.tr/dersliq](https://ustunersoftware.com.tr/dersliq/) adresindeki web sürümü, Android ve Windows uygulamaları için geçerlidir.',
    sections: [
      { h: 'Kısaca', blocks: [
        { ul: [
          'Dersliq’e girdiğiniz sorular, sınavlar ve sınıflar cihazınızda saklanır ve cihazlarınız arasında eşitlenmek için sunucumuza gönderilir.',
          'Optik form fotoğrafları, içe aktardığınız PDF’ler ve dizgili PDF’ler cihazınızda işlenir; sunucuya gönderilmez.',
          'Öğrenci bilgileri hiçbir yapay zekâ hizmetine gönderilmez ve hiçbir modelin eğitiminde kullanılmaz.',
          'Reklam, analiz ya da takip aracı kullanmıyoruz. Verileri satmıyoruz.',
        ] },
      ] },
      { h: '1. Hesap bilgileri', blocks: [
        'Dersliq’i kullanmak için Üstüner Hesabı ile giriş yaparsınız. Üstüner Hesabı; HÜMA, Defteria ve Netliq ile ortak kullanılan hesaptır. Bu hesap için e-posta adresiniz, adınız ve hesap kimliğiniz işlenir. Şifreniz bizim tarafımızda saklanmaz; giriş ve şifre güvenliği Google Firebase Authentication ile sağlanır.',
      ] },
      { h: '2. Dersliq’e girdiğiniz içerik', blocks: [
        { table: { head: ['İçerik', 'Örnek', 'Nerede saklanır'], rows: [
          ['Sorular', 'Soru metni, şıklar, doğru cevap, ders, konu, zorluk, soru görselleri', 'Cihazınız ve Dersliq sunucusu'],
          ['Sınavlar', 'Başlık, ders, seçilen sorular, kitapçık ayarları', 'Cihazınız ve Dersliq sunucusu'],
          ['Sınıflar', 'Sınıf adı, ders, öğrenci listesi (ad soyad ve numara), sınıf notları', 'Cihazınız ve Dersliq sunucusu'],
          ['Optik okuma sonuçları', 'Öğrenci numarası ve adı, kitapçık türü, işaretlenen cevaplar, okuma zamanı', 'Cihazınız ve Dersliq sunucusu'],
          ['Görselden metne çevirme sayacı', 'Hesap kimliği, gün ve o gün yapılan çevirme sayısı', 'Dersliq sunucusu'],
        ] } },
        'Web sürümünde veriler tarayıcınızın IndexedDB depolamasında, uygulamalarda uygulamanın kendi depolama alanında tutulur. Çıkış yaptığınızda bu cihazdaki Dersliq verileri silinir; tekrar giriş yaptığınızda sunucudan geri yüklenir. Bu sayede ortak kullanılan bir okul bilgisayarında verileriniz kalmaz.',
      ] },
      { h: '3. Öğrenci verileri', blocks: [
        'Dersliq’e öğrenci bilgisi girmeniz gerekmez; sınıf listesi ve optik okuma isteğe bağlıdır. Girerseniz yalnızca gerekenleri girmenizi öneririz: ad soyad ve okul numarası yeterlidir. T.C. kimlik numarası, telefon, adres, sağlık bilgisi gibi bilgileri Dersliq istemez; lütfen sınıf notlarına da yazmayın.',
        'Öğrencilerinize ait bilgileri Dersliq’e girdiğinizde, KVKK açısından bu bilgilerin **veri sorumlusu** siz ya da çalıştığınız kurumsunuz; Üstüner Software ise bu bilgileri yalnızca sizin talimatınızla, hizmeti sunmak için işleyen **veri işleyendir**. Öğrencileri ve gerekiyorsa velilerini bilgilendirmek ve gerekli hukuki dayanağı sağlamak sizin sorumluluğunuzdadır.',
        'Öğrenci bilgilerini başka bir amaçla kullanmayız, kimseyle paylaşmayız, yapay zekâ hizmetlerine göndermeyiz ve hiçbir modeli eğitmek için kullanmayız.',
      ] },
      { h: '4. Cihazınızda yapılan işlemler', blocks: [
        { ul: [
          '**Optik okuma:** Telefonla çektiğiniz ya da seçtiğiniz optik form fotoğrafı cihazınızda okunur. Fotoğrafın kendisi sunucuya gönderilmez ve saklanmaz; yalnızca okunan sonuç (numara, kitapçık, cevaplar) sınava kaydedilir.',
          '**PDF’ten soru alma:** İçe aktardığınız PDF dosyası cihazınızda açılır ve sorular cihazınızda kırpılır. PDF sunucuya gönderilmez; yalnızca kaydetmeyi seçtiğiniz soru görselleri soru bankanıza eklenir.',
          '**Dizgili PDF:** Kitapçık, cevap anahtarı ve optik form PDF’leri cihazınızda üretilir.',
        ] },
      ] },
      { h: '5. Görseli metne çevirme (yapay zekâ)', blocks: [
        'Bir soru görselinde **Görseli metne çevir**’e dokunduğunuzda, yalnızca o soru görseli şifreli bağlantıyla sunucumuz üzerinden **Groq**’a gönderilir ve görseldeki soru metni ile şıklar okunur. Bu özellik isteğe bağlıdır; siz dokunmadıkça hiçbir görsel gönderilmez. Görsel sunucumuzda saklanmaz. Groq görseli yalnızca yanıtı üretmek için işler ve bu veriler model eğitmek için kullanılmaz. Öğrenci bilgisi, sınıf listesi ya da optik form bu özelliğe gönderilmez. Kötüye kullanımı önlemek için günlük kullanım sayısı hesabınıza göre sayılır.',
      ] },
      { h: '6. Hizmet sağlayıcılar ve yurt dışına aktarım', blocks: [
        { ul: [
          '**Google Firebase Authentication:** Üstüner Hesabı girişi ve şifre güvenliği',
          '**Cloudflare:** Dersliq sunucusu, veritabanı (D1) ve web sürümünün barındırılması',
          '**Groq:** yalnızca görseli metne çevirme özelliğini kullandığınızda',
        ] },
        'Bu sağlayıcılar verileri yalnızca Dersliq’in çalışması için işler. Sunucuları Türkiye dışında olabilir; bu nedenle veriler KVKK’ya uygun şekilde yurt dışına aktarılabilir. Cloudflare, hizmetin güvenliği için bağlantı sırasında IP adresinizi kısa süreliğine işleyebilir. Bunların dışında verileri kimseyle paylaşmayız; yalnızca yasal bir zorunluluk olduğunda yetkili kamu kurumlarına verebiliriz.',
      ] },
      { h: '7. Uygulama izinleri', blocks: [
        { ul: [
          '**Kamera (Android):** yalnızca optik formu telefonla okumak istediğinizde; fotoğraf cihazınızda işlenir',
          '**Dosyalar ve paylaşım:** PDF ya da görsel seçtiğinizde ve hazırladığınız PDF’i kaydettiğinizde ya da paylaştığınızda; yalnızca sizin seçtiğiniz dosyalar',
          '**İnternet:** giriş ve eşitleme için',
        ] },
        'Dersliq konum, mikrofon ya da rehber izni istemez.',
      ] },
      { h: '8. Güvenlik', blocks: [
        'Bütün bağlantılar şifrelidir (HTTPS). Sunucu her isteği Üstüner Hesabı oturum anahtarınızla doğrular; her hesap yalnızca kendi verilerine erişebilir. Veriler sunucuda uçtan uca şifreli değildir; bu verilere yalnızca hizmeti işletmek, bir hatayı gidermek ya da yasal bir zorunluluğu yerine getirmek için gerektiği kadar erişilir.',
      ] },
      { h: '9. Saklama süresi', blocks: [
        'İçeriğiniz, siz silene kadar ya da hesabınız açık olduğu sürece saklanır. Bir soruyu, sınavı ya da sınıfı sildiğinizde içeriği sunucudan da silinir; diğer cihazlarınızdan da silinebilmesi için yalnızca kaydın kimliği ve silinme zamanı kalır. Görselden metne çevirme sayaçları yalnızca günlük sınırı uygulamak için tutulur ve verilerinizi sildiğinizde silinir.',
      ] },
      { h: '10. Verilerinizi ve hesabınızı silme', blocks: [
        'Dersliq’te sol alttaki adınıza dokunarak **Hesap** sayfasını açın. **Verileri ve hesabı silme** bölümünden seçin:',
        { ul: [
          '**Verilerimi sil:** sorularınız, sınavlarınız, sınıflarınız, öğrenci listeleriniz ve notlarınız sunucudan ve o cihazdan hemen silinir. Üstüner Hesabınız kalır.',
          '**Hesabımı sil:** Dersliq, Netliq ve Defteria verilerinizle birlikte Üstüner Hesabınız kalıcı olarak silinir. Hesabınız HÜMA’da da kullanılıyorsa hesabın kendisini HÜMA’dan kapatmanız gerekir.',
        ] },
        'Uygulamaya giremiyorsanız [hesap silme sayfasındaki](/hesap-silme/dersliq) adımları izleyin. Öğrencileriniz ya da velileri kendi bilgilerinin silinmesini isterse bu bilgileri sınıf listesinden ve sınav sonuçlarından silebilirsiniz; bize de yazabilirler, talebi size iletiriz.',
      ] },
      { h: '11. Kimler için', blocks: [
        'Dersliq, öğretmenler ve eğitim kurumları içindir. 18 yaşından küçüklerin hesap açması amaçlanmamıştır. Öğrenciler Dersliq’e giriş yapmaz; yalnızca öğretmenlerinin girdiği bilgilerle yer alırlar.',
      ] },
      { h: '12. Haklarınız', blocks: [
        'KVKK’nın 11. maddesi kapsamında kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini ya da silinmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz. Başvurunuzu {email} adresine gönderebilirsiniz; en geç 30 gün içinde yanıtlarız.',
      ] },
      { h: '13. Değişiklikler', blocks: [
        'Bu politika değişirse güncel hâlini bu sayfada tarihiyle birlikte yayınlarız. Önemli değişiklikleri program içinden de duyururuz.',
      ] },
      { h: 'İletişim', blocks: ['Üstüner Software · Ankara, Türkiye · {email}'] },
    ],
  },
  dersliqDeletion: {
    eyebrow: 'Dersliq',
    title: 'Hesap ve veri silme',
    updated: 'Dersliq verilerinizi ve Üstüner Hesabınızı nasıl silersiniz',
    intro: 'Bu sayfa, Üstüner Software tarafından geliştirilen Dersliq programında saklanan verilerinizi ya da Üstüner Hesabınızın tamamını nasıl silebileceğinizi anlatır.',
    sections: [
      { h: 'Programdan silme (hemen)', blocks: [
        { ol: [
          'Dersliq’i açın (web, Android ya da Windows) ve giriş yapın.',
          'Sol alttaki adınıza dokunun; **Hesap** sayfası açılır. Telefonda önce sol üstteki menüyü açın.',
          '**Verileri ve hesabı silme** bölümünden birini seçin: **Verilerimi sil** (sorular, sınavlar, sınıflar, öğrenci listeleri ve notlar silinir, hesabınız kalır) ya da **Hesabımı sil** (hesabınız ve Dersliq, Netliq, Defteria verileriniz silinir).',
          'Onay kutusuna **SİL** yazın ve onaylayın. Silme hemen yapılır ve geri alınamaz.',
        ] },
        'Hesabınız HÜMA’da da kullanılıyorsa verileriniz silinir; hesabın kendisini HÜMA’dan ya da [HÜMA hesap silme sayfasından](/huma/hesap-silme) kapatabilirsiniz.',
      ] },
      { h: 'Programa giremiyorsanız', blocks: [
        'Hesabınızın e-posta adresinden {email} adresine **“Dersliq hesap silme”** konulu bir e-posta gönderin. Yalnızca verilerinizin mi yoksa hesabınızın tamamının mı silinmesini istediğinizi yazın. Kimliğinizi doğruladıktan sonra talebinizi en geç 30 gün içinde yerine getiririz.',
      ] },
      { h: 'Öğrenciler ve veliler', blocks: [
        'Dersliq’teki öğrenci bilgilerini öğretmenler girer. Bir öğrenci ya da velisi kendi bilgilerinin silinmesini istiyorsa önce öğretmenine ya da okuluna başvurmalıdır. Bize yazarsanız ({email}), talebi ilgili öğretmene iletir ve takip ederiz.',
      ] },
      { h: 'Neler silinir', blocks: [
        { ul: [
          'Sunucudaki bütün sorular, soru görselleri, sınavlar, sınıflar, öğrenci listeleri, sınıf notları ve optik okuma sonuçları',
          'Görselden metne çevirme kullanım sayaçları',
          'Tam silme seçildiğinde: Üstüner Hesabınız (e-posta, ad, hesap kimliği) ve Netliq ile Defteria’daki verileriniz',
        ] },
        'Silme işleminden sonra sunucuda bu verilerin kopyası tutulmaz. Silme yaptığınız cihazdaki Dersliq verileri de kaldırılır; başka cihazlarda kalan kopyalar, o cihazlarda çıkış yaptığınızda silinir. Daha önce indirdiğiniz ya da yazdırdığınız PDF’ler sizin cihazınızdadır ve bizim tarafımızdan silinemez.',
      ] },
    ],
  },
}

const en = {
  netliqPrivacy: {
    eyebrow: 'Netliq',
    title: 'Privacy Policy',
    updated: 'Last updated: 28 November 2026',
    intro: 'Netliq is a mock exam tracker and exam coach for students preparing for the YKS, LGS and KPSS exams in Turkey. It is developed by Kerem Üstüner under the name Üstüner Software (Ankara, Türkiye). This policy covers the Netliq Android app and the web version at [ustunersoftware.com.tr/netliq](https://ustunersoftware.com.tr/netliq/). It explains what information is used and why, where it is stored and how you can delete it.',
    sections: [
      { h: 'In short', blocks: [
        { ul: [
          'You can use Netliq without an account. Your mock exams then stay only on your device and nothing reaches us.',
          'If you sign in with an Üstüner Account, your mock exams are stored on our server so they can sync between your devices.',
          'We use no ads, analytics or tracking tools. We do not sell your data or use it for ads or profiling.',
          'You can delete your data at any time from inside the app.',
        ] },
      ] },
      { h: '1. Using Netliq without an account', blocks: [
        'Your selected exam, your mock exams (name, date, correct, wrong and blank answers per subject, calculated net scores) and your target scores are stored only on your device: in the app’s own storage on Android, and in your browser’s local storage on the web. They are not sent to any server and are deleted when you uninstall the app or clear your browser data.',
      ] },
      { h: '2. Syncing with an Üstüner Account (optional)', blocks: [
        'To see your mock exams on your phone, tablet and the web, you can sign in with an Üstüner Account, the shared account for HÜMA, Defteria, Dersliq and Netliq. When you sign in, we process:',
        { table: { head: ['Information', 'Why', 'Where'], rows: [
          ['Email address, name, account ID, password', 'To sign you in and protect your account. We do not store your password; Google Firebase Authentication keeps it securely.', 'Google Firebase'],
          ['Selected exam, mock exams, target scores', 'To sync and back up between your devices', 'Netliq server (Cloudflare)'],
          ['Last-modified times and sync order', 'To know which record is newer', 'Netliq server (Cloudflare)'],
        ] } },
        'Netliq does not ask for your school, class, phone number or location.',
      ] },
      { h: '3. How we use information', blocks: [
        { ul: [
          'To calculate your net scores, show your progress and weak subjects, and show how far you are from your goal. These calculations run on your device.',
          'To sync your records between your devices if you signed in.',
          'To keep the service secure and prevent abuse.',
        ] },
        'We do not use your data to train AI models. The current version of Netliq has no AI features. If we add one, such as an AI coach, we will state clearly on this page what is sent where, and the feature will be optional.',
      ] },
      { h: '4. Service providers and international transfers', blocks: [
        { ul: [
          '**Google Firebase Authentication:** Üstüner Account sign-in and password security',
          '**Cloudflare:** Netliq server, database (D1) and website hosting',
        ] },
        'These providers process data only to run Netliq. Their servers may be outside Türkiye, so your data may be transferred abroad in line with the Turkish Personal Data Protection Law No. 6698 (KVKK). Cloudflare may briefly process your IP address during connections for security. We share your data with no one else, except with competent authorities when required by law.',
      ] },
      { h: '5. App permissions', blocks: [
        'The Netliq Android app only uses the **internet** permission, which is needed for syncing when you sign in. It does not ask for camera, microphone, location, contacts or file access.',
      ] },
      { h: '6. Security', blocks: [
        'All connections between the app and the server are encrypted (HTTPS). The server verifies every request with your Üstüner Account session token, and each account can only access its own records. Data on the server is not end-to-end encrypted; it is accessed only as needed to run the service, fix a problem or meet a legal obligation.',
      ] },
      { h: '7. Retention', blocks: [
        'Synced records are kept until you delete them or while your account is open. When you delete a mock exam, its content is also deleted from the server; only the record ID and deletion time remain so it can be removed from your other devices. These are also removed when you delete your data or account.',
      ] },
      { h: '8. Deleting your data and account', blocks: [
        'In Netliq, tap the exam name at the top, then **Üstüner Hesabı** → **Verileri ve hesabı silme** (Delete data and account):',
        { ul: [
          '**Netliq verilerimi sil (Delete my Netliq data):** your mock exams, targets and exam selection are deleted from the server and that device immediately. Your Üstüner Account remains.',
          '**Üstüner Hesabımı sil (Delete my Üstüner Account):** your account is permanently deleted together with your Netliq, Dersliq and Defteria data. If the account is also used in HÜMA, close the account itself from HÜMA.',
        ] },
        'If you cannot open the app, follow the steps on the [account deletion page](/hesap-silme/netliq).',
      ] },
      { h: '9. Children', blocks: [
        'Netliq is for students aged 13 and over and adults preparing for exams. Children under 13 should not create an Üstüner Account, and we do not knowingly collect personal data from them. If we find such an account, it will be deleted. If you are under 18, we recommend talking to a parent before creating an account.',
      ] },
      { h: '10. Your rights', blocks: [
        'Under Article 11 of KVKK, you have the right to learn whether your personal data is processed, request information, request correction or deletion, and object to processing. Send your request to {email}; we reply within 30 days at the latest.',
      ] },
      { h: '11. Changes', blocks: [
        'If this policy changes, we will publish the updated version on this page with its date and announce important changes in the app.',
      ] },
      { h: 'Contact', blocks: ['Üstüner Software · Ankara, Türkiye · {email}'] },
    ],
  },
  netliqDeletion: {
    eyebrow: 'Netliq',
    title: 'Delete your data and account',
    updated: 'How to delete your Netliq data and Üstüner Account',
    intro: 'This page explains how to delete the data stored on our server for the Netliq app by Üstüner Software, or your whole Üstüner Account. If you used Netliq without an account, we hold no data about you; uninstalling the app is enough.',
    sections: [
      { h: 'Delete in the app (immediate)', blocks: [
        { ol: [
          'Open Netliq and tap the exam name at the top of the home screen (for example “TYT”).',
          'Tap **Üstüner Hesabı** (Üstüner Account).',
          'Under **Verileri ve hesabı silme**, choose **Netliq verilerimi sil** (deletes your mock exams and targets, keeps your account) or **Üstüner Hesabımı sil** (deletes your account and your Netliq, Dersliq and Defteria data).',
          'Confirm with **Kalıcı olarak sil** (Delete permanently). Deletion happens immediately and cannot be undone.',
        ] },
        'The same steps work in the web version at [ustunersoftware.com.tr/netliq](https://ustunersoftware.com.tr/netliq/). If your account is also used in HÜMA, your data is deleted and you can close the account itself in HÜMA or on the [HÜMA account deletion page](/huma/hesap-silme).',
      ] },
      { h: 'If you cannot open the app', blocks: [
        'Email {email} from your account’s email address with the subject **“Netliq account deletion”**. Tell us whether you want only your data or your whole account deleted. After verifying your identity, we complete the request within 30 days at the latest.',
      ] },
      { h: 'What is deleted', blocks: [
        { ul: [
          'All mock exams, target scores and exam selection synced to the server',
          'With full deletion: your Üstüner Account (email, name, account ID) and your Dersliq and Defteria data',
        ] },
        'No copy of this data is kept on the server after deletion. Records on the device you delete from are removed as well; copies on other devices are removed when you uninstall the app there.',
      ] },
    ],
  },
  dersliqPrivacy: {
    eyebrow: 'Dersliq',
    title: 'Privacy Policy',
    updated: 'Last updated: 28 November 2026',
    intro: 'Dersliq is a program for teachers, tutoring centres and publishers to build question banks, prepare exams and booklets, read optical answer forms and manage classes. It is developed by Kerem Üstüner under the name Üstüner Software (Ankara, Türkiye). This policy covers the web version at [ustunersoftware.com.tr/dersliq](https://ustunersoftware.com.tr/dersliq/) and the Android and Windows apps.',
    sections: [
      { h: 'In short', blocks: [
        { ul: [
          'The questions, exams and classes you enter are stored on your device and sent to our server to sync between your devices.',
          'Optical form photos, imported PDFs and typeset PDFs are processed on your device and are not sent to the server.',
          'Student information is never sent to any AI service and is never used to train any model.',
          'We use no ads, analytics or tracking tools. We do not sell data.',
        ] },
      ] },
      { h: '1. Account information', blocks: [
        'You sign in to Dersliq with an Üstüner Account, the shared account for HÜMA, Defteria, Netliq and Dersliq. For this account we process your email address, name and account ID. We do not store your password; sign-in and password security are handled by Google Firebase Authentication.',
      ] },
      { h: '2. Content you enter in Dersliq', blocks: [
        { table: { head: ['Content', 'Examples', 'Where it is stored'], rows: [
          ['Questions', 'Question text, options, correct answer, subject, topic, difficulty, question images', 'Your device and the Dersliq server'],
          ['Exams', 'Title, subject, selected questions, booklet settings', 'Your device and the Dersliq server'],
          ['Classes', 'Class name, subject, student list (name and number), class notes', 'Your device and the Dersliq server'],
          ['Optical reading results', 'Student number and name, booklet type, marked answers, time of reading', 'Your device and the Dersliq server'],
          ['Image-to-text counter', 'Account ID, day and number of conversions that day', 'Dersliq server'],
        ] } },
        'On the web, data is kept in your browser’s IndexedDB storage; in the apps, in the app’s own storage. When you sign out, Dersliq data on that device is deleted and is restored from the server when you sign in again, so nothing is left behind on a shared school computer.',
      ] },
      { h: '3. Student data', blocks: [
        'You do not have to enter student information; class lists and optical reading are optional. If you do, enter only what is needed: a name and school number are enough. Dersliq does not ask for national ID numbers, phone numbers, addresses or health information; please do not put them in class notes either.',
        'When you enter information about your students, you or your institution are the **data controller** under KVKK, and Üstüner Software is the **data processor** that handles it only on your instructions to provide the service. It is your responsibility to inform students and, where needed, their parents, and to have a legal basis for processing.',
        'We do not use student information for any other purpose, share it with anyone, send it to AI services or use it to train any model.',
      ] },
      { h: '4. Processing on your device', blocks: [
        { ul: [
          '**Optical reading:** the optical form photo you take or choose is read on your device. The photo itself is not sent to the server or stored; only the result (number, booklet, answers) is saved to the exam.',
          '**Importing questions from PDF:** the PDF you import is opened and cropped on your device. It is not sent to the server; only the question images you choose to save are added to your question bank.',
          '**Typeset PDF:** booklet, answer key and optical form PDFs are generated on your device.',
        ] },
      ] },
      { h: '5. Image to text (AI)', blocks: [
        'When you tap **Görseli metne çevir** (convert image to text) on a question image, only that question image is sent over an encrypted connection through our server to **Groq**, which reads the question text and options. This feature is optional; no image is sent unless you tap it. We do not store the image on our server. Groq processes it only to produce the answer, and this data is not used to train models. Student information, class lists and optical forms are never sent to this feature. To prevent abuse, daily use is counted per account.',
      ] },
      { h: '6. Service providers and international transfers', blocks: [
        { ul: [
          '**Google Firebase Authentication:** Üstüner Account sign-in and password security',
          '**Cloudflare:** Dersliq server, database (D1) and hosting of the web version',
          '**Groq:** only when you use the image-to-text feature',
        ] },
        'These providers process data only to run Dersliq. Their servers may be outside Türkiye, so data may be transferred abroad in line with KVKK. Cloudflare may briefly process your IP address during connections for security. We share data with no one else, except with competent authorities when required by law.',
      ] },
      { h: '7. App permissions', blocks: [
        { ul: [
          '**Camera (Android):** only when you read an optical form with your phone; the photo is processed on your device',
          '**Files and sharing:** when you choose a PDF or image, and when you save or share a PDF you prepared; only the files you select',
          '**Internet:** for sign-in and syncing',
        ] },
        'Dersliq does not ask for location, microphone or contacts access.',
      ] },
      { h: '8. Security', blocks: [
        'All connections are encrypted (HTTPS). The server verifies every request with your Üstüner Account session token, and each account can only access its own data. Data on the server is not end-to-end encrypted; it is accessed only as needed to run the service, fix a problem or meet a legal obligation.',
      ] },
      { h: '9. Retention', blocks: [
        'Your content is kept until you delete it or while your account is open. When you delete a question, exam or class, its content is also deleted from the server; only the record ID and deletion time remain so it can be removed from your other devices. Image-to-text counters are kept only to apply the daily limit and are deleted when you delete your data.',
      ] },
      { h: '10. Deleting your data and account', blocks: [
        'In Dersliq, tap your name at the bottom left to open the **Hesap** (Account) page. Under **Verileri ve hesabı silme** (Delete data and account), choose:',
        { ul: [
          '**Verilerimi sil (Delete my data):** your questions, exams, classes, student lists and notes are deleted from the server and that device immediately. Your Üstüner Account remains.',
          '**Hesabımı sil (Delete my account):** your Üstüner Account is permanently deleted together with your Dersliq, Netliq and Defteria data. If the account is also used in HÜMA, close the account itself from HÜMA.',
        ] },
        'If you cannot open the program, follow the steps on the [account deletion page](/hesap-silme/dersliq). If a student or parent asks for their information to be deleted, you can remove it from the class list and exam results; they can also write to us and we will pass the request on to you.',
      ] },
      { h: '11. Who Dersliq is for', blocks: [
        'Dersliq is for teachers and educational institutions. It is not intended for people under 18 to create accounts. Students do not sign in to Dersliq; they appear only in information entered by their teachers.',
      ] },
      { h: '12. Your rights', blocks: [
        'Under Article 11 of KVKK, you have the right to learn whether your personal data is processed, request information, request correction or deletion, and object to processing. Send your request to {email}; we reply within 30 days at the latest.',
      ] },
      { h: '13. Changes', blocks: [
        'If this policy changes, we will publish the updated version on this page with its date and announce important changes in the program.',
      ] },
      { h: 'Contact', blocks: ['Üstüner Software · Ankara, Türkiye · {email}'] },
    ],
  },
  dersliqDeletion: {
    eyebrow: 'Dersliq',
    title: 'Delete your data and account',
    updated: 'How to delete your Dersliq data and Üstüner Account',
    intro: 'This page explains how to delete the data stored for the Dersliq program by Üstüner Software, or your whole Üstüner Account.',
    sections: [
      { h: 'Delete in the program (immediate)', blocks: [
        { ol: [
          'Open Dersliq (web, Android or Windows) and sign in.',
          'Tap your name at the bottom left to open the **Hesap** (Account) page. On a phone, open the menu at the top left first.',
          'Under **Verileri ve hesabı silme**, choose **Verilerimi sil** (deletes questions, exams, classes, student lists and notes, keeps your account) or **Hesabımı sil** (deletes your account and your Dersliq, Netliq and Defteria data).',
          'Type **SİL** in the confirmation box and confirm. Deletion happens immediately and cannot be undone.',
        ] },
        'If your account is also used in HÜMA, your data is deleted and you can close the account itself in HÜMA or on the [HÜMA account deletion page](/huma/hesap-silme).',
      ] },
      { h: 'If you cannot open the program', blocks: [
        'Email {email} from your account’s email address with the subject **“Dersliq account deletion”**. Tell us whether you want only your data or your whole account deleted. After verifying your identity, we complete the request within 30 days at the latest.',
      ] },
      { h: 'Students and parents', blocks: [
        'Student information in Dersliq is entered by teachers. A student or parent who wants their information deleted should first contact the teacher or school. If you write to us ({email}), we will pass the request on to the teacher and follow it up.',
      ] },
      { h: 'What is deleted', blocks: [
        { ul: [
          'All questions, question images, exams, classes, student lists, class notes and optical reading results on the server',
          'Image-to-text usage counters',
          'With full deletion: your Üstüner Account (email, name, account ID) and your Netliq and Defteria data',
        ] },
        'No copy of this data is kept on the server after deletion. Dersliq data on the device you delete from is removed as well; copies on other devices are removed when you sign out there. PDFs you previously downloaded or printed are on your own devices and cannot be deleted by us.',
      ] },
    ],
  },
}

export const egitimYasal = { tr, en }
