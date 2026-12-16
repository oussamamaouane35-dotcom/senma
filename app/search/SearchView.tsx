"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Grid from "@/components/Grid";
import { CATS, search } from "@/lib/catalog";
import { useList } from "@/components/ListProvider";
import GuideCard from "@/components/GuideCard";
import type { GCard, GKind } from "@/lib/guide-types";

type Row = [string, GKind, string, string, number, string];
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u064B-\u0652]/g, "");

export default function SearchView() {
  const sp = useSearchParams();
  const router = useRouter();
  const { custom } = useList();
  const q = sp.get("q") ?? "";
  const [v, setV] = useState(q);
  useEffect(() => setV(q), [q]);
  const [index, setIndex] = useState<Row[]>([]);
  useEffect(() => { fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/data/index.json`).then((r) => r.json()).then(setIndex).catch(() => {}); }, []);
  const nq = norm(q.trim());
  const guide: GCard[] = nq ? index.filter(([, , t, en]) => norm(t).includes(nq) || norm(en).includes(nq)).slice(0, 60).map(([id, kind, title, en, year, poster]) => ({ id, kind, title, en: en || undefined, year: year || undefined, poster: poster || undefined, genres: [], countries: [] })) : [];
  const extra = q ? custom.filter((t) => (t.title + t.en + t.desc).toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <main className="min-h-screen pb-32 pt-28">
      <form onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(v.trim())}`); }} className="mb-8 px-[5vw] lg:px-[4vw]">
        <input autoFocus value={v} onChange={(e) => { setV(e.target.value); router.replace(`/search?q=${encodeURIComponent(e.target.value)}`); }} placeholder="ابحث عن فيلم أو مسلسل أو أنمي…"
          className="w-full rounded-2xl glass px-6 py-5 text-xl font-bold outline-none focus:ring-2 focus:ring-brand" />
      </form>
      {q ? (
        <>
          <h1 className="mb-8 px-[5vw] text-2xl font-black lg:px-[4vw]">نتائج «<span className="grad-text">{q}</span>»</h1>
          {search(q).length + extra.length > 0 && <h2 className="mb-4 px-[5vw] text-lg font-black text-mut lg:px-[4vw]">شاهد مجاناً</h2>}
          {search(q).length + extra.length > 0 && <Grid items={[...search(q), ...extra]} />}
          {guide.length > 0 && <h2 className="mb-4 mt-10 px-[5vw] text-lg font-black text-mut lg:px-[4vw]">من الدليل ({guide.length})</h2>}
          {guide.length > 0 && <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-[5vw] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:px-[4vw]">{guide.map((t) => <GuideCard key={t.id} t={t} fluid />)}</div>}
          {!search(q).length && !extra.length && !guide.length && <p className="px-[5vw] py-16 text-center text-lg text-mut">لم نجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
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
