import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";
import { GUIDE, gKind } from "@/lib/guide";

export const metadata: Metadata = { title: "لوحة التحكم", robots: { index: false, follow: false } };

export default function Admin() {
  const meta = {
    lists: Object.entries(GUIDE.lists).map(([k, l]) => ({ k, label: l.label, kind: l.kind, n: l.ids.length })),
    counts: { movie: gKind("movie").length, series: gKind("series").length, anime: gKind("anime").length },
    updated: GUIDE.updated, source: GUIDE.source,
  };
  return <AdminApp meta={meta} />;
}
