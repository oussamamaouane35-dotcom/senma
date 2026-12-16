/** shared frame for about / contact / privacy / terms */
export default function PageShell({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden pb-32 pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(55%_60%_at_50%_0%,color-mix(in_srgb,var(--brand2)_28%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-[5vw]">
        <p className="fade-up mb-2 text-xs font-black tracking-[0.4em] text-brand">{eyebrow}</p>
        <h1 className="fade-up mb-4 text-4xl font-black sm:text-6xl" style={{ animationDelay: "80ms" }}><span className="grad-text">{title}</span></h1>
        {lead && <p className="fade-up mb-10 text-lg leading-9 text-white/80" style={{ animationDelay: "160ms" }}>{lead}</p>}
        <div className="fade-up space-y-4" style={{ animationDelay: "240ms" }}>{children}</div>
      </div>
    </main>
  );
}
export const Box = ({ title, n, children }: { title: string; n?: number; children: React.ReactNode }) => (
  <section className="rounded-3xl bg-surface/60 p-6 leading-8 text-white/85 ring-1 ring-white/10">
    <h2 className="mb-2 flex items-center gap-3 text-xl font-black text-white">{n !== undefined && <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/20 text-sm text-brand">{n}</span>}{title}</h2>
    {children}
  </section>
);
