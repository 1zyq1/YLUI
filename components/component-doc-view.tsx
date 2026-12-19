import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Badge } from "ylui";

import { ComponentPreview } from "@/components/component-preview";
import { InlineText } from "@/components/inline-text";
import { getDictionary, localizeHref, type Locale } from "@/lib/i18n/config";
import { getAdjacentDocs, type ComponentDoc } from "@/lib/registry";

/** Shared component documentation layout used by both the English and Chinese routes. */
export function ComponentDocView({ doc, locale }: { doc: ComponentDoc; locale: Locale }) {
  const t = getDictionary(locale);
  const cp = t.componentPage;
  const { previous, next } = getAdjacentDocs(doc.meta.slug);
  const Preview = doc.preview;

  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
          <span>{t.categoryNames[doc.meta.category]}</span>
          <span aria-hidden="true">·</span>
          <Badge variant="secondary" size="sm">
            {doc.meta.phase}
          </Badge>
        </div>
        <h1 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
          {doc.meta.name}
        </h1>
        <p className="mt-3 text-[16px] leading-7 text-muted-foreground">{doc.meta.description}</p>
      </header>

      <section className="mt-8">
        <ComponentPreview
          code={doc.code}
          minHeight={doc.previewMinHeight}
          align={doc.previewAlign}
        >
          <Preview />
        </ComponentPreview>
        <p className="mt-3 text-[12px] leading-5 text-muted-foreground">{cp.previewNote}</p>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">{cp.usage}</h2>
        <p className="mt-2 text-[15px] leading-7 text-muted-foreground">
          <InlineText text={doc.usage} />
        </p>
      </section>

      {doc.variants && doc.variants.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">
            {cp.variants}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {doc.variants.map((variant) => (
              <div
                key={variant.name}
                className="rounded-[8px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]"
              >
                <h3 className="font-mono text-[12.5px] font-medium break-words text-foreground">
                  {variant.name}
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">
                  <InlineText text={variant.description} />
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">{cp.api}</h2>
        <p className="mt-2 max-w-3xl text-[14px] leading-6 text-muted-foreground">{cp.apiIntro}</p>

        <div className="mt-5 flex flex-col gap-4">
          {doc.props.map((group, groupIndex) => (
            <div
              key={group.part ?? `${doc.meta.slug}-${groupIndex}`}
              className="overflow-hidden rounded-[10px] border border-border bg-background shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5">
                <code className="font-mono text-[12px] font-medium text-foreground">
                  {group.part ?? doc.meta.name}
                </code>
                <span className="text-[11px] text-muted-foreground">
                  {cp.props(group.props.length)}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-border">
                      {[cp.prop, cp.type, cp.default, cp.description].map((heading, index) => (
                        <th
                          key={heading}
                          scope="col"
                          className={`px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase ${
                            index === 0 ? "w-[21%]" : index === 1 ? "w-[29%]" : index === 2 ? "w-[13%]" : ""
                          }`}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {group.props.map((prop) => (
                      <tr key={prop.name} className="border-b border-border last:border-b-0">
                        <td className="px-4 py-3 align-top">
                          <code className="font-mono text-[12px] font-medium break-words text-foreground">
                            {prop.name}
                            {prop.required ? (
                              <span
                                className="text-[var(--yl-destructive)]"
                                aria-label={t.common.required}
                              >
                                {" "}
                                *
                              </span>
                            ) : null}
                          </code>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <code className="font-mono text-[12px] leading-5 break-words text-muted-foreground">
                            {prop.type}
                          </code>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <code className="font-mono text-[12px] leading-5 break-words text-muted-foreground">
                            {prop.default ?? "—"}
                          </code>
                        </td>
                        <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">
                          <InlineText text={prop.description} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-foreground">
          {cp.accessibility}
        </h2>
        <ul className="mt-4 grid gap-2.5">
          {doc.accessibility.map((item) => (
            <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-muted-foreground">
              <Check
                className="mt-1 size-3.5 shrink-0 text-[var(--yl-success)]"
                aria-hidden="true"
              />
              <span>
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <nav
        aria-label={cp.componentNav}
        className="mt-14 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={localizeHref(locale, `/docs/components/${previous.meta.slug}`)}
            className="group flex flex-col gap-1 rounded-[10px] border border-border bg-surface p-4 outline-none transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {cp.previous}
            </span>
            <span className="text-[14px] font-medium text-foreground">{previous.meta.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={localizeHref(locale, `/docs/components/${next.meta.slug}`)}
            className="group flex flex-col gap-1 rounded-[10px] border border-border bg-surface p-4 text-right outline-none transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] sm:items-end"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
              {cp.next}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-medium text-foreground">{next.meta.name}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
