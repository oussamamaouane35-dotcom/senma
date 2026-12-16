"use client";
import { BREAK_SECONDS, SLOT } from "@/lib/ads";
import { useEffect, useState } from "react";
import AdSlot from "./AdSlot";
import Icon from "./Icon";

/** Short sponsored break before playback. Skippable after the countdown. */
export default function AdBreak({ title, seconds = BREAK_SECONDS, onDone }: { title: string; seconds?: number; onDone: () => void }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return (
    <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-3xl bg-[#05080f] p-4 ring-1 ring-white/10">
      <div className="absolute inset-0 opacity-50" style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(143,107,255,.35), transparent 70%)" }} />
      <div className="relative flex w-full max-w-xl flex-col items-center gap-4 text-center">
        <p className="text-sm font-bold tracking-widest text-mut">فاصل إعلاني قصير</p>
        <AdSlot slot={SLOT.preroll} className="w-full" />
        <p className="font-bold">يبدأ <span className="text-brand">{title}</span> بعد لحظات</p>
        <button disabled={left > 0} onClick={onDone} className={`flex items-center gap-2 rounded-full px-8 py-3 font-black transition ${left > 0 ? "glass text-mut" : "sheen bg-gradient-to-l from-brand to-brand2 text-[#04120f] hover:scale-105"}`}>
          {left > 0 ? `تخطّي بعد ${left}` : <><Icon n="play" size={20} />ابدأ المشاهدة</>}
        </button>
      </div>
    </div>
  );
}
