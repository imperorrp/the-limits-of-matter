---
chapterId: composites
title: Composites and architectures
tocLabel: Composites
order: 12
visual: composites
status: published
takeaways: "Composites put stiff, strong reinforcements where the load goes and matrix where it doesn’t, so architecture is the property set. Continuous carbon-fiber polymer laminates dominate aerospace lightweighting; ceramic-matrix and carbon-carbon own hot structure. Anisotropy is a feature: design the layup. Cost, damage tolerance, inspection and joining, not peak fiber strength, usually decide programs."
summary: Fiber architectures, laminates, CMCs, C/C.
---

A composite combines constituents so the **system** outperforms either alone for a job. The classic case is continuous fibers in a matrix.

### Polymer-matrix composites (PMCs)

Carbon, glass, or aramid fibers in epoxy or thermoplastic matrices. Specific stiffness and strength can leave bulk metals behind for wings, spars, and pressure vessels.

**Design is anisotropic on purpose.** Quasi-isotropic laminates approximate metal-like in-plane behavior at a weight cost; tailored layups save mass when loads are known.

### Ceramic- and carbon-matrix systems

- **SiC/SiC** and related CMCs: toughness via fiber bridging at temperatures polymers cannot survive.  
- **Carbon-carbon**: reentry and brake disks; oxidation protection is the silent problem.  

### What “architecture” includes beyond fibers

- Sandwich cores  
- Lattice / metamaterial geometries  
- Coatings and thermal barrier stacks (materials systems, not single grades)  

### Processing

Prepreg layup, resin transfer molding, filament winding, automated fiber placement, pyrolysis routes for C/C and some CMCs. Voids, fiber wrinkles, and cure cycles dominate quality.

### The numbers that actually govern a layup

A unidirectional tape datasheet is close to a best case that no real structure sees. Three knockdowns stand between it and a certified part:

1. **Direction.** Real loads are rarely one-directional, so plies are stacked at 0°, ±45° and 90°. A quasi-isotropic laminate behaves acceptably in every in-plane direction and, in exchange, delivers a fraction of the fiber's headline strength, because only the plies aligned with the load are pulling hard.
2. **Holes.** Structures need fasteners, and a hole in a laminate cannot yield to blunt its own stress concentration the way a metal does. **Open-hole compression** is often the number that actually sizes the skin.
3. **Hot and wet.** Epoxy absorbs moisture and softens as it warms. Design allowables are quoted after conditioning at temperature, and matrix-dominated properties (compression, shear) take the visible hit while fiber-dominated tension barely notices.

The unifying idea: **fibers set tension, the matrix sets everything else**. Compression, shear, and damage tolerance are matrix and interface problems, which is why resin chemistry and cure quality decide programs that appear, on paper, to be about fiber grade.

### Testing and allowables

Notched strength, impact, compression after impact, interlaminar toughness, and environmental conditioning matter as much as unnotched tension. Certification culture is heavy, for good reason.

The signature failure mode is **barely visible impact damage**: a dropped tool leaves a surface mark you can hardly see while delaminating layers underneath, and compression strength through that zone can fall sharply. Hence compression-after-impact as a standard test, and hence ultrasonic inspection rather than a visual walkaround.

### Limits

- Delamination and barely visible impact damage  
- Hot/wet property knockdowns  
- Repair and joining complexity  
- Raw fiber and autoclave/capital cost  
- End of life: thermoset laminates cannot be remelted, so recycling means pyrolysis or grinding, and both recover fiber worth less than it cost  

### Cost and scale

Composite economics are dominated by **time in expensive machines**. Prepreg must be stored cold, laid up in sequence, then cured for hours in an autoclave, a pressure vessel that is the bottleneck of any high-rate program. Two escape routes are live in industry:

- **Out-of-autoclave** resins that cure under vacuum bag pressure alone, trading a little void performance for an enormous capital saving.
- **Thermoplastic matrices** (PEEK, PEKK) that can be melted, formed in minutes, welded rather than bolted, and in principle reprocessed. They are attractive precisely because they turn a chemical cure into a physical cycle.

Automated fiber placement raises deposition rate but not the cure clock, so the industry's rate problem is chemistry as much as robotics. The through-line: aerospace tolerates the cost because a kilogram saved on a widebody is worth roughly a million dollars of fuel over its service life; automotive, without that arithmetic, mostly does not.

### Related records

- [CFRP](/materials/cfrp) · [T1100](/materials/t1100) · [Kevlar](/materials/kevlar)  
- [SiC/SiC](/materials/sicsic) · [Carbon-carbon](/materials/cc) · [Dyneema](/materials/dyneema)  

### Mini case

An aircraft wing skin is a **stacking sequence** and a damage-tolerance plan, not a single “carbon fiber” datasheet line.
