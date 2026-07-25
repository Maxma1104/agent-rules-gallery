import Link from "next/link";
import type { AgentExample } from "./catalog-data";
import { indexableStacks, snapshotDate, TAG_LABELS } from "./catalog-data";

const REPOSITORY_URL = "https://github.com/Maxma1104/agent-rules-gallery";
const SUBMIT_SOURCE_URL = `${REPOSITORY_URL}/issues/new?template=add-source.yml`;

export type DirectoryLink = {
  href: string;
  label: string;
  meta: string;
  description?: string;
};

type DiscoveryPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sources: AgentExample[];
  relatedTitle: string;
  relatedLinks: DirectoryLink[];
};

function SourceCard({ source }: { source: AgentExample }) {
  const stack = indexableStacks.find((item) => item.language === source.language);

  return (
    <article className="directory-source-card">
      <div className="directory-source-card__proof">
        <span>SOURCE VERIFIED</span>
        <span>{source.lines} lines</span>
      </div>
      <p className="directory-source-card__organization">{source.organization}</p>
      <h2>{source.repo.split("/")[1]}</h2>
      <p className="directory-source-card__note">{source.note}</p>
      <p className="directory-source-card__description">{source.description}</p>
      <div className="directory-source-card__tags" aria-label="Observed rule patterns">
        {source.tags.map((tag) => (
          <Link key={tag} href={`/patterns/${tag}`}>
            {TAG_LABELS[tag]}
          </Link>
        ))}
      </div>
      <dl>
        <div>
          <dt>Stack</dt>
          <dd>
            {stack ? (
          <Link href={`/tech-stacks/${stack.slug}`}>{source.language}</Link>
            ) : (
              source.language
            )}
          </dd>
        </div>
        <div>
          <dt>License</dt>
          <dd>{source.license}</dd>
        </div>
        <div>
          <dt>Commit</dt>
          <dd>{source.commit}</dd>
        </div>
      </dl>
      <a className="directory-source-card__source" href={source.sourceUrl} target="_blank" rel="noreferrer">
        Read the fixed source <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function DirectoryHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Agent Rules Gallery home">
        <span>AGENT</span>
        <span>/RULES</span>
      </Link>
      <nav aria-label="Directory navigation">
        <Link href="/#catalog">Index</Link>
        <Link href="/tech-stacks">Stacks</Link>
        <Link href="/patterns">Patterns</Link>
        <Link href="/#starter">Starter</Link>
      </nav>
      <a className="header-cta" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
        View on GitHub <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

function DirectoryFooter() {
  return (
    <footer>
      <Link className="wordmark wordmark--footer" href="/">
        <span>AGENT</span><span>/RULES</span>
      </Link>
      <p>
        Descriptive observations from fixed source commits. Frequency is not proof of
        effectiveness.
      </p>
      <div>
        <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">GitHub</a>
        <a href={`${REPOSITORY_URL}/blob/main/data/sources.json`} target="_blank" rel="noreferrer">
          Dataset
        </a>
        <a href={SUBMIT_SOURCE_URL} target="_blank" rel="noreferrer">Contribute</a>
      </div>
    </footer>
  );
}

export function DiscoveryPage({
  eyebrow,
  title,
  intro,
  sources,
  relatedTitle,
  relatedLinks,
}: DiscoveryPageProps) {
  const organizationCount = new Set(sources.map((source) => source.organization)).size;

  return (
    <main className="discovery-page">
      <DirectoryHeader />
      <section className="directory-hero">
        <p className="section-number">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        <dl>
          <div>
            <dt>{sources.length}</dt>
            <dd>fixed sources</dd>
          </div>
          <div>
            <dt>{organizationCount}</dt>
            <dd>organizations</dd>
          </div>
          <div>
            <dt>{snapshotDate}</dt>
            <dd>snapshot date</dd>
          </div>
        </dl>
      </section>

      <section className="directory-source-section">
        <div className="directory-section-heading">
          <p className="section-number">FIXED SOURCE INDEX</p>
          <div>
            <h2>Read the repository context.</h2>
            <p>
              Each record links to an AGENTS.md file at a full Git commit. Tags describe
              observable content and do not rank instruction quality.
            </p>
          </div>
        </div>
        <div className="directory-source-grid">
          {sources.map((source) => (
            <SourceCard key={source.id} source={source} />
          ))}
        </div>
      </section>

      <nav className="related-directory" aria-labelledby="related-directory-title">
        <div>
          <p className="section-number">KEEP EXPLORING</p>
          <h2 id="related-directory-title">{relatedTitle}</h2>
        </div>
        <div className="related-directory__links">
          {relatedLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span>
                <strong>{link.label}</strong>
                {link.description && <small>{link.description}</small>}
              </span>
              <em>{link.meta}</em>
            </Link>
          ))}
        </div>
      </nav>
      <DirectoryFooter />
    </main>
  );
}

type DirectoryIndexProps = {
  eyebrow: string;
  title: string;
  intro: string;
  links: DirectoryLink[];
};

export function DirectoryIndex({ eyebrow, title, intro, links }: DirectoryIndexProps) {
  return (
    <main className="discovery-page">
      <DirectoryHeader />
      <section className="directory-hero directory-hero--index">
        <p className="section-number">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>
      <section className="directory-index" aria-label={title}>
        {links.map((link, index) => (
          <Link key={link.href} href={link.href}>
            <span className="directory-index__number">{String(index + 1).padStart(2, "0")}</span>
            <span>
              <strong>{link.label}</strong>
              {link.description && <small>{link.description}</small>}
            </span>
            <em>{link.meta}</em>
          </Link>
        ))}
      </section>
      <DirectoryFooter />
    </main>
  );
}
