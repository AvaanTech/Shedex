/**
 * Careers copy and open roles. Add, edit or remove an entry in `jobs` and the listing,
 * filters, tab counts, detail pages and sitemap all follow.
 */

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
  isNew?: boolean;
  /** Optional HR contact email overriding `company.email`. */
  contactEmail?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

/** TODO(HR): roles come from the design reference; confirm each one, and its drafted responsibilities and requirements, before launch. */
export const jobs: Job[] = [
  {
    slug: "team-lead-hub-operations-in-charge",
    title: "Team Lead / Hub Operations In-Charge",
    department: "Logistics & Operations",
    icon: "boxes",
    locations: ["Red Hills, Chennai"],
    employmentType: "Full-Time",
    experience: { min: 0, max: 2 },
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
  {
    slug: "customer-service-associate",
    title: "Customer Service Associate (CSA)",
    department: "Customer Support",
    icon: "headset",
    locations: ["Hyderabad"],
    employmentType: "Full-Time",
    experience: { min: 0, max: 2 },
    isNew: true,
    summary:
      "We are looking for a proactive and customer-oriented Customer Service Associate to join our team and help every customer get a clear, timely answer.",
    responsibilities: [
      "Respond to customer enquiries by phone and email",
      "Keep accurate records of conversations and follow-ups",
      "Coordinate with internal teams to resolve open issues",
      "Share recurring customer feedback with the team",
    ],
    requirements: [
      "Clear spoken and written communication",
      "A patient, customer-first approach",
      "Comfortable working with everyday office software",
    ],
  },
];

export const getJob = (slug: string | null | undefined): Job | undefined => jobs.find((j) => j.slug === slug);

export const formatExperience = ({ min, max }: Job["experience"]): string => `${min} – ${max} Years`;

/** Opens the contact form with the careers type and this role filled in. */
export const applyHref = (job: Job): string => `/contact?type=careers&role=${job.slug}`;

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
  { title: "Your wellbeing matters", text: "Your wellbeing mattersWe support your health and encourage a healthy work-life balance.", icon: "heart" },
  { title: "Everyone belongs", text: "People from different backgrounds working towards a shared goal.", icon: "users" },
] as const;
