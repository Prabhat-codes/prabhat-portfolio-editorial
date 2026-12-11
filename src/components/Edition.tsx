"use client";

// V1's theme switch: "Morning edition" (paper) ↔ "Evening edition" (ink).
// The label flips like a page turning.
import { AnimatePresence, motion } from "motion/react";
import { MoonStars, SunHorizon } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "./ThemeSwitch";

export default function Edition({ compact = false }: { compact?: boolean }) {
  const { light: evening, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={(e) => toggle(e)}
      aria-label={evening ? "Switch to the morning edition (light)" : "Switch to the evening edition (dark)"}
      className="group inline-flex items-center gap-2 rounded-full border border-[var(--fg)]/30 px-3 py-1 text-[11px] uppercase tracking-[0.18em] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
      style={{ perspective: 400 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={evening ? "e" : "m"}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="inline-flex items-center gap-1.5"
        >
          {evening ? <MoonStars size={13} weight="fill" /> : <SunHorizon size={13} weight="fill" />}
          {!compact && (evening ? "Evening edition" : "Morning edition")}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
