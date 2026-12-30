import type { Metadata } from "next";
import { images, landlordBenefits } from "@/lib/content";
import { EnquirySection } from "@/components/enquiry-section";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "List Your Warehouse",
  description: "List your warehouse on ShedEx. Reach businesses across India, reduce vacancies and get dedicated landlord support.",
};

export default function ListYourWarehousePage() {
  return (
    <>
      <PageHero
        title={<>Turn your available warehouse space <span className="italic text-gold">into an opportunity.</span></>}
        intro="List your available warehouse space and connect with businesses searching for the right location."
        image={images.roofAerial}
        crumbs={[{ label: "List your warehouse" }]}
      >
        <ButtonLink href="#enquire" variant="light">List Your Warehouse</ButtonLink>
      </PageHero>

      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Why list with ShedEx" title="Reach more businesses. Reduce vacancies. Get dedicated support." />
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

      <EnquirySection
        eyebrow="Get in touch"
        title={<>Tell us <span className="italic text-copper">your requirement.</span></>}
        intro="Share a few details, and a ShedEx expert will call you within 24 hours with warehouse options that match your needs."
        defaultType="list-space"
      />
    </>
  );
}
