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
  assert.match(html, /<title>Agent Rules Gallery/);
  assert.match(html, /Stop guessing/);
  assert.match(html, /SOURCE VERIFIED/);
  assert.match(html, /SOURCE INDEX/);
  assert.match(html, /REPEATED PATTERNS/);
  assert.match(html, /STARTER BUILDER/);
  assert.match(html, /<dt>0<\/dt><dd>invented examples<\/dd>/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("keeps sources fixed, honest, and the preview removed", async () => {
  const [data, css, page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/catalog-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  const fixedSourceUrls =
    data.match(/github\.com\/[^"']+\/blob\/[a-f0-9]{40}\/AGENTS\.md/g) ?? [];
  assert.equal(fixedSourceUrls.length, 17);
  assert.match(data, /snapshotDate = "2026-07-25"/);
  assert.match(data, /stars: 24439/);
  assert.match(css, /--orange:\s*#ff5429/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(page, /<CatalogClient \/>/);
  assert.match(layout, /Agent Rules Gallery/);
  assert.match(packageJson, /"name": "awesome-agents-md"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
});
