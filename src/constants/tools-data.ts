interface ToolMeta {
  title: string;
  categorySlug: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
}

interface ToolCategory {
  toolSlugs: string[];
}

export const TOOL_CATEGORIES: Record<string, ToolCategory> = {
  "career-students": {
    toolSlugs: [
      "linkedin-headline-generator",
      "linkedin-about-builder",
      "resume-summary-builder",
      "portfolio-content-planner",
    ],
  },
  "business-freelancers": {
    toolSlugs: [
      "freelance-rate-calculator",
      "service-pricing-calculator",
      "invoice-generator",
      "quotation-generator",
      "profit-margin-calculator",
    ],
  },
  "marketing-seo": {
    toolSlugs: [
      "meta-title-generator",
      "serp-preview",
      "utm-builder",
      "slug-generator",
      "open-graph-preview",
      "whatsapp-link-generator",
      "qr-code-generator",
      "roas-calculator",
      "ad-budget-calculator",
    ],
  },
  "creators-social-media": {
    toolSlugs: [
      "instagram-bio-generator",
      "caption-formatter",
      "youtube-description-builder",
      "social-media-content-calendar",
      "word-counter",
    ],
  },
  "everyday-calculators": {
    toolSlugs: [
      "percentage-calculator",
      "gst-calculator",
      "discount-calculator",
      "emi-calculator",
    ],
  },
};

export const TOOLS_DATA: Record<string, ToolMeta> = {
  "linkedin-headline-generator": {
    title: "LinkedIn Headline Generator",
    categorySlug: "career-students",
    metaTitle: "LinkedIn Headline Generator: Free, No Sign-Up",
    metaDescription:
      "Get LinkedIn headline ideas for your role, skills and goal. Pick a tone, copy the line you like and paste it into your profile. Free, no sign-up.",
    description:
      "Your LinkedIn headline is the first thing recruiters and potential clients see in search results. Generate punchy, keyword-optimized headlines that communicate your value proposition within LinkedIn's 220-character limit.",
  },

  "linkedin-about-builder": {
    title: "LinkedIn About Builder",
    categorySlug: "career-students",
    metaTitle: "LinkedIn About Section Generator: Free Builder",
    metaDescription:
      "Answer three short prompts and get a clear LinkedIn About section with an opening line, your results and a next step. Free, and nothing you type is saved.",
    description:
      "A well-structured LinkedIn About summary turns profile viewers into conversations. Use this builder to organize your personal story, technical achievements, and clear contact instructions with proper paragraph formatting.",
  },

  "resume-summary-builder": {
    title: "Resume Summary Builder",
    categorySlug: "career-students",
    metaTitle: "Resume Summary Generator for Freshers and Pros",
    metaDescription:
      "Write a short resume summary that matches the job you want. Add your role, skills and results, then copy the version you like. Free, no sign-up.",
    description:
      "Craft a concise 3-to-4 sentence professional summary that captures hiring manager attention and includes keywords relevant to Applicant Tracking Systems (ATS).",
  },

  "portfolio-content-planner": {
    title: "Portfolio Content Planner",
    categorySlug: "career-students",
    metaTitle: "Portfolio Case Study Template and Planner",
    metaDescription:
      "Plan a portfolio case study step by step: the problem, your part, the work and the result. Export the outline and start writing. Free, no sign-up.",
    description:
      "Great portfolio websites don't just show screenshots—they explain the challenge, strategy, and business impact. Use this planner to structure complete project case studies before coding or publishing.",
  },

  "freelance-rate-calculator": {
    title: "Freelance Rate Calculator",
    categorySlug: "business-freelancers",
    metaTitle: "Freelance Rate Calculator: Hourly and Daily",
    metaDescription:
      "Work out the hourly, daily and monthly rate you need from your income goal, costs, tax and real billable hours. Free freelance rate calculator.",
    description:
      "Most freelancers undercharge because they calculate rates using 40 billable hours per week without factoring in non-billable admin time, software costs, and taxes. This calculator provides accurate hourly, daily, and project minimums based on real-world business economics.",
  },

  "service-pricing-calculator": {
    title: "Service Pricing Calculator",
    categorySlug: "business-freelancers",
    metaTitle: "Project Pricing Calculator for Services",
    metaDescription:
      "Price a fixed-fee project from your hours, costs, overhead, profit margin and a buffer for extra work. Free calculator for freelancers and agencies.",
    description:
      "Price bespoke client projects with confidence. This calculator combines estimated labor hours, direct costs, company overhead, profit margins, and a scope-creep buffer to produce a robust client quote.",
  },

  "invoice-generator": {
    title: "Invoice Generator",
    categorySlug: "business-freelancers",
    metaTitle: "Free Invoice Generator with PDF Download",
    metaDescription:
      "Make an invoice with your business details, line items, tax and total, then print it or save it as a PDF. Free invoice generator, no sign-up.",
    description:
      "Generate clean, professional invoices directly in your browser. Add your business details, client information, itemized line items, tax (such as GST or VAT), discounts, and payment instructions. Export directly to PDF using your browser's print engine.",
  },

  "quotation-generator": {
    title: "Quotation Generator",
    categorySlug: "business-freelancers",
    metaTitle: "Free Quotation Generator with PDF Export",
    metaDescription:
      "Create a clear quotation with phases, prices, validity and payment terms, then save it as a PDF. Free quotation maker for freelancers and agencies.",
    description:
      "Send professional price quotations and estimates to prospective clients. Outline proposed project phases, itemized deliverables, validity terms, and payment milestones. Print or download as PDF instantly.",
  },

  "meta-title-generator": {
    title: "Meta Title Generator",
    categorySlug: "marketing-seo",
    metaTitle: "Meta Title Generator with Pixel Counter",
    metaDescription:
      "Write page titles that fit in Google results. Get ideas from your keyword and brand, with a live character and pixel count. Free, no sign-up.",
    description:
      "Search engines truncate page titles that exceed approximately 60 characters or 580 pixels. This tool generates high-CTR title variations and includes a real-time pixel counter to ensure your title never gets cut off with an ellipsis in Google search results.",
  },

  "serp-preview": {
    title: "SERP Preview",
    categorySlug: "marketing-seo",
    metaTitle: "Google SERP Preview Tool: Desktop and Mobile",
    metaDescription:
      "See how your page title, URL and description could look in Google results on desktop and mobile before you publish. Free SERP snippet preview.",
    description:
      "Preview exactly how your page will look to searchers on Google desktop and mobile search result pages. Identifies truncated titles, excessive descriptions, and missing URL structures before you publish.",
  },

  "utm-builder": {
    title: "UTM Builder",
    categorySlug: "marketing-seo",
    metaTitle: "UTM Builder: Free Campaign URL Generator",
    metaDescription:
      "Build UTM links for Google Analytics 4. Add source, medium and campaign, get a correctly encoded link and copy it. Free UTM link builder.",
    description:
      "Accurately track your marketing campaigns in Google Analytics 4. This tool builds properly URL-encoded campaign tracking links, preserves existing URL parameters, and maintains hash fragments without breaking link structures.",
  },

  "slug-generator": {
    title: "Slug Generator",
    categorySlug: "marketing-seo",
    metaTitle: "URL Slug Generator: Clean, SEO-Friendly URLs",
    metaDescription:
      "Turn any title into a short, lowercase URL slug with hyphens. Remove extra words and symbols, then copy it. Free slug generator, no sign-up.",
    description:
      "Turn article titles, product names, or phrases into clean, lowercase, URL-friendly slugs. Automatically strips special characters, removes accents, and formats clean hyphens for optimal SEO permalinks.",
  },

  "open-graph-preview": {
    title: "Open Graph Preview",
    categorySlug: "marketing-seo",
    metaTitle: "Open Graph Preview: Check Your Link Card",
    metaDescription:
      "Check how a page's title, description and image will look when the link is shared on Facebook, LinkedIn, X and WhatsApp. Free Open Graph preview.",
    description:
      "When someone shares your link on social media, the Open Graph image, title, and description determine whether people click. Simulate how your link will render on Facebook, Twitter/X, and LinkedIn before sharing.",
  },

  "instagram-bio-generator": {
    title: "Instagram Bio Generator",
    categorySlug: "creators-social-media",
    metaTitle: "Instagram Bio Generator: Ideas and Line Breaks",
    metaDescription:
      "Get Instagram bio ideas for your business or profile, with line breaks and a live 150-character count. Copy and paste. Free, no sign-up.",
    description:
      "Your Instagram bio has only 150 characters to explain who you are and encourage profile visitors to click your link. Generate punchy bio concepts and copy them with clean line breaks that Instagram won't strip.",
  },

  "caption-formatter": {
    title: "Caption Formatter",
    categorySlug: "creators-social-media",
    metaTitle: "Instagram Caption Formatter with Line Breaks",
    metaDescription:
      "Add clean line breaks and spacing to Instagram captions so they stay readable after you post. Paste, format and copy. Free, no sign-up.",
    description:
      "Instagram often removes paragraph spacing, turning well-written captions into an unreadable wall of text. This tool converts standard line breaks into invisible space characters, keeping your paragraphs clean without needing awkward periods or dashes.",
  },

  "youtube-description-builder": {
    title: "YouTube Description Builder",
    categorySlug: "creators-social-media",
    metaTitle: "YouTube Description Generator with Chapters",
    metaDescription:
      "Build a YouTube description with a summary, chapters, links and tags, ready to paste under your video. Free YouTube description builder.",
    description:
      "A complete YouTube description improves search ranking in YouTube and Google search while routing viewers to your website. Generate structured descriptions with video summaries, chapter timestamps, social links, and legal disclaimers.",
  },

  "social-media-content-calendar": {
    title: "Social Media Content Calendar",
    categorySlug: "creators-social-media",
    metaTitle: "Social Media Content Calendar Generator",
    metaDescription:
      "Get a 7-day social media plan for your niche with post ideas, hooks and formats. Copy it and start posting. Free content calendar generator.",
    description:
      "Stop wondering what to post each day. Generate a balanced 7-day social content plan that alternates between authority-building, educational tutorials, behind-the-scenes insights, and commercial offers.",
  },

  "qr-code-generator": {
    title: "QR Code Generator",
    categorySlug: "marketing-seo",
    metaTitle: "QR Code Generator: Free SVG and PNG Download",
    metaDescription:
      "Make a QR code for a link, WhatsApp chat, menu or Wi-Fi and download it as SVG or PNG. Free QR code generator, no sign-up and no expiry.",
    description:
      "Create high-contrast QR codes for websites, WhatsApp links, menus, or Wi-Fi configurations. Generates cleanly inside your browser with zero external server transmission and allows instant SVG or PNG download.",
  },

  "percentage-calculator": {
    title: "Percentage Calculator",
    categorySlug: "everyday-calculators",
    metaTitle: "Percentage Calculator: Increase, Decrease, Share",
    metaDescription:
      "Find a percentage of a number, what percent one number is of another, and percentage increase or decrease, with the working shown. Free to use.",
    description:
      "Solve common percentage math questions in seconds with full mathematical breakdowns. Supports three distinct modes: finding a percentage of a number, calculating what percentage one number is of another, and calculating percentage increase or decrease.",
  },

  "gst-calculator": {
    title: "GST Calculator",
    categorySlug: "everyday-calculators",
    metaTitle: "GST Calculator India: Inclusive and Exclusive",
    metaDescription:
      "Add or remove GST at 5%, 18%, 40% or any rate. See the taxable value, CGST, SGST or IGST and total straight away. Free GST calculator for India.",
    description:
      "Calculate Goods and Services Tax (GST) easily for Indian and global invoices. Quickly switch between GST Exclusive (adding tax to a net base) and GST Inclusive (extracting tax from a gross price) with itemized CGST and SGST breakdowns.",
  },

  "discount-calculator": {
    title: "Discount Calculator",
    categorySlug: "everyday-calculators",
    metaTitle: "Discount Calculator: Sale Price and Savings",
    metaDescription:
      "Find the sale price, how much you save and the real discount when two offers are combined. Free discount calculator with the working shown.",
    description:
      "Find out exactly how much you save on retail sales, promotions, and clearance discounts. Enter the original price and discount percentage to see the final price, the amount saved, and an optional additional coupon discount.",
  },

  "whatsapp-link-generator": {
    title: "WhatsApp Link Generator",
    categorySlug: "marketing-seo",
    metaTitle: "WhatsApp Link Generator with Message: Free",
    metaDescription: "Create a WhatsApp click-to-chat link with your number and a ready message. Copy it for your website, Instagram bio, ads or QR code. No sign-up.",
    description: "Make a link that opens a WhatsApp chat with you, with the first message already typed.",
  },

  "roas-calculator": {
    title: "ROAS Calculator",
    categorySlug: "marketing-seo",
    metaTitle: "ROAS Calculator with Break-Even ROAS",
    metaDescription: "Work out your return on ad spend, the ROAS you need to break even and the profit left after ads. Free ROAS calculator for Google and Meta Ads.",
    description: "See what your ads returned, the ROAS you need to break even, and what is left as profit.",
  },

  "ad-budget-calculator": {
    title: "Ad Budget Calculator",
    categorySlug: "marketing-seo",
    metaTitle: "Ad Budget Calculator for Google and Meta Ads",
    metaDescription: "Plan your ad budget from the number of customers you want, your close rate, landing page conversion rate and cost per click. Free, no sign-up.",
    description: "Start with the customers you want each month and work back to the leads, clicks and budget you need.",
  },

  "profit-margin-calculator": {
    title: "Profit Margin Calculator",
    categorySlug: "business-freelancers",
    metaTitle: "Profit Margin Calculator: Margin and Markup",
    metaDescription: "Work out profit, margin and markup from cost and selling price, or find the price that gives the margin you want. Free profit margin calculator.",
    description: "Find your profit, margin and markup, or the price you need to charge to reach a target margin.",
  },

  "emi-calculator": {
    title: "EMI Calculator",
    categorySlug: "everyday-calculators",
    metaTitle: "EMI Calculator: Home, Car and Business Loans",
    metaDescription: "Work out the monthly EMI, total interest and total repayment for a home, car, personal or business loan. Free EMI calculator, no sign-up.",
    description: "See the monthly payment, the total interest and the full amount you will repay on any loan.",
  },

  "word-counter": {
    title: "Word Counter",
    categorySlug: "creators-social-media",
    metaTitle: "Word Counter: Words, Characters, Reading Time",
    metaDescription: "Count words, characters, sentences and reading time, and check your text against limits for Google, Instagram, X and LinkedIn. Free word counter.",
    description: "Count words, characters and reading time as you type, and see if your text fits the place you'll post it.",
  },
};

export const TOOL_COUNT = Object.keys(TOOLS_DATA).length;
