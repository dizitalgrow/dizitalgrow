// Names and one-line summaries for the tool groups on /tools, and for the cards that link to each tool.

export interface ToolCategoryContent {
  name: string;
  /** One line for the tools directory. */
  short: string;
}

export const TOOL_BLURBS: Record<string, string> = {
  "freelance-rate-calculator": "Find a fair hourly rate from your income goal, costs, tax and billable hours.",
  "service-pricing-calculator": "Price a fixed project with confidence: hours, costs, overhead, margin and a buffer for scope creep.",
  "invoice-generator": "Make a clean, print-ready invoice with GST, discounts and payment details, right in your browser.",
  "quotation-generator": "Send a professional quote with phases, deliverables, validity and payment milestones.",
  "linkedin-headline-generator": "Get short headline ideas that say what you do, for recruiters and clients.",
  "linkedin-about-builder": "Turn your story, wins and next step into an About section people actually read.",
  "resume-summary-builder": "Write a 3 to 4 sentence summary that catches a recruiter's eye and passes ATS keyword checks.",
  "portfolio-content-planner": "Plan each project as a story: the problem, your approach and the result.",
  "instagram-bio-generator": "Make 150 characters count, with bio ideas that keep their line breaks.",
  "caption-formatter": "Keep paragraph spacing in your captions so they don't turn into one wall of text.",
  "youtube-description-builder": "Write a full description with summary, chapters and links that helps search and sends viewers to your site.",
  "social-media-content-calendar": "Get a balanced 7-day plan: teaching posts, proof, behind-the-scenes and offers.",
  "qr-code-generator": "Make high-contrast QR codes for links, WhatsApp, menus or Wi-Fi.",
  "percentage-calculator": "Find X% of a number, a change between two numbers, and more.",
  "discount-calculator": "Sale price, savings and the real discount on stacked offers.",
  "meta-title-generator": "Write page titles that fit Google's limit, with a live pixel counter so nothing gets cut off.",
  "serp-preview": "See how your page looks on Google desktop and mobile before you publish.",
  "utm-builder": "Build tracking links that show up correctly in GA4, with clean encoding and naming.",
  "slug-generator": "Turn a title into a short, clean, lowercase URL slug.",
  "open-graph-preview": "See how your link will look when shared on Facebook, LinkedIn, X and WhatsApp.",
  "gst-calculator": "Add GST to a price or take it out of a total, with the CGST, SGST and IGST split.",
  "whatsapp-link-generator": "Make a link that opens a chat with you, with the first message already typed.",
  "roas-calculator": "See your return on ad spend, your break-even point and the profit left after ads.",
  "ad-budget-calculator": "Start with the customers you want and work back to leads, clicks and monthly budget.",
  "profit-margin-calculator": "Find profit, margin and markup, or the price that reaches your target margin.",
  "emi-calculator": "See the monthly payment, total interest and full repayment on any loan.",
  "word-counter": "Count words and reading time as you type, and check your text against platform limits."
};

export const TOOL_CATEGORY_PAGES: Record<string, ToolCategoryContent> = {
  "career-students": {
    name: "Career and students",
    short: "Write a stronger LinkedIn profile, resume summary and portfolio plan."
  },
  "business-freelancers": {
    name: "Business and freelancers",
    short: "Price your work, then send clean invoices and quotes."
  },
  "marketing-seo": {
    name: "Marketing and SEO",
    short: "Preview search results, build links and QR codes you can track, and plan ad spend."
  },
  "creators-social-media": {
    name: "Creators and social media",
    short: "Format captions and bios, check lengths and plan a week of posts."
  },
  "everyday-calculators": {
    name: "Everyday calculators",
    short: "Work out GST, loan EMI, discounts and percentages."
  }
};
