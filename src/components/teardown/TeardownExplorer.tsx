import { useMemo, useState } from "react";
import { TEARDOWNS, type TeardownSpec } from "../../data/teardowns";

function BladeArt({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const layers: { id: string; d: string; label: string }[] = [
    { id: "core", d: "M90 200 L110 200 L118 120 L82 120 Z", label: "root" },
    { id: "cooling", d: "M84 118 L116 118 L122 50 L78 50 Z", label: "channels" },
    { id: "crystal", d: "M76 48 L124 48 L130 10 L70 10 Z", label: "SX body" },
    { id: "bond", d: "M68 8 L132 8 L134 2 L66 2 Z", label: "bond" },
    { id: "tbc", d: "M64 0 L136 0 L138 -6 L62 -6 Z", label: "TBC" },
  ];
  return (
    <svg viewBox="55 -20 100 240" className="td-art" role="img" aria-label="Turbine blade layers">
      {layers.map((L) => (
        <path
          key={L.id}
          d={L.d}
          className={`td-layer${activeId === L.id ? " on" : ""}`}
          onClick={() => onSelect(L.id)}
          onKeyDown={(e) => e.key === "Enter" && onSelect(L.id)}
          tabIndex={0}
          role="button"
          aria-pressed={activeId === L.id}
          aria-label={L.label}
        />
      ))}
    </svg>
  );
}

function CellArt({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const bands: { id: string; y: number; h: number }[] = [
    { id: "can", y: 8, h: 24 },
    { id: "anode", y: 36, h: 36 },
    { id: "sep", y: 76, h: 16 },
    { id: "cathode", y: 96, h: 36 },
    { id: "electrolyte", y: 136, h: 28 },
  ];
  return (
    <svg viewBox="0 0 120 180" className="td-art" role="img" aria-label="Cell stack layers">
      <rect x="28" y="4" width="64" height="172" rx="12" className="td-can-outline" />
      {bands.map((b) => (
        <rect
          key={b.id}
          x="34"
          y={b.y}
          width="52"
          height={b.h}
          rx="2"
          className={`td-layer${activeId === b.id ? " on" : ""}`}
          onClick={() => onSelect(b.id)}
          onKeyDown={(e) => e.key === "Enter" && onSelect(b.id)}
          tabIndex={0}
          role="button"
          aria-pressed={activeId === b.id}
        />
      ))}
    </svg>
  );
}

function PackageArt({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const bands: { id: string; y: number; h: number }[] = [
    { id: "lid", y: 20, h: 22 },
    { id: "wire", y: 48, h: 18 },
    { id: "die", y: 72, h: 28 },
    { id: "dba", y: 108, h: 32 },
  ];
  return (
    <svg viewBox="0 0 160 160" className="td-art" role="img" aria-label="Package stack">
      {bands.map((b) => (
        <rect
          key={b.id}
          x="30"
          y={b.y}
          width="100"
          height={b.h}
          rx="3"
          className={`td-layer${activeId === b.id ? " on" : ""}`}
          onClick={() => onSelect(b.id)}
          onKeyDown={(e) => e.key === "Enter" && onSelect(b.id)}
          tabIndex={0}
          role="button"
          aria-pressed={activeId === b.id}
        />
      ))}
    </svg>
  );
}

function TeardownCard({ spec }: { spec: TeardownSpec }) {
  const [activeId, setActiveId] = useState(spec.layers[spec.layers.length - 1]?.id ?? "");
  const layer = useMemo(
    () => spec.layers.find((l) => l.id === activeId) ?? spec.layers[0],
    [spec, activeId],
  );

  const Art =
    spec.id === "blade" ? BladeArt : spec.id === "cell" ? CellArt : PackageArt;

  return (
    <div className="td-card">
      <div className="td-head">
        <h3>{spec.title}</h3>
        <p>{spec.subtitle}</p>
      </div>
      <div className="td-body">
        <div className="td-visual">
          <Art activeId={activeId} onSelect={setActiveId} />
          <p className="td-hint">Click a layer</p>
        </div>
        <div className="td-spec">
          <p className="td-k">Layer</p>
          <h4>{layer.name}</h4>
          <p className="td-role">{layer.role}</p>
          <p className="td-mat">
            <span className="td-k">Material · </span>
            {layer.material}
          </p>
          <p className="td-detail">{layer.detail}</p>
          {layer.recordId && (
            <a className="td-link" href={`/materials/${layer.recordId}`}>
              Open record →
            </a>
          )}
          <ul className="td-layer-list">
            {[...spec.layers].reverse().map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  className={l.id === activeId ? "on" : ""}
                  onClick={() => setActiveId(l.id)}
                >
                  {l.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function TeardownExplorer() {
  return (
    <div className="td-explorer">
      {TEARDOWNS.map((t) => (
        <TeardownCard key={t.id} spec={t} />
      ))}
    </div>
  );
}
