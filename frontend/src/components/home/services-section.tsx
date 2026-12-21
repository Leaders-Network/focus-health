import { Arrow } from "@/components/ui/site-elements";
import { conditions, services } from "@/lib/home-data";

export default function ServicesSection() {
  return (
<section className="services-section" id="services">
        <div className="services-layout section-container">
          <div className="services-intro">
            <p className="eyebrow eyebrow-dark"><span /> Our Services</p>
            <h2>Find the right<br />support.</h2>
            <p>Our physiotherapy services cover musculoskeletal, neurological, orthopaedic and sports rehabilitation needs.</p>
            <a className="button button-dark services-button" href="/services">Explore All Services <Arrow /></a>
          </div>
          <div className="service-list">
            {services.map(([title, description]) => (
              <article className="service-item" key={title}>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
            <div className="condition-list">
              <h3>Conditions we support</h3>
              <ul>{conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
  );
}
