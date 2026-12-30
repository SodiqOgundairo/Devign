import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { CalendarDays } from "lucide-react";
import { joinIds, useFieldControl } from "../lib/field";
import {
  Clearable,
  PickerTrigger,
  formatDate,
  pickerContent,
  type DateFormat,
  type TriggerAttributes,
} from "../lib/picker";
import { cn } from "../lib/utils";
import { Calendar } from "./calendar";

/**
 * DateRangePicker — a first and a last day.
 *
 *   <DateRangePicker
 *     value={range} onChange={setRange} format="dd/mm/yyyy"
 *     presets={[{ label: "Last 7 days", range: () => lastDays(7) }]}
 *   />
 *
 * Press one day, then the other, in either order. onChange fires once both
 * are chosen, so it never holds half a range.
 */

export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateRangePickerProps extends Omit<TriggerAttributes, "className"> {
  value?: DateRange | null;
  onChange?: (range: DateRange) => void;
  /** Shows a Clear button while a range is set. */
  onClear?: () => void;
  /** Shortcuts beside the calendar. */
  presets?: Array<{ label: string; range: DateRange | (() => DateRange) }>;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  weekStartsOn?: 0 | 1;
  format?: DateFormat;
  /** Default: "Select dates". */
  placeholder?: string;
  disabled?: boolean;
  inputSize?: "sm" | "default" | "lg";
  /** Submits `${name}-start` and `${name}-end` as yyyy-mm-dd. */
  name?: string;
  className?: string;
}

const inOrder = (a: Date, b: Date): DateRange =>
  a <= b ? { start: a, end: b } : { start: b, end: a };

const DateRangePicker = React.forwardRef<HTMLButtonElement, DateRangePickerProps>(
  (
    {
      value,
      onChange,
      onClear,
      presets,
      minDate,
      maxDate,
      disabledDates,
      weekStartsOn,
      format = "yyyy-mm-dd",
      placeholder = "Select dates",
      disabled = false,
      inputSize = "default",
      name,
      ...triggerProps
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    // The first day pressed, while waiting for the second.
    const [first, setFirst] = React.useState<Date | null>(null);
    const [hover, setHover] = React.useState<Date | null>(null);
    const valueId = React.useId();
    const field = useFieldControl(triggerProps);

    const finish = (range: DateRange) => {
      onChange?.(range);
      setFirst(null);
      setOpen(false);
    };

    const shown = first ? inOrder(first, hover ?? first) : value;

    return (
      <PopoverPrimitive.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setFirst(null);
          setHover(null);
        }}
      >
        <Clearable onClear={value && !disabled ? onClear : undefined} label="Clear dates">
          <PopoverPrimitive.Trigger asChild disabled={disabled}>
            <PickerTrigger
              ref={ref}
              {...triggerProps}
              {...field}
              aria-describedby={joinIds(value && valueId, field["aria-describedby"])}
              size={inputSize}
              empty={!value}
              valueId={valueId}
              icon={
                <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
              }
            >
              {value
                ? `${formatDate(value.start, format)} to ${formatDate(value.end, format)}`
                : placeholder}
            </PickerTrigger>
          </PopoverPrimitive.Trigger>
        </Clearable>
        {name &&
          (["start", "end"] as const).map((edge) => (
            <input
              key={edge}
              type="hidden"
              name={`${name}-${edge}`}
              value={value ? formatDate(value[edge], "yyyy-mm-dd") : ""}
              disabled={disabled}
            />
          ))}
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            sideOffset={4}
            align="start"
            aria-label="Choose dates"
            onOpenAutoFocus={(e) => e.preventDefault()}
            className={cn(pickerContent, "flex flex-col sm:flex-row")}
          >
            {presets && presets.length > 0 && (
              <div
                role="group"
                aria-label="Shortcuts"
                className="flex flex-wrap gap-1 border-b border-border p-2 sm:w-36 sm:flex-col sm:flex-nowrap sm:border-b-0 sm:border-r"
              >
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => finish(typeof p.range === "function" ? p.range() : p.range)}
                    className="rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            <div>
              <Calendar
                value={first ?? value?.start}
                range={shown}
                onDayHover={first ? setHover : undefined}
                onChange={(date) => {
                  if (first) finish(inOrder(first, date));
                  else {
                    setFirst(date);
                    setHover(null);
                  }
                }}
                minDate={minDate}
                maxDate={maxDate}
                disabledDates={disabledDates}
                weekStartsOn={weekStartsOn}
                autoFocus
                animated={false}
                className="border-0 shadow-none"
              />
              <p role="status" className="px-3 pb-3 text-center text-xs text-muted-foreground">
                {first
                  ? `From ${formatDate(first, format)}. Now choose the other day.`
                  : "Choose the first day"}
              </p>
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    );
  },
);
DateRangePicker.displayName = "DateRangePicker";

export { DateRangePicker };
