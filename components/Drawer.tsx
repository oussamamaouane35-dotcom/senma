"use client";
import { useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { AVATARS, avatarEmoji, useList } from "./ListProvider";
import { CATS, type Cat } from "@/lib/catalog";

type Menu = { href: string; label: string }[];

const MAIN = [
  { href: "/home/", label: "الرئيسية", e: "🏠" },
  { href: "/movies/", label: "الأفلام", e: "🎬" },
  { href: "/series/", label: "المسلسلات", e: "📺" },
  { href: "/anime/", label: "الأنمي", e: "⛩️" },
  { href: "/categories/", label: "التصنيفات", e: "🗂️" },
  { href: "/search/", label: "البحث", e: "🔍" },
];
const PAGES = [
  { href: "/about/", label: "من نحن" }, { href: "/contact/", label: "اتصل بنا" },
  { href: "/privacy/", label: "سياسة الخصوصية" }, { href: "/terms/", label: "شروط الاستخدام" },
];

/** phone menu: every section of the site */
export default function Drawer({ open, onClose, guideMenus = {} }: { open: boolean; onClose: () => void; guideMenus?: { movie?: Menu; series?: Menu; anime?: Menu } }) {
  const { profile, list } = useList();
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [open, onClose]);

  const groups = [
    { t: "مجموعات الأفلام", m: guideMenus.movie ?? [] },
    { t: "مجموعات المسلسلات", m: guideMenus.series ?? [] },
    { t: "الأنمي", m: guideMenus.anime ?? [] },
    { t: "شاهد مجاناً", m: (Object.keys(CATS) as Cat[]).map((c) => ({ href: `/browse/${c}/`, label: CATS[c].label })) },
  ].filter((g) => g.m.length);

  return (
    <div className={`fixed inset-0 z-[90] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-label="أقسام الموقع"
        className={`absolute inset-y-0 right-0 flex w-[86vw] max-w-sm flex-col bg-[#0b1126] shadow-[0_0_80px_rgba(0,0,0,.7)] ring-1 ring-white/10 transition-transform duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Logo size={20} />
          <button onClick={onClose} aria-label="إغلاق" className="grid h-10 w-10 place-items-center rounded-full glass text-xl">✕</button>
        </div>
        <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-10 pt-5">
          <Link href="/profiles/" className="mb-5 flex items-center gap-3 rounded-3xl bg-gradient-to-l from-brand/20 to-brand2/15 p-3 ring-1 ring-brand/30">
            <span className="grid h-12 w-12 place-items-center rounded-2xl text-2xl" style={{ background: profile ? AVATARS[profile.c % AVATARS.length] : "rgba(255,255,255,.12)" }}>{profile ? avatarEmoji(profile) : "👤"}</span>
            <span className="flex flex-col"><b className="text-lg">{profile?.name ?? "اختر ملفك"}</b><span className="text-xs text-mut">تبديل الملف الشخصي ‹</span></span>
            <span className="mr-auto rounded-full bg-white/10 px-3 py-1 text-xs font-bold">❤️ {list.length}</span>
          </Link>
          <div className="mb-6 grid grid-cols-3 gap-2.5">
            {[...MAIN, { href: "/list/", label: "قائمتي", e: "❤️" }].map((x, i) => (
              <Link key={x.href} href={x.href} style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                className={`flex flex-col items-center gap-1.5 rounded-2xl bg-white/[.06] py-4 text-sm font-black ring-1 ring-white/10 transition duration-500 active:scale-95 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                <span className="text-2xl">{x.e}</span>{x.label}
              </Link>
            ))}
          </div>
          {groups.map((g) => (
            <section key={g.t} className="mb-5">
              <h3 className="mb-2 text-sm font-black text-brand">{g.t}</h3>
              <div className="flex flex-wrap gap-2">
                {g.m.map((x) => <Link key={x.href + x.label} href={x.href} className="rounded-full bg-white/[.06] px-3.5 py-2 text-sm font-bold text-white/85 ring-1 ring-white/10 active:scale-95">{x.label}</Link>)}
              </div>
            </section>
          ))}
          <div className="mt-6 grid grid-cols-2 gap-2 border-t border-white/10 pt-5 text-sm">
            {PAGES.map((x) => <Link key={x.href} href={x.href} className="rounded-xl px-2 py-2 font-bold text-mut hover:text-white">{x.label}</Link>)}
          </div>
        </div>
      </aside>
    </div>
  );
}
