import type { Metadata } from "next";
import { DirectoryIndex } from "../discovery-page";
import { indexableStacks } from "../catalog-data";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";

export const metadata: Metadata = {
  title: "AGENTS.md Examples by Technology Stack | Agent Rules Gallery",
  description:
    "Browse source-backed AGENTS.md examples grouped by technology stack, including TypeScript, Python, Go, Rust, Kotlin, and more.",
  alternates: {
    canonical: `${SITE_URL}/tech-stacks`,
  },
};

export default function StacksIndexPage() {
  return (
    <DirectoryIndex
      eyebrow="STACK DIRECTORY"
      title="AGENTS.md examples by technology stack."
      intro="Explore stacks with at least two verified sources. Smaller stacks remain searchable in the complete index until the evidence base grows."
      links={indexableStacks.map((stack) => ({
        href: `/tech-stacks/${stack.slug}`,
        label: stack.language,
        meta: `${stack.count} sources`,
        description: `Fixed AGENTS.md examples from ${stack.language} repositories.`,
      }))}
    />
  );
}
