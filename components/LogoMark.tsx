/** Original CinemaPro mark: a film-reel lens ring with a play aperture and a spark. */
export default function LogoMark({ size = 40, id = "lm", animate = false }: { size?: number; id?: string; animate?: boolean }) {
  const holes = [0, 90, 180, 270];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="8" y1="6" x2="92" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2df5d0" /><stop offset=".55" stopColor="#8f6bff" /><stop offset="1" stopColor="#ff4d8d" />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx="50%" cy="38%" r="70%"><stop stopColor="#1b2750" /><stop offset="1" stopColor="#0a0f22" /></radialGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="28" fill={`url(#${id}-r)`} />
      <rect x="4" y="4" width="92" height="92" rx="28" stroke={`url(#${id}-g)`} strokeWidth="3" />
      <circle cx="50" cy="50" r="31" stroke={`url(#${id}-g)`} strokeWidth="5" strokeLinecap="round" strokeDasharray={animate ? "195" : undefined} className={animate ? "logo-ring" : ""} />
      {holes.map((a) => (
        <circle key={a} cx={50 + 21 * Math.cos(((a - 45) * Math.PI) / 180)} cy={50 + 21 * Math.sin(((a - 45) * Math.PI) / 180)} r="3.6" fill={`url(#${id}-g)`} className={animate ? "logo-hole" : ""} style={animate ? { animationDelay: `${0.9 + a / 600}s` } : undefined} />
      ))}
      <path d="M44 38.5v23a2 2 0 0 0 3 1.7l19-11.5a2 2 0 0 0 0-3.4L47 36.8a2 2 0 0 0-3 1.7Z" fill={`url(#${id}-g)`} className={animate ? "logo-play" : ""} />
      <path d="m80 14 1.8 4.6L86.5 20l-4.7 1.4L80 26l-1.8-4.6L73.5 20l4.7-1.4Z" fill="#fff" className={animate ? "logo-spark" : ""} />
    </svg>
  );
}
