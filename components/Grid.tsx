"use client";
import type { Title } from "@/lib/catalog";
import PosterCard from "./PosterCard";

export default function Grid({ items, empty = "" }: { items: Title[]; empty?: string }) {
  if (!items.length) return <p className="px-[4vw] py-16 text-center text-lg text-mut">{empty}</p>;
  return <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-[4vw] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">{items.map((t) => <PosterCard key={t.id} t={t} fluid />)}</div>;
}
