import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { FadeUp, Lines } from "./motion";

/** Closing call-to-action card on the dusk landscape. */
export function CtaSection({
  title = [
    "Your next big move starts",
    <>
      with a <span className="text-glow">conversation.</span>
    </>,
  ],
  body = "Book a free 30-minute call. You'll leave with a clear next step, whether or not we work together.",
}: {
  title?: ReactNode[];
  body?: string;
}) {
  return (
    <section className="px-2.5 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[24px] text-white sm:rounded-[28px]">
        <Image src="/images/hero-dusk.jpg" alt="" fill sizes="100vw" className="object-cover object-[60%_50%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a1c]/80 via-[#1a0a1c]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120613]/60 via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[460px] max-w-[1240px] flex-col justify-center px-6 py-20 sm:min-h-[520px] sm:px-14 sm:py-24">
          <h2 className="max-w-[760px] text-[40px] leading-[1.04] font-medium tracking-[-0.04em] sm:text-[58px] lg:text-[66px]">
            <Lines lines={title} />
          </h2>
          <FadeUp delay={0.2}>
            <p className="mt-7 max-w-[560px] text-[16.5px] leading-relaxed text-white/75 sm:text-[18px]">{body}</p>
          </FadeUp>
          <FadeUp delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.calendly}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 text-[15.5px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5"
            >
              Book a free consultation
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-2xl border border-white/30 px-6 py-4 text-[15.5px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Send a message
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
