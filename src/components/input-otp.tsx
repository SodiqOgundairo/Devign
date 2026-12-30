import * as React from "react";
import { useFieldControl } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * InputOTP — a one-time code. Looks like boxes but is one real input, so
 * paste, autofill from a text message and screen readers all work.
 *
 *   <InputOTP aria-label="Code" length={6} value={code} onChange={setCode} onComplete={verify} />
 */

export interface InputOTPProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "defaultValue" | "onChange" | "type" | "maxLength" | "size"
  > {
  /** Number of characters. Default: 6. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called once, when the last character goes in. */
  onComplete?: (value: string) => void;
  /** Allow letters as well as digits. Default: false. */
  alphanumeric?: boolean;
  /** Puts a gap after this many characters. */
  groupSize?: number;
}

const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(
  (
    {
      length = 6,
      value: valueProp,
      defaultValue = "",
      onChange,
      onComplete,
      alphanumeric = false,
      groupSize,
      className,
      disabled,
      onFocus,
      onBlur,
      onSelect,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const [focused, setFocused] = React.useState(false);
    const field = useFieldControl(props);
    const value = valueProp ?? internal;
    const invalid = field["aria-invalid"] === true || field["aria-invalid"] === "true";

    const handle = (text: string) => {
      // Cleaned before cutting to length, so a pasted "123 456" keeps its 6.
      const next = text.replace(alphanumeric ? /[^a-z0-9]/gi : /\D/g, "").slice(0, length);
      if (next === value) return;
      setInternal(next);
      onChange?.(next);
      if (next.length === length) onComplete?.(next);
    };

    return (
      <div className={cn("relative flex w-fit gap-2", disabled && "opacity-50", className)}>
        {Array.from({ length }, (_, i) => {
          const active = focused && i === Math.min(value.length, length - 1);
          return (
            <span
              key={i}
              aria-hidden="true"
              className={cn(
                "flex h-12 w-10 items-center justify-center rounded-lg border border-border bg-background text-lg font-semibold tabular-nums text-foreground transition-colors",
                value[i] && "border-muted-foreground",
                invalid && "border-error",
                active && "border-primary ring-2 ring-ring",
                groupSize && i > 0 && i % groupSize === 0 && "ml-3",
              )}
            >
              {value[i]}
            </span>
          );
        })}
        <input
          ref={ref}
          type="text"
          inputMode={alphanumeric ? "text" : "numeric"}
          autoComplete="one-time-code"
          autoCapitalize={alphanumeric ? "characters" : "none"}
          spellCheck={false}
          disabled={disabled}
          {...props}
          {...field}
          value={value}
          onChange={(e) => handle(e.target.value)}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          onSelect={(e) => {
            // The boxes only show typing at the end, so keep the caret there.
            const el = e.currentTarget;
            const end = el.value.length;
            if (el.selectionStart === el.selectionEnd && el.selectionStart !== end)
              el.setSelectionRange(end, end);
            onSelect?.(e);
          }}
          // 16px stops iOS zooming in on focus.
          className="absolute inset-0 h-full w-full cursor-text text-base opacity-0 disabled:cursor-not-allowed"
        />
      </div>
    );
  },
);
InputOTP.displayName = "InputOTP";

export { InputOTP };
