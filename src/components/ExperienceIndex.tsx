"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Role } from "@/content/types";

export default function ExperienceIndex({ roles }: { roles: Role[] }) {
  const [open, setOpen] = useState<number | null>(1);
  return (
    <ol className="border-b border-[var(--fg)]">
      {roles.map((r, i) => {
        const isOpen = open === i;
        return (
          <li key={r.company + r.title} className="border-t border-[var(--fg)]">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="group grid w-full grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-4 py-6 text-left md:grid-cols-[4rem_1.4fr_1fr_8rem_2rem] md:py-8"
              aria-expanded={isOpen}
            >
              <span className="font-mono text-xs text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
              <span className="serif text-2xl leading-tight transition-colors group-hover:text-[var(--accent)] md:text-4xl">{r.company}</span>
              <span className="col-start-2 text-sm text-[var(--muted)] md:col-start-auto md:text-base">{r.title}</span>
              <span className="col-start-2 text-xs uppercase tracking-widest text-[var(--muted)] md:col-start-auto md:text-right">{r.period}</span>
              <span className="row-start-1 col-start-3 text-2xl transition-transform duration-300 md:col-start-auto md:row-start-auto md:text-right" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 md:grid-cols-[4rem_1.4fr_2fr] md:gap-x-4">
                    <span className="hidden md:block" />
                    <div>
                      <p className="serif text-xl leading-snug md:text-2xl">{r.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {r.tags.map((t) => (
                          <span key={t} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">{t}</span>
                        ))}
                      </div>
                      {r.metrics && (
                        <div className="mt-8 grid grid-cols-3 gap-4">
                          {r.metrics.map((m) => (
                            <div key={m.label}>
                              <div className="serif text-3xl text-[var(--accent)]">{m.value}</div>
                              <div className="mt-1 text-xs leading-tight text-[var(--muted)]">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <ul className="space-y-3">
                      {r.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px] leading-relaxed">
                          <span className="mt-[0.6em] h-[5px] w-[5px] shrink-0 rotate-45 bg-[var(--accent)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
