"use client";
import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

const DOTS = Array.from({ length: 28 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 999 + n * 77) * 10000; return x - Math.floor(x); };
  return { left: r(1) * 100, size: 2 + r(2) * 4, delay: r(3) * 2.4, dur: 3 + r(4) * 3, hue: r(5) > 0.5 ? "#2df5d0" : "#8f6bff" };
});

export default function Intro() {
  const [show, setShow] = useState(true);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("cp:intro") === "1"; } catch {}
    if (seen) { setShow(false); return; }
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setOut(true), 4300);
    const t2 = setTimeout(() => finish(), 5100);
    function finish() { try { sessionStorage.setItem("cp:intro", "1"); } catch {} document.body.style.overflow = ""; setShow(false); }
    (window as unknown as { __introFinish?: () => void }).__introFinish = () => { setOut(true); setTimeout(finish, 700); };
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ""; };
  }, []);

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[300] grid place-items-center overflow-hidden bg-[#04060f]" style={out ? { animation: "introOut .8s ease forwards" } : undefined} role="presentation">
      <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: "conic-gradient(from 0deg, #2df5d055, #8f6bff55, #ff4d8d44, #2df5d055)", animation: "spin-slow 9s linear infinite, glowPulse 3s ease-in-out infinite" }} />
      {DOTS.map((d, i) => <i key={i} className="absolute bottom-0 rounded-full" style={{ left: `${d.left}%`, width: d.size, height: d.size, background: d.hue, boxShadow: `0 0 12px ${d.hue}`, animation: `spark ${d.dur}s ${d.delay}s ease-out infinite` }} />)}
      <i className="absolute top-0 h-full w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animation: "beam 2.2s 1.7s ease-in-out both" }} />

      <div className="relative flex flex-col items-center gap-7 px-6 text-center">
        <div className="relative">
          <div className="absolute inset-[-30%] rounded-full opacity-70 blur-2xl" style={{ background: "radial-gradient(#8f6bff66, transparent 65%)", animation: "glowPulse 2.4s ease-in-out infinite" }} />
          <LogoMark size={150} id="intro" animate />
        </div>
        <div className="flex items-baseline gap-4 text-6xl font-black sm:text-8xl">
          <span style={{ animation: "word 1s 1.5s cubic-bezier(.2,.8,.2,1) both" }}>سينما</span>
          <span className="grad-text" style={{ animation: "word 1s 1.8s cubic-bezier(.2,.8,.2,1) both" }}>برو</span>
        </div>
        <p className="text-xs font-extrabold tracking-[0.7em] text-white/70 sm:text-sm" style={{ animation: "rise .8s 2.5s both" }}>CINEMAPRO</p>
        <p className="text-lg font-bold text-brand" style={{ animation: "rise .8s 2.9s both" }}>شاهد. حمّل. استمتع.</p>
        <i className="mt-2 block h-[3px] w-56 origin-right overflow-hidden rounded bg-white/10"><b className="block h-full w-full origin-right bg-gradient-to-l from-brand via-brand2 to-[#ff4d8d]" style={{ animation: "bar 4s .3s linear both" }} /></i>
      </div>
      <button onClick={() => (window as unknown as { __introFinish?: () => void }).__introFinish?.()} className="absolute bottom-8 left-8 rounded-full glass px-5 py-2 text-sm font-bold text-white/80 transition hover:bg-white/15">تخطي ›</button>
    </div>
  );
}
