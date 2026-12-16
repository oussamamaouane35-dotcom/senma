"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import DownloadList from "./DownloadList";
import { CATS, type Title } from "@/lib/catalog";
import Art from "./Art";
import Rail from "./Rail";
import AdSlot from "./AdSlot";
import Share from "./Share";
import { useList } from "./ListProvider";

const TABS = ["ذات صلة", "التحميل", "التفاصيل"] as const;
const D = (n: number) => ({ animationDelay: `${n}ms` });

export default function TitleView({ t, related }: { t: Title; related: Title[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("ذات صلة");
  const [ready, setReady] = useState(false);
  const { has, toggle, progress } = useList();
  const on = has(t.id);
  const p = progress[t.id];


  return (
    <main>
      <section className="relative min-h-[100svh] overflow-hidden pb-6 lg:min-h-[92vh]">
        <div className="kenburns absolute inset-0">
          <Art hue={t.hue} big letter={t.title.trim()[0]} />
          <video className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
            src={`${t.video}#t=${t.thumbAt}`} autoPlay muted loop playsInline preload="auto" onPlaying={() => setReady(true)} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent lg:bg-gradient-to-l lg:from-bg/95 lg:via-bg/35" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-bg via-transparent to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent" />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-[5vw] pb-28 pt-32 lg:min-h-[92vh] lg:items-start lg:pb-36 lg:pr-[4vw]">
          <div className="max-w-[640px] lg:mr-0 lg:ml-auto lg:w-[640px]">
            <h1 className="fade-up bg-gradient-to-b from-white via-white to-brand bg-clip-text text-[3.4rem] font-black leading-[1.2] text-transparent drop-shadow-[0_6px_30px_rgba(0,0,0,.6)] sm:text-8xl lg:text-[7rem]" style={D(0)}>{t.title}</h1>
            <p className="fade-up mb-5 text-sm font-extrabold tracking-[0.4em] text-brand" style={D(80)}>{t.en.toUpperCase()}</p>
            <p className="fade-up mb-3 text-xl font-extrabold" style={D(150)}>{t.tagline}</p>
            <p className="fade-up mb-4 flex flex-wrap items-center gap-2.5 text-[15px] font-bold" style={D(220)}>
              <span>فيلم</span><b className="text-brand">•</b><span>{CATS[t.cat].label}</span><b className="text-brand">•</b><span>{t.year}</span><b className="text-brand">•</b><span>{t.runtime}</span>
              <span className="rounded border border-white/50 px-1.5 text-xs">HD</span>
            </p>
            <p className="fade-up mb-4 flex flex-wrap gap-2" style={D(280)}>{(t.genres ?? []).map((g) => <span key={g} className="rounded-full glass px-3.5 py-1 text-sm font-semibold">{g}</span>)}</p>
            <p className="fade-up mb-5 max-w-xl text-base leading-8 text-white/90" style={D(340)}>{t.desc}</p>
            <p className="fade-up mb-7 flex flex-wrap items-center gap-2 text-[15px] font-bold text-white" style={D(400)}>
              {(t.credits ?? []).map((c, i) => <span key={c} className="flex items-center gap-2">{i > 0 && <b className="text-brand">•</b>}{c}</span>)}
            </p>
            <div className="fade-up flex items-center gap-3" style={D(480)}>
              <Link href={`/watch/${t.id}`} className="sheen flex flex-1 items-center justify-center gap-3 rounded-full bg-gradient-to-l from-brand to-[#7df7e2] px-8 py-4 text-lg font-black text-[#04120f] shadow-[0_14px_50px_-10px_rgba(45,245,208,.75)] transition hover:scale-[1.04] sm:flex-none sm:px-12">
                <Icon n="play" size={24} />{p && p < 96 ? "أكمل المشاهدة" : "شاهد الآن"}
              </Link>
              <button onClick={() => toggle(t.id)} aria-label="قائمتي" className={`grid h-14 w-14 shrink-0 place-items-center rounded-full glass transition hover:scale-110 ${on ? "bg-brand! text-[#04120f]" : ""}`}><Icon n={on ? "check" : "plus"} size={24} /></button>
              <Link href={`/watch/${t.id}#download`} aria-label="تحميل" className="grid h-14 w-14 shrink-0 place-items-center rounded-full glass transition hover:scale-110 hover:bg-white/20"><Icon n="download" size={24} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-24 pb-10 lg:-mt-28">
        <div className="mx-[4vw] mb-8 flex gap-7 border-b border-line">
          {TABS.map((x) => (
            <button key={x} onClick={() => setTab(x)} className={`relative pb-3 text-xl font-black transition ${tab === x ? "text-brand" : "text-white/55 hover:text-white"}`}>
              {x}{tab === x && <i className="absolute inset-x-0 -bottom-px h-[3px] rounded bg-brand" />}
            </button>
          ))}
        </div>
        {tab === "ذات صلة" && <><div className="mx-[4vw] mb-6"><AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_RELATED} /></div><Rail title="قد يعجبك أيضاً" items={related} /></>}
        {tab === "التفاصيل" && (
          <dl className="mx-[4vw] grid max-w-3xl gap-3 sm:grid-cols-2">
            {[["الاسم", t.title], ["الاسم الأصلي", t.en], ["التصنيف", CATS[t.cat].label], ["السنة", String(t.year)], ["المدة", t.runtime], ["الجودة", "HD"], ["الترخيص", "Creative Commons"]].map(([k, v]) => (
              <div key={k} className="rounded-2xl glass px-5 py-4"><dt className="text-sm text-mut">{k}</dt><dd className="text-lg font-extrabold">{v}</dd></div>
            ))}
          </dl>
        )}
        {tab === "التحميل" && (
          <div className="mx-[4vw] max-w-5xl space-y-6">
            <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_DOWNLOAD} />
            <div>
              <h3 className="mb-1 text-2xl font-black">تحميل {t.title}</h3>
              <p className="mb-5 text-mut">الملفات مفتوحة الترخيص ويمكنك حفظها ومشاركتها مع ذكر المصدر.</p>
              <DownloadList t={t} />
            </div>
            <Share title={t.title} />
          </div>
        )}
      </section>

    </main>
  );
}