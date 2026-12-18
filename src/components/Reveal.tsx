import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealVariant = "fade-up" | "fade-left" | "fade-right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Existing call sites express delay in seconds. */
  delay?: number;
  variant?: RevealVariant;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "fade-up",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const offset =
    variant === "fade-left" ? 42 : variant === "fade-right" ? -42 : 0;

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 48, x: offset }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 1.18,
              delay: Math.min(Math.max(delay, 0), 0.8),
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
}
