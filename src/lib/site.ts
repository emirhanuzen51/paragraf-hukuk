/**
 * BÜRO BİLGİLERİ — tek kaynak.
 * Bu bir tasarım taslağıdır: ad, adres, telefon ve e-posta kurgusaldır.
 * Yayına almadan önce gerçek büro bilgileriyle değiştirin.
 */
export const site = {
  name: "Paragraf",
  fullName: "Paragraf Hukuk Ortaklığı",
  short: "Paragraf Hukuk",
  city: "İstanbul",
  district: "Levent",
  address: "Büyükdere Caddesi No: 000, Kat 12, Levent / İstanbul",
  phoneDisplay: "0 (212) 000 00 00",
  phoneHref: "tel:+902120000000",
  whatsapp: "905000000000",
  email: "iletisim@paragrafhukuk.com.tr",
  kep: "paragrafhukuk@hs01.kep.tr",
  hours: "Hafta içi 09.00 – 18.30 · Randevu ile",
  languages: ["Türkçe", "İngilizce", "Almanca"],
  bar: "İstanbul Barosu",
  site: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://paragraf-hukuk.vercel.app",
};

export const nav = [
  { href: "/#alanlar", label: "Çalışma Alanları" },
  { href: "/#yol-haritasi", label: "Yol Haritası" },
  { href: "/#yontem", label: "Yöntem" },
  { href: "/#ekip", label: "Ekip" },
  { href: "/#icgoruler", label: "İçgörüler" },
  { href: "/iletisim", label: "İletişim" },
];

export function whatsappUrl(text?: string) {
  const t = text || `Merhaba, ${site.fullName} web sitesi üzerinden yazıyorum. Ön görüşme talep etmek istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;
}

/** Baro reklam yasağına uygunluk notu — her sayfanın altında görünür. */
export const disclaimer =
  "Bu sitedeki içerikler yalnızca genel bilgilendirme amaçlıdır; hukuki görüş veya danışmanlık yerine geçmez. Site, Türkiye Barolar Birliği Meslek Kuralları ve Reklam Yasağı Yönetmeliği gözetilerek hazırlanmıştır.";
