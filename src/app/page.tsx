import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Cctv,
  Check,
  FireExtinguisher,
  Lightbulb,
  PackageSearch,
  ShieldCheck,
  SquareParking,
  Truck,
  Warehouse,
  Wind,
} from "lucide-react";
import { audiences, faqs, headline, homeCityList, images, metrics, services } from "@/lib/content";
import { AudienceTabs } from "@/components/audience-tabs";
import { CityGrid, MetricsBand, PillarsGrid, ProcessSteps, RecommendedServices, ServiceCard } from "@/components/blocks";
import { CountUp } from "@/components/count-up";
import { EnquirySection } from "@/components/enquiry-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";

/** Homepage tabs use the homepage copy where marketing wrote one; otherwise the Solutions copy. */
const homeAudiences = audiences.map((a) => ({ ...a, title: a.homeTitle ?? a.title, text: a.homeText ?? a.text }));
const landlords = audiences.find((a) => a.id === "landlords")!;

/** Moved here from the Solutions page. */
const standards = [
  { icon: Wind, title: "Proper ventilation" },
  { icon: Lightbulb, title: "Bright, well light spaces" },
  { icon: Cctv, title: "24x7 CCTV surveillance and access control" },
  { icon: FireExtinguisher, title: "Fire alarm & sprinklers" },
  { icon: Truck, title: "Truck-accessible loading docks" },
  { icon: SquareParking, title: "Parking on site" },
];

function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-14 pt-32 text-white sm:pb-20">
      <Image src={images.hero} alt="Long aisle of high-bay warehouse racking" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" aria-hidden />

      <Container className="grid items-end gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <Reveal>
          <Eyebrow tone="light">One connected platform for warehousing in India</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,1.1rem+5vw,5.75rem)] leading-[0.95] tracking-[-0.025em] text-balance">
            {headline[0]}
            <br />
            <span className="italic text-gold">{headline[1]}</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Find warehouse space and access manpower and distribution support on one connected platform
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact?type=find-space" variant="light">Find warehouse space</ButtonLink>
            <ButtonLink href="/list-your-warehouse" variant="outline-light">List your warehouse</ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="hidden lg:block">
          <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Live network</p>
            <dl className="mt-6 space-y-6">
              {metrics.slice(0, 3).map((m) => (
                <div key={m.label} className="flex items-end justify-between gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                  <dt className="text-sm text-white/70">{m.label}</dt>
                  <dd className="font-display text-4xl">
                    <CountUp value={m.value} suffix={m.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50">
        <ArrowDown className="size-4 animate-bounce" aria-hidden /> Scroll to explore
      </Container>
    </section>
  );
}

function TwoPaths() {
  const paths = [
    {
      icon: PackageSearch,
      kicker: "For businesses",
      title: "Looking for warehouse space?",
      text: "Explore verified warehouse options, schedule site visits and access the operational support your business needs.",
      href: "/contact?type=find-space",
      cta: "Find Warehouse Space",
      image: images.floor,
    },
    {
      icon: Warehouse,
      kicker: "For warehouse owners",
      title: "Have a warehouse to lease?",
      text: "List your warehouse to reach businesses looking for space. Our team will guide you through every step of the listing process.",
      href: "/list-your-warehouse",
      cta: "List Your Warehouse",
      image: images.roofAerial,
    },
  ];
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Built for both sides of warehousing"
          title={<>Connecting businesses <span className="italic text-copper">seeking</span> warehouse space with owners who have space <span className="italic text-copper">available</span>.</>}
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Link href={p.href} className="group grid h-full overflow-hidden rounded-[2rem] border border-line bg-white sm:grid-cols-[1fr_0.85fr]">
                <div className="flex flex-col p-8 sm:p-10">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sand text-copper">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{p.kicker}</p>
                  <h3 className="mt-2 font-display text-4xl text-ink">{p.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-muted">{p.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-ink group-hover:text-copper">
                    {p.cta} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
                <div className="relative min-h-56 overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 22vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServicesBento() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we offer"
            title="Warehouse space and essential operational support, all in one place."
            intro="Find warehouse space and access the operational support you need, including manpower, distribution and CAPEX support."
          />
          <ButtonLink href="/services" variant="ghost" className="shrink-0">All services</ButtonLink>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <ServiceCard service={s} index={i} large={i < 2} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <SectionHeading eyebrow="How it works" title="From requirement to move-in, made simple." />
        <Reveal className="mt-14">
          <ProcessSteps />
        </Reveal>
      </Container>
    </section>
  );
}

function WhoWeServe() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="blueprint absolute inset-0" aria-hidden />
      <Container className="relative">
        <SectionHeading
          tone="light"
          eyebrow="Who we serve"
          title="Warehouse solutions for every link in the supply chain."
          intro="Warehouses listed on ShedEx are assessed for essential infrastructure features, including ventilation, lighting and security."
        />
        <div className="mt-14">
          <AudienceTabs items={homeAudiences} />
        </div>
      </Container>
    </section>
  );
}

function Numbers() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="ShedEx in numbers" title="Scale you can build on." />
        <Reveal className="mt-14 space-y-5">
          <MetricsBand items={metrics.slice(0, 4)} />
          <MetricsBand items={metrics.slice(4)} />
        </Reveal>
      </Container>
    </section>
  );
}

function NetworkTeaser() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our network"
            title="Explore warehouse options across India’s key logistics markets."
            intro="Explore warehouse options across 50+ cities and 500+ PIN codes."
          />
          <ButtonLink href="/network" variant="ghost" className="shrink-0">Explore the network</ButtonLink>
        </div>
        <div className="mt-14">
          <CityGrid limit={3} homeNotes />
        </div>
        <p className="mt-8 text-sm leading-relaxed text-muted">{homeCityList.join(" / ")}</p>
      </Container>
    </section>
  );
}

function WhyShedex() {
  return (
    <section className="bg-sand/50 py-24 sm:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="Why choose ShedEx" title="Why businesses choose ShedEx" />
        <div className="mt-14">
          <PillarsGrid />
        </div>
      </Container>
    </section>
  );
}

/** Landlord block moved here from the Solutions page. */
function ForOwners() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>For warehouse owners</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">{landlords.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{landlords.text}</p>
          <ul className="mt-8 space-y-3">
            {landlords.benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 font-medium text-ink">
                <span className="grid size-6 place-items-center rounded-full bg-sand text-copper">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
          {landlords.recommended && <RecommendedServices slugs={landlords.recommended} />}
          <ButtonLink href={landlords.cta.href} className="mt-10">{landlords.cta.label}</ButtonLink>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={landlords.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** "The ShedEx standard", moved here from the Solutions page. */
function ShedexStandard() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="blueprint absolute inset-0" aria-hidden />
      <Container className="relative">
        <SectionHeading
          tone="light"
          eyebrow="The ShedEx standard"
          title="Every warehouse is checked before it is listed."
          intro="Whether you're looking for space or listing yours, every warehouse on ShedEx must have these basics in place for safety and smooth daily work."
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
  );
}

function FaqPreview() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Questions" title="Your warehouse questions, answered." />
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="size-4 text-copper" aria-hidden /> Verified spaces. Transparent terms.
          </p>
          <div className="mt-8">
            <ButtonLink href="/faq" variant="ghost">View all FAQs</ButtonLink>
          </div>
        </div>
        <FaqAccordion items={faqs.slice(0, 5)} />
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoPaths />
      <ServicesBento />
      <HowItWorks />
      <WhoWeServe />
      <Numbers />
      <NetworkTeaser />
      <WhyShedex />
      <ForOwners />
      <ShedexStandard />
      <FaqPreview />
      <EnquirySection />
    </>
  );
}
