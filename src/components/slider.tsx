import * as React from "react";
import { motion } from "../lib/motion";
import { joinIds, useFieldControl, useFieldGroup } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * Slider — range input with design system styling.
 *
 * Usage:
 *   <Slider aria-label="Volume" value={50} onChange={setValue} />
 *   <Slider aria-label="Price" value={[20, 80]} onChange={setRange} />  ← range
 *   <Slider aria-label="Volume" value={50} min={0} max={100} step={5} size="lg" />
 *
 * Keyboard: arrows move one step, Page Up / Page Down ten, Home / End to the ends.
 */

type SliderValue = number | [number, number];
type ThumbId = "start" | "end" | "single";

export interface SliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Current value. Number for single, [min, max] tuple for range. */
  value: SliderValue;
  /** Callback when value changes. */
  onChange?: (value: SliderValue) => void;
  /** Minimum value. Default: 0. */
  min?: number;
  /** Maximum value. Default: 100. */
  max?: number;
  /** Step increment, counted from `min`. Default: 1. */
  step?: number;
  /** Track size. Default: "md". */
  size?: "sm" | "md" | "lg";
  /** Disabled state. */
  disabled?: boolean;
  /** Show value tooltip on thumb. Default: false. */
  showValue?: boolean;
  /** Turns the value into text for the tooltip and screen readers, e.g. "£20". */
  formatValue?: (value: number) => string;
  /** Names for the two thumbs in range mode. Default: ["Minimum", "Maximum"]. */
  thumbLabels?: [string, string];
  /** Submits the value with a form. Range mode submits two entries. */
  name?: string;
  /** Enable animated thumb. Default: true. */
  animated?: boolean;
}

const trackSizes = { sm: "h-1", md: "h-1.5", lg: "h-2" };

const thumbSizes = {
  sm: "h-3.5 w-3.5",
  md: "h-4.5 w-4.5",
  lg: "h-5.5 w-5.5",
};

const decimalsOf = (n: number) => String(n).split(".")[1]?.length ?? 0;

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value,
      onChange,
      min = 0,
      max = 100,
      step = 1,
      size = "md",
      disabled = false,
      showValue = false,
      formatValue,
      thumbLabels = ["Minimum", "Maximum"],
      name,
      animated = true,
      className,
      id,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      ...props
    },
    ref,
  ) => {
    const baseId = React.useId();
    const isRange = Array.isArray(value);
    const values: number[] = isRange ? value : [value];
    const trackRef = React.useRef<HTMLDivElement>(null);
    const thumbRefs = React.useRef<Partial<Record<ThumbId, HTMLElement | null>>>({});
    const dragging = React.useRef<ThumbId | null>(null);

    const field = useFieldControl({ id, "aria-describedby": ariaDescribedBy });
    const labelledBy = useFieldGroup({
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
    });

    const span = max - min || 1;
    const toPercent = (v: number) =>
      Math.min(100, Math.max(0, ((v - min) / span) * 100));

    const snap = (raw: number) => {
      const stepped = min + Math.round((raw - min) / step) * step;
      const precise = Number(
        stepped.toFixed(Math.max(decimalsOf(step), decimalsOf(min))),
      );
      return Math.min(max, Math.max(min, precise));
    };

    const commit = (thumb: ThumbId, raw: number) => {
      const next = snap(raw);
      if (thumb === "single") {
        if (next !== values[0]) onChange?.(next);
        return;
      }
      const [start, end] = values;
      const pair: [number, number] =
        thumb === "start"
          ? [Math.min(next, end), end]
          : [start, Math.max(next, start)];
      if (pair[0] !== start || pair[1] !== end) onChange?.(pair);
    };

    const valueFromEvent = (e: React.PointerEvent) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect?.width) return min;
      return min + ((e.clientX - rect.left) / rect.width) * span;
    };

    const nearestThumb = (raw: number): ThumbId => {
      if (!isRange) return "single";
      const [start, end] = values;
      // Thumbs on the same spot: pick the one that can move that way.
      if (start === end) return raw < start ? "start" : "end";
      return Math.abs(raw - start) < Math.abs(raw - end) ? "start" : "end";
    };

    // One set of handlers on the root, so pressing the track also starts a drag.
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (disabled || e.button !== 0 || e.defaultPrevented) return;
      e.preventDefault();
      const raw = valueFromEvent(e);
      const pressed = (e.target as HTMLElement).closest<HTMLElement>("[data-thumb]");
      const thumb = (pressed?.dataset.thumb as ThumbId) ?? nearestThumb(raw);
      dragging.current = thumb;
      e.currentTarget.setPointerCapture(e.pointerId);
      thumbRefs.current[thumb]?.focus({ preventScroll: true });
      if (!pressed) commit(thumb, raw);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (dragging.current && !disabled) commit(dragging.current, valueFromEvent(e));
    };

    const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerUp?.(e);
      dragging.current = null;
    };

    const handleKeyDown = (thumb: ThumbId, current: number) => (e: React.KeyboardEvent) => {
      if (disabled) return;
      const moves: Record<string, number> = {
        ArrowRight: current + step,
        ArrowUp: current + step,
        ArrowLeft: current - step,
        ArrowDown: current - step,
        PageUp: current + step * 10,
        PageDown: current - step * 10,
        Home: min,
        End: max,
      };
      if (!(e.key in moves)) return;
      e.preventDefault();
      commit(thumb, moves[e.key]);
    };

    const Thumb = animated ? motion.div : "div";
    const thumbMotion = animated ? { whileHover: { scale: 1.15 } } : {};

    const renderThumb = (current: number, thumb: ThumbId) => {
      const labelId = `${baseId}-${thumb}`;
      const own = thumb === "start" ? thumbLabels[0] : thumbLabels[1];
      const naming = !isRange
        ? { "aria-label": ariaLabel, "aria-labelledby": labelledBy }
        : labelledBy
          ? { "aria-label": own, "aria-labelledby": joinIds(labelledBy, labelId) }
          : { "aria-label": ariaLabel ? `${ariaLabel}: ${own}` : own };

      return (
        <Thumb
          key={thumb}
          ref={(el: HTMLElement | null) => {
            thumbRefs.current[thumb] = el;
          }}
          id={isRange ? labelId : field.id}
          data-thumb={thumb}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full",
            "bg-primary border-2 border-background shadow-md cursor-grab active:cursor-grabbing",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:z-10",
            // Bigger touch area than the dot itself
            "after:absolute after:-inset-2 after:content-['']",
            disabled && "cursor-not-allowed",
            thumbSizes[size],
          )}
          style={{ left: `${toPercent(current)}%` }}
          onKeyDown={handleKeyDown(thumb, current)}
          tabIndex={disabled ? -1 : 0}
          role="slider"
          aria-valuemin={thumb === "end" ? values[0] : min}
          aria-valuemax={thumb === "start" ? values[1] : max}
          aria-valuenow={current}
          aria-valuetext={formatValue?.(current)}
          aria-disabled={disabled || undefined}
          aria-describedby={field["aria-describedby"]}
          {...naming}
          {...(thumbMotion as any)}
        >
          {showValue && (
            <span
              aria-hidden="true"
              className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium bg-primary text-primary-foreground px-1.5 py-0.5 rounded"
            >
              {formatValue ? formatValue(current) : current}
            </span>
          )}
        </Thumb>
      );
    };

    const startPct = isRange ? toPercent(values[0]) : 0;
    const endPct = toPercent(values[values.length - 1]);

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full py-2 touch-none select-none",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
          className,
        )}
        {...(props as any)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={trackRef}
          className={cn("relative w-full rounded-full bg-primary/20", trackSizes[size])}
        >
          <div
            className="absolute h-full rounded-full bg-primary"
            style={{ left: `${startPct}%`, width: `${Math.max(0, endPct - startPct)}%` }}
          />
          {isRange
            ? [renderThumb(values[0], "start"), renderThumb(values[1], "end")]
            : renderThumb(values[0], "single")}
        </div>
        {name &&
          values.map((v, i) => (
            <input key={i} type="hidden" name={name} value={v} disabled={disabled} />
          ))}
      </div>
    );
  },
);
Slider.displayName = "Slider";

export { Slider };
