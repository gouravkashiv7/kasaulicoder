// Extra copy for the individual service pages, keyed by service group id. Kept
// apart from lib/services.ts because the footer sends that file to every visitor.
// Answers must agree with the FAQs and prices in lib/pricing.ts.

export interface ServiceDetails {
  notNeeded: string[];
  questions: { q: string; a: string }[];
  projectSlugs: string[];
}

export const serviceDetails: Record<string, ServiceDetails> = {
  "product-engineering": {
    notNeeded: [
      "An existing tool already does the job. If a ready-made product fits how you work, start with that.",
      "You have not yet spoken to the people who would use it. A few conversations first will tell you what is worth building.",
    ],
    questions: [
      {
        q: "What does it cost to start?",
        a: "Builds range from a single-page website to a custom application, and the starting price of each is on this page. We scope your project and send a written quote before any work begins.",
      },
      {
        q: "How long does it take?",
        a: "It depends on how much the first version has to do, how many other systems it connects to, and how quickly content and decisions come back to us. Tell us about any deadline when you get in touch, so we can discuss what fits.",
      },
      {
        q: "What do you need from us?",
        a: "A description of what you want to build or improve, who will use it, and any existing systems it has to work with. Content, designs or sample data help if you have them.",
      },
      {
        q: "Who owns the code?",
        a: "You do, once the final payment clears. We keep the right to show the work in our portfolio.",
      },
    ],
    projectSlugs: ["offersnudge", "kaala-panchang", "technoledge-erp"],
  },
  "business-automation": {
    notNeeded: [
      "The task comes up rarely. If it takes a few minutes a month, doing it by hand may be the better choice.",
      "The process still changes every week. Settle how it should work first, then automate it.",
    ],
    questions: [
      {
        q: "What does it cost to start?",
        a: "There is no fixed starting price, because it depends on which tools are involved and how they share data. We look at the process and send a written quote before any work begins. If you also need a website, our Growth build includes email notifications, automations and integrations.",
      },
      {
        q: "How long does it take?",
        a: "It depends on how many tools are involved and how well they connect. In one of our projects the outside booking channels only offered calendar feeds, so availability had to be worked out from those, and staff confirm each request before it becomes a booking.",
      },
      {
        q: "What do you need from us?",
        a: "A walk through the process as it works today, a list of the tools it touches, and someone who can tell us what should happen in the unusual cases.",
      },
      {
        q: "Do we have to replace the tools we use now?",
        a: "Not necessarily. Much of this work is connecting the tools you already have, so information moves between them without being typed in twice.",
      },
    ],
    projectSlugs: ["the-retreat-operations-manager", "the-retreat-cottage"],
  },
  "seo-digital-growth": {
    notNeeded: [
      "Your customers come by referral and you cannot take on more work. More visitors would not help you yet.",
      "You need sales this week. Changes to a website take time to show in search results.",
    ],
    questions: [
      {
        q: "What does it cost to start?",
        a: "Ongoing SEO work is part of the Grow plan, and its monthly price is on this page. Hosting and domain fees charged by your provider are not included. Our website builds already include on-page SEO basics. If you only need a review or a set of fixes, we scope it and send a written quote.",
      },
      {
        q: "How long does it take?",
        a: "The work itself depends on the size of the site and what we find. How soon search engines respond is up to them. On the Grow plan you get a report each month on what was done.",
      },
      {
        q: "What do you need from us?",
        a: "Access to your website, and to Google Search Console if you use it. It also helps to know which services matter most to you and what your customers usually ask.",
      },
      {
        q: "Do you guarantee search rankings?",
        a: "No. Rankings depend on factors no one fully controls. We do the technical and on-page work that can be improved.",
      },
    ],
    projectSlugs: ["best-esim-provider", "kaala-panchang"],
  },
  "cloud-support": {
    notNeeded: [
      "Your site is on a hosted website builder that already looks after hosting, security and updates.",
      "Someone in your team already handles deployment, updates and fixes.",
    ],
    questions: [
      {
        q: "What does it cost to start?",
        a: "Care and Scale are the monthly plans for ongoing support, and their prices are on this page. Hosting and domain fees charged by your provider are not included. If you only need setup or deployment, we scope it and send a written quote.",
      },
      {
        q: "How long does it take to set up?",
        a: "It depends on where your application runs today, how it is deployed and whether data has to move. We look at the current setup first, then tell you what is involved.",
      },
      {
        q: "What do you need from us?",
        a: "Access to your hosting, domain and code, and one person who can approve changes.",
      },
      {
        q: "Can we stop a managed plan?",
        a: "Monthly plans can be cancelled with 30 days' notice. Annual plans are paid for the full year and cannot be cancelled or refunded part-way through.",
      },
    ],
    projectSlugs: ["technoledge-erp", "best-esim-provider"],
  },
};
