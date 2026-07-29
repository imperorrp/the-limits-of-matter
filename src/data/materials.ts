export interface Family {
  id: string;
  name: string;
}

export type MaterialStatus = "mature" | "scaling" | "lab";

export interface DirectLabel {
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
}

export interface Material {
  id: string;
  name: string;
  /** index into FAMILIES */
  fam: number;
  /** density, g/cm3 */
  rho: number;
  /** strength, MPa */
  sigma: number;
  sigType: string;
  /** modulus, GPa */
  E: number;
  /** max service temperature, deg C */
  tmax: number;
  status: MaterialStatus;
  why: string;
  uses: string;
  frontier: string;
  /** how it's actually made — the processing route and its bottleneck */
  making: string;
  /** what it costs and what drives that cost */
  cost: string;
  /** short source pointers; full citation discipline lands with the data pipeline */
  refs?: string[];
  /** direct chart label offset; omitted when the legend + tooltip carry the point */
  label?: DirectLabel;
}

export const FAMILIES: Family[] = [
  { id: "metals", name: "Metals & alloys" },
  { id: "ceramics", name: "Ceramics" },
  { id: "polymers", name: "Polymers" },
  { id: "composites", name: "Composites" },
  { id: "fibers", name: "Fibers" },
  { id: "frontier", name: "Frontier forms" },
];

export const STATUS_LABEL: Record<MaterialStatus, string> = {
  mature: "MATURE",
  scaling: "SCALING",
  lab: "LAB",
};

/* rho g/cm3 · sigma MPa · E GPa · tmax °C · indicative engineering values */
export const MATERIALS: Material[] = [
  {
    id: "maraging", name: "Maraging steel 350", fam: 0, rho: 8.1, sigma: 2400, sigType: "yield", E: 190, tmax: 400, status: "mature",
    why: "The strongest steel you can actually buy. Martensite gives it a hard skeleton; nanometre intermetallic precipitates pin every dislocation that tries to move. Near the practical ceiling for bulk steel.",
    uses: "rocket motor casings · uranium centrifuge rotors · fencing blades",
    frontier: "Bulk steels have gained little headline strength in 50 years. The frontier moved to toughness, fatigue life, and cost.",
    making: "Vacuum induction melting followed by vacuum arc remelting to strip out inclusions, then a soft martensite anneal and a ~480 °C aging treatment that grows the Ni₃(Ti,Mo) precipitates. The double vacuum melt is the price of admission: one oxide stringer can seed a fatigue crack in a rotor spinning at 60,000 rpm.",
    cost: "Roughly $20–40/kg, some 30–50× the price of rebar, driven by ~18% nickel plus cobalt and molybdenum and by the vacuum melting steps. Export-controlled in most jurisdictions because of the centrifuge application.",
    refs: ["ASM Handbook Vol. 1", "MatWeb: 18Ni(350) maraging"],
  },
  {
    id: "ti64", name: "Ti-6Al-4V", fam: 0, rho: 4.43, sigma: 950, sigType: "tensile", E: 114, tmax: 350, status: "mature",
    why: "The default aerospace titanium: half the density of steel, comparable strength, and it shrugs off seawater and body fluids alike.",
    uses: "airframe frames · fan blades · hip implants",
    frontier: "Now the workhorse of metal 3D printing: the same alloy, grown layer by layer into shapes forging can't reach.",
    making: "Kroll-process titanium sponge is alloyed and vacuum-arc remelted, then forged in the two-phase α+β field where the microstructure is set. The Kroll process itself is the bottleneck: a batch magnesium-reduction step that hasn't fundamentally changed since 1940 and keeps titanium ten times the price of steel.",
    cost: "≈$15–25/kg as ingot, several hundred per kg as finished aerospace forgings. The buy-to-fly ratio gets as bad as 10:1, which is exactly why printing it is such a live frontier.",
    refs: ["ASM Handbook Vol. 2"],
  },
  {
    id: "al7075", name: "Aluminium 7075-T6", fam: 0, rho: 2.81, sigma: 572, sigType: "tensile", E: 71.7, tmax: 120, status: "mature",
    why: "Zinc-strengthened aluminium developed in secret for WWII airframes and never really replaced. The benchmark every new lightweight alloy is measured against.",
    uses: "aircraft structures · drone frames · bicycle cranks",
    frontier: "Its ceiling is thermal. Past ~120 °C the strengthening precipitates dissolve and the strength walks away.",
    making: "Direct-chill cast, homogenized, hot-worked, solution-treated at ~480 °C, quenched, and aged at ~120 °C to grow the MgZn₂ precipitates that do the strengthening. The quench is the fussy step: too slow and the strength never arrives, too fast and the part warps.",
    cost: "≈$4–6/kg, cheap enough that design cost rather than material cost dominates. Aluminium smelting is electricity in solid form (~14 MWh per tonne), so its price tracks power markets.",
    refs: ["ASM Handbook Vol. 2"],
  },
  {
    id: "in718", name: "Inconel 718", fam: 0, rho: 8.19, sigma: 1240, sigType: "tensile", E: 200, tmax: 700, status: "mature",
    why: "The nickel superalloy that holds jet engines together. It keeps most of its strength at temperatures where aluminium is a puddle.",
    uses: "turbine disks · rocket engine plumbing · fasteners in hot zones",
    frontier: "The reason your flight is safe and your rocket is reusable. Single-crystal cousins in the blades run hotter still.",
    making: "Triple-melt discipline (VIM + ESR + VAR) for rotating-part grades, then careful forging and a two-step age that precipitates γ″, a metastable phase that gives 718 its strength and its 700 °C ceiling in the same breath. Notoriously miserable to machine; shops charge accordingly.",
    cost: "≈$30–60/kg raw, dominated by nickel and niobium; finished disks are orders of magnitude more. One of the few alloys where melt pedigree paperwork is a real fraction of the price.",
    refs: ["ASM Handbook Vol. 1", "Special Metals 718 datasheet"],
  },
  {
    id: "bmg", name: "Vitreloy 1 (metallic glass)", fam: 0, rho: 6.0, sigma: 1900, sigType: "yield", E: 96, tmax: 300, status: "scaling",
    why: "A metal frozen so fast it never crystallised: no grains, no grain boundaries, no easy way to yield. Elastic like a polymer, strong like tool steel.",
    uses: "phone chassis trials · golf club faces · precision gears",
    frontier: "Amorphous metals hint at what metals become when you delete their defects. The catch is making them thicker than a few centimetres.",
    making: "The Zr–Ti–Cu–Ni–Be melt is cast into cooled copper molds; Vitreloy's claim to fame is needing only ~1 K/s to vitrify, so parts centimetres thick can be die-cast like plastic. The bottleneck is oxygen: a few hundred ppm nucleates crystals, and the glass takes its properties with it.",
    cost: "Raw constituents are moderate, but beryllium content, vacuum handling, and low process yields keep parts expensive. This is a materials class still paying its scale-up tax.",
    refs: ["Johnson group (Caltech) BMG literature"],
  },
  {
    id: "hea", name: "Cantor alloy (CrMnFeCoNi)", fam: 0, rho: 8.0, sigma: 760, sigType: "tensile", E: 202, tmax: 600, status: "lab",
    why: "Five elements in equal parts, no 'base' metal at all: a deliberate walk into the middle of alloy space, where most compositions have never been tried.",
    uses: "cryogenic structures (candidate) · research benchmark",
    frontier: "Holds the record for fracture toughness of any material, measured at 20 K, where most metals turn to glass.",
    making: "Vacuum arc melting under argon, flipped and remelted five or six times to fight elemental segregation, then thermomechanical rolling to refine grains. High configurational entropy stabilizes the single solid-solution phase, but slow cooling still precipitates brittle intermetallics, and that is the standing processing headache.",
    cost: "No cheap version exists: equiatomic cobalt, chromium and nickel set a hard raw-material floor. The research frontier is iron-rich and aluminium-doped variants that keep the physics and drop the invoice.",
    refs: ["Cantor et al. 2004", "George, Raabe & Ritchie 2019 (Nat. Rev. Mater.)"],
  },

  {
    id: "sic", name: "Silicon carbide", fam: 1, rho: 3.21, sigma: 550, sigType: "flexural", E: 410, tmax: 1650, status: "mature",
    why: "The utility player of hard ceramics: stiff, hard, light, happy at white heat, and in single-crystal form a power semiconductor.",
    uses: "body armor · space telescope mirrors · EV inverters",
    frontier: "One material carrying two frontiers at once: hypersonic structures and the 800-volt drivetrain.",
    making: "Structural grades are sintered from powder at ~2,100 °C with boron-carbon additives, or reaction-bonded with molten silicon. Semiconductor grades are a different world: single crystals grown by physical vapor transport at 2,400 °C, one of the hardest crystal-growth problems in commercial production.",
    cost: "Sintered structural parts ≈$50–200/kg. Semiconductor wafers are priced per 200 mm disc, not per kilogram: the same atoms, three orders of magnitude apart in value, separated purely by defect density.",
    refs: ["ASM Engineered Materials Handbook", "Wolfspeed materials literature"],
  },
  {
    id: "b4c", name: "Boron carbide", fam: 1, rho: 2.52, sigma: 400, sigType: "flexural", E: 450, tmax: 1000, status: "mature",
    why: "Third-hardest bulk material known, at a density lighter than aluminium. That combination is why armor plates can be carried at a run.",
    uses: "armor inserts · nuclear control rods · sandblast nozzles",
    frontier: "Fails mysteriously under extreme shock, with amorphous bands forming in nanoseconds. Fixing that is an active frontier.",
    making: "Carbothermal reduction of boric acid at ~2,000 °C gives the powder; densification needs hot pressing at 2,100 °C or spark plasma sintering, because B₄C stubbornly resists sintering on its own. Every armor plate is essentially individually pressed, which is why they cost what they cost.",
    cost: "≈$50–100/kg for hot-pressed plate. The hot-press cycle, not the boron, is most of the invoice. Cheaper pressureless routes trade away density and a chunk of ballistic performance.",
    refs: ["Domnich et al. 2011 (J. Am. Ceram. Soc.)"],
  },
  {
    id: "ztp", name: "Zirconia (3Y-TZP)", fam: 1, rho: 6.05, sigma: 1100, sigType: "flexural", E: 210, tmax: 900, status: "mature",
    why: "The ceramic that fights back: an advancing crack triggers a local phase change that squeezes it shut. 'Transformation toughening' is the cleverest trick in ceramics.",
    uses: "dental crowns · knife blades · oxygen sensors",
    frontier: "Proof that brittleness is negotiable if the crystal structure has an escape move.",
    making: "Yttria-stabilized nanopowder from coprecipitation is pressed and sintered at ~1,450 °C, which is low for a ceramic and one reason dentistry adopted it so fast. The catch is hydrothermal aging: steam slowly triggers the very phase transformation that toughens it, roughening surfaces over years.",
    cost: "≈$30–80/kg as powder; a milled dental crown retails at a 100× markup on its gram of ceramic. The material is cheap. The certified processing chain is not.",
    refs: ["Chevalier et al. 2009 (J. Am. Ceram. Soc.)"],
  },
  {
    id: "hfc", name: "Hafnium carbide", fam: 1, rho: 12.7, sigma: 350, sigType: "flexural", E: 420, tmax: 2500, status: "lab",
    why: "Melts at 3,958 °C, among the most refractory substances known. When a leading edge must stay sharp at Mach 8, the shortlist is this short.",
    uses: "hypersonic leading edges · rocket nozzle liners (dev)",
    frontier: "Its Hf–C–N cousin is predicted to melt near 4,000 °C, which would make it the hottest matter that stays solid.",
    making: "Powder by carbothermal reduction of hafnium oxide; consolidation only by hot pressing or spark plasma sintering above 2,200 °C, at the working limit of furnace technology. Oxidation is the operational ceiling: above ~500 °C in air it needs a protective coating or a silicide second phase.",
    cost: "Hafnium is a byproduct of zirconium refining for nuclear cladding (the two are chemical twins, separated at great expense), so supply is small and powder runs $1,000+/kg. There is no cheap path at current volumes.",
    refs: ["Cedillos-Barraza et al. 2016 (Sci. Rep.)", "USGS Zr/Hf commodity summaries"],
  },

  {
    id: "peek", name: "PEEK", fam: 2, rho: 1.32, sigma: 100, sigType: "tensile", E: 3.7, tmax: 250, status: "mature",
    why: "The aristocrat of engineering plastics: a semicrystalline polymer that keeps working at 250 °C, in vacuum, in the body, in jet fuel.",
    uses: "aerospace brackets · spinal implants · downhole seals",
    frontier: "Where metal replacement actually happens today: 40% carbon-filled PEEK printed into flight hardware.",
    making: "A nucleophilic step-growth polymerization run near 300 °C in diphenyl sulfone, an unforgiving recipe that only a handful of plants worldwide run at scale. Parts are injection-molded or machined; crystallinity, and therefore properties, depends on how carefully the cooling is managed.",
    cost: "≈$80–150/kg, roughly 50× commodity plastics. That price is set by the brutal chemistry and a near-duopoly of producers, not by the atoms, which are only carbon, hydrogen and oxygen.",
    refs: ["Victrex PEEK materials handbook"],
  },
  {
    id: "pc", name: "Polycarbonate", fam: 2, rho: 1.20, sigma: 66, sigType: "tensile", E: 2.4, tmax: 120, status: "mature",
    why: "The transparent polymer that takes a hammer blow. Chain mobility lets it yield and flow where glass would shatter.",
    uses: "fighter canopies · riot shields · every pair of safety glasses",
    frontier: "A reminder that toughness, meaning energy absorbed before failure, is its own axis and not a synonym for strength.",
    making: "Made at million-tonne scale by polymerizing bisphenol-A, historically with phosgene and increasingly by cleaner melt routes. Extruded or injection-molded like any commodity plastic; optical grades just demand obsessive cleanliness.",
    cost: "≈$3–4/kg. The interesting economics are regulatory, not industrial: BPA scrutiny keeps pushing the chemistry toward substitutes that don't yet match its toughness.",
    refs: ["Covestro/SABIC PC technical literature"],
  },
  {
    id: "uhmwpe", name: "UHMWPE (bulk)", fam: 2, rho: 0.94, sigma: 40, sigType: "tensile", E: 0.8, tmax: 80, status: "mature",
    why: "Polyethylene with molecular chains millions of units long, tangled like cold spaghetti. Modest numbers in bulk, but the same chains, combed straight, become Dyneema.",
    uses: "hip liners · marine bearings · cutting boards",
    frontier: "The 90× strength gap between this point and Dyneema is the clearest picture of what alignment alone is worth.",
    making: "Ziegler–Natta polymerization pushed to extreme molecular weights (3–6 million g/mol). The chains are so long they cannot flow, so it cannot be melt-processed at all. Parts are compression-molded or ram-extruded from powder and machined, more like a ceramic than a plastic.",
    cost: "≈$5–10/kg for medical-grade stock. Cheap material, awkward processing. The cost lives in machining, sterilization, and the regulatory trail of an implant that must survive 20 years in a hip.",
    refs: ["Kurtz, UHMWPE Biomaterials Handbook"],
  },

  {
    id: "cfrp", name: "CFRP (UD, T800/epoxy)", fam: 3, rho: 1.55, sigma: 2800, sigType: "tensile ∥", E: 165, tmax: 150, status: "mature",
    why: "Carbon fibre doing the pulling, epoxy keeping it in formation. Along the fibres it out-lifts maraging steel at a fifth of the weight. Across them it is fifty times weaker. Anisotropy is the price.",
    uses: "wings · rocket fairings · F1 tubs · bike frames",
    frontier: "The design problem became a stacking problem: laying plies so every load path lands along a fibre.",
    making: "Pre-impregnated fibre sheets are laid up ply by ply, by hand for an F1 tub and by robotic tape-laying for a wing skin, then cured for hours in an autoclave at 180 °C and 7 bar. The autoclave is the throughput ceiling; out-of-autoclave resins and thermoplastic composites are the industry's answer-in-progress.",
    cost: "≈$50–150/kg finished laminate, versus ~$1 for steel. Airframes buy it anyway, because every kilogram removed earns roughly a million dollars of fuel over a widebody's life.",
    refs: ["Toray T800 datasheet", "CMH-17 composites handbook"],
  },
  {
    id: "sicsic", name: "SiC/SiC composite", fam: 3, rho: 2.7, sigma: 300, sigType: "tensile", E: 230, tmax: 1300, status: "scaling",
    why: "A ceramic that refuses to shatter: SiC fibres in a SiC matrix, with an engineered weak interface that deflects cracks sideways. Ceramic heat tolerance, composite manners.",
    uses: "LEAP engine shrouds · turbine vanes · nuclear fuel cladding (dev)",
    frontier: "Quietly one of the most consequential materials in aviation, because every 100 °C of extra turbine temperature is a fuel-burn revolution.",
    making: "SiC fibres get a nanometres-thin boron-nitride interface coating, and the crack-deflection trick lives entirely in that layer. Then the matrix is built by repeated chemical vapor infiltration (weeks of furnace time) or by melt infiltration with molten silicon. Matrix densification is the throughput bottleneck of the whole industry.",
    cost: "Thousands of dollars per kilogram, driven by fibre production (itself a multi-step pyrolysis chain) and infiltration furnace time. GE spent on the order of $1.5B industrializing it. The cost curve is the product.",
    refs: ["GE Aerospace CMC literature", "DiCarlo (NASA) SiC/SiC reviews"],
  },
  {
    id: "cc", name: "Carbon–carbon", fam: 3, rho: 1.7, sigma: 250, sigType: "tensile", E: 95, tmax: 2000, status: "mature",
    why: "Carbon fibres in a carbon matrix, and it gets stronger as it heats, right into the white-hot range. Its one enemy is oxygen.",
    uses: "reentry nose caps · F1 and aircraft brakes · rocket nozzles",
    frontier: "Sixty years old and still the default answer above 1,500 °C. The frontier is coatings that let it breathe air.",
    making: "A carbon-fibre preform is impregnated with pitch or resin, pyrolyzed to carbon, and re-impregnated, six to ten cycles of it, each adding a little density and totalling months per part. Some grades finish with carbon CVD. Nothing about the process has a shortcut; that's why brake suppliers run years of backlog.",
    cost: "≈$200–2,000/kg depending on architecture. An F1 brake disc is a few thousand dollars of mostly furnace time. Cost scales with densification cycles, and density is what buys performance.",
    refs: ["Savage, Carbon-Carbon Composites"],
  },

  {
    id: "t1100", name: "Carbon fiber (T1100G)", fam: 4, rho: 1.79, sigma: 7000, sigType: "tensile", E: 324, tmax: 400, status: "mature",
    why: "Sheets of graphene rolled and stretched into a 5-micron thread, made by charring acrylic with heroic precision. The strongest thing sold by the kilometre.",
    uses: "pressure vessels · next-gen airframes · hydrogen tanks",
    frontier: "Every improvement for 50 years came from removing defects. The theoretical ceiling of the C–C bond is still 15× away.",
    making: "Polyacrylonitrile precursor fibre is stabilized in air at ~250 °C, carbonized at 1,500 °C, and surface-treated, kilometre after kilometre, under tension the whole way. Half the cost and most of the quality is set by the precursor; the decades-long hunt for a cheap lignin or pitch precursor keeps almost-working.",
    cost: "Aerospace grades ≈$60–120/kg; industrial ≈$20–30/kg, with ~200 kWh of energy in every kilogram. The Department of Energy's $5/kg automotive dream remains exactly that.",
    refs: ["Toray technical data", "ORNL low-cost carbon fiber program"],
    label: { dx: 9, dy: -7, anchor: "start" },
  },
  {
    id: "kevlar", name: "Kevlar 49", fam: 4, rho: 1.44, sigma: 3600, sigType: "tensile", E: 112, tmax: 160, status: "mature",
    why: "Rigid aromatic chains locked by hydrogen bonds into liquid-crystal order. Spun straight, they catch bullets by turning impact into a radiating wave of stretched fibre.",
    uses: "body armor · flywheel rims · fibre-optic strength members",
    frontier: "Invented 1965, still on the frontier: energy absorption per gram is its own discipline.",
    making: "The polymer only dissolves in concentrated sulfuric acid, where it forms a liquid crystal; spinning that dope through an air gap into a coagulation bath is what aligns the chains. Handling hot, concentrated H₂SO₄ at industrial scale is the reason so few companies have ever made an aramid.",
    cost: "≈$25–50/kg. The acid-handling plant and five decades of process know-how are the real moat. The patent expired in 1990 and the market barely noticed.",
    refs: ["DuPont Kevlar technical guide"],
  },
  {
    id: "dyneema", name: "Dyneema SK75", fam: 4, rho: 0.97, sigma: 3500, sigType: "tensile", E: 110, tmax: 70, status: "mature",
    why: "UHMWPE chains combed perfectly straight and drawn into fibre: 90× the strength of the bulk polymer, at a density that floats on water.",
    uses: "ship mooring lines · climbing slings · armor backings",
    frontier: "Loses its nerve at 70 °C, a sharp lesson that strength and heat tolerance are separate budgets.",
    making: "Gel spinning: the ultra-long chains are dissolved dilute in mineral oil, extruded into a gel fibre, then hot-drawn 30–100×, pulling the tangled chains into near-perfect alignment. The draw ratio is the whole game. Alignment is where the 90× comes from.",
    cost: "≈$25–60/kg. Solvent recovery and slow drawing keep it two orders of magnitude above commodity PE, and it still undercuts aramid on strength-per-dollar in many roles.",
    refs: ["DSM/Avient Dyneema literature"],
    label: { dx: -10, dy: 1, anchor: "end" },
  },
  {
    id: "silk", name: "Spider silk (dragline)", fam: 4, rho: 1.31, sigma: 1300, sigType: "tensile", E: 10, tmax: 100, status: "lab",
    why: "Spun at ambient temperature from protein and water, and still stronger than most steels. Nature's proof that processing, not ingredients, is the hard part.",
    uses: "biomedical scaffolds (dev) · the benchmark for green manufacturing",
    frontier: "Toughness champion: it stretches 30% while holding gigapascal-class stress. Synthetic versions still fall short of the spider.",
    making: "The spider does it in milliseconds at body temperature: a liquid protein dope shear-aligns and dehydrates as it exits the spinneret. Synthetic efforts express the proteins in yeast or bacteria, then wet-spin them, and consistently lose the spider's alignment control, which is the entire trick.",
    cost: "Recombinant silk runs thousands of dollars per kilogram at pilot scale. The product isn't yet the fibre. It's the lesson in ambient-temperature processing.",
    refs: ["Omenetto & Kaplan 2010 (Science)"],
  },

  {
    id: "graphene", name: "Graphene (monolayer)", fam: 5, rho: 2.27, sigma: 130000, sigType: "intrinsic tensile", E: 1000, tmax: 400, status: "lab",
    why: "One atom of thickness, and the strongest material ever measured at 130 GPa, right at the theoretical limit of the carbon bond. The top of the property-space chart is not empty space; it's a wall, and graphene is touching it.",
    uses: "composites additive · sensors · lab records",
    frontier: "The strength frontier is closed. The open frontier is scale: nobody can make a flawless square metre, let alone a cable.",
    making: "Quality and quantity live in different processes. CVD on copper foil at 800–1,200 °C grows pristine film, and roll-to-roll systems already exceed 10 m/min. Transferring the atom-thick sheet off its metal foil without cracks, folds or residue is the bottleneck the whole field bends around. Bulk flake comes from liquid-phase exfoliation and is a different, dirtier product.",
    cost: "A perfectly polarized market: exfoliated nanoplatelets fall toward $0.10/g in bulk, while CVD film is priced per square centimetre, not per gram. Defects are the quality axis: sp³ damage from bad reduction turns 10,000 cm²/V·s of carrier mobility into less than 100.",
    refs: ["Lee et al. 2008 (Science)", "Novoselov et al. 2012 roadmap (Nature)"],
    label: { dx: -11, dy: -6, anchor: "end" },
  },
  {
    id: "cnt", name: "CNT fiber (lab best)", fam: 5, rho: 1.3, sigma: 9000, sigType: "tensile", E: 250, tmax: 450, status: "lab",
    why: "Individual nanotubes test near 100 GPa. Spin billions of them into a thread and defects, slippage and misalignment tax away 90% of it. The gap between molecule and rope is the whole story of materials engineering.",
    uses: "lab-scale cables · lightning-strike shielding · research yarns",
    frontier: "Close the gap and you get the space-elevator conversation back. Nobody has.",
    making: "Either drawn directly from a floating-catalyst CVD reactor as a smoke-like sock twisted into yarn, or wet-spun from nanotubes dissolved in chlorosulfonic acid. Both routes fight the same enemy: load transfer. Tubes slide past each other long before their carbon bonds are anywhere near breaking.",
    cost: "Hundreds to thousands of dollars per kilogram at gram-to-kilogram production scales. Until inter-tube load transfer is solved, you are paying molecule prices for rope performance.",
    refs: ["Bai et al. 2018 (Nat. Nanotech.)", "Behabtu et al. 2013 (Science)"],
    label: { dx: -11, dy: 0, anchor: "end" },
  },
  {
    id: "diamond", name: "Diamond (CVD)", fam: 5, rho: 3.52, sigma: 2800, sigType: "tensile", E: 1100, tmax: 700, status: "scaling",
    why: "The stiffest bulk material known and the best room-temperature heat conductor, and it is grown by the wafer now, one carbon atom at a time, out of methane plasma.",
    uses: "cutting tools · quantum sensors · heat spreaders · anvils",
    frontier: "Nanoscale samples flexed to ~10 GPa show diamond's real strength was hiding behind its flaws all along.",
    making: "Microwave-plasma CVD: methane in hydrogen at around one percent, 800–1,000 °C, growing microns per hour on seed substrates. Growth rate versus defect density is the standing trade, and single-crystal wafers beyond a few centimetres remain a frontier problem.",
    cost: "Gem-adjacent economics are collapsing (lab diamond is now cheap jewellery), but electronic-grade single crystal is priced per millimetre. The telling number: isotopically pure ¹²C diamond conducts heat ~50% better and costs 100× more.",
    refs: ["Element Six technical literature", "Banerjee et al. 2018 (Science)"],
    label: { dx: 9, dy: -7, anchor: "start" },
  },
  {
    id: "aerogel", name: "Silica aerogel", fam: 5, rho: 0.10, sigma: 0.5, sigType: "compressive", E: 0.005, tmax: 600, status: "scaling",
    why: "99.8% air held in a ghost-lattice of silica: the lightest solid family known, and among the best thermal insulators ever made. Weak, brittle, and irreplaceable.",
    uses: "Mars rover insulation · Stardust comet catcher · industrial retrofits",
    frontier: "The bottom-left frontier: how little matter can still be a material? Architected lattices are re-asking with better geometry.",
    making: "A silica gel forms in solvent, then the solvent is removed by supercritical CO₂ drying, which sidesteps the liquid–vapor surface tension that would crush the nanostructure. The autoclave step was the historical cost bottleneck; ambient-pressure drying routes are what finally made blanket products affordable.",
    cost: "Fell from laboratory curiosity (thousands per kg) to ≈$20–80/kg as flexible blanket. The lesson: one processing insight, skipping the supercritical step, moved the material from museums to pipelines.",
    refs: ["Aspen Aerogels literature", "NASA JPL aerogel program"],
    label: { dx: 10, dy: 1, anchor: "start" },
  },
];

export const fmt = (n: number): string => n.toLocaleString("en-US");
