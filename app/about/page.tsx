import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About | Chakra Healing",
  description:
    "Meet the practitioner behind Chakra Healing — over a decade of experience in QHHT and past-life regression therapy.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">About</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6">
            The Guide on Your Journey
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-2xl mx-auto">
            A practitioner who walks with you, not ahead of you.
          </p>
        </div>

        {/* Practitioner photo placeholder */}
        <div className="flex justify-center mb-16">
          <div className="relative w-48 h-48">
            <div className="absolute -inset-4 rounded-full border border-aureate/20" />
            <div className="absolute -inset-8 rounded-full border border-aureate/10" />
            <div className="w-48 h-48 rounded-full bg-obsidian border-2 border-aureate/40 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-28 h-28 text-aureate/30" fill="currentColor" aria-label="Practitioner portrait">
                <circle cx="32" cy="22" r="12" />
                <path d="M8 56c0-13.255 10.745-24 24-24s24 10.745 24 24" />
              </svg>
            </div>
          </div>
        </div>

        <div className="prose-custom space-y-6 max-w-2xl mx-auto">
          <blockquote className="font-cormorant italic text-2xl text-shimmer text-center mb-8">
            &ldquo;Every soul holds the answers it seeks. My role is simply to guide you home.&rdquo;
          </blockquote>

          <p className="font-jost font-light text-mist leading-relaxed">
            My path into the healing arts began not with a certification, but with a
            personal crisis — a period of unexplained grief and physical illness that
            conventional medicine couldn&apos;t explain. It was through my own QHHT
            session that I encountered something that changed everything: the part of
            me that had always known.
          </p>

          <p className="font-jost font-light text-mist leading-relaxed">
            Trained directly in Dolores Cannon&apos;s method and certified at the
            highest level, I have since guided over 200 souls through the threshold of
            their own memory. Each session remains a sacred privilege — an honor I do
            not take lightly.
          </p>

          <p className="font-jost font-light text-mist leading-relaxed">
            My approach integrates deep listening, energetic sensitivity, and a
            commitment to your autonomy. You are never led — only accompanied. The
            wisdom that emerges in session is entirely yours.
          </p>
        </div>

        <div className="text-center mt-12">
          <Button href="/contact" variant="primary">
            Book a Session →
          </Button>
        </div>
      </div>
    </div>
  );
}
