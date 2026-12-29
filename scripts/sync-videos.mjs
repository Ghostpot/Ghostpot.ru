// Pulls new Ghostpot recordings into a local cache the site reads at /feeds/videos.json.
// Sources: VK Video Live, YouTube channel RSS, RuTube public API. No tokens.
// Cron, every 2 hours, on the server:
// node /opt/ghostpot-new/scripts/sync-videos.mjs --out /opt/ghostpot/public/feeds/videos.json
import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const YT_CHANNEL = "UCSEgw1Ws8L2nZdMSl-AWykQ";
const RUTUBE_AUTHOR = "42619609";
const VK_BLOG = "ghostpot";
const ROOT = resolve(import.meta.dirname, "..");
const BASE_FILE = resolve(ROOT, "src/data/videos.json");

const outArg = process.argv.indexOf("--out");
const OUT = resolve(outArg >= 0 ? process.argv[outArg + 1] : resolve(ROOT, "public/feeds/videos.json"));

const RULES = [
  ["Готика", /gothic|готик/i],
  ["Кальрадия", /bannerlord|кальради/i],
  ["Pathfinder", /pathfinder/i],
  ["Path of Exile", /path of exile|\bpoe\b/i],
  ["Tomb Raider", /tomb raider/i],
  ["Fallout", /fallout/i],
  ["Кенши", /kenshi|кенши/i],
  ["Пандора", /borderlands|пандор/i],
  ["Quake", /quake/i],
  ["Сектор Неизвестный", /sector unknown|сектор неизвест/i],
  ["NOLF", /nolf|no one lives forever/i],
  ["Space Rangers", /space rangers|космическ\S*\s+рейнджер|доминатор/i],
  ["PROJECT ZOMBOID", /project zomboid|zomboid|spiffo/i],
  ["Дабл Драгон", /double dragon|rise of the dragons|дабл драгон|двойн\S+ дракон|корол\S+ помойк/i],
  ["Квазиморф", /quasimorph|квазиморф/i],
  ["Нью-Йорк", /tmnt|shredder|teenage mutant|ninja turtles|шреддер|черепашк|нью-йорк|клан фут/i],
  ["Азерот", /азерот|\bwow\b|warcraft|sirus|нордскол|запредель|книга\s*[1-5]/i],
];

const HOST_LABEL = { youtube: "YouTube", rutube: "RuTube", vk: "VK Видео" };

function cleanTitle(title) {
  const raw = String(title || "").replace(/\s+/g, " ").trim();
  const cut = raw.indexOf("#");
  const base = (cut < 0 ? raw : raw.slice(0, cut)).replace(/[\s|·\-–—]+$/u, "").trim();
  return base || raw;
}

function ruDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Moscow",
  }).format(date).replace(/\s*г\./, "");
}

function worldOf(text) {
  const hay = String(text || "");
  for (const [name, rule] of RULES) {
    if (rule.test(hay)) return name;
  }
  return "Прочее";
}

function videoKey(href) {
  try {
    const url = new URL(href);
    const host = url.hostname;
    if (host.includes("youtu.be")) return `yt:${url.pathname.split("/").filter(Boolean)[0] || href}`;
    if (host.includes("youtube.com")) {
      const id = url.searchParams.get("v") || url.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/)?.[1];
      if (id) return `yt:${id}`;
    }
    if (host.includes("rutube.ru")) {
      const id = url.pathname.match(/\/video\/([^/]+)/)?.[1];
      if (id) return `rt:${id}`;
    }
    const uuid = href.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    if (uuid && (host.includes("vk") || host.includes("vkvideo"))) return `vk:${uuid[0].toLowerCase()}`;
  } catch { /* keep the raw href */ }
  return `url:${href}`;
}

async function grab(url) {
  const res = await fetch(url, {
    headers: {
      "user-agent": "GhostpotSync/1.0",
      accept: "application/json, application/xml, text/xml, */*",
      referer: "https://live.vkvideo.ru/",
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function fromYouTube() {
  const xml = await grab(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL}`);
  const items = [];
  for (const chunk of xml.split("<entry>").slice(1)) {
    const id = chunk.match(/<yt:videoId>([^<]+)/)?.[1];
    const title = chunk.match(/<title>([^<]*)/)?.[1];
    const published = chunk.match(/<published>([^<]+)/)?.[1];
    if (!id || !title) continue;
    items.push({
      host: "youtube",
      title: cleanTitle(decode(title)),
      href: `https://www.youtube.com/watch?v=${id}`,
      poster: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      date: ruDate(published),
      stamp: Date.parse(published) || 0,
      hint: title,
    });
  }
  return items;
}

function decode(value) {
  const named = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'" };
  return String(value).replace(new RegExp("&(#x?[0-9a-f]+|[a-z]+);", "gi"), (all, body) => {
    const key = body.toLowerCase();
    if (named[key]) return named[key];
    if (key[0] !== "#") return all;
    const code = key[1] === "x" ? Number.parseInt(key.slice(2), 16) : Number.parseInt(key.slice(1), 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : all;
  });
}

async function fromRutube() {
  const items = [];
  for (let page = 1; page <= 15; page += 1) {
    const data = JSON.parse(await grab(`https://rutube.ru/api/video/person/${RUTUBE_AUTHOR}/?page=${page}`));
    for (const video of data.results || []) {
      if (!video.id || !video.title || video.is_hidden) continue;
      items.push({
        host: "rutube",
        title: cleanTitle(video.title),
        href: video.video_url || `https://rutube.ru/video/${video.id}/`,
        poster: video.thumbnail_url || "",
        date: ruDate(video.created_ts || video.publication_ts),
        stamp: Date.parse(video.created_ts || video.publication_ts || "") || 0,
        hint: `${video.title} ${video.category?.name || ""}`,
      });
    }
    if (!data.has_next) break;
  }
  return items;
}

async function fromVk() {
  const items = [];
  let offset = 0;
  for (let page = 0; page < 40; page += 1) {
    const data = JSON.parse(await grab(`https://api.live.vkvideo.ru/v1/blog/${VK_BLOG}/public_video_stream/record/?limit=50&offset=${offset}`));
    const records = data?.data?.records || [];
    for (const record of records) {
      if (!record.id || record.isHidden || !record.title) continue;
      let category = record.category;
      if (typeof category === "string") {
        try { category = JSON.parse(category); } catch { category = null; }
      }
      items.push({
        host: "vk",
        title: cleanTitle(record.title),
        href: `https://live.vkvideo.ru/${VK_BLOG}/record/${record.id}`,
        poster: record.previewUrl || "",
        date: ruDate((record.createdAt || record.startTime || 0) * 1000),
        stamp: (record.createdAt || record.startTime || 0) * 1000,
        hint: `${record.title} ${category?.title || ""}`,
      });
    }
    if (data?.extra?.isLast || !records.length) break;
    offset = Number(data.extra?.offset ?? offset + records.length);
  }
  return items;
}

function patchExisting(catalog, item) {
  const key = videoKey(item.href);
  for (const lists of Object.values(catalog)) {
    for (const list of lists || []) {
      for (const video of list.videos || []) {
        if (videoKey(video.href) !== key) continue;
        if (video.note) return false;
        let changed = false;
        if (item.title && item.title !== video.title) {
          video.title = item.title;
          changed = true;
        }
        if (item.poster && item.poster !== video.poster) {
          video.poster = item.poster;
          changed = true;
        }
        if (item.date && item.date !== video.date) {
          video.date = item.date;
          changed = true;
        }
        return changed;
      }
    }
  }
  return false;
}
function indexCatalog(catalog) {
  const seen = new Set();
  for (const lists of Object.values(catalog)) {
    for (const list of lists || []) {
      for (const video of list.videos || []) seen.add(videoKey(video.href));
    }
  }
  return seen;
}

function place(catalog, item) {
  const world = worldOf(item.hint);
  const name = `${HOST_LABEL[item.host]} · ${world}`;
  const lists = catalog[world] || (catalog[world] = []);
  let list = lists.find((entry) => entry.name === name);
  if (!list) {
    list = { name, href: item.href, videos: [] };
    lists.unshift(list);
  }
  list.videos.unshift({
    title: item.title,
    href: item.href,
    poster: item.poster,
    note: "",
    date: item.date,
  });
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return null;
  }
}

const base = (await readJson(OUT)) || (await readJson(BASE_FILE)) || {};
const seen = indexCatalog(base);
const fresh = [];
const sources = [
  ["youtube", fromYouTube],
  ["rutube", fromRutube],
  ["vk", fromVk],
];
for (const [name, load] of sources) {
  try {
    const rows = await load();
    fresh.push(...rows);
    console.log(`${name}: ${rows.length}`);
  } catch (error) {
    console.error(`${name} failed:`, error.message);
  }
}
function hostOf(href) {
  const value = String(href || "");
  if (value.includes("rutube")) return "rutube";
  if (value.includes("vk")) return "vk";
  return "youtube";
}

function rehome(catalog) {
  const loose = catalog["Прочее"];
  if (!loose) return 0;
  let moved = 0;
  for (const list of loose) {
    const stay = [];
    for (const video of list.videos || []) {
      const hint = `${video.title || ""} ${video.note || ""}`;
      const world = worldOf(hint);
      if (world === "Прочее") {
        stay.push(video);
        continue;
      }
      place(catalog, {
        host: hostOf(video.href),
        title: video.title,
        href: video.href,
        poster: video.poster,
        date: video.date,
        hint,
      });
      moved += 1;
    }
    list.videos = stay;
  }
  catalog["Прочее"] = loose.filter((list) => list.videos?.length);
  if (!catalog["Прочее"].length) delete catalog["Прочее"];
  return moved;
}

fresh.sort((a, b) => a.stamp - b.stamp);
let added = 0;
let refreshed = 0;
for (const item of fresh) {
  const key = videoKey(item.href);
  if (seen.has(key)) {
    if (patchExisting(base, item)) refreshed += 1;
    continue;
  }
  seen.add(key);
  place(base, item);
  added += 1;
}
const moved = rehome(base);
await mkdir(dirname(OUT), { recursive: true });
const tmp = `${OUT}.tmp`;
await writeFile(tmp, JSON.stringify(base));
await rename(tmp, OUT);
const counts = Object.fromEntries(Object.entries(base).map(([name, lists]) => [name, lists.reduce((sum, list) => sum + list.videos.length, 0)]));
console.log(`added ${added}, refreshed ${refreshed}, moved ${moved}, worlds ${JSON.stringify(counts)}`);
