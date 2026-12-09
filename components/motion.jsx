"use client";

import { motion, MotionConfig, useReducedMotion } from "motion/react";

export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, className, delay = 0, hero = false }) {
  const reduced = useReducedMotion();
  const show = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.82, y: 12 }}
      animate={hero ? show : undefined}
      whileInView={hero ? undefined : show}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.36, delay: reduced ? 0 : delay, ease: [0.2, 0.65, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
