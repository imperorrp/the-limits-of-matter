# The Limits of Matter

An interactive **report** on engineering materials — component-depth chapters, Takeaways,
property explorer, and material records. Built toward [Humanity’s Last Machine](https://humanityslastmachine.com)-scale depth.

| Doc | What |
|-----|------|
| [HLM_ANALYSIS.md](HLM_ANALYSIS.md) | Analysis of the HLM site |
| [UPGRADE_PLAN.md](UPGRADE_PLAN.md) | Phase plan (Phase 0 done → spine → families → …) |
| [EDITORIAL.md](EDITORIAL.md) | Voice, Takeaways, ban list |
| [PLAN.md](PLAN.md) | Original technical plan |

Built with [Astro](https://astro.build) + React islands (explorer, teardowns, lattice, industry lab).
Chapters live in `src/content/chapters/`. **REV 1.0** (phases 0–5).

```bash
pnpm install
pnpm dev      # http://127.0.0.1:4321
pnpm build    # static dist/
```

Print: browser **Print → Save as PDF** (interactive widgets become short notes).

## Project structure

```
src/
├── data/
│   ├── materials.ts, frontier.ts, gaps.ts, sourcing.ts, reading.ts
│   ├── curriculum.ts, timeline.ts, methods.ts, branches.ts
├── pages/
│   ├── index.astro              home: curriculum + explorer + sections
│   ├── learn.astro              primer
│   ├── field.astro              branches of the field
│   ├── methods.astro            R&D / testing / scale-up pipeline
│   ├── timeline.astro           major developments
│   └── materials/[id].astro     datasheets
├── components/                  nav, hero, explorer island, home sections
└── styles/                      metrology design system (dark default)
```

`static-boilerplate.html` is the original single-file HTML mockup this site was built from —
kept for reference, not part of the Astro build.

## Commands

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server at `localhost:4321` |
| `pnpm build` | Build the static site to `./dist/` |
| `pnpm preview` | Preview the production build locally |

## A note on this environment's package manager

`npm` is broken in this dev environment (a corrupted global install), so this project uses
**pnpm** instead — already configured via `pnpm-workspace.yaml` / `.npmrc`.

`.npmrc` sets `node-linker=hoisted`. This repo's path contains a space (`Ratish Panda`), and
pnpm's default linker — which nests packages several levels deep under `node_modules/.pnpm/...`
— hit both a pnpm bug during `pnpm add` on spaced paths, and separately blew past Windows'
260-character `MAX_PATH` once combined with this directory's full path. The hoisted linker
produces a flat `node_modules`, which sidesteps both. If dependency installs ever act up here
again, that's the first thing to suspect.

## Deploying

Static output in `dist/` after `pnpm build` — deploy it to any static host (Cloudflare Pages,
Vercel, Netlify, GitHub Pages). No server runtime or adapter is required.
