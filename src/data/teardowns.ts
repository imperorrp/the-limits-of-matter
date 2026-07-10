export interface TeardownLayer {
  id: string;
  name: string;
  role: string;
  material: string;
  detail: string;
  /** link into /materials/[id] when available */
  recordId?: string;
  /** SVG path/region fill order (painter’s algorithm: 0 = back) */
  z: number;
}

export interface TeardownSpec {
  id: string;
  title: string;
  subtitle: string;
  layers: TeardownLayer[];
}

export const TEARDOWNS: TeardownSpec[] = [
  {
    id: "blade",
    title: "High-pressure turbine blade",
    subtitle: "Superalloy crystal + cooling + thermal barrier — a materials stack, not a grade name.",
    layers: [
      {
        id: "tbc",
        name: "Thermal barrier coating (TBC)",
        role: "Thermal insulation",
        material: "Yttria-stabilized zirconia (ceramic topcoat)",
        detail:
          "Low-conductivity ceramic lowers metal temperature. Spallation and sintering limit life; bond coat chemistry is part of the system.",
        z: 4,
      },
      {
        id: "bond",
        name: "Bond coat",
        role: "Oxidation barrier / adhesion",
        material: "MCrAlY or PtAl-type coatings",
        detail:
          "Forms a protective alumina scale and sticks the ceramic to the alloy. Failure often starts here as rumpling or interdiffusion.",
        z: 3,
      },
      {
        id: "crystal",
        name: "Single-crystal superalloy body",
        role: "Load at temperature",
        material: "Ni-base superalloy (γ/γ′), directionally solidified / SX",
        detail:
          "No grain boundaries along the primary load path reduces creep. Composition and heat treatment set precipitate structure.",
        recordId: "in718",
        z: 2,
      },
      {
        id: "cooling",
        name: "Internal cooling passages",
        role: "Convective heat removal",
        material: "Machined / cast channels in the alloy",
        detail:
          "Film and internal cooling let metal survive gas temperatures above the alloy melting point. Geometry is a materials–manufacturing co-design.",
        z: 1,
      },
      {
        id: "core",
        name: "Core / root attachment",
        role: "Load into disk",
        material: "Same alloy family; fir-tree geometry",
        detail:
          "Concentrated stresses and fretting at the root; inspectability and coating coverage matter as much as bulk creep strength.",
        z: 0,
      },
    ],
  },
  {
    id: "cell",
    title: "Cylindrical Li-ion cell (21700-class)",
    subtitle: "Electrodes, separator, electrolyte, and can — energy density is a stack problem.",
    layers: [
      {
        id: "can",
        name: "Can & cap",
        role: "Containment / safety",
        material: "Nickel-plated steel or Al alloy can",
        detail:
          "Mechanical abuse, vent paths, and thermal runaway design live at the can and CID/vent stack—not only in the jelly roll chemistry.",
        z: 4,
      },
      {
        id: "anode",
        name: "Anode coating",
        role: "Host for Li⁺",
        material: "Graphite (sometimes Si blend) on Cu foil",
        detail:
          "Capacity and first-cycle loss track particle design and SEI formation. Silicon raises capacity and volume-change pain.",
        z: 3,
      },
      {
        id: "sep",
        name: "Separator",
        role: "Electronic insulator, ionic path",
        material: "Polyolefin membrane (+ ceramic coats)",
        detail:
          "Shutdown behavior and wet-out matter for safety. Pinholes and wrinkles are manufacturing-critical defects.",
        z: 2,
      },
      {
        id: "cathode",
        name: "Cathode coating",
        role: "Li source / sink",
        material: "NMC, LFP, or related oxides/phosphates on Al foil",
        detail:
          "Crystal chemistry sets voltage and stability; particle morphology and coatings fight fade and gas.",
        z: 1,
      },
      {
        id: "electrolyte",
        name: "Electrolyte",
        role: "Ion transport",
        material: "Li salt in organic carbonate solvents (+ additives)",
        detail:
          "Flammability, impedance growth, and SEI quality dominate lifetime. Solid electrolytes are a separate manufacturing arc.",
        z: 0,
      },
    ],
  },
  {
    id: "package",
    title: "Power device package (sketch)",
    subtitle: "Silicon or SiC die in a thermal–mechanical stack.",
    layers: [
      {
        id: "lid",
        name: "Lid / mold compound",
        role: "Protection",
        material: "Epoxy mold compound or metal lid",
        detail: "Moisture, CTE, and thermal path constraints.",
        z: 3,
      },
      {
        id: "wire",
        name: "Interconnects",
        role: "Current / signal",
        material: "Cu/Al wire bonds or Cu clips",
        detail: "Electromigration and fatigue under power cycling.",
        z: 2,
      },
      {
        id: "die",
        name: "Semiconductor die",
        role: "Switch / diode",
        material: "Si or SiC device layers",
        detail: "Defect density and field reliability; wide-bandgap shifts thermal and packaging loads.",
        recordId: "sic",
        z: 1,
      },
      {
        id: "dba",
        name: "Substrate / baseplate",
        role: "Heat spreading",
        material: "DBC ceramic or metal base",
        detail: "Thermal resistance and mechanical stress under ΔT cycles often limit module life.",
        z: 0,
      },
    ],
  },
];
