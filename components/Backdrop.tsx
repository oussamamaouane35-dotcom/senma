"use client";
import { useState } from "react";
import type { Title } from "@/lib/catalog";
import { poster, preview } from "@/lib/links";
import Art from "./Art";

/** full-bleed hero background: poster shows instantly, the looping preview fades in once it plays */
export default function Backdrop({ t }: { t: Title }) {
  const [img, setImg] = useState(false);
  const [vid, setVid] = useState(false);
  return (
    <div className="kenburns absolute inset-0">
      <Art hue={t.hue} big letter={t.title.trim()[0]} />
      {t.local && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster(t.id)} alt="" onLoad={() => setImg(true)} fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${img ? "opacity-100" : "opacity-0"}`} />
      )}
      <video key={t.id} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${vid ? "opacity-100" : "opacity-0"}`}
        src={t.local ? preview(t.id) : `${t.video}#t=${t.thumbAt}`} autoPlay muted loop playsInline preload="auto" onPlaying={() => setVid(true)} />
    </div>
  );
}
