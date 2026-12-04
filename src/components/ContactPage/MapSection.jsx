import "./ContactPage.css";

export default function MapSection() {
  return (
    <section className="map-section">
      <h2 className="map-section__title">Find Us Here</h2>
      <p className="map-section__subtitle">Our service location</p>

      <div className="map-section__card">
        <iframe
          title="Nemo Construction Location"
          src="https://www.google.com/maps?q=No.17/64,JPL+Complex,Pattamangalam+Araya+Street,Mayiladuthurai-609001&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}