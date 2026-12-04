import offerImg from "../../assets/offerres.jpeg";
import icon1 from "../../assets/resofficon1.png";
import icon2 from "../../assets/resofficon2.png";

import "./ResOffer.css";

export default function ResOffer() {
  return (
    <section className="res-offer">
      <div className="res-offer__container res-offer__wrapper">

        {/* LEFT IMAGE */}
        <div className="res-offer__left">
          <div className="res-offer__stack">
            <div className="res-offer__bg res-offer__bg--blue"></div>
            <div className="res-offer__bg res-offer__bg--yellow"></div>
            <img src={offerImg} alt="building" />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="res-offer__right">
          <h2>What We Offer</h2>

          <p className="res-offer__desc">
           At Nemo Construction, we believe a home is more than just a
structure—it's a sanctuary tailored to your lifestyle. Our approach
integrates high-quality materials with precision engineering to
ensure every residence is as durable as it is beautiful.
          </p>

          {/* FEATURE 1 */}
          <div className="res-offer__featureitem1">
            <img
              src={icon1}
              alt="Premium Materials"
              className="res-offer__icon"
            />
            <div>
              <h4 className="res-offer__title">Premium Materials</h4>
              <p className="res-offer__text">
                Sourced from the finest global suppliers.
              </p>
            </div>
          </div>

          {/* FEATURE 2 */}
          <div className="res-offer__featureitem2">
            <img
              src={icon2}
              alt="Precision Design"
              className="res-offer__icon"
            />
            <div>
              <h4 className="res-offer__title">Precision Design</h4>
              <p className="res-offer__text">
                Architectural integrity in every line.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}