import { useId, useState } from "react";
import { Button, CopyButton, cn } from "devign";

export interface Source {
  code: string;
  html: string;
}

const LONG = 16;

/** Highlighted code with a copy button. Long code opens on request. */
export function CodeBlock({ source, label, className }: { source: Source; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const lines = source.code.split("\n").length;
  const long = lines > LONG + 4;
  const closed = long && !open;

  return (
    <div className={cn("relative bg-card", className)}>
      <div
        id={id}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "overflow-x-auto px-5 py-4 pr-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          closed && "max-h-72 overflow-y-hidden",
        )}
        dangerouslySetInnerHTML={{ __html: source.html }}
      />
      <CopyButton value={source.code} label="Copy code" size="icon" className="absolute right-0 top-0 h-12 w-12 rounded-none bg-card" />
      {long && (
        <div className="border-t border-border px-3 py-2">
          <Button variant="ghost" size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {open ? "Show less" : `Show all ${lines} lines`}
          </Button>
        </div>
      )}
    </div>
  );
}
