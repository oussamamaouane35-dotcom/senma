"use client";
import { useRef } from "react";
import Link from "next/link";
import type { GCard } from "@/lib/guide-types";
import GuideCard from "./GuideCard";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function GuideRail({ title, items, href, ranked, sub }: { title: string; items: GCard[]; href?: string; ranked?: boolean; sub?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 640, behavior: "smooth" });
  return (
    <Reveal><section className="group/rail relative mb-8 sm:mb-10">
      <div className="mb-3 flex items-center justify-between gap-3 px-[4vw] sm:mb-4">
        {href ? (
          <Link href={href} className="group/t flex items-center gap-2 text-[19px] font-black sm:gap-3 sm:text-2xl"><i className="hidden h-6 w-1.5 rounded bg-gradient-to-b from-brand to-brand2 sm:block" />{title}<Icon n="chevron" size={20} className="text-white/70 transition group-hover/t:-translate-x-1 group-hover/t:text-brand" /></Link>
        ) : <h2 className="flex items-center gap-2 text-[19px] font-black sm:gap-3 sm:text-2xl"><i className="hidden h-6 w-1.5 rounded bg-gradient-to-b from-brand to-brand2 sm:block" />{title}</h2>}
        {href && <Link href={href} className="hidden shrink-0 rounded-full glass px-4 py-1.5 text-sm font-semibold text-mut transition hover:text-white sm:block">مشاهدة الكل ‹</Link>}
      </div>
      {sub && <p className="-mt-1.5 mb-3 px-[4vw] text-xs font-semibold text-mut sm:pr-[calc(4vw+1.25rem)]">{sub}</p>}
      <div ref={ref} className="no-scrollbar flex snap-x scroll-px-[4vw] gap-3 overflow-x-auto px-[4vw] pb-4 pt-1 sm:gap-4">
        {items.map((t, i) => <GuideCard key={t.id} t={t} rank={ranked ? i + 1 : undefined} />)}
      </div>
      {(["right", "left"] as const).map((s) => (
        <button key={s} onClick={() => scroll(s === "right" ? 1 : -1)} aria-label="تمرير"
          className={`absolute top-[55%] z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass text-2xl opacity-0 transition hover:bg-brand hover:text-[#04120f] group-hover/rail:opacity-100 md:grid ${s === "right" ? "right-3" : "left-3"}`}>
          {s === "right" ? "›" : "‹"}
        </button>
      ))}
    </section></Reveal>
  );
}
