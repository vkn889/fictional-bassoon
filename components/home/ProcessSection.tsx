"use client";

import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "A free 20-minute discovery call to explore your intention, answer your questions, and ensure the session is the right fit.",
  },
  {
    number: "02",
    title: "Preparation",
    description:
      "Guided breathwork and intention-setting exercises to relax your conscious mind and open the channel to deeper awareness.",
  },
  {
    number: "03",
    title: "The Session",
    description:
      "A 3–5 hour deep hypnotic regression journey, fully recorded for you to revisit as many times as you need.",
  },
  {
    number: "04",
    title: "Integration",
    description:
      "Follow-up resources, integration prompts, and optional coaching support to ground your experience in daily life.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 lg:py-36 px-6 lg:px-12 bg-void">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <AnimatedItem index={0} className="text-center mb-4">
            <SectionLabel>The Journey</SectionLabel>
          </AnimatedItem>
          <AnimatedItem index={1} className="text-center mb-20">
            <h2 className="font-cormorant italic text-4xl lg:text-5xl text-silk">
              Your Healing in Four Steps
            </h2>
          </AnimatedItem>

          {/* Desktop: horizontal */}
          <div className="hidden lg:block relative">
            {/* Connecting line */}
            <div
              aria-hidden="true"
              className="absolute top-8 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-px bg-gradient-to-r from-transparent via-aureate/30 to-transparent"
            />
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <AnimatedItem key={step.number} index={i + 2}>
                  <StepCard step={step} />
                </AnimatedItem>
              ))}
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="lg:hidden relative">
            {/* Vertical line */}
            <div
              aria-hidden="true"
              className="absolute left-4 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-aureate/30 to-transparent"
            />
            <div className="flex flex-col gap-10 pl-14">
              {steps.map((step, i) => (
                <AnimatedItem key={step.number} index={i + 2} className="relative">
                  {/* Dot on timeline */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[calc(14px+1px)] top-1.5 w-3 h-3 rounded-full border border-aureate bg-void"
                  />
                  <StepCard step={step} compact />
                </AnimatedItem>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function StepCard({
  step,
  compact,
}: {
  step: (typeof steps)[0];
  compact?: boolean;
}) {
  return (
    <div className={compact ? "" : "flex flex-col items-center text-center"}>
      {/* Number dot */}
      <div
        className={`w-8 h-8 rounded-full border border-aureate/60 flex items-center justify-center mb-4 ${compact ? "" : "mx-auto"}`}
      >
        <span className="font-cinzel text-[10px] text-aureate">{step.number}</span>
      </div>
      <h3 className="font-cormorant text-xl text-silk mb-2 font-semibold">
        {step.title}
      </h3>
      <p className="font-jost font-light text-sm text-mist leading-relaxed">
        {step.description}
      </p>
    </div>
  );
}
