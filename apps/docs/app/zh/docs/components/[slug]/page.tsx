import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ComponentDocView } from "@/components/component-doc-view";
import { componentMeta } from "@/lib/component-meta";
import { getLocalizedComponentDoc } from "@/lib/registry";

interface ComponentPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return componentMeta.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLocalizedComponentDoc(slug, "zh");
  if (!doc) return {};
  return {
    title: doc.meta.name,
    description: doc.meta.description,
    alternates: {
      languages: { en: `/docs/components/${slug}`, "zh-CN": `/zh/docs/components/${slug}` },
    },
    openGraph: {
      title: `${doc.meta.name} · YLUI`,
      description: doc.meta.description,
    },
  };
}

export default async function ZhComponentPage({ params }: ComponentPageProps) {
  const { slug } = await params;
  const doc = getLocalizedComponentDoc(slug, "zh");
  if (!doc) notFound();
  return <ComponentDocView doc={doc} locale="zh" />;
}
