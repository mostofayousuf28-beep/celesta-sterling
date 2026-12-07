import Link from "next/link";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";
import { LogoMark } from "./Logo";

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
    <footer className="mt-3 bg-deep text-white">
      <div className="mx-auto max-w-[1180px] px-4 pt-14 sm:px-8 sm:pt-20">
        <div className="rounded-[24px] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-12 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-7 text-[14px] text-white/65">
            <p>© {new Date().getFullYear()} Celesta Advisory</p>
            <p>Formerly Ontik Advisory</p>
          </div>

          <div className="grid gap-12 pt-10 pb-4 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.8fr]">
            <div>
              <LogoMark className="h-8 w-8 text-glow" />
              <p className="mt-6 font-display text-[28px] leading-tight tracking-[-0.03em]">
                Direction before <span className="text-glow">execution.</span>
              </p>
              <a href={`mailto:${site.email}`} className="mt-5 block text-[15px] text-white/70 transition-colors hover:text-white">
                {site.email}
              </a>
              <p className="mt-2 text-[15px] text-white/70">{site.addressShort}</p>
              <a
                href={site.calendly}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025] transition-transform hover:-translate-y-0.5"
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

      <div className="overflow-hidden">
        <p
          aria-hidden="true"
          className="mx-auto max-w-[1240px] translate-y-[18%] px-4 pt-6 text-center font-display text-[22vw] leading-[0.8] font-medium tracking-[-0.06em] text-transparent select-none sm:text-[17vw] lg:text-[230px]"
          style={{ backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))", WebkitBackgroundClip: "text", backgroundClip: "text" }}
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
      <p className="text-[12px] font-medium tracking-[0.16em] text-white/45 uppercase">{title}</p>
      <ul className="mt-5 grid gap-3">
        {items.map((it) => {
          const ext = it.href.startsWith("http") || it.href.startsWith("mailto:");
          const cls = "text-[15px] leading-snug text-white/85 transition-colors hover:text-glow";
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
