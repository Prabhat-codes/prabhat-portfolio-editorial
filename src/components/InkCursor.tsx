"use client";

// V1's cursor: a fountain-pen nib that leaves a thin ink line fading in under a second,
// and an ink blot that spreads and fades where you click. Desktop pointers only.
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Seg = { x: number; y: number; px: number; py: number; t: number };
type Blot = { x: number; y: number; t: number; r: number; seed: number };

export default function InkCursor() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 700, damping: 42 }), sy = useSpring(y, { stiffness: 700, damping: 42 });

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("ink-cursor");
    const c = cv.current!, ctx = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const segs: Seg[] = [], blots: Blot[] = [];
    let raf = 0, lx = -1, ly = -1;
    const ink = () => getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#161310";
    let color = ink();
    const rgba = (hex: string, a: number) => {
      const h = hex.replace("#", "");
      const n = parseInt(h.length === 3 ? h.split("").map((ch) => ch + ch).join("") : h, 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    };
    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = segs.length - 1; i >= 0; i--) {
        const s = segs[i], k = 1 - (now - s.t) / 800;
        if (k <= 0) { segs.splice(i, 1); continue; }
        ctx.strokeStyle = rgba(color, 0.45 * k); ctx.lineWidth = 0.6 + 1.4 * k; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
      }
      for (let i = blots.length - 1; i >= 0; i--) {
        const b = blots[i], p = (now - b.t) / 900;
        if (p >= 1) { blots.splice(i, 1); continue; }
        const grow = 1 - Math.pow(1 - Math.min(p * 2.2, 1), 3);
        ctx.fillStyle = rgba("#d2451e", 0.28 * (1 - p));
        ctx.beginPath();
        for (let a = 0; a <= 24; a++) {
          const ang = (a / 24) * Math.PI * 2;
          const wob = 1 + 0.18 * Math.sin(ang * 5 + b.seed) + 0.08 * Math.sin(ang * 9 + b.seed * 2);
          const r = b.r * grow * wob;
          const px = b.x + Math.cos(ang) * r, py = b.y + Math.sin(ang) * r;
          a ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.fill();
      }
      raf = segs.length || blots.length ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setHover(!!(e.target as HTMLElement).closest("a, button, summary, input, textarea, [role=button]"));
      if (lx >= 0) {
        const d = Math.hypot(e.clientX - lx, e.clientY - ly);
        if (d > 1.5 && d < 90) { segs.push({ x: e.clientX, y: e.clientY, px: lx, py: ly, t: performance.now() }); kick(); }
      }
      lx = e.clientX; ly = e.clientY;
    };
    const down = (e: PointerEvent) => { blots.push({ x: e.clientX, y: e.clientY, t: performance.now(), r: 16 + Math.random() * 8, seed: Math.random() * 6 }); kick(); };
    const theme = () => { color = ink(); };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("resize", size);
    addEventListener("themechange", theme);
    return () => {
      removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("resize", size); removeEventListener("themechange", theme);
      cancelAnimationFrame(raf); document.documentElement.classList.remove("ink-cursor");
    };
  }, [x, y]);

  return (
    <>
      <canvas ref={cv} aria-hidden className={on ? "pointer-events-none fixed inset-0 z-[90] h-full w-full" : "hidden"} />
      {on && (
        <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95]" style={{ x: sx, y: sy }}>
          <motion.svg width="22" height="22" viewBox="0 0 22 22" style={{ translateX: -1, translateY: -21 }} animate={{ scale: hover ? 1.3 : 1, rotate: hover ? -12 : 0 }}>
            <path d="M1 21l3-8 9-9 5 5-9 9z" fill="var(--fg)" stroke="var(--bg)" strokeWidth="1" strokeLinejoin="round" />
            <path d="M1 21l5-5" stroke="var(--bg)" strokeWidth="1" />
            <circle cx="6.5" cy="15.5" r="1.1" fill="var(--bg)" />
            <path d="M13 4l5 5" stroke="var(--accent)" strokeWidth="1.6" />
          </motion.svg>
        </motion.div>
      )}
    </>
  );
}
