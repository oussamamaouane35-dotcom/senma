import raw from "@/data/catalog.json";
import type { GCard, GItem, GKind, Guide } from "./guide-types";

/** server-only: the full guide. Pass `card()` results to client components, never whole items. */
import { SITE } from "./site";
const RAW = raw as unknown as Guide;
const HIDDEN = new Set(SITE.guide.hidden);
/** the guide minus titles hidden from the admin panel */
export const GUIDE: Guide = HIDDEN.size
  ? { ...RAW, items: RAW.items.filter((i) => !HIDDEN.has(i.id)), lists: Object.fromEntries(Object.entries(RAW.lists).map(([k, l]) => [k, { ...l, ids: l.ids.filter((id) => !HIDDEN.has(id)) }])) }
  : RAW;
const BY_ID = new Map(GUIDE.items.map((i) => [i.id, i]));
export const gItem = (id: string) => BY_ID.get(id);
export const card = (i: GItem): GCard => ({ id: i.id, kind: i.kind, title: i.title, en: i.en, year: i.year, poster: i.poster, genres: i.genres.slice(0, 3), countries: i.countries.slice(0, 2), rating: i.rating, pop: i.pop, seasons: i.seasons });
export const gList = (key: string, n = 40) => (GUIDE.lists[key]?.ids ?? []).map((id) => BY_ID.get(id)).filter((x): x is GItem => !!x).slice(0, n);
export const gKind = (k: GKind) => GUIDE.items.filter((i) => i.kind === k);
/** lists that belong on a page about `kind` (series pages also show anime lists' neighbours) */
export const listsOf = (k: GKind) => Object.entries(GUIDE.lists).filter(([, l]) => l.kind === k && l.ids.length);
export function similar(i: GItem, n = 16) {
  const g = new Set(i.genres);
  return GUIDE.items.filter((x) => x.id !== i.id && x.kind === i.kind && x.genres.some((y) => g.has(y)))
    .sort((a, b) => b.genres.filter((y) => g.has(y)).length - a.genres.filter((y) => g.has(y)).length || (b.pop ?? 0) - (a.pop ?? 0)).slice(0, n);
}
export const SOURCE_NOTE = GUIDE.source === "tmdb"
  ? "This product uses the TMDB API but is not endorsed or certified by TMDB."
  : "بيانات الأعمال من ويكي بيانات (CC0)، والنصوص من ويكيبيديا (CC BY-SA)، والصور من ويكيميديا كومنز بتراخيصها الحرة.";
