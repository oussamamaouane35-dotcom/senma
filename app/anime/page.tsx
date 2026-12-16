import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";

export const metadata: Metadata = { title: "الأنمي", description: "دليل الأنمي: مسلسلات وأفلام الأنمي الأشهر مع القصة والمواسم والطاقم." };

export default function Page() {
  return <SectionPage kind="anime" title="الأنمي" icon="anime" blurb="أشهر مسلسلات وأفلام الأنمي اليابانية." />;
}
