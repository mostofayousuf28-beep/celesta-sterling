import type { Metadata } from "next";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, Lines, Stagger, Unveil } from "@/components/motion";
import { Avatars, Btn, Container, H2, Label, Ph } from "@/components/ui";
import { advisors, clients, homeFaqs, team } from "@/content/company";
import { media } from "@/content/media";
import { values } from "@/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Celesta Advisory (formerly Ontik Advisory) is a Dhaka-based strategy and advisory firm. Meet the team and the principles behind the work.",
};

const valueIcons = ["spark", "people", "chart", "store"];

const advantages = [
  { t: "Tailored, not templated", b: "No two businesses are the same. Every plan starts from your market, model and stage.", icon: "gem" },
  { t: "Local depth, global standard", b: "We know Bangladesh's market and prepare you for investors in Singapore, the US and beyond.", icon: "landmark" },
  { t: "Practical execution", b: "Recommendations your team can act on Monday morning, and help doing it.", icon: "rocket" },
  { t: "Long-term partnership", b: "Many clients stay on through the next round, the next market and the next hire.", icon: "people" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={["About", "Celesta"]}
        lead="Trusted advisors helping ambitious businesses in Bangladesh decide well, raise well and grow well."
        crumbs={[{ label: "About" }]}
      />

      {/* Intro */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
            <FadeUp>
              <Label>About Celesta</Label>
            </FadeUp>
            <div>
              <FadeUp>
                <Avatars sub="Trusted by" caption="40+ businesses" />
              </FadeUp>
              <h2 className="mt-6 text-[26px] leading-[1.2] font-medium tracking-[-0.025em] sm:text-[34px]">
                <Lines lines={["We started as Ontik Advisory with", "one belief: direction should come", "before execution."]} />
              </h2>
              <FadeUp delay={0.2}>
                <p className="mt-6 max-w-[640px] text-[16px] leading-relaxed text-muted">
                  Too many good businesses in Bangladesh stall because nobody stopped to get the strategy, the numbers or the story right. Celesta exists to
                  fix that, with research-led advice for startups, SMEs, enterprises and public institutions, and the persistence to see it through.
                </p>
              </FadeUp>
            </div>
          </div>

          <Stagger className="mt-14 grid gap-10 md:grid-cols-3" gap={0.1}>
            <Item>
              <Feature icon="flow" title="Clear direction" body="We cut through uncertainty to find what matters most and a focused path forward for your team." />
            </Item>
            <Item>
              <Feature icon="spark" title="Practical insight" body="Commercial perspective and hands-on support to solve challenges and unlock new opportunities." />
            </Item>
            <Item>
              <Feature icon="chart" title="Lasting impact" body="Work designed to strengthen performance today while building foundations for sustainable growth." />
            </Item>
          </Stagger>

          <div className="marquee mt-16 overflow-hidden">
            <div className="marquee__track">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                  {clients.map((c) => (
                    <span key={c} className="flex items-center gap-2 pr-16 font-display text-[22px] font-medium tracking-[-0.03em] text-fg/40">
                      <span className="inline-block h-4 w-4 rounded-full border-[3px] border-current" />
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="px-2.5 sm:px-3">
        <div className="relative overflow-hidden rounded-[24px] bg-deep py-16 text-white sm:rounded-[28px] sm:py-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(153,59,134,0.4),transparent)]" />
          <Container className="relative">
            <div className="mx-auto max-w-[600px] text-center">
              <FadeUp>
                <Label light>Our values</Label>
              </FadeUp>
              <H2 light className="mt-5">
                <Lines lines={["The principles that", "guide our work"]} />
              </H2>
              <FadeUp delay={0.15}>
                <p className="mx-auto mt-5 max-w-[480px] text-[15.5px] leading-relaxed text-white/70">
                  Transparency, accountability and practical thinking, so the businesses we work with can make confident decisions.
                </p>
              </FadeUp>
            </div>
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_0.8fr_1fr]">
              <div className="grid gap-10">
                {values.slice(0, 2).map((v, i) => (
                  <FadeUp key={v.title} delay={i * 0.1}>
                    <Value icon={valueIcons[i]} title={v.title} body={v.body} />
                  </FadeUp>
                ))}
              </div>
              <Unveil className="rounded-[22px]">
                <Ph label={media.aboutValues.brief} src={media.aboutValues.src} variant={2} className="aspect-[4/5] w-full" />
              </Unveil>
              <div className="grid gap-10">
                {values.slice(2).map((v, i) => (
                  <FadeUp key={v.title} delay={0.15 + i * 0.1}>
                    <Value icon={valueIcons[i + 2]} title={v.title} body={v.body} />
                  </FadeUp>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-[600px] text-center">
            <FadeUp>
              <Label>Our team</Label>
            </FadeUp>
            <H2 className="mt-5">
              <Lines lines={["Meet the team", "driving your growth"]} />
            </H2>
          </div>
          <Stagger className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-5" gap={0.08}>
            {team.map((p, i) => (
              <Item key={p.name}>
                <div className="group">
                  <div className="overflow-hidden rounded-[20px]">
                    <div className="transition-transform duration-700 group-hover:scale-[1.04]">
                      <Ph label={`Portrait: ${p.name}`} src={media.team[p.name]?.src} tone={i % 2 ? "sky" : "blue"} variant={i} className="aspect-[4/5]" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-[17px] tracking-[-0.01em]">{p.name}</p>
                      <p className="mt-0.5 text-[13.5px] text-muted">{p.role}</p>
                    </div>
                    <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-3 text-[12px] font-semibold text-fg transition-colors hover:bg-accent hover:text-on-accent">
                      in
                    </a>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
          <FadeUp className="mt-14">
            <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <p className="shrink-0 text-[12px] tracking-[0.14em] text-muted uppercase sm:w-[180px]">Advisory network</p>
              <div className="flex flex-wrap gap-2">
                {advisors.map((a) => (
                  <span key={a} className="rounded-full bg-surface-3/70 px-3.5 py-1.5 text-[14px] text-fg">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Advantage */}
      <section className="px-2.5 sm:px-3">
        <div className="py-8 sm:py-12">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <FadeUp>
                    <Label>Our advantage</Label>
                  </FadeUp>
                  <H2 className="mt-5">
                    <Lines lines={["The advantage", "of working", "with Celesta"]} />
                  </H2>
                  <FadeUp delay={0.15}>
                    <p className="mt-5 max-w-[380px] text-[15.5px] leading-relaxed text-muted">
                      Strategic thinking, commercial expertise and practical execution, combined for ambitious businesses.
                    </p>
                  </FadeUp>
                </div>
                <FadeUp>
                  <Btn href={site.calendly}>Book a consultation</Btn>
                </FadeUp>
              </div>
              <Stagger className="grid gap-x-10 gap-y-10 sm:grid-cols-2" gap={0.1}>
                {advantages.map((a) => (
                  <Item key={a.t}>
                    <div className="h-full border-t border-line pt-6">
                      <span className="inline-flex text-brand">
                        <Icon name={a.icon} className="h-5 w-5" />
                      </span>
                      <p className="mt-4 font-display text-[19px] leading-tight tracking-[-0.015em]">{a.t}</p>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{a.b}</p>
                    </div>
                  </Item>
                ))}
              </Stagger>
            </div>
          </Container>
        </div>
      </section>

      <FaqSection items={homeFaqs} />
      <CtaSection />
    </>
  );
}

function Feature({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="h-full border-t border-line pt-6">
      <span className="inline-flex text-brand">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-[19px] tracking-[-0.015em]">{title}</p>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
    </div>
  );
}

function Value({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="h-full border-t border-white/15 pt-6">
      <span className="inline-flex text-glow">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-[19px] tracking-[-0.015em]">{title}</p>
      <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{body}</p>
    </div>
  );
}
