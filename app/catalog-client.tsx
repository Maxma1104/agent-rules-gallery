"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  examples,
  languageOrder,
  snapshotDate,
  TAG_LABELS,
  type AgentExample,
  type RuleTag,
} from "./catalog-data";

const REPOSITORY_URL = "https://github.com/Maxma1104/agent-rules-gallery";
const SUBMIT_SOURCE_URL = `${REPOSITORY_URL}/issues/new?template=add-source.yml`;
const DATASET_URL = `${REPOSITORY_URL}/blob/main/data/sources.json`;
const METHODOLOGY_URL = `${REPOSITORY_URL}/blob/main/docs/METHODOLOGY.md`;

const patternDescriptions: Record<RuleTag, string> = {
  tests: "Name the exact test command and the smallest useful test scope.",
  scope: "Tell the agent where rules apply and when a nested file takes over.",
  safety: "Write hard boundaries for destructive, sensitive, or irreversible work.",
  style: "Point to the formatter and existing conventions instead of restating a style guide.",
  verify: "Define the evidence required before the agent can call work complete.",
  git: "Protect existing work and make commit or pull-request expectations explicit.",
  generated: "Identify generated files and the command that owns them.",
  docs: "Show where architecture, contribution, and operational context live.",
};

const stackPresets: Record<string, { install: string; test: string; build: string; style: string }> = {
  "TypeScript / Next.js": {
    install: "npm install",
    test: "npm test",
    build: "npm run build",
    style: "Preserve the existing TypeScript and component conventions. Run the configured formatter.",
  },
  "Python": {
    install: "python -m pip install -e '.[dev]'",
    test: "pytest",
    build: "python -m build",
    style: "Follow the configured Ruff or Black rules and preserve public type annotations.",
  },
  "Go": {
    install: "go mod download",
    test: "go test ./...",
    build: "go build ./...",
    style: "Run gofmt on changed Go files and follow existing package boundaries.",
  },
  "Rust": {
    install: "cargo fetch",
    test: "cargo test --workspace",
    build: "cargo build --workspace",
    style: "Run cargo fmt and cargo clippy for the affected workspace members.",
  },
};

function compactNumber(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function buildStarter(
  stack: keyof typeof stackPresets,
  options: { safety: boolean; generated: boolean; git: boolean },
) {
  const preset = stackPresets[stack];
  const blocks = [
    `# AGENTS.md\n\n## Project map\n- Read the nearest README and package manifest before editing.\n- Keep changes inside the requested feature or package.\n- A nested AGENTS.md overrides this file for its directory.`,
    `## Commands\n- Install: \`${preset.install}\`\n- Test: \`${preset.test}\`\n- Build: \`${preset.build}\``,
    `## Working rules\n- ${preset.style}\n- Prefer the smallest change that satisfies the request.\n- Explain any assumption that changes behavior or scope.`,
    `## Completion gate\n- Run the narrowest relevant tests while iterating.\n- Before handoff, run \`${preset.test}\` and \`${preset.build}\`.\n- A passing command is evidence for that command only; report anything not verified.`,
  ];

  if (options.safety) {
    blocks.push(
      "## Safety\n- Never discard or overwrite user changes.\n- Ask before destructive operations, publishing, spending money, or changing production data.",
    );
  }
  if (options.generated) {
    blocks.push(
      "## Generated files\n- Do not edit generated output by hand.\n- Find and run the owning generator, then review both source and generated diffs.",
    );
  }
  if (options.git) {
    blocks.push(
      "## Git\n- Keep commits scoped to one logical change.\n- Do not push, force-push, rebase shared work, or open a pull request unless requested.",
    );
  }

  return `${blocks.join("\n\n")}\n`;
}

function ExampleCard({ example, index }: { example: AgentExample; index: number }) {
  return (
    <article className="example-card" style={{ "--card-index": index } as React.CSSProperties}>
      <div className="example-card__topline">
        <span className="source-proof">SOURCE VERIFIED</span>
        <span>{example.lines} lines</span>
      </div>
      <div className="example-card__title">
        <span className="repo-mark" aria-hidden="true">
          {example.organization.slice(0, 1).toUpperCase()}
        </span>
        <div>
          <p>{example.organization}</p>
          <h3>{example.repo.split("/")[1]}</h3>
        </div>
      </div>
      <p className="example-card__description">{example.note}</p>
      <div className="tag-list" aria-label="Rule topics">
        {example.tags.slice(0, 4).map((tag) => (
          <span key={tag}>{TAG_LABELS[tag]}</span>
        ))}
        {example.tags.length > 4 && <span>+{example.tags.length - 4}</span>}
      </div>
      <dl className="example-meta">
        <div>
          <dt>Stack</dt>
          <dd>{example.language}</dd>
        </div>
        <div>
          <dt>Stars</dt>
          <dd>{compactNumber(example.stars)}</dd>
        </div>
        <div>
          <dt>License</dt>
          <dd>{example.license}</dd>
        </div>
      </dl>
      <a className="source-link" href={example.sourceUrl} target="_blank" rel="noreferrer">
        Read source at {example.commit}
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export function CatalogClient() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<(typeof languageOrder)[number]>("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [stack, setStack] = useState<keyof typeof stackPresets>("TypeScript / Next.js");
  const [generatorOptions, setGeneratorOptions] = useState({
    safety: true,
    generated: true,
    git: true,
  });
  const [copied, setCopied] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return examples.filter((example) => {
      const matchesLanguage = language === "All" || example.language === language;
      const matchesQuery =
        !normalized ||
        [
          example.repo,
          example.organization,
          example.description,
          example.language,
          ...example.tags.map((tag) => TAG_LABELS[tag]),
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesLanguage && matchesQuery;
    });
  }, [language, query]);

  const patternCounts = useMemo(
    () =>
      (Object.keys(TAG_LABELS) as RuleTag[])
        .map((tag) => ({
          tag,
          count: examples.filter((example) => example.tags.includes(tag)).length,
        }))
        .sort((a, b) => b.count - a.count),
    [],
  );

  const totalStars = examples.reduce((sum, example) => sum + example.stars, 0);
  const starter = buildStarter(stack, generatorOptions);

  async function copyStarter() {
    await navigator.clipboard.writeText(starter);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Agent Rules Gallery home">
          <span>AGENT</span>
          <span>/RULES</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#catalog">Index</a>
          <a href="#patterns">Patterns</a>
          <a href="#starter">Starter</a>
          <a href={SUBMIT_SOURCE_URL} target="_blank" rel="noreferrer">
            Contribute
          </a>
        </nav>
        <a className="header-cta" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">
            <span>OPEN INDEX / 001</span>
            <span>UPDATED {snapshotDate}</span>
          </p>
          <h1>
            Stop guessing
            <br />
            what belongs in
            <br />
            <em>AGENTS.md</em>
          </h1>
          <p className="hero-deck">
            Real instruction files from serious open-source repositories—indexed by stack,
            scope, and safety pattern. Every entry points to a fixed source commit.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#catalog">
              Browse the index <span aria-hidden="true">↓</span>
            </a>
            <a className="button button--ghost" href="#starter">
              Build a starter
            </a>
          </div>
        </div>

        <div className="hero-artifact" aria-label="Example AGENTS.md file">
          <div className="artifact-tabs">
            <span className="active">AGENTS.md</span>
            <span>README.md</span>
            <span>package.json</span>
          </div>
          <div className="artifact-code">
            <p><b>01</b><span className="code-heading"># Working agreement</span></p>
            <p><b>02</b></p>
            <p><b>03</b><span className="code-subheading">## Scope</span></p>
            <p><b>04</b><span>Read the nearest rules before editing.</span></p>
            <p><b>05</b><span>Keep changes inside the requested package.</span></p>
            <p><b>06</b></p>
            <p><b>07</b><span className="code-subheading">## Done means verified</span></p>
            <p><b>08</b><span>Run the narrow test while iterating.</span></p>
            <p><b>09</b><span>Run the full check before handoff.</span></p>
            <p><b>10</b></p>
            <p><b>11</b><span className="code-subheading">## Protect existing work</span></p>
            <p><b>12</b><span>Never discard user changes.</span></p>
          </div>
          <div className="artifact-stamp">
            <span>100</span>
            VERIFIED
            <br />
            SOURCES
          </div>
        </div>

        <dl className="hero-stats">
          <div>
            <dt>{examples.length}</dt>
            <dd>fixed sources</dd>
          </div>
          <div>
            <dt>{Object.keys(TAG_LABELS).length}</dt>
            <dd>rule patterns</dd>
          </div>
          <div>
            <dt>{compactNumber(totalStars)}</dt>
            <dd>combined repo stars*</dd>
          </div>
          <div>
            <dt>0</dt>
            <dd>invented examples</dd>
          </div>
        </dl>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <p className="section-number">01 / SOURCE INDEX</p>
          <div>
            <h2>See how real projects brief their agents.</h2>
            <p>
              Browse fixed snapshots, then read the original file in context. Star counts are
              discovery metadata captured on {snapshotDate}, not a quality score.
            </p>
          </div>
        </div>

        <div className="catalog-controls">
          <label className="search-field">
            <span className="sr-only">Search repositories and rule topics</span>
            <span aria-hidden="true">⌕</span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisibleCount(12);
              }}
              placeholder="Search repository, stack, or rule..."
            />
            <kbd>/</kbd>
          </label>
          <div className="filter-row" aria-label="Filter by language">
            {languageOrder.map((item) => (
              <button
                key={item}
                type="button"
                className={language === item ? "active" : ""}
                onClick={() => {
                  setLanguage(item);
                  setVisibleCount(12);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="result-count" aria-live="polite">
          Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} verified sources
        </p>
        <div className="example-grid">
          {filtered.slice(0, visibleCount).map((example, index) => (
            <ExampleCard key={example.id} example={example} index={index} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            <p>No source matches that combination.</p>
            <button type="button" onClick={() => { setQuery(""); setLanguage("All"); }}>
              Reset the index
            </button>
          </div>
        )}
        {visibleCount < filtered.length && (
          <button
            type="button"
            className="load-more"
            onClick={() => setVisibleCount((count) => count + 12)}
          >
            Load {Math.min(12, filtered.length - visibleCount)} more sources
            <span aria-hidden="true">＋</span>
          </button>
        )}
        <aside className="catalog-contribute" aria-labelledby="catalog-contribute-title">
          <div>
            <p className="section-number">MISSING A SOURCE?</p>
            <h3 id="catalog-contribute-title">Help widen the evidence, not the hype.</h3>
            <p>
              Propose a public AGENTS.md file pinned to a full commit. The issue form asks for
              the source, license, stack, and the observable pattern it adds.
            </p>
          </div>
          <a href={SUBMIT_SOURCE_URL} target="_blank" rel="noreferrer">
            Propose a verified source <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </section>

      <section className="patterns-section" id="patterns">
        <div className="section-heading section-heading--inverse">
          <p className="section-number">02 / REPEATED PATTERNS</p>
          <div>
            <h2>The useful parts repeat.</h2>
            <p>
              Frequency is descriptive, not proof of effectiveness. These counts come only from
              the verified source index.
            </p>
          </div>
        </div>

        <div className="pattern-grid">
          {patternCounts.map(({ tag, count }, index) => (
            <article className="pattern-card" key={tag}>
              <div className="pattern-card__index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <p>{count}/{examples.length} sources</p>
                <h3>{TAG_LABELS[tag]}</h3>
                <p>{patternDescriptions[tag]}</p>
              </div>
              <div className="pattern-meter" aria-label={`${count} of ${examples.length} sources`}>
                <span style={{ width: `${(count / examples.length) * 100}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="starter-section" id="starter">
        <div className="section-heading">
          <p className="section-number">03 / STARTER BUILDER</p>
          <div>
            <h2>Start from patterns, not cargo cults.</h2>
            <p>
              Generate a small working agreement, then adapt it to the repository in front of
              you. The builder never claims that one file fits every codebase.
            </p>
          </div>
        </div>

        <div className="starter-builder">
          <div className="starter-options">
            <label>
              <span>Project stack</span>
              <select
                value={stack}
                onChange={(event) => setStack(event.target.value as keyof typeof stackPresets)}
              >
                {Object.keys(stackPresets).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend>Include safeguards</legend>
              {[
                ["safety", "Destructive-action boundaries"],
                ["generated", "Generated-file ownership"],
                ["git", "Git and publishing boundaries"],
              ].map(([key, label]) => (
                <label className="toggle-row" key={key}>
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={generatorOptions[key as keyof typeof generatorOptions]}
                    onChange={(event) =>
                      setGeneratorOptions((current) => ({
                        ...current,
                        [key]: event.target.checked,
                      }))
                    }
                  />
                  <span className="toggle" aria-hidden="true" />
                </label>
              ))}
            </fieldset>
            <div className="builder-note">
              <strong>Before you paste</strong>
              Replace generic commands with the repository&apos;s actual commands. Delete rules
              you cannot enforce.
            </div>
          </div>

          <div className="starter-output">
            <div className="starter-output__bar">
              <span>AGENTS.md</span>
              <button type="button" onClick={copyStarter}>
                {copied ? "Copied ✓" : "Copy starter"}
              </button>
            </div>
            <pre><code>{starter}</code></pre>
            <div className="starter-output__followup" aria-live="polite">
              <span>
                {copied
                  ? "Copied. Keep the source-backed index within reach."
                  : "The builder and its evidence are open source."}
              </span>
              <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
                {copied ? "Star or save on GitHub" : "View on GitHub"}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="method-section" id="contribute">
        <div className="method-manifesto">
          <p className="section-number">04 / THE INDEX CONTRACT</p>
          <h2>Source first.<br />Summary second.<br />Hype never.</h2>
          <div className="method-actions">
            <a href={SUBMIT_SOURCE_URL} target="_blank" rel="noreferrer">
              Submit a source <span aria-hidden="true">↗</span>
            </a>
            <a href={METHODOLOGY_URL} target="_blank" rel="noreferrer">
              Read the methodology
            </a>
          </div>
        </div>
        <ol className="method-list">
          <li>
            <span>01</span>
            <div><strong>Fixed evidence</strong><p>Every entry links to a commit, not a floating claim.</p></div>
          </li>
          <li>
            <span>02</span>
            <div><strong>License visible</strong><p>We index by default and preserve provenance.</p></div>
          </li>
          <li>
            <span>03</span>
            <div><strong>No popularity shortcut</strong><p>Stars help discovery; they do not certify instruction quality.</p></div>
          </li>
          <li>
            <span>04</span>
            <div><strong>Corrections welcome</strong><p>Source owners can update, clarify, or request removal.</p></div>
          </li>
        </ol>
      </section>

      <footer>
        <a className="wordmark wordmark--footer" href="#top">
          <span>AGENT</span><span>/RULES</span>
        </a>
        <p>
          An independent, source-backed index. Not affiliated with the projects listed.
        </p>
        <div>
          <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">GitHub</a>
          <a href={DATASET_URL} target="_blank" rel="noreferrer">Dataset</a>
          <a href={SUBMIT_SOURCE_URL} target="_blank" rel="noreferrer">Contribute</a>
        </div>
      </footer>
    </main>
  );
}
