import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "./site.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./app";
import { matchRoute } from "./routes";

const root = document.getElementById("root")!;
const route = matchRoute(window.location.pathname);

void route.load().then((loaded) => {
  const app = <StrictMode><App route={route} loaded={loaded} /></StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
