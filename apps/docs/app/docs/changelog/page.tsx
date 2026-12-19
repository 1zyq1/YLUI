import type { Metadata } from "next";

import ChangelogContent from "@/content/changelog.mdx";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release notes and version history for YLUI.",
};

export default function ChangelogPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="Project"
        title="Changelog"
        description="New components, improvements and fixes across YLUI releases. The source of truth for version history lives in the repository's changesets."
      />
      <div className="docs-prose mt-8">
        <ChangelogContent />
      </div>
    </DocArticle>
  );
}
