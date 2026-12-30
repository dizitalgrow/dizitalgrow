// Copy for the tool category pages and the cards that link to each tool.
import type { DetailItem } from "@/components/sections/Detail";
import type { FaqItem } from "@/components/ui/Faq";

export interface ToolCategoryContent {
  name: string;
  h1: [string, string];
  lead: string;
  /** One line for the tools directory. */
  short: string;
  detail: DetailItem[];
  faqs: FaqItem[];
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
  "json-formatter": "Format messy JSON, minify it, and spot the exact line of any syntax error.",
  "css-gradient-generator": "Design linear and radial gradients visually and copy clean CSS.",
  "box-shadow-generator": "Set offset, blur, spread and opacity visually, then copy the CSS.",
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
    h1: [
      "Free LinkedIn, resume and portfolio ",
      "tools"
    ],
    lead: "Write a sharper LinkedIn profile and resume, and plan portfolio case studies that show your impact.",
    short: "Write a stronger LinkedIn profile, resume summary and portfolio plan.",
    detail: [
      {
        title: "Which tool should I start with?",
        text: "Start with the resume summary, because it makes you choose the role you want. Reuse its best line for your LinkedIn headline, then tell the longer story in the About section."
      },
      {
        title: "Applying for your first job",
        text: "Use college projects, internships and certificates as proof. The portfolio planner helps you explain one project well, which gives you something specific to talk about in an interview.",
        link: {
          label: "Read the career guides",
          href: "/blog/category/career-growth"
        }
      }
    ],
    faqs: [
      {
        question: "Do these tools use AI to write for me?",
        answer: "They build text from templates and what you type. Read the result, change what doesn't sound like you and keep every claim true."
      },
      {
        question: "Can I use the text anywhere?",
        answer: "Yes. Copy it into LinkedIn, Naukri, a PDF resume or your own website."
      }
    ]
  },
  "business-freelancers": {
    name: "Business and freelancers",
    h1: [
      "Free pricing, invoice and quotation ",
      "tools"
    ],
    lead: "Work out what to charge, then send clean invoices and quotes your clients can trust.",
    short: "Price your work, then send clean invoices and quotes.",
    detail: [
      {
        title: "Use them in order",
        text: "Find your minimum hourly rate, price the project, send the quote, and turn it into an invoice once the client agrees. The numbers from one tool go straight into the next."
      },
      {
        title: "When a spreadsheet stops being enough",
        text: "If you send dozens of quotes a month or several people need the same records, a small web app can store clients, number invoices and show what is unpaid.",
        link: {
          label: "See web applications",
          href: "/solutions/web-applications"
        }
      }
    ],
    faqs: [
      {
        question: "Can I use these invoices for GST?",
        answer: "The invoice tool has fields for tax and business details. Check with your accountant that yours has everything your registration needs."
      },
      {
        question: "Are my clients' details stored?",
        answer: "No. The tools run in your browser. Save the PDF, because we don't keep a copy."
      }
    ]
  },
  "marketing-seo": {
    name: "Marketing and SEO",
    h1: [
      "Free SEO, ad and campaign link ",
      "tools"
    ],
    lead: "Preview how pages look on Google, build links you can track, and plan what to spend on ads.",
    short: "Preview search results, build trackable links and plan ad spend.",
    detail: [
      {
        title: "Before you publish a page",
        text: "Write the title, preview it in the search result, tidy the URL and check the share card. It takes a few minutes and fixes the mistakes people notice first."
      },
      {
        title: "Before you spend on ads",
        text: "Use the ad budget calculator to see what your target would cost and the ROAS calculator to find your break-even point. Then tag every link, so you know which one worked.",
        link: {
          label: "Read the Google Ads guides",
          href: "/blog/category/google-ads"
        }
      }
    ],
    faqs: [
      {
        question: "Will these tools improve my ranking?",
        answer: "They help you fix titles, links and previews. Ranking also depends on how useful the page is, how fast it loads and who links to it."
      },
      {
        question: "Do I need an account with Google or Meta?",
        answer: "Not to use the tools. You will need one to run ads or to see your own GA4 reports."
      }
    ]
  },
  "creators-social-media": {
    name: "Creators and social media",
    h1: [
      "Free tools for Instagram and YouTube ",
      "creators"
    ],
    lead: "Format captions and bios properly, write better descriptions and plan a week of posts.",
    short: "Format captions and bios, check lengths and plan a week of posts.",
    detail: [
      {
        title: "Plan first, then write",
        text: "Generate a week of ideas, pick the three you can really make, and write those captions in one sitting. It is easier to keep going than writing one post a day."
      },
      {
        title: "Turn followers into enquiries",
        text: "A bio with a clear offer and a WhatsApp link gives people a way to buy. Check which posts bring messages, not only likes.",
        link: {
          label: "Make a WhatsApp link",
          href: "/tools/whatsapp-link-generator"
        }
      }
    ],
    faqs: [
      {
        question: "Do the tools post for me?",
        answer: "No. They prepare the text. You copy it and post from your own account."
      },
      {
        question: "Do I need to connect my Instagram?",
        answer: "No. None of the tools ask for a login or password."
      }
    ]
  },
  "developer-utilities": {
    name: "Developer utilities",
    h1: [
      "Free JSON, CSS and QR code ",
      "tools"
    ],
    lead: "Format JSON, design gradients and shadows, and make QR codes, all inside your browser.",
    short: "Format JSON, make gradients, shadows and QR codes.",
    detail: [
      {
        title: "Everything stays on your device",
        text: "The tools run as code in your browser, so there is no upload step. You can check this in your browser's network tab. Even so, don't paste live passwords or keys into any website."
      },
      {
        title: "Copy, then check in your project",
        text: "The CSS tools give standard code with no library needed. Test the result on your own background and screen sizes before you ship it.",
        link: {
          label: "See how we build websites",
          href: "/services/web-development"
        }
      }
    ],
    faqs: [
      {
        question: "Do the tools work offline?",
        answer: "Once a tool has loaded, most of it keeps working without a connection. You need to be online to open the page."
      },
      {
        question: "Can I use the output in commercial work?",
        answer: "Yes. The CSS, JSON and QR codes you make are yours to use."
      }
    ]
  },
  "everyday-calculators": {
    name: "Everyday calculators",
    h1: [
      "Free GST, EMI, discount and percentage ",
      "calculators"
    ],
    lead: "Quick sums for Indian businesses and shoppers, with the working explained so you can check it.",
    short: "Work out GST, loan EMI, discounts and percentages.",
    detail: [
      {
        title: "Made for Indian numbers",
        text: "Amounts use rupees and Indian comma grouping, so ten lakh reads as 10,00,000. The GST calculator shows the CGST and SGST split for local sales and IGST for sales to other states."
      },
      {
        title: "Check the working yourself",
        text: "Each page gives the formula behind the answer. If your bill shows a different total, compare the steps to find out why.",
        link: {
          label: "Open the GST calculator",
          href: "/tools/gst-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Are the results rounded?",
        answer: "Amounts are rounded to two decimals or the nearest rupee. A bank or billing software may round at a different step, so small differences are normal."
      },
      {
        question: "Can I add a calculator like this to my website?",
        answer: "Yes, we build them. A price or loan calculator can also collect the enquiry."
      }
    ]
  }
};
