import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import Intro from "@/components/Intro";
import { ListProvider } from "@/components/ListProvider";
import { AD_CLIENT } from "@/lib/ads";
import { listsOf, SOURCE_NOTE } from "@/lib/guide";

const menu = (k: "movie" | "series" | "anime") => listsOf(k).map(([key, l]) => ({ href: `/collection/${key}/`, label: l.label }));
const guideMenus = { movie: menu("movie"), series: menu("series"), anime: menu("anime") };

const cairo = Cairo({ variable: "--font-cairo", subsets: ["arabic", "latin"], weight: ["400", "600", "700", "900"] });

export const metadata: Metadata = {
  title: { default: "سينما برو | CinemaPro — دليل الأفلام والمسلسلات والأنمي", template: "%s | سينما برو" },
  description: "سينما برو (CinemaPro): دليل عربي للأفلام والمسلسلات والأنمي بقصصها وطاقمها وتصنيفاتها، وأفلام مفتوحة الترخيص تشاهدها وتحمّلها مجاناً.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="antialiased">
        {AD_CLIENT && <Script async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`} />}
        <ListProvider>
          <Intro />
          <SiteChrome guideMenus={guideMenus} note={SOURCE_NOTE}>{children}</SiteChrome>
        </ListProvider>
      </body>
    </html>
  );
}
