"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { preview, thumb, watchHref } from "@/lib/links";
import type { Title } from "@/lib/catalog";

type Item = Pick<Title, "id" | "title" | "en" | "year" | "runtime" | "genres" | "kind">;
const STEP = 4500;

/** 3D poster carousel: auto-rotates, arrows, dots, swipe; the front card plays its preview */
export default function PosterFan({ items, brand }: { items: Item[]; brand: string }) {
  const n = items.length;
  const [active, setActive] = useState(Math.floor(n / 2));
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const touch = useRef<number | null>(null);

  const go = useCallback((d: number) => { setActive((a) => (a + d + n) % n); setTick((t) => t + 1); }, [n]);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), STEP);
    return () => clearTimeout(id);
  }, [active, paused, tick, go]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [go]);

  const cur = items[active];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => { const s = touch.current; touch.current = null; setPaused(false); if (s === null) return; const dx = e.changedTouches[0].clientX - s; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
      <div className="fan relative">
        {items.map((t, k) => {
          let i = k - active;
          if (i > n / 2) i -= n;
          if (i < -n / 2) i += n;
          const d = Math.abs(i), on = i === 0;
          return (
            <Link key={t.id} href={on ? `/title/${t.id}/` : "#"} aria-label={t.title}
              onClick={(e) => { if (!on) { e.preventDefault(); go(i); } }}
              className={`fan-card group ${on ? "fan-on" : ""}`} data-far={d >= 3 ? "" : undefined} style={{ "--i": -i, "--d": d } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(t.id)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              {on && <video key={t.id} src={preview(t.id)} autoPlay muted loop playsInline className="fade-in-slow absolute inset-0 h-full w-full object-cover" />}
              <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent transition ${on ? "" : "bg-black/30"}`} />
              <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                <p className="text-[10px] font-black tracking-[0.3em] text-white/70">{brand}</p>
                <h3 className="text-2xl font-black leading-tight drop-shadow-[0_3px_12px_rgba(0,0,0,.9)] sm:text-3xl">{t.title}</h3>
              </div>
            </Link>
          );
        })}
      </div>

      {/* info + controls */}
      <div className="relative mx-auto mt-6 flex max-w-xl flex-col items-center text-center">
        <div key={cur.id} className="fade-up">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-white/75">
            <span className="rounded-md bg-white/10 px-2 py-0.5">{cur.kind === "series" ? "مسلسل" : "فيلم"}</span>{cur.year}<b className="text-brand">•</b>{cur.runtime}
            {cur.genres?.slice(0, 2).map((g) => <span key={g} className="rounded-full ring-1 ring-white/20 px-2.5 py-0.5 text-xs">{g}</span>)}
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Link href={watchHref(cur as Title, cur.kind === "series" ? 1 : undefined)} className="sheen relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-brand to-brand2 px-7 py-3 font-black text-[#04120f] transition hover:scale-105">
              <Icon n="play" size={18} />شاهد الآن
            </Link>
            <Link href={`/title/${cur.id}/`} className="flex items-center gap-2 rounded-full glass px-6 py-3 font-bold transition hover:bg-white/15"><Icon n="info" size={18} />التفاصيل</Link>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <button onClick={() => go(-1)} aria-label="السابق" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:scale-110 hover:bg-white/15 active:scale-95"><Icon n="back" size={20} /></button>
          <div className="flex items-center gap-2">
            {items.map((t, k) => (
              <button key={t.id} onClick={() => { setActive(k); setTick((x) => x + 1); }} aria-label={t.title}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ${k === active ? "w-10 bg-white/20" : "w-2.5 bg-white/30 hover:bg-white/60"}`}>
                {k === active && <i key={`${active}-${tick}-${paused}`} className={`absolute inset-y-0 right-0 bg-gradient-to-l from-brand to-brand2 ${paused ? "w-full" : "fan-progress"}`} />}
              </button>
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="التالي" className="grid h-12 w-12 place-items-center rounded-full glass transition hover:scale-110 hover:bg-white/15 active:scale-95"><Icon n="chevron" size={20} /></button>
        </div>
      </div>
    </div>
  );
}
