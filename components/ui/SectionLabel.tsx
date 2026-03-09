"use client";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`font-cinzel text-xs tracking-[0.25em] text-aureate uppercase inline-flex items-center gap-2 ${className}`}
    >
      <span className="text-aureate opacity-70">✦</span>
      {children}
      <span className="text-aureate opacity-70">✦</span>
    </span>
  );
}
