import type { PropDefinition, VariantDefinition } from "../types";

export interface LocalizedDocContent {
  usage: string;
  variants?: VariantDefinition[];
  props: { part?: string; props: PropDefinition[] }[];
  accessibility: string[];
}

/** Compact prop helper for translated API tables. */
export function p(
  name: string,
  type: string,
  description: string,
  defaultValue?: string,
  required = false,
): PropDefinition {
  return {
    name,
    type,
    description,
    ...(defaultValue !== undefined ? { default: defaultValue } : {}),
    ...(required ? { required: true } : {}),
  };
}

export function v(name: string, description: string): VariantDefinition {
  return { name, description };
}

export function group(part: string, props: PropDefinition[]): { part: string; props: PropDefinition[] } {
  return { part, props };
}
