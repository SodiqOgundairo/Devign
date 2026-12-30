import * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { badgeVariants } from "../lib/badge-variants";
import { cn } from "../lib/utils";


export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, dot, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(badgeVariants({ variant, size }), className)}
      {...(props as any)}
    >
      {dot && (
        <span className={cn("mr-1.5 h-1.5 w-1.5 rounded-full bg-current")} />
      )}
      {children}
    </div>
  ),
);
Badge.displayName = "Badge";

export interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "success" | "error" | "warning";
  children?: React.ReactNode;
  className?: string;
}

const statusMap = {
  active: { variant: "soft-success" as const, label: "Active" },
  inactive: { variant: "default" as const, label: "Inactive" },
  pending: { variant: "soft-warning" as const, label: "Pending" },
  success: { variant: "soft-success" as const, label: "Success" },
  error: { variant: "soft-error" as const, label: "Error" },
  warning: { variant: "soft-warning" as const, label: "Warning" },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  children,
  className,
}) => {
  const { variant, label } = statusMap[status];
  return (
    <Badge variant={variant} dot className={className}>
      {children || label}
    </Badge>
  );
};
StatusBadge.displayName = "StatusBadge";

export { Badge, StatusBadge, badgeVariants };
