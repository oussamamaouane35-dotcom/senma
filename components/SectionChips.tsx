import Link from "next/link";
import { GUIDE } from "@/lib/guide";
import Icon, { type IconName } from "./Icon";

const TONES = ["#2df5d0", "#8f6bff", "#ff4d8d", "#f5c84c", "#5b8cff", "#3ef08f", "#ff8a3d", "#c86bff", "#4dd8ff", "#ff6b8a"];

/** phone: every section of the site one swipe away, right under the hero */
export default function SectionChips() {
  const main = [
    { href: "/movies/", label: "الأفلام", i: "film" },
    { href: "/series/", label: "المسلسلات", i: "tv" },
    ...(Object.values(GUIDE.lists).some((l) => l.kind === "anime") ? [{ href: "/anime/", label: "الأنمي", i: "anime" }] : []),
    { href: "/categories/", label: "التصنيفات", i: "grid" },
    { href: "/list/", label: "قائمتي", i: "heart" },
  ] as { href: string; label: string; i: IconName }[];
  const cols = Object.entries(GUIDE.lists).filter(([, l]) => l.ids.length).map(([k, l]) => ({ href: `/collection/${k}/`, label: l.label, n: l.ids.length }));
  return (
    <nav aria-label="أقسام الموقع" className="mb-7 lg:hidden">
      <div className="grid gap-2 px-[5vw]" style={{ gridTemplateColumns: `repeat(${main.length}, minmax(0, 1fr))` }}>
        {main.map((x, i) => (
          <Link key={x.href} href={x.href} style={{ animationDelay: `${i * 50}ms` }}
            className="fade-up flex flex-col items-center gap-1.5 rounded-2xl bg-white/[.05] py-3 text-[12.5px] font-black ring-1 ring-white/10 transition active:scale-95">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand2 text-[#04120f] shadow-[0_6px_18px_-6px_var(--brand)]"><Icon n={x.i} size={21} /></span>{x.label}
          </Link>
        ))}
      </div>
      <div className="chips no-scrollbar mt-3 flex snap-x snap-proximity scroll-px-[5vw] gap-2 overflow-x-auto overscroll-x-contain px-[5vw] py-1">
        {cols.map((x, i) => (
          <Link key={x.href} href={x.href} style={{ "--tone": TONES[i % TONES.length], animationDelay: `${200 + i * 45}ms` } as React.CSSProperties}
            className="chip fade-up flex shrink-0 snap-start items-center gap-2 rounded-full py-2 pe-2 ps-3.5 text-[13.5px] font-bold text-white/90">
            <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--tone)", boxShadow: "0 0 10px var(--tone)" }} />
            {x.label}
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-black text-white/70">{x.n}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
