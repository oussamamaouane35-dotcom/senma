"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import { useList } from "./ListProvider";
import { CATS } from "@/lib/catalog";

const I = {
  home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  search: <path d="M10.5 3a7.5 7.5 0 1 0 4.5 13.5l4.7 4.7 1.4-1.4-4.7-4.7A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />,
  heart: <path d="M12 21s-8-5.2-8-11a4.8 4.8 0 0 1 8-3.5A4.8 4.8 0 0 1 20 10c0 5.800-8 11-8 11Z" />,
  fire: <path d="M12 2c1 3.500 5 5.500 5 10.500A5 5 0 0 1 12 22a5 5 0 0 1-5-5c0-2 1-3.500 2.200-4.600C9.500 14 11 14 11 14c0-4-1.500-6 1-12Z" />,
};
const Ic = ({ k, s = 24 }: { k: keyof typeof I; s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">{I[k]}</svg>;

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { list } = useList();
  const [solid, setSolid] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const f = () => setSolid(scrollY > 30);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/categories", label: "التصنيفات" },
    ...Object.entries(CATS).map(([k, v]) => ({ href: `/browse/${k}`, label: v.label })),
    { href: "/list", label: `قائمتي${list.length ? ` (${list.length})` : ""}` },
  ];
  const go = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`); };

  // dock: 5 slots, FAB (search) in the middle
  const slots = [
    { href: "/", label: "الرئيسية", k: "home" as const, on: path === "/" },
    { href: "/categories", label: "التصنيفات", k: "grid" as const, on: path.startsWith("/categories") || path.startsWith("/browse") },
    { href: "/search", label: "بحث", k: "search" as const, on: path === "/search" },
    { href: "/top", label: "الأكثر", k: "fire" as const, on: path === "/top" },
    { href: "/list", label: "قائمتي", k: "heart" as const, on: path === "/list" },
  ];
  const idx = slots.findIndex((s) => s.on);

  return (
    <>
      <i key={path} className="routebar" />
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center gap-4 px-[5vw] py-3.5 transition-all duration-300 lg:px-[4vw] ${solid ? "bg-bg/90 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
        <Link href="/" aria-label="سينما برو"><Logo size={22} /></Link>
        <nav className="mx-auto hidden items-center gap-1 rounded-full glass p-1.5 lg:flex">
          {links.map((l) => {
            const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return <Link key={l.href} href={l.href} className={`rounded-full px-4 py-2 text-[15px] font-bold transition ${on ? "bg-white text-[#07101c]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>{l.label}</Link>;
          })}
        </nav>
        <form onSubmit={go} className="mr-auto hidden sm:block lg:mr-0">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن فيلم أو تصنيف…" aria-label="بحث"
            className="w-52 rounded-full glass px-5 py-2.5 text-sm outline-none transition-all focus:w-72 focus:ring-2 focus:ring-brand" />
        </form>
      </header>

      {/* mobile dock */}
      <nav className="fixed inset-x-4 bottom-4 z-50 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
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
            <Link key={s.href} href={s.href} className={`relative flex flex-col items-center justify-center gap-0.5 text-[11.5px] font-extrabold transition-colors active:scale-90 ${s.on ? "text-brand" : "text-white/65"}`}>
              <span key={String(s.on)} className={s.on ? "icon-on" : ""}><Ic k={s.k} /></span>
              {s.label}
              {s.k === "heart" && list.length > 0 && <b className="absolute right-[26%] top-2 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] text-white" style={{ background: "var(--pink)" }}>{list.length}</b>}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
