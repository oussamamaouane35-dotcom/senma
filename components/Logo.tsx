import LogoMark from "./LogoMark";

export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5 font-black leading-none" style={{ fontSize: size }}>
      <LogoMark size={size * 1.45} id={`lg${size}`} />
      <span className="flex flex-col leading-none">
        <span>سينما<span className="grad-text ms-1.5">برو</span></span>
        <span className="mt-1 text-[0.36em] font-extrabold tracking-[0.55em] text-white/60">CINEMAPRO</span>
      </span>
    </span>
  );
}
