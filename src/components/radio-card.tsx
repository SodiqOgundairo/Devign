import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { joinIds } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * RadioCard — a radio option with room for detail. The whole card is the
 * target. Goes inside RadioGroup.
 *
 *   <RadioGroup aria-label="Delivery" value={v} onValueChange={setV}>
 *     <RadioCard value="post" title="Post" description="2 to 3 days" aside="£4" />
 *     <RadioCard value="collect" title="Collect" description="Ready today" aside="Free" />
 *   </RadioGroup>
 */

export interface RadioCardProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    "title" | "children" | "asChild"
  > {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Sits at the end of the row, such as a price. */
  aside?: React.ReactNode;
}

const RadioCard = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioCardProps
>(({ title, description, icon, aside, className, ...props }, ref) => {
  const id = React.useId();
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={joinIds(description ? `${id}-detail` : null, aside ? `${id}-aside` : null)}
      className={cn(
        "group flex w-full items-start gap-3 rounded-xl border border-border bg-card p-4 text-left text-card-foreground transition-colors",
        "hover:border-muted-foreground/60",
        "data-[state=checked]:border-[color:var(--color-primary-ink,var(--color-primary))] data-[state=checked]:bg-primary/5 data-[state=checked]:ring-1 data-[state=checked]:ring-[color:var(--color-primary-ink,var(--color-primary))]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground group-data-[state=checked]:border-[color:var(--color-primary-ink,var(--color-primary))]"
      >
        <span className="h-2 w-2 scale-0 rounded-full bg-[color:var(--color-primary-ink,var(--color-primary))] transition-transform duration-150 group-data-[state=checked]:scale-100" />
      </span>
      {icon && (
        <span aria-hidden="true" className="shrink-0 text-muted-foreground">
          {icon}
        </span>
      )}
      <span className="grid flex-1 gap-0.5">
        <span id={`${id}-title`} className="text-sm font-medium">
          {title}
        </span>
        {description && (
          <span id={`${id}-detail`} className="text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      {aside && (
        <span id={`${id}-aside`} className="shrink-0 text-sm font-medium tabular-nums">
          {aside}
        </span>
      )}
    </RadioGroupPrimitive.Item>
  );
});
RadioCard.displayName = "RadioCard";

export { RadioCard };
