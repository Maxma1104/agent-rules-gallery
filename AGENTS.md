# Agent instructions

## Scope

These instructions apply to the entire repository. A nested `AGENTS.md` may
add more specific rules for its directory.

## Product contract

Agent Rules Gallery is a source-backed index, not a generic prompt collection.

- Never invent a repository, source file, star count, license, benchmark, or
  claim of production use.
- Every indexed file must link to a fixed commit.
- Treat stars as discovery metadata, never as a quality score.
- Describe repeated patterns as observations unless a measured evaluation
  supports a stronger claim.
- Preserve source attribution and the distinction between this project's MIT
  license and upstream licenses.

## Commands

- Install: `npm install`
- Develop: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Full check: `npm run check`

## Working rules

- Keep the public experience focused on discovery, pattern comparison, and a
  small starter builder.
- Avoid accounts, payments, comments, or administration unless a later
  specification explicitly requires them.
- Preserve the existing vinext and Cloudflare Workers-compatible structure.
- Keep interactive controls keyboard accessible, mobile responsive, and usable
  with reduced motion.
- Do not edit generated build output or deployment artifacts by hand.

## Completion gate

- Run the narrowest relevant check while iterating.
- Run `npm run check` before handoff.
- A successful build is evidence only for compilation and packaging; report any
  browser, deployment, or external-source verification that was not performed.

## Git and publishing

- Preserve user changes and stage files intentionally.
- Keep commits scoped to one logical change.
- Do not publish publicly, create a public repository, push, or open a pull
  request without user authorization.
