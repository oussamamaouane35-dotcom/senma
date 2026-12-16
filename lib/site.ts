import raw from "@/data/site.json";
import type { Title } from "./catalog";

/** Everything the admin panel controls. Lives in data/site.json; the admin commits changes to it on GitHub and the site rebuilds. */
export type Section = { id: string; on: boolean; title?: string };
export type Site = {
  brand: { name: string; latin: string; slogan: string; description: string };
  theme: { preset: string; brand: string; brand2: string; pink: string };
  intro: boolean;
  announce: { on: boolean; text: string; link: string };
  landing: { title: string; subtitle: string; cta: string; cta2: string; features: { icon: string; title: string; text: string }[]; fanTitle: string; fanText: string; faq: { q: string; a: string }[] };
  home: { hero: string[]; sections: Section[] };
  guide: { hidden: string[]; featured: string[] };
  hiddenTitles: string[];
  titles: Title[];
  ads: { client: string; slots: Record<"home" | "watch" | "watch2" | "download" | "related" | "preroll", string>; adBreak: boolean; breakSeconds: number; downloadGate: boolean; gateSeconds: number; adblockWall: boolean };
  contact: Record<"email" | "facebook" | "instagram" | "x" | "telegram" | "whatsapp" | "tiktok" | "youtube", string>;
  pages: { about: string; terms: { h: string; p: string }[]; privacy: { h: string; p: string }[] };
  footer: string;
};

export const SITE = raw as unknown as Site;

export const THEMES: Record<string, { label: string; brand: string; brand2: string; pink: string }> = {
  aurora: { label: "شفق", brand: "#2df5d0", brand2: "#8f6bff", pink: "#ff4d8d" },
  crimson: { label: "قرمزي", brand: "#ff3d6e", brand2: "#9b37ff", pink: "#ff8a3d" },
  sunset: { label: "غروب", brand: "#ffb547", brand2: "#ff5e62", pink: "#ff2d95" },
  royal: { label: "ملكي", brand: "#5b8cff", brand2: "#a259ff", pink: "#ff5fa2" },
  emerald: { label: "زمرّدي", brand: "#3ef08f", brand2: "#14b8a6", pink: "#a3e635" },
  gold: { label: "ذهبي", brand: "#f5c84c", brand2: "#e08a2e", pink: "#ff6b4a" },
};

/** names of the home sections, for the admin panel (guide:<key> sections take the collection's name) */
export const SECTION_LABELS: Record<string, string> = {
  continue: "تابع المشاهدة", featured: "اختيارات المحرر (من الدليل)", new: "أُضيف حديثاً", "free-top": "شاهد مجاناً الآن (مرقّم)",
  "guide-top10": "الأفلام الأكثر شهرة (أفضل 10)", "free-series": "مسلسلات مجانية", "free-movies": "أفلام مجانية", ad: "مساحة إعلانية",
  mylist: "قائمتي", cats: "صفوف التصنيفات المجانية",
};
