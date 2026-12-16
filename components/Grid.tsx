"use client";
import type { Title } from "@/lib/catalog";
import Card from "./Card";

export default function Grid({ items, empty }: { items: Title[]; empty: string }) {
  if (!items.length) return <p className="px-[4vw] py-16 text-center text-lg text-mut">{empty}</p>;
  return <div className="grid grid-cols-1 gap-x-5 gap-y-8 px-[4vw] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map((t) => <Card key={t.id} t={t} wide={false} />)}</div>;
}
