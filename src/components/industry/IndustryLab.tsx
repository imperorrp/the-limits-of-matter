import { useMemo, useState } from "react";
import { CHOKEPOINTS, POLICY } from "../../data/sourcing";
import { COST_PATTERNS, KIND_LABEL, LANDSCAPE, type LandscapeOrg } from "../../data/landscape";
import { DATABASES, COMMENTARY } from "../../data/reading";

type Tab = "chokepoints" | "landscape" | "costs" | "reading";

const KINDS: Array<LandscapeOrg["kind"] | "all"> = [
  "all",
  "standards",
  "lab",
  "database",
  "agency",
  "producer",
];

export default function IndustryLab() {
  const [tab, setTab] = useState<Tab>("chokepoints");
  const [kind, setKind] = useState<(typeof KINDS)[number]>("all");
  const [q, setQ] = useState("");

  const landscape = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return LANDSCAPE.filter((row) => {
      if (kind !== "all" && row.kind !== kind) return false;
      if (!qq) return true;
      const blob = `${row.name} ${row.focus} ${row.region} ${row.kind}`.toLowerCase();
      return blob.includes(qq);
    });
  }, [kind, q]);

  const chokes = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return CHOKEPOINTS;
    return CHOKEPOINTS.filter((c) =>
      `${c.symbol} ${c.name} ${c.usedIn} ${c.chokehold}`.toLowerCase().includes(qq),
    );
  }, [q]);

  return (
    <div className="ind-lab">
      <div className="ind-tabs" role="tablist" aria-label="Industry lab">
        {(
          [
            ["chokepoints", "Element chokepoints"],
            ["landscape", "Landscape"],
            ["costs", "Cost patterns"],
            ["reading", "Further reading"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "on" : ""}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {(tab === "chokepoints" || tab === "landscape") && (
        <div className="ind-filters">
          <label className="ind-search">
            <span>Filter</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search…"
              type="search"
            />
          </label>
          {tab === "landscape" && (
            <div className="ind-kinds" role="group" aria-label="Organization kind">
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => setKind(k)}
                >
                  {k === "all" ? "All kinds" : KIND_LABEL[k]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "chokepoints" && (
        <div className="ind-table-wrap">
          <table className="ind-table">
            <thead>
              <tr>
                <th>El</th>
                <th>Name</th>
                <th>Used in</th>
                <th>Chokehold</th>
                <th>Share (indicative)</th>
              </tr>
            </thead>
            <tbody>
              {chokes.map((c) => (
                <tr key={c.symbol}>
                  <td className="mono">{c.symbol}</td>
                  <td>{c.name}</td>
                  <td>{c.usedIn}</td>
                  <td>{c.chokehold}</td>
                  <td>
                    <div className="ind-share">
                      <div className="ind-share-bar" style={{ width: `${c.share}%` }} />
                      <span>{c.shareLabel}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="ind-policy">
            <h4>Policy notes (indicative)</h4>
            <ul>
              {POLICY.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong> · {p.jurisdiction} — {p.summary}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "landscape" && (
        <div className="ind-table-wrap">
          <table className="ind-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Kind</th>
                <th>Region</th>
                <th>Focus</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {landscape.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{KIND_LABEL[row.kind]}</td>
                  <td>{row.region}</td>
                  <td>{row.focus}</td>
                  <td>
                    {row.href ? (
                      <a href={row.href} target="_blank" rel="noopener noreferrer">
                        Link
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "costs" && (
        <div className="ind-table-wrap">
          <table className="ind-table">
            <thead>
              <tr>
                <th>Pattern</th>
                <th>Compresses with volume</th>
                <th>Stays hard</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {COST_PATTERNS.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.compresses}</td>
                  <td>{c.staysHard}</td>
                  <td>{c.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reading" && (
        <div className="ind-reading">
          <div>
            <h4>Databases</h4>
            <ul>
              {DATABASES.map((d) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer">
                    {d.name}
                  </a>
                  <span> — {d.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Commentary & datasheets</h4>
            <ul>
              {COMMENTARY.map((d) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer">
                    {d.name}
                  </a>
                  <span> — {d.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
