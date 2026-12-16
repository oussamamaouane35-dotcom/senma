"use client";
import { useEffect, useMemo, useState } from "react";
import { ALL_TITLES, CATS, type Cat, type Ep, type Server, type Title } from "@/lib/catalog";
import { SECTION_LABELS, THEMES, type Site } from "@/lib/site";
import { REPO } from "@/lib/gh";
import { thumb } from "@/lib/links";
import type { Ctx } from "./AdminApp";
import { Area, Btn, Card, Field, moveItem, Num, RowTools, Stat, Text, Toggle } from "./ui";

export type Meta = { lists: { k: string; label: string; kind: string; n: number }[]; counts: { movie: number; series: number; anime: number }; updated: string | null; source: string };
type P = { c: Ctx };

const BUILTIN_IDS = new Set(ALL_TITLES.filter((t) => t.local).map((t) => t.id));
const BUILTIN = ALL_TITLES.filter((t) => t.local);
const ago = (d: string) => {
  const m = Math.round((Date.now() - +new Date(d)) / 60000);
  return m < 1 ? "الآن" : m < 60 ? `قبل ${m} د` : m < 1440 ? `قبل ${Math.round(m / 60)} س` : `قبل ${Math.round(m / 1440)} يوم`;
};
const titlesOf = (s: Site): Title[] => [...(s.titles ?? []), ...BUILTIN];
const img = (t: Title) => t.img || (BUILTIN_IDS.has(t.id) ? thumb(t.id) : "");

/* ───────────── dashboard ───────────── */
export function Dashboard({ c }: P) {
  const { s, meta, runs, connected, go } = c;
  const free = titlesOf(s).filter((t) => !s.hiddenTitles.includes(t.id));
  const eps = free.reduce((n, t) => n + (t.episodes?.length ?? 0), 0);
  const secOn = s.home.sections.filter((x) => x.on).length;
  const checks = [
    { ok: !!connected, t: "ربط لوحة التحكم بمستودع GitHub", tab: "publish" },
    { ok: !!s.ads.client, t: "إضافة معرّف ناشر Google AdSense", tab: "ads" },
    { ok: Object.values(s.contact).some(Boolean), t: "إضافة وسيلة تواصل واحدة على الأقل", tab: "pages" },
    { ok: s.pages.about.length > 60, t: "كتابة صفحة «من نحن»", tab: "pages" },
    { ok: (s.titles ?? []).length > 0, t: "إضافة أول عمل من لوحة التحكم", tab: "content" },
  ];
  const done = checks.filter((x) => x.ok).length;
  const badge = (r: (typeof runs)[0]) => r.status !== "completed" ? ["#f5c84c", "جارٍ"] : r.conclusion === "success" ? ["#3ef08f", "نجح"] : ["#ff7aa8", "فشل"];
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-brand/20 via-brand2/20 to-[color-mix(in_srgb,var(--pink)_20%,transparent)] p-6 ring-1 ring-white/10 sm:p-8">
        <p className="text-sm font-bold text-white/70">أهلاً بك 👋</p>
        <h2 className="mt-1 text-2xl font-black sm:text-4xl">تحكّم في <span className="grad-text">{s.brand.name}</span> بالكامل من هنا</h2>
        <p className="mt-2 max-w-2xl leading-7 text-white/75">الهوية والألوان، الواجهة، أقسام الرئيسية، الأفلام والمسلسلات والحلقات والسيرفرات، الإعلانات، والصفحات. كل تعديل يُنشر على الموقع بضغطة زر.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Btn kind="primary" onClick={() => go("content")}>+ إضافة فيلم أو مسلسل</Btn>
          <Btn kind="soft" onClick={() => go("home")}>ترتيب الصفحة الرئيسية</Btn>
          <Btn kind="soft" onClick={() => go("brand")}>تغيير الألوان</Btn>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="أعمال للمشاهدة والتحميل" value={free.length} sub={`${eps} حلقة`} />
        <Stat label="أفلام في الدليل" value={meta.counts.movie.toLocaleString("ar")} tone="var(--brand2)" sub={meta.updated ? `حُدّث ${meta.updated}` : undefined} />
        <Stat label="مسلسلات في الدليل" value={meta.counts.series.toLocaleString("ar")} tone="var(--pink)" />
        <Stat label="أنمي في الدليل" value={meta.counts.anime.toLocaleString("ar")} tone="#f5c84c" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card title="آخر عمليات النشر" sub={connected ? "تُحدّث تلقائياً" : "اربط المستودع لرؤية حالة النشر"}
          actions={connected ? <a href={`https://github.com/${REPO}/actions`} target="_blank" rel="noopener" className="text-sm font-bold text-brand">GitHub ↗</a> : <Btn kind="soft" onClick={() => go("publish")}>ربط</Btn>}>
          {runs.length ? (
            <ul className="divide-y divide-white/5">
              {runs.slice(0, 6).map((r) => {
                const [col, l] = badge(r);
                return (
                  <li key={r.id} className="flex items-center gap-3 py-3">
                    <i className={`h-2.5 w-2.5 shrink-0 rounded-full ${r.status !== "completed" ? "animate-pulse" : ""}`} style={{ background: col, boxShadow: `0 0 10px ${col}` }} />
                    <span className="min-w-0 flex-1"><b className="line-clamp-1 text-sm">{r.display_title}</b><span className="text-xs text-mut">{r.event === "push" ? "نشر من اللوحة" : r.event === "schedule" ? "تحديث يومي للدليل" : "تحديث يدوي"} · {ago(r.created_at)}</span></span>
                    <span className="rounded-full px-2.5 py-1 text-xs font-black" style={{ background: `color-mix(in srgb, ${col} 18%, transparent)`, color: col }}>{l}</span>
                  </li>
                );
              })}
            </ul>
          ) : <p className="py-6 text-center text-mut">لا توجد بيانات بعد.</p>}
        </Card>
        <Card title="جاهزية الموقع" sub={`${done} من ${checks.length}`}>
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10"><i className="block h-full rounded-full bg-gradient-to-l from-brand to-brand2 transition-all" style={{ width: `${(done / checks.length) * 100}%` }} /></div>
          <ul className="space-y-2">
            {checks.map((x) => (
              <li key={x.t}><button onClick={() => go(x.tab)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-start text-sm transition hover:bg-white/5">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-black ${x.ok ? "bg-brand text-[#04120f]" : "ring-1 ring-white/25"}`}>{x.ok ? "✓" : ""}</span>
                <span className={x.ok ? "text-white/50 line-through" : "font-bold"}>{x.t}</span>
              </button></li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="أقسام ظاهرة في الرئيسية" value={`${secOn} / ${s.home.sections.length}`} />
        <Stat label="الإعلانات" value={s.ads.client ? "مفعّلة" : "متوقفة"} tone={s.ads.client ? "#3ef08f" : "#ff7aa8"} sub={s.ads.client ? s.ads.client : "أضف معرّف AdSense"} />
        <Stat label="أعمال مخفية من الدليل" value={s.guide.hidden.length} tone="var(--pink)" sub={`${s.guide.featured.length} عمل مميّز`} />
      </div>
      <p className="text-center text-xs text-mut">إحصاءات الزوار والمشاهدات تحتاج أداة تحليلات (مثل Google Analytics)، ولا تُعرض هنا أرقام تقديرية.</p>
    </div>
  );
}

/* ───────────── brand & colours ───────────── */
export function BrandPanel({ c }: P) {
  const { s, up } = c;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <Card title="اسم الموقع وهويته">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="اسم الموقع" hint="الكلمة الأولى بالأبيض والباقي بالتدرّج"><Text value={s.brand.name} onChange={(v) => up((d) => { d.brand.name = v; })} /></Field>
            <Field label="الاسم اللاتيني"><Text dir="ltr" value={s.brand.latin} onChange={(v) => up((d) => { d.brand.latin = v.toUpperCase(); })} /></Field>
            <Field label="الشعار النصي (Slogan)" className="sm:col-span-2"><Text value={s.brand.slogan} onChange={(v) => up((d) => { d.brand.slogan = v; })} /></Field>
            <Field label="وصف الموقع" hint="يظهر في نتائج البحث وأسفل الصفحات" className="sm:col-span-2"><Area value={s.brand.description} onChange={(v) => up((d) => { d.brand.description = v; })} /></Field>
            <Field label="نص حقوق النشر" className="sm:col-span-2"><Text value={s.footer} onChange={(v) => up((d) => { d.footer = v; })} /></Field>
          </div>
        </Card>
        <Card title="الألوان" sub="اختر نمطاً جاهزاً أو خصّص كل لون">
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Object.entries(THEMES).map(([k, t]) => (
              <button key={k} onClick={() => up((d) => { d.theme = { preset: k, brand: t.brand, brand2: t.brand2, pink: t.pink }; })}
                className={`overflow-hidden rounded-2xl text-start ring-2 transition hover:-translate-y-0.5 ${s.theme.preset === k ? "ring-white" : "ring-white/10"}`}>
                <span className="block h-14" style={{ background: `linear-gradient(120deg, ${t.brand}, ${t.brand2}, ${t.pink})` }} />
                <span className="flex items-center justify-between bg-white/[.04] px-3 py-2 text-sm font-bold">{t.label}{s.theme.preset === k && <span className="text-brand">✓</span>}</span>
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {([["brand", "اللون الرئيسي"], ["brand2", "اللون الثاني"], ["pink", "لون التمييز"]] as const).map(([k, l]) => (
              <Field key={k} label={l}>
                <span className="flex items-center gap-2 rounded-xl bg-white/[.06] p-1.5 ring-1 ring-white/12">
                  <input type="color" value={s.theme[k]} onChange={(e) => up((d) => { d.theme[k] = e.target.value; d.theme.preset = "custom"; })} className="h-9 w-12 cursor-pointer rounded-lg border-0 bg-transparent" />
                  <code dir="ltr" className="text-sm">{s.theme[k]}</code>
                </span>
              </Field>
            ))}
          </div>
        </Card>
        <Card title="الانترو وشريط الإعلان">
          <Toggle on={s.intro} onChange={(v) => up((d) => { d.intro = v; })} label="إظهار الانترو المتحرك" hint="يظهر مرة واحدة في كل زيارة" />
          <div className="my-4 border-t border-white/10" />
          <Toggle on={s.announce.on} onChange={(v) => up((d) => { d.announce.on = v; })} label="شريط إعلان أعلى الموقع" hint="لعرض خبر أو عرض أو تنبيه لكل الزوار" />
          {s.announce.on && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="نص الشريط"><Text value={s.announce.text} onChange={(v) => up((d) => { d.announce.text = v; })} placeholder="مثال: أُضيف الموسم الثاني 🎉" /></Field>
              <Field label="رابط (اختياري)"><Text dir="ltr" value={s.announce.link} onChange={(v) => up((d) => { d.announce.link = v; })} placeholder="/series/" /></Field>
            </div>
          )}
        </Card>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card title="معاينة">
          <div className="overflow-hidden rounded-2xl bg-[#0b1126] ring-1 ring-white/10">
            {s.announce.on && s.announce.text && <div className="bg-gradient-to-l from-brand via-brand2 to-[var(--pink)] px-3 py-1.5 text-center text-xs font-black text-[#04120f]">{s.announce.text}</div>}
            <div className="flex items-center gap-2 p-4">
              <b className="text-xl font-black">{s.brand.name.split(" ")[0]} <span className="grad-text">{s.brand.name.split(" ").slice(1).join(" ")}</span></b>
            </div>
            <div className="px-4 pb-5">
              <p className="mb-3 text-xs text-mut">{s.brand.slogan}</p>
              <span className="sheen relative inline-flex rounded-full bg-gradient-to-l from-brand to-brand2 px-5 py-2 text-sm font-black text-[#04120f]">▶ شاهد الآن</span>
              <span className="mr-2 inline-flex rounded-full px-4 py-2 text-sm font-bold ring-1 ring-white/20">+ قائمتي</span>
              <div className="mt-4 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <i key={i} className="aspect-[2/3] rounded-xl" style={{ background: `linear-gradient(160deg, ${[s.theme.brand, s.theme.brand2, s.theme.pink][i]}, #0b1126)` }} />)}</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ───────────── landing ───────────── */
const FEATURE_ICONS: [string, string][] = [["free", "مجاني"], ["hd", "جودة"], ["download", "تحميل"], ["devices", "أجهزة"], ["profiles", "ملفات"], ["daily", "يومي"], ["kids", "أطفال"], ["noads", "بلا إعلانات"]];
export function LandingPanel({ c }: P) {
  const { s, up } = c;
  const L = s.landing;
  return (
    <div className="space-y-6">
      <Card title="القسم الرئيسي (Hero)" sub="أول ما يراه الزائر على الصفحة الأولى">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="العنوان الكبير" hint="ما بعد علامة «…» يظهر بالتدرّج اللوني" className="sm:col-span-2"><Text value={L.title} onChange={(v) => up((d) => { d.landing.title = v; })} /></Field>
          <Field label="النص التعريفي" className="sm:col-span-2"><Area value={L.subtitle} onChange={(v) => up((d) => { d.landing.subtitle = v; })} /></Field>
          <Field label="الزر الرئيسي"><Text value={L.cta} onChange={(v) => up((d) => { d.landing.cta = v; })} /></Field>
          <Field label="الزر الثاني"><Text value={L.cta2} onChange={(v) => up((d) => { d.landing.cta2 = v; })} /></Field>
        </div>
      </Card>
      <Card title="المميزات" sub="الأيقونات أسفل الصورة الرئيسية"
        actions={<Btn kind="soft" onClick={() => up((d) => { d.landing.features.push({ icon: "hd", title: "ميزة جديدة", text: "" }); })}>+ إضافة</Btn>}>
        <div className="space-y-3">
          {L.features.map((f, i) => (
            <div key={i} className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/[.03] p-3 ring-1 ring-white/8">
              <select value={f.icon} onChange={(e) => up((d) => { d.landing.features[i].icon = e.target.value; })} className="rounded-xl bg-white/[.06] px-3 py-2.5 text-sm ring-1 ring-white/12">
                {FEATURE_ICONS.map(([k, l]) => <option key={k} value={k} className="bg-[#0f1730]">{l}</option>)}
              </select>
              <Text value={f.title} onChange={(v) => up((d) => { d.landing.features[i].title = v; })} placeholder="العنوان" className="!w-auto flex-1" />
              <Text value={f.text} onChange={(v) => up((d) => { d.landing.features[i].text = v; })} placeholder="وصف قصير" className="!w-auto flex-[2]" />
              <RowTools i={i} n={L.features.length} move={(a, b) => up((d) => { d.landing.features = moveItem(d.landing.features, a, b); })} del={() => up((d) => { d.landing.features.splice(i, 1); })} />
            </div>
          ))}
        </div>
      </Card>
      <Card title="قسم البوسترات">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="العنوان"><Text value={L.fanTitle} onChange={(v) => up((d) => { d.landing.fanTitle = v; })} /></Field>
          <Field label="النص"><Text value={L.fanText} onChange={(v) => up((d) => { d.landing.fanText = v; })} /></Field>
        </div>
      </Card>
      <Card title="الأسئلة الشائعة" actions={<Btn kind="soft" onClick={() => up((d) => { d.landing.faq.push({ q: "سؤال جديد؟", a: "" }); })}>+ سؤال</Btn>}>
        <div className="space-y-3">
          {L.faq.map((f, i) => (
            <div key={i} className="rounded-2xl bg-white/[.03] p-3 ring-1 ring-white/8">
              <div className="mb-2 flex items-center gap-2">
                <Text value={f.q} onChange={(v) => up((d) => { d.landing.faq[i].q = v; })} placeholder="السؤال" className="font-bold" />
                <RowTools i={i} n={L.faq.length} move={(a, b) => up((d) => { d.landing.faq = moveItem(d.landing.faq, a, b); })} del={() => up((d) => { d.landing.faq.splice(i, 1); })} />
              </div>
              <Area rows={2} value={f.a} onChange={(v) => up((d) => { d.landing.faq[i].a = v; })} placeholder="الإجابة" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ───────────── home page ───────────── */
export function HomePanel({ c }: P) {
  const { s, up, meta } = c;
  const all = titlesOf(s).filter((t) => !s.hiddenTitles.includes(t.id));
  const label = (id: string) => SECTION_LABELS[id] ?? (id.startsWith("guide:") ? `الدليل: ${meta.lists.find((l) => l.k === id.slice(6))?.label ?? id.slice(6)}` : id);
  const present = new Set(s.home.sections.map((x) => x.id));
  const addable = [...Object.keys(SECTION_LABELS), ...meta.lists.map((l) => `guide:${l.k}`)].filter((id) => !present.has(id));
  const [add, setAdd] = useState("");
  return (
    <div className="space-y-6">
      <Card title="الصور المتحركة في أعلى الرئيسية" sub="الأعمال التي تتبدّل في الواجهة الكبيرة، بالترتيب">
        <div className="space-y-2">
          {s.home.hero.map((id, i) => {
            const t = all.find((x) => x.id === id);
            return (
              <div key={id} className="flex items-center gap-3 rounded-2xl bg-white/[.03] p-2 ring-1 ring-white/8">
                <span className="w-6 text-center font-black text-brand">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t && img(t) ? <img src={img(t)} alt="" className="h-12 w-20 rounded-lg object-cover" /> : <i className="h-12 w-20 rounded-lg bg-white/10" />}
                <b className="min-w-0 flex-1 truncate">{t?.title ?? `${id} (غير موجود)`}</b>
                <RowTools i={i} n={s.home.hero.length} move={(a, b) => up((d) => { d.home.hero = moveItem(d.home.hero, a, b); })} del={() => up((d) => { d.home.hero.splice(i, 1); })} />
              </div>
            );
          })}
        </div>
        <select value="" onChange={(e) => e.target.value && up((d) => { d.home.hero.push(e.target.value); })} className="mt-3 w-full rounded-xl bg-white/[.06] px-4 py-2.5 ring-1 ring-white/12">
          <option value="" className="bg-[#0f1730]">+ إضافة عمل إلى الواجهة…</option>
          {all.filter((t) => !s.home.hero.includes(t.id)).map((t) => <option key={t.id} value={t.id} className="bg-[#0f1730]">{t.title}</option>)}
        </select>
      </Card>
      <Card title="أقسام الصفحة الرئيسية" sub="رتّبها، أظهرها أو أخفها، وغيّر عناوينها">
        <div className="space-y-2">
          {s.home.sections.map((x, i) => (
            <div key={x.id} className={`flex flex-wrap items-center gap-3 rounded-2xl p-2.5 ring-1 transition ${x.on ? "bg-white/[.04] ring-white/10" : "bg-transparent opacity-55 ring-white/5"}`}>
              <div className="w-[52px]"><Toggle on={x.on} onChange={(v) => up((d) => { d.home.sections[i].on = v; })} /></div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-mut">{label(x.id)}</p>
                <input value={x.title ?? ""} onChange={(e) => up((d) => { d.home.sections[i].title = e.target.value || undefined; })} placeholder="العنوان الافتراضي"
                  className="w-full bg-transparent text-[15px] font-bold outline-none placeholder:text-white/40" />
              </div>
              <RowTools i={i} n={s.home.sections.length} move={(a, b) => up((d) => { d.home.sections = moveItem(d.home.sections, a, b); })} del={() => up((d) => { d.home.sections.splice(i, 1); })} />
            </div>
          ))}
        </div>
        {addable.length > 0 && (
          <div className="mt-4 flex gap-2">
            <select value={add} onChange={(e) => setAdd(e.target.value)} className="flex-1 rounded-xl bg-white/[.06] px-4 py-2.5 ring-1 ring-white/12">
              <option value="" className="bg-[#0f1730]">اختر قسماً لإضافته…</option>
              {addable.map((id) => <option key={id} value={id} className="bg-[#0f1730]">{label(id)}</option>)}
            </select>
            <Btn kind="primary" disabled={!add} onClick={() => { up((d) => { d.home.sections.push({ id: add, on: true }); }); setAdd(""); }}>إضافة</Btn>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ───────────── content: films, series, seasons, episodes, servers ───────────── */
const slug = (x: string) => x.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").slice(0, 48);
const blankTitle = (): Title => ({ id: "", kind: "movie", title: "", en: "", cat: "shorts", year: new Date().getFullYear(), runtime: "", tagline: "", desc: "", video: "", img: "", thumbAt: 5, hue: 200, genres: [], servers: [] });

function Servers({ list, set }: { list: Server[]; set: (l: Server[]) => void }) {
  return (
    <div className="space-y-2">
      {list.map((sv, i) => (
        <div key={i} className="flex items-center gap-2">
          <Text value={sv.name} onChange={(v) => set(list.map((x, j) => (j === i ? { ...x, name: v } : x)))} placeholder={`سيرفر ${i + 2}`} className="!w-36" />
          <Text dir="ltr" value={sv.url} onChange={(v) => set(list.map((x, j) => (j === i ? { ...x, url: v } : x)))} placeholder="https://…/video.mp4" />
          <RowTools i={i} n={list.length} move={(a, b) => set(moveItem(list, a, b))} del={() => set(list.filter((_, j) => j !== i))} />
        </div>
      ))}
      <button type="button" onClick={() => set([...list, { name: `سيرفر ${list.length + 2}`, url: "" }])} className="text-sm font-bold text-brand">+ سيرفر إضافي</button>
    </div>
  );
}

function TitleEditor({ t, onSave, onClose, taken }: { t: Title; onSave: (t: Title) => void; onClose: () => void; taken: Set<string> }) {
  const [x, setX] = useState<Title>(() => JSON.parse(JSON.stringify(t)));
  const isNew = !t.id;
  const set = <K extends keyof Title>(k: K, v: Title[K]) => setX((p) => ({ ...p, [k]: v }));
  const eps = x.episodes ?? [];
  const setEp = (i: number, e: Partial<Ep>) => set("episodes", eps.map((y, j) => (j === i ? { ...y, ...e } : y)));
  const seasons = [...new Set(eps.map((e) => e.season ?? 1))].sort((a, b) => a - b);
  const addEp = (season: number) => {
    const inS = eps.filter((e) => (e.season ?? 1) === season);
    set("episodes", [...eps, { n: (inS.at(-1)?.n ?? 0) + 1, season, title: "", en: "", runtime: "", video: "", thumbAt: 5, desc: "", servers: [] }]);
  };
  const id = x.id || slug(x.en || "") || "";
  const err = !x.title.trim() ? "اكتب اسم العمل" : !id ? "اكتب الاسم الإنجليزي (يُستخدم في الرابط)" : isNew && taken.has(id) ? "يوجد عمل بنفس الرابط، غيّر الاسم الإنجليزي" : x.kind === "series" ? (!eps.length ? "أضف حلقة واحدة على الأقل" : eps.some((e) => !e.video) ? "كل حلقة تحتاج رابط فيديو" : "") : !x.video ? "ضع رابط الفيديو" : "";
  const save = () => {
    const first = eps[0];
    onSave({ ...x, id, added: x.added || new Date().toISOString().slice(0, 10), video: x.kind === "series" ? x.video || first?.video || "" : x.video, runtime: x.kind === "series" && !x.runtime ? `${eps.length} حلقة` : x.runtime,
      episodes: x.kind === "series" ? eps.map((e) => ({ ...e, servers: (e.servers ?? []).filter((s) => s.url) })) : undefined, servers: (x.servers ?? []).filter((s) => s.url) });
  };
  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="page-in flex h-full w-full max-w-3xl flex-col bg-[#0b1126] ring-1 ring-white/10">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <h2 className="text-xl font-black">{isNew ? "إضافة عمل جديد" : `تعديل: ${t.title}`}</h2>
          <button onClick={onClose} className="mr-auto grid h-10 w-10 place-items-center rounded-full bg-white/[.07] text-lg">✕</button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <div className="flex gap-2 rounded-2xl bg-white/[.04] p-1.5">
            {(["movie", "series"] as const).map((k) => (
              <button key={k} onClick={() => set("kind", k)} className={`flex-1 rounded-xl py-2.5 font-black transition ${x.kind === k ? "bg-gradient-to-l from-brand to-brand2 text-[#04120f]" : "text-white/70"}`}>{k === "movie" ? "🎬 فيلم" : "📺 مسلسل"}</button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="الاسم بالعربية"><Text value={x.title} onChange={(v) => set("title", v)} /></Field>
            <Field label="الاسم الإنجليزي" hint={id ? `الرابط: /title/${id}/` : undefined}><Text dir="ltr" value={x.en} onChange={(v) => set("en", v)} disabled={!isNew && !!x.id && false} /></Field>
            <Field label="التصنيف">
              <select value={x.cat} onChange={(e) => set("cat", e.target.value as Cat)} className="w-full rounded-xl bg-white/[.06] px-4 py-2.5 ring-1 ring-white/12">
                {(Object.keys(CATS) as Cat[]).map((k) => <option key={k} value={k} className="bg-[#0f1730]">{CATS[k].label}</option>)}
              </select>
            </Field>
            <div className="flex gap-3">
              <Field label="السنة"><Num value={x.year} onChange={(v) => set("year", v)} /></Field>
              <Field label="المدة" className="flex-1"><Text value={x.runtime} onChange={(v) => set("runtime", v)} placeholder={x.kind === "series" ? "تُحسب تلقائياً" : "1 س 45 د"} /></Field>
            </div>
            <Field label="الأنواع" hint="افصل بينها بفاصلة"><Text value={(x.genres ?? []).join("، ")} onChange={(v) => set("genres", v.split(/[،,]/).map((g) => g.trim()).filter(Boolean))} placeholder="دراما، أكشن" /></Field>
            <Field label="شارة (اختياري)"><Text value={x.badge ?? ""} onChange={(v) => set("badge", v || undefined)} placeholder="جديد" /></Field>
            <Field label="جملة تعريفية" className="sm:col-span-2"><Text value={x.tagline} onChange={(v) => set("tagline", v)} /></Field>
            <Field label="القصة" className="sm:col-span-2"><Area value={x.desc} onChange={(v) => set("desc", v)} /></Field>
            <Field label="رابط صورة الغلاف" hint="صورة عرضية (16:9). تظهر في البطاقات والواجهة" className="sm:col-span-2"><Text dir="ltr" value={x.img ?? ""} onChange={(v) => set("img", v)} placeholder="https://…/poster.jpg" /></Field>
          </div>
          {x.img && /* eslint-disable-next-line @next/next/no-img-element */ <img src={x.img} alt="" className="aspect-video w-full rounded-2xl object-cover ring-1 ring-white/10" />}
          <Toggle on={!!x.top} onChange={(v) => set("top", v)} label="إظهاره في «الأكثر مشاهدة»" />

          {x.kind !== "series" ? (
            <Card title="المشاهدة والسيرفرات" sub="السيرفر 1 هو الافتراضي. أضف سيرفرات احتياطية لنفس الفيلم">
              <Field label="سيرفر 1 (رابط ملف الفيديو mp4 أو webm)"><Text dir="ltr" value={x.video} onChange={(v) => set("video", v)} placeholder="https://…/movie.mp4" /></Field>
              <div className="mt-3"><Servers list={x.servers ?? []} set={(l) => set("servers", l)} /></div>
            </Card>
          ) : (
            <Card title="المواسم والحلقات" actions={<Btn kind="soft" onClick={() => addEp((seasons.at(-1) ?? 0) + 1)}>+ موسم جديد</Btn>}>
              {!eps.length && <Btn kind="primary" onClick={() => addEp(1)}>+ أول حلقة</Btn>}
              {seasons.map((sn) => (
                <div key={sn} className="mb-5">
                  <h4 className="mb-2 flex items-center gap-2 font-black"><span className="rounded-lg bg-brand/20 px-2.5 py-1 text-brand">الموسم {sn}</span><span className="text-xs text-mut">{eps.filter((e) => (e.season ?? 1) === sn).length} حلقة</span></h4>
                  <div className="space-y-3">
                    {eps.map((e, i) => (e.season ?? 1) !== sn ? null : (
                      <details key={i} className="rounded-2xl bg-white/[.03] ring-1 ring-white/8" open={!e.video}>
                        <summary className="flex cursor-pointer items-center gap-3 p-3">
                          <b className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">{e.n}</b>
                          <span className="min-w-0 flex-1 truncate font-bold">{e.title || `الحلقة ${e.n}`}</span>
                          {!e.video && <span className="text-xs font-bold text-[#ff7aa8]">بدون رابط</span>}
                          <button type="button" onClick={(ev) => { ev.preventDefault(); set("episodes", eps.filter((_, j) => j !== i)); }} className="text-[#ff7aa8]" aria-label="حذف الحلقة">✕</button>
                        </summary>
                        <div className="grid gap-3 border-t border-white/5 p-3 sm:grid-cols-2">
                          <Field label="رقم الحلقة"><Num value={e.n} onChange={(v) => setEp(i, { n: v })} min={1} /></Field>
                          <Field label="عنوان الحلقة"><Text value={e.title} onChange={(v) => setEp(i, { title: v })} placeholder={`الحلقة ${e.n}`} /></Field>
                          <Field label="المدة"><Text value={e.runtime} onChange={(v) => setEp(i, { runtime: v })} placeholder="45:00" /></Field>
                          <Field label="صورة الحلقة (اختياري)"><Text dir="ltr" value={e.img ?? ""} onChange={(v) => setEp(i, { img: v })} /></Field>
                          <Field label="سيرفر 1 (رابط الفيديو)" className="sm:col-span-2"><Text dir="ltr" value={e.video} onChange={(v) => setEp(i, { video: v })} placeholder="https://…/s1e1.mp4" /></Field>
                          <div className="sm:col-span-2"><Servers list={e.servers ?? []} set={(l) => setEp(i, { servers: l })} /></div>
                          <Field label="وصف الحلقة" className="sm:col-span-2"><Area rows={2} value={e.desc} onChange={(v) => setEp(i, { desc: v })} /></Field>
                        </div>
                      </details>
                    ))}
                  </div>
                  <button type="button" onClick={() => addEp(sn)} className="mt-2 text-sm font-bold text-brand">+ حلقة في الموسم {sn}</button>
                </div>
              ))}
            </Card>
          )}
          <p className="rounded-2xl bg-[#f5c84c]/10 p-4 text-sm leading-7 text-[#f8dc8c] ring-1 ring-[#f5c84c]/30">أضف فقط أعمالاً تملك حقوقها أو منشورة برخصة تسمح بعرضها. رفع أو ربط أفلام ومسلسلات محمية بدون إذن أصحابها قد يُغلق الموقع وحساب الإعلانات.</p>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 px-5 py-4">
          {err && <span className="text-sm font-bold text-[#ff7aa8]">{err}</span>}
          <Btn kind="ghost" onClick={onClose} className="mr-auto">إلغاء</Btn>
          <Btn kind="primary" disabled={!!err} onClick={save}>{isNew ? "إضافة" : "حفظ"}</Btn>
        </div>
      </div>
    </div>
  );
}

export function ContentPanel({ c }: P) {
  const { s, up } = c;
  const [edit, setEdit] = useState<Title | null>(null);
  const [q, setQ] = useState("");
  const [f, setF] = useState<"all" | "movie" | "series" | "hidden">("all");
  const list = titlesOf(s).filter((t) => (f === "all" ? true : f === "hidden" ? s.hiddenTitles.includes(t.id) : (t.kind ?? "movie") === f) && (t.title + t.en).toLowerCase().includes(q.toLowerCase()));
  const taken = new Set(titlesOf(s).map((t) => t.id));
  const save = (t: Title) => {
    up((d) => {
      const i = d.titles.findIndex((x) => x.id === t.id);
      if (i >= 0) d.titles[i] = t; else d.titles.unshift(t);
    });
    setEdit(null);
  };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Btn kind="primary" onClick={() => setEdit(blankTitle())}>+ إضافة فيلم أو مسلسل</Btn>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث…" className="min-w-0 flex-1 rounded-xl bg-white/[.06] px-4 py-2.5 ring-1 ring-white/12 outline-none focus:ring-brand" />
        <div className="flex gap-1 rounded-xl bg-white/[.05] p-1">
          {([["all", "الكل"], ["movie", "أفلام"], ["series", "مسلسلات"], ["hidden", "مخفية"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setF(k)} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${f === k ? "bg-white text-[#07101c]" : "text-white/70"}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => {
          const mine = !BUILTIN_IDS.has(t.id);
          const hidden = s.hiddenTitles.includes(t.id);
          const nS = new Set((t.episodes ?? []).map((e) => e.season ?? 1)).size;
          const nServers = 1 + (t.servers?.length ?? 0);
          return (
            <div key={t.id} className={`group overflow-hidden rounded-3xl bg-[#0f1730]/80 ring-1 ring-white/10 transition ${hidden ? "opacity-50" : "hover:ring-brand/60"}`}>
              <div className="relative aspect-video bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {img(t) && <img src={img(t)} alt="" loading="lazy" className="h-full w-full object-cover" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1730] to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-black">{t.kind === "series" ? `مسلسل · ${nS > 1 ? `${nS} مواسم · ` : ""}${t.episodes?.length ?? 0} حلقة` : "فيلم"}</span>
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-black ${mine ? "bg-brand text-[#04120f]" : "bg-white/15"}`}>{mine ? "أضفته أنت" : "مدمج"}</span>
              </div>
              <div className="p-4">
                <b className="line-clamp-1 text-lg">{t.title}</b>
                <p className="line-clamp-1 text-sm text-mut">{t.en} · {t.year}{t.kind !== "series" && ` · ${nServers} سيرفر`}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mine && <Btn kind="soft" onClick={() => setEdit(t)}>✎ تعديل</Btn>}
                  <Btn kind="soft" onClick={() => up((d) => { d.hiddenTitles = hidden ? d.hiddenTitles.filter((x) => x !== t.id) : [...d.hiddenTitles, t.id]; })}>{hidden ? "👁 إظهار" : "إخفاء"}</Btn>
                  {mine && <Btn kind="danger" onClick={() => confirm(`حذف «${t.title}» نهائياً من الموقع؟`) && up((d) => { d.titles = d.titles.filter((x) => x.id !== t.id); d.home.hero = d.home.hero.filter((x) => x !== t.id); })}>حذف</Btn>}
                  <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/title/${t.id}/`} target="_blank" rel="noopener" className="mr-auto self-center text-sm font-bold text-brand">عرض ↗</a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {!list.length && <p className="py-10 text-center text-mut">لا توجد نتائج.</p>}
      {edit && <TitleEditor t={edit} onSave={save} onClose={() => setEdit(null)} taken={taken} />}
    </div>
  );
}

/* ───────────── guide (catalogue) ───────────── */
type Row = [string, string, string, string, number, string];
export function GuidePanel({ c }: P) {
  const { s, up, meta } = c;
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [f, setF] = useState<"all" | "featured" | "hidden">("all");
  useEffect(() => { fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/data/index.json`).then((r) => r.json()).then(setRows).catch(() => {}); }, []);
  const res = useMemo(() => {
    const k = q.trim().toLowerCase();
    let r = rows;
    if (f === "featured") r = s.guide.featured.map((id) => rows.find((x) => x[0] === id)).filter((x): x is Row => !!x);
    if (f === "hidden") r = rows.filter((x) => s.guide.hidden.includes(x[0]));
    if (k) r = r.filter((x) => (x[2] + " " + x[3]).toLowerCase().includes(k) || String(x[4]) === k);
    return r.slice(0, 60);
  }, [rows, q, f, s.guide]);
  const K: Record<string, string> = { movie: "فيلم", series: "مسلسل", anime: "أنمي" };
  return (
    <div className="space-y-5">
      <Card title="دليل الأفلام والمسلسلات والأنمي" sub={`${(meta.counts.movie + meta.counts.series + meta.counts.anime).toLocaleString("ar")} عمل · المصدر: ${meta.source === "tmdb" ? "TMDB" : "ويكي بيانات"}${meta.updated ? ` · آخر تحديث ${meta.updated}` : ""}`}
        actions={<Btn kind="soft" onClick={c.refresh} disabled={!c.connected || c.busy}>⟳ تحديث الدليل الآن</Btn>}>
        <p className="text-sm leading-7 text-white/70">يتحدّث الدليل تلقائياً كل يوم. من هنا تستطيع إخفاء أي عمل من الموقع، أو تمييز أعمال لتظهر في قسم «اختيارات المحرر» في الصفحة الرئيسية.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {meta.lists.map((l) => <span key={l.k} className="rounded-full bg-white/[.06] px-3 py-1.5 text-xs font-bold ring-1 ring-white/10">{l.label} · {l.n}</span>)}
        </div>
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم العمل أو السنة…" className="min-w-0 flex-1 rounded-xl bg-white/[.06] px-4 py-2.5 ring-1 ring-white/12 outline-none focus:ring-brand" />
        <div className="flex gap-1 rounded-xl bg-white/[.05] p-1">
          {([["all", "الكل"], ["featured", `مميّزة (${s.guide.featured.length})`], ["hidden", `مخفية (${s.guide.hidden.length})`]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setF(k)} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${f === k ? "bg-white text-[#07101c]" : "text-white/70"}`}>{l}</button>
          ))}
        </div>
      </div>
      {!rows.length && <p className="py-10 text-center text-mut">جارٍ تحميل الدليل…</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {res.map(([id, kind, title, en, year, poster]) => {
          const fe = s.guide.featured.includes(id), hi = s.guide.hidden.includes(id);
          return (
            <div key={id} className={`overflow-hidden rounded-2xl bg-[#0f1730]/80 ring-1 transition ${fe ? "ring-brand" : "ring-white/10"} ${hi ? "opacity-45" : ""}`}>
              <div className="relative aspect-[2/3] bg-gradient-to-br from-brand2/30 to-[#0b1126]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {poster ? <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" /> : <span className="absolute inset-0 grid place-items-center p-3 text-center font-black">{title}</span>}
                <span className="absolute right-2 top-2 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-bold">{K[kind]}</span>
              </div>
              <div className="p-2.5">
                <b className="line-clamp-1 text-sm">{title}</b>
                <p className="line-clamp-1 text-xs text-mut">{en || "—"} · {year || "—"}</p>
                <div className="mt-2 flex gap-1.5">
                  <button onClick={() => up((d) => { d.guide.featured = fe ? d.guide.featured.filter((x) => x !== id) : [...d.guide.featured, id]; })} className={`flex-1 rounded-lg py-1.5 text-xs font-black ${fe ? "bg-brand text-[#04120f]" : "bg-white/[.07]"}`}>{fe ? "★ مميّز" : "☆ تمييز"}</button>
                  <button onClick={() => up((d) => { d.guide.hidden = hi ? d.guide.hidden.filter((x) => x !== id) : [...d.guide.hidden, id]; })} className={`flex-1 rounded-lg py-1.5 text-xs font-black ${hi ? "bg-[#ff7aa8] text-[#2a0712]" : "bg-white/[.07]"}`}>{hi ? "مخفي" : "إخفاء"}</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── ads ───────────── */
const SLOTS: [keyof Site["ads"]["slots"], string][] = [["home", "الصفحة الرئيسية"], ["watch", "فوق المشغّل"], ["watch2", "تحت المشغّل"], ["download", "صفحة التحميل"], ["related", "الأعمال ذات الصلة"], ["preroll", "الفاصل قبل المشاهدة"]];
export function AdsPanel({ c }: P) {
  const { s, up } = c;
  const A = s.ads;
  const pub = A.client.replace(/^ca-/, "");
  return (
    <div className="space-y-6">
      <Card title="Google AdSense" sub="الإعلانات لا تظهر قبل إضافة معرّف الناشر وموافقة Google على الموقع">
        <Field label="معرّف الناشر (Publisher ID)" hint="تجده في AdSense: الحساب ← معلومات الحساب. يبدأ بـ ca-pub-">
          <Text dir="ltr" value={A.client} onChange={(v) => up((d) => { d.ads.client = v.trim(); })} placeholder="ca-pub-0000000000000000" />
        </Field>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SLOTS.map(([k, l]) => (
            <Field key={k} label={`وحدة: ${l}`}><Text dir="ltr" value={A.slots[k]} onChange={(v) => up((d) => { d.ads.slots[k] = v.trim(); })} placeholder="رقم الوحدة (data-ad-slot)" /></Field>
          ))}
        </div>
        {pub && (
          <div className="mt-5 rounded-2xl bg-white/[.04] p-4 text-sm ring-1 ring-white/10">
            <b>سطر ملف ads.txt</b>
            <code dir="ltr" className="mt-2 block rounded-xl bg-black/40 p-3 text-xs">google.com, {pub}, DIRECT, f08c47fec0942fa0</code>
            <p className="mt-2 text-xs leading-6 text-mut">يجب أن يكون الملف في جذر النطاق (مثل example.com/ads.txt)، لذلك يحتاج الموقع نطاقاً خاصاً بدل رابط github.io.</p>
          </div>
        )}
      </Card>
      <Card title="أماكن وطريقة الظهور">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1"><Toggle on={A.adBreak} onChange={(v) => up((d) => { d.ads.adBreak = v; })} label="فاصل إعلاني قبل المشاهدة" hint="مرة واحدة لكل عمل في الجلسة" /></div>
            {A.adBreak && <label className="flex items-center gap-2 text-sm">المدة <Num value={A.breakSeconds} onChange={(v) => up((d) => { d.ads.breakSeconds = Math.max(3, Math.min(30, v)); })} min={3} max={30} /> ث</label>}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1"><Toggle on={A.downloadGate} onChange={(v) => up((d) => { d.ads.downloadGate = v; })} label="عدّاد وإعلان قبل التحميل" /></div>
            {A.downloadGate && <label className="flex items-center gap-2 text-sm">المدة <Num value={A.gateSeconds} onChange={(v) => up((d) => { d.ads.gateSeconds = Math.max(3, Math.min(30, v)); })} min={3} max={30} /> ث</label>}
          </div>
          <Toggle on={A.adblockWall} onChange={(v) => up((d) => { d.ads.adblockWall = v; })} label="رسالة لمستخدمي مانع الإعلانات" hint="تطلب منهم بلطف تعطيله لدعم الموقع" />
        </div>
      </Card>
      <p className="text-center text-xs leading-6 text-mut">النوافذ المنبثقة وإعلانات المراهنات وفتح إعلان عند الضغط على أي زر مخالفة لسياسات Google، وقد تؤدي لإيقاف الحساب، لذلك لا تتوفر هنا.</p>
    </div>
  );
}

/* ───────────── pages & contact ───────────── */
function Sections({ list, set }: { list: { h: string; p: string }[]; set: (l: { h: string; p: string }[]) => void }) {
  return (
    <div className="space-y-3">
      {list.map((x, i) => (
        <div key={i} className="rounded-2xl bg-white/[.03] p-3 ring-1 ring-white/8">
          <div className="mb-2 flex items-center gap-2">
            <Text value={x.h} onChange={(v) => set(list.map((y, j) => (j === i ? { ...y, h: v } : y)))} placeholder="العنوان" className="font-bold" />
            <RowTools i={i} n={list.length} move={(a, b) => set(moveItem(list, a, b))} del={() => set(list.filter((_, j) => j !== i))} />
          </div>
          <Area rows={3} value={x.p} onChange={(v) => set(list.map((y, j) => (j === i ? { ...y, p: v } : y)))} />
        </div>
      ))}
      <button type="button" onClick={() => set([...list, { h: "بند جديد", p: "" }])} className="text-sm font-bold text-brand">+ إضافة بند</button>
    </div>
  );
}
const CONTACT: [keyof Site["contact"], string, string][] = [["email", "البريد الإلكتروني", "info@example.com"], ["whatsapp", "واتساب", "+9665xxxxxxxx"], ["telegram", "تيليجرام", "https://t.me/…"], ["facebook", "فيسبوك", "https://facebook.com/…"], ["instagram", "إنستغرام", "https://instagram.com/…"], ["x", "إكس (تويتر)", "https://x.com/…"], ["tiktok", "تيك توك", "https://tiktok.com/@…"], ["youtube", "يوتيوب", "https://youtube.com/@…"]];
export function PagesPanel({ c }: P) {
  const { s, up } = c;
  const [tab, setTab] = useState<"contact" | "about" | "terms" | "privacy">("contact");
  return (
    <div className="space-y-5">
      <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-2xl bg-white/[.05] p-1.5">
        {([["contact", "التواصل"], ["about", "من نحن"], ["terms", "شروط الاستخدام"], ["privacy", "الخصوصية"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`shrink-0 flex-1 rounded-xl px-4 py-2.5 font-bold transition ${tab === k ? "bg-white text-[#07101c]" : "text-white/70"}`}>{l}</button>
        ))}
      </div>
      {tab === "contact" && (
        <Card title="وسائل التواصل" sub="تظهر في أسفل الموقع وصفحة «اتصل بنا». اترك الحقل فارغاً لإخفائه">
          <div className="grid gap-4 sm:grid-cols-2">
            {CONTACT.map(([k, l, ph]) => <Field key={k} label={l}><Text dir="ltr" value={s.contact[k]} onChange={(v) => up((d) => { d.contact[k] = v.trim(); })} placeholder={ph} /></Field>)}
          </div>
        </Card>
      )}
      {tab === "about" && <Card title="من نحن"><Area rows={8} value={s.pages.about} onChange={(v) => up((d) => { d.pages.about = v; })} /></Card>}
      {tab === "terms" && <Card title="شروط الاستخدام"><Sections list={s.pages.terms} set={(l) => up((d) => { d.pages.terms = l; })} /></Card>}
      {tab === "privacy" && <Card title="سياسة الخصوصية"><Sections list={s.pages.privacy} set={(l) => up((d) => { d.pages.privacy = l; })} /></Card>}
    </div>
  );
}

/* ───────────── publish & connect ───────────── */
export function PublishPanel({ c }: P) {
  const { connected, connect, disconnect, busy, s, up, reset, dirty } = c;
  const [tok, setTok] = useState("");
  const exportJson = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }));
    a.download = "site-settings.json"; a.click();
  };
  const importJson = (f?: File) => f && f.text().then((t) => { const d = JSON.parse(t) as Site; up((x) => Object.assign(x, d)); }).catch(() => alert("ملف غير صالح"));
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Card title={connected ? "اللوحة مربوطة بالمستودع ✓" : "ربط لوحة التحكم بالموقع"} sub={connected ? connected : "مرة واحدة فقط على كل جهاز"}>
        {connected ? (
          <div className="space-y-4">
            <p className="leading-7 text-white/75">عند الضغط على «نشر التغييرات» تُحفظ الإعدادات في المستودع، ويُعاد بناء الموقع تلقائياً خلال دقيقة تقريباً.</p>
            <div className="flex flex-wrap gap-2">
              <Btn kind="primary" onClick={c.publish} disabled={busy || !dirty}>نشر التغييرات</Btn>
              <Btn kind="soft" onClick={c.refresh} disabled={busy}>⟳ تحديث الدليل وإعادة البناء</Btn>
              <Btn kind="danger" onClick={disconnect}>فصل هذا الجهاز</Btn>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); connect(tok); }} className="space-y-4">
            <ol className="list-inside list-decimal space-y-2 text-sm leading-7 text-white/80">
              <li>افتح <a className="font-bold text-brand underline" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">إنشاء مفتاح جديد في GitHub</a>.</li>
              <li>في <b>Repository access</b> اختر <b>Only select repositories</b> ثم المستودع <code dir="ltr">{REPO.split("/")[1]}</code>.</li>
              <li>في <b>Permissions</b> اجعل <b>Contents</b> و<b>Actions</b> على <b>Read and write</b>.</li>
              <li>اضغط <b>Generate token</b>، انسخ المفتاح والصقه هنا.</li>
            </ol>
            <Text dir="ltr" type="password" value={tok} onChange={setTok} placeholder="github_pat_…" autoComplete="off" />
            <Btn kind="primary" type="submit" disabled={busy || tok.length < 20}>{busy ? "جارٍ التحقق…" : "ربط"}</Btn>
            <p className="text-xs leading-6 text-mut">المفتاح يُحفظ في هذا المتصفح فقط ولا يُرسل إلا إلى GitHub. لا تشاركه مع أحد، ويمكنك حذفه من إعدادات GitHub في أي وقت.</p>
          </form>
        )}
      </Card>
      <div className="space-y-6">
        <Card title="نسخة احتياطية">
          <div className="flex flex-wrap gap-2">
            <Btn kind="soft" onClick={exportJson}>⬇ تنزيل الإعدادات</Btn>
            <label className="inline-flex cursor-pointer items-center rounded-xl bg-white/[.07] px-4 py-2.5 text-sm font-bold hover:bg-white/[.12]">⬆ استيراد<input type="file" accept="application/json" hidden onChange={(e) => importJson(e.target.files?.[0])} /></label>
            {dirty && <Btn kind="danger" onClick={reset}>إلغاء التعديلات غير المنشورة</Btn>}
          </div>
        </Card>
        <Card title="حماية اللوحة">
          <p className="text-sm leading-7 text-white/70">أي شخص يستطيع فتح هذه الصفحة، لكن لا أحد يستطيع تغيير الموقع بدون مفتاح GitHub الخاص بك. التعديلات بدون ربط تبقى في متصفح من أجراها فقط.</p>
        </Card>
      </div>
    </div>
  );
}
