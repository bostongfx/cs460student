"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollRevealHeading({
  children,
  id,
}: {
  children: ReactNode;
  id: string;
}): ReactNode {
  const reduced = useReducedMotion();

  return (
    <motion.h2
      id={id}
      initial={reduced ? false : { opacity: 0, y: 48, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: reduced ? 0 : 1, ease: EASE }}
    >
      {children}
    </motion.h2>
  );
}

export function ScrollRevealSection({
  children,
  id,
  className,
  labelledBy,
}: {
  children: ReactNode;
  id: string;
  className: string;
  labelledBy: string;
}): ReactNode {
  const reduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      aria-labelledby={labelledBy}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
      onFocusCapture={(event) => {
        // Keep keyboard-focused content visible before it enters the viewport.
        event.currentTarget.style.opacity = "1";
        event.currentTarget.style.transform = "none";
      }}
    >
      {children}
    </motion.section>
  );
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleUnblur({
  children,
  delay = 0,
  duration = 1,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={
        reduced ? false : { opacity: 0, scale: 0.7, filter: "blur(20px)" }
      }
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration, delay, ease: EASE }}
      style={{ transformOrigin: "center" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
