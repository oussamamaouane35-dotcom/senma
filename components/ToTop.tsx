"use client";
import Icon from "./Icon";

export default function ToTop() {
  return (
    <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
      className="group flex items-center gap-2 rounded-full bg-white/[.06] px-4 py-2 font-bold text-white/75 ring-1 ring-white/10 transition hover:bg-white/[.12] hover:text-white sm:mr-auto">
      العودة للأعلى
      <span className="grid h-6 w-6 -rotate-90 place-items-center rounded-full bg-brand text-[#04120f] transition group-hover:-translate-y-0.5"><Icon n="back" size={14} /></span>
    </button>
  );
}
