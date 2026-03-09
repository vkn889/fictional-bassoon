"use client";

import Link from "next/link";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
}

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
  disabled,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-jost text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer focus-visible:outline-aureate";

  const variants = {
    primary:
      "relative px-8 py-4 bg-aureate text-void font-medium overflow-hidden group hover:bg-shimmer active:scale-[0.98]",
    ghost:
      "px-2 py-1 text-aureate hover:text-shimmer underline-offset-4 hover:underline",
    outline:
      "px-8 py-4 border border-aureate/60 text-aureate hover:border-aureate hover:text-shimmer hover:bg-aureate/5 active:scale-[0.98]",
  };

  const shimmerEl = variant === "primary" && (
    <span
      aria-hidden="true"
      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
    />
  );

  const content = (
    <>
      {shimmerEl}
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
