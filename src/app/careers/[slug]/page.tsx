import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BriefcaseBusiness, Check, Clock, Mail, MapPin } from "lucide-react";
import { applyHref, formatExperience, getJob, jobs } from "@/lib/careers";
import { company, images } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, Container } from "@/components/ui";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  return job ? { title: `${job.title} – Careers`, description: job.summary } : {};
}

export default async function JobPage({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const facts = [
    { icon: MapPin, label: "Location", value: job.locations.join(" / ") },
    { icon: BriefcaseBusiness, label: "Employment type", value: job.employmentType },
    { icon: Clock, label: "Experience", value: formatExperience(job.experience) },
  ];
  const lists = [
    { title: "What you’ll do", items: job.responsibilities },
    { title: "What we’re looking for", items: job.requirements },
  ];
  const mailHref = `mailto:${job.contactEmail ?? company.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;

  return (
    <>
      <PageHero
        eyebrow={job.department}
        title={<span className="block text-[clamp(2.1rem,1.4rem+2.8vw,3.75rem)] leading-[1.08]">{job.title}</span>}
        intro={job.summary}
        image={images.highFive}
        crumbs={[{ label: "Careers", href: "/careers" }, { label: job.title }]}
      >
        <ButtonLink href={applyHref(job)} variant="light">Apply Now</ButtonLink>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div className="space-y-12">
            {lists.map((list) => (
              <div key={list.title}>
                <h2 className="font-display text-3xl tracking-tight text-ink">{list.title}</h2>
                <ul className="mt-6 space-y-4">
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-relaxed text-muted">
                      <Check className="mt-1 size-4 shrink-0 text-copper" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <aside aria-label="Role summary" className="rounded-[1.5rem] border border-line bg-white p-7 lg:sticky lg:top-28 lg:self-start">
            <dl className="space-y-5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4">
                  <span className="row-span-2 grid size-11 place-items-center rounded-full bg-sand text-copper">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted">{label}</dt>
                  <dd className="font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 grid gap-3 border-t border-line pt-7">
              <ButtonLink href={applyHref(job)}>Apply Now</ButtonLink>
              <ButtonLink href={mailHref} variant="ghost" arrow={false}>
                <Mail className="size-4" aria-hidden /> Email your CV
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
