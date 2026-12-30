interface IndustryDetail {
  title: string;
  metaTitle: string;
  metaDescription: string;
}

export const INDUSTRIES_DATA: Record<string, IndustryDetail> = {
  healthcare: {
    title: "Healthcare",
    metaTitle: "Healthcare Website & Digital Marketing | DizitalGrow",
    metaDescription:
      "Websites, local SEO and Google Ads for clinics, hospitals, labs and doctors in India. Help nearby patients find you and book without calling twice.",
  },

  "real-estate": {
    title: "Real Estate",
    metaTitle: "Real Estate Websites & Lead Generation | DizitalGrow",
    metaDescription:
      "High-converting property project landing pages, luxury real estate websites, and Meta lead generation ad campaigns for developers and property brokers.",
  },

  education: {
    title: "Education",
    metaTitle: "Education Websites & Admission Marketing | DizitalGrow",
    metaDescription:
      "Websites and admission campaigns for schools, colleges, coaching institutes and training companies in India. Clear course pages, every enquiry tracked.",
  },

  manufacturing: {
    title: "Manufacturing",
    metaTitle: "Manufacturing Websites & B2B Marketing | DizitalGrow",
    metaDescription:
      "Websites, product catalogues and search ads for Indian manufacturers and B2B suppliers. Show your real capability and receive complete RFQs.",
  },

  "professional-services": {
    title: "Professional Services",
    metaTitle: "Websites for Professional Services Firms | DizitalGrow",
    metaDescription:
      "Clear websites and search visibility for CA firms, law firms and consultancies in India, written within your council's rules on advertising.",
  },
};

