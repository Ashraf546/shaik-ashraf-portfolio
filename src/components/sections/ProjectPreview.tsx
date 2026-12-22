import type { Project } from "@/lib/data";

const previews = {
  telecom: { title: "Subscriber operations", subtitle: "VNPT connector", columns: ["Operation", "Status"] },
  cards: { title: "Card management", subtitle: "Banking cards portal", columns: ["Card", "Status"] },
  heatmap: { title: "Service health", subtitle: "Readiness dashboard", columns: ["Service", "Health"] },
  charts: { title: "Operations overview", subtitle: "Business intelligence", columns: ["Period", "Activity"] },
};

const rows = {
  telecom: [
    ["New subscriber", "Provisioned"],
    ["SIM change", "In progress"],
    ["Service termination", "Queued"],
  ],
  cards: [
    ["Debit card •• 2048", "Active"],
    ["Credit card •• 4816", "Pending"],
    ["Debit card •• 7750", "Locked"],
  ],
  heatmap: [
    ["API gateway", "Healthy"],
    ["Event processing", "Degraded"],
    ["Web application", "Healthy"],
  ],
  charts: [
    ["Apr", "42"],
    ["May", "58"],
    ["Jun", "73"],
  ],
};

export function ProjectPreview({ kind }: { kind: Project["mock"] | "telecom" }) {
  const preview = previews[kind];

  return (
    <figure className="project-preview">
      <div className="project-preview-body">
        <p className="kicker">{preview.subtitle}</p>
        <strong>{preview.title}</strong>
        {kind === "heatmap" && (
          <div className="heat" aria-hidden="true">
            {[0.8, 0.65, 0.7, 0.3, 0.7, 0.85, 0.75, 0.6, 0.4, 0.6, 0.8, 0.7].map((opacity, index) => (
              <i key={index} style={{ opacity }} />
            ))}
          </div>
        )}
        {kind === "charts" && (
          <div className="chart" aria-hidden="true">
            {rows.charts.map(([period, value]) => <i key={period} style={{ height: `${value}%` }} />)}
          </div>
        )}
        <table>
          <thead>
            <tr>{preview.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
          </thead>
          <tbody>
            {rows[kind].map(([label, status]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>Illustrative UI · Sample data</figcaption>
    </figure>
  );
}
