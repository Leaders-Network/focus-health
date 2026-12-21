"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/site-elements";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("This form is a preview and is not connected yet. Please contact the clinic directly using the details on this page.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Full name*<input name="name" autoComplete="name" placeholder="Your name" required /></label>
      <label>Email address*<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label className="contact-form-wide">What is your enquiry about?*<select name="topic" defaultValue="" required><option value="" disabled>Select a topic</option><option>Appointment request</option><option>Physiotherapy services</option><option>Equipment</option><option>Other enquiry</option></select></label>
      <label className="contact-form-wide">Message*<textarea name="message" placeholder="Tell us how we can help" rows={4} required /></label>
      <div className="contact-form-actions"><button className="button button-dark" type="submit">Send enquiry <Arrow /></button><span>Please don’t include private medical information.</span></div>
      {message && <p className="contact-form-status" role="status">{message}</p>}
    </form>
  );
}
