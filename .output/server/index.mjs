globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { existsSync, promises, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"19f-eqDXEBxcQLnT2PXZLcsn64Ldzqc\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 415,
		"path": "../public/favicon.svg"
	},
	"/grain.png": {
		"type": "image/png",
		"etag": "\"40c4-+B1Qsfge+bzNfI41V65vbtBVMnE\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 16580,
		"path": "../public/grain.png"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"24c06-Mnin6d609f/sovmcanV0gsNxs+U\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 150534,
		"path": "../public/og.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"41-VnmE6BEpwC7Bo62v7Xemp7pdT9A\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 65,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"11b4-KNlngqEo4RVWtLNsjIAbB1sB6VY\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 4532,
		"path": "../public/sitemap.xml"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"834-Xk8vfS0DTFn7ggtkfEduWTcNWGE\"",
		"mtime": "2026-12-29T16:00:13.901Z",
		"size": 2100,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/_-BukqVYO1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d6-ZLqUgPW9ebM/rrZNJAYb+q1d7mE\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 470,
		"path": "../public/assets/_-BukqVYO1.js"
	},
	"/assets/_slug-B9b_ZemR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-WH8rYmmILIqgnnM65JyQTgydUzQ\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 386,
		"path": "../public/assets/_slug-B9b_ZemR.js"
	},
	"/assets/_-DQ2OWCQe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9-GKL/cA2JZMiv0wpNdlWd9Tx+rqA\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 233,
		"path": "../public/assets/_-DQ2OWCQe.js"
	},
	"/assets/_slug-BIQkqh-n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"142-Cxz6kCIWuChix8fkyrjadalVFQU\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 322,
		"path": "../public/assets/_slug-BIQkqh-n.js"
	},
	"/assets/chronicle-page-CPubrrC2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"330-pbQLFR1T/to7K9ZFKY1SB7GTpes\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 816,
		"path": "../public/assets/chronicle-page-CPubrrC2.js"
	},
	"/assets/guides-C5PoTrsF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-HvwX+OgVa2CMbLa/WaCr11MXd7c\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 246,
		"path": "../public/assets/guides-C5PoTrsF.js"
	},
	"/assets/guides-view-CIXDxp6u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be1-KIHb1YbWYTJznC+XqBbwJkSaliU\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 7137,
		"path": "../public/assets/guides-view-CIXDxp6u.js"
	},
	"/assets/index-CtkPcSBO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d581-QZ+QkATcbYZU1A+24qmKPlgNTsw\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 382337,
		"path": "../public/assets/index-CtkPcSBO.js"
	},
	"/assets/pages-Bb-2Q5-S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35a5e-cvqtoaHYqRp+853Vhzz/vay1mYM\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 219742,
		"path": "../public/assets/pages-Bb-2Q5-S.js"
	},
	"/assets/routes-Dvb4C2GI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19c-J97PBwqQQpk8zXhdJsp3XK4vUrs\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 412,
		"path": "../public/assets/routes-Dvb4C2GI.js"
	},
	"/assets/styles-DAlkMKIj.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"124f8-xQILsxX1+sfyGPgnH34NvLC1dc8\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 75e3,
		"path": "../public/assets/styles-DAlkMKIj.css"
	},
	"/fonts/f0.woff2": {
		"type": "font/woff2",
		"etag": "\"3244-7FUX5Z3qH1+zJGCcGgE542jIciM\"",
		"mtime": "2026-12-29T16:00:13.901Z",
		"size": 12868,
		"path": "../public/fonts/f0.woff2"
	},
	"/fonts/f1.woff2": {
		"type": "font/woff2",
		"etag": "\"5ce8-8gbKqbDQykqGPUcS7stE/uqUmK8\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 23784,
		"path": "../public/fonts/f1.woff2"
	},
	"/fonts/f2.woff2": {
		"type": "font/woff2",
		"etag": "\"32d8-8d3rWjcyv9fSPPU/MPW9gnHwPJI\"",
		"mtime": "2026-12-29T16:00:13.953Z",
		"size": 13016,
		"path": "../public/fonts/f2.woff2"
	},
	"/fonts/f3.woff2": {
		"type": "font/woff2",
		"etag": "\"5b64-DiRTjnmBF4QEF99jcstrz5kUhWM\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 23396,
		"path": "../public/fonts/f3.woff2"
	},
	"/fonts/f4.woff2": {
		"type": "font/woff2",
		"etag": "\"38a4-2PyUv3o5BDp3Wb1WSn4Ws+oIBzY\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 14500,
		"path": "../public/fonts/f4.woff2"
	},
	"/feeds/videos.json": {
		"type": "application/json",
		"etag": "\"af719-ZGirpxsYsZhbqiHYzKoBWJH3IDs\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 718617,
		"path": "../public/feeds/videos.json"
	},
	"/fonts/f5.woff2": {
		"type": "font/woff2",
		"etag": "\"6104-tClRAUxeyhJ0nYekcGyvItxP4IE\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 24836,
		"path": "../public/fonts/f5.woff2"
	},
	"/brand/book.webp": {
		"type": "image/webp",
		"etag": "\"1e48a-Vdmlkwcns8ktuLInozHH/yKPhBE\"",
		"mtime": "2026-12-29T16:00:13.901Z",
		"size": 124042,
		"path": "../public/brand/book.webp"
	},
	"/brand/gallery-lucy.webp": {
		"type": "image/webp",
		"etag": "\"cde2-2WrePJ1qjqlbo6MXM6WQkuUQ6/8\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 52706,
		"path": "../public/brand/gallery-lucy.webp"
	},
	"/brand/ghostpot-word.webp": {
		"type": "image/webp",
		"etag": "\"133de-Lp6t0PleB7+2BvieTeIq/h5qFrA\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 78814,
		"path": "../public/brand/ghostpot-word.webp"
	},
	"/brand/hero-photo.webp": {
		"type": "image/webp",
		"etag": "\"10770-FZRDVAajiINfOKPBMbmlGczf+Vc\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 67440,
		"path": "../public/brand/hero-photo.webp"
	},
	"/brand/hungry.webp": {
		"type": "image/webp",
		"etag": "\"12b06-u6iOvlLA9wl3sbXt6AYBZ7N5flo\"",
		"mtime": "2026-12-29T16:00:13.941Z",
		"size": 76550,
		"path": "../public/brand/hungry.webp"
	},
	"/brand/nikolay.webp": {
		"type": "image/webp",
		"etag": "\"69c0-6Tr1sZtaFioc1XzRMjNwIO3iMYA\"",
		"mtime": "2026-12-29T16:00:13.945Z",
		"size": 27072,
		"path": "../public/brand/nikolay.webp"
	},
	"/brand/tome2.webp": {
		"type": "image/webp",
		"etag": "\"25632-WbH65gc2Yx0iN+6MfqiAbeJdGKg\"",
		"mtime": "2026-12-29T16:00:13.945Z",
		"size": 153138,
		"path": "../public/brand/tome2.webp"
	},
	"/brand/tome3.webp": {
		"type": "image/webp",
		"etag": "\"655e4-JAwBxgYM0S+bm7rrl3f7da4Tum4\"",
		"mtime": "2026-12-29T16:00:13.949Z",
		"size": 415204,
		"path": "../public/brand/tome3.webp"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-29T16:00:13.905Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/brand/figures/rangers.webp": {
		"type": "image/webp",
		"etag": "\"14756-JUIEbTLzeQGp7Thaw0crn3jOIhc\"",
		"mtime": "2026-12-29T16:00:13.905Z",
		"size": 83798,
		"path": "../public/brand/figures/rangers.webp"
	},
	"/brand/guides/bannerlord.webp": {
		"type": "image/webp",
		"etag": "\"250c4-jwitzWvAXbn3xsXO+HYJwC+Iuo0\"",
		"mtime": "2026-12-29T16:00:13.913Z",
		"size": 151748,
		"path": "../public/brand/guides/bannerlord.webp"
	},
	"/brand/guides/fallout-electro.webp": {
		"type": "image/webp",
		"etag": "\"17a3a-gEjsmhjbM+7kTKCRJZCOfbPcDm4\"",
		"mtime": "2026-12-29T16:00:13.953Z",
		"size": 96826,
		"path": "../public/brand/guides/fallout-electro.webp"
	},
	"/brand/guides/fallout.webp": {
		"type": "image/webp",
		"etag": "\"25384-ZI1hPH29Jw5c/qH0BGyPG3vWqyw\"",
		"mtime": "2026-12-29T16:00:13.953Z",
		"size": 152452,
		"path": "../public/brand/guides/fallout.webp"
	},
	"/brand/guides/gothic.webp": {
		"type": "image/webp",
		"etag": "\"168f0-7FKX2ORSsulMfm6N3uLdKQeBtIE\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 92400,
		"path": "../public/brand/guides/gothic.webp"
	},
	"/brand/guides/gothic-armor.webp": {
		"type": "image/webp",
		"etag": "\"16244-Dcf83tcRHxyEhEnQWJ0Q+vUg+LE\"",
		"mtime": "2026-12-29T16:00:13.953Z",
		"size": 90692,
		"path": "../public/brand/guides/gothic-armor.webp"
	},
	"/brand/guides/nolf.webp": {
		"type": "image/webp",
		"etag": "\"d832-F/IiP6YqIhFwm7WKYEoG68hqa+0\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 55346,
		"path": "../public/brand/guides/nolf.webp"
	},
	"/brand/guides/pathfinder.webp": {
		"type": "image/webp",
		"etag": "\"11c4c-3kmWLh+V61Vc2PKF0J/ijReEkJQ\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 72780,
		"path": "../public/brand/guides/pathfinder.webp"
	},
	"/brand/guides/kenshi.webp": {
		"type": "image/webp",
		"etag": "\"21fbe-tAAdAW9hz+N053sWxcRN5ojRxkQ\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 139198,
		"path": "../public/brand/guides/kenshi.webp"
	},
	"/brand/guides/borderlands.webp": {
		"type": "image/webp",
		"etag": "\"30c36-gDVVNsdZIl0v4gJ3ni3TgJTsBPI\"",
		"mtime": "2026-12-29T16:00:13.953Z",
		"size": 199734,
		"path": "../public/brand/guides/borderlands.webp"
	},
	"/brand/guides/poe.webp": {
		"type": "image/webp",
		"etag": "\"20e76-8fj0RXnDRC0ZwSzj0PQ9RH0RnQM\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 134774,
		"path": "../public/brand/guides/poe.webp"
	},
	"/feeds/lucy.json": {
		"type": "application/json",
		"etag": "\"37fae7-5H5A4ySd1bFYqWqifb7f8EErjb8\"",
		"mtime": "2026-12-29T16:00:13.905Z",
		"size": 3668711,
		"path": "../public/feeds/lucy.json"
	},
	"/brand/guides/quake.webp": {
		"type": "image/webp",
		"etag": "\"1746c-eqhTS/B6p9A1ENHitnm7dDCtNfQ\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 95340,
		"path": "../public/brand/guides/quake.webp"
	},
	"/brand/guides/sector.webp": {
		"type": "image/webp",
		"etag": "\"1894e-34KPrVXfS7/ucx87o88ZAA6Y1Gw\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 100686,
		"path": "../public/brand/guides/sector.webp"
	},
	"/brand/guides/tomb.webp": {
		"type": "image/webp",
		"etag": "\"21d28-XIiqSFmr9l334V/r6mhQJsNREfw\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 138536,
		"path": "../public/brand/guides/tomb.webp"
	},
	"/brand/guides/wow.webp": {
		"type": "image/webp",
		"etag": "\"1ce50-HZUi0C6OznJctsXqZ7fUjXrX+R8\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 118352,
		"path": "../public/brand/guides/wow.webp"
	},
	"/brand/lessons/0AuFqTXI1rQ.webp": {
		"type": "image/webp",
		"etag": "\"5192-vyU8h1Zc74lKKQolb9QFcp9CUVs\"",
		"mtime": "2026-12-29T16:00:13.909Z",
		"size": 20882,
		"path": "../public/brand/lessons/0AuFqTXI1rQ.webp"
	},
	"/brand/guides/zomboid.webp": {
		"type": "image/webp",
		"etag": "\"165a8-u4qet7xsXcaS7ZlQ5rgTmIaR+oo\"",
		"mtime": "2026-12-29T16:00:13.957Z",
		"size": 91560,
		"path": "../public/brand/guides/zomboid.webp"
	},
	"/brand/lessons/0Rl0Zsz4jPw.webp": {
		"type": "image/webp",
		"etag": "\"3eee-Nc578oOMpHAsYLxqIx84PqqSicw\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 16110,
		"path": "../public/brand/lessons/0Rl0Zsz4jPw.webp"
	},
	"/brand/lessons/3726ba47552f73a9b82a63635f38b46e.webp": {
		"type": "image/webp",
		"etag": "\"4540-XMvK+t1gqT7w062RwoPgUSm9oIc\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 17728,
		"path": "../public/brand/lessons/3726ba47552f73a9b82a63635f38b46e.webp"
	},
	"/brand/lessons/3kcFJK1aN1k.webp": {
		"type": "image/webp",
		"etag": "\"3376-8xEXq4GMN22Aq6M2bVDo+yvyDWI\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 13174,
		"path": "../public/brand/lessons/3kcFJK1aN1k.webp"
	},
	"/assets/chronicle-CXAaMjYN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40be8b-UigbuBW9nyHmuHyEXuuMBwcDcYs\"",
		"mtime": "2026-12-29T16:00:12.773Z",
		"size": 4243083,
		"path": "../public/assets/chronicle-CXAaMjYN.js"
	},
	"/brand/lessons/49p_SEcVT58.webp": {
		"type": "image/webp",
		"etag": "\"1844-P++49kpe1bq6zTj54vqpXL/v9BA\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 6212,
		"path": "../public/brand/lessons/49p_SEcVT58.webp"
	},
	"/brand/lessons/50ec95024b5cedc14c28a2cab788a0de.webp": {
		"type": "image/webp",
		"etag": "\"4aca-op6necM0HK+u2ClcOSUks/Gp8fs\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 19146,
		"path": "../public/brand/lessons/50ec95024b5cedc14c28a2cab788a0de.webp"
	},
	"/brand/lessons/5Q2_PMtvyxw.webp": {
		"type": "image/webp",
		"etag": "\"1ea0-pa2NGx8jY6FGA6pa80wwEEldq0M\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 7840,
		"path": "../public/brand/lessons/5Q2_PMtvyxw.webp"
	},
	"/brand/lessons/8xJgAQahUWE.webp": {
		"type": "image/webp",
		"etag": "\"366c-d7nCYph+cQapl93n88lgWIbtgW4\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 13932,
		"path": "../public/brand/lessons/8xJgAQahUWE.webp"
	},
	"/brand/lessons/900EmBHV0UA.webp": {
		"type": "image/webp",
		"etag": "\"2df4-PhMD65RSUDDtiXSiq0yFJzW3Jvk\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 11764,
		"path": "../public/brand/lessons/900EmBHV0UA.webp"
	},
	"/brand/lessons/ALdOSoQ_85I.webp": {
		"type": "image/webp",
		"etag": "\"3ba8-P+GhYNV7MGu7cwhtmoa7cN7E4l8\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 15272,
		"path": "../public/brand/lessons/ALdOSoQ_85I.webp"
	},
	"/brand/lessons/AQWZ6L8VCt8.webp": {
		"type": "image/webp",
		"etag": "\"2e1c-Hf9DVeQzNTXnyIJ9Xni+QXFexiI\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 11804,
		"path": "../public/brand/lessons/AQWZ6L8VCt8.webp"
	},
	"/brand/lessons/AZD3TLKr9NU.webp": {
		"type": "image/webp",
		"etag": "\"2daa-JDWLO+RwFuGe7bTEBieCtaM6z28\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 11690,
		"path": "../public/brand/lessons/AZD3TLKr9NU.webp"
	},
	"/brand/lessons/AwmUGwwpRX0.webp": {
		"type": "image/webp",
		"etag": "\"780a-jbtKPXmz93Ul6eWqIPSj19JB0Xg\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 30730,
		"path": "../public/brand/lessons/AwmUGwwpRX0.webp"
	},
	"/brand/lessons/BPm-mmFV-D0.webp": {
		"type": "image/webp",
		"etag": "\"7184-rpUqlIWd6uJxDWAONWWmpo+4kw8\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 29060,
		"path": "../public/brand/lessons/BPm-mmFV-D0.webp"
	},
	"/chronicle/cues.json": {
		"type": "application/json",
		"etag": "\"2b9cef-RvIF3yJB9zfYKUjWb2B+UiUNwPk\"",
		"mtime": "2026-12-29T16:00:13.905Z",
		"size": 2858223,
		"path": "../public/chronicle/cues.json"
	},
	"/brand/lessons/BcMYR9SREgU.webp": {
		"type": "image/webp",
		"etag": "\"37e4-rDJMeSRqhm+IKt27fHeIbB313gw\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 14308,
		"path": "../public/brand/lessons/BcMYR9SREgU.webp"
	},
	"/brand/lessons/D-Q8v2PjbDo.webp": {
		"type": "image/webp",
		"etag": "\"4956-Hxkaaly/ZHGYKUOulSUxfZc7gyQ\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 18774,
		"path": "../public/brand/lessons/D-Q8v2PjbDo.webp"
	},
	"/lore/lucy.json": {
		"type": "application/json",
		"etag": "\"37fae7-5H5A4ySd1bFYqWqifb7f8EErjb8\"",
		"mtime": "2026-12-29T16:00:13.909Z",
		"size": 3668711,
		"path": "../public/lore/lucy.json"
	},
	"/brand/lessons/DZZCdI14VMU.webp": {
		"type": "image/webp",
		"etag": "\"41f2-QZvHUgKt6WBT+yh0Jx6Ci+uCRJ8\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 16882,
		"path": "../public/brand/lessons/DZZCdI14VMU.webp"
	},
	"/brand/lessons/DsMOY6dEa0g.webp": {
		"type": "image/webp",
		"etag": "\"3776-dMM92YRF6caRzaod+DvL1lml/Oo\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 14198,
		"path": "../public/brand/lessons/DsMOY6dEa0g.webp"
	},
	"/brand/lessons/E_iNWP0NYac.webp": {
		"type": "image/webp",
		"etag": "\"26a2-qnlFBmZiidN0R3G2eyrGOpbv43Y\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 9890,
		"path": "../public/brand/lessons/E_iNWP0NYac.webp"
	},
	"/brand/lessons/EhTEJLbMF9I.webp": {
		"type": "image/webp",
		"etag": "\"2ca2-D59rGOj6AMoXq9bTZx4uh6mD/Xg\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 11426,
		"path": "../public/brand/lessons/EhTEJLbMF9I.webp"
	},
	"/brand/lessons/FiNP5Hf5-34.webp": {
		"type": "image/webp",
		"etag": "\"39c0-g1Sl8yPfLGGg0JgzdezQB2AMvPs\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 14784,
		"path": "../public/brand/lessons/FiNP5Hf5-34.webp"
	},
	"/brand/lessons/GWVo0t4nBxQ.webp": {
		"type": "image/webp",
		"etag": "\"2d1e-98gDpNsKFEjbyDBrbGm2GMhL75Y\"",
		"mtime": "2026-12-29T16:00:13.961Z",
		"size": 11550,
		"path": "../public/brand/lessons/GWVo0t4nBxQ.webp"
	},
	"/brand/lessons/GlmpYufIurA.webp": {
		"type": "image/webp",
		"etag": "\"49a2-yTQIwhj0Ccz8hVWyzfSW0L2OoN0\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 18850,
		"path": "../public/brand/lessons/GlmpYufIurA.webp"
	},
	"/brand/lessons/HTRaPB72VWQ.webp": {
		"type": "image/webp",
		"etag": "\"2c98-cPWpSOmKMsrXj4kZTWGLanKK9zA\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 11416,
		"path": "../public/brand/lessons/HTRaPB72VWQ.webp"
	},
	"/brand/lessons/J32ce4MAPcU.webp": {
		"type": "image/webp",
		"etag": "\"2bea-ZhchFFsmYR6TmNJl2YkpnqVlqiE\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 11242,
		"path": "../public/brand/lessons/J32ce4MAPcU.webp"
	},
	"/brand/lessons/JdkFjEUElmQ.webp": {
		"type": "image/webp",
		"etag": "\"70ca-GGFapyKxzyvkCKdSxvkuslTgcNQ\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 28874,
		"path": "../public/brand/lessons/JdkFjEUElmQ.webp"
	},
	"/brand/lessons/KDFP40DyFMg.webp": {
		"type": "image/webp",
		"etag": "\"2ee0-lLjefy/Eqf1+Li5NvK9O96O3iAs\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 12e3,
		"path": "../public/brand/lessons/KDFP40DyFMg.webp"
	},
	"/brand/lessons/MHEyy2LHzps.webp": {
		"type": "image/webp",
		"etag": "\"4c36-lmblopvmiX/NhaP55K0B1jvnF6Q\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 19510,
		"path": "../public/brand/lessons/MHEyy2LHzps.webp"
	},
	"/brand/lessons/MSTEk7k38m4.webp": {
		"type": "image/webp",
		"etag": "\"2216-Wxk9U/i4klZKygYqxcpaDw7TC8U\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 8726,
		"path": "../public/brand/lessons/MSTEk7k38m4.webp"
	},
	"/brand/lessons/Ml_ydrnnYyo.webp": {
		"type": "image/webp",
		"etag": "\"1680-A9T53sJ82EPoOqZZnSt6Xr+MTC4\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 5760,
		"path": "../public/brand/lessons/Ml_ydrnnYyo.webp"
	},
	"/brand/lessons/MponHwbPkB4.webp": {
		"type": "image/webp",
		"etag": "\"3220-yVmmBoAHosM1gy1XcyXF7XQ9Zsg\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 12832,
		"path": "../public/brand/lessons/MponHwbPkB4.webp"
	},
	"/brand/lessons/MsUD5g3KkM0.webp": {
		"type": "image/webp",
		"etag": "\"2e00-w5wJr9P15MIKEcFnMJABDi6xOW0\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 11776,
		"path": "../public/brand/lessons/MsUD5g3KkM0.webp"
	},
	"/brand/lessons/OF4J3ZbY7HA.webp": {
		"type": "image/webp",
		"etag": "\"3956-9+XnJIC/m8mhLo6E8TXnfQHK+Sk\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 14678,
		"path": "../public/brand/lessons/OF4J3ZbY7HA.webp"
	},
	"/brand/lessons/R_MV0VPwDXg.webp": {
		"type": "image/webp",
		"etag": "\"4424-je8wxFemqU+I0jrCsltFdXROLMI\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 17444,
		"path": "../public/brand/lessons/R_MV0VPwDXg.webp"
	},
	"/brand/lessons/SLrjGiV5tKU.webp": {
		"type": "image/webp",
		"etag": "\"52f8-dmsVLRqhfhWHCjijZ3I5Ex3/oEM\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 21240,
		"path": "../public/brand/lessons/SLrjGiV5tKU.webp"
	},
	"/brand/lessons/VOXX4NWSeT0.webp": {
		"type": "image/webp",
		"etag": "\"304e-XLj4WrHrSck8kcI56TvwDzNzN0w\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 12366,
		"path": "../public/brand/lessons/VOXX4NWSeT0.webp"
	},
	"/brand/lessons/PxP9oJi_-Bo.webp": {
		"type": "image/webp",
		"etag": "\"1abe-aWITshph677tHTR6jzbmpcuhbDc\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 6846,
		"path": "../public/brand/lessons/PxP9oJi_-Bo.webp"
	},
	"/brand/lessons/W1ZcpmKNm9w.webp": {
		"type": "image/webp",
		"etag": "\"1540-aYyWddCadLgdoMH19R4nUVC1LGA\"",
		"mtime": "2026-12-29T16:00:13.965Z",
		"size": 5440,
		"path": "../public/brand/lessons/W1ZcpmKNm9w.webp"
	},
	"/brand/lessons/XOFv_HLuYmE.webp": {
		"type": "image/webp",
		"etag": "\"2fda-88kqkSVPobLq/wrU0wbFG++EJ/0\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 12250,
		"path": "../public/brand/lessons/XOFv_HLuYmE.webp"
	},
	"/brand/lessons/X_IOIMA7fok.webp": {
		"type": "image/webp",
		"etag": "\"32fc-EUOb/pOqh3biaKwY55XUe6GkyHA\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 13052,
		"path": "../public/brand/lessons/X_IOIMA7fok.webp"
	},
	"/brand/lessons/XzbmFgBiEbk.webp": {
		"type": "image/webp",
		"etag": "\"2c6a-z8t9dJNN7BERo2O76yUni8W4x1E\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 11370,
		"path": "../public/brand/lessons/XzbmFgBiEbk.webp"
	},
	"/brand/lessons/_-SD-4eNr40.webp": {
		"type": "image/webp",
		"etag": "\"4a36-cEneLdWMT9XDCdt+Ms9XIyDTpuE\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 18998,
		"path": "../public/brand/lessons/_-SD-4eNr40.webp"
	},
	"/brand/lessons/_KHuPiyTpcY.webp": {
		"type": "image/webp",
		"etag": "\"8dc6-XdAGqb+qha8Y4HA8JGx/CO8OJuQ\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 36294,
		"path": "../public/brand/lessons/_KHuPiyTpcY.webp"
	},
	"/brand/lessons/cRDEWwOsqFg.webp": {
		"type": "image/webp",
		"etag": "\"64b0-TJ/3m7uk/F7dbejxkDcrIsg7pPw\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 25776,
		"path": "../public/brand/lessons/cRDEWwOsqFg.webp"
	},
	"/brand/lessons/d14055235c406a3d7c04d50fff238327.webp": {
		"type": "image/webp",
		"etag": "\"230e-sqW2fWqmTcEoe7Ys75THNoZLMM4\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 8974,
		"path": "../public/brand/lessons/d14055235c406a3d7c04d50fff238327.webp"
	},
	"/brand/lessons/dki2Bd54evY.webp": {
		"type": "image/webp",
		"etag": "\"2bb6-d5OdyzXtKzZYcRU+oAUHMGJDyXQ\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 11190,
		"path": "../public/brand/lessons/dki2Bd54evY.webp"
	},
	"/brand/lessons/eSXzGdM3V28.webp": {
		"type": "image/webp",
		"etag": "\"7cb4-mnR298gMbUWInhkZZnELCMzOcx0\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 31924,
		"path": "../public/brand/lessons/eSXzGdM3V28.webp"
	},
	"/brand/lessons/gg08kAv1xhk.webp": {
		"type": "image/webp",
		"etag": "\"32fc-cCpaoaf71tCeffxj042ygoqW0nM\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 13052,
		"path": "../public/brand/lessons/gg08kAv1xhk.webp"
	},
	"/brand/lessons/j1jdYigyToU.webp": {
		"type": "image/webp",
		"etag": "\"2988-lAcCQMABQWyLQOeJOLf54MEF2bM\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 10632,
		"path": "../public/brand/lessons/j1jdYigyToU.webp"
	},
	"/brand/lessons/kzeoKASJEBE.webp": {
		"type": "image/webp",
		"etag": "\"7a24-zpT5sYm1iQtXOWK0JSgqBIqsCr0\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 31268,
		"path": "../public/brand/lessons/kzeoKASJEBE.webp"
	},
	"/brand/lessons/kZ4ugDEIems.webp": {
		"type": "image/webp",
		"etag": "\"2130-grl4/Qj8S+kHl4/B4voQzwBNbtM\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 8496,
		"path": "../public/brand/lessons/kZ4ugDEIems.webp"
	},
	"/brand/lessons/f5eb501b60e528602eda6c508a03f937.webp": {
		"type": "image/webp",
		"etag": "\"3710-G7kXgdFWtMo6ISt1xyxg2CMbo/8\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 14096,
		"path": "../public/brand/lessons/f5eb501b60e528602eda6c508a03f937.webp"
	},
	"/brand/lessons/myBS0y84PSU.webp": {
		"type": "image/webp",
		"etag": "\"2e74-IpeQSNct+ilfOipOeM3cTN5RWDs\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 11892,
		"path": "../public/brand/lessons/myBS0y84PSU.webp"
	},
	"/brand/lessons/lljQL2zsaJM.webp": {
		"type": "image/webp",
		"etag": "\"7ada-74JhxCnyKIKS32e3bb2paPLBFiw\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 31450,
		"path": "../public/brand/lessons/lljQL2zsaJM.webp"
	},
	"/brand/lessons/afjI7ZsDG6Y.webp": {
		"type": "image/webp",
		"etag": "\"5162-YCx7g6kHa3KdyNpzkjdEKCFLGCs\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 20834,
		"path": "../public/brand/lessons/afjI7ZsDG6Y.webp"
	},
	"/brand/lessons/nfiIRyJcan4.webp": {
		"type": "image/webp",
		"etag": "\"31fc-VrSJDubhZ+iZeu3I7F5uobo3dM4\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 12796,
		"path": "../public/brand/lessons/nfiIRyJcan4.webp"
	},
	"/brand/lessons/op21X_B9y8o.webp": {
		"type": "image/webp",
		"etag": "\"63ae-P5LyuDHs4lv2JIdOtWTjInJDbyc\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 25518,
		"path": "../public/brand/lessons/op21X_B9y8o.webp"
	},
	"/brand/lessons/rAavufay8bY.webp": {
		"type": "image/webp",
		"etag": "\"3d7e-ZkuOyKpl7bsmQf7+U2l1RnTvfio\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 15742,
		"path": "../public/brand/lessons/rAavufay8bY.webp"
	},
	"/brand/lessons/tW4KkA54SAo.webp": {
		"type": "image/webp",
		"etag": "\"2746-6VcODUhBbYPf2rxaTAN7sg1Pytg\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 10054,
		"path": "../public/brand/lessons/tW4KkA54SAo.webp"
	},
	"/brand/lessons/oygmTx9g2BA.webp": {
		"type": "image/webp",
		"etag": "\"69ea-aDSpn3TR7bCu1YidgVJQIk1YoGQ\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 27114,
		"path": "../public/brand/lessons/oygmTx9g2BA.webp"
	},
	"/brand/lessons/tlaWVTLOB-E.webp": {
		"type": "image/webp",
		"etag": "\"2bbc-56R1nfDZXvqRfY4eZASIY33ocCQ\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 11196,
		"path": "../public/brand/lessons/tlaWVTLOB-E.webp"
	},
	"/brand/lessons/u_Xq8NN6Nv8.webp": {
		"type": "image/webp",
		"etag": "\"26e8-UpngLF+m2Nn8z32TfvStjSKjVhg\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 9960,
		"path": "../public/brand/lessons/u_Xq8NN6Nv8.webp"
	},
	"/brand/lessons/vAWgFhoaTrQ.webp": {
		"type": "image/webp",
		"etag": "\"2b02-/MHQndq8Bdob5XHFEKcAEetR/c0\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 11010,
		"path": "../public/brand/lessons/vAWgFhoaTrQ.webp"
	},
	"/brand/lessons/vs-oUB_uR1E.webp": {
		"type": "image/webp",
		"etag": "\"344a-1Faa3Og16DtZIbbl1+ZLKrjY/f0\"",
		"mtime": "2026-12-29T16:00:13.969Z",
		"size": 13386,
		"path": "../public/brand/lessons/vs-oUB_uR1E.webp"
	},
	"/brand/lessons/x2831KAq-Us.webp": {
		"type": "image/webp",
		"etag": "\"1e98-xy2Pm5yVizzC3aZ6X/Fgo5rPDDw\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 7832,
		"path": "../public/brand/lessons/x2831KAq-Us.webp"
	},
	"/brand/lessons/xLB_uNBluCs.webp": {
		"type": "image/webp",
		"etag": "\"2688-ZHyua9bCyDglNxObkX/hogx6dDo\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 9864,
		"path": "../public/brand/lessons/xLB_uNBluCs.webp"
	},
	"/brand/lessons/yGGTDKVeJJQ.webp": {
		"type": "image/webp",
		"etag": "\"461e-IM2UOShHYmDK2Jp3vVOsPujhIao\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 17950,
		"path": "../public/brand/lessons/yGGTDKVeJJQ.webp"
	},
	"/brand/shards/azeroth.webp": {
		"type": "image/webp",
		"etag": "\"13b2-8qPwU/qeJ08iszY4idrwc2HnmPw\"",
		"mtime": "2026-12-29T16:00:13.913Z",
		"size": 5042,
		"path": "../public/brand/shards/azeroth.webp"
	},
	"/brand/shards/calradia.webp": {
		"type": "image/webp",
		"etag": "\"13c6-4I/21NDMMh7Io826SmI2TNcytww\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 5062,
		"path": "../public/brand/shards/calradia.webp"
	},
	"/brand/shards/fallout.webp": {
		"type": "image/webp",
		"etag": "\"792-3zXZk2kxMtLC2C5ps3yipldgvdc\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 1938,
		"path": "../public/brand/shards/fallout.webp"
	},
	"/brand/shards/kenshi.webp": {
		"type": "image/webp",
		"etag": "\"660-9Np7k6I6Rg6TSn4oY8wgg0ztcJM\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 1632,
		"path": "../public/brand/shards/kenshi.webp"
	},
	"/brand/shards/gothic.webp": {
		"type": "image/webp",
		"etag": "\"bf2-QKmmb+sZk8AeA3AbFF5P1X5Rtwo\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 3058,
		"path": "../public/brand/shards/gothic.webp"
	},
	"/brand/shards/new-york.webp": {
		"type": "image/webp",
		"etag": "\"14312-TZVMK38atFBAxXKZPqFG6jsZR9s\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 82706,
		"path": "../public/brand/shards/new-york.webp"
	},
	"/brand/shards/nolf.webp": {
		"type": "image/webp",
		"etag": "\"77c-o5Ggze32kcysODYY1Br6oh24+UE\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 1916,
		"path": "../public/brand/shards/nolf.webp"
	},
	"/brand/shards/pandora.webp": {
		"type": "image/webp",
		"etag": "\"1194-9j1atJjMGOZ/NZv9NY1Rwaocv04\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 4500,
		"path": "../public/brand/shards/pandora.webp"
	},
	"/brand/shards/poe.webp": {
		"type": "image/webp",
		"etag": "\"9a4-IxSevtRCoNeTURlG9nsXmeeyTyI\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 2468,
		"path": "../public/brand/shards/poe.webp"
	},
	"/brand/shards/pathfinder.webp": {
		"type": "image/webp",
		"etag": "\"1d7a-ztwYsm0BHcqqhu0FoKgxqTcypxw\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 7546,
		"path": "../public/brand/shards/pathfinder.webp"
	},
	"/brand/shards/quake.webp": {
		"type": "image/webp",
		"etag": "\"ff4-NDRzYz/8R5KJbEF47XaWwI3DVFE\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 4084,
		"path": "../public/brand/shards/quake.webp"
	},
	"/brand/shards/rangers.webp": {
		"type": "image/webp",
		"etag": "\"6e8-iRswEIn++IItny23lt6YrXLlA4M\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 1768,
		"path": "../public/brand/shards/rangers.webp"
	},
	"/brand/shards/sector.webp": {
		"type": "image/webp",
		"etag": "\"ce6-wCo1+Iq7B9D+hik80tnxbFrONGQ\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 3302,
		"path": "../public/brand/shards/sector.webp"
	},
	"/brand/shards/tomb.webp": {
		"type": "image/webp",
		"etag": "\"bf6-PJRRsaGHe/mcV9p+KexGRK546KQ\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 3062,
		"path": "../public/brand/shards/tomb.webp"
	},
	"/brand/shards/zomboid.webp": {
		"type": "image/webp",
		"etag": "\"8a2-6f/W1cdrQLGRUPx0Y3bdKOMofqs\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 2210,
		"path": "../public/brand/shards/zomboid.webp"
	},
	"/brand/slides/azeroth.webp": {
		"type": "image/webp",
		"etag": "\"14b4a-ajhyy4siTo5l3HI+1zg8YKTmdbA\"",
		"mtime": "2026-12-29T16:00:13.913Z",
		"size": 84810,
		"path": "../public/brand/slides/azeroth.webp"
	},
	"/brand/slides/calradia.webp": {
		"type": "image/webp",
		"etag": "\"224e6-8pTId0wgR41VRElFtFI2RoK3zS0\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 140518,
		"path": "../public/brand/slides/calradia.webp"
	},
	"/brand/slides/fallout.webp": {
		"type": "image/webp",
		"etag": "\"19a82-gHaatieBn7L9Itj9v36rCSUKDBQ\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 105090,
		"path": "../public/brand/slides/fallout.webp"
	},
	"/brand/slides/gothic.webp": {
		"type": "image/webp",
		"etag": "\"11910-2hox4+BoTIjY2cRobilsG0Ob3cs\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 71952,
		"path": "../public/brand/slides/gothic.webp"
	},
	"/brand/slides/hall.webp": {
		"type": "image/webp",
		"etag": "\"5158-RDuVYLVMZ5ocP75bPSxM0gIsGwA\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 20824,
		"path": "../public/brand/slides/hall.webp"
	},
	"/brand/slides/kenshi.webp": {
		"type": "image/webp",
		"etag": "\"246f6-8jysfAsg65wKnzlH1nV4GLoU+w0\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 149238,
		"path": "../public/brand/slides/kenshi.webp"
	},
	"/brand/slides/nito.webp": {
		"type": "image/webp",
		"etag": "\"dbbc-J5iJpE3x1/onuyWx/JFEMlHi6gY\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 56252,
		"path": "../public/brand/slides/nito.webp"
	},
	"/brand/slides/nito2.webp": {
		"type": "image/webp",
		"etag": "\"cbc0-w8e9SZQ08UqXt+pOkHtgkf2DdLE\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 52160,
		"path": "../public/brand/slides/nito2.webp"
	},
	"/brand/slides/nito3.webp": {
		"type": "image/webp",
		"etag": "\"c8b0-0T2AkQBfGIoQD1Ni6sGnDmOgU20\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 51376,
		"path": "../public/brand/slides/nito3.webp"
	},
	"/brand/slides/rangers.webp": {
		"type": "image/webp",
		"etag": "\"2f2d2-00XTR0EzGp4p5A0AuL2PPQZA/bo\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 193234,
		"path": "../public/brand/slides/rangers.webp"
	},
	"/brand/slides/zomboid.webp": {
		"type": "image/webp",
		"etag": "\"104ba-9hU4ocVWvgciS0mwGFtVgDqyNsE\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 66746,
		"path": "../public/brand/slides/zomboid.webp"
	},
	"/brand/worlds/double-dragon-casino.webp": {
		"type": "image/webp",
		"etag": "\"592e4-kwOVhQVkkCow4Jt9+ED1AgTAvDg\"",
		"mtime": "2026-12-29T16:00:13.917Z",
		"size": 365284,
		"path": "../public/brand/worlds/double-dragon-casino.webp"
	},
	"/brand/worlds/double-dragon.webp": {
		"type": "image/webp",
		"etag": "\"37478-EDe0Yu37xEbOcovYATyTlw64kiM\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 226424,
		"path": "../public/brand/worlds/double-dragon.webp"
	},
	"/brand/worlds/double-dragon-hall.webp": {
		"type": "image/webp",
		"etag": "\"4bd3c-HT167cyPLvOZF/MrF/pHPAoHA8s\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 310588,
		"path": "../public/brand/worlds/double-dragon-hall.webp"
	},
	"/brand/worlds/new-york-kick.webp": {
		"type": "image/webp",
		"etag": "\"511c8-dEElv1dGUeZHbYTCxUBRzRs2Niw\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 332232,
		"path": "../public/brand/worlds/new-york-kick.webp"
	},
	"/brand/worlds/new-york-metro.webp": {
		"type": "image/webp",
		"etag": "\"38dce-0xJDezFCn6+L3FYQwnuH/vmPSM4\"",
		"mtime": "2026-12-29T16:00:13.973Z",
		"size": 232910,
		"path": "../public/brand/worlds/new-york-metro.webp"
	},
	"/brand/worlds/new-york.webp": {
		"type": "image/webp",
		"etag": "\"4d64c-9cjQYq8O47h53QfYcaCg8a4/Z0U\"",
		"mtime": "2026-12-29T16:00:13.977Z",
		"size": 317004,
		"path": "../public/brand/worlds/new-york.webp"
	},
	"/brand/worlds/quasimorph-bridge.webp": {
		"type": "image/webp",
		"etag": "\"30be4-pGS449O4R+TbyUcKkuiDvZoigEY\"",
		"mtime": "2026-12-29T16:00:13.977Z",
		"size": 199652,
		"path": "../public/brand/worlds/quasimorph-bridge.webp"
	},
	"/brand/worlds/quasimorph-corridor.webp": {
		"type": "image/webp",
		"etag": "\"3ce76-c8wiPLSzLPN/AEQF8lLIhdLCtps\"",
		"mtime": "2026-12-29T16:00:13.985Z",
		"size": 249462,
		"path": "../public/brand/worlds/quasimorph-corridor.webp"
	},
	"/brand/worlds/quasimorph.webp": {
		"type": "image/webp",
		"etag": "\"3ec60-D3/MsrDZ25FR/5YjuCLHMZmdcAE\"",
		"mtime": "2026-12-29T16:00:13.989Z",
		"size": 257120,
		"path": "../public/brand/worlds/quasimorph.webp"
	},
	"/chronicle/party/lucy-face.jpg": {
		"type": "image/jpeg",
		"etag": "\"11637-qX1jvoxlQ3qP6ls6Xau9GHJE2bM\"",
		"mtime": "2026-12-29T16:00:13.933Z",
		"size": 71223,
		"path": "../public/chronicle/party/lucy-face.jpg"
	},
	"/chronicle/party/lucy-ref.jpg": {
		"type": "image/jpeg",
		"etag": "\"281da-TG5kKr0mv+NxHXAb+Kywl59EXvA\"",
		"mtime": "2026-12-29T16:00:14.137Z",
		"size": 164314,
		"path": "../public/chronicle/party/lucy-ref.jpg"
	},
	"/chronicle/party/lucy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11637-qX1jvoxlQ3qP6ls6Xau9GHJE2bM\"",
		"mtime": "2026-12-29T16:00:14.137Z",
		"size": 71223,
		"path": "../public/chronicle/party/lucy.jpg"
	},
	"/chronicle/tome/ny-m1.webp": {
		"type": "image/webp",
		"etag": "\"49b3a-SsdYEDp0RsFWmiS6hzXa3ZK7iKA\"",
		"mtime": "2026-12-29T16:00:13.937Z",
		"size": 301882,
		"path": "../public/chronicle/tome/ny-m1.webp"
	},
	"/chronicle/tome/ny-m13.webp": {
		"type": "image/webp",
		"etag": "\"4d7aa-bWCdXUb6b0cke5OqXsd50fVDvog\"",
		"mtime": "2026-12-29T16:00:14.137Z",
		"size": 317354,
		"path": "../public/chronicle/tome/ny-m13.webp"
	},
	"/chronicle/tome/ny-m6.webp": {
		"type": "image/webp",
		"etag": "\"5935c-tSnYMpLbfAwpoekILitoOVvukyg\"",
		"mtime": "2026-12-29T16:00:14.141Z",
		"size": 365404,
		"path": "../public/chronicle/tome/ny-m6.webp"
	},
	"/chronicle/tome/ny-m3.webp": {
		"type": "image/webp",
		"etag": "\"6372a-zzBYPb1hV8qXx5SS+XNHDy0IJtk\"",
		"mtime": "2026-12-29T16:00:14.141Z",
		"size": 407338,
		"path": "../public/chronicle/tome/ny-m3.webp"
	},
	"/chronicle/tome/t2-01.jpg": {
		"type": "image/jpeg",
		"etag": "\"36f43-h4uH715NTy3gx6eKZ2H313RTeb8\"",
		"mtime": "2026-12-29T16:00:14.153Z",
		"size": 225091,
		"path": "../public/chronicle/tome/t2-01.jpg"
	},
	"/chronicle/music/sleeves/rangers.jpg": {
		"type": "image/jpeg",
		"etag": "\"40b35-1y+XKyE+Xba+Bi+9dBrFPD03GYY\"",
		"mtime": "2026-12-29T16:00:13.937Z",
		"size": 265013,
		"path": "../public/chronicle/music/sleeves/rangers.jpg"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-29T16:00:14.145Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-29T16:00:14.145Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-29T16:00:14.145Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-29T16:00:14.153Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-29T16:00:14.153Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-29T16:00:14.153Z",
		"size": 2401,
		"path": "../public/__grok/install/assets/homescreen/plus.svg"
	},
	"/chronicle/music/nito.mp3": {
		"type": "audio/mpeg",
		"etag": "\"3323a6-W6Onh2MgHqNIHp1Rc807tWmK6ek\"",
		"mtime": "2026-12-29T16:00:14.069Z",
		"size": 3351462,
		"path": "../public/chronicle/music/nito.mp3"
	},
	"/chronicle/music/sdelay.mp3": {
		"type": "audio/mpeg",
		"etag": "\"33a57b-uSh5zifKI30AezREEdWmfX1QT3Q\"",
		"mtime": "2026-12-29T16:00:14.129Z",
		"size": 3384699,
		"path": "../public/chronicle/music/sdelay.mp3"
	},
	"/chronicle/music/koroli.mp3": {
		"type": "audio/mpeg",
		"etag": "\"46ec75-cP5BGw9wXQJfQpCi1xo2/IuSpYY\"",
		"mtime": "2026-12-29T16:00:13.989Z",
		"size": 4648053,
		"path": "../public/chronicle/music/koroli.mp3"
	},
	"/chronicle/music/schit.mp3": {
		"type": "audio/mpeg",
		"etag": "\"4e9e35-i1mUrC8c3Y/E5mOi4scq29hLcK4\"",
		"mtime": "2026-12-29T16:00:14.113Z",
		"size": 5152309,
		"path": "../public/chronicle/music/schit.mp3"
	},
	"/chronicle/music/oblaka.mp3": {
		"type": "audio/mpeg",
		"etag": "\"4adb13-2BmUyCtbaONGvbwE19IXIZwyjFM\"",
		"mtime": "2026-12-29T16:00:14.101Z",
		"size": 4905747,
		"path": "../public/chronicle/music/oblaka.mp3"
	},
	"/chronicle/music/kryshi.mp3": {
		"type": "audio/mpeg",
		"etag": "\"492709-XSYtuTeKd9lbsHr9rtstyg+ZKNA\"",
		"mtime": "2026-12-29T16:00:14.025Z",
		"size": 4794121,
		"path": "../public/chronicle/music/kryshi.mp3"
	},
	"/chronicle/music/stalo.mp3": {
		"type": "audio/mpeg",
		"etag": "\"4f2582-vVVwGg1hrixx7y2yKVi5s8QC3FY\"",
		"mtime": "2026-12-29T16:00:14.157Z",
		"size": 5186946,
		"path": "../public/chronicle/music/stalo.mp3"
	},
	"/chronicle/music/derzhitsya.mp3": {
		"type": "audio/mpeg",
		"etag": "\"61f7f5-7pVLyKHWSwmA468gJPUUdKRf08A\"",
		"mtime": "2026-12-29T16:00:13.929Z",
		"size": 6420469,
		"path": "../public/chronicle/music/derzhitsya.mp3"
	},
	"/brand/slides/nito.mp4": {
		"type": "video/mp4",
		"etag": "\"a4655e-SUeFxHShD5KDcNPv3MEfiKIDNCg\"",
		"mtime": "2026-12-29T16:00:14.017Z",
		"size": 10773854,
		"path": "../public/brand/slides/nito.mp4"
	},
	"/brand/slides/nito2.mp4": {
		"type": "video/mp4",
		"etag": "\"12dcf11-yg2F1l/Ln17a0KnLUgABhU7MCv0\"",
		"mtime": "2026-12-29T16:00:14.033Z",
		"size": 19779345,
		"path": "../public/brand/slides/nito2.mp4"
	},
	"/brand/slides/nito3.mp4": {
		"type": "video/mp4",
		"etag": "\"12cce53-m6JWGRCxVKdmhxL/mhtSDR/1RQs\"",
		"mtime": "2026-12-29T16:00:14.029Z",
		"size": 19713619,
		"path": "../public/brand/slides/nito3.mp4"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region scripts/install-page.html?raw
var install_page_default = "<!DOCTYPE html>\n<html lang=\"en\" class=\"device-desktop\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"color-scheme\" content=\"dark\" />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"{{APP_NAME}}\" />\n    <title>Add {{APP_NAME}} to your Home Screen</title>\n    <link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\" />\n    <link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\" />\n    <link rel=\"stylesheet\" href=\"/__grok/install/styles.css\" />\n    <script>\n      (function () {\n        var ua = navigator.userAgent || \"\";\n        var touch = navigator.maxTouchPoints || 0;\n        var isiPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);\n        var isiPhone = /iPhone|iPod/.test(ua);\n        var isIOS = isiPhone || isiPad;\n        var isAndroid = /Android/i.test(ua);\n        var isAndroidPhone = isAndroid && /Mobile/i.test(ua);\n        var isAndroidTablet = isAndroid && !/Mobile/i.test(ua);\n        var minSide = Math.min(screen.width || 0, screen.height || 0);\n        var maxSide = Math.max(screen.width || 0, screen.height || 0);\n\n        var type = \"desktop\";\n        if (isiPhone) type = \"phone\";\n        else if (isiPad || isAndroidTablet) type = \"tablet\";\n        else if (isAndroidPhone) type = \"phone\";\n        else if (touch > 0 && minSide > 0 && minSide <= 500) type = \"phone\";\n        else if (touch > 0 && minSide > 500 && maxSide <= 1400) type = \"tablet\";\n\n        var iosMajor = null;\n        var osToken = null;\n        var safariToken = null;\n        var iphoneOs = ua.match(/iPhone OS (\\d+)[._]/);\n        var ipadOs = ua.match(/CPU OS (\\d+)[._](\\d+) like Mac OS X/);\n        var safariVer = ua.match(/Version\\/(\\d+)[._]/);\n        if (iphoneOs) osToken = parseInt(iphoneOs[1], 10);\n        else if (ipadOs) osToken = parseInt(ipadOs[1], 10);\n        if (isIOS && safariVer) safariToken = parseInt(safariVer[1], 10);\n        if (osToken != null || safariToken != null) {\n          iosMajor = Math.max(osToken || 0, safariToken || 0);\n        }\n\n        var root = document.documentElement;\n        var classes = [\"device-\" + type];\n        if (iosMajor != null) {\n          root.dataset.ios = String(iosMajor);\n          classes.push(iosMajor >= 27 ? \"ios-27-plus\" : \"ios-below-27\");\n        }\n        root.className = classes.join(\" \");\n      })();\n    <\/script>\n  </head>\n  <body>\n    <div class=\"page\">\n      <header class=\"powered\" aria-label=\"Powered by Grok\">\n        <span class=\"powered-by\">Powered by</span>\n        <span class=\"powered-brand\">\n          <img\n            class=\"grok-logo\"\n            src=\"/__grok/install/assets/homescreen/logo-grok.svg\"\n            width=\"14\"\n            height=\"14\"\n            alt=\"\"\n          />\n          <span class=\"powered-grok\">Grok</span>\n        </span>\n      </header>\n\n      <main class=\"content\">\n        <div class=\"ob\" aria-hidden=\"true\">\n          <img\n            class=\"ob-img ob-phone\"\n            src=\"/__grok/install/assets/homescreen/ob-phone.png\"\n            width=\"338\"\n            height=\"294\"\n            alt=\"\"\n          />\n          <img\n            class=\"ob-img ob-ipad\"\n            src=\"/__grok/install/assets/homescreen/ob-ipad.png\"\n            width=\"634\"\n            height=\"294\"\n            alt=\"\"\n          />\n        </div>\n\n        <section class=\"copy\">\n          <h1>Add {{APP_NAME}} to your&nbsp;Home&nbsp;Screen</h1>\n\n          <div class=\"steps\">\n            <p class=\"step step-tap step-ios27\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-puzzle.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar, then</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar, then</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n            </p>\n\n            <p class=\"step step-tap step-ios-legacy\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar</span>\n            </p>\n\n            <p class=\"step step-select\">\n              <span class=\"muted\">Select</span>\n              <span class=\"add-label\">\n                <img\n                  class=\"plus-icon\"\n                  src=\"/__grok/install/assets/homescreen/plus.svg\"\n                  width=\"16\"\n                  height=\"16\"\n                  alt=\"\"\n                />\n                <span class=\"add-text\">Add to Home Screen</span>\n              </span>\n            </p>\n          </div>\n        </section>\n      </main>\n\n      <main class=\"content content-desktop\">\n        <section class=\"copy\">\n          <h1>Open this link on your iPhone&nbsp;or&nbsp;iPad</h1>\n          <p class=\"desktop-note\">\n            This page shows how to add {{APP_NAME}} to an iOS Home Screen.\n          </p>\n          <a class=\"desktop-open\" href=\"{{APP_URL}}\">Open {{APP_NAME}}</a>\n        </section>\n      </main>\n    </div>\n  </body>\n</html>\n";
//#endregion
//#region \0virtual:grok-og-identity
var grokOgIdentity = { "site": {
	"title": "Ghostpot",
	"card": "custom",
	"image": "/og.jpg"
} };
//#endregion
//#region scripts/grok-pwa-shared.mjs
/**
* Single source of truth for platform head chrome (PWA, extensions.js, OG),
* shared by the Vite plugin and Nitro middleware. Plain ESM so `node --test`
* and the Nitro bundler can both consume it.
*/
var DEFAULT_APP_NAME = "Grok App";
var OG_SITE_REL_PATH = "src/lib/og/site.json";
var SHARE_META_KEYS = /* @__PURE__ */ new Set([
	"og:title",
	"og:description",
	"og:image",
	"og:image:width",
	"og:image:height",
	"og:type",
	"og:url",
	"og:site_name",
	"twitter:card",
	"twitter:title",
	"twitter:image",
	"twitter:description",
	"x:game:image",
	"x:game:image:width",
	"x:game:image:height"
]);
function escapeHtml(value) {
	return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
/** Inverse of escapeHtml. Decode &amp; last so a single pass undoes one encode. */
function unescapeHtml(value) {
	return String(value).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", "\"").replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}
/** 6-digit hex for the og.grok.me placeholder, or "" if site.color is missing/invalid. */
function placeholderCardColor(site = {}) {
	const raw = String(site.color ?? "").trim();
	const hex = raw.startsWith("#") ? raw.slice(1) : raw;
	return /^[0-9a-fA-F]{6}$/.test(hex) ? hex : "";
}
/**
* "wild-race.grok.me" → "Wild Race". Only published app hosts encode the
* display name in the first label. Preview / guest hosts are image origins
* only — slugifying them produced internal names like "Hds Abc 3000 Xy".
*/
function appNameFromHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host.endsWith(".grok.me")) return DEFAULT_APP_NAME;
	const slug = host.split(".")[0] ?? "";
	if (!slug || slug === "www" || !/^[a-z0-9-]{1,63}$/.test(slug)) return DEFAULT_APP_NAME;
	return slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ") || "Grok App";
}
/** True for Vercel system domains. Envoy rewrites origin Host to these; they SSO-protect `/og.jpg`. */
function isVercelSystemHost(host) {
	return host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com");
}
/** Hostname suitable for absolute og:image URLs. Preview guests (X-Forwarded-Host) are allowed. */
function publicAppHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (isVercelSystemHost(host)) return "";
	return host;
}
/**
* Published apps always use `VITE_PUBLIC_HOSTNAME` (the grok.me host the
* deployer injects). Live preview has no such env, so fall back to the
* request host / X-Forwarded-Host. Never prefer request Host on a published
* app — Envoy rewrites it to `*.vercel.app`.
*/
function resolvePublicHost(hostHeader) {
	return publicAppHost(process.env?.VITE_PUBLIC_HOSTNAME) || publicAppHost(hostHeader);
}
function isInstallQuery(url) {
	const query = String(url ?? "").split("?", 2)[1] ?? "";
	const params = new URLSearchParams(query);
	const install = params.get("install");
	const platform = (params.get("platform") ?? "").toLowerCase();
	return (install === "1" || install === "true") && platform === "ios";
}
/** Paths that can carry an app document (vs assets / API / internals). */
function isDocumentPath(pathname) {
	const path = String(pathname ?? "");
	return !path.startsWith("/__grok/") && !path.startsWith("/api/") && !path.startsWith("/@") && !path.startsWith("/node_modules") && !/\.[a-z0-9]+$/i.test(path);
}
function acceptsHtml(accept) {
	const value = String(accept ?? "");
	return value === "" || value.includes("text/html") || value.includes("*/*");
}
/** The same URL without the install-tutorial params (used as the app link). */
function stripInstallParams(url) {
	const [path = "/", query = ""] = String(url ?? "/").split("?", 2);
	const params = new URLSearchParams(query);
	params.delete("install");
	params.delete("platform");
	const rest = params.toString();
	return rest ? `${path}?${rest}` : path;
}
function renderInstallPageHtml(template, { host, url } = {}) {
	return String(template).replaceAll("{{APP_NAME}}", escapeHtml(appNameFromHost(host))).replaceAll("{{APP_URL}}", escapeHtml(stripInstallParams(url)));
}
function renderWebManifest(hostHeader) {
	const name = appNameFromHost(hostHeader);
	return JSON.stringify({
		name,
		short_name: name,
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [{
			src: "/__grok/icon-180.png",
			sizes: "180x180",
			type: "image/png"
		}]
	}, null, 2);
}
function grokPwaHeadTags(appName = DEFAULT_APP_NAME) {
	return [
		["manifest", "<link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\">"],
		["apple-touch-icon", "<link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\">"],
		["apple-mobile-web-app-title", `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appName)}">`],
		["apple-mobile-web-app-status-bar-style", "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">"],
		["theme-color", "<meta name=\"theme-color\" content=\"#000000\">"]
	];
}
var GROK_EXTENSIONS_SCRIPT_SRC = "https://grok.com/grok-app-builder/extensions.js";
function readGrokProjectId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_PROJECT_ID : "";
	return String(fromProcess ?? "").trim();
}
function readGrokExtensionsEnabled() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_GROK_EXTENSIONS : "";
	return String(fromProcess ?? "").trim() !== "0";
}
function readXCreator() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR : "";
	return String(fromProcess ?? "").trim();
}
function readXCreatorId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR_ID : "";
	return String(fromProcess ?? "").trim();
}
function grokXCreatorHeadTags(creator = readXCreator(), creatorId = readXCreatorId()) {
	const name = String(creator ?? "").trim();
	const id = String(creatorId ?? "").trim();
	if (!name || !id) return [];
	return [`<meta property="x:creator" content="${escapeHtml(name)}">`, `<meta property="x:creator:id" content="${escapeHtml(id)}">`];
}
/** Platform "Created with Grok" banner — injected into every HTML document. */
function grokExtensionsHeadTags(projectId = readGrokProjectId()) {
	const id = escapeHtml(projectId);
	const tags = [];
	if (projectId) tags.push(`<meta name="grok-project-id" content="${id}">`);
	if (!readGrokExtensionsEnabled()) return tags;
	tags.push(`<script src="${GROK_EXTENSIONS_SCRIPT_SRC}"${projectId ? ` data-project-id="${id}"` : ""} defer><\/script>`);
	return tags;
}
function readOgSite(cwd = process.cwd()) {
	try {
		const raw = readFileSync(join(cwd, OG_SITE_REL_PATH), "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
}
/** Public path of an on-disk share card, or "" if neither file exists. */
function ogCardPublicPath(cwd = process.cwd()) {
	if (existsSync(join(cwd, "public/og.jpg"))) return "/og.jpg";
	if (existsSync(join(cwd, "public/og.png"))) return "/og.png";
	return "";
}
function detectCustomOgCard(cwd = process.cwd(), site = {}) {
	if (ogCardPublicPath(cwd)) return true;
	return siteHasCustomCard(site) || Boolean(String(site.image ?? "").trim());
}
/** Snapshot for Vite/Nitro to bake into the server bundle (Vercel has no workspace FS). */
function snapshotOgIdentity(cwd = process.cwd()) {
	const site = { ...readOgSite(cwd) };
	const disk = ogCardPublicPath(cwd);
	if (disk) {
		site.card = "custom";
		site.image = disk;
	} else {
		if (siteHasCustomCard(site)) delete site.card;
		if (site.image) delete site.image;
	}
	if (existsSync(join(cwd, "public/x-banner.jpg"))) site.banner = site.banner || "/x-banner.jpg";
	return { site };
}
function ogServiceUrl() {
	return (String(process.env?.VITE_OG_SERVICE_URL ?? "").trim() || "https://og.grok.me").replace(/\/+$/, "");
}
function titleFromDocument(html) {
	const match = String(html ?? "").match(/<title\b[^>]*>([^<]*)<\/title>/i);
	return match ? unescapeHtml(match[1]).trim() : "";
}
function resolveOgTitle(site = {}, appName = DEFAULT_APP_NAME, host = "", documentTitle = "") {
	const fromSite = String(site.title ?? "").trim();
	if (fromSite) return fromSite;
	const fromDoc = String(documentTitle ?? "").trim();
	if (fromDoc) return fromDoc;
	const fromHost = appNameFromHost(host);
	if (fromHost && fromHost !== "Grok App") return fromHost;
	return String(appName ?? "").trim() || "Grok App";
}
function siteHasCustomCard(site = {}) {
	return String(site.card ?? "").toLowerCase() === "custom";
}
/**
* Preview: public/og.jpg|png on disk.
* Vercel: the bake (`card=custom` / `image`) because the function cannot stat public/.
* Otherwise empty — caller emits the og.grok.me placeholder.
*/
function resolveOgCardAsset(site = {}, cwd = process.cwd()) {
	return ogCardPublicPath(cwd) || (detectCustomOgCard(cwd, site) ? String(site.image ?? "").trim() || "/og.jpg" : "");
}
/** Stamp `card=custom` when public/og.jpg or public/og.png is on disk. */
function applyCustomCardFromFs(site, cwd) {
	const disk = ogCardPublicPath(cwd);
	if (!disk) return site;
	return {
		...site,
		card: "custom",
		image: disk
	};
}
function grokOgHeadTags({ host = "", appName = DEFAULT_APP_NAME, site = {}, documentTitle = "", cwd = process.cwd() } = {}) {
	const title = resolveOgTitle(site, appName, host, documentTitle);
	const publicHost = resolvePublicHost(host);
	const tags = [`<meta name="twitter:card" content="summary_large_image">`, `<meta property="og:title" content="${escapeHtml(title)}">`];
	const description = String(site.description ?? "").trim();
	if (description) tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
	if (String(site.type ?? "").toLowerCase() === "x:game") tags.push(`<meta property="og:type" content="x:game">`);
	if (publicHost) {
		const asset = resolveOgCardAsset(site, cwd);
		const custom = Boolean(asset);
		let image = custom ? `https://${publicHost}${asset.startsWith("/") ? asset : `/${asset}`}` : `${ogServiceUrl()}/v1/card.png?host=${encodeURIComponent(publicHost)}&title=${encodeURIComponent(title)}`;
		const color = !custom ? placeholderCardColor(site) : "";
		if (color) image += `&color=${encodeURIComponent(color)}`;
		tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`);
		tags.push(`<meta property="og:image:width" content="1200">`);
		tags.push(`<meta property="og:image:height" content="630">`);
		const banner = String(site.banner ?? "").trim();
		if (banner) {
			const bannerUrl = `https://${publicHost}${banner.startsWith("/") ? banner : `/${banner}`}`;
			tags.push(`<meta property="x:game:image" content="${escapeHtml(bannerUrl)}">`);
			tags.push(`<meta property="x:game:image:width" content="1200">`);
			tags.push(`<meta property="x:game:image:height" content="264">`);
		}
	}
	return tags;
}
function stripGrokExtensionsScript(html) {
	return String(html).replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*\/grok-app-builder\/extensions\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
}
function stripShareMetaTags(html) {
	return String(html).replace(/<meta\b[^>]*>/gi, (tag) => {
		const attrs = [...tag.matchAll(/\b(?:property|name)\s*=\s*["']([^"']+)["']/gi)];
		for (const match of attrs) if (SHARE_META_KEYS.has(String(match[1]).toLowerCase())) return "";
		return tag;
	});
}
function insertAfterHeadOpen(html, snippet) {
	if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (open) => `${open}${snippet}`);
	if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, (open) => `${open}<head>${snippet}</head>`);
	return `<!doctype html><html><head>${snippet}</head>${html}`;
}
function insertBeforeHeadClose(html, snippet) {
	if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}</head>`);
	return insertAfterHeadOpen(html, snippet);
}
function normalizeHeadContext(ctx = {}) {
	const cwd = ctx.cwd ?? process.cwd();
	const site = applyCustomCardFromFs(ctx.site !== void 0 ? ctx.site : snapshotOgIdentity(cwd).site, cwd);
	return {
		appName: resolveOgTitle(site, ctx.appName ?? "Grok App", ctx.host ?? ""),
		projectId: ctx.projectId ?? readGrokProjectId(),
		creator: ctx.creator ?? readXCreator(),
		creatorId: ctx.creatorId ?? readXCreatorId(),
		host: ctx.host ?? "",
		cwd,
		site
	};
}
function injectGrokPwaHead(html, ctx = {}) {
	if (typeof html !== "string") return html;
	const { site, projectId, creator, creatorId, host, cwd } = normalizeHeadContext(ctx);
	const documentTitle = titleFromDocument(html);
	const appName = resolveOgTitle(site, ctx.appName ?? "Grok App", host, documentTitle);
	let next = stripShareMetaTags(html);
	if (!readGrokExtensionsEnabled()) next = stripGrokExtensionsScript(next);
	const missing = grokPwaHeadTags(appName).filter(([key]) => {
		if (key === "manifest") return !next.includes("href=\"/__grok/manifest.webmanifest\"");
		if (key === "apple-touch-icon") return !next.includes("href=\"/__grok/icon-180.png\"");
		return !next.includes(`name="${key}"`);
	}).map(([, tag]) => tag);
	next = insertAfterHeadOpen(next, grokOgHeadTags({
		host,
		appName,
		site,
		documentTitle,
		cwd
	}).join(""));
	if (readGrokExtensionsEnabled() && !next.includes("/grok-app-builder/extensions.js")) missing.push(...grokExtensionsHeadTags(projectId));
	else if (projectId && !next.includes("name=\"grok-project-id\"")) missing.push(`<meta name="grok-project-id" content="${escapeHtml(projectId)}">`);
	if (projectId && !next.includes("property=\"grok:app_id\"") && !next.includes("property='grok:app_id'")) missing.push(`<meta property="grok:app_id" content="${escapeHtml(projectId)}">`);
	const creatorTags = grokXCreatorHeadTags(creator, creatorId);
	if (creatorTags.length > 0) {
		if (!(next.includes("property=\"x:creator\" content=") || next.includes("property='x:creator' content="))) missing.push(creatorTags[0]);
		if (!next.includes("property=\"x:creator:id\"")) missing.push(creatorTags[1]);
	}
	if (missing.length === 0) return next;
	return insertBeforeHeadClose(next, missing.join(""));
}
function findHeadClose(buf) {
	return buf.toString("latin1").search(/<\/head>/i);
}
/**
* Streaming head injector: buffers only until `</head>` (ASCII marker; never
* appears inside a UTF-8 continuation byte), overwrites share-card metas,
* then passes later chunks through so streaming SSR keeps streaming.
*/
function createHeadInjector(ctx = {}) {
	const normalized = normalizeHeadContext(ctx);
	/** @type {Buffer[]} */
	let pending = [];
	let done = false;
	const apply = (html) => injectGrokPwaHead(html, {
		appName: normalized.appName,
		projectId: normalized.projectId,
		creator: normalized.creator,
		creatorId: normalized.creatorId,
		host: normalized.host,
		cwd: normalized.cwd,
		site: normalized.site
	});
	return {
		/** @param {Uint8Array | string} chunk @returns {Buffer[]} chunks ready to emit */
		push(chunk) {
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			if (done) return [buf];
			pending.push(buf);
			const joined = Buffer.concat(pending);
			const at = findHeadClose(joined);
			if (at === -1) return [];
			done = true;
			pending = [];
			const closeLen = joined.toString("latin1", at).match(/^<\/head>/i)[0].length;
			const head = apply(joined.subarray(0, at + closeLen).toString("utf8"));
			return [Buffer.concat([Buffer.from(head, "utf8"), joined.subarray(at + closeLen)])];
		},
		/** @returns {Buffer[]} whatever is still buffered (no `</head>` seen) */
		flush() {
			if (done || pending.length === 0) return [];
			const rest = Buffer.concat(pending);
			pending = [];
			done = true;
			return [Buffer.from(apply(rest.toString("utf8")), "utf8")];
		}
	};
}
//#endregion
//#region server/middleware/grok-pwa.ts
/**
* Deployed-app (Nitro) half of the platform PWA chrome. Auto-registered as
* global h3 middleware because vite.config.ts sets `serverDir: "./server"` —
* without that option Nitro v3 never scans this directory.
*
* - `?install=1&platform=ios` on a document path → the Home Screen tutorial,
*   bundled into the server build via `?raw` (the public/ directory is CDN
*   static output on Vercel and not readable from the function).
* - `/__grok/manifest.webmanifest` → per-app-named manifest (kept out of
*   public/ so this dynamic response is the only one).
* - Other HTML documents → stream-inject PWA + OG head tags at `</head>`.
*   OG identity is baked via `virtual:grok-og-identity` at `vite build`
*   (this function cannot read `src/lib/og/site.json` or `public/og.jpg`).
*   This must be a middleware transforming `next()`: h3 discards the `response`
*   runtime hook's return value, and `render:html` does not exist in Nitro v3.
*/
function requestHost(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
function injectHeadStreaming(response, host) {
	const injector = createHeadInjector({
		host,
		site: grokOgIdentity.site
	});
	const transformed = response.body.pipeThrough(new TransformStream({
		transform(chunk, controller) {
			for (const out of injector.push(chunk)) controller.enqueue(out);
		},
		flush(controller) {
			for (const out of injector.flush()) controller.enqueue(out);
		}
	}));
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(transformed, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function grokPwaMiddleware(event, next) {
	if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
	const path = event.url.pathname;
	const urlWithQuery = path + event.url.search;
	if (path === "/__grok/manifest.webmanifest" || path === "/__grok/manifest.json") return new Response(renderWebManifest(requestHost(event)), { headers: {
		"content-type": "application/manifest+json; charset=utf-8",
		"cache-control": "no-cache"
	} });
	if (isInstallQuery(urlWithQuery) && isDocumentPath(path) && acceptsHtml(event.req.headers.get("accept"))) {
		const html = renderInstallPageHtml(install_page_default, {
			host: requestHost(event),
			url: urlWithQuery
		});
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-cache"
		} });
	}
	if (!isDocumentPath(path)) return next();
	const result = await next();
	if (result instanceof Response && result.body && String(result.headers.get("content-type") ?? "").includes("text/html") && !result.headers.get("content-encoding")) return injectHeadStreaming(result, requestHost(event));
	return result;
}
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_IO091Z = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_IO091Z
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default), toEventHandler(grokPwaMiddleware)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
