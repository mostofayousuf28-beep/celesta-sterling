import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, MountUp, Stagger } from "@/components/motion";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { Btn, Check, Container, Label } from "@/components/ui";
import { getTool, tools } from "@/content/tools";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  return t ? { title: `${t.name} (Free)`, description: t.description } : {};
}

function split(name: string) {
  const w = name.split(" ");
  if (w.length < 2) return [name];
  return [w.slice(0, -1).join(" "), w[w.length - 1]];
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) notFound();
  const idx = tools.findIndex((x) => x.slug === t.slug);
  const others = tools.filter((x) => x.slug !== t.slug).slice(0, 3);

  return (
    <>
      <PageHero title={split(t.name)} lead={t.description} crumbs={[{ label: "Tools", href: "/tools" }, { label: t.name }]}>
        <MountUp delay={0.7} className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <Icon name={t.icon} className="h-[18px] w-[18px]" />
          </span>
          <span className="text-[14px] text-white/75">
            Free tool {String(idx + 1).padStart(2, "0")} of {String(tools.length).padStart(2, "0")} · Runs in your browser · Nothing stored
          </span>
        </MountUp>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-4">
            <FadeUp>
              <div className="rounded-[24px] border border-line bg-surface-2 p-3 sm:p-5">
                <ToolRenderer slug={t.slug} />
              </div>
            </FadeUp>
            <aside className="grid gap-4 md:grid-cols-2">
              <FadeUp delay={0.1} className="h-full">
                <div className="h-full rounded-[20px] border border-line bg-surface p-6">
                  <Label>You&apos;ll get</Label>
                  <ul className="mt-5 grid gap-3">
                    {t.outputs.map((o) => (
                      <li key={o} className="flex items-center gap-3 text-[15px]">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-on-accent">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
              <FadeUp delay={0.18} className="h-full">
                <div className="relative h-full overflow-hidden rounded-[20px] bg-[#12245a] p-6 text-white dark:bg-[#0f2160]">
                  <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.45),transparent)]" />
                  <p className="relative font-display text-[21px] leading-tight tracking-[-0.02em]">Want a second pair of eyes on the results?</p>
                  <p className="relative mt-2 text-[14px] text-white/70">We&apos;ll review them with you on a free 30-minute call.</p>
                  <Btn href={site.calendly} variant="white" className="relative mt-5">
                    Book a call
                  </Btn>
                </div>
              </FadeUp>
            </aside>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <FadeUp>
            <Label>More free tools</Label>
          </FadeUp>
          <Stagger className="mt-6 grid gap-4 md:grid-cols-3" gap={0.08}>
            {others.map((o) => (
              <Item key={o.slug}>
                <ToolCard t={o} i={tools.indexOf(o)} />
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <CtaSection title={["Turn the numbers", "into a plan"]} />
    </>
  );
}
