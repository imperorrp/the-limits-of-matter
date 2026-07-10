/**
 * Supply-chain chokepoints. Shares are indicative (USGS / IEA reporting ranges);
 * the point is the structure of the dependency, not decimal precision.
 */
export interface Chokepoint {
  symbol: string;
  name: string;
  usedIn: string;
  source: string;
  chokehold: string;
  share: number; // % of refined/processed supply, indicative
  shareLabel: string;
  workaround: string;
}

export const CHOKEPOINTS: Chokepoint[] = [
  {
    symbol: "Ga",
    name: "Gallium",
    usedIn: "GaN power electronics · radar · LEDs",
    source: "Never mined for itself — recovered in trace amounts from bauxite during aluminium refining.",
    chokehold: "Multi-stage solvent extraction, then vacuum distillation to 99.9999% purity. Only smelters that bothered to build the capture circuit have any gallium at all.",
    share: 95,
    shareLabel: "≈95%+ of refined supply: China",
    workaround: "Restarting capture at Western alumina refineries; new capacity in Japan and Germany.",
  },
  {
    symbol: "Ge",
    name: "Germanium",
    usedIn: "infrared optics · fiber-optic cores · space solar cells",
    source: "A byproduct of zinc smelting and, historically, coal fly ash — no primary germanium mines exist.",
    chokehold: "Concentrated-acid extraction and fractional distillation of GeCl₄; capacity is welded to the zinc industry's geography.",
    share: 60,
    shareLabel: "≈60% of refined supply: China",
    workaround: "Reprocessing zinc tailings (the 'Big Hill' project, DRC) with refining in Belgium.",
  },
  {
    symbol: "Sb",
    name: "Antimony",
    usedIn: "flame retardants · munitions primers · PV glass",
    source: "Mined as stibnite, often co-extracted with gold and silver ores.",
    chokehold: "Smelting and vacuum distillation capacity — concentrated in a three-country corridor.",
    share: 80,
    shareLabel: "≈80% of supply: China + Russia + Tajikistan",
    workaround: "Re-permitting dormant stibnite mines in allied nations (e.g., Stibnite, Idaho).",
  },
  {
    symbol: "Nd",
    name: "Neodymium & dysprosium",
    usedIn: "NdFeB magnets · EV motors · robot actuators · wind turbines",
    source: "Co-mined in bastnäsite, monazite, and ionic clays — always as a package of 15–17 chemically near-identical elements.",
    chokehold: "Separation, not mining: liquid–liquid solvent extraction through as many as a thousand mixer-settler stages to reach 99.9% single-element purity.",
    share: 90,
    shareLabel: "≈90% of separation & refining: China",
    workaround: "US–Australia critical minerals framework; magnet recycling; Per Geijer deposit (Sweden).",
  },
  {
    symbol: "Mg",
    name: "Magnesium",
    usedIn: "ultralight alloys · aluminium alloying · aerospace castings",
    source: "Dolomite rock or seawater brine — geologically almost unlimited.",
    chokehold: "The Pidgeon process: energy-hungry, high-temperature silicothermic reduction that most economies quietly offshored decades ago.",
    share: 85,
    shareLabel: "≈85%+ of production capacity: China",
    workaround: "Budureasa project (Romania) under the EU CRMA; electrolytic routes powered by renewables.",
  },
];

export interface PolicyItem {
  name: string;
  jurisdiction: string;
  summary: string;
}

export const POLICY: PolicyItem[] = [
  {
    name: "MOFCOM Announcement No. 61",
    jurisdiction: "China · 2024–25",
    summary: "Export licensing over gallium, germanium, antimony and heavy rare earths, with near-blanket denial for foreign military end-users — and an extraterritorial clause reaching any product containing ≥0.1% Chinese-origin rare earths.",
  },
  {
    name: "EU Critical Raw Materials Act",
    jurisdiction: "European Union · in force",
    summary: "2030 targets: extract 10%, refine 40%, and recycle 25% of strategic raw materials domestically. 47 designated strategic projects, from graphite at Baia de Fier to magnesium at Budureasa.",
  },
  {
    name: "US–Australia Critical Minerals Framework",
    jurisdiction: "US + AUS · 2025",
    summary: "A $1B+ joint commitment funding non-Chinese extraction and — the harder half — separation and refining capacity for rare earths and battery metals.",
  },
];
