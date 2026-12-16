"use client";
import { TITLES } from "@/lib/catalog";
import Rail from "./Rail";
import { useList } from "./ListProvider";

export function ContinueRail() {
  const { progress } = useList();
  return <Rail title="تابع المشاهدة" items={TITLES.filter((t) => progress[t.id] && progress[t.id] < 96)} />;
}
export function MyListRail() {
  const { list } = useList();
  return <Rail title="قائمتي" href="/list" items={TITLES.filter((t) => list.includes(t.id))} />;
}

export function NewRail() {
  const { custom } = useList();
  return <Rail title="أُضيف حديثاً" items={custom} />;
}
