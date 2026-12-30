// Copy for every free tool page, keyed by URL slug. Layout lives in ToolPage.tsx.
import type { DetailItem } from "@/components/sections/Detail";
import type { FaqItem } from "@/components/ui/Faq";

export interface ToolPageContent {
  /** Short name used in the breadcrumb, cards and headings. */
  name: string;
  /** Heading, split so the last part can be underlined. */
  h1: [string, string];
  lead: string;
  steps: string[];
  detail: DetailItem[];
  faqs: FaqItem[];
  related: string[];
  cta: { href: string; label: string; title?: string; text?: string };
}

export const TOOL_PAGES: Record<string, ToolPageContent> = {
  "linkedin-headline-generator": {
    name: "LinkedIn headline generator",
    h1: [
      "LinkedIn headline ",
      "generator"
    ],
    lead: "Your headline is the first thing recruiters and clients see. Get short, keyword-rich options that say what you do.",
    steps: [
      "Add your role and skills",
      "Pick a tone",
      "Copy the headline you like"
    ],
    detail: [
      {
        title: "What a good LinkedIn headline says",
        text: "Name your role, who you help and one thing you are known for. \"Accountant for small exporters, GST and FEMA filings\" tells a reader far more than \"Finance professional\". Put the words a recruiter or client would search for near the start, because search results cut the line short."
      },
      {
        title: "Job seekers, founders and freelancers need different lines",
        text: "If you want a job, use the exact title from the postings you apply to, then two or three skills. If you run a business, lead with the problem you solve. If you freelance, say what you deliver and for whom."
      }
    ],
    faqs: [
      {
        question: "How long can a LinkedIn headline be?",
        answer: "Up to 220 characters, but the first 60 or so matter most in search results."
      },
      {
        question: "Should I write \"open to work\" in my headline?",
        answer: "You can, but it uses up space. LinkedIn has a separate open to work setting, so use the headline for your role and skills."
      },
      {
        question: "How often should I change my headline?",
        answer: "Change it when your role, target job or main offer changes. There is no benefit in editing it every week."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "linkedin-about-builder",
      "resume-summary-builder",
      "portfolio-content-planner"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "linkedin-about-builder": {
    name: "LinkedIn about builder",
    h1: [
      "LinkedIn about section ",
      "builder"
    ],
    lead: "Turn your story, wins and next step into an About section people actually read.",
    steps: [
      "Answer three prompts",
      "Review the draft",
      "Copy it to LinkedIn"
    ],
    detail: [
      {
        title: "Start with the two lines people see",
        text: "LinkedIn shows only the first lines of your About section until someone clicks to read more. Use them to say who you help and what changes for them. Leave your history for the lines below."
      },
      {
        title: "Use facts a reader can picture",
        text: "\"Handled payroll for 120 staff\" is stronger than \"results-driven HR professional\". Pick two or three pieces of work, say what you did and what came of it, then end with how to reach you."
      }
    ],
    faqs: [
      {
        question: "How long should a LinkedIn About be?",
        answer: "Three to five short paragraphs. Lead with who you help and how."
      },
      {
        question: "Should I write in first person?",
        answer: "Yes, for most people. \"I help\" reads like a person talking. Third person suits formal company bios."
      },
      {
        question: "What should the last line say?",
        answer: "One clear next step: message me about a role, book a call, or see my portfolio, with the link or email."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "linkedin-headline-generator",
      "resume-summary-builder",
      "portfolio-content-planner"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "resume-summary-builder": {
    name: "Resume summary builder",
    h1: [
      "Resume summary ",
      "builder"
    ],
    lead: "Write a 3 to 4 sentence summary that catches a recruiter's eye and passes ATS keyword checks.",
    steps: [
      "Enter the role you want",
      "Add skills from the job post",
      "Copy the summary"
    ],
    detail: [
      {
        title: "Match the summary to the job post",
        text: "Read the posting and note the job title and the skills it repeats. If you have those skills, use the same words in your summary. Applicant tracking software and busy recruiters both look for them first."
      },
      {
        title: "No experience yet? Write about what you have done",
        text: "Freshers can use internships, college projects, certifications and part-time work. Say what you built or handled, which tools you used and the role you want next.",
        link: {
          label: "Read our career guides",
          href: "/blog/category/career-growth"
        }
      }
    ],
    faqs: [
      {
        question: "What is an ATS?",
        answer: "Software companies use to scan resumes for keywords before a person reads them."
      },
      {
        question: "How long should a resume summary be?",
        answer: "Three to four sentences, or about 50 to 80 words. If it needs more, the detail belongs under your experience."
      },
      {
        question: "Summary or career objective?",
        answer: "A summary says what you bring. An objective says what you want. Most employers find the summary more useful."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "linkedin-headline-generator",
      "linkedin-about-builder",
      "portfolio-content-planner"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "portfolio-content-planner": {
    name: "Portfolio content planner",
    h1: [
      "Portfolio case study ",
      "planner"
    ],
    lead: "Plan each project as a story: the problem, your approach and the result.",
    steps: [
      "Fill in each section",
      "Reorder if needed",
      "Export the outline"
    ],
    detail: [
      {
        title: "Write the case study before you design it",
        text: "A page of images shows taste. A case study shows how you think. Write down what the client needed, what limits you worked within, what you decided and why. The layout becomes easier once those answers exist."
      },
      {
        title: "If you can't share results, say what you can",
        text: "Client work is often private. You can still describe the problem and your process, remove names, and mark the numbers as confidential. Never guess a figure to fill the gap.",
        link: {
          label: "See portfolio websites",
          href: "/solutions/portfolio-websites"
        }
      }
    ],
    faqs: [
      {
        question: "How many projects should a portfolio show?",
        answer: "Three to six strong ones beat twenty weak ones."
      },
      {
        question: "How long should a case study be?",
        answer: "Long enough to explain the decisions. For most projects that is 300 to 600 words with images between sections."
      },
      {
        question: "Can I include college or personal projects?",
        answer: "Yes. Label them clearly. A well explained personal project is better than a vague client one."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "linkedin-headline-generator",
      "linkedin-about-builder",
      "resume-summary-builder"
    ],
    cta: {
      href: "/solutions/portfolio-websites",
      label: "portfolio websites"
    }
  },
  "freelance-rate-calculator": {
    name: "Freelance rate calculator",
    h1: [
      "Freelance rate ",
      "calculator"
    ],
    lead: "Most freelancers undercharge. Add your target income, real billable hours, costs and tax to find a fair rate.",
    steps: [
      "Enter your income goal",
      "Be honest about billable hours",
      "Read hourly, daily and monthly rates"
    ],
    detail: [
      {
        title: "How the rate is worked out",
        text: "The calculator adds your target income, yearly business costs and tax, then divides the total by the hours you can really bill. Small changes in billable hours move the rate a lot, so be honest about time spent on calls, quotes and admin."
      },
      {
        title: "Treat the result as your floor",
        text: "The number is the least you need to earn, not the most a client will pay. Charge above it when the work is urgent, specialised or carries more responsibility.",
        link: {
          label: "Price a fixed project",
          href: "/tools/service-pricing-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Why is a freelance rate higher than a salary rate?",
        answer: "You pay your own tools, tax and unpaid admin time, and you don't bill every hour."
      },
      {
        question: "How many hours are really billable?",
        answer: "Often 20 to 30 a week once admin and sales are counted."
      },
      {
        question: "Should I charge per hour or per project?",
        answer: "Hourly is safer when the scope is unclear. Per project works better when you can describe exactly what will be delivered."
      },
      {
        question: "Should I add GST to my rate?",
        answer: "If you are registered for GST, quote your rate before tax and show GST as a separate line on the invoice."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "service-pricing-calculator",
      "invoice-generator",
      "quotation-generator"
    ],
    cta: {
      href: "/services/conversion-tracking",
      label: "conversion tracking"
    }
  },
  "service-pricing-calculator": {
    name: "Service pricing calculator",
    h1: [
      "Project pricing ",
      "calculator"
    ],
    lead: "Price a fixed project with confidence: hours, costs, overhead, margin and a buffer for scope creep.",
    steps: [
      "Estimate the hours",
      "Add costs and margin",
      "Copy the price into your quote"
    ],
    detail: [
      {
        title: "What to count before you quote",
        text: "List the hours for calls, revisions, testing and handover along with the main work. Then add software, travel and anyone you pay to help. Most underpriced projects miss one of these."
      },
      {
        title: "Keep the buffer separate from the margin",
        text: "The buffer covers work you didn't expect. The margin is what the business earns. If you use the buffer to give a discount, one extra revision round can wipe out the profit.",
        link: {
          label: "Turn the price into a quote",
          href: "/tools/quotation-generator"
        }
      }
    ],
    faqs: [
      {
        question: "Fixed fee or hourly?",
        answer: "Fixed fees suit clear scopes. Hourly suits open-ended work."
      },
      {
        question: "How much buffer should I add?",
        answer: "10 to 20% is common for well-defined projects."
      },
      {
        question: "What is scope creep?",
        answer: "Extra work that gets added after the price is agreed. A written list of what is included makes it easier to charge for changes."
      },
      {
        question: "Should I show the client my calculation?",
        answer: "Show what they get and the total. You only need to explain hours and margin if your contract is based on them."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "freelance-rate-calculator",
      "invoice-generator",
      "quotation-generator",
      "profit-margin-calculator"
    ],
    cta: {
      href: "/solutions/business-websites",
      label: "business websites"
    }
  },
  "invoice-generator": {
    name: "Invoice generator",
    h1: [
      "Free invoice ",
      "generator"
    ],
    lead: "Make a clean, print-ready invoice with GST, discounts and payment details, right in your browser.",
    steps: [
      "Add both parties' details",
      "Add line items and tax",
      "Download or print as PDF"
    ],
    detail: [
      {
        title: "Details that get an invoice paid faster",
        text: "Give every invoice its own number, a due date and clear payment details. Name the work the way the client approved it, so the person paying doesn't have to ask what it was for."
      },
      {
        title: "GST-registered and unregistered businesses",
        text: "If you are registered, include both GSTINs, the HSN or SAC code and the tax split. If you are not registered, don't charge GST or show it on the invoice. Ask your accountant when you are unsure.",
        link: {
          label: "Work out the GST",
          href: "/tools/gst-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "What must a GST invoice include?",
        answer: "Supplier and buyer GSTIN, invoice number and date, HSN or SAC code, taxable value and tax split."
      },
      {
        question: "How should I number invoices?",
        answer: "Use one running series each financial year, such as 2026-27/001. Don't skip or repeat numbers."
      },
      {
        question: "Is an invoice the same as a receipt?",
        answer: "No. An invoice asks for payment. A receipt confirms that you received it."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      }
    ],
    related: [
      "freelance-rate-calculator",
      "service-pricing-calculator",
      "quotation-generator"
    ],
    cta: {
      href: "/services/web-applications",
      label: "web applications"
    }
  },
  "quotation-generator": {
    name: "Quotation generator",
    h1: [
      "Free quotation ",
      "generator"
    ],
    lead: "Send a professional quote with phases, deliverables, validity and payment milestones.",
    steps: [
      "List phases and items",
      "Set validity and payment terms",
      "Download as PDF"
    ],
    detail: [
      {
        title: "What a clear quotation includes",
        text: "List what you will deliver, what you won't, how many revisions are included, when each part is due and when each payment falls. A client who understands the quote can approve it without another call."
      },
      {
        title: "Ask for payment in stages",
        text: "For longer projects, link payments to things the client can see: an advance to start, a part on design approval and the rest at handover. State it in the quote, before any work begins.",
        link: {
          label: "Work out the price first",
          href: "/tools/service-pricing-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Quote, estimate or invoice?",
        answer: "A quote is a fixed offer. An estimate is a rough guess. An invoice asks for payment."
      },
      {
        question: "How long should a quote be valid?",
        answer: "15 to 30 days is common."
      },
      {
        question: "Is a quotation legally binding?",
        answer: "It can become part of an agreement once the client accepts it in writing. For large projects, use a proper contract as well."
      },
      {
        question: "Should the quote include GST?",
        answer: "Show the price before tax, the GST rate and the total, so there are no surprises on the invoice."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "freelance-rate-calculator",
      "service-pricing-calculator",
      "invoice-generator"
    ],
    cta: {
      href: "/solutions/business-websites",
      label: "business websites"
    }
  },
  "meta-title-generator": {
    name: "Meta title generator",
    h1: [
      "Meta title ",
      "generator"
    ],
    lead: "Write page titles that fit Google's limit, with a live pixel counter so nothing gets cut off.",
    steps: [
      "Enter keyword and brand",
      "Pick a suggestion",
      "Check the pixel bar is green"
    ],
    detail: [
      {
        title: "How to write a title people click",
        text: "Start with what the page is about in the words a customer would search. Add one helpful detail, such as a city, a price range or who it is for. Put your brand name last."
      },
      {
        title: "Fix these title mistakes first",
        text: "Look for pages that share the same title, titles that only say Home or Services, and titles stuffed with the same keyword three times. Fixing those usually matters more than polishing a good title.",
        link: {
          label: "See our SEO service",
          href: "/services/seo-visibility"
        }
      }
    ],
    faqs: [
      {
        question: "Why do titles get cut off?",
        answer: "Google shows about 580 pixels, roughly 55 to 60 characters."
      },
      {
        question: "Should every page have a unique title?",
        answer: "Yes. Duplicate titles confuse search engines."
      },
      {
        question: "Is the meta title the same as the H1?",
        answer: "No. The title shows in search results and browser tabs. The H1 is the heading on the page. They should agree, but don't have to match word for word."
      },
      {
        question: "Does the brand name need to be in every title?",
        answer: "It helps people recognise you. Drop it on pages where the title would get cut off."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "serp-preview",
      "utm-builder",
      "slug-generator",
      "word-counter"
    ],
    cta: {
      href: "/services/seo-visibility",
      label: "SEO"
    }
  },
  "serp-preview": {
    name: "SERP preview",
    h1: [
      "Google search result ",
      "preview"
    ],
    lead: "See how your page looks on Google desktop and mobile before you publish.",
    steps: [
      "Paste title, description and URL",
      "Switch desktop and mobile",
      "Fix anything that's cut off"
    ],
    detail: [
      {
        title: "What to check in the preview",
        text: "Read the title and description as a stranger would. Can you tell what the page offers and who it is for? Is the most important part visible before the cut-off on mobile? If not, move it forward."
      },
      {
        title: "Why the real result can look different",
        text: "Google picks the title and description for each search. It often uses text from the page if that answers the search better. Clear headings and a direct first paragraph give it good text to choose from.",
        link: {
          label: "Write a better title",
          href: "/tools/meta-title-generator"
        }
      }
    ],
    faqs: [
      {
        question: "Do keywords in the description help ranking?",
        answer: "Not directly, but they can raise clicks because Google bolds them."
      },
      {
        question: "Why does Google show a different title?",
        answer: "Google sometimes rewrites titles it thinks don't match the page."
      },
      {
        question: "How long should a meta description be?",
        answer: "Around 150 to 160 characters fits on desktop. Put the main point in the first 120 for phones."
      },
      {
        question: "How long until Google shows my new title?",
        answer: "It updates after Google crawls the page again. That can take days or weeks. You can request indexing in Search Console."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "meta-title-generator",
      "utm-builder",
      "slug-generator",
      "open-graph-preview"
    ],
    cta: {
      href: "/services/seo-visibility",
      label: "SEO"
    }
  },
  "utm-builder": {
    name: "UTM builder",
    h1: [
      "UTM campaign link ",
      "builder"
    ],
    lead: "Build tracking links that show up correctly in GA4, with clean encoding and naming.",
    steps: [
      "Paste your page URL",
      "Fill source, medium and campaign",
      "Copy the link"
    ],
    detail: [
      {
        title: "What each UTM field means",
        text: "Source is where the link sits, such as instagram or newsletter. Medium is the type of traffic, such as cpc, email or social. Campaign is the offer or launch. With those three, GA4 can show which effort brought each visit."
      },
      {
        title: "Where to use UTM links",
        text: "Use them for links you place yourself: WhatsApp broadcasts, emails, Instagram bio, QR codes and partner sites. Google Ads already has auto-tagging, so leave that switched on.",
        link: {
          label: "Get your tracking set up",
          href: "/services/conversion-tracking"
        }
      }
    ],
    faqs: [
      {
        question: "Should I use UTMs on internal links?",
        answer: "No. It resets the session and breaks your reports."
      },
      {
        question: "What naming rule should I follow?",
        answer: "Lowercase, no spaces, and the same words every time."
      },
      {
        question: "Where do I see UTM data in GA4?",
        answer: "Open Reports, then Acquisition, then Traffic acquisition. Change the main dimension to session source, medium or campaign."
      },
      {
        question: "Are UTM tags case sensitive?",
        answer: "Yes. Instagram and instagram show as two sources, so keep everything lowercase."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "meta-title-generator",
      "serp-preview",
      "slug-generator",
      "roas-calculator"
    ],
    cta: {
      href: "/services/conversion-tracking",
      label: "conversion tracking"
    }
  },
  "slug-generator": {
    name: "Slug generator",
    h1: [
      "URL slug ",
      "generator"
    ],
    lead: "Turn a title into a short, clean, lowercase URL slug.",
    steps: [
      "Paste a title",
      "Remove extra words if you like",
      "Copy the slug"
    ],
    detail: [
      {
        title: "What makes a good URL slug",
        text: "Keep it short, lowercase and readable. Someone should be able to guess the page from the address alone. Leave out dates and numbers that will be wrong next year."
      },
      {
        title: "Changing a slug on a live page",
        text: "A new slug is a new address. Set up a permanent redirect from the old one, update the links on your own site and check the sitemap. Without that, visitors and Google both land on an error page.",
        link: {
          label: "Preview it in Google",
          href: "/tools/serp-preview"
        }
      }
    ],
    faqs: [
      {
        question: "Hyphens or underscores?",
        answer: "Hyphens. Google reads them as spaces between words."
      },
      {
        question: "Keep words like 'and' or 'the'?",
        answer: "Usually drop them to keep slugs short."
      },
      {
        question: "How long should a slug be?",
        answer: "Three to six words is enough for most pages."
      },
      {
        question: "Should a slug include the keyword?",
        answer: "Yes, if it reads naturally. The page topic and your main keyword are usually the same words."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "meta-title-generator",
      "serp-preview",
      "utm-builder",
      "open-graph-preview"
    ],
    cta: {
      href: "/services/seo-visibility",
      label: "SEO"
    }
  },
  "open-graph-preview": {
    name: "Open Graph preview",
    h1: [
      "Social share card ",
      "preview"
    ],
    lead: "See how your link will look when shared on Facebook, LinkedIn, X and WhatsApp.",
    steps: [
      "Add title, description and image",
      "Switch between apps",
      "Fix sizes that look wrong"
    ],
    detail: [
      {
        title: "Why the share card matters",
        text: "Many people first see your page as a card in a WhatsApp group or a LinkedIn post. A clear image and title tell them what they will get. A missing image makes the link look broken."
      },
      {
        title: "The tags behind the card",
        text: "The card is built from og:title, og:description and og:image in the page code. Give every important page its own image and title, and use a full https address for the image.",
        link: {
          label: "See website development",
          href: "/services/web-development"
        }
      }
    ],
    faqs: [
      {
        question: "What image size is best?",
        answer: "1200 × 630 pixels works on most apps."
      },
      {
        question: "Why is my old image still showing?",
        answer: "Apps cache cards. Use each platform's debugger to refresh."
      },
      {
        question: "Do Open Graph tags help SEO?",
        answer: "They don't directly change rankings. They affect how the link looks when it is shared, and so how many people open it."
      },
      {
        question: "Why does WhatsApp show no image?",
        answer: "The image may be too large, blocked or missing a full address. Keep the file light and check that it opens in a private browser window."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "meta-title-generator",
      "serp-preview",
      "utm-builder"
    ],
    cta: {
      href: "/services/meta-ads",
      label: "Meta Ads management"
    }
  },
  "instagram-bio-generator": {
    name: "Instagram bio generator",
    h1: [
      "Instagram bio ",
      "generator"
    ],
    lead: "You get 150 characters. Make them count with bio ideas that keep their line breaks.",
    steps: [
      "Describe yourself",
      "Pick a style",
      "Copy with line breaks intact"
    ],
    detail: [
      {
        title: "What a business bio should answer",
        text: "A visitor wants to know what you sell, where you are or deliver, and how to order. Use one short line for each. Then point to the link or the message button."
      },
      {
        title: "Go easy on fancy fonts",
        text: "Styled letters are special symbols, not real text. Screen readers may skip them and Instagram search may not read them. Keep your name, service and city in plain letters."
      }
    ],
    faqs: [
      {
        question: "How long can an Instagram bio be?",
        answer: "150 characters."
      },
      {
        question: "What should a small business put in its bio?",
        answer: "What you sell, your city or delivery area, one reason to choose you, and how to order or book."
      },
      {
        question: "Can I put a WhatsApp link in my bio?",
        answer: "Yes. Create a click-to-chat link and add it as your website link or in the links section."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "caption-formatter",
      "youtube-description-builder",
      "social-media-content-calendar",
      "whatsapp-link-generator"
    ],
    cta: {
      href: "/services/meta-ads",
      label: "Meta Ads management"
    }
  },
  "caption-formatter": {
    name: "Caption formatter",
    h1: [
      "Instagram caption ",
      "formatter"
    ],
    lead: "Keep paragraph spacing in your captions so they don't turn into one wall of text.",
    steps: [
      "Paste your caption",
      "Click format",
      "Copy and paste into Instagram"
    ],
    detail: [
      {
        title: "Write for the first line",
        text: "Instagram cuts captions in the feed and hides the rest behind a \"more\" link. Put the reason to read in the first sentence, and leave thank-yous and hashtags for the end."
      },
      {
        title: "Short paragraphs are easier to finish",
        text: "One idea per paragraph works well on a phone. If a paragraph runs past three lines, split it. End with a single question or action so people know what to do next."
      }
    ],
    faqs: [
      {
        question: "Why does Instagram remove my line breaks?",
        answer: "Empty lines get stripped. The formatter adds an invisible character to keep them."
      },
      {
        question: "How long can an Instagram caption be?",
        answer: "Up to 2,200 characters, including spaces and hashtags."
      },
      {
        question: "Does the formatter work for LinkedIn and Facebook?",
        answer: "Yes. Both usually keep normal line breaks, so you can paste the same text there."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "instagram-bio-generator",
      "youtube-description-builder",
      "social-media-content-calendar",
      "word-counter"
    ],
    cta: {
      href: "/services/meta-ads",
      label: "Meta Ads management"
    }
  },
  "youtube-description-builder": {
    name: "YouTube description builder",
    h1: [
      "YouTube description ",
      "builder"
    ],
    lead: "Write a full description with summary, chapters and links that helps search and sends viewers to your site.",
    steps: [
      "Add summary and chapters",
      "Add links and tags",
      "Copy into YouTube"
    ],
    detail: [
      {
        title: "Put the useful part first",
        text: "YouTube shows the first couple of lines before \"more\". Say what the video covers in plain words and add your most important link there. The rest can hold chapters, sources and social links."
      },
      {
        title: "How to make chapters work",
        text: "Start the list at 0:00, add at least three timestamps in order and make every chapter ten seconds or longer. Name each one after the question it answers."
      }
    ],
    faqs: [
      {
        question: "Do chapters help?",
        answer: "Yes. They improve viewing and can appear in Google results."
      },
      {
        question: "How long can a YouTube description be?",
        answer: "Up to 5,000 characters. A few clear lines plus chapters and links is enough for most videos."
      },
      {
        question: "Do I need to disclose affiliate links?",
        answer: "Yes. Tell viewers when you earn from a link, and use YouTube's paid promotion setting for sponsored videos."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "instagram-bio-generator",
      "caption-formatter",
      "social-media-content-calendar",
      "word-counter"
    ],
    cta: {
      href: "/services/seo-visibility",
      label: "SEO"
    }
  },
  "social-media-content-calendar": {
    name: "Content calendar",
    h1: [
      "Social media content ",
      "calendar"
    ],
    lead: "Get a balanced 7-day plan: teaching posts, proof, behind-the-scenes and offers.",
    steps: [
      "Enter niche and goal",
      "Generate the week",
      "Copy or export"
    ],
    detail: [
      {
        title: "Mix four kinds of posts",
        text: "Teach something, show proof, show how the work gets done, and make an offer. If every post sells, people stop looking. If none do, nobody knows what they can buy."
      },
      {
        title: "Plan a week, then repeat what works",
        text: "Write and shoot a week of posts in one sitting. At the end of the week, check which ones brought messages, saves or enquiries, and make more like those.",
        link: {
          label: "Run ads behind your best posts",
          href: "/services/meta-ads"
        }
      }
    ],
    faqs: [
      {
        question: "How often should I post?",
        answer: "Consistency beats volume. Three good posts a week is a solid start."
      },
      {
        question: "What is a content pillar?",
        answer: "A topic you return to often, such as customer questions or behind the scenes. Three or four are enough for a small business."
      },
      {
        question: "What is the best time to post?",
        answer: "It depends on your followers. Check the audience section in Instagram Insights and test two time slots for a few weeks."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "instagram-bio-generator",
      "caption-formatter",
      "youtube-description-builder"
    ],
    cta: {
      href: "/services/meta-ads",
      label: "Meta Ads management"
    }
  },
  "json-formatter": {
    name: "JSON formatter",
    h1: [
      "JSON formatter and ",
      "validator"
    ],
    lead: "Format messy JSON, minify it, and spot the exact line of any syntax error.",
    steps: [
      "Paste JSON",
      "Format or minify",
      "Fix errors at the marked line"
    ],
    detail: [
      {
        title: "Common reasons JSON fails",
        text: "Look for a comma after the last item, single quotes in place of double quotes, a missing bracket, or comments left in the file. JSON does not allow any of them."
      },
      {
        title: "Format for reading, minify for sending",
        text: "Use the formatted version when you debug or review. Use the minified version in an API request or a config that a machine reads, since it is smaller.",
        link: {
          label: "See web app development",
          href: "/services/web-applications"
        }
      }
    ],
    faqs: [
      {
        question: "Is it safe to paste private data?",
        answer: "It runs in your browser and sends nothing, but avoid pasting live secret keys anywhere."
      },
      {
        question: "Why does valid JavaScript fail?",
        answer: "JSON needs double quotes and no trailing commas."
      },
      {
        question: "What does JSON stand for?",
        answer: "JavaScript Object Notation. It is a text format that most programming languages and APIs can read."
      },
      {
        question: "Does formatting change my data?",
        answer: "No. It only changes spaces and line breaks. Keys, values and order stay the same."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      }
    ],
    related: [
      "css-gradient-generator",
      "box-shadow-generator",
      "qr-code-generator"
    ],
    cta: {
      href: "/services/web-applications",
      label: "web applications"
    }
  },
  "css-gradient-generator": {
    name: "CSS gradient generator",
    h1: [
      "CSS gradient ",
      "generator"
    ],
    lead: "Design linear and radial gradients visually and copy clean CSS.",
    steps: [
      "Pick type and angle",
      "Add colour stops",
      "Copy the CSS"
    ],
    detail: [
      {
        title: "Keep text readable on a gradient",
        text: "Check your text against both the lightest and the darkest part of the gradient. If it fails at one end, narrow the range of colours or put the text on a solid panel."
      },
      {
        title: "Avoid the muddy middle",
        text: "Two colours from opposite sides of the colour wheel can turn grey where they meet. Add a third stop between them, or pick colours that sit closer together."
      }
    ],
    faqs: [
      {
        question: "Do gradients slow a page?",
        answer: "No. CSS gradients are lighter than image files."
      },
      {
        question: "Do CSS gradients work in every browser?",
        answer: "Yes. Linear and radial gradients work in all current browsers without prefixes."
      },
      {
        question: "Can I use a gradient on text?",
        answer: "Yes, with background-clip set to text and a transparent text colour. Always set a plain fallback colour."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "json-formatter",
      "box-shadow-generator",
      "qr-code-generator"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "box-shadow-generator": {
    name: "Box shadow generator",
    h1: [
      "CSS box shadow ",
      "generator"
    ],
    lead: "Set offset, blur, spread and opacity visually, then copy the CSS.",
    steps: [
      "Move the sliders",
      "Preview on the card",
      "Copy the CSS"
    ],
    detail: [
      {
        title: "Shadows should explain height",
        text: "A shadow tells people that something sits above the page, like a menu or a dialog. If every card has one, it stops meaning anything. Use a border or background for the rest."
      },
      {
        title: "Softer usually looks better",
        text: "Low opacity with a larger blur looks closer to real light than a dark, hard edge. Keep the light coming from the same direction across the whole page."
      }
    ],
    faqs: [
      {
        question: "What is an inset shadow?",
        answer: "A shadow drawn inside the box instead of outside."
      },
      {
        question: "What do the four box-shadow numbers mean?",
        answer: "Horizontal offset, vertical offset, blur and spread, in that order. The colour comes after them."
      },
      {
        question: "Can one element have two shadows?",
        answer: "Yes. Separate them with a comma. The first one sits on top."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "json-formatter",
      "css-gradient-generator",
      "qr-code-generator"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "qr-code-generator": {
    name: "QR code generator",
    h1: [
      "Free QR code ",
      "generator"
    ],
    lead: "Make high-contrast QR codes for links, WhatsApp, menus or Wi-Fi. Download as SVG or PNG.",
    steps: [
      "Choose the type",
      "Enter the content",
      "Download SVG or PNG"
    ],
    detail: [
      {
        title: "Print a code that scans the first time",
        text: "Use dark on light, leave a clear margin around the code and print it at least 2 cm wide for something held in the hand. For a wall or window, make it bigger. Test it with two phones before you print a batch."
      },
      {
        title: "Know which code brought people in",
        text: "Add UTM tags to the link before you create the code. Then GA4 can tell visits from the counter card apart from visits from the packaging.",
        link: {
          label: "Build a tagged link",
          href: "/tools/utm-builder"
        }
      }
    ],
    faqs: [
      {
        question: "Do these QR codes expire?",
        answer: "No. They are static and work as long as the link does."
      },
      {
        question: "SVG or PNG: which should I download?",
        answer: "SVG for print, because it stays sharp at any size. PNG for documents, chats and social posts."
      },
      {
        question: "Can I change the link later?",
        answer: "Not in a static code. Point it to a page on your own site, then change what that page shows."
      },
      {
        question: "Is it free?",
        answer: "Yes. No sign-up, no limits and no ads."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "json-formatter",
      "css-gradient-generator",
      "box-shadow-generator",
      "whatsapp-link-generator"
    ],
    cta: {
      href: "/services/web-development",
      label: "website development"
    }
  },
  "percentage-calculator": {
    name: "Percentage calculator",
    h1: [
      "Percentage ",
      "calculator"
    ],
    lead: "Solve percentage questions in seconds, with the working shown step by step.",
    steps: [
      "Pick what you want to find",
      "Enter the numbers",
      "Read the steps"
    ],
    detail: [
      {
        title: "The three formulas",
        text: "X% of Y is X ÷ 100 × Y. To find what percent A is of B, use A ÷ B × 100. For a change, subtract the old number from the new one, divide by the old number and multiply by 100."
      },
      {
        title: "Percent and percentage points are different",
        text: "If a conversion rate goes from 2% to 3%, it rose by one percentage point, but by 50 percent. Reports often mix the two up, so check which one is meant.",
        link: {
          label: "Work out profit margin",
          href: "/tools/profit-margin-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "How do I work out a percentage discount?",
        answer: "Discount ÷ original price × 100."
      },
      {
        question: "Markup or margin?",
        answer: "Markup is on cost. Margin is on selling price."
      },
      {
        question: "How do I reverse a percentage?",
        answer: "Divide the final amount by 1 plus the rate. A price of 1,180 that includes 18% was 1,180 ÷ 1.18, which is 1,000."
      },
      {
        question: "Why doesn't a 50% rise cancel a 50% fall?",
        answer: "The second percentage applies to a smaller number. 100 falls to 50, and a 50% rise from there only gives 75."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "discount-calculator",
      "gst-calculator",
      "emi-calculator"
    ],
    cta: {
      href: "/services/conversion-tracking",
      label: "conversion tracking"
    }
  },
  "gst-calculator": {
    name: "GST calculator",
    h1: [
      "GST ",
      "calculator"
    ],
    lead: "Add GST to a price or take it out of a total. See the CGST and SGST split instantly.",
    steps: [
      "Enter the amount",
      "Choose add GST or remove GST",
      "Pick the rate and read the split"
    ],
    detail: [
      {
        title: "GST rates since September 2025",
        text: "From 22 September 2025, most goods and services are taxed at 5% or 18%, with 40% on luxury and sin goods. The old 12% and 28% slabs were dropped. For an older bill, or a special rate, type the rate into the custom box."
      },
      {
        title: "The formulas used",
        text: "To add GST: amount × rate ÷ 100. To take it out of a total: total − (total × 100 ÷ (100 + rate)). At 18%, a price of ₹1,000 becomes ₹1,180, and ₹1,180 contains ₹180 of tax.",
        link: {
          label: "Make a GST invoice",
          href: "/tools/invoice-generator"
        }
      }
    ],
    faqs: [
      {
        question: "What is the difference between GST inclusive and exclusive?",
        answer: "Exclusive means tax is added on top of the price. Inclusive means the price already has tax inside it."
      },
      {
        question: "When do I use CGST and SGST, and when IGST?",
        answer: "CGST and SGST apply to sales within your state, split half and half. IGST applies to sales to another state."
      },
      {
        question: "Which GST rate applies to digital agency services?",
        answer: "Most IT and digital services fall under 18%. Confirm with your accountant for your exact case."
      },
      {
        question: "How do I work out GST from the total price?",
        answer: "Divide the total by 1 plus the rate. For 18%, divide by 1.18 to get the price before tax. The rest is GST."
      },
      {
        question: "Is my data saved?",
        answer: "No. The calculation runs in your browser and nothing is sent anywhere."
      }
    ],
    related: [
      "invoice-generator",
      "discount-calculator",
      "quotation-generator",
      "emi-calculator"
    ],
    cta: {
      href: "/solutions/ecommerce-websites",
      label: "ecommerce websites"
    }
  },
  "discount-calculator": {
    name: "Discount calculator",
    h1: [
      "Discount and sale ",
      "calculator"
    ],
    lead: "See the final price, what you save, and the real discount when offers stack.",
    steps: [
      "Enter the price",
      "Add the discounts",
      "See the final price"
    ],
    detail: [
      {
        title: "How stacked discounts work",
        text: "The second offer applies to the price after the first. On ₹1,000, 20% off gives ₹800, and another 10% off gives ₹720. That is a 28% discount, not 30%."
      },
      {
        title: "Planning a sale? Check your margin first",
        text: "A 20% discount on a product with a 40% margin takes away half your profit on each sale. Work out what is left before you announce the offer.",
        link: {
          label: "Check your margin",
          href: "/tools/profit-margin-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Why isn't 20% plus 10% equal to 30% off?",
        answer: "The second discount applies to the already reduced price, so it's 28%."
      },
      {
        question: "How do discounts affect ROAS?",
        answer: "Lower prices lower revenue per sale, so ROAS targets need adjusting."
      },
      {
        question: "How do I find the original price from the sale price?",
        answer: "Divide the sale price by 1 minus the discount. ₹750 after 25% off was ₹750 ÷ 0.75, which is ₹1,000."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "percentage-calculator",
      "gst-calculator",
      "profit-margin-calculator"
    ],
    cta: {
      href: "/solutions/ecommerce-websites",
      label: "ecommerce websites"
    }
  },
  "whatsapp-link-generator": {
    name: "WhatsApp link generator",
    h1: [
      "WhatsApp link ",
      "generator"
    ],
    lead: "Make a link that opens a WhatsApp chat with you, with the first message already typed.",
    steps: [
      "Enter your WhatsApp number",
      "Write the first message",
      "Copy the link or test it"
    ],
    detail: [
      {
        title: "Why use a click-to-chat link",
        text: "People don't have to save your number before they message you. One tap opens the chat. That helps on a website button, an Instagram bio, an ad or a printed QR code."
      },
      {
        title: "Write a message that saves you a question",
        text: "Fill in what you would ask anyway: \"Hi, I'd like a price for…\" or \"I want to book a visit on…\". Use a different message on each page and you can tell where the person came from.",
        link: {
          label: "Turn the link into a QR code",
          href: "/tools/qr-code-generator"
        }
      }
    ],
    faqs: [
      {
        question: "Does it work with WhatsApp Business?",
        answer: "Yes. The same link works for normal WhatsApp and WhatsApp Business numbers."
      },
      {
        question: "How should I type the number?",
        answer: "Use the country code and the full number, without plus signs, spaces or a leading zero. The tool cleans this up for you."
      },
      {
        question: "Can I count clicks on the link?",
        answer: "Yes, on your own website, by tracking the button click as an event in GA4. The WhatsApp link itself has no statistics."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "qr-code-generator",
      "utm-builder",
      "instagram-bio-generator"
    ],
    cta: {
      href: "/services/conversion-tracking",
      label: "conversion tracking"
    }
  },
  "roas-calculator": {
    name: "ROAS calculator",
    h1: [
      "ROAS ",
      "calculator"
    ],
    lead: "See what your ads returned, the ROAS you need to break even, and what is left as profit.",
    steps: [
      "Enter what you spent on ads",
      "Enter the sales those ads brought",
      "Add your gross margin and compare"
    ],
    detail: [
      {
        title: "ROAS and break-even ROAS",
        text: "ROAS is sales from ads divided by ad spend. Spend ₹10,000, sell ₹40,000, and the ROAS is 4. Break-even ROAS is 100 divided by your gross margin. With a 25% margin you need a ROAS of 4 just to cover the ads and the product cost."
      },
      {
        title: "A high ROAS can still lose money",
        text: "ROAS ignores product cost, shipping, returns and fees. Two stores with the same ROAS can have opposite results if their margins differ. Always compare it with your break-even number.",
        link: {
          label: "See our Google Ads service",
          href: "/services/google-ads"
        }
      },
      {
        title: "Check that the sales number is real",
        text: "If tracking misses orders, ROAS looks too low. If the same order is counted twice, it looks too high. Compare the ad platform's number with your own order list before you change a budget.",
        link: {
          label: "Fix your tracking",
          href: "/services/conversion-tracking"
        }
      }
    ],
    faqs: [
      {
        question: "What is a good ROAS?",
        answer: "Any number comfortably above your break-even ROAS. A store with a 60% margin can profit at 2, while one with a 20% margin needs more than 5."
      },
      {
        question: "What is the difference between ROAS and ROI?",
        answer: "ROAS compares sales with ad spend only. ROI compares profit with everything you spent."
      },
      {
        question: "Can I use this for lead generation?",
        answer: "Yes. Use the value of the customers who came from those leads as the sales figure. For planning, the ad budget calculator fits better."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "ad-budget-calculator",
      "profit-margin-calculator",
      "utm-builder"
    ],
    cta: {
      href: "/services/google-ads",
      label: "Google Ads management"
    }
  },
  "ad-budget-calculator": {
    name: "Ad budget calculator",
    h1: [
      "Ad budget ",
      "calculator"
    ],
    lead: "Start with the customers you want each month and work back to the leads, clicks and budget you need.",
    steps: [
      "Enter the customers you want a month",
      "Add your close rate and page conversion rate",
      "Enter your cost per click and read the budget"
    ],
    detail: [
      {
        title: "How the budget is worked out",
        text: "Customers wanted ÷ close rate gives the leads you need. Leads ÷ page conversion rate gives the clicks. Clicks × cost per click gives the monthly budget. The daily figure divides that by 30."
      },
      {
        title: "Where to find your own numbers",
        text: "Close rate comes from your enquiry list: how many of the last 50 leads bought. Conversion rate is in GA4. For cost per click, use your ad account, or the bid ranges in Google Keyword Planner if you haven't started."
      },
      {
        title: "Improve the page before you raise the spend",
        text: "If your page turns 4 in 100 visitors into leads and you get that to 8, the same budget brings twice the leads. It is often the cheapest change you can make.",
        link: {
          label: "See landing pages",
          href: "/solutions/landing-pages"
        }
      }
    ],
    faqs: [
      {
        question: "How much should a small business spend on ads?",
        answer: "There is no single right amount. Work back from the customers you need and check that the cost per customer is less than what a customer is worth to you."
      },
      {
        question: "Are the default numbers averages for India?",
        answer: "No. They are examples so you can see how the sum works. Replace them with your own figures."
      },
      {
        question: "Is the result a guarantee?",
        answer: "No. It is a plan based on the numbers you enter. Real costs change with season, competition and the quality of the ad and page."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "roas-calculator",
      "utm-builder",
      "profit-margin-calculator"
    ],
    cta: {
      href: "/services/meta-ads",
      label: "Meta Ads management"
    }
  },
  "profit-margin-calculator": {
    name: "Profit margin calculator",
    h1: [
      "Profit margin ",
      "calculator"
    ],
    lead: "Find your profit, margin and markup, or the price you need to charge to reach a target margin.",
    steps: [
      "Enter your cost",
      "Enter a selling price or a target margin",
      "Read profit, margin and markup"
    ],
    detail: [
      {
        title: "Margin and markup are not the same",
        text: "Margin is profit divided by the selling price. Markup is profit divided by the cost. Buy at ₹100 and sell at ₹150: the markup is 50%, but the margin is 33.3%. Mixing them up is a common reason prices end up too low."
      },
      {
        title: "Put every cost in",
        text: "Add packaging, delivery, payment gateway fees, marketplace commission and returns to the product cost. A margin that ignores them looks healthy until the month ends.",
        link: {
          label: "Check your ad returns",
          href: "/tools/roas-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "How do I set a price for a 40% margin?",
        answer: "Divide the cost by 0.6, which is 1 minus the margin. A ₹600 cost needs a ₹1,000 selling price."
      },
      {
        question: "Gross margin or net margin?",
        answer: "Gross margin takes away only the cost of the product or service. Net margin also takes away rent, salaries, ads and tax."
      },
      {
        question: "Should I use prices with or without GST?",
        answer: "Use prices before GST for both cost and sale if you claim input credit, because the tax you collect isn't your income."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "service-pricing-calculator",
      "roas-calculator",
      "discount-calculator"
    ],
    cta: {
      href: "/solutions/ecommerce-websites",
      label: "ecommerce websites"
    }
  },
  "emi-calculator": {
    name: "EMI calculator",
    h1: [
      "Loan EMI ",
      "calculator"
    ],
    lead: "See the monthly payment, the total interest and the full amount you will repay on any loan.",
    steps: [
      "Enter the loan amount",
      "Add the yearly interest rate",
      "Choose the number of years or months"
    ],
    detail: [
      {
        title: "The EMI formula",
        text: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1). P is the loan amount, r is the monthly interest rate, and n is the number of months. The monthly rate is the yearly rate divided by 12 and then by 100."
      },
      {
        title: "A longer loan costs more in total",
        text: "More months make each payment smaller, but you pay interest for longer. Try the same loan with two terms and compare the total interest before you decide."
      },
      {
        title: "What the bank may add",
        text: "This result covers principal and interest only. Processing fees, insurance and GST on fees are extra, and a floating rate can change your EMI later. Ask the lender for the full schedule in writing."
      }
    ],
    faqs: [
      {
        question: "Does a prepayment reduce my EMI?",
        answer: "It lowers the amount you owe. Lenders then usually shorten the term or reduce the EMI. Ask which one yours does and if there is a charge."
      },
      {
        question: "What is the difference between flat and reducing rates?",
        answer: "A flat rate charges interest on the full loan throughout. A reducing rate charges it only on what you still owe. This calculator uses the reducing method."
      },
      {
        question: "Is this financial advice?",
        answer: "No. It is arithmetic to help you compare. Check the final figures with your lender."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "percentage-calculator",
      "gst-calculator",
      "profit-margin-calculator"
    ],
    cta: {
      href: "/solutions/web-applications",
      label: "custom calculators and web apps",
      title: "Want a calculator like this on your site?",
      text: "We build loan, quote and price calculators that send the enquiry straight to your team."
    }
  },
  "word-counter": {
    name: "Word counter",
    h1: [
      "Word and character ",
      "counter"
    ],
    lead: "Count words, characters and reading time as you type, and see if your text fits the place you'll post it.",
    steps: [
      "Paste or type your text",
      "Read the counts",
      "Check the limit for your platform"
    ],
    detail: [
      {
        title: "Limits worth knowing",
        text: "An X post on a free account holds 280 characters, an Instagram bio 150 and an Instagram caption 2,200. A LinkedIn headline holds 220. Google search ad headlines allow 30 characters and descriptions 90."
      },
      {
        title: "How reading time is worked out",
        text: "The tool divides the word count by 200 words a minute, a steady pace for reading on a screen. For a speech or a video script, allow more time, since most people speak more slowly than they read."
      }
    ],
    faqs: [
      {
        question: "How many words should a blog post have?",
        answer: "As many as it takes to answer the question fully. Word count is not a ranking rule, so don't add filler to reach a number."
      },
      {
        question: "Do spaces count as characters?",
        answer: "On most platforms, yes. The tool shows both counts, with and without spaces."
      },
      {
        question: "Does it work for Hindi and other languages?",
        answer: "Yes. It counts words separated by spaces. Some platforms count characters in Indian scripts and emoji differently, so check long posts before you publish."
      },
      {
        question: "Is my data saved?",
        answer: "No. The tool runs in your browser and nothing you type is sent to our servers."
      }
    ],
    related: [
      "caption-formatter",
      "meta-title-generator",
      "instagram-bio-generator"
    ],
    cta: {
      href: "/services/seo-visibility",
      label: "SEO and content"
    }
  }
};
