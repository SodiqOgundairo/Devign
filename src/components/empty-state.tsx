import { motion } from "../lib/motion";
import * as React from "react";
import { CircleAlert } from "lucide-react";
import { useAnimated } from "../lib/config";
import { cn } from "../lib/utils";
import { Button } from "./button";
import type { GlassLevel } from "./card";
import { glassClasses } from "./card";

/**
 * Empty State component — glass is now optional.
 * Default: no glass (solid card background).
 * Pass `glass="sm"` / `"md"` / `"lg"` to enable glassmorphism.
 */

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: React.ReactNode;
  /** A single button, or any content (links, several buttons, badges). */
  action?: { label: string; onClick: () => void } | React.ReactElement;
  /**
   * "error" is for content that failed to load, so it does not look like an
   * empty list. It is read out when it appears.
   */
  tone?: "default" | "error";
  /** "card" (default) is a bordered box; "plain" has no surface of its own. */
  variant?: "card" | "plain";
  /** Glass intensity. Default: no glass. */
  glass?: GlassLevel | false;
  /** Disable entrance animations. Default: true. */
  animated?: boolean;
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon: iconProp, tone = "default", title, description, action, variant = "card", glass, animated: animatedProp, ...props }, ref) => {
    const animated = useAnimated(animatedProp);
    const isError = tone === "error";
    const icon = iconProp ?? (isError ? <CircleAlert aria-hidden="true" /> : null);
    const iconClasses = cn(
      "mb-4",
      isError
        ? "rounded-full bg-error/10 p-3 text-[color:var(--color-error-ink,var(--color-error))]"
        : "text-muted-foreground",
    );
    const actionNode =
      action && (React.isValidElement(action) ? (
        action
      ) : (
        <Button type="button" onClick={(action as { onClick: () => void }).onClick} variant="primary">
          {(action as { label: string }).label}
        </Button>
      ));
    const resolvedGlass = glass ? glass : null;

    const wrapperClasses = cn(
      "flex flex-col items-center justify-center text-center p-8 rounded-xl",
      resolvedGlass
        ? glassClasses[resolvedGlass]
        : variant === "card" && "bg-card text-card-foreground border border-border",
      className,
    );

    const content = (
      <>
        {icon && (
          <div className={iconClasses}>{icon}</div>
        )}
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        {description && (
          <div className="text-sm text-muted-foreground mb-6 max-w-md">{description}</div>
        )}
        {actionNode}
      </>
    );

    if (!animated) {
      return (
        <div ref={ref} role={isError ? "alert" : undefined}
        className={wrapperClasses} {...(props as any)}>
          {content}
        </div>
      );
    }

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        role={isError ? "alert" : undefined}
        className={wrapperClasses}
        {...(props as any)}
      >
        {icon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className={iconClasses}
          >
            {icon}
          </motion.div>
        )}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg font-semibold text-foreground mb-2"
        >
          {title}
        </motion.h3>
        {description && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground mb-6 max-w-md"
          >
            {description}
          </motion.div>
        )}
        {action && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {actionNode}
          </motion.div>
        )}
      </motion.div>
    );
  },
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
