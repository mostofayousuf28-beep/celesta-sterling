"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { nav, site } from "@/lib/site";
import { ArrowUpRight } from "./ui";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex items-center justify-between gap-4 rounded-[18px] text-white transition-all duration-500 ${
          scrolled
            ? "max-w-[1120px] bg-deep/85 px-3 py-2 shadow-[0_18px_50px_-20px_rgba(30,8,32,0.6)] backdrop-blur-xl sm:px-4"
            : "max-w-[1400px] bg-transparent px-3 py-2.5 sm:px-6"
        }`}
      >
        <Logo />

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md lg:flex"
        >
          {nav.map((l) => {
            const base = l.href.replace("/#", "/");
            const active = pathname === base || pathname.startsWith(base + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-4 py-1.5 text-[13.5px] transition-colors ${
                  active ? "text-deep" : "text-white/85 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="h-9 w-9 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20" />
          <Link
            href="/contact"
            className="hidden rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13.5px] backdrop-blur-md transition-colors hover:bg-white hover:text-deep sm:inline-flex"
          >
            Get in touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-[1120px] overflow-hidden rounded-[22px] bg-deep p-3 text-white shadow-2xl lg:hidden"
          >
            {[...nav, { label: "Contact", href: "/contact" }].map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                <Link href={l.href} className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[19px] font-display tracking-[-0.02em] hover:bg-white/10">
                  {l.label}
                  <ArrowUpRight className="h-4 w-4 text-white/50" />
                </Link>
              </motion.div>
            ))}
            <a href={site.calendly} target="_blank" rel="noreferrer" className="mt-2 flex justify-center rounded-xl bg-white py-3.5 text-[15px] font-medium text-deep">
              Book a free consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
