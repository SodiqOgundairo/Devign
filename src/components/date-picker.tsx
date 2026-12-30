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
import { Calendar, type CalendarProps } from "./calendar";

/**
 * DatePicker — Input + Popover Calendar for date selection.
 *
 * Usage:
 *   <DatePicker value={date} onChange={setDate} />
 *   <DatePicker format="dd/mm/yyyy" minDate={new Date()} />
 *   <DatePicker defaultView="years" maxDate={new Date()} />   ← date of birth
 *   <DatePicker value={date} onChange={setDate} onClear={() => setDate(null)} />
 *
 * `id`, `aria-*` and other button attributes go to the trigger, so
 * <label htmlFor> works.
 */

export interface DatePickerProps
  extends Omit<CalendarProps, "className" | "autoFocus">,
    Omit<TriggerAttributes, "className" | "autoFocus"> {
  /** Placeholder text. Default: "Select date". */
  placeholder?: string;
  /** Display format. Default: "yyyy-mm-dd". */
  format?: DateFormat;
  /** Disabled state. */
  disabled?: boolean;
  /** Input size. */
  inputSize?: "sm" | "default" | "lg";
  /** Shows a Clear button while a date is set. */
  onClear?: () => void;
  /** Submits the date with a form, always as yyyy-mm-dd. */
  name?: string;
  /** Additional class names for the trigger. */
  className?: string;
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      onChange,
      minDate,
      maxDate,
      disabledDates,
      weekStartsOn,
      defaultView,
      // Accepted for compatibility; the popover does the animating.
      animated: _animated,
      placeholder = "Select date",
      format = "yyyy-mm-dd",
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

    return (
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        <Clearable onClear={value && !disabled ? onClear : undefined} label="Clear date">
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
              {value ? formatDate(value, format) : placeholder}
            </PickerTrigger>
          </PopoverPrimitive.Trigger>
        </Clearable>
        {name && (
          <input
            type="hidden"
            name={name}
            value={value ? formatDate(value, "yyyy-mm-dd") : ""}
            disabled={disabled}
          />
        )}
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            sideOffset={4}
            align="start"
            aria-label="Choose a date"
            // The calendar takes focus itself, on the selected day.
            onOpenAutoFocus={(e) => e.preventDefault()}
            className={pickerContent}
          >
            <Calendar
              value={value}
              onChange={(date) => {
                onChange?.(date);
                setOpen(false);
              }}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              weekStartsOn={weekStartsOn}
              defaultView={value ? "days" : defaultView}
              autoFocus
              animated={false}
              className="border-0 shadow-none"
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    );
  },
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
