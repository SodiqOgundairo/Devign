import * as React from "react";
import { cn } from "./utils";

const heights = { sm: "h-8", default: "h-10", lg: "h-12" };

/** A small button inside the right edge of an Input. Needs `pr-10` on it. */
export function InputAction({
  size,
  children,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  size?: keyof typeof heights | null;
}) {
  return (
    // Matches the field's height, so a message below does not shift it.
    <div className={cn("absolute right-2 top-0 z-10 flex items-center", heights[size ?? "default"])}>
      <button
        type="button"
        {...props}
        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
      >
        {children}
      </button>
    </div>
  );
}
