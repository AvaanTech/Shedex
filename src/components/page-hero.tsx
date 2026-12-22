import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, Eyebrow } from "./ui";
import { Reveal } from "./reveal";

interface PageHeroProps {
  /** Omit for no kicker line (marketing removed them from inner pages). */
  eyebrow?: string;
  title: ReactNode;
  intro: ReactNode;
  image: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}

/** Inner-page hero: full-bleed photo under a navy wash, breadcrumbs, editorial headline. */
export function PageHero({ eyebrow, title, intro, image, crumbs, children }: PageHeroProps) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" aria-hidden />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/55">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3" aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white/85">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
          <h1 className={cn("max-w-4xl font-display text-[clamp(2.5rem,1.4rem+4.4vw,5rem)] leading-[1.02] tracking-tight text-balance", eyebrow && "mt-5")}>
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
