import type { Metadata } from "next";
import Image from "next/image";
import { Check, Sparkles } from "lucide-react";
import { images, landlordBenefits, plans, premiumFeatures } from "@/lib/content";
import { EnquirySection } from "@/components/enquiry-section";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "List Your Warehouse",
  description: "List your warehouse on ShedEx free for three months. Reach verified businesses, boost occupancy and get dedicated landlord support.",
};

const listingSteps = [
  { title: "Share property details", text: "Location, area, docks, floor type and photos — via the form below." },
  { title: "We verify & publish", text: "Our team inspects infrastructure and publishes a polished listing." },
  { title: "Meet qualified tenants", text: "We bring verified businesses, arrange visits and support negotiations." },
];

export default function ListYourWarehousePage() {
  return (
    <>
      <PageHero
        eyebrow="For landlords"
        title={<>Maximise your space. <span className="italic text-gold">Earn effortlessly.</span></>}
        intro="Whether you own a compact storage unit or a large logistics centre, ShedEx connects you with businesses that need it — free for the first three months."
        image={images.roofAerial}
        crumbs={[{ label: "List your warehouse" }]}
      >
        <ButtonLink href="#enquire" variant="light">List my warehouse</ButtonLink>
        <ButtonLink href="#plans" variant="outline-light" arrow={false}>See Premium plans</ButtonLink>
      </PageHero>

      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Why list with ShedEx" title="More visibility. Less vacancy. Zero hassle." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {landlordBenefits.map((b, i) => {
              const Icon = icons[b.icon];
              return (
                <Reveal key={b.title} delay={i * 0.06}>
                  <article className="h-full rounded-[1.5rem] border border-line bg-white p-7">
                    <span className="grid size-12 place-items-center rounded-2xl bg-sand text-copper">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-ink">{b.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{b.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={images.handshake} alt="Landlord and tenant shaking hands" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-paper/95 px-5 py-4 backdrop-blur">
                <p className="font-display text-3xl text-ink">3 months</p>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">Zero listing fees</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="How listing works" title="Live in three simple steps." />
            <ol className="mt-10 space-y-8">
              {listingSteps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.08} className="flex gap-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-copper font-display text-lg text-copper">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1 text-muted">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="plans" className="grain relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="blueprint absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHeading
            tone="light"
            align="center"
            eyebrow="ShedEx Premium"
            title="Go further with Premium."
            intro="Priority visibility, exclusive discounts and insights that keep your warehouse let. Flexible monthly and annual plans."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-[1.75rem] border p-8",
                    p.highlight ? "border-gold bg-white text-ink lg:-translate-y-4" : "border-white/15 bg-white/5",
                  )}
                >
                  {p.highlight && (
                    <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
                      <Sparkles className="size-3.5" aria-hidden /> Most popular
                    </span>
                  )}
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] opacity-70">{p.name}</h3>
                  <p className="mt-5 font-display text-5xl tracking-tight">{p.price}</p>
                  <p className="mt-1 text-sm opacity-70">{p.period}</p>
                  <p className={cn("mt-4 text-sm font-medium", p.highlight ? "text-copper" : "text-gold")}>{p.note}</p>
                  <ul className="mt-8 flex-1 space-y-3 border-t border-current/10 pt-8">
                    {premiumFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Check className={cn("mt-0.5 size-4 shrink-0", p.highlight ? "text-copper" : "text-gold")} aria-hidden />
                        <span className="opacity-85">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href="/contact?type=list-space" variant={p.highlight ? "primary" : "light"} className="mt-8 w-full">
                    Get started
                  </ButtonLink>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-white/50">Prices exclusive of applicable GST.</p>
        </Container>
      </section>

      <EnquirySection
        eyebrow="List your warehouse"
        title={<>Tell us about your <span className="italic text-copper">property.</span></>}
        intro="Share the basics and a landlord specialist will call to verify details and get your listing live."
        defaultType="list-space"
      />
    </>
  );
}
