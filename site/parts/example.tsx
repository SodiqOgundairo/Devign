import { useEffect, useState, type ComponentType } from "react";
import { Skeleton, cn } from "devign";
import { CodeBlock, type Source } from "./code-block";
import { Ticks } from "./ticks";

export interface ExampleProps {
  id: string;
  title: string;
  note?: string;
  component: ComponentType;
  source: Source;
  /** Shows today's date, so it can only be drawn in the browser. */
  live?: boolean;
  /** Lets the example use the full width. */
  wide?: boolean;
}

function Live({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? children : <Skeleton width={296} height={340} />;
}

/** A running example with the exact code that draws it. */
export function Example({ id, title, note, component: Component, source, live, wide }: ExampleProps) {
  return (
    <section aria-labelledby={id} className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="grid gap-1">
        <h3 id={id} className="text-lg font-semibold leading-snug">{title}</h3>
        {note && <p className="max-w-prose text-muted-foreground"><Ticks text={note} /></p>}
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="grid min-h-40 items-center overflow-x-auto bg-background p-6 sm:p-10">
          <div className={cn("mx-auto min-w-0", wide ? "w-full" : "w-fit max-w-full")}>
            {live ? <Live><Component /></Live> : <Component />}
          </div>
        </div>
        <CodeBlock source={source} label={`Code: ${title}`} className="border-t border-border" />
      </div>
    </section>
  );
}
