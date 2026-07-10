import { useCallback, useEffect, useState } from "react";
import { FAMILIES, MATERIALS } from "../../data/materials";
import Chart, { AXIS_PAIRS, type AxisPairId } from "./Chart";
import DataTable from "./DataTable";
import SpecPanel from "./SpecPanel";

function readParams() {
  if (typeof window === "undefined") {
    return { m: "graphene", axes: "sr" as AxisPairId, view: "chart" as "chart" | "table" };
  }
  const q = new URLSearchParams(window.location.search);
  const m = q.get("m") || "graphene";
  const axesRaw = q.get("axes") || "sr";
  const axes = (AXIS_PAIRS.some((p) => p.id === axesRaw) ? axesRaw : "sr") as AxisPairId;
  const view = q.get("view") === "table" ? "table" : "chart";
  return { m, axes, view: view as "chart" | "table" };
}

const PRESETS: { label: string; m: string; axes: AxisPairId }[] = [
  { label: "Light & strong", m: "t1100", axes: "sr" },
  { label: "Stiff fibers", m: "cfrp", axes: "er" },
  { label: "Hot metals", m: "in718", axes: "st" },
  { label: "Frontier C", m: "graphene", axes: "sr" },
];

export default function Explorer() {
  const initial = readParams();
  const [selectedId, setSelectedId] = useState(initial.m);
  const [view, setView] = useState<"chart" | "table">(initial.view);
  const [axisPair, setAxisPair] = useState<AxisPairId>(initial.axes);
  const [hiddenFams, setHiddenFams] = useState<number[]>([]);

  const selected =
    MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];

  const pushUrl = useCallback(
    (m: string, axes: AxisPairId, v: "chart" | "table") => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      url.searchParams.set("m", m);
      url.searchParams.set("axes", axes);
      if (v === "table") url.searchParams.set("view", "table");
      else url.searchParams.delete("view");
      // keep hash if on instrument
      window.history.replaceState({}, "", url.toString());
    },
    [],
  );

  useEffect(() => {
    pushUrl(selectedId, axisPair, view);
  }, [selectedId, axisPair, view, pushUrl]);

  useEffect(() => {
    const onPop = () => {
      const p = readParams();
      setSelectedId(p.m);
      setAxisPair(p.axes);
      setView(p.view);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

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

        <div className="explorer-presets" role="group" aria-label="Presets">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="preset-btn"
              onClick={() => {
                setSelectedId(p.m);
                setAxisPair(p.axes);
                setView("chart");
              }}
            >
              {p.label}
            </button>
          ))}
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
          <Chart
            axisPair={axisPair}
            hiddenFams={hiddenFams}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ) : (
          <DataTable selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </div>

      <SpecPanel material={selected} />
    </div>
  );
}
