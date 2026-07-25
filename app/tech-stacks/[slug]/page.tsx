import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DiscoveryPage } from "../../discovery-page";
import {
  examples,
  indexableStacks,
  patternSummaries,
  TAG_DESCRIPTIONS,
} from "../../catalog-data";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";

type StackPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return indexableStacks.map((stack) => ({ slug: stack.slug }));
}

export async function generateMetadata({ params }: StackPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stack = indexableStacks.find((item) => item.slug === slug);

  if (!stack) {
    return {};
  }

  const description = `Browse ${stack.count} source-backed AGENTS.md examples from ${stack.language} repositories, pinned to fixed Git commits and tagged by observable patterns.`;

  return {
    title: `${stack.language} AGENTS.md Examples | Agent Rules Gallery`,
    description,
    alternates: {
      canonical: `${SITE_URL}/tech-stacks/${stack.slug}`,
    },
    openGraph: {
      title: `${stack.language} AGENTS.md Examples`,
      description,
      url: `${SITE_URL}/tech-stacks/${stack.slug}`,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/og.png`,
          width: 1731,
          height: 909,
          alt: "Agent Rules Gallery — 100 verified AGENTS.md sources",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${stack.language} AGENTS.md Examples`,
      description,
      images: [`${SITE_URL}/og.png`],
    },
  };
}

export default async function StackPage({ params }: StackPageProps) {
  const { slug } = await params;
  const stack = indexableStacks.find((item) => item.slug === slug);

  if (!stack) {
    notFound();
  }

  const sources = examples.filter((example) => example.language === stack.language);
  const relatedPatterns = patternSummaries
    .map((pattern) => ({
      ...pattern,
      count: sources.filter((source) => source.tags.includes(pattern.tag)).length,
    }))
    .filter((pattern) => pattern.count > 0)
    .sort((left, right) => right.count - left.count);

  return (
    <DiscoveryPage
      eyebrow={`STACK INDEX / ${stack.language.toUpperCase()}`}
      title={`Real AGENTS.md examples for ${stack.language} repositories.`}
      intro={`${sources.length} fixed source files show how ${stack.language} projects describe testing, scope, safety, verification, and repository workflow. Read each original file before adapting a rule.`}
      sources={sources}
      relatedTitle={`Patterns observed in ${stack.language} sources`}
      relatedLinks={relatedPatterns.map((pattern) => ({
        href: `/patterns/${pattern.tag}`,
        label: pattern.label,
        meta: `${pattern.count}/${sources.length} sources`,
        description: TAG_DESCRIPTIONS[pattern.tag],
      }))}
    />
  );
}
