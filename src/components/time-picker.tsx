import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Clock } from "lucide-react";
import { joinIds, useFieldControl } from "../lib/field";
import {
  Clearable,
  PickerTrigger,
  pickerContent,
  type TriggerAttributes,
} from "../lib/picker";
import { cn } from "../lib/utils";
import { formatDisplay } from "../lib/time";

/**
 * TimePicker — time selection with hour/minute lists.
 *
 * Usage:
 *   <TimePicker value="14:30" onChange={setTime} />
 *   <TimePicker value="09:00" onChange={setTime} use24Hour />
 *   <TimePicker step={15} onClear={() => setTime("")} />
 *
 * `id`, `aria-*` and other button attributes go to the trigger.
 * Keyboard: up / down change the value, left / right switch list, Enter closes.
 */

export interface TimePickerProps extends Omit<TriggerAttributes, "className"> {
  /** Time value in "HH:mm" 24-hour format. */
  value?: string;
  /** Callback with "HH:mm" string. */
  onChange?: (time: string) => void;
  /** Use 24-hour format display. Default: false (12-hour with AM/PM). */
  use24Hour?: boolean;
  /** Minute step interval. Default: 1. */
  step?: number;
  /** Placeholder text. Default: "Select time". */
  placeholder?: string;
  /** Disabled state. */
  disabled?: boolean;
  /** Input size. */
  inputSize?: "sm" | "default" | "lg";
  /** Shows a Clear button while a time is set. */
  onClear?: () => void;
  /** Submits the time with a form as HH:mm. */
  name?: string;
  /** Additional class names for the trigger. */
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

function parseTime(val?: string): { hour: number; minute: number } | null {
  if (!val) return null;
  const [h, m] = val.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return null;
  return { hour: h, minute: m };
}

const hourText = (h: number, use24: boolean) =>
  use24 ? pad(h) : `${h % 12 || 12} ${h >= 12 ? "PM" : "AM"}`;


interface ColumnProps {
  title: string;
  label: string;
  options: number[];
  selected?: number;
  text: (n: number) => string;
  onSelect: (n: number) => void;
  className?: string;
}

const Column: React.FC<ColumnProps> = ({
  title,
  label,
  options,
  selected,
  text,
  onSelect,
  className,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  // A minute off the step grid (09:07 with step 15) still needs a tab stop.
  const stop = selected !== undefined && options.includes(selected) ? selected : options[0];

  // Open on the chosen time, not at the top of the list.
  React.useEffect(() => {
    ref.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.scrollIntoView({ block: "center" });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const i = options.indexOf(stop);
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = options[moves[e.key]];
    onSelect(next);
    const el = ref.current?.querySelector<HTMLElement>(`[data-value="${next}"]`);
    el?.focus();
    el?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className={cn("flex h-48 flex-col", className)}>
      <div
        aria-hidden="true"
        className="mb-1 text-center text-xs font-medium text-muted-foreground"
      >
        {title}
      </div>
      <div
        ref={ref}
        role="listbox"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto scrollbar-none"
      >
        {options.map((n) => (
          <button
            key={n}
            type="button"
            role="option"
            aria-selected={n === selected}
            data-value={n}
            tabIndex={n === stop ? 0 : -1}
            onClick={() => onSelect(n)}
            className={cn(
              "shrink-0 rounded-md px-2 py-1.5 text-center text-xs transition-colors hover:bg-muted",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              n === selected &&
                "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary-foreground",
            )}
          >
            {text(n)}
          </button>
        ))}
      </div>
    </div>
  );
};

const HOURS = Array.from({ length: 24 }, (_, i) => i);

const TimePicker = React.forwardRef<HTMLButtonElement, TimePickerProps>(
  (
    {
      value,
      onChange,
      use24Hour = false,
      step = 1,
      placeholder = "Select time",
      disabled = false,
      inputSize = "default",
      onClear,
      name,
      ...triggerProps
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const valueId = React.useId();
    const field = useFieldControl(triggerProps);
    const parsed = parseTime(value);
    const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);

    const emit = (h: number, m: number) => onChange?.(`${pad(h)}:${pad(m)}`);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter") {
        // Let the button select first, then close.
        setTimeout(() => setOpen(false));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const lists = e.currentTarget.querySelectorAll('[role="listbox"]');
        lists[e.key === "ArrowLeft" ? 0 : 1]
          ?.querySelector<HTMLElement>('[tabindex="0"]')
          ?.focus();
      }
    };

    return (
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        <Clearable onClear={parsed && !disabled ? onClear : undefined} label="Clear time">
          <PopoverPrimitive.Trigger asChild disabled={disabled}>
            <PickerTrigger
              ref={ref}
              {...triggerProps}
              {...field}
              aria-describedby={joinIds(parsed && valueId, field["aria-describedby"])}
              size={inputSize}
              empty={!parsed}
              valueId={valueId}
              icon={
                <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
              }
            >
              {parsed ? formatDisplay(parsed.hour, parsed.minute, use24Hour) : placeholder}
            </PickerTrigger>
          </PopoverPrimitive.Trigger>
        </Clearable>
        {name && (
          <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />
        )}
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            sideOffset={4}
            align="start"
            aria-label="Choose a time"
            onKeyDown={handleKeyDown}
            className={cn(pickerContent, "p-2")}
          >
            <div className="flex gap-1">
              <Column
                title="Hr"
                label="Hour"
                className="w-16"
                options={HOURS}
                selected={parsed?.hour}
                text={(h) => hourText(h, use24Hour)}
                onSelect={(h) => emit(h, parsed?.minute ?? 0)}
              />
              <div className="w-px bg-border" />
              <Column
                title="Min"
                label="Minute"
                className="w-12"
                options={minutes}
                selected={parsed?.minute}
                text={pad}
                onSelect={(m) => emit(parsed?.hour ?? 0, m)}
              />
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    );
  },
);
TimePicker.displayName = "TimePicker";

export { TimePicker };
