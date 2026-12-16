/** Types for the film / series / anime guide (data/catalog.json). Safe to import from client components. */
export type GKind = "movie" | "series" | "anime";
export type Credit = { name?: string; author?: string; license?: string; url: string };
export type GItem = {
  id: string; src: "wikidata" | "tmdb"; kind: GKind;
  title: string; en?: string; year?: number; endYear?: number; runtime?: number; seasons?: number; episodes?: number;
  genres: string[]; countries: string[]; lang?: string; directors: string[]; cast: string[];
  overview?: string; overviewSrc?: Credit; tagline?: string; rating?: number;
  poster?: string; backdrop?: string; imageCredit?: Credit;
  providers?: { name: string; logo?: string; how: string }[]; providersLink?: string;
  links: { name: string; url: string }[]; pop?: number;
};
export type GList = { label: string; kind: GKind; ids: string[] };
export type Guide = { source: "wikidata" | "tmdb" | "none"; updated: string | null; region?: string; items: GItem[]; lists: Record<string, GList> };
/** the slim shape sent to the browser for cards, grids and filters */
export type GCard = { id: string; kind: GKind; title: string; en?: string; year?: number; poster?: string; genres: string[]; countries: string[]; rating?: number; pop?: number; seasons?: number };
export const KIND_AR: Record<GKind, string> = { movie: "فيلم", series: "مسلسل", anime: "أنمي" };
