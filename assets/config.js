// ============================================================
//  BURASI DEĞİŞTİRİLECEK TEK DOSYA (tarih, mekan, konuşmacılar)
// ============================================================
window.ZIRVE_CONFIG = {
  // Başlangıç günü ve saati (geri sayım buna göre işler). Biçim: YYYY-AA-GGTSS:DD+03:00
  eventStart: "2026-12-05T09:30:00+03:00",

  // Ekranda görünen tarih. Boş bırakırsan eventStart'tan otomatik yazılır.
  // İki gün olursa örn: "05–06/12/2026"
  dateText: "",

  venue: "İnal Aydınoğlu Kültür Merkezi",

  // Konuşmacılar: sıra = oturum numarası. Eklemek/silmek için satır ekle/sil.
  // Henüz belli değilse name alanına "[Konuşmacı Adı]" yazabilirsin.
  // title ve bio isteğe bağlıdır; boşsa kartta gösterilmez. Bio'ya yalnızca konuşmacının
  // yayımlanmasına onay verdiği mesleki bilgileri yaz (medeni hal, hobi vb. kişisel bilgileri yazma).
  speakers: [
    {
      name: "Esin KAYA",
      title: "Eczacı",
      topic: "Fikirden Girişime Sağlıkta İnovasyon",
      bio: "Ege Üniversitesi Eczacılık Fakültesi mezunudur; Celal Bayar Üniversitesi Tıp Fakültesi Farmakoloji Ana Bilim Dalı'nda yüksek lisans yapmıştır. 2017–2021 yıllarında Saruhanlı Devlet Hastanesi'nde görev yapmış, Akılcı İlaç Polikliniği ve Manisa Huzurevi Akılcı İlaç Projesi gibi projelerde yer almıştır. 2021'den beri kendi eczanesini işletmekte, 2020'den beri Ephesus Natural Care'de çalışmaktadır. Uzmanlık alanları: farmakoloji, fitoterapi, kozmetoloji ve hastane eczacılığı."
    },
    {
      name: "Tuncay Taşkın",
      title: "Nuvita İlaç İş Geliştirme Müdürü",
      topic: "Geleceği Varsa Göreceği de Var!",
      bio: "İlaç ve OTC sektöründe 16 yılı aşkın deneyime sahip; pazarlama, iş geliştirme ve stratejik yönetim alanlarında uzmanlaşmış bir yöneticidir. Hâlen Nuvita İlaç bünyesinde İş Geliştirme Müdürü olarak görev yapmaktadır. Yapay zekâ, dijital dönüşüm, geleceğin iş modelleri, inovasyon ve sürdürülebilir büyüme alanlarında çalışmalar yürütmekte; ulusal ve uluslararası hakemli dergilerde yayımlanmış 10'dan fazla akademik çalışması bulunmaktadır. \"Sosyal Medya Pazarlamasının Marka Bilinirliğine Etkisi\" ve \"Agentic Şirket: Yapay Zekâ ile Otonomlaşan Kurumların Yeni Yönetim Modeli\" kitaplarının yazarı, \"Dünya Rekabetinde Marka Olmak\" kitabının ortak yazarıdır. Dünya E-Basın Konseyi Yönetim Kurulu Üyesi, Fütüristler Derneği Üyesi ve İMED Yönetim Kurulu Üyesi'dir. Pazarlama ve Yönetici MBA alanlarında iki yüksek lisans programını tamamlamış, İşletme alanındaki doktora çalışmalarını sürdürmektedir."
    },
    {
      name: "Dr. Tolga Temel",
      title: "Pratisyen Hekim",
      topic: "Mucize Mi Pazarlama Mı? Zayıflama İğnelerinin Gerçek Yüzü",
      bio: "Eskişehir Osmangazi Üniversitesi Tıp Fakültesi mezunudur. Meslek hayatına 1996'da Kastamonu Kaşçılar Sağlık Ocağı'nda başlamış; Edirne Selimiye Devlet Hastanesi Psikososyal Destek ve Krize Müdahale Birimi'nde görev yapmış, Antalya'da Türk Kızılay Kan Merkezi'nde beş yıl müdürlük, Özel Antalya Tıp Merkezi'nde beş yıl başhekimlik yapmıştır. Sağlık Bakanlığı onaylı fitoterapi ve mezoterapi sertifikalarına sahiptir; yaklaşık 15 yıldır koruyucu hekimlik, sağlıklı yaşam ve beslenme, kilo kontrolü ve akılcı vitamin-mineral kullanımı üzerine çalışmaktadır. Son beş yıldır kök hücre, eksozom ve peptitler üzerine odaklanmakta; ISSCA ve International Regen üyesi olup eğitmenlik yapmaktadır. Antalya Lara'da kurucusu olduğu Regen Mediterra'da ve Dr. Tolga Temel Sağlıklı Yaşam Merkezi'nde hizmet vermektedir."
    },
    {
      name: "Dr. Göktuğ Göktaş",
      title: "Orzax Medikal Grup Müdürü",
      topic: "Bilinçli Tüketim Çağında OTC ve Takviyeler",
      bio: "Tıp doktoru ve MBA derecesine sahiptir; hâlihazırda Orzax'ta Medikal Grup Müdürü olarak görev yapmaktadır. İlaç, tıbbi cihaz ve gıda takviyesi sektörlerinde satış, pazarlama ve medikal alanlarda üst düzey yöneticilik deneyimine sahiptir. Kariyeri boyunca sağlık sektörünün farklı dinamiklerinde stratejik ve operasyonel sorumluluklar üstlenmiş; sağlık alanında yenilikçi ürünlerin geliştirilmesi, konumlandırılması ve pazara sunulması süreçlerinde görev almıştır. Yazarlık çalışmalarını da sürdürmekte olup yayımlanmış iki kitabı bulunmaktadır."
    },
    {
      name: "Ruşa Sarışın",
      title: "Eczacı",
      topic: "Gençler Ne İstiyor?",
      bio: "2019 yılında Altınbaş Üniversitesi'nden mezun olmuştur. Hastane, sanayi, klinik ve serbest eczacılık alanlarında staj yapmış; öğrencilik yıllarında fakülte temsilciliği ve öğrenci komisyonu başkanlığı görevlerini üstlenmiştir. 2019'da Bağdat Caddesi'nde Elit Artı Eczanesi'ni açmış, 2025'te eczanesini Elit Plus adıyla Bağdat Caddesi'ne taşımıştır. Eczacılığın önemini ve hastayla birebir iletişimi sosyal medyanın gücüyle birleştirerek aktarmakta; eczane içi yenilikçi içerik ve etkinlikleri kapsayan \"Pharmateinment\" yaklaşımıyla tanınmaktadır. 2023'te Bağdat Caddesi'nde Stay Beautiful güzellik merkezini kurmuş, 2024'te 2. ve 3., 2025'te 4. şubesini açmıştır. Güzellik sektöründe eczacılık bilgisiyle fark yaratmayı hedeflemektedir."
    },
    {
      name: "İpek Karğun / Arzu Gökmen Yamanel",
      title: "Uzman Klinik Psikolog / Diyetisyen",
      topic: "Zihin 2.0: Ruh Sağlığının Dijital Dönüşümü",
      // İki konuşmacı olduğu için bio bir liste: [{ name, text }, ...]
      bio: [
        { name: "İpek Karğun", text: "Lisans eğitimini Acıbadem Üniversitesi Psikoloji bölümünde, tezli yüksek lisansını İstanbul Nişantaşı Üniversitesi Klinik Psikoloji programında tamamlamıştır. Eğitim ve kurum psikoloğu olarak görev almış; Moodist Psikiyatri & Nöroloji Hastanesi, Fransız Lape Hastanesi ve rehabilitasyon alanındaki klinik staj programlarına katılmıştır. 2021'den itibaren özel kliniklerde, 2025'ten itibaren Beylikdüzü'nde kendi özel kliniğinde danışanlarıyla çalışmaktadır. 2018'den beri nadir hastalıklar ekosisteminde yer almakta; INNORARE bünyesinde nadir hastalık tanısı alan bireylere yönelik sosyal sağlık projeleri üretmekte, bu projelerle Tübitak, Abdi İbrahim, Boğaziçi Bright, Tüsap ve Anadolu Efes Social Impact Award gibi yarışmalarda dereceler elde etmiştir. MWC 2025 Katar Doha'da milli standda ülkemizi temsil etmiştir. Terapi ve değerlendirme süreçlerinde BDT, EMDR, çocuk-ergen odaklı BDT, Deneyimsel Oyun Terapisi ve Aile Danışmanlığı yaklaşımlarını kullanmaktadır." },
        { name: "Arzu Gökmen Yamanel", text: "Lisans eğitimini 2006 yılında Hacettepe Üniversitesi ve Erciyes Üniversitesi Beslenme ve Diyetetik Bölümü'nde tamamlamıştır. Yeditepe Üniversitesi Sağlık Bilimleri Enstitüsü Fitoterapi (Bitkisel Tedaviler) Yüksek Lisans Programı'nı bitirmiş, Yeditepe Üniversitesi Farmakognozi Anabilim Dalı'nda doktora eğitimine devam etmektedir. Abant İzzet Baysal Üniversitesi Tıp Fakültesi Hastanesi ve Sultanbeyli Devlet Hastanesi'nde beslenme ve diyet birimlerinin kuruluş ve yönetim süreçlerini üstlenmiştir. 2010'dan itibaren Göztepe Medical Park Hastane Kompleksi bünyesinde \"Beslenme ve Bitkisel Tedavi Poliklinikleri\" ile \"Nütrigenetik ve Beslenme Poliklinikleri\"ni kurmuş ve yönetmiştir. Avivasa ve Viko Elektrik gibi kurumlara kurumsal beslenme danışmanlığı vermiş, \"Kaliteli Yaşamın Sırrı 3'ü Bir Arada\" kitabının yazarıdır. 2015'ten bu yana kendi sağlık biriminde klinik fitoterapi, klinik aromaterapi ve klinik beslenme alanlarındaki çalışmalarını, eğitim ve seminerlerini sürdürmektedir." }
      ]
    }
  ],

  // Program: saat + etiket. "session: N" yazarsan N. konuşmacının konusu ve adı otomatik gelir.
  program: {
    morning: [
      { time: "09:30 – 09:50", label: "Sponsor Konuşması" },
      { time: "10:00 – 10:40", session: 1 },
      { time: "11:00 – 11:40", session: 2 },
      { time: "11:50 – 12:30", session: 3 },
      { time: "12:30 – 13:30", label: "Öğle Arası" }
    ],
    afternoon: [
      { time: "13:30 – 14:10", session: 4 },
      { time: "14:20 – 15:00", session: 5 },
      { time: "15:10 – 16:00", session: 6 }
    ]
  },

  // Apps Script yayınlandıktan sonra "Dağıtım URL"sini yapıştır.
  // Biçim: https://script.google.com/macros/s/XXXXXXXX/exec
  // Gizli anahtar değildir; güvenlik sunucu tarafı doğrulamasıyla sağlanır.
  endpoint: "https://script.google.com/macros/s/AKfycbybnNDs7CdTNtIDjlZl5aueCSW1ySBnzfLa2zp30uYx7FT8y9C6yqs1R3_fZlcq_XDV/exec"
};
