"use client";
import { useEffect, useState } from "react";
import CustomTitle from "@/components/CustomTitle";
import CustomWatch from "@/components/CustomWatch";

/** one static page for works added from the admin panel (they live in this browser only) */
export default function CustomPage() {
  const [q, setQ] = useState<URLSearchParams | null>(null);
  useEffect(() => setQ(new URLSearchParams(location.search)), []);
  if (!q) return <main className="min-h-screen" />;
  const id = q.get("id") ?? "";
  return q.get("w") ? <CustomWatch id={id} ep={Number(q.get("ep")) || undefined} /> : <CustomTitle id={id} />;
}
