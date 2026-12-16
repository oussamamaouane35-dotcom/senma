import Link from "next/link";
import { GUIDE } from "@/lib/guide";

/** phone: every section of the site one swipe away, right under the hero */
export default function SectionChips() {
  const main = [
    { href: "/movies/", label: "🎬 الأفلام" },
    { href: "/series/", label: "📺 المسلسلات" },
    ...(Object.values(GUIDE.lists).some((l) => l.kind === "anime") ? [{ href: "/anime/", label: "⛩️ الأنمي" }] : []),
    { href: "/categories/", label: "🗂️ التصنيفات" },
    { href: "/list/", label: "❤️ قائمتي" },
  ];
  const cols = Object.entries(GUIDE.lists).filter(([, l]) => l.ids.length).map(([k, l]) => ({ href: `/collection/${k}/`, label: l.label }));
  return (
    <nav aria-label="أقسام الموقع" className="mb-6 lg:hidden">
      <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-[5vw] pb-1">
        {main.map((x, i) => (
          <Link key={x.href} href={x.href} style={{ animationDelay: `${i * 50}ms` }}
            className="fade-up shrink-0 rounded-2xl bg-gradient-to-br from-brand/20 to-brand2/15 px-4 py-2.5 text-[15px] font-black ring-1 ring-brand/35 active:scale-95">{x.label}</Link>
        ))}
      </div>
      <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto px-[5vw] pb-1">
        {cols.map((x) => <Link key={x.href} href={x.href} className="shrink-0 rounded-full glass px-4 py-2 text-sm font-bold text-white/85 active:scale-95">{x.label}</Link>)}
      </div>
    </nav>
  );
}
