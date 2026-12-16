"use client";
import Link from "next/link";
import { episodeTitle, type Title } from "@/lib/catalog";
import { poster, watchHref } from "@/lib/links";
import Thumb from "./Thumb";
import Icon from "./Icon";
import { useList } from "./ListProvider";

/** episode list for a series; `current` highlights the one playing */
export default function Episodes({ t, current, compact = false }: { t: Title; current?: number; compact?: boolean }) {
  const { progress } = useList();
  const eps = t.episodes ?? [];
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-gradient-to-l from-brand to-brand2 px-5 py-2 font-black text-[#04120f]">الموسم 1</span>
        <span className="text-mut">{eps.length} حلقات</span>
      </div>
      <ol className={`grid gap-4 ${compact ? "md:grid-cols-2 xl:grid-cols-3" : "lg:grid-cols-2"}`}>
        {eps.map((e, i) => {
          const et = episodeTitle(t, e.n)!;
          const p = progress[et.id];
          const on = current === e.n;
          return (
            <li key={e.n} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <Link href={watchHref(t, e.n)} className={`group flex gap-4 rounded-3xl p-3 transition ${on ? "bg-brand/15 ring-2 ring-brand" : "glass hover:bg-white/10"}`}>
                <div className={`relative aspect-video shrink-0 overflow-hidden rounded-2xl ${compact ? "w-36" : "w-40 sm:w-52"}`}>
                  <Thumb t={et} img={t.local ? poster(`${t.id}-e${e.n}`) : undefined} className="transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-black/25" />
                  <span className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-[#ff4d8d] to-[#d81b60] text-center text-[10px] font-black leading-tight shadow-lg">الحلقة<b className="text-lg leading-none">{e.n}</b></span>
                  <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-[#04120f]"><Icon n={on ? "pause" : "play"} size={20} /></span>
                  </span>
                  {p ? <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25"><i className="block h-full bg-brand" style={{ width: `${p}%` }} /></span> : null}
                </div>
                <div className="min-w-0 py-1">
                  <p className="text-sm font-bold text-brand">{on ? "تُعرض الآن" : `الحلقة ${e.n}`} · {e.runtime}</p>
                  <h4 className="line-clamp-1 text-lg font-black">{e.title}</h4>
                  <p className="mb-1 text-xs font-bold tracking-widest text-white/50">{e.en.toUpperCase()}</p>
                  {!compact && <p className="line-clamp-2 text-sm leading-6 text-white/75">{e.desc}</p>}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
