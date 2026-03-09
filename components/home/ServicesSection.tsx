"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/lib/services";

const icons = {
  infinity: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true">
      <path d="M4 16C4 13 6.5 10 10 10C13.5 10 16 13.5 16 16C16 18.5 18.5 22 22 22C25.5 22 28 19 28 16C28 13 25.5 10 22 10C18.5 10 16 13.5 16 16C16 18.5 13.5 22 10 22C6.5 22 4 19 4 16Z" />
    </svg>
  ),
  spiral: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true">
      <path d="M16 16C16 16 18 14 20 16C22 18 20 22 16 22C12 22 8 18 8 13C8 8 12 4 17 4C22 4 27 8.5 27 14C27 20 22 26 15 26C8 26 4 20 4 13" strokeLinecap="round" />
    </svg>
  ),
  lotus: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true">
      <path d="M16 28C16 28 8 22 8 15C8 11.686 11.134 9 16 9C20.866 9 24 11.686 24 15C24 22 16 28 16 28Z" />
      <path d="M16 9C16 9 10 6 6 8C4 9 4 12 6 14C8 16 12 16 16 16" />
      <path d="M16 9C16 9 22 6 26 8C28 9 28 12 26 14C24 16 20 16 16 16" />
      <path d="M16 6C16 6 14 3 12 4C10 5 11 8 13 9" />
      <path d="M16 6C16 6 18 3 20 4C22 5 21 8 19 9" />
      <line x1="16" y1="28" x2="16" y2="30" strokeLinecap="round" />
    </svg>
  ),
};

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-36 px-6 lg:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <AnimatedItem index={0} className="text-center mb-4">
            <SectionLabel>Offerings</SectionLabel>
          </AnimatedItem>
          <AnimatedItem index={1} className="text-center mb-16">
            <h2 className="font-cormorant italic text-4xl lg:text-5xl text-silk">
              Choose Your Path to Healing
            </h2>
          </AnimatedItem>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedItem key={service.id} index={i + 2}>
                <ServiceCard service={service} icon={icons[service.icon]} />
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  icon,
}: {
  service: (typeof services)[0];
  icon: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative bg-void border border-aureate/15 hover:border-aureate/50 p-8 flex flex-col gap-5 cursor-pointer transition-colors duration-300"
      style={{
        boxShadow: "0 0 0 0 rgba(201,169,110,0)",
      }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: "inset 0 0 40px rgba(201,169,110,0.04)" }}
        aria-hidden="true"
      />

      <div className="text-aureate group-hover:text-shimmer transition-colors duration-300">
        {icon}
      </div>

      <div>
        <h3 className="font-cormorant text-xl text-silk mb-2 font-semibold">
          {service.title}
        </h3>
        <p className="font-jost font-light text-sm text-mist leading-relaxed">
          {service.description}
        </p>
      </div>

      <Link
        href={service.href}
        className="font-jost text-xs tracking-widest uppercase text-aureate hover:text-shimmer transition-colors duration-200 inline-flex items-center gap-2 group/link mt-auto"
      >
        Learn More
        <span className="group-hover/link:translate-x-1 transition-transform duration-200">
          →
        </span>
      </Link>
    </motion.div>
  );
}
