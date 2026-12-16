import type { CSSProperties } from "react";

/** Animated generative poster: always looks alive, even before (or without) the video loads. */
export default function Art({ hue, big = false, letter }: { hue: number; big?: boolean; letter?: string }) {
  return (
    <div className="art absolute inset-0 overflow-hidden" style={{ "--h": hue } as CSSProperties} aria-hidden>
      <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
      <i className="grain" />
      {letter && <span className={`art-letter ${big ? "text-[26rem]" : "text-[9rem]"}`}>{letter}</span>}
    </div>
  );
}
