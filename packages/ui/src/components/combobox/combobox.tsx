"use client";

import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { Check, ChevronDown, LoaderCircle, X } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { cn } from "../../utils/cn.js";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
} from "../command/command.js";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover.js";

export interface ComboboxOption {
  /** Stable value returned by `onValueChange`. */
  value: string;
  /** Visible label and default search text. */
  label: string;
  /** Optional secondary line shown below the label. */
  description?: string;
  /** Optional leading icon shown in the option list. */
  icon?: ReactNode;
  /** Prevent selecting this option. */
  disabled?: boolean;
  /** Extra search terms that should match this option. */
  keywords?: string[];
}

export interface ComboboxProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Options to display and filter. */
  options: ComboboxOption[];
  /** Controlled selected option value. */
  value?: string | null;
  /** Initial selected option value when uncontrolled. Defaults to `null`. */
  defaultValue?: string | null;
  /** Called with the selected value, or `null` when cleared. */
  onValueChange?: (value: string | null) => void;
  /** Controlled popover state. */
  open?: boolean;
  /** Initial popover state when uncontrolled. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Called when the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Text shown when no option is selected. Defaults to `"Select an option"`. */
  placeholder?: string;
  /** Placeholder for the search input. Defaults to `"Search…"`. */
  searchPlaceholder?: string;
  /** Text shown when no option matches the search. */
  emptyMessage?: string;
  /** Text shown while `loading` is true. */
  loadingMessage?: string;
  /** Accessible name for the popover dialog. */
  dialogLabel?: string;
  /** Disable the trigger and prevent opening. */
  disabled?: boolean;
  /** Show a loading state instead of options. */
  loading?: boolean;
  /** Show a button to clear the selection. */
  clearable?: boolean;
  /** Accessible label for the clear button. Defaults to `"Clear selection"`. */
  clearLabel?: string;
  /** Mark the field as invalid. */
  invalid?: boolean;
  /** Control height. Defaults to `md` (36px). */
  size?: "sm" | "md" | "lg";
  /** Name for a hidden input containing the selected value (useful in forms). */
  name?: string;
  /** Popover alignment relative to the trigger. Defaults to `"start"`. */
  align?: "start" | "center" | "end";
}

/**
 * Predictable, case-insensitive filter for combobox options. Unlike cmdk's
 * fuzzy scorer, non-matching options always return 0 so a search for “svelte”
 * can never leave an unrelated “Next.js” option visible with a tiny score.
 */
function filterComboboxOption(value: string, search: string, keywords?: string[]): number {
  const query = search.trim().toLowerCase();
  if (!query) return 1;

  // Value, label, description and custom keywords are all searchable. Earlier
  // entries receive a slightly higher weight so exact labels rank first.
  const candidates = [value, ...(keywords ?? [])].map((candidate) => candidate.toLowerCase());
  let best = 0;

  candidates.forEach((text, index) => {
    const weight = 1 - Math.min(index, 8) * 0.04;
    if (text === query) {
      best = Math.max(best, weight);
    } else if (text.startsWith(query)) {
      best = Math.max(best, 0.95 * weight);
    } else if (
      text
        .split(/[\s./_-]+/)
        .some((part) => part.length > 0 && part.startsWith(query))
    ) {
      best = Math.max(best, 0.9 * weight);
    } else if (text.includes(query)) {
      best = Math.max(best, 0.8 * weight);
    }
  });

  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const joined = candidates.join(" ");
    if (tokens.every((token) => joined.includes(token))) {
      best = Math.max(best, 0.6);
    }
  }

  return best;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

/**
 * Searchable single-select combobox built from Popover and Command (cmdk).
 * The trigger opens a searchable listbox; arrow keys move the highlight,
 * Enter selects, and Escape closes and returns focus to the trigger.
 */
export const Combobox = forwardRef<HTMLButtonElement, ComboboxProps>(function Combobox(
  {
    className,
    options,
    value,
    defaultValue = null,
    onValueChange,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    placeholder = "Select an option",
    searchPlaceholder = "Search…",
    emptyMessage = "No results found.",
    loadingMessage = "Loading options…",
    dialogLabel = "Choose an option",
    disabled = false,
    loading = false,
    clearable = false,
    clearLabel = "Clear selection",
    invalid = false,
    size = "md",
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
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState("");

  const [selectedValue, setSelectedValue] = useControllableState<string | null | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: (next) => onValueChange?.(next ?? null),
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

  const selectedOption = options.find((option) => option.value === selectedValue);

  const handleOpenChange = (next: boolean) => {
    if (disabled) return;
    setOpen(next);
  };

  const handleSelect = (option: ComboboxOption) => {
    if (option.disabled) return;
    setSelectedValue(option.value);
    setOpen(false);
  };

  const handleClear = () => {
    setSelectedValue(null);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "yl-combobox",
        `yl-combobox--${size}`,
        clearable && "yl-combobox--clearable",
        className,
      )}
      {...props}
    >
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            ref={setTriggerRef}
            id={id}
            type="button"
            className="yl-combobox__trigger"
            disabled={disabled}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy}
            aria-invalid={invalid ? true : ariaInvalid}
            data-placeholder={!selectedOption ? "" : undefined}
            data-state={open ? "open" : "closed"}
          >
            <span className="yl-combobox__value">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown className="yl-combobox__chevron" aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align={align}
          sideOffset={6}
          className="yl-combobox__content"
          aria-label={dialogLabel}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            setSearch("");
            inputRef.current?.focus();
          }}
        >
          <Command
            label={searchPlaceholder}
            filter={filterComboboxOption}
            loop
            className="yl-combobox__command"
          >
            <CommandInput
              ref={inputRef}
              placeholder={searchPlaceholder}
              value={search}
              onValueChange={setSearch}
            />
            <CommandList className="yl-combobox__list">
              {loading ? (
                <CommandLoading className="yl-combobox__status">
                  <LoaderCircle className="yl-combobox__spinner" aria-hidden="true" />
                  {loadingMessage}
                </CommandLoading>
              ) : (
                <>
                  <CommandEmpty>{emptyMessage}</CommandEmpty>
                  {options.map((option) => (
                    <CommandItem
                      key={option.value}
                      value={option.value}
                      keywords={[
                        option.label,
                        option.value,
                        ...(option.description ? [option.description] : []),
                        ...(option.keywords ?? []),
                      ]}
                      disabled={option.disabled}
                      className="yl-combobox__item"
                      onSelect={() => handleSelect(option)}
                    >
                      {option.icon ? (
                        <span className="yl-combobox__option-icon" aria-hidden="true">
                          {option.icon}
                        </span>
                      ) : null}
                      <span className="yl-combobox__option-text">
                        <span className="yl-combobox__option-label">{option.label}</span>
                        {option.description ? (
                          <span className="yl-combobox__option-description">
                            {option.description}
                          </span>
                        ) : null}
                      </span>
                      {selectedValue === option.value ? (
                        <Check className="yl-combobox__check" aria-hidden="true" />
                      ) : null}
                    </CommandItem>
                  ))}
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {clearable && selectedValue !== null && selectedValue !== undefined && !disabled ? (
        <button
          type="button"
          className="yl-combobox__clear"
          onClick={handleClear}
          aria-label={clearLabel}
        >
          <X aria-hidden="true" />
        </button>
      ) : null}

      {name ? <input type="hidden" name={name} value={selectedValue ?? ""} /> : null}
    </div>
  );
});
