import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./app";
import { GROUPS } from "./components";
import { HOME, MISSING, ROUTES, SITE, componentPath, type Route } from "./routes";

export async function render(route: Route) {
  const loaded = await route.load();
  return { html: renderToString(<StrictMode><App route={route} loaded={loaded} /></StrictMode>), loaded };
}

export { GROUPS, HOME, MISSING, ROUTES, SITE, componentPath };
