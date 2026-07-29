# The Limits of Matter

An interactive **report** on engineering materials — how they work, why they fail, what they
cost, and how close each sits to a hard physical limit. Chapter prose with Takeaways, a
property explorer, per-material records, and background pages.

Built with [Astro](https://astro.build) (static output) + React islands.
Form inspired by [Humanity's Last Machine](https://humanityslastmachine.com).

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static dist/
pnpm preview  # serve the build
```

## Site map

| Route | What |
|-------|------|
| `/` | The report — hero, 23 chapters, sticky contents + visual stage |
| `/tools/` | Hub for the four interactive instruments |
| `/tools/explorer/` | Ashby-style property explorer (React island) |
| `/tools/teardowns/` | Layered product teardowns |
| `/tools/lattices/` | Three.js crystal lattice viewer |
| `/tools/industry/` | Searchable supply, cost, and landscape tables |
| `/materials/` | Index of all 32 material records |
| `/materials/[id]/` | Individual record: story, datasheet, sources |
| `/background/` | Hub for the three orientation pages |
| `/field/` · `/methods/` · `/timeline/` | Subfields · development pipeline · history |
| `/about/` | What it is, how to read it, how much to trust the numbers |

## Project structure

```
src/
├── content/chapters/     23 markdown chapters (frontmatter: chapterId, takeaways, visual, order)
├── content.config.ts     chapter collection schema
├── data/
│   ├── materials.ts      24 structural records
│   ├── frontier.ts       8 functional systems (semiconductors, superconductors, magnets…)
│   ├── tools.ts          tool metadata (hub cards + per-page copy)
│   ├── branches.ts       subfields of the discipline
│   ├── methods.ts        development pipeline + test families
│   ├── timeline.ts       history, grouped by era
│   └── sourcing.ts, gaps.ts, landscape.ts, reading.ts
├── layouts/
│   ├── ReportLayout.astro   nav, fonts, footer, theme toggle — used by every page
│   └── BaseLayout.astro     thin 42rem wrapper over ReportLayout
├── components/
│   ├── report/           ReportNav, ReportStage (SVG figures keyed to chapter `visual`)
│   ├── explorer/         Chart, DataTable, SpecPanel, Explorer (React)
│   ├── teardown/ lattice/ industry/   React islands
│   └── tools/ToolShell.astro          shared shell for tool pages
└── styles/
    ├── report.css        the live design system (warm paper) + all page CSS
    ├── global.css        legacy styles still used by record pages
    ├── fonts.css, print.css
```

## Docs

| Doc | What |
|-----|------|
| [ROADMAP.md](ROADMAP.md) | What to build next — graphics, instruments, data pipeline |
| [EDITORIAL.md](EDITORIAL.md) | Voice, Takeaways format, ban list, the 12k word cap |
| [UPGRADE_PLAN.md](UPGRADE_PLAN.md) | Phase history (0–5, complete) and revised length budget |
| [HLM_ANALYSIS.md](HLM_ANALYSIS.md) | Analysis of the reference site |
| [PLAN.md](PLAN.md) | Original technical plan (historical) |

## Conventions

- **Words are capped at ~12,000** across all chapters. Depth goes into records and tools, not prose.
- **Every number is indicative** unless sourced. Records link out to searches a reader can actually run.
- Instruments are **progressive enhancements** — the report must read with JavaScript off.
- Print via browser (Ctrl/Cmd+P); interactive widgets degrade to short notes.

## Note on this environment

`npm` is broken here (corrupted global install), so this project uses **pnpm**. `.npmrc` sets
`node-linker=hoisted` because the repo path contains a space and pnpm's default nested layout
tripped both a pnpm bug and Windows' 260-character path limit. Suspect that first if installs misbehave.

`static-boilerplate.html` is the original single-file mockup this site grew from — kept for
reference, not part of the build.
