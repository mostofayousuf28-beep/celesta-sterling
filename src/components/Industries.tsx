"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { media } from "@/content/media";
import { FadeUp } from "./motion";
import { Ph } from "./ui";

export const industries = [
  { name: "Technology & SaaS", line: "Positioning, financial models and investor materials for B2B and AI products." },
  { name: "Fintech", line: "Unit economics, compliance-aware planning and funding strategy for financial products." },
  { name: "Health & Fitness", line: "Subscription models and growth plans for consumer health and fitness brands." },
  { name: "Commerce & Retail", line: "Operations, finance and expansion for social and retail commerce." },
  { name: "Real Estate", line: "Feasibility studies, financial modelling and capital planning for property ventures." },
  { name: "Manufacturing", line: "Process design, cost control and managed finance operations for producers." },
  { name: "Development Sector", line: "Policy research, impact assessment and digital systems for public programmes." },
];

/** Sterling's "Who we work best with": hover a name to bring it forward and swap the picture. */
export function Industries() {
  const [active, setActive] = useState(0);
  const it = industries[active];
  const m = media.industries[active];

  return (
    <section className="px-2.5 sm:px-3">
      <div className="relative overflow-hidden rounded-[24px] bg-deep text-white sm:rounded-[28px]">
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(153,59,134,0.45),transparent)]" />
        <div className="relative mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-12 sm:px-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <FadeUp>
            <div className="relative aspect-square overflow-hidden rounded-[20px] sm:aspect-[5/4] lg:aspect-[5/5.2]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Ph label={m.brief} src={m.src} tone={active % 2 ? "navy" : "blue"} variant={active} className="h-full w-full" showLabel={false} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-x-0 bottom-0 p-6 sm:p-7"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-[13px] text-white/75">{it.name}</p>
                  <p className="mt-1 max-w-[380px] text-[16px] leading-snug text-white">{it.line}</p>
                </motion.div>
              </AnimatePresence>
              <span className="absolute top-4 left-4 inline-flex max-w-[80%] items-center rounded-full bg-black/25 px-2.5 py-1 text-[10.5px] text-white/85 backdrop-blur-md">
                {m.brief}
              </span>
            </div>
          </FadeUp>

          <div>
            <FadeUp>
              <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.14em] uppercase">
                Who we work best with
              </span>
            </FadeUp>
            <ul className="mt-8">
              {industries.map((x, i) => (
                <li key={x.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    className="block w-full cursor-default text-left"
                  >
                    <motion.span
                      animate={{ opacity: i === active ? 1 : 0.22, x: i === active ? 8 : 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="block font-display text-[26px] leading-[1.25] font-medium tracking-[-0.03em] sm:text-[34px] lg:text-[40px]"
                    >
                      {x.name}
                    </motion.span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
