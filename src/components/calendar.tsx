import * as React from "react";
import { motion } from "../lib/motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useAnimated } from "../lib/config";
import { cn } from "../lib/utils";

/**
 * Calendar — standalone date grid for date selection.
 *
 * Usage:
 *   <Calendar value={date} onChange={setDate} />
 *   <Calendar value={date} onChange={setDate} minDate={new Date()} />
 *   <Calendar animated={false} />
 *
 * Press the month name to jump to any month, then the year to jump to any year.
 *
 * Keyboard: arrows move a day or a week, Home / End to the ends of the week,
 * Page Up / Page Down a month, with Shift a year.
 */

export interface CalendarProps {
  /** Selected date. */
  value?: Date | null;
  /** Callback when a date is selected. */
  onChange?: (date: Date) => void;
  /** Minimum selectable date. */
  minDate?: Date;
  /** Maximum selectable date. */
  maxDate?: Date;
  /** Disable specific dates. */
  disabledDates?: Date[];
  /** Shades the days between two dates. DateRangePicker uses this. */
  range?: { start: Date; end: Date } | null;
  /** Called as the pointer or keyboard focus reaches a day. */
  onDayHover?: (date: Date) => void;
  /** First day of the week. 0 = Sunday, 1 = Monday. Default: 0. */
  weekStartsOn?: 0 | 1;
  /** View to open on. "years" suits dates of birth. Default: "days". */
  defaultView?: CalendarView;
  /** Move focus into the calendar when it appears. Default: false. */
  autoFocus?: boolean;
  /** Enable animation. Default: true. */
  animated?: boolean;
  /** Additional class names. */
  className?: string;
}

export type CalendarView = "days" | "months" | "years";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const YEARS_PER_PAGE = 12;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Moves by months and stays in the month it lands on (31 Jan + 1 = 28 Feb). */
const addMonths = (d: Date, n: number) => {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), lastDay));
};

const isSameDay = (a: Date, b: Date) =>
  startOfDay(a).getTime() === startOfDay(b).getTime();

const dayLabel = (d: Date) =>
  `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

const navButton =
  "inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:pointer-events-none";

const Calendar: React.FC<CalendarProps> = ({
  value,
  onChange,
  minDate,
  maxDate,
  disabledDates,
  range,
  onDayHover,
  weekStartsOn = 0,
  defaultView = "days",
  autoFocus = false,
  animated: animatedProp,
  className,
}) => {
  const animated = useAnimated(animatedProp);
  const today = startOfDay(new Date());
  const min = minDate && startOfDay(minDate);
  const max = maxDate && startOfDay(maxDate);

  const clamp = (d: Date) => (min && d < min ? min : max && d > max ? max : d);

  const [view, setView] = React.useState<CalendarView>(defaultView);
  // The day that holds the tab stop. The month on show always contains it.
  const [cursor, setCursor] = React.useState(() => clamp(startOfDay(value ?? today)));
  const rootRef = React.useRef<HTMLDivElement>(null);
  const moveFocus = React.useRef(autoFocus);

  // Follow a value changed from outside.
  const valueKey = value ? startOfDay(value).getTime() : null;
  const [seenKey, setSeenKey] = React.useState(valueKey);
  if (valueKey !== seenKey) {
    setSeenKey(valueKey);
    if (valueKey !== null) setCursor(new Date(valueKey));
  }

  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    rootRef.current?.querySelector<HTMLElement>("[data-cursor]")?.focus();
  }, [cursor, view]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const yearPage = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;

  const isDisabled = (d: Date) =>
    Boolean(
      (min && d < min) ||
        (max && d > max) ||
        disabledDates?.some((x) => isSameDay(x, d)),
    );

  /** Whether any day between two dates can be picked. */
  const inRange = (first: Date, last: Date) =>
    !(min && last < min) && !(max && first > max);

  const go = (d: Date, focus = false) => {
    moveFocus.current = focus;
    setCursor(clamp(d));
  };

  const show = (next: CalendarView) => {
    moveFocus.current = true;
    setView(next);
  };

  const handleGridKey = (e: React.KeyboardEvent) => {
    const weekday = (cursor.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Date> =
      view === "days"
        ? {
            ArrowLeft: () => addDays(cursor, -1),
            ArrowRight: () => addDays(cursor, 1),
            ArrowUp: () => addDays(cursor, -7),
            ArrowDown: () => addDays(cursor, 7),
            Home: () => addDays(cursor, -weekday),
            End: () => addDays(cursor, 6 - weekday),
            PageUp: () => addMonths(cursor, e.shiftKey ? -12 : -1),
            PageDown: () => addMonths(cursor, e.shiftKey ? 12 : 1),
          }
        : view === "months"
          ? {
              ArrowLeft: () => addMonths(cursor, -1),
              ArrowRight: () => addMonths(cursor, 1),
              ArrowUp: () => addMonths(cursor, -3),
              ArrowDown: () => addMonths(cursor, 3),
              PageUp: () => addMonths(cursor, -12),
              PageDown: () => addMonths(cursor, 12),
            }
          : {
              ArrowLeft: () => addMonths(cursor, -12),
              ArrowRight: () => addMonths(cursor, 12),
              ArrowUp: () => addMonths(cursor, -36),
              ArrowDown: () => addMonths(cursor, 36),
              PageUp: () => addMonths(cursor, -12 * YEARS_PER_PAGE),
              PageDown: () => addMonths(cursor, 12 * YEARS_PER_PAGE),
            };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    go(move(), true);
  };

  // ── Header: what the arrows do depends on the view ──
  const header = {
    days: {
      stepMonths: 1,
      previous: "Previous month",
      next: "Next month",
      text: `${MONTHS[month]} ${year}`,
      hint: "Choose month and year",
      zoomOut: () => show("months"),
      first: new Date(year, month, 1),
      last: new Date(year, month + 1, 0),
    },
    months: {
      stepMonths: 12,
      previous: "Previous year",
      next: "Next year",
      text: String(year),
      hint: "Choose year",
      zoomOut: () => show("years"),
      first: new Date(year, 0, 1),
      last: new Date(year, 11, 31),
    },
    years: {
      stepMonths: 12 * YEARS_PER_PAGE,
      previous: "Previous years",
      next: "Next years",
      text: `${yearPage} to ${yearPage + YEARS_PER_PAGE - 1}`,
      hint: "Back to days",
      zoomOut: () => show("days"),
      first: new Date(yearPage, 0, 1),
      last: new Date(yearPage + YEARS_PER_PAGE - 1, 11, 31),
    },
  }[view];

  const weekdays = Array.from({ length: 7 }, (_, i) => DAYS[(i + weekStartsOn) % 7]);
  const leading = (new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) =>
    cells.slice(i * 7, i * 7 + 7),
  );

  const tileClass = (selected: boolean, current: boolean) =>
    cn(
      "h-10 rounded-md text-sm transition-colors hover:bg-muted",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "disabled:opacity-30 disabled:pointer-events-none",
      current &&
        !selected &&
        "border border-primary text-[color:var(--color-primary-ink,var(--color-primary))]",
      selected && "bg-primary text-primary-foreground hover:bg-primary/90",
    );

  const Wrapper = animated ? motion.div : "div";
  const wrapperProps = animated
    ? { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.2 } }
    : {};

  return (
    <Wrapper
      ref={rootRef}
      className={cn(
        "w-[280px] rounded-xl border border-border bg-card text-card-foreground p-3 shadow-sm select-none",
        className,
      )}
      {...(wrapperProps as any)}
    >
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => go(addMonths(cursor, -header.stepMonths))}
          disabled={Boolean(min && addDays(header.first, -1) < min)}
          className={navButton}
          aria-label={header.previous}
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={header.zoomOut}
          aria-label={`${header.hint}, ${header.text}`}
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-sm font-semibold hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span aria-live="polite">{header.text}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "h-3.5 w-3.5 text-muted-foreground transition-transform",
              view === "years" && "rotate-180",
            )}
          />
        </button>
        <button
          type="button"
          onClick={() => go(addMonths(cursor, header.stepMonths))}
          disabled={Boolean(max && addDays(header.last, 1) > max)}
          className={navButton}
          aria-label={header.next}
        >
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      {view === "days" && (
        <div role="grid" aria-label={header.text} onKeyDown={handleGridKey}>
          <div role="row" className="grid grid-cols-7 mb-1">
            {weekdays.map((d) => (
              <div
                key={d}
                role="columnheader"
                aria-label={d}
                className="text-center text-xs font-medium text-muted-foreground py-1"
              >
                {d.slice(0, 2)}
              </div>
            ))}
          </div>
          {weeks.map((week, w) => (
            <div key={w} role="row" className="grid grid-cols-7">
              {week.map((date, i) => {
                if (!date) return <div key={i} role="gridcell" className="h-8" />;
                const disabled = isDisabled(date);
                const isToday = isSameDay(date, today);
                const isEdge =
                  !!range && (isSameDay(date, range.start) || isSameDay(date, range.end));
                const isBetween =
                  !!range && date > startOfDay(range.start) && date < startOfDay(range.end);
                const isSelected = isEdge || (value ? isSameDay(date, value) : false);
                const isCursor = isSameDay(date, cursor);
                return (
                  <div
                    key={i}
                    role="gridcell"
                    aria-selected={isSelected || isBetween}
                    className={cn("flex justify-center", isBetween && "bg-primary/15")}
                  >
                    <button
                      type="button"
                      // Not `disabled`, so the arrow keys can pass over it.
                      aria-disabled={disabled || undefined}
                      aria-label={dayLabel(date)}
                      aria-current={isToday ? "date" : undefined}
                      tabIndex={isCursor ? 0 : -1}
                      data-cursor={isCursor || undefined}
                      onMouseEnter={() => onDayHover?.(date)}
                      onFocus={() => onDayHover?.(date)}
                      onClick={() => {
                        if (disabled) return;
                        go(date);
                        onChange?.(date);
                      }}
                      className={cn(
                        "h-8 w-8 rounded-md text-sm transition-colors",
                        "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isToday &&
                          !isSelected &&
                          "border border-primary text-[color:var(--color-primary-ink,var(--color-primary))]",
                        isSelected &&
                          "bg-primary text-primary-foreground hover:bg-primary/90",
                        disabled && "opacity-30 cursor-not-allowed hover:bg-transparent",
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {view === "months" && (
        <div
          role="group"
          aria-label={`Months of ${year}`}
          className="grid grid-cols-3 gap-1"
          onKeyDown={handleGridKey}
        >
          {MONTHS.map((name, m) => (
            <button
              key={name}
              type="button"
              aria-label={`${name} ${year}`}
              disabled={!inRange(new Date(year, m, 1), new Date(year, m + 1, 0))}
              tabIndex={m === month ? 0 : -1}
              data-cursor={m === month || undefined}
              onClick={() => {
                setCursor(clamp(addMonths(cursor, m - month)));
                show("days");
              }}
              className={tileClass(
                value?.getFullYear() === year && value.getMonth() === m,
                today.getFullYear() === year && today.getMonth() === m,
              )}
            >
              {name.slice(0, 3)}
            </button>
          ))}
        </div>
      )}

      {view === "years" && (
        <div
          role="group"
          aria-label={`Years ${header.text}`}
          className="grid grid-cols-3 gap-1"
          onKeyDown={handleGridKey}
        >
          {Array.from({ length: YEARS_PER_PAGE }, (_, i) => yearPage + i).map((y) => (
            <button
              key={y}
              type="button"
              disabled={!inRange(new Date(y, 0, 1), new Date(y, 11, 31))}
              tabIndex={y === year ? 0 : -1}
              data-cursor={y === year || undefined}
              onClick={() => {
                setCursor(clamp(addMonths(cursor, (y - year) * 12)));
                show("months");
              }}
              className={tileClass(value?.getFullYear() === y, today.getFullYear() === y)}
            >
              {y}
            </button>
          ))}
        </div>
      )}
    </Wrapper>
  );
};
Calendar.displayName = "Calendar";

export { Calendar };
