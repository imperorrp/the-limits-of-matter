/**
 * The reading room: where this site's data will come from, and where to go deeper.
 */
export interface ReadingItem {
  name: string;
  href: string;
  desc: string;
}

export const DATABASES: ReadingItem[] = [
  {
    name: "The Materials Project",
    href: "https://materialsproject.org",
    desc: "DFT-calculated properties for 200,000+ inorganic compounds — structures, bandgaps, elastic constants. Free API; this site's planned backbone.",
  },
  {
    name: "OPTIMADE",
    href: "https://www.optimade.org",
    desc: "One standardized REST API querying dozens of materials databases at once. The interoperability layer the field waited a decade for.",
  },
  {
    name: "AFLOW",
    href: "https://aflowlib.org",
    desc: "3.9 million compounds: thermodynamic stability, elastic tensors, band structures, all from automated high-throughput DFT.",
  },
  {
    name: "OQMD",
    href: "https://oqmd.org",
    desc: "1.4 million compounds with formation energies and convex-hull phase stability — the 'will this alloy even exist' database.",
  },
  {
    name: "NOMAD",
    href: "https://nomad-lab.eu",
    desc: "100+ million raw quantum-chemistry calculations, AI-ready. Where computational materials science keeps its receipts.",
  },
  {
    name: "Crystallography Open Database",
    href: "https://www.crystallography.net",
    desc: "400,000+ experimentally determined crystal structures, fully open — the CIF files behind every lattice rendering.",
  },
];

export const COMMENTARY: ReadingItem[] = [
  {
    name: "ACS Axial",
    href: "https://axial.acs.org",
    desc: "The American Chemical Society's applied-materials commentary — hydrogels, hybrids, phase-change materials.",
  },
  {
    name: "AZoM",
    href: "https://www.azom.com",
    desc: "Industry-side materials news: equipment, standards, processing, and the market analyses academia skips.",
  },
  {
    name: "Matmatch / MatWeb",
    href: "https://www.matweb.com",
    desc: "The working engineer's datasheet troves — unglamorous, indispensable, and the sanity check for every number here.",
  },
  {
    name: "The Polymerist",
    href: "https://thepolymerist.substack.com",
    desc: "A working chemist's newsletter on the polymer industry's business and chemistry — recycling economics included.",
  },
];

export interface Researcher {
  name: string;
  inst: string;
  focus: string;
}

export const RESEARCHERS: Researcher[] = [
  { name: "Markus Buehler", inst: "MIT", focus: "AI translating spider silk and conch shell into printable composites" },
  { name: "Yi Cui", inst: "Stanford", focus: "silicon anodes and lithium-metal stabilization — the battery frontier" },
  { name: "Yury Gogotsi", inst: "Drexel", focus: "discovered MXenes; 2D carbides for energy storage" },
  { name: "Zhenan Bao", inst: "Stanford", focus: "skin-like stretchable electronics and biocompatible polymers" },
  { name: "John Rogers", inst: "Northwestern", focus: "electronics that dissolve harmlessly inside the body" },
  { name: "Robert Ritchie", inst: "Berkeley", focus: "why materials break — fracture mechanics from bone to HEAs" },
];
