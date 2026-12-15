"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** vertical offset in px */
  y?: number;
  as?: "div" | "li" | "section" | "article";
};

/** Gentle fade-and-rise as content enters the viewport. Never use above the fold. */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: Props) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
