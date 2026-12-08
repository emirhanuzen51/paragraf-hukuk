"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { areas } from "@/lib/areas";
import { articles, formatDate } from "@/lib/articles";
import { team, initialsOf } from "@/lib/team";
import { site, whatsappUrl } from "@/lib/site";
import { situations } from "@/lib/roadmap";
import { ease, Kicker, Lines, Magnetic, Redact, Reveal, ScrollWords } from "./motion";

const H2 = "font-serif text-[clamp(2.5rem,5.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.03em]";

/* ───────────────────────── Kayan alan şeridi ───────────────────────── */
export function Ticker() {
  const items = [...areas, ...areas];
  return (
    <div className="marquee-wrap overflow-hidden bg-forest py-5 text-canvas" aria-hidden>
      <div className="marquee">
        {items.map((a, i) => (
          <span key={i} className="flex items-center whitespace-nowrap px-7 font-serif text-[clamp(1.2rem,2.1vw,1.7rem)] font-light">
            {a.title}
            <span className="ml-14 italic text-copper-soft">§</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Yaklaşım ───────────────────────── */
const FACTS = [
  { k: "Yazılı strateji", v: "Her dosyada, işe başlamadan önce yazılı strateji notu", icon: "✎" },
  { k: "Tek sorumlu ortak", v: "Dosyanın başından sonuna aynı ortak ve aynı ekip", icon: "◎" },
  { k: "Ücret sözleşmesi", v: "Kapsam ve ücret, çalışma başlamadan yazılı olarak", icon: "₺" },
  { k: "Çalışma dilleri", v: site.languages.join(" · "), icon: "A" },
];

export function Manifesto() {
  return (
    <section className="relative bg-canvas px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Kicker n="00">Yaklaşım</Kicker>
          <ScrollWords
            className="font-serif text-[clamp(1.9rem,4vw,3.7rem)] font-light leading-[1.12] tracking-[-0.025em] text-ink"
            text="Hukuki risk çoğu zaman bir davadan çok önce başlar: bir sözleşme maddesinde, bir yönetim kurulu kararında, bir e-postada. Biz dosyaya o *noktadan *bakarız."
          />
        </div>
        <Reveal className="lg:col-span-4" delay={0.1}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image src="/img/imza.jpg" alt="Ahşap masa üzerinde belge imzalayan el" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-4 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">İlk adım</p>
              <p className="mt-1 text-[14px] font-medium leading-snug">İmzadan önce okunan bir madde, sonradan açılan bir davadan ucuzdur.</p>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 grid max-w-[1400px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <Reveal key={f.k} delay={i * 0.08}>
            <div className="group h-full rounded-[1.5rem] border border-forest/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-forest/25 lift">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint font-sans text-lg font-semibold text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-canvas">{f.icon}</span>
              <p className="mt-8 text-lg font-semibold tracking-tight">{f.k}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-mute">{f.v}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Dosya dizini (çalışma alanları) ───────────────────────── */
export function AreaIndex() {
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(0);
  const box = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 24 });
  const y = useSpring(0, { stiffness: 180, damping: 24 });
  const onMove = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    x.set(Math.max(e.clientX - r.left + 60, r.width * 0.5));
    y.set(e.clientY - r.top - 150);
  };

  return (
    <section id="alanlar" className="relative scroll-mt-20 bg-stone px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Kicker n="01">Dosya dizini</Kicker>
            <Lines className={H2} lines={["Çalışma", <em key="a" className="text-forest">alanlarımız.</em>]} />
          </div>
          <p className="max-w-sm text-[15.5px] leading-relaxed text-mute">Altı alan, tek yöntem. Her başlığın altında kapsam, kime yönelik olduğu ve ilk görüşmeye getirmeniz faydalı belgeler yer alıyor.</p>
        </div>

        <div ref={box} className="relative" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
          <ul className="overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white lift">
            {areas.map((a, i) => (
              <li key={a.slug} className="border-b border-forest/10 last:border-0">
                <Link href={`/calisma-alanlari/${a.slug}`} data-cursor="Aç" onPointerEnter={() => setActive(i)} className="group relative hidden grid-cols-12 items-center gap-6 px-10 py-8 lg:grid">
                  <span className="absolute inset-0 origin-left scale-x-0 bg-mint-2 transition-transform duration-500 ease-[var(--ease-ink)] group-hover:scale-x-100" />
                  <span className="relative col-span-1 font-mono text-[12px] text-copper">§ {a.no}</span>
                  <span className="relative col-span-6 font-serif text-[clamp(1.7rem,2.6vw,2.5rem)] font-light tracking-[-0.02em] transition-all duration-500 ease-[var(--ease-ink)] group-hover:translate-x-3 group-hover:text-forest">{a.title}</span>
                  <span className="relative col-span-4 text-[14px] leading-relaxed text-mute">{a.short}</span>
                  <span className="relative col-span-1 grid h-11 w-11 place-items-center justify-self-end rounded-full border border-forest/15 text-forest transition-all duration-500 group-hover:rotate-45 group-hover:bg-forest group-hover:text-canvas">↗</span>
                </Link>

                <div className="lg:hidden">
                  <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-start gap-4 px-6 py-6 text-left">
                    <span className="mt-2 font-mono text-[11px] text-copper">§ {a.no}</span>
                    <span className="flex-1 font-serif text-[1.55rem] leading-tight tracking-[-0.01em]">{a.title}</span>
                    <span className={`mt-1 grid h-8 w-8 place-items-center rounded-full bg-mint text-forest transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                        <div className="px-6 pb-7 pl-[3.6rem]">
                          <p className="text-[15px] leading-relaxed text-mute">{a.short}</p>
                          <ul className="mt-4 space-y-2 text-[14px] text-ink/75">
                            {a.scope.slice(0, 3).map((s) => (
                              <li key={s} className="flex gap-3"><span className="text-copper">—</span>{s}</li>
                            ))}
                          </ul>
                          <Link href={`/calisma-alanlari/${a.slug}`} className="mt-5 inline-flex h-11 items-center rounded-full bg-forest px-5 text-[14px] font-semibold text-canvas">Alanı incele ↗</Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            ))}
          </ul>

          <motion.div style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[300px] lg:block" aria-hidden>
            <AnimatePresence mode="wait">
              {active !== null && (
                <motion.div key={active} initial={{ opacity: 0, rotate: -5, scale: 0.94 }} animate={{ opacity: 1, rotate: -2, scale: 1 }} exit={{ opacity: 0, rotate: 2, scale: 0.96 }} transition={{ duration: 0.35, ease }} className="relative overflow-hidden rounded-2xl bg-forest p-6 text-canvas shadow-[0_40px_80px_-30px_rgba(15,61,51,0.7)]">
                  <div className="flex items-center justify-between border-b border-canvas/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/60">
                    <span>Dosya § {areas[active].no}</span>
                    <span className="rounded-full bg-canvas/10 px-2 py-0.5 text-copper-soft">Kapsam</span>
                  </div>
                  <p className="mt-4 font-serif text-[1.35rem] leading-tight">{areas[active].title}</p>
                  <ul className="mt-4 space-y-1.5 text-[12.5px] leading-snug text-canvas/80">
                    {areas[active].scope.slice(0, 4).map((s) => (
                      <li key={s} className="flex gap-2"><span className="text-copper-soft">§</span>{s}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── İMZA ARAÇ: Dosya Yol Haritası ───────────────────────── */
export function Roadmap() {
  const [id, setId] = useState(situations[0].id);
  const s = situations.find((x) => x.id === id)!;
  const area = areas.find((a) => a.slug === s.area)!;
  useEffect(() => {
    const on = (e: Event) => setId((e as CustomEvent<string>).detail);
    window.addEventListener("pg:situation", on);
    return () => window.removeEventListener("pg:situation", on);
  }, []);

  return (
    <section id="yol-haritasi" className="relative scroll-mt-20 overflow-hidden bg-mint-2 px-5 py-28 sm:px-8 lg:py-36">
      <div aria-hidden className="gridlines absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker n="02">Dosya yol haritası</Kicker>
            <Lines className={H2} lines={["Durumunuzu seçin,", <>süreci <em key="a" className="text-forest">görün.</em></>]} />
          </div>
          <p className="text-[15.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Sık karşılaşılan altı durum için genel süreç, tipik süreler ve ilk görüşmeye getirmeniz faydalı belgeler. Genel bilgilendirme amaçlıdır.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Durumlar */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:col-span-4 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Durumlar">
            {situations.map((x, i) => {
              const on = x.id === id;
              return (
                <button key={x.id} role="tab" aria-selected={on} onClick={() => setId(x.id)} className={`group relative flex shrink-0 items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-500 lg:px-5 ${on ? "border-forest bg-forest text-canvas shadow-[0_20px_40px_-20px_rgba(15,61,51,0.6)]" : "border-forest/10 bg-white text-ink hover:border-forest/30"}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-sans text-lg font-semibold transition-colors ${on ? "bg-canvas/15 text-copper-soft" : "bg-mint text-forest"}`}>{x.icon}</span>
                  <span className="pr-2">
                    <span className={`block font-mono text-[10px] uppercase tracking-[0.16em] ${on ? "text-canvas/60" : "text-mute"}`}>Durum 0{i + 1}</span>
                    <span className="mt-0.5 block whitespace-nowrap text-[15px] font-semibold lg:whitespace-normal">{x.label}</span>
                  </span>
                  <span className={`ml-auto hidden text-lg transition-transform duration-500 lg:block ${on ? "translate-x-0 text-copper-soft" : "-translate-x-2 text-transparent"}`}>→</span>
                </button>
              );
            })}
          </div>

          {/* Yol */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={s.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }} className="rounded-[1.75rem] border border-forest/10 bg-white p-6 sm:p-10 lift">
                <div className="flex flex-col justify-between gap-4 border-b border-forest/10 pb-6 sm:flex-row sm:items-start">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">{area.title}</p>
                    <h3 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-tight tracking-[-0.02em]">{s.label}</h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-mute">{s.summary}</p>
                  </div>
                  <span className="shrink-0 self-start rounded-full bg-mint px-3 py-1.5 font-mono text-[11px] text-forest">{s.steps.length} adım</span>
                </div>

                <ol className="relative mt-8">
                  <svg className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-[2px] overflow-visible" preserveAspectRatio="none" viewBox="0 0 2 100" aria-hidden>
                    <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(15,61,51,0.12)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    <motion.line x1="1" y1="0" x2="1" y2="100" stroke="#0f3d33" strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
                  </svg>
                  {s.steps.map((st, i) => (
                    <motion.li key={st.t} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25 + i * 0.32, ease }} className="relative pb-8 pl-16 last:pb-0">
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.32, duration: 0.4, ease: [0.5, 0, 0.2, 1.4] }} className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-4 border-white bg-forest font-mono text-[12px] text-canvas shadow">
                        {i + 1}
                      </motion.span>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h4 className="text-[17px] font-semibold tracking-tight">{st.t}</h4>
                        <span className="rounded-full bg-copper-soft/45 px-2.5 py-0.5 font-mono text-[10.5px] text-copper">{st.when}</span>
                      </div>
                      <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-mute">{st.d}</p>
                    </motion.li>
                  ))}
                </ol>

                <div className="mt-8 grid gap-5 rounded-2xl bg-stone p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-mute">İlk görüşmeye getirin</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.docs.map((d) => (
                        <span key={d} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] text-ink/80">
                          <span className="text-forest">✓</span>{d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:flex-col">
                    <Link href={`/iletisim?konu=${encodeURIComponent(area.title)}#form`} className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-[14px] font-semibold text-canvas transition-colors hover:bg-forest-2">Bu konuda görüşme</Link>
                    <Link href={`/calisma-alanlari/${area.slug}`} className="inline-flex h-12 items-center justify-center rounded-full border border-forest/20 bg-white px-6 text-[14px] font-semibold text-forest">Alanı incele</Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Yöntem: yapışkan dosya akışı ───────────────────────── */
const STEPS = [
  { t: "İlk görüşme", d: "Olayı ve beklentinizi dinleriz. Görüşmenin sonunda dosyanın hangi alana girdiğini, ilk adımları ve gereken belgeleri açıkça söyleriz.", o: "Görüşme notu" },
  { t: "Dosya analizi", d: "Sözleşmeler, yazışmalar, kararlar ve kayıtlar tek tek incelenir. Eksik bilgi ve belgeler listelenir; usul süreleri takvime işlenir.", o: "Belge ve süre listesi" },
  { t: "Strateji notu", d: "Seçenekleri, olası senaryoları, tahmini süreyi ve maliyet kalemlerini içeren yazılı bir strateji notu hazırlarız. Kararı birlikte veririz.", o: "Yazılı strateji notu" },
  { t: "Yürütme", d: "Müzakere, arabuluculuk, tahkim veya dava; seçilen yolda dilekçeleri, toplantıları ve duruşmaları planlı biçimde yürütürüz.", o: "İşlem takvimi" },
  { t: "Düzenli raporlama", d: "Dosyadaki her önemli gelişmeyi aynı gün, sade bir dille bildiririz. Belirlenen aralıklarla durum özeti paylaşırız.", o: "Durum özeti" },
];

export function Method() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 70%"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)))));

  return (
    <section id="yontem" ref={ref} className="relative scroll-mt-20 bg-canvas px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Kicker n="03">Yöntem</Kicker>
            <Lines className={H2} lines={["Dosya nasıl", <em key="a" className="text-forest">ilerler?</em>]} />
            <p className="mt-8 max-w-sm text-[15.5px] leading-relaxed text-mute">Her dosya aynı beş aşamadan geçer. Hangi aşamada olduğunuzu ve sırada ne olduğunu her zaman bilirsiniz.</p>
            <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white p-7 lift lg:block" aria-hidden>
              <div className="flex items-end gap-5">
                <div className="relative h-[7.5rem] w-[5.5rem] overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.span key={step} initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease }} className="absolute inset-0 font-serif text-[7.5rem] font-light italic leading-none text-forest">{step + 1}</motion.span>
                  </AnimatePresence>
                </div>
                <div className="pb-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Aşama / 5</p>
                  <AnimatePresence mode="wait">
                    <motion.p key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 text-[17px] font-semibold">{STEPS[step].t}</motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <div className="mt-6 flex gap-1.5">
                {STEPS.map((_, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-forest" : "bg-mint"}`} />
                ))}
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-copper">Çıktı: {STEPS[step].o}</p>
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] rounded bg-mint">
            <motion.div style={{ height: line }} className="w-[2px] rounded bg-forest" />
          </div>
          <ol className="space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative pl-14">
                <span className={`absolute left-0 top-9 grid h-6 w-6 place-items-center rounded-full border-2 transition-colors duration-500 ${i <= step ? "border-forest bg-forest" : "border-mint bg-canvas"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${i <= step ? "bg-canvas" : "bg-forest/30"}`} />
                </span>
                <div className={`rounded-[1.5rem] border p-8 transition-all duration-500 lg:p-10 ${i === step ? "border-forest/20 bg-white lift" : "border-forest/10 bg-white/50"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-copper">Aşama 0{i + 1}</p>
                  <h3 className="mt-3 font-serif text-[2rem] font-light tracking-[-0.02em]">{s.t}</h3>
                  <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-mute">{s.d}</p>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-mint-2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-forest">→ {s.o}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── İlkeler: karartılmış belge ───────────────────────── */
const PRINCIPLES = [
  { t: "Gizlilik", d: "Dosyanıza ilişkin her bilgi, avukat–müvekkil gizliliği kapsamında korunur. Yazışmalar için şifreli kanallar kullanılır." },
  { t: "Açık dil", d: "Hukuki değerlendirmeyi teknik terimlere boğmadan, kararı verebileceğiniz sadelikte anlatırız." },
  { t: "Öngörülebilirlik", d: "Süre, maliyet ve olası senaryolar baştan konuşulur. Sürpriz masraf ve habersiz adım olmaz." },
  { t: "Bağımsızlık", d: "Çıkar çatışması kontrolü her dosyada, işe başlamadan önce yapılır ve kayda geçirilir." },
];

export function Principles() {
  const [touched, setTouched] = useState<number[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || !grid.current) return;
    const cards = Array.from(grid.current.children);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = cards.indexOf(e.target);
          setTimeout(() => setTouched((t) => (t.includes(i) ? t : [...t, i])), 700);
          io.unobserve(e.target);
        }),
      { threshold: 0.6 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section className="bg-stone px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker n="04">Çalışma ilkeleri</Kicker>
            <Lines className={H2} lines={["Söz verdiğimiz", <>tek şey: <em key="a" className="text-forest">yöntem.</em></>]} />
          </div>
          <p className="text-[15.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Sonuç vaat etmeyiz; meslek kuralları buna izin vermez. Vaat edebileceğimiz şey, dosyanızın nasıl yürütüleceğidir. Karartılmış satırların üzerine gelin.</p>
        </div>
        <div ref={grid} className="grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => {
            const shown = touched.includes(i);
            return (
              <button key={p.t} type="button" onClick={() => setTouched((t) => (t.includes(i) ? t : [...t, i]))} data-cursor="Oku" className="group relative overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white p-8 text-left lift lg:p-11">
                <div className="ruled absolute inset-0 opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">İlke 0{i + 1}</span>
                    <span className="rounded-full border border-forest/15 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-mute">{shown ? "Açıldı" : "Gizli belge"}</span>
                  </div>
                  <h3 className="mt-9 font-serif text-[clamp(2rem,3.2vw,2.8rem)] font-light tracking-[-0.02em]">
                    <Redact delay={i * 0.1}>{p.t}</Redact>
                  </h3>
                  <p className="relative mt-4 max-w-md text-[15.5px] leading-relaxed text-ink/75">
                    {p.d}
                    <span aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-around">
                      {[94, 100, 70].map((w, k) => (
                        <span key={k} className={`block h-[1.05em] rounded-[2px] bg-ink transition-transform duration-700 ease-[var(--ease-ink)] ${shown ? "scale-x-0" : "group-hover:scale-x-0"} ${k % 2 ? "origin-left" : "origin-right"}`} style={{ width: `${w}%`, transitionDelay: `${k * 80}ms` }} />
                      ))}
                    </span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Büro galerisi ───────────────────────── */
const ROOMS = [
  { src: "/img/salon.jpg", t: "Karşılama", d: "Sakin bir bekleme alanı; randevulu görüşmelerde bekleme süresi yok denecek kadar az." },
  { src: "/img/toplanti.jpg", t: "Toplantı odası", d: "Ses yalıtımlı, ekran paylaşımlı; uzaktan katılımcılarla karma toplantılar için." },
  { src: "/img/atriyum.jpg", t: "Levent ofisi", d: "Metroya yürüme mesafesinde, otoparklı bir iş merkezinde." },
];

export function Office() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);

  useEffect(() => {
    const update = () => {
      const track = trackRef.current;
      if (!track) return;
      const last = track.lastElementChild as HTMLElement | null;
      if (!last) return;
      const rightPad = Math.max(32, (window.innerWidth - 1400) / 2 + 32);
      const overflow = last.offsetLeft + last.offsetWidth - (window.innerWidth - rightPad);
      setMaxX(Math.max(0, overflow));
    };
    update();
    const ro = new ResizeObserver(update);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  return (
    <section ref={ref} className="relative bg-canvas lg:h-[180vh]">
      <div className="py-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
            <div>
              <Kicker n="05">Büro</Kicker>
              <Lines className={H2} lines={["Gizli konuşmalar için", <em key="a" className="text-forest">sakin bir yer.</em>]} />
            </div>
            <p className="max-w-sm text-[15.5px] leading-relaxed text-mute">{site.address}. Görüşmelerin tamamı randevuyla ve kapalı toplantı odalarında yapılır.</p>
          </div>
        </div>
        <div className="overflow-x-auto [scrollbar-width:none] lg:overflow-visible">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-5 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))] lg:pr-8"
          >
            {ROOMS.map((r, i) => (
              <figure key={r.t} className={`group relative shrink-0 overflow-hidden rounded-[1.75rem] ${i === 0 ? "w-[82vw] sm:w-[56vw] lg:w-[44vw]" : "w-[72vw] sm:w-[44vw] lg:w-[34vw]"}`}>
                <div className="relative aspect-[4/3] w-full">
                  <Image src={r.src} alt={r.t} fill sizes="(min-width:1024px) 44vw, 82vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-ink)] group-hover:scale-105" />
                </div>
                <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/92 p-4 backdrop-blur sm:p-5">
                  <p className="font-serif text-[1.3rem] leading-tight">{r.t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-mute">{r.d}</p>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Ekip ───────────────────────── */
export function Team() {
  return (
    <section id="ekip" className="scroll-mt-20 bg-stone px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Kicker n="06">Ekip</Kicker>
            <Lines className={H2} lines={["Dosyanızda", <em key="a" className="text-forest">kim çalışır?</em>]} />
          </div>
          <p className="max-w-sm text-[15.5px] leading-relaxed text-mute">Her dosyada bir sorumlu ortak ve en fazla iki avukat yer alır. İletişiminiz baştan sona aynı kişilerle sürer.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white lift">
                <div className="relative aspect-[4/4] overflow-hidden bg-mint">
                  <img src={m.photo} alt={`Av. ${m.name}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-forest backdrop-blur">{m.langs}</span>
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-copper">{m.role}</p>
                  <h3 className="mt-2 font-serif text-[1.55rem] leading-tight">Av. {m.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {m.focus.map((f) => (
                      <span key={f} className="rounded-full bg-mint-2 px-2.5 py-1 text-[12px] text-forest">{f}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── İçgörüler ───────────────────────── */
const COVERS = ["/img/kitaplar.jpg", "/img/adalet.jpg", "/img/imza.jpg"];

export function Insights() {
  return (
    <section id="icgoruler" className="relative scroll-mt-20 bg-canvas px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Kicker n="07">İçgörüler</Kicker>
            <Lines className={H2} lines={["Mevzuat", <em key="a" className="text-forest">notları.</em>]} />
          </div>
          <p className="max-w-sm text-[15.5px] leading-relaxed text-mute">Değişen düzenlemeleri ve sık karşılaşılan soruları sade bir dille özetliyoruz. Genel bilgilendirme amaçlıdır.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08}>
              <Link href={`/icgoruler/${a.slug}`} data-cursor="Oku" className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={COVERS[i]} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-ink)] group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-forest">{a.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{formatDate(a.date)} · {a.minutes} dk</p>
                  <h3 className="mt-3 font-serif text-[1.55rem] font-light leading-[1.15] tracking-[-0.015em] transition-colors group-hover:text-forest">{a.title}</h3>
                  <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-mute">{a.excerpt}</p>
                  <span className="mt-auto pt-6 text-[14px] font-semibold text-forest">Notu oku <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Kapanış çağrısı ───────────────────────── */
export function Closing() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2rem] px-5 py-24 text-canvas sm:px-12 lg:py-32">
        <Image src="/img/istanbul.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/30" />
        <div className="relative mx-auto max-w-[1300px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper-soft">§ Ön görüşme</p>
          <Lines className="mt-6 max-w-[14ch] font-serif text-[clamp(2.7rem,6.4vw,6rem)] font-light leading-[0.95] tracking-[-0.035em]" lines={["Dosyanızı", <>birlikte <em key="a" className="text-copper-soft">okuyalım.</em></>]} />
          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[16px] leading-relaxed text-canvas/80">İlk görüşmede durumu dinler, izlenebilecek yolları ve ihtiyaç duyulan belgeleri açıkça paylaşırız.</p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/iletisim#form" className="inline-flex h-14 items-center rounded-full bg-canvas px-8 font-semibold text-forest">Talep formu</Link>
              </Magnetic>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center rounded-full border border-canvas/40 px-8 font-semibold transition-colors hover:border-canvas">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mobilde altta sabit hızlı iletişim çubuğu */
export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-[1fr_auto] gap-2 transition-all duration-500 sm:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}>
      <Link href="/iletisim#form" className="flex items-center justify-center rounded-full bg-forest py-4 text-[15px] font-semibold text-canvas shadow-2xl">Ön görüşme talebi</Link>
      <a href={site.phoneHref} aria-label="Büroyu ara" className="grid h-[54px] w-[54px] place-items-center rounded-full border border-forest/15 bg-white text-forest shadow-2xl">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
      </a>
    </div>
  );
}
