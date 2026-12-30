import { useEffect, useRef, useState } from "react";
import { Kbd, SearchInput, cn } from "devign";
import { GROUPS, PAGES } from "../components";
import { GUIDES, componentPath } from "../routes";

interface Entry {
  href: string;
  title: string;
  words: string;
}

const ENTRIES: Entry[] = [
  ...PAGES.map((p) => ({ href: componentPath(p.slug), title: p.title, words: `${p.title} ${p.slug} ${p.slug.replace(/-/g, "")} ${p.aka ?? ""}`.toLowerCase() })),
  ...GUIDES.map((g) => ({ href: g.path, title: g.title, words: `${g.title} ${g.about}`.toLowerCase() })),
];

/** Names that start with the words come first, then anything that contains them. */
function search(query: string) {
  const q = query.trim().toLowerCase();
  const score = (e: Entry) => (e.title.toLowerCase().startsWith(q) ? 0 : e.words.split(" ").some((w) => w.startsWith(q)) ? 1 : e.words.includes(q) ? 2 : 3);
  return ENTRIES.map((e) => ({ e, s: score(e) })).filter((x) => x.s < 3).sort((a, b) => a.s - b.s).map((x) => x.e);
}

function Item({ href, title, current }: { href: string; title: string; current: boolean }) {
  return (
    <li>
      <a
        href={href}
        aria-current={current ? "page" : undefined}
        className={cn(
          "flex min-h-8 items-center rounded-md px-3 text-sm max-lg:min-h-11 max-lg:text-base",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          current
            ? "bg-primary/10 font-medium text-[color:var(--color-primary-ink)]"
            : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
        )}
      >
        {title}
      </a>
    </li>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7 first:mt-0">
      <h2 className="mb-1.5 px-3 text-sm font-semibold">{title}</h2>
      <ul>{children}</ul>
    </section>
  );
}

/** Every page, by job, with a search that also knows the other names for things. */
export function Nav({ path, shortcut }: { path: string; shortcut?: boolean }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const found = query.trim() ? search(query) : null;

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, select, [contenteditable], [role=dialog]");
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || typing) return;
      e.preventDefault();
      input.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut]);

  return (
    <nav aria-label="All pages">
      <form
        role="search"
        className="relative sticky top-0 z-10 bg-background pb-5 pt-6 max-lg:static max-lg:bg-transparent max-lg:pt-0"
        onSubmit={(e) => {
          e.preventDefault();
          if (found?.[0]) window.location.assign(found[0].href);
        }}
      >
        <SearchInput ref={input} aria-label="Search components" placeholder="Search" value={query} onValueChange={setQuery} />
        {shortcut && !query && <Kbd size="sm" aria-hidden="true" className="pointer-events-none absolute right-3 top-8">/</Kbd>}
      </form>
      <p role="status" className="sr-only">{found ? `${found.length} found` : ""}</p>
      {found ? (
        found.length ? (
          <ul>{found.map((e) => <Item key={e.href} {...e} current={e.href === path} />)}</ul>
        ) : (
          <p className="px-3 text-sm text-muted-foreground">Nothing called “{query.trim()}”. Try what it does, like “upload” or “menu”.</p>
        )
      ) : (
        <>
          <Group title="Guides">
            {GUIDES.map((g) => <Item key={g.path} href={g.path} title={g.title} current={g.path === path} />)}
          </Group>
          {GROUPS.map((group) => (
            <Group key={group.title} title={group.title}>
              {group.pages.map((p) => <Item key={p.slug} href={componentPath(p.slug)} title={p.title} current={componentPath(p.slug) === path} />)}
            </Group>
          ))}
        </>
      )}
    </nav>
  );
}
