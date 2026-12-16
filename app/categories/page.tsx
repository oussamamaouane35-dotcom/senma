import Icon, { type IconName } from "@/components/Icon";
import type { Metadata } from "next";
import Link from "next/link";
import Art from "@/components/Art";
import { CATS, byCat, movies, series, type Cat } from "@/lib/catalog";
import { poster } from "@/lib/links";
import { GUIDE, gList } from "@/lib/guide";

export const metadata: Metadata = { title: "التصنيفات" };
const HUES: Record<Cat, number> = { animation: 150, scifi: 255, nature: 195, shorts: 335 };
const ICON: Record<Cat, IconName> = { animation: "film", scifi: "rocket", nature: "leaf", shorts: "bolt" };

export default function Categories() {
  return (
    <main className="min-h-screen px-[5vw] pb-32 pt-28 lg:px-[4vw]">
      <h1 className="mb-2 text-4xl font-black sm:text-6xl"><span className="grad-text">التصنيفات</span></h1>
      <p className="mb-10 text-lg text-mut">اختر عالمك المفضل وابدأ المشاهدة.</p>
      <div className="mb-10 grid gap-5 sm:grid-cols-2">
        {[{ href: "/movies", label: "الأفلام", n: movies().length, unit: "فيلم", img: "sprite-fright", hue: 150 }, { href: "/series", label: "المسلسلات", n: series().length, unit: "مسلسل", img: "caminandes", hue: 330 }].map((x, i) => (
          <Link key={x.href} href={x.href} style={{ animationDelay: `${i * 90}ms` }} className="fade-up group relative block h-56 overflow-hidden rounded-3xl ring-2 ring-white/15 transition duration-500 hover:-translate-y-1 hover:ring-brand sm:h-72">
            <Art hue={x.hue} still />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster(x.img)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <h2 className="text-4xl font-black sm:text-5xl">{x.label}</h2>
              <span className="mt-3 inline-block rounded-full bg-brand px-5 py-1.5 font-black text-[#04120f]">{x.n} {x.unit} ‹</span>
            </div>
          </Link>
        ))}
      </div>
      {Object.keys(GUIDE.lists).length > 0 && (
        <>
          <h2 className="mb-5 text-2xl font-black">مجموعات الدليل</h2>
          <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Object.entries(GUIDE.lists).map(([k, l], i) => {
              const pics = gList(k, 12).filter((x) => x.poster).slice(0, 3);
              return (
                <Link key={k} href={`/collection/${k}/`} style={{ animationDelay: `${i * 50}ms` }} className="fade-up group relative block h-40 overflow-hidden rounded-3xl bg-surface ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-brand sm:h-48">
                  <div className="absolute inset-0 flex">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {pics.map((x) => <img key={x.id} src={x.poster} alt="" loading="lazy" className="h-full min-w-0 flex-1 object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-90" />)}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="text-xl font-black sm:text-2xl">{l.label}</h3>
                    <span className="text-sm font-bold text-brand">{l.ids.length} عمل ‹</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
      <h2 className="mb-5 text-2xl font-black">مجاناً حسب النوع</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {(Object.keys(CATS) as Cat[]).map((c, i) => (
          <Link key={c} href={`/browse/${c}`} style={{ animationDelay: `${i * 90}ms` }}
            className="fade-up group relative block h-48 overflow-hidden rounded-3xl ring-1 ring-white/15 transition duration-500 hover:-translate-y-1 hover:ring-brand/70 sm:h-60">
            <div className="absolute inset-0 transition duration-700 group-hover:scale-110"><Art hue={HUES[c]} big letter={CATS[c].label[0]} /></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur transition group-hover:scale-110 group-hover:rotate-6"><Icon n={ICON[c]} size={26} /></span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h2 className="text-3xl font-black sm:text-4xl">{CATS[c].label}</h2>
              <p className="mt-1 text-white/80">{CATS[c].blurb}</p>
              <span className="mt-3 inline-block rounded-full glass px-4 py-1 text-sm font-bold">{byCat(c).length} أعمال ‹</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
