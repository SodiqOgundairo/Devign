import * as React from "react";
import {
  motion as baseMotion,
  MotionConfig,
  MotionConfigContext,
} from "motion/react";

/**
 * `motion`, but it respects the visitor's reduced-motion setting by default.
 *
 * Motion ignores `prefers-reduced-motion` unless an app wraps itself in
 * <MotionConfig reducedMotion="user">, and a CSS media query cannot stop a
 * JS animation. An app that sets its own MotionConfig still wins.
 */
const cache = new Map<string, React.ElementType>();

function wrap(tag: string): React.ElementType {
  const Base = (baseMotion as unknown as Record<string, React.ElementType>)[tag];
  const Wrapped = React.forwardRef<unknown, Record<string, unknown>>((props, ref) => {
    const config = React.useContext(MotionConfigContext);
    const element = <Base ref={ref} {...props} />;
    return config.reducedMotion === "never" ? (
      <MotionConfig reducedMotion="user">{element}</MotionConfig>
    ) : (
      element
    );
  });
  Wrapped.displayName = `motion.${tag}`;
  return Wrapped;
}

export const motion: typeof baseMotion = new Proxy({} as typeof baseMotion, {
  get(_target, tag: string) {
    if (!cache.has(tag)) cache.set(tag, wrap(tag));
    return cache.get(tag);
  },
});

/** Quick spring that settles without overshooting. For press, hover and slide. */
export const settle = { type: "spring", stiffness: 400, damping: 40 } as const;
