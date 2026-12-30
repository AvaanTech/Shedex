/**
 * Single source of truth for all site copy and data.
 * Edit here; pages read from it. Values marked TODO must be confirmed by the business.
 */

export const company = {
  name: "ShedEx",
  tagline: "Smarter warehousing. Stronger supply chains.",
  description:
    "ShedEx is an AI-assisted warehousing platform giving real-time visibility of warehouse space across India — and the manpower, distribution and CAPEX support to run it.",
  email: "info@shedex.in",
  phone: "+91 7751065809",
  phoneHref: "tel:+917751065809",
  hours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  region: "Pan-India · 50+ cities",
  departmentEmails: {
    legal: "legal@shedex.com",
    privacy: "privacy@shedex.com",
    refunds: "refunds@shedex.com",
  },
} as const;

/** Self-hosted photos in /public/images (sourced from Unsplash, free commercial licence). */
export const images = {
  hero: "/images/home-hero-banner.webp",
  aisle: "/images/ware-house-search-and-solutions.webp",
  ourstorylarge: "/images/our-story-large.webp",
  ourstorysmall:"/images/our-story-small.webp",
  floor: "/images/man-power-support.webp",
  boxes: "/images/distribution.webp",
  career:"/images/careers.webp",
  forklift: "/images/capex-support.webp",
  engineer: "/images/engineer.jpg",
  port: "/images/warehouse-space-for-enterprise.webp",
  portAerial: "/images/port-aerial.webp",
  containersDark: "/images/network-hero.webp",
  truck: "/images/warehouses-closer-to-customers.webp",
  highway: "/images/solutions-hero.webp",
  parcel: "/images/parcel.jpg",
  roofAerial: "/images/roof-aerial.jpg",
  meeting: "/images/about-hero.webp",
  highFive: "/images/high-five.jpg",
  handshake: "/images/contact-hero.webp",
  office: "/images/office.jpg",
  ship: "/images/ship.jpg",
  industrial: "/images/industrial.jpg",
  lookingforwarehousespace: "/images/looking-for-warehouse-space.webp",
} as const;

/** Homepage hero + footer headline (two lines; the second is set in gold italic). */
export const headline = ["Warehousing made simpler.", "Supply chains made stronger."] as const;

export type ServiceSlug = "warehouse-search" | "distribution" | "manpower-support" | "capex-support";

export interface Feature {
  title: string;
  text: string;
}

/**
 * Marketing supplies different copy for the same service in each place it appears,
 * so each surface has its own field.
 */
export interface Service {
  slug: ServiceSlug;
  name: string;
  /** Homepage card + meta description. */
  short: string;
  /** "Our other services" card at the foot of each service page. */
  related: string;
  /** /services overview row: paragraph, checklist and link label. */
  overview: string;
  highlights: string[];
  exploreCta: string;
  /** /services/[slug] page. */
  headline: string;
  summary: string;
  heroCta: string;
  capabilitiesTitle: string;
  /** Label above the enquiry form on the service page (the CAPEX doc differs from the rest). */
  enquiryEyebrow: string;
  icon: "search" | "hardhat" | "boxes" | "forklift";
  image: string;
  features: Feature[];
  outcomes: { icon: string; text: string }[];
  idealFor: string[];
}

/** Order set by marketing: Warehouse Search & Solutions → Distribution → Manpower Support → CAPEX Support. */
export const services: Service[] = [
  {
    slug: "warehouse-search",
    name: "Warehouse Search & Solutions",
    short: "Find warehouse options that match your preferred location, size and infrastructure requirements.",
    related: "Find the right warehouse by location, size and facilities, with live availability.",
    overview:
      "Share your preferred location, space requirements and infrastructure needs. ShedEx helps you find available warehouse spaces that match your business.",
    highlights: ["Search by city or Pincode", "Filter by size", "Select the facilities you need", "View current availability"],
    exploreCta: "Explore Warehouses",
    headline: "Find the right warehouse, faster.",
    summary:
      "Tell us your preferred location, space requirements and facility needs. Our platform and on-ground team identify verified, available warehouses that match, with real-time visibility into space availability across 500+ Pincodes.",
    heroCta: "Explore Warehouse Search",
    capabilitiesTitle: "Warehouse options tailored to your requirements.",
    enquiryEyebrow: "Send an enquiry",
    icon: "search",
    image: images.aisle,
    features: [
      { title: "Location-based availability", text: "Find warehouses near your demand centres, with real-time updates on available space." },
      { title: "Infrastructure filters", text: "From compact storage units to large logistics parks, filter by the capacity you need." },
      { title: "Space specifications", text: "Review temperature control, floor type, loading-dock capacity, security and fire-safety features before your site visit." },
      { title: "Real-time availability", text: "View current warehouse availability and avoid pursuing spaces that have already been leased." },
    ],
    outcomes: [
      { icon: "verified", text: "Verified warehouse listings" },
      { icon: "calendar", text: "Site visits arranged for you" },
      { icon: "receipt", text: "Access transparent rental benchmarks" },
    ],
    idealFor: ["Manufacturers", "Third-party logistics (3PL) providers", "E-commerce & D2C brands", "Distributors"],
  },
  {
    slug: "distribution",
    name: "Distribution",
    short: "Access distribution support to improve warehouse utilisation and streamline transport operations.",
    related: "Share warehouse space and resources with other businesses to improve utilisation and manage operating costs.",
    overview:
      "Distribution helps businesses share warehouse space and selected resources with compatible partners, without having to operate an entire warehouse independently.",
    highlights: ["Share warehouse space", "Reduce transport costs", "Flexible terms", "Shared staff and equipment"],
    exploreCta: "Explore Distribution",
    headline: "Share warehouse space and make better use of available capacity.",
    summary:
      "Share available warehouse space and resources with other businesses to improve capacity utilisation and manage costs more efficiently.",
    heroCta: "Explore Distribution",
    capabilitiesTitle: "A flexible approach to warehouse capacity.",
    enquiryEyebrow: "Send an enquiry",
    icon: "boxes",
    image: images.boxes,
    features: [
      { title: "Shared warehouse space", text: "Share warehouse space with other businesses and pay only for the space you need." },
      { title: "Reduced logistics costs", text: "Reduce operating costs by sharing warehouse facilities and resources." },
      { title: "Flexible contract options", text: "Choose short- or long-term shared-warehousing arrangements to suit your business needs." },
      { title: "Shared resources", text: "Share equipment, staff and utilities with partner businesses to reduce operating costs." },
    ],
    outcomes: [
      { icon: "ruler", text: "Pay only for the space you use" },
      { icon: "savings", text: "Reduce operating costs" },
      { icon: "contract", text: "Flexible contract options" },
      { icon: "trending", text: "Scale your space as your business grows" },
    ],
    idealFor: ["Start-ups & SMEs", "Brands expanding into new markets", "Businesses managing seasonal inventory"],
  },
  {
    slug: "manpower-support",
    name: "Manpower Support",
    short: "Access trained warehouse staff to support your day-to-day operations.",
    related: "Access trained staff, warehouse associates, temporary workers and supervisors to support your warehouse operations.",
    overview:
      "Access trained personnel for warehouse operations, including logistics staff, inventory support and general labour, based on your business needs.",
    highlights: ["Trained staff", "General helpers", "Short-term staff", "Supervisors"],
    exploreCta: "Explore Manpower Support",
    headline: "The workforce your warehouse needs to operate efficiently.",
    summary:
      "Access skilled, general, temporary and supervisory staff to support day-to-day warehouse operations and changing workforce needs.",
    heroCta: "Explore Manpower Support",
    capabilitiesTitle: "Staffing solutions for your warehouse operations",
    enquiryEyebrow: "Send an enquiry",
    icon: "hardhat",
    image: images.floor,
    features: [
      { title: "Skilled manpower", text: "Trained personnel for technical roles, including forklift operation and inventory control." },
      { title: "General warehouse staff", text: "Staff for packing, sorting, loading and unloading." },
      { title: "Temporary staffing", text: "Additional staff for short-term projects and seasonal demand." },
      { title: "Supervisory staff", text: "Experienced supervisors to oversee teams and manage day-to-day warehouse operations." },
    ],
    outcomes: [
      { icon: "speed", text: "Rapid staff deployment" },
      { icon: "support", text: "Verified and trained workforce" },
      { icon: "users", text: "Flexible staffing options" },
    ],
    idealFor: ["High-volume fulfilment centres", "Seasonal businesses", "New warehouse setups"],
  },
  {
    slug: "capex-support",
    name: "CAPEX Support",
    short: "Explore financing solutions for warehouse infrastructure, equipment and fit-outs.",
    related: "Access flexible financing for equipment, IT infrastructure, utilities and essential supplies, reducing your upfront investment.",
    overview:
      "Explore financing and leasing options for warehouse infrastructure upgrades, equipment procurement and operational improvements.",
    highlights: ["Procure warehouse equipment", "Material-handling equipment", "Power, lighting and essential utilities", "Everyday supplies"],
    exploreCta: "Explore CAPEX Support",
    headline: "Upgrade your warehouse with flexible CAPEX financing and leasing solutions.",
    summary: "Explore financing and leasing options for warehouse infrastructure, equipment and long-term improvements.",
    heroCta: "Explore CAPEX Support",
    capabilitiesTitle: "Flexible CAPEX solutions for warehouse infrastructure and equipment.",
    enquiryEyebrow: "Start your search",
    icon: "forklift",
    image: images.forklift,
    features: [
      { title: "IT equipment and systems", text: "Access essential IT equipment and systems while managing upfront costs." },
      { title: "Growing small and medium-sized businesses", text: "Set up or expand your warehouse while preserving working capital." },
      { title: "New warehouse launches", text: "Setting up a new warehouse? Access the essential equipment and systems you need to get started." },
      { title: "Equipment and technology", text: "Access barcode scanners, computers and hand pallet trucks through flexible financing." },
    ],
    outcomes: [
      { icon: "wallet", text: "Avoid large upfront investments" },
      { icon: "speed", text: "Get your warehouse operational sooner" },
      { icon: "calendar", text: "Predictable monthly payments" },
    ],
    // Written in black (no highlight) in both versions of the doc; applied as given.
    idealFor: ["Small scale Industries", "B2B Operators", "Landlords Assets"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export interface Audience {
  id: string;
  /** Homepage "Who we serve" tab label. */
  label: string;
  /** Solutions page copy; also the homepage tab unless a `home*` override is set. */
  title: string;
  text: string;
  /** Homepage tab copy, where marketing wrote different lines from the Solutions page. */
  homeTitle?: string;
  homeText?: string;
  benefits: string[];
  image: string;
  cta: { label: string; href: string };
  /** "Recommended services" chips (Solutions page and homepage landlord section). */
  recommended?: ServiceSlug[];
}

export const audiences: Audience[] = [
  {
    id: "b2b",
    label: "Corporate and Logistics companies",
    title: "Warehouse space built for enterprise operations",
    text: "For large businesses and manufacturers, ShedEx offers spacious warehouses for bulk storage, from raw materials to finished goods. Our facilities are designed to accommodate high volumes and the demands of B2B operations.",
    homeTitle: "Warehouse space for growing businesses",
    homeText:
      "Enterprises and manufacturers can explore warehouse options for bulk storage and daily operations, with infrastructure and support suited to their requirements.",
    benefits: ["Space for high-volume storage", "Infrastructure built for demanding operations", "Flexible space as your business grows"],
    image: images.port,
    cta: { label: "Discuss B2B requirements", href: "/contact?type=find-space" },
    recommended: ["warehouse-search", "manpower-support", "capex-support"],
  },
  {
    id: "b2c",
    label: "Businesses across industries",
    title: "Warehouse space closer to your customers",
    text: "If you sell directly to customers, ShedEx helps you find warehouse space closer to your customers. Search by location, position inventory closer to buyers and support faster deliveries.",
    benefits: ["Storage space that fits your inventory", "Storage, staffing and distribution support in one place", "Stay informed about your inventory"],
    image: images.truck,
    cta: { label: "Find Warehouse space", href: "/contact?type=find-space" },
    recommended: ["warehouse-search", "distribution", "manpower-support"],
  },
  {
    // Homepage tab only: the Solutions doc removed this section.
    id: "d2c",
    label: "Logistics service providers",
    title: "Warehouse space for logistics service providers",
    text: "For logistics service providers, ShedEx helps you find warehouse space in key locations, with staffing and distribution support to serve your clients efficiently.",
    benefits: ["Warehouses in key logistics locations ", "Flexible space options", "Staffing and distribution support"],
    image: images.parcel,
    cta: { label: "Find Warehouse Space", href: "/contact?type=find-space" },
  },
  /* {
    id: "landlords",
    label: "Landlords and warehouse owners",
    // Moved from the Solutions page to the homepage; the homepage tab shows the same copy.
    title: "Find the right tenants for your warehouse.",
    text: "List your warehouse on ShedEx to connect with businesses looking for space. Enjoy free listing for the first three months, with support from our team at every step.",
    benefits: ["Free listing for the first 3 months", "Reach 300+ businesses", "Dedicated account manager"],
    image: images.roofAerial,
    cta: { label: "List Your Warehouse", href: "/list-your-warehouse" },
    recommended: ["capex-support", "manpower-support"],
  }, */
];

export const metrics = [
  { value: 35, suffix: "+", label: "Warehouses listed" },
  { value: 50, suffix: "+", label: "Cities covered" },
  { value: 500, suffix: "+", label: "Pincodes served" },
  // { value: 98, suffix: "%", label: "Customer satisfaction" },
  // { value: 100, suffix: "+", label: "Manpower strength" },
  // { value: 100, suffix: "+", label: "Distribution installations" },
  // { value: 10, suffix: "+", label: "Clients served" },
] as const;

export interface City {
  name: string;
  /** TODO(marketing): counts flagged "to confirm" in the Network doc. */
 // warehouses: number;
  /** Network page copy. */
  note: string;
  /** Homepage copy (marketing wrote different lines for the same city there). */
  homeNote?: string;
  image: string;
}

export const cities: City[] = [
  {
    name: "Mumbai",
    note: "A major commercial hub with an established logistics network.",
    homeNote: "A major commercial centre with an established logistics network",
    image: "/images/city-mumbai.webp",
  },
  {
    name: "Delhi NCR",
    note: "A major business hub with strong road and rail connectivity.",
    homeNote: "A major logistics market in northern India, with strong road and rail connectivity",
    image: "/images/city-delhi.webp",
  },
  {
    name: "Kolkata",
    note: "A key trade gateway to eastern and northeastern India.",
    image: "/images/city-kolkata.webp",
  },
  { name: "Bengaluru",  note: "A growing hub for e-commerce, retail and technology.", image: "/images/city-bengaluru.webp" },
  { name: "Chennai",  note: "A major port city with a strong automotive and industrial base.", image: "/images/city-chennai.webp" },
  { name: "Pune",  note: "A leading manufacturing hub with access to Mumbai’s ports.", image: "/images/city-pune.webp" },
  { name: "Hosur", note: "An industrial hub near Bengaluru, known for automotive and electronics manufacturing.", image:"/images/hosur.webp" },
  { name: "Hubli", note: "A key trade centre in North Karnataka along the Bengaluru–Pune corridor.", image:"/images/hubli.webp" },
  { name: "Bhubaneswar", note: "Odisha’s capital, with access to Paradip Port and eastern markets.", image:"/images/bhubaneswar.webp" },
  { name: "Hyderabad", note: "A major South Indian hub for pharmaceuticals and distribution.", image:"/images/hyderabad.webp" },
  { name: "Lucknow", note: "Uttar Pradesh’s capital and a growing consumer market.", image:"/images/lucknow.webp" },
  { name: "Jaipur", note: "A key trade centre along the Delhi–Mumbai corridor.", image:"/images/jaipur.webp" },

];

/** Network page: cities added by marketing without warehouse counts or photos. */
{/*export const moreCities = [
  { name: "Hosur", note: "An industrial hub near Bengaluru, known for automotive and electronics manufacturing." },
  { name: "Hubli", note: "A key trade centre in North Karnataka along the Bengaluru–Pune corridor." },
  { name: "Bhubaneswar", note: "Odisha’s capital, with access to Paradip Port and eastern markets." },
  { name: "Hyderabad", note: "A major South Indian hub for pharmaceuticals and distribution." },
  { name: "Lucknow", note: "Uttar Pradesh’s capital and a growing consumer market." },
  { name: "Jaipur", note: "A key trade centre along the Delhi–Mumbai corridor." },
];*/}

/** Homepage city line, in marketing's order. */
export const homeCityList = [
  "Hyderabad", "Bengaluru", "Chennai", "Delhi NCR", "Lucknow", "Kolkata", "Jaipur", "Mumbai", "Hosur", "Bhubaneswar", "Hubballi",
];

export const pillars = [
  {
    title: "A seamless process",
    icon: "workflow",
    points: ["Easy-to-use warehouse search", "Hassle-free booking process", "Quick onboarding", "Transparent pricing"],
  },
  {
    title: "Reliable, responsive support",
    icon: "headset",
    points: ["24/7 customer assistance", "Technical assistance", "Timely issue resolution", "Personalised guidance"],
  },
  {
    title: "A nationwide network",
    icon: "map",
    points: ["Coverage across 50+ cities", "Warehouse options in urban and rural locations", "A range of storage options", "Support for business expansion"],
  },
  {
    title: "Business growth and enablement",
    icon: "trending",
    points: ["Maximise revenue potential", "Improve operational efficiency", "Data-driven insights", "Flexible business solutions"],
  },
] as const;

/** Step numbers are drawn by the component, so the "1." prefixes from the doc are left out. */
export const processSteps = [
  { title: "Let us know what you need.", text: "Share your location, space, infrastructure and timeline requirements in a simple two-minute form or over a quick call." },
  { title: "Review your verified shortlist.", text: "We shortlist available, inspected warehouses and provide clear rental benchmarks." },
  { title: "Visit the shortlisted warehouses and finalise the terms.", text: "We’ll arrange site visits and support you as you finalise the terms with the warehouse owner." },
  { title: "Move in with the support you need.", text: "Access additional manpower, distribution and CAPEX support as your operations get underway." },
];

export const landlordBenefits = [
  {
    title: "List your space with ease",
    text: "Share your warehouse details, and our team will review your listing before making it visible to businesses searching for space.",
    icon: "clipboard",
  },
  { title: "Reach businesses across India", text: "Showcase your warehouse to businesses searching for space across India.", icon: "tower" },
  { title: "Support at every step", text: "Your dedicated relationship manager helps coordinate enquiries, site visits and paperwork.", icon: "support" },
  {
    title: "Make the most of your warehouse space",
    text: "Get local pricing insights and demand information to help you attract tenants and rent out your space sooner.",
    icon: "chart",
  },
] as const;

/** TODO(marketing): no photos supplied; tiles show initials until real headshots arrive. */
export const leadership = [
  { name: "Aditya Swain", role: "Founder · Head of Operations" },
  { name: "Bablu Tiwari", role: "Chief Operating Officer" },
];

export const careerPerks = [
  "Fresh ideas welcome",
  "Opportunities to grow",
  "One team, working together",
  "Explore diverse career paths",
  "Learn from experienced professionals",
];

export interface Faq {
  q: string;
  a: string;
  category: "Getting started" | "Listing your space" | "Services" | "Trust & payments";
}

export const faqs: Faq[] = [
  // TODO(marketing): Aditya to supply the final FAQ. Questions 1–5 reworded per the Homepage doc;
  // answers only changed where they named Co-Loading / Customised Solutions.
  { category: "Getting started", q: "How do I find warehouse space on ShedEx?", a: "Share your requirement — city or pincode, size, budget, floor type and dock count — through our enquiry form or by phone. Our team shortlists verified, available spaces and arranges site visits." },
  { category: "Getting started", q: "Can I filter warehouse spaces based on my requirements?", a: "Yes. Raise a customised request and our experts will shortlist options that match your infrastructure, compliance and timeline needs." },
  { category: "Getting started", q: "Are short-term warehouse options available?", a: "Yes. Many spaces offer flexible lease terms, and distribution is ideal for short or seasonal storage." },
  { category: "Getting started", q: "What support does ShedEx provide throughout the process?", a: "Use the contact form or call our support team. Every enquiry is assigned to a specialist who stays with you until you’re operational." },
  { category: "Listing your space", q: "How can I list my warehouse on ShedEx?", a: "Submit your property details through the ‘List your warehouse’ form. Our team verifies the space, helps with photos and publishes your listing." },
  { category: "Listing your space", q: "Is there a fee to list my warehouse?", a: "Listing is free for the first three months. Premium plans add priority placement, analytics and dedicated support." },
  { category: "Services", q: "Are additional services available with rentals?", a: "Yes — manpower support, distribution and CAPEX support can be added to any rental." },
  { category: "Services", q: "What kind of manpower can ShedEx provide?", a: "Skilled, unskilled, temporary and supervisory staff — from inventory managers to packing and loading crews." },
  { category: "Trust & payments", q: "Are all warehouses on ShedEx verified?", a: "Listings are reviewed for infrastructure, ventilation, lighting and security. We still recommend independently confirming details before signing." },
  { category: "Trust & payments", q: "How are payments handled?", a: "Rent is agreed directly between tenant and landlord. ShedEx plan payments are processed securely online." },
  { category: "Trust & payments", q: "Do I need insurance to rent a warehouse?", a: "It depends on the lease agreement, but we always recommend insuring stored goods." },
  { category: "Trust & payments", q: "How does ShedEx protect my data?", a: "We use industry-standard security measures and never share your data with third parties without consent, except where required by law." },
];

export const enquiryTypes = [
  { value: "find-space", label: "Find a warehouse" },
 // { value: "list-space", label: "List my warehouse" },
  { value: "distribution", label: "Distribution" },
  { value: "manpower", label: "Manpower support" },
  { value: "capex", label: "CAPEX support" },
  { value: "partnership", label: "Partnership" },
 // { value: "careers", label: "Careers" },
  { value: "media", label: "Media enquiry" },
  { value: "other", label: "Not listed above" },
] as const;

export const serviceToEnquiry: Record<ServiceSlug, (typeof enquiryTypes)[number]["value"]> = {
  "warehouse-search": "find-space",
  distribution: "distribution",
  "manpower-support": "manpower",
  "capex-support": "capex",
};

export interface FormCopy {
  name: string;
  company: string;
  email: string;
  phone: string;
  type: string;
  city: string;
  area: string;
  message: string;
  /** Sentence before the Privacy Policy link; the link and a full stop follow. */
  consent: string;
  note: string;
  submit: string;
}

/** Marketing wrote two label sets: one for service pages, one for Get in Touch (and the landlord page, "same as Get in Touch"). */
export const formCopy: Record<"general" | "service", FormCopy> = {
  general: {
    name: "Your name",
    company: "Company Name",
    email: "Email",
    phone: "Phone Number",
    type: "What do you need?",
    city: "City or Pincode",
    area: "Space needed (sq. ft.)",
    message: "Tell us more",
    consent: "I agree that ShedEx can contact me about this enquiry. I have read the",
    note: "We reply within 24 hours. We never send spam.",
    submit: "Submit Enquiry",
  },
  service: {
    name: "Full name",
    company: "Company name",
    email: "Work email",
    phone: "Mobile number",
    type: "What service do you need?",
    city: "City or Pincode",
    area: "Required space (sq. ft.)",
    message: "Tell us more",
    consent: "I agree to be contacted by ShedEx regarding this enquiry and confirm that I have read the",
    note: "We will respond within 24 hours. No spam.",
    submit: "Submit enquiry",
  },
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Network", href: "/network" },
 // { label: "For Landlords", href: "/list-your-warehouse" },
  { label: "About", href: "/about" },
 // { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
];

export interface MarqueeItem {
  name: string;
  /** Image path under /public (e.g. "/images/partner-1.webp"). Leave empty to show a placeholder slot. */
  image: string;
}

/** Auto-scrolling strip shown above the footer on the Home and About pages. Add your image paths here. */
export const marqueeItems: MarqueeItem[] = [
  { name: "Image 4", image: "/images/herbalife.webp" },
  { name: "Image 2", image: "/images/flipkart.webp" },
  { name: "Image 3", image: "/images/ekart.webp" },
  { name: "Image 1", image: "/images/avaan.webp" },
  
];
