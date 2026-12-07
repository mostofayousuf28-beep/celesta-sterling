import Link from "next/link";
import type { Service } from "@/content/services";
import type { CaseStudy } from "@/content/caseStudies";
import type { Post } from "@/content/posts";
import { formatDate } from "@/content/posts";
import type { ToolMeta } from "@/content/tools";
import { caseMedia, postMedia, serviceMedia } from "@/content/media";
import { Icon } from "./Icon";
import { ArrowUpRight, Ph, Tag } from "./ui";

export const caseIndustry: Record<string, string> = {
  "tipsoi-vision-to-100k-backing": "B2B SaaS",
  "fitmate-second-wind": "Consumer",
  "lazychat-concept-to-capital": "AI & Commerce",
};

export const caseMetric: Record<string, string> = {
  "tipsoi-vision-to-100k-backing": "$100K raised",
  "fitmate-second-wind": "2 rounds of support",
  "lazychat-concept-to-capital": "$50K angel round",
};

export function serviceTags(s: Service) {
  return [...s.offerings.map((o) => o.title), ...s.deliverables.slice(0, 2)];
}

/** Big service card: image left, content right (Sterling service row). */
export function ServiceCard({ s, i }: { s: Service; i: number }) {
  const m = serviceMedia(s.slug);
  return (
    <article className="grid overflow-hidden rounded-[24px] border border-line bg-surface p-3 shadow-[0_30px_80px_-40px_rgba(10,30,90,0.35)] md:grid-cols-[0.95fr_1.05fr] md:gap-2">
      <Ph label={m.brief} src={m.src} variant={i} className="aspect-[4/3] rounded-[18px] md:aspect-auto md:min-h-[400px]" />
      <div className="flex flex-col p-4 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-3 text-fg">
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <span className="font-display text-[13px] text-muted tnum">0{i + 1}</span>
        </div>
        <h3 className="mt-6 text-[28px] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[34px]">{s.name}</h3>
        <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-muted">{s.short}</p>
        <p className="mt-7 text-[14px] font-medium text-fg">What&apos;s included</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {serviceTags(s).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto pt-8">
          <Link
            href={`/services/${s.slug}`}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-[14.5px] font-medium text-on-accent transition-colors hover:bg-accent-hover"
          >
            Explore service
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CaseCard({ c, i = 0 }: { c: CaseStudy; i?: number }) {
  const m = caseMedia(c.slug);
  return (
    <Link href={`/case-studies/${c.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-[20px]">
        <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          <Ph label={m.brief} src={m.src} variant={i + 1} className="aspect-[5/4]" />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-black/30 px-3 py-1 text-[12px] text-white backdrop-blur-md">
          {caseIndustry[c.slug] ?? c.sector.split("·")[0]}
        </span>
        <span className="absolute top-3 right-3 inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#12245a] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight />
        </span>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-[13.5px] text-muted">
        <span>{c.service.split("+")[0].trim()}</span>
        <span className="h-1 w-1 rounded-full bg-muted/60" />
        <span className="text-brand">
          {caseMetric[c.slug] ?? c.headline.value}
        </span>
      </div>
      <h3 className="mt-2 text-[21px] leading-[1.2] font-medium tracking-[-0.02em] text-balance transition-colors group-hover:text-brand sm:text-[23px]">
        {c.title}
      </h3>
      <div className="mt-6 h-px w-full bg-line" />
    </Link>
  );
}

export function PostCard({ p, i = 0 }: { p: Post; i?: number }) {
  const m = postMedia(p.slug);
  return (
    <Link href={`/insights/${p.slug}`} className="group block">
      <div className="overflow-hidden rounded-[20px]">
        <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          <Ph label={m.brief} src={m.src} tone={i % 2 ? "sky" : "blue"} variant={i + 2} className="aspect-[10/9]" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[13.5px] text-muted">
        <span>{formatDate(p.date)}</span>
        <span className="h-1 w-1 rounded-full bg-muted/60" />
        <span>{p.category}</span>
      </div>
      <h3 className="mt-2 text-[21px] leading-[1.22] font-medium tracking-[-0.02em] text-balance transition-colors group-hover:text-brand">{p.title}</h3>
    </Link>
  );
}

export function ToolCard({ t, i, big = false }: { t: ToolMeta; i: number; big?: boolean }) {
  return (
    <Link
      href={`/tools/${t.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border p-6 transition-all duration-500 hover:-translate-y-1 sm:p-7 ${
        big
          ? "border-transparent bg-[#12245a] text-white dark:bg-[#0f2160]"
          : "border-line bg-surface hover:border-brand/30 hover:shadow-[0_30px_60px_-35px_rgba(10,30,90,0.4)]"
      }`}
    >
      {big && (
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.45),transparent)]" />
      )}
      <div className="relative flex items-center justify-between">
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${big ? "bg-white/10" : "bg-surface-3 text-fg"}`}>
          <Icon name={t.icon} className="h-5 w-5" />
        </span>
        <span className={`text-[12px] tracking-[0.12em] uppercase ${big ? "text-white/60" : "text-muted"}`}>Free · 0{i + 1}</span>
      </div>
      <h3 className={`relative mt-8 font-medium tracking-[-0.03em] ${big ? "text-[34px] leading-[1.05] sm:text-[40px]" : "text-[23px] leading-[1.15]"}`}>{t.name}</h3>
      <p className={`relative mt-3 text-[15px] leading-relaxed ${big ? "max-w-[420px] text-white/75" : "text-muted"}`}>{big ? t.description : t.short}</p>
      <div className="relative mt-6 flex flex-wrap gap-2">
        {t.outputs.map((o) => (
          <Tag key={o} light={big}>
            {o}
          </Tag>
        ))}
      </div>
      <span className={`relative mt-auto inline-flex items-center gap-2 pt-8 text-[14.5px] font-medium ${big ? "text-cyan-300" : "text-brand"}`}>
        Open tool <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

