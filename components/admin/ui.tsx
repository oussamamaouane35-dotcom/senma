"use client";
import { useState } from "react";

export const inputCls = "w-full rounded-xl bg-white/[.06] px-4 py-2.5 text-[15px] outline-none ring-1 ring-white/12 transition placeholder:text-white/30 focus:bg-white/[.09] focus:ring-2 focus:ring-brand";

export function Card({ title, sub, children, actions, className = "" }: { title?: string; sub?: string; children: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-[#0f1730]/80 p-5 ring-1 ring-white/10 backdrop-blur sm:p-6 ${className}`}>
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>{title && <h3 className="text-lg font-black">{title}</h3>}{sub && <p className="mt-0.5 text-sm text-mut">{sub}</p>}</div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-white/85">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs leading-5 text-mut">{hint}</span>}
    </label>
  );
}

export const Text = ({ value, onChange, ...p }: { value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) =>
  <input {...p} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={`${inputCls} ${p.className ?? ""}`} />;

export const Area = ({ value, onChange, rows = 3, ...p }: { value: string; onChange: (v: string) => void; rows?: number } & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange">) =>
  <textarea {...p} rows={rows} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={`${inputCls} resize-y leading-7`} />;

export const Num = ({ value, onChange, min, max }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) =>
  <input type="number" value={value ?? 0} min={min} max={max} onChange={(e) => onChange(+e.target.value)} className={`${inputCls} w-28`} />;

export function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label?: string; hint?: string }) {
  return (
    <button type="button" onClick={() => onChange(!on)} className="flex w-full items-center gap-4 rounded-2xl px-1 py-1.5 text-start">
      <span className={`relative h-7 w-[52px] shrink-0 rounded-full transition ${on ? "bg-brand shadow-[0_0_16px_-2px_var(--brand)]" : "bg-white/15"}`}>
        <i className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "right-[26px]" : "right-1"}`} />
      </span>
      {label && <span className="flex flex-col"><b className="text-[15px]">{label}</b>{hint && <span className="text-xs text-mut">{hint}</span>}</span>}
    </button>
  );
}

export function Btn({ children, onClick, kind = "ghost", disabled, className = "", type = "button" }: { children: React.ReactNode; onClick?: () => void; kind?: "primary" | "ghost" | "danger" | "soft"; disabled?: boolean; className?: string; type?: "button" | "submit" }) {
  const k = {
    primary: "bg-gradient-to-l from-brand to-brand2 text-[#04120f] font-black shadow-[0_10px_30px_-10px_var(--brand)] hover:scale-[1.03]",
    ghost: "ring-1 ring-white/15 hover:bg-white/10 font-bold",
    soft: "bg-white/[.07] hover:bg-white/[.12] font-bold",
    danger: "text-[#ff7aa8] ring-1 ring-[#ff7aa8]/40 hover:bg-[#ff7aa8]/10 font-bold",
  }[kind];
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm transition disabled:pointer-events-none disabled:opacity-45 ${k} ${className}`}>{children}</button>;
}

/** reorder / remove buttons for one row of a list editor */
export function RowTools({ i, n, move, del }: { i: number; n: number; move: (from: number, to: number) => void; del?: () => void }) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button type="button" aria-label="لأعلى" disabled={i === 0} onClick={() => move(i, i - 1)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/[.06] text-sm disabled:opacity-25 hover:bg-white/15">▲</button>
      <button type="button" aria-label="لأسفل" disabled={i === n - 1} onClick={() => move(i, i + 1)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/[.06] text-sm disabled:opacity-25 hover:bg-white/15">▼</button>
      {del && <button type="button" aria-label="حذف" onClick={del} className="grid h-8 w-8 place-items-center rounded-lg text-[#ff7aa8] hover:bg-[#ff7aa8]/15">✕</button>}
    </div>
  );
}
export const moveItem = <T,>(xs: T[], from: number, to: number) => { const n = [...xs]; const [x] = n.splice(from, 1); n.splice(to, 0, x); return n; };

export function Stat({ label, value, sub, tone = "var(--brand)" }: { label: string; value: React.ReactNode; sub?: string; tone?: string }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0f1730]/80 p-5 ring-1 ring-white/10">
      <i className="absolute -left-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl" style={{ background: tone }} />
      <p className="text-sm font-bold text-mut">{label}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
      {sub && <p className="mt-1 text-xs text-mut">{sub}</p>}
    </div>
  );
}

export function Copy({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return <button type="button" onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1200); }} className="rounded-lg bg-white/10 px-2 py-1 text-xs font-bold">{ok ? "✓ نُسخ" : "نسخ"}</button>;
}
