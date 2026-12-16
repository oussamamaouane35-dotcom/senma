import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Grid from "@/components/Grid";
import { CATS, byCat, type Cat } from "@/lib/catalog";

export function generateStaticParams() { return Object.keys(CATS).map((cat) => ({ cat })); }

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params;
  return { title: CATS[cat as Cat]?.label ?? "تصنيف" };
}

export default async function Browse({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const c = CATS[cat as Cat];
  if (!c) notFound();
  return (
    <main className="pb-32 pt-28">
      <div className="mb-10 px-[4vw]">
        <h1 className="text-4xl font-black sm:text-5xl"><span className="grad-text">{c.label}</span></h1>
        <p className="mt-2 text-mut">{c.blurb}</p>
      </div>
      <Grid items={byCat(cat as Cat)} empty="لا توجد أعمال" />
    </main>
  );
}
