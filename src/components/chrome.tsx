"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { disclaimer, nav, site, whatsappUrl } from "@/lib/site";
import { areas } from "@/lib/areas";
import { ease, Magnetic } from "./motion";

/** Logo: § mührü + yazı */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`grid h-10 w-10 place-items-center rounded-full font-serif text-xl italic leading-none ${light ? "bg-canvas text-forest" : "bg-forest text-canvas"}`}>§</span>
      <span className="leading-none">
        <span className={`block font-serif text-[21px] tracking-[-0.01em] ${light ? "text-canvas" : "text-ink"}`}>Paragraf</span>
        <span className={`mt-1 block font-mono text-[9.5px] uppercase tracking-[0.24em] ${light ? "text-canvas/60" : "text-mute"}`}>Hukuk Ortaklığı</span>
      </span>
    </span>
  );
}

/** Açılış: mühür basılır, perde yukarı kalkar. Oturum başına bir kez. */
export function Preloader() {
  const [show, setShow] = useState(true);
  // Telefonda ilk çizimde perde hiç görünmesin (CSS ile gizli)
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("pg-intro") === "1";
      sessionStorage.setItem("pg-intro", "1");
    } catch {}
    // Telefonlarda açılış perdesi atlanır: içerik hemen görünsün
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 768;
    const t = setTimeout(() => {
      setShow(false);
      window.__pgReady = true;
      window.dispatchEvent(new Event("pg:ready"));
    }, seen || reduce ? 0 : 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[100] hidden place-items-center bg-canvas md:grid" exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.9, ease }} aria-hidden>
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 1.7, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.5, 0, 0.2, 1.4] }}
              className="relative grid h-28 w-28 place-items-center rounded-full bg-forest text-canvas"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite]">
                <defs>
                  <path id="pc" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
                </defs>
                <text className="fill-canvas/80 font-mono text-[7px] uppercase tracking-[0.3em]">
                  <textPath href="#pc">Paragraf · Hukuk Ortaklığı · İstanbul ·</textPath>
                </text>
              </svg>
              <span className="font-serif text-5xl italic">§</span>
            </motion.div>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3, ease }} className="mt-8 h-px w-40 origin-left bg-copper" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "border-b border-forest/10 bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent"}`}>
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label={`${site.fullName} ana sayfa`}>
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-forest/10 bg-white/70 p-1.5 backdrop-blur lg:flex" aria-label="Ana menü">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-full px-4 py-2 text-[13.5px] font-medium text-ink/75 transition-colors hover:bg-mint hover:text-forest">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className="hidden items-center gap-2 text-[13px] font-medium text-ink/75 transition-colors hover:text-forest xl:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-mint text-forest">
                <PhoneIcon />
              </span>
              {site.phoneDisplay}
            </a>
            <Magnetic>
              <Link href="/iletisim#form" className="hidden h-11 items-center rounded-full bg-forest px-5 text-[13.5px] font-semibold text-canvas transition-colors hover:bg-forest-2 sm:inline-flex">
                Ön görüşme
              </Link>
            </Magnetic>
            <button onClick={() => setOpen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 bg-white lg:hidden" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}>
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div key="m" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease }} className="fixed inset-0 z-40 flex flex-col bg-canvas px-5 pb-8 pt-28 sm:px-8 lg:hidden">
            <nav className="flex flex-col" aria-label="Mobil menü">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease }} className="border-b border-forest/10">
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                    <span className="font-serif text-[2.1rem] tracking-[-0.02em]">{n.label}</span>
                    <span className="font-mono text-xs text-copper">§ 0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <Link href="/iletisim#form" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-forest font-semibold text-canvas">
                Ön görüşme talebi
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a href={site.phoneHref} className="flex h-12 items-center justify-center rounded-full border border-forest/20 text-sm font-medium">Ara</a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center rounded-full border border-forest/20 text-sm font-medium">WhatsApp</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function PhoneIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest pt-24 text-canvas">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-canvas/70">
              Ticaret, ceza ve kurumsal uyum alanlarında; dosyaya erken bakan, stratejisini yazılı kuran bir hukuk ortaklığı.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/iletisim#form" className="inline-flex h-12 items-center rounded-full bg-canvas px-6 text-[14px] font-semibold text-forest">Ön görüşme talebi</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-canvas/30 px-6 text-[14px] font-medium">WhatsApp</a>
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-copper-soft">Çalışma alanları</p>
            <ul className="space-y-2.5 text-[14px] text-canvas/80">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/calisma-alanlari/${a.slug}`} className="transition-colors hover:text-copper-soft">{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-copper-soft">Büro</p>
            <address className="space-y-2.5 text-[14px] not-italic leading-relaxed text-canvas/80">
              <p>{site.address}</p>
              <p><a href={site.phoneHref} className="hover:text-copper-soft">{site.phoneDisplay}</a></p>
              <p><a href={`mailto:${site.email}`} className="hover:text-copper-soft">{site.email}</a></p>
              <p className="text-canvas/55">KEP: {site.kep}</p>
              <p className="text-canvas/55">{site.hours}</p>
            </address>
          </div>
        </div>
      </div>

      <div className="mt-20 select-none overflow-hidden" aria-hidden>
        <p className="whitespace-nowrap text-center font-serif text-[22vw] leading-[0.8] tracking-[-0.04em] text-canvas/[0.07]">
          Paragraf<span className="italic text-copper/60">§</span>
        </p>
      </div>

      <div className="border-t border-canvas/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-6 text-[12px] text-canvas/55 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl leading-relaxed">{disclaimer}</p>
          <div className="flex shrink-0 gap-5">
            <Link href="/kvkk" className="hover:text-canvas">KVKK</Link>
            <Link href="/iletisim" className="hover:text-canvas">İletişim</Link>
            <span>© {new Date().getFullYear()} {site.short}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Masaüstü imleci: bağlama göre beliren etiket ("Oku", "Aç") */
export function Cursor() {
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = document.getElementById("pg-cursor");
    if (!el) return;
    let x = -100, y = -100, cx = -100, cy = -100, id = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      setOn(true);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(t?.dataset.cursor || "");
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      id = requestAnimationFrame(loop);
    };
    const leave = () => setOn(false);
    const scroll = () => setLabel("");
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    id = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <div id="pg-cursor" className="cursor-dot hidden [@media(pointer:fine)]:block" aria-hidden>
      <div className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-[width,height,opacity] duration-300 ${on && label ? "opacity-100" : "opacity-0"} ${label ? "h-[72px] w-[72px] bg-forest" : "h-0 w-0"}`}>
        {label && <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-canvas">{label}</span>}
      </div>
    </div>
  );
}
