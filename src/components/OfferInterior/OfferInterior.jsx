import interOffer from "../../assets/interoffer.jpeg";
import "./OfferInterior.css";

export default function OfferInterior() {
  return (
    <section className="offer-int">
      <div className="offer-int__container">

        {/* LEFT */}
        <div className="offer-int__left">
          <div className="offer-int__stack">
            <div className="offer-int__bg offer-int__bg--blue"></div>
            <div className="offer-int__bg offer-int__bg--yellow"></div>

            <img
              src={interOffer}
              alt="interior"
              className="offer-int__img"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="offer-int__right">

          <p className="offer-int__label">What We Offer</p>

          <h2 className="offer-int__title">
            Crafting Interiors That <br />
            <span>Narrate Your Story</span>
          </h2>

          <p className="offer-int__text">
            Our approach to interior design goes beyond aesthetics. We create interiors
            reflecting personality while ensuring absolute comfort and uncompromising style.
          </p>

          <p className="offer-int__text">
            By blending architectural precision with editorial flair, we turn empty
            volumes into curated experiences that resonate with the people who inhabit them.
          </p>

        </div>

      </div>
    </section>
  );
}