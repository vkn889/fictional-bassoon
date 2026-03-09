"use client";

import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

export function AboutPreview() {
  return (
    <section className="py-24 lg:py-36 px-6 lg:px-12 bg-violet-dim/20">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="flex flex-col items-center text-center gap-8">
          {/* Practitioner photo placeholder */}
          <AnimatedItem index={0}>
            <div className="relative w-36 h-36 mx-auto">
              {/* Decorative gold rings */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-aureate/30"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full border border-aureate/15"
              />
              {/* Avatar circle */}
              <div className="w-36 h-36 rounded-full bg-obsidian border-2 border-aureate/50 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 64 64"
                  className="w-20 h-20 text-aureate/40"
                  fill="currentColor"
                  aria-label="Practitioner photo"
                >
                  <circle cx="32" cy="22" r="12" />
                  <path d="M8 56c0-13.255 10.745-24 24-24s24 10.745 24 24" />
                </svg>
              </div>
            </div>
          </AnimatedItem>

          {/* Pull quote */}
          <AnimatedItem index={1}>
            <blockquote className="font-cormorant italic text-2xl lg:text-3xl text-shimmer max-w-2xl leading-relaxed">
              &ldquo;Every soul holds the answers it seeks. My role is simply to
              guide you home.&rdquo;
            </blockquote>
          </AnimatedItem>

          {/* Bio */}
          <AnimatedItem index={2}>
            <p className="font-jost font-light text-mist leading-relaxed max-w-xl">
              With over a decade of practice in hypnotherapy and past-life
              exploration, I have accompanied hundreds of souls through the
              threshold of their own memory. My sessions are held with deep
              reverence for each person&apos;s unique journey — no two sessions are
              alike, and no question goes unanswered.
            </p>
          </AnimatedItem>

          <AnimatedItem index={3}>
            <Button href="/about" variant="outline">
              My Full Story →
            </Button>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
