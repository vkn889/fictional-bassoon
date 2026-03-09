"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ParticleField } from "@/components/ui/ParticleField";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-void"
      aria-label="Hero"
    >
      {/* Animated gradient blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-violet-dim/40 blur-[120px] animate-blob-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-aureate/10 blur-[100px] animate-blob-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-violet-dim/20 blur-[80px] animate-blob-pulse"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Particle field */}
      <ParticleField />

      {/* Sacred geometry SVG overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]"
      >
        <SriYantraIcon className="w-[600px] h-[600px] text-aureate" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          {...fadeUp(0.3)}
          className="font-cinzel text-xs tracking-[0.3em] text-aureate uppercase mb-6 inline-flex items-center gap-2"
        >
          <span aria-hidden="true">✦</span>
          Quantum Healing Hypnosis Technique
          <span aria-hidden="true">✦</span>
        </motion.p>

        <h1 className="font-cormorant italic text-silk mb-6">
          <motion.span
            {...fadeUp(0.5)}
            className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05]"
          >
            Unlock the Memory
          </motion.span>
          <motion.span
            {...fadeUp(0.7)}
            className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-shimmer"
          >
            Your Soul Has Always Known
          </motion.span>
        </h1>

        <motion.p
          {...fadeUp(0.9)}
          className="font-jost font-light text-mist text-lg lg:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Guided regression therapy to heal past wounds,
          understand your purpose, and awaken your true self.
        </motion.p>

        <motion.div
          {...fadeUp(1.1)}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <Button href="/contact" variant="primary">
            Book Your Session →
          </Button>
          <Button href="/services/qhht" variant="ghost">
            Learn About QHHT
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-cinzel text-[10px] tracking-widest text-mist uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            viewBox="0 0 16 24"
            className="w-4 h-6 text-aureate/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <line x1="8" y1="6" x2="8" y2="10" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SriYantraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle cx="150" cy="150" r="140" />
      <circle cx="150" cy="150" r="120" />
      {/* Outer triangles pointing down */}
      <polygon points="150,30 270,240 30,240" />
      <polygon points="150,50 255,230 45,230" />
      {/* Inner triangles pointing up */}
      <polygon points="150,270 30,60 270,60" />
      <polygon points="150,250 45,70 255,70" />
      {/* Middle layer */}
      <polygon points="150,80 240,220 60,220" />
      <polygon points="150,220 60,80 240,80" />
      {/* Center point / bindu */}
      <circle cx="150" cy="150" r="4" fill="currentColor" />
      {/* Inner square / lotus petals suggestion */}
      <rect x="110" y="110" width="80" height="80" transform="rotate(45 150 150)" />
    </svg>
  );
}
