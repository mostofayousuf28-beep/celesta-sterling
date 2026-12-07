import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, Stagger } from "@/components/motion";
import { ArrowUpRight, Container, Label } from "@/components/ui";
import { homeFaqs } from "@/content/company";
import { services } from "@/content/services";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategy, fundraising, operations and transformation advisory for startups, SMEs, enterprises and public institutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={["Advisory for", "every stage"]}
        lead="Four practices built around where your organisation is today, from first raise to national-scale programmes."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="mb-10 flex flex-wrap gap-2">
            {services.map((s, i) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13.5px] text-fg transition-colors hover:border-brand/40"
              >
                <span className="font-display text-[12px] text-muted tnum">0{i + 1}</span>
                {s.name}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            {services.map((s, i) => (
              <FadeUp key={s.slug} y={40}>
                <div id={s.slug} className="scroll-mt-28">
                  <ServiceCard s={s} i={i} />
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <FadeUp>
            <div className="grid items-center gap-8 rounded-[24px] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <Label>Not sure where to start?</Label>
                <h2 className="mt-4 text-[30px] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[38px]">Run the numbers first, with our free business tools.</h2>
                <p className="mt-4 max-w-[440px] text-[15.5px] leading-relaxed text-muted">
                  Six calculators that run in your browser. No sign-up, nothing stored. Bring the results to your first call.
                </p>
              </div>
              <Stagger className="grid gap-2.5 sm:grid-cols-2" gap={0.05}>
                {tools.map((t) => (
                  <Item key={t.slug}>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3.5 transition-colors hover:border-brand/40"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface-3 text-fg">
                        <Icon name={t.icon} className="h-4 w-4" />
                      </span>
                      <span className="flex-1 text-[14.5px] text-fg">{t.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                    </Link>
                  </Item>
                ))}
              </Stagger>
            </div>
          </FadeUp>
        </Container>
      </section>

      <FaqSection items={homeFaqs.slice(0, 5)} />
      <CtaSection />
    </>
  );
}
