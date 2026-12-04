import "./Commercial_Portfolio.css";

import p1 from "../../assets/portcomm1.jpg";
import p2 from "../../assets/portcomm2.jpg";
import p3 from "../../assets/portcomm3.jpg";
import p4 from "../../assets/portcomm4.jpg";

export default function Portfolio() {

  const cards = [
    { img: p1 },
    { img: p2 },
    { img: p3 },
    { img: p4 },
  ];

  return (
    <section className="portfolio-unique">

      <h2 className="portfolio-unique-title">
        Portfolio of Excellence
      </h2>

      <div className="portfolio-unique-slider">
        <div className="portfolio-unique-track">

          {[...cards, ...cards].map((item, i) => (
            <div className="portfolio-unique-card" key={i}>
              <img src={item.img} alt="" />
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}