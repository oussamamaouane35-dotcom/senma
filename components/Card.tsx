"use client";
import { useState } from "react";
import Link from "next/link";
import { titleHref } from "@/lib/links";
import { CATS, type Title } from "@/lib/catalog";
import Thumb from "./Thumb";
import Icon from "./Icon";
import { useList } from "./ListProvider";

export default function Card({ t, rank, wide = true }: { t: Title; rank?: number; wide?: boolean }) {
  const { has, toggle, progress, hidden } = useList();
  const [live, setLive] = useState(false);
  if (hidden.includes(t.id)) return null;
  const eps = t.episodes?.length;
  const on = has(t.id);
  const p = progress[t.id];
  return (
    <div onMouseEnter={() => setLive(true)} onMouseLeave={() => setLive(false)} className={`group relative shrink-0 snap-start ${wide ? "w-[74vw] max-w-[320px] sm:w-[300px]" : "w-full"}`}>
      <Link href={titleHref(t)} className="block">
        <div className={`relative overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1.5 group-hover:ring-brand/60 group-hover:shadow-[0_18px_50px_-12px_hsl(${t.hue}_90%_55%/0.55)] ${wide ? "aspect-video" : "aspect-[16/10]"}`}>
          <Thumb t={t} live={live} className="transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          {rank && (
            <span className="absolute right-2.5 top-2.5 grid h-10 w-9 place-items-center rounded-lg bg-gradient-to-b from-brand to-brand2 text-center text-[10px] font-black leading-[1.05] text-[#04120f]">
              TOP<br /><b className="text-base">{rank}</b>
            </span>
          )}
          <span className="absolute left-2.5 top-2.5 flex gap-1.5">
            <b className="rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-bold backdrop-blur">HD</b>
            {eps ? <b className="rounded-md bg-gradient-to-b from-[#ff4d8d] to-[#d81b60] px-2 py-0.5 text-[11px] font-black shadow-lg">{eps} حلقات</b> : null}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <h3 className="line-clamp-1 text-lg font-extrabold leading-snug drop-shadow-lg">{t.title}</h3>
            <p className="text-[13px] font-semibold text-white/85"><b className={t.kind === "series" ? "text-[#ff7aa8]" : "text-brand"}>{t.kind === "series" ? "مسلسل" : "فيلم"}</b> · {CATS[t.cat].label} · {t.year} · {t.runtime}</p>
          </div>
          <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-[#04120f] shadow-xl"><Icon n="play" size={22} /></span>
          </span>
          {p ? <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20"><i className="block h-full bg-brand" style={{ width: `${p}%` }} /></span> : null}
        </div>
      </Link>
      <button
        onClick={() => toggle(t.id)}
        aria-label={on ? "إزالة من قائمتي" : "إضافة إلى قائمتي"}
        className={`absolute bottom-[3.9rem] left-3 grid h-9 w-9 place-items-center rounded-full text-lg opacity-0 backdrop-blur transition group-hover:opacity-100 ${on ? "bg-brand text-[#04120f] opacity-100" : "bg-black/60 hover:bg-brand hover:text-[#04120f]"}`}
      ><Icon n={on ? "check" : "plus"} size={18} /></button>
    </div>
  );
}
