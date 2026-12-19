import type { ReactNode } from "react";

export function DocHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-[34px] leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 text-[16px] leading-7 text-muted-foreground">{description}</p>
      ) : null}
    </header>
  );
}

export function DocArticle({
  children,
  className = "",
  width = "3xl",
}: {
  children: ReactNode;
  className?: string;
  /** Content width: `3xl` (768px) for guides, `5xl` (1024px) for wide playgrounds. */
  width?: "3xl" | "5xl";
}) {
  const widthClass = width === "5xl" ? "max-w-5xl" : "max-w-3xl";
  return (
    <article
      className={`mx-auto w-full ${widthClass} px-5 py-10 sm:px-8 lg:px-12 lg:py-14 ${className}`}
    >
      {children}
    </article>
  );
}
