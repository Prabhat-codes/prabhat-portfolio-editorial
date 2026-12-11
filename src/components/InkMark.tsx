"use client";

// A highlighter sweep that draws under a key sentence when it scrolls into view.
import { useInView } from "motion/react";
import { useRef } from "react";

export default function InkMark({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <mark ref={ref} className={`ink-mark ${seen ? "on" : ""}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </mark>
  );
}
