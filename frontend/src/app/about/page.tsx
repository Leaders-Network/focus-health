import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import { Arrow } from "@/components/ui/site-elements";

export const metadata: Metadata = {
  title: "About | Focus Health Technology",
  description: "Learn about the care approach at Focus Health Technology.",
};

const approach = [
  ["Personalised care", "A plan that reflects your goals, routines and starting point."],
  ["Professional assessment", "An assessment to understand how you move and guide the next steps."],
  ["Supportive rehabilitation", "Help practising your exercises, with adjustments as you progress."],
];

const journey = [
  ["Tell us what matters", "We start by listening to what’s difficult and what you want to do again."],
  ["Make a plan together", "We discuss the next steps and how they relate to your goals."],
  ["Review how it’s going", "We talk through what’s changing and adjust the plan as needed."],
];

export default function AboutPage() {
  return (
    <main className="content-page">
      <SiteHeader className="subpage-header" activePage="about" />
      <section className="about-page-hero">
        <div className="section-container about-page-hero-inner">
          <div className="about-page-hero-copy">
            <p className="eyebrow eyebrow-dark"><span />About Focus Health</p>
            <h1>Care that begins with listening.</h1>
            <p>At Focus Health Technology, we take time to understand how pain or injury affects your daily life and what you want to get back to.</p>
            <p>Together, we build a rehabilitation plan around your goals, with clear guidance and support as you progress.</p>
          </div>
          <Image className="about-page-hero-image" src="/images/care-session.webp" alt="A physiotherapist listening to a patient" width={600} height={400} priority />
        </div>
      </section>
      <section className="about-approach-section">
        <div className="section-container">
          <div className="page-section-heading"><p className="eyebrow eyebrow-dark"><span />Our approach</p><h2>Clear guidance at every step.</h2><p>Know what you’re working toward and why it matters to your recovery.</p></div>
          <div className="about-approach-grid">{approach.map(([title, description], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="about-journey-section">
        <div className="section-container">
          <div className="page-section-heading"><p className="eyebrow"><span />Your rehabilitation journey</p><h2>From the first conversation to follow-up.</h2></div>
          <div className="about-journey-grid">{journey.map(([title, description], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="page-cta"><div className="section-container page-cta-inner"><div><p className="eyebrow eyebrow-dark"><span />Let’s talk</p><h2>Take the first step toward a personalised plan.</h2><p>Choose a preferred visit and time. The clinic will contact you to confirm availability.</p></div><Link className="button button-dark" href="/appointment">Book an Appointment <Arrow /></Link></div></section>
      <SiteFooter />
    </main>
  );
}
