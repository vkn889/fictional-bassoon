"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const faqs = [
  {
    q: "What is QHHT?",
    a: "Quantum Healing Hypnosis Technique (QHHT) is a method developed by Dolores Cannon that induces a deep hypnotic state — the somnambulistic level — to access what she called the Subconscious or Higher Self. This part of us holds all memories, including those from past lives, and has the ability to provide healing.",
  },
  {
    q: "Is hypnosis safe?",
    a: "Yes. You remain aware and in control throughout the session. Hypnosis is a naturally occurring state — similar to deep daydreaming or the moments before sleep. You cannot be made to do or say anything against your will.",
  },
  {
    q: "How should I prepare for a session?",
    a: "Come well-rested, avoid caffeine on the morning of your session, and bring a written list of questions you'd like answered by your Higher Self. Wear comfortable clothing. Intention matters — approach with openness rather than expectation.",
  },
  {
    q: "What if I can't be hypnotized?",
    a: "Everyone goes into some level of hypnosis. The depth varies, but even lighter states access valuable material. Trust the process and release the need to control the outcome.",
  },
  {
    q: "Will I remember the session?",
    a: "Many clients remember fragments, while others have full or partial amnesia — which is actually a sign of deep theta access. This is why every session is fully recorded and given to you afterward.",
  },
  {
    q: "Can the session be done online?",
    a: "Yes. Online QHHT sessions via secure video call are highly effective. Many clients find the comfort of their own space actually deepens their experience.",
  },
  {
    q: "How many sessions do I need?",
    a: "QHHT is designed to deliver complete sessions in a single sitting. Some clients return for additional sessions months or years later as new questions emerge. There is no requirement.",
  },
  {
    q: "What is the difference between QHHT and past-life regression?",
    a: "QHHT always includes direct communication with your Higher Self and is a longer, deeper process. Past-life regression focuses specifically on exploring previous incarnations without necessarily invoking the Higher Self dialogue.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">FAQ</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6">
            Questions & Answers
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-xl mx-auto">
            Everything you need to know before booking your session.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-aureate/10 bg-obsidian">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
              >
                <span className="font-jost text-silk group-hover:text-shimmer transition-colors duration-200 pr-4">
                  {faq.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`text-aureate flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                >
                  <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="8" y1="2" x2="8" y2="14" strokeLinecap="round" />
                    <line x1="2" y1="8" x2="14" y2="8" strokeLinecap="round" />
                  </svg>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="font-jost font-light text-sm text-mist leading-relaxed px-6 pb-5">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
