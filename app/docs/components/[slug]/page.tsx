import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ComponentDocView } from "@/components/component-doc-view";
import { componentMeta } from "@/lib/component-meta";
import { getComponentDoc } from "@/lib/registry";

interface ComponentPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return componentMeta.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  if (!doc) return {};
  return {
    title: doc.meta.name,
    description: doc.meta.description,
    openGraph: {
      title: `${doc.meta.name} · YLUI`,
      description: doc.meta.description,
    },
  };
}

export default async function ComponentPage({ params }: ComponentPageProps) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  if (!doc) notFound();
  return <ComponentDocView doc={doc} locale="en" />;
}
