/**
 * Curated landscape — standards, labs, producer classes.
 * Not exhaustive; indicative map for orientation (see EDITORIAL.md on sourcing).
 */

export interface LandscapeOrg {
  id: string;
  name: string;
  kind: "standards" | "lab" | "producer" | "database" | "agency";
  region: string;
  focus: string;
  href?: string;
}

export const LANDSCAPE: LandscapeOrg[] = [
  {
    id: "astm",
    name: "ASTM International",
    kind: "standards",
    region: "Global (US-based)",
    focus: "Test methods and material specifications used in allowables culture",
    href: "https://www.astm.org",
  },
  {
    id: "iso",
    name: "ISO (materials committees)",
    kind: "standards",
    region: "Global",
    focus: "International test and product standards; often paired with regional adoption",
    href: "https://www.iso.org",
  },
  {
    id: "asm",
    name: "ASM International / handbooks",
    kind: "standards",
    region: "Global",
    focus: "Metals handbooks, alloy data, heat-treatment practice",
    href: "https://www.asminternational.org",
  },
  {
    id: "nist",
    name: "NIST",
    kind: "lab",
    region: "United States",
    focus: "Metrology, reference data, materials genome-related infrastructure",
    href: "https://www.nist.gov",
  },
  {
    id: "ornl",
    name: "Oak Ridge National Laboratory",
    kind: "lab",
    region: "United States",
    focus: "Neutrons, manufacturing science, nuclear and structural materials",
    href: "https://www.ornl.gov",
  },
  {
    id: "nims",
    name: "NIMS",
    kind: "lab",
    region: "Japan",
    focus: "Structural materials, databases, long-running materials research",
    href: "https://www.nims.go.jp",
  },
  {
    id: "maxplanck",
    name: "Max-Planck-Institut für Eisenforschung",
    kind: "lab",
    region: "Germany",
    focus: "Physical metallurgy, interfaces, alloy design science",
    href: "https://www.mpie.de",
  },
  {
    id: "cambridge",
    name: "Cambridge Engineering / Granta lineage",
    kind: "lab",
    region: "UK",
    focus: "Ashby selection methodology; materials education and software heritage",
    href: "https://www.grantadesign.com",
  },
  {
    id: "mp",
    name: "Materials Project",
    kind: "database",
    region: "Global (open)",
    focus: "DFT property screening at scale",
    href: "https://materialsproject.org",
  },
  {
    id: "optimade",
    name: "OPTIMADE",
    kind: "database",
    region: "Global (open standard)",
    focus: "Interoperable materials database API",
    href: "https://www.optimade.org",
  },
  {
    id: "matweb",
    name: "MatWeb",
    kind: "database",
    region: "Global",
    focus: "Engineering datasheet aggregation for working designers",
    href: "https://www.matweb.com",
  },
  {
    id: "usgs",
    name: "USGS Mineral Commodity Summaries",
    kind: "agency",
    region: "United States",
    focus: "Production, reserves, and trade statistics for elements",
    href: "https://www.usgs.gov/centers/national-minerals-information-center",
  },
  {
    id: "iea",
    name: "IEA critical minerals work",
    kind: "agency",
    region: "International",
    focus: "Energy-transition mineral demand and supply scenarios",
    href: "https://www.iea.org/topics/critical-minerals",
  },
  {
    id: "steel",
    name: "Integrated steel producers (class)",
    kind: "producer",
    region: "Global",
    focus: "Blast furnace / EAF + rolling; volume structural metal",
  },
  {
    id: "al",
    name: "Primary aluminum smelters (class)",
    kind: "producer",
    region: "Global (power-sited)",
    focus: "Hall–Héroult metal; cost tracks electricity",
  },
  {
    id: "semi",
    name: "Semiconductor materials supply chain (class)",
    kind: "producer",
    region: "Global / concentrated nodes",
    focus: "Wafers, gases, photoresists, specialty chemicals, substrates",
  },
  {
    id: "re",
    name: "Rare-earth separation / magnet makers (class)",
    kind: "producer",
    region: "Highly concentrated refining",
    focus: "NdFeB magnets and RE separation capacity",
  },
];

export const KIND_LABEL: Record<LandscapeOrg["kind"], string> = {
  standards: "Standards",
  lab: "Lab / institute",
  producer: "Producer class",
  database: "Database",
  agency: "Agency / stats",
};

/** Compresses vs stays expensive — teaching rows for costs chapter + UI */
export interface CostPattern {
  id: string;
  name: string;
  compresses: string;
  staysHard: string;
  example: string;
}

export const COST_PATTERNS: CostPattern[] = [
  {
    id: "commodity-metal",
    name: "Commodity structural metal",
    compresses: "Primary metal + standard rolling when volume is huge",
    staysHard: "Specialty cleanliness, aerospace pedigree, exotic heat treatments",
    example: "Carbon steel rebar vs vacuum-melted maraging rotor stock",
  },
  {
    id: "powder-ceramic",
    name: "Sintered structural ceramic",
    compresses: "Powder synthesis and sintering at industrial lot sizes",
    staysHard: "Low-defect large parts, complex geometry, joining to metals",
    example: "SiC wear parts vs large crack-free structural shapes",
  },
  {
    id: "fiber",
    name: "High-performance fiber",
    compresses: "Tow production learning curves (slowly)",
    staysHard: "Precursor chemistry, capital lines, qualification of composite structures",
    example: "Aerospace carbon fiber vs industrial glass fiber",
  },
  {
    id: "wafer",
    name: "Semiconductor wafer / epi",
    compresses: "Wafer diameter transitions after yield is conquered",
    staysHard: "Defect density, specialty substrates (SiC), equipment monopoly risk",
    example: "Si logic wafers vs SiC power substrates",
  },
  {
    id: "magnet",
    name: "Rare-earth magnet",
    compresses: "Sintered magnet manufacturing at auto volumes",
    staysHard: "Separation capacity, heavy RE strategy, scrap/recycle loops",
    example: "NdFeB traction motors",
  },
  {
    id: "tape",
    name: "REBCO / specialty tape",
    compresses: "Still early — length and yield are the game",
    staysHard: "Continuous processing, mechanical robustness, $/kA·m",
    example: "Fusion magnet tape supply",
  },
];
