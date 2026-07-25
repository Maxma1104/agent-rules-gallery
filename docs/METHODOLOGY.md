# Methodology

## Purpose

Agent Rules Gallery studies what open-source repositories actually place in
`AGENTS.md`. It is an observational index and starter-building aid.

It is not a leaderboard and does not claim that frequently observed rules
improve an agent.

## Source inclusion

An indexed source must:

- be publicly accessible;
- contain project-specific guidance rather than placeholder text;
- be linked at a fixed commit;
- include repository and license metadata;
- add useful coverage by stack, project shape, or instruction pattern.

Popularity may help discover candidates, but it is not an inclusion guarantee.

## Descriptive tagging

Tags answer limited questions about what a file contains:

- `tests`: test commands, test scope, or testing guidance;
- `scope`: directory boundaries, project maps, or nested-rule behavior;
- `safety`: destructive-action or sensitive-operation boundaries;
- `style`: formatting and code-convention guidance;
- `verify`: completion checks or required evidence;
- `git`: commit, branch, pull-request, or worktree guidance;
- `generated`: generated files, vendored files, or generator ownership;
- `docs`: links to architecture, contribution, or operational documents.

A tag is not a quality judgment.

## Metadata

Repository star counts are captured as dated discovery metadata. They become
stale and must not be presented as live values.

Licenses are taken from repository metadata when available. `See source` means
the repository did not expose an unambiguous SPDX identifier during collection.

Candidate discovery may use a public code index, but inclusion requires that the
fixed file can be fetched directly from GitHub. Each record stores a SHA-256
fingerprint of the pinned file and of the upstream file observed on the snapshot
date. Automated checks validate pinned integrity and report later upstream
changes for human review.

## Summaries

Summaries must remain close to the source. Avoid:

- claims that a rule is a best practice without evaluation;
- claims that a file is used successfully in production;
- causal statements based only on frequency;
- invented organizations, metrics, or outcomes.

## Future evaluation

Measured evaluation may be added later, but it must:

1. define the task and repository fixture;
2. preserve a no-instruction baseline;
3. publish prompts, outputs, tests, token use, and costs;
4. separate deterministic checks from model judgments;
5. report negative and inconclusive results.
