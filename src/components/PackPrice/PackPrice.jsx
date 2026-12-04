import { Link } from "react-router-dom";
import "./PackPrice.css";
import useSiteContent from "../../website/useSiteContent";
import defaultPackages from "./defaultPackages";


export default function PackPrice() {
  // Managed in Admin > Packages (falls back to the list above)
  const packages = useSiteContent((c) => c.packages, defaultPackages);

  return (
    <section className="pricing">
      <div className="container">

        {/* 🔥 TITLE */}
        <h2 className="pricing-title">Packages</h2>

        {/* Cards */}
        <div className="pricing-row">

          {packages.map((p) => (
            <div className={`card${p.popular ? " active" : ""}`} key={p._id || p.name}>
              {p.popular && <div className="badge">MOST POPULAR</div>}
              <h4>{p.name}</h4>
              <h2>₹{Number(p.price).toLocaleString("en-IN")} <span>{p.unit || "/sq.ft"}</span></h2>
              <ul>
                {(p.features || []).map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>
              <Link to="/contact" className="pricing-btn">Get Started</Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
