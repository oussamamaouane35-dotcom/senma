import { SITE } from "./site";

const TV = "https://test-videos.co.uk/vids/";

export type Cat = "animation" | "scifi" | "nature" | "shorts";

export const CATS: Record<Cat, { label: string; blurb: string }> = {
  animation: { label: "رسوم متحركة", blurb: "أفلام أنيميشن مفتوحة المصدر بجودة سينمائية" },
  scifi: { label: "خيال علمي", blurb: "عوالم مستقبلية وأحلام غريبة" },
  nature: { label: "طبيعة", blurb: "مشاهد هادئة من أعماق البحار وحقول الزهور" },
  shorts: { label: "مقاطع قصيرة", blurb: "لقطات سريعة تناسب أي وقت" },
};

export type Kind = "movie" | "series";
/** a watch server: another source for the same video */
export type Server = { name: string; url: string };
/** `k` = position in the whole series (1-based); used in links and saved progress, since `n` restarts each season */
export type Ep = { k?: number; n: number; season?: number; title: string; en: string; runtime: string; video: string; thumbAt: number; desc: string; img?: string; servers?: Server[] };

export type Title = {
  kind?: Kind; episodes?: Ep[]; local?: boolean;
  id: string; title: string; en: string; cat: Cat; year: number; runtime: string;
  tagline: string; desc: string; video: string; img?: string; added?: string; servers?: Server[]; thumbAt: number; hue: number; top?: boolean; badge?: string; credits?: string[]; genres?: string[]; size?: string; files?: { q: string; url: string; size: string }[];
};

/** order episodes by season then number, and give each its series-wide position `k` */
function withK(t: Title): Title {
  if (!t.episodes?.length) return t;
  const eps = [...t.episodes].sort((a, b) => (a.season ?? 1) - (b.season ?? 1) || a.n - b.n).map((e, i) => ({ thumbAt: 5, en: "", desc: "", runtime: "", ...(e as Partial<Ep>), k: i + 1 }) as Ep);
  return { ...t, episodes: eps };
}

const BUILTIN: Title[] = ([
  { id: "caminandes", kind: "series", credits: ["إخراج: Pablo Vazquez", "إنتاج: Blender Foundation", "ترخيص CC BY 3.0"], genres: ["كوميديا", "عائلي", "مغامرة"], title: "كاميناندس", en: "Caminandes", cat: "animation", year: 2013, runtime: "3 حلقات", tagline: "لاما عنيد ضد العالم", desc: "كورو، لاما صغير وعنيد في سهول باتاغونيا، لا يعرف الاستسلام: سياج، طريق سريع، أو بطريق مشاغب… كل حلقة مغامرة مضحكة جديدة.", video: "https://archive.org/download/Caminandes1LlamaDrama/01_llama_drama_1080p.mp4", thumbAt: 40, hue: 40, top: true, badge: "مسلسل جديد", episodes: [
    { n: 1, title: "دراما اللاما", en: "Llama Drama", runtime: "1:30", video: "https://archive.org/download/Caminandes1LlamaDrama/01_llama_drama_1080p.mp4", thumbAt: 40, desc: "كورو يريد عبور الطريق إلى الجهة الأخرى، لكن الأمر أصعب مما يبدو." },
    { n: 2, title: "اللاما الكبير", en: "Gran Dillama", runtime: "2:26", video: "https://archive.org/download/Caminandes2GranDillama/02_gran_dillama_1080p.mp4", thumbAt: 50, desc: "العشب في الجهة الأخرى من السياج أشهى… وكورو مصمم على الوصول إليه." },
    { n: 3, title: "أصدقاء اللاما", en: "Llamigos", runtime: "2:30", video: "https://archive.org/download/CaminandesLlamigos/Caminandes_%20Llamigos-1080p.mp4", thumbAt: 45, desc: "في الشتاء القاسي يلتقي كورو ببطريق جائع، فتبدأ معركة على آخر ثمرة توت." },
  ] },
  { id: "sprite-fright", size: "105 ميجا", credits: ["إخراج: Matthew Luhn و Hjalti Hjálmarsson", "إنتاج: Blender Studio", "ترخيص CC BY 4.0"], genres: ["رعب كوميدي", "مغامرة"], title: "رعب الغابة", en: "Sprite Fright", cat: "animation", year: 2021, runtime: "10 د", tagline: "لا تعبث مع سكان الغابة", desc: "رحلة تخييم لمجموعة مراهقين مزعجين تنقلب رأساً على عقب حين يكتشفون أن كائنات الغابة الصغيرة اللطيفة ليست لطيفة أبداً.", video: "https://archive.org/download/sprite-fright/Sprite%20Fright%20-%20Open%20Movie%20by%20Blender%20Studio-804p.mp4", thumbAt: 95, hue: 110, top: true, badge: "جديد" },
  { id: "cosmos-laundromat", size: "209 ميجا", credits: ["إخراج: Mathieu Auvray", "إنتاج: Blender Institute", "ترخيص CC BY 4.0"], genres: ["خيال علمي", "دراما", "فانتازيا"], title: "مغسلة الكون", en: "Cosmos Laundromat", cat: "scifi", year: 2015, runtime: "12 د", tagline: "حياة واحدة لا تكفي", desc: "خروف يائس على جزيرة مهجورة يلتقي بالغامض فيكتور، الذي يعرض عليه هدية غريبة: حيوات لا تنتهي في عوالم لا تشبه بعضها.", video: "https://archive.org/download/CosmosLaundromatFirstCycle/Cosmos%20Laundromat%20-%20First%20Cycle%20%281080p%29.mp4", thumbAt: 200, hue: 265 },
  { id: "big-buck-bunny", size: "59 ميجا", credits: ["إخراج: Sacha Goedegebure", "إنتاج: Blender Foundation"], genres: ["كوميديا", "عائلي", "مغامرة"], title: "الأرنب الضخم", en: "Big Buck Bunny", cat: "animation", year: 2008, runtime: "10 د", tagline: "غابة هادئة… حتى بدأت المقالب", desc: "أرنب ضخم لطيف يفقد صبره أمام ثلاثة قوارض مشاغبة، فيقرر أن يلقّنهم درساً لا يُنسى في غابة مليئة بالمفاجآت.", video: "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4", thumbAt: 33, hue: 145, top: true, badge: "مجاناً" },
  { id: "sintel", size: "296 ميجا", credits: ["إخراج: Colin Levy", "إنتاج: Blender Foundation"], genres: ["فانتازيا", "مغامرة", "دراما"], title: "سينتل", en: "Sintel", cat: "animation", year: 2010, runtime: "15 د", tagline: "رحلة البحث عن تنين لا يُنسى", desc: "فتاة شجاعة تخوض رحلة خطيرة عبر الجبال والمدن للعثور على تنين صغير صادقته ثم فقدته، في ملحمة فنية مؤثرة.", video: "https://archive.org/download/Sintel/sintel-2048-surround.mp4", thumbAt: 62, hue: 285, top: true, badge: "مجاناً" },
  { id: "tears-of-steel", size: "73 ميجا", credits: ["إخراج: Ian Hubert", "إنتاج: Blender Foundation"], genres: ["خيال علمي", "أكشن", "إثارة"], title: "دموع من فولاذ", en: "Tears of Steel", cat: "scifi", year: 2012, runtime: "12 د", tagline: "العالم على حافة الانهيار", desc: "مجموعة من المقاتلين والعلماء يحاولون إنقاذ العالم من الروبوتات عبر العودة إلى لحظة حاسمة من الماضي.", video: "https://archive.org/download/Tears-of-Steel/tears_of_steel_1080p.mp4", thumbAt: 40, hue: 22, top: true, badge: "مجاناً" },
  { id: "elephants-dream", size: "45 ميجا", credits: ["إخراج: Bassam Kurdali", "إنتاج: Blender Foundation"], genres: ["خيال علمي", "سريالي"], title: "حلم الأفيال", en: "Elephants Dream", cat: "scifi", year: 2006, runtime: "11 د", tagline: "من يملك الحقيقة؟", desc: "رجلان يستكشفان آلة عملاقة غامضة، ويختلفان حول حقيقة العالم الذي يعيشان فيه.", video: "https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4", thumbAt: 150, hue: 200, top: true },
  { id: "sintel-trailer", files: [{ q: "1080p", url: "https://download.blender.org/durian/trailer/sintel_trailer-1080p.mp4", size: "13.9 ميجا" }, { q: "720p", url: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4", size: "7.3 ميجا" }, { q: "480p", url: "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4", size: "4.2 ميجا" }], credits: ["إنتاج: Blender Foundation"], genres: ["إعلان", "فانتازيا"], title: "إعلان سينتل", en: "Sintel Trailer", cat: "shorts", year: 2010, runtime: "1 د", tagline: "لمحة من الملحمة", desc: "الإعلان الرسمي لفيلم سينتل: دقيقة واحدة تكفي لتشعل حماسك.", video: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4", thumbAt: 10, hue: 330 },
  { id: "jellyfish", credits: ["ترخيص مفتوح"], genres: ["طبيعة", "هدوء"], title: "قناديل البحر", en: "Jellyfish", cat: "nature", year: 2014, runtime: "10 ث", tagline: "رقصة هادئة في الأعماق", desc: "قناديل بحر متوهجة تسبح ببطء في مياه زرقاء صافية، مشهد يبعث السكينة.", video: TV + "jellyfish/mp4/h264/720/Jellyfish_720_10s_5MB.mp4", thumbAt: 2, hue: 190 },
  { id: "flower", credits: ["ترخيص CC0"], genres: ["طبيعة", "تصوير"], title: "زهرة الربيع", en: "Flower", cat: "nature", year: 2019, runtime: "6 ث", tagline: "جمال في لقطة واحدة", desc: "لقطة مقرّبة لزهرة في أول ساعات الصباح، بألوان نابضة وتفاصيل دقيقة.", video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", thumbAt: 2, hue: 340 },
  { id: "bunny-clip", credits: ["إنتاج: Blender Foundation"], genres: ["كوميديا", "مقطع"], title: "مقطع الأرنب", en: "Bunny Clip", cat: "shorts", year: 2008, runtime: "10 ث", tagline: "عشر ثوانٍ من الضحك", desc: "لقطة سريعة من عالم الأرنب الضخم بدقة 1080p.", video: TV + "bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4", thumbAt: 3, hue: 95 },
  { id: "sintel-clip", credits: ["إنتاج: Blender Foundation"], genres: ["أكشن", "مقطع"], title: "مقطع سينتل", en: "Sintel Clip", cat: "shorts", year: 2010, runtime: "10 ث", tagline: "لحظة من قلب المعركة", desc: "مقطع قصير مليء بالحركة من فيلم سينتل.", video: TV + "sintel/mp4/h264/720/Sintel_720_10s_5MB.mp4", thumbAt: 3, hue: 260 },
] as Title[]).map((t) => ({ kind: "movie" as Kind, local: true, ...t })).map(withK);

/** built-in works + works added from the admin panel (data/site.json), minus the ones the admin hid */
const ADDED: Title[] = (SITE.titles ?? []).map((t) => withK({ kind: "movie" as Kind, cat: "shorts" as Cat, year: new Date().getFullYear(), runtime: "", tagline: "", desc: "", thumbAt: 5, hue: 200, en: "", ...(t as Partial<Title>), local: false } as Title));
export const ALL_TITLES: Title[] = [...ADDED, ...BUILTIN];
export const TITLES: Title[] = ALL_TITLES.filter((t) => !SITE.hiddenTitles?.includes(t.id));
/** newest admin additions first */
export const RECENT: Title[] = TITLES.filter((t) => !t.local);

export const byId = (id: string) => TITLES.find((t) => t.id === id);
export const byCat = (c: Cat) => TITLES.filter((t) => t.cat === c);
export const search = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return TITLES.filter((t) => (t.title + t.en + t.desc + CATS[t.cat].label).toLowerCase().includes(s));
};

export const movies = () => TITLES.filter((t) => t.kind !== "series");
export const series = () => TITLES.filter((t) => t.kind === "series");
export const KIND_LABEL: Record<Kind, string> = { movie: "فيلم", series: "مسلسل" };
/** a playable Title for one episode of a series */
export const episodeTitle = (t: Title, k: number): Title | undefined => {
  const e = t.episodes?.find((x) => x.k === k);
  if (!e) return undefined;
  const label = `${seasonsOf(t).length > 1 ? `الموسم ${e.season ?? 1} · ` : ""}الحلقة ${e.n}`;
  return { ...t, id: `${t.id}-e${k}`, title: `${t.title} · ${label}`, en: [t.en, e.en].filter(Boolean).join(" — "), video: e.video, img: e.img || t.img, servers: e.servers, thumbAt: e.thumbAt, runtime: e.runtime, desc: e.desc || t.desc, files: undefined, size: undefined, episodes: undefined };
};
export const seasonsOf = (t: Title) => [...new Set((t.episodes ?? []).map((e) => e.season ?? 1))].sort((a, b) => a - b);
