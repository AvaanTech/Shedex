/**
 * Single source of truth for all site copy and data.
 * Edit here; pages read from it. Values marked TODO must be confirmed by the business.
 */

export const company = {
  name: "ShedEx",
  tagline: "Navigating warehouses, transforming supply dynamics.",
  description:
    "ShedEx is an AI-assisted warehousing platform giving real-time visibility of warehouse space across India — and the manpower, co-loading and CAPEX support to run it.",
  // TODO: replace placeholders with real contact details before launch.
  email: "info@shedex.com",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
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
  hero: "/images/hero.jpg",
  aisle: "/images/aisle.jpg",
  floor: "/images/floor.jpg",
  boxes: "/images/boxes.jpg",
  forklift: "/images/forklift.jpg",
  engineer: "/images/engineer.jpg",
  port: "/images/port.jpg",
  portAerial: "/images/port-aerial.jpg",
  containersDark: "/images/containers-dark.jpg",
  truck: "/images/truck.jpg",
  highway: "/images/highway.jpg",
  parcel: "/images/parcel.jpg",
  roofAerial: "/images/roof-aerial.jpg",
  meeting: "/images/meeting.jpg",
  highFive: "/images/high-five.jpg",
  handshake: "/images/handshake.jpg",
  office: "/images/office.jpg",
  ship: "/images/ship.jpg",
  industrial: "/images/industrial.jpg",
} as const;

export type ServiceSlug =
  | "warehouse-search"
  | "manpower-support"
  | "co-loading"
  | "capex-support"
  | "customized-solutions";

export interface Feature {
  title: string;
  text: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  short: string;
  headline: string;
  summary: string;
  icon: "search" | "users" | "boxes" | "forklift" | "sliders";
  image: string;
  features: Feature[];
  outcomes: string[];
  idealFor: string[];
}

export const services: Service[] = [
  {
    slug: "warehouse-search",
    name: "Warehouse Search",
    short: "Find the right space by location, size and infrastructure — with live availability.",
    headline: "The right warehouse, shortlisted in days — not months.",
    summary:
      "Tell us where, how big and what infrastructure you need. Our platform and on-ground team surface verified, available warehouses that match — with real-time visibility on utilisation across 500+ pincodes.",
    icon: "search",
    image: images.aisle,
    features: [
      { title: "Location-based availability", text: "Discover warehouses near your demand centres with real-time updates on space utilisation." },
      { title: "Size specifications", text: "From compact storage units to large-format logistics parks — filter by exact capacity." },
      { title: "Infrastructure filters", text: "Climate control, floor type, dock count, security and fire compliance — specified up front." },
      { title: "Real-time availability", text: "Know what is genuinely open today, so you never chase spaces that are already let." },
    ],
    outcomes: ["Verified listings only", "Site visits arranged for you", "Transparent rent benchmarks"],
    idealFor: ["Manufacturers", "3PLs", "E-commerce & D2C brands", "Distributors"],
  },
  {
    slug: "manpower-support",
    name: "Manpower Support",
    short: "Skilled, unskilled, temporary and supervisory staff for warehouse operations.",
    headline: "A ready workforce that keeps your warehouse moving.",
    summary:
      "Access a pool of 2,000+ trained people — from logistics staff and inventory managers to general labour — deployed on your timelines, including seasonal peaks.",
    icon: "users",
    image: images.floor,
    features: [
      { title: "Skilled manpower", text: "Trained professionals for technical and specialised warehouse roles." },
      { title: "Unskilled manpower", text: "General labour for packing, sorting, loading and unloading." },
      { title: "Temporary staffing", text: "On-demand teams for short-term projects and festive-season surges." },
      { title: "Supervisory manpower", text: "Experienced supervisors who oversee operations and keep workflows smooth." },
    ],
    outcomes: ["Rapid deployment", "Vetted workforce", "Flexible contract terms"],
    idealFor: ["High-volume fulfilment centres", "Seasonal businesses", "New warehouse launches"],
  },
  {
    slug: "co-loading",
    name: "Co-Loading",
    short: "Share warehouse space and resources to cut costs and lift utilisation.",
    headline: "Pay for the space you use. Share the rest.",
    summary:
      "Co-loading lets smaller businesses store goods without the overhead of a full warehouse — splitting space, equipment, staff and utilities with compatible partners.",
    icon: "boxes",
    image: images.boxes,
    features: [
      { title: "Shared storage", text: "Split warehouse space with other companies to optimise utilisation." },
      { title: "Cost-effective logistics", text: "Lower operating expenses by sharing warehouse resources." },
      { title: "Flexible arrangements", text: "Co-loading agreements shaped around your business cycles and timing." },
      { title: "Resource pooling", text: "Share equipment, staff and utilities with co-loading partners to reduce costs further." },
    ],
    outcomes: ["Lower cost per pallet", "No long lock-ins", "Scale up or down quickly"],
    idealFor: ["Start-ups & SMEs", "Brands testing new regions", "Seasonal inventory"],
  },
  {
    slug: "capex-support",
    name: "CAPEX Support",
    short: "Flexible financing for equipment, IT, utilities and consumables.",
    headline: "Upgrade your warehouse without locking up capital.",
    summary:
      "Flexible financing and leasing for infrastructure upgrades, equipment purchases and long-term improvements — with 150+ CAPEX installations delivered across our network.",
    icon: "forklift",
    image: images.forklift,
    features: [
      { title: "IT-related equipment", text: "Software and hardware for inventory management, task automation and condition monitoring." },
      { title: "Material handling equipment", text: "Rent or lease forklifts, cranes and other essential MHE." },
      { title: "Utility solutions", text: "Energy-efficient lighting and HVAC systems designed for warehouses." },
      { title: "Consumables", text: "Sourcing of pallets, packaging and safety equipment." },
    ],
    outcomes: ["Preserve working capital", "Faster go-live", "Predictable monthly costs"],
    idealFor: ["Growing operators", "Landlords upgrading assets", "Automation projects"],
  },
  {
    slug: "customized-solutions",
    name: "Customized Solutions",
    short: "Built-to-suit warehousing and service bundles for unique requirements.",
    headline: "When off-the-shelf won’t do, we build around you.",
    summary:
      "Special compliance, unusual footprints, multi-city roll-outs or a bundle of space, people and equipment — raise a custom request and our experts design the solution end to end.",
    icon: "sliders",
    image: images.engineer,
    features: [
      { title: "Requirement discovery", text: "A specialist maps your volumes, SKUs, compliance and growth plans." },
      { title: "Multi-city roll-outs", text: "Coordinated space and staffing across several cities at once." },
      { title: "Bundled services", text: "Space, manpower, co-loading and CAPEX combined under one plan." },
      { title: "Dedicated account lead", text: "One point of contact from shortlist through to operations." },
    ],
    outcomes: ["One partner, one plan", "Expert-led shortlists", "Built for scale"],
    idealFor: ["Enterprises", "Network expansions", "Specialised storage"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export interface Audience {
  id: string;
  label: string;
  title: string;
  text: string;
  benefits: string[];
  image: string;
  cta: { label: string; href: string };
}

export const audiences: Audience[] = [
  {
    id: "b2b",
    label: "B2B · Transport partners",
    title: "Expansive space for enterprise logistics",
    text: "For large enterprises and manufacturers, ShedEx offers expansive, custom-tailored warehouse solutions for bulk storage — raw materials or finished goods — built to meet the high demands of B2B operations.",
    benefits: ["Bulk storage capacity", "Industrial-grade infrastructure", "Scalable as you grow"],
    image: images.port,
    cta: { label: "Discuss B2B requirements", href: "/contact?type=find-space" },
  },
  {
    id: "b2c",
    label: "B2C · Fleet owners",
    title: "Flexible hubs close to your customers",
    text: "For businesses serving consumers directly, ShedEx provides a wide range of warehousing options with advanced search, giving you the flexibility to position stock where demand is.",
    benefits: ["Personalised storage", "Comprehensive services", "Real-time visibility"],
    image: images.truck,
    cta: { label: "Find B2C space", href: "/contact?type=find-space" },
  },
  {
    id: "d2c",
    label: "D2C · Logistics entrepreneurs",
    title: "Fulfilment-ready space for fast-growing brands",
    text: "For D2C brands, ShedEx provides fulfilment-ready warehouses designed for the speed and variability of online businesses.",
    benefits: ["Fast-paced warehousing", "Flexible & customisable", "Real-time insights"],
    image: images.parcel,
    cta: { label: "Scale your fulfilment", href: "/contact?type=find-space" },
  },
  {
    id: "landlords",
    label: "Landlords · Space owners",
    title: "Fill your warehouse with verified tenants",
    text: "List your warehouse on ShedEx to reach verified businesses and boost occupancy with zero hassle — free for the first three months.",
    benefits: ["Free listing for 3 months", "Wide network exposure", "Dedicated landlord support"],
    image: images.roofAerial,
    cta: { label: "List your warehouse", href: "/list-your-warehouse" },
  },
];

export const metrics = [
  { value: 5000, suffix: "+", label: "Warehouses listed" },
  { value: 50, suffix: "+", label: "Cities covered" },
  { value: 500, suffix: "+", label: "Pincodes served" },
  { value: 98, suffix: "%", label: "Customer satisfaction" },
  { value: 2000, suffix: "+", label: "Manpower strength" },
  { value: 150, suffix: "+", label: "CAPEX installations" },
  { value: 300, suffix: "+", label: "Clients served" },
] as const;

export interface City {
  name: string;
  warehouses: number;
  note: string;
  image: string;
}

export const cities: City[] = [
  { name: "Mumbai", warehouses: 1200, note: "India’s financial capital with a thriving logistics sector.", image: "/images/city-mumbai.jpg" },
  { name: "Delhi NCR", warehouses: 800, note: "The capital region — a vital hub for trade and commerce.", image: "/images/city-delhi.jpg" },
  { name: "Kolkata", warehouses: 800, note: "Gateway to the eastern states and beyond.", image: "/images/city-kolkata.jpg" },
  { name: "Bangalore", warehouses: 600, note: "India’s tech and start-up capital.", image: "/images/city-bangalore.jpg" },
  { name: "Chennai", warehouses: 550, note: "Strategically located near a major port.", image: "/images/city-chennai.jpg" },
  { name: "Pune", warehouses: 550, note: "A fast-rising manufacturing and IT hub.", image: "/images/industrial.jpg" },
];

export const pillars = [
  { title: "Seamless process", icon: "workflow", points: ["Simple search tools", "Effortless booking", "Quick onboarding", "Transparent pricing"] },
  { title: "Reliable support", icon: "headset", points: ["24/7 customer assistance", "Technical support", "Issue resolution", "Personalised help"] },
  { title: "Nationwide network", icon: "map", points: ["50+ cities covered", "Urban & rural spaces", "Diverse options", "Expansion opportunities"] },
  { title: "Empowerment", icon: "trending", points: ["Maximise revenue", "Boost efficiency", "Data-driven insights", "Flexible solutions"] },
] as const;

export const processSteps = [
  { title: "Share your requirement", text: "Location, size, infrastructure and timelines — a two-minute form or a quick call." },
  { title: "Get a verified shortlist", text: "We match you with available, inspected spaces and transparent rent benchmarks." },
  { title: "Visit & negotiate", text: "We arrange site visits and support you through terms with the landlord." },
  { title: "Move in, fully supported", text: "Add manpower, co-loading or CAPEX support as your operation goes live." },
];

export const landlordBenefits = [
  { title: "Simple listing process", text: "Create your listing in minutes. Zero listing fees for the first three months.", icon: "clipboard" },
  { title: "Wide network exposure", text: "Put your space in front of 300+ active businesses searching across India.", icon: "radar" },
  { title: "Dedicated landlord support", text: "A relationship manager handles enquiries, visits and paperwork with you.", icon: "handshake" },
  { title: "Occupancy focus", text: "Pricing insight and demand data to keep your warehouse let, not idle.", icon: "chart" },
] as const;

export const plans = [
  { name: "Monthly", price: "₹499", period: "per month", note: "Try Premium with no commitment.", highlight: false },
  { name: "Half-yearly", price: "₹2,999", period: "for 6 months", note: "Save ₹995 compared to monthly.", highlight: true },
  { name: "Annual", price: "₹5,999", period: "for 12 months", note: "Save ₹4,000 — best value.", highlight: false },
] as const;

export const premiumFeatures = [
  "Priority placement at the top of search results",
  "Discounts on warehouse rentals and CAPEX on rent",
  "Dedicated support for quick, expert assistance",
  "Custom reports on warehouse trends and insights",
];

export const leadership = [
  { name: "Rajesh Sharma", role: "Chief Executive Officer", image: "/team/ceo.jpg" },
  { name: "Anita Desai", role: "Chief Operating Officer", image: "/team/2.jpg" },
  { name: "Vikram Patel", role: "Chief Technology Officer", image: "/team/3.jpg" },
  { name: "Rahul Gupta", role: "Director, Logistics & Operations", image: "/team/4.jpg" },
  { name: "Sanjay Roy", role: "Marketing & Communications Manager", image: "/team/5.jpg" },
];

export const expertise = [
  { title: "Technology innovators", text: "Keeping ShedEx at the forefront of digital warehousing.", icon: "cpu" },
  { title: "Logistics specialists", text: "Designing solutions for B2B, B2C and D2C operations.", icon: "truck" },
  { title: "Customer service champions", text: "Here 24/7 for every question and requirement.", icon: "headset" },
  { title: "Property professionals", text: "Experts in what makes a warehouse rental succeed.", icon: "building" },
] as const;

export const careerPerks = [
  "Innovative work culture",
  "Endless growth opportunities",
  "Collaborative environment",
  "Diverse roles & flexible career paths",
  "Mentorship & professional development",
];

export interface Faq {
  q: string;
  a: string;
  category: "Getting started" | "Listing your space" | "Services" | "Trust & payments";
}

export const faqs: Faq[] = [
  { category: "Getting started", q: "How do I find a warehouse through ShedEx?", a: "Share your requirement — city or pincode, size, budget, floor type and dock count — through our enquiry form or by phone. Our team shortlists verified, available spaces and arranges site visits." },
  { category: "Getting started", q: "Can I customise my search to fit specific needs?", a: "Yes. Raise a customised request and our experts will shortlist options that match your infrastructure, compliance and timeline needs." },
  { category: "Getting started", q: "Can I rent a warehouse for short-term storage?", a: "Yes. Many spaces offer flexible lease terms, and co-loading is ideal for short or seasonal storage." },
  { category: "Getting started", q: "How can I get expert support?", a: "Use the contact form or call our support team. Every enquiry is assigned to a specialist who stays with you until you’re operational." },
  { category: "Listing your space", q: "How do I list my warehouse on ShedEx?", a: "Submit your property details through the ‘List your warehouse’ form. Our team verifies the space, helps with photos and publishes your listing." },
  { category: "Listing your space", q: "Is there a fee to list my warehouse?", a: "Listing is free for the first three months. Premium plans add priority placement, analytics and dedicated support." },
  { category: "Services", q: "Are additional services available with rentals?", a: "Yes — manpower support, co-loading, CAPEX support and fully customised solutions can be added to any rental." },
  { category: "Services", q: "What kind of manpower can ShedEx provide?", a: "Skilled, unskilled, temporary and supervisory staff — from inventory managers to packing and loading crews." },
  { category: "Trust & payments", q: "Are all warehouses on ShedEx verified?", a: "Listings are reviewed for infrastructure, ventilation, lighting and security. We still recommend independently confirming details before signing." },
  { category: "Trust & payments", q: "How are payments handled?", a: "Rent is agreed directly between tenant and landlord. ShedEx plan payments are processed securely online." },
  { category: "Trust & payments", q: "Do I need insurance to rent a warehouse?", a: "It depends on the lease agreement, but we always recommend insuring stored goods." },
  { category: "Trust & payments", q: "How does ShedEx protect my data?", a: "We use industry-standard security measures and never share your data with third parties without consent, except where required by law." },
];

export const enquiryTypes = [
  { value: "find-space", label: "Find a warehouse" },
  { value: "list-space", label: "List my warehouse" },
  { value: "manpower", label: "Manpower support" },
  { value: "co-loading", label: "Co-loading" },
  { value: "capex", label: "CAPEX support" },
  { value: "custom", label: "Customised solution" },
  { value: "partnership", label: "Partnership" },
  { value: "careers", label: "Careers" },
  { value: "media", label: "Media enquiry" },
  { value: "other", label: "Something else" },
] as const;

export const serviceToEnquiry: Record<ServiceSlug, (typeof enquiryTypes)[number]["value"]> = {
  "warehouse-search": "find-space",
  "manpower-support": "manpower",
  "co-loading": "co-loading",
  "capex-support": "capex",
  "customized-solutions": "custom",
};

export const contactTopics = [
  { title: "Support", text: "Questions about a search, a listing or a service? Our support team is a message away.", type: "other", icon: "lifebuoy" },
  { title: "Partnerships", text: "Joint ventures, strategic alliances and channel partnerships that transform warehousing.", type: "partnership", icon: "handshake" },
  { title: "Careers", text: "Internships, full-time and project roles in a fast-growing logistics-tech team.", type: "careers", icon: "briefcase" },
  { title: "Media", text: "Press kits, interviews and insights into our mission and latest developments.", type: "media", icon: "newspaper" },
] as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Network", href: "/network" },
  { label: "For Landlords", href: "/list-your-warehouse" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];
