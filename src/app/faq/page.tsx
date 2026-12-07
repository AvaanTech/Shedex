import type { Metadata } from "next";
import { MessageCircleQuestion } from "lucide-react";
import { faqs, images, type Faq } from "@/lib/content";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about finding, renting and listing warehouses with ShedEx.",
};

const categories = [...new Set(faqs.map((f) => f.category))] as Faq["category"][];
const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        eyebrow="FAQ"
        title={<>Have questions? <span className="italic text-gold">We’ve got answers.</span></>}
        intro="Everything you need to know about finding, renting and listing warehouses with ShedEx."
        image={images.boxes}
        crumbs={[{ label: "FAQ" }]}
      />

      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {categories.map((c) => (
                <li key={c}>
                  <a href={`#${slug(c)}`} className="block rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-copper hover:text-copper lg:rounded-xl lg:border-0 lg:px-3 lg:hover:bg-white">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="space-y-16">
            {categories.map((c) => (
              <div key={c} id={slug(c)} className="scroll-mt-28">
                <h2 className="mb-2 font-display text-3xl text-ink">{c}</h2>
                <FaqAccordion items={faqs.filter((f) => f.category === c)} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-ink p-8 text-white sm:p-14 lg:flex-row lg:items-center">
            <div className="flex gap-5">
              <MessageCircleQuestion className="size-10 shrink-0 text-gold" aria-hidden />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl">Didn’t find what you’re looking for?</h2>
                <p className="mt-3 max-w-xl text-white/70">Our customer team is happy to help with anything else — just ask.</p>
              </div>
            </div>
            <ButtonLink href="/contact" variant="light" className="shrink-0">Contact support</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
