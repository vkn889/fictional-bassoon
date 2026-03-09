export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "I came in with decades of anxiety I couldn't explain. In one session I saw where it started — a life I had completely forgotten. I haven't felt that fear since.",
    name: "Maria T.",
    location: "Seattle",
  },
  {
    id: 2,
    quote:
      "The recording she gave me afterward was something I've listened to over 20 times. It changed how I understand myself completely.",
    name: "James R.",
    location: "Austin",
  },
  {
    id: 3,
    quote:
      "I was skeptical. Now I tell everyone I know. The experience was unlike anything I've ever felt — like remembering who I actually am.",
    name: "Priya S.",
    location: "London",
  },
  {
    id: 4,
    quote:
      "After years of searching for answers in therapy, this single session gave me clarity I hadn't found anywhere else. Something deep inside me finally settled.",
    name: "Elena M.",
    location: "New York",
  },
  {
    id: 5,
    quote:
      "The practitioner held such a safe, grounded space. I felt completely guided the entire time. Whatever I was carrying, I left it there.",
    name: "Daniel K.",
    location: "Melbourne",
  },
];
