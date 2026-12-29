import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { careerHighlights, careerValues, jobs } from "@/lib/careers";
import { company, images } from "@/lib/content";
import { cn } from "@/lib/utils";
import { icons } from "@/components/icons";
import { JobBoard } from "@/components/job-board";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open roles at ShedEx and help build the future of warehousing and logistics in India.",
};

/** Decorative pins scattered over the right of the closing banner. */
const pins = [
  "right-[8%] top-[42%]",
  "right-[14%] top-[14%]",
  "right-[22%] top-[36%]",
  "right-[12%] bottom-[14%]",
  "right-[27%] bottom-[18%]",
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative isolate overflow-hidden bg-ink pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <Image
          src={images.career}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_30%]"
        />
        <div
          className="absolute inset-0 -z-10 bg-ink/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-transparent to-ink/60"
          aria-hidden
        />
        <Container>
          <Reveal>
            <Eyebrow tone="light">Careers at ShedEx</Eyebrow>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.25rem)] leading-[1.04] tracking-tight">
              Help Shape The Future Of
              <br />
              <span className="italic text-gold">Warehousing In India.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              Join a team making warehouse space easier to find and warehouse
              operations simpler for businesses across India.
            </p>
            <span
              className="mt-7 block h-0.5 w-16 rounded-full bg-gold"
              aria-hidden
            />
            <ul className="mt-9 grid max-w-3xl gap-6 sm:grid-cols-3 sm:gap-0">
              {careerHighlights.map((h, i) => {
                const Icon = icons[h.icon];
                return (
                  <li
                    key={h.title}
                    className={cn(
                      "flex gap-4 sm:block sm:pr-6",
                      i > 0 && "sm:border-l sm:border-white/20 sm:pl-6",
                    )}
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h2 className="font-semibold sm:mt-4">{h.title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {h.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Open roles */}
      <section
        id="openings"
        aria-label="Open roles"
        className="scroll-mt-18 py-16 sm:py-20"
      >
        <Container>
          <JobBoard jobs={jobs} />
        </Container>
      </section>

      {/* Why ShedEx */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <Reveal className="rounded-[2rem] border border-line bg-sand/40 px-6 py-12 sm:px-10 sm:py-14">
            <h2 className="text-center font-display text-3xl tracking-tight text-ink sm:text-4xl">
              Why ShedEx?
            </h2>
            <span
              className="mx-auto mt-5 block h-0.5 w-16 rounded-full bg-copper"
              aria-hidden
            />
            <ul className="mt-11 flex flex-wrap justify-center gap-y-10 lg:flex-nowrap">
              {careerValues.map((v, i) => {
                const Icon = icons[v.icon];
                return (
                  <li
                    key={v.title}
                    className={cn(
                      "w-full px-4 text-center sm:w-1/2 lg:w-1/5 lg:px-5",
                      i > 0 && "lg:border-l lg:border-line",
                    )}
                  >
                    <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-copper shadow-[0_10px_30px_-12px_rgb(11_27_51/0.3)]">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-semibold text-ink text-balance">
                      {v.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-muted text-pretty">
                      {v.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Closing banner */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-r from-ink via-navy to-brand p-6 text-white sm:p-10">
            <div className="absolute inset-0 -z-10 hidden xl:block" aria-hidden>
              {pins.map((position) => (
                <MapPin
                  key={position}
                  className={cn("absolute size-5 text-gold/45", position)}
                />
              ))}
            </div>
            <div className="grid items-center gap-8 md:grid-cols-[18rem_1fr] lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <Image
                  src={images.floor}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 18rem, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="max-w-xl">
                <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                  Grow with ShedEx.
                </h2>
                <p className="mt-2 text-lg font-semibold text-gold">
                  {company.tagline}
                </p>
                <p className="mt-4 leading-relaxed text-white/75">
                  Be part of a team making warehousing simpler for businesses across India.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href="#openings" variant="light">
                    View open roles
                  </ButtonLink>
                  <ButtonLink
                    href={`mailto:${company.email}?subject=Careers%20at%20ShedEx`}
                    variant="outline-light"
                    arrow={false}
                  >
                    <Mail className="size-4" aria-hidden /> {company.email}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
