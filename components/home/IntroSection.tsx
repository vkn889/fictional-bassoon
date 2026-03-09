"use client";

import Link from "next/link";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function IntroSection() {
  return (
    <section className="py-24 lg:py-36 px-6 lg:px-12 bg-void">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text */}
          <div>
            <AnimatedItem index={0}>
              <SectionLabel className="mb-6">The Method</SectionLabel>
            </AnimatedItem>

            <AnimatedItem index={1}>
              <h2 className="font-cormorant italic text-4xl lg:text-5xl text-silk leading-[1.15] mb-6">
                A Bridge Between Your Conscious Mind and Your Infinite Self
              </h2>
            </AnimatedItem>

            <AnimatedItem index={2}>
              <p className="font-jost font-light text-mist leading-relaxed mb-4">
                Developed by Dolores Cannon, Quantum Healing Hypnosis Technique
                guides you into the deepest levels of theta brainwave state — a
                place where your Subconscious, or Higher Self, can speak directly.
              </p>
            </AnimatedItem>

            <AnimatedItem index={3}>
              <p className="font-jost font-light text-mist leading-relaxed mb-4">
                In this sacred space, the source of physical ailments is often
                revealed, emotional patterns dissolved, and life purpose clarified
                with extraordinary precision.
              </p>
            </AnimatedItem>

            <AnimatedItem index={4}>
              <p className="font-jost font-light text-mist leading-relaxed mb-8">
                Unlike traditional hypnotherapy, QHHT goes beyond symptom relief —
                it connects you with the part of yourself that holds all the answers.
              </p>
            </AnimatedItem>

            <AnimatedItem index={5}>
              <Link
                href="/services/qhht"
                className="font-jost text-sm tracking-widest uppercase text-aureate hover:text-shimmer transition-colors duration-200 inline-flex items-center gap-2 group"
              >
                Explore the full process
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </Link>
            </AnimatedItem>
          </div>

          {/* Right: Ripple animation */}
          <AnimatedItem index={2}>
            <div className="relative flex items-center justify-center h-80 lg:h-96">
              {/* Concentric expanding rings */}
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="absolute rounded-full border border-aureate/20 animate-ring-expand"
                  style={{
                    width: `${60 + i * 60}px`,
                    height: `${60 + i * 60}px`,
                    animationDelay: `${i * 0.6}s`,
                    animationDuration: "3s",
                  }}
                />
              ))}
              {/* Center symbol */}
              <div className="relative z-10 w-16 h-16 rounded-full border border-aureate/60 flex items-center justify-center bg-void">
                <div className="w-8 h-8 rounded-full border border-aureate/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-aureate" />
                </div>
              </div>
              {/* Subtle gold text label */}
              <p className="absolute bottom-4 font-cinzel text-[10px] tracking-[0.25em] text-aureate/50 uppercase">
                The Higher Self
              </p>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
