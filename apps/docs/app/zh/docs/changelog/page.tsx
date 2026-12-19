import type { Metadata } from "next";

import ChangelogContent from "@/content/changelog.zh.mdx";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "更新日志",
  description: "YLUI 的版本发布说明与更新历史。",
  alternates: { languages: { en: "/docs/changelog", "zh-CN": "/zh/docs/changelog" } },
};

export default function ZhChangelogPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="项目"
        title="更新日志"
        description="了解 YLUI 各版本新增的组件、改进与修复。完整版本历史由仓库中的 changesets 维护。"
      />
      <div className="docs-prose mt-8">
        <ChangelogContent />
      </div>
    </DocArticle>
  );
}
