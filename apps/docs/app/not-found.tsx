import Link from "next/link";
import { Button } from "ylui";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
        404
      </p>
      <h1 className="mt-3 text-[34px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
        The page may have moved, or the link may be incomplete. Head back to the documentation or
        browse every component.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/docs">Back to documentation</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/docs/components">Browse components</Link>
        </Button>
      </div>
    </div>
  );
}
