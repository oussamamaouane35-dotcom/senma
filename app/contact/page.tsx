import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Social from "@/components/Social";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "اتصل بنا" };
const LABEL: Record<string, string> = { email: "راسلنا عبر البريد", facebook: "صفحتنا على فيسبوك", instagram: "إنستغرام", x: "إكس (تويتر)", telegram: "قناة تيليجرام", whatsapp: "واتساب", tiktok: "تيك توك", youtube: "يوتيوب" };
const href = (k: string, v: string) => (k === "email" ? `mailto:${v}` : k === "whatsapp" && /^\+?\d+$/.test(v) ? `https://wa.me/${v.replace("+", "")}` : v);

export default function Contact() {
  const items = Object.entries(SITE.contact).filter(([, v]) => v);
  return (
    <PageShell eyebrow="CONTACT" title="نحن هنا لمساعدتك" lead="لأي سؤال أو اقتراح أو بلاغ، تواصل معنا وسنرد عليك في أقرب وقت.">
      {items.length ? items.map(([k, v]) => (
        <a key={k} href={href(k, v)} target="_blank" rel="noopener" className="group flex items-center gap-4 rounded-3xl bg-surface/60 p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-brand">
          <span className="flex flex-col"><b className="text-lg">{LABEL[k] ?? k}</b><span dir="ltr" className="text-start text-sm text-mut">{v.replace(/^https?:\/\//, "")}</span></span>
          <span className="mr-auto text-2xl text-brand transition group-hover:-translate-x-1">‹</span>
        </a>
      )) : <p className="rounded-3xl bg-surface/60 p-6 text-mut ring-1 ring-white/10">لم تُضف وسائل التواصل بعد.</p>}
      <Social className="justify-center pt-4" />
    </PageShell>
  );
}
