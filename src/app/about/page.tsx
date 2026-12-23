import type { Metadata } from "next";
import Image from "next/image";
import { Check, Eye, Quote, Target } from "lucide-react";
import { careerPerks, images, leadership } from "@/lib/content";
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
        title={<>Warehouse solutions <span className="italic text-gold">for businesses across India.</span></>}
        intro="We connect businesses with the right warehouse spaces and help property owners make the most of their properties."
        image={images.meeting}
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title="Better warehousing through stronger partnerships." />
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
            { icon: Target, label: "Our mission", text: "To build a leading warehouse search platform in India, helping businesses find available warehouse space and the services they need, across PIN codes, through a single search." },
            { icon: Eye, label: "Our vision", text: "To become India's most trusted warehousing platform, making it easy to find and book warehouse space, list properties and access manpower, equipment, technology and distribution support on a pay-as-you-use basis." },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <article className={i === 0 ? "h-full rounded-[2rem] bg-ink p-10 text-white sm:p-12" : "h-full rounded-[2rem] bg-sand p-10 text-ink sm:p-12"}>
                <Icon className={i === 0 ? "size-8 text-gold" : "size-8 text-copper"} aria-hidden />
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">{label}</p>
                <p className="mt-4 font-display text-2xl leading-snug sm:text-[1.7rem]">{text}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Founder message */}
      <section className="border-y border-line bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              {/* TODO(marketing): stock photo, not Aditya Swain. Replace with a real headshot before launch. */}
              <Image src="/team/ceo.jpg" alt="" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="self-center">
            <SectionHeading eyebrow="From our founder" title="Making Warehousing Easier for Every Business" />
            <Quote className="mt-10 size-10 text-copper" aria-hidden />
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              Finding the right warehouse in India can be time-consuming and complex. ShedEx aims to simplify this process by bringing warehouse
              discovery and support services together on one platform. Businesses can search by Pincode to explore available warehouse spaces and
              access manpower, equipment, technology, and distribution support. Warehouse owners can list their properties and connect with
              potential tenants. Our goal is to build a trusted warehousing platform that prioritizes transparency, flexibility, and reliable service
            </p>
            <p className="mt-8 font-semibold text-ink">
              Aditya Swain <span className="font-normal text-muted">· Founder</span>
            </p>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Meet the team behind ShedEx."
            intro="Our team brings extensive warehousing experience and dedicated support to every customer we serve."
          />
          <ul className="mt-14 grid grid-cols-2 gap-5">
            {leadership.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 0.06}>
                  {/* Initials until real headshots are supplied. */}
                  <div className="grid aspect-[3/4] place-items-center sm:aspect-[4/3] rounded-[1.5rem] bg-sand font-display text-6xl text-copper" aria-hidden>
                    {m.name.split(" ").map((w) => w[0]).join("")}
                  </div>
                  <h3 className="mt-4 font-semibold text-ink">{m.name}</h3>
                  <p className="text-sm text-muted">{m.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Careers */}
      <section id="careers" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Careers"
              title="Help shape the future of warehousing and logistics."
              intro="Join us in making warehouse discovery and access simpler. We welcome fresh ideas, relevant skills and a collaborative approach."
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
    </>
  );
}
