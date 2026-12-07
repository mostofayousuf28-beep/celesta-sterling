import Link from "next/link";
import { Liquid } from "@/components/Hero";
import { CaseCard, PostCard, ServiceCard } from "@/components/cards";
import { CountUp } from "@/components/CountUp";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Industries } from "@/components/Industries";
import { Carousel } from "@/components/Carousel";
import { PricingSection } from "@/components/Pricing";
import { DrawLine, FadeUp, Item, Lines, MountUp, StackList, Stagger, Unveil } from "@/components/motion";
import { ArrowUpRight, Avatars, Btn, Check, Container, Cross, DuskBg, H2, Label, Ph } from "@/components/ui";
import { LogoMark } from "@/components/Logo";
import { caseStudies } from "@/content/caseStudies";
import { clients, homeFaqs, stats, testimonials } from "@/content/company";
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

/* ───────────────── 9. Trusted by leaders (manual endless slider) ───────────────── */
function Trusted() {
  const [t1, t2] = testimonials;
  const [tipsoi, fitmate, lazychat] = caseStudies;
  const cards = [
    <Quote key="q1" t={t1} deep />,
    <Result key="r1" client={tipsoi.client} metric="$100K" href={`/case-studies/${tipsoi.slug}`} text="Accepted into the Accelerating Asia cohort and secured $100,000 in investment." />,
    <StatCard key="s1" big="4.9" label="Google rating" sub="From the founders and teams we work with" />,
    <Quote key="q2" t={t2} />,
    <Result key="r2" client={lazychat.client} metric="$50K" href={`/case-studies/${lazychat.slug}`} text="Closed $50,000 from a US-based angel and completed US incorporation." />,
    <StatCard key="s2" big="$350K+" label="Raised by our clients" sub="Across angel, accelerator and institutional rounds" deep />,
    <Result key="r3" client={fitmate.client} metric="2×" href={`/case-studies/${fitmate.slug}`} text="Rebuilt its investor story after a full pivot and raised an institutional round." />,
  ];
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[620px]">
            <FadeUp>
              <Label>Testimonials</Label>
            </FadeUp>
            <H2 className="mt-5">
              <Lines lines={["Trusted by founders", "building what's next"]} />
            </H2>
            <FadeUp delay={0.15}>
              <p className="mt-5 max-w-[460px] text-[16px] leading-relaxed text-muted">
                What changes when a business gets clear direction, in the words and numbers of the people we work with.
              </p>
            </FadeUp>
          </div>
          <FadeUp>
            <Btn href={site.calendly}>Book a consultation</Btn>
          </FadeUp>
        </div>
        <FadeUp delay={0.1} className="mt-14">
          <Carousel items={cards} label="Testimonials and results" />
        </FadeUp>
      </Container>
    </section>
  );
}

function Stars({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex gap-0.5 ${light ? "text-glow" : "text-brand"}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" />
        </svg>
      ))}
    </div>
  );
}

function Quote({ t, deep = false }: { t: { quote: string; name: string; role: string; company: string }; deep?: boolean }) {
  const navy = deep;
  return (
    <figure className={`relative flex min-h-[300px] flex-col overflow-hidden rounded-[22px] p-6 sm:p-8 ${navy ? "text-white" : "border border-line bg-surface"}`}>
      {navy && <DuskBg scene="hills" shade={0.4} />}
      <div className="relative">
        <Stars light={navy} />
      </div>
      <blockquote className={`relative mt-6 font-display text-[18px] leading-[1.4] tracking-[-0.015em] ${navy ? "" : "text-fg"}`}>“{t.quote}”</blockquote>
      <figcaption className="relative mt-auto flex items-center gap-3 pt-8">
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[12px] font-semibold ${navy ? "bg-white/15" : "bg-surface-3 text-fg"}`}>
          {t.name
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </span>
        <span className="text-[13.5px] leading-tight">
          <span className="block font-medium">{t.name}</span>
          <span className={navy ? "text-white/60" : "text-muted"}>
            {t.role}, {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function StatCard({ big, label, sub, deep = false }: { big: string; label: string; sub: string; deep?: boolean }) {
  const navy = deep;
  return (
    <div className={`relative flex min-h-[300px] flex-col overflow-hidden rounded-[22px] p-6 sm:p-8 ${navy ? "text-white" : "border border-line bg-surface"}`}>
      {navy && <DuskBg scene="canyon" shade={0.45} />}
      <p className="relative text-[12px] tracking-[0.14em] uppercase opacity-60">In numbers</p>
      <p className="relative mt-auto font-display text-[56px] leading-none font-medium tracking-[-0.05em]">{big}</p>
      <p className="relative mt-6 text-[15px] font-medium">{label}</p>
      <p className={`relative mt-1 text-[14px] ${navy ? "text-white/70" : "text-muted"}`}>{sub}</p>
    </div>
  );
}

function Result({ client, text, href, metric }: { client: string; text: string; href: string; metric: string }) {
  return (
    <Link href={href} className="group flex min-h-[300px] flex-col rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand/30 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-display text-[18px] font-medium tracking-[-0.02em]">{client}</span>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11.5px] tracking-[0.1em] text-brand uppercase">Result</span>
      </div>
      <p className="mt-8 font-display text-[36px] leading-none font-medium tracking-[-0.045em] text-brand">{metric}</p>
      <p className="mt-4 text-[16px] leading-relaxed text-muted">{text}</p>
      <span className="mt-auto inline-flex pt-6 items-center gap-1.5 text-[14px] font-medium text-brand">
        Read the case <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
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
              <LogoMark className="h-2.5 w-2.5 text-brand" /> The difference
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
              <p className="relative flex items-center gap-2.5 font-display text-[19px] tracking-[-0.015em]">
                <LogoMark className="h-4 w-4 text-glow" /> Celesta
              </p>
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
