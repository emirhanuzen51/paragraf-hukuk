"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/site";
import { situations } from "@/lib/roadmap";
import { ease, Magnetic, Redact } from "./motion";

/** İstanbul saatine göre büro açık mı? (Hafta içi 09.00–18.30) */
export function useOfficeStatus() {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
      const day = get("weekday");
      const mins = Number(get("hour")) * 60 + Number(get("minute"));
      const weekday = !["Sat", "Sun"].includes(day);
      const open = weekday && mins >= 540 && mins < 1110;
      setS({ open, text: open ? "Büro şu an açık · 18.30'a kadar" : weekday && mins < 540 ? "Büro 09.00'da açılıyor" : "Büro kapalı · Formla talep bırakın" });
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, []);
  return s;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const status = useOfficeStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgS = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const cardY2 = useTransform(scrollYProgress, [0, 1], [0, -40]);

  useEffect(() => {
    if (window.__pgReady) return setReady(true);
    const on = () => setReady(true);
    window.addEventListener("pg:ready", on);
    const t = setTimeout(on, 2000);
    return () => {
      window.removeEventListener("pg:ready", on);
      clearTimeout(t);
    };
  }, []);

  const pick = (id: string) => window.dispatchEvent(new CustomEvent("pg:situation", { detail: id }));
  const W = (t: string, d: number, cls = "") => <Redact keep play={ready} delay={d} className={cls}>{t}</Redact>;

  return (
    <section ref={ref} className="relative overflow-hidden bg-canvas pb-16 pt-28 lg:pb-24 lg:pt-36" aria-labelledby="hero-title">
      <div aria-hidden className="gridlines absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_30%,#000_20%,transparent_70%)]" />
      <div aria-hidden className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-mint/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Sol: başlık */}
        <div className="lg:col-span-7 lg:pt-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, ease }} className="inline-flex items-center gap-3 rounded-full border border-forest/10 bg-white py-1.5 pl-2 pr-4 text-[12.5px] font-medium text-ink/75 lift">
            <span className={`relative grid h-6 w-6 place-items-center rounded-full ${status?.open === false ? "bg-sand" : "bg-mint"}`}>
              <span className={`h-2 w-2 rounded-full ${status?.open === false ? "bg-copper" : "bg-forest"}`} />
              {status?.open !== false && <span className="absolute inset-0 animate-ping rounded-full bg-forest/20" />}
            </span>
            {status ? status.text : site.hours}
            <span className="hidden text-ink/30 sm:inline">|</span>
            <span className="hidden sm:inline">{site.district} · {site.city}</span>
          </motion.div>

          <h1 id="hero-title" className="mt-8 font-serif text-[clamp(3.1rem,5.5vw,6.3rem)] font-light leading-[0.94] tracking-[-0.035em] text-ink">
            <span className="block">{W("Karmaşık", 0)} {W("dosyalar,", 0.1)}</span>
            <span className="block">
              {W("açık", 0.2)} {W("stratejiler.", 0.3, "italic text-forest")}
            </span>
          </h1>

          {/* LCP öğesi: sunucuda görünür çizilir, beklemeden boyanır */}
          <p className="mt-8 max-w-xl text-[17.5px] leading-relaxed text-mute">
            Ticaret, ceza ve kurumsal uyum dosyalarında riski dava açılmadan önce görür, stratejiyi baştan yazılı kurarız. {site.district}&apos;teki büromuzda veya çevrim içi görüşmeyle.
          </p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.85, ease }} className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/iletisim#form" className="group inline-flex h-14 items-center gap-3 rounded-full bg-forest pl-7 pr-2 font-semibold text-canvas transition-colors hover:bg-forest-2">
                Ön görüşme talebi
                <span className="grid h-10 w-10 place-items-center rounded-full bg-canvas text-forest transition-transform duration-500 group-hover:rotate-45">↗</span>
              </Link>
            </Magnetic>
            <Link href="/#yol-haritasi" className="inline-flex h-14 items-center gap-2 rounded-full border border-forest/20 bg-white px-7 font-semibold text-forest transition-colors hover:border-forest">
              Dosya yol haritası
            </Link>
          </motion.div>

          {/* Hızlı durum seçimi */}
          <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1, delay: 1.05 }} className="mt-12 border-t border-forest/10 pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Durumunuz hangisi?</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {situations.slice(0, 4).map((s) => (
                <Link key={s.id} href="/#yol-haritasi" onClick={() => pick(s.id)} className="group inline-flex items-center gap-2 rounded-full border border-forest/12 bg-white/80 px-4 py-2.5 text-[13.5px] font-medium text-ink/80 transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:text-forest">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-mint font-sans text-[12px] font-semibold text-forest">{s.icon}</span>
                  {s.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sağ: fotoğraf ve yüzen kartlar */}
        <div className="relative lg:col-span-5">
          <motion.div initial={{ clipPath: "inset(100% 0 0 0 round 2rem)" }} animate={ready ? { clipPath: "inset(0% 0 0 0 round 2rem)" } : undefined} transition={{ duration: 1.4, delay: 0.1, ease }} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-stone sm:aspect-[5/5] lg:aspect-[4/5.4]">
            <motion.div style={{ y: imgY, scale: imgS }} className="absolute inset-0">
              <Image src="/img/sutunlar.jpg" alt="Gökyüzüne doğru yükselen klasik taş sütunlar" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-canvas">
              <p className="max-w-[16ch] font-serif text-[1.6rem] leading-tight">Hukukun sütunları: gizlilik, açıklık, özen.</p>
            </div>
          </motion.div>

          {/* Strateji notu kartı */}
          <motion.div style={{ y: cardY }} className="absolute -left-4 top-10 w-[230px] sm:-left-10 sm:w-[260px] lg:-left-16">
            <motion.div initial={{ opacity: 0, x: -30, rotate: -6 }} animate={ready ? { opacity: 1, x: 0, rotate: -3 } : undefined} transition={{ duration: 1, delay: 0.9, ease }} className="relative overflow-hidden rounded-2xl bg-white p-5 lift">
              <div className="ruled absolute inset-0 opacity-50" />
              <div className="relative">
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-mute">
                  <span>Strateji notu</span>
                  <span className="text-copper">§ 03</span>
                </div>
                <p className="mt-3 font-serif text-[1.15rem] leading-tight">Dosya: Ticari alacak</p>
                <ul className="mt-3 space-y-1.5 text-[12px] text-ink/70">
                  {["Arabuluculuk başvurusu", "İhtiyati haciz değerlendirmesi", "Delil listesi"].map((t, i) => (
                    <motion.li key={t} initial={{ opacity: 0, x: -8 }} animate={ready ? { opacity: 1, x: 0 } : undefined} transition={{ delay: 1.3 + i * 0.15 }} className="flex items-center gap-2">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-mint text-[9px] text-forest">✓</span>
                      {t}
                    </motion.li>
                  ))}
                </ul>
                <motion.div initial={{ scale: 2, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : undefined} transition={{ delay: 1.9, duration: 0.45, ease: [0.5, 0, 0.2, 1.4] }} className="absolute -bottom-2 -right-1 grid h-14 w-14 rotate-[-14deg] place-items-center rounded-full border-2 border-copper/70 font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-copper">
                  <span className="text-center">Yazılı<br />plan</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Dil ve görüşme kartı */}
          <motion.div style={{ y: cardY2 }} className="absolute -bottom-6 right-3 sm:-right-4 lg:-right-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 1.1, ease }} className="rounded-2xl bg-white p-4 pr-5 lift">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-mute">Görüşme</p>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["TR", "EN", "DE"].map((l) => (
                    <span key={l} className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-mint font-mono text-[10px] font-medium text-forest">{l}</span>
                  ))}
                </div>
                <p className="text-[13px] font-medium leading-tight">Büroda veya<br />çevrim içi</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Dönen rozet */}
          <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={ready ? { opacity: 1, scale: 1 } : undefined} transition={{ duration: 0.9, delay: 1.2, ease }} className="absolute -top-6 right-6 hidden h-28 w-28 sm:block" aria-hidden>
            <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_18s_linear_infinite]">
              <defs>
                <path id="hb" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <circle cx="50" cy="50" r="49" className="fill-canvas" />
              <text className="fill-forest font-mono text-[8px] uppercase tracking-[0.26em]">
                <textPath href="#hb">Yöntem · Gizlilik · Açıklık · Özen ·</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center font-serif text-3xl italic text-copper">§</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
