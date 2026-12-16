"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

const NAV = [
  { href: "/admin", label: "نظرة عامة", icon: <path d="M4 13h6V4H4zm0 7h6v-5H4zm10 0h6V11h-6zm0-16v5h6V4z" /> },
  { href: "/admin/content", label: "المحتوى", icon: <path d="M4 5h16v3H4zm0 5.500h16v3H4zM4 16h16v3H4z" /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(() => { document.body.classList.add("admin"); return () => document.body.classList.remove("admin"); }, []);
  return (
    <div className="min-h-screen bg-[radial-gradient(70%_50%_at_90%_0%,rgba(143,107,255,.18),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(45,245,208,.1),transparent)] lg:flex">
      <aside className="sticky top-0 z-40 flex shrink-0 items-center gap-3 border-b border-line bg-bg/90 px-4 py-3 backdrop-blur-xl lg:h-screen lg:w-64 lg:flex-col lg:items-stretch lg:gap-8 lg:border-b-0 lg:border-l lg:p-6">
        <Link href="/admin"><Logo size={20} /></Link>
        <nav className="flex gap-2 lg:flex-col">
          {NAV.map((n) => {
            const on = n.href === "/admin" ? path === "/admin" : path.startsWith(n.href);
            return <Link key={n.href} href={n.href} className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 font-bold transition lg:py-3 ${on ? "bg-gradient-to-l from-brand/25 to-brand2/20 text-white ring-1 ring-brand/40" : "text-mut hover:bg-white/5 hover:text-white"}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={on ? "text-brand" : ""}>{n.icon}</svg><span className="hidden sm:inline">{n.label}</span></Link>;
          })}
        </nav>
        <Link href="/" className="mr-auto rounded-2xl glass px-4 py-2.5 text-sm font-bold transition hover:bg-white/10 lg:mr-0 lg:mt-auto lg:text-center">‹ العودة للموقع</Link>
      </aside>
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}
