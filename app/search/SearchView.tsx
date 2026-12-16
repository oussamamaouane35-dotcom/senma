"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Grid from "@/components/Grid";
import { CATS, search } from "@/lib/catalog";
import { useList } from "@/components/ListProvider";

export default function SearchView() {
  const sp = useSearchParams();
  const router = useRouter();
  const { custom } = useList();
  const q = sp.get("q") ?? "";
  const [v, setV] = useState(q);
  useEffect(() => setV(q), [q]);
  const extra = q ? custom.filter((t) => (t.title + t.en + t.desc).toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <main className="min-h-screen pb-32 pt-28">
      <form onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(v.trim())}`); }} className="mb-8 px-[5vw] lg:px-[4vw]">
        <input autoFocus value={v} onChange={(e) => { setV(e.target.value); router.replace(`/search?q=${encodeURIComponent(e.target.value)}`); }} placeholder="ابحث عن فيلم أو تصنيف…"
          className="w-full rounded-2xl glass px-6 py-5 text-xl font-bold outline-none focus:ring-2 focus:ring-brand" />
      </form>
      {q ? (
        <>
          <h1 className="mb-8 px-[5vw] text-2xl font-black lg:px-[4vw]">نتائج «<span className="grad-text">{q}</span>»</h1>
          <Grid items={[...search(q), ...extra]} empty="لم نجد نتائج مطابقة. جرّب كلمة أخرى." />
        </>
      ) : (
        <div className="px-[5vw] lg:px-[4vw]">
          <p className="mb-4 text-mut">أو تصفّح حسب التصنيف:</p>
          <div className="flex flex-wrap gap-3">{Object.entries(CATS).map(([k, c]) => <Link key={k} href={`/browse/${k}`} className="rounded-full glass px-5 py-2.5 font-bold transition hover:bg-brand hover:text-[#04120f]">{c.label}</Link>)}</div>
        </div>
      )}
    </main>
  );
}
