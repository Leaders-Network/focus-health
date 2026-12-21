import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import { Arrow } from "@/components/ui/site-elements";

export const metadata: Metadata = {
  title: "Equipment | Focus Health Technology",
  description: "See selected rehabilitation equipment available at Focus Health Technology.",
};

const examples = [
  { eyebrow: "Assessment", title: "Treatment table", description: "An adjustable table for assessment and hands-on treatment.", image: "/images/treatment-table.webp", alt: "Adjustable physiotherapy treatment table" },
  { eyebrow: "Strength", title: "Exercise equipment", description: "Resistance bands and weights for guided strengthening work.", image: "/images/exercise-equipment.webp", alt: "Resistance bands and hand weights" },
  { eyebrow: "Stability", title: "Balance equipment", description: "Training tools for practising balance and coordination.", image: "/images/balance-equipment.webp", alt: "Balance trainer and exercise mat" },
];

const equipmentGroups = [
  { title: "Exercise and mobility", items: ["Treadmill", "Bicycle ergometer", "Horse riding machine"] },
  { title: "Electrotherapy", items: ["HIFU", "TECA", "NMES", "PEMF"] },
  { title: "Spinal decompression and traction", items: ["Lumbar decompression device", "Spinal decompression machine", "Lumbar traction device"] },
];

const planSteps = [
  ["Start with an assessment", "Your physiotherapist considers your needs and what you want to work toward."],
  ["Choose the right tools", "Equipment may be included where it supports your rehabilitation plan."],
  ["Adjust as you progress", "Your plan may change as you build strength, movement and confidence."],
];

export default function EquipmentPage() {
  return (
    <main className="content-page">
      <SiteHeader className="subpage-header" activePage="equipment" />
      <section className="equipment-page-hero">
        <div className="section-container equipment-page-hero-inner">
          <div className="equipment-page-hero-row"><div><p className="eyebrow"><span />Equipment</p><h1>Tools for your rehabilitation.</h1></div><aside><p className="eyebrow"><span />Movement · Strength · Balance</p><p>Examples of equipment that may be used to support guided movement, strength and balance work.</p></aside></div>
        </div>
      </section>
      <section className="equipment-examples-section">
        <div className="section-container">
          <div className="page-section-heading"><p className="eyebrow eyebrow-dark"><span />Equipment examples</p><h2>A closer look</h2><p>The clinic has equipment to support assessment and guided rehabilitation.</p></div>
          <div className="equipment-examples-grid">{examples.map((item) => <article key={item.title}><Image src={item.image} alt={item.alt} width={520} height={300} /><div className="equipment-example-copy"><p className="eyebrow eyebrow-dark"><span />{item.eyebrow}</p><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
        </div>
      </section>
      <section className="equipment-machines-section"><div className="section-container"><div className="page-section-heading"><p className="eyebrow eyebrow-dark"><span />Selected machines</p><h2>Available online</h2><p>These are the machines Focus Health has selected to feature online.</p></div><div className="equipment-machines-grid">{equipmentGroups.map((group) => <article key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>
      <section className="equipment-plan-section"><div className="section-container"><div className="page-section-heading"><p className="eyebrow"><span />Guided rehabilitation</p><h2>How equipment fits your plan</h2></div><div className="equipment-plan-grid">{planSteps.map(([title, description], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="page-cta"><div className="section-container page-cta-inner"><div><p className="eyebrow eyebrow-dark"><span />Have a question?</p><h2>Ask about equipment before your visit.</h2><p>Contact the clinic to check what’s available for your rehabilitation.</p></div><Link className="button button-dark" href="/contact">Contact the Clinic <Arrow /></Link></div></section>
      <SiteFooter />
    </main>
  );
}
