export type Area = {
  slug: string;
  no: string;
  title: string;
  short: string;
  lead: string;
  scope: string[];
  forWhom: string[];
  documents: string[];
  approach: { t: string; d: string }[];
};

export const areas: Area[] = [
  {
    slug: "ticaret-ve-sirketler-hukuku",
    no: "01",
    title: "Ticaret ve Şirketler Hukuku",
    short: "Kuruluştan genel kurula, pay devrinden yönetim kurulu kararlarına kadar şirket hayatının hukuki omurgası.",
    lead:
      "Şirketin günlük işleyişindeki kararların büyük kısmı, ileride bir uyuşmazlığın ya da sorumluluğun kaynağı olabilir. Bu alanda amacımız, kararları alındığı anda doğru belgelemek ve ortaklar arasındaki dengeyi yazılı hale getirmektir.",
    scope: [
      "Anonim ve limited şirket kuruluşu, esas sözleşme hazırlığı",
      "Pay devri, pay sahipleri sözleşmesi ve ortaklık yapılandırması",
      "Genel kurul ve yönetim kurulu süreçleri, karar taslakları",
      "Ticari sözleşmeler: distribütörlük, bayilik, tedarik, lisans",
      "Yönetici sorumluluğu ve iç yönerge çalışmaları",
      "Sermaye artırımı, birleşme ve tür değişikliği işlemleri",
    ],
    forWhom: ["Kurucu ortaklar ve aile şirketleri", "Büyüme aşamasındaki teknoloji şirketleri", "Türkiye'de yapılanan yabancı sermayeli şirketler"],
    documents: ["Ticaret sicil gazetesi kayıtları ve esas sözleşme", "Son genel kurul ve yönetim kurulu kararları", "Ortaklar arası mevcut sözleşmeler", "Gündemdeki işleme ait yazışmalar"],
    approach: [
      { t: "Yapı fotoğrafı", d: "Şirketin mevcut ortaklık ve karar yapısını belgeler üzerinden çıkarırız." },
      { t: "Risk haritası", d: "Sorumluluk, devir kısıtları ve karar nisaplarındaki açıkları yazılı olarak işaretleriz." },
      { t: "Belge seti", d: "Sözleşme, karar ve yönerge taslaklarını şirketin gerçek işleyişine göre hazırlarız." },
    ],
  },
  {
    slug: "ceza-ve-ekonomik-suclar",
    no: "02",
    title: "Ceza ve Ekonomik Suçlar",
    short: "Soruşturmanın ilk anından kovuşturmanın sonuna kadar müdafilik; şirket içi incelemelerde yönlendirme.",
    lead:
      "Ceza dosyalarında zaman en değerli kaynaktır. İfade öncesi hazırlık, delillerin zamanında incelenmesi ve savunma stratejisinin baştan yazılı kurgulanması dosyanın seyrini doğrudan etkiler.",
    scope: [
      "Soruşturma ve kovuşturma aşamalarında müdafilik ve vekillik",
      "Dolandırıcılık, güveni kötüye kullanma ve sahtecilik dosyaları",
      "Vergi ceza hukuku ve kaçakçılık suçları",
      "Bilişim suçları ve kişisel verilere ilişkin suçlar",
      "Şirket içi inceleme ve iç soruşturma süreçleri",
      "Kanun yolu başvuruları: istinaf, temyiz, bireysel başvuru",
    ],
    forWhom: ["Şirket yöneticileri ve yetkilileri", "Hakkında soruşturma başlatılan kişiler", "Mağdur veya katılan sıfatıyla başvuranlar"],
    documents: ["Varsa tebligat, ifade çağrısı veya tutanaklar", "Olayla ilgili yazışma ve kayıtlar", "Daha önce verilmiş ifade örnekleri", "Kimlik ve iletişim bilgileri"],
    approach: [
      { t: "İlk saatler", d: "İfade ve işlem öncesinde hakları ve süreci açıkça anlatır, hazırlığı birlikte yaparız." },
      { t: "Dosya incelemesi", d: "Erişilebilen delilleri ve usul işlemlerini ayrıntılı biçimde inceleriz." },
      { t: "Yazılı savunma planı", d: "Her aşama için olası senaryoları ve atılacak adımları önceden belirleriz." },
    ],
  },
  {
    slug: "kurumsal-uyum-ve-kvkk",
    no: "03",
    title: "Kurumsal Uyum ve KVKK",
    short: "Kişisel verilerin korunması, rekabet ve etik uyum programları; denetime hazır bir kurum yapısı.",
    lead:
      "Uyum, bir kez hazırlanıp rafa kaldırılan belgeler bütünü değildir. Kurumun gerçek veri akışlarına ve karar süreçlerine oturan, çalışanların uygulayabildiği kısa ve net kurallar hedefleriz.",
    scope: [
      "KVKK envanteri, aydınlatma metinleri ve açık rıza süreçleri",
      "Veri ihlali müdahale planı ve Kurul bildirim süreçleri",
      "VERBİS kaydı ve yurt dışına veri aktarımı",
      "Etik kurallar, çıkar çatışması ve hediye politikaları",
      "Rekabet hukuku uyum eğitimleri ve sözleşme incelemesi",
      "Tedarikçi ve iş ortağı uyum değerlendirmesi",
    ],
    forWhom: ["Çok sayıda kişisel veri işleyen hizmet şirketleri", "Sağlık, e-ticaret ve finans teknolojisi şirketleri", "Uluslararası gruplara bağlı yerel şirketler"],
    documents: ["Mevcut aydınlatma metinleri ve politikalar", "Kullanılan yazılım ve hizmet sağlayıcı listesi", "Departman bazlı veri akış bilgisi", "Varsa önceki denetim raporları"],
    approach: [
      { t: "Veri haritası", d: "Hangi verinin nereden gelip nereye gittiğini departmanlarla birlikte çıkarırız." },
      { t: "Boşluk analizi", d: "Mevzuat ile mevcut uygulama arasındaki farkları öncelik sırasıyla raporlarız." },
      { t: "Uygulanabilir set", d: "Politika, metin ve eğitimleri kurumun diliyle, kısa ve uygulanabilir hazırlarız." },
    ],
  },
  {
    slug: "birlesme-ve-satin-alma",
    no: "04",
    title: "Birleşme ve Satın Alma",
    short: "Hukuki inceleme, işlem yapılandırması ve kapanış sonrası entegrasyon; işlemin her aşamasında tek ekip.",
    lead:
      "Bir satın alma işleminin değeri, imzadan çok önce yapılan incelemenin derinliğine ve sözleşmedeki güvencelerin doğru kurgulanmasına bağlıdır.",
    scope: [
      "Hukuki inceleme (due diligence) ve bulgu raporu",
      "Niyet mektubu, gizlilik ve münhasırlık sözleşmeleri",
      "Pay ve varlık devri sözleşmeleri, beyan ve tekeffüller",
      "Rekabet Kurumu izin süreçleri",
      "Kapanış dokümantasyonu ve kapanış sonrası yükümlülükler",
      "Girişim sermayesi ve yatırım turu işlemleri",
    ],
    forWhom: ["Alıcı veya satıcı konumundaki şirketler", "Yatırım alan girişimler", "Yatırım fonları ve melek yatırımcılar"],
    documents: ["İşlemin özet yapısı ve taraf bilgileri", "Varsa niyet mektubu veya term sheet", "Hedef şirketin temel kurumsal belgeleri", "İşlem takvimi"],
    approach: [
      { t: "Kapsam ve takvim", d: "İncelemenin derinliğini ve kritik tarihleri işlemin büyüklüğüne göre belirleriz." },
      { t: "Bulgu raporu", d: "Riskleri önem derecesine göre sınıflandırır, sözleşmeye yansıtılacak çözümleri öneririz." },
      { t: "Müzakere ve kapanış", d: "Sözleşme müzakeresinden kapanış listesine kadar süreci tek elden yürütürüz." },
    ],
  },
  {
    slug: "uyusmazlik-ve-tahkim",
    no: "05",
    title: "Uyuşmazlık Çözümü ve Tahkim",
    short: "Ticari davalar, arabuluculuk ve ulusal ya da uluslararası tahkim; uyuşmazlığa en uygun yolun seçimi.",
    lead:
      "Her uyuşmazlık mahkemede çözülmek zorunda değildir. Dosyanın maliyetini, süresini ve ilişkinin geleceğini birlikte değerlendirerek en uygun çözüm yolunu seçeriz.",
    scope: [
      "Ticari alacak ve tazminat davaları",
      "Zorunlu ve ihtiyari arabuluculuk süreçleri",
      "İSTAC, ICC ve benzeri kurumsal tahkim yargılamaları",
      "Yabancı mahkeme ve hakem kararlarının tanınması ve tenfizi",
      "İhtiyati tedbir ve ihtiyati haciz talepleri",
      "İcra ve iflas hukuku takipleri",
    ],
    forWhom: ["Ticari alacağını tahsil etmek isteyen şirketler", "Uluslararası sözleşmelerin tarafları", "Ortaklık uyuşmazlığı yaşayan pay sahipleri"],
    documents: ["Uyuşmazlığa konu sözleşme ve ekleri", "Fatura, irsaliye ve ödeme kayıtları", "Taraflar arasındaki yazışmalar", "Varsa ihtarname ve cevapları"],
    approach: [
      { t: "Ön değerlendirme", d: "Talebin dayanağını, ispat durumunu ve olası süreyi açıkça değerlendiririz." },
      { t: "Yol seçimi", d: "Arabuluculuk, tahkim veya dava seçeneklerini maliyet ve süre açısından karşılaştırırız." },
      { t: "Yürütme", d: "Seçilen yolda dilekçe, delil ve duruşma süreçlerini planlı biçimde yürütürüz." },
    ],
  },
  {
    slug: "kurumsal-is-hukuku",
    no: "06",
    title: "Kurumsal İş Hukuku",
    short: "İş sözleşmeleri, yeniden yapılanma ve işe iade süreçleri; işverenler için önleyici danışmanlık.",
    lead:
      "İş hukukundaki uyuşmazlıkların çoğu, belgelenmemiş bir uygulamadan ya da eksik bir fesih prosedüründen doğar. Önleyici bir yapı, hem çalışanı hem işvereni korur.",
    scope: [
      "İş sözleşmeleri, rekabet yasağı ve gizlilik hükümleri",
      "Fesih süreçleri ve savunma alma prosedürleri",
      "İşe iade ve işçilik alacağı davaları",
      "Toplu işten çıkarma ve yeniden yapılanma",
      "Personel yönetmeliği ve disiplin prosedürleri",
      "Uzaktan çalışma ve esnek çalışma düzenlemeleri",
    ],
    forWhom: ["İnsan kaynakları ekipleri", "Yeniden yapılanma sürecindeki şirketler", "Yabancı çalışan istihdam eden işverenler"],
    documents: ["Örnek iş sözleşmesi ve ekleri", "Personel yönetmeliği", "Gündemdeki fesih veya uyuşmazlığa ait yazışmalar", "Bordro ve puantaj örnekleri"],
    approach: [
      { t: "Mevcut durum", d: "Sözleşme, yönetmelik ve uygulamaları birlikte inceleriz." },
      { t: "Önleyici düzen", d: "Fesih ve disiplin süreçleri için adım adım prosedürler hazırlarız." },
      { t: "Uyuşmazlık", d: "Arabuluculuk ve dava süreçlerinde işvereni temsil ederiz." },
    ],
  },
];

const IMAGES: Record<string, string> = {
  "ticaret-ve-sirketler-hukuku": "/img/toplanti.jpg",
  "ceza-ve-ekonomik-suclar": "/img/adalet.jpg",
  "kurumsal-uyum-ve-kvkk": "/img/atriyum.jpg",
  "birlesme-ve-satin-alma": "/img/imza.jpg",
  "uyusmazlik-ve-tahkim": "/img/sutunlar.jpg",
  "kurumsal-is-hukuku": "/img/salon.jpg",
};
export const areaImage = (slug: string) => IMAGES[slug] || "/img/kitaplar.jpg";

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
