"use client";
import { useCallback, useEffect, useState } from "react";
import { ADBLOCK_WALL as AD_CLIENT } from "@/lib/ads";
import Icon from "./Icon";

async function detect(): Promise<boolean> {
  // 1) bait element that filter lists hide
  const bait = document.createElement("div");
  bait.className = "adsbox ad-banner adsbygoogle textads banner-ads pub_300x250";
  bait.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:10px;height:10px";
  document.body.appendChild(bait);
  await new Promise((r) => setTimeout(r, 120));
  const cs = getComputedStyle(bait);
  let blocked = !bait.offsetHeight || cs.display === "none" || cs.visibility === "hidden";
  bait.remove();
  // 2) can the AdSense script be reached at all?
  if (!blocked) {
    try { await fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", { method: "HEAD", mode: "no-cors", cache: "no-store" }); }
    catch { blocked = true; }
  }
  return blocked;
}

/**
 * Asks visitors to turn off their ad blocker before watching/downloading.
 * Only enforced once AdSense is configured. It never tries to bypass the blocker.
 */
export default function AdBlockGate({ children }: { children: React.ReactNode }) {
  const [blocked, setBlocked] = useState(false);
  const [busy, setBusy] = useState(false);
  const check = useCallback(async () => { setBusy(true); setBlocked(await detect()); setBusy(false); }, []);

  useEffect(() => {
    if (!AD_CLIENT) return;
    check();
    const f = () => check();
    addEventListener("focus", f);
    return () => removeEventListener("focus", f);
  }, [check]);

  if (!AD_CLIENT || !blocked) return <>{children}</>;
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none select-none opacity-40 blur-md">{children}</div>
      <div className="absolute inset-0 z-20 grid place-items-center p-4">
        <div className="page-in w-full max-w-md rounded-3xl bg-surface/95 p-7 text-center shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand2 to-[#ff4d8d] text-white"><Icon n="film" size={30} /></div>
          <h3 className="mb-2 text-2xl font-black">نلاحظ أنك تستخدم مانع إعلانات</h3>
          <p className="mb-5 leading-8 text-white/80">سينما برو مجاني بالكامل، والإعلانات هي ما يبقيه كذلك. من فضلك عطّل مانع الإعلانات لهذا الموقع ثم اضغط «تحقّق الآن».</p>
          <ol className="mb-6 space-y-1.5 text-start text-sm text-mut">
            <li>١. اضغط أيقونة المانع في شريط المتصفح.</li><li>٢. اختر «إيقاف على هذا الموقع».</li><li>٣. عُد إلى هنا واضغط الزر.</li>
          </ol>
          <button onClick={check} disabled={busy} className="w-full rounded-full bg-gradient-to-l from-brand to-brand2 py-3.5 text-lg font-black text-[#04120f] transition hover:scale-[1.03] disabled:opacity-60">{busy ? "جارٍ الفحص…" : "تحقّق الآن"}</button>
        </div>
      </div>
    </div>
  );
}
