import worldsJson from "./worlds.json" with { type: "json" };
import { guides, GUIDE_PUBLISHED } from "./guides.ts";

export const ORIGIN = "https://ghostpot.ru";
export const SITEMAP_UPDATED = "2026-12-09";

type World = { name: string; text?: string };

const worlds = worldsJson as World[];

export const WORLD_SLUGS: Record<string, string> = {
  "Готика": "gothic",
  "Кальрадия": "calradia",
  Pathfinder: "pathfinder",
  "Path of Exile": "path-of-exile",
  "Tomb Raider": "tomb-raider",
  Fallout: "fallout",
  "Кенши": "kenshi",
  "Пандора": "pandora",
  Quake: "quake",
  "Сектор Неизвестный": "sector-unknown",
  NOLF: "nolf",
  "Space Rangers": "space-rangers",
  "Азерот": "azeroth",
  "PROJECT ZOMBOID": "project-zomboid",
  "Нью-Йорк": "new-york",
};

export type SiteView = { name: string; id?: string };

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  view: SiteView;
};

const SECTIONS: SeoPage[] = [
  {
    path: "worlds",
    title: "Миры Люси — Ghostpot",
    description: "Пятнадцать игровых вселенных Люси: Готика, Кальрадия, Азерот, Кенши, Fallout, Zomboid, Нью-Йорк и другие. В каждом мире своё тело, те же уши и своя полка записей.",
    view: { name: "worlds" },
  },
  {
    path: "book",
    title: "Книга о Люси — три тома — Ghostpot",
    description: "Роман о рысьеухой Люси в трёх томах: «Моя история», «Штормград» и «Тёмный портал». Хардкорный Азерот, озвучка первых томов и место, на котором ты остановился.",
    view: { name: "book" },
  },
  {
    path: "music",
    title: "Музыка Люси — песни ночных эфиров — Ghostpot",
    description: "Саундтрек путешествий Люси: песни по ночным эфирам и альбомы миров. Плеер остаётся внизу, даже если уйти читать книгу.",
    view: { name: "music" },
  },
  {
    path: "gallery",
    title: "Галерея Люси — портреты и кадры миров — Ghostpot",
    description: "Портреты Люси из пройденных миров, иллюстрации к главам романа и кадры банной шапки с прорезями под рысьи уши.",
    view: { name: "gallery" },
  },
  {
    path: "hat",
    title: "Банная шапка «Двойная природа» — Ghostpot",
    description: "Банная шапка ручной вязки из альпаки, мериноса, хлопка и конопли. На заказ из Новосибирска, с прорезями под уши и льняным мешочком.",
    view: { name: "shop" },
  },
  {
    path: "lucy",
    title: "Люси — героиня Ghostpot",
    description: "Люси, 25 лет, рост 172 см, рысьи уши и шрам на скуле. Одна героиня на десятки игровых миров: паспорт, характер и её песни.",
    view: { name: "lucy" },
  },
  {
    path: "streams",
    title: "Эфиры и записи Ghostpot",
    description: "Архив ночных стримов Ghostpot на YouTube, RuTube и VK Видео. Записи разложены по мирам. Если YouTube не открывается, те же ночи лежат на зеркалах.",
    view: { name: "streams" },
  },
  {
    path: "programs",
    title: "Речь — мультичат и переводчик для стримов — Ghostpot",
    description: "Бесплатная программа «Речь» для Windows: общий чат площадок, озвучка сообщений и перевод выделенного текста в игре прямо на стриме.",
    view: { name: "programs" },
  },
  {
    path: "about",
    title: "Николай Чичкань — Ghostpot",
    description: "Николай Чичкань, Новосибирск. Ночные эфиры, книга о Люси, песни, программа «Речь» и банные шапки, связанные вручную.",
    view: { name: "about" },
  },
];

function clip(text: string, max = 170) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trim().replace(/[,:;—–-]+$/, "")}…`;
}

export function worldSlug(name: string) {
  return WORLD_SLUGS[name] ?? "";
}

export function worldBySlug(slug: string) {
  const name = Object.entries(WORLD_SLUGS).find(([, value]) => value === slug)?.[0];
  return name ? worlds.find((world) => world.name === name) : undefined;
}

export function pathOf(view: SiteView) {
  if (view.name === "home") return "/";
  if (view.name === "shop") return "/hat";
  if (view.name === "world" && view.id) {
    const slug = worldSlug(view.id);
    return slug ? `/worlds/${slug}` : null;
  }
  if (SECTIONS.some((page) => page.path === view.name)) return `/${view.name}`;
  return null;
}

export function pageFromSplat(splat: string): SeoPage | null {
  const path = splat.replace(/^\/+|\/+$/g, "");
  if (path === "shop") return SECTIONS.find((page) => page.path === "hat") ?? null;
  const section = SECTIONS.find((page) => page.path === path);
  if (section) return section;
  const match = path.match(/^worlds\/([^/]+)$/);
  if (!match) return null;
  const world = worldBySlug(decodeURIComponent(match[1]));
  if (!world) return null;
  return {
    path: `worlds/${match[1]}`,
    title: `${world.name} — мир Люси — Ghostpot`,
    description: clip(world.text || `Прохождение мира «${world.name}» героиней Люси на ночных эфирах Ghostpot.`),
    view: { name: "world", id: world.name },
  };
}

export function sitemapEntries() {
  const pages: { loc: string; lastmod: string }[] = [
    { loc: `${ORIGIN}/`, lastmod: SITEMAP_UPDATED },
    ...SECTIONS.map((page) => ({ loc: `${ORIGIN}/${page.path}`, lastmod: SITEMAP_UPDATED })),
    ...worlds.map((world) => ({ loc: `${ORIGIN}/worlds/${worldSlug(world.name)}`, lastmod: SITEMAP_UPDATED })),
    { loc: `${ORIGIN}/guides`, lastmod: GUIDE_PUBLISHED },
    ...guides.map((guide) => ({ loc: `${ORIGIN}/guides/${guide.slug}`, lastmod: GUIDE_PUBLISHED })),
  ];
  return pages;
}
