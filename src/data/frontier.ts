import type { MaterialStatus } from "./materials";

/**
 * Functional frontier systems — materials whose story isn't strength-per-kilogram.
 * They don't plot on the structural Ashby chart; each carries its own headline metric.
 */
export interface FrontierSystem {
  id: string;
  name: string;
  /** domain eyebrow, e.g. SUPERCONDUCTOR */
  domain: string;
  status: MaterialStatus;
  /** the one number that matters, split for typography */
  heroValue: string;
  heroUnit: string;
  heroLabel: string;
  /** displayed spec rows on the detail page */
  specs: { k: string; v: string; note?: string }[];
  why: string;
  mechanism: string;
  ceiling: string;
  making: string;
  cost: string;
  uses: string;
  refs?: string[];
}

export const FRONTIER_SYSTEMS: FrontierSystem[] = [
  {
    id: "silicon",
    name: "Silicon (9N)",
    domain: "The incumbent",
    status: "mature",
    heroValue: "99.9999999",
    heroUnit: "%",
    heroLabel: "purity of electronic-grade crystal — the purest thing humans mass-produce",
    specs: [
      { k: "BANDGAP", v: "1.12 eV", note: "indirect" },
      { k: "ELECTRON MOBILITY", v: "≈1,400 cm²/V·s" },
      { k: "CRYSTAL", v: "diamond cubic, Fd-3m" },
      { k: "WAFER SIZE", v: "300 mm", note: "450 mm shelved" },
      { k: "POLYSILICON PRICE", v: "≈$10–15/kg" },
    ],
    why: "Every frontier semiconductor is measured against this baseline. Silicon is not the best at anything — not mobility, not bandgap, not heat — but it grows a perfect insulating oxide, scales to 300 mm wafers, and carries seventy years of compounding process knowledge. The incumbent advantage in materials is the strongest moat in technology.",
    mechanism: "A diamond-cubic covalent crystal with a 1.12 eV indirect bandgap — small enough to switch with volts, large enough to stay quiet at room temperature. Doping swings its conductivity across ten orders of magnitude, and its native oxide is the cleanest semiconductor–insulator interface known.",
    ceiling: "Physics is closing in from three sides: the bandgap sets a ~0.5 V floor on switching, mobility caps how fast electrons move through the lattice, and at ~150 °C junctions leak too much to compute. Power electronics already left for SiC and GaN; logic stays because nothing else has the ecosystem.",
    making: "Quartz is carbothermically reduced, converted to trichlorosilane, distilled to eleven-nines purity (the Siemens process), then pulled from a 1,414 °C melt as a single dislocation-free crystal up to 300 mm across — the Czochralski method, still recognizably the 1916 technique, refined to atomic perfection.",
    cost: "Polysilicon ≈$10–15/kg; a finished 300 mm wafer ≈$100–200; that same wafer, patterned at a leading-edge node, several tens of thousands of dollars. The value of materials engineering, expressed as a single supply chain.",
    uses: "every chip on earth · solar cells · MEMS sensors",
    refs: ["Sze, Physics of Semiconductor Devices", "SEMI silicon wafer standards"],
  },
  {
    id: "gan",
    name: "Gallium nitride",
    domain: "Wide bandgap",
    status: "scaling",
    heroValue: "3.4",
    heroUnit: "eV",
    heroLabel: "bandgap — 3× silicon, and ten times the breakdown field",
    specs: [
      { k: "BANDGAP", v: "3.4 eV", note: "direct" },
      { k: "BREAKDOWN FIELD", v: "≈3.3 MV/cm", note: "~10× silicon" },
      { k: "ELECTRON MOBILITY", v: "≈2,000 cm²/V·s", note: "2DEG channel" },
      { k: "CRYSTAL", v: "wurtzite, P6₃mc" },
      { k: "SUBSTRATE", v: "Si, SiC, sapphire", note: "native GaN rare" },
    ],
    why: "The material behind every fast phone charger and most 5G base stations. A wide bandgap means GaN devices block high voltage in a fraction of the silicon footprint and switch faster with less loss — power electronics shrunk by physics, not cleverness.",
    mechanism: "A direct 3.4 eV bandgap and a polarization trick: at an AlGaN/GaN interface, built-in electric fields summon a two-dimensional electron gas — a sheet of fast carriers that exists without any doping at all. That 2DEG is the transistor channel.",
    ceiling: "The substrate problem. Native GaN crystals are so hard to grow that nearly all devices are built on foreign substrates — silicon, SiC, sapphire — and inherit millions of defects per square centimetre from the lattice mismatch. Vertical high-voltage devices wait on bulk GaN that barely exists.",
    making: "Epitaxial layers grown by MOCVD at ~1,000 °C from trimethylgallium and ammonia, on 200 mm silicon for cost or SiC for performance. Bulk native crystals need ammonothermal growth — ammonia at 2,000+ atmospheres — which is why a native wafer costs more than the device line it feeds.",
    cost: "GaN-on-Si rides the silicon fab ecosystem toward commodity pricing; GaN-on-SiC carries the SiC substrate premium; bulk native GaN wafers run thousands of dollars per 50 mm. Gallium itself is a bauxite byproduct under Chinese export control since 2023 — the supply story is upstream of the physics.",
    uses: "fast chargers · 5G RF amplifiers · EV onboard converters · radar",
    refs: ["Amano/Akasaki/Nakamura Nobel lectures 2014", "Yole GaN power reports"],
  },
  {
    id: "ybco",
    name: "YBCO (ReBCO tape)",
    domain: "Superconductor",
    status: "scaling",
    heroValue: "92",
    heroUnit: "K",
    heroLabel: "critical temperature — superconducting above liquid nitrogen's 77 K",
    specs: [
      { k: "CRITICAL TEMP Tc", v: "92 K" },
      { k: "CRITICAL FIELD", v: ">100 T", note: "at 4.2 K" },
      { k: "CRYSTAL", v: "orthorhombic Pmmm", note: "δ≈0; tetragonal = insulator" },
      { k: "GRAIN ALIGNMENT", v: "<4°", note: "or Jc collapses" },
      { k: "COST TODAY", v: "≈$21+/kA·m", note: "target ≈$10" },
    ],
    why: "Zero electrical resistance at a temperature liquid nitrogen can reach — the difference between superconductivity as a laboratory ritual and superconductivity as an industrial material. ReBCO tape is what made compact fusion (SPARC, and everyone chasing it) a fundable proposition.",
    mechanism: "A layered cuprate perovskite where superconductivity lives in copper-oxide planes. It only works in the orthorhombic phase: the oxygen vacancy parameter δ tunes it from superconductor (δ≈0) to insulator (δ≈1) — the same crystal, one oxygen atom per cell apart. Performance is bounded by the Tc–Hc–Jc envelope; cross any of the three and the state collapses.",
    ceiling: "Grain boundaries. Misalign neighbouring crystals by more than about 4° and the critical current drops off a cliff — the boundary becomes a resistive weak link. That single geometric fact dictates the entire manufacturing architecture: you cannot draw this ceramic into wire; you must grow it, aligned, on a moving ribbon.",
    making: "Second-generation tape: a flexible metal ribbon is buffered with biaxially textured templates (IBAD or RABiTS), and the superconductor is deposited epitaxially on top — kilometres of tape, every crystal grain pointing the same way to within a few degrees. First-generation BSCCO wire, by contrast, packs powder into silver tubes and rolls it (OPIT).",
    cost: "Measured in $/kA·m — dollars per kiloamp of current per metre. Copper parity is ≈$10; 1G BSCCO sits near $21 on materials alone because the silver sheath is two-thirds of its cross-section. 2G ReBCO replaces silver with nickel alloy and is riding fusion demand down the cost curve.",
    uses: "fusion magnets · NMR/MRI · power cables (demo) · maglev",
    refs: ["Larbalestier et al. 2001 (Nature)", "CFS/MIT SPARC HTS publications"],
  },
  {
    id: "mos2",
    name: "Molybdenum disulfide",
    domain: "2D semiconductor",
    status: "lab",
    heroValue: "1.8",
    heroUnit: "eV",
    heroLabel: "direct bandgap at monolayer — the bulk crystal's is 1.2 eV, indirect",
    specs: [
      { k: "BANDGAP (1L)", v: "1.8 eV", note: "direct" },
      { k: "BANDGAP (BULK)", v: "1.2 eV", note: "indirect" },
      { k: "THICKNESS", v: "0.65 nm", note: "one S–Mo–S layer" },
      { k: "PHASES", v: "2H semiconducting / 1T metallic" },
      { k: "STRAIN LIMIT", v: "≈1%", note: "kills the direct gap" },
    ],
    why: "Silicon can't get thinner than its own disorder; MoS₂ is a semiconductor that is *born* atomically thin. When transistor channels shrink below ~3 nm, silicon's mobility collapses — a monolayer TMD channel keeps working, which is why every leading-edge fab has a 2D-materials program.",
    mechanism: "A sandwich of molybdenum between two sulfur sheets, held to its neighbours only by van der Waals forces. Peel to a single layer and the band structure reorganizes: indirect 1.2 eV becomes direct 1.8 eV, photoluminescence switches on, and the material becomes a genuine atomic-scale transistor channel.",
    ceiling: "Contacts and vacancies. Every missing sulfur atom is a charge trap; metal contacts pin the Fermi level and impose resistance that swamps the channel's intrinsic speed. And the direct gap is fragile — about 1% of tensile strain shifts it back to indirect. The molecule is perfect; the interfaces are not.",
    making: "Research flakes are still exfoliated with tape, Nobel-style. Wafer scale means hot-wall CVD — MoO₃ and sulfur vapor over sapphire at ~700–1,000 °C — then transferring the monolayer to the device wafer without wrinkles, cracks, or polymer residue. Growing uniform single crystals across 300 mm is the field's holy grail.",
    cost: "There is no market price — there is prototyping. A CVD monolayer on sapphire is priced per square centimetre like early graphene; integration cost, not material cost, is the real number, and it is measured in fab-years.",
    uses: "sub-3nm transistor research · photodetectors · dry lubricant (bulk form)",
    refs: ["Mak et al. 2010 (PRL)", "IMEC 2D-FET roadmaps"],
  },
  {
    id: "mxene",
    name: "Ti₃C₂Tₓ MXene",
    domain: "2D carbide",
    status: "lab",
    heroValue: "10⁴",
    heroUnit: "S/cm",
    heroLabel: "metallic conductivity in a water-processable 2D flake",
    specs: [
      { k: "CONDUCTIVITY", v: "up to ~10⁴ S/cm", note: "thin film" },
      { k: "FORMULA", v: "Mₙ₊₁XₙTₓ" },
      { k: "SURFACE GROUPS", v: "–O, –OH, –F, –Cl" },
      { k: "PARENT PHASE", v: "Ti₃AlC₂ (MAX)" },
      { k: "DISCOVERED", v: "2011, Drexel" },
    ],
    why: "A 2D material that conducts like a metal but disperses in water like clay — no other flake does both. That combination makes MXenes the leading candidate for printable supercapacitor electrodes, electromagnetic shielding you can spray on, and battery anodes that charge in minutes.",
    mechanism: "Atomically thin titanium-carbide sheets carved out of a layered parent crystal (a MAX phase) by dissolving away its aluminium layers. The carbide core conducts; the surface terminations left by etching — oxygen, hydroxyl, fluorine, chlorine — control everything else, from ion storage to stability.",
    ceiling: "Its own surface chemistry, twice over. Conventional hydrofluoric-acid etching leaves fluorine terminations that block the very ion diffusion the applications need. And the flakes oxidize in humid air over weeks — a shelf-life problem no one has fully solved. The material is defined by its synthesis scars.",
    making: "Classically: soak the MAX phase in HF or in-situ HF (LiF + HCl), wash extensively, sonicate to delaminate single flakes. The frontier is fluorine-free routes — molten Lewis-acid salts like ZnCl₂ displace the aluminium, and vacuum distillation recovers the volatile metals, yielding cleaner terminations and a closed chemical loop.",
    cost: "Lab-scale prices in the dollars-per-gram range, dominated not by titanium or carbon but by acid handling, washing water, and waste treatment. The fluorine-free molten-salt routes are as much a cost story as a chemistry one.",
    uses: "supercapacitors · EMI shielding · printed antennas · desalination (dev)",
    refs: ["Naguib et al. 2011 (Adv. Mater.)", "Gogotsi group MXene reviews"],
  },
  {
    id: "uio66",
    name: "UiO-66 (Zr-MOF)",
    domain: "Porous crystal",
    status: "scaling",
    heroValue: "1,200",
    heroUnit: "m²/g",
    heroLabel: "internal surface area — a gram unfolds to a badminton court",
    specs: [
      { k: "SURFACE AREA", v: "≈1,200 m²/g", note: "family record ~7,000" },
      { k: "PORE SIZE", v: "0.6–0.8 nm" },
      { k: "NODE", v: "Zr₆O₄(OH)₄ cluster" },
      { k: "LINKER", v: "terephthalate" },
      { k: "STABILITY", v: "water-stable to ~500 °C", note: "rare among MOFs" },
    ],
    why: "Metal-organic frameworks are crystals built mostly of emptiness — scaffolds whose pores can be sized to grab one molecule and ignore another. That's a technology for pulling CO₂ from flue gas, water from desert air, and hydrogen into tanks. UiO-66 is the family's workhorse because it survives the one thing most MOFs can't: water.",
    mechanism: "Zirconium-oxide clusters linked by terephthalate struts into a face-centred cubic cage network. The high-valence Zr–carboxylate bond is the trick — strong enough to shrug off the hydrolysis that collapses classic frameworks like MOF-5, whose metal–linker bonds water simply takes apart.",
    ceiling: "The trade is fundamental: more surface area means longer linkers means weaker, floppier frameworks. Record-holders near 7,000 m²/g are gossamer that collapses under humidity or pressure; UiO-66 holds a durable ~1,200. Closing that gap without losing stability is the field's central open problem.",
    making: "Classically a batch solvothermal crystallization — metal salt and linker in hot DMF for hours to days — which is exactly what you can't scale. Continuous-flow reactors, spray drying, and even mechanochemical (ball-mill) routes are converting MOFs from labware to tonnage; water-based UiO-66 syntheses now exist.",
    cost: "Lab quantities historically ran hundreds of dollars per kilogram, dominated by organic linkers and solvent. Continuous processes are pushing toward tens of dollars — the number that decides whether MOF carbon capture is a slide deck or an industry.",
    uses: "gas storage · carbon capture (pilot) · atmospheric water harvesting · catalysis",
    refs: ["Cavka et al. 2008 (JACS)", "Yaghi group reticular chemistry reviews"],
  },
  {
    id: "ndfeb",
    name: "Nd₂Fe₁₄B magnet",
    domain: "Permanent magnet",
    status: "mature",
    heroValue: "≈415",
    heroUnit: "kJ/m³",
    heroLabel: "energy product of top grades — the densest permanent magnetism known",
    specs: [
      { k: "ENERGY PRODUCT", v: "≈415 kJ/m³", note: "N52 grade" },
      { k: "REMANENCE", v: "≈1.4 T" },
      { k: "CRYSTAL", v: "tetragonal P4₂/mnm" },
      { k: "CURIE TEMP", v: "312 °C", note: "Dy added for heat" },
      { k: "REFINING", v: "≈90% China" },
    ],
    why: "The strongest permanent magnets ever made, and the quiet enabler of the electric century: every EV traction motor, wind turbine generator, hard drive, and robot joint actuator is designed around this one tetragonal crystal. No discovered material replaces it.",
    mechanism: "The Nd₂Fe₁₄B crystal locks iron's magnetism along one axis with enormous anisotropy borrowed from neodymium's 4f electrons. Sintered magnets align millions of grains before densifying, so the whole block remembers one direction — coercivity is microstructure, not just chemistry.",
    ceiling: "Heat and dysprosium. Above ~150 °C the magnet starts forgetting; the fix is substituting heavy rare-earth dysprosium, which triples the input cost and deepens the supply-chain dependence. The theoretical energy-product ceiling (~512 kJ/m³) is nearly reached — this is a mature material with a geopolitical problem.",
    making: "Strip-cast alloy is hydrogen-decrepitated and jet-milled to ~3 μm powder, pressed in an aligning magnetic field, sintered at ~1,050 °C, and precision-ground. Grain-boundary diffusion of Dy — painting it on and diffusing it just where coercivity is needed — is the state of the art in using less of the scarcest element.",
    cost: "≈$50–100/kg for sintered magnets, swinging hard with rare-earth prices (Nd oxide has moved 5× in a year before). The real cost is strategic: ~90% of separation and refining capacity sits in one country, which is why magnet recycling and iron-nitride startups keep getting funded.",
    uses: "EV motors · wind generators · robot actuators · headphones",
    refs: ["Sagawa et al. 1984", "USGS rare earth commodity summaries", "Adamas Intelligence"],
  },
  {
    id: "bi4br4",
    name: "Bi₄Br₄ (topological)",
    domain: "Topological insulator",
    status: "lab",
    heroValue: "0",
    heroUnit: "backscatter",
    heroLabel: "edge electrons that cannot U-turn off non-magnetic defects — by symmetry",
    specs: [
      { k: "CLASS", v: "second-order TI", note: "1D hinge states" },
      { k: "PROTECTION", v: "time-reversal symmetry" },
      { k: "TRANSPORT", v: "spin-momentum locked" },
      { k: "CRYSTAL", v: "quasi-1D chains, C2/m" },
      { k: "GROWTH", v: "MBE / vapor transport" },
    ],
    why: "Most materials fight disorder with purity. Topological materials make disorder irrelevant: their surface electrons are protected by the topology of the band structure itself, the way a knot stays knotted however you shake the rope. If quantum computers ever get fault-tolerant hardware for free, it starts here.",
    mechanism: "The bulk is an insulator, but band inversion forces conducting states to exist at the boundary — and time-reversal symmetry locks each electron's spin to its direction of travel. A non-magnetic defect cannot reverse the momentum without flipping the spin, so backscattering is symmetry-forbidden, not merely unlikely.",
    ceiling: "The bulk keeps leaking. Real crystals have vacancies and charge puddles that short-circuit the protected surface with ordinary conduction, drowning the topological signal. Higher-order materials like Bi₄Br₄ — where protected states live on 1D hinges rather than 2D surfaces — are the current bet for cleaner transport at working temperatures.",
    making: "Molecular beam epitaxy or chemical vapor transport of single crystals, with the real craft in interfaces: coupling a topological insulator cleanly to an s-wave superconductor is how Majorana modes — the would-be topological qubits — are supposed to appear. Interface chemistry, as ever, is where theory meets a mess.",
    cost: "Research-grade single crystals, priced per experiment rather than per kilogram. This entry is on the chart not as a product but as a direction: the first material class designed around a mathematical invariant instead of a bond strength.",
    uses: "quantum device research · spintronics candidates · Majorana searches",
    refs: ["Hasan & Kane 2010 (RMP)", "Noguchi et al. 2021 (Nat. Mater.)"],
  },
];
