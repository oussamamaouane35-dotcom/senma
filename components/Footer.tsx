import Link from "next/link";
import Logo from "./Logo";
import Social from "./Social";
import Icon, { type IconName } from "./Icon";
import ToTop from "./ToTop";
import { SITE } from "@/lib/site";

const COLS: { t: string; i: IconName; l: [string, string][] }[] = [
  { t: "تصفّح", i: "film", l: [["/home/", "الرئيسية"], ["/movies/", "الأفلام"], ["/series/", "المسلسلات"], ["/anime/", "الأنمي"], ["/categories/", "التصنيفات"]] },
  { t: "حسابي", i: "user", l: [["/profiles/", "الملفات الشخصية"], ["/list/", "قائمتي"], ["/search/", "البحث"]] },
  { t: SITE.brand.name, i: "info", l: [["/about/", "من نحن"], ["/contact/", "اتصل بنا"], ["/privacy/", "سياسة الخصوصية"], ["/terms/", "شروط الاستخدام"]] },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#060914] px-[5vw] pb-28 pt-16 lg:px-[4vw] lg:pb-10">
      <i className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand/70 to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-brand2/15 blur-3xl" />

      {/* call to action */}
      <div className="relative mx-auto mb-14 flex max-w-6xl flex-col items-center gap-5 overflow-hidden rounded-[2rem] bg-gradient-to-l from-brand/15 via-brand2/15 to-[color-mix(in_srgb,var(--pink)_15%,transparent)] p-7 text-center ring-1 ring-white/10 sm:flex-row sm:text-start">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand2 text-[#04120f] shadow-[0_10px_30px_-10px_var(--brand)]"><Icon n="play" size={26} /></span>
        <div className="flex-1">
          <h3 className="text-2xl font-black">جاهز لسهرة سينمائية؟</h3>
          <p className="mt-1 text-white/70">{SITE.brand.slogan}</p>
        </div>
        <Link href="/home/" className="sheen relative overflow-hidden rounded-full bg-white px-8 py-3.5 font-black text-[#07101c] transition hover:scale-105">ابدأ المشاهدة</Link>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo size={26} />
          <p className="mt-5 max-w-sm text-[15px] leading-8 text-white/60">{SITE.brand.description}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-white/70">
            {["HD", "تحميل مباشر", "بدون تسجيل", "كل الأجهزة"].map((x) => <span key={x} className="rounded-full bg-white/[.06] px-3 py-1.5 ring-1 ring-white/10">{x}</span>)}
          </div>
          <Social className="mt-6" />
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <h4 className="mb-5 flex items-center gap-2 font-black"><span className="grid h-8 w-8 place-items-center rounded-xl bg-white/[.07] text-brand"><Icon n={c.i} size={16} /></span>{c.t}</h4>
            <ul className="space-y-3">
              {c.l.map(([h, l]) => (
                <li key={h}>
                  <Link className="group flex items-center gap-2 text-white/60 transition hover:text-white" href={h}>
                    <i className="h-1.5 w-1.5 rounded-full bg-white/25 transition-all group-hover:w-4 group-hover:bg-brand" />{l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-14 flex max-w-6xl flex-col items-center gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
        <p>{SITE.footer}</p>
        <ToTop />
      </div>
    </footer>
  );
}
