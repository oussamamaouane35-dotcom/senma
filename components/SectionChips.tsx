import Link from "next/link";
import { GUIDE } from "@/lib/guide";
import Icon, { type IconName } from "./Icon";

/** phone: every section of the site one swipe away, right under the hero */
export default function SectionChips() {
  const main = [
    { href: "/movies/", label: "الأفلام", i: "film" },
    { href: "/series/", label: "المسلسلات", i: "tv" },
    ...(Object.values(GUIDE.lists).some((l) => l.kind === "anime") ? [{ href: "/anime/", label: "الأنمي", i: "anime" }] : []),
    { href: "/categories/", label: "التصنيفات", i: "grid" },
    { href: "/list/", label: "قائمتي", i: "heart" },
  ] as { href: string; label: string; i: IconName }[];
  const cols = Object.entries(GUIDE.lists).filter(([, l]) => l.ids.length).map(([k, l]) => ({ href: `/collection/${k}/`, label: l.label }));
  return (
    <nav aria-label="أقسام الموقع" className="mb-6 lg:hidden">
      <div className="grid gap-2 px-[5vw]" style={{ gridTemplateColumns: `repeat(${main.length}, minmax(0, 1fr))` }}>
        {main.map((x, i) => (
          <Link key={x.href} href={x.href} style={{ animationDelay: `${i * 50}ms` }}
            className="fade-up flex flex-col items-center gap-1.5 rounded-2xl bg-white/[.05] py-3 text-[12.5px] font-black ring-1 ring-white/10 transition active:scale-95">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand2 text-[#04120f] shadow-[0_6px_18px_-6px_var(--brand)]"><Icon n={x.i} size={21} /></span>{x.label}
          </Link>
        ))}
      </div>
      <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto px-[5vw] pb-1">
        {cols.map((x) => <Link key={x.href} href={x.href} className="shrink-0 rounded-full glass px-4 py-2 text-sm font-bold text-white/85 active:scale-95">{x.label}</Link>)}
      </div>
    </nav>
  );
}
