import type { ComponentType } from "react";

import { getComponentMeta, type ComponentMeta } from "../component-meta";

export interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  description: string;
  required?: boolean;
}

export interface VariantDefinition {
  name: string;
  description: string;
}

export interface ComponentDoc {
  meta: ComponentMeta;
  /** Live demo rendered inside the scoped preview stage. */
  preview: ComponentType;
  /** Complete, copyable example source shown in the Code tab. */
  code: string;
  /** Short guidance shown above the live preview. */
  usage: string;
  /** Variants, sizes or visual options. */
  variants?: VariantDefinition[];
  /** Props grouped by the part they belong to. */
  props: {
    part?: string;
    props: PropDefinition[];
  }[];
  /** Accessibility guarantees and authoring guidance. */
  accessibility: string[];
  /** Minimum preview stage height in pixels. */
  previewMinHeight?: number;
  /** Use `start` for menus that open downward from their trigger. */
  previewAlign?: "center" | "start";
}

export type ComponentDocInput = Omit<ComponentDoc, "meta">;

/** Attach metadata to a documentation entry. */
export function doc(slug: string, input: ComponentDocInput): ComponentDoc {
  const meta = getComponentMeta(slug);
  if (!meta) throw new Error(`Unknown component slug: ${slug}`);
  return { meta, ...input };
}
