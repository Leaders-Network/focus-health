import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import ContactForm from "@/components/contact/contact-form";
import { Arrow, Sparkle } from "@/components/ui/site-elements";

export const metadata: Metadata = {
  title: "Contact | Focus Health Technology",
  description: "Contact Focus Health Technology to ask about physiotherapy or prepare for a visit.",
};

export default function ContactPage() {
  return (
    <main className="content-page">
      <SiteHeader className="subpage-header" activePage="contact" />
      <section className="contact-page-hero"><div className="section-container contact-page-hero-inner"><div><p className="eyebrow eyebrow-dark"><span />Contact Focus Health</p><h1>How can we help?</h1><p>Ask about physiotherapy, equipment, or preparing for your visit.</p></div><Link className="button button-dark" href="/appointment">Book an Appointment <Arrow /></Link></div></section>
      <section className="contact-main-section"><div className="section-container contact-main-grid">
        <div className="contact-form-card"><p className="eyebrow eyebrow-dark"><span />General enquiries</p><h2>Send us a message</h2><p>For non-urgent questions. Required fields are marked with an asterisk.</p><ContactForm /></div>
        <aside className="contact-sidebar"><div className="contact-details-card"><p className="eyebrow eyebrow-dark"><span />Contact details</p><h2>Reach the clinic</h2><div><strong>Email</strong><span>[Email address]</span></div><div><strong>Phone</strong><span>[Phone number]</span></div><div><strong>Clinic</strong><span>[Clinic address]</span></div></div><div className="contact-urgent-card"><h3>Need urgent help?</h3><p>This form isn’t monitored for emergencies. If you need urgent care, contact local emergency services.</p></div></aside>
      </div></section>
      <section className="contact-help-section"><div className="section-container contact-help-grid"><article><p className="eyebrow eyebrow-dark"><span />Appointments</p><h2>Want to request a visit?</h2><p>Go straight to the booking form to share your preferred visit and time.</p><Link className="button button-dark" href="/appointment">Book an Appointment <Arrow /></Link></article><article><p className="eyebrow eyebrow-dark"><span />General guidance</p><h2>Not sure where to start?</h2><p>The AI assistant can explain what to expect. It doesn’t diagnose or replace a physiotherapist.</p><Link className="button button-white" href="/assistant"><Sparkle /> AI Assistant <Arrow /></Link></article></div></section>
      <SiteFooter />
    </main>
  );
}
