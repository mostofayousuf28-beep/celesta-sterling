import Link from "next/link";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="mt-3 bg-[#12245a] text-white dark:bg-[#081331]">
      <div className="mx-auto max-w-[1240px] border-x border-white/8 px-6 pt-16 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_0.8fr_0.7fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[300px] text-[15px] leading-snug text-white/85">
              Insights on fundraising, operations and growth in Bangladesh, once a month.
            </p>
            <Newsletter />
          </div>
          <FooterCol title="Services" items={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
          <FooterCol title="Pages" items={pages} />
          <FooterCol
            title="Connect"
            items={[
              { label: "LinkedIn", href: site.linkedin },
              { label: "Facebook", href: site.facebook },
              { label: "Book a call", href: site.calendly },
              { label: "Email us", href: `mailto:${site.email}` },
            ]}
          />
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 pb-12 text-[13.5px] text-white/60 sm:grid-cols-2">
          <div>
            <p className="text-white/40 uppercase tracking-[0.14em] text-[11px]">Free business tools</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {tools.map((t) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="hover:text-white">
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="sm:text-right">
            <p className="text-white/40 uppercase tracking-[0.14em] text-[11px]">Office</p>
            <p className="mt-3">{site.address}</p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-t border-white/8">
        <p
          aria-hidden="true"
          className="mx-auto max-w-[1240px] translate-y-[18%] px-4 text-center font-display text-[22vw] leading-[0.8] font-medium tracking-[-0.06em] text-transparent select-none sm:text-[17vw] lg:text-[230px]"
          style={{ backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))", WebkitBackgroundClip: "text", backgroundClip: "text" }}
        >
          Celesta
        </p>
      </div>
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-[13.5px] text-white/70 sm:px-10">
          <p>© {new Date().getFullYear()} Celesta Advisory. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[11.5px] font-medium tracking-[0.14em] text-white/50 uppercase">{title}</p>
      <ul className="mt-5 grid gap-2.5">
        {items.map((it) => (
          <li key={it.label}>
            {it.href.startsWith("http") || it.href.startsWith("mailto:") ? (
              <a href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-[15px] text-white/90 transition-colors hover:text-cyan-300">
                {it.label}
              </a>
            ) : (
              <Link href={it.href} className="text-[15px] text-white/90 transition-colors hover:text-cyan-300">
                {it.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
