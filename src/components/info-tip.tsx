import * as React from "react";
import { Info } from "lucide-react";
import { cn } from "../lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

/**
 * InfoTip — short help behind an info button. Opens on press, so it works on
 * touch screens, where a hover tooltip does not.
 *
 *   <Label>Service charge <InfoTip>Added to every bill.</InfoTip></Label>
 */

export interface InfoTipProps {
  /** The help text. */
  children: React.ReactNode;
  /** Name of the button. Default: "More information". */
  label?: string;
  /** Replaces the info icon. */
  icon?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}

const InfoTip = React.forwardRef<HTMLButtonElement, InfoTipProps>(
  ({ children, label = "More information", icon, side = "top", className }, ref) => (
    <Popover>
      <PopoverTrigger asChild>
        <button
          ref={ref}
          type="button"
          aria-label={label}
          className={cn(
            "inline-flex h-6 w-6 items-center justify-center rounded-full align-middle text-muted-foreground transition-colors",
            "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            className,
          )}
        >
          {icon ?? <Info aria-hidden="true" className="h-4 w-4" />}
        </button>
      </PopoverTrigger>
      <PopoverContent side={side} aria-label={label} className="w-auto max-w-64 p-3 text-sm font-normal">
        {children}
      </PopoverContent>
    </Popover>
  ),
);
InfoTip.displayName = "InfoTip";

export { InfoTip };
