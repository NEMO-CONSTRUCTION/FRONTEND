import {
  FaClipboardList,
  FaPencilRuler,
  FaHardHat,
  FaTruck
} from "react-icons/fa";

import "./HomeProcess.css"; // optional

export default function HomeProcess() {
  return (
    <section className="process-section">

      <div className="process-wrapper">

        <div className="process-card">
          <div className="process-icon">
            <FaClipboardList />
          </div>
          <h3>High-Quality Work</h3>
          <p>Zero compromise on durability and structural integrity.</p>
        </div>

        <div className="process-card">
          <div className="process-icon">
            <FaPencilRuler />
          </div>
          <h3>Affordable Pricing</h3>
          <p>Transparent costs with maximum value for your investment.</p>
        </div>

        <div className="process-card">
          <div className="process-icon">
            <FaHardHat />
          </div>
          <h3>Expert Team</h3>
          <p>Certified professionals leading every stage of build.</p>
        </div>

        <div className="process-card">
          <div className="process-icon">
            <FaTruck />
          </div>
          <h3>Timely Delivery</h3>
          <p>Strict adherence to project timelines and milestones.</p>
        </div>

      </div>
    </section>
  );
}