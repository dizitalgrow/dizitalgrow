interface SolutionDetail {
  title: string;
  metaTitle: string;
  metaDescription: string;
}

export const SOLUTIONS_DATA: Record<string, SolutionDetail> = {

  "portfolio-websites": {
    title: "Personal and Portfolio Websites",
    metaTitle: "Personal & Portfolio Website Design in India",
    metaDescription:
      "Personal and portfolio websites for consultants, founders, designers and studios. Rank for your own name, show your best work and get enquiries directly.",
  },

  "ecommerce-websites": {
    title: "Ecommerce Websites",
    metaTitle: "Ecommerce Website Development | DizitalGrow",
    metaDescription:
      "Fast, conversion-focused e-commerce website development. Streamlined product catalogs, lightning-fast mobile checkouts, and server-side purchase tracking.",
  },

  "saas-development": {
    title: "SaaS Development",
    metaTitle: "SaaS Product Development & Web Applications | DizitalGrow",
    metaDescription:
      "Full-stack SaaS application development for founders and enterprises. Next.js engineering, multi-tenant databases, secure authentication, and recurring billing.",
  },

  "landing-pages": {
    title: "Landing Pages",
    metaTitle: "Landing Page Development & Optimization | DizitalGrow",
    metaDescription:
      "Landing pages made for your Google and Meta ads: one offer, fast loading, a short form or WhatsApp button, and tracking on every enquiry.",
  },
};

