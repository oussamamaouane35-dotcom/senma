"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import { useList } from "./ListProvider";
import Avatar from "./Avatar";
import Drawer from "./Drawer";
import { SITE } from "@/lib/site";
import { CATS, movies, series, type Cat } from "@/lib/catalog";

type Menu = { href: string; label: string }[];

const I = {
  home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  search: <path d="M10.5 3a7.5 7.5 0 1 0 4.5 13.5l4.7 4.7 1.4-1.4-4.7-4.7A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />,
  heart: <path d="M12 21s-8-5.2-8-11a4.8 4.8 0 0 1 8-3.5A4.8 4.8 0 0 1 20 10c0 5.800-8 11-8 11Z" />,
  film: <path d="M4 5h16v14H4zM4 9h16M4 15h16M8 5v4M16 5v4M8 15v4M16 15v4" />,
  tv: <path d="M3 7h18v12H3zM8 3l4 4 4-4" />,
  menu: <path d="M4 6h16M4 12h16M4 18h10" />,
  fire: <path d="M12 2c1 3.500 5 5.500 5 10.500A5 5 0 0 1 12 22a5 5 0 0 1-5-5c0-2 1-3.500 2.200-4.600C9.500 14 11 14 11 14c0-4-1.500-6 1-12Z" />,
};
const STROKE = new Set(["film", "tv", "menu"]);
const Ic = ({ k, s = 24 }: { k: keyof typeof I; s?: number }) => STROKE.has(k)
  ? <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">{I[k]}</svg>
  : <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">{I[k]}</svg>;

const subCats = (items: { cat: Cat }[]) => (Object.keys(CATS) as Cat[]).filter((c) => items.some((t) => t.cat === c));

export default function Header({ guideMenus = {} }: { guideMenus?: { movie?: Menu; series?: Menu; anime?: Menu } }) {
  const path = usePathname();
  const router = useRouter();
  const { list, profile } = useList();
  const [drawer, setDrawer] = useState(false);
  const landing = path === "/" || path.startsWith("/profiles");
  useEffect(() => setDrawer(false), [path]);
  const [solid, setSolid] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const f = () => setSolid(scrollY > 30);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const links: { href: string; label: string; k?: keyof typeof I; menu?: { href: string; label: string }[] }[] = [
    { href: "/home/", label: "الرئيسية", k: "home" },
    { href: "/movies", label: "الأفلام", k: "film", menu: [{ href: "/movies", label: "كل الأفلام" }, ...(guideMenus.movie ?? []), ...subCats(movies()).map((c) => ({ href: `/browse/${c}`, label: `مجاني: ${CATS[c].label}` }))] },
    { href: "/series", label: "المسلسلات", k: "tv", menu: [{ href: "/series", label: "كل المسلسلات" }, ...(guideMenus.series ?? []), ...subCats(series()).map((c) => ({ href: `/browse/${c}`, label: `مجاني: ${CATS[c].label}` }))] },
    ...(guideMenus.anime?.length ? [{ href: "/anime", label: "الأنمي", k: "fire" as const, menu: [{ href: "/anime", label: "كل الأنمي" }, ...guideMenus.anime] }] : []),
    { href: "/categories", label: "التصنيفات", k: "grid" },
    { href: "/list", label: `قائمتي${list.length ? ` (${list.length})` : ""}`, k: "heart" },
  ];
  const go = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`); };

  // dock: 5 slots, FAB (search) in the middle
  const slots = [
    { href: "/home/", label: "الرئيسية", k: "home" as const, on: path.startsWith("/home") },
    { href: "/movies", label: "الأفلام", k: "film" as const, on: path.startsWith("/movies") || path.startsWith("/browse") || path.startsWith("/categories") },
    { href: "/search", label: "بحث", k: "search" as const, on: path === "/search" },
    { href: "/series", label: "المسلسلات", k: "tv" as const, on: path.startsWith("/series") },
    { href: "#menu", label: "الأقسام", k: "menu" as const, on: drawer },
  ];
  const idx = slots.findIndex((s) => s.on);

  return (
    <>
      <i key={path} className="routebar" />
      {SITE.announce.on && SITE.announce.text && (
        <a href={SITE.announce.link || undefined} className="announce fixed inset-x-0 top-0 z-[55] flex h-9 items-center justify-center gap-2 overflow-hidden bg-gradient-to-l from-brand via-brand2 to-[var(--pink)] px-4 text-center text-[13px] font-black text-[#04120f]">
          <span className="line-clamp-1">{SITE.announce.text}</span>{SITE.announce.link && <span aria-hidden>‹</span>}
        </a>
      )}
      <header className={`fixed inset-x-0 ${SITE.announce.on && SITE.announce.text ? "top-9" : "top-0"} z-50 flex items-center gap-4 px-[5vw] py-3.5 transition-all duration-300 lg:px-[4vw] ${solid ? "bg-bg/90 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
        {!landing && <Link href="/search" aria-label="بحث" className="hbtn sm:hidden"><Ic k="search" s={22} /></Link>}
        <button onClick={() => setDrawer(true)} aria-label="أقسام الموقع" className={`hbtn lg:hidden ${landing ? "" : "max-sm:order-last max-sm:mr-auto"}`}><Ic k="menu" s={22} /></button>
        <Link href={landing ? "/" : "/home/"} aria-label={SITE.brand.name} className={landing ? "" : "max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2"}><Logo size={22} /></Link>
        <nav className={`mx-auto hidden items-center gap-1 rounded-full glass p-1.5 ${landing ? "" : "lg:flex"}`}>
          {links.map((l) => {
            const on = path.startsWith(l.href.replace(/\/$/, ""));
            return (
              <div key={l.href} className="group/m relative">
                <Link href={l.href} className={`flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-bold transition ${on ? "bg-white text-[#07101c]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>
                  {l.k && <Ic k={l.k} s={17} />}{l.label}
                  {l.menu && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="transition group-hover/m:rotate-180"><path d="m6 9 6 6 6-6" /></svg>}
                </Link>
                {l.menu && (
                  <div className="invisible absolute right-0 top-full z-50 pt-3 opacity-0 transition duration-200 group-hover/m:visible group-hover/m:opacity-100">
                    <div className="w-64 translate-y-2 rounded-3xl bg-surface/95 p-3 shadow-2xl ring-1 ring-line backdrop-blur-xl transition duration-200 group-hover/m:translate-y-0">
                      <p className="px-3 pb-1 pt-1 text-lg font-black">{l.label}</p>
                      <p className="mb-2 px-3 text-xs text-mut">تصفّح حسب التصنيف</p>
                      {l.menu.map((m) => (
                        <Link key={m.label} href={m.href} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[15px] font-bold text-white/85 transition hover:bg-brand/15 hover:pr-5 hover:text-brand">
                          <i className="h-1.5 w-1.5 rounded-full bg-brand" />{m.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        {landing ? (
          <div className="mr-auto flex items-center gap-2">
            <Link href="/home/" className="hidden rounded-full px-5 py-2.5 font-bold text-white/85 transition hover:bg-white/10 sm:block">تصفّح</Link>
            <Link href="/profiles/" className="sheen whitespace-nowrap rounded-full bg-gradient-to-l from-brand to-brand2 px-4 py-2 text-sm font-black text-[#04120f] sm:px-5 sm:py-2.5 sm:text-base shadow-[0_8px_30px_-8px_var(--brand)] transition hover:scale-105">ابدأ المشاهدة</Link>
          </div>
        ) : <>
        <form onSubmit={go} className="mr-auto hidden sm:block lg:mr-0">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن فيلم أو مسلسل…" aria-label="بحث"
            className="w-52 rounded-full glass px-5 py-2.5 text-sm outline-none transition-all focus:w-72 focus:ring-2 focus:ring-brand" />
        </form>
        <Link href="/profiles/" aria-label="الملف الشخصي" title={profile?.name ?? "الملفات الشخصية"} className="mr-auto hidden shrink-0 rounded-[14px] ring-2 ring-white/20 transition hover:scale-110 hover:ring-brand sm:mr-0 sm:block"><Avatar p={profile} size={42} /></Link>
        </>}
      </header>

      {/* mobile dock */}
      <Drawer open={drawer} onClose={() => setDrawer(false)} guideMenus={guideMenus} />
      {!landing && <nav className="fixed inset-x-4 bottom-4 z-50 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="dock relative grid h-[68px] grid-cols-5 rounded-[28px]">
          {idx >= 0 && idx !== 2 && (
            <span className="dock-ind pointer-events-none absolute top-0 h-full w-1/5 px-1.5 py-1.5" style={{ insetInlineStart: `${idx * 20}%` }}>
              <span className="relative block h-full w-full rounded-[22px] bg-gradient-to-b from-brand/25 to-brand2/10 ring-1 ring-brand/40">
                <i className="absolute inset-x-5 -top-px h-[3px] rounded-full bg-gradient-to-l from-brand to-brand2 shadow-[0_0_14px_var(--brand)]" />
              </span>
            </span>
          )}
          {slots.map((s, i) => i === 2 ? (
            <Link key={s.href} href={s.href} aria-label="بحث" className="relative grid place-items-center">
              <span className={`fab absolute -top-6 grid h-[62px] w-[62px] place-items-center rounded-full bg-gradient-to-br from-brand via-brand2 to-[#ff4d8d] text-[#04120f] ring-4 ring-bg transition-transform active:scale-90 ${s.on ? "scale-110" : ""}`}>
                <Ic k="search" s={28} />
              </span>
            </Link>
          ) : (
            s.k === "menu" ? (
              <button key={s.href} onClick={() => setDrawer(true)} className={`relative flex flex-col items-center justify-center gap-0.5 text-[11.5px] font-extrabold transition-colors active:scale-90 ${s.on ? "text-brand" : "text-white/65"}`}>
                <span className={s.on ? "icon-on" : ""}><Ic k="grid" /></span>{s.label}
                {list.length > 0 && <b className="absolute right-[26%] top-2 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] text-white" style={{ background: "var(--pink)" }}>{list.length}</b>}
              </button>
            ) : (
            <Link key={s.href} href={s.href} className={`relative flex flex-col items-center justify-center gap-0.5 text-[11.5px] font-extrabold transition-colors active:scale-90 ${s.on ? "text-brand" : "text-white/65"}`}>
              <span key={String(s.on)} className={s.on ? "icon-on" : ""}><Ic k={s.k} /></span>
              {s.label}
            </Link>
          )))}
        </div>
      </nav>}
    </>
  );
}
