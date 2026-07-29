/**
 * The gap ledger: how much of the theoretical ceiling we've actually reached.
 * The percentage is the story: open frontier vs. closed frontier.
 */
export interface Gap {
  id: string;
  title: string;
  achieved: string;
  ceiling: string;
  pct: number; // achieved / ceiling, %
  note: string;
}

export const GAPS: Gap[] = [
  {
    id: "fiber",
    title: "Carbon fiber vs. the C–C bond",
    achieved: "7 GPa",
    ceiling: "~100 GPa ideal",
    pct: 7,
    note: "Fifty years of defect removal has claimed 7% of what the bond allows. The frontier is wide open, and it is a processing problem.",
  },
  {
    id: "cnt",
    title: "CNT rope vs. CNT molecule",
    achieved: "9 GPa fiber",
    ceiling: "~100 GPa single tube",
    pct: 9,
    note: "The molecule is finished; the rope loses 90% to slippage between tubes. Load transfer is the entire remaining problem.",
  },
  {
    id: "mof",
    title: "Stable MOFs vs. record porosity",
    achieved: "~1,200 m²/g durable",
    ceiling: "~7,000 m²/g record",
    pct: 17,
    note: "Record frameworks collapse in humid air. The gap is a stability–surface-area trade nobody has broken yet.",
  },
  {
    id: "sc",
    title: "Superconductors vs. room temperature",
    achieved: "135 K ambient-pressure",
    ceiling: "293 K",
    pct: 46,
    note: "Halfway there since 1993, and stuck. No proven theory says the rest is impossible, which is what makes it the great open search.",
  },
];
