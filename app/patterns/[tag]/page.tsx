import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DiscoveryPage } from "../../discovery-page";
import {
  examples,
  indexableStacks,
  patternSummaries,
  TAG_DESCRIPTIONS,
  TAG_LABELS,
  type RuleTag,
} from "../../catalog-data";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";

type PatternPageProps = {
  params: Promise<{ tag: string }>;
};

function isRuleTag(value: string): value is RuleTag {
  return value in TAG_LABELS;
}

export function generateStaticParams() {
  return patternSummaries.map((pattern) => ({ tag: pattern.tag }));
}

export async function generateMetadata({ params }: PatternPageProps): Promise<Metadata> {
  const { tag } = await params;

  if (!isRuleTag(tag)) {
    return {};
  }

  const count = examples.filter((example) => example.tags.includes(tag)).length;
  const description = `Browse ${count} fixed AGENTS.md sources containing observable ${TAG_LABELS[tag].toLowerCase()} guidance. Frequency is descriptive, not a quality score.`;

  return {
    title: `${TAG_LABELS[tag]} Rules in AGENTS.md | Agent Rules Gallery`,
    description,
    alternates: {
      canonical: `${SITE_URL}/patterns/${tag}`,
    },
    openGraph: {
      title: `${TAG_LABELS[tag]} Rules in AGENTS.md`,
      description,
      url: `${SITE_URL}/patterns/${tag}`,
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
      title: `${TAG_LABELS[tag]} Rules in AGENTS.md`,
      description,
      images: [`${SITE_URL}/og.png`],
    },
  };
}

export default async function PatternPage({ params }: PatternPageProps) {
  const { tag } = await params;

  if (!isRuleTag(tag)) {
    notFound();
  }

  const sources = examples.filter((example) => example.tags.includes(tag));
  const relatedStacks = indexableStacks
    .map((stack) => ({
      ...stack,
      matchingCount: sources.filter((source) => source.language === stack.language).length,
    }))
    .filter((stack) => stack.matchingCount > 0)
    .sort((left, right) => right.matchingCount - left.matchingCount);

  return (
    <DiscoveryPage
      eyebrow={`PATTERN INDEX / ${TAG_LABELS[tag].toUpperCase()}`}
      title={`${TAG_LABELS[tag]} rules in real AGENTS.md files.`}
      intro={`${TAG_DESCRIPTIONS[tag]} This page indexes ${sources.length} fixed sources containing that observable pattern without claiming it improves agent performance.`}
      sources={sources}
      relatedTitle={`Stacks containing ${TAG_LABELS[tag].toLowerCase()} guidance`}
      relatedLinks={relatedStacks.map((stack) => ({
        href: `/tech-stacks/${stack.slug}`,
        label: stack.language,
        meta: `${stack.matchingCount} matching sources`,
        description: `${stack.count} total indexed ${stack.language} sources.`,
      }))}
    />
  );
}
