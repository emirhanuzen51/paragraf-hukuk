"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import Lenis from "lenis";

export const ease = [0.22, 1, 0.36, 1] as const;

declare global {
  interface Window {
    __lenis?: Lenis;
    __pgReady?: boolean;
  }
}

/** Yumuşak kaydırma + sayfa içi bağlantıların başlık payıyla kaydırılması */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches;
    let lenis: Lenis | undefined;
    let id = 0;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      window.__lenis = lenis;
      const raf = (t: number) => {
        lenis!.raf(t);
        id = requestAnimationFrame(raf);
      };
      id = requestAnimationFrame(raf);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const m = href.match(/^\/?#(.+)$/);
      if (!m || (href.startsWith("/") && location.pathname !== "/")) return;
      const el = document.getElementById(m[1]);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", `#${m[1]}`);
      if (lenis) lenis.scrollTo(el, { offset: -72 });
      else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 72 });
    };
    document.addEventListener("click", onClick);
    // Başka sayfadan /#alan ile gelindiyse
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => (lenis ? lenis.scrollTo(el, { offset: -72, immediate: true }) : el.scrollIntoView()), 60);
    }
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}

export function Reveal({ children, delay = 0, y = 26, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1, delay, ease }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * KARARTMA ÇUBUĞU — imza hareketi.
 * Metin, üstündeki karartma (redaksiyon) çubuğu çekildikçe görünür olur.
 */
export function Redact({
  children,
  delay = 0,
  bar = "bg-forest",
  className = "",
  instant = false,
  keep = false,
  play,
}: {
  children: React.ReactNode;
  delay?: number;
  bar?: string;
  className?: string;
  instant?: boolean;
  /** Metin baştan görünür kalır; çubuk yalnızca üstünden geçer (LCP dostu) */
  keep?: boolean;
  /** Verilirse animasyonun ne zaman oynayacağını dışarıdan belirler */
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const go = play ?? (instant || inView);
  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {keep ? (
        <span className="inline-block">{children}</span>
      ) : (
        <motion.span className="inline-block" initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : undefined} transition={{ duration: 0.01, delay: delay + 0.45 }}>
          {children}
        </motion.span>
      )}
      <motion.span
        aria-hidden
        className={`absolute inset-x-[-0.04em] top-[0.12em] bottom-[0.06em] ${bar}`}
        initial={{ scaleX: 0, originX: 0 }}
        animate={go ? { scaleX: [0, 1, 1, 0], originX: [0, 0, 1, 1] } : undefined}
        transition={{ duration: 1.1, delay, times: [0, 0.4, 0.5, 1], ease: "easeInOut" }}
      />
    </span>
  );
}

/** Satır satır maskeli yükselen başlık */
export function Lines({ lines, className = "", delay = 0, as: Tag = "h2" }: { lines: React.ReactNode[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" initial={{ y: "108%" }} animate={inView ? { y: "0%" } : undefined} transition={{ duration: 1.15, delay: delay + i * 0.1, ease }}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Bölüm etiketi: § numara + çizgi + başlık */
export function Kicker({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] ${light ? "text-canvas/70" : "text-mute"}`}>
      <span className={light ? "text-copper-soft" : "text-copper"}>§ {n}</span>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className={`h-px w-14 origin-left ${light ? "bg-canvas/40" : "bg-forest/30"}`} />
      {children}
    </p>
  );
}

/** Kaydırdıkça kelime kelime koyulaşan metin */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.18, 1]);
  const accent = children.startsWith("*");
  return (
    <motion.span style={{ opacity: o }} className={accent ? "font-serif italic text-forest" : ""}>
      {accent ? children.slice(1) : children}{" "}
    </motion.span>
  );
}

/** Mıknatıslı öğe (yalnızca ince imleçli cihazlarda) */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="inline-block transition-transform duration-500 ease-[var(--ease-ink)]">
      {children}
    </span>
  );
}
