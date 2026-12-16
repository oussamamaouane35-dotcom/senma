import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Rail from "@/components/Rail";
import AdSlot from "@/components/AdSlot";
import SectionChips from "@/components/SectionChips";
import { ContinueRail, MyListRail, NewRail } from "@/components/Continue";
import { CATS, TITLES, byCat, byId, movies, series, type Cat, type Title } from "@/lib/catalog";
import GuideRail from "@/components/GuideRail";
import { GUIDE, card, gItem, gList } from "@/lib/guide";
import { SITE } from "@/lib/site";
import { SLOT } from "@/lib/ads";

export const metadata: Metadata = { title: "الرئيسية" };

export default function Home() {
  const picked = SITE.home.hero.map((id) => byId(id)).filter((t): t is Title => !!t);
  const heroes = picked.length ? picked : TITLES.filter((t) => t.top);
  const featured = SITE.guide.featured.map(gItem).filter((x) => !!x).map((x) => card(x!));
  let firstGuide = true;

  const render = (id: string, title?: string) => {
    if (id === "continue") return <ContinueRail key={id} />;
    if (id === "new") return <NewRail key={id} />;
    if (id === "mylist") return <MyListRail key={id} />;
    if (id === "featured") return featured.length ? <GuideRail key={id} title={title || "اختيارات سينما برو"} items={featured} /> : null;
    if (id === "free-top") return <Rail key={id} title={title || "شاهد مجاناً الآن"} href="/top" items={heroes} ranked />;
    if (id === "guide-top10") return GUIDE.lists.popular ? <GuideRail key={id} title={title || "الأفلام الأكثر شهرة"} href="/collection/popular/" items={gList("popular", 10).map(card)} ranked /> : null;
    if (id === "free-series") return <Rail key={id} title={title || "مسلسلات مجانية"} href="/series" items={series()} />;
    if (id === "free-movies") return <Rail key={id} title={title || "أفلام مجانية"} href="/movies" items={[...movies()].sort((a, b) => b.year - a.year)} />;
    if (id === "ad") return <div key={id} className="mx-[4vw] mb-10"><AdSlot slot={SLOT.home} /></div>;
    if (id === "cats") return (Object.keys(CATS) as Cat[]).map((c) => <Rail key={c} title={CATS[c].label} href={`/browse/${c}`} items={byCat(c)} />);
    if (id.startsWith("guide:")) {
      const k = id.slice(6), l = GUIDE.lists[k];
      if (!l) return null;
      // the most-popular list already fed the top-10 rail: skip those 10 once
      const skip = k === "popular" && firstGuide ? 10 : 0;
      firstGuide = false;
      return <GuideRail key={id} title={title || l.label} href={`/collection/${k}/`} items={gList(k, 20 + skip).slice(skip).map(card)} />;
    }
    return null;
  };

  return (
    <main>
      <Hero items={heroes} />
      <div className="relative z-10 pt-3 lg:-mt-6 lg:pt-2">
        <SectionChips />
        {SITE.home.sections.filter((s) => s.on).map((s) => render(s.id, s.title))}
      </div>
    </main>
  );
}
