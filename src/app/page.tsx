import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building, PackageSearch, Quote, ShieldCheck } from "lucide-react";
import { audiences, faqs, images, metrics, services } from "@/lib/content";
import { AudienceTabs } from "@/components/audience-tabs";
import { CityGrid, MetricsBand, PillarsGrid, ProcessSteps, ServiceCard } from "@/components/blocks";
import { CountUp } from "@/components/count-up";
import { EnquirySection } from "@/components/enquiry-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";

const sectors = ["Manufacturing", "FMCG", "E-commerce", "Pharma", "Automotive", "Retail", "3PL", "Electronics", "Agri & Food", "Textiles"];

function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-14 pt-32 text-white sm:pb-20">
      <Image src={images.hero} alt="Long aisle of high-bay warehouse racking" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" aria-hidden />

      <Container className="grid items-end gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <Reveal>
          <Eyebrow tone="light">India’s warehousing platform</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.9rem,1.2rem+6.4vw,7rem)] leading-[0.95] tracking-[-0.025em] text-balance">
            Warehousing, simplified.
            <br />
            <span className="italic text-gold">Services, amplified.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Real-time visibility of warehouse space across 50+ cities — and the manpower, co-loading and CAPEX support to run it. One
            platform for businesses that need space and owners who have it.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact?type=find-space" variant="light">Find a warehouse</ButtonLink>
            <ButtonLink href="/list-your-warehouse" variant="outline-light">List your space</ButtonLink>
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

function SectorMarquee() {
  return (
    <div className="overflow-hidden border-b border-line bg-sand/60 py-5" aria-label="Sectors we support">
      <div className="flex w-max animate-marquee gap-12 pr-12">
        {[...sectors, ...sectors].map((s, i) => (
          <span key={i} aria-hidden={i >= sectors.length} className="flex items-center gap-12 whitespace-nowrap font-display text-xl text-ink/60">
            {s} <span className="size-1.5 rounded-full bg-copper" />
          </span>
        ))}
      </div>
    </div>
  );
}

function TwoPaths() {
  const paths = [
    {
      icon: PackageSearch,
      kicker: "For businesses",
      title: "Need space?",
      text: "Tell us your city, size and infrastructure needs. Get a verified shortlist, site visits arranged, and services ready to plug in.",
      href: "/contact?type=find-space",
      cta: "Find a warehouse",
      image: images.floor,
    },
    {
      icon: Building,
      kicker: "For owners",
      title: "Have space?",
      text: "List your warehouse free for three months and reach 300+ active businesses. A dedicated manager handles the rest.",
      href: "/list-your-warehouse",
      cta: "List your warehouse",
      image: images.roofAerial,
    },
  ];
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Two sides, one platform"
          title={<>Bridging the gap between those who <span className="italic text-copper">need</span> storage and those who <span className="italic text-copper">offer</span> it.</>}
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
            eyebrow="What we do"
            title="Everything a warehouse needs, under one roof."
            intro="Find the space, staff it, share it, equip it — or let us design something entirely around you."
          />
          <ButtonLink href="/services" variant="ghost" className="shrink-0">All services</ButtonLink>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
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
        <SectionHeading eyebrow="How it works" title="From requirement to move-in, in four steps." />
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
          title="Built for every link in the supply chain."
          intro="Every warehouse on ShedEx meets high standards for infrastructure — ventilation, lighting and security — whoever you are."
        />
        <div className="mt-14">
          <AudienceTabs items={audiences} />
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
            title="Where India moves, we’re already there."
            intro="Strong presence in the country’s key logistics corridors — and growing across 50+ cities and 500+ pincodes."
          />
          <ButtonLink href="/network" variant="ghost" className="shrink-0">Explore the network</ButtonLink>
        </div>
        <div className="mt-14">
          <CityGrid limit={3} />
        </div>
      </Container>
    </section>
  );
}

function WhyShedex() {
  return (
    <section className="bg-sand/50 py-24 sm:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="Why ShedEx" title="Four promises we keep, every time." />
        <div className="mt-14">
          <PillarsGrid />
        </div>
      </Container>
    </section>
  );
}

function FounderNote() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <figure className="grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem]">
              <Image src="/team/ceo.jpg" alt="Rajesh Sharma, CEO of ShedEx" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
            </div>
            <div>
              <Quote className="size-12 text-copper" aria-hidden />
              <blockquote className="mt-6 font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.6rem)] leading-snug tracking-tight text-ink text-balance">
                Our mission is simple but powerful — to transform the warehousing landscape by bridging the gap between those who need storage
                and those who offer it.
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-copper" aria-hidden />
                <span>
                  <span className="block font-semibold text-ink">Rajesh Sharma</span>
                  <span className="text-sm text-muted">Chief Executive Officer, ShedEx</span>
                </span>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

function FaqPreview() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Questions" title="Good questions, straight answers." />
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="size-4 text-copper" aria-hidden /> Verified listings · Transparent terms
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
      <SectorMarquee />
      <TwoPaths />
      <ServicesBento />
      <HowItWorks />
      <WhoWeServe />
      <Numbers />
      <NetworkTeaser />
      <WhyShedex />
      <FounderNote />
      <FaqPreview />
      <EnquirySection />
    </>
  );
}
