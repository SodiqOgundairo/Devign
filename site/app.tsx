import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Paintbrush, Sun } from "lucide-react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
  IconButton,
  Toaster,
  TooltipProvider,
  cn,
} from "devign";
import { Mark } from "./parts/mark";
import { Nav } from "./parts/nav";
import { ThemePanel } from "./parts/theme-panel";
import { TextLink } from "./parts/text-link";
import { Ticks } from "./parts/ticks";
import { ComponentPageView } from "./pages/component";
import { DocPage } from "./pages/doc";
import { HomePage } from "./pages/home";
import { MissingPage } from "./pages/missing";
import { REPO, type Loaded, type Route } from "./routes";
import { apply, read } from "./theme";
import { version } from "../package.json";

const watchMode = (done: () => void) => {
  const observer = new MutationObserver(done);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
};

function ModeButton() {
  const dark = useSyncExternalStore(
    watchMode,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
  return (
    <IconButton
      variant="ghost"
      aria-label={dark ? "Use light mode" : "Use dark mode"}
      onClick={() => apply({ ...read(), mode: dark ? "light" : "dark" })}
    >
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </IconButton>
  );
}

const NAV_SCROLL = "devign-nav-scroll";

function Sidebar({ path }: { path: string }) {
  const box = useRef<HTMLDivElement>(null);
  // Each page is its own document, so the list would jump back to the top.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.scrollTop = Number(sessionStorage.getItem(NAV_SCROLL) ?? 0);
    const here = el.querySelector<HTMLElement>("[aria-current=page]");
    if (here) {
      const a = here.getBoundingClientRect();
      const b = el.getBoundingClientRect();
      if (a.top < b.top + 60 || a.bottom > b.bottom) el.scrollTop += a.top - b.top - b.height / 3;
    }
    const keep = () => sessionStorage.setItem(NAV_SCROLL, String(el.scrollTop));
    el.addEventListener("scroll", keep, { passive: true });
    return () => el.removeEventListener("scroll", keep);
  }, []);

  return (
    <aside className="hidden lg:block">
      <div ref={box} className="sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto pb-10 pl-6 pr-3">
        <Nav path={path} shortcut />
      </div>
    </aside>
  );
}

function Page({ loaded }: { loaded: Loaded }) {
  switch (loaded.kind) {
    case "home": return <HomePage />;
    case "builder": return <loaded.Page />;
    case "missing": return <MissingPage />;
    case "doc": return <DocPage doc={loaded.doc} />;
    case "component": return <ComponentPageView {...loaded} />;
  }
}

export function App({ route, loaded }: { route: Route; loaded: Loaded }) {
  const [menu, setMenu] = useState(false);
  const wide = loaded.kind === "builder";

  return (
    <TooltipProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="flex h-14 items-center gap-1 px-3 sm:px-6">
          <Drawer open={menu} onOpenChange={setMenu}>
            <DrawerTrigger asChild>
              <IconButton variant="ghost" aria-label="All pages" className="lg:hidden"><Menu aria-hidden="true" /></IconButton>
            </DrawerTrigger>
            <DrawerContent position="left" size="sm">
              <DrawerHeader title="All pages" />
              <DrawerBody><Nav path={route.path} /></DrawerBody>
            </DrawerContent>
          </Drawer>
          <a href="/" className="flex items-center gap-2 rounded-md px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Mark className="h-6 w-6" />
            <span className="text-lg font-semibold tracking-tight">Devign</span>
          </a>
          <a href="/changelog" className="ml-1 rounded-sm text-sm tabular-nums text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[359px]:hidden">
            {version}
          </a>
          <div className="ml-auto flex items-center gap-1">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline" size="sm" className={cn(!wide && "xl:hidden")} leftIcon={<Paintbrush aria-hidden="true" className="h-4 w-4" />}>
                  Theme
                </Button>
              </DrawerTrigger>
              <DrawerContent position="right" size="sm">
                <DrawerHeader title="Theme" description="Restyles every page as you go." />
                <DrawerBody><ThemePanel /></DrawerBody>
              </DrawerContent>
            </Drawer>
            <Button asChild variant="ghost" size="sm" className="max-sm:hidden"><a href={REPO}>GitHub</a></Button>
            <ModeButton />
          </div>
        </div>
      </header>

      <div className={cn("grid lg:grid-cols-[16rem_minmax(0,1fr)]", !wide && "xl:grid-cols-[16rem_minmax(0,1fr)_20rem]")}>
        <Sidebar path={route.path} />
        <main id="main" tabIndex={-1} className="min-w-0 px-4 py-8 focus:outline-none sm:px-8 lg:px-12 lg:py-12">
          <div className={cn("mx-auto", !wide && "max-w-3xl")}>
            {loaded.kind !== "home" && loaded.kind !== "missing" && (
              <div className="mb-8 grid gap-2">
                <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{route.title}</h1>
                <p className="max-w-prose text-lg text-muted-foreground"><Ticks text={route.about} /></p>
              </div>
            )}
            <Page loaded={loaded} />
            <footer className="mt-20 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
              <span>MIT licence. By Yemi Ogundairo.</span>
              <TextLink href={REPO}>GitHub</TextLink>
              <TextLink href="https://www.npmjs.com/package/devign">npm</TextLink>
              <TextLink href={`${REPO}/issues`}>Report a problem</TextLink>
            </footer>
          </div>
        </main>
        {!wide && (
          <aside aria-labelledby="theme-title" className="hidden border-l border-border xl:block">
            <div className="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto p-6">
              <h2 id="theme-title" className="mb-4 font-semibold">Theme</h2>
              <ThemePanel />
            </div>
          </aside>
        )}
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
