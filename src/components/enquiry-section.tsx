import { Suspense } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { company } from "@/lib/content";
import { Container, SectionHeading } from "./ui";
import { EnquiryForm, EnquiryFormFromQuery, type FormVariant } from "./enquiry-form";

interface EnquirySectionProps {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  defaultType?: string;
  /** Label set for the form fields. */
  formVariant?: FormVariant;
  /** Read `?type=` from the URL (contact page). */
  fromQuery?: boolean;
}

/** The site's single conversion point: lead form + direct contact channels. Defaults are the homepage copy. */
export function EnquirySection({
  id = "enquire",
  eyebrow = "Let’s get connected",
  title = (
    <>
      Tell us your requirement. <span className="italic text-copper">We’ll help you find the right solution.</span>
    </>
  ),
  intro = "Share a few details about your requirements, and a ShedEx specialist will contact you within 24 hours with suitable options.",
  defaultType,
  formVariant = "general",
  fromQuery = false,
}: EnquirySectionProps) {
  const channels = [
    { icon: Phone, label: "Call us", value: company.phone, href: company.phoneHref },
    { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
    { icon: Clock, label: "Business hours", value: company.hours },
  ];

  return (
    <section id={id} className="scroll-mt-24 py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sand text-copper">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-ink hover:text-copper">{value}</a>
                  ) : (
                    <p className="font-semibold text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-[2rem] border border-line bg-white/70 p-6 shadow-[0_30px_80px_-40px_rgb(11_27_51/0.35)] backdrop-blur sm:p-10">
          {fromQuery ? (
            <Suspense fallback={<EnquiryForm defaultType={defaultType} variant={formVariant} />}>
              <EnquiryFormFromQuery fallbackType={defaultType} variant={formVariant} />
            </Suspense>
          ) : (
            <EnquiryForm defaultType={defaultType} variant={formVariant} />
          )}
        </div>
      </Container>
    </section>
  );
}
