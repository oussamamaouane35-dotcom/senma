"use client";
import { poster } from "@/lib/links";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Title } from "@/lib/catalog";
import { useList } from "./ListProvider";
import Icon from "./Icon";
import LogoMark from "./LogoMark";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const fmt = (n: number) => {
  if (!isFinite(n)) return "0:00";
  const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = Math.floor(n % 60);
  return `${h ? h + ":" + String(m).padStart(2, "0") : m}:${String(s).padStart(2, "0")}`;
};

/** CinemaPro's own player: fully custom UI, no native/browser controls, no third-party branding. */
export default function Player({ t, autoPlay = false }: { t: Title; autoPlay?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const { progress, setProgress } = useList();
  const start = useRef<number | undefined>(progress[t.id]);
  const last = useRef(0);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tap = useRef<ReturnType<typeof setTimeout>>(undefined);
  const resumeAt = useRef(0);

  const files = t.files ?? [{ q: "HD", url: t.video, size: "" }];
  const [src, setSrc] = useState(files[0].url);
  const [quality, setQuality] = useState(files[0].q);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);
  const [buf, setBuf] = useState(0);
  const [vol, setVol] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [wait, setWait] = useState(true);
  const [err, setErr] = useState(false);
  const [show, setShow] = useState(true);
  const [fs, setFs] = useState(false);
  const [menu, setMenu] = useState<null | "speed" | "quality">(null);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);
  const [ripple, setRipple] = useState<null | { side: "l" | "r"; k: number }>(null);
  const [started, setStarted] = useState(false);

  const wake = useCallback(() => {
    setShow(true);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => { if (vid.current && !vid.current.paused) { setShow(false); setMenu(null); } }, 2800);
  }, []);

  const toggle = useCallback(() => { const v = vid.current; if (!v) return; v.paused ? v.play().catch(() => {}) : v.pause(); wake(); }, [wake]);
  const seekBy = useCallback((d: number) => { const v = vid.current; if (!v) return; v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + d)); wake(); }, [wake]);
  const toggleFs = useCallback(() => { const b = box.current; if (!b) return; document.fullscreenElement ? document.exitFullscreen() : b.requestFullscreen?.(); }, []);

  useEffect(() => {
    const f = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => { document.removeEventListener("fullscreenchange", f); clearTimeout(idle.current); };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (k === " " || k === "k") { e.preventDefault(); toggle(); }
    else if (k === "arrowright" || k === "l") seekBy(10);
    else if (k === "arrowleft" || k === "j") seekBy(-10);
    else if (k === "arrowup") { e.preventDefault(); setVolume(Math.min(1, vol + 0.1)); }
    else if (k === "arrowdown") { e.preventDefault(); setVolume(Math.max(0, vol - 0.1)); }
    else if (k === "m") toggleMute();
    else if (k === "f") toggleFs();
  };

  const setVolume = (n: number) => { const v = vid.current; if (!v) return; v.volume = n; v.muted = n === 0; setVol(n); setMuted(n === 0); };
  const toggleMute = () => { const v = vid.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); };

  const scrub = (e: React.PointerEvent | PointerEvent) => {
    const r = bar.current!.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    return { p, x: e.clientX - r.left };
  };
  const down = (e: React.PointerEvent) => {
    const v = vid.current; if (!v || !dur) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    v.currentTime = scrub(e).p * dur; setCur(v.currentTime);
    const move = (ev: PointerEvent) => { v.currentTime = scrub(ev).p * dur; setCur(v.currentTime); };
    const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
    addEventListener("pointermove", move); addEventListener("pointerup", up);
  };

  const surfaceClick = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const side = e.clientX - r.left < r.width / 2 ? "l" : "r";
    if (tap.current) { clearTimeout(tap.current); tap.current = undefined; seekBy(side === "l" ? -10 : 10); setRipple({ side, k: Date.now() }); return; }
    tap.current = setTimeout(() => { tap.current = undefined; if (menu) setMenu(null); else toggle(); }, 230);
  };

  const pickQuality = (f: (typeof files)[number]) => {
    const v = vid.current; resumeAt.current = v?.currentTime ?? 0;
    const wasPlaying = !!v && !v.paused;
    setQuality(f.q); setSrc(f.url); setMenu(null); setWait(true); setErr(false);
    if (wasPlaying) start.current = undefined;
  };

  const pct = dur ? (cur / dur) * 100 : 0;
  const hidden = playing && !show;

  return (
    <div ref={box} tabIndex={0} onKeyDown={onKey} onMouseMove={wake} onTouchStart={wake} onMouseLeave={() => playing && setShow(false)}
      className={`group relative isolate select-none overflow-hidden bg-black outline-none ${fs ? "h-screen w-screen" : "aspect-video w-full rounded-3xl shadow-[0_30px_90px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10"} ${hidden ? "cursor-none" : ""}`} dir="ltr">
      <video poster={t.local ? poster(t.id) : undefined}
        ref={vid} src={src} playsInline preload="metadata" autoPlay={autoPlay}
        controlsList="nodownload noplaybackrate noremoteplayback" disablePictureInPicture={false}
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 h-full w-full bg-black object-contain"
        onLoadedMetadata={(e) => {
          const v = e.currentTarget; setDur(v.duration); setWait(false);
          if (resumeAt.current) { v.currentTime = resumeAt.current; resumeAt.current = 0; v.play().catch(() => {}); }
          else { const p = start.current; if (p && p < 96) v.currentTime = (v.duration * p) / 100; start.current = undefined; }
        }}
        onPlay={() => { setPlaying(true); setStarted(true); wake(); }}
        onPause={() => { setPlaying(false); setShow(true); }}
        onWaiting={() => setWait(true)}
        onCanPlay={() => setWait(false)}
        onPlaying={() => { setWait(false); setErr(false); }}
        onError={() => { setErr(true); setWait(false); }}
        onProgress={(e) => { const v = e.currentTarget; if (v.buffered.length) setBuf(v.buffered.end(v.buffered.length - 1)); }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget; setCur(v.currentTime);
          if (v.buffered.length) setBuf(v.buffered.end(v.buffered.length - 1));
          if (v.duration && Date.now() - last.current > 3000) { last.current = Date.now(); setProgress(t.id, Math.round((v.currentTime / v.duration) * 100)); }
        }}
        onEnded={() => { setProgress(t.id, 100); setPlaying(false); setShow(true); }}
      />

      {/* click surface */}
      <div className="absolute inset-0 z-10" onClick={surfaceClick} />

      {/* brand watermark */}
      <div className={`pointer-events-none absolute right-4 top-4 z-20 flex items-center gap-2 transition-opacity duration-500 ${playing && !show ? "opacity-40" : "opacity-100"}`}>
        <LogoMark size={26} id={`pw${t.id}`} /><span className="text-[11px] font-black tracking-[0.3em] text-white/80 drop-shadow">CINEMAPRO</span>
      </div>
      <div className={`pointer-events-none absolute left-4 top-4 z-20 max-w-[60%] truncate text-sm font-extrabold drop-shadow transition-opacity duration-300 sm:text-lg ${hidden ? "opacity-0" : "opacity-100"}`} dir="rtl">{t.title}</div>

      {/* ripple for double tap */}
      {ripple && <div key={ripple.k} className={`pointer-events-none absolute inset-y-0 z-20 grid w-1/3 place-items-center bg-white/10 ${ripple.side === "l" ? "left-0 rounded-r-[100%]" : "right-0 rounded-l-[100%]"}`} style={{ animation: "fadeIn .15s ease both, introOut .5s .35s ease forwards" }}><Icon n={ripple.side === "l" ? "back10" : "fwd10"} size={44} /></div>}

      {/* centre play / spinner / error */}
      <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
        {err ? (
          <div className="pointer-events-auto rounded-3xl glass p-6 text-center" dir="rtl"><p className="mb-3 font-bold">تعذّر تشغيل الفيديو</p><button onClick={() => { setErr(false); setWait(true); vid.current?.load(); }} className="rounded-full bg-brand px-6 py-2 font-black text-[#04120f]">إعادة المحاولة</button></div>
        ) : wait && started ? (
          <i className="h-16 w-16 rounded-full border-[5px] border-white/20 border-t-brand" style={{ animation: "spin-slow .8s linear infinite" }} />
        ) : !playing ? (
          <button onClick={toggle} aria-label="تشغيل" className="pointer-events-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand to-brand2 text-[#04120f] shadow-[0_0_0_10px_rgba(45,245,208,.18),0_20px_60px_-10px_rgba(45,245,208,.7)] transition hover:scale-110 sm:h-24 sm:w-24">
            <Icon n="play" size={40} className="translate-x-0.5" />
          </button>
        ) : null}
      </div>

      {/* controls */}
      <div className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-3 pb-2.5 pt-14 transition-all duration-300 sm:px-5 ${hidden ? "pointer-events-none translate-y-2 opacity-0" : "opacity-100"}`}>
        <div ref={bar} onPointerDown={down} onPointerMove={(e) => { const s = scrub(e); setHover({ x: s.x, t: s.p * dur }); }} onPointerLeave={() => setHover(null)} className="group/bar relative mb-2 flex h-5 cursor-pointer touch-none items-center">
          <div className="relative h-1.5 w-full rounded-full bg-white/20 transition-all group-hover/bar:h-2.5">
            <i className="absolute inset-y-0 left-0 rounded-full bg-white/30" style={{ width: `${dur ? (buf / dur) * 100 : 0}%` }} />
            <i className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand via-brand2 to-[#ff4d8d]" style={{ width: `${pct}%` }} />
            <b className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white shadow-[0_0_12px_var(--brand)] transition group-hover/bar:scale-100" style={{ left: `${pct}%` }} />
          </div>
          {hover && <span className="pointer-events-none absolute -top-8 -translate-x-1/2 rounded-lg bg-black/85 px-2 py-1 text-xs font-bold ring-1 ring-white/15" style={{ left: hover.x }}>{fmt(hover.t)}</span>}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Btn label={playing ? "إيقاف" : "تشغيل"} onClick={toggle}><Icon n={playing ? "pause" : "play"} size={26} /></Btn>
          <Btn label="رجوع 10 ثوانٍ" onClick={() => seekBy(-10)} cls="hidden sm:grid"><Icon n="back10" size={24} /></Btn>
          <Btn label="تقديم 10 ثوانٍ" onClick={() => seekBy(10)} cls="hidden sm:grid"><Icon n="fwd10" size={24} /></Btn>
          <div className="group/vol flex items-center">
            <Btn label="الصوت" onClick={toggleMute}><Icon n={muted || vol === 0 ? "mute" : "volume"} size={24} /></Btn>
            <input type="range" min={0} max={1} step={0.02} value={muted ? 0 : vol} onChange={(e) => setVolume(+e.target.value)} aria-label="مستوى الصوت"
              className="vol hidden w-0 opacity-0 transition-all duration-300 group-hover/vol:w-20 group-hover/vol:opacity-100 sm:block" />
          </div>
          <span className="ms-1 text-[13px] font-bold tabular-nums text-white/90 sm:text-sm">{fmt(cur)} <span className="text-white/50">/ {fmt(dur)}</span></span>

          <div className="ms-auto flex items-center gap-1 sm:gap-2" dir="rtl">
            <div className="relative">
              <Btn label="السرعة" onClick={() => setMenu(menu === "speed" ? null : "speed")} cls="!w-auto px-3 text-sm font-black">{speed}x</Btn>
              {menu === "speed" && <Menu>{SPEEDS.map((s) => <Opt key={s} on={s === speed} onClick={() => { if (vid.current) vid.current.playbackRate = s; setSpeed(s); setMenu(null); }}>{s === 1 ? "عادي" : `${s}x`}</Opt>)}</Menu>}
            </div>
            {files.length > 1 && (
              <div className="relative">
                <Btn label="الجودة" onClick={() => setMenu(menu === "quality" ? null : "quality")} cls="!w-auto gap-1.5 px-3 text-sm font-black"><Icon n="gear" size={18} />{quality}</Btn>
                {menu === "quality" && <Menu>{files.map((f) => <Opt key={f.q} on={f.q === quality} onClick={() => pickQuality(f)}>{f.q}</Opt>)}</Menu>}
              </div>
            )}
            <Btn label="نافذة عائمة" onClick={() => { const v = vid.current as (HTMLVideoElement & { requestPictureInPicture?: () => void }) | null; document.pictureInPictureElement ? document.exitPictureInPicture() : v?.requestPictureInPicture?.(); }} cls="hidden sm:grid"><Icon n="pip" size={22} /></Btn>
            <Btn label="ملء الشاشة" onClick={toggleFs}><Icon n={fs ? "shrink" : "expand"} size={22} /></Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function Btn({ children, onClick, label, cls = "" }: { children: React.ReactNode; onClick: () => void; label: string; cls?: string }) {
  return <button onClick={onClick} aria-label={label} title={label} className={`grid h-10 w-10 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white active:scale-90 ${cls}`}>{children}</button>;
}
function Menu({ children }: { children: React.ReactNode }) {
  return <div className="page-in absolute bottom-12 right-0 z-40 min-w-28 overflow-hidden rounded-2xl bg-[#0d1328]/95 p-1.5 shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">{children}</div>;
}
function Opt({ children, on, onClick }: { children: React.ReactNode; on: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-2 text-sm font-bold transition hover:bg-white/10 ${on ? "text-brand" : "text-white/85"}`}>{children}{on && <Icon n="check" size={16} />}</button>;
}
