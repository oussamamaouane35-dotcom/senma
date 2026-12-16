"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CATS, type Title } from "@/lib/catalog";
import Thumb from "./Thumb";
import Art from "./Art";
import Icon from "./Icon";
import { useList } from "./ListProvider";

const D = (n: number) => ({ animationDelay: `${n}ms` });

export default function Hero({ items }: { items: Title[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState<string | null>(null);
  const { has, toggle } = useList();
  const t = items[i];

  useEffect(() => {
    if (paused) return;
    const h = setTimeout(() => setI((x) => (x + 1) % items.length), 9000);
    return () => clearTimeout(h);
  }, [i, paused, items.length]);

  return (
    <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden lg:h-[94vh]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* backdrop: animated art + video on top once it plays */}
      <div key={t.id} className="absolute inset-0 fade-in-slow">
        <div className="kenburns absolute inset-0">
          <Art hue={t.hue} big letter={t.title.trim()[0]} />
          <video
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready === t.id ? "opacity-100" : "opacity-0"}`}
            src={`${t.video}#t=${t.thumbAt}`} autoPlay muted loop playsInline preload="auto"
            onPlaying={() => setReady(t.id)}
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent lg:bg-gradient-to-l lg:from-bg/95 lg:via-bg/40" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-bg via-transparent to-bg/60 lg:block" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

      <div key={`c${t.id}`} className="absolute inset-x-0 bottom-[12.5rem] z-10 px-[5vw] sm:bottom-48 lg:inset-x-auto lg:right-[4vw] lg:max-w-[640px] lg:px-0">
        <span className="fade-up mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-bold" style={D(0)}>
          <i className="pulse h-2.5 w-2.5 rounded-full bg-brand" /> {t.badge ?? "متوفر مجاناً"}
        </span>
        <h1 className="fade-up text-[2.6rem] font-black leading-[1.25] drop-shadow-[0_4px_24px_rgba(0,0,0,.8)] sm:text-7xl" style={D(100)}>{t.title}</h1>
        <p className="fade-up mb-3 text-[13px] font-extrabold tracking-[0.3em] text-brand" style={D(180)}>{t.en.toUpperCase()}</p>
        <p className="fade-up mb-2 text-lg font-extrabold text-white sm:text-xl" style={D(260)}>{t.tagline}</p>
        <p className="fade-up mb-3 flex flex-wrap items-center gap-2 text-[15px] font-semibold text-white/85" style={D(340)}>
          {t.year}<b className="text-brand">•</b>{CATS[t.cat].label}<b className="text-brand">•</b>{t.runtime}<span className="rounded border border-white/40 px-1.5 text-xs">HD</span>
        </p>
        <p className="fade-up mb-6 line-clamp-3 max-w-xl text-base leading-8 text-white/90" style={D(420)}>{t.desc}</p>
        <div className="fade-up flex items-center gap-3" style={D(520)}>
          <Link href={`/watch/${t.id}`} className="sheen flex flex-1 items-center justify-center gap-3 rounded-full bg-white px-8 py-3.5 text-lg font-black text-[#07101c] shadow-[0_10px_40px_-8px_rgba(45,245,208,.6)] transition hover:scale-105 sm:flex-none sm:px-10">
            <Icon n="play" size={24} /> شاهد الآن
          </Link>
          <button onClick={() => toggle(t.id)} aria-label="قائمتي" className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full glass text-2xl transition hover:scale-110 ${has(t.id) ? "bg-brand! text-[#04120f]" : ""}`}><Icon n={has(t.id) ? "check" : "plus"} size={24} /></button>
          <Link href={`/watch/${t.id}#download`} aria-label="تحميل" className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full glass text-xl transition hover:scale-110 sm:w-auto sm:gap-2 sm:px-6 sm:text-base sm:font-bold"><Icon n="download" size={22} /><span className="hidden sm:inline">تحميل</span></Link>
        </div>
      </div>

      <div className="no-scrollbar absolute inset-x-0 bottom-[5.6rem] z-10 flex items-end lg:bottom-5 gap-3 overflow-x-auto px-[5vw] pb-1 lg:px-[4vw]">
        {items.map((x, k) => (
          <button key={x.id} onClick={() => setI(k)} aria-label={x.title}
            className={`relative shrink-0 overflow-hidden rounded-2xl transition-all duration-500 ${k === i ? "h-[72px] w-[128px] ring-2 ring-white sm:h-[84px] sm:w-[150px]" : "h-14 w-24 opacity-70 hover:opacity-100 sm:h-16 sm:w-28"}`}>
            <Thumb t={x} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-1.5 text-[11px] font-bold">{x.title}</span>
            {k === i && !paused && <span key={`b${i}`} className="absolute inset-x-0 bottom-0 h-[3px] origin-right bg-brand" style={{ animation: "bar 9s linear both" }} />}
          </button>
        ))}
      </div>
    </section>
  );
}
