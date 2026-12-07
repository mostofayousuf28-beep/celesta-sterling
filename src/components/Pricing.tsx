import Link from "next/link";
import { Icon } from "./Icon";
import { FadeUp, Item, Lines, Stagger } from "./motion";
import { ArrowUpRight, Check, Container, H2, Label } from "./ui";
import { engagementModels } from "@/content/company";
import { site } from "@/lib/site";

const icons = ["calendar", "rocket", "people"];

/** Engagement models (formerly the Pricing page), shown on the home page. */
export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 pt-24 sm:pt-32">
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
                <Item key={m.name} className={f ? "lg:-my-4" : ""}>
                  <div
                    className={`relative flex h-full flex-col overflow-hidden rounded-[24px] p-7 sm:p-8 ${
                      f ? "bg-deep text-white shadow-[0_40px_80px_-40px_rgba(50,12,52,0.7)]" : "border border-line bg-surface"
                    }`}
                  >
                    {f && (
                      <>
                        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(232,140,206,0.4),transparent)]" />
                        <span className="absolute top-7 right-7 rounded-full bg-white/15 px-3 py-1 text-[12px]">Most chosen</span>
                      </>
                    )}
                    <span className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl ${f ? "bg-white/10" : "bg-surface-3 text-fg"}`}>
                      <Icon name={icons[i]} className="h-5 w-5" />
                    </span>
                    <h2 className="relative mt-7 text-[26px] font-medium tracking-[-0.025em]">{m.name}</h2>
                    <p className={`relative mt-2 text-[14.5px] leading-relaxed ${f ? "text-white/70" : "text-muted"}`}>{m.body}</p>
                    <p className="relative mt-7 flex items-baseline gap-2">
                      <span className="font-display text-[48px] leading-none font-medium tracking-[-0.045em]">{m.price}</span>
                      <span className={`text-[14px] ${f ? "text-white/60" : "text-muted"}`}>/ {m.cadence}</span>
                    </p>
                    <div className={`relative my-7 h-px ${f ? "bg-white/12" : "bg-line"}`} />
                    <ul className="relative grid gap-3">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[15px]">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${f ? "text-glow" : "text-brand"}`} />
                          <span className={f ? "text-white/90" : "text-fg"}>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="relative mt-auto pt-10">
                      <a
                        href={i === 0 ? site.calendly : "/contact"}
                        target={i === 0 ? "_blank" : undefined}
                        rel="noreferrer"
                        className={`group flex items-center justify-between rounded-full py-1.5 pr-1.5 pl-6 text-[15px] font-medium transition-colors ${
                          f ? "bg-white text-deep hover:bg-white/90" : "bg-accent text-on-accent hover:bg-accent-hover"
                        }`}
                      >
                        {m.cta}
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${f ? "bg-deep text-white" : "bg-white text-deep"}`}>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                        </span>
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
