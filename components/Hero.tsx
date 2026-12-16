"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CATS, type Title } from "@/lib/catalog";
import Thumb from "./Thumb";
import Backdrop from "./Backdrop";
import { watchHref } from "@/lib/links";
import Icon from "./Icon";
import TitleSheet from "./TitleSheet";
import { useList } from "./ListProvider";

const D = (n: number) => ({ animationDelay: `${n}ms` });
const STEP = 8000;

export default function Hero({ items }: { items: Title[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sheet, setSheet] = useState<Title | null>(null);
  const { has, toggle } = useList();
  const touch = useRef<number | null>(null);
  const n = items.length;
  const t = items[i];
  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (paused || sheet) return;
    const h = setTimeout(() => go(1), STEP);
    return () => clearTimeout(h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused, sheet, n]);

  const play = watchHref(t, t.kind === "series" ? 1 : undefined);
  const eps = t.episodes?.length;
  const on = has(t.id);

  return (
    <section className="relative h-[86svh] min-h-[600px] w-full overflow-hidden lg:h-[94vh] lg:min-h-[680px]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const s = touch.current; touch.current = null; if (s === null) return; const dx = e.changedTouches[0].clientX - s; if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1); }}>
      {/* backdrop: still image first, the preview fades in once it plays */}
      <div key={t.id} className="absolute inset-0 fade-in-slow">
        <Backdrop t={t} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/35 to-transparent lg:bg-gradient-to-l lg:from-bg/95 lg:via-bg/40" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-bg via-bg/80 to-transparent lg:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-bg via-transparent to-bg/60 lg:block" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/70 to-transparent" />

      <div key={`c${t.id}`} className="absolute inset-x-0 bottom-14 z-10 flex flex-col items-center px-[6vw] text-center lg:inset-x-auto lg:bottom-48 lg:right-[4vw] lg:max-w-[640px] lg:items-start lg:px-0 lg:text-right">
        {/* rank badge */}
        <p className="fade-up mb-3 flex items-center gap-2.5 text-[15px] font-extrabold" style={D(0)}>
          <span className="flex flex-col items-center rounded-lg bg-gradient-to-b from-[var(--pink)] to-brand2 px-1.5 pb-0.5 pt-1 leading-none shadow-[0_6px_20px_-6px_var(--pink)]">
            <b className="text-[9px] tracking-widest">TOP</b><b className="text-lg">{String(i + 1).padStart(2, "0")}</b>
          </span>
          في اختيارات سينما برو
        </p>
        <h1 className="fade-up text-[clamp(2.4rem,12vw,3.4rem)] font-black leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,.85)] sm:text-7xl" style={D(90)}>{t.title}</h1>
        <p className="fade-up mb-3 mt-1 text-[12px] font-extrabold tracking-[0.35em] text-brand" style={D(150)}>{t.en.toUpperCase()}</p>
        <p className="fade-up mb-2 flex items-center gap-2 text-[17px] font-black" style={D(210)}>
          <span className="grid h-5 w-5 rotate-45 place-items-center rounded-[5px] bg-brand"><i className="block h-1.5 w-1.5 -rotate-45 rounded-full bg-[#04120f]" /></span>
          {eps ? `${eps} حلقات متوفرة لك مجاناً` : "متوفر لك مجاناً بجودة عالية"}
        </p>
        <p className="fade-up mb-2 flex flex-wrap items-center justify-center gap-x-2 text-[15px] font-semibold text-white/80 lg:justify-start" style={D(270)}>
          {t.year}<b className="text-brand">•</b>{t.kind === "series" ? "مسلسل" : "فيلم"}<b className="text-brand">•</b>{CATS[t.cat].label}
          {t.genres?.slice(0, 2).map((g) => <span key={g} className="text-white/60">| {g}</span>)}
          <span className="rounded border border-white/40 px-1.5 text-xs">HD</span>
        </p>
        <p className="fade-up mb-6 text-[16px] font-extrabold text-[#f5c84c] lg:text-lg" style={D(330)}>{t.tagline}</p>
        <p className="fade-up mb-6 hidden max-w-xl text-base leading-8 text-white/90 lg:line-clamp-3" style={D(380)}>{t.desc}</p>

        {/* phone: [+]  [ شاهد الآن ]  [⋯] */}
        <div className="fade-up flex w-full max-w-sm items-center gap-3 lg:hidden" style={D(420)}>
          <button onClick={() => toggle(t.id)} aria-label={on ? "إزالة من قائمتي" : "أضف إلى قائمتي"}
            className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full transition active:scale-90 ${on ? "bg-brand text-[#04120f]" : "bg-white/12 ring-1 ring-white/15 backdrop-blur-md"}`}><Icon n={on ? "check" : "plus"} size={24} /></button>
          <Link href={play} className="flex h-[54px] flex-1 items-center justify-center gap-2.5 rounded-full bg-white text-lg font-black text-[#07101c] shadow-[0_12px_40px_-10px_rgba(255,255,255,.45)] transition active:scale-95">
            <Icon n="play" size={22} />شاهد الآن
          </Link>
          <button onClick={() => setSheet(t)} aria-label="المزيد"
            className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full bg-white/12 ring-1 ring-white/15 backdrop-blur-md transition active:scale-90"><Icon n="more" size={24} /></button>
        </div>

        {/* computer */}
        <div className="fade-up hidden items-center gap-3 lg:flex" style={D(420)}>
          <Link href={play} className="sheen flex items-center justify-center gap-3 rounded-full bg-white px-10 py-3.5 text-lg font-black text-[#07101c] shadow-[0_10px_40px_-8px_rgba(45,245,208,.6)] transition hover:scale-105">
            <Icon n="play" size={24} /> شاهد الآن
          </Link>
          <button onClick={() => toggle(t.id)} aria-label="قائمتي" className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full glass transition hover:scale-110 ${on ? "bg-brand! text-[#04120f]" : ""}`}><Icon n={on ? "check" : "plus"} size={24} /></button>
          <Link href={`${play}#download`} className="flex h-[52px] items-center gap-2 rounded-full glass px-6 font-bold transition hover:scale-105"><Icon n="download" size={22} />تحميل</Link>
          <button onClick={() => setSheet(t)} aria-label="المزيد" className="grid h-[52px] w-[52px] place-items-center rounded-full glass transition hover:scale-110"><Icon n="more" size={24} /></button>
        </div>
      </div>

      {/* phone: dots */}
      <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2 lg:hidden">
        {items.map((x, k) => (
          <button key={x.id} onClick={() => setI(k)} aria-label={x.title}
            className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-9 bg-white" : "w-2 bg-white/35"}`} />
        ))}
      </div>

      {/* computer: thumbnails */}
      <div className="no-scrollbar absolute inset-x-0 bottom-5 z-10 hidden items-end gap-3 overflow-x-auto px-[4vw] pb-1 lg:flex">
        {items.map((x, k) => (
          <button key={x.id} onClick={() => setI(k)} aria-label={x.title}
            className={`relative shrink-0 overflow-hidden rounded-2xl transition-all duration-500 ${k === i ? "h-[84px] w-[150px] ring-2 ring-white" : "h-16 w-28 opacity-70 hover:opacity-100"}`}>
            <Thumb t={x} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-1.5 text-[11px] font-bold">{x.title}</span>
            {k === i && !paused && <span key={`b${i}`} className="absolute inset-x-0 bottom-0 h-[3px] origin-right bg-brand" style={{ animation: `bar ${STEP / 1000}s linear both` }} />}
          </button>
        ))}
      </div>

      <TitleSheet t={sheet} onClose={() => setSheet(null)} />
    </section>
  );
}
