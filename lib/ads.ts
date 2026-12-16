export const AD_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
/** Ad breaks / gates are active when AdSense is configured, in dev, or with NEXT_PUBLIC_ADS_PREVIEW=1. */
export const ADS_ON = !!AD_CLIENT || process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ADS_PREVIEW === "1";
