import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/site-elements";

const equipmentPreviews = [
  { category: "Assessment", title: "Treatment table", description: "An adjustable table for assessment and hands-on treatment.", image: "/images/treatment-table.webp", alt: "Adjustable physiotherapy treatment table" },
  { category: "Strength", title: "Exercise equipment", description: "Resistance bands and weights for guided strengthening work.", image: "/images/exercise-equipment.webp", alt: "Resistance bands and hand weights" },
  { category: "Stability", title: "Balance equipment", description: "Training tools for practising balance and coordination.", image: "/images/balance-equipment.webp", alt: "Balance trainer and exercise mat" },
];

export default function EquipmentSection() {
  return (
    <section className="equipment section-container" id="equipment">
      <div className="equipment-heading">
        <p className="eyebrow eyebrow-dark"><span /> Equipment</p>
        <h2>Our rehabilitation equipment.</h2>
        <p>Take a look at some of the equipment we use to support assessment and guided rehabilitation.</p>
      </div>
      <div className="equipment-preview-grid">
        {equipmentPreviews.map((equipment) => (
          <Link className="equipment-preview-card" href="/equipment" key={equipment.title}>
            <Image src={equipment.image} alt={equipment.alt} width={520} height={300} />
            <div><p className="eyebrow eyebrow-dark"><span />{equipment.category}</p><h3>{equipment.title}</h3><p>{equipment.description}</p></div>
          </Link>
        ))}
      </div>
      <Link className="button button-dark equipment-button" href="/equipment">See all equipment <Arrow /></Link>
    </section>
  );
}

