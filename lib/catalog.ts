const WM = "https://upload.wikimedia.org/wikipedia/commons/transcoded/";
const TV = "https://test-videos.co.uk/vids/";

export type Cat = "animation" | "scifi" | "nature" | "shorts";

export const CATS: Record<Cat, { label: string; blurb: string }> = {
  animation: { label: "رسوم متحركة", blurb: "أفلام أنيميشن مفتوحة المصدر بجودة سينمائية" },
  scifi: { label: "خيال علمي", blurb: "عوالم مستقبلية وأحلام غريبة" },
  nature: { label: "طبيعة", blurb: "مشاهد هادئة من أعماق البحار وحقول الزهور" },
  shorts: { label: "مقاطع قصيرة", blurb: "لقطات سريعة تناسب أي وقت" },
};

export type Title = {
  id: string; title: string; en: string; cat: Cat; year: number; runtime: string;
  tagline: string; desc: string; video: string; thumbAt: number; hue: number; top?: boolean; badge?: string; credits?: string[]; genres?: string[]; size?: string; files?: { q: string; url: string; size: string }[];
};

export const TITLES: Title[] = [
  { id: "big-buck-bunny", size: "29 ميجا", credits: ["إخراج: Sacha Goedegebure", "إنتاج: Blender Foundation"], genres: ["كوميديا", "عائلي", "مغامرة"], title: "الأرنب الضخم", en: "Big Buck Bunny", cat: "animation", year: 2008, runtime: "10 د", tagline: "غابة هادئة… حتى بدأت المقالب", desc: "أرنب ضخم لطيف يفقد صبره أمام ثلاثة قوارض مشاغبة، فيقرر أن يلقّنهم درساً لا يُنسى في غابة مليئة بالمفاجآت.", video: WM + "c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm", thumbAt: 33, hue: 145, top: true, badge: "مجاناً" },
  { id: "sintel", size: "296 ميجا", credits: ["إخراج: Colin Levy", "إنتاج: Blender Foundation"], genres: ["فانتازيا", "مغامرة", "دراما"], title: "سينتل", en: "Sintel", cat: "animation", year: 2010, runtime: "15 د", tagline: "رحلة البحث عن تنين لا يُنسى", desc: "فتاة شجاعة تخوض رحلة خطيرة عبر الجبال والمدن للعثور على تنين صغير صادقته ثم فقدته، في ملحمة فنية مؤثرة.", video: "https://archive.org/download/Sintel/sintel-2048-surround.mp4", thumbAt: 62, hue: 285, top: true, badge: "مجاناً" },
  { id: "tears-of-steel", size: "73 ميجا", credits: ["إخراج: Ian Hubert", "إنتاج: Blender Foundation"], genres: ["خيال علمي", "أكشن", "إثارة"], title: "دموع من فولاذ", en: "Tears of Steel", cat: "scifi", year: 2012, runtime: "12 د", tagline: "العالم على حافة الانهيار", desc: "مجموعة من المقاتلين والعلماء يحاولون إنقاذ العالم من الروبوتات عبر العودة إلى لحظة حاسمة من الماضي.", video: "https://archive.org/download/Tears-of-Steel/tears_of_steel_1080p.mp4", thumbAt: 40, hue: 22, top: true, badge: "مجاناً" },
  { id: "elephants-dream", size: "45 ميجا", credits: ["إخراج: Bassam Kurdali", "إنتاج: Blender Foundation"], genres: ["خيال علمي", "سريالي"], title: "حلم الأفيال", en: "Elephants Dream", cat: "scifi", year: 2006, runtime: "11 د", tagline: "من يملك الحقيقة؟", desc: "رجلان يستكشفان آلة عملاقة غامضة، ويختلفان حول حقيقة العالم الذي يعيشان فيه.", video: "https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4", thumbAt: 150, hue: 200, top: true },
  { id: "sintel-trailer", files: [{ q: "1080p", url: "https://download.blender.org/durian/trailer/sintel_trailer-1080p.mp4", size: "13.9 ميجا" }, { q: "720p", url: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4", size: "7.3 ميجا" }, { q: "480p", url: "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4", size: "4.2 ميجا" }], credits: ["إنتاج: Blender Foundation"], genres: ["إعلان", "فانتازيا"], title: "إعلان سينتل", en: "Sintel Trailer", cat: "shorts", year: 2010, runtime: "1 د", tagline: "لمحة من الملحمة", desc: "الإعلان الرسمي لفيلم سينتل: دقيقة واحدة تكفي لتشعل حماسك.", video: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4", thumbAt: 10, hue: 330 },
  { id: "jellyfish", credits: ["ترخيص مفتوح"], genres: ["طبيعة", "هدوء"], title: "قناديل البحر", en: "Jellyfish", cat: "nature", year: 2014, runtime: "10 ث", tagline: "رقصة هادئة في الأعماق", desc: "قناديل بحر متوهجة تسبح ببطء في مياه زرقاء صافية، مشهد يبعث السكينة.", video: TV + "jellyfish/mp4/h264/720/Jellyfish_720_10s_5MB.mp4", thumbAt: 2, hue: 190 },
  { id: "flower", credits: ["ترخيص CC0"], genres: ["طبيعة", "تصوير"], title: "زهرة الربيع", en: "Flower", cat: "nature", year: 2019, runtime: "6 ث", tagline: "جمال في لقطة واحدة", desc: "لقطة مقرّبة لزهرة في أول ساعات الصباح، بألوان نابضة وتفاصيل دقيقة.", video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", thumbAt: 2, hue: 340 },
  { id: "bunny-clip", credits: ["إنتاج: Blender Foundation"], genres: ["كوميديا", "مقطع"], title: "مقطع الأرنب", en: "Bunny Clip", cat: "shorts", year: 2008, runtime: "10 ث", tagline: "عشر ثوانٍ من الضحك", desc: "لقطة سريعة من عالم الأرنب الضخم بدقة 1080p.", video: TV + "bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4", thumbAt: 3, hue: 95 },
  { id: "sintel-clip", credits: ["إنتاج: Blender Foundation"], genres: ["أكشن", "مقطع"], title: "مقطع سينتل", en: "Sintel Clip", cat: "shorts", year: 2010, runtime: "10 ث", tagline: "لحظة من قلب المعركة", desc: "مقطع قصير مليء بالحركة من فيلم سينتل.", video: TV + "sintel/mp4/h264/720/Sintel_720_10s_5MB.mp4", thumbAt: 3, hue: 260 },
];

export const byId = (id: string) => TITLES.find((t) => t.id === id);
export const byCat = (c: Cat) => TITLES.filter((t) => t.cat === c);
export const search = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return TITLES.filter((t) => (t.title + t.en + t.desc + CATS[t.cat].label).toLowerCase().includes(s));
};
