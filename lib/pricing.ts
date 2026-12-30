// Public "starting from" prices. Both currencies are set by hand; nothing is
// converted at runtime. Shared by the pricing page and its tests.

export type Currency = "INR" | "USD";
export type Money = { INR: number; USD: number };

export interface BuildTier {
  id: string;
  name: string;
  summary: string;
  features: string[];
  price: Money;
  startingFrom: true;
  popular?: boolean;
  serviceId: string;
}

export interface ManagedPlan {
  id: string;
  name: string;
  summary: string;
  features: string[];
  monthly: Money;
  serviceId: string;
}

export interface Addon {
  id: string;
  name: string;
  summary: string;
  price: Money;
}

export const buildTiers: BuildTier[] = [
  {
    id: "launch",
    name: "Launch",
    summary: "A single, fast, search-friendly page for a business or campaign.",
    features: [
      "Single-page website",
      "Responsive design",
      "On-page SEO basics and metadata",
      "Contact or enquiry form",
      "Deployment to your domain",
    ],
    price: { INR: 14999, USD: 349 },
    startingFrom: true,
    serviceId: "product-engineering",
  },
  {
    id: "business",
    name: "Business",
    summary: "A complete multi-page website that represents your business.",
    features: [
      "Up to 8 pages",
      "Blog or content section",
      "On-page SEO and site structure",
      "Speed and Core Web Vitals tuning",
      "Deployment, domain and SSL setup",
    ],
    price: { INR: 39999, USD: 899 },
    startingFrom: true,
    popular: true,
    serviceId: "product-engineering",
  },
  {
    id: "growth",
    name: "Growth",
    summary: "A CRM-based website that captures and tracks your leads.",
    features: [
      "Everything in Business",
      "Lead capture and pipeline",
      "Admin dashboard",
      "Email notifications and automations",
      "Integrations with tools you already use",
    ],
    price: { INR: 89999, USD: 1999 },
    startingFrom: true,
    serviceId: "product-engineering",
  },
  {
    id: "saas",
    name: "SaaS / Custom",
    summary: "A product or custom application, scoped around your business.",
    features: [
      "Product design and architecture",
      "Web application and APIs",
      "Auth, billing and admin tooling as needed",
      "Production deployment",
      "Scoped and quoted per project",
    ],
    price: { INR: 250000, USD: 5500 },
    startingFrom: true,
    serviceId: "product-engineering",
  },
];

// Development hours included in the Scale plan each month.
const SCALE_DEV_HOURS = 8;

export const managedPlans: ManagedPlan[] = [
  {
    id: "care",
    name: "Care",
    summary: "The essentials: we keep it online, updated and fixed.",
    features: [
      "Hosting setup and deployment",
      "Domain and SSL management",
      "Updates and security patches",
      "Uptime monitoring",
      "Bug fixes",
    ],
    monthly: { INR: 2999, USD: 59 },
    serviceId: "cloud-support",
  },
  {
    id: "grow",
    name: "Grow",
    summary: "Care, plus ongoing SEO work and reporting.",
    features: [
      "Everything in Care",
      "Managed SEO work",
      "Monthly report",
      "Content tweaks",
    ],
    monthly: { INR: 9999, USD: 199 },
    serviceId: "seo-digital-growth",
  },
  {
    id: "scale",
    name: "Scale",
    summary: "Priority help for CRM and SaaS products in production.",
    features: [
      "Everything in Grow",
      "Priority support",
      "CRM and SaaS maintenance",
      `${SCALE_DEV_HOURS} development hours each month`,
    ],
    monthly: { INR: 24999, USD: 499 },
    serviceId: "cloud-support",
  },
];

export const addons: Addon[] = [
  {
    id: "brand-identity",
    name: "Brand identity",
    summary: "Logo, colour palette, typography and brand guidelines.",
    price: { INR: 14999, USD: 349 },
  },
];

export const discounts = {
  annualMonthsPaid: 10,
  bundlePercent: 10,
  referralPercent: 5,
  // Set slotsLeft to a real number to show the launch offer; null hides it.
  launchOffer: { slotsLeft: null as number | null, label: "Launch offer" },
};

export const faqs = [
  {
    q: "Are these final prices?",
    a: "They are starting prices. Every project is scoped to your requirements, and you get a written quote before any work begins.",
  },
  {
    q: "What does the monthly plan cover?",
    a: `Care keeps your site deployed, updated, monitored and fixed. Grow adds managed SEO work and a monthly report. Scale adds priority support and ${SCALE_DEV_HOURS} development hours a month for CRM and SaaS products; unused hours do not carry over. Hosting and domain fees charged by your provider are not included in any plan.`,
  },
  {
    q: "Do you guarantee search rankings?",
    a: "No. Rankings depend on factors no one fully controls. We do the technical and on-page work that can be improved and report on it each month.",
  },
  {
    q: "How do the discounts work?",
    a: "Paying a managed plan annually gives you two months free. Taking a build together with any managed plan gives 10% off the build. Referrals earn a 5% credit on the referred client's first invoice.",
  },
  {
    q: "How does payment work?",
    a: "Builds are paid 50% upfront and 50% on delivery. Managed plans are billed in advance, monthly or annually.",
  },
  {
    q: "How many revisions are included?",
    a: "Every build includes 2 rounds of revisions. Further changes are quoted separately.",
  },
  {
    q: "Who owns the code and content?",
    a: "You do, once the final payment clears. We keep the right to show the work in our portfolio.",
  },
  {
    q: "Who owns the domain and hosting accounts?",
    a: "You do. We set them up in your name or move them to you, and you pay the provider directly.",
  },
  {
    q: "Can another developer take over later?",
    a: "Yes. Once the final payment clears you get the source code repository, access to the hosting and notes on how to run and deploy it.",
  },
  {
    q: "What happens if I stop a managed plan?",
    a: "Your site stays yours and keeps running on your hosting. We stop doing updates, monitoring and fixes when the notice period ends.",
  },
  {
    q: "What is your refund and cancellation policy?",
    a: "The upfront payment is not refundable once work has started. Monthly managed plans can be cancelled with 30 days' notice. Annual plans are paid for the full year and cannot be cancelled or refunded part-way through.",
  },
  {
    q: "Do the prices include tax?",
    a: "We do not add GST or any other tax to these prices at present. Any taxes or duties that apply in your own country are your responsibility.",
  },
  {
    q: "Why are prices shown in rupees or dollars?",
    a: "Prices are set separately for India and for international clients. You see rupees if you are in India and US dollars everywhere else, based on your location.",
  },
];

export function currencyForCountry(code: string | null | undefined): Currency {
  return code?.trim().toUpperCase() === "IN" ? "INR" : "USD";
}

export function formatPrice(
  amount: number,
  currency: Currency,
  plus = false,
): string {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const symbol = currency === "INR" ? "₹" : "$";
  return `${symbol}${new Intl.NumberFormat(locale).format(amount)}${plus ? "+" : ""}`;
}

export function annualPrice(monthly: number): number {
  return monthly * discounts.annualMonthsPaid;
}

export function bundleBuildPrice(price: number): number {
  return Math.round(price * (1 - discounts.bundlePercent / 100));
}
