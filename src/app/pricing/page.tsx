import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/Cta";
import { FaqSection } from "@/components/Faq";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, Stagger } from "@/components/motion";
import { ArrowUpRight, Check, Container, H2, Label } from "@/components/ui";
import { engagementModels, homeFaqs } from "@/content/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Flexible ways to work with Celesta Advisory: a free consultation, scoped projects and ongoing advisory retainers.",
};

const icons = ["calendar", "rocket", "people"];

const included = [
  { t: "A named lead", b: "One senior advisor accountable from kickoff to hand-over." },
  { t: "Fixed scope", b: "Deliverables, timeline and fee agreed in writing before we start." },
  { t: "Working sessions", b: "Workshops with your team, not documents thrown over the wall." },
  { t: "Confidentiality", b: "Your numbers and plans stay between us, NDA on request." },
];

const faqs = [
  {
    q: "How do you price a project?",
    a: "After a free call we scope the work and send a fixed quote with deliverables and timeline. The fee depends on scope and complexity, and there are no surprises once we start.",
  },
  ...homeFaqs.filter((f) => /free|engagements|international/i.test(f.q)),
  {
    q: "Can we start small and expand later?",
    a: "Yes. Many clients begin with a focused project, such as investor materials, and move to ongoing advisory or Virtual CFO support once they see how we work.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title={["Simple ways", "to work together"]}
        lead="Flexible advisory support designed around your priorities, challenges and stage of growth."
        crumbs={[{ label: "Pricing" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <Stagger className="grid items-stretch gap-4 lg:grid-cols-3" gap={0.12}>
            {engagementModels.map((m, i) => {
              const f = !!m.featured;
              return (
                <Item key={m.name} className={f ? "lg:-my-4" : ""}>
                  <div
                    className={`relative flex h-full flex-col overflow-hidden rounded-[24px] p-7 sm:p-8 ${
                      f ? "bg-[#12245a] text-white shadow-[0_40px_80px_-40px_rgba(10,30,90,0.7)] dark:bg-[#0f2160]" : "border border-line bg-surface"
                    }`}
                  >
                    {f && (
                      <>
                        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.4),transparent)]" />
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
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${f ? "text-cyan-300" : "text-brand"}`} />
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
                          f ? "bg-white text-[#12245a] hover:bg-white/90" : "bg-accent text-on-accent hover:bg-accent-hover"
                        }`}
                      >
                        {m.cta}
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${f ? "bg-[#12245a] text-white" : "bg-white text-[#12245a]"}`}>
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
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <FadeUp>
                <Label>In every engagement</Label>
              </FadeUp>
              <H2 className="mt-5">Whatever the size, the standard is the same.</H2>
            </div>
            <Stagger className="grid gap-3 sm:grid-cols-2" gap={0.08}>
              {included.map((x, i) => (
                <Item key={x.t}>
                  <div className="h-full rounded-[20px] border border-line bg-surface p-6">
                    <span className="font-display text-[14px] text-brand tnum">0{i + 1}</span>
                    <p className="mt-4 font-display text-[20px] tracking-[-0.02em]">{x.t}</p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{x.b}</p>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <FaqSection items={faqs} />
      <CtaSection />
    </>
  );
}
