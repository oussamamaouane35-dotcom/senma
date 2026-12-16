"use client";
import { useMemo, useState } from "react";
import { CATS, TITLES, type Cat, type Kind, type Title } from "@/lib/catalog";
import { useList } from "./ListProvider";
import Grid from "./Grid";

const SORTS = { new: "الأحدث", old: "الأقدم", az: "أبجدي" } as const;
type Sort = keyof typeof SORTS;

const ICONS = {
  sort: <path d="M4 6h16M4 12h10M4 18h5" />,
  cat: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  genre: <path d="M7 4h10l-1 7H8zM5 11h14l-2 9H7z" />,
  year: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
};

function Pick({ icon, label, value, onChange, opts }: { icon: keyof typeof ICONS; label: string; value: string; onChange: (v: string) => void; opts: [string, string][] }) {
  const on = value !== "";
  return (
    <label className={`relative flex min-w-[150px] flex-1 cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 transition ${on ? "bg-brand/15 ring-1 ring-brand/60" : "glass hover:bg-white/10"}`}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={on ? "text-brand" : "text-white/70"}>{ICONS[icon]}</svg>
      <span className="flex flex-col leading-tight">
        <b className="text-[15px]">{label}</b>
        <span className="text-xs text-white/55">{on ? opts.find(([v]) => v === value)?.[1] : "بدون اختيار"}</span>
      </span>
      <svg className="mr-auto text-white/60" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="absolute inset-0 cursor-pointer opacity-0">
        <option value="">الكل</option>
        {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

/** films or series with a filter bar: sort, category, genre, year */
export default function Library({ kind }: { kind: Kind }) {
  const { custom } = useList();
  const all = useMemo(() => [...custom, ...TITLES].filter((t) => (t.kind ?? "movie") === kind), [custom, kind]);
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
        <Pick icon="sort" label="الترتيب" value={sort} onChange={(v) => setSort(v as Sort)} opts={Object.entries(SORTS)} />
        <Pick icon="cat" label="التصنيف" value={cat} onChange={setCat} opts={cats.map((c) => [c, CATS[c].label])} />
        <Pick icon="genre" label="النوع" value={genre} onChange={setGenre} opts={genres.map((g) => [g, g])} />
        <Pick icon="year" label="السنة" value={year} onChange={setYear} opts={years.map((y) => [String(y), String(y)])} />
        {any && <button onClick={() => { setSort(""); setCat(""); setGenre(""); setYear(""); }} className="rounded-2xl px-5 font-bold text-[#ff7aa8] transition hover:bg-white/5">مسح ✕</button>}
      </div>
      <p className="mx-[4vw] mb-5 text-sm font-bold text-mut">{items.length} {kind === "series" ? "مسلسل" : "فيلم"}</p>
      <Grid items={items} empty="لا توجد نتائج بهذه الفلاتر" />
    </>
  );
}
