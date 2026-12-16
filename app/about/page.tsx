import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { Box } from "@/components/PageShell";
import { GUIDE } from "@/lib/guide";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "من نحن" };
const A = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener" className="font-bold text-brand underline">{children}</a>;

export default function About() {
  const tmdb = GUIDE.source === "tmdb";
  return (
    <PageShell eyebrow="ABOUT" title={`من نحن`}>
      <Box title={SITE.brand.name}><p className="whitespace-pre-line">{SITE.pages.about}</p></Box>
      <Box title="مصادر البيانات والتراخيص">
        {tmdb ? (
          <>
            <p dir="ltr" className="font-bold">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
            <p>العناوين والقصص والصور والتقييمات من <A href="https://www.themoviedb.org">TMDB</A>، وبيانات «أين تشاهده» من <A href="https://www.justwatch.com">JustWatch</A>.</p>
          </>
        ) : (
          <p>بيانات الأعمال من <A href="https://www.wikidata.org">ويكي بيانات</A> (CC0) عبر <A href="https://qlever.dev">QLever</A>، وملخصات القصص من <A href="https://ar.wikipedia.org">ويكيبيديا</A> (CC BY-SA 4.0)، والصور من <A href="https://commons.wikimedia.org">ويكيميديا كومنز</A>. مصدر كل نص وصورة مذكور على صفحة العمل.</p>
        )}
        <p className="mt-2">الأفلام المتاحة للمشاهدة والتحميل منشورة برخص تسمح بذلك، مثل أفلام Blender المفتوحة (CC BY)، والترخيص مذكور على صفحة كل عمل.</p>
        {GUIDE.updated && <p className="mt-2 text-sm text-mut">آخر تحديث للدليل: {GUIDE.updated}</p>}
      </Box>
      <Link href="/contact/" className="inline-block rounded-full bg-gradient-to-l from-brand to-brand2 px-7 py-3 font-black text-[#04120f]">تواصل معنا ‹</Link>
    </PageShell>
  );
}
