"use client";

import { useEffect, useState } from "react";

const items = [
  ["story", "The long read"],
  ["features", "Features"],
  ["career", "Career index"],
  ["workshop", "Workshop"],
  ["honours", "Honours"],
  ["contact", "Classifieds"],
] as const;

export default function Contents() {
  const [active, setActive] = useState<string>("");
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  const dark = active === "features";
  return (
    <nav
      aria-label="In this issue"
      className={`fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-500 2xl:flex ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <p className={`mb-1 text-[10px] uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-[var(--muted)]"}`}>In this issue</p>
      {items.map(([id, label], i) => {
        const on = active === id;
        return (
          <a key={id} href={`#${id}`} className="group flex items-center gap-3 text-xs">
            <span className={`h-px transition-all duration-500 ${on ? "w-10 bg-[var(--accent)]" : `w-4 ${dark ? "bg-white/40" : "bg-[var(--muted)]"} group-hover:w-7`}`} />
            <span className={`transition-colors ${on ? "text-[var(--accent)]" : dark ? "text-white/50" : "text-[var(--muted)]"}`}>
              {String(i + 1).padStart(2, "0")} {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
