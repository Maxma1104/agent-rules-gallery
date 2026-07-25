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

export const examples = sourceData as AgentExample[];

const languageCounts = examples.reduce<Record<string, number>>((counts, example) => {
  counts[example.language] = (counts[example.language] ?? 0) + 1;
  return counts;
}, {});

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
