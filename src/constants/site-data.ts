

interface ServiceDetailData {
  category: "BUILD" | "REACH" | "CONVERT & MEASURE";
  title: string;
  heroDescription: string;
}

/* ========================================================================= */
/* DEDICATED SERVICE PAGES DATASETS (7 CORE SERVICES + META CAPI)            */
/* ========================================================================= */

export const SERVICE_DETAIL_PAGES: Record<string, ServiceDetailData> = {
  "web-development": {
    category: "BUILD",
    title: "Website Development",
    heroDescription:
      "Your website should explain what you offer, build trust, work smoothly across devices and guide visitors toward an enquiry or purchase.",
  },

  "web-applications": {
    category: "BUILD",
    title: "Web Application Development",
    heroDescription:
      "Build browser-based applications that help users interact with information, manage tasks and complete specific business operations.",
  },

  "mobile-apps": {
    category: "BUILD",
    title: "Mobile App Development",
    heroDescription:
      "Build mobile experiences around your users, product requirements and business workflows.",
  },

  "meta-ads": {
    category: "REACH",
    title: "Meta Ads",
    heroDescription:
      "Plan and manage campaigns designed around business objectives, relevant audiences, useful creatives and measurable website actions.",
  },

  "google-ads": {
    category: "REACH",
    title: "Google Ads",
    heroDescription:
      "Connect your business with people actively searching for relevant products and services.",
  },

  "seo-visibility": {
    category: "REACH",
    title: "SEO & Digital Visibility",
    heroDescription:
      "Improve your website's search foundations through technical SEO, content optimization, site architecture and useful search-focused content.",
  },

  "conversion-tracking": {
    category: "CONVERT & MEASURE",
    title: "Conversion Tracking",
    heroDescription:
      "Measure important website interactions, including enquiries, calls, signups and purchases, using suitable analytics and advertising measurement tools.",
  },
};

