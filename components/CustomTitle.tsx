"use client";
import { useList } from "./ListProvider";
import TitleView from "./TitleView";
import { TITLES } from "@/lib/catalog";
import Link from "next/link";

export default function CustomTitle({ id }: { id: string }) {
  const { custom } = useList();
  const t = custom.find((x) => x.id === id);
  if (!t) return (
    <main className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div><h1 className="mb-3 text-5xl font-black">العمل غير موجود</h1><p className="mb-6 text-mut">ربما حُذف أو لم يُضف على هذا الجهاز.</p><Link href="/" className="rounded-full bg-brand px-8 py-3 font-black text-[#04120f]">العودة للرئيسية</Link></div>
    </main>
  );
  return <TitleView t={t} related={TITLES.filter((x) => x.cat === t.cat).slice(0, 8)} />;
}
