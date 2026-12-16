import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import Intro from "@/components/Intro";
import { ListProvider } from "@/components/ListProvider";
import { AD_CLIENT } from "@/lib/ads";
import { listsOf } from "@/lib/guide";
import { SITE } from "@/lib/site";

const menu = (k: "movie" | "series" | "anime") => listsOf(k).map(([key, l]) => ({ href: `/collection/${key}/`, label: l.label }));
const guideMenus = { movie: menu("movie"), series: menu("series"), anime: menu("anime") };

const cairo = Cairo({ variable: "--font-cairo", subsets: ["arabic", "latin"], weight: ["400", "600", "700", "900"] });

export const metadata: Metadata = {
  title: { default: `${SITE.brand.name} | ${SITE.brand.latin} — أفلام ومسلسلات وأنمي`, template: `%s | ${SITE.brand.name}` },
  description: SITE.brand.description,
};
const THEME = `html:root{--brand:${SITE.theme.brand};--brand2:${SITE.theme.brand2};--pink:${SITE.theme.pink}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head><style>{THEME}</style></head>
      <body className="antialiased">
        {AD_CLIENT && <Script async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`} />}
        <ListProvider>
          {SITE.intro && <Intro />}
          <SiteChrome guideMenus={guideMenus}>{children}</SiteChrome>
        </ListProvider>
      </body>
    </html>
  );
}
