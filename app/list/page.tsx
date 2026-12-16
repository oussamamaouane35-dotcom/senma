"use client";
import Grid from "@/components/Grid";
import { useList } from "@/components/ListProvider";
import { TITLES } from "@/lib/catalog";

export default function MyList() {
  const { list } = useList();
  return (
    <main className="min-h-[70vh] pb-32 pt-28">
      <h1 className="mb-10 px-[4vw] text-4xl font-black"><span className="grad-text">قائمتي</span></h1>
      <Grid items={TITLES.filter((t) => list.includes(t.id))} empty="قائمتك فارغة. اضغط + على أي عمل لحفظه هنا." />
    </main>
  );
}
