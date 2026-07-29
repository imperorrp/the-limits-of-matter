# Roadmap — The Limits of Matter

Where the site goes next: more depth, better instruments, and graphics that teach
something no paragraph can. Written to be argued with, not followed blindly.

---

## Where it stands (July 2026)

| | Status |
|---|---|
| Report | 23 chapters, ~10.5k words, capped at ~12k by choice |
| Records | 32 materials (24 structural + 8 functional) |
| Tools | 4, each on its own page: explorer, teardowns, lattices, industry tables |
| Data | Hand-curated TypeScript. Indicative values, no per-number citations yet |
| Graphics | SVG stage figures, one Three.js lattice viewer |

**The honest gap.** The writing and the information architecture are now decent. The
*graphics* are not yet doing real work — most stage figures are labelled boxes with
arrows, which is a diagram of a sentence rather than a picture of a mechanism. That is
the biggest single lever left.

---

## The gimmick test

Every visual below has to pass three questions before it gets built. Most "impressive"
web graphics fail at least one.

1. **Does it teach something the text cannot?** A rotating cube that shows nothing the
   caption didn't already say is decoration. A dislocation gliding through a lattice
   teaches, in four seconds, the thing that takes two paragraphs and still doesn't land.
2. **Would a materials engineer nod or wince?** Glossy chrome spheres for "atoms" and
   lens flare on a phase diagram make the site less credible, not more. The aesthetic to
   aim for is *scientific instrument*, not *product launch*.
3. **Does it survive being still?** If it only works as an animation loop, it is a
   screensaver. Good figures are readable frozen, and better when you touch them.

**Permanent ban list:** glassmorphism, bloom, particle confetti, glossy PBR metal,
purple-to-blue gradient anything, rotating logos, physics-toy playgrounds with no lesson.

---

## 1. Graphics that teach — Three.js

Ranked by teaching value per unit of effort. All lazy-loaded, all with a static fallback,
all respecting `prefers-reduced-motion`.

### 1.1 Dislocation glide — *the single highest-value visual on this list*

**Effort: medium. Impact: very high.**

An edge dislocation moving through a lattice under shear. This one animation explains why
metals yield instead of shattering, why work hardening happens, and why a "perfect"
crystal is 100× stronger than the real thing. It is the central mechanism of the metals
chapter and currently exists only as prose.

- Show the extra half-plane, let the user drag a shear slider, watch the dislocation
  step through one atomic spacing at a time.
- Then the payoff: **add obstacles.** Drop in solute atoms and precipitates and watch the
  line bow between them (Orowan looping) before breaking through. That *is* alloy design,
  visualized — solid-solution and precipitation hardening in one interaction.
- Closing state: raise the dislocation density until lines tangle. That's work hardening.

### 1.2 Scale zoom: atom → grain → part

**Effort: medium-high. Impact: high.**

A continuous scrubber from unit cell (0.4 nm) to grain structure (10 µm) to a finished
component (10 cm) — nine orders of magnitude on one slider. Materials science lives across
scales and readers consistently lose the thread between them. Do it once, well, and reuse
it in the structure, processing, and testing chapters.

Implementation: nested LOD scenes with cross-fades at scale thresholds; a persistent
readout showing the current scale bar. Don't fake continuity you can't render — a clean
cross-fade with an honest scale bar beats a stuttering "infinite zoom."

### 1.3 Slip systems: why aluminium bends and magnesium cracks

**Effort: low-medium. Impact: high.**

Highlight the close-packed planes in FCC (twelve slip systems, ductile) against HCP
(basal slip dominant, limited, brittle). Same viewer as the existing lattice tool with
plane-highlighting added — high value for modest work, and it makes the existing lattice
page much more than a shape gallery.

### 1.4 Turbine blade cutaway

**Effort: high. Impact: high (it's the signature artifact).**

The teardown chapter's hero, in 3D: internal cooling channels, film-cooling holes, the
TBC/bond-coat/superalloy stack, with a slice plane the reader drags through the aerofoil.
Overlay a false-colour temperature field to show why the metal survives above its own
melting point. Pairs with a shader (§3.2).

### 1.5 Crack-tip theatre

**Effort: medium. Impact: medium-high.**

Three side-by-side panels of a crack meeting: brittle ceramic (straight through),
transformation-toughened zirconia (phase change squeezes it shut), and a fibre composite
(deflection and bridging). The ceramics chapter's "brittleness is negotiable" argument
becomes obvious.

### 1.6 Deferred / probably not

- Full molecular dynamics in the browser — cost is real, teaching value is low.
- A "build your own alloy" sandbox — sounds fun, teaches nothing without real physics behind it.
- VR/AR anything.

---

## 2. Graphics that teach — SVG and Canvas

Cheaper, sharper, printable, and often *better* than 3D. Most of the wins are here.

### 2.1 The interactive stress–strain curve

**Effort: low. Impact: very high.** Probably the best value item in this whole document.

One curve, and as the reader scrubs along it, a microstructure panel shows what is
happening: bonds stretching elastically, dislocations breaking loose at yield, the forest
hardening, necking, void coalescence, fracture. Toggle between a ductile metal, a brittle
ceramic, and an elastomer to show how differently the same axes can behave.

This single figure carries chapters 03, 04, and 06.

### 2.2 TTT diagram with a draggable cooling path

**Effort: medium. Impact: high.**

Drag a cooling curve across a time–temperature–transformation diagram for steel and watch
the resulting microstructure change: slow gives pearlite, faster gives bainite, a quench
gives martensite. Heat treatment is the single most under-appreciated lever in metals, and
this is the classic way to make it click.

### 2.3 Periodic table as a heatmap

**Effort: low-medium. Impact: high, and very shareable.**

The same table recoloured by: crustal abundance, price per kilogram, melting point, supply
concentration, and year discovered. The abundance-versus-price comparison alone makes the
"geology is not security" argument from the supply chapter in one glance.

### 2.4 Supply chain Sankey

**Effort: medium. Impact: medium-high.**

Ore → refining → separation → component, with the flow width showing tonnage and the
colour showing geographic concentration. Do neodymium properly first rather than five
elements badly.

### 2.5 Cost waterfall

**Effort: low. Impact: medium.**

Where the money actually goes for one kilogram of finished part: raw element, refining,
melting, forming, machining, inspection, scrap. Carbon fibre and titanium both tell a
brutal story (buy-to-fly), and it grounds the costs chapter in something visual.

### 2.6 Weibull / flaw-size playground

**Effort: low. Impact: medium.**

Change the flaw distribution, watch ceramic strength scatter widen and the design
allowable fall. Makes the "strength is a distribution, not a number" point tangible.

### 2.7 Motion discipline for existing SVG figures

Scroll-triggered path-draw on process chains, staged reveals on stack diagrams. Rules:
under 600 ms, ease-out only (no bounce — a data mark must never overshoot its own value),
plays once, fully static under reduced motion.

---

## 3. Shaders — three legitimate uses

Shaders earn their place when they show a *field* — something continuous that varies over
a surface. That is genuinely hard to do any other way.

### 3.1 Paper grain (ambient)

A very low-amplitude noise over the warm background, sub-2% opacity. Adds tactility to the
paper metaphor. Must be invisible when you look for it. One afternoon.

### 3.2 Thermal field on the blade

False-colour temperature across a component surface, with the gradient through the TBC
made visible. Physically motivated, immediately legible, and it makes §1.4 land. Use a
perceptually uniform colormap (viridis/inferno class) — **never** rainbow, which invents
boundaries that aren't in the data.

### 3.3 EBSD-style orientation colouring

Colour each grain of a polycrystal by crystallographic orientation, the way real electron
backscatter diffraction maps do. Teaches texture and anisotropy, and has the pleasant
property of looking exactly like the instrument output a materials engineer already knows.

### 3.4 Bonus: computed diffraction pattern

Take the lattice the reader is rotating and show its diffraction pattern updating live
(structure factor / FFT). This answers "how do we even know the atoms are arranged like
that?" — the epistemology of the field, which almost no popular treatment covers.

**Not doing:** screen-space bloom, chromatic aberration, "energy field" backgrounds,
raymarched blobs. They read as a demoscene, not an instrument.

---

## 4. New instruments

### 4.1 Selection wizard (Ashby method, made usable)

*"I need something stiffer than 100 GPa, under 3 g/cm³, working at 300 °C, below $100/kg."*
Sliders narrow the record set live; survivors stay lit on the chart. This is what materials
selection actually is, and it turns the explorer from a chart into a tool people return to.

### 4.2 "Why did it fail?" decision tree

Start from a symptom — cracked at a hole, snapped after months of vibration, went brittle
in the cold, deformed slowly under steady load — and walk to the mechanism, with a real
example and links to the chapter. Failure analysis is how practitioners actually think.

### 4.3 Unit and property calculator

Specific strength, specific stiffness, thermal shock resistance, and the material indices
(σ/ρ, E^½/ρ) that make Ashby lines mean something. Small, useful, keeps engineers on site.

---

## 5. Content growth (inside the 12k cap)

The word cap stays. Growth happens in **records and case studies**, not chapter bloat.

- **Chapters 19–22** are still thin (~230–330 words). Bring them to ~500 with the remaining headroom, then freeze the prose.
- **Records 32 → 60.** Cheap now that the schema is proven: tungsten, copper, magnesium alloys, Si₃N₄, soda-lime and borosilicate glass, concrete, wood, PICA, CMSX-4, NMC vs LFP cathodes, solid electrolytes, GaAs, InP, Nitinol, PTFE, epoxy.
- **Case studies as separate pages** — long-form, outside the chapter cap: the 787 wing box, the F1 carbon brake, the SPARC magnet, a smartphone chassis. Each is a materials argument end to end.
- **A "how we know" chapter or page** — SEM, TEM, XRD, DSC, tensile frames: the instruments behind every number on the site. Almost nobody writes this for outsiders, and it pairs perfectly with §3.4.

---

## 6. Data and trust

The single biggest credibility upgrade available.

1. **Per-property citations.** Move records to JSON with `{ value, unit, source, checked }` per property, validated by a Zod schema at build. A number without provenance should fail the build.
2. **Materials Project + OPTIMADE at build time.** Free API key, cached locally. Computed properties (elastic constants, bandgaps, formation energies) arrive with a real reference instead of a hand-typed figure.
3. **Real crystal structures.** Pull CIFs from the Crystallography Open Database so the lattice viewer shows *measured* structures rather than idealized archetypes — this also unlocks §3.4.
4. **"Last checked" dates** on everything supply- and cost-related. That data ages in months, and a visible date is more honest than a silent stale number.
5. **A changelog page.** Corrections logged in public is the cheapest trust signal there is.

---

## 7. Craft and identity

- **Typography.** The body face is currently Inter — competent and extremely common, which is part of why generic AI-built sites all look alike. A distinctive text face would do more for the "state of the art" feel than any shader. Worth a deliberate decision.
- **Per-record social images** generated at build (satori/resvg) so a shared material link previews as a datasheet card.
- **Search** via pagefind (static, no server) once records pass ~50.
- **Dark mode audit** across the new pages and charts.
- **Performance budget:** the report must stay readable with JavaScript disabled or slow. Every 3D scene is an enhancement, never a dependency.

---

## Suggested order

Sequenced by value per unit of effort, not by what's most fun to build.

| Wave | Work | Why first |
|------|------|-----------|
| **A** | Stress–strain explorer (§2.1) · slip-system highlighting (§1.3) · periodic heatmap (§2.3) | Highest teaching value, lowest effort, uses the SVG skills already in the codebase |
| **B** | Data pipeline (§6.1–6.2) · records to 60 (§5) | Everything downstream is more credible once numbers carry sources |
| **C** | Dislocation glide (§1.1) · TTT cooling path (§2.2) | The two mechanisms readers most need to see move |
| **D** | Selection wizard (§4.1) · case studies (§5) | Turns a report into a tool people come back to |
| **E** | Blade cutaway + thermal shader (§1.4, §3.2) · EBSD colouring (§3.3) | The showpiece — worth doing only once the fundamentals are solid |

**Do not** start at wave E because it looks the coolest. A site with a gorgeous blade
render and uncited numbers is exactly the thing this project is trying not to be.
