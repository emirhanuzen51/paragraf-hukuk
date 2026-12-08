/**
 * DOSYA YOL HARİTASI — ziyaretçinin durumuna göre genel süreç özeti.
 * Genel bilgilendirme amaçlıdır; her dosyanın koşulları farklıdır.
 */
export type Situation = {
  id: string;
  label: string;
  icon: string;
  area: string; // areas.ts slug
  summary: string;
  steps: { t: string; d: string; when: string }[];
  docs: string[];
};

export const situations: Situation[] = [
  {
    id: "alacak",
    label: "Ticari alacağım ödenmiyor",
    icon: "₺",
    area: "uyusmazlik-ve-tahkim",
    summary: "Ödenmeyen fatura, cari hesap veya sözleşme bedeli için izlenebilecek genel yol.",
    steps: [
      { t: "Belgelerin toplanması", d: "Sözleşme, fatura, irsaliye, ödeme kayıtları ve yazışmalar bir araya getirilir; alacağın hesabı netleştirilir.", when: "1–3 gün" },
      { t: "Yol seçimi", d: "Alacağın niteliğine göre arabuluculuk, ilamsız icra takibi veya ihtiyati haciz seçenekleri karşılaştırılır.", when: "Ön değerlendirme" },
      { t: "Zorunlu arabuluculuk", d: "Konusu bir miktar para olan ticari davalarda dava açmadan önce arabulucuya başvurulur (TTK m. 5/A).", when: "Kural olarak 6 hafta, +2 hafta uzatma" },
      { t: "Anlaşma veya dava", d: "Anlaşma sağlanırsa tutanak düzenlenir; sağlanamazsa son tutanakla birlikte ticaret mahkemesinde dava açılır.", when: "Dosyaya göre" },
    ],
    docs: ["Sözleşme ve ekleri", "Fatura ve irsaliyeler", "Cari hesap ekstresi", "E-posta ve yazışmalar"],
  },
  {
    id: "ifade",
    label: "İfadeye çağrıldım",
    icon: "§",
    area: "ceza-ve-ekonomik-suclar",
    summary: "Kolluk veya savcılıktan ifade çağrısı aldığınızda hazırlıklı olmak için genel adımlar.",
    steps: [
      { t: "Çağrının incelenmesi", d: "Çağrı belgesinde hangi sıfatla (şüpheli, tanık) ve hangi dosya kapsamında çağrıldığınız kontrol edilir.", when: "Aynı gün" },
      { t: "Müdafi ile görüşme", d: "Şüpheli sıfatıyla ifade verirken müdafi yardımından yararlanma ve susma hakkınız bulunur. Haklar ve olası sorular önceden konuşulur.", when: "İfadeden önce" },
      { t: "İfade", d: "İfade müdafi eşliğinde verilir; tutanak imzalanmadan önce dikkatle okunur, eksik veya hatalı kısımlar düzeltilir.", when: "Belirtilen tarih" },
      { t: "Dosya takibi", d: "Soruşturmanın seyri izlenir; gerekirse delil sunma, itiraz veya uzlaştırma süreçleri planlanır.", when: "Süreç boyunca" },
    ],
    docs: ["Çağrı belgesi veya tebligat", "Kimlik belgesi", "Olayla ilgili yazışma ve kayıtlar", "Varsa önceki ifade örnekleri"],
  },
  {
    id: "sirket",
    label: "Şirket kuruyorum, ortak alıyorum",
    icon: "◇",
    area: "ticaret-ve-sirketler-hukuku",
    summary: "Ortaklık yapısını baştan doğru kurmak, ileride çıkabilecek uyuşmazlıkları önler.",
    steps: [
      { t: "Yapı seçimi", d: "Anonim veya limited şirket; sermaye, pay dağılımı ve yönetim modeli iş planına göre belirlenir.", when: "1. hafta" },
      { t: "Pay sahipleri sözleşmesi", d: "Devir kısıtları, önalım, birlikte satış ve oy anlaşmaları gibi hükümler yazılı hale getirilir.", when: "1–2. hafta" },
      { t: "Esas sözleşme ve tescil", d: "Esas sözleşme hazırlanır, MERSİS üzerinden başvuru yapılır ve ticaret siciline tescil edilir.", when: "Sicil sürecine göre" },
      { t: "İlk kararlar", d: "Yönetim kurulu görev dağılımı, imza yetkileri ve iç yönerge gibi ilk kurumsal kararlar alınır.", when: "Tescil sonrası" },
    ],
    docs: ["Ortakların kimlik ve adres bilgileri", "Planlanan sermaye ve pay dağılımı", "Faaliyet konusu", "Varsa yatırımcı ile ön anlaşma"],
  },
  {
    id: "veri",
    label: "Veri ihlali yaşadık",
    icon: "⌁",
    area: "kurumsal-uyum-ve-kvkk",
    summary: "Kişisel veri ihlalinde süre kısadır; ilk saatlerdeki adımlar sonrasını belirler.",
    steps: [
      { t: "İç bildirim ve kayıt", d: "İhlal tek bir iç kanala bildirilir; tespit anı ve atılan her adım tarih-saatiyle kaydedilir.", when: "0. saat" },
      { t: "Kapsam tespiti", d: "Etkilenen sistemler, veri kategorileri ve kişi sayısı teknik ekiple birlikte belirlenir.", when: "İlk 24 saat" },
      { t: "Kurul'a bildirim", d: "Kişisel Verileri Koruma Kurulu'na, ihlalin öğrenilmesinden itibaren en geç 72 saat içinde bildirim yapılır.", when: "En geç 72 saat" },
      { t: "İlgili kişilere bildirim", d: "Etkilenen kişilere makul en kısa sürede, açık bir dille bilgi verilir; kök neden analizi yapılır.", when: "Makul en kısa süre" },
    ],
    docs: ["Olay tespit kaydı", "Etkilenen sistem listesi", "Veri envanteri", "Hizmet sağlayıcı sözleşmeleri"],
  },
  {
    id: "satin-alma",
    label: "Bir şirketi satın alıyoruz",
    icon: "⇄",
    area: "birlesme-ve-satin-alma",
    summary: "Satın alma işlemlerinde değer, incelemenin derinliğinde ve sözleşmedeki güvencelerde saklıdır.",
    steps: [
      { t: "Gizlilik ve niyet mektubu", d: "Gizlilik sözleşmesi imzalanır; fiyat mekanizması ve münhasırlık gibi temel şartlar niyet mektubunda belirlenir.", when: "1–2. hafta" },
      { t: "Hukuki inceleme", d: "Şirketin kurumsal yapısı, sözleşmeleri, davaları, çalışanları ve izinleri incelenir; bulgu raporu hazırlanır.", when: "Kapsama göre birkaç hafta" },
      { t: "Sözleşme müzakeresi", d: "Pay devri sözleşmesi; beyan ve tekeffüller, tazmin ve kapanış şartlarıyla müzakere edilir.", when: "İnceleme ile paralel" },
      { t: "İzinler ve kapanış", d: "Eşikler aşılıyorsa Rekabet Kurumu izni alınır; kapanış belgeleri imzalanır ve devir tamamlanır.", when: "İzin sürecine göre" },
    ],
    docs: ["İşlemin özet yapısı", "Varsa niyet mektubu", "Hedef şirketin temel belgeleri", "İşlem takvimi"],
  },
  {
    id: "is",
    label: "Bir çalışanla yollar ayrılıyor",
    icon: "↗",
    area: "kurumsal-is-hukuku",
    summary: "Fesih sürecinde usule uyulması, işe iade ve alacak uyuşmazlıklarının önüne geçer.",
    steps: [
      { t: "Fesih nedeninin belgelenmesi", d: "Geçerli veya haklı nedene dayanak olan olaylar, uyarılar ve performans kayıtları derlenir.", when: "Fesihten önce" },
      { t: "Savunma alınması", d: "Çalışanın davranışı veya verimi ile ilgili nedenlerle fesihte, kural olarak önce yazılı savunması alınır (İş K. m. 19).", when: "Fesihten önce" },
      { t: "Yazılı fesih bildirimi", d: "Fesih nedeni açık ve kesin biçimde yazılır; kıdeme göre ihbar süreleri ve ödemeler hesaplanır (İş K. m. 17).", when: "Fesih günü" },
      { t: "Olası uyuşmazlık", d: "İşe iade ve işçilik alacağı taleplerinde dava öncesi zorunlu arabuluculuk aşaması yürütülür.", when: "Talep halinde" },
    ],
    docs: ["İş sözleşmesi", "Personel özlük dosyası", "Uyarı ve tutanaklar", "Son bordrolar"],
  },
];
