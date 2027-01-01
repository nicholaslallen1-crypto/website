export const site = {
  name: "Allen & Cooper",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://allenandcooper.com",
  tagline: "AI infrastructure for institutional capital.",
  description:
    "Allen & Cooper builds AI-powered research and workflow systems for hedge funds, asset managers, insurers, pension funds and other institutional capital managers.",
  companyNumber: "Available on request",
  registeredOffice: "Available on request",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Enquiries available via the contact form",
  regulatoryStatus:
    "The firm currently presents AI research, workflow automation and consultancy services. Any regulated investment advice, portfolio management or capital-management offering is subject to separate legal and regulatory review.",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/offerings" },
  { label: "AI Research", href: "/research" },
  { label: "Approach", href: "/methodology" },
  { label: "Perspectives", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const productTiers = [
  {
    number: "01",
    label: "AI research desk",
    title: "A lower-cost research function.",
    description:
      "AI-enabled research infrastructure that helps a defined desk function produce consistent, auditable analytical output with human oversight.",
    audience: "Hedge funds & asset managers",
    status: "Available now",
    statusTone: "current",
  },
  {
    number: "02",
    label: "Workflow automation",
    title: "Take manual work out of the desk.",
    description:
      "Automate research collection, synthesis, reporting, monitoring and investment-committee preparation around the systems a team already uses.",
    audience: "Insurers, pensions & institutions",
    status: "Available now",
    statusTone: "current",
  },
  {
    number: "03",
    label: "Capital allocation systems",
    title: "Decision support that scales with trust.",
    description:
      "Future investment theses, portfolio strategy and capital-management capabilities may follow only after appropriate evidence, governance and regulatory review.",
    audience: "Future regulated tiers",
    status: "Roadmap",
    statusTone: "future",
  },
];

