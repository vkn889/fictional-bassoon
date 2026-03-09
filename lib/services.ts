export interface Service {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "infinity" | "spiral" | "lotus";
}

export const services: Service[] = [
  {
    id: "qhht",
    title: "QHHT Session",
    description:
      "A 3–5 hour deep hypnosis experience that connects you directly with your Higher Self to receive healing and profound answers.",
    href: "/services/qhht",
    icon: "infinity",
  },
  {
    id: "regression",
    title: "Past-Life Regression",
    description:
      "Explore past incarnations to understand recurring patterns, release karmic wounds, and reclaim your soul's full wisdom.",
    href: "/services/regression",
    icon: "spiral",
  },
  {
    id: "integration",
    title: "Integration Coaching",
    description:
      "Post-session support to ground your experience, process what emerged, and apply your insights to everyday life.",
    href: "/services/integration",
    icon: "lotus",
  },
];
