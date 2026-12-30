export interface OutcomeItem {
  number: string;
  title: string;
  summary: string;
  details: string;
  impactMetrics: string;
}

export interface GrowthFrameworkStage {
  step: string;
  phase: "UNDERSTAND" | "BUILD" | "REACH" | "CONVERT" | "MEASURE";
  title: string;
  tagline: string;
  description: string;
  activities: string[];
  deliverable: string;
}

export interface ServiceDetailData {
  slug: string;
  category: "BUILD" | "REACH" | "CONVERT & MEASURE";
  title: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  includes: string[];
  problemsSolved: string[];
  whoNeedsThis: {
    audience: string;
    description: string;
  }[];
  expectedOutcomes: string[];
  ourApproach: {
    step: string;
    title: string;
    description: string;
  }[];
  technicalCapabilities: string[];
  relatedSolutions: {
    name: string;
    href: string;
    description: string;
  }[];
  relatedIndustries: {
    name: string;
    href: string;
    description: string;
  }[];
  relatedServices: {
    name: string;
    href: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ProjectShowcaseItem {
  id: string;
  title: string;
  industry: string;
  clientIndustry?: string;
  category: string;
  overview: string;
  challenge: string;
  solution: string;
  approach: string;
  features: string[];
  technologies: string[];
  isConcept?: boolean;
  servicesDelivered: string[];
  caseStudySlug: string;
  liveHref?: string;
  linkText?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

/* ========================================================================= */
/* DEDICATED SERVICE PAGES DATASETS (7 CORE SERVICES + META CAPI)            */
/* ========================================================================= */

export const SERVICE_DETAIL_PAGES: Record<string, ServiceDetailData> = {
  "web-development": {
    slug: "web-development",
    category: "BUILD",
    title: "Website Development",
    tagline: "High-Performance Business Websites Engineered to Convert",
    heroHeadline: "Website Development That Gives Your Business a Stronger Online Presence",
    heroDescription:
      "Your website should explain what you offer, build trust, work smoothly across devices and guide visitors toward an enquiry or purchase.",
    includes: [
      "Business websites",
      "Personal websites",
      "Professional websites",
      "Portfolio websites",
      "Ecommerce websites",
      "Landing pages",
      "Website redesigns",
    ],
    problemsSolved: [
      "Outdated websites that fail to reflect modern business credibility.",
      "Slow loading times that cause mobile visitors to bounce before reading content.",
      "Complicated navigation and confusing layouts that fail to produce phone calls or leads.",
      "Websites that lack foundational search engine architecture and structured metadata.",
    ],
    whoNeedsThis: [
      {
        audience: "Growing Businesses",
        description: "Companies needing a modern, authoritative digital presence to win enterprise and commercial clients.",
      },
      {
        audience: "Local Service Providers",
        description: "Clinics, consultants, and firms needing a steady flow of verified local customer enquiries.",
      },
      {
        audience: "Personal Brands & Experts",
        description: "Founders, executives, and specialists establishing an undisputed digital authority footprint.",
      },
    ],
    expectedOutcomes: [
      "Sub-second page load times across all mobile and desktop devices.",
      "Clear, persuasive value propositions that answer customer questions immediately.",
      "Built-in Google search SEO architecture with valid schema markup.",
      "Direct form alerts and WhatsApp click pathways to capture incoming leads immediately.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Information Architecture & Wireframing",
        description: "We map out user pathways, content hierarchy, and conversion goals before coding.",
      },
      {
        step: "02",
        title: "Next.js Engineering & Mobile Optimization",
        description: "We develop the site using clean React and Next.js App Router for maximum speed and accessibility.",
      },
      {
        step: "03",
        title: "SEO Foundations & Telemetry",
        description: "We configure semantic HTML, structured schemas, and GA4 event triggers.",
      },
      {
        step: "04",
        title: "Quality Testing & Global Launch",
        description: "We test cross-browser rendering, forms, and performance before zero-downtime deployment.",
      },
    ],
    technicalCapabilities: [
      "Next.js App Router & Server Components",
      "Tailwind CSS with Dark/Light Mode Tokens",
      "Semantic HTML5 & WCAG 2.2 AA Accessibility",
      "Structured Schema.org JSON-LD",
      "Mobile-First Responsive Layouts (320px – 1440px+)",
      "Automated Form Validation & Bot Protection",
    ],
    relatedSolutions: [
      {
        name: "Business Websites",
        href: "/services/web-development",
        description: "Commercial websites designed to generate daily enquiries.",
      },
      {
        name: "Landing Pages",
        href: "/solutions/landing-pages",
        description: "Single-focus campaign pages engineered for high conversion lift.",
      },
      {
        name: "Ecommerce Websites",
        href: "/solutions/ecommerce-websites",
        description: "Fast digital storefronts with streamlined checkout flows.",
      },
    ],
    relatedIndustries: [
      {
        name: "Professional Services",
        href: "/industries/professional-services",
        description: "Authority platforms for consultants, legal, and financial practices.",
      },
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Clinics and diagnostic centers needing patient appointment journeys.",
      },
    ],
    relatedServices: [
      {
        name: "Web Application Development",
        href: "/services/web-applications",
        description: "Custom portals and interactive web software.",
      },
      {
        name: "SEO and Digital Visibility",
        href: "/services/seo-visibility",
        description: "Drive organic search traffic to your new website.",
      },
      {
        name: "Conversion Tracking",
        href: "/services/conversion-tracking",
        description: "Verify every enquiry and phone call in real-time.",
      },
    ],
    faqs: [
      {
        question: "How long does a business website project take?",
        answer: "A standard business website typically takes 2 to 4 weeks from discovery to launch, depending on page volume and asset readiness.",
      },
      {
        question: "Will my website work well on mobile phones?",
        answer: "Yes. Every website we build is designed mobile-first and tested rigorously on iOS and Android devices across all screen sizes.",
      },
      {
        question: "Can I update content myself later?",
        answer: "Yes. We integrate user-friendly headless CMS solutions like Sanity, allowing you to easily update text, publish articles, and add images.",
      },
    ],
  },

  "web-applications": {
    slug: "web-applications",
    category: "BUILD",
    title: "Web Application Development",
    tagline: "Custom Web Applications Built Around the Way You Work",
    heroHeadline: "Custom Web Applications Built Around the Way You Work",
    heroDescription:
      "Build browser-based applications that help users interact with information, manage tasks and complete specific business operations.",
    includes: [
      "Customer portals",
      "Dashboards",
      "Internal business tools",
      "Booking platforms",
      "Membership platforms",
      "SaaS products",
      "Workflow applications",
    ],
    problemsSolved: [
      "Manual spreadsheets and chaotic email chains slowing down business operations.",
      "Off-the-shelf software that fails to fit your unique operational workflows.",
      "Lack of secure, self-service client portals for document sharing and updates.",
      "Early-stage startups needing a rapid, rock-solid MVP to validate their market.",
    ],
    whoNeedsThis: [
      {
        audience: "Tech Startups",
        description: "Founders needing an MVP web application built with clean, scalable code.",
      },
      {
        audience: "B2B Service Firms",
        description: "Agencies and consultancies wanting dedicated client login portals.",
      },
      {
        audience: "Operating Businesses",
        description: "Companies seeking to automate repetitive back-office and customer workflows.",
      },
    ],
    expectedOutcomes: [
      "Streamlined client onboarding with secure logins and role-based permissions.",
      "Automated notifications and status alerts reducing manual customer support hours.",
      "Real-time operational dashboards visualizing critical company metrics.",
      "Scalable infrastructure capable of growing seamlessly as user volume increases.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Workflow Mapping & Architecture",
        description: "We define database schemas, user roles, API endpoints, and security parameters.",
      },
      {
        step: "02",
        title: "Frontend & Backend Development",
        description: "We build intuitive React interfaces paired with fast serverless and database systems.",
      },
      {
        step: "03",
        title: "Security & Permission Auditing",
        description: "We implement robust authentication, data encryption, and authorization checks.",
      },
      {
        step: "04",
        title: "Staging, Feedback & Deployment",
        description: "We validate workflows with key users and deploy to resilient cloud infrastructure.",
      },
    ],
    technicalCapabilities: [
      "Full-Stack Next.js & React 19 Architecture",
      "Secure Authentication & Role-Based Access Control",
      "RESTful & GraphQL API Integrations",
      "PostgreSQL, MySQL & NoSQL Database Integrations",
      "Webhook Automation & Background Jobs",
      "Audit Logging & Data Security Standards",
    ],
    relatedSolutions: [
      {
        name: "SaaS Development",
        href: "/solutions/saas-development",
        description: "Scalable software platforms, subscriber portals, and recurring tool apps.",
      },
      {
        name: "Web Applications",
        href: "/services/web-applications",
        description: "Interactive client portals and internal workflow platforms.",
      },
    ],
    relatedIndustries: [
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Patient booking platforms and medical test tracking systems.",
      },
      {
        name: "Education",
        href: "/industries/education",
        description: "Student portals, course delivery, and assignment trackers.",
      },
    ],
    relatedServices: [
      {
        name: "Website Development",
        href: "/services/web-development",
        description: "High-converting marketing frontends for your web app.",
      },
      {
        name: "Mobile App Development",
        href: "/services/mobile-apps",
        description: "Companion native-feel mobile apps for iOS and Android.",
      },
      {
        name: "Conversion Tracking",
        href: "/services/conversion-tracking",
        description: "Track user activation, signups, and trial subscriptions.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a website and a web app?",
        answer: "A website is primarily informational and designed to explain services and generate enquiries. A web application is interactive software where users log in, manage data, and perform specialized business tasks.",
      },
      {
        question: "Can you connect our web app to existing tools like CRM or ERP?",
        answer: "Yes. We integrate with REST APIs, webhooks, and third-party platforms including payment gateways, CRMs, and email providers.",
      },
    ],
  },

  "mobile-apps": {
    slug: "mobile-apps",
    category: "BUILD",
    title: "Mobile App Development",
    tagline: "Mobile Applications Designed Around Real User Needs",
    heroHeadline: "Mobile Applications Designed Around Real User Needs",
    heroDescription:
      "Build mobile experiences around your users, product requirements and business workflows.",
    includes: [
      "Customer apps",
      "Booking apps",
      "Ecommerce apps",
      "Business apps",
      "Membership apps",
      "Startup app MVPs",
    ],
    problemsSolved: [
      "Inability to engage mobile customers with timely push alerts and direct home-screen access.",
      "High costs of building and maintaining separate native iOS and Android codebases.",
      "Slow, unresponsive mobile web experiences that frustrate daily users.",
      "Complex app store submission processes causing launch delays.",
    ],
    whoNeedsThis: [
      {
        audience: "D2C Brands & Retailers",
        description: "Stores wanting high-repeat customer loyalty via direct mobile apps.",
      },
      {
        audience: "On-Demand & Service Businesses",
        description: "Companies needing customer booking, scheduling, and live tracking.",
      },
      {
        audience: "SaaS Platforms",
        description: "Software companies providing on-the-go mobile access for subscribers.",
      },
    ],
    expectedOutcomes: [
      "A single high-performance codebase running flawlessly on both iOS and Android.",
      "Direct communication channel via push notifications for offers and updates.",
      "Offline caching so users can access key information even with unstable internet.",
      "Complete app store review assistance and launch readiness.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Mobile UX & Screen Wireframing",
        description: "We design touch-friendly interfaces adhering to Apple Human Interface and Material Design standards.",
      },
      {
        step: "02",
        title: "Cross-Platform Development",
        description: "We build the mobile client with fast state management and robust API hooks.",
      },
      {
        step: "03",
        title: "Backend Sync & Push Setup",
        description: "We configure real-time notification servers and background data synchronization.",
      },
      {
        step: "04",
        title: "Store Submission & QA",
        description: "We guide the app through Apple App Store and Google Play compliance checks.",
      },
    ],
    technicalCapabilities: [
      "Cross-Platform iOS and Android Development",
      "Push Notification Gateways (APNs & FCM)",
      "Offline Data Caching & Local Storage",
      "Biometric Authentication (Face ID & Fingerprint)",
      "Secure Token Storage & API Telemetry",
      "App Store & Google Play Launch Compliance",
    ],
    relatedSolutions: [
      {
        name: "Mobile Applications",
        href: "/services/mobile-apps",
        description: "Cross-platform mobile apps for iOS and Android.",
      },
      {
        name: "SaaS Development",
        href: "/solutions/saas-development",
        description: "Scalable software platforms and mobile companion apps.",
      },
    ],
    relatedIndustries: [
      {
        name: "Ecommerce & Retail",
        href: "/solutions/ecommerce-websites",
        description: "Mobile shopping apps with push alerts and quick checkout.",
      },
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Patient companion apps for records and appointment reminders.",
      },
    ],
    relatedServices: [
      {
        name: "Web Application Development",
        href: "/services/web-applications",
        description: "Unified backend architecture powering both web and mobile.",
      },
      {
        name: "Meta Ads",
        href: "/services/meta-ads",
        description: "Acquire mobile app installs and active users through targeted ads.",
      },
    ],
    faqs: [
      {
        question: "Do you build for both Apple iOS and Android?",
        answer: "Yes. We engineer cross-platform mobile apps that deliver native speed and feel on both Apple iPhones and Android phones from a unified codebase.",
      },
    ],
  },

  "meta-ads": {
    slug: "meta-ads",
    category: "REACH",
    title: "Meta Ads",
    tagline: "Reach the Right Audience With Facebook and Instagram Ads",
    heroHeadline: "Reach the Right Audience With Facebook and Instagram Ads",
    heroDescription:
      "Plan and manage campaigns designed around business objectives, relevant audiences, useful creatives and measurable website actions.",
    includes: [
      "Campaign planning",
      "Audience research",
      "Campaign setup",
      "Creative direction",
      "Lead generation",
      "Retargeting",
      "Pixel setup",
      "Conversions API coordination",
      "Optimization",
    ],
    problemsSolved: [
      "Boosting posts without a strategy, resulting in likes but zero customer enquiries.",
      "Ad fatigue causing rising cost-per-lead and declining return on ad spend.",
      "Poor tracking where Meta reports conversions that never actually appear in your CRM.",
      "Generic ad copy and creative that fails to stand out in crowded social feeds.",
    ],
    whoNeedsThis: [
      {
        audience: "E-Commerce Stores",
        description: "Brands needing profitable customer acquisition and dynamic catalog retargeting.",
      },
      {
        audience: "Local & Professional Services",
        description: "Businesses wanting consistent daily consultation and lead inquiries.",
      },
      {
        audience: "High-Growth Startups",
        description: "Ventures testing product-market demand with targeted customer cohorts.",
      },
    ],
    expectedOutcomes: [
      "Consistent pipeline of qualified leads routed directly to WhatsApp or your CRM.",
      "Clear visual hook and copy testing framework to discover winning ad angles.",
      "Server-side Meta CAPI integration ensuring no ad conversions are lost to ad blockers.",
      "Weekly bid management that protects your budget and scales winning ad sets.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Audience Research & Customer Profiling",
        description: "We identify your ideal customer segments, pain points, and buying triggers.",
      },
      {
        step: "02",
        title: "Creative Direction & Hook Scripting",
        description: "We craft high-contrast visuals and compelling copy designed for social feeds.",
      },
      {
        step: "03",
        title: "Campaign Setup & Server-Side Telemetry",
        description: "We structure campaigns with Meta CAPI and dedicated conversion landing pages.",
      },
      {
        step: "04",
        title: "Active Optimization & Scaling",
        description: "We review query reports, cull underperforming ads, and scale profitable creatives.",
      },
    ],
    technicalCapabilities: [
      "Meta Ads Manager Campaign Architecture",
      "Custom Audience & Lookalike Modeling",
      "Dynamic Product Ads & Catalog Feeds",
      "Server-Side Meta Conversions API (CAPI) Telemetry",
      "Ad Creative Angle Testing Framework",
      "Instant Lead Form & WhatsApp Direct Funnels",
    ],
    relatedSolutions: [
      {
        name: "Landing Pages",
        href: "/solutions/landing-pages",
        description: "Dedicated ad landing pages built for high click-to-lead conversions.",
      },
      {
        name: "Ecommerce Websites",
        href: "/solutions/ecommerce-websites",
        description: "Dynamic product catalog ad funnels.",
      },
    ],
    relatedIndustries: [
      {
        name: "Real Estate",
        href: "/industries/real-estate",
        description: "Targeted property buyer campaigns and site visit lead forms.",
      },
      {
        name: "Ecommerce & Retail",
        href: "/solutions/ecommerce-websites",
        description: "D2C shopping campaigns driving store orders and retargeting.",
      },
    ],
    relatedServices: [
      {
        name: "Google Ads",
        href: "/services/google-ads",
        description: "Capture high-intent searchers to complement social campaigns.",
      },
      {
        name: "Meta Conversions API",
        href: "/meta-capi",
        description: "Protect your ad attribution from browser blockers.",
      },
      {
        name: "Conversion Tracking",
        href: "/services/conversion-tracking",
        description: "Track verified calls, forms, and purchases.",
      },
    ],
    faqs: [
      {
        question: "How much ad budget do I need to start?",
        answer: "We recommend starting with an ad spend you are comfortable testing over 30 days. We keep management fees completely separate from your ad spend.",
      },
      {
        question: "Do you guarantee a specific number of sales or leads?",
        answer: "No ethical agency can guarantee sales because variables like product pricing and market demand affect outcomes. We guarantee disciplined execution, high-intent targeting, and continuous optimization.",
      },
    ],
  },

  "google-ads": {
    slug: "google-ads",
    category: "REACH",
    title: "Google Ads",
    tagline: "Reach Customers When They Search for What You Offer",
    heroHeadline: "Reach Customers When They Search for What You Offer",
    heroDescription:
      "Connect your business with people actively searching for relevant products and services.",
    includes: [
      "Search campaign setup",
      "Keyword research",
      "Campaign structure",
      "Ad copy",
      "Location targeting",
      "Negative keywords",
      "Conversion tracking",
      "Campaign optimization",
    ],
    problemsSolved: [
      "Wasting ad spend on irrelevant broad-match keywords that never convert.",
      "Sending expensive paid search traffic to a confusing homepage instead of a dedicated landing page.",
      "Lack of negative keyword lists causing clicks from people seeking free advice or unrelated services.",
      "Inability to track phone calls and form submissions back to specific keywords.",
    ],
    whoNeedsThis: [
      {
        audience: "Local Service Providers",
        description: "Lawyers, clinics, repair specialists, and contractors needing immediate phone calls.",
      },
      {
        audience: "B2B & Industrial Firms",
        description: "Companies targeting procurement managers searching for specific machinery or services.",
      },
      {
        audience: "E-Commerce Stores",
        description: "Retailers looking to drive high-margin product sales via Google Shopping.",
      },
    ],
    expectedOutcomes: [
      "Immediate visibility at the top of Google search results for critical commercial keywords.",
      "Drastic reduction in wasted spend through aggressive negative keyword pruning.",
      "Higher Quality Scores leading to lower cost-per-click (CPC) over time.",
      "Accurate lead tracking connecting phone calls and form submissions to winning ads.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Commercial Intent Keyword Discovery",
        description: "We filter thousands of search queries to target only phrases with immediate buying intent.",
      },
      {
        step: "02",
        title: "Persuasive Ad Copy & Extensions",
        description: "We craft targeted search headlines, callouts, and structured snippets that lift CTR.",
      },
      {
        step: "03",
        title: "Focused Landing Page Alignment",
        description: "We ensure ad messaging matches the landing page headline for frictionless conversions.",
      },
      {
        step: "04",
        title: "Query Auditing & Bid Refinement",
        description: "We review search terms weekly, add negative keywords, and adjust device and location bids.",
      },
    ],
    technicalCapabilities: [
      "Google Search, Display & Performance Max Campaigns",
      "Commercial Intent Keyword Architecture",
      "Dynamic Search Ads & Negative Keyword Vaults",
      "Google Ads Enhanced Conversions Integration",
      "Call Tracking & Form Submission Telemetry",
      "Quality Score Optimization & Landing Page Speed Checks",
    ],
    relatedSolutions: [
      {
        name: "Landing Pages",
        href: "/solutions/landing-pages",
        description: "Frictionless campaign landing pages matching search ad intent.",
      },
      {
        name: "Business Websites",
        href: "/services/web-development",
        description: "Commercial websites structured to capture search ad traffic.",
      },
    ],
    relatedIndustries: [
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Capture high-intent searches for medical treatments and clinics.",
      },
      {
        name: "Professional Services",
        href: "/industries/professional-services",
        description: "Connect with clients searching for specialist legal and financial advice.",
      },
    ],
    relatedServices: [
      {
        name: "Website Development",
        href: "/services/web-development",
        description: "Fast landing pages that turn Google clicks into customers.",
      },
      {
        name: "SEO & Digital Visibility",
        href: "/services/seo-visibility",
        description: "Build long-term organic rankings alongside paid ads.",
      },
      {
        name: "Conversion Tracking",
        href: "/services/conversion-tracking",
        description: "Accurate telemetry for key events and purchase revenue.",
      },
    ],
    faqs: [
      {
        question: "How fast can we see results from Google Ads?",
        answer: "Google Ads campaigns start driving targeted traffic as soon as they are approved and live. We typically see initial enquiries within the first week.",
      },
    ],
  },

  "seo-visibility": {
    slug: "seo-visibility",
    category: "REACH",
    title: "SEO & Digital Visibility",
    tagline: "Help the Right Customers Discover Your Business on Search",
    heroHeadline: "Help the Right Customers Discover Your Business on Search",
    heroDescription:
      "Improve your website's search foundations through technical SEO, content optimization, site architecture and useful search-focused content.",
    includes: [
      "Technical SEO",
      "On-page SEO",
      "Keyword research",
      "Content planning",
      "Internal linking",
      "Metadata",
      "Indexing",
      "Local SEO foundations",
      "Structured data where appropriate",
    ],
    problemsSolved: [
      "Being completely invisible on Google for searches related to your core services.",
      "Total reliance on paid advertising, causing customer acquisition to stop when ad spend halts.",
      "Old, unstructured website pages that search engine crawlers cannot understand or index.",
      "Missing out on AI search experiences like Google AI Overviews.",
    ],
    whoNeedsThis: [
      {
        audience: "Local & Regional Businesses",
        description: "Businesses that serve a city or region and want to establish local search visibility.",
      },
      {
        audience: "Content-Driven Personal Brands",
        description: "Consultants and authors wanting organic search to drive steady newsletter and consulting signups.",
      },
      {
        audience: "B2B & Niche Providers",
        description: "Companies selling specialized solutions with high-value search queries.",
      },
    ],
    expectedOutcomes: [
      "Long-term organic search traffic that delivers inquiries month after month without ad spend.",
      "Clear technical hierarchy: fast Core Web Vitals, clean XML sitemaps, and valid schema.",
      "Accurate Google Business Profile positioning for eligible local markets.",
      "Content structured to answer customer questions directly, positioning your brand for AI search.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Technical Site & Indexing Audit",
        description: "We resolve crawl errors, inspect canonical tags, and optimize Core Web Vitals.",
      },
      {
        step: "02",
        title: "Search Intent & Topic Architecture",
        description: "We identify what your buyers search for and organize your service pages around their questions.",
      },
      {
        step: "03",
        title: "On-Page Semantic Optimization",
        description: "We craft descriptive titles, structured schema markup, and internal linking networks.",
      },
      {
        step: "04",
        title: "Google Search Console Monitoring",
        description: "We monitor impressions, click growth, and query rankings, adjusting content based on actual data.",
      },
    ],
    technicalCapabilities: [
      "Core Web Vitals Optimization (LCP, INP, CLS)",
      "Structured Schema.org (Organization, Service, FAQ, Article)",
      "Robots.txt & XML Sitemap Configuration",
      "Canonical URL Architecture & Redirect Hygiene",
      "Google Search Console Indexing Monitoring",
      "AI Search Readiness & Direct Answer Formatting",
    ],
    relatedSolutions: [
      {
        name: "Business Websites",
        href: "/services/web-development",
        description: "Build an SEO-friendly website engineered from the ground up.",
      },
      {
        name: "Personal Websites",
        href: "/solutions/portfolio-websites",
        description: "Authority platforms structured for personal search visibility.",
      },
    ],
    relatedIndustries: [
      {
        name: "Real Estate",
        href: "/industries/real-estate",
        description: "Local search and property keyword visibility.",
      },
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Local clinic SEO and symptom/treatment discovery.",
      },
    ],
    relatedServices: [
      {
        name: "Website Development",
        href: "/services/web-development",
        description: "Build an SEO-friendly website engineered from the ground up.",
      },
      {
        name: "Google Ads",
        href: "/services/google-ads",
        description: "Capture search demand immediately while SEO rankings build.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer: "SEO is a compound growth strategy. Initial improvements in crawl indexing and impressions typically appear within 4 to 8 weeks, with meaningful ranking growth developing over 3 to 6 months.",
      },
      {
        question: "Do you guarantee #1 ranking on Google?",
        answer: "No. Google explicitly states that no one can guarantee a #1 ranking. We adhere strictly to search engine guidelines and focus on driving qualified organic traffic that converts.",
      },
    ],
  },

  "conversion-tracking": {
    slug: "conversion-tracking",
    category: "CONVERT & MEASURE",
    title: "Conversion Tracking",
    tagline: "Understand Which Marketing Activities Lead to Customer Actions",
    heroHeadline: "Understand Which Marketing Activities Lead to Customer Actions",
    heroDescription:
      "Measure important website interactions, including enquiries, calls, signups and purchases, using suitable analytics and advertising measurement tools.",
    includes: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Ads conversions",
      "Meta Pixel",
      "Event tracking",
      "Form submissions",
      "WhatsApp click tracking",
      "Purchase events",
      "Tracking validation",
    ],
    problemsSolved: [
      "Ad platforms claiming leads that never showed up in your actual sales records.",
      "Broken tags and missing triggers causing conversions to go completely unrecorded.",
      "Double-counting leads or sales, leading to inflated and misleading ROI reports.",
      "Unable to identify which specific ad channel, keyword, or campaign generated your best customers.",
    ],
    whoNeedsThis: [
      {
        audience: "Any Business Running Paid Ads",
        description: "Anyone spending money on Google or Meta Ads who needs to know their exact return on investment.",
      },
      {
        audience: "E-Commerce Stores",
        description: "Retailers who must track purchases and average order values accurately across multiple channels.",
      },
      {
        audience: "Lead Generation Businesses",
        description: "Companies receiving enquiries via forms, phone calls, calendar bookings, and WhatsApp.",
      },
    ],
    expectedOutcomes: [
      "100% verified conversion telemetry connecting ad spend to actual revenue.",
      "Clean event naming across all platforms with zero duplicate signals.",
      "Direct integration of WhatsApp clicks and phone inquiries into your analytics.",
      "Reliable data feeding back into Google and Meta machine learning to lower acquisition costs.",
    ],
    ourApproach: [
      {
        step: "01",
        title: "Conversion Event Audit",
        description: "We map every customer contact point: form submissions, phone clicks, chats, and purchases.",
      },
      {
        step: "02",
        title: "Tag Manager & Event Implementation",
        description: "We configure clean triggers and data layers without slowing down page load speeds.",
      },
      {
        step: "03",
        title: "Testing & Deduplication Verification",
        description: "We trigger live test submissions across browsers to verify tag firing and signal accuracy.",
      },
      {
        step: "04",
        title: "Ad Network Conversion Linking",
        description: "We connect verified events directly into Google Ads and Meta Ads for smart bidding optimization.",
      },
    ],
    technicalCapabilities: [
      "Google Tag Manager (GTM) Container Architecture",
      "Google Analytics 4 Key Event Configuration",
      "Phone Call & WhatsApp Click Telemetry",
      "Multi-Step Form Submission Event Handlers",
      "Google Ads Enhanced Conversions",
      "Server-Side Webhook Event Routing",
    ],
    relatedSolutions: [
      {
        name: "Ecommerce Websites",
        href: "/solutions/ecommerce-websites",
        description: "End-to-end checkout and revenue tracking.",
      },
      {
        name: "Landing Pages",
        href: "/solutions/landing-pages",
        description: "Telemetry on ad campaign landing pages.",
      },
    ],
    relatedIndustries: [
      {
        name: "Ecommerce & Retail",
        href: "/solutions/ecommerce-websites",
        description: "Purchase event tracking, average order value, and cart drops.",
      },
      {
        name: "Healthcare",
        href: "/industries/healthcare",
        description: "Track patient appointments and call inquiries.",
      },
    ],
    relatedServices: [
      {
        name: "Meta Conversions API",
        href: "/meta-capi",
        description: "Server-side tracking immune to browser ad blockers.",
      },
      {
        name: "Google Ads",
        href: "/services/google-ads",
        description: "Feed conversion signals back into Google smart bidding.",
      },
    ],
    faqs: [
      {
        question: "Can you fix broken tracking on an existing website?",
        answer: "Yes. We frequently audit and repair broken GTM containers, missing GA4 triggers, and misfiring pixels on existing sites.",
      },
    ],
  },
};

