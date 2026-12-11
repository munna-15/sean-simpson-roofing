
/**
 * EDIT ONLY THIS FILE to turn this demo into a new client's website.
 * Replace text, colors, numbers and image paths. Nothing else needs to change.
 * Images go in /public/images and are referenced like "/images/hero.webp".
 */

export type IconName =
  | "home"
  | "wrench"
  | "cloud-lightning"
  | "building"
  | "droplets"
  | "shield"
  | "check"
  | "phone"
  | "star"
  | "clock"
  | "hammer"
  | "file-text"
  | "search"
  | "map-pin"
  | "mail"
  | "menu"
  | "x"
  | "chevron-down"
  | "arrow-right"
  | "plus"
  | "award"
  | "users"
  | "badge-check"
  | "dollar"
  | "calendar"
  | "camera"
  | "sparkles"
  | "arrow-up-right";

// Explicit types prevent empty arrays from being inferred as never[].
const stats: Array<{
  value: number;
  suffix: string;
  label: string;
  decimals: number;
}> = [];

const reviews: Array<{
  name: string;
  loc: string;
  text: string;
}> = [];

const social: Array<{
  label: string;
  href: string;
}> = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dadbod_1215/",
  },
];

export const site = {
  /* ---------- Brand ---------- */
  businessName: "Sean Simpson Roofing & Restoration",
  tagline: "Setting the Standard in Texas Roofing — Full Tear-Offs, Zero Shortcuts.",
  logoText: {
    first: "SEAN",
    second: "SIMPSON",
    sub: "ROOFING & RESTORATION",
  },

  /* ---------- Contact ---------- */
  phoneNumber: "",
  phoneHref: "",
  email: "",
  address: "Fort Worth, TX",
  city: "Fort Worth",
  state: "TX",
  licenseNumber: "",
  hours: "Contact Sean to schedule your roof inspection.",
  mapQuery: "Fort Worth, TX",

  /* ---------- Theme ---------- */
  theme: {
    primary: "#173B5B",
    accent: "#D97732",
    background: "#FFFFFF",
    soft: "#F2F5F7",
    dark: "#102A43",
  },

  /* ---------- SEO ---------- */
  seo: {
    title: "Sean Simpson Roofing & Restoration | Fort Worth, TX",
    description:
      "Roof replacement, full tear-offs, hail and wind damage inspections, insurance claim assistance and roof restoration in Fort Worth and the DFW area.",
    ogImage: "/images/hero.webp",
  },

  /* ---------- Navigation ---------- */
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Our Process", href: "#process" },
    { label: "Areas", href: "#areas" },
    { label: "FAQ", href: "#faq" },
  ],
  headerCta: {
    label: "Free Roof Inspection",
    href: "#quote",
  },
  topBar: "Fort Worth Roofing & Storm Restoration | Serving the DFW Area",

  /* ---------- Marquee ---------- */
  marquee: [
    "Full Roof Tear-Offs",
    "Shingle Roof Replacement",
    "Hail & Wind Inspections",
    "Storm Damage Restoration",
    "Decking Inspection",
  ],

  /* ---------- Statement ---------- */
  statement: {
    eyebrow: "The Sean Simpson Standard",
    text: "A better roof starts beneath the shingles. From a complete tear-off to the final inspection, every detail deserves attention. No shortcuts. No overlooked decking.",
    cta: {
      label: "Schedule Your Free Inspection",
      href: "#quote",
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Fort Worth, Texas | Roofing & Restoration",
    headline: "Setting the Standard in Texas Roofing.",
    sub: "Full tear-offs. Thorough decking inspections. Quality roof transformations. Sean Simpson Roofing & Restoration helps homeowners protect what matters across Fort Worth and the DFW area.",
    image: "/images/hero.webp",
    points: [
      "Full tear-off and shingle roof replacement",
      "Hail and wind damage inspections",
      "Attention to decking and installation details",
    ],
    primaryCta: {
      label: "Schedule Your Free Roof Inspection",
      href: "#quote",
    },
    formTitle: "Request a Free Roof Inspection",
    formNote: "Submit your details and request an inspection.",
  },

  serviceOptions: [
    "Full Roof Replacement",
    "Hail & Wind Damage Inspection",
    "Insurance Claim Assistance",
    "Metal-to-Shingle Transformation",
    "Decking Repair",
    "Storm Restoration",
  ],

  /* ---------- Trust bar ---------- */
  trust: [
    {
      icon: "badge-check" as IconName,
      title: "Licensed & Insured in TX",
      text: "As represented in the supplied business information.",
    },
    {
      icon: "shield" as IconName,
      title: "Full Decking Inspection",
      text: "No shortcuts when inspecting the roof structure.",
    },
    {
      icon: "file-text" as IconName,
      title: "Insurance Claim Assistance",
      text: "Support with storm damage documentation and restoration.",
    },
    {
      icon: "map-pin" as IconName,
      title: "Fort Worth & DFW Local",
      text: "Serving homeowners across the DFW area.",
    },
  ],

  /* ---------- About ---------- */
  about: {
    eyebrow: "About Sean Simpson",
    title: "Roofing built around preparation, precision and no shortcuts.",
    text: [
      "Sean Simpson brings a straightforward approach to roofing and restoration: do the work properly, pay attention to what is underneath the surface, and set a higher standard for every project.",
      "From full tear-offs and shingle replacements to storm assessments and roof transformations, the focus is on understanding the condition of the roof and delivering a carefully planned solution.",
    ],
    points: [
      "Full tear-off approach",
      "Thorough decking inspection",
      "Attention to installation details",
      "Clear communication throughout the project",
    ],
    image: "/images/crew.webp",
    badge: {
      value: "DFW",
      label: "Serving Fort Worth and surrounding Texas communities",
    },
    cta: {
      label: "Explore Our Services",
      href: "#services",
    },
  },

  stats,

  /* ---------- Services ---------- */
  servicesIntro: {
    eyebrow: "What we do",
    title: "Roofing and restoration, done without cutting corners.",
    sub: "From complete roof replacements to storm damage assessments, explore the services available to homeowners across the DFW area.",
  },

  services: [
    {
      icon: "home" as IconName,
      title: "Full Tear-Off & Shingle Roof Replacement",
      text: "Complete removal of existing roofing materials followed by a carefully planned shingle roof installation.",
      image: "/images/svc-replacement.webp",
      points: [
        "Full existing roof tear-off",
        "Atlas shingle options",
        "Turbo Guard underlayment",
        "Roof decking inspection",
      ],
    },
    {
      icon: "cloud-lightning" as IconName,
      title: "Hail & Wind Damage Inspections",
      text: "Roof assessments to identify visible hail and wind damage and understand what restoration work may be needed.",
      image: "/images/svc-storm.webp",
      points: [
        "Hail damage assessment",
        "Wind damage inspection",
        "Roof condition documentation",
        "Recommended next steps",
      ],
    },
    {
      icon: "shield" as IconName,
      title: "Insurance Claim Assistance & Restoration",
      text: "Assistance documenting storm-related roof damage and navigating the restoration process alongside your insurance provider.",
      image: "/images/svc-repair.webp",
      points: [
        "Storm damage documentation",
        "Inspection support",
        "Claim-related communication",
        "Roof restoration planning",
      ],
    },
    {
      icon: "hammer" as IconName,
      title: "Metal-to-Shingle Transformations & Decking Repairs",
      text: "Roof transformations involving the removal of existing metal roofing, shingle installation and attention to underlying decking conditions.",
      image: "/images/svc-commercial.webp",
      points: [
        "Metal roof removal",
        "Shingle roof conversion",
        "Decking condition inspection",
        "Damaged decking repair",
      ],
    },
  ],

  /* ---------- Insurance ---------- */
  insurance: {
    eyebrow: "Storm damage support",
    title: "Understand the damage before planning the restoration.",
    text: "Hail and wind damage can affect more than the visible roofing surface. A proper inspection helps document roof conditions and identify the work that may be needed.",
    image: "/images/svc-storm.webp",
    steps: [
      {
        title: "Inspect the roof",
        text: "Assess visible storm damage and the overall condition of the roofing system.",
      },
      {
        title: "Document the findings",
        text: "Record relevant damage and observations to help homeowners understand the condition of their roof.",
      },
      {
        title: "Plan the restoration",
        text: "Discuss the recommended roofing work and next steps for the project.",
      },
    ],
    cta: {
      label: "Request a Storm Assessment",
      href: "#quote",
    },
  },

  /* ---------- Process ---------- */
  processIntro: {
    eyebrow: "How it works",
    title: "A clear path from roof inspection to restoration.",
  },

  process: [
    {
      icon: "calendar" as IconName,
      title: "Request an inspection",
      text: "Share your contact details and tell us what is happening with your roof.",
    },
    {
      icon: "search" as IconName,
      title: "Assess the roof",
      text: "Review the roof condition, visible damage and decking where accessible.",
    },
    {
      icon: "file-text" as IconName,
      title: "Discuss the plan",
      text: "Understand the recommended work, materials and project requirements.",
    },
    {
      icon: "hammer" as IconName,
      title: "Complete the restoration",
      text: "Move forward with the agreed roofing work and project details.",
    },
  ],

  /* ---------- Projects ---------- */
  projectsIntro: {
    eyebrow: "Roof transformations",
    title: "See the difference a complete roof transformation can make.",
    sub: "Explore the before-and-after showcase. Replace demo imagery with Sean Simpson's verified project photos before presenting it as completed client work.",
  },

  projects: [
    {
      title: "Full Shingle Roof Transformation",
      location: "DFW, TX",
      category: "Demo showcase",
      before: "/images/p1-before.webp",
      after: "/images/p1-after.webp",
    },
    {
      title: "Storm Damage Roof Restoration",
      location: "DFW, TX",
      category: "Demo showcase",
      before: "/images/p2-before.webp",
      after: "/images/p2-after.webp",
    },
    {
      title: "Metal-to-Shingle Roof Conversion",
      location: "DFW, TX",
      category: "Demo showcase",
      before: "/images/p3-before.webp",
      after: "/images/p3-after.webp",
    },
  ],

  /* ---------- Warranty + Financing ---------- */
  warranty: {
    eyebrow: "The details matter",
    title: "No shortcuts. Especially where you cannot see them.",
    text: "A roof replacement is about more than the finished shingle surface. Existing materials, roof decking and installation details all deserve attention.",
    points: [
      "Full tear-off approach",
      "Decking condition inspection",
      "Attention to underlayment and installation details",
    ],
    image: "/images/p1-after.webp",
  },

  financing: {
    eyebrow: "Plan your roofing project",
    big: "DFW",
    bigLabel: "Roofing & restoration",
    title: "Start with a clear understanding of your roof.",
    points: [
      "Request a roof inspection",
      "Discuss material and project options",
      "Understand the recommended next steps",
    ],
    cta: {
      label: "Talk About Your Project",
      href: "#quote",
    },
    note: "Project scope and pricing are discussed after reviewing the property.",
  },

  /* ---------- Team ---------- */
  team: {
    eyebrow: "Meet the representative",
    title: "The person behind the standard.",
    members: [
      {
        name: "Sean Simpson",
        role: "Owner / DFW Roofing Specialist",
        image: "/images/team-1.jpg",
      },
    ],
  },

  /* ---------- Reviews ---------- */
  rating: "",
  reviewCount: "",
  reviewsIntro: {
    eyebrow: "Our approach",
    title: "The standard is in the work.",
  },
  reviews,

  /* ---------- Quote wizard ---------- */
  quote: {
    eyebrow: "Free roof inspection",
    title: "Let's take a closer look at your roof.",
    sub: "Tell us a little about your property and the roofing service you need. Request a free roof inspection and storm assessment.",
    bullets: [
      "Request a roof inspection",
      "Discuss storm damage concerns",
      "Explore roof replacement options",
    ],
    bgImage: "/images/p1-after.webp",
    services: [
      "Full Roof Replacement",
      "Hail & Wind Damage Inspection",
      "Insurance Claim Assistance",
      "Metal-to-Shingle Transformation",
      "Decking Repair",
      "Storm Restoration",
    ],

    // These values are placeholders required by the existing quote component.
    // Do not present them as real prices. The estimate UI should be replaced
    // with an inspection-request flow before the site is published.
    materials: [
      { label: "Shingle Roof Replacement", low: 0, high: 0 },
      { label: "Metal-to-Shingle Conversion", low: 0, high: 0 },
      { label: "Storm Damage Restoration", low: 0, high: 0 },
      { label: "Decking Repair", low: 0, high: 0 },
    ],

    sqft: {
      min: 800,
      max: 6000,
      step: 100,
      default: 2400,
    },
    disclaimer:
      "This is an inspection request, not an instant price estimate. Final project scope and pricing depend on an on-site roof assessment.",
  },

  /* ---------- Service areas ---------- */
  areasIntro: {
    eyebrow: "Where we work",
    title: "Proudly serving Fort Worth and the DFW area.",
    sub: "Roofing and restoration services for homeowners across North Texas.",
    note: "Outside these locations? Send an inspection request to discuss your property.",
  },

  serviceAreas: [
    "Fort Worth",
    "Springtown",
    "Dallas",
    "Wichita Falls",
    "DFW Metroplex",
  ],

  /* ---------- FAQ ---------- */
  faqsIntro: {
    eyebrow: "FAQ",
    title: "Questions about your roofing project?",
  },

  faqs: [
    {
      q: "Do you offer free roof inspections?",
      a: "You can submit a request through the website to arrange a free roof inspection and discuss your property's roofing needs.",
    },
    {
      q: "What is a full roof tear-off?",
      a: "A full tear-off involves removing the existing roofing materials before installing the new roofing system. The underlying decking can then be inspected for visible damage.",
    },
    {
      q: "What shingle materials do you work with?",
      a: "The supplied business information references Atlas shingles. Available shingle options and project specifications should be confirmed during consultation.",
    },
    {
      q: "What is Turbo Guard underlayment?",
      a: "Turbo Guard underlayment is referenced in the supplied roofing information. The exact product specification and suitability can be discussed during project planning.",
    },
    {
      q: "Can you help with hail or wind damage?",
      a: "The service offering includes hail and wind damage inspections, documentation and restoration assistance.",
    },
    {
      q: "Do you assist with insurance claims?",
      a: "Insurance claim assistance and restoration support are among the listed services. Coverage decisions remain with the insurance provider.",
    },
    {
      q: "Do you serve areas outside Fort Worth?",
      a: "The listed service areas include Fort Worth, Springtown, Dallas, Wichita Falls and the wider DFW Metroplex.",
    },
    {
      q: "How can I contact Sean?",
      a: "Submit the free roof inspection request form or message Sean directly through Instagram.",
    },
  ],

  /* ---------- Final CTA ---------- */
  cta: {
    title: "Your roof deserves more than a shortcut.",
    text: "Schedule your free roof inspection and storm assessment with Sean Simpson Roofing & Restoration.",
    primary: {
      label: "Request Free Roof Inspection",
      href: "#quote",
    },
  },

  /* ---------- Footer ---------- */
  footer: {
    year: 2026,
    about:
      "Sean Simpson Roofing & Restoration provides roof replacement, storm damage inspection and restoration services in Fort Worth and the DFW area.",
    social,
  },
};

export type Site = typeof site;

