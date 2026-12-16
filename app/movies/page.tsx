import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import Rail from "@/components/Rail";
import { movies } from "@/lib/catalog";

export const metadata: Metadata = { title: "الأفلام", description: "دليل الأفلام: الأشهر والعربية والرسوم المتحركة، مع القصة والطاقم، وأفلام مفتوحة الترخيص تشاهدها مجاناً." };

export default function Page() {
  return (
    <SectionPage kind="movie" title="الأفلام" icon="film" blurb="آلاف الأفلام بقصصها وطاقمها، وأفلام مجانية تشاهدها وتحمّلها هنا.">
      <Rail title="شاهد مجاناً على سينما برو" items={movies()} />
    </SectionPage>
  );
}
