import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChroniclePage } from "@/components/chronicle-page";
import { parseHash, type View } from "@/components/chronicle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ghostpot — эфиры, Люси и книга" },
      {
        name: "description",
        content:
          "Ночные игровые эфиры Николая Чичкань. Люси, 25 лет, проходит миры на хардкоре: книга в двух томах, песни и архив записей.",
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
