import { useState } from "react";
import { FAMILIES, MATERIALS } from "../../data/materials";
import Chart, { AXIS_PAIRS, type AxisPairId } from "./Chart";
import DataTable from "./DataTable";
import SpecPanel from "./SpecPanel";

export default function Explorer() {
  const [selectedId, setSelectedId] = useState("graphene");
  const [view, setView] = useState<"chart" | "table">("chart");
  const [axisPair, setAxisPair] = useState<AxisPairId>("sr");
  const [hiddenFams, setHiddenFams] = useState<number[]>([]);

  const selected = MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];

  const toggleFam = (i: number) =>
    setHiddenFams((prev) => (prev.includes(i) ? prev.filter((f) => f !== i) : [...prev, i]));

  return (
    <div className="explorer">
      <div className="chart-cell">
        <div className="chart-top">
          <div className="axis-switch" role="group" aria-label="Chart axes">
            {AXIS_PAIRS.map((p) => (
              <button
                key={p.id}
                aria-pressed={axisPair === p.id}
                onClick={() => setAxisPair(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <button
            className="view-toggle"
            aria-pressed={view === "table"}
            onClick={() => setView(view === "chart" ? "table" : "chart")}
          >
            {view === "chart" ? "TABLE VIEW" : "CHART VIEW"}
          </button>
        </div>

        <div className="legend" aria-label="Material families — click to hide or show">
          {FAMILIES.map((f, i) => (
            <button
              className={`li${hiddenFams.includes(i) ? " off" : ""}`}
              key={f.id}
              aria-pressed={!hiddenFams.includes(i)}
              onClick={() => toggleFam(i)}
            >
              <span className="sw" style={{ background: `var(--fam${i})` }} />
              {f.name}
            </button>
          ))}
        </div>

        {view === "chart" ? (
          <Chart axisPair={axisPair} hiddenFams={hiddenFams} selectedId={selectedId} onSelect={setSelectedId} />
        ) : (
          <DataTable selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </div>

      <SpecPanel material={selected} />
    </div>
  );
}
