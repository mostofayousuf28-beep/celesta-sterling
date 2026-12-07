import type { ReactNode } from "react";
import Link from "next/link";
import { Lines, MountUp } from "./motion";

export function Liquid() {
  return (
    <div className="liquid" aria-hidden="true">
      <div className="liquid__blob liquid__blob--b" />
      <div className="liquid__blob" />
      <div className="liquid__beam" />
      <div className="liquid__beam2" />
      <div className="liquid__shade" />
      <div className="liquid__grain" />
    </div>
  );
}

/** Sterling's inner-page hero: liquid gradient card, big title bottom-left, line bottom-right. */
export function PageHero({
  title,
  lead,
  crumbs,
  children,
  tall = false,
  size = "lg",
}: {
  title: string[];
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  tall?: boolean;
  size?: "lg" | "md";
}) {
  return (
    <section className="px-2.5 pt-2.5 sm:px-3 sm:pt-3">
      <div
        className={`relative isolate overflow-hidden rounded-[24px] text-white sm:rounded-[28px] ${
          tall ? "min-h-[640px] sm:min-h-[680px]" : "min-h-[480px] sm:min-h-[540px]"
        }`}
      >
        <Liquid />
        <div className="relative mx-auto flex min-h-[inherit] max-w-[1240px] flex-col justify-end px-6 pt-32 pb-10 sm:px-10 sm:pb-12">
          {crumbs && (
            <MountUp delay={0.05} className="mb-6">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-white/65">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                {crumbs.map((c) => (
                  <span key={c.label} className="flex items-center gap-2">
                    <span className="text-white/35">/</span>
                    {c.href ? (
                      <Link href={c.href} className="hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-white/90">{c.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            </MountUp>
          )}
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_320px]">
            <h1
              className={`font-medium tracking-[-0.045em] ${
                size === "md" ? "text-[40px] leading-[1] sm:text-[60px] lg:text-[72px]" : "text-[52px] leading-[0.95] sm:text-[84px] lg:text-[96px]"
              }`}
            >
              <Lines lines={title} onMount delay={0.15} />
            </h1>
            {lead && (
              <MountUp delay={0.55}>
                <p className="max-w-[320px] text-[15.5px] leading-relaxed text-white/80">{lead}</p>
              </MountUp>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
