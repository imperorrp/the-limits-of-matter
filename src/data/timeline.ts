export interface TimelineEvent {
  year: string;
  title: string;
  era: "ancient" | "industrial" | "modern" | "frontier";
  body: string;
  tags: string[];
  /** optional material id on this site */
  materialId?: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: "c. 3300 BCE",
    title: "Bronze: alloying as technology",
    era: "ancient",
    body: "Copper plus tin is harder than either alone. The first deliberate materials system: composition controls property. Trade networks form around ore, not just food.",
    tags: ["metals", "alloying"],
  },
  {
    year: "c. 1200 BCE",
    title: "Iron and steel: carbon as a design variable",
    era: "ancient",
    body: "Iron is abundant but hard to reduce; early smiths learn that charcoal atmosphere and working practice decide whether you get soft iron or something that holds an edge. Microstructure is still invisible, but it is already being engineered by hand.",
    tags: ["metals", "processing"],
  },
  {
    year: "1856",
    title: "Bessemer process: steel at civilizational scale",
    era: "industrial",
    body: "Air blown through molten iron burns out carbon in minutes. Steel stops being a precious craft metal and becomes the skeleton of cities, rails, and ships. Processing cost, not atomic possibility, had been the bottleneck.",
    tags: ["steel", "scale-up"],
  },
  {
    year: "1864–1906",
    title: "Phase diagrams and physical metallurgy",
    era: "industrial",
    body: "Gibbs’s thermodynamics, Sorby’s microscopy, and the iron–carbon diagram turn metallurgy into a predictive science. Heat treatment becomes design: quench and temper are no longer folklore.",
    tags: ["theory", "microstructure"],
  },
  {
    year: "1909–1912",
    title: "X-ray crystallography: seeing the lattice",
    era: "modern",
    body: "Bragg’s law makes atomic arrangement measurable. Crystal structure joins composition and processing as a controllable axis. Materials science as a distinct discipline is now possible.",
    tags: ["characterization", "structure"],
  },
  {
    year: "1940s–50s",
    title: "Dislocation theory and fracture mechanics",
    era: "modern",
    body: "Real crystals are full of line defects; strength is about stopping their motion. Fracture mechanics (Griffith → Irwin) explains why glass fails from tiny cracks and how to design against catastrophic fracture rather than simply maximize yield strength.",
    tags: ["mechanics", "theory"],
  },
  {
    year: "1947–1950s",
    title: "Semiconductors and zone refining",
    era: "modern",
    body: "Germanium and then silicon, purified and doped with part-per-billion control, become the substrate of computation. Electronic materials diverge from structural ones: purity and defects matter more than tonnage.",
    tags: ["electronic", "silicon"],
    materialId: "silicon",
  },
  {
    year: "1950s–60s",
    title: "Superalloys and the jet age",
    era: "modern",
    body: "Nickel alloys with carefully ordered precipitates (γ′) hold strength inside turbines. Directional solidification and later single-crystal blades push service temperatures toward the melting point. It is a materials story wearing an aerospace costume.",
    tags: ["thermal", "superalloys"],
    materialId: "in718",
  },
  {
    year: "1960s–70s",
    title: "Composites: properties by architecture",
    era: "modern",
    body: "Carbon and aramid fibers in polymer matrices prove that anisotropy is a feature: load paths can be designed fiber by fiber. Specific strength leaves bulk metals behind in aerospace structures.",
    tags: ["composites", "fibers"],
    materialId: "cfrp",
  },
  {
    year: "1986–87",
    title: "High-Tc cuprates",
    era: "frontier",
    body: "Ceramic superconductors above liquid-nitrogen temperature explode the field. Application is slow, because brittle oxides are not wires, but REBCO tape eventually becomes a fusion-magnet candidate. Discovery ≠ deployment.",
    tags: ["superconductors", "energy"],
    materialId: "ybco",
  },
  {
    year: "1985–2004",
    title: "Fullerenes, nanotubes, graphene",
    era: "frontier",
    body: "Carbon’s allotropes become playgrounds for extreme properties. Graphene’s measured strength approaches ideal bond limits, and teaches the field that lab records and bulk engineering parts are different species.",
    tags: ["nanomaterials", "carbon"],
    materialId: "graphene",
  },
  {
    year: "1990s–present",
    title: "Combinatorial & computational materials",
    era: "frontier",
    body: "High-throughput experiment, CALPHAD, DFT databases (Materials Project, AFLOW, OQMD) and now ML potentials accelerate search. The bottleneck shifts from “can we calculate?” toward “can we make, test, and trust?”",
    tags: ["informatics", "methods"],
  },
  {
    year: "2004–present",
    title: "High-entropy alloys and multi-principal elements",
    era: "frontier",
    body: "Equiatomic multi-component alloys open composition space that classical “one base metal” thinking ignored. Toughness at cryogenic temperature (Cantor alloy) becomes a landmark, though processing and cost still decide industrial fate.",
    tags: ["metals", "HEA"],
    materialId: "hea",
  },
  {
    year: "2010s–present",
    title: "Wide-bandgap power electronics",
    era: "frontier",
    body: "SiC and GaN take jobs silicon cannot do efficiently at high voltage and frequency. The materials story is crystal growth, defect density, and packaging thermomechanics as much as bandgap tables.",
    tags: ["electronic", "power"],
    materialId: "sic",
  },
];

export const ERA_LABEL: Record<TimelineEvent["era"], string> = {
  ancient: "Ancient craft",
  industrial: "Industrial science",
  modern: "Modern discipline",
  frontier: "Living frontier",
};
