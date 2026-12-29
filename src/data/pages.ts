import worldsJson from "./worlds.json" with { type: "json" };
import { guides, GUIDE_PUBLISHED } from "./guides.ts";

export const ORIGIN = "https://ghostpot.ru";
export const SITEMAP_UPDATED = "2026-12-29";

type World = { name: string; text?: string };

const worlds = worldsJson as World[];

const WORLD_SEO: Record<string, { title: string; description: string }> = {
  "Готика": {
    title: "Gothic: Люси в колонии без оружия — Ghostpot",
    description: "Хардкор Gothic и Gothic 1 Remake. Люси просыпается в Долине Рудников без оружия: старый лагерь, руда, отмычки и замок. Записи эфиров и песни колонии.",
  },
  "Кальрадия": {
    title: "Bannerlord: Люси от наёмницы до лорда — Ghostpot",
    description: "Mount & Blade II: Bannerlord. Люси в Кальрадии ведёт отряд через степь и битвы, где один плохой приказ сливает кампанию. Прохождение и песни мира.",
  },
  Pathfinder: {
    title: "Pathfinder Kingmaker: Люси и Вордакай — Ghostpot",
    description: "Pathfinder: Kingmaker. Украденные земли, Варнхолд и гробница Вордакая. Как Люси удерживает королевство и не устраивает гоблинскую вечеринку каждый вечер.",
  },
  "Path of Exile": {
    title: "Path of Exile: один день изгнанницы Люси — Ghostpot",
    description: "Path of Exile на Рэкласте. Люси проживает один день изгнанницы: что успеть до собора, пока заезд не закрылся. Кадры мира и записи ночи.",
  },
  "Tomb Raider": {
    title: "Rise of the Tomb Raider: Сибирь и Люси — Ghostpot",
    description: "Rise of the Tomb Raider. Заснеженная Сибирь, геотермальная долина и Баба Яга. Люси лезет в гробницы и старается не замёрзнуть по дороге.",
  },
  Fallout: {
    title: "Fallout: пустошь, Гейгер и Люси — Ghostpot",
    description: "Цикл Fallout от первой части до пустоши. Радскорпионы, Ян, Братство, Нью-Рино и счётчик Гейгера. Люси выживает с пустой миской и сухим юмором.",
  },
  "Кенши": {
    title: "Kenshi: кандалы, песок и одна жизнь — Ghostpot",
    description: "Kenshi на хардкоре. Люси начинает в кандалах, берёт арбалет и выходит за ворота. Песок, туманники и дни, которые нельзя откатить.",
  },
  "Пандора": {
    title: "Borderlands 2: Люси на Пандоре — Ghostpot",
    description: "Borderlands 2. Старт на Пандоре так, чтобы не слить заезд в первый перестрел. Хранилища, наёмники и записи эфиров Люси.",
  },
  Quake: {
    title: "Quake II: Строггос, когда лечиться нечем — Ghostpot",
    description: "Quake II на планете Строггос. Классический шутер, в котором Люси идёт дальше, даже когда аптечки кончились. Короткие ночи и кадры мира.",
  },
  "Сектор Неизвестный": {
    title: "Sector Unknown: станция TX930 и Люси — Ghostpot",
    description: "Sector Unknown. Выживание на краю галактики: заброшенная станция, корабль TX930 и планета-океан. Люси ищет выход, пока станция хочет её съесть.",
  },
  NOLF: {
    title: "No One Lives Forever: шпионские ночи Люси — Ghostpot",
    description: "No One Lives Forever. Шпионский боевик шестидесятых: Марокко, Гамбург, лазерная акробатика. Люси идёт по миссиям там, где ошибка стоит жизни.",
  },
  "Space Rangers": {
    title: "Космические рейнджеры: Люси среди звёзд — Ghostpot",
    description: "Space Rangers HD. Корабль, тишина и дальние системы. Люси летает в «Космических рейнджерах» на повышенной сложности и поёт про свет среди звёзд.",
  },
  "Азерот": {
    title: "WoW 3.3.5 хардкор: жрица Люси без танка — Ghostpot",
    description: "World of Warcraft: Wrath of the Lich King на Sirus и Circle. Одна жизнь: смерть обнуляет историю. Люси — эльфийка-жрица и идёт в подземелья без танка.",
  },
  "PROJECT ZOMBOID": {
    title: "Project Zomboid без сейва — ночи Люси — Ghostpot",
    description: "Project Zomboid с одной жизнью. Лес, кролик, дом лесника и костёр без спичек. Люси выживает без сейва: еда, гигиена и почему нельзя бежать на толпу.",
  },
  "Нью-Йорк": {
    title: "TMNT Shredder's Revenge: Люси одна против Фут — Ghostpot",
    description: "Teenage Mutant Ninja Turtles: Shredder's Revenge. Заезд закрыт: Люси в жёлтом комбинезоне зачистила Нью-Йорк одна. Книга «Месть Шреддера» дописана до Статуи Тирании.",
  },
  "Квазиморф": {
    title: "Quasimorph: Люси берёт контракт ЧВК — Ghostpot",
    description: "Quasimorph. Люси — клон 4471 на корабле «Магнум»: жёлтый комбинезон, саботаж на «Гелиос-7» и правило, что смерть здесь всего лишь строчка в отчёте. Первая часть хроники уже на полке.",
  },
  "Дабл Драгон": {
    title: "Double Dragon Gaiden: короли помойки — Люси — Ghostpot",
    description: "Double Dragon Gaiden: Rise of the Dragons. Заезд закрыт. Книга «Короли помойки»: Люси в теле Мариан проходит Крепость Убийц, клан Окада, Royals, свалку Triangle и ратушу.",
  },
};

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
  "Квазиморф": "quasimorph",
  "Дабл Драгон": "double-dragon",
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
    title: "Игры Люси: Gothic, WoW, TMNT, Quasimorph — Ghostpot",
    description: "Семнадцать прохождений одной героини. Gothic, World of Warcraft, Kenshi, Fallout, Project Zomboid, закрытые TMNT и Double Dragon, и текущий заезд Quasimorph.",
    view: { name: "worlds" },
  },
  {
    path: "book",
    title: "Книги Люси: WoW, TMNT и Короли помойки — Ghostpot",
    description: "Три тома по World of Warcraft, «Месть Шреддера» по TMNT, «Короли помойки» по Double Dragon и начатые «Хроники Люси» по Quasimorph.",
    view: { name: "book" },
  },
  {
    path: "music",
    title: "Песни по играм: Gothic, WoW, Fallout — Люси — Ghostpot",
    description: "Саундтрек ночных эфиров. Песни по Gothic, Азероту, Fallout и другим мирам Люси. Плеер остаётся включённым, даже если уйти читать книгу.",
    view: { name: "music" },
  },
  {
    path: "gallery",
    title: "Кадры прохождений Люси: от Gothic до TMNT — Ghostpot",
    description: "Портреты и скрины миров Люси: колония Gothic, пустошь Fallout, песок Kenshi, жёлтый Нью-Йорк и тёмный корабль Quasimorph.",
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
    title: "Люси — одна на Gothic, WoW, Fallout и Kenshi — Ghostpot",
    description: "Рысьеухая Люси, 25 лет. Один характер на десятки игр: Gothic, World of Warcraft, Fallout, Kenshi, закрытый Нью-Йорк и контракт ЧВК в Quasimorph.",
    view: { name: "lucy" },
  },
  {
    path: "streams",
    title: "Записи прохождений: Quasimorph, WoW, TMNT — Ghostpot",
    description: "Ночные эфиры Люси на YouTube, RuTube и VK. Сейчас в эфире Quasimorph: контракт ЧВК, вылазки и корабль. Рядом закрытый TMNT, хардкор WoW и Project Zomboid без сейва.",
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
  const seo = WORLD_SEO[world.name];
  return {
    path: `worlds/${match[1]}`,
    title: seo?.title ?? `${world.name}: прохождение Люси — Ghostpot`,
    description: seo?.description ?? clip(world.text || `Прохождение «${world.name}» героиней Люси на ночных эфирах Ghostpot.`),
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
