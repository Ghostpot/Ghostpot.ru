import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chronicle";
import { GuideIndex } from "@/components/guides-view";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: "Гайды Gothic, Kenshi, Fallout, WoW и Zomboid — Ghostpot" },
      {
        name: "description",
        content:
          "Короткие уроки с эфиров Люси: Gothic Remake, Kenshi, Fallout, WoW 3.3.5 хардкор, Bannerlord, Project Zomboid и другие игры. Маршруты, лайфхаки и где не умереть.",
      },
    ],
    links: [{ rel: "canonical", href: "https://ghostpot.ru/guides" }],
  }),
  component: function GuidesPage() {
    return (
      <Shell view={{ name: "law" }} guides>
        <GuideIndex />
      </Shell>
    );
  },
});