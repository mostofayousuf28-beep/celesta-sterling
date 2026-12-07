import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseIndustry } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { FadeUp, Item, Lines, MountUp, Stagger, Unveil } from "@/components/motion";
import { ArrowUpRight, Check, Container, DuskBg, Label, Ph, Tag } from "@/components/ui";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { caseMedia, media } from "@/content/media";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return c ? { title: `${c.client} case study`, description: c.summary } : {};
}

function splitTitle(t: string) {
  if (t.includes(":")) {
    const [a, b] = t.split(":");
    return [a + ":", b.trim()];
  }
  return [t];
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const m = caseMedia(c.slug);
  const extras = media.caseExtras[c.slug] ?? [{ brief: `${c.client}: team working session` }, { brief: `${c.client}: product in use` }];
  const meta = [
    { k: "Client", v: c.client },
    { k: "Industry", v: caseIndustry[c.slug] ?? c.sector },
    { k: "Service", v: c.service },
    { k: "Duration", v: c.duration },
  ];

  return (
    <>
      <PageHero size="md" title={splitTitle(c.title)} crumbs={[{ label: "Case Studies", href: "/case-studies" }, { label: c.client }]}>
        <MountUp delay={0.7} className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 lg:grid-cols-4">
          {meta.map((x) => (
            <div key={x.k}>
              <p className="text-[11.5px] tracking-[0.14em] text-white/55 uppercase">{x.k}</p>
              <p className="mt-1.5 text-[15px] text-white">{x.v}</p>
            </div>
          ))}
        </MountUp>
      </PageHero>

      <section className="pt-16 sm:pt-24">
        <Container>
          <Unveil className="rounded-[22px]">
            <Ph label={m.brief} src={m.src} variant={idx + 1} className="aspect-[16/10] sm:aspect-[16/7]" priority />
          </Unveil>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <FadeUp>
                <div className="relative overflow-hidden rounded-[22px] p-7 text-white">
                  <DuskBg scene="canyon" />
                  <p className="relative text-[11.5px] tracking-[0.14em] text-white/55 uppercase">Headline result</p>
                  <p className="relative mt-4 font-display text-[52px] leading-none font-medium tracking-[-0.045em]">{c.headline.value}</p>
                  <p className="relative mt-3 text-[15px] text-white/75">{c.headline.label}</p>
                  <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-6">
                    {c.results.map((r) => (
                      <p key={r} className="flex items-start gap-3 text-[14.5px] leading-snug">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-deep">
                          <Check className="h-3 w-3" />
                        </span>
                        {r}
                      </p>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </aside>

            <div>
              <FadeUp>
                <p className="font-display text-[21px] leading-[1.45] tracking-[-0.015em] text-fg sm:text-[24px]">{c.summary}</p>
              </FadeUp>

              <div className="mt-16">
                <FadeUp>
                  <Label>The challenge</Label>
                  <p className="mt-5 text-[16px] leading-[1.75] text-muted">{c.challenge}</p>
                </FadeUp>
              </div>

              <div className="mt-16">
                <FadeUp>
                  <Label>Our approach</Label>
                </FadeUp>
                <Stagger className="mt-6 border-t border-line" gap={0.08}>
                  {c.approach.map((a, i) => (
                    <Item key={a.title}>
                      <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[40px_190px_1fr] sm:gap-5">
                        <span className="font-display text-[15px] text-brand tnum">{String(i + 1).padStart(2, "0")}</span>
                        <p className="font-display text-[16.5px] tracking-[-0.01em]">{a.title}</p>
                        <p className="text-[15px] leading-relaxed text-muted">{a.body}</p>
                      </div>
                    </Item>
                  ))}
                </Stagger>
              </div>

              <div className="mt-16">
                <FadeUp>
                  <Label>Deliverables</Label>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.deliverables.map((d) => (
                      <Tag key={d}>{d}</Tag>
                    ))}
                  </div>
                </FadeUp>
              </div>

              <div className="mt-14 grid gap-4 sm:grid-cols-2">
                <FadeUp>
                  <Ph label={extras[0].brief} src={extras[0].src} variant={idx + 2} tone="sky" className="aspect-[4/3] rounded-[20px]" />
                </FadeUp>
                <FadeUp delay={0.1}>
                  <Ph label={extras[1].brief} src={extras[1].src} variant={idx + 3} className="aspect-[4/3] rounded-[20px]" />
                </FadeUp>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="px-2.5 sm:px-3">
        <div className="relative overflow-hidden rounded-[24px] bg-surface-3/70 px-6 py-16 text-center sm:rounded-[28px] sm:py-20">
          <svg className="mx-auto h-10 w-10 text-brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 17h4l2-4V7H4v6h3zm9 0h4l2-4V7h-6v6h3z" />
          </svg>
          <p className="mx-auto mt-8 max-w-[760px] font-display text-[26px] leading-[1.25] font-medium tracking-[-0.03em] text-balance sm:text-[34px]">
            <Lines lines={[c.takeaway]} />
          </p>
          <p className="mt-6 text-[14px] text-muted">The takeaway · {c.client}</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <Link href={`/case-studies/${next.slug}`} className="group grid items-center gap-8 md:grid-cols-[1fr_300px]">
            <div>
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Next case study</p>
              <p className="mt-4 font-display text-[28px] leading-[1.12] font-medium tracking-[-0.03em] transition-colors group-hover:text-brand sm:text-[34px]">
                {next.title}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand">
                Read the story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
            <div className="overflow-hidden rounded-[20px]">
              <div className="transition-transform duration-700 group-hover:scale-105">
                <Ph label={caseMedia(next.slug).brief} src={caseMedia(next.slug).src} variant={idx + 2} className="aspect-[4/3]" />
              </div>
            </div>
          </Link>
        </Container>
      </section>

      <CtaSection title={["Want results", "like these?"]} />
    </>
  );
}
