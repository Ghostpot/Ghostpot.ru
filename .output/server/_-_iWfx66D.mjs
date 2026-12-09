import { x as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { d as Shell } from "./_ssr/chronicle-CHTXMorC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_-_iWfx66D.js
var import_jsx_runtime = require_jsx_runtime();
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
	view: { name: "home" },
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker",
			children: "404"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Такой страницы нет" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				children: "На главную"
			}),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/guides",
				children: "Гайды"
			})
		] })
	] })
});
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
