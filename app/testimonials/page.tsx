import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Testimonials | Chakra Healing",
  description: "Read what clients have experienced through QHHT and past-life regression sessions with Chakra Healing.",
};

export default function TestimonialsPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">Transformations</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6">
            What Others Have Experienced
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-xl mx-auto">
            Real words from real people who chose to look inward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="bg-obsidian border border-aureate/10 p-8 flex flex-col gap-4"
            >
              <div aria-hidden="true" className="font-cormorant text-5xl text-aureate/20 leading-none">
                &ldquo;
              </div>
              <blockquote className="font-cormorant italic text-lg text-silk leading-relaxed flex-1">
                {t.quote}
              </blockquote>
              <footer className="flex items-center justify-between">
                <cite className="font-jost text-sm text-mist not-italic">
                  — {t.name}, {t.location}
                </cite>
                <span className="text-aureate text-sm" aria-label="5 star rating">★★★★★</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
