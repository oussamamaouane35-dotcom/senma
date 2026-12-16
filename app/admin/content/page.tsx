"use client";
import { useState } from "react";
import Link from "next/link";
import Thumb from "@/components/Thumb";
import { useList } from "@/components/ListProvider";
import { CATS, TITLES, type Cat, type Ep, type Kind, type Title } from "@/lib/catalog";
import { titleHref } from "@/lib/links";

const EMPTY = { kind: "movie" as Kind, eps: "", title: "", en: "", cat: "animation" as Cat, year: String(new Date().getFullYear()), runtime: "", video: "", desc: "" };

export default function Content() {
  const { custom, addCustom, delCustom, hidden, toggleHidden, notify } = useList();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState("");
  const all: (Title & { own?: boolean })[] = [...custom.map((c) => ({ ...c, own: true })), ...TITLES];
  const rows = all.filter((t) => (t.title + t.en).toLowerCase().includes(q.toLowerCase()));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.title.trim() || !f.desc.trim()) return setErr("الاسم والوصف مطلوبان");
    const urls = f.kind === "series" ? f.eps.split(/\n+/).map((x) => x.trim()).filter(Boolean) : [f.video.trim()];
    if (!urls.length || urls.some((u) => !/^https?:\/\/.+/i.test(u))) return setErr(f.kind === "series" ? "ضع رابط كل حلقة في سطر، وكل رابط يبدأ بـ https://" : "أدخل رابط فيديو صحيحاً يبدأ بـ https://");
    const episodes: Ep[] | undefined = f.kind === "series" ? urls.map((u, i) => ({ n: i + 1, title: `الحلقة ${i + 1}`, en: `Episode ${i + 1}`, runtime: "—", video: u, thumbAt: 3, desc: f.desc.trim() })) : undefined;
    const slug = (f.en || f.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
    addCustom({ kind: f.kind, episodes, id: `c-${slug}-${Date.now().toString(36)}`, title: f.title.trim(), en: f.en.trim() || f.title.trim(), cat: f.cat, year: Number(f.year) || 2026, runtime: f.kind === "series" ? `${urls.length} حلقات` : f.runtime || "—", tagline: "أُضيف حديثاً", desc: f.desc.trim(), video: urls[0], thumbAt: 3, hue: Math.floor(Math.random() * 360), badge: "جديد", genres: [CATS[f.cat].label], credits: ["أضافه المشرف"] });
    notify("تمت إضافة العمل ✓"); setF(EMPTY); setErr(""); setOpen(false);
  };
  const inp = "w-full rounded-2xl bg-bg px-4 py-3 outline-none ring-1 ring-line focus:ring-2 focus:ring-brand";

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-black sm:text-4xl">إدارة المحتوى</h1><p className="mt-1 text-mut">{all.length} عمل · {hidden.length} مخفي</p></div>
        <button onClick={() => setOpen(true)} className="sheen rounded-full bg-gradient-to-l from-brand to-brand2 px-7 py-3 font-black text-[#04120f] transition hover:scale-105">+ إضافة عمل</button>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في الأعمال…" className="mb-5 w-full max-w-md rounded-full glass px-5 py-3 outline-none focus:ring-2 focus:ring-brand" />
      <p className="mb-5 text-sm text-mut">التغييرات تُحفظ في متصفحك فقط حالياً، وتظهر في الموقع على هذا الجهاز. لمشاركتها بين الأجهزة نحتاج قاعدة بيانات.</p>

      <div className="overflow-hidden rounded-3xl glass">
        <ul className="divide-y divide-line">
          {rows.map((t) => { const off = hidden.includes(t.id); return (
            <li key={t.id} className="flex flex-wrap items-center gap-4 p-4 transition hover:bg-white/5">
              <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15"><Thumb t={t} /></div>
              <div className="min-w-[160px] flex-1">
                <Link href={titleHref(t)} target="_blank" className="font-black hover:text-brand">{t.title}</Link>
                <p className="text-sm text-mut">{t.kind === "series" ? "مسلسل" : "فيلم"} · {t.en} · {t.year}{t.own && <span className="mr-2 rounded bg-brand2/30 px-1.5 text-xs font-bold text-brand2">مضاف</span>}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold">{CATS[t.cat].label}</span>
              <button onClick={() => toggleHidden(t.id)} aria-label="نشر/إخفاء" className={`relative h-7 w-14 rounded-full transition ${off ? "bg-white/15" : "bg-brand"}`}><i className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${off ? "right-1" : "right-8"}`} /></button>
              <span className={`w-16 text-sm font-bold ${off ? "text-mut" : "text-brand"}`}>{off ? "مخفي" : "منشور"}</span>
              {t.own ? <button onClick={() => { delCustom(t.id); notify("تم الحذف"); }} className="rounded-full bg-rose-500/15 px-4 py-1.5 text-sm font-bold text-rose-300 transition hover:bg-rose-500 hover:text-white">حذف</button> : <span className="w-[62px]" />}
            </li>); })}
          {!rows.length && <li className="p-10 text-center text-mut">لا توجد نتائج</li>}
        </ul>
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur" onClick={() => setOpen(false)}>
          <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="page-in w-full max-w-xl space-y-4 rounded-3xl bg-surface p-7 ring-1 ring-line">
            <h2 className="text-2xl font-black">إضافة عمل جديد</h2>
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-bg p-1.5 ring-1 ring-line">
              {(["movie", "series"] as const).map((k) => (
                <button key={k} type="button" onClick={() => setF({ ...f, kind: k })} className={`rounded-xl py-2.5 font-black transition ${f.kind === k ? "bg-gradient-to-l from-brand to-brand2 text-[#04120f]" : "text-white/70 hover:bg-white/5"}`}>{k === "movie" ? "🎬 فيلم" : "📺 مسلسل"}</button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={inp} placeholder="الاسم بالعربية *" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
              <input className={inp} placeholder="الاسم الأصلي" value={f.en} onChange={(e) => setF({ ...f, en: e.target.value })} />
              <select className={inp} value={f.cat} onChange={(e) => setF({ ...f, cat: e.target.value as Cat })}>{Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
              {f.kind === "movie" && <input className={inp} placeholder="المدة (مثل 12 د)" value={f.runtime} onChange={(e) => setF({ ...f, runtime: e.target.value })} />}
              <input className={inp} placeholder="السنة" inputMode="numeric" value={f.year} onChange={(e) => setF({ ...f, year: e.target.value })} />
              {f.kind === "movie" && <input className={inp} dir="ltr" placeholder="https://…/video.mp4 *" value={f.video} onChange={(e) => setF({ ...f, video: e.target.value })} />}
            </div>
            {f.kind === "series" && <textarea className={`${inp} min-h-28 font-mono text-sm`} dir="ltr" placeholder={"رابط كل حلقة في سطر *\nhttps://…/episode-1.mp4\nhttps://…/episode-2.mp4"} value={f.eps} onChange={(e) => setF({ ...f, eps: e.target.value })} />}
            <textarea className={`${inp} min-h-24`} placeholder="وصف العمل *" value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} />
            <p className="text-xs text-mut">أضف فقط أعمالاً تملك حقوقها أو ذات ترخيص مفتوح.</p>
            {err && <p className="text-sm font-bold text-rose-300">{err}</p>}
            <div className="flex gap-3"><button className="flex-1 rounded-full bg-gradient-to-l from-brand to-brand2 py-3 font-black text-[#04120f]">حفظ ونشر</button><button type="button" onClick={() => setOpen(false)} className="rounded-full glass px-6 font-bold">إلغاء</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
