import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Shell } from "@/components/chronicle";
import { ChroniclePage } from "@/components/chronicle-page";
import { pageFromSplat } from "@/data/pages";
import type { View } from "@/components/chronicle";

export const Route = createFileRoute("/$")({
  loader: ({ params }) => {
    const page = pageFromSplat(params._splat ?? "");
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: loaderData.title },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description },
        ]
      : [{ title: "Страница не найдена — Ghostpot" }],
    links: loaderData ? [{ rel: "canonical", href: `https://ghostpot.ru/${loaderData.path}` }] : [],
  }),
  notFoundComponent: () => (
    <Shell view={{ name: "home" }}>
      <section>
        <p className="kicker">404</p>
        <h1>Такой страницы нет</h1>
        <p>
          <Link to="/">На главную</Link>
          {" · "}
          <Link to="/guides">Гайды</Link>
        </p>
      </section>
    </Shell>
  ),
  component: function SectionPage() {
    const page = Route.useLoaderData();
    return <ChroniclePage view={page.view as View} />;
  },
});
