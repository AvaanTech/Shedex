import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Quote, Target } from "lucide-react";
import { images } from "@/lib/content";
import { LogoMarquee } from "@/components/logo-marquee";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ShedEx is redefining India’s warehousing landscape — connecting businesses with the right storage and helping owners maximise the value of their spaces.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Warehouse solutions{" "}
            <span className="italic text-gold">
              for businesses across India.
            </span>
          </>
        }
        intro="We make it easier for businesses across India to find the right warehouse space and operational support."
        image={images.meeting}
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Better warehousing through stronger partnerships."
            />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                ShedEx is redefining warehousing in India by providing
                businesses with warehouse space suited to their requirements,
                supported by essential operational services.
              </p>
              <p>
                Whether a business requires a compact storage unit or large,
                high-capacity space, ShedEx ensures a simple and efficient
                process from start to finish.
              </p>
            </div>
          </div>
          <Reveal className="grid grid-cols-5 grid-rows-6 gap-4">
            <div className="relative col-span-3 row-span-6 min-h-80 overflow-hidden rounded-[1.75rem]">
              <Image
                src={images.ourstorylarge}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-[1.75rem]">
              <Image
                src={images.ourstorysmall}
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 flex flex-col justify-end rounded-[1.75rem] bg-ink p-5 text-white">
              <p className="font-display text-4xl">50+</p>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                Cities
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-5 lg:grid-cols-2">
          {[
            {
              icon: Target,
              label: "Our mission",
              text: "To build a leading warehouse search platform in India that helps businesses find available warehouse space and essential support services across PIN codes through a single search.",
            },
            {
              icon: Eye,
              label: "Our vision",
              text: "To build a future where finding and using warehouse space in India is as simple as booking a service, enabling businesses of every size to grow without storage constraints.",
            },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <article
                className={
                  i === 0
                    ? "h-full rounded-[2rem] bg-ink p-10 text-white sm:p-12"
                    : "h-full rounded-[2rem] bg-sand p-10 text-ink sm:p-12"
                }
              >
                <Icon
                  className={
                    i === 0 ? "size-8 text-gold" : "size-8 text-copper"
                  }
                  aria-hidden
                />
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">
                  {label}
                </p>
                <p className="mt-4 font-display text-2xl leading-snug sm:text-[1.7rem]">
                  {text}
                </p>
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
              <Image
                src="/team/ceo.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="self-center">
            <SectionHeading
              eyebrow="From our founder"
              title="Making Warehousing Easier for Every Business"
            />
            <Quote className="mt-10 size-10 text-copper" aria-hidden />
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              Over the years, while working in operations at Amazon, RIVIGO, and
              most recently Delhivery, I encountered the same challenge
              repeatedly: finding the right warehouse in India takes too much
              time and effort. That&apos;s why we started ShedEx. We envisioned
              one platform where businesses could search by PIN code, find
              warehouse space that meets their needs, and access manpower,
              equipment, technology, and distribution support. Our goal is
              simple: to be a warehousing partner you can trust, offering clear
              terms, flexible options, and dependable service.
            </p>
            <p className="mt-8 font-semibold text-ink">
              Aditya Swain{" "}
              <span className="font-normal text-muted">· Founder</span>
            </p>
          </div>
        </Container>
      </section>

      <LogoMarquee />
    </>
  );
}
