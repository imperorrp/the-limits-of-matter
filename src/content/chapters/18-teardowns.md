---
chapterId: teardowns
title: Teardowns
tocLabel: Teardowns
order: 18
visual: extreme
status: published
takeaways: "Real products are materials stacks. A turbine blade is crystal + cooling + bond coat + ceramic TBC. A cell is foils, coatings, separator, electrolyte, and can. A power package is die + interconnect + thermal substrate. Every layer has a job, a material, and a way it dies."
summary: Interactive layered products.
---

The report so far treated **families** and **properties**. Teardowns reverse the view: start from a part people recognize and peel it into materials decisions.

### How to read one

The [teardown tool](/tools/teardowns/) has all three. Working through one takes four steps:

1. Pick a teardown (blade, cell, or package).  
2. Click a layer in the diagram or the list.  
3. Read the role, material, and why it fails.  
4. Follow **Open record** when a related datasheet exists.

These sketches are teaching models, not OEM drawings. Dimensions are symbolic; chemistry is indicative.

### The pattern all three share

Peel any of these stacks and the same structure appears: **a functional layer that does the headline job, and a supporting cast that exists entirely to keep it alive.**

- A turbine blade's superalloy is the load-carrying layer, but it survives above its own melting point only because a ceramic thermal barrier insulates it, a bond coat glues that ceramic on and grows a protective oxide, and internal channels bleed compressor air through the wall.
- A cell's cathode stores the energy; the separator, binder, current-collector foils, and can are all inactive mass whose job is to stop the active materials from destroying each other.
- A power package's die switches the current; everything above and below it exists to remove heat and absorb the expansion mismatch that removing heat creates.

Two lessons fall out of that pattern, and they are the ones worth carrying away.

**The interface is usually the part that fails, not the material.** Thermal barrier coatings spall at the bond-coat oxide. Cells die at the electrode-electrolyte interphase. Packages crack at solder joints. Every datasheet in this report describes a bulk material; every teardown reveals that the bulk was rarely the problem.

**Inactive mass is a design budget.** Improving a cell often means making the separator thinner or the can lighter rather than touching the chemistry at all. It is the same reason blade cooling channels and package substrates get engineering attention out of all proportion to their glamour.

### Why this matters

Procurement and design arguments often collapse a stack into one brand name (“Inconel,” “NMC,” “SiC module”). Layer thinking restores the real trade-offs: adhesion, thermal resistance, inspectability, and which interface dies first.

### Related chapters

- [Metals](#metals) · [Electronic](#electronic) · [Energy](#energy) · [Extreme](#extreme)  
- [Lab → product](#scale)  
