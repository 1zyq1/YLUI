/** Local-time date helpers used by Calendar and DatePicker. No external date library. */

export type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const DEFAULT_LOCALE = "en-US";
export const DEFAULT_WEEK_STARTS_ON: WeekStartsOn = 1;

const REFERENCE_SUNDAY = new Date(2023, 0, 1);

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isSameDay(a: Date | null | undefined, b: Date | null | undefined): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isSameMonth(a: Date | null | undefined, b: Date | null | undefined): boolean {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

/** Add calendar days in local time (DST-safe). */
export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

/** Add months, clamping the day to the last day of the target month. */
export function addMonths(date: Date, amount: number): Date {
  const targetFirst = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const day = Math.min(date.getDate(), daysInMonth(targetFirst.getFullYear(), targetFirst.getMonth()));
  return new Date(targetFirst.getFullYear(), targetFirst.getMonth(), day);
}

export function startOfWeek(date: Date, weekStartsOn: WeekStartsOn = DEFAULT_WEEK_STARTS_ON): Date {
  const day = startOfDay(date).getDay();
  const offset = (day - weekStartsOn + 7) % 7;
  return addDays(startOfDay(date), -offset);
}

/** Six weeks of day cells covering the given month. */
export function getCalendarDays(
  month: Date,
  weekStartsOn: WeekStartsOn = DEFAULT_WEEK_STARTS_ON,
): Date[] {
  const start = startOfWeek(startOfMonth(month), weekStartsOn);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

/** Local `YYYY-MM-DD` key, useful for ids and data attributes. */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createFormatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  try {
    return new Intl.DateTimeFormat(locale, options);
  } catch {
    return new Intl.DateTimeFormat(DEFAULT_LOCALE, options);
  }
}

export function formatMonthYear(date: Date, locale: string = DEFAULT_LOCALE): string {
  return createFormatter(locale, { month: "long", year: "numeric" }).format(date);
}

export function formatDate(
  date: Date,
  locale: string = DEFAULT_LOCALE,
  options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" },
): string {
  return createFormatter(locale, options).format(date);
}

export function formatFullDate(date: Date, locale: string = DEFAULT_LOCALE): string {
  return createFormatter(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/** Weekday labels ordered from `weekStartsOn`. */
export function getWeekdayLabels(
  locale: string = DEFAULT_LOCALE,
  weekStartsOn: WeekStartsOn = DEFAULT_WEEK_STARTS_ON,
  width: "short" | "long" = "short",
): string[] {
  const formatter = createFormatter(locale, { weekday: width });
  return Array.from({ length: 7 }, (_, index) =>
    formatter.format(addDays(REFERENCE_SUNDAY, (weekStartsOn + index) % 7)),
  );
}
