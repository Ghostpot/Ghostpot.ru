import type { Chapter, VideoList } from "./content";
import chaptersJson from "./chapters.json";
import videosJson from "./videos.json";

const chapters = chaptersJson as Chapter[];
const videos = videosJson as Record<string, VideoList[]>;

let memory: Record<string, VideoList[]> | null = null;
let inflight: Promise<Record<string, VideoList[]>> | null = null;

export function loadChapters() {
  return Promise.resolve(chapters);
}

export function loadVideos() {
  if (memory) return Promise.resolve(memory);
  if (typeof fetch !== "function") return Promise.resolve(videos);
  if (!inflight) {
    inflight = (async () => {
      try {
        const res = await fetch("/feeds/videos.json", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === "object" && !Array.isArray(data)) {
            memory = data;
            return data;
          }
        }
      } catch { /* the baked catalog still opens the page */ }
      memory = videos;
      return videos;
    })();
  }
  return inflight;
}

export function platesOf(chapters: Chapter[]) {
  const seen = new Set<string>();
  const list: { src: string; alt: string; text: string }[] = [];
  for (const chapter of chapters) {
    for (const plate of chapter.plates ?? []) {
      if (seen.has(plate.src)) continue;
      seen.add(plate.src);
      const para = chapter.paragraphs?.[plate.after] ?? "";
      list.push({ src: plate.src, alt: plate.alt, text: para || plate.alt });
    }
  }
  return list;
}
