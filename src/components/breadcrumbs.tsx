import { motion } from "../lib/motion";
import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * Breadcrumbs component with glassmorphism
 * For navigation hierarchy
 */

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps extends React.ComponentProps<"nav"> {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
}

const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ className, items, separator, ...props }, ref) => {
    const itemClass = (isLast: boolean) =>
      cn(
        "rounded transition-colors hover:text-[color:var(--color-primary-ink,var(--color-primary))]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isLast ? "text-foreground font-medium" : "text-muted-foreground",
      );
    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={cn("flex items-center space-x-1 text-sm", className)}
        {...(props as any)}
      >
        <ol className="flex items-center space-x-1">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="flex items-center space-x-1">
                {!item.href && item.onClick ? (
                  // No address to go to, so it is a button and stays reachable.
                  <motion.button
                    type="button"
                    onClick={item.onClick}
                    whileHover={{ x: 2 }}
                    className={itemClass(isLast)}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </motion.button>
                ) : item.href ? (
                  <motion.a
                    href={item.href}
                    onClick={item.onClick}
                    whileHover={{ x: 2 }}
                    className={itemClass(isLast)}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </motion.a>
                ) : (
                  <span
                    className={cn(
                      isLast
                        ? "text-foreground font-medium"
                        : "text-muted-foreground",
                    )}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                )}

                {!isLast && separator !== undefined && (
                  <span className="text-muted-foreground" aria-hidden="true">
                    {separator}
                  </span>
                )}
                {!isLast && separator === undefined && (
                  <ChevronRight
                    className="h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);
Breadcrumbs.displayName = "Breadcrumbs";

export { Breadcrumbs };


