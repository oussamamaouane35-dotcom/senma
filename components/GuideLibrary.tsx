"use client";
import { useMemo, useState } from "react";
import type { GCard } from "@/lib/guide-types";
import GuideCard from "./GuideCard";
import Pick from "./Pick";

const SORTS = { pop: "الأشهر", new: "الأحدث", old: "الأقدم", az: "أبجدي", rate: "الأعلى تقييماً" } as const;
type Sort = keyof typeof SORTS;
const PAGE = 48;

const top = (xs: string[], n: number) => Object.entries(xs.reduce<Record<string, number>>((m, x) => ((m[x] = (m[x] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]).slice(0, n).map(([x]) => x);

/** filterable, paged grid of guide titles */
export default function GuideLibrary({ items, unit }: { items: GCard[]; unit: string }) {
  const [sort, setSort] = useState<Sort | "">("");
  const [genre, setGenre] = useState("");
  const [country, setCountry] = useState("");
  const [year, setYear] = useState("");
  const [n, setN] = useState(PAGE);
  const genres = useMemo(() => top(items.flatMap((t) => t.genres), 40).sort((a, b) => a.localeCompare(b, "ar")), [items]);
  const countries = useMemo(() => top(items.flatMap((t) => t.countries), 40), [items]);
  const years = useMemo(() => [...new Set(items.map((t) => t.year).filter(Boolean) as number[])].sort((a, b) => b - a), [items]);
  const hasRating = items.some((t) => t.rating);

  const list = useMemo(() => {
    const f = items.filter((t) => (!genre || t.genres.includes(genre)) && (!country || t.countries.includes(country)) && (!year || t.year === +year));
    const s = sort || "pop";
    return f.sort((a, b) => s === "az" ? a.title.localeCompare(b.title, "ar") : s === "new" ? (b.year ?? 0) - (a.year ?? 0) : s === "old" ? (a.year ?? 9999) - (b.year ?? 9999) : s === "rate" ? (b.rating ?? 0) - (a.rating ?? 0) : (b.pop ?? 0) - (a.pop ?? 0));
  }, [items, sort, genre, country, year]);
  const any = sort || genre || country || year;
  const reset = (f: () => void) => { f(); setN(PAGE); };

  return (
    <>
      <div className="mx-[4vw] mb-6 flex flex-wrap items-stretch gap-3 rounded-3xl bg-surface/60 p-3 ring-1 ring-line">
        <Pick label="الترتيب" value={sort} onChange={(v) => reset(() => setSort(v as Sort))} opts={Object.entries(SORTS).filter(([k]) => k !== "rate" || hasRating)} />
        <Pick label="النوع" value={genre} onChange={(v) => reset(() => setGenre(v))} opts={genres.map((g) => [g, g])} />
        <Pick label="الدولة" value={country} onChange={(v) => reset(() => setCountry(v))} opts={countries.map((g) => [g, g])} />
        <Pick label="السنة" value={year} onChange={(v) => reset(() => setYear(v))} opts={years.map((y) => [String(y), String(y)])} searchable />
        {any && <button onClick={() => reset(() => { setSort(""); setGenre(""); setCountry(""); setYear(""); })} className="rounded-2xl px-5 font-bold text-[#ff7aa8] transition hover:bg-white/5">مسح ✕</button>}
      </div>
      <p className="mx-[4vw] mb-5 text-sm font-bold text-mut">{list.length} {unit}</p>
      {list.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-[4vw] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {list.slice(0, n).map((t) => <GuideCard key={t.id} t={t} fluid />)}
        </div>
      ) : <p className="px-[4vw] py-16 text-center text-lg text-mut">لا توجد نتائج بهذه الفلاتر</p>}
      {n < list.length && (
        <div className="mt-10 text-center">
          <button onClick={() => setN(n + PAGE)} className="rounded-full bg-gradient-to-l from-brand to-brand2 px-8 py-3 font-black text-[#04120f] transition hover:scale-105">عرض المزيد ({list.length - n})</button>
        </div>
      )}
    </>
  );
}
