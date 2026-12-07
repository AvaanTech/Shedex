import type { Metadata } from "next";
import Image from "next/image";
import { MapPinned, Radar, Route, Trees } from "lucide-react";
import { images, metrics } from "@/lib/content";
import { CityGrid, CtaBand, MetricsBand } from "@/components/blocks";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Network",
  description: "5,000+ warehouses across 50+ Indian cities and 500+ pincodes — Mumbai, Delhi NCR, Kolkata, Bangalore, Chennai, Pune and more.",
};

const coverage = [
  { icon: MapPinned, title: "Metro hubs", text: "Deep inventory in India’s six largest logistics markets, close to ports, airports and highways." },
  { icon: Route, title: "Corridor locations", text: "Spaces along key freight corridors for faster line-haul and regional distribution." },
  { icon: Trees, title: "Urban & rural spaces", text: "From city-edge fulfilment centres to large rural parks with room to expand." },
  { icon: Radar, title: "Real-time visibility", text: "Live utilisation data so availability reflects what’s actually open today." },
];

export default function NetworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our network"
        title={<>A national footprint, <span className="italic text-gold">built city by city.</span></>}
        intro="5,000+ listed warehouses across 50+ cities and 500+ pincodes — giving you options wherever your customers, suppliers or ports are."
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

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            eyebrow="Cities we serve"
            title="Our strongest markets."
            intro="Each city has a dedicated on-ground team for site visits, verification and landlord relationships."
          />
          <div className="mt-14">
            <CityGrid />
          </div>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-[2rem]">
              <Image src={images.portAerial} alt="Aerial view of a container port" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Coverage" title="Beyond the metros." />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {coverage.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <Icon className="size-6 text-copper" aria-hidden />
                  <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-dashed border-copper/40 bg-sand/40 p-8 sm:p-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">Don’t see your city?</h2>
            <p className="mt-4 text-muted">
              We’re expanding every quarter. Tell us where you need space — our team sources options beyond the listed network through
              customised requests.
            </p>
          </div>
          <ButtonLink href="/contact?type=custom" className="shrink-0">Request a location</ButtonLink>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
