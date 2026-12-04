import "./Portfolio.css";

import p1 from "../../assets/portint1.jpg";
import p2 from "../../assets/portint2.jpg";
import p3 from "../../assets/portint3.jpg";
import p4 from "../../assets/portint4.jpg";

export default function InteriorPortfolio() {

  const cards = [
    { img: p1 },
    { img: p2 },
    { img: p3 },
    { img: p4 },
  ];

  return (
    <section className="int-portfolio">

      <h2 className="int-portfolio-title">
        Portfolio of Excellence
      </h2>

      <div className="int-portfolio-slider">
        <div className="int-portfolio-track">

          {[...cards, ...cards].map((item, i) => (
            <div className="int-portfolio-card" key={i}>
              <img src={item.img} alt="" />
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}