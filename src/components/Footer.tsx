import Link from "next/link";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";
import { LogoImage } from "./Logo";

const company = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "LinkedIn", href: site.linkedin },
];

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden sm:mt-24">
      {/* soft plum glow behind the card */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[420px] max-w-[1100px] rounded-full bg-[radial-gradient(closest-side,rgba(153,59,134,0.16),transparent)] blur-2xl" />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="rounded-[24px] border border-line bg-surface/80 px-6 py-8 shadow-[0_30px_80px_-50px_rgba(50,12,52,0.35)] backdrop-blur-sm sm:px-12 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-7 text-[14px] text-muted">
            <p>© {new Date().getFullYear()} Celesta Advisory</p>
            <p>Formerly Ontik Advisory</p>
          </div>

          <div className="grid gap-12 pt-10 pb-2 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.8fr]">
            <div>
              <LogoImage variant="auto" className="h-8 w-auto" />
              <p className="mt-7 font-display text-[26px] leading-tight tracking-[-0.03em] text-fg">
                Direction before <span className="text-brand">execution.</span>
              </p>
              <a href={`mailto:${site.email}`} className="mt-5 block text-[15px] text-muted transition-colors hover:text-fg">
                {site.email}
              </a>
              <p className="mt-2 text-[15px] text-muted">{site.addressShort}</p>
              <a
                href={site.calendly}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-xl bg-accent px-5 py-3 text-[15px] font-medium text-on-accent transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-[#241025]"
              >
                Book a free call
              </a>
            </div>
            <FooterCol title="Services" items={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
            <FooterCol title="Free tools" items={tools.map((t) => ({ label: t.name, href: `/tools/${t.slug}` }))} />
            <FooterCol title="Company" items={company} />
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <p
          aria-hidden="true"
          className="mx-auto max-w-[1240px] translate-y-[18%] px-4 pt-8 text-center font-display text-[22vw] leading-[0.8] font-medium tracking-[-0.06em] text-transparent select-none sm:text-[17vw] lg:text-[230px]"
          style={{
            backgroundImage: "linear-gradient(180deg, color-mix(in srgb, var(--brand) 22%, transparent), transparent)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Celesta
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-medium tracking-[0.16em] text-muted uppercase">{title}</p>
      <ul className="mt-5 grid gap-3">
        {items.map((it) => {
          const ext = it.href.startsWith("http") || it.href.startsWith("mailto:");
          const cls = "text-[15px] leading-snug text-fg/85 transition-colors hover:text-brand";
          return (
            <li key={it.label}>
              {ext ? (
                <a href={it.href} target="_blank" rel="noreferrer" className={cls}>
                  {it.label}
                </a>
              ) : (
                <Link href={it.href} className={cls}>
                  {it.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
