"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowRight, BriefcaseBusiness, ChevronDown, Clock, LayoutGrid, MapPin, Search, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import { experienceBands, formatExperience, type Job } from "@/lib/careers";
import { cn } from "@/lib/utils";
import { ApplyMenu } from "./apply-menu";
import { icons } from "./icons";
import { JobDetailsModal } from "./job-details-modal";
import { ButtonLink } from "./ui";

const ALL = "";

const emptyFilters = { query: "", location: ALL, experience: ALL, employmentType: ALL, newOnly: false };
type Filters = typeof emptyFilters;

const unique = (values: string[]) => [...new Set(values)];

function matches(job: Job, f: Filters): boolean {
  const haystack = [job.title, job.department, job.summary, ...job.locations, ...job.responsibilities, ...job.requirements].join(" ").toLowerCase();
  const terms = f.query.toLowerCase().split(/\s+/).filter(Boolean);
  const band = experienceBands.find((b) => b.value === f.experience);
  return (
    terms.every((t) => haystack.includes(t)) &&
    (f.location === ALL || job.locations.includes(f.location)) &&
    (!band || (job.experience.min <= band.max && job.experience.max >= band.min)) &&
    (f.employmentType === ALL || job.employmentType === f.employmentType) &&
    (!f.newOnly || !!job.isNew)
  );
}

const control =
  "h-12 w-full rounded-full! border border-line bg-white pl-11 text-base text-ink transition-colors placeholder:text-muted hover:border-copper/50 focus:border-copper outline-none! focus:ring-4 focus:ring-copper/10 sm:text-sm";

function FilterSelect({ label, icon: Icon, value, onChange, children }: {
  label: string;
  icon: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-copper" aria-hidden />
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={cn(control, "cursor-pointer appearance-none truncate pr-10 font-medium")}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-full border px-5 text-sm font-medium transition-colors",
        active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-copper hover:text-copper",
      )}
    >
      {children}
    </button>
  );
}

function JobCard({ job, onViewDetails }: { job: Job; onViewDetails: (job: Job) => void }) {
  const Icon = icons[job.icon];
  const meta = [
    { icon: MapPin, label: "Location", value: job.locations.join(" / ") },
    { icon: BriefcaseBusiness, label: "Employment type", value: job.employmentType },
    { icon: Clock, label: "Experience", value: formatExperience(job.experience) },
  ];
  return (
    <article className="relative flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_20px_50px_-35px_rgb(11_27_51/0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_24px_60px_-30px_rgb(11_27_51/0.35)] sm:p-7 lg:p-6 xl:p-8">
      <div className="flex items-start gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sand text-copper">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl  text-ink text-pretty">{job.title}</h3>
        </div>
      </div>

      <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink/80">
        {meta.map(({ icon: MetaIcon, label, value }) => (
          <div key={label} className="flex items-center gap-1.5">
            <dt>
              <MetaIcon className="size-3.5 text-copper" aria-hidden />
              <span className="sr-only">{label}</span>
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{job.summary}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6">
        <button
          type="button"
          onClick={() => onViewDetails(job)}
          aria-label={`View details: ${job.title}`}
          className="group inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 after:rounded-[1.5rem] hover:text-copper"
        >
          View Details
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
        {/* Sits above the "View Details" overlay that makes the whole card clickable. */}
        <ApplyMenu job={job} variant="outline" className="z-10 ml-auto" />
      </div>
    </article>
  );
}

/** Searchable, filterable list of open roles. All filtering is client-side over the static list. */
export function JobBoard({ jobs }: { jobs: Job[] }) {
  const panelId = useId();
  const [department, setDepartment] = useState(ALL);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const update = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));
  const reset = () => {
    setFilters(emptyFilters);
    setDepartment(ALL);
  };

  const filtered = jobs.filter((j) => matches(j, filters));
  const visible = filtered.filter((j) => department === ALL || j.department === department);
  const panelCount = Number(filters.employmentType !== ALL) + Number(filters.newOnly);

  const tabs = [
    { value: ALL, label: "View All", icon: LayoutGrid, count: filtered.length },
    ...unique(jobs.map((j) => j.department)).map((d) => ({
      value: d,
      label: d,
      icon: icons[jobs.find((j) => j.department === d)!.icon],
      count: filtered.filter((j) => j.department === d).length,
    })),
  ];

  return (
    <div>
      <div>
        <h2 className="font-display text-[clamp(1.75rem,1.2rem+2vw,2.9rem)] leading-[1.08] tracking-tight text-ink sm:whitespace-nowrap">
          Explore our <span className="italic text-copper">Current Job Openings.</span>
        </h2>
      </div>

      <p role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? "role" : "roles"} found
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((job) => (
            <li key={job.slug}>
              <JobCard job={job} onViewDetails={setSelectedJob} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-[1.5rem] border border-dashed border-copper/40 bg-sand/40 px-6 py-14 text-center">
          <h3 className="font-display text-2xl text-ink">{jobs.length > 0 ? "No roles match your search." : "No open roles right now."}</h3>
          <p className="mx-auto mt-3 max-w-md text-muted">
            {jobs.length > 0 ? "Try different filters, or introduce yourself" : "Introduce yourself"} and we’ll keep you in mind for future openings.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {jobs.length > 0 && (
              <button type="button" onClick={reset} className="rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy">
                Clear filters
              </button>
            )}
            <ButtonLink href="/contact?type=careers" variant="ghost">Get in touch</ButtonLink>
          </div>
        </div>
      )}

      <JobDetailsModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
}
