import './Offer.css'

import offerImage from '../../assets/commeroffer.png'
import iconBackground from '../../assets/offercomericon.png'
import iconBackground1 from '../../assets/offercomericon1.png'

function Offer() {
  return (
    <section className="offer">

      <div className="offer__inner">

        <div className="offer__image-col">
          <div className="offer__image-wrapper">
            <div className="offer__image-decoration offer__image-deco-blue" />
            <div className="offer__image-decoration offer__image-deco-gold" />
            <div className="offer__image-main">
              <img src={offerImage} alt="Commercial Construction" />
            </div>
          </div>
        </div>

        <div className="offer__content-col">
          <h2 className="offer__title">What We Offer</h2>

          <p className="offer__description">
            At NEMO Construction, we specialize in delivering large-scale
            commercial projects that redefine urban landscapes. Our approach
            combines architectural elegance with structural integrity, ensuring
            every building serves as a testament to precision engineering.
          </p>

          <div className="offer__features">

            <div className="offer__feature-item">
              <div className="offer__feature-icon">
                <img src={iconBackground} alt="" />
              </div>
              <div className="offer__feature-text">
                <h4 className="offer__feature-title">
                  Architectural Masterplanning
                </h4>
                <p className="offer__feature-desc">
                  Comprehensive spatial strategy for large developments.
                </p>
              </div>
            </div>

            <div className="offer__feature-item">
              <div className="offer__feature-icon">
                <img src={iconBackground1} alt="" />
              </div>
              <div className="offer__feature-text">
                <h4 className="offer__feature-title">
                  High-Performance Infrastructure
                </h4>
                <p className="offer__feature-desc">
                  Sustainable and tech-ready structural frameworks.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Offer