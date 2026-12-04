import "./Process.css"; // optional if you have styles

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Planning & Consultation",
      desc: "Defining objectives, site analysis, and feasibility studies."
    },
    {
      num: "02",
      title: "Design & Approval",
      desc: "Drafting architectural blueprints and securing permits."
    },
    {
      num: "03",
      title: "Construction Execution",
      desc: "High-precision building phase with daily oversight."
    },
    {
      num: "04",
      title: "Quality Check",
      desc: "Rigorous structural and utility systems testing."
    },
    {
      num: "05",
      title: "Handover",
      desc: "Final walkthrough and delivery of the finished asset."
    }
  ];

  return (
    <section className="process">
      <div className="process-container">

        <h2>
          <span className="bar"></span>
          Our Blueprint for Success
        </h2>

        <div className="process-row">
          {steps.map((item, i) => (
            <div className="step" key={i}>
              <h1>{item.num}</h1>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}