import type { Metadata } from "next";
import { images } from "@/lib/content";
import { EnquirySection } from "@/components/enquiry-section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ShedEx team to discuss your warehouse requirements, list your property or explore our services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={<>Let’s talk <span className="italic text-gold">warehousing.</span></>}
        intro="Get in touch with the ShedEx team to discuss your warehouse requirements. We’ll guide you through the next steps."
        image={images.handshake}
        crumbs={[{ label: "Contact" }]}
      />

      <EnquirySection
        eyebrow="Get in touch"
        title={<>Tell us <span className="italic text-copper">your requirement.</span></>}
        intro="Share a few details, and a ShedEx expert will call you within 24 hours with warehouse options that match your needs."
        fromQuery
      />
    </>
  );
}
