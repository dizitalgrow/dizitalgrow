export interface SolutionDetail {
  slug: string;
  title: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  whoNeedsThis: {
    audience: string;
    description: string;
  }[];
  whyUseful: string[];
  recommendedPages: {
    page: string;
    purpose: string;
  }[];
  designConsiderations: string[];
  technicalConsiderations: string[];
  howWeHelp: {
    step: string;
    title: string;
    description: string;
  }[];
  relatedServices: {
    name: string;
    href: string;
    description: string;
  }[];
  relatedTools: {
    name: string;
    href: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SOLUTIONS_DATA: Record<string, SolutionDetail> = {

  "portfolio-websites": {
    slug: "portfolio-websites",
    title: "Personal and Portfolio Websites",
    eyebrow: "CREATIVE & TECHNICAL SHOWCASES",
    h1: "Portfolio Websites That Present Your Work With Craft and Clarity",
    metaTitle: "Personal & Portfolio Website Design in India",
    metaDescription:
      "Personal and portfolio websites for consultants, founders, designers and studios. Rank for your own name, show your best work and get enquiries directly.",
    heroDescription:
      "A portfolio website should allow your projects to speak with clarity. We engineer fast, image-optimized portfolio websites for design studios, architects, agencies, and creative professionals who need their craft showcased without layout shifts or slow page loads.",
    whoNeedsThis: [
      {
        audience: "Architects & Interior Designers",
        description: "Studios that need high-resolution spatial photography loaded with speed and precision.",
      },
      {
        audience: "UI/UX & Product Designers",
        description: "Designers presenting in-depth case studies, problem statements, wireframes, and design systems.",
      },
      {
        audience: "Creative Studios & Production Agencies",
        description: "Agencies requiring a polished, modern platform to present commercial client campaigns and pitch reels.",
      },
    ],
    whyUseful: [
      "Delivers a bespoke visual experience that reflects the caliber of your creative output.",
      "Prevents high bounce rates by serving next-gen image formats that load in milliseconds.",
      "Enables prospective clients to filter projects by industry, style, and deliverable type.",
      "Guides impressed visitors directly to project commission and RFP forms.",
    ],
    recommendedPages: [
      { page: "Selected Works", purpose: "Curated grid of flagship projects with high-impact cover imagery." },
      { page: "Project Case Studies", purpose: "Deep dive into client challenge, concept, execution, and deliverables." },
      { page: "Studio / Practice", purpose: "Design philosophy, methodology, awards, and team introductions." },
      { page: "Client Enquiry / RFP", purpose: "Straightforward project brief intake form with timeline options." },
    ],
    designConsiderations: [
      "Strict zero-clutter layout where project imagery and typography take center stage.",
      "Smooth, subtle transition animations that respect user preferences and reduced motion.",
      "Dark and light mode adaptation that preserves visual contrast for diverse photography.",
      "Responsive masonry and grid layouts tested on small phones and ultra-wide displays.",
    ],
    technicalConsiderations: [
      "Automated image optimization pipeline (WebP/AVIF) with zero Cumulative Layout Shift (CLS).",
      "Dynamic filtering and category tagging without full page reloads.",
      "Fast modal and light-box project viewing states with keyboard navigation.",
      "Structured CreativeWork and Organization schema markup for search engines.",
    ],
    howWeHelp: [
      { step: "01", title: "Curation & Visual Hierarchy", description: "We plan project categorization, thumbnail aspect ratios, and case study narrative structures." },
      { step: "02", title: "Performance Engineering", description: "We build the site in Next.js, optimizing CDN assets so full-resolution photography loads effortlessly." },
      { step: "03", title: "Interactive Details", description: "We add responsive project sliders, zoom viewers, and enquiry callouts." },
      { step: "04", title: "Launch & Validation", description: "We test across iOS Safari, Android Chrome, and desktop screens for flawless presentation." },
    ],
    relatedServices: [
      { name: "Website Development", href: "/services/web-development", description: "Engineered web development primitives." },
      { name: "Conversion Tracking", href: "/services/conversion-tracking", description: "Track RFP inquiries and client brief submissions." },
    ],
    relatedTools: [
      { name: "Portfolio Content Planner", href: "/tools/portfolio-content-planner" },
      { name: "Open Graph Preview", href: "/tools/open-graph-preview" },
    ],
    faqs: [
      {
        question: "Will high-resolution images slow down my portfolio website?",
        answer: "No. We utilize Next.js automatic image optimization which serves appropriately sized, highly compressed modern WebP and AVIF formats based on each visitor's exact screen dimensions.",
      },
    ],
  },

  "ecommerce-websites": {
    slug: "ecommerce-websites",
    title: "Ecommerce Websites",
    eyebrow: "ONLINE STOREFRONTS & D2C BRANDS",
    h1: "Ecommerce Websites Engineered for Fast Page Loads and High Checkout Conversion",
    metaTitle: "Ecommerce Website Development | DizitalGrow",
    metaDescription:
      "Fast, conversion-focused e-commerce website development. Streamlined product catalogs, lightning-fast mobile checkouts, and server-side purchase tracking.",
    heroDescription:
      "In online retail, every 100ms delay in page load reduces conversion rates. We engineer fast, clean e-commerce experiences that present product catalogs with clarity, eliminate mobile checkout friction, and record purchase signals with server-side accuracy.",
    whoNeedsThis: [
      {
        audience: "D2C Brands",
        description: "Direct-to-consumer lifestyle, fashion, wellness, and consumer brands scaling digital sales.",
      },
      {
        audience: "Boutique Retailers",
        description: "Independent retail stores moving from physical-only sales into nationwide shipping.",
      },
      {
        audience: "Specialty Product Manufacturers",
        description: "Manufacturers selling proprietary equipment or goods directly to consumers and businesses.",
      },
    ],
    whyUseful: [
      "Sub-second catalog browsing and instant image switches keep shoppers engaged.",
      "Mobile-optimized cart and checkout flows that minimize abandoned cart drop-offs.",
      "Server-side Meta CAPI and GA4 tracking that recovers up to 28% of lost purchase signals.",
      "Clean product schema enabling Google Merchant and organic shopping tab visibility.",
    ],
    recommendedPages: [
      { page: "Storefront Home", purpose: "Featured collections, bestsellers, trust badges, and special promotions." },
      { page: "Category / Collection Pages", purpose: "Fast filtering, sorting, price toggles, and instant product previews." },
      { page: "Product Detail Pages", purpose: "High-res gallery, clear pricing, inventory indicators, specs, and reviews." },
      { page: "Cart & Checkout", purpose: "Frictionless multi-gateway payment, shipping estimator, and order summary." },
      { page: "Order Tracking & Account", purpose: "Customer self-service for delivery status, receipts, and reorders." },
    ],
    designConsiderations: [
      "High-clarity product photography presentation with zoom and gallery swiping.",
      "Prominent, sticky 'Add to Cart' and 'Buy Now' buttons on mobile screens.",
      "Transparent pricing, shipping policies, and delivery timelines displayed upfront.",
      "Accessible trust badges highlighting secure payment, easy returns, and customer care.",
    ],
    technicalConsiderations: [
      "Server-side Meta Conversions API (CAPI) with Purchase event deduplication.",
      "Google Merchant Center product feed integration and schema formatting.",
      "Fast payment gateway integrations (Razorpay, Stripe, UPI, Cash on Delivery).",
      "Dynamic inventory management and automated order confirmation email/SMS alerts.",
    ],
    howWeHelp: [
      { step: "01", title: "Catalog Architecture", description: "We organize product taxonomy, variants, attributes, and filtering logic." },
      { step: "02", title: "Storefront Engineering", description: "We develop a high-speed Next.js shopping interface with instant cart state updates." },
      { step: "03", title: "Payment & Shipping Integration", description: "We connect secure payment providers and automated courier shipping APIs." },
      { step: "04", title: "Telemetry & CAPI Setup", description: "We install server-side purchase tracking to ensure accurate ad attribution." },
    ],
    relatedServices: [
      { name: "Meta Ads", href: "/services/meta-ads", description: "Scale e-commerce sales with catalog sales and retargeting ads." },
      { name: "Meta Conversions API", href: "/meta-capi", description: "Protect your purchase tracking from browser ad blockers." },
      { name: "Conversion Tracking", href: "/services/conversion-tracking", description: "Track average order value, cart adds, and checkout starts." },
    ],
    relatedTools: [
      { name: "GST Calculator", href: "/tools/gst-calculator" },
      { name: "Discount Calculator", href: "/tools/discount-calculator" },
    ],
    faqs: [
      {
        question: "Can you migrate our existing store from Shopify or WooCommerce?",
        answer: "Yes. We can migrate product catalogs, customer histories, and SEO redirects cleanly to ensure zero loss in search engine rankings.",
      },
    ],
  },

  "saas-development": {
    slug: "saas-development",
    title: "SaaS Development",
    eyebrow: "SOFTWARE PRODUCTS & CLOUD PLATFORMS",
    h1: "SaaS Development Built for Scalability, Speed and Market Validation",
    metaTitle: "SaaS Product Development & Web Applications | DizitalGrow",
    metaDescription:
      "Full-stack SaaS application development for founders and enterprises. Next.js engineering, multi-tenant databases, secure authentication, and recurring billing.",
    heroDescription:
      "Turning a software product concept into a market-ready SaaS application requires disciplined architecture. We build scalable SaaS MVPs, customer portals, and cloud applications using modern Next.js and robust cloud backends.",
    whoNeedsThis: [
      {
        audience: "Bootstrapped Founders",
        description: "Entrepreneurs building a software MVP with clean code that can scale as user adoption grows.",
      },
      {
        audience: "Operating Businesses",
        description: "Companies productizing their internal processes into commercial SaaS platforms for their industry.",
      },
      {
        audience: "Early-Stage Startups",
        description: "Ventures requiring rapid, reliable frontend and backend engineering to prove product-market fit.",
      },
    ],
    whyUseful: [
      "Accelerates time-to-market by using modern serverless Next.js and API architecture.",
      "Ensures customer data is protected with enterprise-grade authentication and encryption.",
      "Provides intuitive subscriber dashboards that reduce onboarding churn and support tickets.",
      "Integrates recurring billing and tier management seamlessly.",
    ],
    recommendedPages: [
      { page: "Marketing Landing Page", purpose: "Feature breakdowns, interactive product demos, and pricing tiers." },
      { page: "User Onboarding & Auth", purpose: "Frictionless signup, login, password recovery, and email verification." },
      { page: "Application Dashboard", purpose: "Core product workspace, analytics, and primary tool features." },
      { page: "Billing & Subscription", purpose: "Plan upgrades, payment method updates, invoice downloads, and usage." },
      { page: "Team & Settings", purpose: "Member invitations, role-based access control, and API token management." },
    ],
    designConsiderations: [
      "Clean UI system with predictable navigation and consistent data tables.",
      "Helpful empty states and guided micro-copy to assist first-time users.",
      "Keyboard shortcuts and accessible form controls for power users.",
      "Dark and light theme support designed for extended daily operational use.",
    ],
    technicalConsiderations: [
      "Scalable SQL/NoSQL database architecture with indexed queries and migrations.",
      "Secure session handling (JWT, OAuth 2.0, multi-factor authentication).",
      "Webhook listeners for subscription lifecycle events (trial end, payment success, cancellation).",
      "Telemetry tracking user activation milestones and feature usage metrics.",
    ],
    howWeHelp: [
      { step: "01", title: "Product Blueprint", description: "We define core user personas, minimum viable features, and database schemas." },
      { step: "02", title: "Frontend & API Engineering", description: "We build responsive React interfaces connected to fast serverless endpoints." },
      { step: "03", title: "Billing & Auth Setup", description: "We configure authentication security and recurring subscription billing gateways." },
      { step: "04", title: "Launch & Performance Care", description: "We deploy to global edge infrastructure with automated database backups." },
    ],
    relatedServices: [
      { name: "Web Application Development", href: "/services/web-applications", description: "Custom portals and business software engineering." },
      { name: "Conversion Tracking", href: "/services/conversion-tracking", description: "Track trial signups, active users, and paid conversions." },
    ],
    relatedTools: [
      { name: "Service Pricing Calculator", href: "/tools/service-pricing-calculator" },
    ],
    faqs: [
      {
        question: "Do we retain complete ownership of the SaaS codebase?",
        answer: "Yes, 100%. All custom code, database schemas, and intellectual property developed for your project belong exclusively to you upon payment completion.",
      },
    ],
  },

  "landing-pages": {
    slug: "landing-pages",
    title: "Landing Pages",
    eyebrow: "PAID CAMPAIGNS & CONVERSION LIFT",
    h1: "High-Converting Landing Pages Engineered for Paid Ad Campaigns",
    metaTitle: "Landing Page Development & Optimization | DizitalGrow",
    metaDescription:
      "Landing pages made for your Google and Meta ads: one offer, fast loading, a short form or WhatsApp button, and tracking on every enquiry.",
    heroDescription:
      "Sending paid traffic to a general homepage wastes ad spend. A high-converting campaign landing page focuses on one specific message, eliminates navigation distractions, and guides visitors directly toward a single conversion action.",
    whoNeedsThis: [
      {
        audience: "Google & Meta Advertisers",
        description: "Businesses running paid ads that need dedicated landing pages matching specific search keywords or ad creatives.",
      },
      {
        audience: "Product & Service Launches",
        description: "Companies launching a new offer, webinar, consultation, or seasonal promotion.",
      },
      {
        audience: "Lead Generation Campaigns",
        description: "Firms requiring high-quality, pre-qualified inbound leads from motivated prospects.",
      },
    ],
    whyUseful: [
      "Achieves higher Google Ads Quality Scores, significantly lowering your cost-per-click (CPC).",
      "Maintains direct message match between ad copy and page headline, stopping immediate visitor bounce.",
      "Removes global navigation menus to prevent visitors from wandering off before converting.",
      "Loads in under 0.8 seconds on mobile networks, capturing impatient ad clickers.",
    ],
    recommendedPages: [
      { page: "Single-Focus Landing Page", purpose: "Hero with hook, problem breakdown, solution, social proof, FAQs, and sticky CTA form." },
      { page: "Thank You / Next Steps Page", purpose: "Confirmation message, next expectations, and conversion tracking triggers." },
    ],
    designConsiderations: [
      "Hero section with immediate value clarity visible above the mobile fold.",
      "Concise benefit bullet points addressing specific customer hesitations.",
      "Clear social proof, testimonials, and verified technical credentials.",
      "Sticky mobile CTA button ensuring contact forms are always one tap away.",
    ],
    technicalConsiderations: [
      "Ultra-lightweight bundle size with zero unnecessary external scripts.",
      "Exact event trigger matching for Google Ads Enhanced Conversions and Meta CAPI.",
      "URL parameter retention passing UTM source, campaign, and keyword data into form submissions.",
      "Instant notification webhook delivering leads directly to your sales team's WhatsApp or CRM.",
    ],
    howWeHelp: [
      { step: "01", title: "Offer & Angle Alignment", description: "We align the landing page headline directly with your winning Google or Meta ad copy." },
      { step: "02", title: "Frictionless Copy & Layout", description: "We craft persuasive copy and design a mobile-optimized layout with zero distractions." },
      { step: "03", title: "Rapid Development", description: "We build the page in Next.js for sub-second speeds and integrate bot-proof forms." },
      { step: "04", title: "Telemetry Validation", description: "We test conversion pixels, thank-you page redirects, and lead notifications." },
    ],
    relatedServices: [
      { name: "Google Ads", href: "/services/google-ads", description: "Connect high-intent search ads with dedicated landing pages." },
      { name: "Meta Ads", href: "/services/meta-ads", description: "High-converting social landing pages." },
      { name: "Conversion Tracking", href: "/services/conversion-tracking", description: "Verify every landing page submission in real time." },
    ],
    relatedTools: [
      { name: "UTM Builder", href: "/tools/utm-builder" },
      { name: "Meta Title Generator", href: "/tools/meta-title-generator" },
    ],
    faqs: [
      {
        question: "Why shouldn't I just send ad traffic to our homepage?",
        answer: "A homepage serves multiple audiences and offers dozens of competing links. A dedicated landing page focuses on one specific promise, delivers message match with your ad, and typically converts at 2x to 4x higher rates.",
      },
    ],
  },
};

