import Link from "next/link";
import { cn } from "@/lib/utils";

/** Typographic wordmark echoing the brand logo: roof chevrons, navy "Shed", copper "Ex." */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="ShedEx home" className={cn("group inline-flex items-end gap-1.5", className)}>
      <svg viewBox="0 0 28 20" className="mb-[0.55rem] h-4 w-6 text-copper" aria-hidden>
        <path d="M2 11 14 3l12 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 17 14 11.5 22 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-[1.65rem] font-semibold leading-none tracking-tight">
        <span className={tone === "dark" ? "text-brand" : "text-white"}>Shed</span>
        <span className={tone === "dark" ? "text-copper" : "text-gold"}>Ex.</span>
      </span>
    </Link>
  );
}
