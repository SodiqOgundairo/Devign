import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { useAnimated } from "../lib/config";
import { useFieldGroup } from "../lib/field";
import { motion } from "../lib/motion";
import { cn } from "../lib/utils";

/**
 * SegmentedControl — pick one of a few options, all in view.
 *
 *   <SegmentedControl
 *     aria-label="Period"
 *     value={period}
 *     onValueChange={setPeriod}
 *     options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }]}
 *   />
 *
 * A radio group underneath: arrow keys move the choice. To switch between
 * panels of content use Tabs. Past about five options use Select.
 */

export interface SegmentedOption {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Needed when the label is only an icon. */
  "aria-label"?: string;
}

export interface SegmentedControlProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
    "children" | "asChild" | "orientation"
  > {
  options: SegmentedOption[];
  size?: "sm" | "default" | "lg";
  /** Fill the width, with equal segments. */
  fullWidth?: boolean;
  /** Slide the marker between options. Default: true. */
  animated?: boolean;
}

const segmentSizes = {
  sm: "h-7 px-2.5 text-xs",
  default: "h-8 px-3 text-sm",
  lg: "h-10 px-4 text-base",
};

const SegmentedControl = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  SegmentedControlProps
>(
  (
    {
      options,
      size = "default",
      fullWidth = false,
      animated: animatedProp,
      value: valueProp,
      defaultValue,
      onValueChange,
      className,
      ...props
    },
    ref,
  ) => {
    const animated = useAnimated(animatedProp);
    const labelledBy = useFieldGroup(props);
    const markerId = React.useId();
    const [internal, setInternal] = React.useState(defaultValue);
    const value = valueProp !== undefined ? valueProp : internal;

    return (
      <RadioGroupPrimitive.Root
        ref={ref}
        orientation="horizontal"
        aria-labelledby={labelledBy}
        // Radix reads undefined as "uncontrolled", so null stands for no choice.
        value={value ?? null}
        onValueChange={(next) => {
          setInternal(next);
          onValueChange?.(next);
        }}
        className={cn(
          // The border keeps the track visible where muted matches the page.
          "items-center rounded-xl border border-border bg-muted p-[3px] text-muted-foreground",
          fullWidth ? "flex w-full" : "inline-flex w-fit",
          className,
        )}
        {...props}
      >
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <RadioGroupPrimitive.Item
              key={o.value}
              value={o.value}
              disabled={o.disabled}
              aria-label={o["aria-label"]}
              className={cn(
                "relative inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium transition-colors",
                "hover:text-foreground data-[state=checked]:text-primary-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "disabled:pointer-events-none disabled:opacity-50",
                fullWidth && "flex-1",
                segmentSizes[size],
              )}
            >
              {checked &&
                (animated ? (
                  <motion.span
                    layoutId={markerId}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                    transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                  />
                ))}
              <span className="relative inline-flex items-center gap-1.5">
                {o.icon}
                {o.label}
              </span>
            </RadioGroupPrimitive.Item>
          );
        })}
      </RadioGroupPrimitive.Root>
    );
  },
);
SegmentedControl.displayName = "SegmentedControl";

export { SegmentedControl };
