"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Edition from "./Edition";

const items = [
  ["Story", "#story"],
  ["Features", "#features"],
  ["Career", "#career"],
  ["Workshop", "#workshop"],
  ["Honours", "#honours"],
  ["Contact", "#contact"],
];

export default function Nav({ name }: { name: string }) {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setShown(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md transition-transform duration-500 ${shown || open ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3 md:px-10">
          <a href="#top" className="serif text-lg italic">{name}</a>
          <nav className="hidden gap-7 text-sm md:flex">
            {items.map(([l, h]) => (
              <a key={h} href={h} className="ulink">{l}</a>
            ))}
            <Link href="/blog" className="ulink">Writing</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Edition compact />
            <button className="text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-[var(--line)] px-5 py-4 md:hidden">
            {items.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="serif py-2 text-2xl">{l}</a>
            ))}
            <Link href="/blog" className="serif py-2 text-2xl">Writing</Link>
          </nav>
        )}
      </header>
    </>
  );
}
