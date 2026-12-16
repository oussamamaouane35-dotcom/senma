"use client";
import { useList } from "./ListProvider";
import Icon from "./Icon";

export default function SaveButton({ id }: { id: string }) {
  const { has, toggle } = useList();
  const on = has(id);
  return (
    <button onClick={() => toggle(id)} className={`flex items-center gap-2 rounded-full px-7 py-3 font-black transition hover:scale-105 ${on ? "bg-brand text-[#04120f]" : "glass hover:bg-white/15"}`}>
      <Icon n={on ? "check" : "plus"} size={20} />{on ? "في قائمتي" : "احفظ في قائمتي"}
    </button>
  );
}
