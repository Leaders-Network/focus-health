import Image from "next/image";
import { Arrow } from "@/components/ui/site-elements";

export default function AboutSection() {
  return (
<section className="about section-container" id="about">
        <Image className="about-photo" src="/images/care-session.webp" alt="A physiotherapist listening to a patient" width={546} height={400} priority />
        <div className="about-heading">
          <p className="eyebrow eyebrow-dark"><span /> About Focus Health</p>
          <h2>Care that begins<br />with listening.</h2>
        </div>
        <div className="about-copy">
          <p>At Focus Health Technology, we take time to understand how pain or injury affects your daily life and what you want to get back to.</p>
          <p>Together, we build a rehabilitation plan around your goals, with clear guidance and support as you progress.</p>
        </div>
        <div className="about-details">
          <div><strong>Our story</strong><span>[Add how and why Focus Health Technology began.]</span></div>
          <div><strong>Our mission</strong><span>[Add the organisation’s approved mission statement.]</span></div>
          <div><strong>Our experience</strong><span>[Add verified experience and areas of practice.]</span></div>
        </div>
        <a className="button button-dark about-button" href="/about">Discover Our Story <Arrow /></a>
      </section>
  );
}
