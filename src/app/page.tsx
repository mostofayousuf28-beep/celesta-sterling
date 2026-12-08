import Link from "next/link";
import { Liquid } from "@/components/Hero";
import { CaseCard, PostCard, ServiceCard } from "@/components/cards";
import { CountUp } from "@/components/CountUp";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Industries } from "@/components/Industries";
import { PricingSection } from "@/components/Pricing";
import { DrawLine, FadeUp, Item, Lines, MountUp, StackList, Stagger, Unveil } from "@/components/motion";
import { ArrowUpRight, Avatars, Btn, Check, Container, Cross, DuskBg, H2, Label, Ph } from "@/components/ui";
import { LogoImage, LogoMark } from "@/components/Logo";
import { caseStudies } from "@/content/caseStudies";
import { clients, homeFaqs, placeholderQuotes, stats, testimonials } from "@/content/company";
import { media } from "@/content/media";
import { posts } from "@/content/posts";
import { processSteps, services, values } from "@/content/services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Intro />
      <Expertise />
      <Impact />
      <Approach />
      <Process />
      <Industries />
      <Trusted />
      <WhyCelesta />
      <PricingSection />
      <Insights />
      <FaqSection items={homeFaqs} />
      <CtaSection />
    </>
  );
}

/* ───────────────── 1. Hero ───────────────── */
function Hero() {
  const tipsoi = caseStudies[0];
  return (
    <section className="px-2.5 pt-2.5 sm:px-3 sm:pt-3">
      <div className="relative isolate min-h-[640px] overflow-hidden rounded-[24px] text-white sm:min-h-[min(calc(100svh-24px),820px)] sm:rounded-[28px]">
        <Liquid />
        <div className="relative mx-auto flex min-h-[inherit] max-w-[1160px] flex-col justify-end px-6 pt-28 pb-10 sm:px-10 sm:pb-12">
          <MountUp delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[12.5px] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-glow" />
              Strategy &amp; advisory · Dhaka, Bangladesh
            </span>
          </MountUp>
          <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1fr_300px]">
            <div>
              <h1 className="text-[46px] leading-[0.98] font-medium tracking-[-0.045em] sm:text-[64px] lg:text-[76px]">
                <Lines lines={["Direction before", "execution."]} onMount delay={0.15} />
              </h1>
              <MountUp delay={0.5}>
                <p className="mt-6 max-w-[500px] text-[16px] leading-relaxed text-white/80">
                  We help founders, growing businesses and institutions in Bangladesh raise capital, fix how they operate and plan the next stage of growth,
                  with advice that holds up when it meets reality.
                </p>
              </MountUp>
              <MountUp delay={0.65} className="mt-8 flex flex-wrap gap-3">
                <Btn href={site.calendly} variant="white">
                  Book a free consultation
                </Btn>
                <Btn href="#services" variant="glass" arrow={false}>
                  Explore services
                </Btn>
              </MountUp>
            </div>
            <MountUp delay={0.85}>
              <Link
                href={`/case-studies/${tipsoi.slug}`}
                className="group block rounded-[22px] border border-white/20 bg-white/10 p-2.5 backdrop-blur-xl transition-colors hover:bg-white/15"
              >
                <Ph label={media.heroCard.brief} src={media.heroCard.src} variant={2} className="aspect-[16/10] rounded-[16px]" showLabel={false} />
                <div className="flex items-end justify-between gap-4 px-2 pt-4 pb-2">
                  <div>
                    <p className="text-[11.5px] tracking-[0.14em] text-white/60 uppercase">Case study · {tipsoi.client}</p>
                    <p className="mt-1.5 font-display text-[17px] leading-snug">
                      {tipsoi.headline.value} raised through Accelerating Asia
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-deep transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            </MountUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── 2. Ticker ───────────────── */
function Ticker() {
  const items = ["Fundraising support", "Business readiness", "Virtual CFO", "Process design", "Market expansion", "Digital transformation", "AI & data", "Impact assessment"];
  return (
    <div className="marquee overflow-hidden py-6">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {items.map((t) => (
              <span key={t} className="flex items-center gap-6 pr-6 font-display text-[18px] tracking-[-0.02em] text-fg/70 sm:text-[20px]">
                {t}
                <svg className="h-3.5 w-3.5 text-brand" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────── 3. Intro + stats + clients ───────────────── */
function Intro() {
  const notes = ["Startups, SMEs, enterprises and public institutions", "Raised by the founders we've prepared", "Of focused strategy and advisory work"];
  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <FadeUp>
            <Label>About Celesta</Label>
          </FadeUp>
          <div>
            <FadeUp>
              <Avatars sub="Trusted by" caption="40+ businesses" />
            </FadeUp>
            <h2 className="mt-6 text-[26px] leading-[1.2] font-medium tracking-[-0.025em] text-balance sm:text-[34px]">
              <Lines lines={["We bring clarity to complex decisions", "and turn ambitious plans into", "measurable progress."]} />
            </h2>
            <FadeUp delay={0.2}>
              <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed text-muted">
                Celesta Advisory, formerly Ontik Advisory, works with founders and leadership teams from the first investor conversation to the systems that
                run a growing company. Research first, numbers that hold up, and a partner who stays after the deck is done.
              </p>
            </FadeUp>
          </div>
        </div>

        <Stagger className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-10" gap={0.1}>
          {stats.slice(0, 3).map((s, i) => (
            <Item key={s.label}>
              <div className="h-full border-t border-line pt-6">
                <p className="font-display text-[44px] leading-none font-medium tracking-[-0.045em] text-fg sm:text-[52px]">
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-5 text-[15px] font-medium text-fg">{s.label}</p>
                <p className="mt-1 text-[14px] text-muted">{notes[i]}</p>
              </div>
            </Item>
          ))}
        </Stagger>

        <div className="mt-14 grid items-center gap-6 border-t border-line pt-10 md:grid-cols-[220px_1fr]">
          <p className="text-[14px] leading-snug text-muted">Our advisors are trusted by fast-growing companies</p>
          <div className="marquee overflow-hidden">
            <div className="marquee__track" style={{ animationDuration: "30s" }}>
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                  {clients.map((c) => (
                    <span key={c} className="flex items-center gap-2 pr-14 font-display text-[21px] font-medium tracking-[-0.03em] text-fg/45">
                      <span className="inline-block h-4 w-4 rounded-[5px] bg-fg/30" />
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────── 4. Strategic expertise (sticky stack) ───────────────── */
function Expertise() {
  return (
    <section id="services" className="scroll-mt-4 px-2.5 sm:px-3">
      <div className="relative rounded-[24px] bg-deep pt-16 pb-14 sm:rounded-[28px] sm:pt-24 sm:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(153,59,134,0.4),transparent)]" />
        <Container className="relative">
          <div className="mx-auto max-w-[680px] text-center">
            <FadeUp>
              <Label light>Our expertise</Label>
            </FadeUp>
            <H2 light className="mt-5">
              <Lines lines={["Advisory for every", "stage of growth"]} />
            </H2>
            <FadeUp delay={0.2}>
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-white/70">
                Four practices, one way of working: understand the business deeply, then build what moves it forward.
              </p>
            </FadeUp>
          </div>
          <div className="mx-auto mt-12 max-w-[1000px]">
            <StackList items={services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)} />
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ───────────────── 5. Impact (case studies) ───────────────── */
function Impact() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-[640px] text-center">
          <FadeUp>
            <Label>Case studies</Label>
          </FadeUp>
          <H2 className="mt-5">
            <Lines lines={["Where strategy creates", "real business impact"]} />
          </H2>
        </div>
        <Stagger className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3" gap={0.12}>
          {caseStudies.map((c, i) => (
            <Item key={c.slug}>
              <CaseCard c={c} i={i} />
            </Item>
          ))}
        </Stagger>
        <FadeUp className="mt-12 flex justify-center">
          <Btn href="/case-studies">View all case studies</Btn>
        </FadeUp>
      </Container>
    </section>
  );
}

/* ───────────────── 6. A considered approach ───────────────── */
function Approach() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Unveil className="rounded-[22px]">
            <Ph label={media.approach.brief} src={media.approach.src} variant={0} className="aspect-[4/5] sm:aspect-[5/5.4]" />
          </Unveil>
          <div>
            <FadeUp>
              <Label>Our approach</Label>
            </FadeUp>
            <H2 className="mt-5">
              <Lines lines={["A considered", "approach to every", "business challenge."]} />
            </H2>
            <FadeUp delay={0.15}>
              <p className="mt-5 max-w-[480px] text-[16px] leading-relaxed text-muted">
                No borrowed templates. We start from your market, your numbers and your team, then shape advice you can actually act on.
              </p>
            </FadeUp>
            <Stagger className="mt-8 border-t border-line" gap={0.08}>
              {values.map((v) => (
                <Item key={v.title}>
                  <div className="flex items-start gap-4 border-b border-line py-4">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-brand">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-[15px] leading-snug text-muted">
                      <span className="font-medium text-fg">{v.title}.</span> {v.body}
                    </p>
                  </div>
                </Item>
              ))}
            </Stagger>
            <FadeUp className="mt-8">
              <Btn href={site.calendly}>Book a consultation</Btn>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────── 7. Process ───────────────── */
function Process() {
  const icons = ["calendar", "spark", "chart", "rocket"];
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="mx-auto max-w-[620px] text-center">
          <FadeUp>
            <Label>How we work</Label>
          </FadeUp>
          <H2 className="mt-5">
            <Lines lines={["A clear process and a", "more confident next step."]} />
          </H2>
        </div>
        <div className="relative mt-16">
          <DrawLine className="absolute top-[22px] right-[12%] left-[12%] hidden md:block" />
          <Stagger className="relative grid gap-10 md:grid-cols-4 md:gap-6" gap={0.15}>
            {processSteps.map((s, i) => (
              <Item key={s.n}>
                <div className="text-center md:px-2">
                  <span className="relative mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-fg shadow-[0_0_0_8px_var(--bg)]">
                    <Icon name={icons[i]} className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-5 text-[12px] tracking-[0.14em] text-brand uppercase">Step {s.n}</p>
                  <h3 className="mt-2 text-[19px] font-medium tracking-[-0.015em]">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[260px] text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────── 9. Client words & results (vertical wall) ───────────────── */
type WallItem =
  | { kind: "quote"; quote: string; name: string; role: string }
  | { kind: "result"; client: string; metric: string; label: string; href: string; scene: "canyon" | "hills" | "dune" };

function Trusted() {
  const [t1, t2] = testimonials;
  const [tipsoi, fitmate, lazychat] = caseStudies;
  const q = placeholderQuotes;
  const real = (t: (typeof testimonials)[number]): WallItem => ({ kind: "quote", quote: t.quote, name: t.name, role: `${t.role}, ${t.company}` });
  const res = (c: (typeof caseStudies)[number], scene: "canyon" | "hills" | "dune"): WallItem => ({
    kind: "result",
    client: c.client,
    metric: c.headline.value,
    label: c.headline.label,
    href: `/case-studies/${c.slug}`,
    scene,
  });
  const cols: WallItem[][] = [
    [res(tipsoi, "canyon"), { kind: "quote", ...q[0] }, real(t2), { kind: "quote", ...q[3] }],
    [{ kind: "quote", ...q[1] }, res(fitmate, "hills"), { kind: "quote", ...q[4] }],
    [real(t1), res(lazychat, "dune"), { kind: "quote", ...q[2] }, { kind: "quote", ...q[5] }],
  ];
  const all = [...cols[0], ...cols[1], ...cols[2]];

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <FadeUp>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.16em] text-fg uppercase">
                <LogoMark className="h-3 w-3" /> Client words &amp; results
              </span>
            </FadeUp>
            <H2 className="mt-6">
              <Lines
                lines={[
                  <>
                    Founders who never <span className="text-brand">looked back.</span>
                  </>,
                ]}
              />
            </H2>
          </div>
          <FadeUp delay={0.1}>
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface/70 px-5 py-3.5">
              <span className="font-display text-[34px] leading-none font-medium tracking-[-0.03em]">4.9</span>
              <span className="leading-tight">
                <Stars />
                <span className="mt-1 block text-[13.5px] text-muted">Rated on Google</span>
              </span>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.15} className="mt-12">
          {/* desktop: three columns drifting in opposite directions */}
          <div className="hidden h-[680px] grid-cols-3 gap-5 md:grid">
            {cols.map((col, ci) => (
              <WallColumn key={ci} items={col} down={ci === 1} dur={[46, 52, 40][ci]} />
            ))}
          </div>
          {/* mobile: one column with everything */}
          <div className="h-[620px] md:hidden">
            <WallColumn items={all} dur={90} />
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}

function WallColumn({ items, down = false, dur }: { items: WallItem[]; down?: boolean; dur: number }) {
  return (
    <div className="vwall h-full overflow-hidden">
      <div className={`vwall__track ${down ? "vwall__track--down" : ""}`} style={{ ["--dur" as string]: `${dur}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex flex-col gap-5 pb-5" aria-hidden={k === 1}>
            {items.map((it, i) => (
              <WallCard key={i} it={it} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function WallCard({ it }: { it: WallItem }) {
  if (it.kind === "quote") {
    return (
      <figure className="rounded-[22px] border border-line bg-surface p-6 sm:p-7">
        <blockquote className="font-display text-[18px] leading-[1.45] tracking-[-0.01em] text-fg">“{it.quote}”</blockquote>
        <figcaption className="mt-6 text-[14px] leading-snug">
          <span className="block font-medium text-fg">{it.name}</span>
          <span className="text-muted">{it.role}</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <Link href={it.href} className="group relative block overflow-hidden rounded-[22px] p-6 text-white sm:p-7">
      <DuskBg scene={it.scene} shade={0.5} />
      <p className="relative text-[14px] text-white/70">{it.client}</p>
      <p className="relative mt-4 font-display text-[46px] leading-none font-medium tracking-[-0.045em]">{it.metric}</p>
      <p className="relative mt-3 text-[15px] text-white/80">{it.label}</p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium">
        Read the story
        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-brand">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" />
        </svg>
      ))}
    </span>
  );
}

/* ───────────────── 10. Why Celesta ───────────────── */
function WhyCelesta() {
  const them = [
    "Generic frameworks reused everywhere",
    "A report handed over, then gone",
    "Advice without the numbers behind it",
    "Senior people sell, juniors deliver",
    "Billed by the hour",
  ];
  const us = [
    "Research-led, built for your context",
    "We stay through execution",
    "Scenario models behind every call",
    "Senior advisors on every engagement",
    "Scoped and priced by outcome",
  ];
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-[720px] text-center">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.16em] text-fg uppercase">
              <LogoMark className="h-3 w-3" /> The difference
            </span>
          </FadeUp>
          <h2 className="mt-6 text-[30px] leading-[1.12] font-medium tracking-[-0.03em] text-balance sm:text-[44px]">
            <Lines
              lines={[
                "Typical consulting falls short.",
                <span key="b" className="text-muted">
                  Here&apos;s why businesses choose <span className="text-brand">Celesta.</span>
                </span>,
              ]}
            />
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-[980px] gap-4 md:grid-cols-2">
          <FadeUp>
            <div className="h-full rounded-[22px] border border-line bg-surface/60 p-7 sm:p-9">
              <p className="font-display text-[19px] tracking-[-0.015em] text-muted">Typical consultancy</p>
              <ul className="mt-7 grid gap-4">
                {them.map((t) => (
                  <li key={t} className="flex items-center gap-3.5 text-[15.5px] text-muted">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line">
                      <Cross className="h-2.5 w-2.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
          <FadeUp delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-[22px] p-7 text-white shadow-[0_40px_80px_-40px_rgba(50,12,52,0.6)] sm:p-9">
              <DuskBg scene="dune" shade={0.45} />
              <div className="relative">
                <LogoImage className="h-[22px] w-auto" />
              </div>
              <ul className="relative mt-7 grid gap-4">
                {us.map((t) => (
                  <li key={t} className="flex items-center gap-3.5 text-[15.5px]">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#241025]">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────── 11. Insights ───────────────── */
function Insights() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="pt-16 sm:pt-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <FadeUp>
              <Label>Insights</Label>
            </FadeUp>
            <H2 className="mt-5">
              <Lines lines={["Latest thinking on", "growth & capital"]} />
            </H2>
          </div>
          <FadeUp>
            <Btn href="/insights" variant="outline">
              View all
            </Btn>
          </FadeUp>
        </div>
        <Stagger className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3" gap={0.12}>
          {latest.map((p, i) => (
            <Item key={p.slug}>
              <PostCard p={p} i={i} />
            </Item>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
