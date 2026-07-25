export type RuleTag =
  | "tests"
  | "scope"
  | "safety"
  | "style"
  | "verify"
  | "git"
  | "generated"
  | "docs";

export type AgentExample = {
  id: string;
  repo: string;
  organization: string;
  description: string;
  stars: number;
  language: string;
  license: string;
  lines: number;
  tags: RuleTag[];
  sourceUrl: string;
  commit: string;
  note: string;
  featured?: boolean;
};

export const TAG_LABELS: Record<RuleTag, string> = {
  tests: "Testing",
  scope: "Scope",
  safety: "Safety",
  style: "Code style",
  verify: "Verification",
  git: "Git workflow",
  generated: "Generated files",
  docs: "Documentation",
};

export const examples: AgentExample[] = [
  {
    id: "radare2",
    repo: "radareorg/radare2",
    organization: "radareorg",
    description: "UNIX-like reverse engineering framework and toolset.",
    stars: 24439,
    language: "C",
    license: "See source",
    lines: 112,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated"],
    sourceUrl:
      "https://github.com/radareorg/radare2/blob/1dfe427878579445bfb27d40f38b380ab802a935/AGENTS.md",
    commit: "1dfe427",
    note: "Strong location map, formatting rules, memory safety, and command guidance.",
    featured: true,
  },
  {
    id: "google-benchmark",
    repo: "google/benchmark",
    organization: "Google",
    description: "A microbenchmark support library.",
    stars: 10305,
    language: "C++",
    license: "Apache-2.0",
    lines: 45,
    tags: ["safety"],
    sourceUrl:
      "https://github.com/google/benchmark/blob/ff954e9ab87c8164c2b45d061281c0efbe22193d/AGENTS.md",
    commit: "ff954e9",
    note: "A compact policy focused on disclosing and reviewing AI-assisted work.",
    featured: true,
  },
  {
    id: "gitoxide",
    repo: "GitoxideLabs/gitoxide",
    organization: "GitoxideLabs",
    description: "An idiomatic, lean, fast, and safe implementation of Git.",
    stars: 11728,
    language: "Rust",
    license: "Apache-2.0",
    lines: 154,
    tags: ["tests", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/GitoxideLabs/gitoxide/blob/2fadbc79986d84520ffb7f4ef85dabd0a7469d16/AGENTS.md",
    commit: "2fadbc7",
    note: "Test-first practices, error handling, commit messages, and path rules.",
    featured: true,
  },
  {
    id: "replicate-cog",
    repo: "replicate/cog",
    organization: "Replicate",
    description: "Containers for machine learning.",
    stars: 9445,
    language: "Go",
    license: "Apache-2.0",
    lines: 349,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/replicate/cog/blob/4e62b8b7037a2cc012929ff24b9d5d89bd651d38/AGENTS.md",
    commit: "4e62b8b",
    note: "A detailed command index with language-specific conventions.",
    featured: true,
  },
  {
    id: "loro",
    repo: "loro-dev/loro",
    organization: "loro-dev",
    description: "Collaborative and version-controlled JSON data with CRDTs.",
    stars: 5953,
    language: "Rust",
    license: "MIT",
    lines: 87,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/loro-dev/loro/blob/6844fc7c9d8f0deda8690f083a911bf8c37ab7af/AGENTS.md",
    commit: "6844fc7",
    note: "A short project snapshot with a context index and self-maintained instructions.",
    featured: true,
  },
  {
    id: "nextdns",
    repo: "nextdns/nextdns",
    organization: "NextDNS",
    description: "A DNS-over-HTTPS proxy and CLI client.",
    stars: 4106,
    language: "Go",
    license: "MIT",
    lines: 99,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "docs"],
    sourceUrl:
      "https://github.com/nextdns/nextdns/blob/cd213c985a44dc83bfd53a2d83d4b59f3cfeff5a/AGENTS.md",
    commit: "cd213c9",
    note: "Core principles, testing guidance, dependency checks, and a binary budget.",
    featured: true,
  },
  {
    id: "chartbrew",
    repo: "chartbrew/chartbrew",
    organization: "Chartbrew",
    description: "Open-source reporting and dashboard platform.",
    stars: 3967,
    language: "TypeScript",
    license: "See source",
    lines: 32,
    tags: ["tests", "style", "verify", "generated", "docs"],
    sourceUrl:
      "https://github.com/chartbrew/chartbrew/blob/944afa1ac8e900af77a0694fcb577e488a2e2f7f/AGENTS.md",
    commit: "944afa1",
    note: "An unusually concise monorepo map with client/server workflow instructions.",
  },
  {
    id: "stratus-red-team",
    repo: "DataDog/stratus-red-team",
    organization: "Datadog",
    description: "Granular adversary emulation for cloud environments.",
    stars: 2359,
    language: "Go",
    license: "Apache-2.0",
    lines: 21,
    tags: ["tests", "generated", "docs"],
    sourceUrl:
      "https://github.com/DataDog/stratus-red-team/blob/52db2f8bbbc85ca7c4292f0035180fc4fa8bfdb0/AGENTS.md",
    commit: "52db2f8",
    note: "Twenty-one lines that focus entirely on creating and testing attack techniques.",
    featured: true,
  },
  {
    id: "deepflow",
    repo: "deepflowio/deepflow",
    organization: "DeepFlow",
    description: "eBPF observability, distributed tracing, and profiling.",
    stars: 4191,
    language: "Go",
    license: "Apache-2.0",
    lines: 67,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/deepflowio/deepflow/blob/61221a22776621b2532b5361b445ae65c5aade94/AGENTS.md",
    commit: "61221a2",
    note: "Clearly separates source-of-truth files from generated artifacts.",
  },
  {
    id: "graphframes",
    repo: "graphframes/graphframes",
    organization: "GraphFrames",
    description: "DataFrame-based graph processing for Apache Spark.",
    stars: 1195,
    language: "Scala",
    license: "Apache-2.0",
    lines: 179,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "docs"],
    sourceUrl:
      "https://github.com/graphframes/graphframes/blob/926e9d9b4932398f0d5a4ff51f04513fbb315d61/AGENTS.md",
    commit: "926e9d9",
    note: "Legacy-code guardrails and regression prevention across Spark versions.",
  },
  {
    id: "docusaurus-openapi-docs",
    repo: "PaloAltoNetworks/docusaurus-openapi-docs",
    organization: "Palo Alto Networks",
    description: "OpenAPI reference generation for Docusaurus.",
    stars: 1096,
    language: "TypeScript",
    license: "MIT",
    lines: 212,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/PaloAltoNetworks/docusaurus-openapi-docs/blob/d6b33f91da4866a851476304e48ee9e6b3fef627/AGENTS.md",
    commit: "d6b33f9",
    note: "Contributor quick start, required checks, and release instructions.",
  },
  {
    id: "cargo-semver-checks",
    repo: "obi1kenobi/cargo-semver-checks",
    organization: "obi1kenobi",
    description: "Detect semantic-versioning violations in Rust crates.",
    stars: 1660,
    language: "Rust",
    license: "Apache-2.0",
    lines: 70,
    tags: ["tests", "scope", "safety", "style", "verify", "docs"],
    sourceUrl:
      "https://github.com/obi1kenobi/cargo-semver-checks/blob/a3331d0cf9becd894231041e702573329d9691b1/AGENTS.md",
    commit: "a3331d0",
    note: "A focused set of scripts for testing and linting proposed changes.",
  },
  {
    id: "capo",
    repo: "kubernetes-sigs/cluster-api-provider-openstack",
    organization: "Kubernetes SIGs",
    description: "Cluster API implementation for OpenStack.",
    stars: 363,
    language: "Go",
    license: "Apache-2.0",
    lines: 304,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/kubernetes-sigs/cluster-api-provider-openstack/blob/34b7418d9df92dbb909d5c49965d1af0e2c5c83c/AGENTS.md",
    commit: "34b7418",
    note: "Legal requirements, pull-request labels, and essential Make targets.",
    featured: true,
  },
  {
    id: "viewcomfy",
    repo: "ViewComfy/ViewComfy",
    organization: "ViewComfy",
    description: "Build web applications from ComfyUI workflows.",
    stars: 658,
    language: "TypeScript",
    license: "AGPL-3.0",
    lines: 207,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/ViewComfy/ViewComfy/blob/fc0ba28a745231e98fd21688cdbb392800a8eb7b/AGENTS.md",
    commit: "fc0ba28",
    note: "Practical install, development, build, and lint commands for a web product.",
  },
  {
    id: "depsguard",
    repo: "arnica/depsguard",
    organization: "Arnica",
    description: "Harden package-manager configuration against supply-chain attacks.",
    stars: 385,
    language: "Rust",
    license: "MIT",
    lines: 218,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated", "docs"],
    sourceUrl:
      "https://github.com/arnica/depsguard/blob/27be4882905a04e0db6284e858902b031d42a44b/AGENTS.md",
    commit: "27be488",
    note: "Git workflow, AI disclosure, zero-dependency constraints, and Rust conventions.",
  },
  {
    id: "vald",
    repo: "vdaas/vald",
    organization: "Vald",
    description: "A distributed vector-search engine.",
    stars: 1712,
    language: "Go",
    license: "Apache-2.0",
    lines: 212,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "generated"],
    sourceUrl:
      "https://github.com/vdaas/vald/blob/d50c5e731dedf7bc9dbe389bd9057c959198ac97/AGENTS.md",
    commit: "d50c5e7",
    note: "Explicit co-worker protocol with strict prohibitions and mandatory patterns.",
  },
  {
    id: "drawio-mcp",
    repo: "lgazo/drawio-mcp-server",
    organization: "lgazo",
    description: "A Draw.io Model Context Protocol server.",
    stars: 1356,
    language: "TypeScript",
    license: "MIT",
    lines: 180,
    tags: ["tests", "scope", "safety", "style", "verify", "git", "docs"],
    sourceUrl:
      "https://github.com/lgazo/drawio-mcp-server/blob/530342d2d065ee235e81bf9b0ec15d31de1883ec/AGENTS.md",
    commit: "530342d",
    note: "Logging discipline, navigation guidance, and good/bad command examples.",
  },
];

export const languageOrder = [
  "All",
  "TypeScript",
  "Go",
  "Rust",
  "C",
  "C++",
  "Scala",
] as const;

export const snapshotDate = "2026-07-25";
