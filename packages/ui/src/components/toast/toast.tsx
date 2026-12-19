"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Toast as ToastPrimitive } from "radix-ui";
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";

export type ToastVariant = "default" | "success" | "error" | "warning" | "info";

export interface ToastActionOptions {
  /** Button label, for example `"Undo"` or `"View details"`. */
  label: string;
  /** Called when the action is activated. The toast closes afterwards. */
  onClick?: () => void;
  /** Screen-reader description of the action. Defaults to `label`. */
  altText?: string;
}

export interface ToastOptions {
  /** Short, scannable title. */
  title: string;
  /** Optional supporting sentence. */
  description?: string;
  /** Visual tone and icon. Defaults to `"default"` (no icon). */
  variant?: ToastVariant;
  /** Auto-dismiss delay in milliseconds. Defaults to the provider's `duration`. */
  duration?: number;
  /** Optional single action button. */
  action?: ToastActionOptions;
}

export interface ToastContextValue {
  /** Show a toast. Returns its generated id, which can be passed to `dismiss`. */
  toast: (options: ToastOptions) => string;
  /** Close one toast by id, or all toasts when called without an argument. */
  dismiss: (id?: string) => void;
}

export interface ToastProviderProps {
  children: ReactNode;
  /** Default auto-dismiss delay in milliseconds. Defaults to 5000. */
  duration?: number;
  /** Maximum number of toasts visible at once. Oldest are dropped first. */
  maxToasts?: number;
  /** Direction used to swipe a toast away. Defaults to `"right"`. */
  swipeDirection?: "right" | "left" | "up" | "down";
  /** Accessible label for the built-in close button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Accessible label for the viewport list. Defaults to `"Notifications"`. */
  viewportLabel?: string;
}

interface ToastRecord extends Required<Pick<ToastOptions, "title" | "variant">> {
  id: string;
  description?: string;
  duration?: number;
  action?: ToastActionOptions;
  open: boolean;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

/** How long exit animations are allowed to finish before removing the node. */
const REMOVE_DELAY_MS = 220;

const variantIcons: Partial<Record<ToastVariant, LucideIcon>> = {
  success: CircleCheck,
  error: CircleAlert,
  warning: TriangleAlert,
  info: Info,
};

/**
 * Hosts the toast viewport and provides the `useToast()` hook. Place it once
 * near the root of your app. Toasts are announced by screen readers, pause on
 * hover/focus, support swipe dismissal and can include one action.
 */
export function ToastProvider({
  children,
  duration = 5000,
  maxToasts = 4,
  swipeDirection = "right",
  closeLabel = "Close",
  viewportLabel = "Notifications",
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const toastsRef = useRef<ToastRecord[]>([]);
  const idCounterRef = useRef(0);
  const removalTimersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const commit = useCallback((next: ToastRecord[]) => {
    toastsRef.current = next;
    setToasts(next);
  }, []);

  const scheduleRemoval = useCallback(
    (id: string) => {
      if (removalTimersRef.current.has(id)) return;
      const timer = setTimeout(() => {
        removalTimersRef.current.delete(id);
        commit(toastsRef.current.filter((item) => item.id !== id));
      }, REMOVE_DELAY_MS);
      removalTimersRef.current.set(id, timer);
    },
    [commit],
  );

  const dismiss = useCallback(
    (id?: string) => {
      const matching = toastsRef.current.filter(
        (item) => item.open && (id === undefined || item.id === id),
      );
      if (matching.length === 0) return;
      const closingIds = new Set(matching.map((item) => item.id));
      commit(toastsRef.current.map((item) => (closingIds.has(item.id) ? { ...item, open: false } : item)));
      for (const closingId of closingIds) scheduleRemoval(closingId);
    },
    [commit, scheduleRemoval],
  );

  const toast = useCallback(
    (options: ToastOptions): string => {
      idCounterRef.current += 1;
      const id = `yl-toast-${idCounterRef.current}`;
      const record: ToastRecord = {
        id,
        title: options.title,
        description: options.description,
        variant: options.variant ?? "default",
        duration: options.duration,
        action: options.action,
        open: true,
      };
      const next = [...toastsRef.current, record];
      const dropped = next.length > maxToasts ? next.slice(0, next.length - maxToasts) : [];
      for (const item of dropped) {
        const timer = removalTimersRef.current.get(item.id);
        if (timer) {
          clearTimeout(timer);
          removalTimersRef.current.delete(item.id);
        }
      }
      commit(next.slice(-maxToasts));
      return id;
    },
    [commit, maxToasts],
  );

  useEffect(() => {
    const timers = removalTimersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const contextValue = useMemo<ToastContextValue>(() => ({ toast, dismiss }), [dismiss, toast]);

  return (
    <ToastContext.Provider value={contextValue}>
      <ToastPrimitive.Provider swipeDirection={swipeDirection}>
        {children}
        {toasts.map((item) => {
          const Icon = variantIcons[item.variant];
          return (
            <ToastPrimitive.Root
              key={item.id}
              open={item.open}
              onOpenChange={(open) => {
                if (!open) dismiss(item.id);
              }}
              duration={item.duration ?? duration}
              className="yl-toast"
              data-variant={item.variant}
            >
              <div className="yl-toast__main">
                {Icon ? (
                  <span className="yl-toast__icon" aria-hidden="true">
                    <Icon />
                  </span>
                ) : null}
                <div className="yl-toast__text">
                  <ToastPrimitive.Title className="yl-toast__title">
                    {item.title}
                  </ToastPrimitive.Title>
                  {item.description ? (
                    <ToastPrimitive.Description className="yl-toast__description">
                      {item.description}
                    </ToastPrimitive.Description>
                  ) : null}
                </div>
                <ToastPrimitive.Close className="yl-toast__close" aria-label={closeLabel}>
                  <X aria-hidden="true" />
                </ToastPrimitive.Close>
              </div>
              {item.action ? (
                <div className="yl-toast__footer">
                  <ToastPrimitive.Action
                    altText={item.action.altText ?? item.action.label}
                    className="yl-toast__action"
                    onClick={() => {
                      item.action?.onClick?.();
                      dismiss(item.id);
                    }}
                  >
                    {item.action.label}
                  </ToastPrimitive.Action>
                </div>
              ) : null}
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport className="yl-toast__viewport" label={viewportLabel} />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/** Access `toast()` and `dismiss()` from the nearest `<ToastProvider>`. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a <ToastProvider>.");
  }
  return context;
}
