import { i as __toESM } from "../_runtime.mjs";
import { Y as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as parseHash } from "./chronicle-DaZeph8C.mjs";
import { t as ChroniclePage } from "./chronicle-page-DqiRJ_Lj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BewDj-2W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const [view, setView] = (0, import_react.useState)({ name: "home" });
	(0, import_react.useEffect)(() => {
		const sync = () => setView(parseHash());
		sync();
		window.addEventListener("hashchange", sync);
		return () => window.removeEventListener("hashchange", sync);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChroniclePage, { view });
}
//#endregion
export { Home as component };
