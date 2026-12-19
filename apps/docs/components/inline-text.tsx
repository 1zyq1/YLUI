import { Fragment } from "react";

/**
 * Render inline code spans delimited by backticks in documentation copy.
 * Example: "Use `checked` for controlled state." → Use <code>checked</code> ...
 */
export function InlineText({ text }: { text: string }) {
  const segments = text.split("`");
  return (
    <>
      {segments.map((segment, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="rounded-[4px] border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-foreground"
          >
            {segment}
          </code>
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </>
  );
}
