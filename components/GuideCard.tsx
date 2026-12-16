"use client";
import { useState } from "react";
import Link from "next/link";
import { KIND_AR, type GCard } from "@/lib/guide-types";

const hue = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

/** poster card for a guide title. Without an image it shows a designed cover with the title. */
export default function GuideCard({ t, rank, fluid = false, bare = false }: { t: GCard; rank?: number; fluid?: boolean; bare?: boolean }) {
  const [bad, setBad] = useState(false);
  const h = hue(t.id);
  return (
    <Link href={`/info/${t.id}/`} className={`group relative block shrink-0 snap-start ${fluid ? "w-full" : "w-[30vw] max-w-[200px] sm:w-[180px]"}`}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl ring-1 sm:rounded-2xl ring-white/10 transition duration-300 group-hover:-translate-y-1.5 group-hover:ring-2 group-hover:ring-brand"
        style={{ background: `linear-gradient(150deg, hsl(${h} 60% 32%), hsl(${(h + 60) % 360} 55% 14%) 70%, #090d1c)` }}>
        {!t.poster || bad ? (
          <div className="absolute inset-0 z-[1] flex flex-col justify-end p-3 [text-shadow:0_2px_10px_rgba(0,0,0,.6)]">
            <span className="absolute -left-3 -top-6 text-[7rem] font-black leading-none text-white/10">{t.title.trim()[0]}</span>
            <b className="line-clamp-3 text-[15px] font-black leading-snug sm:text-lg">{t.title}</b>
            {t.en && <span className="mt-1 line-clamp-1 text-[11px] font-bold tracking-wide text-white/60" dir="ltr">{t.en}</span>}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.poster} alt={t.title} loading="lazy" decoding="async" onError={() => setBad(true)} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" style={{ animation: "fadeIn .5s both" }} />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
        {t.year ? <span className="absolute right-1.5 top-1.5 rounded-md bg-gradient-to-b from-brand to-[#14c9a8] px-1.5 py-0.5 text-[10px] font-black sm:right-2 sm:top-2 sm:rounded-lg sm:px-2 sm:text-xs text-[#04120f] shadow">{t.year}</span> : null}
        <span className="absolute left-1.5 top-1.5 rounded-md bg-black/55 px-1.5 py-0.5 text-[9.5px] font-black backdrop-blur sm:left-2 sm:top-2 sm:rounded-lg sm:px-2 sm:text-[11px]">{KIND_AR[t.kind]}</span>
        {t.rating ? <span className="absolute bottom-2 left-2 rounded-lg bg-[#f5c518] px-1.5 py-0.5 text-[11px] font-black text-black">★ {t.rating}</span> : null}
        {rank && <span className="absolute -bottom-3 right-1 text-[3.4rem] font-black leading-none text-transparent sm:text-[5rem] [-webkit-text-stroke:2px_rgba(255,255,255,.85)] drop-shadow-xl">{rank}</span>}
      </div>
      {!bare && <div className="px-0.5 pt-2 sm:px-1 sm:pt-2.5">
        <h3 className="line-clamp-1 text-[13px] font-extrabold sm:text-[15px] transition group-hover:text-brand">{t.title}</h3>
        <p className="line-clamp-1 text-[11px] font-semibold text-white/55 sm:text-xs">{[t.genres[0], t.countries[0]].filter(Boolean).join(" · ") || KIND_AR[t.kind]}</p>
      </div>}
    </Link>
  );
}
