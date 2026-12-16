"use client";
import { useEffect, useRef } from "react";
import { AD_CLIENT as CLIENT, ADS_ON } from "@/lib/ads";

declare global { interface Window { adsbygoogle?: unknown[] } }

/**
 * Google AdSense slot. Set NEXT_PUBLIC_ADSENSE_CLIENT (and pass the ad unit id as `slot`)
 * to show real ads. Without it: a labelled placeholder in dev, nothing in production.
 */
export default function AdSlot({ slot, className = "", format = "auto" }: { slot?: string; className?: string; format?: string }) {
  const done = useRef(false);
  useEffect(() => {
    if (!CLIENT || !slot || done.current) return;
    done.current = true;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, [slot]);

  if (!CLIENT || !slot) {
    if (!ADS_ON) return null;
    return <div className={`grid h-24 place-items-center rounded-2xl border border-dashed border-white/25 text-sm font-bold text-mut ${className}`}>مساحة إعلانية (AdSense) — أضف NEXT_PUBLIC_ADSENSE_CLIENT</div>;
  }
  return (
    <div className={`overflow-hidden ${className}`}>
      <p className="mb-1 text-center text-[10px] text-mut">إعلان</p>
      <ins className="adsbygoogle block" data-ad-client={CLIENT} data-ad-slot={slot} data-ad-format={format} data-full-width-responsive="true" />
    </div>
  );
}
