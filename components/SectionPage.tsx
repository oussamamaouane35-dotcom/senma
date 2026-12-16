import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import type { GKind } from "@/lib/guide-types";
import { KIND_AR } from "@/lib/guide-types";
import { card, gKind, listsOf } from "@/lib/guide";
import GuideLibrary from "./GuideLibrary";

/** a films / series / anime page: header, collection chips, free section (children), full filterable guide */
export default function SectionPage({ kind, title, icon, blurb, children }: { kind: GKind; title: string; icon: IconName; blurb: string; children?: React.ReactNode }) {
  const items = gKind(kind).map(card);
  const lists = listsOf(kind);
  return (
    <main className="pb-32 pt-28">
      <div className="mx-[4vw] mb-6 flex items-center gap-4 rounded-3xl bg-surface/60 p-5 ring-1 ring-line">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand2 text-[#04120f]"><Icon n={icon} size={28} /></span>
        <div>
          <p className="text-[11px] font-black tracking-[0.35em] text-white/45">DISCOVER</p>
          <h1 className="text-3xl font-black sm:text-4xl"><span className="grad-text">{title}</span></h1>
          <p className="mt-1 text-sm text-white/70">{blurb}</p>
        </div>
      </div>
      {lists.length > 1 && (
        <div className="no-scrollbar mx-[4vw] mb-8 flex gap-2 overflow-x-auto pb-1">
          {lists.map(([k, l]) => <Link key={k} href={`/collection/${k}/`} className="shrink-0 rounded-full glass px-5 py-2.5 font-bold transition hover:bg-brand hover:text-[#04120f]">{l.label} <span className="text-xs opacity-60">{l.ids.length}</span></Link>)}
        </div>
      )}
      {children}
      {items.length > 0 && (
        <>
          <h2 className="mx-[4vw] mb-4 flex items-center gap-3 text-xl font-black sm:text-2xl"><i className="h-6 w-1.5 rounded bg-gradient-to-b from-brand to-brand2" />دليل {title}</h2>
          <GuideLibrary items={items} unit={KIND_AR[kind]} />
        </>
      )}
    </main>
  );
}
