import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDE, card, gList } from "@/lib/guide";
import GuideLibrary from "@/components/GuideLibrary";
import { KIND_AR } from "@/lib/guide-types";

export const dynamicParams = false;
export function generateStaticParams() {
  const keys = Object.keys(GUIDE.lists);
  return (keys.length ? keys : ["none"]).map((key) => ({ key }));
}
export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const l = GUIDE.lists[(await params).key];
  return l ? { title: l.label, description: `${l.label}: قائمة مختارة مع القصة والطاقم والتصنيف.` } : {};
}

export default async function Collection({ params }: { params: Promise<{ key: string }> }) {
  const key = (await params).key;
  const l = GUIDE.lists[key];
  if (!l) notFound();
  const items = gList(key, 1000).map(card);
  return (
    <main className="pb-32 pt-28">
      <div className="mx-[4vw] mb-6 rounded-3xl bg-surface/60 p-6 ring-1 ring-line">
        <p className="text-[11px] font-black tracking-[0.35em] text-white/45">COLLECTION</p>
        <h1 className="text-3xl font-black sm:text-5xl"><span className="grad-text">{l.label}</span></h1>
      </div>
      <GuideLibrary items={items} unit={KIND_AR[l.kind]} />
    </main>
  );
}
