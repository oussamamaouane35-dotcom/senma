"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CATS, type Title } from "@/lib/catalog";
import Player from "./Player";
import Share from "./Share";
import AdSlot from "./AdSlot";
import Rail from "./Rail";
import Icon from "./Icon";
import DownloadList from "./DownloadList";
import AdBlockGate from "./AdBlockGate";
import AdBreak from "./AdBreak";
import { AD_BREAK as ADS_ON, SLOT } from "@/lib/ads";
import { useList } from "./ListProvider";
import Episodes from "./Episodes";
import { titleHref, watchHref } from "@/lib/links";

const TABS = ["المشاهدة", "التحميل"] as const;

/** `series` + `ep` are set when `t` is one episode of a series */
export default function WatchView({ t, related, series, ep }: { t: Title; related: Title[]; series?: Title; ep?: number }) {
  const owner = series ?? t;
  const next = series?.episodes?.find((e) => e.k === (ep ?? 0) + 1);
  const prev = series?.episodes?.find((e) => e.k === (ep ?? 0) - 1);
  const servers = [{ name: "السيرفر الرئيسي", url: t.video }, ...(t.servers ?? []).filter((x) => x.url)];
  const [srv, setSrv] = useState(0);
  const playing = srv === 0 ? t : { ...t, video: servers[srv].url, files: undefined };
  const [tab, setTab] = useState<(typeof TABS)[number]>("المشاهدة");
  const { has, toggle } = useList();
  const on = has(owner.id);
  const [breakDone, setBreakDone] = useState(!ADS_ON);
  useEffect(() => {
    if (location.hash === "#download") setTab("التحميل");
    try { if (sessionStorage.getItem("cp:ad:" + t.id)) setBreakDone(true); } catch {}
  }, [t.id]);
  const finishBreak = () => { try { sessionStorage.setItem("cp:ad:" + t.id, "1"); } catch {} setBreakDone(true); };

  return (
    <main className="relative min-h-screen pb-32 pt-24 lg:pb-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] opacity-60" style={{ background: `radial-gradient(60% 55% at 50% 0%, hsl(${t.hue} 85% 42% / .55), transparent 72%)` }} />
      <div className="relative mx-auto max-w-6xl px-[4vw]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link href={titleHref(owner)} className="group flex items-center gap-3 rounded-full glass py-2 pe-5 ps-2 font-bold transition hover:bg-white/15">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand to-brand2 text-[#04120f] transition group-hover:-translate-x-1"><Icon n="back" size={18} /></span>
            {series ? "صفحة المسلسل" : "عودة إلى التفاصيل"}
          </Link>
          <button onClick={() => toggle(owner.id)} className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-bold transition ${on ? "bg-brand text-[#04120f]" : "glass hover:bg-white/15"}`}>
            <Icon n={on ? "check" : "plus"} size={18} />{on ? "في قائمتي" : "أضف إلى قائمتي"}
          </button>
        </div>

        <div className={series ? "gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_340px]" : ""}>
          <div className="min-w-0">
            <div className="fade-up relative">
              <div className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-brand/30 via-brand2/25 to-[color-mix(in_srgb,var(--pink)_25%,transparent)] blur-2xl" />
              <div className="relative"><AdBlockGate>{breakDone ? <Player key={srv} t={playing} autoPlay /> : <AdBreak title={t.title} onDone={finishBreak} />}</AdBlockGate></div>
            </div>
            {/* servers */}
            <div className="relative mt-5 rounded-3xl bg-surface/70 p-3 ring-1 ring-white/10 sm:p-4">
              <div className="mb-3 flex items-center gap-2 px-1 text-sm font-black text-white/85"><Icon n="server" size={18} />سيرفرات المشاهدة<span className="mr-auto hidden text-xs font-bold text-mut sm:inline">إذا توقف الفيديو جرّب سيرفراً آخر</span></div>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {servers.map((x, i) => (
                  <button key={i} onClick={() => setSrv(i)}
                    className={`flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-black transition active:scale-95 ${srv === i ? "bg-gradient-to-l from-brand to-brand2 text-[#04120f] shadow-[0_8px_24px_-10px_var(--brand)]" : "bg-white/[.06] text-white/80 ring-1 ring-white/10 hover:bg-white/[.12]"}`}>
                    <span className={`grid h-6 w-6 place-items-center rounded-lg text-xs ${srv === i ? "bg-black/15" : "bg-white/10"}`}>{i + 1}</span>{x.name || `سيرفر ${i + 1}`}
                    {srv === i && <i className="h-2 w-2 animate-pulse rounded-full bg-[#04120f]" />}
                  </button>
                ))}
              </div>
            </div>
            {series && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {prev ? <Link href={watchHref(owner, prev.k)} className="flex items-center justify-center gap-2 rounded-2xl bg-white/[.06] py-3 font-bold ring-1 ring-white/10 active:scale-95"><Icon n="back" size={18} />الحلقة السابقة</Link> : <span />}
                {next ? <Link href={watchHref(owner, next.k)} className="sheen relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-l from-brand to-brand2 py-3 font-black text-[#04120f] active:scale-95">الحلقة التالية<Icon n="chevron" size={18} /></Link> : <span />}
              </div>
            )}
          </div>
          {series && (
            <aside className="relative mt-5 h-[440px] lg:mt-0 lg:h-auto">
              <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl bg-surface/80 ring-1 ring-white/10">
                <h2 className="flex items-center gap-2 border-b border-white/10 px-4 py-3.5 font-black"><Icon n="layers" size={18} />جميع الحلقات</h2>
                <div className="min-h-0 flex-1"><Episodes t={series} current={ep} layout="list" /></div>
              </div>
            </aside>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black sm:text-5xl">{t.title}</h1>
            <p className="mt-1 text-sm font-bold tracking-[0.3em] text-brand">{t.en.toUpperCase()}</p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-[15px] font-semibold text-white/80">{CATS[t.cat].label}<b className="text-brand">•</b>{t.year}<b className="text-brand">•</b>{t.runtime}<span className="rounded border border-white/40 px-1.5 text-xs">HD</span></p>
          </div>
        </div>

        <div className="mt-9 flex gap-8 border-b border-line">
          {TABS.map((x) => (
            <button key={x} onClick={() => setTab(x)} className={`relative flex items-center gap-2 pb-3 text-xl font-black transition ${tab === x ? "text-brand" : "text-white/55 hover:text-white"}`}>
              <Icon n={x === "المشاهدة" ? "play" : "download"} size={18} />{x}{tab === x && <i className="absolute inset-x-0 -bottom-px h-[3px] rounded bg-brand" />}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          <AdSlot slot={SLOT.watch} />
          {tab === "المشاهدة" ? (
            <>
              <Share title={t.title} />
              <p className="max-w-3xl text-lg leading-9 text-white/85">{t.desc}</p>
            </>
          ) : (
            <>
              <div><h2 className="mb-1 text-2xl font-black">اختر جودة التحميل</h2><p className="mb-5 text-mut">ملفات MP4 مفتوحة الترخيص بروابط مباشرة.</p></div>
              <AdBlockGate><DownloadList t={t} /></AdBlockGate>
              <Share title={t.title} />
            </>
          )}
          <AdSlot slot={SLOT.watch2} />
        </div>
      </div>
      <div className="relative mt-12"><Rail title="شاهد أيضاً" items={related} /></div>
    </main>
  );
}
