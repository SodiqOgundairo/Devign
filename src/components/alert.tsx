import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { motion } from "../lib/motion";
import { useAnimated } from "../lib/config";
import { cn } from "../lib/utils";

/**
 * Alert/Banner component with glassmorphism
 * For system messages, notifications, and important info
 */

const alertVariants = cva(
  [
    "relative w-full rounded-xl border p-4",
    "transition-all duration-300",
    "[&>svg~*]:pl-7 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  ],
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border-border",
        info: "border-primary/50 bg-primary/5 text-[color:var(--color-primary-ink,var(--color-primary))] [&>svg]:text-[color:var(--color-primary-ink,var(--color-primary))]",
        success:
          "border-success/50 bg-success/5 text-[color:var(--color-success-ink,var(--color-success))] [&>svg]:text-[color:var(--color-success-ink,var(--color-success))]",
        warning:
          "border-warning/50 bg-warning/5 text-[color:var(--color-warning-ink,var(--color-warning))] [&>svg]:text-[color:var(--color-warning-ink,var(--color-warning))]",
        error: "border-error/50 bg-error/5 text-[color:var(--color-error-ink,var(--color-error))] [&>svg]:text-[color:var(--color-error-ink,var(--color-error))]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Disable entrance/exit animations. Default: true. */
  animated?: boolean;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, dismissible, onDismiss, animated: animatedProp, children, ...props }, ref) => {
    const animated = useAnimated(animatedProp);
    // Only errors interrupt a screen reader. Pass `role` to change this.
    const role = variant === "error" ? "alert" : undefined;
    const [isVisible, setIsVisible] = React.useState(true);

    const handleDismiss = () => {
      setIsVisible(false);
      if (!animated) onDismiss?.();
    };

    const dismissBtn = dismissible && (
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute right-4 top-4 rounded-md p-1 transition-colors hover:bg-muted"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    );

    if (!animated) {
      if (!isVisible) return null;
      return (
        <div
          ref={ref}
          role={role}
          className={cn(alertVariants({ variant }), className)}
          {...(props as any)}
        >
          {children}
          {dismissBtn}
        </div>
      );
    }

    return (
      <AnimatePresence onExitComplete={() => onDismiss?.()}>
        {isVisible && (
          <motion.div
            ref={ref}
            role={role}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={cn(alertVariants({ variant }), className)}
            {...(props as any)}
          >
            {children}
            {dismissBtn}
          </motion.div>
        )}
      </AnimatePresence>
    );
  },
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement> & {
    /** Element to render. Use "div" where a heading would break the outline. */
    as?: "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "p";
  }
>(({ className, as: Tag = "h5", ...props }, ref) => (
  <Tag
    ref={ref}
    className={cn("mb-1 font-medium leading-none tracking-tight", className)}
    {...(props as any)}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...(props as any)}
  />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };

