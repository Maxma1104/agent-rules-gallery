import type { MetadataRoute } from "next";
import { indexableStacks, patternSummaries, snapshotDate } from "./catalog-data";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";
const lastModified = new Date(`${snapshotDate}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/tech-stacks`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...indexableStacks.map((stack) => ({
      url: `${SITE_URL}/tech-stacks/${stack.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/patterns`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...patternSummaries.map((pattern) => ({
      url: `${SITE_URL}/patterns/${pattern.tag}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
