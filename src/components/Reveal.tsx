import type { ReactNode } from "react";

type RevealVariant = "fade-up" | "fade-left" | "fade-right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Existing call sites express delay in seconds; AOS consumes milliseconds. */
  delay?: number;
  variant?: RevealVariant;
}

export function Reveal({ children, className = "", delay = 0, variant = "fade-up" }: RevealProps) {
  const delayMs = Math.min(Math.max(Math.round(delay * 1000), 0), 260);

  return (
    <div
      className={className}
      data-aos={variant}
      data-aos-delay={delayMs}
    >
      {children}
    </div>
  );
}
