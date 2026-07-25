import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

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
    title: "Agent Rules Gallery — Real AGENTS.md files, indexed",
    description:
      "Browse source-backed AGENTS.md files from serious open-source repositories, study repeated patterns, and build a small starter for your stack.",
    metadataBase,
    openGraph: {
      title: "Stop guessing what belongs in AGENTS.md",
      description:
        "Real instruction files from serious open-source repositories—indexed by stack, scope, and safety pattern.",
      type: "website",
      images: [{ url: image, width: 1731, height: 909, alt: "Agent Rules Gallery" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Stop guessing what belongs in AGENTS.md",
      description:
        "Real instruction files from serious open-source repositories—indexed and ready to study.",
      images: [image],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
