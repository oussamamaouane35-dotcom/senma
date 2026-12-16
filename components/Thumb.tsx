"use client";
import { useState } from "react";
import type { Title } from "@/lib/catalog";
import { poster, preview, thumb } from "@/lib/links";
import Art from "./Art";

/**
 * Card / strip artwork. Built-in titles use a poster image stored on the site (fast, always loads)
 * and, when `live`, a short silent preview clip. Titles added from the admin panel fall back to a frame of their video.
 */
export default function Thumb({ t, className = "", big = false, live = false, img }: { t: Title; className?: string; big?: boolean; live?: boolean; img?: string }) {
  const [ok, setOk] = useState(false);
  const [vid, setVid] = useState(false);
  const src = img ?? t.img ?? (t.local ? (big ? poster(t.id) : thumb(t.id)) : undefined);
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Art hue={t.hue} big={big} letter={t.title.trim()[0]} still={!!src} />
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        // no load-state gating: a cached image can finish before hydration and its onLoad would be missed
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ animation: "fadeIn .5s both" }} />
      ) : (
        <video className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ok ? "opacity-100" : "opacity-0"}`}
          src={`${t.video}#t=${t.thumbAt}`} muted playsInline preload="metadata" aria-hidden tabIndex={-1}
          onLoadedData={() => setOk(true)} />
      )}
      {live && t.local && (
        <video className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${vid ? "opacity-100" : "opacity-0"}`}
          src={preview(t.id)} autoPlay muted loop playsInline aria-hidden tabIndex={-1} onPlaying={() => setVid(true)} />
      )}
    </div>
  );
}
