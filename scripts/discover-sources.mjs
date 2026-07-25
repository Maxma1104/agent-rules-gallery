#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const SOURCEGRAPH_ENDPOINT = "https://sourcegraph.com/.api/search/stream";
const TAG_PATTERNS = {
  tests: /\b(test|tests|testing|pytest|jest|vitest|cargo test|go test|ctest)\b/i,
  scope: /\b(scope|directory|directories|project structure|repository structure|nested|package map|codebase)\b/i,
  safety: /\b(never|must not|do not|destructive|secret|credential|security|unsafe|prohibited)\b/i,
  style: /\b(style|format|formatter|lint|prettier|eslint|ruff|gofmt|rustfmt|convention)\b/i,
  verify: /\b(verify|verification|validate|validation|before handoff|before submitting|completion|checklist)\b/i,
  git: /\b(git|commit|branch|pull request|merge|rebase|worktree)\b/i,
  generated: /\b(generated|generator|vendored|vendor|auto-generated|do not edit)\b/i,
  docs: /\b(documentation|docs\/|readme|contributing|architecture|design document)\b/i,
};
const TAG_LABELS = {
  tests: "testing",
  scope: "scope",
  safety: "safety",
  style: "code style",
  verify: "verification",
  git: "Git workflow",
  generated: "generated files",
  docs: "documentation",
};
const LANGUAGE_LABELS = {
  c: "C",
  "c++": "C++",
  "c#": "C#",
  dart: "Dart",
  "emacs lisp": "Emacs Lisp",
  go: "Go",
  html: "HTML",
  java: "Java",
  javascript: "JavaScript",
  "jupyter notebook": "Jupyter Notebook",
  kotlin: "Kotlin",
  lua: "Lua",
  nushell: "Nushell",
  php: "PHP",
  python: "Python",
  rust: "Rust",
  scala: "Scala",
  shell: "Shell",
  swift: "Swift",
  typescript: "TypeScript",
  verilog: "Verilog",
  vue: "Vue",
  zig: "Zig",
};

function parseArguments() {
  const limitFlag = process.argv.indexOf("--limit");
  const outputFlag = process.argv.indexOf("--output");
  const seedFlag = process.argv.indexOf("--seed");
  const limit = limitFlag >= 0 ? Number(process.argv[limitFlag + 1]) : 120;
  if (!Number.isInteger(limit) || limit < 1 || limit > 500) {
    throw new Error("--limit must be an integer between 1 and 500");
  }
  return {
    limit,
    output: outputFlag >= 0 ? process.argv[outputFlag + 1] : null,
    seed: seedFlag >= 0 ? process.argv[seedFlag + 1] : null,
  };
}

function parseStream(body) {
  const matches = [];
  for (const line of body.split("\n")) {
    if (!line.startsWith("data: [")) continue;
    try {
      for (const match of JSON.parse(line.slice(6))) {
        if (
          match.type === "path" &&
          match.repository?.startsWith("github.com/") &&
          match.path?.toLowerCase() === "agents.md"
        ) {
          matches.push(match);
        }
      }
    } catch {
      // Progress and filter events may also contain JSON arrays.
    }
  }
  return [...new Map(matches.map((match) => [match.repository, match])).values()];
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "agent-rules-gallery-source-discovery" },
  });
  if (!response.ok) return null;
  return response.text();
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await mapper(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

function classify(content) {
  return Object.entries(TAG_PATTERNS)
    .filter(([, pattern]) => pattern.test(content))
    .map(([tag]) => tag);
}

function cleanDescription(value, repo) {
  if (!value) return `Open-source repository ${repo}.`;
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replace(/\s+-\s+[^-]+\/[^-]+$/, "")
    .replace(/\.?\s*Contribute to .*$/i, "")
    .trim();
}

async function enrich(match) {
  const repo = match.repository.replace("github.com/", "");
  const rawUrl = `https://raw.githubusercontent.com/${repo}/${match.commit}/${match.path}`;
  const [content, repoPage, languageBadge, licenseBadge] = await Promise.all([
    fetchText(rawUrl),
    fetchText(`https://github.com/${repo}`),
    fetchText(`https://img.shields.io/github/languages/top/${repo}.json`),
    fetchText(`https://img.shields.io/github/license/${repo}.json`),
  ]);

  if (!content) return null;
  const lines = content.replace(/\n$/, "").split("\n").length;
  const tags = classify(content);
  if (lines < 15 || tags.length < 2) return null;

  const descriptionMatch = repoPage?.match(
    /<meta property="og:description" content="([^"]*)"/i,
  );
  const parseBadge = (value, field = "message") => {
    try {
      const parsed = JSON.parse(value ?? "");
      return parsed[field] && parsed[field] !== "unknown"
        ? parsed[field]
        : null;
    } catch {
      return null;
    }
  };

  const languageName = parseBadge(languageBadge, "label")?.toLowerCase();
  const language = LANGUAGE_LABELS[languageName] ?? "Other";
  const license = parseBadge(licenseBadge) ?? "See source";
  const organization = repo.split("/")[0];
  const id = repo.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return {
    id,
    repo,
    organization,
    description: cleanDescription(descriptionMatch?.[1], repo),
    stars: match.repoStars ?? 0,
    language,
    license,
    lines,
    tags,
    sourceUrl: `https://github.com/${repo}/blob/${match.commit}/${match.path}`,
    commit: match.commit.slice(0, 7),
    note: `Covers ${tags.slice(0, 4).map((tag) => TAG_LABELS[tag]).join(", ")}${tags.length > 4 ? ` and ${tags.length - 4} more indexed patterns` : ""}.`,
  };
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function attachFingerprints(source) {
  const match = source.sourceUrl.match(
    /^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/([a-f0-9]{40})\/(.+)$/,
  );
  if (!match) throw new Error(`Source URL is not fixed to a full commit: ${source.sourceUrl}`);

  const [, repo, commit, path] = match;
  const [fixedContent, headContent] = await Promise.all([
    fetchText(`https://raw.githubusercontent.com/${repo}/${commit}/${path}`),
    fetchText(`https://raw.githubusercontent.com/${repo}/HEAD/${path}`),
  ]);
  if (!fixedContent) throw new Error(`Pinned source is unavailable: ${source.sourceUrl}`);

  return {
    ...source,
    lines: fixedContent.replace(/\n$/, "").split("\n").length,
    sourceHash: sha256(fixedContent),
    observedHeadHash: headContent ? sha256(headContent) : null,
  };
}

async function loadSeed(filePath) {
  if (!filePath) return [];
  const contents = await readFile(filePath, "utf8");
  if (filePath.endsWith(".json")) return JSON.parse(contents);

  const compiled = ts.transpileModule(contents, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
  const loaded = await import(moduleUrl);
  if (!Array.isArray(loaded.examples)) {
    throw new Error(`Seed module ${pathToFileURL(filePath)} does not export examples`);
  }
  return loaded.examples;
}

async function main() {
  const { limit, output, seed } = parseArguments();
  const query = "context:global file:^AGENTS\\.md$ count:1000";
  const url = `${SOURCEGRAPH_ENDPOINT}?q=${encodeURIComponent(query)}&v=V3`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Source discovery failed with HTTP ${response.status}`);
  }

  const candidates = parseStream(await response.text())
    .sort((left, right) => (right.repoStars ?? 0) - (left.repoStars ?? 0))
    .slice(0, Math.max(limit * 2, 200));

  const enriched = (await mapWithConcurrency(candidates, 8, enrich)).filter(Boolean);
  const seeded = await loadSeed(seed);
  const merged = [
    ...seeded,
    ...enriched.filter(
      (candidate) => !seeded.some((existing) => existing.repo === candidate.repo),
    ),
  ].slice(0, limit);
  const fingerprinted = await mapWithConcurrency(merged, 8, attachFingerprints);

  const json = `${JSON.stringify(fingerprinted, null, 2)}\n`;
  if (output) {
    await writeFile(output, json, "utf8");
  } else {
    process.stdout.write(json);
  }
  process.stderr.write(
    `Built ${fingerprinted.length} sources from ${seeded.length} seeds and ${enriched.length} verified candidates.\n`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
