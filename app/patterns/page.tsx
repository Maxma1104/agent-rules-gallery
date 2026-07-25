import type { Metadata } from "next";
import { DirectoryIndex } from "../discovery-page";
import { examples, patternSummaries } from "../catalog-data";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";

export const metadata: Metadata = {
  title: "AGENTS.md Rule Patterns | Agent Rules Gallery",
  description:
    "Compare testing, scope, safety, verification, Git workflow, generated-file, style, and documentation patterns across 100 fixed AGENTS.md sources.",
  alternates: {
    canonical: `${SITE_URL}/patterns`,
  },
};

export default function PatternsIndexPage() {
  return (
    <DirectoryIndex
      eyebrow="PATTERN DIRECTORY"
      title="Compare observable AGENTS.md rule patterns."
      intro="These categories describe what appears in 100 fixed source files. Frequency is an observation, not proof that a rule improves an agent."
      links={patternSummaries.map((pattern) => ({
        href: `/patterns/${pattern.tag}`,
        label: pattern.label,
        meta: `${pattern.count}/${examples.length} sources`,
        description: pattern.description,
      }))}
    />
  );
}
