import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] flex-col items-start justify-center overflow-hidden px-5 pt-24 sm:px-8">
      <div aria-hidden className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[40rem] italic leading-none text-forest/[0.06]">§</div>
      <div className="relative mx-auto w-full max-w-[1400px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">Hata 404 · Dosya bulunamadı</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
          Bu sayfa <span className="font-serif font-light italic text-copper">arşivde</span> yok.
        </h1>
        <p className="mt-8 max-w-md text-[16px] leading-relaxed text-mute">Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfadan devam edebilir ya da doğrudan bizimle iletişime geçebilirsiniz.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-14 items-center rounded-full bg-forest px-8 font-semibold text-canvas">Ana sayfa</Link>
          <Link href="/iletisim" className="inline-flex h-14 items-center rounded-full border border-forest/20 px-8 font-medium">İletişim</Link>
        </div>
      </div>
    </section>
  );
}
