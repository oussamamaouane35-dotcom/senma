import type { Metadata } from "next";
import Grid from "@/components/Grid";
import { TITLES } from "@/lib/catalog";

export const metadata: Metadata = { title: "الأكثر مشاهدة" };
export default function Top() {
  return (
    <main className="min-h-screen pb-32 pt-28">
      <div className="mb-10 px-[5vw] lg:px-[4vw]">
        <h1 className="text-4xl font-black sm:text-6xl"><span className="grad-text">الأكثر مشاهدة</span></h1>
        <p className="mt-2 text-lg text-mut">أعمال يتابعها الجميع هذا الأسبوع.</p>
      </div>
      <Grid items={[...TITLES].sort((a, b) => Number(!!b.top) - Number(!!a.top))} empty="لا توجد أعمال" />
    </main>
  );
}
