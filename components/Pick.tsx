"use client";
import { useEffect, useId, useRef, useState } from "react";

/** Dark, on-brand dropdown (the native <select> list is white and unreadable on this theme). */
export default function Pick({ label, value, onChange, opts, icon, all = "الكل", searchable }: {
  label: string; value: string; onChange: (v: string) => void; opts: [string, string][]; icon?: React.ReactNode; all?: string; searchable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const on = value !== "";
  const show = searchable ?? opts.length > 12;

  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", off); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", off); removeEventListener("keydown", esc); };
  }, [open]);

  const choose = (v: string) => { onChange(v); setOpen(false); setQ(""); };
  const list = q ? opts.filter(([, l]) => l.includes(q)) : opts;

  return (
    <div ref={box} className="relative min-w-[140px] flex-1">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-start transition ${on ? "bg-brand/15 ring-1 ring-brand/60" : "glass hover:bg-white/10"} ${open ? "ring-2 ring-brand" : ""}`}>
        {icon && <span className={on ? "text-brand" : "text-white/70"}>{icon}</span>}
        <span className="flex min-w-0 flex-col leading-tight">
          <b className="text-[15px]">{label}</b>
          <span className="line-clamp-1 text-xs text-white/60">{on ? opts.find(([v]) => v === value)?.[1] : all}</span>
        </span>
        <svg className={`mr-auto shrink-0 text-white/60 transition ${open ? "rotate-180 text-brand" : ""}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <div className="pop-in absolute inset-x-0 top-full z-40 mt-2 min-w-[200px] overflow-hidden rounded-2xl bg-[#111a35]/98 shadow-[0_24px_60px_-12px_rgba(0,0,0,.8)] ring-1 ring-white/12 backdrop-blur-xl">
          {show && (
            <div className="border-b border-white/10 p-2">
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث…" className="w-full rounded-xl bg-white/8 px-3 py-2 text-sm outline-none ring-1 ring-white/10 focus:ring-brand" />
            </div>
          )}
          <ul id={id} role="listbox" className="no-scrollbar max-h-72 overflow-y-auto p-1.5">
            {[["", all] as [string, string], ...list].map(([v, l]) => {
              const sel = v === value;
              return (
                <li key={v || "_all"} role="option" aria-selected={sel}>
                  <button type="button" onClick={() => choose(v)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-[15px] font-bold transition ${sel ? "bg-gradient-to-l from-brand/25 to-brand2/20 text-white" : "text-white/85 hover:bg-white/8 hover:text-white"}`}>
                    <i className={`h-1.5 w-1.5 shrink-0 rounded-full ${sel ? "bg-brand shadow-[0_0_8px_var(--brand)]" : "bg-white/25"}`} />
                    <span className="line-clamp-1">{l}</span>
                    {sel && <svg className="mr-auto text-brand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
                  </button>
                </li>
              );
            })}
            {!list.length && <li className="px-3 py-4 text-center text-sm text-mut">لا نتائج</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
