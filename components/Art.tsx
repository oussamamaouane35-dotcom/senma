import type { CSSProperties } from "react";

/** Animated generative poster: always looks alive, even before (or without) the video loads. */
/** `still`: just the colour wash, no animated blurred blobs. Use it behind real images, which cover it anyway. */
export default function Art({ hue, big = false, letter, still = false }: { hue: number; big?: boolean; letter?: string; still?: boolean }) {
  if (still) return <div className="art absolute inset-0" style={{ "--h": hue } as CSSProperties} aria-hidden />;
  return (
    <div className="art absolute inset-0 overflow-hidden" style={{ "--h": hue } as CSSProperties} aria-hidden>
      <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
      <i className="grain" />
      {letter && <span className={`art-letter ${big ? "text-[26rem]" : "text-[9rem]"}`}>{letter}</span>}
    </div>
  );
}
