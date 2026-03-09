"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1200));
    setState("success");
  };

  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">Contact</SectionLabel>
          <h1 className="font-cormorant italic text-5xl lg:text-6xl text-silk mb-6">
            Begin Your Journey
          </h1>
          <p className="font-jost font-light text-mist text-lg max-w-xl mx-auto">
            Sessions are available in-person and via secure video call. Fill out
            the form and I will be in touch within 48 hours.
          </p>
        </div>

        {state === "success" ? (
          <div className="bg-obsidian border border-aureate/30 p-12 text-center">
            <div className="text-aureate text-4xl mb-4" aria-hidden="true">✦</div>
            <h2 className="font-cormorant italic text-2xl text-silk mb-3">
              Thank you for reaching out.
            </h2>
            <p className="font-jost font-light text-mist">
              I will be in touch within 48 hours. In the meantime, you may wish to
              explore the{" "}
              <a href="/faq" className="text-aureate hover:text-shimmer underline">
                FAQ
              </a>{" "}
              to prepare for your session.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-obsidian border border-aureate/10 p-8 lg:p-12 space-y-6"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="font-cinzel text-[10px] tracking-widest text-aureate uppercase block mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-void border border-aureate/20 focus:border-aureate/60 text-silk font-jost font-light text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-mist/40"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-cinzel text-[10px] tracking-widest text-aureate uppercase block mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-void border border-aureate/20 focus:border-aureate/60 text-silk font-jost font-light text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-mist/40"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="service"
                className="font-cinzel text-[10px] tracking-widest text-aureate uppercase block mb-2"
              >
                Service of Interest
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full bg-void border border-aureate/20 focus:border-aureate/60 text-silk font-jost font-light text-sm px-4 py-3 outline-none transition-colors duration-200 cursor-pointer appearance-none"
              >
                <option value="" className="bg-obsidian text-mist">Select a service…</option>
                <option value="qhht" className="bg-obsidian">QHHT Session</option>
                <option value="regression" className="bg-obsidian">Past-Life Regression</option>
                <option value="integration" className="bg-obsidian">Integration Coaching</option>
                <option value="unsure" className="bg-obsidian">Not sure yet</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="font-cinzel text-[10px] tracking-widest text-aureate uppercase block mb-2"
              >
                Your Intention
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What brings you here? What are you hoping to understand or heal?"
                className="w-full bg-void border border-aureate/20 focus:border-aureate/60 text-silk font-jost font-light text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-mist/40 resize-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={state === "submitting"}
              className="w-full justify-center"
            >
              {state === "submitting" ? "Sending…" : "Send Message →"}
            </Button>
          </form>
        )}

        <div className="mt-12 text-center space-y-2">
          <p className="font-cinzel text-[10px] tracking-widest text-aureate/60 uppercase">
            Availability
          </p>
          <p className="font-jost font-light text-sm text-mist">
            Sessions typically book 2–4 weeks in advance.
          </p>
          <p className="font-jost font-light text-sm text-mist">
            Discovery calls are available on shorter notice.
          </p>
        </div>
      </div>
    </div>
  );
}
