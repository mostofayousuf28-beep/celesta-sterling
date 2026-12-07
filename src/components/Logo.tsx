/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/** The Celesta "paper plane" mark, cut from the brand logo. */
export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return <img src="/logo-mark.png" alt="" aria-hidden="true" className={`object-contain ${className}`} />;
}

/** Full Celesta wordmark. "white" for dark surfaces, "auto" switches with the theme. */
export function LogoImage({ variant = "white", className = "h-7 w-auto" }: { variant?: "white" | "auto"; className?: string }) {
  if (variant === "white") return <img src="/logo-white.png" alt="Celesta" className={className} />;
  return (
    <>
      <img src="/logo-color.png" alt="Celesta" className={`dark:hidden ${className}`} />
      <img src="/logo-white.png" alt="Celesta" className={`hidden dark:block ${className}`} />
    </>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center ${className}`} aria-label="Celesta Advisory home">
      <LogoImage className="h-[24px] w-auto transition-opacity duration-300 group-hover:opacity-85 sm:h-[26px]" />
    </Link>
  );
}
