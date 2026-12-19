"use client";

import { useState } from "react";
import { Pagination } from "ylui";

export function PaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-4">
      <Pagination page={page} totalPages={12} onPageChange={setPage} />
      <p className="text-[12px] text-muted-foreground">
        Showing page <span className="font-medium text-foreground tabular-nums">{page}</span> of 12
        · 240 results
      </p>
    </div>
  );
}
