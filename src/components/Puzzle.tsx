"use client";

// "The Puzzle": a quick-clues word game built only from facts already on this page.
// Type into the boxes; focus jumps forward, Backspace steps back. "Hint" fills one letter.
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { track } from "@vercel/analytics";

const CLUES = [
  { n: 1, clue: "Jamshedpur campus where the MBA is happening", answer: "XLRI" },
  { n: 2, clue: "ISB case competition: second in the country", answer: "TENET" },
  { n: 3, clue: "The improv party card game he built a home for", answer: "BHASADD" },
  { n: 4, clue: "Martial art, black belt, seven levels", answer: "TAEKWONDO" },
  { n: 5, clue: "Himalayan peak, 12,000 ft, in the snow", answer: "KEDARKANTHA" },
];

export default function Puzzle() {
  const [grid, setGrid] = useState<string[][]>(CLUES.map((c) => Array(c.answer.length).fill("")));
  const [shown, setShown] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[][]>(CLUES.map(() => []));
  const solved = CLUES.map((c, i) => grid[i].join("") === c.answer);
  const count = solved.filter(Boolean).length;
  const all = count === CLUES.length;

  const set = (i: number, j: number, v: string) => {
    setGrid((g) => {
      const n = g.map((r) => [...r]);
      n[i][j] = v;
      const ok = n.every((r, k) => r.join("") === CLUES[k].answer);
      if (ok && !shown) { setShown(true); track("Puzzle solved"); }
      return n;
    });
  };
  const hint = () => {
    for (let i = 0; i < CLUES.length; i++)
      for (let j = 0; j < CLUES[i].answer.length; j++)
        if (grid[i][j] !== CLUES[i].answer[j]) { set(i, j, CLUES[i].answer[j]); track("Puzzle hint"); return; }
  };

  return (
    <section id="puzzle" className="border-t border-[var(--fg)] py-16 md:py-20">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">The Puzzle</p>
          <h2 className="serif mt-4 text-5xl font-medium leading-[0.95] tracking-[-0.02em] md:text-6xl">Quick clues.</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-[var(--muted)]">Every answer is somewhere on this page. Skimmed it? Prove it.</p>
          <div className="mt-6 flex items-center gap-4 text-sm">
            <span className="font-mono">{count}/{CLUES.length} solved</span>
            <button type="button" onClick={hint} disabled={all} className="ulink text-[var(--accent)] disabled:opacity-40">Give me a letter</button>
          </div>
        </div>
        <ol className="space-y-5 md:col-span-8">
          {CLUES.map((c, i) => (
            <li key={c.n} className="border-b border-[var(--line)] pb-5">
              <p className="text-[15px]"><span className="serif mr-2 font-semibold text-[var(--accent)]">{c.n}.</span>{c.clue} <span className="text-[var(--muted)]">({c.answer.length})</span></p>
              <div className="mt-3 flex flex-wrap gap-1">
                {c.answer.split("").map((_, j) => (
                  <motion.input
                    key={j}
                    ref={(el) => { refs.current[i][j] = el; }}
                    value={grid[i][j]}
                    maxLength={1}
                    aria-label={`Clue ${c.n}, letter ${j + 1}`}
                    autoCapitalize="characters" autoComplete="off" spellCheck={false}
                    animate={solved[i] ? { y: [0, -6, 0], transition: { delay: j * 0.04, duration: 0.35 } } : {}}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^a-z]/gi, "").slice(-1).toUpperCase();
                      set(i, j, v);
                      if (v) refs.current[i][j + 1]?.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !grid[i][j]) refs.current[i][j - 1]?.focus();
                      if (e.key === "ArrowRight") refs.current[i][j + 1]?.focus();
                      if (e.key === "ArrowLeft") refs.current[i][j - 1]?.focus();
                    }}
                    className={`serif h-10 w-9 rounded-[2px] border text-center text-xl font-semibold uppercase outline-none transition-colors focus:border-[var(--accent)] md:h-11 md:w-10 ${solved[i] ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]" : "border-[var(--fg)]/40 bg-[var(--paper)]"}`}
                  />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <AnimatePresence>
        {all && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="serif mx-auto mt-10 max-w-[1320px] px-5 text-center text-3xl italic md:px-10">
            Five for five. You read more closely than most editors. <a href="#contact" className="text-[var(--accent)] underline underline-offset-4">Write in.</a>
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
