export interface Branch {
  id: string;
  title: string;
  aka: string;
  question: string;
  body: string;
  topics: string[];
  exampleMaterials: string[];
  careers: string;
}

/** Map of the field — not exhaustive, pedagogically useful. */
export const BRANCHES: Branch[] = [
  {
    id: "structural",
    title: "Structural materials",
    aka: "metals · ceramics · polymers · composites",
    question: "What carries load without failing — and for how long?",
    body: "The classical core of the field: strength, stiffness, toughness, fatigue, creep. Microstructure (grains, precipitates, fibers, porosity) is the control panel. Most of the built world is a structural materials problem, even when it is advertised as software.",
    topics: ["Alloy design", "Heat treatment", "Fracture mechanics", "Composites layup"],
    exampleMaterials: ["maraging", "ti64", "cfrp", "sic"],
    careers: "Aerospace structures, automotive lightweighting, civil infrastructure, pressure equipment",
  },
  {
    id: "electronic",
    title: "Electronic & optical materials",
    aka: "semiconductors · dielectrics · photonics",
    question: "How do electrons and photons move through matter?",
    body: "Band structure, defects as dopants or killers, interfaces in devices. Processing is about purity and epitaxy more than tonnage. The same silicon atom is dirt-cheap as sand and extraordinarily expensive as a defect-free wafer.",
    topics: ["Crystal growth", "Doping & defects", "Wide-bandgap", "Thin films"],
    exampleMaterials: ["silicon", "gan", "sic", "diamond"],
    careers: "Fab process, power electronics, optoelectronics, packaging materials",
  },
  {
    id: "functional",
    title: "Functional & energy materials",
    aka: "batteries · magnets · superconductors · catalysts",
    question: "Can matter store energy, make fields, or drive reactions?",
    body: "Here the “property” is often electrochemical capacity, critical current, coercivity, or catalytic activity. Degradation mechanisms (SEI growth, flux pinning loss, demagnetization) dominate lifetime. Supply chains for Li, Co, Ni, rare earths are first-class design constraints.",
    topics: ["Electrodes & electrolytes", "Permanent magnets", "Superconducting tapes", "Catalysis"],
    exampleMaterials: ["ndfeb", "ybco", "uio66"],
    careers: "Battery cells, wind-turbine magnets, fusion magnets, chemical industry",
  },
  {
    id: "soft",
    title: "Soft & biological materials",
    aka: "polymers · gels · tissues · bioinspired",
    question: "What if the material is mostly empty, wet, or alive?",
    body: "Large deformations, time-dependent viscoelasticity, self-assembly, and healing. Silk, UHMWPE, hydrogels, and engineered tissues live here. Design language shifts from yield strength toward network topology and solvent interactions.",
    topics: ["Polymer physics", "Hydrogels", "Biomaterials", "Self-healing"],
    exampleMaterials: ["uhmwpe", "silk", "peek", "pc"],
    careers: "Medical devices, consumer plastics, soft robotics, packaging",
  },
  {
    id: "extreme",
    title: "Extreme environments",
    aka: "UHTCs · radiation · cryogenics · space",
    question: "What still works when the environment is the enemy?",
    body: "Hypersonic leading edges, reactor cladding, cryogenic tanks, ablative heat shields. The material is chosen as much for oxidation kinetics and phase stability as for room-temperature strength. Testing often costs more than the coupon.",
    topics: ["Ultra-high temperature ceramics", "Radiation damage", "Ablators", "Cryogenic toughness"],
    exampleMaterials: ["hfc", "cc", "b4c", "in718"],
    careers: "Defense aerospace, nuclear, space vehicles, energy",
  },
  {
    id: "process",
    title: "Processing & manufacturing science",
    aka: "solidification · deformation · AM · joining",
    question: "How do you turn atoms into a trustworthy part?",
    body: "The unglamorous half of every breakthrough. Welding, additive manufacturing, coating, machining, and heat treatment decide whether a lab alloy becomes a flight part. Process–structure–property–performance is the central mantra for a reason.",
    topics: ["Solidification", "Thermomechanical processing", "Additive manufacturing", "Joining"],
    exampleMaterials: ["al7075", "ti64", "in718"],
    careers: "Process metallurgy, AM process development, quality & NDE",
  },
  {
    id: "theory",
    title: "Theory, computation & informatics",
    aka: "DFT · CALPHAD · ML · databases",
    question: "Can we predict before we melt?",
    body: "Simulation and data reduce the search space; they do not abolish experiment. The modern loop couples databases (Materials Project, OPTIMADE…), thermodynamic modeling, and targeted synthesis. Judgment still decides which predicted phase is worth a furnace run.",
    topics: ["DFT & atomistics", "CALPHAD", "Materials databases", "Active learning"],
    exampleMaterials: ["hea", "graphene"],
    careers: "Computational materials, data science in R&D, national labs",
  },
  {
    id: "characterization",
    title: "Characterization science",
    aka: "microscopy · diffraction · spectroscopy",
    question: "How do we know what we made?",
    body: "Instruments and interpretation are a discipline of their own. A TEM micrograph without sample-prep honesty is fiction; a diffraction pattern without phase ID discipline is decoration. This branch makes every other branch accountable.",
    topics: ["Electron microscopy", "X-ray methods", "Surface analysis", "In situ testing"],
    exampleMaterials: [],
    careers: "Core facilities, failure analysis, national user facilities",
  },
];
