"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LoaderCircle, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { enquiryTypes } from "@/lib/content";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  defaultType?: string;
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

export function EnquiryForm({ defaultType, className }: EnquiryFormProps) {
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
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (data: EnquiryInput) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body: { success: boolean; error?: string } = await res.json();
      if (!res.ok || !body.success) throw new Error(body.error ?? "Something went wrong.");
      router.push("/thank-you");
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  const aria = (name: keyof EnquiryInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("grid gap-5 sm:grid-cols-2", className)}>
      <Field label="Full name" id="name" required error={errors.name?.message}>
        <input id="name" autoComplete="name" placeholder="Priya Mehta" className={fieldBase} {...register("name")} {...aria("name")} />
      </Field>
      <Field label="Company" id="company" error={errors.company?.message}>
        <input id="company" autoComplete="organization" placeholder="Company name" className={fieldBase} {...register("company")} />
      </Field>
      <Field label="Work email" id="email" required error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" placeholder="you@company.com" className={fieldBase} {...register("email")} {...aria("email")} />
      </Field>
      <Field label="Mobile number" id="phone" required error={errors.phone?.message}>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={fieldBase} {...register("phone")} {...aria("phone")} />
      </Field>
      <Field label="I’m interested in" id="type" required error={errors.type?.message}>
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
      <Field label="Preferred city" id="city" error={errors.city?.message}>
        <input id="city" autoComplete="address-level2" placeholder="e.g. Pune, Bhiwandi" className={fieldBase} {...register("city")} />
      </Field>
      <Field label="Approx. area (sq. ft.)" id="area" error={errors.area?.message} className="sm:col-span-2">
        <input id="area" inputMode="numeric" placeholder="e.g. 25,000" className={fieldBase} {...register("area")} />
      </Field>
      <Field label="Tell us more" id="message" error={errors.message?.message} className="sm:col-span-2">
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
            I agree to be contacted by ShedEx about my enquiry and accept the{" "}
            <Link href="/legal#privacy" className="font-medium text-ink underline underline-offset-2 hover:text-copper">
              privacy policy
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
          <ShieldCheck className="size-4 text-copper" aria-hidden /> We reply within 24 hours. No spam, ever.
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
              Send enquiry <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/** Reads `?type=` from the URL to pre-select the enquiry type. Wrap in <Suspense>. */
export function EnquiryFormFromQuery({ fallbackType, className }: { fallbackType?: string; className?: string }) {
  const params = useSearchParams();
  return <EnquiryForm defaultType={params.get("type") ?? fallbackType} className={className} />;
}
