import { useCallback, useEffect, useRef, useState } from "react";

export interface UseControllableStateOptions<T> {
  /** Controlled value. Leave `undefined` to use internal state. */
  prop?: T;
  /** Initial value when uncontrolled. */
  defaultProp: T;
  /** Called whenever the value changes (controlled or uncontrolled). */
  onChange?: (value: T) => void;
}

/**
 * Manage a value that can be either controlled (`prop`) or uncontrolled
 * (`defaultProp`). Handles functional updaters and skips redundant updates.
 */
export function useControllableState<T>({
  prop,
  defaultProp,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T | ((previous: T) => T)) => void] {
  const isControlled = prop !== undefined;
  const [uncontrolled, setUncontrolled] = useState<T>(defaultProp);
  const value = isControlled ? prop : uncontrolled;

  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const setValue = useCallback(
    (next: T | ((previous: T) => T)) => {
      const previous = valueRef.current;
      const nextValue = typeof next === "function" ? (next as (prev: T) => T)(previous) : next;
      if (Object.is(nextValue, previous)) return;
      if (!isControlled) {
        // Update the ref eagerly so back-to-back updates in one event work.
        valueRef.current = nextValue;
        setUncontrolled(nextValue);
      }
      onChangeRef.current?.(nextValue);
    },
    [isControlled],
  );

  return [value, setValue];
}
