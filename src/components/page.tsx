"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ease, Lines } from "./motion";

/** Alt sayfa başlığı: kırıntı yolu, büyük serif başlık, isteğe bağlı fotoğraf */
export function PageHero({ crumbs, kicker, title, accent, lead, image }: { crumbs: { href: string; label: string }[]; kicker: string; title: string; accent?: string; lead?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-canvas px-5 pb-16 pt-36 sm:px-8 lg:pb-20 lg:pt-44">
      <div aria-hidden className="gridlines absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_20%,#000_15%,transparent_65%)]" />
      <div aria-hidden className="absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-mint/70 blur-3xl" />
      <div className={`relative mx-auto grid max-w-[1400px] gap-12 ${image ? "lg:grid-cols-12 lg:items-end" : ""}`}>
        <div className={image ? "lg:col-span-7" : ""}>
          <nav aria-label="Konum" className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink/25">/</span>}
                <Link href={c.href} className="transition-colors hover:text-forest">{c.label}</Link>
              </span>
            ))}
          </nav>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-copper">{kicker}</p>
          <Lines as="h1" className="mt-5 max-w-[18ch] font-serif text-[clamp(2.6rem,6vw,5.6rem)] font-light leading-[0.98] tracking-[-0.03em]" lines={accent ? [title, <em key="a" className="text-forest">{accent}</em>] : [title]} />
          {lead && (
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease }} className="mt-8 max-w-2xl text-[17px] leading-relaxed text-mute">
              {lead}
            </motion.p>
          )}
        </div>
        {image && (
          <motion.div initial={{ clipPath: "inset(100% 0 0 0 round 1.75rem)" }} animate={{ clipPath: "inset(0% 0 0 0 round 1.75rem)" }} transition={{ duration: 1.2, ease }} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:col-span-5">
            <Image src={image} alt="" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Okuma ilerleme çubuğu */
export function ReadingBar() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-[76px] z-50 h-[3px] origin-left bg-forest" aria-hidden />;
}
