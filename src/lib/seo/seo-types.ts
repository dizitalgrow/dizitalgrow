export type SearchIntent = "Commercial" | "Transactional" | "Informational" | "Navigational";
export type KeywordPriority = "P1" | "P2" | "P3";
export type CompetitionLevel = "Low" | "Medium" | "High";
export type ChangeFrequency = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export interface KeywordItem {
  id: string;
  query: string;
  targetPage: string;
  intent: SearchIntent;
  priority: KeywordPriority;
  monthlyVolume: string;
  targetRank: number;
  currentRank: number | null;
  competition: CompetitionLevel;
  active: boolean;
}

export interface GlobalMetadataSettings {
  baseUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultOgImage: string;
  twitterHandle: string;
  googleVerification: string;
  bingVerification: string;
  globalKeywords: string[];
}

export interface PageSeoEntry {
  path: string;
  label: string;
  category: "Core" | "Service" | "Solution" | "Industry" | "Custom";
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage: string;
  noIndex: boolean;
  sitemapPriority: number;
  changeFrequency: ChangeFrequency;
  isCustom?: boolean;
}

export interface AiBotRule {
  id: string;
  name: string;
  userAgent: string;
  provider: string;
  purpose: string;
  allowed: boolean;
}

export interface AiFaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface AiSearchSettings {
  globalIngestionEnabled: boolean;
  bots: AiBotRule[];
  brandSummary: string;
  llmsTxt: string;
  faqs: AiFaqItem[];
}

export interface SchemaSettings {
  organizationType: "ProfessionalService" | "Organization" | "LocalBusiness";
  name: string;
  alternateName: string;
  description: string;
  logoUrl: string;
  foundingDate: string;
  founderName: string;
  serviceTypes: string[];
  priceRange: string;
  currency: string;
  email: string;
  telephone: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  areaServed: string[];
  sameAs: string[];
  googleBusinessProfileUrl: string;
  openingHours: string[];
}

export interface RobotsSettings {
  disallowedPaths: string[];
  allowedPaths: string[];
  crawlDelay: number | null;
}

export interface SeoSettings {
  updatedAt: string;
  global: GlobalMetadataSettings;
  pages: PageSeoEntry[];
  keywords: KeywordItem[];
  aiSearch: AiSearchSettings;
  schema: SchemaSettings;
  robots: RobotsSettings;
}
