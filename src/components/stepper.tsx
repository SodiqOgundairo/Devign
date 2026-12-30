import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * Stepper — where someone is in a set of steps.
 *
 *   <Stepper current={1} steps={[{ title: "Details" }, { title: "Payment" }, { title: "Review" }]} />
 *
 * Pass onStepClick to let people go back to a finished step.
 */

export interface StepperStep {
  title: React.ReactNode;
  description?: React.ReactNode;
}

export interface StepperProps extends React.HTMLAttributes<HTMLOListElement> {
  steps: StepperStep[];
  /** Index of the current step. Equal to steps.length when all are done. */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Called with the index of a finished step. */
  onStepClick?: (index: number) => void;
}

const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  (
    { steps, current, orientation = "horizontal", onStepClick, className, ...props },
    ref,
  ) => {
    const vertical = orientation === "vertical";
    return (
      <ol
        ref={ref}
        aria-label="Progress"
        className={cn("flex", vertical ? "flex-col" : "w-full", className)}
        {...props}
      >
        {steps.map((step, i) => {
          const done = i < current;
          const active = i === current;
          const last = i === steps.length - 1;
          const clickable = done && onStepClick;

          const content = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-colors",
                  done && "border-primary bg-primary text-primary-foreground",
                  active &&
                    "border-[color:var(--color-primary-ink,var(--color-primary))] bg-background text-[color:var(--color-primary-ink,var(--color-primary))]",
                  !done && !active && "border-border bg-background text-muted-foreground",
                )}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={cn("grid gap-0.5", vertical ? "pt-1.5 text-left" : "text-center")}>
                <span
                  className={cn(
                    "text-sm leading-tight",
                    active ? "font-semibold text-foreground" : "font-medium text-muted-foreground",
                  )}
                >
                  {step.title}
                  {done && <span className="sr-only"> (done)</span>}
                </span>
                {step.description && (
                  <span className="text-xs text-muted-foreground">{step.description}</span>
                )}
              </span>
            </>
          );
          const layout = cn(
            "relative flex rounded-lg",
            vertical ? "gap-3" : "flex-col items-center gap-2 px-1",
          );

          return (
            <li
              key={i}
              aria-current={active ? "step" : undefined}
              className={cn("relative", vertical ? !last && "pb-6" : "flex-1")}
            >
              {!last && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute transition-colors",
                    done ? "bg-primary" : "bg-border",
                    vertical
                      ? "bottom-1 left-[15px] top-9 w-0.5"
                      : "left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)] top-[15px] h-0.5",
                  )}
                />
              )}
              {clickable ? (
                <button
                  type="button"
                  onClick={() => onStepClick(i)}
                  className={cn(
                    layout,
                    !vertical && "mx-auto",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  )}
                >
                  {content}
                </button>
              ) : (
                <div className={layout}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    );
  },
);
Stepper.displayName = "Stepper";

export { Stepper };
