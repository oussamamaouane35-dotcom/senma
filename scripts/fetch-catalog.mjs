#!/usr/bin/env node
/**
 * Builds data/catalog.json, the film / series / anime guide.
 *
 *  - With TMDB_API_KEY set: data comes from TMDB (posters, backdrops, ratings,
 *    cast, where-to-watch from JustWatch). TMDB's free licence is non-commercial,
 *    so the site turns ads off unless TMDB_COMMERCIAL=1 (you have their written OK).
 *  - Without a key: data comes from Wikidata (CC0) through the QLever endpoint,
 *    plot text from Wikipedia (CC BY-SA) and images from Wikimedia Commons (free
 *    licences), each credited on the title page. Ads are allowed.
 *
 * If fetching fails the previous data/catalog.json is kept, so a deploy never
 * breaks because a source is down.
 */
import { writeFile, readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";

const OUT = new URL("../data/catalog.json", import.meta.url);
const INDEX = new URL("../public/data/index.json", import.meta.url);
const UA = { "User-Agent": "CinemaProCatalog/1.0 (static catalogue builder)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, opts = {}, tries = 6, minWait = 3000) {
  for (let i = 0; ; i++) {
    let wait = minWait * (i + 1);
    try {
      const r = await fetch(url, { ...opts, headers: { ...UA, ...(opts.headers || {}) }, signal: AbortSignal.timeout(120_000) });
      if (r.status === 429 || r.status >= 500) {
        const ra = parseInt(r.headers.get("retry-after") || "");
        if (ra > 0) wait = Math.max(Math.min(ra, 200) * 1000 + 500, minWait);
        throw new Error(`HTTP ${r.status}`);
      }
      if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status} ${url.slice(0, 80)} ${(await r.text()).slice(0, 200)}`), { fatal: true });
      return await r.json();
    } catch (e) {
      if (e.fatal || i >= tries - 1) throw e;
      console.log(`    ${e.message}, waiting ${Math.round(wait / 1000)}s`);
      await sleep(wait);
    }
  }
}
/** each finished step is saved, so a run that hits rate limits resumes instead of starting over */
const CACHE = new URL("../.cache/", import.meta.url);
async function cached(name, fn) {
  const f = new URL(`${name}.json`, CACHE);
  if (existsSync(f) && Date.now() - (await import("node:fs")).statSync(f).mtimeMs < 20 * 3600_000) return JSON.parse(await readFile(f, "utf8"));
  const v = await fn();
  await mkdir(CACHE, { recursive: true });
  await writeFile(f, JSON.stringify(v));
  return v;
}
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

/* ---------------------------------------------------------------- Wikidata */

const ARAB = "Q79 Q851 Q858 Q822 Q810 Q1028 Q948 Q262 Q878 Q817 Q796 Q219060 Q842 Q846 Q398 Q1016 Q805 Q1049".split(" ").map((q) => "wd:" + q).join(" ");
const FILM = "wd:Q11424", SERIES = "wd:Q5398426";
/** list key -> [kind, label, SPARQL pattern for ?i, limit] */
const WD_LISTS = {
  popular:  ["movie", "الأفلام الأكثر شهرة", `?i wdt:P31 ${FILM} .`, 400],
  arab:     ["movie", "أفلام عربية", `VALUES ?c { ${ARAB} } ?i wdt:P31 ${FILM} . ?i wdt:P495 ?c .`, 160],
  animated: ["movie", "أفلام رسوم متحركة", `?i wdt:P31 wd:Q202866 .`, 120],
  indian:   ["movie", "أفلام هندية", `?i wdt:P31 ${FILM} . ?i wdt:P495 wd:Q668 .`, 60],
  animeFilm:["anime", "أفلام أنمي", `?i wdt:P31 wd:Q20650540 .`, 70],
  series:   ["series", "مسلسلات عالمية", `?i wdt:P31 ${SERIES} .`, 220],
  arabTv:   ["series", "مسلسلات عربية", `VALUES ?c { ${ARAB} } ?i wdt:P31 ${SERIES} . ?i wdt:P495 ?c .`, 100],
  turkish:  ["series", "مسلسلات تركية", `?i wdt:P31 ${SERIES} . ?i wdt:P495 wd:Q43 .`, 90],
  korean:   ["series", "مسلسلات كورية", `?i wdt:P31 ${SERIES} . ?i wdt:P495 wd:Q884 .`, 70],
  anime:    ["anime", "أنمي", `?i wdt:P31 wd:Q63952888 .`, 170],
};
const PFX = "PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/> PREFIX wikibase: <http://wikiba.se/ontology#> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> PREFIX schema: <http://schema.org/> ";

async function sparql(body) {
  const r = await get("https://qlever.dev/api/wikidata", { method: "POST", body: new URLSearchParams({ query: PFX + body }), headers: { Accept: "application/sparql-results+json", "Content-Type": "application/x-www-form-urlencoded" } }, 14, 20_000);
  await sleep(3000);
  return r.results.bindings;
}

async function wikiExtracts(lang, titles) {
  const out = {};
  for (const c of chunks(titles, 20)) {
    const u = `https://${lang}.wikipedia.org/w/api.php?` + new URLSearchParams({ action: "query", prop: "extracts", exintro: "1", explaintext: "1", exchars: "900", redirects: "1", titles: c.join("|"), format: "json", formatversion: "2" });
    const r = await get(u);
    const norm = Object.fromEntries([...(r.query.normalized || []), ...(r.query.redirects || [])].map((x) => [x.to, x.from]));
    for (const p of r.query.pages || []) if (p.extract) out[norm[p.title] || p.title] = p.extract.replace(/\s*\n+\s*/g, " ").trim();
    await sleep(1000);
  }
  return out;
}

async function commonsInfo(files) {
  const out = {};
  const strip = (s) => (s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  for (const c of chunks(files, 50)) {
    const u = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", prop: "imageinfo", iiprop: "extmetadata", titles: c.map((f) => "File:" + f).join("|"), format: "json", formatversion: "2" });
    const r = await get(u);
    const norm = Object.fromEntries((r.query.normalized || []).map((x) => [x.to, x.from]));
    for (const p of r.query.pages || []) {
      const m = p.imageinfo?.[0]?.extmetadata; if (!m) continue;
      const name = (norm[p.title] || p.title).replace(/^File:/, "");
      out[name] = { author: strip(m.Artist?.value).slice(0, 80) || undefined, license: strip(m.LicenseShortName?.value) || undefined };
    }
    await sleep(1000);
  }
  return out;
}

const PROPS = ["P136", "P495", "P364", "P57", "P170", "P161", "P577", "P580", "P582", "P2047", "P2437", "P1113", "P345", "P3383", "P18"];

async function fromWikidata() {
  // 1. every list in one query
  const rows = await cached("wd-lists", async () => {
    const parts = Object.entries(WD_LISTS).map(([key, [, , pattern, limit]]) =>
      `{ SELECT ?i ?sl ("${key}" AS ?k) WHERE { { SELECT DISTINCT ?i ?sl WHERE { ${pattern} ?i wikibase:sitelinks ?sl } ORDER BY DESC(?sl) LIMIT ${limit} } } }`);
    return (await sparql(`SELECT ?k ?i ?sl WHERE { ${parts.join(" UNION ")} }`)).map((r) => [r.k.value, r.i.value.split("/").pop(), +r.sl.value]);
  });
  const lists = {}, pop = {}, kindOf = {};
  for (const [key, [kind]] of Object.entries(WD_LISTS)) {
    const mine = rows.filter((r) => r[0] === key).sort((a, b) => b[2] - a[2]);
    lists[key] = mine.map((r) => r[1]);
    for (const [, q, sl] of mine) { pop[q] = sl; kindOf[q] ??= kind; }
    console.log(`  wikidata ${key}: ${mine.length}`);
  }
  const all = Object.keys(pop);
  const V = (qs) => qs.map((q) => "wd:" + q).join(" ");

  // 2. the properties we use, for every title, in one query
  const claims = await cached("wd-claims", async () => {
    const out = {};
    for (const c of chunks(all, 1500)) {
      const r = await sparql(`SELECT ?i ?p ?v WHERE { VALUES ?i { ${V(c)} } VALUES ?p { ${PROPS.map((p) => "wdt:" + p).join(" ")} } ?i ?p ?v }`);
      for (const x of r) {
        const q = x.i.value.split("/").pop(), p = x.p.value.split("/").pop();
        let v = x.v.value;
        if (v.startsWith("http://www.wikidata.org/entity/")) v = v.split("/").pop();
        else if (v.startsWith("http://commons.wikimedia.org/wiki/Special:FilePath/")) v = decodeURIComponent(v.split("/").pop());
        ((out[q] ??= {})[p] ??= []).push(v);
      }
    }
    return out;
  });

  // 3. labels (titles and every referenced genre, country, language, person) plus Wikipedia article titles
  // cast comes unordered: rank people by how many Wikipedias cover them, keep the best known
  const people = await cached("wd-people", async () => {
    const ids = [...new Set(Object.values(claims).flatMap((c) => [...(c.P161 || []), ...(c.P57 || []), ...(c.P170 || [])]))].filter((x) => /^Q\d+$/.test(x)); // skip "unknown value" placeholders
    const out = {};
    for (const c of chunks(ids, 2500)) {
      const r = await sparql(`SELECT ?x ?sl WHERE { VALUES ?x { ${V(c)} } ?x wikibase:sitelinks ?sl }`);
      for (const x of r) out[x.x.value.split("/").pop()] = +x.sl.value;
    }
    return out;
  });
  const famous = (xs, n) => [...new Set(xs)].sort((a, b) => (people[b] ?? 0) - (people[a] ?? 0)).slice(0, n);
  const refIds = new Set(all);
  for (const c of Object.values(claims)) {
    for (const p of ["P136", "P495", "P364"]) (c[p] || []).slice(0, 8).forEach((x) => refIds.add(x));
    for (const p of ["P57", "P170"]) famous(c[p] || [], 3).forEach((x) => refIds.add(x));
    famous(c.P161 || [], 8).forEach((x) => refIds.add(x));
  }
  for (const x of refIds) if (!/^Q\d+$/.test(x)) refIds.delete(x);
  const lab = await cached("wd-labels2", async () => {
    const out = {};
    for (const c of chunks([...refIds], 5000)) {
      const r = await sparql(`SELECT ?x ?l WHERE { VALUES ?x { ${V(c)} } ?x rdfs:label ?l FILTER(LANG(?l) = "ar" || LANG(?l) = "en") }`);
      for (const x of r) { const q = x.x.value.split("/").pop(); (out[q] ??= {})[x.l["xml:lang"]] = x.l.value; }
    }
    return out;
  });
  const wiki = await cached("wd-sitelinks", async () => {
    const out = {};
    const r = await sparql(`SELECT ?i ?w ?n WHERE { VALUES ?i { ${V(all)} } VALUES ?w { <https://ar.wikipedia.org/> <https://en.wikipedia.org/> } ?a schema:about ?i . ?a schema:isPartOf ?w . ?a schema:name ?n }`);
    for (const x of r) (out[x.i.value.split("/").pop()] ??= {})[x.w.value.includes("//ar.") ? "ar" : "en"] = x.n.value;
    return out;
  });
  const L = (q) => lab[q]?.ar || lab[q]?.en;
  const GENRE_FIX = { "دراما تلفزيونية": "دراما", "خيال": "فانتازيا", "بلوغ سن الرشد": "شباب", "مغامرات": "مغامرة", "كوميدية": "كوميدي", "كوميديا": "كوميدي", "متعلّق بالمثليين أو المتحولين": "متعلق بمجتمع الميم", "science fiction television series": "خيال علمي" };
  const genre = (q) => {
    let g = L(q); if (!g) return;
    g = g.replace(/^(فلم|فيلم|أفلام|مسلسل|مسلسلات|أنمي ومانغا|أنمي|برنامج)\s+/u, "").replace(/\s+(تلفزيوني|تلفزيونية)$/u, "").trim();
    g = GENRE_FIX[g] ?? g;
    return /[\u0600-\u06FF]/.test(g) ? g : undefined; // an Arabic site: skip genres with no Arabic name
  };
  const C = (q, p) => claims[q]?.[p] || [];
  const yearOf = (q, ...ps) => { for (const p of ps) { const ys = C(q, p).map((v) => parseInt(v.slice(0, 4))).filter((y) => y > 1880); if (ys.length) return Math.min(...ys); } };
  const numOf = (q, p) => { const v = C(q, p)[0]; return v ? Math.round(parseFloat(v)) || undefined : undefined; };

  // 4. extras from Wikipedia / Commons: skipped if Wikimedia keeps refusing
  const arT = [], enT = [], files = [];
  for (const q of all) {
    if (wiki[q]?.ar) arT.push(wiki[q].ar); else if (wiki[q]?.en) enT.push(wiki[q].en);
    const f = C(q, "P3383")[0] || C(q, "P18")[0]; if (f) files.push(f);
  }
  const soft = async (what, name, f) => { try { return await cached(name, f); } catch (e) { console.warn(`  skipped ${what}: ${e.message}`); return {}; } };
  const arX = await soft("Arabic Wikipedia text", "wp-ar", () => wikiExtracts("ar", arT));
  const enX = await soft("English Wikipedia text", "wp-en", () => wikiExtracts("en", enT));
  const img = await soft("Commons credits", "commons", () => commonsInfo(files));
  console.log(`  text ar ${Object.keys(arX).length}, en ${Object.keys(enX).length}, image credits ${Object.keys(img).length}`);

  const items = [];
  for (const q of all) {
    const title = L(q); if (!title || /^Q\d+$/.test(title)) continue;
    const kind = kindOf[q];
    const arW = wiki[q]?.ar, enW = wiki[q]?.en;
    let overview, overviewSrc;
    if (arW && arX[arW]) { overview = arX[arW]; overviewSrc = { name: "ويكيبيديا العربية", url: `https://ar.wikipedia.org/wiki/${encodeURIComponent(arW.replace(/ /g, "_"))}`, license: "CC BY-SA 4.0" }; }
    else if (enW && enX[enW]) { overview = enX[enW]; overviewSrc = { name: "Wikipedia", url: `https://en.wikipedia.org/wiki/${encodeURIComponent(enW.replace(/ /g, "_"))}`, license: "CC BY-SA 4.0" }; }
    const f0 = C(q, "P3383")[0] || C(q, "P18")[0];
    const file = f0 && img[f0]?.license ? f0 : undefined; // only show images whose licence we can credit
    const fp = file && `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;
    const en = lab[q]?.en;
    items.push({
      id: q.toLowerCase(), src: "wikidata", kind,
      title, en: en && en !== title ? en : undefined,
      year: yearOf(q, "P577", "P580"), endYear: kind !== "movie" ? yearOf(q, "P582") : undefined,
      runtime: kind === "movie" ? numOf(q, "P2047") : undefined,
      seasons: numOf(q, "P2437"), episodes: numOf(q, "P1113"),
      genres: [...new Set(C(q, "P136").map(genre).filter(Boolean))].slice(0, 4),
      countries: [...new Set(C(q, "P495").map(L).filter(Boolean))].slice(0, 3),
      lang: L(C(q, "P364")[0]),
      directors: famous(C(q, "P57").length ? C(q, "P57") : C(q, "P170"), 3).map(L).filter(Boolean),
      cast: famous(C(q, "P161"), 8).map(L).filter(Boolean),
      overview, overviewSrc,
      poster: fp ? `${fp}?width=500` : undefined, backdrop: fp ? `${fp}?width=1280` : undefined,
      imageCredit: file ? { ...img[file], url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}` } : undefined,
      links: [
        C(q, "P345")[0] && { name: "IMDb", url: `https://www.imdb.com/title/${C(q, "P345")[0]}/` },
        arW && { name: "ويكيبيديا", url: `https://ar.wikipedia.org/wiki/${encodeURIComponent(arW.replace(/ /g, "_"))}` },
        { name: "Wikidata", url: `https://www.wikidata.org/wiki/${q}` },
      ].filter(Boolean),
      pop: pop[q],
    });
  }
  const have = new Set(items.map((i) => i.id));
  return { items, lists: Object.fromEntries(Object.entries(WD_LISTS).map(([k, [kind, label]]) => [k, { label, kind, ids: lists[k].map((q) => q.toLowerCase()).filter((i) => have.has(i)) }])) };
}

/* -------------------------------------------------------------------- TMDB */

const TMDB_LISTS = {
  popular:  ["movie", "الأفلام الأكثر شهرة", "movie", { sort_by: "popularity.desc" }, 10],
  top:      ["movie", "الأعلى تقييماً", "movie", { sort_by: "vote_average.desc", "vote_count.gte": "3000" }, 5],
  arab:     ["movie", "أفلام عربية", "movie", { with_original_language: "ar", sort_by: "popularity.desc" }, 5],
  animated: ["movie", "أفلام رسوم متحركة", "movie", { with_genres: "16", sort_by: "popularity.desc" }, 4],
  indian:   ["movie", "أفلام هندية", "movie", { with_original_language: "hi", sort_by: "popularity.desc" }, 3],
  series:   ["series", "مسلسلات عالمية", "tv", { sort_by: "popularity.desc", without_genres: "16" }, 8],
  arabTv:   ["series", "مسلسلات عربية", "tv", { with_original_language: "ar", sort_by: "popularity.desc" }, 5],
  turkish:  ["series", "مسلسلات تركية", "tv", { with_original_language: "tr", sort_by: "popularity.desc" }, 4],
  korean:   ["series", "مسلسلات كورية", "tv", { with_original_language: "ko", sort_by: "popularity.desc" }, 3],
  anime:    ["anime", "أنمي", "tv", { with_original_language: "ja", with_genres: "16", sort_by: "popularity.desc" }, 7],
  animeFilm:["anime", "أفلام أنمي", "movie", { with_original_language: "ja", with_genres: "16", sort_by: "popularity.desc" }, 3],
};

async function fromTmdb(key) {
  const region = process.env.TMDB_REGION || "SA";
  const auth = key.length > 40 ? { headers: { Authorization: `Bearer ${key}` } } : {};
  const api = (path, params = {}) => get(`https://api.themoviedb.org/3${path}?` + new URLSearchParams({ ...(auth.headers ? {} : { api_key: key }), language: "ar", ...params }), auth);
  const lists = {}, seen = new Map();
  for (const [k, [kind, l, type, params, pages]] of Object.entries(TMDB_LISTS)) {
    const ids = [];
    for (let p = 1; p <= pages; p++) {
      const r = await api(`/discover/${type}`, { ...params, include_adult: "false", page: String(p) });
      for (const x of r.results) { const id = `tm${type[0]}${x.id}`; ids.push(id); if (!seen.has(id)) seen.set(id, { type, tid: x.id, kind, pop: Math.round(x.popularity) }); }
      if (p >= r.total_pages) break;
    }
    lists[k] = { label: l, kind, ids: [...new Set(ids)] };
    console.log(`  tmdb ${k}: ${lists[k].ids.length}`);
  }
  const img = (p, s) => (p ? `https://image.tmdb.org/t/p/${s}${p}` : undefined);
  const items = [];
  for (const [id, { type, tid, kind, pop }] of seen) {
    let d;
    try { d = await api(`/${type}/${tid}`, { append_to_response: "credits,watch/providers,translations" }); } catch { continue; }
    const enTr = d.translations?.translations?.find((t) => t.iso_639_1 === "en")?.data;
    const wp = d["watch/providers"]?.results?.[region];
    const prov = (a, how) => (a || []).map((p) => ({ name: p.provider_name, logo: img(p.logo_path, "w92"), how }));
    const isTv = type === "tv";
    items.push({
      id, src: "tmdb", kind,
      title: (isTv ? d.name : d.title) || (isTv ? d.original_name : d.original_title),
      en: (isTv ? d.original_name : d.original_title) !== (isTv ? d.name : d.title) ? (isTv ? d.original_name : d.original_title) : undefined,
      year: parseInt((isTv ? d.first_air_date : d.release_date) || "") || undefined,
      endYear: isTv && d.status === "Ended" ? parseInt(d.last_air_date || "") || undefined : undefined,
      runtime: isTv ? undefined : d.runtime || undefined,
      seasons: isTv ? d.number_of_seasons : undefined, episodes: isTv ? d.number_of_episodes : undefined,
      genres: (d.genres || []).map((g) => g.name).slice(0, 4),
      countries: (d.production_countries || []).map((c) => c.name).slice(0, 3),
      lang: d.original_language,
      directors: isTv ? (d.created_by || []).map((c) => c.name).slice(0, 3) : (d.credits?.crew || []).filter((c) => c.job === "Director").map((c) => c.name).slice(0, 3),
      cast: (d.credits?.cast || []).slice(0, 8).map((c) => c.name),
      overview: d.overview || enTr?.overview || undefined,
      tagline: d.tagline || undefined,
      rating: d.vote_count > 20 ? Math.round(d.vote_average * 10) / 10 : undefined,
      poster: img(d.poster_path, "w500"), backdrop: img(d.backdrop_path, "w1280"),
      providers: wp ? [...prov(wp.flatrate, "اشتراك"), ...prov(wp.free, "مجاني"), ...prov(wp.ads, "مجاني بإعلانات"), ...prov(wp.rent, "إيجار"), ...prov(wp.buy, "شراء")].slice(0, 10) : undefined,
      providersLink: wp?.link,
      links: [
        { name: "TMDB", url: `https://www.themoviedb.org/${type}/${tid}` },
        d.imdb_id && { name: "IMDb", url: `https://www.imdb.com/title/${d.imdb_id}/` },
      ].filter(Boolean),
      pop,
    });
    await sleep(30);
  }
  return { items, lists };
}

/* -------------------------------------------------------------------- main */

async function main() {
  const key = process.env.TMDB_API_KEY?.trim();
  const source = key ? "tmdb" : "wikidata";
  console.log(`catalogue source: ${source}`);
  let data;
  try {
    data = key ? await fromTmdb(key) : await fromWikidata();
    if (data.items.length < 50) throw new Error(`only ${data.items.length} items`);
  } catch (e) {
    console.warn(`fetch failed (${e.message}); keeping the previous catalogue`);
    if (!existsSync(OUT)) await save({ source: "none", updated: null, items: [], lists: {} });
    else await writeIndex(JSON.parse(await readFile(OUT, "utf8")));
    return;
  }
  data.items.sort((a, b) => (b.pop || 0) - (a.pop || 0));
  await save({ source, updated: new Date().toISOString().slice(0, 10), region: key ? process.env.TMDB_REGION || "SA" : undefined, ...data });
  console.log(`saved ${data.items.length} titles`);
}

async function writeIndex(cat) {
  await mkdir(new URL("../public/data/", import.meta.url), { recursive: true });
  const slim = cat.items.map((i) => [i.id, i.kind, i.title, i.en || "", i.year || 0, i.poster || ""]);
  await writeFile(INDEX, JSON.stringify(slim));
}
async function save(cat) {
  await mkdir(new URL("../data/", import.meta.url), { recursive: true });
  await writeFile(OUT, JSON.stringify(cat));
  await writeIndex(cat);
}

main().catch((e) => { console.error(e); process.exit(1); });
