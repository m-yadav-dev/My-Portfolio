/**
 * @file components/sections/ContactSection.jsx
 * @description Top-level Contact section.
 *
 * Composes ContactInfo (left) + ContactForm (right) inside a glassmorphism
 * card. Responsive: stacks on mobile, side-by-side when both columns fit.
 */

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex="-1"
      aria-labelledby="contact-heading"
      className="relative page-section"
    >
      {/* Ambient glow (decorative) */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 contact-glow rounded-full opacity-[0.07]"
        aria-hidden="true"
      />

      {/* Glass card */}
      <div className="relative glass-surface rounded-2xl contact-panel">
        <div className="contact-grid">
          {/* Left — info */}
          <ContactInfo />

          {/* Right — form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
