import type { Metadata } from "next";
import { ToolCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { FadeUp, Item, Lines, Stagger } from "@/components/motion";
import { Container, H2, Label } from "@/components/ui";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Free Business Tools",
  description: "Six free calculators for founders: idea generator, balance sheet, cash flow, valuation, resource planning and P&L.",
};

const steps = [
  { n: "01", t: "Pick a tool", b: "Start with the question on your mind: runway, valuation, hiring or a fresh idea." },
  { n: "02", t: "Enter your numbers", b: "Everything runs in your browser. Nothing is sent to us or stored." },
  { n: "03", t: "Bring it to a call", b: "Share the results on a free consultation and we'll pressure-test them with you." },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        title={["Free business", "tools"]}
        lead="Six calculators founders actually use. No sign-up, no data stored, results in seconds."
        crumbs={[{ label: "Tools" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="sr-only">All free tools</h2>
          <Stagger className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {tools.map((t, i) => (
              <Item key={t.slug} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
                <ToolCard t={t} i={i} big={i === 0} />
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <FadeUp>
                <Label>How it works</Label>
              </FadeUp>
              <H2 className="mt-5">
                <Lines lines={["Numbers first,", "then a", "conversation."]} />
              </H2>
            </div>
            <Stagger className="border-t border-line" gap={0.1}>
              {steps.map((s) => (
                <Item key={s.n}>
                  <div className="flex gap-6 border-b border-line py-6">
                    <span className="font-display text-[24px] leading-none font-medium tracking-[-0.03em] text-brand tnum">{s.n}</span>
                    <div>
                      <p className="font-display text-[18px] tracking-[-0.015em]">{s.t}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.b}</p>
                    </div>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <CtaSection title={["Turn the numbers", "into a plan"]} />
    </>
  );
}
