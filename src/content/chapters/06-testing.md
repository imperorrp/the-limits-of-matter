---
chapterId: testing
title: How materials are tested
tocLabel: Testing
order: 6
visual: testing
status: published
takeaways: "Development is a loop: define the job in numbers, make candidates, check what you made, test what the job needs, iterate, then freeze a repeatable process. Tension is only the start; fatigue, creep, toughness, and environment usually decide life. Standards exist so two labs can mean the same number. Misaligned length scale (pretty TEM of the wrong defect) is a classic way to fool yourself."
summary: Characterization and mechanical/functional testing.
---

### The loop

1. **Define the job**: load, temperature, medium, lifetime, cost, joinability, inspectability.  
2. **Make** candidates.  
3. **Characterize**: did you make what you think you made?  
4. **Test** properties that match the job.  
5. **Iterate.** If it becomes a product, **freeze** a process window and argue with reliability.

### Characterization matches length scale

| Question | Typical tools |
|----------|----------------|
| Which phases? | XRD, sometimes neutrons |
| Grains, inclusions, cracks? | Optical, SEM |
| Fine precipitates, defects? | TEM, APT |
| Chemistry at surfaces/interfaces? | EDS, XPS, EELS, SIMS |
| 3D porosity / damage? | X-ray CT |

If the failure is a millimeter inclusion and you only image nanometre precipitates, you will write a confident wrong story.

### Mechanical tests (structural jobs)

- **Tension**: yield, UTS, elongation, modulus (with care).  
- **Hardness**: a fast map, but not a substitute for tensile data.  
- **Fatigue**: life under cyclic load, sensitive to surface finish and inclusions.  
- **Creep**: slow deformation at temperature under load.  
- **Fracture toughness**: behavior with a crack already present (*K*<sub>Ic</sub>, *J*, etc.).

### Functional tests

Electronic, magnetic, thermal, and battery materials add resistivity, mobility, critical current, BH curves, conductivity, capacity fade, and more, each with its own ways of producing optimistic datasets.

### Standards

ASTM, ISO, EN and company specs exist so that “500 MPa” means a comparable test. Always note method when precision matters.

### Related

- [How materials are made](#process)  
- [Lab → product](#scale)  
- [Methods notes](/methods) (pipeline expansion)  
