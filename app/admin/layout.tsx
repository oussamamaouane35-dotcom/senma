"use client";
import { useEffect } from "react";

/** the admin console draws its own chrome; this only hides the site header, dock and footer */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => { document.body.classList.add("admin"); return () => document.body.classList.remove("admin"); }, []);
  return children;
}
