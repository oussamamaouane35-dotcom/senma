// Deterministic demo analytics (no backend yet). Replace with real queries later.
import { TITLES, CATS, type Cat } from "./catalog";

function rng(seed: number) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
const r = rng(20261216);

export const DAYS = 30;
const wave = (i: number, base: number, amp: number) => Math.round(base + Math.sin(i / 3.2) * amp + i * (base * 0.012) + r() * amp * 0.6);
export const views = Array.from({ length: DAYS }, (_, i) => wave(i, 9200, 1800));
export const users = Array.from({ length: DAYS }, (_, i) => wave(i, 2400, 520));
export const hours = Array.from({ length: DAYS }, (_, i) => wave(i, 5100, 900));
export const downloads = Array.from({ length: DAYS }, (_, i) => wave(i, 1300, 360));
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const delta = (a: number[]) => { const h = a.length / 2; const p = sum(a.slice(0, h)), c = sum(a.slice(h)); return Math.round(((c - p) / p) * 1000) / 10; };

export const perTitle = TITLES.map((t, i) => ({ t, views: Math.round((t.top ? 52000 : 14000) * (1 - i * 0.07) + r() * 6000) })).sort((a, b) => b.views - a.views);
export const perCat = (Object.keys(CATS) as Cat[]).map((c) => ({ c, label: CATS[c].label, v: perTitle.filter((x) => x.t.cat === c).reduce((s, x) => s + x.views, 0) }));
export const devices = [{ l: "هاتف", v: 64, c: "#2df5d0" }, { l: "حاسوب", v: 22, c: "#8f6bff" }, { l: "تلفاز", v: 10, c: "#ff4d8d" }, { l: "جهاز لوحي", v: 4, c: "#ffb74d" }];
export const countries = [{ l: "السعودية", v: 28 }, { l: "مصر", v: 21 }, { l: "الإمارات", v: 14 }, { l: "المغرب", v: 11 }, { l: "العراق", v: 9 }, { l: "الجزائر", v: 7 }];
export const cities = ["الرياض", "القاهرة", "دبي", "الدار البيضاء", "بغداد", "جدة", "الجزائر", "عمّان", "الكويت", "الدوحة"];
