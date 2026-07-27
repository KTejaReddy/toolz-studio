export interface Tool {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  website: string;
  logo: string;
  badgeInitials: string;
  badgeBg: string;
  description: string;
  features: string[];
  bestFor: string[];
  useCases: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  toolsCount: number;
}

export interface ToolsData {
  categories: Category[];
  tools: Tool[];
}
