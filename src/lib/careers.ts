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
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

/** TODO(HR): roles come from the design reference; confirm each one, and its drafted responsibilities and requirements, before launch. */
export const jobs: Job[] = [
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
  {
    slug: "company-secretary",
    title: "Company Secretary (CS) – Listed Company Compliance",
    department: "Legal & Secretarial",
    icon: "scale",
    locations: ["Hyderabad"],
    employmentType: "Full-Time",
    experience: { min: 1, max: 2 },
    isNew: true,
    summary:
      "We are looking for an experienced and qualified Company Secretary (CS) with hands-on experience in listed company compliance.",
    responsibilities: [
      "Manage statutory filings, registers and records",
      "Prepare notices, agendas and minutes for board and general meetings",
      "Track listed-company compliance and disclosure deadlines",
      "Coordinate with auditors, regulators and advisers",
    ],
    requirements: [
      "Qualified Company Secretary",
      "Hands-on experience in listed company compliance",
      "Strong drafting skills and attention to detail",
    ],
  },
  {
    slug: "junior-faculty-logistics",
    title: "Junior Faculty – Logistics & Supply Chain Management",
    department: "Academics / Training",
    icon: "graduation",
    locations: ["Mathura", "Ahmedabad", "Gandhinagar"],
    employmentType: "Full-Time",
    experience: { min: 2, max: 3 },
    isNew: true,
    summary:
      "We are seeking a knowledgeable and passionate Junior Faculty member in Logistics & Supply Chain Management to deliver high-quality, practical teaching.",
    responsibilities: [
      "Deliver classroom sessions on logistics and supply chain topics",
      "Prepare lesson plans, case studies and assessments",
      "Mentor students and track their progress",
      "Keep course material aligned with industry practice",
    ],
    requirements: [
      "Sound knowledge of logistics and supply chain management",
      "Confident presentation and classroom skills",
      "Teaching, training or relevant industry experience",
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
  { title: "Great People", text: "Collaborative teams that inspire.", icon: "users" },
  { title: "Fast Growth", text: "Grow your career with speed and scale.", icon: "trending" },
  { title: "Purpose Driven", text: "Your work creates real impact every day.", icon: "target" },
] as const;

export const careerValues = [
  { title: "Innovation Every Day", text: "Solve real problems with technology and creativity.", icon: "lightbulb" },
  { title: "Career Acceleration", text: "Clear growth paths and mentorship to help you rise.", icon: "trending" },
  { title: "Ownership Culture", text: "Take ownership, make decisions, create impact.", icon: "target" },
  { title: "Wellbeing First", text: "We care for your physical, mental and emotional health.", icon: "heart" },
  { title: "Diverse & Inclusive", text: "Different backgrounds. One shared vision.", icon: "users" },
] as const;
