import { ArrowLeft, ArrowRight } from "lucide-react";
import { CopyableValue, Kbd } from "devign";
import { PAGES, findPage } from "../components";
import { Example } from "../parts/example";
import { PropsTable } from "../parts/props-table";
import { TextLink } from "../parts/text-link";
import { Ticks } from "../parts/ticks";
import { REPO, componentPath, type Loaded } from "../routes";

const H2 = "text-2xl font-semibold leading-tight tracking-tight";

function Neighbour({ page, next }: { page?: (typeof PAGES)[number]; next?: boolean }) {
  if (!page) return <span />;
  const Icon = next ? ArrowRight : ArrowLeft;
  return (
    <TextLink href={componentPath(page.slug)} rel={next ? "next" : "prev"} className="inline-flex min-h-11 items-center gap-2 no-underline hover:underline">
      {!next && <Icon aria-hidden="true" className="h-4 w-4" />}
      {page.title}
      {next && <Icon aria-hidden="true" className="h-4 w-4" />}
    </TextLink>
  );
}

export function ComponentPageView({ page, examples, props }: Extract<Loaded, { kind: "component" }>) {
  const documented = props.filter((p) => p.props.length);
  const rest = props.filter((p) => !p.props.length).map((p) => p.name);
  // What the first example takes from Devign, less anything that has a page of its own.
  const own = new Set(props.map((p) => p.name));
  const used = /import \{([^}]*)\} from "devign"/.exec(examples[0].source.code)?.[1].split(",").map((n) => n.trim()) ?? [];
  const line = `import { ${used.filter((n) => own.has(n)).join(", ")} } from "devign";`;
  const at = PAGES.indexOf(page);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14">
      <div className="-mt-3 grid grid-cols-[minmax(0,1fr)] gap-5">
        <CopyableValue value={line} label="import line" className="font-mono text-sm" />
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li><TextLink href="#examples">Examples</TextLink></li>
          {page.instead && <li><TextLink href="#instead">When to use something else</TextLink></li>}
          {page.keys && <li><TextLink href="#keyboard">Keyboard</TextLink></li>}
          <li><TextLink href="#props">Props</TextLink></li>
          <li><TextLink href={`${REPO}/blob/main/src/components/${page.files[0]}.tsx`}>Source</TextLink></li>
        </ul>
      </div>

      <section aria-labelledby="examples" className="grid grid-cols-[minmax(0,1fr)] gap-10">
        <h2 id="examples" className="sr-only">Examples</h2>
        {page.examples.map((info, i) => <Example key={info.id} {...info} {...examples[i]} />)}
      </section>

      {page.instead && (
        <section aria-labelledby="instead" className="grid gap-4">
          <h2 id="instead" className={H2}>When to use something else</h2>
          <ul className="grid gap-2">
            {page.instead.map((x) => (
              <li key={x.use}>{x.when}: <TextLink href={componentPath(x.use)}>{findPage(x.use)?.title}</TextLink></li>
            ))}
          </ul>
        </section>
      )}

      {page.keys && (
        <section aria-labelledby="keyboard" className="grid gap-4">
          <h2 id="keyboard" className={H2}>Keyboard</h2>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[minmax(0,14rem)_1fr]">
            {page.keys.map(([keys, does]) => (
              <div key={keys} className="grid gap-1 sm:contents">
                <dt><Kbd className="h-auto whitespace-normal py-1 text-left">{keys}</Kbd></dt>
                <dd className="text-muted-foreground">{does}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-labelledby="props" className="grid grid-cols-[minmax(0,1fr)] gap-8">
        <div className="grid gap-2">
          <h2 id="props" className={H2}>Props</h2>
          <p className="max-w-prose text-muted-foreground">
            Devign's own props. Each part also takes <Ticks text="`className`" /> and what its HTML element or Radix part takes.
          </p>
        </div>
        {documented.map((p) => <PropsTable key={p.name} {...p} />)}
        {rest.length > 0 && (
          <p className="max-w-prose">
            No props of their own: <span className="font-mono text-[0.8125rem] leading-relaxed text-muted-foreground">{rest.join(", ")}</span>
          </p>
        )}
      </section>

      <nav aria-label="Next and previous" className="flex justify-between gap-4 border-t border-border pt-4">
        <Neighbour page={PAGES[at - 1]} />
        <Neighbour page={PAGES[at + 1]} next />
      </nav>
    </div>
  );
}
