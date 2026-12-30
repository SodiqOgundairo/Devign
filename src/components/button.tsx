import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { type HTMLMotionProps } from "motion/react";
import { motion } from "../lib/motion";
import { Loader2 } from "lucide-react";
import { useAnimated } from "../lib/config";
import { buttonVariants } from "../lib/button-variants";
import { cn } from "../lib/utils";


export interface ButtonProps
  extends
    Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "onAnimationStart"
    >,
    VariantProps<typeof buttonVariants> {
  /** Style the single child element (e.g. a link) as the button. */
  asChild?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Disable ripple and hover/tap scale animations. Default: true. */
  animated?: boolean;
}

const Ripple: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <motion.span
    className="absolute rounded-full bg-current/20"
    style={{ left: x, top: y, width: 0, height: 0 }}
    initial={{ width: 0, height: 0, opacity: 0.5 }}
    animate={{ width: 300, height: 300, opacity: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  />
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      animated: animatedProp,
      leftIcon,
      rightIcon,
      children,
      disabled,
      onClick,
      ...props
    },
    ref,
  ) => {
    const animated = useAnimated(animatedProp);
    const inert = disabled || isLoading;
    const [ripples, setRipples] = React.useState<
      Array<{ x: number; y: number; id: number }>
    >([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // A link has no native `disabled`, so block it here.
      if (asChild && inert) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (animated) {
        const rect = e.currentTarget.getBoundingClientRect();
        // Keyboard clicks have no pointer position: ripple from the middle.
        const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
        const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;
        setRipples((prev) => [...prev, { x, y, id: Date.now() }]);
        setTimeout(() => setRipples((prev) => prev.slice(1)), 600);
      }
      onClick?.(e);
    };

    const Comp = asChild ? Slot : "button";

    // An array, not a Fragment: Slot only finds its Slottable among its direct
    // children, and would otherwise style the Fragment instead of the child.
    const content = [
      ripples.length > 0 && (
        // Clips the ripple only, so a badge on the button is not cut off.
        <span
          key="ripple"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          {ripples.map((r) => (
            <Ripple key={r.id} x={r.x} y={r.y} />
          ))}
        </span>
      ),
      isLoading ? (
        <Loader2 key="left" aria-hidden="true" className="animate-spin" />
      ) : (
        <React.Fragment key="left">{leftIcon}</React.Fragment>
      ),
      <Slottable key="children">{children}</Slottable>,
      !isLoading && <React.Fragment key="right">{rightIcon}</React.Fragment>,
    ];

    if (asChild || !animated) {
      return (
        <Comp
          className={cn(
            buttonVariants({ variant, size, className }),
            asChild && inert && "pointer-events-none opacity-50",
          )}
          ref={ref}
          {...(asChild
            ? { "aria-disabled": inert || undefined }
            : { disabled: inert })}
          aria-busy={isLoading || undefined}
          onClick={handleClick}
          {...(props as any)}
        >
          {content}
        </Comp>
      );
    }

    return (
      <motion.button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={inert}
        aria-busy={isLoading || undefined}
        onClick={handleClick}
        whileHover={{ scale: inert ? 1 : 1.03 }}
        whileTap={{ scale: inert ? 1 : 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...(props as unknown as HTMLMotionProps<"button">)}
      >
        {content}
      </motion.button>
    );
  },
);
Button.displayName = "Button";

export interface IconButtonProps extends ButtonProps {
  "aria-label": string;
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ size = "icon", children, className, ...props }, ref) => (
    <Button
      ref={ref}
      size={size}
      className={cn("rounded-full", className)}
      {...(props as any)}
    >
      {children}
    </Button>
  ),
);
IconButton.displayName = "IconButton";

export { Button, IconButton, buttonVariants };
