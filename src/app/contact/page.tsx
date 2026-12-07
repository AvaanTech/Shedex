import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, contactTopics, images } from "@/lib/content";
import { EnquirySection } from "@/components/enquiry-section";
import { icons } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to ShedEx about finding warehouse space, listing your property, services, partnerships, careers or media.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We’re here to help. <span className="italic text-gold">Let’s talk warehousing.</span></>}
        intro="Connect with us and let’s make your warehousing journey as smooth as possible. Every enquiry gets a specialist reply within 24 hours."
        image={images.handshake}
        crumbs={[{ label: "Contact" }]}
      />

      <EnquirySection
        eyebrow="Send an enquiry"
        title={<>Tell us about your <span className="italic text-copper">requirement.</span></>}
        fromQuery
      />

      <section className="border-t border-line bg-white py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Other ways we can help"
            title="Careers, partnerships, support or press?"
            intro="Pick a topic and we’ll route your message to the right team."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactTopics.map((t, i) => {
              const Icon = icons[t.icon];
              return (
                <Reveal key={t.title} delay={i * 0.06}>
                  <Link
                    href={`/contact?type=${t.type}#enquire`}
                    className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_24px_60px_-30px_rgb(11_27_51/0.35)]"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-ink text-gold">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-ink">{t.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t.text}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-copper">
                      Get in touch <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-12 text-sm text-muted">
            Legal or privacy matters? Write to{" "}
            <a className="font-medium text-ink underline underline-offset-2" href={`mailto:${company.departmentEmails.legal}`}>
              {company.departmentEmails.legal}
            </a>{" "}
            or{" "}
            <a className="font-medium text-ink underline underline-offset-2" href={`mailto:${company.departmentEmails.privacy}`}>
              {company.departmentEmails.privacy}
            </a>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
