import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { images, metrics } from "@/lib/content";
import { CityCarousel, MetricsBand } from "@/components/blocks";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Network",
  description: "5,000+ warehouses across 50+ Indian cities and 500+ PIN codes — Mumbai, Delhi NCR, Kolkata, Bengaluru, Chennai, Pune and more.",
};

export default function NetworkPage() {
  return (
    <>
      <PageHero
        title={<>A nationwide warehouse network, <span className="italic text-gold">built city by city.</span></>}
        intro="Explore 5,000+ listed warehouses across 50+ cities and 500+ PIN codes."
        image={images.containersDark}
        crumbs={[{ label: "Network" }]}
      />

      <section className="relative -mt-12 pb-24 sm:pb-32">
        <Container>
          <Reveal className="space-y-px overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_rgb(11_27_51/0.5)]">
            <MetricsBand items={metrics.slice(0, 4)} tone="dark" />
          </Reveal>
        </Container>
      </section>

      <section className="pb-18 sm:pb-18">
        <Container>
          <SectionHeading
            eyebrow="Cities we serve"
            title="Explore our key markets."
            intro="Explore available warehouses in key cities, with on-ground teams supporting site visits, verification and landlord coordination."
          />
          <div className="mt-10">
            <CityCarousel />
          </div>
         {/* <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moreCities.map((c, i) => (
              <li key={c.name}>
                <Reveal delay={(i % 3) * 0.06} className="h-full rounded-[1.5rem] border border-line bg-white p-7">
                  <MapPin className="size-5 text-copper" aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold text-ink">{c.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{c.note}</p>
                </Reveal>
              </li>
            ))}
          </ul>*/}
        </Container>
      </section>

      <section className="pb-14 sm:pb-14">
        <Container className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-dashed border-copper/40 bg-sand/40 p-8 sm:p-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">Looking for a warehouse in another city?</h2>
            <p className="mt-4 text-muted">Tell us where you need warehouse space, and our team will review your request.</p>
          </div>
          <ButtonLink href="/contact?type=find-space" className="shrink-0">Request a location</ButtonLink>
        </Container>
      </section>
    </>
  );
}
