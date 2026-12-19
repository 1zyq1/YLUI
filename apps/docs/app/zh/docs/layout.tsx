import type { ReactNode } from "react";

import { DocsMobileNav, DocsSidebar } from "@/components/docs-nav";

export default function ZhDocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1">
      <DocsSidebar />
      <div className="min-w-0 flex-1">
        <DocsMobileNav />
        {children}
      </div>
    </div>
  );
}
