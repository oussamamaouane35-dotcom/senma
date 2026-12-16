import { SITE } from "@/lib/site";

const ICONS: Record<string, React.ReactNode> = {
  facebook: <path d="M13.6 21.5v-8.2h2.8l.5-3.3h-3.3V8c0-.9.5-1.7 1.8-1.7H17V3.4c-.3 0-1.4-.2-2.6-.2-2.6 0-4.2 1.5-4.2 4.3V10H7.5v3.3h2.7v8.2Z" />,
  instagram: <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.5 1.2 3.6 3.6.1.9.1 1.2.1 3.7s0 2.7-.1 3.6c-.1 2.4-1.2 3.5-3.6 3.6-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.5-1.2-3.6-3.6-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.7C4.9 5.9 6 4.8 8.4 4.7c.9-.1 1.2-.1 3.6-.1ZM12 3c-2.4 0-2.7 0-3.7.1C5 3.2 3.2 5 3.1 8.3 3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.3 1.9 5.1 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.3-.1 5.1-1.9 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7C20.8 5 19 3.2 15.7 3.1 14.7 3 14.4 3 12 3Z" />,
  x: <path d="M18.2 2.5h3.1l-6.8 7.7 8 10.6h-6.2l-4.9-6.4-5.6 6.4H2.7l7.2-8.3L2.2 2.5h6.4l4.4 5.8ZM17.1 19h1.7L7.7 4.2H5.9Z" />,
  telegram: <path d="m20.7 4.2-17 6.6c-1.2.5-1.1 1.2-.2 1.5l4.4 1.4 1.7 5.2c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2 4.4 3.2c.8.4 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.6-1.8ZM8.5 13.4l9.3-5.9c.5-.3.9-.1.5.2l-8 7.2-.3 3.3Z" />,
  whatsapp: <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Zm5.5 13.4c-.2.7-1.3 1.300-1.9 1.400-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.300-4.900-4.300-5.100-4.500-.1-.2-1.200-1.600-1.200-3.100s.8-2.200 1-2.500c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.200.1.400 0 .6l-.3.5-.4.500c-.1.100-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.400 2.500 1.500.3.200.5.100.7-.1l.9-1.100c.2-.3.4-.2.700-.1l2 1c.3.1.5.2.5.300.1.200.1.800-.1 1.400Z" />,
  youtube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3Z" />,
  tiktok: <path d="M16.6 3h-3.1v12.2a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .7.1V9.5a5.8 5.8 0 1 0 5 5.7V9a7 7 0 0 0 3.9 1.2V7.1a4 4 0 0 1-3.9-4.1Z" />,
  email: <path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.8" />,
};
const href = (k: string, v: string) => (k === "email" ? `mailto:${v}` : k === "whatsapp" && /^\+?\d+$/.test(v) ? `https://wa.me/${v.replace("+", "")}` : v);

/** social / contact icons from the admin panel; renders nothing until a link is set */
export default function Social({ className = "" }: { className?: string }) {
  const items = Object.entries(SITE.contact).filter(([, v]) => v);
  if (!items.length) return null;
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {items.map(([k, v]) => (
        <a key={k} href={href(k, v)} target="_blank" rel="noopener" aria-label={k}
          className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[.07] text-white/80 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-brand hover:text-[#04120f]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">{ICONS[k]}</svg>
        </a>
      ))}
    </div>
  );
}
