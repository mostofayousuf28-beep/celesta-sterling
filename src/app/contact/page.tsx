import type { Metadata } from "next";
import { CtaForm } from "@/components/CtaForm";
import { FaqSection } from "@/components/Faq";
import { PageHero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { FadeUp, Item, Stagger } from "@/components/motion";
import { Btn, Container, Label, Ph } from "@/components/ui";
import { homeFaqs } from "@/content/company";
import { media } from "@/content/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free consultation or send Celesta Advisory a message. Office in Gulshan, Dhaka.",
};

const ways = [
  {
    icon: "calendar",
    t: "Book a call",
    b: "A free 30-minute consultation with an advisor. Pick any open slot that suits you.",
    cta: "Open calendar",
    href: site.calendly,
  },
  {
    icon: "mail",
    t: "Send an email",
    b: `Write to ${site.email} and we'll get back to you within one business day.`,
    cta: "Email us now",
    href: `mailto:${site.email}`,
  },
  {
    icon: "pin",
    t: "Visit the office",
    b: `Weekdays by appointment at ${site.addressShort}.`,
    cta: "Get directions",
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={["Contact", "Celesta"]}
        lead="Partner with advisors committed to helping you reach measurable business results."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <FadeUp>
              <div className="relative h-full min-h-[460px] overflow-hidden rounded-[24px] text-white">
                <Ph label={media.contact.brief} src={media.contact.src} tone="navy" variant={2} className="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/35 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-7 sm:p-10">
                  <Label light>Reach out</Label>
                  <h2 className="mt-4 text-[32px] leading-[1.06] font-medium tracking-[-0.035em] sm:text-[38px]">
                    Speak with
                    <br />
                    our advisors
                  </h2>
                  <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-white/75">
                    Tell us where the business is and where you want it to be. We&apos;ll tell you honestly whether and how we can help.
                  </p>
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="h-full rounded-[24px] border border-line bg-surface p-6 sm:p-9">
                <CtaForm withCompany />
              </div>
            </FadeUp>
          </div>

          <Stagger className="mt-16 grid gap-10 md:grid-cols-3" gap={0.1}>
            {ways.map((w) => (
              <Item key={w.t}>
                <div className="flex h-full flex-col border-t border-line pt-6">
                  <span className="inline-flex text-brand">
                    <Icon name={w.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-5 font-display text-[20px] tracking-[-0.015em]">{w.t}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.b}</p>
                  <div className="mt-auto pt-6">
                    <Btn href={w.href} arrow={false}>
                      {w.cta}
                    </Btn>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <FaqSection items={homeFaqs.slice(0, 4)} />
    </>
  );
}
