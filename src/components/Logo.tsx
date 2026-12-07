import Link from "next/link";

export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M16 3 L29.5 27.5 H2.5 Z M16 11.5 L23.2 24.5 H8.8 Z" />
      <path d="M16 16.5 L20 23.5 H12 Z" fill="#22d3ee" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2 ${className}`} aria-label="Celesta Advisory home">
      <LogoMark className="h-[22px] w-[22px] transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span className="font-display text-[21px] font-medium tracking-[-0.03em]">Celesta</span>
    </Link>
  );
}
