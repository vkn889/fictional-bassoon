"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/lib/testimonials";

const INTERVAL_MS = 5000;

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % testimonials.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + testimonials.length) % testimonials.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="py-24 lg:py-36 px-6 lg:px-12 bg-obsidian overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <AnimatedItem index={0} className="text-center mb-4">
            <SectionLabel>Transformations</SectionLabel>
          </AnimatedItem>
          <AnimatedItem index={1} className="text-center mb-16">
            <h2 className="font-cormorant italic text-4xl lg:text-5xl text-silk">
              What Others Have Experienced
            </h2>
          </AnimatedItem>
        </AnimatedSection>

        {/* Carousel */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
                center: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center px-4 lg:px-12"
            >
              {/* Decorative quote mark */}
              <div
                aria-hidden="true"
                className="font-cormorant text-8xl text-aureate/25 leading-none select-none -mb-4"
              >
                &ldquo;
              </div>

              <blockquote className="font-cormorant italic text-xl lg:text-2xl text-silk leading-relaxed mb-6">
                {t.quote}
              </blockquote>

              <footer>
                <cite className="font-jost text-sm text-mist not-italic block mb-1">
                  — {t.name}, {t.location}
                </cite>
                <span className="text-aureate text-sm" aria-label="5 star rating">
                  ★★★★★
                </span>
              </footer>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-aureate/30 hover:border-aureate text-mist hover:text-aureate transition-all duration-200 flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 4L6 8L10 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => goTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === current
                    ? "bg-aureate w-5"
                    : "bg-mist/40 hover:bg-mist"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-aureate/30 hover:border-aureate text-mist hover:text-aureate transition-all duration-200 flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 4L10 8L6 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
