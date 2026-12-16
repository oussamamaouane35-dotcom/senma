import type { Metadata } from "next";
import Library from "@/components/Library";

export const metadata: Metadata = { title: "الأفلام", description: "أفلام كاملة مفتوحة الترخيص بجودة عالية، للمشاهدة والتحميل." };

export default function Page() {
  return (
    <main className="pb-32 pt-28">
      <div className="mx-[4vw] mb-6 flex items-center gap-4 rounded-3xl bg-surface/60 p-5 ring-1 ring-line">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand2 text-2xl">🎬</span>
        <div>
          <p className="text-[11px] font-black tracking-[0.35em] text-white/45">DISCOVER</p>
          <h1 className="text-3xl font-black sm:text-4xl"><span className="grad-text">الأفلام</span></h1>
        </div>
      </div>
      <p className="mx-[4vw] mb-6 rounded-2xl bg-surface/40 px-5 py-4 text-white/80 ring-1 ring-line">أفلام كاملة مفتوحة الترخيص بجودة عالية، للمشاهدة والتحميل.</p>
      <Library kind="movie" />
    </main>
  );
}
