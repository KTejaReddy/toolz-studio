export type AccessType = "free" | "freemium" | "open_source" | "free_api" | "free_demo";

export interface Pricing {
  free: boolean;
  creditCardRequired: boolean;
  trialOnly: boolean;
  notes: string;
}

export interface Verification {
  status: "verified" | "needs_review";
  lastVerified: string; // YYYY-MM-DD
  sourceUrl: string;
  method: "official_website";
  /** full = reachability checked this cycle + free-tier confirmed from official pricing info; partial = reachability checked, classification lower-confidence */
  reviewed: "full" | "partial";
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;

  officialWebsite: string;
  officialLogo: string;

  description: string;
  features: string[];
  bestFor: string[];
  useCases: string[];

  accessType: AccessType;
  pricing: Pricing;
  platforms: string[];
  limitations: string[];

  verification: Verification;
  status: "active" | "discontinued" | "rebranded" | "duplicate";

  // Legacy presentation fields kept for the existing visual system
  badgeInitials: string;
  badgeBg: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  /** Always derived from the dataset — never hand-written. */
  toolCount: number;
}

export interface ToolsData {
  generatedAt: string;
  categories: Omit<Category, "toolCount">[];
  tools: Tool[];
}
