import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { motion } from "../lib/motion";
import { useAnimated } from "../lib/config";
import { useFieldGroup } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * Radio Group with optional animated effects.
 *
 * Props on RadioGroupItem:
 *   animated — true (default) | false — disables the ripple
 */

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  const labelledBy = useFieldGroup(props);
  return (
    <RadioGroupPrimitive.Root
      aria-labelledby={labelledBy}
      className={cn("grid gap-2", className)}
      {...(props as any)}
      ref={ref}
    />
  );
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

export interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  /** Enable the ripple on check. Default: true. */
  animated?: boolean;
}

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, onClick, animated: animatedProp, ...props }, ref) => {
  const animated = useAnimated(animatedProp);
  const [ripple, setRipple] = React.useState(0);

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    if (animated) setRipple((n) => n + 1);
    onClick?.(e);
  };

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-5 w-5 rounded-full bg-background border-2 border-border text-primary ring-offset-background relative",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "transition-all duration-300",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary/10",
        "data-[state=checked]:shadow-primary",
        "hover:shadow-sm",
        // 24px tap area around the 20px dot (WCAG 2.5.8)
        "after:absolute after:-inset-1 after:content-['']",
        className,
      )}
      onClick={handleClick}
      {...(props as any)}
    >
      {/* Ripple effect on check */}
      {animated && (
        <AnimatePresence>
          {ripple > 0 && (
            <motion.div
              key={ripple}
              className="pointer-events-none absolute inset-0 rounded-full bg-primary/20"
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      )}

      <RadioGroupPrimitive.Indicator className="absolute inset-0 flex items-center justify-center">
        {animated ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
          </motion.div>
        ) : (
          <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
        )}
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
