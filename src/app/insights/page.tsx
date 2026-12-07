import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/cards";
import { CtaSection } from "@/components/Cta";
import { PageHero } from "@/components/Hero";
import { FadeUp, Item, Stagger } from "@/components/motion";
import { ArrowUpRight, Container, Ph } from "@/components/ui";
import { postMedia } from "@/content/media";
import { formatDate, posts } from "@/content/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical thinking on fundraising, finance and growth for founders and business leaders in Bangladesh.",
};

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [feat, ...rest] = sorted;
  const fm = postMedia(feat.slug);
  return (
    <>
      <PageHero
        title={["News &", "insights"]}
        lead="Practical thinking on fundraising, finance and growth, written for founders and business leaders."
        crumbs={[{ label: "Insights" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <FadeUp>
            <Link href={`/insights/${feat.slug}`} className="group grid items-center gap-8 rounded-[24px] border border-line bg-surface p-3 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
              <div className="overflow-hidden rounded-[18px]">
                <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                  <Ph label={fm.brief} src={fm.src} variant={0} className="aspect-[16/10]" />
                </div>
              </div>
              <div className="p-4 sm:p-6 lg:pr-10">
                <p className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[12px] font-medium text-brand">Latest · {feat.category}</p>
                <h2 className="mt-5 text-[30px] leading-[1.1] font-medium tracking-[-0.03em] text-balance transition-colors group-hover:text-brand sm:text-[40px]">
                  {feat.title}
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{feat.excerpt}</p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-[13.5px] text-muted">
                  <span>
                    {formatDate(feat.date)} · {feat.readTime}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
            </Link>
          </FadeUp>

          <Stagger className="mt-16 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3" gap={0.1}>
            {rest.map((p, i) => (
              <Item key={p.slug}>
                <PostCard p={p} i={i + 1} />
              </Item>
            ))}
            <Item>
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#12245a] p-7 text-white dark:bg-[#0f2160]">
                <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.45),transparent)]" />
                <p className="relative text-[12px] tracking-[0.14em] text-white/60 uppercase">Monthly letter</p>
                <div className="relative">
                  <p className="font-display text-[28px] leading-[1.1] tracking-[-0.03em]">One useful idea on growth and capital, every month.</p>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Newsletter signup")}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14.5px] font-medium text-[#12245a]"
                  >
                    Subscribe <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Item>
          </Stagger>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
