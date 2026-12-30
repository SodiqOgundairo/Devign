import type { ComponentProps } from "react";
import { cn } from "devign";

/** A link in running text or a list. */
export function TextLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "rounded-sm text-[color:var(--color-primary-ink)] underline decoration-from-font underline-offset-4 hover:decoration-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
        className,
      )}
      {...props}
    />
  );
}
