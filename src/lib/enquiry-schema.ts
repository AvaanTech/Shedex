import { z } from "zod";
import { enquiryTypes } from "./content";

const typeValues = enquiryTypes.map((t) => t.value) as [string, ...string[]];

/** Shared by the client form and the API route so validation can never drift. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().pipe(z.email("Enter a valid email address").max(120)),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a valid 10-digit Indian mobile number"),
  type: z.enum(typeValues, { message: "Choose what you need help with" }),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  area: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000, "Please keep your message under 2000 characters").optional().or(z.literal("")),
  consent: z.boolean().refine((v) => v, { message: "Please agree so we can contact you" }),
  // Honeypot: real users never see or fill this field.
  // Accepted as-is so bots get no signal; the API route silently drops filled submissions.
  website: z.string().max(500).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
