import "./Interior_Process.css"; // optional if you have styles

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Consultation",
      desc: "Defining goals, budget, and project scope with our lead architects."
    },
    {
      num: "02",
      title: "Concept Design",
      desc: "Developing mood boards and structural layout blueprints."
    },
    {
      num: "03",
      title: "Material Selection",
      desc: "Curating textures, finishes, and premium hardware."
    },
    {
      num: "04",
      title: "Execution",
      desc: "Precision crafting with dedicated site management."
    },
    {
      num: "05",
      title: "Final Styling",
      desc: "The final layer of decor, lighting, and art placement."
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