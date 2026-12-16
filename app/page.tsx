import Hero from "@/components/Hero";
import Rail from "@/components/Rail";
import AdSlot from "@/components/AdSlot";
import { ContinueRail, MyListRail, NewRail } from "@/components/Continue";
import { CATS, TITLES, byCat, movies, series, type Cat } from "@/lib/catalog";

export default function Home() {
  const heroes = TITLES.filter((t) => t.top);
  return (
    <main>
      <Hero items={heroes} />
      <div className="relative z-10 -mt-6 pt-2">
        <ContinueRail />
        <NewRail />
        <Rail title="الأكثر مشاهدة هذا الأسبوع" href="/top" items={heroes} ranked />
        <Rail title="المسلسلات" href="/series" items={series()} />
        <Rail title="أحدث الأفلام" href="/movies" items={[...movies()].sort((a, b) => b.year - a.year)} />
        <div className="mx-[4vw] mb-10"><AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} /></div>
        <MyListRail />
        {(Object.keys(CATS) as Cat[]).map((c) => <Rail key={c} title={CATS[c].label} href={`/browse/${c}`} items={byCat(c)} />)}
      </div>
    </main>
  );
}
