"use client";
import { useState } from "react";
import Link from "next/link";
import { CATS, type Title } from "@/lib/catalog";
import { titleHref } from "@/lib/links";
import Thumb from "./Thumb";
import Icon from "./Icon";
import { useList } from "./ListProvider";

/** tall 2:3 poster card with year / quality / episode badges and the title under the art */
export default function PosterCard({ t, rank, fluid = false }: { t: Title; rank?: number; fluid?: boolean }) {
  const { has, toggle, progress } = useList();
  const [live, setLive] = useState(false);
  const on = has(t.id);
  const eps = t.episodes?.length;
  const p = progress[t.id];
  return (
    <div onMouseEnter={() => setLive(true)} onMouseLeave={() => setLive(false)}
      className={`group relative shrink-0 snap-start ${fluid ? "w-full" : "w-[30vw] max-w-[220px] sm:w-[200px]"}`}>
      <Link href={titleHref(t)} className="block">
        <div className={`relative aspect-[2/3] overflow-hidden rounded-xl ring-1 sm:rounded-2xl ring-white/10 transition duration-300 group-hover:-translate-y-1.5 group-hover:ring-2 group-hover:ring-brand group-hover:shadow-[0_20px_50px_-12px_hsl(${t.hue}_90%_55%/0.6)]`}>
          <Thumb t={t} live={live} className="transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          {/* badges */}
          <span className="absolute right-1.5 top-1.5 rounded-md bg-gradient-to-b from-brand to-[#14c9a8] px-1.5 py-0.5 text-[10px] font-black sm:right-2 sm:top-2 sm:rounded-lg sm:px-2 sm:text-xs text-[#04120f] shadow">{t.year}</span>
          <span className="absolute left-1.5 top-1.5 flex flex-col items-start gap-1 max-sm:[&>b]:px-1.5 max-sm:[&>b]:text-[9.5px] sm:left-2 sm:top-2">
            <b className="rounded-lg bg-gradient-to-b from-brand2 to-[#6b46ff] px-2 py-0.5 text-[11px] font-black shadow">{t.files?.length ? "1080p" : "HD"}</b>
            {eps ? <b className="rounded-lg bg-gradient-to-b from-[#ff4d8d] to-[#d81b60] px-2 py-0.5 text-[11px] font-black shadow">{eps} حلقات</b> : null}
          </span>
          {rank && <span className="absolute -bottom-3 right-1 text-[3.6rem] font-black leading-none text-transparent sm:text-[5.5rem] [-webkit-text-stroke:2px_rgba(255,255,255,.85)] drop-shadow-xl">{rank}</span>}
          <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
            <span className="grid h-14 w-14 scale-75 place-items-center rounded-full bg-brand text-[#04120f] shadow-[0_0_30px_var(--brand)] transition duration-300 group-hover:scale-100"><Icon n="play" size={22} /></span>
          </span>
          {p ? <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20"><i className="block h-full bg-brand" style={{ width: `${p}%` }} /></span> : null}
        </div>
        <div className="px-0.5 pt-2 sm:px-1 sm:pt-2.5">
          <h3 className="line-clamp-1 text-[13px] font-extrabold sm:text-[15px] transition group-hover:text-brand">{t.kind === "series" ? "مسلسل " : "فيلم "}{t.title}</h3>
          <p className="line-clamp-1 text-[11px] font-semibold text-white/55 sm:text-xs">{t.kind === "series" ? `${eps ?? ""} حلقات متوفرة مجاناً` : "متوفر مجاناً"}</p>
        </div>
      </Link>
      <button onClick={() => toggle(t.id)} aria-label={on ? "إزالة من قائمتي" : "إضافة إلى قائمتي"}
        className={`absolute bottom-[4.4rem] left-2 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${on ? "bg-brand text-[#04120f]" : "bg-black/60 opacity-0 hover:bg-brand hover:text-[#04120f] group-hover:opacity-100"}`}>
        <Icon n={on ? "check" : "plus"} size={18} />
      </button>
    </div>
  );
}
