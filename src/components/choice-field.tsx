import * as React from "react";
import { joinIds, useFieldGroup } from "../lib/field";
import { cn } from "../lib/utils";
import { Checkbox } from "./checkbox";
import { Switch } from "./switch";

/**
 * Checkbox and Switch with their label and help text, wired together.
 *
 *   <SwitchField label="Weekly summary" description="Sent on Mondays" checked={on} onCheckedChange={setOn} />
 *   <CheckboxField label="I agree to the terms" />
 *   <CheckboxGroup aria-label="Days" options={days} value={picked} onValueChange={setPicked} />
 */

interface ChoiceText {
  label: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
}

function ChoiceLabel({
  id,
  textId,
  label,
  description,
  error,
  disabled,
}: ChoiceText & { id: string; textId: string; disabled?: boolean }) {
  return (
    <div className="grid flex-1 gap-0.5">
      <label
        htmlFor={id}
        className={cn(
          "text-sm font-medium",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        )}
      >
        {label}
      </label>
      {(description || error) && (
        <div id={textId} className="text-sm text-muted-foreground">
          {description}
          {error && (
            <p className="text-[color:var(--color-error-ink,var(--color-error))]">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function useChoice(props: {
  id?: string;
  description?: React.ReactNode;
  error?: React.ReactNode;
  "aria-describedby"?: string;
}) {
  const auto = React.useId();
  const textId = `${auto}-text`;
  return {
    textId,
    control: {
      id: props.id ?? auto,
      "aria-describedby": joinIds(
        props["aria-describedby"],
        props.description || props.error ? textId : undefined,
      ),
      "aria-invalid": props.error ? true : undefined,
    },
  };
}

export interface CheckboxFieldProps
  extends React.ComponentPropsWithoutRef<typeof Checkbox>,
    ChoiceText {}

const CheckboxField = React.forwardRef<
  React.ElementRef<typeof Checkbox>,
  CheckboxFieldProps
>(({ label, description, error, className, ...props }, ref) => {
  const { textId, control } = useChoice({ ...props, description, error });
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <Checkbox ref={ref} {...props} {...control} />
      <ChoiceLabel
        id={control.id}
        textId={textId}
        label={label}
        description={description}
        error={error}
        disabled={props.disabled}
      />
    </div>
  );
});
CheckboxField.displayName = "CheckboxField";

export interface SwitchFieldProps
  extends React.ComponentPropsWithoutRef<typeof Switch>,
    ChoiceText {}

/** A settings row: text on the left, switch on the right. */
const SwitchField = React.forwardRef<
  React.ElementRef<typeof Switch>,
  SwitchFieldProps
>(({ label, description, error, className, ...props }, ref) => {
  const { textId, control } = useChoice({ ...props, description, error });
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <ChoiceLabel
        id={control.id}
        textId={textId}
        label={label}
        description={description}
        error={error}
        disabled={props.disabled}
      />
      <Switch ref={ref} {...props} {...control} />
    </div>
  );
});
SwitchField.displayName = "SwitchField";

export interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  options: Array<{
    value: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    disabled?: boolean;
  }>;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Adds a first box that ticks or clears all the others. */
  selectAllLabel?: string;
  /** Submits one entry per ticked box. */
  name?: string;
  disabled?: boolean;
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      options,
      value,
      defaultValue = [],
      onValueChange,
      selectAllLabel,
      name,
      disabled,
      className,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const labelledBy = useFieldGroup(props);
    const picked = value ?? internal;

    // Always in the order of the options, whatever order they were ticked in.
    const set = (next: Set<string>) => {
      const list = options.filter((o) => next.has(o.value)).map((o) => o.value);
      setInternal(list);
      onValueChange?.(list);
    };

    const toggle = (v: string, on: boolean) => {
      const next = new Set(picked);
      if (on) next.add(v);
      else next.delete(v);
      set(next);
    };

    const open = options.filter((o) => !o.disabled);
    const openPicked = open.filter((o) => picked.includes(o.value)).length;
    const all = open.length > 0 && openPicked === open.length;

    return (
      <div
        ref={ref}
        role="group"
        aria-labelledby={labelledBy}
        className={cn("grid gap-3", className)}
        {...props}
      >
        {selectAllLabel && (
          <CheckboxField
            label={selectAllLabel}
            disabled={disabled}
            checked={all ? true : openPicked > 0 ? "indeterminate" : false}
            onCheckedChange={() => {
              const next = new Set(picked);
              open.forEach((o) => (all ? next.delete(o.value) : next.add(o.value)));
              set(next);
            }}
          />
        )}
        {options.map((o) => (
          <CheckboxField
            key={o.value}
            className={selectAllLabel ? "pl-8" : undefined}
            label={o.label}
            description={o.description}
            name={name}
            value={o.value}
            disabled={disabled || o.disabled}
            checked={picked.includes(o.value)}
            onCheckedChange={(on) => toggle(o.value, on === true)}
          />
        ))}
      </div>
    );
  },
);
CheckboxGroup.displayName = "CheckboxGroup";

export { CheckboxField, SwitchField, CheckboxGroup };
