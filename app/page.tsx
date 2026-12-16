import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Reveal from "@/components/Reveal";
import GuideRail from "@/components/GuideRail";
import Social from "@/components/Social";
import { TITLES, byId, type Title } from "@/lib/catalog";
import { GUIDE, card, gList, gKind } from "@/lib/guide";
import { SITE } from "@/lib/site";
import { thumb } from "@/lib/links";

/** landing ("الواجهة"): what the site is, before you step into /home */

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  free: <path d="M12 3v18M17 7.5c0-1.900-2.200-3-5-3s-5 1.300-5 3.300c0 4.700 10 2.600 10 7.400 0 2-2.300 3.300-5 3.300s-5-1.200-5-3" />,
  hd: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="M7.5 9.5v5M11 9.5v5M7.5 12H11M13.5 14.5v-5h1.5a2.5 2.5 0 0 1 0 5Z" /></>,
  download: <><path d="M12 3.5v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1" /></>,
  devices: <><rect x="2.5" y="4" width="14" height="10" rx="1.5" /><path d="M6 18h7M9.5 14v4" /><rect x="17.5" y="9" width="4" height="10" rx="1" /></>,
  profiles: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-3.500 3.200-5.500 6.500-5.500s6 2 6.500 5.500" /><circle cx="17.5" cy="9" r="2.5" /><path d="M16.500 14.300c2.800-.2 4.600 1.600 5 4.700" /></>,
  daily: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" /></>,
  kids: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 14.5a4.500 4.500 0 0 0 7 0M9 10h.01M15 10h.01" /></>,
  noads: <><circle cx="12" cy="12" r="8.5" /><path d="m6 6 12 12" /></>,
};

const BLURB: Record<string, string> = {
  popular: "أشهر الأفلام العالمية التي يتحدث عنها الجميع، بقصصها وأبطالها.",
  arab: "روائع السينما العربية من الكلاسيكيات الخالدة إلى أحدث الإنتاجات.",
  animated: "أفلام رسوم متحركة تجمع العائلة كلها حول الشاشة.",
  indian: "أفلام هندية مليئة بالأكشن والدراما والاستعراض.",
  animeFilm: "أفلام أنمي يابانية بجمال بصري وقصص لا تُنسى.",
  series: "مسلسلات عالمية حطّمت الأرقام وأسرت الملايين.",
  arabTv: "مسلسلات عربية بالدراما والكوميديا والتشويق.",
  turkish: "مسلسلات تركية بقصص الحب والعائلة والتشويق.",
  korean: "دراما كورية رومانسية ومشوّقة من أفضل الإنتاجات.",
  anime: "أشهر مسلسلات الأنمي من المغامرات إلى الخيال.",
};

const FAN_IDS = ["tears-of-steel", "cosmos-laundromat", "caminandes", "sintel", "sprite-fright", "big-buck-bunny", "elephants-dream"];

export default function Landing() {
  const L = SITE.landing;
  const heroT = byId(SITE.home.hero[0]) ?? TITLES[0];
  const fan = FAN_IDS.map((id) => byId(id)).filter((t): t is Title => !!t && !!t.local);
  const lists = Object.entries(GUIDE.lists).filter(([, l]) => l.ids.length);
  const stats = [
    { n: gKind("movie").length, l: "فيلم" }, { n: gKind("series").length, l: "مسلسل" },
    { n: gKind("anime").length, l: "أنمي" }, { n: TITLES.length, l: "عمل مجاني للمشاهدة والتحميل" },
  ].filter((s) => s.n);

  return (
    <main className="overflow-hidden">
      {/* hero */}
      <section className="relative grid min-h-[100svh] place-items-center px-[5vw] pb-16 pt-28 text-center">
        <div className="absolute inset-0"><Backdrop t={heroT} /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/40" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,color-mix(in_srgb,var(--brand2)_35%,transparent),transparent)]" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="fade-up mb-6 inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-bold"><i className="pulse h-2.5 w-2.5 rounded-full bg-brand" />{SITE.brand.slogan}</span>
          <h1 className="fade-up text-[2.4rem] font-black leading-[1.3] drop-shadow-[0_6px_30px_rgba(0,0,0,.8)] sm:text-6xl lg:text-7xl" style={{ animationDelay: "120ms" }}>
            {L.title.split(/(…|\.\.\.)/)[0]}<span className="grad-text">{L.title.includes("…") ? "…" + L.title.split("…").slice(1).join("…") : ""}</span>
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/90 sm:text-xl" style={{ animationDelay: "240ms" }}>{L.subtitle}</p>
          <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "360ms" }}>
            <Link href="/profiles/" className="sheen flex items-center gap-3 rounded-full bg-gradient-to-l from-brand to-brand2 px-9 py-4 text-lg font-black text-[#04120f] shadow-[0_14px_50px_-10px_var(--brand)] transition hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.7L10 4.3a1 1 0 0 0-1.5.9Z" /></svg>{L.cta}
            </Link>
            <Link href="/home/" className="rounded-full glass px-8 py-4 text-lg font-bold transition hover:bg-white/15">{L.cta2}</Link>
          </div>
        </div>
        <a href="#features" aria-label="المزيد" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
        </a>
      </section>

      {/* features */}
      <section id="features" className="relative z-10 mx-auto -mt-10 max-w-6xl px-[5vw]">
        <div className="grid grid-cols-2 gap-3 rounded-[2rem] bg-surface/70 p-4 ring-1 ring-white/10 backdrop-blur-xl sm:grid-cols-3 lg:grid-cols-6">
          {L.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 70}>
              <div className="group flex flex-col items-center gap-2 rounded-2xl p-4 text-center transition hover:bg-white/5">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand/25 to-brand2/20 text-brand ring-1 ring-brand/30 transition group-hover:-translate-y-1 group-hover:scale-110">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{FEATURE_ICONS[f.icon] ?? FEATURE_ICONS.hd}</svg>
                </span>
                <b className="text-[15px]">{f.title}</b>
                <span className="text-xs text-mut">{f.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* collections */}
      {lists.length > 0 && (
        <section className="mx-auto mt-24 max-w-6xl px-[5vw]">
          <Reveal><h2 className="mb-2 text-center text-3xl font-black sm:text-5xl">اختر <span className="grad-text">عالمك</span></h2>
            <p className="mb-10 text-center text-lg text-mut">أقسام لكل ذوق، من هوليوود إلى إسطنبول وسيول وطوكيو.</p></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lists.map(([k, l], i) => {
              const pics = gList(k, 20).filter((x) => x.poster).slice(0, 3);
              return (
                <Reveal key={k} delay={(i % 4) * 70}>
                  <Link href={`/collection/${k}/`} className="group relative flex h-full min-h-44 flex-col justify-end overflow-hidden rounded-3xl bg-surface p-5 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1.5 hover:ring-brand">
                    <div className="absolute inset-0 flex opacity-35 transition duration-700 group-hover:scale-110 group-hover:opacity-60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {pics.map((x) => <img key={x.id} src={x.poster} alt="" loading="lazy" className="h-full min-w-0 flex-1 object-cover" />)}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1126] via-[#0b1126]/85 to-[#0b1126]/30" />
                    <div className="relative">
                      <h3 className="text-xl font-black transition group-hover:text-brand">{l.label}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-white/70">{BLURB[k] ?? `${l.ids.length} عمل`}</p>
                      <span className="mt-3 inline-block text-xs font-black text-brand">{l.ids.length} عمل ‹</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* popular rail */}
      {GUIDE.lists.popular && (
        <section className="mt-24">
          <GuideRail title="الأقوى عالمياً" href="/collection/popular/" items={gList("popular", 16).map(card)} ranked />
        </section>
      )}

      {/* poster fan */}
      <section className="relative mt-16 px-[5vw] py-16">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,color-mix(in_srgb,var(--brand2)_30%,transparent),transparent)]" />
        <Reveal><h2 className="relative mb-3 text-center text-3xl font-black sm:text-5xl">{L.fanTitle}</h2>
          <p className="relative mx-auto mb-6 max-w-2xl text-center text-lg leading-8 text-mut">{L.fanText}</p></Reveal>
        <div className="fan relative">
          {fan.map((t, k) => {
            const i = k - Math.floor(fan.length / 2), d = Math.abs(i);
            return (
              <Link key={t.id} href={`/title/${t.id}/`} className="fan-card group" data-far={d >= 3 ? "" : undefined} style={{ "--i": i, "--d": d } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(t.id)} alt={t.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                  <p className="text-[10px] font-black tracking-[0.3em] text-white/70">{SITE.brand.latin}</p>
                  <h3 className="text-2xl font-black leading-tight drop-shadow-[0_3px_12px_rgba(0,0,0,.9)] sm:text-3xl">{t.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>
        {stats.length > 0 && (
          <div className="relative mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 80}>
                <div className="rounded-3xl bg-surface/70 p-5 text-center ring-1 ring-white/10">
                  <b className="grad-text block text-4xl font-black">{s.n.toLocaleString("ar")}+</b>
                  <span className="text-sm font-bold text-mut">{s.l}</span>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* faq */}
      {L.faq.length > 0 && (
        <section className="mx-auto mt-16 max-w-3xl px-[5vw]">
          <Reveal><h2 className="mb-2 text-center text-3xl font-black sm:text-5xl">الأسئلة <span className="grad-text">الشائعة</span></h2>
            <p className="mb-10 text-center text-lg text-mut">لديك سؤال؟ ستجد الإجابة هنا.</p></Reveal>
          <div className="space-y-3">
            {L.faq.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <details className="faq group rounded-2xl bg-surface/70 ring-1 ring-white/10 transition">
                  <summary className="flex items-center gap-4 px-5 py-4 text-lg font-black">
                    <span className="faq-plus grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-xl transition duration-300">+</span>{f.q}
                  </summary>
                  <p className="px-5 pb-5 pr-[4.25rem] leading-8 text-white/80">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* final call */}
      <section className="mx-auto mt-24 max-w-5xl px-[5vw]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-l from-brand/25 via-brand2/25 to-[color-mix(in_srgb,var(--pink)_25%,transparent)] p-10 text-center ring-1 ring-white/15 sm:p-14">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
            <h2 className="relative text-3xl font-black sm:text-5xl">جاهز للمشاهدة؟</h2>
            <p className="relative mt-3 text-lg text-white/85">أنشئ ملفك في ثوانٍ وابدأ قائمتك الخاصة. مجاناً وبدون تسجيل.</p>
            <Link href="/profiles/" className="sheen relative mt-7 inline-flex items-center gap-3 rounded-full bg-white px-10 py-4 text-lg font-black text-[#07101c] transition hover:scale-105">{L.cta} ‹</Link>
            <Social className="relative mt-8 justify-center" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
