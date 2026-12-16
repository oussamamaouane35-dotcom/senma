import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import Rail from "@/components/Rail";
import { series } from "@/lib/catalog";

export const metadata: Metadata = { title: "المسلسلات", description: "دليل المسلسلات: عالمية وعربية وتركية وكورية، مع القصة والمواسم والطاقم." };

export default function Page() {
  return (
    <SectionPage kind="series" title="المسلسلات" icon="tv" blurb="مسلسلات عالمية وعربية وتركية وكورية، ومسلسلات مجانية تشاهدها هنا.">
      <Rail title="شاهد مجاناً على سينما برو" items={series()} />
    </SectionPage>
  );
}
