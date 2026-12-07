import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Cctv, Flame, Lightbulb, ParkingSquare, Truck, Wind } from "lucide-react";
import { audiences, images, services } from "@/lib/content";
import { CtaBand } from "@/components/blocks";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Warehousing solutions for B2B transport partners, B2C fleet owners, D2C brands and landlords across India.",
};

const recommended: Record<string, string[]> = {
  b2b: ["warehouse-search", "manpower-support", "capex-support"],
  b2c: ["warehouse-search", "co-loading", "manpower-support"],
  d2c: ["co-loading", "warehouse-search", "customized-solutions"],
  landlords: ["capex-support", "manpower-support"],
};

const standards = [
  { icon: Wind, title: "Proper ventilation" },
  { icon: Lightbulb, title: "Quality lighting" },
  { icon: Cctv, title: "24/7 CCTV & access control" },
  { icon: Flame, title: "Fire alarm & sprinklers" },
  { icon: Truck, title: "Truck-ready loading docks" },
  { icon: ParkingSquare, title: "On-site vehicle parking" },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>Whoever you are in the supply chain, <span className="italic text-gold">there’s a ShedEx for you.</span></>}
        intro="Enterprises, fleet operators, fast-growing brands and property owners each need something different from a warehouse. We’ve built a path for each."
        image={images.highway}
        crumbs={[{ label: "Solutions" }]}
      />

      <nav aria-label="Audiences" className="sticky top-18 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <Container>
          <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 py-3 sm:mx-0 sm:px-0">
            {audiences.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-ink/70 hover:bg-white hover:text-ink">
                  {a.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section className="py-24 sm:py-32">
        <Container className="space-y-24 sm:space-y-32">
          {audiences.map((a, i) => (
            <article key={a.id} id={a.id} className="grid scroll-mt-36 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">{a.label}</p>
                <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">{a.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{a.text}</p>
                <ul className="mt-8 space-y-3">
                  {a.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 font-medium text-ink">
                      <span className="grid size-6 place-items-center rounded-full bg-sand text-copper">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">Recommended services</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {recommended[a.id].map((slug) => {
                      const s = services.find((x) => x.slug === slug);
                      return s ? (
                        <li key={slug}>
                          <Link href={`/services/${slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm text-ink hover:border-copper hover:text-copper">
                            {s.name}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
                <ButtonLink href={a.cta.href} className="mt-10">{a.cta.label}</ButtonLink>
              </Reveal>
            </article>
          ))}
        </Container>
      </section>

      <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="blueprint absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHeading
            tone="light"
            eyebrow="The ShedEx standard"
            title="Every listed warehouse is checked against the essentials."
            intro="Whichever path you take, the spaces we put in front of you meet high standards for infrastructure and safety."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {standards.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4 bg-ink p-7">
                <Icon className="size-6 text-gold" aria-hidden />
                <span className="text-lg">{title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </>
  );
}
