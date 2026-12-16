"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";
import { SITE, type Site } from "@/lib/site";
import { getToken, loadConfig, refreshGuide, REPO, runs as getRuns, saveConfig, setToken, verify, type Run } from "@/lib/gh";
import { Btn } from "./ui";
import { type Meta, AdsPanel, BrandPanel, ContentPanel, Dashboard, GuidePanel, HomePanel, LandingPanel, PagesPanel, PublishPanel } from "./panels";

export type Ctx = {
  s: Site; up: (f: (d: Site) => void) => void;
  dirty: boolean; connected: string; runs: Run[];
  connect: (t: string) => Promise<void>; disconnect: () => void;
  publish: () => Promise<void>; busy: boolean; refresh: () => Promise<void>;
  reload: () => Promise<void>; go: (t: string) => void; reset: () => void; meta: Meta;
};

const TABS = [
  { id: "dash", label: "لوحة القيادة", i: <path d="M4 13h6V4H4zm0 7h6v-5H4zm10 0h6V11h-6zm0-16v5h6V4z" /> },
  { id: "brand", label: "الهوية والألوان", i: <path d="M12 3a9 9 0 0 0 0 18c1 0 1.500-.8 1.500-1.500 0-.4-.2-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.7-1.500 1.500-1.500H16a5 5 0 0 0 5-5c0-4.400-4-8-9-8Zm-5 9a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3Zm3-4a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3Zm4 0a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3Zm3 4a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3Z" /> },
  { id: "landing", label: "الواجهة", i: <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm2 0v5h14V5Zm0 7v7h6v-7Zm8 0v3h6v-3Zm0 5v2h6v-2Z" /> },
  { id: "home", label: "الصفحة الرئيسية", i: <path d="M12 3 2 11h3v9h6v-6h2v6h6v-9h3Z" /> },
  { id: "content", label: "الأفلام والمسلسلات", i: <path d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v2h2V6Zm0 4v2h2v-2Zm0 4v2h2v-2Zm12-8v2h2V6Zm0 4v2h2v-2Zm0 4v2h2v-2ZM9 6v12h6V6Z" /> },
  { id: "guide", label: "الدليل", i: <path d="M10 3a7 7 0 0 1 5.600 11.200l5.100 5.100-1.400 1.400-5.100-5.100A7 7 0 1 1 10 3Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" /> },
  { id: "ads", label: "الإعلانات والأرباح", i: <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm1 4h-2v1.100c-1.700.3-3 1.500-3 3.100 0 2 1.600 2.700 3.500 3.200 1.400.4 1.900.7 1.900 1.300 0 .6-.7 1.100-1.700 1.100-1.100 0-1.800-.5-2-1.300H7.700c.2 1.700 1.500 2.800 3.300 3.200V19h2v-1.300c1.800-.3 3.100-1.500 3.100-3.200 0-2-1.500-2.800-3.600-3.300-1.400-.4-1.800-.7-1.800-1.200 0-.6.6-1 1.500-1 .9 0 1.500.4 1.700 1.100h2.100c-.2-1.600-1.300-2.700-3-3Z" /> },
  { id: "pages", label: "الصفحات والتواصل", i: <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.500V8h4.500ZM7 12v2h10v-2Zm0 4v2h7v-2Z" /> },
  { id: "publish", label: "النشر والربط", i: <path d="M12 2 6 8h4v7h4V8h4ZM4 17v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3h-2v3H6v-3Z" /> },
];

const DRAFT = "cp:draft";
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export default function AdminApp({ meta }: { meta: Meta }) {
  const [tab, setTab] = useState("dash");
  const [base, setBase] = useState<Site>(() => clone(SITE));
  const [sha, setSha] = useState("");
  const [s, setS] = useState<Site>(() => clone(SITE));
  const [connected, setConnected] = useState("");
  const [runs, setRuns] = useState<Run[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ t: string; bad?: boolean } | null>(null);
  const [menu, setMenu] = useState(false);

  const say = (t: string, bad = false) => { setMsg({ t, bad }); setTimeout(() => setMsg(null), bad ? 7000 : 3500); };
  const go = useCallback((t: string) => { setTab(t); setMenu(false); history.replaceState(null, "", `#${t}`); scrollTo({ top: 0 }); }, []);

  // restore tab + local draft
  useEffect(() => {
    const h = location.hash.slice(1); if (TABS.some((t) => t.id === h)) setTab(h);
    try { const d = localStorage.getItem(DRAFT); if (d) setS({ ...clone(SITE), ...JSON.parse(d) }); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(DRAFT, JSON.stringify(s)); } catch {} }, [s]);

  const dirty = useMemo(() => JSON.stringify(s) !== JSON.stringify(base), [s, base]);
  const up = useCallback((f: (d: Site) => void) => setS((p) => { const d = clone(p); f(d); return d; }), []);

  const pullRuns = useCallback(async () => { try { setRuns(await getRuns()); } catch {} }, []);
  const reload = useCallback(async () => {
    const r = await loadConfig(); setBase(r.data); setSha(r.sha);
    return r;
  }, []);

  const connect = async (t: string) => {
    setBusy(true);
    try {
      const name = await verify(t.trim()); setToken(t.trim()); setConnected(name);
      const r = await reload();
      // keep the local draft if it has unpublished edits on top of what's live
      setS((cur) => (JSON.stringify(cur) === JSON.stringify(SITE) ? clone(r.data) : cur));
      pullRuns(); say("تم الربط بالمستودع ✓");
    } catch (e) { say((e as Error).message, true); } finally { setBusy(false); }
  };
  useEffect(() => {
    const t = getToken(); if (!t) return;
    verify(t).then((n) => { setConnected(n); reload().catch(() => {}); pullRuns(); }).catch(() => {});
  }, [reload, pullRuns]);
  useEffect(() => {
    if (!connected) return;
    const busyRun = runs.some((r) => r.status !== "completed");
    const id = setInterval(pullRuns, busyRun ? 8000 : 30000);
    return () => clearInterval(id);
  }, [connected, runs, pullRuns]);

  const publish = async () => {
    if (!connected) { go("publish"); say("اربط المستودع أولاً لتتمكن من النشر", true); return; }
    setBusy(true);
    try {
      const cur = sha || (await reload()).sha;
      const nsha = await saveConfig(s, cur);
      setSha(nsha); setBase(clone(s)); say("تم النشر ✓ سيظهر التحديث على الموقع خلال دقيقة تقريباً");
      setTimeout(pullRuns, 4000);
    } catch (e) { say((e as Error).message, true); } finally { setBusy(false); }
  };
  const refresh = async () => {
    setBusy(true);
    try { await refreshGuide(); say("بدأ تحديث الدليل وإعادة بناء الموقع (حوالي 10 دقائق)"); setTimeout(pullRuns, 4000); }
    catch (e) { say((e as Error).message, true); } finally { setBusy(false); }
  };
  const disconnect = () => { setToken(""); setConnected(""); setRuns([]); say("تم فصل المستودع من هذا المتصفح"); };
  const reset = () => { setS(clone(base)); say("أُلغيت التعديلات غير المنشورة"); };

  const ctx: Ctx = { s, up, dirty, connected, runs, connect, disconnect, publish, busy, refresh, reload: async () => { await reload(); }, go, reset, meta };
  const live = runs[0];
  const deploying = live && live.status !== "completed";
  const theme = { "--brand": s.theme.brand, "--brand2": s.theme.brand2, "--pink": s.theme.pink } as React.CSSProperties;
  const cur = TABS.find((t) => t.id === tab)!;

  return (
    <div style={theme} className="min-h-screen bg-[#070b18] bg-[radial-gradient(70%_50%_at_90%_0%,color-mix(in_srgb,var(--brand2)_18%,transparent),transparent),radial-gradient(60%_40%_at_0%_100%,color-mix(in_srgb,var(--brand)_10%,transparent),transparent)] lg:flex">
      {/* sidebar */}
      <aside className={`fixed inset-y-0 right-0 z-50 flex w-72 flex-col gap-6 border-l border-white/10 bg-[#0a1024]/95 p-5 backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${menu ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center gap-3">
          <LogoMark size={40} id="adm" />
          <div className="leading-tight"><b className="block text-lg">{s.brand.name}</b><span className="text-xs font-bold tracking-widest text-brand">ADMIN CONSOLE</span></div>
          <button onClick={() => setMenu(false)} className="mr-auto text-2xl lg:hidden" aria-label="إغلاق">✕</button>
        </div>
        <nav className="no-scrollbar -mx-2 flex flex-1 flex-col gap-1 overflow-y-auto px-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => go(t.id)}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-start font-bold transition ${tab === t.id ? "bg-gradient-to-l from-brand/25 to-brand2/15 text-white ring-1 ring-brand/40" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={tab === t.id ? "text-brand" : ""}>{t.i}</svg>{t.label}
              {t.id === "publish" && dirty && <i className="mr-auto h-2.5 w-2.5 rounded-full bg-[var(--pink)] shadow-[0_0_10px_var(--pink)]" />}
            </button>
          ))}
        </nav>
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-2xl bg-white/[.04] px-4 py-3 text-xs ring-1 ring-white/10">
            <i className={`h-2.5 w-2.5 rounded-full ${connected ? "bg-[#3ef08f] shadow-[0_0_10px_#3ef08f]" : "bg-white/30"}`} />
            <span className="line-clamp-1 font-bold">{connected ? `مربوط: ${REPO.split("/")[1]}` : "غير مربوط بالمستودع"}</span>
          </div>
          <Link href="/home/" target="_blank" className="block rounded-2xl px-4 py-3 text-center text-sm font-bold ring-1 ring-white/15 transition hover:bg-white/10">فتح الموقع ↗</Link>
        </div>
      </aside>
      {menu && <div onClick={() => setMenu(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}

      <div className="min-w-0 flex-1">
        {/* top bar */}
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-white/10 bg-[#070b18]/85 px-4 py-3 backdrop-blur-xl sm:px-8">
          <button onClick={() => setMenu(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.07] lg:hidden" aria-label="القائمة">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
          </button>
          <div className="min-w-0">
            <p className="text-xs font-bold text-mut">لوحة التحكم</p>
            <h1 className="line-clamp-1 text-lg font-black sm:text-xl">{cur.label}</h1>
          </div>
          <div className="mr-auto flex items-center gap-2">
            {deploying && <span className="hidden items-center gap-2 rounded-full bg-[#f5c84c]/15 px-3 py-1.5 text-xs font-bold text-[#f5c84c] sm:flex"><i className="h-2 w-2 animate-pulse rounded-full bg-[#f5c84c]" />جارٍ النشر…</span>}
            {dirty && <Btn kind="ghost" onClick={reset} className="hidden sm:inline-flex">تراجع</Btn>}
            <Btn kind="primary" onClick={publish} disabled={busy || !dirty}>{busy ? "…" : dirty ? "نشر التغييرات" : "كل شيء منشور ✓"}</Btn>
          </div>
        </header>
        {dirty && (
          <div className="mx-4 mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--pink)]/10 px-4 py-3 text-sm ring-1 ring-[var(--pink)]/40 sm:mx-8">
            <span className="font-bold">لديك تعديلات غير منشورة.</span>
            <span className="text-white/70">محفوظة في هذا المتصفح. اضغط «نشر التغييرات» لتظهر على الموقع لكل الزوار.</span>
          </div>
        )}
        <main key={tab} className="page-in mx-auto max-w-6xl p-4 pb-24 sm:p-8">
          {tab === "dash" && <Dashboard c={ctx} />}
          {tab === "brand" && <BrandPanel c={ctx} />}
          {tab === "landing" && <LandingPanel c={ctx} />}
          {tab === "home" && <HomePanel c={ctx} />}
          {tab === "content" && <ContentPanel c={ctx} />}
          {tab === "guide" && <GuidePanel c={ctx} />}
          {tab === "ads" && <AdsPanel c={ctx} />}
          {tab === "pages" && <PagesPanel c={ctx} />}
          {tab === "publish" && <PublishPanel c={ctx} />}
        </main>
      </div>

      {msg && (
        <div className={`page-in fixed bottom-6 left-1/2 z-[99] max-w-[92vw] -translate-x-1/2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-2xl ring-1 ${msg.bad ? "bg-[#3a0f20] text-[#ffb3c9] ring-[#ff7aa8]/50" : "bg-[#0f2a26] text-[#9ff5e3] ring-brand/50"}`}>{msg.t}</div>
      )}
    </div>
  );
}
