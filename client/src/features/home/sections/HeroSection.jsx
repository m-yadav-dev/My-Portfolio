import { useState } from "react";
import Modal from "@/components/ui/Modal";
import ConsultationForm from "@/features/contact/components/ConsultationForm";
import "@/styles/HeroSection.css";

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        id="hero"
        className="portfolio-hero"
        aria-label="Hero introduction"
      >
        <div className="portfolio-hero__layout">
          <div className="portfolio-hero__copy animate-fade-in-up">
            <p className="section-label mb-5">
              Manish Yadav
            </p>

            <h1
              id="hero-heading"
              className="portfolio-hero__heading text-white font-bold mb-5"
            >
              Full-Stack MERN Developer &
              <span className="text-cyan-400"> AI Automation</span> Builder
            </h1>

            {/* Subtitle */}
            <p className="portfolio-hero__description">
              I build functional web applications and integrate Generative AI
              workflows. Focused on clean architecture, reliable deployments,
              and solving problems using React, Node.js, and agentic tools like
              n8n.
            </p>

            {/* CTAs */}
            <div className="portfolio-hero__actions">
              <a
                href="#case-studies"
                id="hero-cta-projects"
                className="portfolio-hero__cta bg-cyan-400 text-[#0B0C10] text-sm font-semibold hover:bg-cyan-300 transition-colors duration-200"
              >
                View Case Studies
              </a>
              <button
                type="button"
                id="hero-cta-contact"
                onClick={() => setIsModalOpen(true)}
                className="portfolio-hero__cta border border-cyan-400/40 text-cyan-400 text-sm font-medium hover:bg-cyan-400/10 transition-all duration-200"
              >
                Book a Consultation
              </button>
            </div>
          </div>
          <div className="portfolio-hero__media animate-fade-in-up [animation-delay:200ms]">
            <div className="portfolio-hero__portrait relative">
{/* Profile image */}
              <img
                src="https://res.cloudinary.com/dyjo8b263/image/upload/v1791972922/Professional_Portrait_in_Soft_Studio_Light_tgfnqz.png"
                alt="Manish Yadav — Full-Stack Developer"
                className="relative z-10 w-full h-full object-cover rounded-full border-2 border-white/10"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Let's Build Something"
      >
        <ConsultationForm />
      </Modal>
    </>
  );
}
