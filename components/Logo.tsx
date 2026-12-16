import LogoMark from "./LogoMark";
import { SITE } from "@/lib/site";

const [first, ...rest] = SITE.brand.name.trim().split(/\s+/);

export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5 font-black leading-none" style={{ fontSize: size }}>
      <LogoMark size={size * 1.45} id={`lg${size}`} />
      <span className="flex flex-col leading-none">
        <span>{first}{rest.length > 0 && <span className="grad-text ms-1.5">{rest.join(" ")}</span>}</span>
        <span className="mt-1 text-[0.36em] font-extrabold tracking-[0.55em] text-white/60">{SITE.brand.latin}</span>
      </span>
    </span>
  );
}
