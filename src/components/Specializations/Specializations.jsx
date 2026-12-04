import living from "../../assets/intliving.jpeg";
import kitchen from "../../assets/intmodular.jpeg";
import bedroom from "../../assets/intbedroom.jpeg";
import office from "../../assets/intoffice.jpeg";

import "./Specializations.css";

export default function Specializations() {
  return (
    <section className="int-spec-section">

      {/* TITLE */}
      <div className="int-spec-wrapper">
        <h2>Our Specializations</h2>
      </div>

      {/* GRID */}
      <div className="int-spec-grid">

        {/* TOP LEFT BIG */}
        <div
          className="int-spec-card"
          style={{ backgroundImage: `url(${living})` }}
        >
          <div className="int-spec-overlay"></div>
          <div className="int-spec-content">
            <h3>Living Room Design</h3>
            <p>
              Social hubs designed for both grand gatherings and
              intimate moments.
            </p>
          </div>
        </div>

        {/* TOP RIGHT */}
        <div
          className="int-spec-card"
          style={{ backgroundImage: `url(${kitchen})` }}
        >
          <div className="int-spec-overlay"></div>
          <div className="int-spec-content">
            <h3>Modular Kitchen</h3>
            <p>Efficiency meets culinary elegance.</p>
          </div>
        </div>

        {/* BOTTOM LEFT */}
        <div
          className="int-spec-card"
          style={{ backgroundImage: `url(${bedroom})` }}
        >
          <div className="int-spec-overlay"></div>
          <div className="int-spec-content">
            <h3>Bedroom Interiors</h3>
            <p>Private sanctuaries for rest and renewal.</p>
          </div>
        </div>

        {/* BOTTOM RIGHT */}
        <div
          className="int-spec-card"
          style={{ backgroundImage: `url(${office})` }}
        >
          <div className="int-spec-overlay"></div>
          <div className="int-spec-content">
            <h3>Office Interiors</h3>
            <p>
              Productive environments that foster innovation and brand
              identity.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}