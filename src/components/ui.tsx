import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Label({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11.5px] font-medium tracking-[0.14em] uppercase ${
        light ? "text-white/75" : "text-muted"
      } ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-glow" : "bg-brand"}`} />
      {children}
    </p>
  );
}

export function H2({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <h2
      className={`text-[30px] leading-[1.1] font-medium tracking-[-0.03em] text-balance sm:text-[40px] ${
        light ? "text-white" : "text-fg"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Cross({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

type BtnVariant = "navy" | "white" | "glass" | "outline";

/** Sterling's pill button with the arrow tile on the right. */
export function Btn({
  href,
  children,
  variant = "navy",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  arrow?: boolean;
}) {
  const ext = href.startsWith("http") || href.startsWith("mailto:");
  const styles: Record<BtnVariant, string> = {
    navy: "bg-accent text-on-accent hover:bg-accent-hover",
    white: "bg-white text-deep hover:bg-white/90",
    glass: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
    outline: "border border-line bg-surface text-fg hover:border-brand/40",
  };
  const tile: Record<BtnVariant, string> = {
    navy: "bg-white text-deep",
    white: "bg-deep text-white",
    glass: "bg-white text-deep",
    outline: "bg-accent text-on-accent",
  };
  const cls = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 text-[14.5px] font-medium transition-colors ${
    arrow ? "pr-1.5" : "pr-5"
  } ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className={arrow ? "" : "py-1.5"}>{children}</span>
      {arrow && (
        <span className={`inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full ${tile[variant]}`}>
          <span className="relative block h-4 w-4">
            <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
            <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </span>
      )}
    </>
  );
  return ext ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Tag({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[12.5px] ${
        light ? "border-white/15 bg-white/5 text-white/80" : "border-line bg-surface-2 text-muted"
      }`}
    >
      {children}
    </span>
  );
}

/**
 * Image placeholder. Pass `src` once the Flow image exists; until then it renders
 * a branded gradient with the brief of the photo it's waiting for.
 */
export function Ph({
  label,
  src,
  alt = "",
  tone = "blue",
  className = "",
  showLabel = true,
  priority = false,
  variant = 0,
}: {
  label: string;
  src?: string;
  alt?: string;
  tone?: "blue" | "navy" | "sky";
  className?: string;
  showLabel?: boolean;
  priority?: boolean;
  variant?: number;
}) {
  const pos = /(^|\s)(absolute|fixed)(\s|$)/.test(className) ? "" : "relative";
  if (src) {
    return (
      <div className={`${pos} overflow-hidden ${className}`}>
        <Image src={src} alt={alt || label} fill priority={priority} sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
    );
  }
  const v = variant % 4;
  return (
    <div className={`ph ${pos} ${tone === "navy" ? "ph--navy" : tone === "sky" ? "ph--sky" : ""} ${className}`} role="img" aria-label={label}>
      <div className="ph__grid" />
      {v === 0 && (
        <>
          <div className="ph__shape" style={{ width: "46%", aspectRatio: "1", right: "-8%", top: "-10%" }} />
          <div className="ph__shape" style={{ width: "22%", aspectRatio: "1", left: "12%", bottom: "16%" }} />
        </>
      )}
      {v === 1 && (
        <>
          <div className="ph__shape" style={{ width: "70%", height: "18%", left: "-10%", top: "30%", transform: "rotate(-18deg)" }} />
          <div className="ph__shape" style={{ width: "50%", height: "14%", right: "-12%", top: "55%", transform: "rotate(-18deg)" }} />
        </>
      )}
      {v === 2 && (
        <>
          <div className="ph__shape" style={{ width: "34%", aspectRatio: "1", left: "33%", top: "24%" }} />
          <div className="ph__shape" style={{ width: "60%", aspectRatio: "1", left: "20%", top: "6%", background: "transparent" }} />
        </>
      )}
      {v === 3 && (
        <>
          <div className="ph__shape" style={{ width: "28%", height: "56%", left: "14%", bottom: "-10%", borderRadius: "24px" }} />
          <div className="ph__shape" style={{ width: "28%", height: "78%", left: "48%", bottom: "-10%", borderRadius: "24px" }} />
        </>
      )}
      {showLabel && (
        <span className="absolute bottom-3 left-3 inline-flex max-w-[85%] items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-[10.5px] font-medium tracking-wide text-white/90 backdrop-blur-md">
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="M21 16l-5-5-8 8" />
          </svg>
          <span className="truncate">{label}</span>
        </span>
      )}
    </div>
  );
}

/** Small overlapping avatar placeholders + caption. */
export function Avatars({ caption, sub, light = false }: { caption: string; sub?: string; light?: boolean }) {
  const initials = ["RA", "TM", "AS"];
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {initials.map((x, i) => (
          <span
            key={x}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 text-[10.5px] font-semibold text-white ${
              light ? "border-deep-2" : "border-bg"
            }`}
            style={{ background: ["#993b86", "#c776b5", "#531f55"][i] }}
          >
            {x}
          </span>
        ))}
      </div>
      <div className={`text-[12.5px] leading-tight ${light ? "text-white/70" : "text-muted"}`}>
        {sub && <p>{sub}</p>}
        <p className={light ? "text-white" : "text-fg"}>{caption}</p>
      </div>
    </div>
  );
}

export function IconCircle({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
        light ? "bg-white/10 text-white" : "bg-surface-3 text-fg"
      }`}
    >
      {children}
    </span>
  );
}

const dusk = {
  canyon: { src: "/images/portrait-dusk.jpg", pos: "50% 40%" },
  hills: { src: "/images/panel-dusk.jpg", pos: "50% 50%" },
  dune: { src: "/images/hero-dusk.jpg", pos: "60% 50%" },
};

/**
 * Dusk landscape behind a feature card (Celesta's signature card theme).
 * Put it first inside a `relative overflow-hidden` card and give the content `relative`.
 */
export function DuskBg({ scene = "canyon", shade = 0.5 }: { scene?: keyof typeof dusk; shade?: number }) {
  const d = dusk[scene];
  return (
    <>
      <Image src={d.src} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" className="pointer-events-none object-cover" style={{ objectPosition: d.pos }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(26,10,28,${shade - 0.15}) 0%, rgba(26,10,28,${shade}) 55%, rgba(20,8,22,${shade + 0.2}) 100%)` }} />
    </>
  );
}
