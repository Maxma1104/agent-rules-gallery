<div align="center">

# Agent Rules Gallery

### Stop guessing what belongs in `AGENTS.md`.

100 real instruction files from open-source repositories—indexed by stack,
scope, and safety pattern. Every example points to a fixed source commit and
stores an integrity fingerprint.

[Open the live gallery](https://agent-rules-gallery.hijo-luna-2050.chatgpt.site) ·
[Browse the sources](#browse-selected-sources) ·
[Study the patterns](#what-the-index-measures) ·
[Contribute a source](CONTRIBUTING.md) ·
[Read the methodology](docs/METHODOLOGY.md)

[![Verify source index](https://github.com/Maxma1104/agent-rules-gallery/actions/workflows/verify-sources.yml/badge.svg)](https://github.com/Maxma1104/agent-rules-gallery/actions/workflows/verify-sources.yml)

</div>

![Agent Rules Gallery — source-backed AGENTS.md index](public/og.png)

---

## Why this exists

`AGENTS.md` is easy to create and surprisingly hard to write well. Generic
templates usually produce generic rules. Large instruction dumps consume
context without improving decisions.

This project takes a stricter route:

- look at files that real open-source projects actually maintain;
- pin every observation to a source commit;
- separate recurring patterns from claims about effectiveness;
- help people build a small starting file they can adapt to their repository.

The index contains **100 verified sources**, **8 descriptive rule
patterns**, and **0 invented examples**.

## What makes this different

This is not another directory of generic templates. Every card follows the same
evidence chain:

```text
repository → full commit SHA → fixed AGENTS.md → SHA-256 fingerprint
```

- The source file is fetched directly from GitHub before inclusion.
- Tags describe visible content; they do not pretend to measure effectiveness.
- A scheduled check detects when the upstream file changes after the snapshot.
- The starter builder is derived from repeated patterns but stays deliberately
  small enough to adapt.

> [!IMPORTANT]
> Repository stars are captured only to help discovery. They are not treated as
> evidence that an `AGENTS.md` file is effective.

## Browse selected sources

| Repository | Stack | What makes the file interesting | Source |
| --- | --- | --- | --- |
| `radareorg/radare2` | C | Location map, formatting, memory safety, commands | [fixed commit](https://github.com/radareorg/radare2/blob/1dfe427878579445bfb27d40f38b380ab802a935/AGENTS.md) |
| `google/benchmark` | C++ | Compact policy for reviewing AI-assisted work | [fixed commit](https://github.com/google/benchmark/blob/ff954e9ab87c8164c2b45d061281c0efbe22193d/AGENTS.md) |
| `GitoxideLabs/gitoxide` | Rust | Test-first development, errors, commits, paths | [fixed commit](https://github.com/GitoxideLabs/gitoxide/blob/2fadbc79986d84520ffb7f4ef85dabd0a7469d16/AGENTS.md) |
| `replicate/cog` | Go | Detailed command index and language conventions | [fixed commit](https://github.com/replicate/cog/blob/4e62b8b7037a2cc012929ff24b9d5d89bd651d38/AGENTS.md) |
| `loro-dev/loro` | Rust | Short project snapshot and context index | [fixed commit](https://github.com/loro-dev/loro/blob/6844fc7c9d8f0deda8690f083a911bf8c37ab7af/AGENTS.md) |
| `nextdns/nextdns` | Go | Core principles, tests, dependencies, binary budget | [fixed commit](https://github.com/nextdns/nextdns/blob/cd213c985a44dc83bfd53a2d83d4b59f3cfeff5a/AGENTS.md) |
| `DataDog/stratus-red-team` | Go | A focused 21-line contribution guide | [fixed commit](https://github.com/DataDog/stratus-red-team/blob/52db2f8bbbc85ca7c4292f0035180fc4fa8bfdb0/AGENTS.md) |
| `kubernetes-sigs/cluster-api-provider-openstack` | Go | Legal requirements, PR labels, Make targets | [fixed commit](https://github.com/kubernetes-sigs/cluster-api-provider-openstack/blob/34b7418d9df92dbb909d5c49965d1af0e2c5c83c/AGENTS.md) |

The interactive gallery includes all 100 sources, filters, source metadata,
pattern counts, and a stack-aware starter builder.

## What the index measures

The current taxonomy is deliberately small:

| Pattern | Question |
| --- | --- |
| Testing | Does the file name useful test commands or test scope? |
| Scope | Does it explain where rules apply or how nested context works? |
| Safety | Does it define destructive or sensitive boundaries? |
| Code style | Does it point to formatting or existing conventions? |
| Verification | Does it say what evidence is required before handoff? |
| Git workflow | Does it protect work or define commit/PR expectations? |
| Generated files | Does it identify generated artifacts and their owner? |
| Documentation | Does it point to deeper project context? |

These tags describe content. They do not prove that a rule improves an agent.
See [the methodology](docs/METHODOLOGY.md) for inclusion and evidence rules.

## Project structure

```text
.
├── app/
│   ├── catalog-data.ts     # source manifest and descriptive tags
│   ├── catalog-client.tsx  # search, filters, patterns, starter builder
│   ├── globals.css         # responsive visual system
│   └── page.tsx
├── data/
│   └── sources.json        # 100 fixed sources plus integrity fingerprints
├── docs/
│   └── METHODOLOGY.md
├── scripts/
│   ├── discover-sources.mjs
│   └── verify-sources.mjs
├── tests/
│   └── rendered-html.test.mjs
├── AGENTS.md
├── CONTRIBUTING.md
└── LICENSE
```

## Run locally

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Before opening a pull request:

```bash
npm run check
```

Verify every pinned source against GitHub:

```bash
npm run sources:verify-remote
```

## Road to the public launch

- [x] Source-backed founding index
- [x] Search and stack filters
- [x] Repeated-pattern view
- [x] Stack-aware starter builder
- [x] Responsive and reduced-motion support
- [x] Expand to 100 reviewed sources
- [x] Add automated upstream-change detection
- [ ] Publish an installable starter CLI
- [ ] Add measured before/after evaluations without replacing source evidence

## Contributing

Corrections and new sources are welcome. A valid source must be public,
substantive, attributable, and pinned to a commit. Read
[CONTRIBUTING.md](CONTRIBUTING.md) before submitting.

Source owners may request a correction, clarification, or removal at any time.

## License

The gallery code and original project documentation are available under the
[MIT License](LICENSE).

The indexed `AGENTS.md` files remain governed by their source repositories.
This project links to source files by default and does not relicense them.
