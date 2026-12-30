import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  [
    "inline-flex items-center rounded-full px-2.5 py-0.5",
    "text-xs font-semibold",
    "transition-colors",
  ],
  {
    variants: {
      variant: {
        // Filled
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        accent: "bg-accent text-accent-foreground",
        ember: "bg-ember text-ember-foreground",
        // Darkened: white on the plain green is 3.3:1, and small text needs 4.5:1
        success: "bg-[color-mix(in_oklab,var(--color-success)_82%,black)] text-white",
        warning: "bg-warning text-black",
        error: "bg-error text-white",

        // Outline
        "outline-primary": "border border-primary text-[color:var(--color-primary-ink,var(--color-primary))] bg-transparent",
        "outline-secondary":
          "border border-secondary text-[color:var(--color-secondary-ink,var(--color-secondary))] bg-transparent",
        "outline-accent": "border border-accent text-[color:var(--color-accent-ink,var(--color-accent))] bg-transparent",
        "outline-success": "border border-success text-[color:var(--color-success-ink,var(--color-success))] bg-transparent",
        "outline-warning": "border border-warning text-[color:var(--color-warning-ink,var(--color-warning))] bg-transparent",
        "outline-error": "border border-error text-[color:var(--color-error-ink,var(--color-error))] bg-transparent",

        // Soft
        "soft-primary": "bg-primary/10 text-[color:var(--color-primary-ink,var(--color-primary))]",
        "soft-secondary": "bg-secondary/10 text-[color:var(--color-secondary-ink,var(--color-secondary))]",
        "soft-accent": "bg-accent/10 text-[color:var(--color-accent-ink,var(--color-accent))]",
        "soft-success": "bg-success/10 text-[color:var(--color-success-ink,var(--color-success))]",
        "soft-warning": "bg-warning/10 text-[color:var(--color-warning-ink,var(--color-warning))]",
        "soft-error": "bg-error/10 text-[color:var(--color-error-ink,var(--color-error))]",

        // Neutral
        default: "bg-muted text-muted-foreground",
      },
      size: {
        sm: "px-2 py-0.5 text-[10px]",
        default: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
