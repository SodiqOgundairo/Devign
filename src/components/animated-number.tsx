import * as React from "react";
import { useReducedMotion, useSpring, useTransform } from "motion/react";
import { motion } from "../lib/motion";
import { useAnimated } from "../lib/config";
import { cn } from "../lib/utils";

/**
 * AnimatedNumber — spring-animated counting display.
 *
 * Usage:
 *   <AnimatedNumber value={1234} />
 *   <AnimatedNumber value={99.5} format={(n) => `${n.toFixed(1)}%`} />
 *   <AnimatedNumber value={5000} format={(n) => `$${n.toLocaleString()}`} duration={1.5} />
 *   <AnimatedNumber value={42} animated={false} />  ← static
 */

export interface AnimatedNumberProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The target number value. */
  value: number;
  /** Format function. Default: locale-aware integer formatting. */
  format?: (value: number) => string;
  /** Animation duration in seconds. Ignored if `stiffness` or `damping` is set. */
  duration?: number;
  /** Spring stiffness. Default: 100. */
  stiffness?: number;
  /** Spring damping. Default: 30. */
  damping?: number;
  /** Disable animation (render static). Default: true. */
  animated?: boolean;
}

/** Counts up with the decimals of the target, so 7 never flickers past 6.98. */
const formatLike = (target: number) => {
  const decimals = Math.min(2, String(target).split(".")[1]?.length ?? 0);
  const formatter = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (n: number) => formatter.format(n);
};

const AnimatedNumber = React.forwardRef<HTMLSpanElement, AnimatedNumberProps>(
  (
    {
      value,
      format: formatProp,
      duration,
      stiffness,
      damping,
      animated: animatedProp,
      className,
      ...props
    },
    ref,
  ) => {
    // The server cannot know this, so the first render has to match without it.
    const prefersReduced = useReducedMotion();
    const reduced = React.useSyncExternalStore(
      () => () => {},
      () => Boolean(prefersReduced),
      () => false,
    );
    const animated = useAnimated(animatedProp) && !reduced;
    const format = React.useMemo(
      () => formatProp ?? formatLike(value),
      [formatProp, value],
    );
    // Motion ignores a duration when stiffness or damping is set.
    const spring = useSpring(
      0,
      duration !== undefined && stiffness === undefined && damping === undefined
        ? { visualDuration: duration, bounce: 0 }
        : { stiffness: stiffness ?? 100, damping: damping ?? 30 },
    );
    const display = useTransform(spring, (latest) => format(latest));

    React.useEffect(() => {
      if (animated) {
        spring.set(value);
      }
    }, [value, animated, spring]);

    if (!animated) {
      return (
        <span ref={ref} className={className} {...(props as any)}>
          {format(value)}
        </span>
      );
    }

    return (
      <motion.span ref={ref} className={cn("tabular-nums", className)} {...(props as any)}>
        {display}
      </motion.span>
    );
  },
);
AnimatedNumber.displayName = "AnimatedNumber";

export { AnimatedNumber };
