import * as React from "react";
import { X } from "lucide-react";
import { cn } from "./utils";

/** Shared look and behaviour for DatePicker and TimePicker. */

export const pickerSizes = {
  sm: "h-8 px-2 text-xs rounded-lg",
  default: "h-10 px-3 text-sm",
  lg: "h-12 px-4 text-base",
};

export const pickerContent = cn(
  "z-popover z-[var(--z-popover,300)] rounded-xl bg-popover text-popover-foreground border border-border shadow-lg outline-none",
  "data-[state=open]:animate-in data-[state=closed]:animate-out",
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
  "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
  "data-[side=bottom]:slide-in-from-top-2",
  "data-[side=top]:slide-in-from-bottom-2",
);

/** Attributes a picker passes on to its trigger button (id, aria-*, onBlur…). */
export type TriggerAttributes = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value" | "defaultValue" | "onChange" | "type" | "name" | "disabled" | "children"
>;

export interface PickerTriggerProps extends TriggerAttributes {
  size: keyof typeof pickerSizes;
  empty: boolean;
  icon: React.ReactNode;
  /** Id for the shown value, so it is read out along with the label. */
  valueId: string;
  disabled?: boolean;
  children: React.ReactNode;
}

export const PickerTrigger = React.forwardRef<HTMLButtonElement, PickerTriggerProps>(
  ({ size, empty, icon, valueId, className, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-xl",
        "border border-border bg-background text-foreground",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-error",
        pickerSizes[size],
        empty && "text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span id={valueId} className="truncate">
        {children}
      </span>
      {icon}
    </button>
  ),
);
PickerTrigger.displayName = "PickerTrigger";

/** Puts a Clear button over the trigger. Without `onClear` it adds nothing. */
export function Clearable({
  onClear,
  show,
  label,
  className,
  children,
}: {
  onClear?: () => void;
  /** Whether there is something to clear. */
  show: boolean;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const box = React.useRef<HTMLDivElement>(null);
  if (!onClear) return <>{children}</>;
  return (
    // Stays when `show` changes, so the trigger is not remounted.
    <div ref={box} className={cn("relative w-full", className)}>
      {children}
      {show && (
        <button
          type="button"
          aria-label={label}
          onClick={() => {
            onClear();
            // This button is about to go; keep the keyboard where it was.
            box.current?.querySelector("button")?.focus();
          }}
          className="absolute right-9 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export type DateFormat = "yyyy-mm-dd" | "mm/dd/yyyy" | "dd/mm/yyyy";

export function formatDate(date: Date, fmt: DateFormat = "yyyy-mm-dd"): string {
  const y = String(date.getFullYear()).padStart(4, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  switch (fmt) {
    case "mm/dd/yyyy": return `${m}/${d}/${y}`;
    case "dd/mm/yyyy": return `${d}/${m}/${y}`;
    default: return `${y}-${m}-${d}`;
  }
}
