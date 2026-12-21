import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChroniclePage } from "@/components/chronicle-page";
import { parseHash, type View } from "@/components/chronicle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Люси играет: Gothic, WoW, Fallout, Kenshi, TMNT — Ghostpot" },
      {
        name: "description",
        content:
          "Ночные хардкор-прохождения Николая Чичкань. Одна героиня, Люси, идёт через Gothic, World of Warcraft, Fallout, Kenshi, Project Zomboid и TMNT. Книга, песни и записи эфиров.",
      },
      { property: "og:title", content: "Люси играет: Gothic, WoW, Fallout, Kenshi, TMNT — Ghostpot" },
      {
        property: "og:description",
        content:
          "Одна героиня на хардкоре: Gothic, World of Warcraft, Fallout, Kenshi, Project Zomboid и TMNT: Shredder's Revenge. Книга, песни и ночные эфиры.",
      },
    ],
    links: [{ rel: "canonical", href: "https://ghostpot.ru/" }],
  }),
  component: Home,
});

function Home() {
  const [view, setView] = useState<View>({ name: "home" });

  useEffect(() => {
    const sync = () => setView(parseHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return <ChroniclePage view={view} />;
}
