import type { Metadata } from "next";
import { company, images } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Legal Information",
  description: "ShedEx terms of service, privacy policy, refund policy, cookie policy and disclaimers.",
};

// TODO: have counsel review this copy before launch; carried over from the previous site.
const sections = [
  {
    id: "terms",
    title: "Terms of Service",
    items: [
      { h: "Acceptance of terms", p: "By accessing or using ShedEx, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services." },
      { h: "User responsibilities", p: "Users must ensure all information provided to ShedEx is accurate. Misuse of the platform, including fraudulent listings or activity, will lead to suspension or termination." },
      { h: "Warehouse rentals and listings", p: "ShedEx connects businesses with warehouse property owners. While we verify listings, we do not directly oversee rental transactions. Users must independently verify all information and negotiate rental agreements." },
      { h: "Limitation of liability", p: "ShedEx is not liable for any direct, indirect or incidental damages arising from use of our platform. Users should understand all risks associated with renting or listing a property." },
      { h: "Modifications", p: "We may update these terms periodically. Continued use of the site implies acceptance of any updated terms." },
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    items: [
      { h: "Data collection", p: "ShedEx collects personal information such as name and contact details when you submit an enquiry, and usage data to improve your experience." },
      { h: "Data usage", p: "Your information is used to respond to enquiries, personalise your experience and improve our services. We do not share your data with third parties without consent, except where required by law." },
      { h: "Data protection", p: "We use industry-standard security measures to protect your data. No online platform is 100% secure, so we encourage you to take your own precautions too." },
      { h: "Your rights", p: `You may access, modify or delete your personal data at any time by contacting ${company.departmentEmails.privacy}.` },
    ],
  },
  {
    id: "refunds",
    title: "Refund Policy",
    items: [
      { h: "Refund eligibility", p: "Refunds for warehouse rentals are governed by the rental agreement between tenant and landlord. ShedEx is not directly responsible for these refunds but will help mediate disputes where possible." },
      { h: "Listing fees", p: "If you remove a paid listing, contact support for information on potential refunds of listing fees." },
      { h: "Contact for refunds", p: `Email ${company.departmentEmails.refunds}. We aim to process refund requests within 7–10 business days.` },
    ],
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    items: [
      { h: "What cookies are", p: "Cookies are small files stored on your device that help us remember preferences and improve your experience." },
      { h: "Types we use", p: "Essential cookies for site functionality; performance cookies to understand how the site is used; targeting cookies for personalised advertising and conversion tracking. You can disable cookies in your browser settings, though some features may be limited." },
    ],
  },
  {
    id: "other",
    title: "Other Policies",
    items: [
      { h: "Disclaimer", p: "ShedEx connects businesses and property owners; we do not directly manage warehouses or storage spaces. All transactions are at the discretion of the parties involved, and ShedEx disclaims liability for disputes arising from rental agreements." },
      { h: "Intellectual property", p: "All content on ShedEx — text, graphics, logos and images — is the property of ShedEx or its content providers and protected by copyright law. Unauthorised use is prohibited." },
      { h: "Contact", p: `For legal enquiries, email ${company.departmentEmails.legal}.` },
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Legal information"
        intro="The terms, policies and commitments that govern how ShedEx works with you."
        image={images.office}
        crumbs={[{ label: "Legal" }]}
      />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.3fr_1fr] lg:gap-20">
          <nav aria-label="Legal sections" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-copper hover:text-copper lg:rounded-xl lg:border-0 lg:px-3 lg:hover:bg-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl space-y-16">
            {sections.map((s) => (
              <article key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">{s.title}</h2>
                <dl className="mt-8 space-y-6 border-l-2 border-sand pl-6">
                  {s.items.map((it) => (
                    <div key={it.h}>
                      <dt className="font-semibold text-ink">{it.h}</dt>
                      <dd className="mt-1.5 leading-relaxed text-muted">{it.p}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
