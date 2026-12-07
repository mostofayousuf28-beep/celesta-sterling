"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { media } from "@/content/media";
import { Label, Ph } from "./ui";

export const industries = [
  { name: "Technology & SaaS", line: "Positioning, financial models and investor materials for B2B and AI products." },
  { name: "Fintech", line: "Unit economics, compliance-aware planning and funding strategy." },
  { name: "Health & Fitness", line: "Subscription models and growth plans for consumer health brands." },
  { name: "Commerce & Retail", line: "Operations, finance and expansion for social and retail commerce." },
  { name: "Real Estate", line: "Feasibility studies, financial modelling and capital planning." },
  { name: "Manufacturing", line: "Process design, cost control and managed finance operations." },
  { name: "Development Sector", line: "Policy research, impact assessment and digital systems." },
];

/** Scroll-driven list: the panel pins, and each industry lights up in turn. */
export function Industries() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(industries.length - 1, Math.max(0, Math.floor(v * industries.length)));
    setActive(i);
  });

  return (
    <div ref={ref} className="relative px-2.5 sm:px-3" style={{ height: `${industries.length * 42 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen items-center py-3">
        <div className="relative flex h-full w-full items-center overflow-hidden rounded-[24px] bg-[#12245a] text-white sm:rounded-[28px] dark:bg-[#0a1638]">
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(29,91,255,0.45),transparent)]" />
          <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-6 px-5 py-8 sm:px-10 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] sm:aspect-[4/3] lg:aspect-[4/5]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Ph label={media.industries[active].brief} src={media.industries[active].src} tone={active % 2 ? "navy" : "blue"} variant={active} className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute right-4 bottom-4 rounded-full bg-black/30 px-3 py-1 font-display text-[13px] text-white backdrop-blur-md tnum">
                {String(active + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
              </div>
            </div>
            <div>
              <Label light>Industries we serve</Label>
              <ul className="mt-6">
                {industries.map((it, i) => (
                  <li key={it.name}>
                    <motion.p
                      animate={{ opacity: i === active ? 1 : 0.22, x: i === active ? 10 : 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.035em] sm:text-[46px]"
                    >
                      {it.name}
                    </motion.p>
                    <AnimatePresence initial={false}>
                      {i === active && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden pl-[10px] text-[14.5px] text-white/65"
                        >
                          <span className="block pt-1 pb-2">{it.line}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
