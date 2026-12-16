"use client";
import { TITLES } from "@/lib/catalog";
import Rail from "./Rail";
import { useList } from "./ListProvider";

export function ContinueRail() {
  const { progress } = useList();
  return <Rail title="تابع المشاهدة" wide items={TITLES.filter((t) => [t.id, ...(t.episodes ?? []).map((e) => `${t.id}-e${e.n}`)].some((k) => progress[k] && progress[k] < 96))} />;
}
export function MyListRail() {
  const { list } = useList();
  return <Rail title="قائمتي" href="/list" items={TITLES.filter((t) => list.includes(t.id))} />;
}

export function NewRail() {
  const { custom } = useList();
  return <Rail title="أُضيف حديثاً" items={custom} />;
}
