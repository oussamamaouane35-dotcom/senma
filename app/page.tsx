import Hero from "@/components/Hero";
import Rail from "@/components/Rail";
import AdSlot from "@/components/AdSlot";
import { ContinueRail, MyListRail, NewRail } from "@/components/Continue";
import { CATS, TITLES, byCat, movies, series, type Cat } from "@/lib/catalog";
import GuideRail from "@/components/GuideRail";
import { GUIDE, card, gList } from "@/lib/guide";

const ORDER = ["popular", "arab", "turkish", "anime", "series", "arabTv", "korean", "animated", "animeFilm", "top", "indian"];

export default function Home() {
  const heroes = TITLES.filter((t) => t.top);
  return (
    <main>
      <Hero items={heroes} />
      <div className="relative z-10 -mt-6 pt-2">
        <ContinueRail />
        <NewRail />
        <Rail title="شاهد مجاناً الآن" href="/top" items={heroes} ranked />
        {GUIDE.lists.popular && <GuideRail title="الأفلام الأكثر شهرة" href="/collection/popular/" items={gList("popular", 10).map(card)} ranked />}
        <Rail title="مسلسلات مجانية" href="/series" items={series()} />
        <Rail title="أفلام مجانية" href="/movies" items={[...movies()].sort((a, b) => b.year - a.year)} />
        <div className="mx-[4vw] mb-10"><AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} /></div>
        {ORDER.filter((k) => GUIDE.lists[k]).map((k, i) => (
          <GuideRail key={k} title={GUIDE.lists[k].label} href={`/collection/${k}/`} items={gList(k, i === 0 ? 30 : 20).slice(i === 0 ? 10 : 0).map(card)} />
        ))}
        <MyListRail />
        {(Object.keys(CATS) as Cat[]).map((c) => <Rail key={c} title={CATS[c].label} href={`/browse/${c}`} items={byCat(c)} />)}
      </div>
    </main>
  );
}
