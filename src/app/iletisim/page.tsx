import type { Metadata } from "next";
import { site, whatsappUrl } from "@/lib/site";
import { PageHero } from "@/components/page";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "İletişim ve Ön Görüşme",
  description: `${site.fullName} ile ön görüşme talebi oluşturun. ${site.address}.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const rows = [
    { k: "Adres", v: site.address },
    { k: "Telefon", v: site.phoneDisplay, href: site.phoneHref },
    { k: "E-posta", v: site.email, href: `mailto:${site.email}` },
    { k: "KEP", v: site.kep },
    { k: "Çalışma saatleri", v: site.hours },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/iletisim", label: "İletişim" }]} kicker="§ İletişim" title="Ön görüşme" accent="talebi." lead="Formu doldurun; bilgileriniz WhatsApp veya e-posta ile iletilmek üzere hazırlanır. Talebinize aynı iş günü içinde dönüş yapmayı hedefleriz." />
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <dl className="border-t border-forest/10">
                {rows.map((r) => (
                  <div key={r.k} className="border-b border-forest/10 py-5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">{r.k}</dt>
                    <dd className="mt-2 text-[16px] leading-relaxed text-ink/85">{r.href ? <a href={r.href} className="hover:text-forest">{r.v}</a> : r.v}</dd>
                  </div>
                ))}
              </dl>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-8 flex h-14 items-center justify-center rounded-full border border-forest/20 font-medium transition-colors hover:border-forest">
                WhatsApp üzerinden yazın
              </a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex h-14 items-center justify-center rounded-full border border-forest/20 font-medium transition-colors hover:border-forest">
                Yol tarifi
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
