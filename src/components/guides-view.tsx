import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { guides, GUIDE_PUBLISHED, guideCardTitle, lessonThumb, type Guide } from "@/data/guides";
import { openSite } from "@/components/chronicle";

const shelves = ["Gothic", "Fallout", "WoW 3.3.5", "Kenshi", "Bannerlord", "Project Zomboid", "Другие"] as const;

function shelfOf(guide: Guide) {
  const blob = `${guide.game} ${guide.world}`.toLowerCase();
  if (blob.includes("gothic") || blob.includes("готик")) return "Gothic";
  if (blob.includes("fallout")) return "Fallout";
  if (blob.includes("warcraft") || blob.includes("wow")) return "WoW 3.3.5";
  if (blob.includes("kenshi")) return "Kenshi";
  if (blob.includes("bannerlord")) return "Bannerlord";
  if (blob.includes("zomboid")) return "Project Zomboid";
  return "Другие";
}

function genreOf(guide: Guide) {
  const shelf = shelfOf(guide);
  if (shelf === "Kenshi" || shelf === "Project Zomboid") return "Выживание";
  if (/borderlands|quake|forever/i.test(guide.game)) return "Шутер";
  if (/tomb/i.test(guide.game)) return "Экшен";
  return "RPG";
}

function minutesOf(guide: Guide) {
  const text = [guide.lead, guide.description, ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(" ");
  return Math.max(4, Math.round(text.length / 900));
}

const tips = [
  {
    title: "Не лезь в драку на 1 уровне",
    text: "Первый уровень почти в любой игре — это проверка, умеешь ли ты не геройствовать. Зверь, бандит или зомби не подстроятся под тебя. Сначала еда, укрытие и понимание, от чего здесь умирают.",
  },
  {
    title: "Спички и отмычки важнее крутого меча",
    text: "Закрытый сундук, костёр и рабочий инструмент кормят дольше легендарного клинка, который ты всё равно не унесёшь. Люси сначала берёт то, чем открывают двери и переживают ночь.",
  },
  {
    title: "Если напарник ноет — оставь его на базе",
    text: "Чужая драма в лагере не обязана стать твоим квестом. Пока спутник требует спасать его сюжет, ты теряешь припасы и темп. Соло-маршрут часто короче и честнее.",
  },
  {
    title: "Если страшно — шути и отходи",
    text: "Паника в узком коридоре стоит персонажа. Шаг назад, глоток лечения и сухая шутка полезнее, чем доказывать миру, что ты герой. На хардкоре второй попытки нет.",
  },
];

export function GuideCard({ guide, compact = false }: { guide: Guide; compact?: boolean }) {
  return (
    <Link className="guide-card" to="/guides/$slug" params={{ slug: guide.slug }}>
      <img src={guide.cover} alt="" />
      <span className="guide-copy">
        <span className="guide-flags">
          <em>{genreOf(guide)}</em>
          <span>~{minutesOf(guide)} мин чтения</span>
        </span>
        <span className="meta">{guide.game}</span>
        <b>{guideCardTitle(guide)}</b>
        {compact ? null : <span className="guide-dek">{guide.description}</span>}
      </span>
    </Link>
  );
}

export function GuideIndex() {
  const [shelf, setShelf] = useState<(typeof shelves)[number] | "all">("all");
  const shown = shelf === "all" ? guides : guides.filter((guide) => shelfOf(guide) === shelf);
  return (
    <article className="guide guide-index">
      <p className="kicker">Ghostpot</p>
      <h1>Гайды по мирам Люси</h1>
      <p className="lead">
        Рабочие маршруты выживания, советы по прокачке и разборы механик по играм, которые прошла Люси. Проверенные тактики прохождения, пересказанные без занудства и с комментариями самой героини.
      </p>
      <div className="chips" role="tablist" aria-label="Фильтр гайдов">
        <button type="button" data-on={shelf === "all"} onClick={() => setShelf("all")}>
          Все гайды ({guides.length})
        </button>
        {shelves.map((name) => (
          <button key={name} type="button" data-on={shelf === name} onClick={() => setShelf(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="guide-list">
        {shown.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
      <section className="guide-cheats">
        <h2>Шпаргалка выживания от Люси</h2>
        <p>Общие правила для любой игры. Их она таскает с собой из мира в мир.</p>
        <div className="guide-tips">
          {tips.map((tip) => (
            <article key={tip.title}>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const url = `https://ghostpot.ru/guides/${guide.slug}`;
  const related = guides.filter((item) => item.slug !== guide.slug && (item.world === guide.world || item.game === guide.game)).slice(0, 3);
  const more = related.length ? related : guides.filter((item) => item.slug !== guide.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    image: `https://ghostpot.ru${guide.cover}`,
    datePublished: GUIDE_PUBLISHED,
    dateModified: GUIDE_PUBLISHED,
    inLanguage: "ru",
    mainEntityOfPage: url,
    author: { "@type": "Person", name: "Николай Чичкань", url: "https://ghostpot.ru/#about" },
    publisher: { "@type": "Organization", name: "Ghostpot", url: "https://ghostpot.ru/" },
  };
  return (
    <article className="guide">
      <p className="kicker">
        <Link to="/guides">Гайды</Link>
        {" · "}
        {guide.game}
      </p>
      <h1>{guide.h1}</h1>
      <figure className="guide-hero">
        <img src={guide.cover} alt="" />
      </figure>
      <p className="lead">{guide.lead}</p>
      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>
      ))}
      {guide.lessons.length ? (
        <section>
          <h2>Уроки и шорты</h2>
          <div className="lesson-grid">
            {guide.lessons.map((lesson) => {
              const thumb = lessonThumb(lesson.href);
              const short = lesson.href.includes("/shorts/");
              return (
                <a key={lesson.href} className="lesson-card" href={lesson.href} target="_blank" rel="noreferrer">
                  <span className="lesson-shot">
                    <img
                      src={thumb || guide.cover}
                      alt=""
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (img.dataset.fb || !guide.cover) return;
                        img.dataset.fb = "1";
                        img.src = guide.cover;
                      }}
                    />
                    <i>{short ? "Шорт" : "Запись"}</i>
                  </span>
                  <b>{lesson.title}</b>
                  <em>{lesson.text}</em>
                </a>
              );
            })}
          </div>
        </section>
      ) : (
        <p>Отдельного плейлиста этого заезда на канале пока нет. Заметки выше с самого прохождения.</p>
      )}
      <p>
        Мир на сайте:{" "}
        <a
          href={`/#world=${encodeURIComponent(guide.world)}`}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            openSite(`world=${guide.world}`);
          }}
        >
          {guide.world}
        </a>
        {" · "}
        <a
          href="/#home"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            openSite("home");
          }}
        >
          Главная Ghostpot
        </a>
      </p>
      <h2>Ещё гайды</h2>
      <div className="guide-list">
        {more.map((item) => (
          <GuideCard key={item.slug} guide={item} compact />
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </article>
  );
}