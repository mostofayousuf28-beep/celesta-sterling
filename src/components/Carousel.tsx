"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const GAP = 20;

/**
 * Side-by-side slider with arrows. Manual only (no autoplay) and endless:
 * after the last card it continues from the first, and back from the first
 * goes to the last. Uses three copies of the list and silently re-centres.
 */
export function Carousel({ items, label = "Testimonials" }: { items: ReactNode[]; label?: string }) {
  const n = items.length;
  const [pos, setPos] = useState(n);
  const [instant, setInstant] = useState(true);
  const [step, setStep] = useState(0);
  const firstRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const el = firstRef.current;
    if (!el) return;
    const measure = () => setStep(el.getBoundingClientRect().width + GAP);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useCallback((d: number) => {
    if (busy.current) return;
    busy.current = true;
    setInstant(false);
    setPos((p) => p + d);
  }, []);

  const settle = () => {
    busy.current = false;
    if (pos >= 2 * n) {
      setInstant(true);
      setPos(pos - n);
    } else if (pos < n) {
      setInstant(true);
      setPos(pos + n);
    }
  };

  const active = ((pos % n) + n) % n;
  const all = [...items, ...items, ...items];

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="overflow-hidden">
        <motion.div
          className="flex"
          style={{ gap: GAP }}
          animate={{ x: -pos * step }}
          transition={instant ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 32, mass: 0.9 }}
          onAnimationComplete={settle}
        >
          {all.map((it, i) => {
            const copy = Math.floor(i / n);
            return (
              <div
                key={i}
                ref={i === n ? firstRef : undefined}
                aria-hidden={copy !== 1}
                className="flex shrink-0 basis-[86%] sm:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-40px)/3)] [&>*]:w-full"
              >
                {it}
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden" aria-hidden="true">
          {items.map((_, i) => (
            <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-8 shrink-0 bg-accent sm:w-10" : "w-3 shrink-0 bg-line sm:w-4"}`} />
          ))}
        </div>
        <span className="font-display text-[14px] whitespace-nowrap text-muted tnum" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <Arrow dir="left" onClick={() => go(-1)} />
          <Arrow dir="right" onClick={() => go(1)} />
        </div>
      </div>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous" : "Next"}
      className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent active:scale-95"
    >
      <svg
        className={`h-5 w-5 transition-transform duration-300 ${dir === "left" ? "group-hover:-translate-x-0.5" : "rotate-180 group-hover:translate-x-0.5"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
    </button>
  );
}
