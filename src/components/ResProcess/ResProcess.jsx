import "./ResProcess.css"; // optional

export default function ResProcess() {
  const steps = [
    {
      num: "01",
      title: "Planning & Consultation",
      desc: "Defining goals, budget,and project scope with our lead architects."
    },
    {
      num: "02",
      title: "Design & Approval",
      desc: "3D modeling, technical blueprints, and handling all regulatory permits."
    },
    {
      num: "03",
      title: "Construction Execution",
      desc: "On-site building managed by veteran engineers and master craftsmen."
    },
    {
      num: "04",
      title: "Quality Check",
      desc: "Multi-tier inspection to ensure structural and aesthetic perfection."
    },
    {
      num: "05",
      title: "Handover",
      desc: "Final walkthrough and transferring the keys to your new masterpiece."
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