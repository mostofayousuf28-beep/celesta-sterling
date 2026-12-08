import type { Metadata } from "next";
import { CaseCard } from "@/components/cards";
import { CountUp } from "@/components/CountUp";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { FadeUp, Item, Stagger } from "@/components/motion";
import { Container } from "@/components/ui";
import { caseStudies } from "@/content/caseStudies";
import { stats } from "@/content/company";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "How founders and businesses worked with Celesta Advisory to raise capital, rebuild their story and grow.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        title={["Success", "stories"]}
        lead="Business transformations driven by practical strategy, honest numbers and close collaboration."
        crumbs={[{ label: "Case Studies" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="sr-only">All case studies</h2>
          <Stagger className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3" gap={0.12}>
            {caseStudies.map((c, i) => (
              <Item key={c.slug}>
                <CaseCard c={c} i={i} />
              </Item>
            ))}
            <Item>
              <div className="flex h-full min-h-[320px] flex-col justify-between rounded-[20px] border border-dashed border-line p-7">
                <p className="text-[12px] tracking-[0.14em] text-muted uppercase">More coming soon</p>
                <div>
                  <p className="font-display text-[22px] leading-[1.2] tracking-[-0.02em]">Your story could be next.</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">Several engagements are under NDA. Ask us on a call and we&apos;ll walk you through relevant work.</p>
                </div>
              </div>
            </Item>
          </Stagger>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <FadeUp>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="border-t border-line pt-6">
                  <p className="font-display text-[40px] leading-none font-medium tracking-[-0.045em]">
                    <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
                  </p>
                  <p className="mt-5 text-[15px] font-medium">{s.label}</p>
                  <p className="mt-1 text-[13.5px] text-muted">{s.note}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
