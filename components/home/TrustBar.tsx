"use client";

const items = [
  "200+ Sessions Completed",
  "Certified QHHT Practitioner",
  "★★★★★ Rated",
  "Private & Confidential",
  "200+ Sessions Completed",
  "Certified QHHT Practitioner",
  "★★★★★ Rated",
  "Private & Confidential",
];

export function TrustBar() {
  return (
    <div className="bg-obsidian border-y border-aureate/10 py-3 overflow-hidden">
      {/* Desktop: static centered */}
      <div className="hidden md:flex items-center justify-center gap-6 px-6">
        {items.slice(0, 4).map((item, i) => (
          <span key={i} className="flex items-center gap-6">
            <span className="font-cinzel text-xs tracking-[0.2em] text-mist uppercase whitespace-nowrap">
              {item}
            </span>
            {i < 3 && (
              <span className="text-aureate text-xs" aria-hidden="true">
                ✦
              </span>
            )}
          </span>
        ))}
      </div>

      {/* Mobile: marquee */}
      <div className="md:hidden flex items-center">
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-4 mx-4">
              <span className="font-cinzel text-xs tracking-[0.15em] text-mist uppercase">
                {item}
              </span>
              <span className="text-aureate text-[10px]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
