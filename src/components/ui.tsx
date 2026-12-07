import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em]",
        tone === "dark" ? "text-copper" : "text-gold",
      )}
    >
      <span className={cn("h-px w-6", tone === "dark" ? "bg-copper" : "bg-gold")} aria-hidden />
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, tone = "dark", align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-4 font-display text-[clamp(2rem,1.3rem+2.6vw,3.4rem)] leading-[1.05] tracking-tight text-balance",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg text-pretty", tone === "dark" ? "text-muted" : "text-white/70")}>
          {intro}
        </p>
      )}
    </div>
  );
}

type Variant = "primary" | "copper" | "ghost" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-navy",
  copper: "bg-copper text-white hover:bg-[#744a22]",
  ghost: "border border-line text-ink hover:border-ink hover:bg-white",
  light: "bg-white text-ink hover:bg-gold",
  "outline-light": "border border-white/30 text-white hover:bg-white hover:text-ink",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}

export function ButtonLink({ href, children, variant = "primary", className, arrow = true }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ease-out-expo active:scale-[0.98]",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </Link>
  );
}
