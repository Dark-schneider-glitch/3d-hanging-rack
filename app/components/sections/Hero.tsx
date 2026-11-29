"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { HangingRack } from "@/components/three/HangingRack";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(
      ".hero-copy > *",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
      },
      "-=0.2"
    );

    tl.from(
      ".hero-cta > *",
      {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
      },
      "-=0.4"
    );

    // Rack assembles on load
    tl.from(
      ".rack-item",
      {
        y: 50,
        opacity: 0,
        rotationX: -30,
        duration: 1,
        stagger: 0.08,
        ease: "back.out(1.2)",
      },
      "-=0.6"
    );
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-heading">
      <Container size="xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Copy side - left on desktop */}
          <div className="hero-copy lg:order-2">
            <div className="space-y-6">
              <p className="text-sm font-medium text-brand-600 uppercase tracking-widest animate-in fade-in slide-y-in-from-4 duration-500">
                New Collection — SS25
              </p>
              <h1
                id="hero-heading"
                className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-brand-900 tracking-tight leading-[1.05] text-balance animate-in fade-in slide-y-in-from-4 duration-700 delay-100"
              >
                Garments That&nbsp;<br />
                <span className="text-accent-gold">Hang Differently</span>
              </h1>
              <p className="text-lg sm:text-xl text-brand-600 leading-relaxed max-w-xl animate-in fade-in slide-y-in-from-4 duration-700 delay-200">
                Explore our curated rack. Rotate, inspect, and discover each piece from
                every angle — because the back tells a story too.
              </p>

              <div className="hero-cta flex flex-wrap gap-4 animate-in fade-in slide-y-in-from-4 duration-700 delay-300">
                <Button size="lg" className="w-full sm:w-auto">
                  Shop the Rack
                </Button>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  View All
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-brand-500 animate-in fade-in slide-y-in-from-4 duration-700 delay-400">
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-gold">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>Lifetime Repair</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-gold">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>Small Batches</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-gold">
                    <path d="M6 12c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" />
                    <path d="M12 2v10" />
                  </svg>
                  <span>Natural Materials</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Rack side - right on desktop */}
          <div className="relative hero-rack lg:order-1">
            <div className="relative aspect-[4/3] sm:aspect-[3/2] lg:aspect-[16/9]">
              <HangingRack className="w-full h-full rack-item" autoRotate={true} />
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-500 text-sm animate-in fade-in delay-500">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="animate-bounce"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}