export const company = {
  name: "NovintiX",
  tagline: "Accelerate Transformation To Shape Your Future",
  blurb:
    "NovintiX partners with life sciences and medical device companies to engineer, validate and bring compliant products to market.",
  address: "801 Springdale Drive, Suite 100-X, Exton, PA 19341",
  year: 2026,
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Insights", href: "/insights/" },
  { label: "Careers", href: "/careers/" },
];

export const offers = [
  { title: "Professional Growth", text: "Continuous learning opportunities and career development programs to help you reach your full potential." },
  { title: "Work-Life Balance", text: "Flexible working arrangements and supportive policies that respect your personal time." },
  { title: "Collaborative Culture", text: "Work alongside industry experts in a supportive and inclusive environment." },
  { title: "Impactful Work", text: "Make a real difference in healthcare by helping companies bring life-saving products to market." },
];
export const openings = [
  {
    title: "Technical Manager / Mechanical Engineer",
    location: "Exton, PA",
    summary:
      "Provide technical direction for EUDAMED implementation and maintenance, UDI and mechanical data oversight, and EU MDR compliance submissions.",
    requirements: [
      "Bachelor's in Mechanical or Industrial Engineering (or related field)",
      "5+ years of programme experience in EU MDR regulatory compliance",
      "ISO 13485, 14971 and 15223 compliance experience",
      "Windchill PLM experience",
      "Travel to unanticipated domestic US client sites required",
    ],
  },
];

// Placeholder articles — replace with real posts.
export const insights = [
  { slug: "eu-mdr-readiness", tag: "Regulatory", title: "Getting EU MDR submissions ready: where programmes stall", excerpt: "Common gaps in technical documentation and UDI data that delay conformity." },
  { slug: "plm-for-devices", tag: "Digital", title: "Why PLM discipline is the backbone of device compliance", excerpt: "How structured product data shortens audits and speeds change control." },
  { slug: "supply-chain-resilience", tag: "Supply Chain", title: "Building supplier resilience in regulated manufacturing", excerpt: "Qualification, monitoring and dual-sourcing without losing traceability." },
  { slug: "clinical-evidence", tag: "Clinical", title: "Planning clinical evidence early in product discovery", excerpt: "Aligning design inputs with the evidence regulators will ask for." },
];

export const pillars = ["Connect", "Reason", "Act", "Govern"];
