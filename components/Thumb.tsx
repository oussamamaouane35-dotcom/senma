"use client";
import { useState } from "react";
import type { Title } from "@/lib/catalog";
import Art from "./Art";

export default function Thumb({ t, className = "", big = false }: { t: Title; className?: string; big?: boolean }) {
  const [ok, setOk] = useState(false);
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Art hue={t.hue} big={big} letter={t.title.trim()[0]} />
      <video
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ok ? "opacity-100" : "opacity-0"}`}
        src={`${t.video}#t=${t.thumbAt}`} muted playsInline preload="metadata" aria-hidden tabIndex={-1}
        onLoadedData={() => setOk(true)} onError={() => setOk(false)}
      />
    </div>
  );
}
