import type { MDXComponents } from "mdx/types";

/**
 * MDX elements inherit the same typography as the rest of the documentation.
 * Most styling lives in the `.docs-prose` rules in `app/globals.css`.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}
