# Paragraf Hukuk Ortaklığı — Aydınlık Kurumsal Hukuk Sitesi

RealWeb vitrinindeki **Avukat 02** tasarım taslağı. Ticaret, ceza ve kurumsal uyum alanlarında çalışan bir hukuk ortaklığı için hazırlanmış, kurgusal bir örnek sitedir.

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Lenis

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Tasarım dili
- **Renkler:** sıcak beyaz `#FAF8F4`, taş `#F1ECE3`, hukuk yeşili `#0F3D33`, nane `#DDE9E2`, bakır `#9C4B29`
- **Yazı tipleri:** Newsreader (başlıklar), Inter Tight (metin), IBM Plex Mono (etiketler)
- **Simge:** § işareti. Logoda, açılış mühründe ve bölüm numaralarında kullanılır.

## Öne çıkanlar
- **Dosya Yol Haritası:** ziyaretçi altı durumdan birini seçer (ödenmeyen alacak, ifade çağrısı, şirket kuruluşu, veri ihlali, satın alma, işten çıkış). Seçimden sonra adımlar, tipik süreler ve ilk görüşmeye getirilecek belgeler çizilen bir yol üzerinde açılır.
- **Karartma çubuğu hareketi:** başlıklar sansürlü belge çubuklarıyla açılır. Çalışma ilkelerindeki karartılmış satırlar imleç üzerine gelince (dokunmatik ekranda görününce) kalkar.
- **Canlı büro durumu:** İstanbul saatine göre "açık / kapalı" bilgisi gösterilir.
- **Dosya dizini:** çalışma alanı satırlarında imleci izleyen kapsam kartı bulunur. Mobilde akordeon olarak açılır.
- **Yöntem bölümü:** yapışkan sayaçla beş aşamalı dosya akışı.
- **Büro galerisi:** yatay parallaks fotoğraflar.
- **Ön görüşme formu:** konu, aciliyet ve görüşme tercihi seçilir. Talep WhatsApp veya e-posta ile gönderilmek üzere hazırlanır; sunucuda veri saklanmaz.
- **Alt sayfalar:** 6 çalışma alanı sayfası, 3 mevzuat notu (okuma ilerleme çubuklu), iletişim, KVKK ve özel 404.
- **SEO:** LegalService ve Article yapılandırılmış verisi, otomatik OG görseli, site haritası, robots.

## Yayından önce
- `src/lib/site.ts`: büro adı, adres, telefon, e-posta ve KEP **kurgusaldır**.
- `src/lib/team.ts`: ekip isimleri **kurgusaldır**.
- `src/lib/articles.ts` ve `src/lib/roadmap.ts`: metinler sorumlu avukat tarafından güncel mevzuata göre gözden geçirilmelidir.
- **TBB Reklam Yasağı Yönetmeliği:** müvekkil yorumu, dava başarısı, referans veya üstünlük iddiası **eklenmemelidir**. Site bu ilkeyle tasarlanmıştır.
- `kvkk` metni büronun gerçek veri işleme faaliyetlerine göre güncellenmelidir.

Fotoğraflar Unsplash lisanslıdır ve tanınabilir kişi içermez.
