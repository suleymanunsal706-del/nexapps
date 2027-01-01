// ============================================================
// NexApps — Uygulama ve Site Yapılandırma Dosyası
// Yeni bir uygulama eklemek için "apps" listesine yeni bir blok eklemeniz yeterlidir.
// ============================================================

window.NEXAPPS_DATA = {
  studio: {
    name: "NexApps",
    tagline: "Modern, hızlı ve güvenli Android uygulamaları.",
    description:
      "NexApps; günlük hayatı kolaylaştıran, sade tasarımlı ve yüksek performanslı mobil uygulamalar geliştiren bağımsız bir yazılım stüdyosudur. Tüm uygulamalarımızı buradan doğrudan ve güvenli şekilde indirebilirsiniz.",
    supportEmail: "suleymanunsal706@gmail.com",
    year: "2027",
    legal: {
      lastUpdated: "1 Ocak 2027",
      privacySections: [
        {
          title: "1. Genel Gizlilik Yaklaşımı",
          body:
            "NexApps web sitesi, resmi Android uygulamalarımızı tanıtan ve doğrudan imzalı APK indirme bağlantıları sunan bir yayın platformudur. Web sitemizi ziyaret ederken üyelik gerekmez ve gereksiz kişisel veri toplanmaz."
        },
        {
          title: "2. Uygulama Verileri ve İzinler",
          body:
            "NexApps çatısı altında yayınlanan her mobil uygulama yalnızca temel işlevlerini yerine getirmek için gerekli izinleri ve verileri işler. İlgili uygulamanın detay penceresinden o uygulamaya özel gizlilik politikasını inceleyebilirsiniz."
        },
        {
          title: "3. Yerel Tercihler ve Güvenlik",
          body:
            "Web sitemizde yalnızca açık/koyu tema seçiminiz tarayıcınızın yerel depolama alanında (localStorage) tutulur. İndirme bağlantılarımız resmi ve şifreli (HTTPS) sunucular üzerinden sağlanır."
        },
        {
          title: "4. Üçüncü Taraflarla Paylaşım",
          body:
            "NexApps üzerinden destek amaçlı ilettiğiniz bilgiler reklam, profilleme veya veri satışı amacıyla üçüncü taraflarla paylaşılmaz."
        }
      ],
      termsSections: [
        {
          title: "1. Hizmet Kapsamı",
          body:
            "NexApps web sitesi üzerinden yayınlanan tüm APK dosyaları NexApps tarafından imzalanmış resmi sürümlerdir. Uygulamaları yalnızca resmi NexApps sayfalarından ve onaylı uygulama mağazalarından indirmeniz önerilir."
        },
        {
          title: "2. Kullanım Sorumluluğu",
          body:
            "NexApps uygulamalarını indirerek ve kullanarak yürürlükteki yasalara ve ilgili uygulamanın topluluk kurallarına uymayı kabul edersiniz."
        },
        {
          title: "3. Güncellemeler ve Değişiklikler",
          body:
            "NexApps, yayınlanan uygulamalarda ve web sitesi içeriğinde önceden bildirimde bulunmaksızın güncelleme, iyileştirme veya sürüm değişikliği yapma hakkını saklı tutar."
        }
      ],
      accountDeletion: {
        intro:
          "NexApps tarafından geliştirilen herhangi bir uygulamada oluşturduğunuz hesabınızı ve ilişkili tüm verilerinizi dilediğiniz zaman kalıcı olarak silebilirsiniz.",
        steps: [
          "İlgili NexApps uygulamasını açın ve hesabınıza giriş yapın.",
          "Uygulama içindeki Ayarlar → Güvenlik menüsünden 'Hesabımı Kalıcı Olarak Sil' seçeneğine dokunun.",
          "Ekrandaki silme onay adımını tamamlayarak hesabınızı ve verilerinizi kalıcı olarak kaldırın."
        ],
        note:
          "Uygulamaya erişiminiz yoksa hesap silme talebinizi uygulama adı ve kayıtlı e-posta adresinizle birlikte destek e-postamıza iletebilirsiniz; talebiniz en geç 7 gün içinde sonuçlandırılır."
      },
      csaeSections: [
        {
          title: "1. Sıfır Tolerans Politikası (CSAE / CSAM)",
          body:
            "NexApps çatısı altındaki tüm uygulamalarda Çocuk Cinsel İstismarı ve Sömürüsüne (CSAE) ile Çocuk Cinsel İstismarı Materyallerine (CSAM) karşı kesin sıfır tolerans politikası uygulanır. 18 yaşından küçük bireyleri içeren her türlü cinsel istismar, sömürü, taciz, kandırma (grooming) veya bu tür içeriklerin paylaşılması, talep edilmesi ve yönlendirilmesi kesinlikle yasaktır."
        },
        {
          title: "2. Uygulama İçi Bildirim ve Engelleme",
          body:
            "Kullanıcılar şüpheli veya kural dışı gördükleri her gönderiyi, videoyu, hikâyeyi, yorumu veya hesabı doğrudan uygulama içindeki 'Şikâyet Et' seçeneğiyle bildirebilir ve ilgili kullanıcıyı tek dokunuşla engelleyebilir."
        },
        {
          title: "3. İnceleme, İçerik Kaldırma ve Yasal Bildirim Prosedürü",
          body:
            "Uygulama içi şikâyet veya e-posta yoluyla ulaşan çocuk güvenliği bildirimleri en yüksek öncelikle manuel olarak incelenir. İhlal tespit edilen içerikler sistemden ve depolama alanlarından derhal kaldırılır, ihlali gerçekleştiren hesap kalıcı olarak kapatılır ve yürürlükteki mevzuat gereğince ilgili kayıtlar muhafaza edilerek yetkili kolluk ve bildirim mercilerine (Emniyet Genel Müdürlüğü Siber Suçlarla Mücadele, BTK İhbar Web ve uluslararası süreçlerde NCMEC) resmi bildirim yapılır."
        }
      ]
    }
  },

  apps: [
    {
      id: "aura",
      name: "AURA",
      shortTagline: "Yeni nesil sosyal medya deneyimi",
      category: "Sosyal Medya",
      featured: true,
      badge: "Yeni Sürüm",
      version: "1.2.0",
      buildNumber: 4,
      size: "66.6 MB",
      minAndroid: "Android 7.0+",
      packageName: "com.aura.social.aura_app",
      updatedAt: "1 Ocak 2027",
      iconUrl: "assets/aura-icon.png",
      bannerUrl: "assets/screenshots/aura-07-kapak-banner.jpg",
      accentGradient: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
      // Resmi GitHub Releases en güncel (latest) doğrudan APK indirme bağlantısı:
      downloadUrl:
        "https://github.com/suleymanunsal706-del/nexapps/releases/latest/download/AURA.apk",
      // Mağaza onayları geldikçe linkleri buraya ekle (boş olanlar otomatik gizlenir):
      stores: {
        samsung: "",
        xiaomi: "",
        huawei: "",
        uptodown: "",
        apkpure: "",
        playStore: ""
      },
      summary:
        "Fotoğraflarını, videolarını ve hikayelerini paylaş; arkadaşlarınla anlık mesajlaş, sesli not gönder, gündem anketlerine katıl ve şehrindeki akışı keşfet.",
      description:
        "AURA; hız, gizlilik ve modern tasarımı bir araya getiren yeni nesil bir sosyal medya uygulamasıdır. Çoklu fotoğraf gönderileri, tam ekran akıcı video akışı, Şehrim akışı, anonim soru kutusu, yakın arkadaş hikayeleri, sesli mesaj destekli anlık DM, şifreli çoklu hesap geçişi ve gelişmiş gizlilik kontrolleri tek uygulamada.",
      features: [
        "Çoklu fotoğraf gönderileri, müzik ve canlı gündem anketleri",
        "Akıllı tek video oynatmalı ve sayfalamalı hızlı akış",
        "Şehrim akışı, kronolojik Takip sekmesi ve Anonim Soru Kutusu",
        "24 saatlik hikayeler ve Yakın Arkadaşlar listesi",
        "Gönderi paylaşımlı anlık DM ve sesli mesaj",
        "Donanım destekli şifreli çoklu hesap geçişi ve Açık/Koyu tema"
      ],
      changelog: [
        {
          version: "1.2.0",
          date: "1 Ocak 2027",
          notes: [
            "Akışta tek video oynatma ve sayfalama ile daha hızlı, düşük veri tüketimli deneyim sağlandı.",
            "Özel sohbet medyaları ve çoklu hesap oturumları için donanım destekli şifreli güvenlik eklendi.",
            "Video ekranı alt bar düzeni, doğrulanmış rozet tutarlılığı ve çıkışta bildirim temizliği tamamlandı.",
            "Şehrim akışı, kronolojik Takip akışı, canlı gündem anketleri ve Anonim Soru Kutusu iyileştirildi."
          ]
        },
        {
          version: "1.0.0",
          date: "18 Aralık 2026",
          notes: [
            "AURA ilk kararlı sürümüyle yayında.",
            "Gönderi, Video, Hikaye, Öne Çıkanlar ve Sesli Mesaj destekli DM eklendi.",
            "Doğrulanmış hesap rozeti, gizli hesap ve moderasyon altyapısı tamamlandı."
          ]
        }
      ],
      screenshots: [
        {
          src: "assets/screenshots/aura-01-akis.jpg",
          caption: "Akış & Hikayeler — Anılarını Paylaş, Akışı Keşfet"
        },
        {
          src: "assets/screenshots/aura-02-mesajlasma.jpg",
          caption: "Anlık Mesajlaşma — Gönderileri Anında DM ile Paylaş"
        },
        {
          src: "assets/screenshots/aura-03-sesli-mesaj.jpg",
          caption: "Sesli Mesaj — Tek Dokunuşla Sesinle Anlat"
        },
        {
          src: "assets/screenshots/aura-04-gizlilik.jpg",
          caption: "Gizlilik & Tema — Gizli Hesap ve Yakın Arkadaşlar"
        },
        {
          src: "assets/screenshots/aura-05-guvenlik.jpg",
          caption: "Güvenlik & Hesaplar — Çoklu Hesap ve Tam Kontrol"
        },
        {
          src: "assets/screenshots/aura-06-ozellikler.jpg",
          caption: "Tüm Özellikler — Sosyal Medyada Yeni Deneyim"
        }
      ],
      legal: {
        lastUpdated: "1 Ocak 2027",
        privacySections: [
          {
            title: "1. Toplanan Bilgiler",
            body:
              "AURA hesabınızı oluştururken ve kullanırken verdiğiniz ad soyad, kullanıcı adı, e-posta adresi, profil fotoğrafı, biyografi, paylaşılan gönderiler, videolar, hikayeler ve mesaj içerikleri yalnızca uygulama hizmetlerini sunmak amacıyla işlenir."
          },
          {
            title: "2. İletişim Bilgileri ve Gizlilik Tercihleri",
            body:
              "Ayarlar bölümünden eklediğiniz iletişim e-postası ve telefon numarası varsayılan olarak gizlidir. Yalnızca açıkça 'Herkese Açık' konumuna getirdiğiniz bilgiler profilinizde görüntülenir; dilediğiniz an tek dokunuşla tekrar gizleyebilirsiniz."
          },
          {
            title: "3. Cihaz İzinleri",
            body:
              "AURA yalnızca fotoğraf ve video paylaşmak için medya erişimi, sesli mesaj göndermek için mikrofon izni ve anlık bildirimler için bildirim izni talep eder. Bu izinler yalnızca ilgili özelliği kullandığınız anda devreye girer."
          },
          {
            title: "4. Veri Güvenliği ve Üçüncü Taraflar",
            body:
              "Kişisel verileriniz şifreli bağlantılar (HTTPS/TLS) üzerinden iletilir, satır bazlı güvenlik kuralları (RLS) ile korunur ve reklam veya veri satışı amacıyla üçüncü taraflara devredilmez."
          },
          {
            title: "5. Hesap ve Veri Silme Hakkı",
            body:
              "Uygulama içinden Ayarlar → Güvenlik → 'Hesabımı Kalıcı Olarak Sil' adımıyla hesabınızı ve tüm verilerinizi dilediğiniz zaman kalıcı olarak silebilirsiniz."
          }
        ],
        termsSections: [
          {
            title: "1. Kullanım Şartları",
            body:
              "AURA uygulamasını indirerek ve kullanarak bu koşulları kabul etmiş sayılırsınız. Hesap güvenliğini sağlamak ve şifrenizi gizli tutmak kullanıcının sorumluluğundadır."
          },
          {
            title: "2. Topluluk Kuralları ve Yasak İçerikler",
            body:
              "Nefret söylemi, taciz, tehdit, şiddet, yasa dışı içerik, telif hakkı ihlali, spam veya başka bir kişiyi taklit eden paylaşımlar kesinlikle yasaktır. Kurallara aykırı içerikler ve hesaplar moderasyon ekibi tarafından kaldırılabilir."
          },
          {
            title: "3. Şikayet ve Engelleme",
            body:
              "Rahatsız edici kullanıcıları profil menüsünden anında engelleyebilir, kural dışı gönderi, video veya hesapları şikayet edebilirsiniz."
          },
          {
            title: "4. İçerik Sorumluluğu",
            body:
              "AURA üzerinde paylaştığınız fotoğraf, video, metin ve bağlantılardan yalnızca paylaşımı yapan hesap sahibi sorumludur. Paylaştığınız içeriklerin mülkiyeti size aittir."
          }
        ],
        accountDeletion: {
          intro:
            "AURA hesabınızı ve ilişkili tüm verilerinizi (profil bilgileri, gönderiler, videolar, hikayeler, yorumlar ve mesajlar) istediğiniz zaman kalıcı olarak silebilirsiniz.",
          steps: [
            "AURA uygulamasını açın ve hesabınıza giriş yapın.",
            "Sağ alttan Profil sekmesine, ardından sağ üstteki Ayarlar (dişli) simgesine dokunun.",
            "Güvenlik bölümünün altındaki 'Hesabımı Kalıcı Olarak Sil' seçeneğine dokunun.",
            "Onay kutusuna SİL yazıp 'Kalıcı Olarak Sil' butonuna basın."
          ],
          note:
            "Uygulamaya erişiminiz yoksa hesap silme talebinizi kayıtlı e-posta adresinizden destek e-postamıza iletebilirsiniz; talebiniz en geç 7 gün içinde işleme alınır."
        },
        csaeSections: [
          {
            title: "1. Sıfır Tolerans Politikası (CSAE / CSAM)",
            body:
              "AURA platformunda Çocuk Cinsel İstismarı ve Sömürüsüne (CSAE) ile Çocuk Cinsel İstismarı Materyallerine (CSAM) karşı kesin sıfır tolerans politikası uygulanır. 18 yaşından küçük bireyleri içeren her türlü cinsel istismar, sömürü, taciz, kandırma (grooming) veya bu tür içeriklerin paylaşılması, talep edilmesi ve yönlendirilmesi kesinlikle yasaktır."
          },
          {
            title: "2. Uygulama İçi Bildirim ve Engelleme",
            body:
              "Kullanıcılar şüpheli veya kural dışı gördükleri her gönderiyi, videoyu, hikâyeyi, yorumu veya hesabı doğrudan uygulama içindeki 'Şikâyet Et' seçeneğiyle bildirebilir ve ilgili kullanıcıyı tek dokunuşla engelleyebilir."
          },
          {
            title: "3. İnceleme, İçerik Kaldırma ve Yasal Bildirim Prosedürü",
            body:
              "Uygulama içi şikâyet veya e-posta yoluyla ulaşan çocuk güvenliği bildirimleri en yüksek öncelikle manuel olarak incelenir. İhlal tespit edilen içerikler sistemden ve depolama alanlarından derhal kaldırılır, ihlali gerçekleştiren hesap kalıcı olarak kapatılır ve yürürlükteki mevzuat gereğince ilgili kayıtlar muhafaza edilerek yetkili kolluk ve bildirim mercilerine (Emniyet Genel Müdürlüğü Siber Suçlarla Mücadele, BTK İhbar Web ve uluslararası süreçlerde NCMEC) resmi bildirim yapılır."
          }
        ]
      }
    }
  ]
};