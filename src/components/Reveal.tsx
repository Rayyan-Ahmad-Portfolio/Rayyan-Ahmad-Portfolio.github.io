"use client";

import { motion, useReducedMotion } from "motion/react";

// Short fade-up when a block scrolls into view. Siblings can be staggered by
// passing an index. Use as="li" inside lists.
export function Reveal({
  children,
  index = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: index * 0.06 }}
    >
      {children}
    </Tag>
  );
}
