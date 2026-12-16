"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Title } from "@/lib/catalog";

type Ctx = {
  list: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  progress: Record<string, number>;
  setProgress: (id: string, pct: number) => void;
  custom: Title[];
  addCustom: (t: Title) => void;
  delCustom: (id: string) => void;
  hidden: string[];
  toggleHidden: (id: string) => void;
  notify: (m: string) => void;
  toast: string | null;
};
const C = createContext<Ctx | null>(null);

function read<T>(k: string, d: T): T {
  try { return (JSON.parse(localStorage.getItem(k) || "null") as T) ?? d; } catch { return d; }
}
function write(k: string, v: unknown) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
}

export function ListProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<string[]>([]);
  const [progress, setProg] = useState<Record<string, number>>({});
  const [custom, setCustom] = useState<Title[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setList(read("cp:list", []));
    setProg(read("cp:prog", {}));
    setCustom(read("cp:custom", []));
    setHidden(read("cp:hidden", []));
  }, []);

  const notify = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(null), 1800); }, []);

  const toggle = useCallback((id: string) => {
    setList((l) => {
      const on = l.includes(id);
      const n = on ? l.filter((x) => x !== id) : [...l, id];
      write("cp:list", n);
      notify(on ? "أُزيل من قائمتي" : "أُضيف إلى قائمتي ✓");
      return n;
    });
  }, [notify]);

  const setProgress = useCallback((id: string, pct: number) => {
    setProg((p) => { const n = { ...p, [id]: pct }; write("cp:prog", n); return n; });
  }, []);

  const addCustom = useCallback((t: Title) => setCustom((c) => { const n = [t, ...c]; write("cp:custom", n); return n; }), []);
  const delCustom = useCallback((id: string) => setCustom((c) => { const n = c.filter((x) => x.id !== id); write("cp:custom", n); return n; }), []);
  const toggleHidden = useCallback((id: string) => setHidden((h) => { const n = h.includes(id) ? h.filter((x) => x !== id) : [...h, id]; write("cp:hidden", n); return n; }), []);

  const v = useMemo(() => ({ list, has: (id: string) => list.includes(id), toggle, progress, setProgress, custom, addCustom, delCustom, hidden, toggleHidden, notify, toast }),
    [list, toggle, progress, setProgress, custom, addCustom, delCustom, hidden, toggleHidden, notify, toast]);
  return (
    <C.Provider value={v}>
      {children}
      <div className={`fixed bottom-24 left-1/2 z-[200] -translate-x-1/2 rounded-full glass px-6 py-2.5 text-sm font-semibold transition-all duration-300 lg:bottom-6 ${toast ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"}`}>{toast}</div>
    </C.Provider>
  );
}
export const useList = () => { const c = useContext(C); if (!c) throw new Error("ListProvider missing"); return c; };
