import type { Title } from "./catalog";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** path to a file in /public, with the GitHub Pages base path */
export const asset = (p: string) => BASE + p;
export const poster = (id: string) => asset(`/posters/${id}.jpg`);
/** 480px version for cards and strips */
export const thumb = (id: string) => asset(`/thumbs/${id}.jpg`);
export const preview = (id: string) => asset(`/previews/${id}.mp4`);

export const titleHref = (t: Title) => `/title/${t.id}/`;
export const watchHref = (t: Title, ep?: number) => (ep ? `/watch/${t.id}/ep/${ep}/` : `/watch/${t.id}/`);
