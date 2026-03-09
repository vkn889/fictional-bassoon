import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "/services/qhht" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-aureate/10 pt-16 pb-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <svg
                viewBox="0 0 32 32"
                className="w-6 h-6 text-aureate"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 28C16 28 8 22 8 15C8 11.686 11.134 9 16 9C20.866 9 24 11.686 24 15C24 22 16 28 16 28Z"
                  stroke="currentColor" strokeWidth="1.2"
                />
                <path d="M16 9C16 9 10 6 6 8C4 9 4 12 6 14C8 16 12 16 16 16" stroke="currentColor" strokeWidth="1.2" />
                <path d="M16 9C16 9 22 6 26 8C28 9 28 12 26 14C24 16 20 16 16 16" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <span className="font-cormorant italic text-lg text-silk">
                Chakra Healing
              </span>
            </Link>
            <p className="font-jost text-sm text-mist leading-relaxed">
              Healing through remembrance.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-cinzel text-xs tracking-widest text-aureate uppercase mb-4">
              Navigate
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jost text-sm text-mist hover:text-silk transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="font-cinzel text-xs tracking-widest text-aureate uppercase mb-4">
              Legal
            </p>
            <ul className="space-y-2 mb-6">
              <li>
                <Link href="/privacy" className="font-jost text-sm text-mist hover:text-silk transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-jost text-sm text-mist hover:text-silk transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
            </ul>
            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="text-mist hover:text-aureate transition-colors duration-200 cursor-pointer"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on YouTube"
                className="text-mist hover:text-aureate transition-colors duration-200 cursor-pointer"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-aureate/10 pt-8 space-y-3">
          <p className="font-jost text-xs text-mist/60 leading-relaxed max-w-2xl">
            QHHT and regression therapy are complementary practices and do not replace
            medical or psychological treatment. Always consult a qualified healthcare
            professional for medical concerns.
          </p>
          <p className="font-jost text-xs text-mist/40">
            © {new Date().getFullYear()} Chakra Healing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45a2.78 2.78 0 0 0-1.95 1.97A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}
