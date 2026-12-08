export type Block = { h?: string; p?: string; list?: string[] };
export type Article = {
  slug: string;
  no: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  body: Block[];
};

/**
 * Bilgilendirme yazıları. Yayından önce sorumlu avukat tarafından
 * güncel mevzuat ve içtihada göre gözden geçirilmelidir.
 */
export const articles: Article[] = [
  {
    slug: "ticari-davalarda-zorunlu-arabuluculuk",
    no: "01",
    category: "Uyuşmazlık Çözümü",
    title: "Ticari davalarda zorunlu arabuluculuk: dava açmadan önce bilinmesi gerekenler",
    excerpt: "Konusu bir miktar paranın ödenmesi olan ticari alacak ve tazminat taleplerinde arabulucuya başvurmak, dava şartıdır.",
    date: "2026-10-14",
    minutes: 5,
    body: [
      { p: "6102 sayılı Türk Ticaret Kanunu'nun 5/A maddesiyle, 1 Ocak 2019 tarihinden itibaren açılan ve konusu bir miktar paranın ödenmesi olan alacak ile tazminat talepleri hakkındaki ticari davalarda arabulucuya başvurulmuş olması dava şartı haline gelmiştir." },
      { h: "Hangi davalar kapsamda?", p: "Kapsamın belirlenmesinde iki ölçüt öne çıkar: davanın ticari dava niteliği taşıması ve talebin bir miktar paranın ödenmesine yönelik olması. Örneğin cari hesap alacağı, ödenmeyen fatura bedeli veya sözleşmeye aykırılıktan doğan tazminat talepleri bu kapsamda değerlendirilir." },
      { h: "Başvurmadan önce hazırlık", list: ["Talebin dayanağı olan sözleşme, fatura ve yazışmaları bir araya getirin.", "Alacağın hesabını ve faiz başlangıç tarihlerini netleştirin.", "Karşı tarafın güncel adres ve yetkili bilgilerini doğrulayın.", "Uzlaşma için kabul edilebilir bir alt sınır belirleyin."] },
      { h: "Süreç nasıl işler?", p: "Başvuru, kural olarak karşı tarafın yerleşim yerindeki arabuluculuk bürosuna yapılır. Arabulucu, görevlendirildiği tarihten itibaren kanunda öngörülen süre içinde görüşmeleri tamamlar; zorunlu hallerde bu süre sınırlı ölçüde uzatılabilir. Anlaşma sağlanırsa düzenlenen tutanak, belirli koşullarla ilam niteliğinde belge sayılabilir." },
      { h: "Dikkat edilmesi gereken nokta", p: "Arabuluculuk görüşmeleri bir formalite olarak görülmemelidir. Görüşmelerde ortaya konan tutum ve sunulan teklifler, dava sürecindeki stratejiyi de etkiler. Bu nedenle başvuru öncesinde talebin hukuki değerlendirmesinin yapılması yararlıdır." },
    ],
  },
  {
    slug: "kvkk-veri-ihlali-bildirimi",
    no: "02",
    category: "Kurumsal Uyum",
    title: "Kişisel veri ihlalinde ilk 72 saat: Kurul'a bildirim ve iç süreç",
    excerpt: "Veri ihlali öğrenildiğinde Kurul'a en kısa sürede ve en geç 72 saat içinde bildirim yapılması beklenir. Hazırlıksız kurumlar için bu süre çok kısadır.",
    date: "2026-09-02",
    minutes: 6,
    body: [
      { p: "6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 12. maddesi, işlenen kişisel verilerin kanuni olmayan yollarla başkaları tarafından elde edilmesi halinde veri sorumlusunun bu durumu en kısa sürede ilgilisine ve Kurul'a bildirmesini öngörür. Kurul, bu sürenin ihlalin öğrenilmesinden itibaren en geç 72 saat olarak uygulanacağını kararıyla açıklamıştır." },
      { h: "İlk saatlerde yapılması gerekenler", list: ["İhlali tespit eden kişinin hemen bildirim yapabileceği tek bir iç kanal belirleyin.", "Etkilenen sistemleri ve veri kategorilerini kayıt altına alın.", "Teknik ekiple birlikte ihlalin kapsamını ve devam edip etmediğini netleştirin.", "Tüm adımları tarih ve saatiyle belgeleyin."] },
      { h: "Bildirimde hangi bilgiler yer alır?", p: "Kurul'un yayımladığı bildirim formunda ihlalin tarihi ve tespit edilme şekli, etkilenen kişi ve kayıt sayısı, veri kategorileri, olası sonuçlar ve alınan önlemler gibi bilgiler istenir. Bu bilgilerin bir kısmı ilk anda tam olarak bilinemeyebilir; bu durumda bilgiler sonradan tamamlanabilir." },
      { h: "İlgili kişilere bildirim", p: "İhlalden etkilenen kişilere de makul en kısa sürede, açık ve sade bir dille bildirim yapılması gerekir. Bildirimde ihlalin olası sonuçları, alınan önlemler ve kişinin başvurabileceği iletişim kanalı yer almalıdır." },
      { h: "Önceden hazırlık", p: "Bir veri ihlali müdahale planı; sorumluları, iletişim zincirini, karar noktalarını ve hazır bildirim taslaklarını içermelidir. Plan, yılda en az bir kez masa başı tatbikatla sınanmalıdır." },
    ],
  },
  {
    slug: "yonetim-kurulu-uyelerinin-sorumlulugu",
    no: "03",
    category: "Şirketler Hukuku",
    title: "Yönetim kurulu üyelerinin sorumluluğu: kararları doğru belgelemenin önemi",
    excerpt: "Türk Ticaret Kanunu, kanundan ve esas sözleşmeden doğan yükümlülüklerini kusurlarıyla ihlal eden yöneticilerin şirkete, pay sahiplerine ve alacaklılara karşı sorumlu olacağını düzenler.",
    date: "2026-07-21",
    minutes: 7,
    body: [
      { p: "6102 sayılı Türk Ticaret Kanunu'nun 553. maddesi; kurucuların, yönetim kurulu üyelerinin, yöneticilerin ve tasfiye memurlarının, kanundan ve esas sözleşmeden doğan yükümlülüklerini kusurlarıyla ihlal etmeleri halinde şirkete, pay sahiplerine ve şirket alacaklılarına karşı verdikleri zarardan sorumlu olacağını düzenler." },
      { h: "Özen yükümlülüğü", p: "Kanun, yönetim kurulu üyelerinden görevlerini tedbirli bir yöneticinin özeniyle yerine getirmelerini bekler. Bu ölçüt, kararın sonucundan çok kararın nasıl alındığına odaklanır: yeterli bilgiye dayanılıp dayanılmadığı, risklerin tartışılıp tartışılmadığı ve çıkar çatışmasının gözetilip gözetilmediği." },
      { h: "Belgeleme neden önemli?", list: ["Karar öncesinde incelenen raporlar ve görüşler tutanağa eklenmelidir.", "Muhalif görüşler ve gerekçeleri açıkça yazılmalıdır.", "Çıkar çatışması bulunan üyenin toplantıya katılmadığı belirtilmelidir.", "Görev dağılımı ve yetki devri yazılı bir iç yönergeyle düzenlenmelidir."] },
      { h: "Yetki devri ve iç yönerge", p: "Esas sözleşmede hüküm bulunması ve iç yönerge düzenlenmesi halinde yönetim yetkisi kısmen veya tamamen devredilebilir. Usulüne uygun bir devirde, yetkiyi devreden üyelerin sorumluluğu kural olarak seçim ve denetimde gösterilen özenle sınırlı kalır." },
      { h: "Sonuç", p: "Sorumluluk riskini azaltmanın en etkili yolu, kararların alınma sürecini düzenli ve izlenebilir hale getirmektir. Bu, hem yöneticileri hem şirketi korur." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
