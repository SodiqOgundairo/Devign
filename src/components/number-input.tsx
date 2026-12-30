import * as React from "react";
import { motion } from "../lib/motion";
import { Minus, Plus } from "lucide-react";
import { useFieldControl } from "../lib/field";
import { cn } from "../lib/utils";

const decimalsOf = (n: number) => String(n).split(".")[1]?.length ?? 0;

export interface NumberInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange" | "value" | "size"
> {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: "sm" | "md" | "lg";
  error?: string;
  hint?: string;
}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      className,
      value,
      onChange,
      min = -Infinity,
      max = Infinity,
      step = 1,
      size = "md",
      disabled,
      error,
      hint,
      id,
      defaultValue,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const [internalValue, setInternalValue] = React.useState<number>(
      value ?? (Number(defaultValue) || 0),
    );
    // What is being typed, while it is not yet a usable number ("", "-", or
    // a value on its way up to `min`). Null when the field shows `current`.
    const [draft, setDraft] = React.useState<string | null>(null);
    const messageId = React.useId();
    const field = useFieldControl(
      { ...props, id },
      { invalid: !!error, describedBy: error || hint ? messageId : undefined },
    );

    const current = value !== undefined ? value : internalValue;

    const set = (next: number) => {
      const decimals = Math.max(decimalsOf(step), decimalsOf(current));
      const clamped = Math.min(Math.max(next, min), max);
      const clean = Number(clamped.toFixed(Math.min(decimals, 10)));
      setInternalValue(clean);
      setDraft(null);
      if (clean !== current) onChange?.(clean);
    };

    const handleType = (text: string) => {
      setDraft(text);
      const next = parseFloat(text);
      if (Number.isNaN(next) || next < min || next > max) return;
      setInternalValue(next);
      if (next !== current) onChange?.(next);
    };

    // Leaving the field settles it: clamp a number, or restore the last one.
    const settle = () => {
      if (draft === null) return;
      const next = parseFloat(draft);
      if (Number.isNaN(next)) setDraft(null);
      else {
        const clamped = Math.min(Math.max(next, min), max);
        setInternalValue(clamped);
        setDraft(null);
        if (clamped !== current) onChange?.(clamped);
      }
    };

    const sizeClasses = {
      sm: { input: "h-8 text-xs", btn: "h-8 w-8" },
      md: { input: "h-10 text-sm", btn: "h-10 w-10" },
      lg: { input: "h-12 text-base", btn: "h-12 w-12" },
    };

    const canDecrement = current > min;
    const canIncrement = current < max;

    return (
      <div className="w-full">
        <div
          className={cn(
            "inline-flex items-center bg-background border border-border rounded-xl overflow-hidden",
            "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-1",
            error && "border-error",
            disabled && "opacity-50 cursor-not-allowed",
          )}
        >
          {/* Decrement */}
          <motion.button
            type="button"
            onClick={() => set(current - step)}
            disabled={disabled || !canDecrement}
            whileTap={{ scale: 0.9 }}
            className={cn(
              "flex items-center justify-center shrink-0",
              "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              "transition-colors duration-150",
              "disabled:opacity-30 disabled:cursor-not-allowed",
              "border-r border-border",
              sizeClasses[size].btn,
            )}
            aria-label="Decrease"
          >
            <Minus className="h-3.5 w-3.5" />
          </motion.button>

          {/* Input */}
          <input
            ref={ref}
            type="number"
            value={draft ?? current}
            min={Number.isFinite(min) ? min : undefined}
            max={Number.isFinite(max) ? max : undefined}
            step={step}
            disabled={disabled}
            onChange={(e) => handleType(e.target.value)}
            className={cn(
              "flex-1 min-w-0 text-center bg-transparent",
              "text-foreground font-medium",
              "focus:outline-none",
              "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
              sizeClasses[size].input,
              className,
            )}
            {...(props as any)}
            {...field}
            onBlur={(e) => {
              settle();
              onBlur?.(e);
            }}
          />

          {/* Increment */}
          <motion.button
            type="button"
            onClick={() => set(current + step)}
            disabled={disabled || !canIncrement}
            whileTap={{ scale: 0.9 }}
            className={cn(
              "flex items-center justify-center shrink-0",
              "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              "transition-colors duration-150",
              "disabled:opacity-30 disabled:cursor-not-allowed",
              "border-l border-border",
              sizeClasses[size].btn,
            )}
            aria-label="Increase"
          >
            <Plus className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {error && <p id={messageId} className="mt-1.5 text-xs text-[color:var(--color-error-ink,var(--color-error))]">{error}</p>}
        {hint && !error && (
          <p id={messageId} className="mt-1.5 text-xs text-muted-foreground">{hint}</p>
        )}
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";

export { NumberInput };
