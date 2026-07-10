# THE LIMITS OF MATTER
### An interactive field guide to the materials that build everything — and the physical ceilings they push against.

Inspired by [humanityslastmachine.com](https://humanityslastmachine.com): the same
"click the component, watch the spec sheet update" energy, applied to materials science.
The bet is identical — people don't want another textbook or another listicle; they want
a **navigable object** they can poke at until intuition forms.

---

## 1. Thesis

Every machine on the frontier — fusion reactors, hypersonic vehicles, 1,000-mile EVs,
humanoid robots — is *waiting on a material*. The site's job is to make three things
felt, not just stated:

1. **Where we are.** What today's best materials actually do (real numbers, real parts).
2. **Where the wall is.** The theoretical ceilings physics sets (ideal bond strength ≈ E/10,
   melting-point limits, carrier mobility limits, superconducting Tc…).
3. **The gap.** Between lab record and theoretical limit — and between lab record and
   what you can actually buy. The gap *is* the story.

One sentence to build everything around: **"How strong, how light, how hot, how fast can
matter go — and how close are we?"**

## 2. Audience & the one job

Curious technical people (the X-post persona): engineers, students, investors, sci-fi
readers. Not materials scientists. The one job: **become the default way a smart
outsider builds intuition about materials** — the site you send instead of a 40-page PDF.

Non-goals: academic completeness, simulation tools, a materials database competitor
(MatWeb exists; it's unreadable — that's the point).

## 3. Information architecture

```
THE LIMITS OF MATTER
├── EXPLORER            the Ashby property-space map (global tool, also the hero)
├── CHAPTERS
│   ├── 01 STRUCTURAL   strength · stiffness · toughness — steel → Ti → CFRP → BMGs → HEAs
│   ├── 02 THERMAL      turbine blades, hypersonic leading edges, reentry TPS — superalloys, UHTCs, C/C
│   ├── 03 ENERGY       batteries (cathode/anode/electrolyte), magnets (NdFeB), superconductors (REBCO → fusion)
│   ├── 04 ELECTRONIC   silicon's limits, wide-bandgap (SiC/GaN/Ga₂O₃/diamond), 2D materials, packaging
│   ├── 05 EXTREME      aerogels, architected lattices/metamaterials, amorphous metals, self-healing
│   └── 06 MAKING       processing, cost curves, supply-chain geography, why lab→fab takes 20 years
├── TEARDOWNS           real artifacts, exploded: turbine blade · 21700 cell · heat shield · chip package
├── LIMITS LEDGER       every record vs. its theoretical ceiling, with the gap %
└── ABOUT / SOURCES     methodology, citations, colophon
```

### The five interaction patterns (reused everywhere)

| Pattern | What it is | Parallel on the robot site |
|---|---|---|
| **Explorer** | Log-log Ashby chart; click a dot → spec sheet updates live; guide lines (σ/ρ, E/ρ) carry the insight | clicking robot components |
| **Spec sheet** | Every material is one consistent datasheet record: properties + "why it matters" + status (mature/scaling/lab/theoretical) | live spec panels |
| **Teardown** | A real part, exploded layer by layer; click each layer → its material's spec sheet | full robot breakdown |
| **Limits ledger** | Record vs. theoretical bound, rendered as a gap meter ("graphene: 130 GPa measured / ~E/10 ≈ 100 GPa ideal — we've *hit* the wall") | — (our differentiator) |
| **Sourcing view** | Element → mine → refinery → part; concentration risk (Co, rare earths, He) | cost & sourcing breakdowns |

### Chapter anatomy (every chapter, same skeleton)
1. **Hook artifact** (a turbine blade, a 21700 cell) → teardown.
2. **The property that rules the chapter** (specific strength; max service temp; energy density…), taught via the explorer pre-filtered to that axis pair.
3. **The frontier materials** — 5–10 spec sheets with the "why now" story.
4. **The ledger** — where's the ceiling, how close are we, what breaks first.
5. **Who's building it** — labs/companies, sourcing notes.

## 4. Content model

One JSON record per material, properties carry their own citations:

```jsonc
// data/materials/graphene.json
{
  "id": "graphene",
  "name": "Graphene (monolayer)",
  "family": "frontier",            // metals | ceramics | polymers | composites | fibers | frontier
  "status": "lab",                 // mature | scaling | lab | theoretical
  "properties": {
    "density":        { "value": 2.27,   "unit": "g/cm³" },
    "tensileStrength":{ "value": 130000, "unit": "MPa", "note": "intrinsic, AFM nanoindentation", "source": "Lee et al., Science 321 (2008)" },
    "youngsModulus":  { "value": 1000,   "unit": "GPa" },
    "maxServiceTemp": { "value": 400,    "unit": "°C", "note": "in air" }
  },
  "story": { "whyItMatters": "...", "frontierNote": "...", "usedIn": ["..."] },
  "limits": { "ceiling": "≈E/10 ideal bond strength", "gapNote": "measured value ~reaches the ideal — a closed frontier" },
  "sourcing": { "elements": ["C"], "notes": "..." }
}
```

Source hierarchy: Ashby (*Materials Selection in Mechanical Engineering*) → NIST/MatWeb
→ primary papers for frontier claims. Every frontier number links its paper. Values are
labeled **indicative** — this is a field guide, not a design allowable.

## 5. Design system (implemented in the boilerplate)

**Concept: the engineering datasheet, elevated.** Title-block header like a drawing
frame, hairline-ruled sections, mono data callouts, one signal color.

- **Type:** Barlow Condensed 600/700 (DIN-flavored display, like drawing title blocks) ·
  Barlow 400/500 (body) · IBM Plex Mono 400/600 (data, eyebrows, axis ticks). All OFL,
  embedded as woff2 data URIs — zero external requests.
- **Color:** near-mono graphite/paper grounds, both themes; one accent — **oxide red**
  (hot-steel/ember, the "frontier" signal). Chart families use the validated 6-slot
  categorical palette (blue metals · teal ceramics · amber polymers · green composites ·
  magenta fibers · red frontier). Light-mode palette passes all-pairs CVD checks;
  **TODO:** dark-mode magenta↔teal pair sits below target — refine dark steps later
  (table view + direct labels + tooltips already cover it).
- **Layout:** left-aligned, asymmetric, ruled. Numbered sections (SEC.01…) because the
  guide genuinely is sequenced. No hero gradients, no glassmorphism, no emoji.

## 6. Tech stack

| Phase | Stack | Why |
|---|---|---|
| **0 — done** | Single static `index.html` (kept as `static-boilerplate.html`) | zero build, instant to open, proved the design + core interaction |
| **1 — in progress** | **Astro** + React island + TypeScript (scaffolded) | content-heavy site with pockets of interactivity = Astro's exact shape; MD/MDX chapters, JSON data, static output, free hosting (Cloudflare Pages / Vercel) |
| charts | hand-rolled SVG + `d3-scale`/`d3-shape` only | full design control; chart libs fight the datasheet aesthetic |
| teardowns | layered exploded **SVG** first; Three.js + glTF only if 2D proves insufficient | 2D exploded views are cheaper and often *clearer* than 3D |
| data | `data/materials/*.json` + Zod schema + a build-time validation step | citations enforced at build time |

## 7. What exists now — REV 0.3 (this repo)

- `static-boilerplate.html` — the original one-file mockup, kept for reference.
- **A 33-page Astro site**, `pnpm build` → deployable `dist/`:
  - **Explorer v2** (React island): three axis pairs (σ–ρ / E–ρ / σ–T) with animated
    morphing between them, clickable legend that filters families, per-pair guide lines,
    tooltips, table view, and a "full datasheet →" link on every spec panel.
  - **32 material datasheet pages** at `/materials/[id]` — 24 structural + 8 functional
    records, each with lede, ceiling/making/cost story sections, spec card,
    position-in-property-space strips (structural), references, prev/next nav.
  - **SEC.02 Functional frontier** — hero-number cards for silicon, GaN, YBCO/ReBCO,
    MoS₂, Ti₃C₂ MXene, UiO-66 MOF, NdFeB, Bi₄Br₄ — the materials whose story isn't
    strength (each links to its datasheet).
  - **SEC.04 Hard limits + THE GAP** — record tiles plus gap meters showing % of each
    theoretical ceiling reached (carbon fiber 7%, CNT rope 9%, MOF porosity 17%,
    superconductivity 46%).
  - **SEC.05 Sourcing & chokepoints** — Ga, Ge, Sb, Nd/Dy, Mg cards: byproduct chains,
    refining chokeholds, concentration meters, workarounds; policy strip (MOFCOM No. 61,
    EU CRMA 10/40/25 targets, US–AUS framework).
  - **SEC.07 Reading room** — databases (Materials Project, OPTIMADE, AFLOW, OQMD, NOMAD,
    COD), commentary sources, and six labs to watch.

Deploy: point Cloudflare Pages / Vercel / Netlify at the repo, build `pnpm build`,
output `dist/`. No server runtime needed.

## 8. Next steps — tweaks, changes, additions

### Near-term polish (hours each)
- **Dark-mode chart palette refinement** — magenta↔teal pair is below CVD target in dark
  mode; snap dark steps per the validator (labels/tooltips/table already mitigate).
- **Explorer state in the URL** (`?m=graphene&axes=er`) so any chart view is shareable;
  read on load, replaceState on change.
- **Table view: sortable columns**; add a σ/ρ computed column.
- **Detail pages: sigma-type-aware strips** and a small "family neighbours" list
  (other records in the same family) for lateral browsing.
- **Hero polish**: consider a small live "mini-map" of the property space as a teaser.
- **Site nav**: the title block could carry anchor links (EXPLORER / CHAPTERS / SOURCING /
  READING) once pages multiply; add a 404 page in the site's own style.
- **OG images** — generate per-material datasheet cards at build time (satori/resvg) so
  shared links preview like spec sheets.

### The data pipeline (the big one — makes it "real")
1. **Zod schema + JSON records** — move `src/data/*.ts` records to `data/materials/*.json`
   validated at build; every numeric property carries `{ value, unit, source }`.
2. **Materials Project API** (free key) — build-time fetch of computed properties
   (bandgap, elastic tensors, formation energy) merged into records; cache as JSON.
3. **OPTIMADE queries** for cross-database lookups; `optimade-python-tools` or plain
   fetch — it's just REST + JSON filters.
4. **COD CIF files** per material → ship the actual crystal structures with each record.
5. **Citation discipline**: a `sources` block renders on every datasheet; no uncited
   frontier claims.

### 3D and structure visuals (the wow layer)
- **Crystal lattice viewer** on detail pages: `crystvis-js` (Three.js, parses CIF) or
  `matterviz`; render ball-and-stick unit cells matching the site theme (line-drawing
  aesthetic, ink + accent, no glossy PBR).
- Start with 6 archetypes (FCC metal, diamond cubic, honeycomb graphene, perovskite YBCO,
  layered MoS₂, UiO-66 cage) — static generated views first, orbit controls second.
- Keep it CSP-friendly and lazy-loaded (`client:visible` island).

### Content expansion (the long game)
- **Chapters as MDX content collections** — CH.01 STRUCTURAL first: the strength/stiffness/
  toughness triangle, told through the explorer with preset views embedded inline.
- **First teardown: high-pressure turbine blade** — layered exploded SVG, click each layer
  → its datasheet (single-crystal superalloy, TBC, bond coat). The pattern generalizes to
  the 21700 cell and PICA heat shield.
- **Record growth**: 32 → ~80 (add W, Cu, Mg alloys, Si₃N₄, glass, concrete, wood, PICA,
  superalloy CMSX-4, NMC/LFP cathodes, solid electrolytes, REBCO variants…). Structural
  records are cheap now; the schema is proven.
- **Sourcing map** — an actual world map (SVG, two-tone, no choropleth rainbow) showing
  mine → refinery → magnet flows for one element done well (Nd) before generalizing.
- **Search** (pagefind — static, no server) once records cross ~50.

### Editorial guardrails (the no-slop clause)
- Every number gets a source or an explicit "indicative" label. No invented stats.
- Copy voice: precise, vivid, zero hype-words ("revolutionary", "game-changing" banned).
- Design: no gradients-on-white heroes, no emoji, no glassmorphism, no stock photos.
  The datasheet aesthetic is the identity — new features must pass the "would this look
  at home in an engineering drawing?" test.
