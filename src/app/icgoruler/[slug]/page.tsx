import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle } from "@/lib/articles";
import { disclaimer, site } from "@/lib/site";
import { PageHero, ReadingBar } from "@/components/page";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/icgoruler/${a.slug}` }, openGraph: { type: "article", publishedTime: a.date } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.date, author: { "@type": "Organization", name: site.fullName }, inLanguage: "tr" };

  return (
    <>
      <ReadingBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/#icgoruler", label: "İçgörüler" }]} kicker={`${a.category} · ${formatDate(a.date)} · ${a.minutes} dk okuma`} title={a.title} />

      <article className="bg-white px-5 py-20 text-ink sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ink/50 lg:sticky lg:top-28">
              <p>Not § {a.no}</p>
              <p className="mt-4 normal-case tracking-normal text-ink/60">{disclaimer}</p>
            </div>
          </aside>
          <div className="max-w-[68ch] lg:col-span-8 lg:col-start-5">
            <p className="text-[clamp(1.25rem,2vw,1.55rem)] font-medium leading-snug tracking-[-0.015em]">{a.excerpt}</p>
            <div className="mt-12 space-y-10">
              {a.body.map((b, k) => (
                <div key={k}>
                  {b.h && <h2 className="mb-4 text-[1.5rem] font-semibold tracking-[-0.02em]">{b.h}</h2>}
                  {b.p && <p className="font-serif text-[1.18rem] leading-[1.75] text-ink/85">{b.p}</p>}
                  {b.list && (
                    <ul className="space-y-3 border-l-2 border-forest pl-6">
                      {b.list.map((l) => (
                        <li key={l} className="font-serif text-[1.12rem] leading-relaxed text-ink/85">{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-16 border-t border-ink/15 pt-8">
              <p className="text-[15px] leading-relaxed text-ink/70">Dosyanıza özgü bir değerlendirme için ön görüşme talep edebilirsiniz.</p>
              <Link href="/iletisim#form" className="mt-5 inline-flex h-12 items-center rounded-full bg-forest px-7 text-[14px] font-semibold text-canvas">Ön görüşme talebi</Link>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-stone px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.24em] text-mute">Diğer notlar</p>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/icgoruler/${o.slug}`} data-cursor="Oku" className="group rounded-[1.5rem] border border-forest/10 bg-white p-8 transition-colors hover:bg-mint-2 lift">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">{o.category}</span>
                <p className="mt-4 font-serif text-[1.5rem] font-light leading-tight">{o.title}</p>
                <p className="mt-6 font-mono text-[11px] text-mute">{formatDate(o.date)} · {o.minutes} dk</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
