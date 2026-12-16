import type { Metadata } from "next";
import TitleView from "@/components/TitleView";
import CustomTitle from "@/components/CustomTitle";
import { TITLES, byCat, byId } from "@/lib/catalog";

export function generateStaticParams() { return TITLES.map((t) => ({ id: t.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const t = byId((await params).id);
  return t ? { title: `${t.title} (${t.en})`, description: t.desc } : {};
}

export default async function TitlePage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const t = byId(id);
  if (!t) return <CustomTitle id={decodeURIComponent(id)} />;
  const related = byCat(t.cat).filter((x) => x.id !== t.id).concat(TITLES.filter((x) => x.cat !== t.cat && x.id !== t.id)).slice(0, 8);
  return <TitleView t={t} related={related} />;
}
