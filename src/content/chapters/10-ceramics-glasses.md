---
chapterId: ceramics
title: Ceramics and glasses
tocLabel: Ceramics & glasses
order: 10
visual: ceramics
status: published
takeaways: "Ceramics are stiff, hard, and often heat- or wear-resistant, but crack-sensitive, so design is about flaws rather than average strength. Structural grades are usually powder-processed and sintered; electronic and optical grades may be single crystals. Glasses are amorphous silicates (and others) with formability as the superpower. SiC, oxides, and ultra-high-temperature ceramics each own different temperature and environment niches."
summary: Structural and functional ceramics; flaw-sensitive design.
---

Ceramics (oxides, carbides, nitrides, and related compounds) and inorganic glasses cover armor, bearings, furnace parts, electronics packages, and the transparent skins of buildings and devices.

### Why they behave differently from metals

Strong directional bonding → high stiffness and melting points, limited dislocation plasticity at room temperature. Strength is often controlled by **the largest flaw**, not by a classic yield point. Weibull statistics and proof testing appear for a reason.

### Subclasses

| Class | Role |
|-------|------|
| **Structural ceramics** (SiC, Si₃N₄, Al₂O₃, ZrO₂ systems) | Wear, armor, high-T structure |
| **Ultra-high-temperature ceramics** (e.g. HfC families) | Hypersonic / extreme heat research |
| **Glasses** | Forming, transparency, chemical durability |
| **Glass-ceramics** | Controlled crystallization for strength/expansion |

Silicon carbide is a double agent: structural ceramic **and** wide-bandgap semiconductor, depending on form and purity.

### Processing

- Powder synthesis → shaping (press, slip cast, extrude) → **sinter** or hot-press  
- Reaction bonding, CVD coatings, and single-crystal growth for specialty grades  
- Residual pores and grain-boundary phases dominate toughness and strength scatter  

### Testing notes

Flexural strength is common (tension is hard on brittle samples). Fracture toughness, hardness, thermal shock, and oxidation rates matter as much as a single strength number.

### Reading a brittle strength number

A ceramic does not have "a" strength. It has a distribution, because failure starts at whichever flaw is worst, and a bigger part holds more chances of containing a bad one. Two consequences follow, and both bite in practice:

- **Strength falls as volume rises.** A bend bar tested in the lab stresses a few cubic millimetres. A furnace tube stresses litres. Scaling the bar's number onto the tube is the classic way to lose a part.
- **Scatter is a material property.** The Weibull modulus *m* describes how tight the distribution is, roughly 5–15 for typical structural ceramics, where a well-behaved metal effectively has no equivalent worry. Low *m* means design to a low percentile, not to the mean.

**Proof testing** is the honest response: load every part above its service stress, and the ones that survive have demonstrably no flaw larger than that stress implies. You buy reliability by deliberately breaking some inventory.

### Toughening: brittleness is negotiable

Ceramics cannot yield much, but cracks can still be made to work for their passage:

| Trick | Mechanism | Seen in |
|-------|-----------|---------|
| Transformation toughening | Crack tip triggers a phase change that expands and squeezes the crack shut | Zirconia (3Y-TZP) |
| Fiber bridging | Weak interface deflects the crack sideways; fibers hold the faces together | SiC/SiC composites |
| Surface compression | Cracks cannot open through a compressive skin | Chemically strengthened (ion-exchanged) glass |

Ion-exchanged cover glass is the everyday case: swapping smaller sodium for larger potassium ions in a hot salt bath leaves a compressive layer tens of microns deep, so scratches must first overcome that stress before they run.

### Cost and scale

The powder is rarely the expensive part. **The firing is.** Sintering a dense oxide runs hours near 1,450 °C; hot-pressing boron carbide or a UHTC means a batch cycle above 2,000 °C with a press tied up for the duration. That is why armor plate and hafnium carbide parts cost what they do while dental zirconia, which sinters comparatively low and in volume, does not.

Two practical rules follow. **Shape before firing**, because machining a sintered ceramic requires diamond tooling and can cost more than the blank. And **batch beats bespoke**: processes that fill a kiln (pressureless sintering) scale down the cost curve in a way that press-per-part routes never will.

### Limits

Brittle fracture, thermal shock, oxidation of non-oxides, and difficult joining to metals. Design often uses compression, prestress, or composite architectures (e.g. SiC/SiC).

### Related records

- [Silicon carbide](/materials/sic) · [B₄C](/materials/b4c) · [ZrO₂-TZP](/materials/ztp)  
- [HfC](/materials/hfc) · [SiC/SiC](/materials/sicsic) · [Diamond](/materials/diamond)  
