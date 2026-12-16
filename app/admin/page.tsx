"use client";
import { useEffect, useState } from "react";
import { Spark, AreaChart, Donut } from "@/components/admin/charts";
import { DAYS, views, users, hours, downloads, sum, delta, perTitle, perCat, devices, countries, cities } from "@/lib/demo";
import { TITLES } from "@/lib/catalog";

const fmt = (n: number) => n.toLocaleString("en-US");
const labels = Array.from({ length: DAYS }, (_, i) => `${i + 1}`);
const KPIS = [
  { l: "المشاهدات", d: views, c: "#2df5d0", f: (n: number) => fmt(n) },
  { l: "ساعات المشاهدة", d: hours, c: "#8f6bff", f: (n: number) => fmt(n) },
  { l: "المستخدمون النشطون", d: users, c: "#ff4d8d", f: (n: number) => fmt(n) },
  { l: "التحميلات", d: downloads, c: "#ffb74d", f: (n: number) => fmt(n) },
];
const CATC = ["#2df5d0", "#8f6bff", "#ff4d8d", "#ffb74d"];

export default function Overview() {
  const [feed, setFeed] = useState<{ id: number; city: string; title: string }[]>([]);
  const [live, setLive] = useState(1284);
  useEffect(() => {
    let n = 0;
    const push = () => { n++; setFeed((f) => [{ id: n, city: cities[(n * 7) % cities.length], title: TITLES[(n * 5) % TITLES.length].title }, ...f].slice(0, 6)); setLive((l) => l + ((n * 13) % 9) - 4); };
    push(); const t = setInterval(push, 2600); return () => clearInterval(t);
  }, []);
  const maxV = perTitle[0].views;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black sm:text-4xl">لوحة التحكم</h1>
          <p className="mt-1 text-mut">آخر 30 يوماً · مرحباً بك في سينما برو</p>
        </div>
        <div className="flex items-center gap-3 rounded-full glass px-5 py-2.5"><i className="pulse h-3 w-3 rounded-full bg-brand" /><b>{fmt(live)}</b><span className="text-mut">يشاهدون الآن</span></div>
      </div>
      <p className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">الأرقام المعروضة بيانات تجريبية لعرض التصميم، وستصبح حقيقية عند ربط الموقع بقاعدة بيانات وتتبّع المشاهدات.</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k, i) => { const dl = delta(k.d); return (
          <div key={k.l} style={{ animationDelay: `${i * 80}ms` }} className="fade-up rounded-3xl glass p-5 transition hover:-translate-y-1 hover:ring-1 hover:ring-white/20">
            <div className="flex items-center justify-between"><span className="font-bold text-mut">{k.l}</span><span className={`rounded-full px-2.5 py-0.5 text-xs font-black ${dl >= 0 ? "bg-emerald-400/15 text-emerald-300" : "bg-rose-400/15 text-rose-300"}`}>{dl >= 0 ? "▲" : "▼"} {Math.abs(dl)}%</span></div>
            <div className="my-2 text-4xl font-black">{k.f(sum(k.d))}</div>
            <Spark data={k.d} color={k.c} />
          </div>); })}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <section className="rounded-3xl glass p-6 xl:col-span-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-black">المشاهدات والمستخدمون</h2>
            <div className="flex gap-4 text-sm"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-brand" />المشاهدات</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-brand2" />المستخدمون</span></div></div>
          <AreaChart labels={labels} series={[{ name: "المشاهدات", data: views, color: "#2df5d0" }, { name: "المستخدمون", data: users, color: "#8f6bff" }]} />
        </section>
        <section className="rounded-3xl glass p-6">
          <h2 className="mb-4 text-xl font-black">المشاهدة حسب التصنيف</h2>
          <Donut center={`${Math.round(sum(perCat.map((x) => x.v)) / 1000)}K`} items={perCat.map((x, i) => ({ l: x.label, v: x.v, c: CATC[i] }))} />
          <h3 className="mb-3 mt-7 font-black">الأجهزة</h3>
          <div className="flex h-3 overflow-hidden rounded-full">{devices.map((d) => <i key={d.l} style={{ width: `${d.v}%`, background: d.c }} />)}</div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mut">{devices.map((d) => <span key={d.l} className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: d.c }} />{d.l} {d.v}%</span>)}</div>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl glass p-6 lg:col-span-2">
          <h2 className="mb-5 text-xl font-black">الأعمال الأكثر مشاهدة</h2>
          <ul className="space-y-4">
            {perTitle.slice(0, 6).map((x, i) => (
              <li key={x.t.id} className="flex items-center gap-4">
                <span className="w-6 text-center text-lg font-black text-mut">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex justify-between gap-3"><b className="truncate">{x.t.title}</b><span className="text-sm text-mut">{fmt(x.views)}</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10"><i className="block h-full origin-right rounded-full bg-gradient-to-l from-brand to-brand2" style={{ width: `${(x.views / maxV) * 100}%`, animation: `bar 1s ${i * 0.1}s both` }} /></div>
                </div>
              </li>))}
          </ul>
        </section>
        <section className="rounded-3xl glass p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><i className="pulse h-2.5 w-2.5 rounded-full bg-brand" />مباشر الآن</h2>
          <ul className="space-y-3">
            {feed.map((f) => <li key={f.id} className="fade-up flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand2 text-[#04120f]">▶</span><span><b>{f.city}</b> تشاهد <b className="text-brand">{f.title}</b></span></li>)}
          </ul>
          <h3 className="mb-3 mt-6 font-black">أعلى الدول</h3>
          <ul className="space-y-2.5">{countries.map((c) => <li key={c.l} className="flex items-center gap-3 text-sm"><span className="w-16">{c.l}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10"><i className="block h-full rounded-full bg-gradient-to-l from-brand2 to-[#ff4d8d]" style={{ width: `${c.v * 3}%` }} /></span><b>{c.v}%</b></li>)}</ul>
        </section>
      </div>
    </div>
  );
}
