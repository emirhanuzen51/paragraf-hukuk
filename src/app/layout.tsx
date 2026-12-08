import type { Metadata, Viewport } from "next";
import { Inter_Tight, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { areas } from "@/lib/areas";
import { Cursor, Footer, Header, Preloader } from "@/components/chrome";
import { FloatingContact, LocationMap } from "@/components/contact-dock";
import { SmoothScroll } from "@/components/motion";

const tight = Inter_Tight({ subsets: ["latin", "latin-ext"], variable: "--font-tight", display: "swap" });
const news = Newsreader({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], weight: ["300", "400", "500"], variable: "--font-news", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.site),
  title: { default: `${site.fullName} | Ticaret, Ceza ve Kurumsal Uyum · ${site.city}`, template: `%s | ${site.fullName}` },
  description: `${site.fullName}: ticaret ve şirketler hukuku, ceza ve ekonomik suçlar, kurumsal uyum, birleşme ve satın alma alanlarında ${site.district} / ${site.city} merkezli hukuk ortaklığı.`,
  openGraph: { locale: "tr_TR", type: "website", siteName: site.fullName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#faf8f4" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.fullName,
  url: site.site,
  telephone: site.phoneDisplay,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "TR" },
  areaServed: "TR",
  knowsLanguage: ["tr", "en", "de"],
  knowsAbout: areas.map((a) => a.title),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${tight.variable} ${news.variable} ${plex.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-forest focus:px-4 focus:py-2 focus:text-canvas">
          İçeriğe geç
        </a>
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <div className="grain" aria-hidden />
        <Header />
        <main id="icerik">{children}</main>
        <LocationMap />
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
