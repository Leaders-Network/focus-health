import { Arrow } from "@/components/ui/site-elements";

export default function AppointmentSection() {
  return (
<section className="appointment-section" id="appointment">
        <div className="appointment-layout section-container">
          <div><p className="eyebrow eyebrow-dark"><span /> Book an Appointment</p><h2>Your Recovery Journey Starts Here.</h2><p>Tell us what you’d like help with and take the first step toward a personalised plan.</p></div>
          <a className="button button-dark" href="/appointment">Book Your Appointment <Arrow /></a>
        </div>
      </section>
  );
}

