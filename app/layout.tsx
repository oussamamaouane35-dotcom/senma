import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import Intro from "@/components/Intro";
import { ListProvider } from "@/components/ListProvider";

const cairo = Cairo({ variable: "--font-cairo", subsets: ["arabic", "latin"], weight: ["400", "600", "700", "900"] });

export const metadata: Metadata = {
  title: { default: "سينما برو | CinemaPro — شاهد وحمّل أفلامًا مجانية", template: "%s | سينما برو" },
  description: "سينما برو (CinemaPro): منصة عربية لمشاهدة وتحميل الأفلام والمقاطع مفتوحة الترخيص. ابحث، احفظ قائمتك، وتابع من حيث توقفت.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="antialiased">
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && <Script async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`} />}
        <ListProvider>
          <Intro />
          <SiteChrome>{children}</SiteChrome>
        </ListProvider>
      </body>
    </html>
  );
}
