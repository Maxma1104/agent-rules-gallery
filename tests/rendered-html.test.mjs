import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the source-backed gallery", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>100 Real-World AGENTS\.md Examples/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"@type":"Dataset"/);
  assert.match(html, /Stop guessing/);
  assert.match(html, /SOURCE VERIFIED/);
  assert.match(html, /SOURCE INDEX/);
  assert.match(html, /REPEATED PATTERNS/);
  assert.match(html, /STARTER BUILDER/);
  assert.match(html, /View on GitHub/);
  assert.match(html, /issues\/new\?template=add-source\.yml/);
  assert.match(html, /Propose a verified source/);
  assert.match(html, /<dt>100<\/dt><dd>fixed sources<\/dd>/);
  assert.match(html, /<dt>0<\/dt><dd>invented examples<\/dd>/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("keeps sources fixed, honest, indexable, and the preview removed", async () => {
  const [
    catalogModule,
    data,
    css,
    page,
    layout,
    packageJson,
    robots,
    sitemap,
    addSourceIssue,
  ] =
    await Promise.all([
      readFile(new URL("../app/catalog-data.ts", import.meta.url), "utf8"),
      readFile(new URL("../data/sources.json", import.meta.url), "utf8"),
      readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
      readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
      readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
      readFile(new URL("../package.json", import.meta.url), "utf8"),
      readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
      readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
      readFile(new URL("../.github/ISSUE_TEMPLATE/add-source.yml", import.meta.url), "utf8"),
    ]);

  const sources = JSON.parse(data);
  const fixedSourceUrls =
    data.match(/github\.com\/[^"']+\/blob\/[a-f0-9]{40}\/agents\.md/gi) ?? [];
  assert.equal(fixedSourceUrls.length, 100);
  assert.equal(sources.length, 100);
  assert.equal(new Set(sources.map((source) => source.repo)).size, 100);
  assert.match(catalogModule, /snapshotDate = "2026-07-25"/);
  assert.match(css, /--orange:\s*#ff5429/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(page, /<CatalogClient \/>/);
  assert.match(layout, /AGENTS\.md examples/);
  assert.match(layout, /alternates/);
  assert.match(layout, /application\/ld\+json/);
  assert.match(robots, /Sitemap: https:\/\/agent-rules-gallery/);
  assert.match(sitemap, /<loc>https:\/\/agent-rules-gallery/);
  assert.match(addSourceIssue, /Fixed AGENTS\.md URL/);
  assert.match(addSourceIssue, /full 40-character commit SHA/);
  assert.match(addSourceIssue, /Repository license/);
  assert.match(packageJson, /"name": "awesome-agents-md"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
});
