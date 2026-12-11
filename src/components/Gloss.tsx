"use client";

// Editorial footnote: a dotted-underlined term that opens a small definition card on hover, focus or tap.
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

import { GLOSSARY } from "@/lib/glossary";

export default function Gloss({ term, children }: { term: string; children: React.ReactNode }) {
  const [open, setOpenRaw] = useState(false);
  const [side, setSide] = useState<"center" | "left" | "right">("center");
  const ref = useRef<HTMLSpanElement>(null);
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setSide(r.left + r.width / 2 < 130 ? "left" : innerWidth - (r.left + r.width / 2) < 130 ? "right" : "center");
    setOpenRaw(v);
  };
  const place = side === "left" ? "left-0" : side === "right" ? "right-0" : "left-1/2 -translate-x-1/2";
  return (
    <span ref={ref} className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
        aria-expanded={open}
        className="cursor-help underline decoration-[var(--accent)] decoration-dotted decoration-2 underline-offset-4"
      >
        {children}
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className={`absolute bottom-full z-50 mb-2 block w-56 ${place} border border-[var(--fg)] bg-[var(--paper,var(--bg))] p-3 text-left font-sans text-xs not-italic leading-relaxed text-[var(--fg)] shadow-[4px_4px_0_var(--fg)]`}
          >
            <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">Footnote · {term}</span>
            {GLOSSARY[term]}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
