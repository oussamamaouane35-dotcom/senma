import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WatchView from "@/components/WatchView";
import { TITLES, byId, episodeTitle, series } from "@/lib/catalog";

export function generateStaticParams() {
  return series().flatMap((t) => (t.episodes ?? []).map((e) => ({ id: t.id, n: String(e.n) })));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string; n: string }> }): Promise<Metadata> {
  const { id, n } = await params;
  const t = byId(id); const e = t && episodeTitle(t, Number(n));
  return e ? { title: `مشاهدة ${e.title}`, description: e.desc } : {};
}

export default async function EpisodePage({ params }: { params: Promise<{ id: string; n: string }> }) {
  const { id, n } = await params;
  const t = byId(id);
  const e = t && episodeTitle(t, Number(n));
  if (!t || !e) notFound();
  return <WatchView t={e} series={t} ep={Number(n)} related={TITLES.filter((x) => x.id !== t.id).slice(0, 8)} />;
}
