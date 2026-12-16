"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { CATS, type Title } from "@/lib/catalog";
import { asset, titleHref, watchHref } from "@/lib/links";
import Thumb from "./Thumb";
import Icon, { type IconName } from "./Icon";
import { useList } from "./ListProvider";

/** bottom sheet with a title's quick actions (opened from the «…» buttons) */
export default function TitleSheet({ t, onClose }: { t: Title | null; onClose: () => void }) {
  const { has, toggle } = useList();
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    if (!t) return;
    const id = requestAnimationFrame(() => setShown(true));
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { cancelAnimationFrame(id); removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const close = () => { setShown(false); setDrag(0); setTimeout(onClose, 280); };
  if (!t || typeof document === "undefined") return null;

  const play = watchHref(t, t.kind === "series" ? 1 : undefined);
  const share = async () => {
    const url = location.origin + asset(titleHref(t));
    try {
      if (navigator.share) { await navigator.share({ title: t.title, text: t.tagline, url }); return; }
      await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1600);
    } catch { /* closed by the user */ }
  };
  const on = has(t.id);
  const rows: { i: IconName; label: string; href?: string; act?: () => void; hot?: boolean }[] = [
    { i: "play", label: t.kind === "series" ? "شاهد الحلقة الأولى" : "شاهد الآن", href: play, hot: true },
    { i: "info", label: "المزيد من المعلومات", href: titleHref(t) },
    { i: on ? "check" : "plus", label: on ? "في قائمتي" : "أضف إلى قائمتي", act: () => toggle(t.id) },
    { i: "download", label: "تحميل", href: `${play}#download` },
    { i: "share", label: copied ? "تم نسخ الرابط" : "شارك", act: share },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal aria-label={t.title}>
      <button aria-label="إغلاق" onClick={close} className={`absolute inset-0 bg-black/65 backdrop-blur-[2px] transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`} />
      <div
        onTouchStart={(e) => { start.current = e.touches[0].clientY; }}
        onTouchMove={(e) => { if (start.current !== null) setDrag(Math.max(0, e.touches[0].clientY - start.current)); }}
        onTouchEnd={() => { start.current = null; if (drag > 90) close(); else setDrag(0); }}
        style={{ transform: shown ? `translateY(${drag}px)` : "translateY(105%)", transition: start.current !== null ? "none" : "transform .32s cubic-bezier(.2,.9,.25,1)" }}
        className="absolute inset-x-3 bottom-3 mx-auto max-w-md rounded-[28px] bg-[#141b33] p-5 pt-3 shadow-[0_-20px_60px_-10px_rgba(0,0,0,.8)] ring-1 ring-white/10"
        dir="rtl">
        <i className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-white/25" />
        <div className="relative aspect-video overflow-hidden rounded-2xl ring-1 ring-white/10">
          <Thumb t={t} live />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/55 px-2 py-0.5 text-xs font-black backdrop-blur">{t.files?.length ? "1080p" : "HD"}</span>
        </div>
        <h3 className="mt-4 text-2xl font-black">{t.title}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[15px] font-semibold text-white/70">
          {t.year}<b className="text-brand">•</b>{t.kind === "series" ? `${t.episodes?.length ?? ""} حلقات` : t.runtime}<b className="text-brand">•</b>{CATS[t.cat].label}
          {t.genres?.slice(0, 2).map((g) => <span key={g} className="text-white/55">| {g}</span>)}
        </p>
        <ul className="mt-4 space-y-1">
          {rows.map((r) => {
            const inner = (
              <>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${r.hot ? "bg-gradient-to-br from-brand to-brand2 text-[#04120f]" : "bg-white/10"}`}><Icon n={r.i} size={22} /></span>
                <span className="text-[17px] font-bold">{r.label}</span>
              </>
            );
            const cls = "flex w-full items-center gap-4 rounded-2xl px-1 py-1.5 text-right transition active:scale-[.98] hover:bg-white/5";
            return <li key={r.label}>{r.href ? <Link href={r.href} onClick={close} className={cls}>{inner}</Link> : <button onClick={r.act} className={cls}>{inner}</button>}</li>;
          })}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
