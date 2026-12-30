import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../lib/utils";
import { Button, type ButtonProps } from "./button";

/**
 * CopyButton and CopyableValue.
 *
 *   <CopyButton value={link}>Copy link</CopyButton>
 *   <CopyableValue label="Account number" value="12345678" />
 */

export interface CopyButtonProps
  extends Omit<ButtonProps, "value" | "asChild" | "onCopy"> {
  /** Text to copy. */
  value: string;
  /** Name when there is no visible text. Default: "Copy". */
  label?: string;
  onCopied?: () => void;
}

const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    { value, label = "Copy", onCopied, onClick, children, variant = "ghost", size, ...props },
    ref,
  ) => {
    const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle");
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
      let next: typeof state = "copied";
      try {
        await navigator.clipboard.writeText(value);
        onCopied?.();
      } catch {
        // No permission, or the page is not on https.
        next = "failed";
      }
      setState(next);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState("idle"), 2000);
    };

    const message = { idle: "", copied: "Copied", failed: "Could not copy" }[state];
    const icon =
      state === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />;

    return (
      <>
        <Button
          ref={ref}
          type="button"
          variant={variant}
          size={size ?? (children ? "default" : "icon-sm")}
          aria-label={children ? undefined : label}
          title={message || undefined}
          leftIcon={icon}
          {...props}
          onClick={(e) => {
            onClick?.(e);
            if (!e.defaultPrevented) void copy();
          }}
        >
          {children && (message || children)}
        </Button>
        <span role="status" className="sr-only">
          {message}
        </span>
      </>
    );
  },
);
CopyButton.displayName = "CopyButton";

export interface CopyableValueProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  /** Says what the value is, for the button's name. */
  label: string;
  /** What to show, if not the value itself (spaced digits, say). */
  display?: React.ReactNode;
}

const CopyableValue = React.forwardRef<HTMLDivElement, CopyableValueProps>(
  ({ value, label, display, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("inline-flex max-w-full items-center gap-1 text-sm", className)}
      {...props}
    >
      <span className="truncate font-medium tabular-nums">{display ?? value}</span>
      <CopyButton value={value} label={`Copy ${label}`} className="shrink-0" />
    </div>
  ),
);
CopyableValue.displayName = "CopyableValue";

export { CopyButton, CopyableValue };
