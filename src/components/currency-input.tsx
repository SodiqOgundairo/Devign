import * as React from "react";
import { Input, type InputProps } from "./input";

/**
 * CurrencyInput — an amount of money. Reads "1,250", "£1 250.5" and pasted
 * text, and shows the tidy version once you leave the field.
 *
 *   <CurrencyInput currency="GBP" value={amount} onValueChange={setAmount} />
 *
 * `value` is a number in the main unit (pounds, not pence), or null if empty.
 */

export interface CurrencyInputProps
  extends Omit<
    InputProps,
    "type" | "value" | "defaultValue" | "min" | "max" | "step" | "leftAddon" | "leftIcon" | "inputMode"
  > {
  /** ISO code: "GBP", "NGN", "USD". */
  currency: string;
  /** Decides separators. Default: the browser's language. */
  locale?: string;
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
}

function useCurrency(currency: string, locale?: string) {
  return React.useMemo(() => {
    const parts = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    });
    const digits = parts.resolvedOptions().maximumFractionDigits ?? 2;
    const decimal =
      new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal")
        ?.value ?? ".";
    const plain = new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    return {
      symbol: parts.formatToParts(0).find((p) => p.type === "currency")?.value ?? currency,
      decimal,
      digits,
      format: (n: number) => plain.format(n),
      parse: (text: string): number | null => {
        const cleaned = [...text]
          .filter((c) => /\d/.test(c) || c === decimal || c === "-")
          .join("")
          .replace(decimal, ".");
        const n = parseFloat(cleaned);
        return Number.isNaN(n) ? null : Number(n.toFixed(digits));
      },
    };
  }, [currency, locale]);
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      currency,
      locale,
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      name,
      disabled,
      onChange,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const money = useCurrency(currency, locale);
    const [internal, setInternal] = React.useState<number | null>(defaultValue);
    // The text as typed, while the field has focus.
    const [draft, setDraft] = React.useState<string | null>(null);
    const value = valueProp !== undefined ? valueProp : internal;

    const commit = (next: number | null) => {
      if (next === value) return;
      setInternal(next);
      onValueChange?.(next);
    };

    return (
      <>
        <Input
          ref={ref}
          type="text"
          inputMode={money.digits > 0 ? "decimal" : "numeric"}
          autoComplete="off"
          leftAddon={<span className="text-sm text-muted-foreground">{money.symbol}</span>}
          disabled={disabled}
          {...props}
          value={draft ?? (value === null ? "" : money.format(value))}
          onChange={(e) => {
            onChange?.(e);
            setDraft(e.target.value);
            commit(money.parse(e.target.value));
          }}
          onBlur={(e) => {
            if (draft !== null) {
              const parsed = money.parse(draft);
              setDraft(null);
              commit(
                parsed === null
                  ? null
                  : Math.min(Math.max(parsed, min ?? -Infinity), max ?? Infinity),
              );
            }
            onBlur?.(e);
          }}
        />
        {name && <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />}
      </>
    );
  },
);
CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
