"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import AdSlot from "./AdSlot";
import { DOWNLOAD_GATE as ADS_ON, GATE_SECONDS, SLOT } from "@/lib/ads";
import type { Title } from "@/lib/catalog";

const LABEL: Record<string, string> = { "1080p": "Full HD", "720p": "HD", "480p": "جودة متوسطة", "360p": "توفير البيانات", "HD": "جودة عالية" };
const WAIT = GATE_SECONDS;

export default function DownloadList({ t }: { t: Title }) {
  const files = t.files ?? [{ q: "HD", url: t.video, size: t.size ?? "" }];
  const [pick, setPick] = useState<(typeof files)[number] | null>(null);
  const [left, setLeft] = useState(WAIT);

  useEffect(() => {
    if (!pick || left <= 0) return;
    const h = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(h);
  }, [pick, left]);

  const choose = (f: (typeof files)[number]) => {
    if (!ADS_ON) { window.open(f.url, "_blank", "noopener"); return; }
    setLeft(WAIT); setPick(f);
  };

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {files.map((f, i) => (
          <li key={f.q} style={{ animationDelay: `${i * 90}ms` }} className="fade-up">
            <button onClick={() => choose(f)} className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.09] to-white/[0.03] p-5 text-start ring-1 ring-white/15 transition duration-300 hover:-translate-y-1.5 hover:ring-brand/70 hover:shadow-[0_20px_50px_-15px_rgba(45,245,208,.5)]">
              <span className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-brand/20 blur-2xl transition group-hover:bg-brand/40" />
              <div className="relative flex items-start justify-between">
                <div>
                  <b className="block text-4xl font-black leading-none">{f.q}</b>
                  <span className="mt-1.5 inline-block rounded-full bg-brand/15 px-3 py-0.5 text-xs font-extrabold text-brand">{LABEL[f.q] ?? "جودة عالية"}</span>
                </div>
                <Icon n="hd" size={30} className="text-white/35" />
              </div>
              <div className="relative flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-mut">MP4{f.size ? ` · ${f.size}` : ""}</span>
                <span className="flex items-center gap-2 rounded-full bg-gradient-to-l from-brand to-brand2 py-2.5 pe-5 ps-4 font-black text-[#04120f] transition group-hover:scale-105"><Icon n="download" size={20} />تحميل</span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {pick && (
        <div className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md" onClick={() => setPick(null)}>
          <div className="page-in w-full max-w-lg rounded-3xl bg-surface p-7 text-center ring-1 ring-white/15" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-bold text-mut">تحميل {t.title}</p>
            <h3 className="mb-5 text-3xl font-black">{pick.q} <span className="text-brand">· {LABEL[pick.q] ?? "جودة عالية"}</span></h3>
            <AdSlot slot={SLOT.download} className="mb-5" />
            <div className="relative mx-auto mb-5 grid h-24 w-24 place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r="44" fill="none" stroke="#26335a" strokeWidth="8" /><circle cx="50" cy="50" r="44" fill="none" stroke="url(#dg)" strokeWidth="8" strokeLinecap="round" strokeDasharray="276" strokeDashoffset={276 * (left / WAIT)} style={{ transition: "stroke-dashoffset 1s linear" }} /><defs><linearGradient id="dg"><stop stopColor="#2df5d0" /><stop offset="1" stopColor="#8f6bff" /></linearGradient></defs></svg>
              <b className="text-3xl font-black">{left > 0 ? left : "✓"}</b>
            </div>
            {left > 0 ? <p className="mb-2 text-mut">جارٍ تجهيز رابط التحميل…</p> : (
              <a href={pick.url} download target="_blank" rel="noopener" onClick={() => setTimeout(() => setPick(null), 400)} className="sheen mx-auto flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-l from-brand to-brand2 py-4 text-lg font-black text-[#04120f] transition hover:scale-[1.03]"><Icon n="download" size={22} />ابدأ التحميل الآن</a>
            )}
            <button onClick={() => setPick(null)} className="mt-4 text-sm font-bold text-mut hover:text-white">إلغاء</button>
          </div>
        </div>
      )}
    </>
  );
}
