import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { images, services } from "@/lib/content";
import { CtaBand, ProcessSteps } from "@/components/blocks";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Warehouse search, manpower support, co-loading, CAPEX support and customised warehousing solutions across India.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Five services. <span className="italic text-gold">One warehousing partner.</span></>}
        intro="Whether you’re searching for space, scaling a workforce or upgrading equipment, ShedEx brings it together — so you deal with one team, not five vendors."
        image={images.portAerial}
        crumbs={[{ label: "Services" }]}
      >
        <ButtonLink href="/contact" variant="light">Talk to a specialist</ButtonLink>
      </PageHero>

      {/* Quick index */}
      <section className="border-b border-line bg-white">
        <Container>
          <ul className="grid divide-y divide-line sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="group flex items-center gap-3 px-2 py-5 text-sm font-semibold text-ink hover:text-copper sm:flex-col sm:items-start sm:px-5 sm:py-7">
                    <Icon className="size-5 text-copper" aria-hidden />
                    {s.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Alternating service rows */}
      <section className="py-24 sm:py-32">
        <Container className="space-y-24 sm:space-y-32">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const flip = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal className={flip ? "lg:order-2" : undefined}>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute left-6 top-6 rounded-full bg-paper/90 px-4 py-2 font-display text-sm text-ink backdrop-blur">
                      {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-gold">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">{s.name}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f.title} className="flex items-start gap-3 text-sm font-medium text-ink">
                        <Check className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden /> {f.title}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="group mt-10 inline-flex items-center gap-2 font-semibold text-ink hover:text-copper">
                    Explore {s.name}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading eyebrow="How we engage" title="A simple process, whichever service you start with." />
          <Reveal className="mt-14">
            <ProcessSteps />
          </Reveal>
        </Container>
      </section>

      <CtaBand title="Not sure which service fits?" text="Describe your challenge — we’ll recommend the right mix of space, people and equipment." />
    </>
  );
}
