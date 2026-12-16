import { SITE } from "./site";

/** set at build time by next.config.ts when the catalogue comes from TMDB without a commercial licence */
export const ADS_BLOCKED = process.env.NEXT_PUBLIC_ADS_BLOCKED === "1";
/** AdSense publisher id: from the admin panel (data/site.json), else the NEXT_PUBLIC_ADSENSE_CLIENT variable */
export const AD_CLIENT = ADS_BLOCKED ? undefined : (SITE.ads.client || process.env.NEXT_PUBLIC_ADSENSE_CLIENT || undefined);
/** Ad breaks / gates are active when AdSense is configured, in dev, or with NEXT_PUBLIC_ADS_PREVIEW=1. */
export const ADS_ON = !ADS_BLOCKED && (!!AD_CLIENT || process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ADS_PREVIEW === "1");
export const SLOT = SITE.ads.slots;
export const AD_BREAK = ADS_ON && SITE.ads.adBreak;
export const DOWNLOAD_GATE = ADS_ON && SITE.ads.downloadGate;
export const ADBLOCK_WALL = !!AD_CLIENT && SITE.ads.adblockWall;
export const BREAK_SECONDS = SITE.ads.breakSeconds || 6;
export const GATE_SECONDS = SITE.ads.gateSeconds || 8;
