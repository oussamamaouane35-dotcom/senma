"use client";
import { useMemo, useState } from "react";
import { CATS, TITLES, type Cat, type Kind, type Title } from "@/lib/catalog";
import Grid from "./Grid";
import Pick from "./Pick";

const SORTS = { new: "الأحدث", old: "الأقدم", az: "أبجدي" } as const;
type Sort = keyof typeof SORTS;

const ICONS = {
  sort: <path d="M4 6h16M4 12h10M4 18h5" />,
  cat: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  genre: <path d="M7 4h10l-1 7H8zM5 11h14l-2 9H7z" />,
  year: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
};

/** films or series with a filter bar: sort, category, genre, year */
export default function Library({ kind }: { kind: Kind }) {
  const all = useMemo(() => TITLES.filter((t) => (t.kind ?? "movie") === kind), [kind]);
  const [sort, setSort] = useState<Sort | "">("");
  const [cat, setCat] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const genres = [...new Set(all.flatMap((t) => t.genres ?? []))].sort();
  const years = [...new Set(all.map((t) => t.year))].sort((a, b) => b - a);
  const cats = (Object.keys(CATS) as Cat[]).filter((c) => all.some((t) => t.cat === c));

  let items: Title[] = all.filter((t) => (!cat || t.cat === cat) && (!genre || t.genres?.includes(genre)) && (!year || t.year === Number(year)));
  const s = sort || "new";
  items = [...items].sort((a, b) => s === "az" ? a.title.localeCompare(b.title, "ar") : s === "old" ? a.year - b.year : b.year - a.year);
  const any = sort || cat || genre || year;

  return (
    <>
      <div className="mx-[4vw] mb-8 flex flex-wrap items-stretch gap-3 rounded-3xl bg-surface/60 p-3 ring-1 ring-line">
        <Pick icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS.sort}</svg>} label="الترتيب" value={sort} onChange={(v) => setSort(v as Sort)} opts={Object.entries(SORTS)} />
        <Pick icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS.cat}</svg>} label="التصنيف" value={cat} onChange={setCat} opts={cats.map((c) => [c, CATS[c].label])} />
        <Pick icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS.genre}</svg>} label="النوع" value={genre} onChange={setGenre} opts={genres.map((g) => [g, g])} />
        <Pick icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS.year}</svg>} label="السنة" value={year} onChange={setYear} opts={years.map((y) => [String(y), String(y)])} />
        {any && <button onClick={() => { setSort(""); setCat(""); setGenre(""); setYear(""); }} className="rounded-2xl px-5 font-bold text-[#ff7aa8] transition hover:bg-white/5">مسح ✕</button>}
      </div>
      <p className="mx-[4vw] mb-5 text-sm font-bold text-mut">{items.length} {kind === "series" ? "مسلسل" : "فيلم"}</p>
      <Grid items={items} empty="لا توجد نتائج بهذه الفلاتر" />
    </>
  );
}
