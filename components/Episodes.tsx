"use client";
import { useState } from "react";
import Link from "next/link";
import { episodeTitle, seasonsOf, type Title } from "@/lib/catalog";
import { thumb, watchHref } from "@/lib/links";
import Thumb from "./Thumb";
import Icon from "./Icon";
import { useList } from "./ListProvider";

/**
 * Seasons + episodes of a series. `current` = the playing episode's `k`.
 * layout "grid" for the title page, "list" for the column beside the player.
 */
export default function Episodes({ t, current, layout = "grid" }: { t: Title; current?: number; layout?: "grid" | "list" }) {
  const { progress } = useList();
  const all = t.episodes ?? [];
  const seasons = seasonsOf(t);
  const curSeason = all.find((e) => e.k === current)?.season ?? seasons[0] ?? 1;
  const [season, setSeason] = useState(curSeason);
  const eps = all.filter((e) => (e.season ?? 1) === season);
  const list = layout === "list";

  return (
    <div className={list ? "flex h-full flex-col" : ""}>
      <div className={`mb-4 flex items-center gap-3 ${list ? "px-4 pt-4" : ""}`}>
        {seasons.length > 1 ? (
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {seasons.map((s) => (
              <button key={s} onClick={() => setSeason(s)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-black transition ${s === season ? "bg-gradient-to-l from-brand to-brand2 text-[#04120f] shadow-[0_6px_20px_-8px_var(--brand)]" : "bg-white/[.07] text-white/75 hover:bg-white/15"}`}>
                الموسم {s}
              </button>
            ))}
          </div>
        ) : <span className="rounded-full bg-gradient-to-l from-brand to-brand2 px-5 py-2 text-sm font-black text-[#04120f]">الموسم {season}</span>}
        <span className="mr-auto shrink-0 text-sm font-bold text-mut">{eps.length} حلقة</span>
      </div>
      <ol className={list ? "no-scrollbar flex-1 space-y-1.5 overflow-y-auto px-2 pb-3" : "grid gap-4 lg:grid-cols-2"}>
        {eps.map((e, i) => {
          const k = e.k!;
          const et = episodeTitle(t, k)!;
          const p = progress[et.id];
          const on = current === k;
          const img = e.img || (t.local ? thumb(`${t.id}-e${k}`) : undefined);
          if (list) return (
            <li key={k}>
              <Link href={watchHref(t, k)} scroll={false}
                className={`group flex items-center gap-3 rounded-2xl p-2 transition ${on ? "bg-brand/15 ring-1 ring-brand" : "hover:bg-white/[.07]"}`}>
                <span className={`relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl ${on ? "ring-2 ring-brand" : ""}`}>
                  <Thumb t={et} img={img} className="transition duration-500 group-hover:scale-110" />
                  {on && <span className="absolute inset-0 grid place-items-center bg-black/45"><span className="flex h-4 items-end gap-0.5">{[0, 1, 2].map((b) => <i key={b} className="eq-bar w-1 rounded-sm bg-brand" style={{ animationDelay: `${b * 0.15}s` }} />)}</span></span>}
                  {p ? <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25"><i className="block h-full bg-brand" style={{ width: `${p}%` }} /></span> : null}
                </span>
                <span className="min-w-0">
                  <b className={`block text-[15px] ${on ? "text-brand" : ""}`}>الحلقة {e.n}</b>
                  <span className="line-clamp-1 text-xs text-white/60">{e.title || e.runtime}</span>
                </span>
              </Link>
            </li>
          );
          return (
            <li key={k} className="fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <Link href={watchHref(t, k)} className={`group flex gap-4 rounded-3xl p-3 transition ${on ? "bg-brand/15 ring-2 ring-brand" : "glass hover:bg-white/10"}`}>
                <div className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-2xl sm:w-52">
                  <Thumb t={et} img={img} className="transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-black/25" />
                  <span className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-[var(--pink)] to-[color-mix(in_srgb,var(--pink)_70%,#000)] text-center text-[10px] font-black leading-tight shadow-lg">الحلقة<b className="text-lg leading-none">{e.n}</b></span>
                  <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-[#04120f]"><Icon n="play" size={20} /></span>
                  </span>
                  {p ? <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25"><i className="block h-full bg-brand" style={{ width: `${p}%` }} /></span> : null}
                </div>
                <div className="min-w-0 py-1">
                  <p className="text-sm font-bold text-brand">{on ? "تُعرض الآن" : `الموسم ${e.season ?? 1} · الحلقة ${e.n}`}{e.runtime && ` · ${e.runtime}`}</p>
                  <h4 className="line-clamp-1 text-lg font-black">{e.title || `الحلقة ${e.n}`}</h4>
                  {e.en && <p className="mb-1 text-xs font-bold tracking-widest text-white/50">{e.en.toUpperCase()}</p>}
                  <p className="line-clamp-2 text-sm leading-6 text-white/75">{e.desc}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
