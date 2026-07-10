import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MATERIALS, FAMILIES, fmt, type Material } from "../../data/materials";

export type AxisPairId = "sr" | "er" | "st";

interface AxisDef {
  get: (m: Material) => number;
  min: number;
  max: number;
  ticks: number[];
  tickLabel: (v: number) => string;
  title: string;
  /** short form for tooltips */
  short: (m: Material) => string;
}

interface AxisPair {
  id: AxisPairId;
  name: string;
  x: AxisDef;
  y: AxisDef;
  /** guide line y = slope * x in data units, with a label — or null */
  guide: { slope: number; label: string; atX: number } | null;
  /** render direct point labels (offsets are tuned per pair) */
  directLabels: boolean;
}

const compact = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v));

const DENSITY_AXIS: AxisDef = {
  get: (m) => m.rho,
  min: 0.07,
  max: 18,
  ticks: [0.1, 0.3, 1, 3, 10],
  tickLabel: String,
  title: "DENSITY ρ — g/cm³ (LOG)",
  short: (m) => `ρ ${m.rho} g/cm³`,
};

const STRENGTH_AXIS: AxisDef = {
  get: (m) => m.sigma,
  min: 0.2,
  max: 400000,
  ticks: [1, 10, 100, 1000, 10000, 100000],
  tickLabel: compact,
  title: "STRENGTH σ — MPa (LOG)",
  short: (m) => `σ ${fmt(m.sigma)} MPa · ${m.sigType}`,
};

export const AXIS_PAIRS: AxisPair[] = [
  {
    id: "sr",
    name: "STRENGTH · DENSITY",
    x: DENSITY_AXIS,
    y: STRENGTH_AXIS,
    guide: { slope: 296, label: "σ/ρ OF MARAGING STEEL", atX: 0.32 },
    directLabels: true,
  },
  {
    id: "er",
    name: "STIFFNESS · DENSITY",
    x: DENSITY_AXIS,
    y: {
      get: (m) => m.E,
      min: 0.002,
      max: 3000,
      ticks: [0.01, 0.1, 1, 10, 100, 1000],
      tickLabel: compact,
      title: "MODULUS E — GPa (LOG)",
      short: (m) => `E ${fmt(m.E)} GPa`,
    },
    guide: { slope: 25.5, label: "E/ρ OF STEEL", atX: 0.32 },
    directLabels: false,
  },
  {
    id: "st",
    name: "STRENGTH · HEAT",
    x: {
      get: (m) => m.tmax,
      min: 45,
      max: 3500,
      ticks: [100, 300, 1000, 3000],
      tickLabel: (v) => fmt(v),
      title: "MAX SERVICE TEMPERATURE — °C (LOG)",
      short: (m) => `≈${fmt(m.tmax)} °C max service`,
    },
    y: STRENGTH_AXIS,
    guide: null,
    directLabels: false,
  },
];

const MARGIN = { top: 18, right: 24, bottom: 48, left: 60 };

interface TooltipState {
  material: Material;
  cx: number;
  cy: number;
}

interface Props {
  axisPair: AxisPairId;
  hiddenFams: number[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function Chart({ axisPair, hiddenFams, selectedId, onSelect }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(900);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const pair = AXIS_PAIRS.find((p) => p.id === axisPair) ?? AXIS_PAIRS[0];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(el.clientWidth, 640));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setTooltip(null), [axisPair]);

  const cw = width;
  const ch = Math.min(560, Math.max(420, Math.round(cw * 0.58)));
  const iw = cw - MARGIN.left - MARGIN.right;
  const ih = ch - MARGIN.top - MARGIN.bottom;

  const xScale = (v: number) =>
    MARGIN.left + ((Math.log10(v) - Math.log10(pair.x.min)) / (Math.log10(pair.x.max) - Math.log10(pair.x.min))) * iw;
  const yScale = (v: number) =>
    MARGIN.top + ih - ((Math.log10(v) - Math.log10(pair.y.min)) / (Math.log10(pair.y.max) - Math.log10(pair.y.min))) * ih;

  let guideEl = null;
  if (pair.guide) {
    const { slope, label, atX } = pair.guide;
    const x1 = xScale(pair.x.min), y1 = yScale(slope * pair.x.min);
    const x2 = xScale(pair.x.max), y2 = yScale(slope * pair.x.max);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    guideEl = (
      <>
        <line className="guide" x1={x1} y1={y1} x2={x2} y2={y2} />
        <text
          className="guide-label"
          textAnchor="middle"
          transform={`translate(${xScale(atX)} ${yScale(slope * atX) - 9}) rotate(${angle})`}
        >
          {label}
        </text>
      </>
    );
  }

  const visible = MATERIALS.filter((m) => !hiddenFams.includes(m.fam));
  const sel = visible.find((m) => m.id === selectedId);

  let tooltipLeft = 0;
  if (tooltip) {
    const estWidth = 190;
    const flip = tooltip.cx + 14 + estWidth > cw;
    tooltipLeft = flip ? tooltip.cx - estWidth - 14 : tooltip.cx + 14;
  }

  return (
    <div className="chart-scroll" ref={scrollRef}>
      <svg
        id="chart"
        width={cw}
        height={ch}
        viewBox={`0 0 ${cw} ${ch}`}
        role="img"
        aria-label={`Log-log scatter chart of ${pair.name.toLowerCase()} for ${visible.length} engineering materials`}
      >
        {pair.x.ticks.map((v) => (
          <line key={`gx${v}`} className="gridline" x1={xScale(v)} x2={xScale(v)} y1={MARGIN.top} y2={MARGIN.top + ih} />
        ))}
        {pair.x.ticks.map((v) => (
          <text key={`gxl${v}`} className="tick" x={xScale(v)} y={MARGIN.top + ih + 16} textAnchor="middle">
            {pair.x.tickLabel(v)}
          </text>
        ))}
        {pair.y.ticks.map((v) => (
          <line key={`gy${v}`} className="gridline" x1={MARGIN.left} x2={MARGIN.left + iw} y1={yScale(v)} y2={yScale(v)} />
        ))}
        {pair.y.ticks.map((v) => (
          <text key={`gyl${v}`} className="tick" x={MARGIN.left - 8} y={yScale(v) + 3.5} textAnchor="end">
            {pair.y.tickLabel(v)}
          </text>
        ))}

        <line className="axisline" x1={MARGIN.left} x2={MARGIN.left} y1={MARGIN.top} y2={MARGIN.top + ih} />
        <line className="axisline" x1={MARGIN.left} x2={MARGIN.left + iw} y1={MARGIN.top + ih} y2={MARGIN.top + ih} />

        <text className="axis-title" x={MARGIN.left + iw / 2} y={ch - 12} textAnchor="middle">
          {pair.x.title}
        </text>
        <text className="axis-title" textAnchor="middle" transform={`translate(14 ${MARGIN.top + ih / 2}) rotate(-90)`}>
          {pair.y.title}
        </text>

        {guideEl}

        {sel && <circle className="sel-ring" cx={xScale(pair.x.get(sel))} cy={yScale(pair.y.get(sel))} r={9.5} />}

        {visible.map((mt, i) => {
          const cx = xScale(pair.x.get(mt));
          const cy = yScale(pair.y.get(mt));
          const hovered = tooltip?.material.id === mt.id;
          return (
            <g key={mt.id}>
              <circle
                className={`dot f${mt.fam}`}
                cx={cx}
                cy={cy}
                r={hovered ? 7 : 5.5}
                style={{ "--d": `${i * 0.03}s` } as CSSProperties}
              />
              {pair.directLabels && mt.label && (
                <text
                  className={`dlabel${mt.id === selectedId ? " selected" : ""}`}
                  x={cx + mt.label.dx}
                  y={cy + mt.label.dy + 3}
                  textAnchor={mt.label.anchor}
                >
                  {mt.name.replace(/ \(.*\)/, "")}
                </text>
              )}
              <circle
                className="hit"
                cx={cx}
                cy={cy}
                r={16}
                tabIndex={0}
                role="button"
                aria-label={`${mt.name} — ${FAMILIES[mt.fam].name}. ${pair.x.short(mt)}, ${pair.y.short(mt)}.`}
                onPointerEnter={() => setTooltip({ material: mt, cx, cy })}
                onPointerLeave={() => setTooltip(null)}
                onFocus={() => setTooltip({ material: mt, cx, cy })}
                onBlur={() => setTooltip(null)}
                onClick={() => onSelect(mt.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(mt.id);
                  }
                }}
              />
            </g>
          );
        })}
      </svg>

      {tooltip && (
        <div
          className="tooltip"
          role="status"
          style={{ display: "block", left: `${tooltipLeft}px`, top: `${Math.max(2, tooltip.cy - 34)}px` }}
        >
          <span className="tt-name">{tooltip.material.name}</span>
          <span className="tt-row">{pair.y.short(tooltip.material)}</span>
          <span className="tt-row">
            {pair.x.short(tooltip.material)} · {FAMILIES[tooltip.material.fam].name}
          </span>
        </div>
      )}
    </div>
  );
}
