"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Btn, H2, Label } from "./ui";
import { FadeUp, Item, Stagger } from "./motion";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <Stagger className="border-t border-line" gap={0.06}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <Item key={f.q}>
            <div className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className={`font-display text-[16px] tracking-[-0.01em] transition-colors sm:text-[17px] ${isOpen ? "text-brand" : "text-fg group-hover:text-brand"}`}>{f.q}</span>
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[560px] pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Item>
        );
      })}
    </Stagger>
  );
}

/** Sterling FAQ block: heading + consultant card on the left, accordion on the right. */
export function FaqSection({ items, title = ["Your commonly", "asked questions"] }: { items: { q: string; a: string }[]; title?: string[] }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between gap-10">
          <FadeUp>
            <Label>FAQs</Label>
            <H2 className="mt-5">
              {title[0]}
              <br />
              {title[1]}
            </H2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="flex flex-col items-start gap-4">
              <div className="text-[14px] leading-snug">
                <p className="text-fg">Need guidance?</p>
                <p className="text-muted">Book a free 30-minute consultation.</p>
              </div>
              <Btn href={site.calendly}>Book a call</Btn>
            </div>
          </FadeUp>
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}
