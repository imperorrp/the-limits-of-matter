import { MATERIALS, FAMILIES, STATUS_LABEL, fmt } from "../../data/materials";

interface Props {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function DataTable({ selectedId, onSelect }: Props) {
  return (
    <div className="table-scroll" style={{ display: "block" }}>
      <table className="mat-table">
        <thead>
          <tr>
            <th>Material</th>
            <th>Family</th>
            <th className="num">ρ g/cm³</th>
            <th className="num">σ MPa</th>
            <th className="num">E GPa</th>
            <th className="num">Max °C</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {MATERIALS.map((mt) => (
            <tr key={mt.id} aria-selected={mt.id === selectedId} onClick={() => onSelect(mt.id)}>
              <td>{mt.name}</td>
              <td>
                <span className="fam-key">
                  <span className="sw" style={{ background: `var(--fam${mt.fam})` }} />
                  {FAMILIES[mt.fam].name}
                </span>
              </td>
              <td className="num">{mt.rho}</td>
              <td className="num">{fmt(mt.sigma)}</td>
              <td className="num">{mt.E}</td>
              <td className="num">{fmt(mt.tmax)}</td>
              <td style={{ fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.08em" }}>
                {STATUS_LABEL[mt.status]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
