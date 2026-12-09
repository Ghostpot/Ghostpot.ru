import { i as __toESM } from "../_runtime.mjs";
import { a as guides, r as guideCardTitle, s as lessonThumb, t as GUIDE_PUBLISHED } from "./guides-doS97IGw.mjs";
import { Y as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as openSite } from "./chronicle-C8yg0TQO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guides-view-HRFSD_ic.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var shelves = [
	"Gothic",
	"Fallout",
	"WoW 3.3.5",
	"Kenshi",
	"Bannerlord",
	"Project Zomboid",
	"Другие"
];
function shelfOf(guide) {
	const blob = `${guide.game} ${guide.world}`.toLowerCase();
	if (blob.includes("gothic") || blob.includes("готик")) return "Gothic";
	if (blob.includes("fallout")) return "Fallout";
	if (blob.includes("warcraft") || blob.includes("wow")) return "WoW 3.3.5";
	if (blob.includes("kenshi")) return "Kenshi";
	if (blob.includes("bannerlord")) return "Bannerlord";
	if (blob.includes("zomboid")) return "Project Zomboid";
	return "Другие";
}
function genreOf(guide) {
	const shelf = shelfOf(guide);
	if (shelf === "Kenshi" || shelf === "Project Zomboid") return "Выживание";
	if (/borderlands|quake|forever/i.test(guide.game)) return "Шутер";
	if (/tomb/i.test(guide.game)) return "Экшен";
	return "RPG";
}
function minutesOf(guide) {
	const text = [
		guide.lead,
		guide.description,
		...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs])
	].join(" ");
	return Math.max(4, Math.round(text.length / 900));
}
var tips = [
	{
		title: "Не лезь в драку на 1 уровне",
		text: "Первый уровень почти в любой игре — это проверка, умеешь ли ты не геройствовать. Зверь, бандит или зомби не подстроятся под тебя. Сначала еда, укрытие и понимание, от чего здесь умирают."
	},
	{
		title: "Спички и отмычки важнее крутого меча",
		text: "Закрытый сундук, костёр и рабочий инструмент кормят дольше легендарного клинка, который ты всё равно не унесёшь. Люси сначала берёт то, чем открывают двери и переживают ночь."
	},
	{
		title: "Если напарник ноет — оставь его на базе",
		text: "Чужая драма в лагере не обязана стать твоим квестом. Пока спутник требует спасать его сюжет, ты теряешь припасы и темп. Соло-маршрут часто короче и честнее."
	},
	{
		title: "Если страшно — шути и отходи",
		text: "Паника в узком коридоре стоит персонажа. Шаг назад, глоток лечения и сухая шутка полезнее, чем доказывать миру, что ты герой. На хардкоре второй попытки нет."
	}
];
function GuideCard({ guide, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		className: "guide-card",
		to: "/guides/$slug",
		params: { slug: guide.slug },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: guide.cover,
			alt: ""
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "guide-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "guide-flags",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: genreOf(guide) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"~",
						minutesOf(guide),
						" мин чтения"
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "meta",
					children: guide.game
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: guideCardTitle(guide) }),
				compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "guide-dek",
					children: guide.description
				})
			]
		})]
	});
}
function GuideIndex() {
	const [shelf, setShelf] = (0, import_react.useState)("all");
	const shown = shelf === "all" ? guides : guides.filter((guide) => shelfOf(guide) === shelf);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "guide guide-index",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Ghostpot"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Гайды по мирам Люси" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lead",
				children: "Рабочие маршруты выживания, советы по прокачке и разборы механик по играм, которые прошла Люси. Проверенные тактики прохождения, пересказанные без занудства и с комментариями самой героини."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chips",
				role: "tablist",
				"aria-label": "Фильтр гайдов",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-on": shelf === "all",
					onClick: () => setShelf("all"),
					children: [
						"Все гайды (",
						guides.length,
						")"
					]
				}), shelves.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-on": shelf === name,
					onClick: () => setShelf(name),
					children: name
				}, name))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "guide-list",
				children: shown.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideCard, { guide }, guide.slug))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "guide-cheats",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Шпаргалка выживания от Люси" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Общие правила для любой игры. Их она таскает с собой из мира в мир." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "guide-tips",
						children: tips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: tip.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: tip.text })] }, tip.title))
					})
				]
			})
		]
	});
}
function GuideArticle({ guide }) {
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
		author: {
			"@type": "Person",
			name: "Николай Чичкань",
			url: "https://ghostpot.ru/#about"
		},
		publisher: {
			"@type": "Organization",
			name: "Ghostpot",
			url: "https://ghostpot.ru/"
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "guide",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "kicker",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/guides",
						children: "Гайды"
					}),
					" · ",
					guide.game
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: guide.h1 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
				className: "guide-hero",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: guide.cover,
					alt: ""
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lead",
				children: guide.lead
			}),
			guide.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: section.heading }), section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph.slice(0, 48)))] }, section.heading)),
			guide.lessons.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Уроки и шорты" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lesson-grid",
				children: guide.lessons.map((lesson) => {
					const thumb = lessonThumb(lesson.href);
					const short = lesson.href.includes("/shorts/");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "lesson-card",
						href: lesson.href,
						target: "_blank",
						rel: "noreferrer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "lesson-shot",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: thumb || guide.cover,
									alt: "",
									onError: (event) => {
										const img = event.currentTarget;
										if (img.dataset.fb || !guide.cover) return;
										img.dataset.fb = "1";
										img.src = guide.cover;
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: short ? "Шорт" : "Запись" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: lesson.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: lesson.text })
						]
					}, lesson.href);
				})
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Отдельного плейлиста этого заезда на канале пока нет. Заметки выше с самого прохождения." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Мир на сайте:",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `/#world=${encodeURIComponent(guide.world)}`,
					onClick: (event) => {
						if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
						event.preventDefault();
						openSite(`world=${guide.world}`);
					},
					children: guide.world
				}),
				" · ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/#home",
					onClick: (event) => {
						if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
						event.preventDefault();
						openSite("home");
					},
					children: "Главная Ghostpot"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ещё гайды" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "guide-list",
				children: more.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideCard, {
					guide: item,
					compact: true
				}, item.slug))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(schema) }
			})
		]
	});
}
//#endregion
export { GuideIndex as n, GuideArticle as t };
