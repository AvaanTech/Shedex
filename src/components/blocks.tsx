import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { cities, images, metrics, pillars, processSteps, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";
import { icons } from "./icons";
import { Reveal } from "./reveal";
import { ButtonLink, Container } from "./ui";

/** Photo card linking to a service detail page. */
export function ServiceCard({ service, index, large = false }: { service: Service; index: number; large?: boolean }) {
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
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{service.short}</p>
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

export function ProcessSteps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[1.75rem] bg-line sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <li key={s.title} className="group relative bg-paper p-7 transition-colors hover:bg-white sm:p-8">
          <span className="font-display text-6xl leading-none text-sand transition-colors group-hover:text-copper/25">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-8 text-lg font-semibold text-ink">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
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

export function CityGrid({ limit }: { limit?: number }) {
  const list = limit ? cities.slice(0, limit) : cities;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((c, i) => (
        <Reveal key={c.name} delay={(i % 3) * 0.08}>
          <article className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-ink sm:aspect-[4/4.6]">
            <Image
              src={c.image}
              alt={`${c.name} cityscape`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="font-display text-5xl tracking-tight">
                <CountUp value={c.warehouses} suffix="+" />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Warehouses</p>
              <h3 className="mt-5 text-2xl font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-white/70">{c.note}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** Closing call-to-action band used at the bottom of content pages. */
export function CtaBand({
  title = "Ready to find — or fill — your next warehouse?",
  text = "Talk to a ShedEx specialist today. Shortlists in days, support for the long run.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-white sm:px-14 sm:py-20">
          <Image src={images.ship} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,1.3rem+2.6vw,3.4rem)] leading-[1.05] tracking-tight text-balance">{title}</h2>
            <p className="mt-5 text-white/70 sm:text-lg">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact?type=find-space" variant="light">Find a warehouse</ButtonLink>
              <ButtonLink href="/list-your-warehouse" variant="outline-light">List your space</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

