import type { Metadata } from "next";
import { PageHero } from "@/components/Hero";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    h: "Information we collect",
    p: "When you contact us, book a consultation or subscribe to our newsletter, we receive the details you choose to share, such as your name, email address, company and message. Our website may also collect basic, anonymous usage data (pages visited, device type) to help us improve it.",
  },
  { h: "Business tools", p: "Our business tools run entirely in your browser. The numbers you enter are not sent to our servers or stored by us." },
  {
    h: "How we use information",
    p: "We use your information to respond to enquiries, deliver services you request, send newsletters you have subscribed to and improve our website. We do not sell your personal information.",
  },
  {
    h: "Third-party services",
    p: "We use trusted third parties such as Calendly for scheduling and email providers for communication. Their own privacy policies apply to the information they process.",
  },
  { h: "Confidentiality", p: "Client information shared during an engagement is treated as confidential and used only for the purpose of that engagement." },
  {
    h: "Your choices",
    p: `You can ask us to access, correct or delete your personal information, or unsubscribe from emails at any time, by writing to ${site.email}.`,
  },
  { h: "Changes", p: "We may update this policy from time to time. The latest version will always be on this page." },
  { h: "Contact", p: `Questions about this policy? Email ${site.email} or write to us at ${site.address}.` },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title={["Privacy", "policy"]} lead="How we collect, use and protect your information. Last updated December 2026." crumbs={[{ label: "Privacy Policy" }]} />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
            <nav aria-label="Contents" className="self-start lg:sticky lg:top-28">
              <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Contents</p>
              <ol className="mt-4 grid gap-2">
                {sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#s${i}`} className="flex gap-3 text-[14.5px] text-muted transition-colors hover:text-brand">
                      <span className="text-[12px] tnum">{String(i + 1).padStart(2, "0")}</span>
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="prose-c max-w-[720px] rounded-[24px] border border-line bg-surface p-6 sm:p-10">
              <p>
                Celesta Advisory (“Celesta”, “we”) respects your privacy. This policy explains what information we collect through{" "}
                {site.url.replace("https://", "")} and how we use it.
              </p>
              {sections.map((s, i) => (
                <section key={s.h} id={`s${i}`} className="scroll-mt-28">
                  <h2>{s.h}</h2>
                  <p>{s.p}</p>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
