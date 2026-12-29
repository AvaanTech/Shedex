import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { metrics, pillars, processSteps, services, type Service, type ServiceSlug } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CityCarousel } from "./city-carousel";
import { CountUp } from "./count-up";
import { icons } from "./icons";
import { Reveal } from "./reveal";

export { CityCarousel };

/** Photo card linking to a service detail page. `text` overrides the homepage blurb (related-services cards use their own copy). */
export function ServiceCard({ service, index, large = false, text = service.short }: { service: Service; index: number; large?: boolean; text?: string }) {
  const Icon = icons[service.icon];
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white sm:p-8",
        large && "lg:min-h-[30rem]",
      )}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        className="object-cover opacity-55 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" aria-hidden />
      <span className="absolute left-7 top-7 font-display text-sm text-white/50 sm:left-8 sm:top-8">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute right-7 top-7 grid size-11 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:right-8 sm:top-8">
        <ArrowUpRight className="size-5" aria-hidden />
      </span>
      <div className="relative">
        <Icon className="mb-5 size-7 text-gold" aria-hidden />
        <h3 className={cn("font-display leading-tight", large ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.7rem]")}>{service.name}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{text}</p>
      </div>
    </Link>
  );
}

/** Animated KPI band. `tone="dark"` for navy backgrounds. */
export function MetricsBand({ items = metrics.slice(0, 4), tone = "light" }: { items?: readonly (typeof metrics)[number][]; tone?: "light" | "dark" }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem]", items.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "lg:grid-cols-4", tone === "light" ? "bg-line" : "bg-white/10")}>
      {items.map((m) => (
        <div key={m.label} className={cn("p-6 sm:p-8", tone === "light" ? "bg-paper" : "bg-ink")}>
          <dt className={cn("text-xs uppercase tracking-[0.18em]", tone === "light" ? "text-muted" : "text-white/50")}>{m.label}</dt>
          <dd className={cn("mt-3 font-display text-4xl tracking-tight sm:text-5xl", tone === "light" ? "text-ink" : "text-white")}>
            <CountUp value={m.value} suffix={m.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

const stepSurface = ["bg-sand/40", "bg-sand/75", "bg-sand", "bg-sand/40"];

export function ProcessSteps() {
  return (
    <ol className="grid gap-5 sm:grid-cols-2">
      {processSteps.map((s, i) => (
        <li
          key={s.title}
          className={cn(
            "group flex min-h-[17rem] flex-col justify-between rounded-[1.75rem] p-8 transition-all duration-300 hover:shadow-[0_20px_50px_-35px_rgb(11_27_51/0.25)] sm:min-h-[19rem] sm:p-10",
            stepSurface[i % stepSurface.length],
          )}
        >
          <div>
            <h3 className="text-xl font-semibold leading-snug text-ink sm:text-[1.45rem]">{s.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-[0.95rem]">{s.text}</p>
          </div>
          <span className="mt-10 font-display text-6xl leading-none text-copper-light/60 transition-colors duration-300 group-hover:text-copper/75 sm:text-7xl">
            {String(i + 1).padStart(2, "0")}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function PillarsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((p, i) => {
        const Icon = icons[p.icon];
        return (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="h-full rounded-[1.5rem] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgb(11_27_51/0.35)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink text-gold">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-6 font-display text-2xl text-ink">{p.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm text-muted">
                    <Check className="size-4 text-copper" aria-hidden /> {pt}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export function CityGrid({ limit, homeNotes = false }: { limit?: number; homeNotes?: boolean }) {
  return <CityCarousel limit={limit} homeNotes={homeNotes} />;
}

/** "Recommended services" chips linking to each service page. */
export function RecommendedServices({ slugs }: { slugs: readonly ServiceSlug[] }) {
  return (
    <div className="mt-8 border-t border-line pt-6">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Recommended services</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {slugs.map((slug) => (
          <li key={slug}>
            <Link href={`/services/${slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm text-ink hover:border-copper hover:text-copper">
              {services.find((s) => s.slug === slug)?.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

