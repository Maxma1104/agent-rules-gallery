import sourceData from "../data/sources.json";

export type RuleTag =
  | "tests"
  | "scope"
  | "safety"
  | "style"
  | "verify"
  | "git"
  | "generated"
  | "docs";

export type AgentExample = {
  id: string;
  repo: string;
  organization: string;
  description: string;
  stars: number;
  language: string;
  license: string;
  lines: number;
  tags: RuleTag[];
  sourceUrl: string;
  commit: string;
  note: string;
  sourceHash: string;
  observedHeadHash: string | null;
  featured?: boolean;
};

export const TAG_LABELS: Record<RuleTag, string> = {
  tests: "Testing",
  scope: "Scope",
  safety: "Safety",
  style: "Code style",
  verify: "Verification",
  git: "Git workflow",
  generated: "Generated files",
  docs: "Documentation",
};

export const TAG_DESCRIPTIONS: Record<RuleTag, string> = {
  tests: "Exact test commands, useful test scope, and expectations for changed behavior.",
  scope: "Directory boundaries, project maps, and rules for nested instruction files.",
  safety: "Hard boundaries for destructive, sensitive, or irreversible work.",
  style: "Formatter ownership and repository-specific code conventions.",
  verify: "The evidence required before an agent can call work complete.",
  git: "Commit, branch, pull-request, and worktree expectations.",
  generated: "Generated or vendored files and the commands that own them.",
  docs: "Pointers to architecture, contribution, and operational context.",
};

export const examples = sourceData as AgentExample[];

const languageCounts = examples.reduce<Record<string, number>>((counts, example) => {
  counts[example.language] = (counts[example.language] ?? 0) + 1;
  return counts;
}, {});

export function stackToSlug(language: string) {
  return language
    .toLowerCase()
    .replace(/\+\+/g, "-plus-plus")
    .replace(/#/g, "-sharp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const indexableStacks = Object.entries(languageCounts)
  .filter(([, count]) => count >= 2)
  .sort(([leftLanguage, leftCount], [rightLanguage, rightCount]) => {
    return rightCount - leftCount || leftLanguage.localeCompare(rightLanguage);
  })
  .map(([language, count]) => ({
    language,
    count,
    slug: stackToSlug(language),
  }));

export const patternSummaries = (Object.keys(TAG_LABELS) as RuleTag[])
  .map((tag) => ({
    tag,
    label: TAG_LABELS[tag],
    description: TAG_DESCRIPTIONS[tag],
    count: examples.filter((example) => example.tags.includes(tag)).length,
  }))
  .sort((left, right) => right.count - left.count);

export const languageOrder = [
  "All",
  ...Object.entries(languageCounts)
    .sort(([leftLanguage, leftCount], [rightLanguage, rightCount]) => {
      return rightCount - leftCount || leftLanguage.localeCompare(rightLanguage);
    })
    .map(([language]) => language)
    .slice(0, 10),
] as const;

export const snapshotDate = "2026-07-25";
