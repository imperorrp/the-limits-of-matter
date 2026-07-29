---
chapterId: electronic
title: Electronic materials
tocLabel: Electronic
order: 13
visual: electronic
status: published
takeaways: "Electronic materials are defect-and-interface engineering at extreme purity. Silicon remains the volume platform; SiC and GaN take high-voltage and high-frequency power jobs silicon does inefficiently. 2D materials and diamond are real research frontiers with manufacturing gaps. Cost tracks crystal growth, yield, and packaging thermomechanics—not the scarcity of sand."
summary: Semiconductors, wide-bandgap, interfaces.
---

A chip is a materials stack that happens to compute. Band structure sets what is possible; **defects and interfaces** set what ships.

### Silicon

Electronic-grade silicon is single-crystal, extraordinarily pure, wafered and polished, then built with oxides, metals, and dielectrics. Moore’s era was lithography *and* materials integration. Packaging and thermal paths are now as strategic as transistor pitch.

### Wide-bandgap: SiC and GaN

Higher critical fields enable efficient power conversion (EVs, chargers, grid). Crystal growth defect density, epitaxy, and reliability under high field/temperature dominate roadmaps—not slogan bandgaps alone.

### Beyond the incumbents

- **Ga₂O₃, diamond** — research and niche devices  
- **2D semiconductors** (e.g. MoS₂) — physics playground; integration is the bottleneck  
- **Transparent conductors, piezoelectrics, dielectrics** — each with process-sensitive microstructure  

### Processing culture

Czochralski growth, float-zone specialties, epitaxy, implantation, CMP, contamination control. Yield is a materials statistic.

### The purity and defect ladder

Nothing else humans manufacture is this clean. Electronic-grade silicon is purified to around eleven nines — roughly one foreign atom per hundred billion — and then pulled as a single crystal with essentially no dislocations at all. That combination, not the bandgap, is silicon's real moat.

The contenders are all somewhere behind on that ladder, and their commercial history is largely the story of climbing it:

- **SiC** spent decades held back by *micropipes* — hollow pinholes threading the crystal, each of which kills any device it touches. Driving that density down toward negligible levels is what turned SiC from a curiosity into the EV inverter standard.
- **GaN** is mostly grown on foreign substrates (silicon, SiC, sapphire) because native GaN crystals are so hard to make. The lattice mismatch leaves dislocation densities many orders of magnitude above silicon's — tolerable for LEDs and lateral transistors, still a limit for vertical high-voltage devices.
- **2D semiconductors** have no defect-density problem in a flake and every defect-density problem in a wafer.

### Packaging: where the heat and the stress actually are

Modern limits are increasingly outside the transistor. A die sits in a stack of materials with mismatched thermal expansion, so every power cycle works the joints — solder, die-attach, underfill, substrate. Failures show up as cracked joints and delamination long before the silicon itself is tired.

This is why wide-bandgap devices raise the stakes: they run hotter and switch faster, so the package must remove more heat through the same small footprint while surviving larger thermal swings. Silver sintering, copper clips, and ceramic substrates all exist because the semiconductor got ahead of its packaging.

### Limits

Defect-driven leakage and reliability, thermal budgets, electromigration in metals, mechanical stress in packages, supply of specialty substrates and chemicals.

### Cost and scale

Cost tracks **crystal growth difficulty and wafer diameter**, and both compound. A 300 mm silicon wafer is a commodity because the industry spent decades amortizing it; SiC has been climbing from 150 mm to 200 mm precisely because a larger disc spreads fixed per-wafer processing costs over more dies.

Yield is the hidden multiplier. A defect density that costs a few percent of dies on a small chip can make a large chip essentially unmanufacturable, since a big die is a bigger target. That is the arithmetic behind chiplets: cut the design into smaller pieces, each of which is likelier to be born perfect, then reassemble in the package — moving the hard problem, once again, from the silicon to the packaging.

### Related records

- [Silicon](/materials/silicon) · [GaN](/materials/gan) · [SiC](/materials/sic)  
- [MoS₂](/materials/mos2) · [Diamond](/materials/diamond) · [Bi₄Br₄](/materials/bi4br4)  
