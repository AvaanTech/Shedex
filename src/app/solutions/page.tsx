import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { audiences, images } from "@/lib/content";
import { RecommendedServices } from "@/components/blocks";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Whether you need to find the right warehouse or list available space, ShedEx connects businesses and warehouse owners on one platform.",
};

/** The Solutions doc keeps only these two; D2C stays a homepage tab and the landlord block moved to the homepage. */
const shown = audiences.filter((a) => a.id === "b2b" || a.id === "b2c");

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title={<>Warehouse solutions <span className="italic text-gold">for businesses and warehouse owners.</span></>}
        intro="Whether you need to find the right warehouse or list available space, ShedEx connects businesses and warehouse owners on one platform."
        image={images.highway}
        crumbs={[{ label: "Solutions" }]}
      />

      <section className="py-24 sm:py-32">
        <Container className="space-y-24 sm:space-y-32">
          {shown.map((a, i) => (
            <article key={a.id} id={a.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6">
                <h2 className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">{a.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{a.text}</p>
                <ul className="mt-8 space-y-3">
                  {a.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 font-medium text-ink">
                      <span className="grid size-6 place-items-center rounded-full bg-sand text-copper">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                {a.recommended && <RecommendedServices slugs={a.recommended} />}
                <ButtonLink href={a.cta.href} className="mt-10">{a.cta.label}</ButtonLink>
              </Reveal>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
