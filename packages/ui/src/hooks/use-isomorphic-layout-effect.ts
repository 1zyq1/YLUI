import { useEffect, useLayoutEffect } from "react";

/**
 * `useLayoutEffect` on the client and `useEffect` during SSR, avoiding React's
 * server-side layout effect warning without any conditional hook calls.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
