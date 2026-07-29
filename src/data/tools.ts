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
      "This is the chart materials engineers actually work from. Strength against density on logarithmic axes, so six orders of magnitude fit in one view. Swap the axes and it answers a different question: stiffness per kilogram, or how hot a thing can run. Every dot is a real material with a full record behind it.",
    actions: [
      "Click any dot to open that material's record beside the chart",
      "Switch axes between strength, stiffness, and temperature",
      "Hide whole families to isolate a comparison",
      "Share your view: the URL keeps your selection",
    ],
    chapterHref: "/#explorer",
    chapterLabel: "Property space and selection",
    caveat:
      "Values here are chosen to build intuition and to place materials correctly against each other. They are not design allowables.",
  },
  {
    id: "teardowns",
    name: "Product teardowns",
    href: "/tools/teardowns/",
    eyebrow: "Take things apart",
    tagline: "Peel a turbine blade, a lithium cell, and a power module into their material layers.",
    description:
      "A finished product is a stack of materials decisions, and the interesting failures almost never happen inside a layer. They happen where two layers meet. Each layer here has a job, a material, and a way it dies.",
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
      "How atoms stack decides whether a metal stretches or shatters. These are the four unit cells the structure chapters describe. Turn one over and the close-packed planes become obvious, along with why a lattice that has plenty of them yields instead of cracking.",
    actions: [
      "Drag to rotate; scroll to zoom",
      "Switch between face-centred cubic, body-centred cubic, diamond cubic, and hexagonal",
    ],
    chapterHref: "/#structure",
    chapterLabel: "Structure and properties",
    caveat: "Idealized geometry, drawn to teach the packing. Not measured crystallographic data.",
  },
  {
    id: "industry",
    name: "Supply & cost tables",
    href: "/tools/industry/",
    eyebrow: "Follow the money",
    tagline: "Searchable data on chokepoints, producers, cost drivers, and further reading.",
    description:
      "Whether a material is available at all is an industrial question, not a scientific one. Which elements have their refining concentrated in one country, who sets the standards and who can actually make the stuff, what drives the price, and where to read further.",
    actions: [
      "Search and filter across chokepoints, organizations, and cost patterns",
      "Jump out to primary sources and further reading",
    ],
    chapterHref: "/#supply",
    chapterLabel: "Supply and elements",
    caveat:
      "Shares and policy notes are orientation figures. Check the primary statistics before you act on them.",
  },
];
