"use client";

import {
  forwardRef,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { useIsomorphicLayoutEffect } from "../../hooks/use-isomorphic-layout-effect.js";
import { cn } from "../../utils/cn.js";
import {
  DEFAULT_LOCALE,
  DEFAULT_WEEK_STARTS_ON,
  addDays,
  addMonths,
  formatFullDate,
  formatMonthYear,
  getCalendarDays,
  getWeekdayLabels,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
  toDateKey,
  type WeekStartsOn,
} from "../../utils/date.js";

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  /** Controlled selected date. Use `null` for no selection. */
  selected?: Date | null;
  /** Initial selected date when uncontrolled. */
  defaultSelected?: Date | null;
  /** Called with the clicked date. */
  onSelect?: (date: Date | undefined) => void;
  /** Controlled visible month. Only the year and month of this date are used. */
  month?: Date;
  /** Initial visible month when uncontrolled. Defaults to the selected date or today. */
  defaultMonth?: Date;
  /** Called with the first day of the newly visible month. */
  onMonthChange?: (month: Date) => void;
  /** Dates before this day are not selectable. */
  minDate?: Date;
  /** Dates after this day are not selectable. */
  maxDate?: Date;
  /** Return `true` to disable a specific day. */
  disabled?: (date: Date) => boolean;
  /** First day of the week: 0 = Sunday … 6 = Saturday. Defaults to `1` (Monday). */
  weekStartsOn?: WeekStartsOn;
  /** BCP 47 locale used for month, weekday and accessible date labels. Defaults to `"en-US"`. */
  locale?: string;
  /** Show days from the previous and next month in the grid. Defaults to `true`. */
  showOutsideDays?: boolean;
  /** Optional content rendered below the day grid. */
  footer?: ReactNode;
}

const subscribeNoop = () => () => {};
const getTodaySnapshot = () => startOfDay(new Date()).getTime();
const getServerTodaySnapshot = () => null;

/** Today's local date, resolved after hydration to avoid SSR mismatches. */
function useToday(): Date | null {
  const timestamp = useSyncExternalStore(subscribeNoop, getTodaySnapshot, getServerTodaySnapshot);
  return timestamp === null ? null : new Date(timestamp);
}

function resolveActiveDate(
  focused: Date,
  viewMonth: Date,
  selected: Date | null | undefined,
  today: Date | null,
): Date {
  if (isSameMonth(focused, viewMonth)) return startOfDay(focused);
  if (selected && isSameMonth(selected, viewMonth)) return startOfDay(selected);
  if (today && isSameMonth(today, viewMonth)) return today;
  return startOfMonth(viewMonth);
}

/**
 * Accessible month calendar with single-date selection, controlled or
 * uncontrolled state, locale-aware labels and full keyboard navigation:
 * arrows move by day/week, Home/End jump to week edges and PageUp/PageDown
 * change months (hold Shift for years).
 */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  {
    className,
    selected,
    defaultSelected,
    onSelect,
    month,
    defaultMonth,
    onMonthChange,
    minDate,
    maxDate,
    disabled,
    weekStartsOn = DEFAULT_WEEK_STARTS_ON,
    locale = DEFAULT_LOCALE,
    showOutsideDays = true,
    footer,
    ...props
  },
  ref,
) {
  const today = useToday();
  const headingId = useId();
  const dayRefs = useRef(new Map<string, HTMLButtonElement>());
  const shouldFocusDayRef = useRef(false);

  const [focusedDate, setFocusedDate] = useState<Date>(() =>
    startOfDay(selected ?? defaultSelected ?? month ?? defaultMonth ?? new Date()),
  );

  const [selectedDate, setSelectedDate] = useControllableState<Date | null | undefined>({
    prop: selected,
    defaultProp: defaultSelected ?? undefined,
    onChange: (value) => onSelect?.(value ?? undefined),
  });

  const [viewMonth, setViewMonth] = useControllableState<Date>({
    prop: month ? startOfMonth(month) : undefined,
    defaultProp: startOfMonth(
      month ?? defaultMonth ?? selected ?? defaultSelected ?? today ?? new Date(),
    ),
    onChange: onMonthChange,
  });

  const normalizedMonth = startOfMonth(viewMonth);
  const min = minDate ? startOfDay(minDate) : null;
  const max = maxDate ? startOfDay(maxDate) : null;

  const isDayDisabled = (day: Date): boolean => {
    if (min && day.getTime() < min.getTime()) return true;
    if (max && day.getTime() > max.getTime()) return true;
    return disabled?.(day) ?? false;
  };

  const days = getCalendarDays(normalizedMonth, weekStartsOn);
  const weekdaysShort = getWeekdayLabels(locale, weekStartsOn, "short");
  const weekdaysLong = getWeekdayLabels(locale, weekStartsOn, "long");
  const activeDate = resolveActiveDate(focusedDate, normalizedMonth, selectedDate, today);

  const canGoPrevious = !min || normalizedMonth.getTime() > startOfMonth(min).getTime();
  const canGoNext = !max || normalizedMonth.getTime() < startOfMonth(max).getTime();

  useIsomorphicLayoutEffect(() => {
    if (!shouldFocusDayRef.current) return;
    shouldFocusDayRef.current = false;
    dayRefs.current.get(toDateKey(focusedDate))?.focus();
  }, [focusedDate, normalizedMonth]);

  const focusDay = (next: Date) => {
    shouldFocusDayRef.current = true;
    setFocusedDate(startOfDay(next));
    if (!isSameMonth(next, normalizedMonth)) {
      setViewMonth(startOfMonth(next));
    }
  };

  const moveMonth = (delta: number) => {
    const target = startOfMonth(addMonths(normalizedMonth, delta));
    if (min && target.getTime() < startOfMonth(min).getTime()) return;
    if (max && target.getTime() > startOfMonth(max).getTime()) return;
    setViewMonth(target);
    setFocusedDate(startOfDay(addMonths(activeDate, delta)));
  };

  const selectDay = (day: Date) => {
    if (isDayDisabled(day)) return;
    setFocusedDate(day);
    if (!isSameMonth(day, normalizedMonth)) {
      setViewMonth(startOfMonth(day));
    }
    setSelectedDate(day);
  };

  const handleDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>, day: Date) => {
    let next: Date;
    switch (event.key) {
      case "ArrowLeft":
        next = addDays(day, -1);
        break;
      case "ArrowRight":
        next = addDays(day, 1);
        break;
      case "ArrowUp":
        next = addDays(day, -7);
        break;
      case "ArrowDown":
        next = addDays(day, 7);
        break;
      case "Home":
        next = startOfWeek(day, weekStartsOn);
        break;
      case "End":
        next = addDays(startOfWeek(day, weekStartsOn), 6);
        break;
      case "PageUp":
        next = addMonths(day, event.shiftKey ? -12 : -1);
        break;
      case "PageDown":
        next = addMonths(day, event.shiftKey ? 12 : 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    focusDay(next);
  };

  const weeks = Array.from({ length: 6 }, (_, weekIndex) =>
    days.slice(weekIndex * 7, weekIndex * 7 + 7),
  );

  return (
    <div ref={ref} className={cn("yl-calendar", className)} {...props}>
      <div className="yl-calendar__header">
        <button
          type="button"
          className="yl-calendar__nav"
          onClick={() => moveMonth(-1)}
          disabled={!canGoPrevious}
          aria-label="Previous month"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <h2 id={headingId} className="yl-calendar__heading" aria-live="polite">
          {formatMonthYear(normalizedMonth, locale)}
        </h2>
        <button
          type="button"
          className="yl-calendar__nav"
          onClick={() => moveMonth(1)}
          disabled={!canGoNext}
          aria-label="Next month"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <table className="yl-calendar__grid" role="grid" aria-labelledby={headingId}>
        <thead>
          <tr>
            {weekdaysShort.map((label, index) => (
              <th key={label} scope="col" className="yl-calendar__weekday" abbr={weekdaysLong[index] ?? label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((day, dayIndex) => {
                const isOutside = !isSameMonth(day, normalizedMonth);
                if (isOutside && !showOutsideDays) {
                  return (
                    <td
                      key={`empty-${weekIndex}-${dayIndex}`}
                      className="yl-calendar__cell yl-calendar__cell--empty"
                      aria-hidden="true"
                    />
                  );
                }

                const dayKey = toDateKey(day);
                const dayDisabled = isDayDisabled(day);
                const isSelected = isSameDay(day, selectedDate);
                const isToday = isSameDay(day, today);
                const isTabbable = isSameDay(day, activeDate);

                return (
                  <td
                    key={dayKey}
                    className="yl-calendar__cell"
                    aria-selected={isSelected || undefined}
                  >
                    <button
                      ref={(node) => {
                        if (node) dayRefs.current.set(dayKey, node);
                        else dayRefs.current.delete(dayKey);
                      }}
                      type="button"
                      className="yl-calendar__day"
                      tabIndex={isTabbable ? 0 : -1}
                      aria-label={formatFullDate(day, locale)}
                      aria-pressed={isSelected}
                      aria-current={isToday ? "date" : undefined}
                      aria-disabled={dayDisabled || undefined}
                      data-outside={isOutside ? "" : undefined}
                      data-today={isToday ? "" : undefined}
                      data-selected={isSelected ? "" : undefined}
                      data-disabled={dayDisabled ? "" : undefined}
                      onClick={() => selectDay(day)}
                      onKeyDown={(event) => handleDayKeyDown(event, day)}
                      onFocus={() => {
                        if (!isSameDay(focusedDate, day)) setFocusedDate(startOfDay(day));
                      }}
                    >
                      {day.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {footer ? <div className="yl-calendar__footer">{footer}</div> : null}
    </div>
  );
});
