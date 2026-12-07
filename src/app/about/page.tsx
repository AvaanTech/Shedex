import type { Metadata } from "next";
import Image from "next/image";
import { Check, Compass, Quote, Target } from "lucide-react";
import { careerPerks, expertise, images, leadership } from "@/lib/content";
import { CtaBand, MetricsBand } from "@/components/blocks";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description: "ShedEx is redefining India’s warehousing landscape — connecting businesses with the right storage and helping owners maximise the value of their spaces.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ShedEx"
        title={<>Powering warehousing <span className="italic text-gold">across the nation.</span></>}
        intro="We connect businesses with the ideal storage solutions while empowering property owners to maximise the value of their spaces."
        image={images.meeting}
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title="Transforming warehousing, one partnership at a time." />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                At ShedEx, we are redefining the warehousing landscape — connecting businesses with storage that fits their needs, and giving
                property owners a seamless way to rent out their spaces.
              </p>
              <p>
                Whether you’re a small business needing a modest unit, an enterprise needing vast high-capacity space, or a landlord looking to
                reach a broader tenant base, ShedEx simplifies the process from start to finish.
              </p>
            </div>
          </div>
          <Reveal className="grid grid-cols-5 grid-rows-6 gap-4">
            <div className="relative col-span-3 row-span-6 min-h-80 overflow-hidden rounded-[1.75rem]">
              <Image src={images.aisle} alt="" fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover" />
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-[1.75rem]">
              <Image src={images.highFive} alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" />
            </div>
            <div className="col-span-2 row-span-3 flex flex-col justify-end rounded-[1.75rem] bg-ink p-5 text-white">
              <p className="font-display text-4xl">50+</p>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">Cities</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-5 lg:grid-cols-2">
          {[
            { icon: Target, label: "Our mission", title: "Seamless warehousing for businesses & landlords", text: "To simplify the warehousing industry with a one-stop platform where businesses and individuals can seamlessly rent or list warehouse space." },
            { icon: Compass, label: "Our vision", title: "The nation’s most trusted warehouse platform", text: "A future where finding the perfect warehouse — or renting out available space — is as simple and efficient as possible." },
          ].map(({ icon: Icon, label, title, text }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <article className={i === 0 ? "h-full rounded-[2rem] bg-ink p-10 text-white sm:p-12" : "h-full rounded-[2rem] bg-sand p-10 text-ink sm:p-12"}>
                <Icon className={i === 0 ? "size-8 text-gold" : "size-8 text-copper"} aria-hidden />
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">{label}</p>
                <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
                <p className="mt-5 leading-relaxed opacity-75">{text}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* CEO message */}
      <section className="border-y border-line bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/team/ceo.jpg" alt="Rajesh Sharma, Chief Executive Officer" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="self-center">
            <SectionHeading eyebrow="A word from our CEO" title="Strengthening the backbone of business." />
            <Quote className="mt-10 size-10 text-copper" aria-hidden />
            <div className="mt-4 space-y-5 text-lg leading-relaxed text-ink/80">
              <p>
                Our mission is simple but powerful — to transform the warehousing landscape by bridging the gap between those who need storage
                and those who offer it.
              </p>
              <p>We understand the challenges in logistics and storage — from locating the right space to managing rental agreements.</p>
              <p>With every partnership, listing and rental, we aim to strengthen the backbone of businesses across the country.</p>
            </div>
            <p className="mt-8 font-semibold text-ink">
              Rajesh Sharma <span className="font-normal text-muted">· Chief Executive Officer</span>
            </p>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Leadership" title="Meet the people behind ShedEx." intro="Our strength lies in the expertise and dedication of our team." />
          <ul className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-5">
            {leadership.map((m, i) => (
              <li key={m.name} className="group">
                <Reveal delay={(i % 5) * 0.06}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-sand">
                    <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  </div>
                  <h3 className="mt-4 font-semibold text-ink">{m.name}</h3>
                  <p className="text-sm text-muted">{m.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Expertise */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="blueprint absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHeading tone="light" eyebrow="Core expertise" title="United by a common goal." intro="To make ShedEx the go-to platform for reliable, flexible and convenient warehousing." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((e) => {
              const Icon = icons[e.icon];
              return (
                <div key={e.title} className="bg-ink p-8">
                  <Icon className="size-7 text-gold" aria-hidden />
                  <h3 className="mt-6 font-display text-2xl">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{e.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <MetricsBand tone="dark" />
          </div>
        </Container>
      </section>

      {/* Careers */}
      <section id="careers" className="scroll-mt-20 py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Careers"
              title="Build the future of logistics with us."
              intro="We’re more than a rental platform — we’re reshaping how India stores and moves goods. We’re always looking for passionate people ready to contribute their skills, creativity and dedication."
            />
            <ul className="mt-8 space-y-3">
              {careerPerks.map((p) => (
                <li key={p} className="flex items-center gap-3 font-medium text-ink">
                  <Check className="size-4 text-copper" aria-hidden /> {p}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact?type=careers" className="mt-10">Explore careers</ButtonLink>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={images.office} alt="ShedEx team collaborating in the office" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
