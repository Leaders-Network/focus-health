import { Arrow } from "@/components/ui/site-elements";
import { benefits } from "@/lib/home-data";

export default function BenefitsSection() {
  return (
<section className="why-section" id="why-us">
        <div className="why-layout section-container">
          <div className="why-intro">
            <p className="eyebrow"><span /> Why Choose Us</p>
            <h2>Clear guidance at<br />every step.</h2>
            <p>Know what you’re working toward and why it matters to your recovery.</p>
            <a className="button button-mint" href="#about">Learn More <Arrow /></a>
          </div>
          <div className="benefit-list">
            {benefits.map(([title, description]) => (
              <article className="benefit-item" key={title}>
                <span className="check-icon" aria-hidden="true">✓</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
  );
}
