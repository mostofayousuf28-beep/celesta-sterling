import Link from "next/link";
import { FadeUp, Item, Lines, Stagger } from "./motion";
import { ArrowUpRight, Check, Container, DuskBg, H2, Label } from "./ui";
import { engagementModels } from "@/content/company";
import { site } from "@/lib/site";

/** Engagement models (formerly the Pricing page), shown on the home page. */
export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-[640px] text-center">
          <FadeUp>
            <Label>Ways to work together</Label>
          </FadeUp>
          <H2 className="mt-5">
            <Lines lines={["Simple, flexible", "engagements"]} />
          </H2>
          <FadeUp delay={0.15}>
            <p className="mx-auto mt-5 max-w-[480px] text-[16px] leading-relaxed text-muted">
              Advisory support shaped around your priorities, challenges and stage of growth.
            </p>
          </FadeUp>
        </div>
        <div className="mt-14">
          <Stagger className="grid items-stretch gap-4 lg:grid-cols-3" gap={0.12}>
            {engagementModels.map((m, i) => {
              const f = !!m.featured;
              return (
                <Item key={m.name}>
                  <div
                    className={`relative flex h-full flex-col overflow-hidden rounded-[22px] p-7 sm:p-8 ${
                      f ? "text-white shadow-[0_40px_80px_-40px_rgba(50,12,52,0.7)]" : "border border-line bg-surface"
                    }`}
                  >
                    {f && <DuskBg scene="canyon" />}
                    <div className="relative flex items-center justify-between gap-3">
                      <h3 className="min-w-0 text-[18px] font-medium tracking-[-0.015em] whitespace-nowrap">{m.name}</h3>
                      {f && <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] whitespace-nowrap backdrop-blur-sm">Most common</span>}
                    </div>
                    <p className="relative mt-6 font-display text-[44px] leading-none font-medium tracking-[-0.045em]">{m.price}</p>
                    <p className={`relative mt-2 text-[14.5px] ${f ? "text-white/60" : "text-muted"}`}>{m.cadence}</p>
                    <p className={`relative mt-6 text-[15px] leading-relaxed ${f ? "text-white/75" : "text-muted"}`}>{m.body}</p>
                    <ul className="relative mt-6 grid gap-3">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[15px]">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${f ? "text-glow" : "text-brand"}`} />
                          <span className={f ? "text-white/90" : "text-fg"}>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="relative mt-auto pt-9">
                      <a
                        href={i === 0 ? site.calendly : "/contact"}
                        target={i === 0 ? "_blank" : undefined}
                        rel="noreferrer"
                        className={`flex items-center justify-center rounded-xl py-3.5 text-[15px] font-medium transition-colors ${
                          f ? "bg-white text-[#241025] hover:bg-white/90" : "border border-line bg-surface-2 text-fg hover:border-brand/40 hover:text-brand"
                        }`}
                      >
                        {m.cta}
                      </a>
                    </div>
                  </div>
                </Item>
              );
            })}
          </Stagger>

          <FadeUp className="mt-14">
            <div className="flex flex-wrap items-center gap-6">
              <p className="max-w-[280px] text-[14.5px] leading-relaxed text-muted">
                Public-sector programmes and multi-country studies are quoted on a custom proposal.
              </p>
              <span className="hidden h-px flex-1 bg-line md:block" />
              <Link href="/contact" className="inline-flex items-center gap-2 text-[15px] font-medium text-fg hover:text-brand">
                Request a proposal <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
