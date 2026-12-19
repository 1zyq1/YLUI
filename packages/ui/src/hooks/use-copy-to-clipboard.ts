import { useCallback, useEffect, useRef, useState } from "react";

export interface UseCopyToClipboardOptions {
  /** How long `copied` stays `true`, in milliseconds. Defaults to 2000. */
  timeout?: number;
  onCopy?: (text: string) => void;
  onError?: (error: Error) => void;
}

export interface UseCopyToClipboardReturn {
  /** `true` briefly after a successful copy. */
  copied: boolean;
  /** The most recent copy error, if any. */
  error: Error | null;
  /** Copy text to the clipboard. Resolves to `true` on success. */
  copy: (text: string) => Promise<boolean>;
  /** Clear `copied` and `error` immediately. */
  reset: () => void;
}

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  let succeeded = false;
  try {
    succeeded = document.execCommand("copy");
  } catch {
    succeeded = false;
  }
  textarea.remove();
  return succeeded;
}

/**
 * Copy text to the clipboard with a temporary `copied` flag. Uses the async
 * Clipboard API when available and falls back to `execCommand("copy")`.
 */
export function useCopyToClipboard(
  options: UseCopyToClipboardOptions = {},
): UseCopyToClipboardReturn {
  const { timeout = 2000, onCopy, onError } = options;
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setCopied(false);
    setError(null);
  }, [clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      clearTimer();
      try {
        let succeeded = false;
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
          try {
            await navigator.clipboard.writeText(text);
            succeeded = true;
          } catch {
            succeeded = fallbackCopy(text);
          }
        } else if (typeof document !== "undefined") {
          succeeded = fallbackCopy(text);
        }

        if (!succeeded) throw new Error("Clipboard copy is not available in this environment.");

        setCopied(true);
        setError(null);
        onCopy?.(text);
        timeoutRef.current = setTimeout(() => {
          setCopied(false);
          timeoutRef.current = null;
        }, timeout);
        return true;
      } catch (cause) {
        const nextError =
          cause instanceof Error ? cause : new Error("Unable to copy to the clipboard.");
        setCopied(false);
        setError(nextError);
        onError?.(nextError);
        return false;
      }
    },
    [clearTimer, onCopy, onError, timeout],
  );

  return { copied, error, copy, reset };
}
