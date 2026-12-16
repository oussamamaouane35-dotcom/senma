import { AVATARS, type Profile } from "./ListProvider";

/** original profile faces: gradient tile + simple line face, varied by colour index */
const EYES = [
  <g key="e"><circle cx="9" cy="10.5" r="1.3" /><circle cx="15" cy="10.5" r="1.3" /></g>,
  <g key="e"><path d="M7.5 11c.8-1.200 2.200-1.200 3 0M13.5 11c.8-1.200 2.200-1.200 3 0" fill="none" /></g>,
  <g key="e"><circle cx="9" cy="10.5" r="1.3" /><path d="M13.500 10.500h3" fill="none" /></g>,
  <g key="e"><rect x="6.5" y="9" width="4.500" height="3" rx="1.200" /><rect x="13" y="9" width="4.500" height="3" rx="1.200" /><path d="M11 10.200h2" fill="none" /></g>,
];
const MOUTH = ["M9 14.500c1.700 1.600 4.300 1.600 6 0", "M9.500 15h5", "M9 14.200c1.500 2.400 4.500 2.400 6 0Z", "M10 15.200c1.200.8 2.800.8 4 0"];

export default function Avatar({ p, size = 48, className = "", fluid = false, radius }: { p?: Profile | null; size?: number; className?: string; fluid?: boolean; radius?: string }) {
  const c = p ? AVATARS[p.c % AVATARS.length] : "#3a4466";
  const i = p ? p.c % 4 : 0;
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden ${className}`}
      style={{ width: fluid ? "100%" : size, height: fluid ? undefined : size, aspectRatio: "1", borderRadius: radius ?? size * 0.28, background: `linear-gradient(145deg, ${c}, color-mix(in srgb, ${c} 40%, #0b1126))` }}>
      <i className="absolute -right-1/4 -top-1/4 h-3/4 w-3/4 rounded-full bg-white/25 blur-md" />
      <svg viewBox="0 0 24 24" width={fluid ? "72%" : size * 0.72} height={fluid ? "72%" : size * 0.72} fill="#fff" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" className="relative drop-shadow">
        {p ? <>{EYES[i]}<path d={MOUTH[(p.c >> 2) % 4]} fill={MOUTH[(p.c >> 2) % 4].endsWith("Z") ? "#fff" : "none"} /></> : <><circle cx="12" cy="9" r="3.500" fill="none" /><path d="M5.500 19.500c.8-3.500 3.300-5.200 6.500-5.200s5.700 1.700 6.500 5.200" fill="none" /></>}
      </svg>
    </span>
  );
}
