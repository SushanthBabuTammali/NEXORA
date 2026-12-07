"use client";

import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";

/**
 * Fades sections up as they enter the viewport. With reduced motion, Motion drops the
 * movement and keeps only a short fade.
 */
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <m.div
          initial={{ opacity: 0.25, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {children}
        </m.div>
      </LazyMotion>
    </MotionConfig>
  );
}
