export interface ToolRecordInput {
  slug: string;
  name: string;
  website: string;
  domain: string;
  accessType: "free" | "freemium" | "open_source";
  platforms: string[];
  limitations: string[];
  blurb: string;
  features: string[];
  bestFor: string[];
  useCases: string[];
  reviewed?: "full" | "partial";
}
