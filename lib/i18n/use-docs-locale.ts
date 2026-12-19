"use client";

import { usePathname } from "next/navigation";

import { localeFromPathname, type Locale } from "./config";

/** Current documentation locale derived from the `/zh` route prefix. */
export function useDocsLocale(): Locale {
  return localeFromPathname(usePathname());
}
