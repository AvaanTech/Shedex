"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BriefcaseBusiness, Check, Clock, GraduationCap, MapPin, X } from "lucide-react";
import { formatExperience, getContactEmail, type Job } from "@/lib/careers";
import { ApplyMenu } from "./apply-menu";
import { icons } from "./icons";

interface JobDetailsModalProps {
  job: Job | null;
  onClose: () => void;
}

/** Accessible modal displaying full role details without leaving the careers page. */
export function JobDetailsModal({ job, onClose }: JobDetailsModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!job) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [job, onClose]);

  const Icon = job ? icons[job.icon] : null;
  const meta = job
    ? [
        { icon: MapPin, label: "Location", value: job.locations.join(" / ") },
        { icon: BriefcaseBusiness, label: "Employment type", value: job.employmentType },
        { icon: Clock, label: "Experience", value: `${formatExperience(job.experience)} preferred` },
        ...(job.qualification ? [{ icon: GraduationCap, label: "Qualification", value: job.qualification }] : []),
      ]
    : [];
  const contactEmail = job ? getContactEmail(job) : "";
  const mailHref = job ? `mailto:${contactEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}` : "";

  return (
    <AnimatePresence>
      {job && Icon && (
        <motion.div
          key="job-modal-backdrop"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={job.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start gap-4 border-b border-line px-6 py-5 sm:px-8 sm:py-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand text-copper">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="text-xs font-semibold text-copper sm:text-sm">{job.department}</p>
                  {job.isNew && (
                    <span className="rounded-md bg-sand px-2 py-0.5 text-[0.65rem] font-bold uppercase leading-none tracking-wider text-copper">
                      New
                    </span>
                  )}
                </div>
                <h2 id={titleId} className="mt-1 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-[1.85rem]">
                  {job.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close job details"
                className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-sand/70 hover:text-ink"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 [scrollbar-color:var(--color-copper-light)_transparent] [scrollbar-width:thin]">
              <dl className="flex flex-wrap gap-2.5">
                {meta.map(({ icon: MetaIcon, label, value }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3.5 py-2 text-xs font-semibold text-ink sm:text-[0.8rem]"
                  >
                    <dt>
                      <MetaIcon className="size-3.5 text-copper" aria-hidden />
                      <span className="sr-only">{label}</span>
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">About the role</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{job.summary}</p>
              </div>

              {job.responsibilities.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">Key responsibilities</h3>
                  <ul className="mt-3 space-y-2.5">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                        <Check className="mt-1 size-4 shrink-0 text-copper" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">Required skills &amp; qualifications</h3>
                  <ul className="mt-3 space-y-2.5">
                    {job.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                        <Check className="mt-1 size-4 shrink-0 text-copper" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">How to apply</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  Interested candidates can share their updated resumes at{" "}
                  <a href={mailHref} className="font-semibold text-copper hover:underline">
                    {contactEmail}
                  </a>
                  . Join ShedEx and be part of a team working to make warehousing and logistics operations more efficient.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-4 sm:px-8 sm:py-5">
              <p className="text-xs text-muted sm:text-sm">
                Questions? Write to{" "}
                <a href={mailHref} className="font-semibold text-copper hover:underline">
                  {contactEmail}
                </a>
              </p>
              <ApplyMenu job={job} className="ml-auto" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
