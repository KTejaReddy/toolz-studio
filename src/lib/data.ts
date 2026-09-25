import data from "@/data/tools-data.json";
import type { Category, Tool, ToolsData } from "@/types";

const dataset = data as unknown as ToolsData;

export const tools: Tool[] = dataset.tools;
export const generatedAt: string = dataset.generatedAt;

/** Categories with toolCount derived from the actual tool records — the single source of truth. */
export const categories: Category[] = dataset.categories.map((c) => ({
  ...c,
  toolCount: tools.filter((t) => t.categorySlug === c.slug).length,
}));

export const toolCount = tools.length;
export const categoryCount = categories.length;

export function toolsInCategory(slug: string): Tool[] {
  return tools.filter((t) => t.categorySlug === slug);
}

/** Count for a category, always derived from the actual tool records. */
export function categoryToolCount(slug: string): number {
  return toolsInCategory(slug).length;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function toolsByAccess(...types: Tool["accessType"][]): Tool[] {
  return tools.filter((t) => types.includes(t.accessType));
}

export const accessCounts = {
  free: tools.filter((t) => t.accessType === "free").length,
  freemium: tools.filter((t) => t.accessType === "freemium").length,
  open_source: tools.filter((t) => t.accessType === "open_source").length,
  free_api: tools.filter((t) => t.accessType === "free_api").length,
  free_demo: tools.filter((t) => t.accessType === "free_demo").length,
};

export const verifiedCount = tools.filter(
  (t) => t.verification.status === "verified"
).length;

export const mostRecentVerificationDate = tools.reduce<string>((max, t) => {
  return t.verification.lastVerified > max ? t.verification.lastVerified : max;
}, "1970-01-01");

export function formatVerificationDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase().trim();
  if (!q) return tools;
  return tools.filter((t) => {
    if (t.name.toLowerCase().includes(q)) return true;
    if (t.description.toLowerCase().includes(q)) return true;
    if (t.category.toLowerCase().includes(q)) return true;
    if (t.accessType.toLowerCase().replace("_", " ").includes(q)) return true;
    if (t.features.some((f) => f.toLowerCase().includes(q))) return true;
    if (t.useCases.some((u) => u.toLowerCase().includes(q))) return true;
    return false;
  });
}
