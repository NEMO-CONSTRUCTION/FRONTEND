import './Sectors.css'

import imgInstitutions from '../../assets/cominsti.png'
import imgHospitals from '../../assets/comhos.png'
import imgShoppingMalls from '../../assets/comshop.png'
import imgOfficeBuildings from '../../assets/comoffice.png'

function Sectors() {
  return (
    <section className="sectors">
      <div className="sectors__inner">

        <div className="sectors__heading-wrap">
          <h2 className="sectors__title">Sectors We Transform</h2>
          <div className="sectors__underline" />
        </div>

        <div className="sectors__grid">

          <div className="sectors__card sectors__card--large">
            <div className="sectors__card-image">
              <img src={imgInstitutions} alt="Institutions" />
            </div>
            <div className="sectors__card-gradient" />
            <div className="sectors__card-content">
              <h3 className="sectors__card-title sectors__card-title--large">
                Institutions
              </h3>
              <p className="sectors__card-desc sectors__card-desc--large">
                Building future-ready schools, colleges, and research facilities designed for optimal learning and innovation.
              </p>
            </div>
          </div>

          <div className="sectors__card sectors__card--small">
            <div className="sectors__card-image">
              <img src={imgHospitals} alt="Hospitals & Clinics" />
            </div>
            <div className="sectors__card-gradient" />
            <div className="sectors__card-content">
              <h3 className="sectors__card-title sectors__card-title--small">
                Hospitals & Clinics
              </h3>
              <p className="sectors__card-desc sectors__card-desc--small">
                Precision-built healthcare facilities meeting the highest medical standards.
              </p>
            </div>
          </div>

          <div className="sectors__card sectors__card--small">
            <div className="sectors__card-image">
              <img src={imgShoppingMalls} alt="Shopping Malls" />
            </div>
            <div className="sectors__card-gradient" />
            <div className="sectors__card-content">
              <h3 className="sectors__card-title sectors__card-title--small">
                Shopping Malls
              </h3>
              <p className="sectors__card-desc sectors__card-desc--small">
                Vibrant retail spaces designed for high traffic and exceptional consumer experiences.
              </p>
            </div>
          </div>

          <div className="sectors__card sectors__card--large">
            <div className="sectors__card-image">
              <img src={imgOfficeBuildings} alt="Office Buildings" />
            </div>
            <div className="sectors__card-gradient" />
            <div className="sectors__card-content">
              <h3 className="sectors__card-title sectors__card-title--large">
                Office Buildings
              </h3>
              <p className="sectors__card-desc sectors__card-desc--large">
                Corporate headquarters that embody brand identity and employee productivity.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Sectors