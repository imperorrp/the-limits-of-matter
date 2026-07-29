# Limits of Matter — phase plan to HLM scale

**Goal:** Grow the materials site from a short essay into an HLM-class interactive report: **~10× content length**, component-depth chapters, takeaways discipline, warm editorial design, visual twin, and industry layers (cost, supply, landscape).

**Inputs:** `HLM_ANALYSIS.md`, current Astro codebase (`src/`), existing data (`materials.ts`, `frontier.ts`, etc.).

**Non-goals for v1 match:** pixel-perfect clone of HLM; inventing unsourced numbers; replacing Materials Project.

---

## Target end-state (definition of done)

### Product

- **One primary long scroll report** (“Hardware” analogue = **Materials Systems**).  
- **Sticky Contents** listing every major chapter.  
- **Visual stage** (right or fixed): updates with chapter — charts, diagrams, teardowns, structure figures (3D optional later).  
- **Each chapter** ≥ HLM component depth: Takeaways + plain teaching + options + trade-offs + practice/cost.  
- **Total prose** on the order of **a long report** (think tens of thousands of words across chapters, not 2–3k on the homepage).  
- **Secondary modes:** Explorer (Ashby), Costs/Scale, Supply, Sources — like HLM’s landscape/suppliers.  
- **PDF or print CSS** optional but desirable (HLM offers full PDF).

### Voice

- Clear, concrete, first-principles.  
- Three questions up front.  
- No software digressions, no curriculum-product framing, no random insider name-drops without teaching.  
- Takeaways skimmable; body teaches.

### Design

- Warm paper (`#f5f2eb`-class), near-black text, quiet gray accent, soft borders.  
- Geist-like sans + mono + light serif display (Cormorant-class).  
- Editorial, calm, dense — not SaaS blue, not dark copper “startup.”

### Visuals, motion, and links (first-class — not optional polish)

The report should feel like HLM’s **visual twin + instrument**, not text alone.

| Layer | What | When |
|-------|------|------|
| **Infographics** | Process chains, property maps, stack diagrams, gap meters | Phase 1+ (SVG in stage) |
| **SVG motion graphics** | Subtle line draws, stage transitions, scroll-linked emphasis (`prefers-reduced-motion` safe) | Phase 1 scaffold → Phase 3 polish |
| **Images** | Micrographs, product photos, process photos (licensed / own / public domain) with captions | Phase 2–3; placeholders earlier |
| **Three.js / WebGL** | Crystal lattices, simple 3D teardowns, optional shader materials (line/toon, not glossy PBR cosplay) | Phase 3+ (lazy `client:visible`) |
| **Shaders** | Soft paper grain, selection glow, data-field backgrounds — restraint over spectacle | Phase 3–5 |
| **Links** | Dense cross-links: chapter ↔ material records ↔ explorer presets ↔ external papers/handbooks/MP; “Related” blocks at chapter ends | Phase 1 internal; Phase 2+ external + landscape |

**Principle:** every chapter has a non-empty stage visual; every deep claim can grow a link; 3D never blocks reading (progressive enhancement).

---

## Content architecture (target outline)

```
THE LIMITS OF MATTER
├── 00  Introduction & goals (3 questions)
├── 01  Why materials (machines as materials problems)
├── 02  What a material is (composition, process, structure)
├── 03  Process → structure → property → performance
├── 04  Defects, fracture, and why ideal ≠ bulk
├── 05  How materials are made (processing families)
├── 06  How materials are tested
├── 07  From lab to product (scale, pedigree, cost)
├── 08  Property space & selection (Ashby instrument)
├── 09  Metals & alloys
├── 10  Ceramics & glasses
├── 11  Polymers & elastomers
├── 12  Composites & architectures
├── 13  Electronic materials
├── 14  Energy materials (batteries, magnets, superconductors)
├── 15  Extreme environments
├── 16  Soft & biological materials
├── 17  Computation & materials informatics
├── 18  Teardowns (blade · cell · package · airframe)
├── 19  Supply, elements, geopolitics of matter
├── 20  Component costs & BOM thinking for materials
├── 21  Landscape (labs, firms, standards bodies)
├── 22  Sources
└──     Interactive: full Explorer + per-material records
```

**Length model:** Intro cluster (00–08) ≈ current site’s “overview” but tighter HLM voice; **09–17 are the 10× bulk** (each chapter long); 18–22 are HLM’s “world” layers.

---

## Phase 0 — Foundations (1–2 weeks)

**Status: done (2026-07-10)** — report shell, warm paper tokens, content collection, sample chapters, `EDITORIAL.md`.

**Outcomes**

- Design tokens and typography aligned to HLM analysis (warm paper system).  
- Layout shell: **essay column + sticky visual stage + sticky contents**.  
- Chapter content model in code (MDX or structured MD).  
- Editorial style guide (1 page): takeaways rules, number rules, ban list.

**Tasks**

| ID | Task | Status |
|----|------|--------|
| 0.1 | Replace ad-hoc essay styles with `report` design system (colors/fonts from `HLM_ANALYSIS` §4.3) | done (`src/styles/report.css`) |
| 0.2 | Build `ReportLayout`: TOC, reading column, visual stage, progress | done |
| 0.3 | Define `Chapter` frontmatter: `chapterId`, `title`, `takeaways`, `order`, `visual`, `status` | done (`content.config.ts`) |
| 0.4 | Content collection `src/content/chapters/` | done (Markdown; MDX optional later) |
| 0.5 | Style guide doc `EDITORIAL.md` | done |
| 0.6 | Kill leftover sell-y/curriculum chrome; single report nav | done (home is report) |

**Exit criteria:** Empty chapters render in HLM-like shell; sample chapter shows Takeaways + body + visual placeholder. **Met** (chapters 00–03; 03 draft).

---

## Phase 1 — Spine chapters (overview cluster) (2–3 weeks)

**Status: done (2026-07-10)** — spine chapters 00–08 published; SVG stage infographics; internal links; visual roadmap in plan.

**Outcomes:** Full HLM-quality **intro through instruments** (outline 00–08). Still shorter than final, but voice and template locked.

**Chapter list (write fully)**

1. Introduction & goals (3 questions — materials analogues of HLM’s three)  
2. Why materials  
3. What a material is  
4. PSPP chain  
5. Defects & ideal vs bulk  
6. Processing families  
7. Testing  
8. Lab → product  
9. Property space (embed Explorer; teach how to read it)

**Tasks**

| ID | Task |
|----|------|
| 1.1 | Draft all spine chapters with Takeaways |
| 1.2 | Wire visual stage: SVG infographics per chapter (process chain, defects, tests, scale) |
| 1.3 | Scroll-spy TOC + visual swap (from Phase 0) |
| 1.4 | Editorial pass for plain language (HLM sentence length / concreteness) |
| 1.5 | Internal links to material records + “Related” footers |
| 1.6 | Document visual roadmap (Three.js / images / motion) in this plan ✓ |

**Exit criteria:** A new reader can scroll spine only and feel “complete overview,” comparable in *craft* to HLM intro+first components (not yet full length).

---

## Phase 2 — Family chapters (the 10× bulk) (6–10 weeks)

**Status: done (2026-07-10)** — chapters 09–17 published with Takeaways, mechanisms, related records, and family SVG stages. Can still be deepened in later edits.

**Outcomes:** Deep chapters 09–17. **This phase is most of the length.**

Each family chapter includes:

- Takeaways  
- What the family is for  
- Key mechanisms  
- Major subclasses  
- How made / tested  
- Limits & failure modes  
- Cost / scale / supply notes  
- Links to 3–8 material records  
- Optional mini case

**Suggested order of attack** (value first):

| Wave | Chapters |
|------|----------|
| 2A | Metals & alloys; Composites & architectures |
| 2B | Electronic materials; Energy materials |
| 2C | Ceramics & glasses; Polymers |
| 2D | Extreme; Soft/bio; Computation & informatics |

**Tasks**

| ID | Task |
|----|------|
| 2.1 | Research pack + outline per chapter before drafting |
| 2.2 | Write 2A → ship behind feature flag or “partial report” banner |
| 2.3 | Expand material records (32 → ~60) to support chapters |
| 2.4 | Visuals: family property maps, microstructure schematics |
| 2.5 | Cross-links timeline events ↔ chapters |
| 2.6 | Continuity edit across all family chapters |

**Exit criteria:** Report length is clearly multi-sitting; each family chapter stands alone as a deep dive.

---

## Phase 3 — Teardowns, instruments & rich media (3–6 weeks)

**Status: done (core)** — blade/cell/package teardowns, explorer URL+presets, Three.js lattice lab, figure frontmatter, stage SVG motion from Phase 1. Images/shaders can still grow.

**Outcomes:** HLM’s “click the part” energy for materials + motion/3D layer.

| ID | Task |
|----|------|
| 3.1 | Teardown: high-pressure turbine blade (layers → materials) |
| 3.2 | Teardown: 21700 / pouch cell stack |
| 3.3 | Teardown: chip package / power module |
| 3.4 | Optional: airframe joint or heat shield |
| 3.5 | Explorer v2: URL state, shareable views, chapter-preset buttons |
| 3.6 | Visual stage can pin teardown layer or explorer selection |
| 3.7 | **Three.js islands:** unit-cell / lattice viewer (CIF or hard-coded archetypes); lazy load |
| 3.8 | **SVG motion:** path-draw / staged reveals on process & stack diagrams |
| 3.9 | **Image slots:** captioned figures in chapters (license metadata in frontmatter) |
| 3.10 | Light shader/post look only if it serves readability (grain, selection) |

**Exit criteria:** At least two teardowns fully interactive; explorer presets; one Three.js structure demo; motion respects `prefers-reduced-motion`.

---

## Phase 4 — Industry world layer + link graph (3–5 weeks)

**Status: done (2026-07-10)** — chapters 19–22; Industry lab (chokepoints, landscape, costs, reading); external further-reading links; stage panels for costs/supply/landscape/sources.

**Outcomes:** HLM’s landscape / suppliers / geopolitics analogues + dense outbound/inbound links.

| ID | Task | Status |
|----|------|--------|
| 4.1 | Costs & scale chapter | done (`19-costs-scale.md`) |
| 4.2 | Supply & elements | done (`20-supply.md` + chokepoint table) |
| 4.3 | Landscape: standards, labs, producers | done (`21-landscape.md` + `landscape.ts`) |
| 4.4 | Filterable tables | done (`IndustryLab.tsx`) |
| 4.5 | Geopolitics / policy notes | done (policy strip + careful wording) |
| 4.6 | External further reading | done (sources ch. + reading tab) |
| 4.7 | Related chapter/record links | done (in-chapter Related blocks) |

**Exit criteria:** Report answers HLM question (3) on BOM/scale for materials systems, not only physics; major claims link out. **Met** for v1 industry layer.

---

## Phase 5 — Polish, trust, distribution (2–4 weeks)

**Status: done (2026-07-10)** — trust banner, print CSS, lazy instruments + dynamic three import, skip link, about/colophon REV 1.0, OG meta. Site audio deferred.

| ID | Task | Status |
|----|------|--------|
| 5.1 | Citation pass; indicative labeling | done (banner + Sources ch. + ledes) |
| 5.2 | Print / PDF stylesheet | done (`print.css`; browser print-to-PDF) |
| 5.3 | Performance: lazy 3D/visuals | done (`client:visible`; dynamic `import('three')`) |
| 5.4 | Accessibility: skip link, TOC labels, reduced motion | done (prior + skip link) |
| 5.5 | OG meta, about/colophon, REV | done (`/about`, REV 1.0) |
| 5.6 | Site audio | deferred |

**Exit criteria:** Ship-quality report people can trust and share. **Met** for v1 polish.

---

## Phase dependency graph

```
Phase 0 foundations
    ↓
Phase 1 spine (voice + template lock)
    ↓
Phase 2 family chapters  ←── majority of 10× length
    ↓
Phase 3 teardowns/instruments  (can start 2B in parallel)
    ↓
Phase 4 industry layer
    ↓
Phase 5 polish
```

Parallelism: **2A writing || 0.x visual component library**; **3.x teardowns || 2C writing**.

---

## Length budgeting — revised target (2026-07-29)

**The 50–80k word target is retired.** It was HLM-envy, not a reader need: a report nobody finishes is not deeper, just longer. The working cap is now **~12,000 words total**, and the quality bar moved from length to density — every added paragraph must carry a mechanism, a number, or a trade-off that changes a decision.

| Block | Words (actual) | Notes |
|-------|----------------|-------|
| Spine 00–08 | ~3.0k | Overview cluster; deliberately tight |
| Family chapters 09–17 | ~5.9k | ~550–800 each — deep enough to teach, short enough to read |
| World layer 18–22 | ~1.6k | Teardowns, costs, supply, landscape, sources |
| **Total** | **~10.5k** | ~1.5k headroom under the cap |

**Spend the remaining headroom on:** chapters 19–22 (costs, supply, landscape are still thin at ~230–330 words each), then stop. Depth beyond that belongs in material records and instruments, not prose.

---

## Editorial rules (enforce every phase)

1. **Three questions** appear in intro and guide editing.  
2. Every chapter starts with **Takeaways** (one bold paragraph, decision-dense).  
3. Define terms at first use; prefer concrete parts and processes.  
4. Numbers: source or mark **indicative**.  
5. No chapter without **trade-off** and **scale/cost** touch.  
6. Visual stage always shows *something* for the active chapter (never empty).  
7. Ban list: revolutionary, game-changing, unlock synergy, curriculum CTAs, unrelated software essays.

---

## Metrics (are we HLM-like yet?)

| Metric | Target |
|--------|--------|
| Full-report scroll time | Multi-hour / multi-session, not 15 min |
| Chapter count with Takeaways | ≥ 15 |
| Interactive instruments | Explorer + ≥2 teardowns |
| Design | Warm paper system, contents, visual stage |
| Skim test | Reader can skim only Takeaways and still learn the map |

---

## Immediate next step (Phase 0 kickoff)

1. Implement `ReportLayout` + warm paper tokens.  
2. Move spine into MDX with one **gold-standard sample chapter** (e.g. “Metals & alloys” or “What a material is”) written fully in HLM takeaways style.  
3. Stop iterating homepage-only rewrites; **grow chapter files**.

---

## Risk register

| Risk | Mitigation |
|------|------------|
| Endless rewrite of intro | Freeze spine after Phase 1; only fix errors |
| Unsourced claims | Indicative label + sources chapter |
| Scope explosion | Phase 2 waves; ship 2A before 2D |
| Visuals block writing | SVG placeholders allowed; upgrade later |
| Burnout on 50k words | Outline-first; takeaways before body |

---

## Summary

Matching Humanity’s Last Machine means **report architecture + takeaways discipline + visual twin + industry layers + book-length component chapters**. This plan sequences that work so the site becomes an extensive materials deep dive rather than a polished short essay.
