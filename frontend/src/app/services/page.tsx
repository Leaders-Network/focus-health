import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import { Arrow } from "@/components/ui/site-elements";
import { services, conditions } from "@/lib/home-data";

export const metadata: Metadata = {
  title: "Physiotherapy Services | Focus Health Technology",
  description: "Explore physiotherapy and rehabilitation services at Focus Health Technology.",
};

const serviceCategories = [
  ["Pain Management", "Understand what may be contributing to your pain and explore ways to manage it day to day.", "⌁"],
  ["Physical Rehabilitation", "Build strength, mobility and confidence after injury, surgery, or a period of reduced activity.", "↗"],
  ["Sports Rehabilitation", "Work toward a gradual return to training or sport, with exercises tailored to your activity.", "◇"],
  ["Manual Therapy", "Hands-on techniques that may help reduce stiffness and support movement.", "✳"],
  ["Therapeutic Exercises", "Build strength, flexibility, and control with guided exercises you can practise at home or in clinic.", "⌂"],
  ["Other Physiotherapy Services", "Ask about support for a different concern and we’ll help you explore your options.", "+"],
];

const firstVisit = [
  ["Talk about your goals", "Tell us what you want to get back to and what affects you in your everyday life."],
  ["Explore how you move", "Your physiotherapist may ask questions and assess movement to understand what support could help."],
  ["Agree on next steps", "Discuss a plan that suits your needs and your next steps in recovery."],
];

export default function ServicesPage() {
  return (
    <main className="content-page">
      <SiteHeader className="subpage-header" activePage="services" />
      <section className="services-page-hero">
        <div className="section-container services-page-hero-inner">
          <div className="services-page-hero-row">
            <div><p className="eyebrow eyebrow-dark"><span />Our Services</p><h1>Find the right support.</h1><p>Explore these indicative service categories. Your physiotherapist can help you decide what’s appropriate.</p></div>
            <aside className="services-first-visit-note"><p className="eyebrow eyebrow-dark"><span />Your first visit</p><h2>Not sure where to start?</h2><p>An initial assessment can help clarify your next steps.</p></aside>
          </div>
        </div>
      </section>
      <section className="services-categories-section">
        <div className="section-container">
          <div className="page-section-heading"><p className="eyebrow eyebrow-dark"><span />Physiotherapy and rehabilitation</p><h2>Explore our services</h2></div>
          <div className="services-category-grid">{serviceCategories.map(([title, description, icon]) => <article key={title}><span className="service-category-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="services-expect-section">
        <div className="section-container">
          <div className="page-section-heading"><p className="eyebrow eyebrow-dark"><span />Your first visit</p><h2>What to expect</h2></div>
          <div className="services-expect-grid">{firstVisit.map(([title, description], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="services-approved-section"><div className="section-container services-approved-inner"><div><p className="eyebrow eyebrow-dark"><span />Specialist support</p><h2>Services and conditions we support</h2><p>Explore the physiotherapy areas and conditions Focus Health has identified for its online service information.</p></div><div className="services-approved-lists"><div><h3>Physiotherapy areas</h3><ul>{services.map(([title]) => <li key={title}>{title}</li>)}</ul></div><div><h3>Conditions</h3><ul>{conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul></div></div></div></section>
      <section className="page-cta"><div className="section-container page-cta-inner"><div><p className="eyebrow eyebrow-dark"><span />Take the next step</p><h2>Start with an appointment request.</h2><p>Choose a preferred visit and time. The clinic will contact you to confirm availability.</p></div><Link className="button button-dark" href="/appointment">Book an Appointment <Arrow /></Link></div></section>
      <SiteFooter />
    </main>
  );
}
