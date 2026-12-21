import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import BenefitsSection from "@/components/home/benefits-section";
import EquipmentSection from "@/components/home/equipment-section";
import AssistantSection from "@/components/home/assistant-section";
import AppointmentSection from "@/components/home/appointment-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import SiteFooter from "@/components/layout/site-footer";

export default function HomePage() {
  return (
    <main id="home">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <BenefitsSection />
      <EquipmentSection />
      <AssistantSection />
      <AppointmentSection />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
