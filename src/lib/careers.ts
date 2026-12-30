/**
 * Careers copy and open roles. Add, edit or remove an entry in `jobs` and the listing,
 * filters, tab counts, detail pages and sitemap all follow.
 */

import { company } from "./content";

export interface Job {
  slug: string;
  title: string;
  department: string;
  /** Key into components/icons.ts. */
  icon: string;
  locations: string[];
  employmentType: string;
  /** Years of experience, inclusive. */
  experience: { min: number; max: number };
  qualification?: string;
  isNew?: boolean;
  /** Optional HR contact email overriding `company.email`. */
  contactEmail?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const jobs: Job[] = [
  {
    slug: "team-lead-hub-operations-in-charge",
    title: "Team Lead / Hub Operations In-Charge",
    department: "Logistics & Operations",
    icon: "boxes",
    locations: ["Red Hills, Chennai"],
    employmentType: "Full-Time",
    experience: { min: 0, max: 2 },
    qualification: "Graduate in any discipline",
    isNew: true,
    contactEmail: "hr@shedex.in",
    summary:
      "ShedEx is looking for a proactive and organised Team Lead / Hub Operations In-Charge to oversee daily hub and warehouse operations, ensure the smooth movement of shipments, supervise operational teams, and maintain efficiency across logistics activities.",
    responsibilities: [
      "Manage daily hub and warehouse operations to ensure smooth and efficient workflows.",
      "Oversee inbound and outbound shipment activities.",
      "Ensure timely pickup, sorting, dispatch, and delivery of shipments.",
      "Supervise warehouse staff and assign daily operational tasks.",
      "Track shipment status, maintain inventory accuracy, and monitor operational reports.",
      "Coordinate with transport vendors, delivery teams, and clients to ensure seamless operations.",
      "Ensure compliance with company SOPs and workplace safety standards.",
      "Address shipment delays, operational challenges, and customer escalations effectively.",
      "Monitor daily KPIs, team productivity, and operational turnaround times.",
      "Manage staff attendance, shift schedules, and workforce planning.",
      "Maintain accurate documentation and prepare daily MIS reports.",
      "Identify opportunities to optimise costs and improve operational processes.",
    ],
    requirements: [
      "Experience in logistics, warehouse management, or hub operations.",
      "Strong team management, coordination, and leadership skills.",
      "Understanding of first-mile, middle-mile, and last-mile logistics operations.",
      "Good communication, organisational, and problem-solving abilities.",
      "Proficiency in Microsoft Excel and MIS reporting.",
      "Ability to work in a fast-paced environment and meet operational targets.",
      "Graduate in any discipline.",
    ],
  },
];

export const getJob = (slug: string | null | undefined): Job | undefined => jobs.find((j) => j.slug === slug);

export const formatExperience = ({ min, max }: Job["experience"]): string => `${min} – ${max} Years`;

export const getContactEmail = (job: Job): string => job.contactEmail ?? company.email;

export interface ApplyLink {
  label: string;
  href: string;
}

/** Mail apps offered by "Apply Now", each opening a pre-filled application email. */
export function getApplyLinks(job: Job): ApplyLink[] {
  const to = encodeURIComponent(getContactEmail(job));
  const subject = encodeURIComponent(`Application for ${job.title} – ${job.locations.join(" / ")}`);
  const body = encodeURIComponent(
    [
      "Dear ShedEx HR Team,",
      "",
      `I would like to apply for the position of ${job.title} (${job.locations.join(" / ")}).`,
      "",
      "My details:",
      "Full name: ",
      "Phone number: ",
      "Current location: ",
      "Qualification: ",
      "Total experience: ",
      "Notice period: ",
      "",
      "I have attached my updated resume for your review.",
      "",
      "Thank you,",
      "",
    ].join("\r\n"),
  );
  return [
    { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}` },
    { label: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}` },
    { label: "Yahoo Mail", href: `https://compose.mail.yahoo.com/?to=${to}&subject=${subject}&body=${body}` },
    { label: "Other mail app", href: `mailto:${getContactEmail(job)}?subject=${subject}&body=${body}` },
  ];
}

/** A candidate's own experience; a role matches when its range overlaps. */
export const experienceBands = [
  { value: "fresher", label: "Fresher", min: 0, max: 0 },
  { value: "1", label: "1 year", min: 1, max: 1 },
  { value: "2", label: "2 years", min: 2, max: 2 },
  { value: "3-plus", label: "3+ years", min: 3, max: Infinity },
] as const;

export const careerHighlights = [
  { title: "Great People", text: "Work with a supportive team that learns and grows together.", icon: "users" },
  { title: "Room To Grow", text: "Take on greater responsibilities as ShedEx grows.", icon: "trending" },
  { title: "Meaningful work", text: " Help businesses across India find the warehouse space they need.", icon: "target" },
] as const;

export const careerValues = [
  { title: "Solve real problems", text: "Tackle the everyday challenges businesses face when finding and managing warehouses.", icon: "lightbulb" },
  { title: "Grow with guidance", text: " Learn from experienced colleagues and develop your skills with clear goals.", icon: "trending" },
  { title: "Own your work", text: "Make decisions, follow through and see the results.", icon: "target" },
  { title: "Your well-being matters", text: "Your well-being matters.We support your health and encourage a healthy work-life balance.", icon: "heart" },
  { title: "Everyone belongs", text: "People from different backgrounds working towards a shared goal.", icon: "users" },
] as const;
