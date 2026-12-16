"use client";
import { useList } from "./ListProvider";
import Icon, { type IconName } from "./Icon";

export default function Share({ title }: { title: string }) {
  const { notify } = useList();
  const url = () => (typeof location !== "undefined" ? location.href : "");
  const open = (u: string) => window.open(u, "_blank", "noopener,width=620,height=560");
  const items: { n: IconName; label: string; c: string; go: () => void }[] = [
    { n: "whatsapp", label: "واتساب", c: "hover:bg-[#25d366]", go: () => open(`https://wa.me/?text=${encodeURIComponent(title + " " + url())}`) },
    { n: "x", label: "إكس", c: "hover:bg-white hover:text-black", go: () => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`) },
    { n: "facebook", label: "فيسبوك", c: "hover:bg-[#1877f2]", go: () => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`) },
    { n: "link", label: "نسخ الرابط", c: "hover:bg-brand hover:text-[#04120f]", go: () => { navigator.clipboard?.writeText(url()); notify("تم نسخ الرابط ✓"); } },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-bold text-mut">شارك المتعة مع أصحابك:</span>
      {items.map((i) => (
        <button key={i.n} onClick={i.go} aria-label={i.label} title={i.label} className={`grid h-11 w-11 place-items-center rounded-full glass transition duration-300 hover:-translate-y-0.5 hover:text-white ${i.c}`}><Icon n={i.n} size={20} /></button>
      ))}
    </div>
  );
}
