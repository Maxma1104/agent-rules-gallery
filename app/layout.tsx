import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const SITE_URL = "https://agent-rules-gallery.hijo-luna-2050.chatgpt.site";
const REPOSITORY_URL = "https://github.com/Maxma1104/agent-rules-gallery";
const DESCRIPTION =
  "Browse 100 real-world AGENTS.md examples for AI coding agents. Search by stack, compare testing and safety patterns, and generate a source-backed template.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const metadataBase = new URL(host ? `${protocol}://${host}` : "http://localhost:3000");
  const image = new URL("/og.png", metadataBase).toString();

  return {
    title: "100 Real-World AGENTS.md Examples | Agent Rules Gallery",
    description: DESCRIPTION,
    applicationName: "Agent Rules Gallery",
    authors: [{ name: "Maxma1104", url: "https://github.com/Maxma1104" }],
    creator: "Maxma1104",
    publisher: "Agent Rules Gallery",
    keywords: [
      "AGENTS.md examples",
      "AGENTS.md template",
      "AI coding agents",
      "coding agent instructions",
      "OpenAI Codex instructions",
      "repository instructions",
      "agent rules",
      "prompt engineering",
    ],
    alternates: {
      canonical: SITE_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    metadataBase,
    openGraph: {
      title: "100 Real-World AGENTS.md Examples",
      description: DESCRIPTION,
      type: "website",
      url: SITE_URL,
      siteName: "Agent Rules Gallery",
      images: [
        {
          url: image,
          width: 1731,
          height: 909,
          alt: "Agent Rules Gallery — 100 verified AGENTS.md sources",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "100 Real-World AGENTS.md Examples",
      description: DESCRIPTION,
      images: [image],
    },
    category: "developer tools",
    other: {
      "github:repository": REPOSITORY_URL,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Agent Rules Gallery",
        url: SITE_URL,
        description: DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "Dataset",
        "@id": `${SITE_URL}/#dataset`,
        name: "100 Real-World AGENTS.md Examples",
        description: DESCRIPTION,
        url: SITE_URL,
        isAccessibleForFree: true,
        license: `${REPOSITORY_URL}/blob/main/LICENSE`,
        creator: {
          "@type": "Person",
          name: "Maxma1104",
          url: "https://github.com/Maxma1104",
        },
        distribution: {
          "@type": "DataDownload",
          contentUrl:
            "https://raw.githubusercontent.com/Maxma1104/agent-rules-gallery/main/data/sources.json",
          encodingFormat: "application/json",
        },
        keywords: [
          "AGENTS.md",
          "AI coding agents",
          "coding agent instructions",
          "repository instructions",
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
