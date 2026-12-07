import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { DrawLine, FadeUp, Item, Lines, MountUp, Stagger, Unveil } from "@/components/motion";
import { ArrowUpRight, Btn, Check, Container, H2, Label, Ph } from "@/components/ui";
import { caseStudies } from "@/content/caseStudies";
import { serviceMedia } from "@/content/media";
import { getService, processSteps, services } from "@/content/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? { title: s.name, description: s.short } : {};
}

function split(name: string) {
  const w = name.split(" ");
  if (w.length <= 2) return [name];
  const mid = Math.ceil(w.length / 2);
  return [w.slice(0, mid).join(" "), w.slice(mid).join(" ")];
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  const m = serviceMedia(s.slug);
  const showCases = idx < 2;

  return (
    <>
      <PageHero title={split(s.name)} lead={s.heroLead} crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}>
        <MountUp delay={0.75} className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <Icon name={s.icon} className="h-[18px] w-[18px]" />
          </span>
          <p className="mr-auto text-[14px] text-white/75">
            <span className="text-white">Built for:</span> {s.audience}
          </p>
          <Btn href={site.calendly} variant="white">
            Book a free call
          </Btn>
        </MountUp>
      </PageHero>

      {/* Overview */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <Unveil className="rounded-[22px]">
                <Ph label={m.brief} src={m.src} variant={idx} className="aspect-[4/5]" />
              </Unveil>
            </div>
            <div className="lg:pt-6">
              <FadeUp>
                <Label>Overview</Label>
              </FadeUp>
              <FadeUp delay={0.05}>
                <h2 className="mt-5 text-[34px] leading-[1.06] font-medium tracking-[-0.035em] text-balance sm:text-[48px]">
                  {s.heroTitle} <span className="text-brand">{s.heroAccent}</span>
                </h2>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p className="mt-6 text-[16.5px] leading-relaxed text-muted">{s.short}</p>
              </FadeUp>

              <p className="mt-12 text-[13px] tracking-[0.12em] text-muted uppercase">{s.problemsTitle}</p>
              <Stagger className="mt-4 grid gap-3" gap={0.08}>
                {s.problems.map((p, i) => (
                  <Item key={p.title}>
                    <div className="flex gap-5 rounded-2xl border border-line bg-surface p-5">
                      <span className="font-display text-[15px] text-brand tnum">0{i + 1}</span>
                      <div>
                        <p className="font-display text-[18px] tracking-[-0.015em]">{p.title}</p>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                      </div>
                    </div>
                  </Item>
                ))}
              </Stagger>

              <p className="mt-12 text-[13px] tracking-[0.12em] text-muted uppercase">What you walk away with</p>
              <Stagger className="mt-4 grid gap-3 sm:grid-cols-2" gap={0.06}>
                {s.outcomes.map((o) => (
                  <Item key={o}>
                    <div className="flex items-center gap-3 rounded-2xl bg-surface-3/70 px-4 py-3.5 text-[15px]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {o}
                    </div>
                  </Item>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </section>

      {/* Offerings */}
      <section className="px-2.5 sm:px-3">
        <div className="relative overflow-hidden rounded-[24px] bg-[#12245a] py-20 text-white sm:rounded-[28px] sm:py-28 dark:bg-[#0a1638]">
          <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(29,91,255,0.45),transparent)]" />
          <Container className="relative">
            <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-end">
              <div>
                <FadeUp>
                  <Label light>What&apos;s included</Label>
                </FadeUp>
                <H2 light className="mt-5">
                  <Lines lines={["Four ways we", "move you forward"]} />
                </H2>
              </div>
              <FadeUp delay={0.1}>
                <p className="text-[15.5px] leading-relaxed text-white/70">
                  Take one, combine several or start with a free call and we&apos;ll scope exactly what you need.
                </p>
              </FadeUp>
            </div>
            <Stagger className="mt-14 grid gap-4 md:grid-cols-2" gap={0.1}>
              {s.offerings.map((o, i) => (
                <Item key={o.title}>
                  <div className="group h-full rounded-[22px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.1] sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[14px] text-cyan-300 tnum">0{i + 1}</span>
                      <span className="h-px flex-1 mx-4 bg-white/10" />
                      <span className="text-[12px] tracking-[0.12em] text-white/50 uppercase">{o.points.length} parts</span>
                    </div>
                    <h3 className="mt-6 text-[26px] leading-[1.1] font-medium tracking-[-0.025em]">{o.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{o.body}</p>
                    <ul className="mt-6 grid gap-2.5">
                      {o.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[14.5px] text-white/90">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#12245a]">
                            <Check className="h-3 w-3" />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Item>
              ))}
            </Stagger>
          </Container>
        </div>
      </section>

      {/* Deliverables + process */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <FadeUp>
                <Label>Deliverables</Label>
              </FadeUp>
              <H2 className="mt-5">
                <Lines lines={["What lands", "on your desk"]} />
              </H2>
              <div className="mt-10">
                {s.deliverables.map((d, i) => (
                  <FadeUp key={d} delay={i * 0.05}>
                    <div className="flex items-center gap-5 py-4">
                      <span className="font-display text-[14px] text-muted tnum">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[20px] tracking-[-0.02em] sm:text-[22px]">{d}</span>
                    </div>
                    <DrawLine />
                  </FadeUp>
                ))}
              </div>
            </div>
            <div>
              <FadeUp>
                <Label>How it works</Label>
              </FadeUp>
              <H2 className="mt-5">
                <Lines lines={["From first call", "to real progress"]} />
              </H2>
              <div className="relative mt-10">
                <span className="absolute top-2 bottom-2 left-[19px] w-px bg-line" />
                <Stagger className="grid gap-7" gap={0.12}>
                  {processSteps.map((p) => (
                    <Item key={p.n}>
                      <div className="relative flex gap-5">
                        <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-display text-[13px] text-fg tnum">
                          {p.n}
                        </span>
                        <div className="pt-1.5">
                          <p className="font-display text-[19px] tracking-[-0.015em]">{p.title}</p>
                          <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                        </div>
                      </div>
                    </Item>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {showCases && (
        <section className="pb-8">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <FadeUp>
                  <Label>Proof</Label>
                </FadeUp>
                <H2 className="mt-5">
                  <Lines lines={["Results from", "recent engagements"]} />
                </H2>
              </div>
              <FadeUp>
                <Btn href="/case-studies" variant="outline">
                  All case studies
                </Btn>
              </FadeUp>
            </div>
            <Stagger className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3" gap={0.1}>
              {caseStudies.map((c, i) => (
                <Item key={c.slug}>
                  <CaseCard c={c} i={i} />
                </Item>
              ))}
            </Stagger>
          </Container>
        </section>
      )}

      <FaqSection items={s.faqs} title={["Questions,", "answered"]} />

      {/* Other services */}
      <section className="pb-24">
        <Container>
          <FadeUp>
            <Label>Explore other services</Label>
          </FadeUp>
          <Stagger className="mt-6 grid gap-3 md:grid-cols-3" gap={0.08}>
            {others.map((o) => (
              <Item key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex h-full flex-col rounded-[22px] border border-line bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brand/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-3 text-fg">
                      <Icon name={o.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:rotate-45 group-hover:text-brand" />
                  </div>
                  <p className="mt-6 font-display text-[21px] leading-tight tracking-[-0.02em]">{o.name}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{o.short}</p>
                </Link>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <CtaSection title={["Ready when", "you are"]} />
    </>
  );
}
