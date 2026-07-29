export interface MethodStage {
  id: string;
  n: string;
  title: string;
  summary: string;
  detail: string;
  techniques: { name: string; what: string }[];
  failureModes: string[];
}

/** The materials development pipeline: lab to something you can buy. */
export const PIPELINE: MethodStage[] = [
  {
    id: "define",
    n: "01",
    title: "Define the job",
    summary: "A material is never free-floating. It answers a load case, environment, lifetime, cost, and manufacturing route.",
    detail:
      "Good projects start from the function: carry X MPa at Y °C for Z hours in this fluid, at this price, with this process. Ashby’s method formalizes this as translation of design requirements into material indices (σ/ρ, E/ρ, KIc, …). Skipping this step is how you get a “miracle powder” with nowhere to go.",
    techniques: [
      { name: "Requirements translation", what: "Loads, temperature, corrosion, cycle life, regulatory class" },
      { name: "Material indices", what: "Figures of merit for light stiff beams, strong ties, insulating walls…" },
      { name: "Constraint screening", what: "Hard nos: max T, toxicity, magnetic, transparency" },
    ],
    failureModes: [
      "Optimizing a single property that is not the bottleneck",
      "Ignoring joinability, inspectability, or repair",
    ],
  },
  {
    id: "synthesize",
    n: "02",
    title: "Make the matter",
    summary: "Composition is only half the recipe. Processing history writes the microstructure that actually carries load or current.",
    detail:
      "Synthesis routes span melt solidification, powder metallurgy, CVD/PVT crystal growth, sol–gel, electrodeposition, additive manufacturing, and mechanical alloying. Each imprints defects, texture, residual stress, and phase distribution. Two samples with the same nominal chemistry can differ by 2× in strength depending on heat treatment alone.",
    techniques: [
      { name: "Melting & casting", what: "VIM, VAR and ESR, chasing the cleanliness fatigue-critical metals need" },
      { name: "Powder routes", what: "Atomization, HIP and sintering, for near-net-shape ceramics and superalloys" },
      { name: "Vapor growth", what: "CVD, PVD, MBE and PVT, for films and semiconductor crystals" },
      { name: "Deformation processing", what: "Rolling, forging and extrusion, which set texture and refine grains" },
    ],
    failureModes: [
      "Lab batch that cannot be enlarged without property collapse",
      "Uncontrolled oxygen/nitrogen pickup (esp. reactive metals, BMGs)",
    ],
  },
  {
    id: "structure",
    n: "03",
    title: "See the structure",
    summary: "Characterization answers: what did we actually make? Phases, defects, interfaces, chemistry at the relevant length scale.",
    detail:
      "Materials science is hierarchical: electrons → unit cell → defects → grains → components. Tools are matched to scale: XRD for phases, SEM/TEM for microstructure, APT for atomic chemistry, EBSD for orientation, AFM for surfaces, spectroscopy for bonding and electronic structure.",
    techniques: [
      { name: "Diffraction", what: "XRD, neutron and electron, reading crystal structure and residual stress" },
      { name: "Microscopy", what: "Optical, SEM, TEM and STEM, reading morphology and defects" },
      { name: "Spectroscopy", what: "EDS, XPS, Raman and EELS, reading chemistry and bonding" },
      { name: "Tomography", what: "X-ray CT and serial sectioning, mapping damage and porosity in 3D" },
    ],
    failureModes: [
      "Reporting bulk chemistry while the failure is interfacial",
      "Imaging the wrong length scale for the property of interest",
    ],
  },
  {
    id: "test",
    n: "04",
    title: "Test the property",
    summary: "Mechanical, thermal, electrical, magnetic and chemical, run under conditions that resemble service rather than a convenient lab standard.",
    detail:
      "A tensile curve is the beginning, not the end. Creep, fatigue, fracture toughness, wear, corrosion, dielectric breakdown, critical current, thermal conductivity. Each has its standards (ASTM, ISO) and each has its traps (sample size effects, surface finish, loading rate, environment).",
    techniques: [
      { name: "Mechanical", what: "Tension, compression, hardness, fatigue, fracture (KIc, J)" },
      { name: "Thermal", what: "DSC, TGA, dilatometry, laser flash conductivity, max service tests" },
      { name: "Electrical / magnetic", what: "Four-point resistivity, Hall, BH curves, Jc(B,T)" },
      { name: "Environmental", what: "Salt spray, SCC, oxidation, radiation, hydrogen embrittlement" },
    ],
    failureModes: [
      "Coupon tests that ignore notches, welds, or size effects",
      "Single-shot ultimate strength without toughness or fatigue",
    ],
  },
  {
    id: "model",
    n: "05",
    title: "Model & iterate",
    summary: "Theory and computation close the loop: predict phases, suggest compositions, explain failures, design the next experiment.",
    detail:
      "CALPHAD predicts equilibrium phases; DFT estimates formation energies and elastic tensors; crystal plasticity and fracture models link microstructure to continuum response; machine learning accelerates search, provided it was trained on trustworthy data. Models without experimental falsification become folklore with better fonts.",
    techniques: [
      { name: "Thermodynamics", what: "CALPHAD databases, phase stability" },
      { name: "Electronic structure", what: "DFT for crystals, defects, surfaces" },
      { name: "Continuum / meso", what: "FEM, crystal plasticity, damage mechanics" },
      { name: "Informatics", what: "Materials Project, OPTIMADE, active learning loops" },
    ],
    failureModes: [
      "Believing a DFT ground state is a manufacturable alloy",
      "Training ML on unclean or non-transferable data",
    ],
  },
  {
    id: "scale",
    n: "06",
    title: "Scale, qualify, buy",
    summary: "The last mile is often the hardest: yield, cost, standards, supply chain, and twenty years of trust.",
    detail:
      "Aerospace and nuclear materials live under qualification regimes that dwarf the cost of the first lab heat. Even consumer alloys need statistical process control, nondestructive inspection, and scrap economics. A record in Nature is a hypothesis about industry, not an SKU.",
    techniques: [
      { name: "Process scale-up", what: "Pilot melts, continuous casting, wafer diameter jumps" },
      { name: "Qualification", what: "Allowables, design curves, pedigree paperwork" },
      { name: "NDE", what: "Ultrasound, radiography and eddy current, finding defects without breaking parts" },
      { name: "Supply chain", what: "Ore → refined intermediate → mill product → part" },
    ],
    failureModes: [
      "Lab hero samples with no reproducible process window",
      "Single-source elements or proprietary melts you cannot dual-source",
    ],
  },
];

export interface TestFamily {
  id: string;
  title: string;
  asks: string;
  examples: string[];
}

export const TEST_FAMILIES: TestFamily[] = [
  {
    id: "quasi-static",
    title: "Quasi-static mechanics",
    asks: "How does it deform and fail when pulled or bent slowly?",
    examples: ["Yield & UTS", "Young’s modulus", "Ductility / elongation", "Hardness maps"],
  },
  {
    id: "time-dependent",
    title: "Time & cycles",
    asks: "What happens when load lasts years or repeats a million times?",
    examples: ["Creep rupture", "Fatigue S–N curves", "Crack growth da/dN", "Stress relaxation"],
  },
  {
    id: "fracture",
    title: "Fracture & damage tolerance",
    asks: "If a crack exists, does the part fail gracefully or explode?",
    examples: ["KIc / J-integral", "Charpy impact", "R-curves", "Defect-tolerant design"],
  },
  {
    id: "functional",
    title: "Functional response",
    asks: "How does it carry heat, current, flux, or light?",
    examples: ["Thermal conductivity", "Resistivity / mobility", "Magnetic remanence", "Optical bandgap"],
  },
];
