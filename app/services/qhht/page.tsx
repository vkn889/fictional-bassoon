import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "QHHT Sessions | Chakra Healing",
  description:
    "Quantum Healing Hypnosis Technique — a 3–5 hour deep hypnosis session accessing the Higher Self for healing and clarity.",
};

const faqs = [
  {
    q: "How long is a QHHT session?",
    a: "Sessions typically run 3–5 hours. We include an extended pre-talk, the regression itself, and time to discuss what emerged. You will receive a full audio recording.",
  },
  {
    q: "Do I need to believe in past lives?",
    a: "No. Many clients approach QHHT as a therapeutic tool rather than a spiritual one. Whatever emerges is meaningful — whether you interpret it literally or metaphorically.",
  },
  {
    q: "Can I be hypnotized?",
    a: "Anyone who can follow simple guided instructions can experience QHHT. Light hypnosis is sufficient — you remain aware and in control throughout.",
  },
  {
    q: "Is the session recorded?",
    a: "Yes. Every session is fully recorded and provided to you in a high-quality audio file afterward. Most clients find they need to listen multiple times.",
  },
];

export default function QHHTPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">Service</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6 leading-tight">
            Quantum Healing<br />Hypnosis Technique
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-2xl mx-auto leading-relaxed">
            A profound 3–5 hour journey into the deepest levels of consciousness —
            where your Higher Self speaks directly, and nothing is hidden.
          </p>
        </div>

        {/* What to expect */}
        <div className="bg-obsidian border border-aureate/10 p-8 lg:p-12 mb-12">
          <h2 className="font-cormorant italic text-3xl text-silk mb-6">
            What to Expect
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Pre-Talk", body: "We begin with an in-depth conversation about your life, intentions, and questions you wish to bring to the Higher Self." },
              { title: "Induction", body: "A guided relaxation brings you into a deep theta state — the same brainwave pattern we experience just before sleep." },
              { title: "The Journey", body: "Your Higher Self guides you through scenes — often past lives — that are most relevant to your healing today." },
              { title: "Higher Self Dialogue", body: "I speak directly with your Higher Self, asking your prepared questions and receiving precise, compassionate answers." },
            ].map((item) => (
              <div key={item.title} className="border-l border-aureate/30 pl-4">
                <h3 className="font-cinzel text-xs tracking-widest text-aureate uppercase mb-2">{item.title}</h3>
                <p className="font-jost font-light text-sm text-mist leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-12">
          <h2 className="font-cormorant italic text-3xl text-silk mb-8">Common Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-aureate/10 pb-6">
                <h3 className="font-jost text-silk mb-2">{faq.q}</h3>
                <p className="font-jost font-light text-sm text-mist leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button href="/contact" variant="primary">Book a QHHT Session →</Button>
        </div>
      </div>
    </div>
  );
}
