import { Fragment } from "react";
import "./HomeStats.css";
import useSiteContent from "../../website/useSiteContent";

const defaultStats = [
  { value: "150+", label: "PROJECTS COMPLETED" },
  { value: "10+", label: "YEARS EXPERIENCE" },
  { value: "100+", label: "HAPPY CLIENTS" },
  { value: "25+", label: "SKILLED PROFESSIONALS" },
];

export default function HomeStats() {
  // Managed in Admin > Site Settings > Counters
  const stats = useSiteContent((c) => c.settings?.stats, defaultStats);

  return (
    <section className="home-stats">
      <div className="home-stats__container">

        {stats.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && <div className="home-stats__divider"></div>}
            <div className="home-stats__item">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </Fragment>
        ))}

      </div>
    </section>
  );
}
