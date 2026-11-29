"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Container } from "@/components/ui/Container";
import { FEATURES } from "@/lib/constants";

const featureIcons = {
  material: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  batch: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  repair: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
};

export function Features() {
  useGSAP(() => {
    gsap.from(".feature-card", {
      scrollTrigger: {
        trigger: ".features-section",
        start: "top 80%",
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="features-section section-spacing bg-brand-100/50" aria-labelledby="features-heading">
      <Container size="lg">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-semibold text-brand-900 tracking-tight mb-4">
            Made to Last
          </h2>
          <p className="text-lg text-brand-600 leading-relaxed">
            Three principles guide every piece we make. No compromises.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="feature-card group p-8 bg-white rounded-2xl border border-brand-100 hover:border-accent-gold/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center text-brand-700 group-hover:text-accent-gold group-hover:bg-accent-gold/10 transition-all duration-300 mb-6">
                {featureIcons[feature.icon as keyof typeof featureIcons]}
              </div>
              <h3 className="text-xl font-medium text-brand-900 mb-3">{feature.title}</h3>
              <p className="text-brand-600 leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}