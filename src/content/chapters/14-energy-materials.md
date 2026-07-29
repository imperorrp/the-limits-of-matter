---
chapterId: energy
title: Energy materials
tocLabel: Energy
order: 14
visual: energy
status: published
takeaways: "Batteries, magnets, and superconductors store or shape energy in matter. Performance is a surface in composition–structure–temperature–field space that degrades with cycling. Rare-earth magnets and lithium/transition-metal cathodes couple technology to mining and refining. Superconducting tape (REBCO) is a manufacturing and mechanics problem as much as a Tc headline."
summary: Batteries, permanent magnets, superconductors.
---

Energy materials are judged by **how much energy or field they handle per mass, volume, cost, and lifetime**, not by a single tensile number.

### Batteries (sketch)

Electrodes host ions; electrolytes transport them; interfaces form and evolve (SEI and friends). Cathode crystal chemistry (NMC, LFP, …), anode choices (graphite, silicon blends), and electrolyte stability set energy density and safety. Degradation, not day-one capacity, decides products.

### Permanent magnets

**NdFeB** and related rare-earth magnets enable compact motors (EVs, robots, wind). Coercivity, remanence, and high-temperature stability track microstructure and dysprosium/terbium strategies. Supply geography is part of the datasheet.

### Superconductors

Cuprates (YBCO/REBCO) and other systems carry lossless current below critical temperature, field, and current density. Fusion and high-field magnets care about **tape length, joints, mechanical strain, and cost per kiloamp-meter**, not only laboratory Tc records.

### What actually degrades in a cell

Day-one capacity is a marketing number; the engineering number is what remains after a thousand cycles and five summers. Three mechanisms do most of the damage:

- **Interface growth.** Every charge cycle grows the solid-electrolyte interphase on the anode slightly, consuming lithium inventory permanently. This runs on the clock as well as the cycle counter, which is why a battery ages sitting in a warm garage.
- **Mechanical fatigue of the cathode.** Layered oxides breathe as lithium leaves and returns. Particles microcrack, lose electrical contact, and expose fresh surface to the electrolyte.
- **Lithium plating.** Charge too fast or too cold and lithium deposits as metal on the anode instead of intercalating: capacity loss at best, a dendrite and a short at worst. It is why fast-charge maps are conservative below freezing.

The chemistry choice is a direct trade against these. **LFP** gives up energy density for a robust phosphate framework that cycles longer, tolerates abuse better, and contains no cobalt or nickel, which makes it a supply-chain decision as much as an electrochemical one. **High-nickel NMC** buys energy density back and spends it on thermal margin and cathode cost. Silicon in the anode raises capacity substantially and expands enormously on lithiation, so it is blended in small fractions rather than used neat.

### Other functional energy materials

Thermoelectrics, fuel-cell catalysts, hydrogen storage media, phase-change thermal storage, each with its own kinetic and durability story.

### Cost and scale

Energy materials are the clearest case in this report of **cost following process learning rather than element scarcity**. Lithium-ion pack prices fell by roughly an order of magnitude over the 2010s without any new element entering the cell. The gains came from bigger factories, better yields, thinner inactive layers, and cathode chemistry that used less of the expensive metals.

Where cost is *not* falling that way, look for a chokepoint that is chemical rather than mechanical:

- **Magnets** price off neodymium and, worse, the heavy rare earths (dysprosium, terbium) added for high-temperature coercivity. The separation chemistry that isolates them is the bottleneck, hence grain-boundary diffusion techniques that place dysprosium only where it is needed.
- **Superconducting tape** is quoted in dollars per kiloamp-metre, not per kilogram, because what you are buying is current-carrying capacity along a length. Grid parity with copper sits near $10/kA·m; fusion demand is the volume that may finally walk ReBCO down that curve.

### Related records

- [NdFeB](/materials/ndfeb) · [YBCO](/materials/ybco)  
- [UiO-66 MOF](/materials/uio66) · [MXene](/materials/mxene)  

### Mini case

A humanoid joint motor’s torque density is an **actuator + magnet + thermal** materials stack, exactly the kind of BOM thinking [HLM-style reports](https://humanityslastmachine.com) apply to robots.
