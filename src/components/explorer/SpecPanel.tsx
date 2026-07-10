import { MATERIALS, FAMILIES, STATUS_LABEL, fmt, type Material } from "../../data/materials";

interface Props {
  material: Material;
}

export default function SpecPanel({ material: mt }: Props) {
  const recordNo = String(MATERIALS.indexOf(mt) + 1).padStart(2, "0");
  const rows: [string, string, string?][] = [
    ["DENSITY ρ", `${mt.rho} g/cm³`],
    ["STRENGTH σ", `${fmt(mt.sigma)} MPa`, mt.sigType],
    ["MODULUS E", `${fmt(mt.E)} GPa`],
    ["MAX SERVICE", `≈${fmt(mt.tmax)} °C`],
    ["SPECIFIC σ/ρ", `${fmt(Math.round(mt.sigma / mt.rho))} kN·m/kg`],
  ];

  return (
    <aside className="spec-cell" aria-live="polite">
      <div className="spec-top">
        <span className="spec-fam fam-key">
          <span className="sw" style={{ background: `var(--fam${mt.fam})` }} />
          {FAMILIES[mt.fam].name}
        </span>
        <span className={`chip ${mt.status}`}>{STATUS_LABEL[mt.status]}</span>
      </div>

      <h3 className="spec-name">{mt.name}</h3>

      <div className="spec-props">
        {rows.map(([k, v, note]) => (
          <div className="row" key={k}>
            <span className="k">{k}</span>
            <span className="v">
              {v}
              {note && <small>{note}</small>}
            </span>
          </div>
        ))}
      </div>

      <div className="spec-story">
        <h4>Why it matters</h4>
        <p>{mt.why}</p>
      </div>

      <div className="spec-uses">
        <h4>Seen in</h4>
        <p>{mt.uses}</p>
      </div>

      <div className="spec-frontier">
        <span className="fk">Frontier note</span>
        <p>{mt.frontier}</p>
      </div>

      <a className="spec-link" href={`/materials/${mt.id}/`}>
        OPEN FULL DATASHEET →
      </a>

      <p className="spec-note">
        RECORD {recordNo} / {MATERIALS.length} STRUCTURAL · FULL GUIDE: ~300 RECORDS
      </p>
    </aside>
  );
}
