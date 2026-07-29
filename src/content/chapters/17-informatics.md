---
chapterId: informatics
title: Computation and materials informatics
tocLabel: Informatics
order: 17
visual: informatics
status: published
takeaways: "Computation narrows the search; it does not ship a process window. CALPHAD and thermodynamic databases are quietly productive. DFT estimates stability and elastic properties for crystals. Crystal plasticity and damage models link structure to continuum response when parameterized honestly. Machine learning inherits training-data holes, so pair it with experiments that can falsify fast. Databases (Materials Project, OPTIMADE, AFLOW, OQMD, NOMAD) are instruments, not oracles."
summary: Models, data, and closed-loop discovery.
---

### What actually gets used

| Tool family | Typical use |
|-------------|-------------|
| **CALPHAD** | Phase equilibria, solidification paths |
| **DFT / atomistics** | Formation energies, moduli, some defects |
| **Continuum / meso** | Stress, plasticity, fracture, process models |
| **ML on materials data** | Candidate ranking, surrogate models |
| **Open databases** | Screening, reproducibility, teaching |

### Closed loops beat slideware

The useful modern pattern: propose → make small → characterize → update model → repeat. High-throughput experiment and automated labs amplify that loop. Without synthesis and metrology, “AI for materials” is a literature remix.

### What the open databases actually contain

Knowing the shape of the data prevents most misuse. The large computational repositories are overwhelmingly **DFT on perfect periodic crystals at zero temperature and zero pressure**. That is an enormous, genuinely useful body of work, and it is a specific thing:

| The database has | The database does not have |
|------------------|----------------------------|
| Formation energies, stability vs the convex hull | Whether a process route can reach that phase |
| Elastic constants of the ideal lattice | Yield strength of a real polycrystal with defects |
| Band structures and computed gaps | Carrier mobility in your actual wafer |
| Millions of candidate compounds | Whether anyone has ever synthesised one |

Two mismatches catch newcomers. Standard DFT approximations **systematically underestimate bandgaps**, often substantially, so a screening list ranked on raw computed gaps needs correction before it means anything. And a compound sitting slightly above the convex hull is not necessarily useless; diamond is metastable too. Stability data tells you where equilibrium points, not what a kinetically trapped process can deliver.

### Limits of computation

- Metastable processing paths missing from equilibrium diagrams  
- Defect kinetics and interfaces harder than perfect crystals  
- Property distributions and rare failure modes  
- Cost, joinability, regulation: none of them appear in the Hamiltonian  

### Cost and scale

The economics here are the inverse of everything else in this report: **computation is cheap and getting cheaper; making and measuring the candidate is not**. Screening a million compounds is a compute budget. Synthesising ten of them, in phase-pure form, and characterising them properly is a year of laboratory work.

That asymmetry sets the strategy. Value accrues to whoever shortens the *experimental* half of the loop: automated synthesis platforms, high-throughput characterisation, and the unglamorous discipline of recording failed syntheses, which are missing from the literature and therefore missing from every model trained on it. A screening pipeline that proposes candidates faster than a lab can falsify them has moved the bottleneck, not removed it.

### How this report uses data

Material records on this site are **indicative** field-guide values with short processing notes. They orient; they do not replace handbook allowables or supplier certs.

### Related

- [Supply &amp; cost tables](/tools/industry/) · [Sources](#sources) · [HEA / Cantor](/materials/hea) as a composition-space example  
- External: [Materials Project](https://materialsproject.org/), [OPTIMADE](https://www.optimade.org/), [AFLOW](https://aflowlib.org/), [OQMD](https://oqmd.org/)  
