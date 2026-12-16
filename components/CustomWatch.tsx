"use client";
import Link from "next/link";
import { useList } from "./ListProvider";
import WatchView from "./WatchView";
import { TITLES, episodeTitle } from "@/lib/catalog";

export default function CustomWatch({ id, ep }: { id: string; ep?: number }) {
  const { custom } = useList();
  const t = custom.find((x) => x.id === id);
  if (!t) return (
    <main className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div><h1 className="mb-3 text-5xl font-black">العمل غير موجود</h1><p className="mb-6 text-mut">ربما حُذف أو لم يُضف على هذا الجهاز.</p><Link href="/" className="rounded-full bg-brand px-8 py-3 font-black text-[#04120f]">العودة للرئيسية</Link></div>
    </main>
  );
  const related = TITLES.filter((x) => x.cat === t.cat).slice(0, 8);
  const e = t.episodes?.length ? episodeTitle(t, ep ?? 1) : undefined;
  return e ? <WatchView t={e} series={t} ep={ep ?? 1} related={related} /> : <WatchView t={t} related={related} />;
}
