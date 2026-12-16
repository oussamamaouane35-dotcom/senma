"use client";
import { useRef } from "react";
import Link from "next/link";
import type { Title } from "@/lib/catalog";
import Card from "./Card";
import PosterCard from "./PosterCard";
import Reveal from "./Reveal";

export default function Rail({ title, items, href, ranked, wide = false }: { title: string; items: Title[]; href?: string; ranked?: boolean; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 640, behavior: "smooth" });
  return (
    <Reveal><section className="group/rail relative mb-10">
      <div className="mb-4 flex items-center justify-between px-[4vw]">
        <h2 className="flex items-center gap-3 text-xl font-black sm:text-2xl"><i className="h-6 w-1.5 rounded bg-gradient-to-b from-brand to-brand2" />{title}</h2>
        {href && <Link href={href} className="rounded-full glass px-4 py-1.5 text-sm font-semibold text-mut transition hover:text-white">مشاهدة الكل ‹</Link>}
      </div>
      <div ref={ref} className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-[4vw] pb-4 pt-1">
        {items.map((t, i) => wide ? <Card key={t.id} t={t} rank={ranked ? i + 1 : undefined} /> : <PosterCard key={t.id} t={t} rank={ranked ? i + 1 : undefined} />)}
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
