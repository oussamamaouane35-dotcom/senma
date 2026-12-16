import Link from "next/link";
import Logo from "./Logo";
import Social from "./Social";
import { SITE } from "@/lib/site";

const COLS = [
  { t: "تصفّح", l: [["/home/", "الرئيسية"], ["/movies/", "الأفلام"], ["/series/", "المسلسلات"], ["/anime/", "الأنمي"], ["/categories/", "التصنيفات"]] },
  { t: "حسابي", l: [["/profiles/", "الملفات الشخصية"], ["/list/", "قائمتي"], ["/search/", "البحث"]] },
  { t: "سينما برو", l: [["/about/", "من نحن"], ["/contact/", "اتصل بنا"], ["/privacy/", "سياسة الخصوصية"], ["/terms/", "شروط الاستخدام"]] },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#070b18] px-[5vw] pb-28 pt-14 lg:px-[4vw] lg:pb-10">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-brand2/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo size={26} />
          <p className="mt-4 max-w-sm leading-8 text-mut">{SITE.brand.description}</p>
          <Social className="mt-5" />
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <h4 className="mb-4 font-black">{c.t}</h4>
            <ul className="space-y-2.5 text-mut">{c.l.map(([h, l]) => <li key={h}><Link className="transition hover:pr-1 hover:text-brand" href={h}>{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="relative mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-sm text-mut">{SITE.footer}</p>
    </footer>
  );
}
