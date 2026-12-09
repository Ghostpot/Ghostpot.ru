import { x as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as Route$2 } from "./_ssr/router-CnuVE9Lo.mjs";
import { t as ChroniclePage } from "./_ssr/chronicle-page-DqiRJ_Lj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_-CLLXQzCn.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = function SectionPage() {
	const page = Route$2.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChroniclePage, { view: page.view });
};
//#endregion
export { SplitComponent as component };
