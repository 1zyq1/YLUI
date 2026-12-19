"use client";

import { createContext, useContext, type ReactNode } from "react";

const PortalContainerContext = createContext<HTMLElement | null>(null);

export interface PortalContainerProviderProps {
  /** Element that receives portals rendered by YLUI overlay components. */
  container: HTMLElement | null;
  children: ReactNode;
}

/**
 * Optional provider that redirects YLUI portals (dialogs, popovers, menus,
 * tooltips, toasts) into a specific DOM element. Useful for scoped previews,
 * embedded widgets and Shadow DOM boundaries.
 */
export function PortalContainerProvider({ container, children }: PortalContainerProviderProps) {
  return (
    <PortalContainerContext.Provider value={container}>{children}</PortalContainerContext.Provider>
  );
}

/** Returns the nearest PortalContainerProvider container, or `null`. */
export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext);
}
