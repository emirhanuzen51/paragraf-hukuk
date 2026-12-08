import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areaImage, areas, getArea } from "@/lib/areas";
import { PageHero } from "@/components/page";
import { Reveal } from "@/components/motion";
import { Closing } from "@/components/home";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.short, alternates: { canonical: `/calisma-alanlari/${a.slug}` } };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const i = areas.indexOf(a);
  const next = areas[(i + 1) % areas.length];

  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/#alanlar", label: "Çalışma alanları" }, { href: `/calisma-alanlari/${a.slug}`, label: a.title }]}
        kicker={`§ ${a.no} · Çalışma alanı`}
        title={a.title}
        lead={a.lead}
        image={areaImage(a.slug)}
      />

      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mute">Kapsam</h2>
            <ul className="mt-6 border-t border-forest/10">
              {a.scope.map((s, k) => (
                <Reveal key={s} delay={k * 0.05}>
                  <li className="flex gap-6 border-b border-forest/10 py-5 text-[17px] leading-snug">
                    <span className="font-mono text-[12px] leading-7 text-copper">{String(k + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                </Reveal>
              ))}
            </ul>

            <h2 className="mt-20 font-mono text-[11px] uppercase tracking-[0.24em] text-mute">Nasıl çalışırız</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {a.approach.map((s, k) => (
                <div key={s.t} className="rounded-[1.25rem] border border-forest/10 bg-white p-6 lift">
                  <span className="font-mono text-[11px] text-copper">0{k + 1}</span>
                  <h3 className="mt-6 text-lg font-medium tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-mute">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28 lg:space-y-6">
              <div className="rounded-[1.5rem] border border-forest/10 bg-white p-7 lift">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mute">Kime yönelik</h2>
                <ul className="mt-5 space-y-3 text-[15px] text-ink/80">
                  {a.forWhom.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="text-copper">§</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-6 overflow-hidden rounded-[1.5rem] bg-mint-2 p-7 text-ink lg:mt-0">
                <div className="ruled absolute inset-0 opacity-70" aria-hidden />
                <div className="relative">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mute">İlk görüşmeye getirin</h2>
                  <ul className="mt-5 space-y-3 text-[14.5px] leading-snug">
                    {a.documents.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span className="mt-[2px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-[10px] text-forest">✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Link href="/iletisim#form" className="mt-7 flex h-12 items-center justify-center rounded-full bg-forest text-[14px] font-semibold text-canvas">
                    Ön görüşme talebi
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Link href={`/calisma-alanlari/${next.slug}`} data-cursor="Sonraki" className="group block border-t border-forest/10 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mute">Sonraki alan · § {next.no}</p>
            <p className="mt-4 text-[clamp(2rem,5vw,4.4rem)] font-serif font-light leading-none tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-4">{next.title}</p>
          </div>
          <span className="text-4xl text-ink/45 transition-all duration-500 group-hover:rotate-45 group-hover:text-forest">↗</span>
        </div>
      </Link>
      <Closing />
    </>
  );
}
