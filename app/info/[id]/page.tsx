import type { Metadata } from "next";
import { SLOT } from "@/lib/ads";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GUIDE, card, gItem, similar } from "@/lib/guide";
import { KIND_AR } from "@/lib/guide-types";
import GuideRail from "@/components/GuideRail";
import GuideCard from "@/components/GuideCard";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDE.items.length ? GUIDE.items.map((i) => ({ id: i.id })) : [{ id: "none" }];
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const i = gItem((await params).id);
  if (!i) return {};
  const t = `${KIND_AR[i.kind]} ${i.title}${i.year ? ` (${i.year})` : ""}`;
  return { title: t, description: i.overview?.slice(0, 160) ?? t, openGraph: i.poster ? { images: [i.poster] } : undefined };
}

const Chip = ({ children }: { children: React.ReactNode }) => <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold ring-1 ring-white/10">{children}</span>;
const Row = ({ k, v }: { k: string; v?: string | number | null }) => v ? <div className="flex gap-3 border-b border-line py-3 last:border-0"><dt className="w-28 shrink-0 font-bold text-mut">{k}</dt><dd className="font-semibold">{v}</dd></div> : null;

export default async function Info({ params }: { params: Promise<{ id: string }> }) {
  const i = gItem((await params).id);
  if (!i) notFound();
  const sim = similar(i);
  const years = i.year ? (i.endYear && i.endYear !== i.year ? `${i.year} – ${i.endYear}` : String(i.year)) : undefined;
  const runtime = i.runtime ? `${Math.floor(i.runtime / 60) ? `${Math.floor(i.runtime / 60)} س ` : ""}${i.runtime % 60} د` : undefined;
  const bg = i.backdrop ?? i.poster;
  return (
    <main className="pb-32">
      <section className="relative overflow-hidden pt-28">
        {bg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bg} alt="" className={`absolute inset-0 h-full w-full object-cover ${i.backdrop && i.src === "tmdb" ? "opacity-50" : "scale-110 opacity-35 blur-2xl"}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-l from-bg/80 via-transparent to-transparent" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-[5vw] pb-10 sm:flex-row sm:items-end lg:px-[4vw]">
          <div className="fade-up w-44 shrink-0 self-center sm:w-60 sm:self-auto"><GuideCard t={card(i)} fluid bare /></div>
          <div className="fade-up min-w-0 flex-1" style={{ animationDelay: "120ms" }}>
            <p className="mb-2 text-sm font-black tracking-widest text-brand">{KIND_AR[i.kind]}</p>
            <h1 className="text-4xl font-black leading-[1.25] sm:text-6xl">{i.title}</h1>
            {i.en && <p className="mt-2 text-lg font-bold text-white/60" dir="ltr">{i.en}</p>}
            {i.tagline && <p className="mt-3 text-lg font-bold text-white/85">{i.tagline}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {i.rating ? <span className="rounded-full bg-[#f5c518] px-3 py-1 text-sm font-black text-black">★ {i.rating} / 10</span> : null}
              {years && <Chip>{years}</Chip>}
              {runtime && <Chip>{runtime}</Chip>}
              {i.seasons ? <Chip>{i.seasons} مواسم</Chip> : null}
              {i.episodes ? <Chip>{i.episodes} حلقة</Chip> : null}
              {i.genres.map((g) => <span key={g} className="rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand ring-1 ring-brand/40">{g}</span>)}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-[5vw] lg:grid-cols-[1fr_340px] lg:px-[4vw]">
        <div className="min-w-0 space-y-8">
          <section className="fade-up rounded-3xl bg-surface/60 p-6 ring-1 ring-line">
            <h2 className="mb-3 text-xl font-black">القصة</h2>
            <p className="text-[17px] leading-9 text-white/85">{i.overview || "لا يتوفر وصف لهذا العمل بعد."}</p>
            {i.overviewSrc && <p className="mt-4 text-xs text-mut">النص من <a href={i.overviewSrc.url} target="_blank" rel="noopener" className="underline hover:text-brand">{i.overviewSrc.name}</a>{i.overviewSrc.license ? ` · ${i.overviewSrc.license}` : ""}</p>}
          </section>

          {i.src === "tmdb" && (
            <section className="fade-up rounded-3xl bg-surface/60 p-6 ring-1 ring-line">
              <h2 className="mb-1 text-xl font-black">أين تشاهده؟</h2>
              <p className="mb-4 text-xs text-mut">المنصات المرخّصة في منطقتك ({GUIDE.region}) · البيانات من JustWatch</p>
              {i.providers?.length ? (
                <div className="flex flex-wrap gap-3">
                  {i.providers.map((p) => (
                    <a key={p.name + p.how} href={i.providersLink} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl bg-white/5 py-2 pl-4 pr-2 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-brand">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.logo && <img src={p.logo} alt="" className="h-10 w-10 rounded-xl" />}
                      <span className="leading-tight"><b className="block text-sm">{p.name}</b><span className="text-xs text-mut">{p.how}</span></span>
                    </a>
                  ))}
                </div>
              ) : <p className="text-white/70">غير متوفر حالياً على منصة مرخّصة في منطقتك.</p>}
              <p className="mt-4 text-[11px] text-mut">Watch data provided by <a href="https://www.justwatch.com" target="_blank" rel="noopener" className="underline">JustWatch</a></p>
            </section>
          )}

          <AdSlot slot={SLOT.related} />

          {i.cast.length > 0 && (
            <section className="fade-up">
              <h2 className="mb-4 text-xl font-black">طاقم التمثيل</h2>
              <div className="flex flex-wrap gap-2">{i.cast.map((c) => <span key={c} className="rounded-2xl glass px-4 py-2 font-bold">{c}</span>)}</div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <dl className="fade-up rounded-3xl bg-surface/60 px-6 py-3 ring-1 ring-line">
            <Row k="النوع" v={KIND_AR[i.kind]} />
            <Row k={i.kind === "movie" ? "الإخراج" : "صناعة"} v={i.directors.join("، ")} />
            <Row k="الدولة" v={i.countries.join("، ")} />
            <Row k="اللغة" v={i.lang} />
            <Row k="سنة العرض" v={years} />
            <Row k="المدة" v={runtime} />
          </dl>
          {i.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {i.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener" className="rounded-full glass px-4 py-2 text-sm font-bold transition hover:bg-white/15">{l.name} ↗</a>)}
            </div>
          )}
          {i.imageCredit && (
            <p className="text-xs leading-6 text-mut">الصورة: <a href={i.imageCredit.url} target="_blank" rel="noopener" className="underline hover:text-brand">{i.imageCredit.author || "ويكيميديا كومنز"}</a>{i.imageCredit.license ? ` · ${i.imageCredit.license}` : ""}</p>
          )}
          <p className="text-xs leading-6 text-mut">سينما برو دليل معلومات: لا نستضيف هذا العمل ولا نوفّر مشاهدته أو تحميله. <Link href="/about/" className="underline hover:text-brand">المصادر</Link></p>
        </aside>
      </div>

      <div className="mt-12"><GuideRail title="أعمال مشابهة" items={sim.map(card)} /></div>
    </main>
  );
}
