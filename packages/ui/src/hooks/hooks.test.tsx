import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useControllableState } from "./use-controllable-state.js";
import { useCopyToClipboard } from "./use-copy-to-clipboard.js";
import { useMediaQuery } from "./use-media-query.js";
import { installMatchMedia } from "../test/utils.js";

let controller: ReturnType<typeof installMatchMedia> | null = null;

afterEach(() => {
  controller?.restore();
  controller = null;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("useControllableState", () => {
  it("manages uncontrolled state with values and updater functions", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState<number>({ defaultProp: 1, onChange }),
    );
    expect(result.current[0]).toBe(1);
    act(() => result.current[1](2));
    expect(result.current[0]).toBe(2);
    expect(onChange).toHaveBeenLastCalledWith(2);
    act(() => result.current[1]((previous) => previous + 3));
    expect(result.current[0]).toBe(5);
    expect(onChange).toHaveBeenLastCalledWith(5);
    act(() => result.current[1](5));
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("defers to the controlled prop and reports requested changes", () => {
    const onChange = vi.fn();
    const { result, rerender } = renderHook(
      ({ value }) => useControllableState<string>({ prop: value, defaultProp: "a", onChange }),
      { initialProps: { value: "a" } },
    );
    act(() => result.current[1]("b"));
    expect(result.current[0]).toBe("a");
    expect(onChange).toHaveBeenLastCalledWith("b");
    // The parent did not accept the change, so requesting it again still reports it.
    act(() => result.current[1]("b"));
    expect(onChange).toHaveBeenCalledTimes(2);

    rerender({ value: "b" });
    expect(result.current[0]).toBe("b");
    act(() => result.current[1]((previous) => `${previous}-c`));
    expect(onChange).toHaveBeenLastCalledWith("b-c");
  });

  it("ignores updates to the same value", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState<string>({ defaultProp: "same", onChange }),
    );
    act(() => result.current[1]("same"));
    expect(onChange).not.toHaveBeenCalled();
    expect(result.current[0]).toBe("same");
  });
});

describe("useMediaQuery", () => {
  it("returns the current match and updates on change", () => {
    controller = installMatchMedia(true);
    const { result, unmount } = renderHook(() =>
      useMediaQuery("(prefers-color-scheme: dark)"),
    );
    expect(result.current).toBe(true);
    act(() => controller?.setDark(false));
    expect(result.current).toBe(false);
    act(() => controller?.setDark(true));
    expect(result.current).toBe(true);
    unmount();
  });

  it("returns false for unmatched queries", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 9999px)"));
    expect(result.current).toBe(false);
  });
});

describe("useCopyToClipboard", () => {
  it("copies text, sets copied briefly and calls onCopy", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    const onCopy = vi.fn();
    const { result } = renderHook(() => useCopyToClipboard({ timeout: 1000, onCopy }));
    expect(result.current.copied).toBe(false);

    let succeeded: boolean | undefined;
    await act(async () => {
      succeeded = await result.current.copy("npm install ylui");
    });
    expect(succeeded).toBe(true);
    expect(writeText).toHaveBeenCalledWith("npm install ylui");
    expect(result.current.copied).toBe(true);
    expect(result.current.error).toBeNull();
    expect(onCopy).toHaveBeenCalledWith("npm install ylui");

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.copied).toBe(false);
  });

  it("reports errors and calls onError when copying fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    const execCommand = vi.fn().mockReturnValue(false);
    Object.defineProperty(document, "execCommand", {
      value: execCommand,
      configurable: true,
    });
    const onError = vi.fn();
    const { result } = renderHook(() => useCopyToClipboard({ onError }));

    let succeeded: boolean | undefined;
    await act(async () => {
      succeeded = await result.current.copy("text");
    });
    expect(succeeded).toBe(false);
    expect(result.current.copied).toBe(false);
    expect(result.current.error?.message).toMatch(/Clipboard copy/);
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("falls back to execCommand when the Clipboard API fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("not allowed"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      value: execCommand,
      configurable: true,
    });
    const { result } = renderHook(() => useCopyToClipboard());
    let succeeded: boolean | undefined;
    await act(async () => {
      succeeded = await result.current.copy("fallback");
    });
    expect(succeeded).toBe(true);
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(result.current.copied).toBe(true);
    act(() => result.current.reset());
    expect(result.current.copied).toBe(false);
  });

  it("cleans up its timeout on unmount", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    const { result, unmount } = renderHook(() => useCopyToClipboard());
    await act(async () => {
      await result.current.copy("cleanup");
    });
    expect(result.current.copied).toBe(true);
    unmount();
    expect(() => vi.advanceTimersByTime(3000)).not.toThrow();
  });
});
