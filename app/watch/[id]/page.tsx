import type { Metadata } from "next";
import WatchView from "@/components/WatchView";
import { TITLES, byCat, byId } from "@/lib/catalog";

export function generateStaticParams() { return TITLES.map((t) => ({ id: t.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const t = byId((await params).id);
  return t ? { title: `مشاهدة ${t.title}`, description: t.desc } : {};
}

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const t = byId(id);
  if (!t) return null;
  const related = byCat(t.cat).filter((x) => x.id !== t.id).concat(TITLES.filter((x) => x.cat !== t.cat && x.id !== t.id)).slice(0, 8);
  return <WatchView t={t} related={related} />;
}
