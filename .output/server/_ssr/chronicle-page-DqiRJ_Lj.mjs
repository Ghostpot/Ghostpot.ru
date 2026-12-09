import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as HomeView, c as MusicView, d as Shell, f as ShopView, g as WorldsView, h as WorldView, i as GalleryView, l as ProgramsView, m as Whisper, n as BookView, o as LawView, p as StreamsView, r as CookieNote, s as LucyView, t as AboutView, u as ReadView } from "./chronicle-DaZeph8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chronicle-page-DqiRJ_Lj.js
var import_jsx_runtime = require_jsx_runtime();
function ChroniclePage({ view }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		view,
		children: [
			view.name === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeView, {}) : null,
			view.name === "worlds" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldsView, {}) : null,
			view.name === "world" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldView, { id: view.id }) : null,
			view.name === "book" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookView, {}) : null,
			view.name === "read" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadView, { id: view.id }) : null,
			view.name === "music" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicView, {}) : null,
			view.name === "gallery" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryView, {}) : null,
			view.name === "shop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopView, {}) : null,
			view.name === "about" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutView, {}) : null,
			view.name === "lucy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LucyView, {}) : null,
			view.name === "streams" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StreamsView, {}) : null,
			view.name === "programs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramsView, {}) : null,
			view.name === "law" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawView, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Whisper, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookieNote, {})
		]
	});
}
//#endregion
export { ChroniclePage as t };
