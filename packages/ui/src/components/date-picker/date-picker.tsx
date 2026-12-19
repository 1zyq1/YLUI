"use client";

import {
  forwardRef,
  useCallback,
  useRef,
  type HTMLAttributes,
  type Ref,
} from "react";
import { Calendar as CalendarIcon, X } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { cn } from "../../utils/cn.js";
import {
  DEFAULT_LOCALE,
  DEFAULT_WEEK_STARTS_ON,
  formatDate,
  startOfMonth,
  toDateKey,
  type WeekStartsOn,
} from "../../utils/date.js";
import { Calendar } from "../calendar/calendar.js";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover.js";

export interface DatePickerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled selected date. */
  value?: Date | null;
  /** Initial selected date when uncontrolled. */
  defaultValue?: Date | null;
  /** Called with the selected date, or `null` when cleared. */
  onChange?: (date: Date | null) => void;
  /** Controlled popover state. */
  open?: boolean;
  /** Initial popover state when uncontrolled. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Called when the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Text shown when no date is selected. Defaults to `"Pick a date"`. */
  placeholder?: string;
  /** Disable the trigger and prevent opening. */
  disabled?: boolean;
  /** Mark the field as invalid. */
  invalid?: boolean;
  /** Control height. Defaults to `md` (36px). */
  size?: "sm" | "md" | "lg";
  /** Show a button to clear the selected date. */
  clearable?: boolean;
  /** Accessible label for the clear button. Defaults to `"Clear date"`. */
  clearLabel?: string;
  /** Earliest selectable day. */
  minDate?: Date;
  /** Latest selectable day. */
  maxDate?: Date;
  /** Return `true` to disable a specific day. */
  disabledDates?: (date: Date) => boolean;
  /** First day of the week. Defaults to `1` (Monday). */
  weekStartsOn?: WeekStartsOn;
  /** BCP 47 locale for the trigger text and calendar labels. */
  locale?: string;
  /** Show days from adjacent months. Defaults to `true`. */
  showOutsideDays?: boolean;
  /** Custom formatter for the trigger text. */
  format?: (date: Date) => string;
  /** Name for a hidden input containing the `YYYY-MM-DD` value (useful in forms). */
  name?: string;
  /** Popover alignment relative to the trigger. Defaults to `"start"`. */
  align?: "start" | "center" | "end";
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

/**
 * Date picker composed from Popover and Calendar. Supports controlled and
 * uncontrolled values, date limits, custom disabled days, locale-aware labels,
 * a clear button and full keyboard navigation.
 */
export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(function DatePicker(
  {
    className,
    value,
    defaultValue = null,
    onChange,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    placeholder = "Pick a date",
    disabled = false,
    invalid = false,
    size = "md",
    clearable = false,
    clearLabel = "Clear date",
    minDate,
    maxDate,
    disabledDates,
    weekStartsOn = DEFAULT_WEEK_STARTS_ON,
    locale = DEFAULT_LOCALE,
    showOutsideDays = true,
    format,
    name,
    align = "start",
    id,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    ...props
  },
  ref,
) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [selectedDate, setSelectedDate] = useControllableState<Date | null | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: (next) => onChange?.(next ?? null),
  });

  const [open, setOpen] = useControllableState<boolean>({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  const handleSelect = (date: Date | undefined) => {
    if (!date) return;
    setSelectedDate(date);
    setOpen(false);
  };

  const handleClear = () => {
    setSelectedDate(null);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const displayValue = selectedDate
    ? format
      ? format(selectedDate)
      : formatDate(selectedDate, locale)
    : placeholder;

  const initialMonth = selectedDate ?? new Date();

  return (
    <div
      className={cn(
        "yl-date-picker",
        `yl-date-picker--${size}`,
        clearable && "yl-date-picker--clearable",
        className,
      )}
      {...props}
    >
      <Popover open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
        <PopoverTrigger asChild>
          <button
            ref={setTriggerRef}
            id={id}
            type="button"
            className="yl-date-picker__trigger"
            disabled={disabled}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy}
            aria-invalid={invalid ? true : ariaInvalid}
            data-placeholder={!selectedDate ? "" : undefined}
            data-state={open ? "open" : "closed"}
          >
            <CalendarIcon className="yl-date-picker__icon" aria-hidden="true" />
            <span className="yl-date-picker__value">{displayValue}</span>
          </button>
        </PopoverTrigger>
        <PopoverContent
          ref={contentRef}
          align={align}
          sideOffset={6}
          className="yl-date-picker__content"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            const firstDay =
              contentRef.current?.querySelector<HTMLButtonElement>(
                '.yl-calendar__day[tabindex="0"]',
              );
            (firstDay ?? contentRef.current)?.focus();
          }}
        >
          <Calendar
            selected={selectedDate ?? undefined}
            defaultMonth={startOfMonth(initialMonth)}
            onSelect={handleSelect}
            minDate={minDate}
            maxDate={maxDate}
            disabled={disabledDates}
            weekStartsOn={weekStartsOn}
            locale={locale}
            showOutsideDays={showOutsideDays}
          />
        </PopoverContent>
      </Popover>

      {clearable && selectedDate && !disabled ? (
        <button
          type="button"
          className="yl-date-picker__clear"
          onClick={handleClear}
          aria-label={clearLabel}
        >
          <X aria-hidden="true" />
        </button>
      ) : null}

      {name ? (
        <input type="hidden" name={name} value={selectedDate ? toDateKey(selectedDate) : ""} />
      ) : null}
    </div>
  );
});

