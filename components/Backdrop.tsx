"use client";
import { useState } from "react";
import type { Title } from "@/lib/catalog";
import { poster, preview } from "@/lib/links";
import Art from "./Art";

/** full-bleed hero background: poster shows instantly, the looping preview fades in once it plays */
export default function Backdrop({ t }: { t: Title }) {
  const [vid, setVid] = useState(false);
  return (
    <div className="kenburns absolute inset-0">
      <Art hue={t.hue} big letter={t.title.trim()[0]} still={t.local || !!t.img} />
      {(t.local || t.img) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={t.img ?? poster(t.id)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" style={{ animation: "fadeIn .7s both" }} />
      )}
      <video key={t.id} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${vid ? "opacity-100" : "opacity-0"}`}
        src={t.local ? preview(t.id) : `${t.video}#t=${t.thumbAt}`} autoPlay muted loop playsInline preload="auto" onPlaying={() => setVid(true)} />
    </div>
  );
}
