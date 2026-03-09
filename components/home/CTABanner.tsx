"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 px-6 lg:px-12 bg-aureate overflow-hidden relative"
      aria-label="Call to action"
    >
      {/* Subtle texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
          backgroundSize: "8px 8px",
        }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-cormorant text-4xl lg:text-5xl text-void mb-4 font-semibold"
        >
          Ready to Begin Your Journey?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-jost text-void/70 text-lg leading-relaxed mb-2"
        >
          Sessions are available in-person and via secure video call.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-jost text-void/60 text-sm mb-10"
        >
          Limited availability — sessions book weeks in advance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <Button
            href="/contact"
            variant="primary"
            className="!bg-void !text-aureate hover:!bg-obsidian border-0"
          >
            Reserve Your Session →
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
