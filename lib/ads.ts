/** set at build time by next.config.ts when the catalogue comes from TMDB without a commercial licence */
export const ADS_BLOCKED = process.env.NEXT_PUBLIC_ADS_BLOCKED === "1";
export const AD_CLIENT = ADS_BLOCKED ? undefined : process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
/** Ad breaks / gates are active when AdSense is configured, in dev, or with NEXT_PUBLIC_ADS_PREVIEW=1. */
export const ADS_ON = !ADS_BLOCKED && (!!AD_CLIENT || process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ADS_PREVIEW === "1");
