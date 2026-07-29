/**
 * Interactive tools. Each gets its own page so it has room to work and its own
 * URL to share; the report links out to them rather than embedding them.
 */
export interface Tool {
  id: string;
  /** page name */
  name: string;
  href: string;
  eyebrow: string;
  /** one line for the hub card */
  tagline: string;
  /** what you can actually do with it */
  description: string;
  /** short list of concrete actions, shown on the tool page */
  actions: string[];
  /** where in the report this belongs */
  chapterHref: string;
  chapterLabel: string;
  /** optional honesty note shown under the tool */
  caveat?: string;
}

export const TOOLS: Tool[] = [
  {
    id: "explorer",
    name: "Property explorer",
    href: "/tools/explorer/",
    eyebrow: "Compare materials",
    tagline: "Plot 24 structural materials against each other and read the record behind any point.",
    description:
      "The chart materials scientists actually use. Strength against density on logarithmic axes, so six orders of magnitude fit in one view — then swap the axes to ask about stiffness or heat instead. Every dot is a real material with a full record behind it.",
    actions: [
      "Click any dot to open that material's record beside the chart",
      "Switch axes between strength, stiffness, and temperature",
      "Hide whole families to isolate a comparison",
      "Share your view — the URL keeps your selection",
    ],
    chapterHref: "/#explorer",
    chapterLabel: "Property space and selection",
    caveat:
      "Values are indicative teaching figures for building intuition — not design allowables.",
  },
  {
    id: "teardowns",
    name: "Product teardowns",
    href: "/tools/teardowns/",
    eyebrow: "Take things apart",
    tagline: "Peel a turbine blade, a lithium cell, and a power module into their material layers.",
    description:
      "Real products are stacks of materials decisions, and the interesting failures happen at the interfaces between them. Each layer here has a job, a material, and a way it dies.",
    actions: [
      "Pick a product, then click any layer in the stack",
      "Read what each layer does and why it fails",
      "Follow a layer through to its full material record",
    ],
    chapterHref: "/#teardowns",
    chapterLabel: "Teardowns",
    caveat:
      "Teaching models, not OEM drawings. Dimensions are symbolic; chemistry is indicative.",
  },
  {
    id: "lattices",
    name: "Crystal lattices",
    href: "/tools/lattices/",
    eyebrow: "Rotate the structure",
    tagline: "The four atomic arrangements behind most engineering metals and semiconductors.",
    description:
      "How atoms stack decides whether a metal stretches or shatters. These are the unit cells the structure chapters describe — drag to rotate them and see why close-packed planes matter.",
    actions: [
      "Drag to rotate; scroll to zoom",
      "Switch between face-centred cubic, body-centred cubic, diamond cubic, and hexagonal",
    ],
    chapterHref: "/#structure",
    chapterLabel: "Structure and properties",
    caveat:
      "Idealized geometry for teaching, not measured crystallographic data. Rendering respects reduced-motion settings.",
  },
  {
    id: "industry",
    name: "Supply & cost tables",
    href: "/tools/industry/",
    eyebrow: "Follow the money",
    tagline: "Searchable data on chokepoints, producers, cost drivers, and further reading.",
    description:
      "The industrial layer behind the chapters: which elements have concentrated refining, who sets the standards and makes the material, what actually drives cost, and where to read more.",
    actions: [
      "Search and filter across chokepoints, organizations, and cost patterns",
      "Jump out to primary sources and further reading",
    ],
    chapterHref: "/#supply",
    chapterLabel: "Supply and elements",
    caveat:
      "Shares and policy notes are indicative orientation figures — re-check primary statistics before making decisions on them.",
  },
];
