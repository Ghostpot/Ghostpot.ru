import worldsJson from "./worlds.json";
import chapterIndexJson from "./chapter-index.json";
import videoCountsJson from "./video-counts.json";
import partyJson from "./party.json";

export const ORIGIN = "https://ghostpot.ru";

const LOCAL = new Set([
  "/brand/ghostpot-word.webp",
  "/brand/book.webp",
  "/brand/hero-photo.webp",
  "/brand/gallery-lucy.webp",
  "/brand/hungry.webp",
  "/brand/nikolay.webp",
  "/brand/worlds/new-york.webp",
  "/brand/worlds/new-york-kick.webp",
  "/brand/worlds/new-york-metro.webp",
  "/brand/worlds/quasimorph.webp",
  "/brand/worlds/quasimorph-corridor.webp",
  "/brand/worlds/quasimorph-bridge.webp",
  "/brand/worlds/double-dragon.webp",
  "/brand/worlds/double-dragon-casino.webp",
  "/brand/worlds/double-dragon-hall.webp",
  "/chronicle/music/oblaka.mp3",
  "/chronicle/music/kryshi.mp3",
  "/chronicle/music/koroli.mp3",
  "/chronicle/tome/ny-m1.webp",
  "/chronicle/tome/ny-m3.webp",
  "/chronicle/tome/ny-m6.webp",
  "/chronicle/tome/ny-m13.webp",
]);

export function media(src: string) {
  if (!src) return "";
  if (src.startsWith("http") || LOCAL.has(src.split("?")[0])) return src;
  return `${ORIGIN}${src}`;
}

export type Track = {
  title: string;
  length: string;
  note?: string;
  src?: string;
};

export type Playlist = {
  name: string;
  youtube?: string;
  rutube?: string;
};

export type World = {
  name: string;
  mark: string;
  live: boolean;
  album: string;
  cover: string;
  sleeve?: string;
  text: string;
  lead?: string;
  game: string;
  lived: string;
  diary?: string;
  tricks?: { title: string; text: string }[];
  frames?: { src: string; alt: string }[];
  youtube?: string;
  rutube?: string;
  lists: Playlist[];
  tracks: Track[];
};

export type ChapterMeta = {
  id: string;
  numeral: string;
  title: string;
  kicker: string;
  dek: string;
  count: number;
};

export type Chapter = {
  id: string;
  numeral: string;
  title: string;
  kicker: string;
  dek: string;
  paragraphs: string[];
  plates: { after: number; alt: string; src: string }[];
};

export type VideoItem = {
  title: string;
  href: string;
  poster: string;
  note: string;
  date?: string;
};

export type VideoList = {
  name: string;
  href: string;
  videos: VideoItem[];
};

export type Gear = { k: string; v: string; icon: string };
export type Profile = {
  name: string;
  title: string;
  className: string;
  classIcon?: string;
  portrait: string;
  alt: string;
  note: string;
  gear?: Gear[];
  spells?: Gear[];
};

export const worlds = worldsJson as World[];
export const chapterIndex = chapterIndexJson as ChapterMeta[];
export const videoCounts = videoCountsJson as Record<string, number>;
export const party = partyJson as Profile[];

export type Playable = {
  title: string;
  world: string;
  src: string;
  cover: string;
  length: string;
  note: string;
};

export const catalog: Playable[] = worlds.flatMap((world) =>
  world.tracks
    .filter((track) => track.src)
    .map((track) => ({
      title: track.title,
      world: world.name,
      src: track.src as string,
      cover: world.sleeve || world.cover,
      length: track.length,
      note: track.note ?? "",
    })),
);

export const lucySongs: Playable[] = [
  {
    title: "Плывут облака",
    world: "Люси",
    src: "/chronicle/music/oblaka.mp3",
    cover: "/chronicle/music/sleeves/lucy.jpg",
    length: "3:37",
    note: "Вечер, чат шумит. Облака плывут над стримом и не спрашивают, сколько зрителей.",
  },
  {
    title: "Ни то",
    world: "Люси",
    src: "/chronicle/music/nito.mp3",
    cover: "/chronicle/music/sleeves/lucy.jpg",
    length: "2:31",
    note: "Косичка криво, носки как жуки. Хотелось лето, а всё не то.",
  },
  {
    title: "Сон",
    world: "Люси",
    src: "/chronicle/music/son.mp3",
    cover: "/chronicle/music/sleeves/lucy.jpg",
    length: "4:30",
    note: "В метро, в пробке и в кресле. Нет сил оторваться и вернуться из сказки.",
  },
  {
    title: "Сделай это сам",
    world: "Люси",
    src: "/chronicle/music/sdelay.mp3",
    cover: "/chronicle/music/sleeves/lucy.jpg",
    length: "2:24",
    note: "Не жди подарков от судьбы и богов — бери всё в свои руки и пробивайся сама.",
  },
];

catalog.push(...lucySongs);

export const nights = [
  {
    when: "5 октября 2026, ночь",
    where: "PROJECT ZOMBOID",
    note: "Около трёх часов, без сейва.",
  },
  {
    when: "28 сентября 2026, ночь",
    where: "PROJECT ZOMBOID",
    note: "Мёртвые и бандиты. Первая часть той жизни.",
  },
  {
    when: "Эфир без даты на афише",
    where: "Азерот",
    note: "Книга 2, WoW Сирус, хардкор. Точное время — только в Telegram.",
  },
];

export const channels = [
  { name: "YouTube", href: "https://www.youtube.com/@gh0stpot", note: "Записи и шорты", main: true },
  { name: "Rutube", href: "https://rutube.ru/channel/42619609/", note: "Записи" },
  { name: "GoodGame", href: "https://goodgame.ru/Ghostpot", note: "Эфир" },
  { name: "Twitch", href: "https://www.twitch.tv/ghostpot", note: "Эфир", main: true },
  { name: "Trovo", href: "https://trovo.live/s/Ghostpot", note: "Эфир" },
  { name: "Kick", href: "https://kick.com/ghostpot", note: "Эфир" },
  { name: "DLive", href: "https://dlive.tv/Ghostpot", note: "Эфир" },
  { name: "Steam", href: "https://steamcommunity.com/broadcast/watch/76561198059361723", note: "Трансляция" },
  { name: "Boosty", href: "https://boosty.to/ghostpot", note: "Поддержать", main: true },
  { name: "W.TV", href: "https://w.tv/ghostpot", note: "Эфир" },
  { name: "Дзен", href: "https://dzen.ru/ghostpot", note: "Записи" },
  { name: "VK Видео", href: "https://live.vkvideo.ru/ghostpot", note: "Трансляции и записи", main: true },
];

export const links = {
  telegram: "https://t.me/ghostpotplay",
  max: "https://max.ru/channel_Ghostpot",
  mail: "mailto:nikolay@whitebunny.ru",
  email: "nikolay@whitebunny.ru",
  boosty: "https://boosty.to/ghostpot",
  alerts: "https://www.donationalerts.com/r/ghostpot_play",
  twitch: "https://www.twitch.tv/ghostpot",
  vkArchive: "https://vkvideo.ru/@club226635413",
};

export const skills = [
  { name: "Сайт", note: "Создан и сверстан вручную как дом для всех миров Люси." },
  { name: "Эфиры", note: "Ночные прохождения игр без спешки и суеты." },
  { name: "Книга", note: "Главы пишутся по следам каждого завершённого стрима." },
  { name: "Музыка", note: "Песни и темы, рождённые из атмосферы пройденных игр." },
  { name: "Опыт", note: "40 лет, полёт нормальный." },
  { name: "Ремесло и софт", note: "Своя программа «Речь» для стримеров и банные шапки ручной вязки из Новосибирска." },
];

export const passport: [string, string][] = [
  ["Имя", "Люси"],
  ["Возраст", "25"],
  ["Рост", "172 см"],
  ["Уши", "Рысьи (появились после стычки с мутировавшей рысью на выходе из Убежища 13 в Fallout 1 и с тех пор переходят с ней из мира в мир)."],
  ["Лицо", "Одно и то же в каждом мире, со шрамом на скуле."],
  ["Характер", "Циничный, саркастичный, местами откровенно пофигистичный — на спасательницу мира и «пушистую девочку» не тянет от слова совсем."],
  ["Как попадает в мир", "Без снаряжения и памяти о прошлых победах — просыпается там, куда выбросит портал, и сама решает, по каким правилам играть дальше."],
  ["Что не меняется", "Голос, чувство юмора, привычка шутить, когда страшно, и артефакты-осколки, которые она уносит с собой."],
];

export const hatShots = [
  { src: "/shop/lucy-1.jpg", alt: "Проверка в парной: шерстяная банная шапка со специальными прорезями под уши." },
  { src: "/shop/hat-real.jpg", alt: "Реальная шапка вживую — именно по ней рисовались арты для Люси." },
  { src: "/shop/lucy-2.jpg", alt: "Крупный план: ручная вязка и плотная посадка, чтобы уши не мёрзли и не мялись." },
  { src: "/shop/lucy-3.jpg", alt: "Полный комплект: шапка и льняной мешочек для хранения." },
  { src: "/shop/lucy-4.jpg", alt: "После бани: тест на комфорт пройден." },
];

export function videoCount(name: string) {
  return videoCounts[name] ?? 0;
}

export function chapterLabel(chapter: { numeral: string; title: string; kicker: string; dek?: string }) {
  if (!chapter.title || chapter.title === chapter.kicker) return chapter.title || chapter.kicker;
  const blurb = openingOf(chapter.dek || "");
  return blurb ? `${chapter.numeral}. ${blurb}` : `${chapter.numeral}. ${chapter.title}`;
}

function openingOf(dek: string) {
  let line = dek.replace(/^[\s—–-]+/, "").trim();
  const sentence = line.split(/(?<=[.!?])\s/)[0] || line;
  line = sentence.replace(/[.…]+$/, "").trim();
  const comma = line.indexOf(",");
  if (comma >= 12 && comma <= 42) line = line.slice(0, comma);
  if (line.length > 40) {
    const cut = line.slice(0, 40);
    const space = cut.lastIndexOf(" ");
    line = (space > 12 ? cut.slice(0, space) : cut).trim();
  }
  const small = new Set(["у", "в", "на", "с", "и", "к", "от", "по", "за", "из", "до", "не", "о", "а", "но", "что", "как", "это"]);
  const words = line.split(/\s+/);
  while (words.length > 2 && small.has(words[words.length - 1].toLowerCase().replace(/[«»".,—–-]/g, ""))) words.pop();
  line = words.join(" ");
  return line.length >= 8 ? line : "";
}

export function volumes() {
  const order: string[] = [];
  const map = new Map<string, ChapterMeta[]>();
  for (const chapter of chapterIndex) {
    const key = chapter.kicker || "Книга";
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key)!.push(chapter);
  }
  return order.map((name) => ({ name, chapters: map.get(name)! }));
}
