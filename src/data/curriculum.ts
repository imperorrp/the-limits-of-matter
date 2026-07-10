/** Site curriculum — the HLM-style spine of the field guide. */

export interface CurriculumNode {
  id: string;
  idx: string;
  title: string;
  href: string;
  blurb: string;
  depth: "intro" | "core" | "frontier";
  status: "live" | "partial" | "planned";
}

export const CURRICULUM: CurriculumNode[] = [
  {
    id: "primer",
    idx: "00",
    title: "Primer",
    href: "/learn",
    blurb: "What a material is — bonding, microstructure, and properties as a language.",
    depth: "intro",
    status: "live",
  },
  {
    id: "field",
    idx: "01",
    title: "Field map",
    href: "/field",
    blurb: "Branches of materials science & engineering: who studies what, and why it splits.",
    depth: "intro",
    status: "live",
  },
  {
    id: "methods",
    idx: "02",
    title: "Methods",
    href: "/methods",
    blurb: "How materials are invented, characterized, tested, and scaled from lab to fab.",
    depth: "core",
    status: "live",
  },
  {
    id: "timeline",
    idx: "03",
    title: "Timeline",
    href: "/timeline",
    blurb: "Major developments that changed what civilization can build.",
    depth: "core",
    status: "live",
  },
  {
    id: "explorer",
    idx: "04",
    title: "Property space",
    href: "/#explorer",
    blurb: "The Ashby explorer — compare real materials until intuition forms.",
    depth: "core",
    status: "live",
  },
  {
    id: "chapters",
    idx: "05",
    title: "Chapters",
    href: "/#chapters",
    blurb: "Structural, thermal, energy, electronic, extreme, making — application depth.",
    depth: "frontier",
    status: "partial",
  },
  {
    id: "limits",
    idx: "06",
    title: "Limits ledger",
    href: "/#limits",
    blurb: "Record performance vs theoretical ceilings — the gap is the story.",
    depth: "frontier",
    status: "live",
  },
  {
    id: "sourcing",
    idx: "07",
    title: "Sourcing",
    href: "/#sourcing",
    blurb: "Elements, refining chokepoints, and the geography of matter.",
    depth: "frontier",
    status: "live",
  },
];

export const LEARNING_PATHS = [
  {
    id: "curious",
    title: "Curious outsider",
    time: "~45 min",
    steps: ["primer", "timeline", "explorer", "limits"],
  },
  {
    id: "student",
    title: "Student / self-taught",
    time: "a weekend",
    steps: ["primer", "field", "methods", "explorer", "chapters"],
  },
  {
    id: "builder",
    title: "Engineer or founder",
    time: "selective deep dives",
    steps: ["methods", "explorer", "sourcing", "limits", "chapters"],
  },
] as const;
