import "./ResPortfolio.css";

import p1 from "../../assets/p1.jpeg";
import p2 from "../../assets/p2.jpeg";
import p3 from "../../assets/p3.jpeg";
import p4 from "../../assets/p4.jpeg";

export default function ResPortfolio() {
  const images = [p1, p2, p3, p4];

  return (
    <section className="resportfolio">

      <h2 className="resportfolio__title">
        Portfolio of Excellence
      </h2>

      <div className="resportfolio__slider">
        <div className="resportfolio__track">

          {[...images, ...images].map((img, i) => (
            <div className="resportfolio__card" key={i}>
              <img
                src={img}
                alt={`portfolio-${i}`}
                className="resportfolio__image"
              />
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}