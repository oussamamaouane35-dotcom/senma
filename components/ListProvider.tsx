"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Profile = { id: string; name: string; c: number; kid?: boolean };
export const AVATARS = ["#2df5d0", "#8f6bff", "#ff4d8d", "#ffb547", "#5b8cff", "#3ef08f", "#ff6b4a", "#f5c84c"];
const EMOJI = ["😎", "🦊", "🐼", "🦁", "🐯", "🐸", "🦄", "🐙"];
export const avatarEmoji = (p: Profile) => EMOJI[p.c % EMOJI.length];

type Ctx = {
  list: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  progress: Record<string, number>;
  setProgress: (id: string, pct: number) => void;
  profiles: Profile[];
  profile: Profile | null;
  pickProfile: (id: string) => void;
  saveProfile: (p: Profile) => void;
  delProfile: (id: string) => void;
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
/** the first profile keeps the original keys, so lists saved before profiles existed are kept */
const key = (base: string, pid: string) => (pid === "main" ? base : `${base}:${pid}`);

export function ListProvider({ children }: { children: React.ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [pid, setPid] = useState("main");
  const [list, setList] = useState<string[]>([]);
  const [progress, setProg] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setProfiles(read<Profile[]>("cp:profiles", []));
    setPid(read("cp:profile", "main"));
  }, []);
  useEffect(() => {
    setList(read(key("cp:list", pid), []));
    setProg(read(key("cp:prog", pid), {}));
  }, [pid]);

  const notify = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(null), 1800); }, []);

  const toggle = useCallback((id: string) => {
    setList((l) => {
      const on = l.includes(id);
      const n = on ? l.filter((x) => x !== id) : [...l, id];
      write(key("cp:list", pid), n);
      notify(on ? "أُزيل من قائمتي" : "أُضيف إلى قائمتي ✓");
      return n;
    });
  }, [notify, pid]);

  const setProgress = useCallback((id: string, pct: number) => {
    setProg((p) => { const n = { ...p, [id]: pct }; write(key("cp:prog", pid), n); return n; });
  }, [pid]);

  const pickProfile = useCallback((id: string) => { setPid(id); write("cp:profile", id); }, []);
  const saveProfile = useCallback((p: Profile) => setProfiles((ps) => {
    const n = ps.some((x) => x.id === p.id) ? ps.map((x) => (x.id === p.id ? p : x)) : [...ps, p];
    write("cp:profiles", n); return n;
  }), []);
  const delProfile = useCallback((id: string) => setProfiles((ps) => {
    const n = ps.filter((x) => x.id !== id);
    write("cp:profiles", n);
    try { localStorage.removeItem(key("cp:list", id)); localStorage.removeItem(key("cp:prog", id)); } catch {}
    return n;
  }), []);

  const profile = profiles.find((p) => p.id === pid) ?? null;
  const v = useMemo(() => ({ list, has: (id: string) => list.includes(id), toggle, progress, setProgress, profiles, profile, pickProfile, saveProfile, delProfile, notify, toast }),
    [list, toggle, progress, setProgress, profiles, profile, pickProfile, saveProfile, delProfile, notify, toast]);
  return (
    <C.Provider value={v}>
      {children}
      <div className={`fixed bottom-24 left-1/2 z-[200] -translate-x-1/2 rounded-full glass px-6 py-2.5 text-sm font-semibold transition-all duration-300 lg:bottom-6 ${toast ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"}`}>{toast}</div>
    </C.Provider>
  );
}
export const useList = () => { const c = useContext(C); if (!c) throw new Error("ListProvider missing"); return c; };
