import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { getService, serviceToEnquiry, services } from "@/lib/content";
import { ServiceCard } from "@/components/blocks";
import { EnquirySection } from "@/components/enquiry-section";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return service ? { title: service.name, description: service.short } : {};
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = icons[service.icon];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={service.headline}
        intro={service.summary}
        image={service.image}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      >
        {/* <ButtonLink href="#enquire" variant="light">
          {service.heroCta}
        </ButtonLink> */}
      </PageHero>

      {/* Outcomes strip: same look as the services index strip, without its link arrows */}
      <section className="border-b border-line bg-white">
        <Container>
          <ul
            className={cn(
              "grid gap-px bg-line",
              service.outcomes.length > 3
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "md:grid-cols-3",
            )}
          >
            {service.outcomes.map((o) => {
              const OutcomeIcon = icons[o.icon];
              return (
                <li
                  key={o.text}
                  className="flex items-center gap-5 bg-white px-5 py-7 md:flex-col md:items-start md:gap-7 md:px-7 md:py-10 lg:py-12"
                >
                  <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-ink text-gold">
                    <OutcomeIcon className="size-8" aria-hidden />
                  </span>
                  <span className="font-display text-2xl leading-tight tracking-tight text-ink text-balance xl:text-3xl">
                    {o.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="grid size-14 place-items-center rounded-2xl bg-ink text-gold">
              <Icon className="size-6" aria-hidden />
            </span>
            <SectionHeading
              className="mt-8"
              eyebrow="What’s included"
              title={service.capabilitiesTitle}
            />
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:block">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="35vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {service.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.08}>
                <article className="h-full rounded-[1.5rem] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgb(11_27_51/0.35)]">
                  <span className="font-display text-5xl text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal className="sm:col-span-2">
              <div className="rounded-[1.5rem] bg-ink p-8 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  Ideal for
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.idealFor.map((x) => (
                    <li
                      key={x}
                      className="rounded-full border border-white/20 px-4 py-2 text-sm"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* <div className="bg-sand/40">
        <EnquirySection
          eyebrow={service.enquiryEyebrow}
          title={<>Tell us about <span className="italic text-copper">your requirements.</span></>}
          intro="Share your requirements, and our team will contact you within 24 hours to discuss suitable options."
          defaultType={serviceToEnquiry[service.slug]}
          formVariant="service"
        />      </div>
*/}
      <section className="py-0 sm:py-0">
        <Container className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-dashed border-copper/40 bg-sand/40 p-8 sm:p-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              Looking for a warehouse in another city?
            </h2>
            <p className="mt-4 text-muted">
              Tell us about your requirements. Share your requirements, and our
              team will contact you within 24 hours to discuss suitable options.
            </p>
          </div>
          <ButtonLink href="/contact?type=find-space" className="shrink-0">
            Enquire{" "}
          </ButtonLink>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Explore more services"
            title="Other services"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard
                key={s.slug}
                service={s}
                index={services.indexOf(s)}
                text={s.related}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
