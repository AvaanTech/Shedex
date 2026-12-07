import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { company, services } from "@/lib/content";
import { Container } from "./ui";
import { Logo } from "./logo";

const columns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/about#careers" },
      { label: "Our network", href: "/network" },
      { label: "Solutions", href: "/solutions" },
      { label: "For landlords", href: "/list-your-warehouse" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms of service", href: "/legal#terms" },
      { label: "Privacy policy", href: "/legal#privacy" },
      { label: "Refund policy", href: "/legal#refunds" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="blueprint absolute inset-0 opacity-60" aria-hidden />
      <Container className="relative">
        <div className="grid gap-10 border-b border-white/10 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <p className="max-w-xl font-display text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.05] tracking-tight">
            Warehousing, simplified. <span className="italic text-gold">Services, amplified.</span>
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact?type=find-space" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-gold">
              Find a warehouse <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link href="/list-your-warehouse" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-ink">
              List your space
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{company.tagline}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              <li>
                <a href={company.phoneHref} className="inline-flex items-center gap-3 hover:text-gold">
                  <Phone className="size-4 text-gold" aria-hidden /> {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 hover:text-gold">
                  <Mail className="size-4 text-gold" aria-hidden /> {company.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <Clock className="size-4 text-gold" aria-hidden /> {company.hours}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-gold" aria-hidden /> {company.region}
              </li>
            </ul>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ShedEx. All rights reserved.</p>
          <p>Imagery courtesy of Unsplash contributors.</p>
        </div>
      </Container>
    </footer>
  );
}
