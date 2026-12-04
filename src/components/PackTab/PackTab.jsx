import "./PackTab.css";
import useSiteContent from "../../website/useSiteContent";
import defaultPackages from "../PackPrice/defaultPackages";

const ROWS = [
  { key: "materials", label: "Materials" },
  { key: "interiorSupport", label: "Interior Support" },
  { key: "customization", label: "Customization" },
  { key: "warranty", label: "Structural Warranty" },
];

const isNo = (v) => !v || ["✕", "x", "X", "-", "—", "no", "No"].includes(String(v).trim());

export default function PackTab() {
  // Managed in Admin > Packages ("Show in compare table" + compare fields)
  const packages = useSiteContent((c) => c.packages, defaultPackages).filter((p) => p.showInCompare !== false);

  return (
    <section className="pricing-section">
      <div className="pricing-container">

        {/* 🔥 TITLE */}
        <h2 className="tab-title">Compare Packages</h2>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="pricing-table">
            <thead>
              <tr>
                <th>Features</th>
                {packages.map((p) => <th key={p._id || p.name}>{p.name}</th>)}
              </tr>
            </thead>

            <tbody>
              {ROWS.map((row) => (
                <tr key={row.key}>
                  <td>{row.label}</td>
                  {packages.map((p) => {
                    const v = p[row.key];
                    const cls = isNo(v) ? "cross" : p.popular ? "highlight" : undefined;
                    return <td key={p._id || p.name} className={cls}>{isNo(v) ? "✕" : v}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
