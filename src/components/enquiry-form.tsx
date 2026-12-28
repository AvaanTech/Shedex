"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LoaderCircle, MailCheck } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { getJob } from "@/lib/careers";
import { enquiryTypes, formCopy } from "@/lib/content";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

export type FormVariant = keyof typeof formCopy;

interface EnquiryFormProps {
  defaultType?: string;
  defaultMessage?: string;
  /** Which label set marketing wrote for this page. */
  variant?: FormVariant;
  className?: string;
}

const fieldBase =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted/60 transition-colors focus:border-copper focus:outline-none focus:ring-4 focus:ring-copper/10 aria-[invalid=true]:border-red-500";

function Field({ label, id, error, required, children, className }: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-copper"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const isKnownType = (v: string | null | undefined): v is string =>
  !!v && enquiryTypes.some((t) => t.value === v);

/** Google Apps Script web app URL (ends in /exec). Baked in at build time. */
const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
const GENERIC_ERROR = "We couldn't send your enquiry right now. Please try again, or call or email us.";

interface LeadResponse {
  ok: boolean;
  error?: string;
}

/**
 * Form-encoded body for the Apps Script (it reads e.parameter).
 * No custom headers on purpose: a JSON Content-Type would trigger a CORS preflight Apps Script cannot answer.
 */
function toLeadBody(data: EnquiryInput): URLSearchParams {
  const fields = {
    ...data,
    type: enquiryTypes.find((t) => t.value === data.type)?.label ?? data.type,
    source: `website${window.location.pathname}`,
  };
  return new URLSearchParams(
    Object.entries(fields)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [key, String(value)]),
  );
}

export function EnquiryForm({ defaultType, defaultMessage = "", variant = "general", className }: EnquiryFormProps) {
  const copy = formCopy[variant];
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      type: isKnownType(defaultType) ? defaultType : "",
      message: defaultMessage,
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (data: EnquiryInput) => {
    if (!LEAD_ENDPOINT) {
      console.error("[enquiry] NEXT_PUBLIC_LEAD_ENDPOINT is not set. Add it to .env.local / Vercel env vars and rebuild.");
      toast.error(GENERIC_ERROR);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(LEAD_ENDPOINT, { method: "POST", body: toLeadBody(data) });
      const result: LeadResponse = await res.json();
      if (!result.ok) {
        toast.error(result.error ?? GENERIC_ERROR);
        setSubmitting(false);
        return;
      }
      router.push("/thank-you");
    } catch (error: unknown) {
      console.error("[enquiry] submission failed", error);
      toast.error(GENERIC_ERROR);
      setSubmitting(false);
    }
  };

  const aria = (name: keyof EnquiryInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("grid gap-5 sm:grid-cols-2", className)}>
      <Field label={copy.name} id="name" required error={errors.name?.message}>
        <input id="name" autoComplete="name" placeholder="Priya Mehta" className={fieldBase} {...register("name")} {...aria("name")} />
      </Field>
      <Field label={copy.company} id="company" error={errors.company?.message}>
        <input id="company" autoComplete="organization" placeholder="Company name" className={fieldBase} {...register("company")} />
      </Field>
      <Field label={copy.email} id="email" required error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" placeholder="you@company.com" className={fieldBase} {...register("email")} {...aria("email")} />
      </Field>
      <Field label={copy.phone} id="phone" required error={errors.phone?.message}>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={fieldBase} {...register("phone")} {...aria("phone")} />
      </Field>
      <Field label={copy.type} id="type" required error={errors.type?.message}>
        <select id="type" className={cn(fieldBase, "appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2216%22%20fill=%22none%22%20stroke=%22%235b6577%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m4%206%204%204%204-4%22/%3E%3C/svg%3E')] bg-[position:right_1rem_center] bg-no-repeat pr-10")} {...register("type")} {...aria("type")}>
          <option value="" disabled>
            Select an option
          </option>
          {enquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label={copy.city} id="city" error={errors.city?.message}>
        <input id="city" autoComplete="address-level2" placeholder="e.g. Pune, Bhiwandi" className={fieldBase} {...register("city")} />
      </Field>
      <Field label={copy.area} id="area" error={errors.area?.message} className="sm:col-span-2">
        <input id="area" inputMode="numeric" placeholder="e.g. 25,000" className={fieldBase} {...register("area")} />
      </Field>
      <Field label={copy.message} id="message" error={errors.message?.message} className="sm:col-span-2">
        <textarea id="message" rows={4} placeholder="Timelines, infrastructure needs, dock count, compliance…" className={cn(fieldBase, "resize-y")} {...register("message")} {...aria("message")} />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-copper" {...register("consent")} {...aria("consent")} />
          <span>
            {copy.consent}{" "}
            <Link href="/legal#privacy" className="font-medium text-ink underline underline-offset-2 hover:text-copper">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-xs text-muted">
          <MailCheck className="size-4 text-copper" aria-hidden /> {copy.note}
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-copper active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              {copy.submit} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/** Reads `?type=` to pre-select the enquiry type and `?role=` (a job slug) to pre-fill the message. Wrap in <Suspense>. */
export function EnquiryFormFromQuery({ fallbackType, variant, className }: { fallbackType?: string; variant?: FormVariant; className?: string }) {
  const params = useSearchParams();
  const job = getJob(params.get("role"));
  return <EnquiryForm defaultType={params.get("type") ?? fallbackType} defaultMessage={job && `I would like to apply for: ${job.title}`} variant={variant} className={className} />;
}
