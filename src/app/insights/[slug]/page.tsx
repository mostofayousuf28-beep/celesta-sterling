import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, MountUp, Stagger, Unveil } from "@/components/motion";
import { Btn, Container, DuskBg, H2, Label, Ph } from "@/components/ui";
import { postMedia } from "@/content/media";
import { formatDate, getPost, posts } from "@/content/posts";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

function splitTitle(t: string) {
  const w = t.split(" ");
  const mid = Math.ceil(w.length / 2);
  return [w.slice(0, mid).join(" "), w.slice(mid).join(" ")];
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const m = postMedia(p.slug);
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 2);
  const tool = p.category === "Finance" ? tools.find((t) => t.slug === "pl-calculator")! : tools.find((t) => t.slug === "valuation-calculator")!;

  return (
    <>
      <PageHero size="md" title={splitTitle(p.title)} crumbs={[{ label: "Insights", href: "/insights" }, { label: p.category }]}>
        <MountUp delay={0.7} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-[14px] text-white/75">
          <span>
            <span className="text-white/50">Category</span> · {p.category}
          </span>
          <span>
            <span className="text-white/50">Published</span> · {formatDate(p.date)}
          </span>
          <span>
            <span className="text-white/50">Reading</span> · {p.readTime}
          </span>
          <span>
            <span className="text-white/50">By</span> · {p.author}
          </span>
        </MountUp>
      </PageHero>

      <section className="pt-14 sm:pt-20">
        <Container>
          <Unveil className="rounded-[22px]">
            <Ph label={m.brief} src={m.src} variant={2} className="aspect-[16/10] sm:aspect-[16/7]" priority />
          </Unveil>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_300px] lg:gap-20">
            <article className="prose-c max-w-[700px]">
              <p className="!text-[1.3rem] !leading-[1.55] !text-fg font-display tracking-[-0.01em]">{p.excerpt}</p>
              {p.sections.map((s, i) => (
                <div key={i}>
                  {s.heading && <h2>{s.heading}</h2>}
                  {s.paragraphs?.map((x, j) => (
                    <p key={j}>{x}</p>
                  ))}
                  {s.bullets && (
                    <ul>
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>
            <aside className="grid gap-4 self-start lg:sticky lg:top-28">
              <div className="rounded-[20px] border border-line bg-surface p-6">
                <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Talk it through</p>
                <p className="mt-3 font-display text-[20px] leading-tight tracking-[-0.02em]">Want this applied to your business?</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">A free 30-minute call with one of our advisors.</p>
                <Btn href={site.calendly} className="mt-5">
                  Book a call
                </Btn>
              </div>
              <Link href={`/tools/${tool.slug}`} className="group relative overflow-hidden rounded-[20px] p-6 text-white">
                <DuskBg scene="canyon" />
                <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Icon name={tool.icon} className="h-[18px] w-[18px]" />
                </span>
                <p className="relative mt-5 text-[12px] tracking-[0.14em] text-white/55 uppercase">Free tool</p>
                <p className="relative mt-1 font-display text-[20px] tracking-[-0.02em] group-hover:text-glow">{tool.name}</p>
                <p className="relative mt-1.5 text-[14px] text-white/70">{tool.short}</p>
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <FadeUp>
            <Label>Keep reading</Label>
          </FadeUp>
          <H2 className="mt-5">More insights</H2>
          <Stagger className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2" gap={0.1}>
            {related.map((r, i) => (
              <Item key={r.slug}>
                <PostCard p={r} i={i} />
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
