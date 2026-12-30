import { cva } from "class-variance-authority";

/**
 * Button variants — glass is no longer forced on outline/ghost variants.
 * Outline uses transparent bg + border, ghost uses transparent bg.
 * Both are fully Tailwind-composable without needing `!` overrides.
 */
export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "whitespace-nowrap rounded-xl text-sm font-medium",
    "transition-all duration-250",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    "relative",
  ],
  {
    variants: {
      variant: {
        // Filled variants
        primary: [
          "bg-primary text-primary-foreground",
          "hover:bg-primary/90 hover:shadow-primary",
          "active:scale-95",
        ],
        secondary: [
          "bg-secondary text-secondary-foreground",
          "hover:bg-secondary/90",
          "active:scale-95",
        ],
        accent: [
          "bg-accent text-accent-foreground",
          "hover:bg-accent/90 hover:shadow-accent",
          "active:scale-95",
        ],
        ember: [
          "bg-ember text-ember-foreground",
          "hover:bg-ember/90",
          "active:scale-95",
        ],
        destructive: [
          "bg-destructive text-destructive-foreground",
          "hover:bg-destructive/90",
          "active:scale-95",
        ],

        // Outline variants — no glass, just border + transparent bg
        "outline-primary": [
          "border-2 border-[color:var(--color-primary-ink,var(--color-primary))] text-[color:var(--color-primary-ink,var(--color-primary))] bg-transparent",
          "hover:bg-primary/10",
        ],
        "outline-secondary": [
          "border-2 border-[color:var(--color-secondary-ink,var(--color-secondary))] text-[color:var(--color-secondary-ink,var(--color-secondary))] bg-transparent",
          "hover:bg-secondary/10",
        ],
        "outline-accent": [
          "border-2 border-accent text-[color:var(--color-accent-ink,var(--color-accent))] bg-transparent",
          "hover:bg-accent/10",
        ],
        "outline-ember": [
          "border-2 border-ember text-[color:var(--color-ember-ink,var(--color-ember))] bg-transparent",
          "hover:bg-ember/10",
        ],
        "outline-destructive": [
          "border-2 border-destructive text-[color:var(--color-destructive-ink,var(--color-destructive))] bg-transparent",
          "hover:bg-destructive/10",
        ],

        // Ghost variants — no glass, just text color + hover bg
        "ghost-primary": ["text-[color:var(--color-primary-ink,var(--color-primary))] bg-transparent", "hover:bg-primary/10"],
        "ghost-secondary": ["text-[color:var(--color-secondary-ink,var(--color-secondary))] bg-transparent", "hover:bg-secondary/10"],
        "ghost-accent": ["text-[color:var(--color-accent-ink,var(--color-accent))] bg-transparent", "hover:bg-accent/10"],
        "ghost-ember": ["text-[color:var(--color-ember-ink,var(--color-ember))] bg-transparent", "hover:bg-ember/10"],
        "ghost-destructive": [
          "text-[color:var(--color-destructive-ink,var(--color-destructive))] bg-transparent",
          "hover:bg-destructive/10",
        ],

        // Neutral
        ghost: ["text-foreground bg-transparent", "hover:bg-muted"],
        outline: [
          "border border-border text-foreground bg-transparent",
          "hover:bg-muted",
        ],
        link: ["text-[color:var(--color-primary-ink,var(--color-primary))] underline-offset-4", "hover:underline"],
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-base",
        xl: "h-14 rounded-xl px-8 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);
