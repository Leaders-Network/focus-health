import { Arrow, Sparkle } from "@/components/ui/site-elements";
import SiteHeader from "@/components/layout/site-header";

export default function HeroSection() {
  return (
<section className="hero-shell">
        <SiteHeader homePage />

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-photo" role="img" aria-label="A physiotherapist helping a patient with a knee exercise" />
          <div className="hero-copy">
            <p className="eyebrow"><span /> Physiotherapy &amp; Rehabilitation</p>
            <h1 id="hero-title">Move Better.<br />Feel Better.<br />Live Better.</h1>
            <p className="hero-description">Professional physiotherapy and rehabilitation services to help you restore movement, manage discomfort and return to the activities you love.</p>
            <div className="hero-actions">
              <a className="button button-mint" href="/appointment">Book an Appointment <Arrow /></a>
              <a className="button button-assistant" href="/assistant"><Sparkle /> Talk to Our AI Assistant</a>
            </div>
          </div>
        </section>
      </section>
  );
}


