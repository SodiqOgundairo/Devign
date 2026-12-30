import type { ComponentType } from "react";
import type { Source } from "./parts/code-block";
import type { ComponentProps } from "./parts/props-table";
import { GROUPS, PAGES, type ComponentPage } from "./components";

export const SITE = "https://devign.gr8qm.com";
export const REPO = "https://github.com/SodiqOgundairo/Devign";

export interface Doc {
  html: string;
  headings: Array<{ id: string; title: string }>;
}

export interface LoadedExample {
  component: ComponentType;
  source: Source;
}

export type Loaded =
  | { kind: "home" }
  | { kind: "builder"; Page: ComponentType }
  | { kind: "missing" }
  | { kind: "doc"; doc: Doc }
  | { kind: "component"; page: ComponentPage; examples: LoadedExample[]; props: ComponentProps[] };

export interface Route {
  path: string;
  title: string;
  about: string;
  load: () => Promise<Loaded>;
}

const examples = import.meta.glob<ComponentType>("./examples/*/*.tsx", { import: "default" });
const sources = import.meta.glob<Source>("./examples/*/*.tsx", { import: "default", query: "?code" });
const props = import.meta.glob<ComponentProps[]>("../src/components/*.tsx", { import: "default", query: "?props" });

async function loadComponent(page: ComponentPage): Promise<Loaded> {
  const [loaded, tables] = await Promise.all([
    Promise.all(
      page.examples.map(async ({ id }) => {
        const file = `./examples/${page.slug}/${id}.tsx`;
        const [component, source] = await Promise.all([examples[file](), sources[file]()]);
        return { component, source };
      }),
    ),
    Promise.all(page.files.map((f) => props[`../src/components/${f}.tsx`]())),
  ]);
  return { kind: "component", page, examples: loaded, props: tables.flat() };
}

const doc = (path: string, title: string, about: string, load: () => Promise<{ default: Doc }>): Route => ({
  path,
  title,
  about,
  load: async () => ({ kind: "doc", doc: (await load()).default }),
});

export const GUIDES: Route[] = [
  doc("/start", "Get started", "Install Devign, add two lines of CSS and use your first component.", () => import("../docs/SETUP.md?doc")),
  doc("/theming", "Theming", "Every token Devign reads, what it does, and the few you need to rebrand.", () => import("../docs/THEMING.md?doc")),
  { path: "/builder", title: "Builder", about: "Put components together on a canvas and take the code.", load: async () => ({ kind: "builder", Page: (await import("./pages/builder")).BuilderPage }) },
  doc("/changelog", "Changelog", "What changed in each version, and what to check when you upgrade.", () => import("../docs/CHANGELOG.md?doc")),
];

export const HOME: Route = {
  path: "/",
  title: "Devign: React components that take your colours",
  about: `${PAGES.length} accessible React components on Radix, Tailwind CSS v4 and Motion. Change a few CSS variables and all of them follow, in light and dark.`,
  load: async () => ({ kind: "home" }),
};

export const MISSING: Route = {
  path: "/404",
  title: "Page not found",
  about: "There is nothing at this address.",
  load: async () => ({ kind: "missing" }),
};

export const componentPath = (slug: string) => `/components/${slug}`;

export const ROUTES: Route[] = [
  HOME,
  ...GUIDES,
  ...PAGES.map((p) => ({ path: componentPath(p.slug), title: p.title, about: p.about, load: () => loadComponent(p) })),
];

export function matchRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  return ROUTES.find((r) => r.path === path) ?? MISSING;
}

export { GROUPS };
