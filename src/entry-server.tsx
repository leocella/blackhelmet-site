import { renderToString } from "react-dom/server";
import { App } from "./App";

export { getRoutes, renderHead, hreflangs, NOT_FOUND_ROUTE, SITE_URL } from "./seo/routes";
export { HTML_LANG } from "./i18n/locale";

export const render = (path: string) => renderToString(<App path={path} />);
export { buildLlms } from "./seo/llms";
