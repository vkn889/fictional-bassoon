import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Past-Life Regression | Chakra Healing",
  description:
    "Explore past incarnations to release karmic patterns, understand recurring themes, and reclaim your soul's full wisdom.",
};

export default function RegressionPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">Service</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6 leading-tight">
            Past-Life<br />Regression
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-2xl mx-auto leading-relaxed">
            Some wounds do not originate in this lifetime. Regression therapy
            reaches the source — wherever it lives in the fabric of your soul&apos;s
            history.
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {[
            {
              title: "Unexplained Patterns",
              body: "Recurring fears, relationships, or behaviors that have no clear origin in your current life are often echoes from previous ones. Regression reveals the source so it can finally be released.",
            },
            {
              title: "Physical Symptoms",
              body: "Certain chronic conditions or physical sensations carry symbolic memory. Visiting their origin — even if it's centuries past — can bring profound relief.",
            },
            {
              title: "Soul Connections",
              body: "The people who matter most to you often appear across multiple lifetimes. Understanding your soul contracts brings clarity to your most important relationships.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-obsidian border border-aureate/10 p-8">
              <h2 className="font-cormorant italic text-2xl text-silk mb-3">{item.title}</h2>
              <p className="font-jost font-light text-mist leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/contact" variant="primary">Book a Regression Session →</Button>
        </div>
      </div>
    </div>
  );
}
