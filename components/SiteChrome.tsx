"use client";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

type Menu = { href: string; label: string }[];
export default function SiteChrome({ children, guideMenus, note }: { children: React.ReactNode; guideMenus?: { movie?: Menu; series?: Menu; anime?: Menu }; note?: string }) {
  const admin = usePathname().startsWith("/admin");
  if (admin) return <>{children}</>;
  return (<><Header guideMenus={guideMenus} />{children}<Footer note={note} /></>);
}
