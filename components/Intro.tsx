"use client";
import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";
import { TITLES } from "@/lib/catalog";
import { poster } from "@/lib/links";

const IDS = TITLES.map((t) => t.id);
// 4 rows of posters for the 3D wall, each row offset so they don't line up
const ROWS = [0, 1, 2, 3].map((r) => Array.from({ length: 9 }, (_, i) => IDS[(i * 3 + r * 2) % IDS.length]));

const CSS = `
@keyframes ciWall { from { transform: rotateX(28deg) rotateZ(-8deg) translateY(4%) scale(1.25) } to { transform: rotateX(18deg) rotateZ(-8deg) translateY(-6%) scale(1.05) } }
@keyframes ciRowL { from { transform: translateX(-6%) } to { transform: translateX(6%) } }
@keyframes ciRowR { from { transform: translateX(6%) } to { transform: translateX(-6%) } }
@keyframes ciDim { 0% { opacity: 0 } 18% { opacity: .9 } 55% { opacity: .9 } 75% { opacity: .18 } 100% { opacity: .18 } }
@keyframes ciFlare { 0% { transform: translateX(120%) skewX(-18deg); opacity: 0 } 15% { opacity: 1 } 100% { transform: translateX(-220%) skewX(-18deg); opacity: 0 } }
@keyframes ciLogo { 0% { transform: scale(2.6); filter: blur(24px); opacity: 0 } 60% { opacity: 1 } 100% { transform: scale(1); filter: blur(0); opacity: 1 } }
@keyframes ciRing { 0% { transform: scale(.4); opacity: .9 } 100% { transform: scale(3.2); opacity: 0 } }
@keyframes ciWord { from { clip-path: inset(0 0 0 100%); transform: translateY(18%); opacity: 0; filter: blur(8px) } to { clip-path: inset(0 0 0 0); transform: none; opacity: 1; filter: blur(0) } }
@keyframes ciLine { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes ciOut { 0% { opacity: 1; transform: scale(1) } 100% { opacity: 0; transform: scale(1.18); filter: blur(10px) } }
@keyframes ciLb { from { height: 18vh } to { height: 0 } }
`;
// whole words only: animating Arabic letters separately breaks their joining
const W = (d: number) => ({ animation: `ciWord .9s ${d}s cubic-bezier(.2,.8,.2,1) both`, display: "inline-block", paddingBottom: ".12em" });

export default function Intro() {
  const [show, setShow] = useState(true);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("cp:intro") === "1"; } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { setShow(false); return; }
    document.body.style.overflow = "hidden";
    const finish = () => { try { sessionStorage.setItem("cp:intro", "1"); } catch {} document.body.style.overflow = ""; setShow(false); };
    const t1 = setTimeout(() => setOut(true), 4100);
    const t2 = setTimeout(finish, 4800);
    (window as unknown as { __introFinish?: () => void }).__introFinish = () => { setOut(true); setTimeout(finish, 600); };
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ""; };
  }, []);

  if (!show) return null;
  return (
    <div role="presentation" className="fixed inset-0 z-[300] overflow-hidden bg-[#03050c]" style={out ? { animation: "ciOut .7s ease-in forwards" } : undefined}>
      <style>{CSS}</style>

      {/* 3D poster wall */}
      <div className="absolute inset-0 [perspective:900px]" style={{ animation: "ciDim 4.2s ease both" }}>
        <div className="absolute left-1/2 top-1/2 flex w-[220vw] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 sm:w-[160vw]"
          style={{ transformOrigin: "center", animation: "ciWall 4.4s cubic-bezier(.3,.6,.2,1) both" }}>
          {ROWS.map((row, r) => (
            <div key={r} className="flex justify-center gap-4" style={{ animation: `${r % 2 ? "ciRowR" : "ciRowL"} 4.4s linear both` }}>
              {row.map((id, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={poster(id)} alt="" className="aspect-[2/3] w-[22vw] max-w-[190px] shrink-0 rounded-xl object-cover shadow-2xl ring-1 ring-white/10 sm:w-[12vw]" />
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* colour wash + vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#03050c_75%)]" />
      <div className="absolute inset-0 mix-blend-color" style={{ background: "linear-gradient(120deg,#2df5d0,#8f6bff 55%,#ff4d8d)", opacity: 0.35 }} />
      {/* cinema letterbox bars opening */}
      <i className="absolute inset-x-0 top-0 block bg-black" style={{ animation: "ciLb 1.1s .2s cubic-bezier(.7,0,.3,1) both" }} />
      <i className="absolute inset-x-0 bottom-0 block bg-black" style={{ animation: "ciLb 1.1s .2s cubic-bezier(.7,0,.3,1) both" }} />
      {/* light sweep */}
      <i className="absolute inset-y-0 right-0 w-[45vw] bg-gradient-to-l from-transparent via-white/30 to-transparent blur-xl" style={{ animation: "ciFlare 1.6s 1.5s ease-in-out both" }} />

      {/* logo lock-up */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-6">
            <i className="absolute inset-0 rounded-full border-2 border-brand/70" style={{ animation: "ciRing 1.4s 2.1s ease-out both" }} />
            <i className="absolute inset-0 rounded-full border-2 border-[#ff4d8d]/60" style={{ animation: "ciRing 1.4s 2.35s ease-out both" }} />
            <div className="absolute inset-[-40%] rounded-full bg-[radial-gradient(#8f6bff88,transparent_65%)] blur-2xl" style={{ animation: "glowPulse 2.4s 2s ease-in-out infinite both" }} />
            <div style={{ animation: "ciLogo 1.1s 1.7s cubic-bezier(.2,.8,.2,1) both" }}><LogoMark size={140} id="intro" /></div>
          </div>
          <div className="flex items-baseline gap-4 text-6xl font-black drop-shadow-[0_8px_40px_rgba(0,0,0,.9)] sm:text-8xl">
            <span style={W(2.3)}>سينما</span>
            <span className="grad-text" style={W(2.65)}>برو</span>
          </div>
          <i className="mt-5 block h-[2px] w-64 origin-center bg-gradient-to-l from-transparent via-brand to-transparent" style={{ animation: "ciLine .9s 3s ease both" }} />
          <p className="mt-4 text-xs font-extrabold tracking-[0.8em] text-white/75 sm:text-sm" style={{ animation: "rise .7s 3.1s both" }}>CINEMAPRO</p>
          <p className="mt-2 text-lg font-bold text-brand" style={{ animation: "rise .7s 3.3s both" }}>أفلام · مسلسلات · بلا حدود</p>
        </div>
      </div>

      <button onClick={() => (window as unknown as { __introFinish?: () => void }).__introFinish?.()} className="absolute bottom-8 left-8 z-10 rounded-full glass px-5 py-2 text-sm font-bold text-white/85 transition hover:bg-white/15">تخطي ›</button>
    </div>
  );
}
