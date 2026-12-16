"use client";
import { useId, useRef, useState } from "react";

export function Spark({ data, color = "#2df5d0", h = 44 }: { data: number[]; color?: string; h?: number }) {
  const id = useId();
  const w = 140, min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 4 - ((v - min) / (max - min || 1)) * (h - 10)]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-11 w-full" preserveAspectRatio="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".4" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${w} ${h} L0 ${h}Z`} fill={`url(#${id})`} />
      <path d={d} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" style={{ animation: "ringDraw 1.4s ease both", ["--len" as string]: 1 }} />
    </svg>
  );
}

export function AreaChart({ series, labels }: { series: { name: string; data: number[]; color: string }[]; labels: string[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const [hi, setHi] = useState<number | null>(null);
  const uid = useId();
  const W = 800, H = 280, P = { l: 8, r: 8, t: 16, b: 28 };
  const all = series.flatMap((s) => s.data), max = Math.max(...all) * 1.08;
  const n = series[0].data.length;
  const x = (i: number) => P.l + (i / (n - 1)) * (W - P.l - P.r);
  const y = (v: number) => P.t + (1 - v / max) * (H - P.t - P.b);
  const move = (e: React.PointerEvent) => {
    const b = ref.current!.getBoundingClientRect();
    const rel = ((e.clientX - b.left) / b.width) * W;
    setHi(Math.max(0, Math.min(n - 1, Math.round(((rel - P.l) / (W - P.l - P.r)) * (n - 1)))));
  };
  return (
    <div className="relative">
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full touch-none" onPointerMove={move} onPointerLeave={() => setHi(null)}>
        <defs>{series.map((s, k) => <linearGradient key={k} id={`${uid}${k}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={s.color} stopOpacity=".35" /><stop offset="1" stopColor={s.color} stopOpacity="0" /></linearGradient>)}</defs>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={P.l} x2={W - P.r} y1={y(max * g)} y2={y(max * g)} stroke="#26335a" strokeDasharray="4 6" />)}
        {series.map((s, k) => {
          const d = s.data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
          return (<g key={k}><path d={`${d} L${x(n - 1)} ${H - P.b} L${x(0)} ${H - P.b}Z`} fill={`url(#${uid}${k})`} />
            <path d={d} stroke={s.color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" style={{ animation: "ringDraw 1.6s ease both" }} /></g>);
        })}
        {hi !== null && (<g><line x1={x(hi)} x2={x(hi)} y1={P.t} y2={H - P.b} stroke="#fff" strokeOpacity=".35" />
          {series.map((s, k) => <circle key={k} cx={x(hi)} cy={y(s.data[hi])} r="5.5" fill={s.color} stroke="#090d1c" strokeWidth="2.5" />)}</g>)}
        {labels.map((l, i) => i % 5 === 0 && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fill="#8d9ab8" fontSize="12">{l}</text>)}
      </svg>
      {hi !== null && (
        <div className="pointer-events-none absolute top-2 rounded-xl glass px-3.5 py-2 text-sm shadow-xl" style={{ left: `${(x(hi) / W) * 100}%`, transform: "translateX(-50%)" }}>
          <b className="block text-xs text-mut">{labels[hi]}</b>
          {series.map((s) => <span key={s.name} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.name}: <b>{s.data[hi].toLocaleString("en-US")}</b></span>)}
        </div>
      )}
    </div>
  );
}

export function Donut({ items, center }: { items: { l: string; v: number; c: string }[]; center: string }) {
  const total = items.reduce((s, i) => s + i.v, 0);
  let acc = 0; const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0 -rotate-90">
        <circle cx="70" cy="70" r={R} fill="none" stroke="#1a2444" strokeWidth="18" />
        {items.map((it, i) => {
          const len = (it.v / total) * C; const off = -acc; acc += len;
          return <circle key={i} cx="70" cy="70" r={R} fill="none" stroke={it.c} strokeWidth="18" strokeDasharray={`${len - 3} ${C}`} strokeDashoffset={off} strokeLinecap="round" style={{ animation: `fadeIn .8s ${i * 0.15}s both` }} />;
        })}
        <text x="70" y="76" textAnchor="middle" transform="rotate(90 70 70)" fill="#fff" fontSize="20" fontWeight="900">{center}</text>
      </svg>
      <ul className="flex-1 space-y-2.5 text-sm">
        {items.map((it) => <li key={it.l} className="flex items-center justify-between gap-3"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: it.c }} />{it.l}</span><b>{Math.round((it.v / total) * 100)}%</b></li>)}
      </ul>
    </div>
  );
}
