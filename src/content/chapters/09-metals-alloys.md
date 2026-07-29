---
chapterId: metals
title: Metals and alloys
tocLabel: Metals & alloys
order: 9
visual: metals
status: published
takeaways: "Metals dominate structures that must bend before they break and be joined at scale. Strength comes mainly from impeding dislocation motion, using solutes, precipitates, grain size and work hardening rather than inventing a new bond type. Steel, aluminum, titanium, and nickel superalloys cover most industrial tonnage; bulk metallic glasses and high-entropy alloys are real science with open scale-up questions. Cleanliness and heat treatment often matter more than the nominal alloy name on the drawing."
summary: "Structural metals: mechanisms, major systems, scale."
---

Metals are the default answer when a part must carry load, survive impact, and be welded, bolted, or formed by the million. Their crystal structures usually allow **dislocations** to move, which is why many alloys yield and deform instead of shattering.

### What “alloy design” actually optimizes

You are rarely maximizing one number. Typical levers:

| Lever | Effect (sketch) |
|-------|------------------|
| Solute atoms | Raise strength; may cut ductility or conductivity |
| Precipitates | Strong barriers to dislocations (age-hardening) |
| Grain size | Finer grains → higher yield (within limits) |
| Work hardening | Dislocation forests raise strength after cold work |
| Phase mixture | Dual-phase steels, α+β titanium, etc. |

The art is a **process window**: chemistry + thermal/mechanical path that a mill can hit repeatedly.

### Major systems

**Steels.** Iron–carbon plus alloy additions. Cover rebar to maraging grades near 2 GPa yield. Heat treatment (quench and temper, aging) is the control panel. Cost and weldability keep carbon steels dominant for infrastructure.

**Aluminum alloys.** Low density, good conductivity, moderate temperature limits. 7xxx series (e.g. 7075) are aerospace staples; thermal softening caps hot use. Primary metal cost tracks electricity (smelting).

**Titanium alloys.** High specific strength, corrosion resistance, expensive sponge production (Kroll process) and poor buy-to-fly ratios in forging. Workhorse: Ti-6Al-4V. Additive manufacturing is reshaping geometry more than chemistry.

**Nickel superalloys.** Strength at temperature via ordered precipitates (γ′ / γ″). Jet turbines and rocket plumbing. Single-crystal blades and coatings are a **system**, not a grade name alone.

**Bulk metallic glasses.** Amorphous metals with high elastic strain and no grains. Thickness and oxygen sensitivity still limit bulk structural use.

**High-entropy / multi-principal-element alloys.** Large composition spaces, landmark toughness results (e.g. Cantor alloy at cryogenic temperature). Industrial adoption still fights cost and processing.

### How they’re made and tested

Melt cleanliness (inclusions) dominates **fatigue**. Vacuum melting routes exist for a reason. Tests that matter for structure: tension, fatigue, fracture toughness, creep at temperature, corrosion/hydrogen where relevant.

### Joining is the quiet gatekeeper

More promising alloys die on weldability than on strength. A weld is a small casting poured into the middle of a finished part: the fusion zone solidifies with its own grain structure, and the surrounding **heat-affected zone** gets an uninvited heat treatment that the metallurgist never specified.

The consequences are specific and stubborn:

- **Precipitation-hardened alloys lose their hardening near the weld.** Aluminium 7075 is the standard example: the aging treatment that gives it aerospace strength is undone by welding heat, so aerospace aluminium is largely riveted and bonded rather than welded.
- **Hardenable steels crack.** Rapid cooling forms brittle martensite in the heat-affected zone, and dissolved hydrogen finishes the job days later. Preheat, controlled cooling, and low-hydrogen consumables are the standard defence.
- **Some superalloys are barely weldable at all.** The same γ′ precipitates that make them strong hot make them prone to strain-age cracking during post-weld heat treatment, which is one reason turbine hardware favours single-piece castings and bolted joints.

Solid-state methods sidestep the melt entirely. **Friction stir welding** stirs the joint below the melting point, which is precisely why it opened up aluminium alloys previously considered unweldable, and why it now shows up in rocket tanks and rail cars.

The design lesson generalises past metals: a material is only as useful as the joint you can make with it. This is the same reason ceramic-to-metal joining and composite bonding get their own chapters of engineering attention.

### Limits and failure modes

- Ductile overload (large plastic strain)  
- Brittle fracture (low toughness, notches, cold)  
- Fatigue from cyclic load  
- Creep and oxidation when hot  
- Stress-corrosion and hydrogen embrittlement in susceptible systems  

### Cost and scale

Commodity steels and aluminum are civilization-scale. Specialty nickel and titanium are capital- and pedigree-intensive. “New alloy” without a casting/forging/welding story rarely leaves the lab.

### Related records

- [Maraging 350](/materials/maraging) · [Ti-6Al-4V](/materials/ti64) · [Al 7075](/materials/al7075)  
- [Inconel 718](/materials/in718) · [BMG](/materials/bmg) · [HEA / Cantor](/materials/hea)  

### Mini case

A turbine disk cares less about a marketing strength number than about **inclusion control**, heat-treatment uniformity, and crack-growth data under spin and temperature. That is metals engineering in one sentence.
