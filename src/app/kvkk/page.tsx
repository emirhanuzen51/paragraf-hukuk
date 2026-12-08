import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };

const sections = [
  { h: "Veri sorumlusu", p: `6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu ${site.fullName}'dır (${site.address}).` },
  { h: "İşlenen veriler", p: "Ön görüşme formu aracılığıyla ad soyad, telefon numarası, isteğe bağlı olarak e-posta adresi ve tarafınızca yazılan kısa not işlenir. Bu sitede ziyaretçi davranışını izleyen çerez veya analiz aracı kullanılmamaktadır." },
  { h: "İşleme amaçları", p: "Veriler, ön görüşme talebinizin değerlendirilmesi, sizinle iletişime geçilmesi ve randevu planlaması amaçlarıyla sınırlı olarak işlenir." },
  { h: "Hukuki sebep", p: "Kişisel verileriniz, Kanun'un 5. maddesinin 2. fıkrasının (c) bendi uyarınca bir sözleşmenin kurulmasıyla doğrudan ilgili olması ve (f) bendi uyarınca meşru menfaat hukuki sebeplerine dayanılarak işlenir." },
  { h: "Aktarım", p: "Form bilgileri sitede saklanmaz; tercihinize göre WhatsApp veya e-posta hizmeti aracılığıyla büroya iletilir. Bu hizmetlerin kendi gizlilik koşulları geçerlidir." },
  { h: "Haklarınız", p: `Kanun'un 11. maddesi kapsamındaki haklarınıza ilişkin taleplerinizi ${site.email} adresine veya ${site.kep} KEP adresine iletebilirsiniz.` },
];

export default function KvkkPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/kvkk", label: "KVKK" }]} kicker="§ Aydınlatma metni" title="Kişisel verilerin" accent="korunması." />
      <section className="bg-white px-5 py-20 text-ink sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[68ch] space-y-10">
          {sections.map((s, i) => (
            <div key={s.h}>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-copper">§ {i + 1}</p>
              <h2 className="mt-2 text-[1.5rem] font-semibold tracking-[-0.02em]">{s.h}</h2>
              <p className="mt-3 font-serif text-[1.15rem] leading-[1.75] text-ink/85">{s.p}</p>
            </div>
          ))}
          <p className="border-t border-ink/15 pt-6 text-[13px] text-ink/55">Bu metin bir taslaktır; yayına almadan önce büronun gerçek veri işleme faaliyetlerine göre güncellenmelidir.</p>
        </div>
      </section>
    </>
  );
}
