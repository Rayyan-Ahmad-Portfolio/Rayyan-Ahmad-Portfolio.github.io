"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

// Smooth scrolling for the whole page, with anchor links handled by Lenis.
// Turned off for people who ask their system for reduced motion.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -88 } }}>
      {children}
    </ReactLenis>
  );
}
