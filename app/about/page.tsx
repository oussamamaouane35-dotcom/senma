import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE } from "@/lib/guide";

export const metadata: Metadata = { title: "المصادر والتراخيص", description: "من أين تأتي بيانات سينما برو وصورها، وتراخيص الأفلام المجانية." };

const Box = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="rounded-3xl bg-surface/60 p-6 leading-8 text-white/85 ring-1 ring-line"><h2 className="mb-2 text-xl font-black text-white">{title}</h2>{children}</section>
);
const A = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener" className="font-bold text-brand underline">{children}</a>;

export default function About() {
  const tmdb = GUIDE.source === "tmdb";
  return (
    <main className="mx-auto max-w-3xl space-y-5 px-[5vw] pb-32 pt-28">
      <h1 className="text-4xl font-black sm:text-5xl"><span className="grad-text">المصادر والتراخيص</span></h1>
      <p className="text-lg text-mut">سينما برو دليل معلومات عن الأفلام والمسلسلات والأنمي، ومكتبة صغيرة لأعمال مفتوحة الترخيص. لا نستضيف أعمالاً محمية بحقوق النشر ولا نوفّر روابط لها.</p>
      {tmdb ? (
        <Box title="بيانات الدليل: TMDB">
          <p dir="ltr" className="font-bold">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          <p>العناوين والقصص والصور والتقييمات من <A href="https://www.themoviedb.org">The Movie Database (TMDB)</A>. بيانات «أين تشاهده» من <A href="https://www.justwatch.com">JustWatch</A>.</p>
        </Box>
      ) : (
        <Box title="بيانات الدليل: ويكي بيانات وويكيبيديا">
          <p>العناوين والسنوات والتصنيفات والطاقم من <A href="https://www.wikidata.org">ويكي بيانات</A> (رخصة CC0)، عبر خدمة <A href="https://qlever.dev">QLever</A>. ملخصات القصص من <A href="https://ar.wikipedia.org">ويكيبيديا</A> برخصة CC BY-SA 4.0، ورابط كل ملخص على صفحة العمل.</p>
          <p className="mt-2">الصور من <A href="https://commons.wikimedia.org">ويكيميديا كومنز</A>، واسم صاحب كل صورة ورخصتها مذكوران على صفحة العمل.</p>
        </Box>
      )}
      <Box title="الأفلام المجانية">
        <p>الأفلام والمسلسلات التي تُشاهد وتُحمّل على سينما برو من إنتاج Blender Foundation و Blender Studio، برخص Creative Commons (CC BY)، والمقاطع القصيرة برخص مفتوحة. المصدر مذكور على صفحة كل عمل.</p>
      </Box>
      {GUIDE.updated && <p className="text-sm text-mut">آخر تحديث للدليل: {GUIDE.updated}</p>}
      <Link href="/" className="inline-block rounded-full bg-brand px-6 py-2.5 font-black text-[#04120f]">العودة للرئيسية</Link>
    </main>
  );
}
