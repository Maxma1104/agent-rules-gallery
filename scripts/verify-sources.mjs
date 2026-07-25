#!/usr/bin/env node

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const TAGS = new Set([
  "tests",
  "scope",
  "safety",
  "style",
  "verify",
  "git",
  "generated",
  "docs",
]);
const remote = process.argv.includes("--remote");
const checkUpstream = process.argv.includes("--check-upstream");

function fail(message) {
  throw new Error(message);
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

function parseSourceUrl(sourceUrl) {
  const match = sourceUrl.match(
    /^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/([a-f0-9]{40})\/(.+)$/,
  );
  if (!match) fail(`Source is not pinned to a full Git commit: ${sourceUrl}`);
  return { repo: match[1], commit: match[2], path: match[3] };
}

function validateLocal(sources) {
  if (!Array.isArray(sources) || sources.length !== 100) {
    fail(`Expected exactly 100 sources, found ${sources.length}`);
  }

  const ids = new Set();
  const repos = new Set();
  for (const source of sources) {
    if (!source.id || ids.has(source.id)) fail(`Duplicate or empty id: ${source.id}`);
    if (!source.repo || repos.has(source.repo)) fail(`Duplicate or empty repo: ${source.repo}`);
    ids.add(source.id);
    repos.add(source.repo);

    const parsed = parseSourceUrl(source.sourceUrl);
    if (parsed.repo !== source.repo) fail(`Repository mismatch for ${source.repo}`);
    if (source.commit !== parsed.commit.slice(0, 7)) {
      fail(`Short commit mismatch for ${source.repo}`);
    }
    if (!Number.isInteger(source.stars) || source.stars < 0) {
      fail(`Invalid snapshot star count for ${source.repo}`);
    }
    if (!Number.isInteger(source.lines) || source.lines < 15) {
      fail(`Source is too short or has an invalid line count: ${source.repo}`);
    }
    if (!Array.isArray(source.tags) || source.tags.length < 1) {
      fail(`Expected at least one descriptive tag for ${source.repo}`);
    }
    for (const tag of source.tags) {
      if (!TAGS.has(tag)) fail(`Unknown tag "${tag}" in ${source.repo}`);
    }
    if (!/^[a-f0-9]{64}$/.test(source.sourceHash)) {
      fail(`Invalid source fingerprint for ${source.repo}`);
    }
    if (
      source.observedHeadHash !== null &&
      !/^[a-f0-9]{64}$/.test(source.observedHeadHash)
    ) {
      fail(`Invalid upstream fingerprint for ${source.repo}`);
    }
  }
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "agent-rules-gallery-source-verifier" },
  });
  if (!response.ok) {
    throw new Error(`${url} returned HTTP ${response.status}`);
  }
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

async function verifyRemote(sources) {
  const results = await mapWithConcurrency(sources, 8, async (source) => {
    const { repo, commit, path } = parseSourceUrl(source.sourceUrl);
    const fixedContent = await fetchText(
      `https://raw.githubusercontent.com/${repo}/${commit}/${path}`,
    );
    const actualHash = sha256(fixedContent);
    if (actualHash !== source.sourceHash) {
      fail(`Pinned content fingerprint changed for ${repo}`);
    }

    if (!checkUpstream) return { repo, changed: false };
    try {
      const headContent = await fetchText(
        `https://raw.githubusercontent.com/${repo}/HEAD/${path}`,
      );
      return {
        repo,
        changed: sha256(headContent) !== source.observedHeadHash,
      };
    } catch {
      return { repo, changed: true };
    }
  });

  const changed = results.filter((result) => result.changed);
  if (checkUpstream && changed.length > 0) {
    console.error(
      `Upstream review needed for ${changed.length} source(s):\n${changed
        .map(({ repo }) => `- ${repo}`)
        .join("\n")}`,
    );
    process.exitCode = 2;
  }
}

async function main() {
  const sources = JSON.parse(await readFile(new URL("../data/sources.json", import.meta.url)));
  validateLocal(sources);
  if (remote || checkUpstream) await verifyRemote(sources);
  if (!process.exitCode) {
    console.log(
      remote || checkUpstream
        ? `Verified ${sources.length} pinned GitHub sources.`
        : `Validated ${sources.length} source records.`,
    );
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
