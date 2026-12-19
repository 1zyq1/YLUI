import { componentMeta } from "../component-meta";
import { getComponentDescriptionZh } from "../i18n/component-meta-zh";
import type { Locale } from "../i18n/config";
import { zhDocs } from "./zh";
import { p0Docs } from "./p0";
import { p1Docs } from "./p1";
import { p2Docs } from "./p2";
import type { ComponentDoc } from "./types";

export const componentDocs: ComponentDoc[] = [...p0Docs, ...p1Docs, ...p2Docs];

const docsBySlug = new Map(componentDocs.map((item) => [item.meta.slug, item]));

// Fail fast during development and builds if metadata and docs drift apart.
for (const meta of componentMeta) {
  if (!docsBySlug.has(meta.slug)) {
    throw new Error(`Missing documentation entry for component: ${meta.slug}`);
  }
  if (!zhDocs[meta.slug]) {
    throw new Error(`Missing Chinese documentation entry for component: ${meta.slug}`);
  }
}

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return docsBySlug.get(slug);
}

/** Component documentation localized for the given locale. */
export function getLocalizedComponentDoc(
  slug: string,
  locale: Locale,
): ComponentDoc | undefined {
  const base = docsBySlug.get(slug);
  if (!base) return undefined;
  if (locale === "en") return base;
  const zh = zhDocs[slug];
  if (!zh) return base;
  return {
    ...base,
    meta: {
      ...base.meta,
      description: getComponentDescriptionZh(slug) || base.meta.description,
    },
    usage: zh.usage,
    variants: zh.variants ?? base.variants,
    props: zh.props,
    accessibility: zh.accessibility,
  };
}

export function getAdjacentDocs(slug: string): {
  previous: ComponentDoc | undefined;
  next: ComponentDoc | undefined;
} {
  const index = componentMeta.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  const previousMeta = index > 0 ? componentMeta[index - 1] : undefined;
  const nextMeta = index < componentMeta.length - 1 ? componentMeta[index + 1] : undefined;
  return {
    previous: previousMeta ? docsBySlug.get(previousMeta.slug) : undefined,
    next: nextMeta ? docsBySlug.get(nextMeta.slug) : undefined,
  };
}

export type { ComponentDoc, PropDefinition, VariantDefinition } from "./types";
