"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Services", href: "/services/qhht" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-obsidian/80 backdrop-blur-xl border-b border-aureate/10"
            : "bg-transparent"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Chakra Healing — home"
          >
            <LotusIcon className="w-7 h-7 text-aureate group-hover:text-shimmer transition-colors duration-300" />
            <span className="font-cormorant italic text-xl text-silk group-hover:text-shimmer transition-colors duration-300">
              Chakra Healing
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-jost text-sm text-mist hover:text-silk tracking-widest uppercase relative group transition-colors duration-200"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-aureate group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Button href="/contact" variant="outline" className="ml-4">
              Book a Session
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-px bg-silk transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-px bg-silk transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
            />
            <span
              className={`block w-6 h-px bg-silk transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-cormorant italic text-4xl text-silk hover:text-aureate transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 + 0.1, duration: 0.4 }}
              >
                <Button
                  href="/contact"
                  variant="primary"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4"
                >
                  Book a Session
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LotusIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 28C16 28 8 22 8 15C8 11.686 11.134 9 16 9C20.866 9 24 11.686 24 15C24 22 16 28 16 28Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M16 9C16 9 10 6 6 8C4 9 4 12 6 14C8 16 12 16 16 16"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M16 9C16 9 22 6 26 8C28 9 28 12 26 14C24 16 20 16 16 16"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M16 6C16 6 14 3 12 4C10 5 11 8 13 9"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M16 6C16 6 18 3 20 4C22 5 21 8 19 9"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <line x1="16" y1="28" x2="16" y2="30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
