# Contributing to Agent Rules Gallery

Thank you for helping build a useful, source-backed index.

## Add a source

A source is eligible when:

1. the repository and `AGENTS.md` file are public;
2. the file contains substantive project guidance;
3. the entry links to a full commit SHA, not a branch;
4. the repository license is recorded accurately;
5. the summary describes what is present without claiming measured
   effectiveness.

Add the entry to `data/sources.json`, including the fixed-source and observed
upstream fingerprints. Then run:

```bash
npm run check
npm run sources:verify-remote
```

In your pull request, explain:

- why the source adds a new stack, scope, or pattern;
- which tags are supported by the file;
- whether you maintain or are affiliated with the source repository.

## Corrections

Corrections need a source link. Star-count changes alone are not urgent because
the interface displays the date of the metadata snapshot.

Source owners can request a correction, clarification, or removal. Please link
to the repository or use an account associated with the project when possible.

## Pull-request boundaries

- Do not copy an upstream file into this repository unless its license permits
  redistribution and the original license is preserved.
- Do not submit generated summaries without manually checking the source.
- Do not add promotional adjectives, rankings, or badges that the evidence does
  not support.
- Keep visual changes accessible and responsive.
